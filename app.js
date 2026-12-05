/* ==========================================================================
   複素数・複素解析アトラス (Complex Analysis Atlas)
   Application Controller, Curriculum, Quiz, Glossary, Search & Live Visitor Counter
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.CA_DATA;
  const LABS = window.CA_LABS;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // Storage & Visitor Counter Config
  const VISITOR_API_BASE = "https://abacus.jasoncameron.dev";
  const VISITOR_NAMESPACE = "complex-analysis-atlas-pg-darksan";
  const VISITOR_KEY = "visitors";
  const FALLBACK_COUNTAPI_KEY = "complex_analysis_atlas_pg_darksan_visits";

  const VISITOR_DAY_STORAGE = "ca-atlas.visitor-day.v1";
  const VISITOR_LAST_COUNT_STORAGE = "ca-atlas.visitor-last.v1";
  const PERSONAL_VISIT_STORAGE = "ca-atlas.personal-visits.v1";
  const SESSION_VISIT_FLAG = "ca-atlas.session-counted.v1";
  const THEME_STORAGE = "ca-atlas.theme.v1";
  const MASTERED_STORAGE = "ca-atlas.mastered.v1";

  const redrawRegistry = [];
  function registerRedraw(fn) {
    redrawRegistry.push(fn);
  }
  function redrawAllCanvases() {
    for (const fn of redrawRegistry) {
      try {
        fn();
      } catch (_) {}
    }
  }

  /* ------------------------------------------------------------------------
     KaTeX Safe Math Renderer & Light Markdown Bold Helper
     ------------------------------------------------------------------------ */
  function formatProse(text) {
    return String(text || "")
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')
      .replace(/\n/g, "<br />");
  }

  function renderMath(el) {
    if (!el || typeof window.renderMathInElement !== "function") return;
    try {
      window.renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false,
        strict: false
      });
    } catch (_) {}
  }

  /* ------------------------------------------------------------------------
     1. Theme Toggle, Mobile Nav & Responsive Canvas Resize
     ------------------------------------------------------------------------ */
  function initThemeAndNav() {
    const html = document.documentElement;
    const toggleBtn = $("#theme-toggle-btn");
    const moonIcon = $("#icon-moon");
    const sunIcon = $("#icon-sun");

    function applyTheme(theme) {
      const t = theme === "dark" ? "dark" : "light";
      html.setAttribute("data-theme", t);
      if (moonIcon) moonIcon.toggleAttribute("hidden", t === "dark");
      if (sunIcon) sunIcon.toggleAttribute("hidden", t !== "dark");
      try {
        window.localStorage.setItem(THEME_STORAGE, t);
      } catch (_) {}
      window.requestAnimationFrame(redrawAllCanvases);
    }

    let savedTheme = "light";
    try {
      const stored = window.localStorage.getItem(THEME_STORAGE);
      if (stored === "dark" || stored === "light") {
        savedTheme = stored;
      } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
        savedTheme = "dark";
      }
    } catch (_) {}
    applyTheme(savedTheme);

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const cur = html.getAttribute("data-theme") === "dark" ? "dark" : "light";
        applyTheme(cur === "dark" ? "light" : "dark");
      });
    }

    // Mobile Menu
    const mobileBtn = $("#mobile-menu-btn");
    const mainNav = $("#main-nav");
    if (mobileBtn && mainNav) {
      mobileBtn.addEventListener("click", () => {
        const open = mainNav.classList.toggle("is-open");
        mobileBtn.setAttribute("aria-expanded", String(open));
      });
      $$("a", mainNav).forEach((link) => {
        link.addEventListener("click", () => {
          mainNav.classList.remove("is-open");
          mobileBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    let resizeTimer = 0;
    window.addEventListener("resize", () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(redrawAllCanvases, 100);
    });
  }

  /* ------------------------------------------------------------------------
     2. Interactive Lab Tab Switcher (exposed so chapters can jump into labs)
     ------------------------------------------------------------------------ */
  let switchLabTab = () => {};

  function initLabTabs() {
    const tabs = $$("[data-lab-tab]");
    const panels = $$("[data-lab-panel]");

    switchLabTab = (id, scrollIntoView = false) => {
      tabs.forEach((b) => {
        const active = b.getAttribute("data-lab-tab") === id;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      panels.forEach((p) => {
        p.hidden = p.getAttribute("data-lab-panel") !== id;
      });
      window.requestAnimationFrame(redrawAllCanvases);
      if (scrollIntoView) {
        const section = $("#labs");
        if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    tabs.forEach((btn) => {
      btn.addEventListener("click", () => switchLabTab(btn.getAttribute("data-lab-tab"), false));
    });
  }

  /* ------------------------------------------------------------------------
     3. 12-Chapter Curriculum with Stage Filter, Progress & Example Toggle
     ------------------------------------------------------------------------ */
  function initCurriculum() {
    const stageBar = $("#stage-filter-bar");
    const listEl = $("#chapter-list");
    const readerEl = $("#chapter-reader");
    const progressText = $("#progress-text");
    const progressFill = $("#progress-fill");
    if (!listEl || !readerEl) return;

    let activeStage = "all";
    let activeChapterId = DATA.CHAPTERS[0].id;
    let mastered = new Set();

    try {
      const saved = JSON.parse(window.localStorage.getItem(MASTERED_STORAGE) || "[]");
      if (Array.isArray(saved)) mastered = new Set(saved);
    } catch (_) {}

    function saveMastered() {
      try {
        window.localStorage.setItem(MASTERED_STORAGE, JSON.stringify(Array.from(mastered)));
      } catch (_) {}
    }

    function updateProgress() {
      const count = mastered.size;
      const total = DATA.CHAPTERS.length;
      if (progressText) progressText.textContent = `学習進捗 ${count} / ${total} 章`;
      if (progressFill) progressFill.style.width = `${Math.round((count / total) * 100)}%`;
    }

    function renderStageBar() {
      if (!stageBar) return;
      stageBar.innerHTML = DATA.STAGES.map(
        (s) => `
        <button type="button" class="stage-pill ${s.id === activeStage ? "is-active" : ""}" data-stage-id="${s.id}">
          <span>${s.label}</span>
          <small>${s.range}</small>
        </button>`
      ).join("");
      $$("[data-stage-id]", stageBar).forEach((btn) => {
        btn.addEventListener("click", () => {
          activeStage = btn.getAttribute("data-stage-id");
          const visible = getFilteredChapters();
          if (visible.length && !visible.some((c) => c.id === activeChapterId)) {
            activeChapterId = visible[0].id;
          }
          renderStageBar();
          renderList();
          renderReader();
        });
      });
    }

    function getFilteredChapters() {
      return activeStage === "all"
        ? DATA.CHAPTERS
        : DATA.CHAPTERS.filter((c) => c.stage === activeStage);
    }

    function renderList() {
      const items = getFilteredChapters();
      listEl.innerHTML = items
        .map((c) => {
          const isCurrent = c.id === activeChapterId;
          const isDone = mastered.has(c.id);
          return `
            <button type="button" class="chapter-item ${isCurrent ? "is-active" : ""} ${isDone ? "is-done" : ""}" data-chapter-id="${c.id}">
              <span class="chapter-item-num mono">${c.num}</span>
              <span class="chapter-item-body">
                <span class="chapter-item-level">${c.level}</span>
                <span class="chapter-item-title">${c.title}</span>
              </span>
              <span class="chapter-item-check" aria-hidden="true">${isDone ? "✓" : ""}</span>
            </button>
          `;
        })
        .join("");

      $$("[data-chapter-id]", listEl).forEach((btn) => {
        btn.addEventListener("click", () => {
          activeChapterId = btn.getAttribute("data-chapter-id");
          renderList();
          renderReader();
        });
      });
    }

    const LAB_NAMES = {
      "lab-plane": "ラボ01：複素平面・極形式＆ド・モアブル実験室",
      "lab-conformal": "ラボ02：等角写像・メビウス変換＆翼型ラボ",
      "lab-domain": "ラボ03：ドメインカラーリング・複素関数スタジオ",
      "lab-contour": "ラボ04：複素線積分・コーシー＆留数シミュレーター",
      "lab-sphere": "ラボ05：リーマン球面 ＆ マンデルブロ／ジュリア集合"
    };

    function renderReader() {
      const idx = DATA.CHAPTERS.findIndex((c) => c.id === activeChapterId);
      const ch = DATA.CHAPTERS[idx] || DATA.CHAPTERS[0];
      const prev = idx > 0 ? DATA.CHAPTERS[idx - 1] : null;
      const next = idx < DATA.CHAPTERS.length - 1 ? DATA.CHAPTERS[idx + 1] : null;
      const isDone = mastered.has(ch.id);

      readerEl.innerHTML = `
        <div class="reader-head">
          <div class="reader-meta">
            <span class="level-tag">${ch.level}</span>
            <span class="mono reader-num">CHAPTER ${ch.num} / 12</span>
          </div>
          <h3 class="reader-title">${ch.title}</h3>
          <p class="reader-en mono">${ch.en}</p>
          <p class="reader-tagline">${ch.tagline}</p>
        </div>

        <div class="reader-formula-box">
          <div class="reader-formula-label">この章の核心公式</div>
          <div class="reader-formula-math">${ch.keyFormula}</div>
        </div>

        <p class="reader-summary">${formatProse(ch.summary)}</p>

        <div class="reader-sections">
          ${ch.sections
            .map(
              (sec) => `
            <section class="reader-section">
              <h4>${sec.heading}</h4>
              <p>${formatProse(sec.body)}</p>
            </section>`
            )
            .join("")}
        </div>

        <div class="example-box">
          <div class="example-head">
            <span class="example-badge">実戦例題</span>
            <button type="button" class="btn-ghost-sm" id="toggle-example-btn" aria-expanded="true">解答を隠す</button>
          </div>
          <p class="example-problem">${formatProse(ch.example.problem)}</p>
          <div class="example-steps" id="example-steps">
            <div class="example-steps-label">解法ステップ</div>
            <p>${formatProse(ch.example.steps)}</p>
          </div>
        </div>

        <div class="insight-box">
          <div class="insight-label">ここが本質 · 幾何学的視点</div>
          <p>${formatProse(ch.insight)}</p>
        </div>

        <div class="reader-actions">
          <button type="button" class="btn ${isDone ? "btn-emerald" : "btn-outline"}" id="toggle-mastered-btn">
            ${isDone ? "✓ 理解済み（解除する）" : "この章を理解済みにチェック"}
          </button>
          <button type="button" class="btn btn-primary" id="jump-chapter-lab-btn">
            ${LAB_NAMES[ch.labTarget] || "実験室で試す"} へ →
          </button>
        </div>

        <div class="reader-pager">
          ${
            prev
              ? `<button type="button" class="pager-btn" data-jump-chapter="${prev.id}">← 第${prev.num}章：${prev.title}</button>`
              : `<span></span>`
          }
          ${
            next
              ? `<button type="button" class="pager-btn pager-next" data-jump-chapter="${next.id}">第${next.num}章：${next.title} →</button>`
              : `<span></span>`
          }
        </div>
      `;

      renderMath(readerEl);

      const exBtn = $("#toggle-example-btn", readerEl);
      const exSteps = $("#example-steps", readerEl);
      if (exBtn && exSteps) {
        exBtn.addEventListener("click", () => {
          const hide = !exSteps.hidden;
          exSteps.hidden = hide;
          exBtn.textContent = hide ? "解答ステップを見る" : "解答を隠す";
          exBtn.setAttribute("aria-expanded", String(!hide));
        });
      }

      const masterBtn = $("#toggle-mastered-btn", readerEl);
      if (masterBtn) {
        masterBtn.addEventListener("click", () => {
          if (mastered.has(ch.id)) mastered.delete(ch.id);
          else mastered.add(ch.id);
          const nowDone = mastered.has(ch.id);
          saveMastered();
          updateProgress();
          renderList();
          masterBtn.className = `btn ${nowDone ? "btn-emerald" : "btn-outline"}`;
          masterBtn.textContent = nowDone ? "✓ 理解済み（解除する）" : "この章を理解済みにチェック";
        });
      }

      const labBtn = $("#jump-chapter-lab-btn", readerEl);
      if (labBtn) {
        labBtn.addEventListener("click", () => switchLabTab(ch.labTarget, true));
      }

      $$("[data-jump-chapter]", readerEl).forEach((btn) => {
        btn.addEventListener("click", () => {
          activeStage = "all";
          activeChapterId = btn.getAttribute("data-jump-chapter");
          renderStageBar();
          renderList();
          renderReader();
          const sec = $("#curriculum");
          if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      });
    }

    renderStageBar();
    updateProgress();
    renderList();
    renderReader();

    return {
      openChapter(id) {
        activeStage = "all";
        activeChapterId = id;
        renderStageBar();
        renderList();
        renderReader();
        const sec = $("#curriculum");
        if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
  }

  /* ------------------------------------------------------------------------
     4. Reference Section: Equivalence Map, Singularity Table & 6 Pitfalls
     ------------------------------------------------------------------------ */
  function initReferenceSection() {
    // 4a. Holomorphic Equivalences
    const eqGrid = $("#equivalence-grid");
    if (eqGrid) {
      eqGrid.innerHTML = DATA.EQUIVALENCES.map(
        (item) => `
        <article class="equiv-card">
          <div class="equiv-head">
            <span class="equiv-num mono">${item.num}</span>
            <h4>${item.title}</h4>
          </div>
          <div class="equiv-formula">${item.formula}</div>
          <p>${formatProse(item.detail)}</p>
        </article>`
      ).join("");
      renderMath(eqGrid);
    }

    // 4b. Singularity Table
    const tbody = $("#singularity-tbody");
    if (tbody) {
      tbody.innerHTML = DATA.SINGULARITIES.map(
        (s) => `
        <tr>
          <td>
            <div class="sing-name">${s.name}</div>
            <div class="mono sing-en">${s.en}</div>
          </td>
          <td>${s.laurent}</td>
          <td>${s.behavior}</td>
          <td>${s.residue}</td>
          <td>${s.example}</td>
          <td>${s.visual}</td>
        </tr>`
      ).join("");
      renderMath(tbody);
    }

    // 4c. 6 Classic Pitfalls
    const pitGrid = $("#pitfalls-grid");
    if (pitGrid) {
      pitGrid.innerHTML = DATA.PITFALLS.map(
        (p) => `
        <article class="pitfall-card">
          <span class="pitfall-myth">${p.myth}</span>
          <h4>${p.title}</h4>
          <p>${formatProse(p.desc)}</p>
          <div class="pitfall-counter">${formatProse(p.counter)}</div>
        </article>`
      ).join("");
      renderMath(pitGrid);
    }
  }

  /* ------------------------------------------------------------------------
     5. Practice Quiz (20 Questions) & Searchable Glossary (50 Terms)
     ------------------------------------------------------------------------ */
  function initQuizAndGlossary() {
    const qgTabs = $$("[data-qg-tab]");
    const quizPane = $("#pane-quiz");
    const glossaryPane = $("#pane-glossary");

    function switchQG(tab) {
      qgTabs.forEach((b) => b.classList.toggle("is-active", b.getAttribute("data-qg-tab") === tab));
      if (quizPane) quizPane.hidden = tab !== "quiz";
      if (glossaryPane) glossaryPane.hidden = tab !== "glossary";
    }
    qgTabs.forEach((b) => b.addEventListener("click", () => switchQG(b.getAttribute("data-qg-tab"))));

    // Quiz State
    let quizCat = "all";
    const answers = new Map();
    const quizList = $("#quiz-list");
    const quizScoreEl = $("#quiz-score");
    const quizCatBtns = $$("[data-quiz-cat]");
    const quizResetBtn = $("#quiz-reset-btn");

    function renderQuiz() {
      if (!quizList) return;
      const items = quizCat === "all" ? DATA.QUIZ : DATA.QUIZ.filter((q) => q.cat === quizCat);

      let correct = 0;
      let answered = 0;
      DATA.QUIZ.forEach((q) => {
        if (answers.has(q.id)) {
          answered++;
          if (answers.get(q.id) === q.answer) correct++;
        }
      });
      if (quizScoreEl) {
        quizScoreEl.textContent = `スコア ${correct} / ${answered} 問正解（全 ${DATA.QUIZ.length} 問）`;
      }

      quizList.innerHTML = items
        .map((q, idx) => {
          const picked = answers.has(q.id) ? answers.get(q.id) : null;
          const isAnswered = picked !== null;
          const isCorrect = picked === q.answer;
          return `
            <article class="quiz-card">
              <div class="quiz-card-meta">
                <span class="mono quiz-num">Q${String(DATA.QUIZ.indexOf(q) + 1).padStart(2, "0")}</span>
                <span class="quiz-cat-tag">${q.cat}</span>
                ${
                  isAnswered
                    ? `<span class="quiz-status ${isCorrect ? "is-ok" : "is-ng"}">${isCorrect ? "正解！" : "不正解"}</span>`
                    : ""
                }
              </div>
              <p class="quiz-question">${formatProse(q.question)}</p>
              <div class="quiz-options">
                ${q.options
                  .map((opt, optIdx) => {
                    let cls = "quiz-opt";
                    if (isAnswered) {
                      if (optIdx === q.answer) cls += " is-correct";
                      else if (optIdx === picked) cls += " is-wrong";
                    }
                    return `
                      <button type="button" class="${cls}" data-qid="${q.id}" data-opt="${optIdx}" ${isAnswered ? "disabled" : ""}>
                        <span class="quiz-opt-key mono">${String.fromCharCode(65 + optIdx)}</span>
                        <span>${opt}</span>
                      </button>`;
                  })
                  .join("")}
              </div>
              ${
                isAnswered
                  ? `<div class="quiz-explanation"><strong>解説：</strong>${formatProse(q.explanation)}</div>`
                  : ""
              }
            </article>
          `;
        })
        .join("");

      renderMath(quizList);

      $$(".quiz-opt", quizList).forEach((btn) => {
        btn.addEventListener("click", () => {
          const qid = btn.getAttribute("data-qid");
          const opt = parseInt(btn.getAttribute("data-opt"), 10);
          answers.set(qid, opt);
          renderQuiz();
        });
      });
    }

    quizCatBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        quizCat = btn.getAttribute("data-quiz-cat");
        quizCatBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        renderQuiz();
      });
    });

    if (quizResetBtn) {
      quizResetBtn.addEventListener("click", () => {
        answers.clear();
        renderQuiz();
      });
    }

    renderQuiz();

    // Glossary
    const glossGrid = $("#glossary-grid");
    const glossSearch = $("#glossary-search");
    const glossCount = $("#glossary-count");
    const glossCatBtns = $$("[data-glossary-cat]");
    let glossCat = "all";

    function renderGlossary() {
      if (!glossGrid) return;
      const q = (glossSearch ? glossSearch.value : "").trim().toLowerCase();
      const filtered = DATA.GLOSSARY.filter((item) => {
        if (glossCat !== "all" && item.cat !== glossCat) return false;
        if (!q) return true;
        return (
          item.term.toLowerCase().includes(q) ||
          item.en.toLowerCase().includes(q) ||
          item.def.toLowerCase().includes(q) ||
          item.cat.toLowerCase().includes(q)
        );
      });

      if (glossCount) glossCount.textContent = `${filtered.length} / ${DATA.GLOSSARY.length} 語`;

      if (filtered.length === 0) {
        glossGrid.innerHTML = `<p class="empty-msg">該当する用語が見つかりませんでした。</p>`;
        return;
      }

      glossGrid.innerHTML = filtered
        .map(
          (item) => `
          <article class="glossary-card">
            <div class="glossary-card-top">
              <h4>${item.term}</h4>
              <span class="glossary-cat">${item.cat}</span>
            </div>
            <div class="glossary-en mono">${item.en}</div>
            <p>${formatProse(item.def)}</p>
          </article>`
        )
        .join("");

      renderMath(glossGrid);
    }

    if (glossSearch) glossSearch.addEventListener("input", renderGlossary);
    glossCatBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        glossCat = btn.getAttribute("data-glossary-cat");
        glossCatBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        renderGlossary();
      });
    });

    renderGlossary();

    return {
      openGlossaryWithQuery(query) {
        switchQG("glossary");
        glossCat = "all";
        glossCatBtns.forEach((b) => b.classList.toggle("is-active", b.getAttribute("data-glossary-cat") === "all"));
        if (glossSearch) glossSearch.value = query;
        renderGlossary();
        const sec = $("#quiz-glossary");
        if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
  }

  /* ------------------------------------------------------------------------
     6. Global Site Search Modal ('/' or Ctrl/Cmd + K)
     ------------------------------------------------------------------------ */
  function initSearchModal(curriculumApi, qgApi) {
    const backdrop = $("#search-modal");
    const openBtn = $("#open-search-btn");
    const closeBtn = $("#close-search-btn");
    const input = $("#global-search-input");
    const resultsEl = $("#global-search-results");
    if (!backdrop || !input || !resultsEl) return;

    const LAB_ITEMS = [
      { type: "実験室", title: "ラボ01：複素平面・極形式＆ド・モアブル実験室", desc: "加減乗除・極形式・べき乗・n乗根をドラッグ操作", action: () => switchLabTab("lab-plane", true) },
      { type: "実験室", title: "ラボ02：等角写像・メビウス変換＆翼型ラボ", desc: "z², 1/z, e^z, sin z, ケイリー変換, ジューコフスキー翼型", action: () => switchLabTab("lab-conformal", true) },
      { type: "実験室", title: "ラボ03：ドメインカラーリング・複素関数スタジオ", desc: "自由数式入力・色相マップ・零点/極/真性特異点/ガンマ関数", action: () => switchLabTab("lab-domain", true) },
      { type: "実験室", title: "ラボ04：複素線積分・コーシー＆留数シミュレーター", desc: "閉曲線ドラッグで数値線積分と留数定理2πiΣResを比較", action: () => switchLabTab("lab-contour", true) },
      { type: "実験室", title: "ラボ05：リーマン球面 ＆ マンデルブロ／ジュリア集合", desc: "3D立体射影と複素力学系フラクタル連動エクスプローラー", action: () => switchLabTab("lab-sphere", true) }
    ];

    const index = [
      ...DATA.CHAPTERS.map((c) => ({
        type: `第${c.num}章`,
        title: c.title,
        desc: `${c.level} · ${c.tagline}`,
        haystack: `${c.title} ${c.en} ${c.tagline} ${c.summary} ${c.level}`.toLowerCase(),
        action: () => curriculumApi.openChapter(c.id)
      })),
      ...LAB_ITEMS.map((l) => ({
        ...l,
        haystack: `${l.title} ${l.desc}`.toLowerCase()
      })),
      ...DATA.GLOSSARY.map((g) => ({
        type: "用語辞典",
        title: `${g.term} (${g.en})`,
        desc: g.def.replace(/\$+/g, ""),
        haystack: `${g.term} ${g.en} ${g.def} ${g.cat}`.toLowerCase(),
        action: () => qgApi.openGlossaryWithQuery(g.term)
      }))
    ];

    function openModal() {
      backdrop.hidden = false;
      input.value = "";
      renderResults("");
      window.setTimeout(() => input.focus(), 20);
    }

    function closeModal() {
      backdrop.hidden = true;
    }

    function renderResults(raw) {
      const q = raw.trim().toLowerCase();
      const hits = (q ? index.filter((item) => item.haystack.includes(q)) : index.slice(0, 8)).slice(0, 14);
      if (hits.length === 0) {
        resultsEl.innerHTML = `<p class="empty-msg">「${raw}」に一致する項目が見つかりませんでした。</p>`;
        return;
      }
      resultsEl.innerHTML = hits
        .map(
          (item, i) => `
          <button type="button" class="search-result-item" data-sr-idx="${i}">
            <span class="search-result-badge">${item.type}</span>
            <span class="search-result-text">
              <strong>${item.title}</strong>
              <small>${item.desc}</small>
            </span>
          </button>`
        )
        .join("");

      $$("[data-sr-idx]", resultsEl).forEach((btn) => {
        btn.addEventListener("click", () => {
          const hit = hits[parseInt(btn.getAttribute("data-sr-idx"), 10)];
          closeModal();
          if (hit && hit.action) hit.action();
        });
      });
    }

    if (openBtn) openBtn.addEventListener("click", openModal);
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal();
    });
    input.addEventListener("input", () => renderResults(input.value));

    document.addEventListener("keydown", (e) => {
      const inField = /^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement && document.activeElement.tagName) || "");
      if (((e.key === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !inField)) && backdrop.hidden) {
        e.preventDefault();
        openModal();
      } else if (e.key === "Escape" && !backdrop.hidden) {
        closeModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. Global Visitor Counter (Abacus API + CountAPI Backup + Daily Dedup + Personal)
     ------------------------------------------------------------------------ */
  function initVisitorCounter() {
    const headerCountEl = $("#header-visitor-count");
    const footerCountEl = $("#footer-visitor-count");
    const personalEl = $("#personal-visit-count");
    const statusDot = $("#vc-status-dot");
    const statusNote = $("#vc-status-note");

    // 1) Personal visit count (once per browser session)
    let personalVisits = 1;
    try {
      const prev = parseInt(window.localStorage.getItem(PERSONAL_VISIT_STORAGE) || "0", 10);
      const validPrev = Number.isFinite(prev) && prev >= 0 ? prev : 0;
      const alreadyInSession = window.sessionStorage.getItem(SESSION_VISIT_FLAG) === "1";
      personalVisits = alreadyInSession ? Math.max(1, validPrev) : validPrev + 1;
      window.localStorage.setItem(PERSONAL_VISIT_STORAGE, String(personalVisits));
      window.sessionStorage.setItem(SESSION_VISIT_FLAG, "1");
    } catch (_) {}

    if (personalEl) personalEl.textContent = personalVisits.toLocaleString("ja-JP");

    function renderGlobalCount(num, isLive, note) {
      const formatted = num.toLocaleString("ja-JP");
      if (headerCountEl) headerCountEl.textContent = formatted;
      if (footerCountEl) footerCountEl.textContent = formatted;
      if (statusDot) {
        statusDot.classList.toggle("is-live", isLive);
        statusDot.classList.toggle("is-fallback", !isLive);
      }
      if (statusNote) statusNote.textContent = note;
    }

    const now = new Date();
    const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

    let lastDay = null;
    let cachedCount = 0;
    try {
      lastDay = window.localStorage.getItem(VISITOR_DAY_STORAGE);
      const rawCache = parseInt(window.localStorage.getItem(VISITOR_LAST_COUNT_STORAGE) || "0", 10);
      if (Number.isFinite(rawCache) && rawCache > 0) cachedCount = rawCache;
    } catch (_) {}

    const isLocalHost =
      !/^https?:$/.test(window.location.protocol) ||
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1";
    const alreadyCountedToday = lastDay === today;

    function applyFallback() {
      const fallbackVal = cachedCount ? Math.max(cachedCount, personalVisits) : personalVisits;
      renderGlobalCount(
        fallbackVal,
        false,
        isLocalHost ? "ローカル環境（公開後に全体集計）" : "オフライン記録（ローカル表示）"
      );
    }

    if (typeof window.fetch !== "function" || !/^https?:$/.test(window.location.protocol)) {
      applyFallback();
      return;
    }

    function fetchWithTimeout(url, ms = 6500) {
      const controller = typeof AbortController === "function" ? new AbortController() : null;
      const timer = controller ? window.setTimeout(() => controller.abort(), ms) : 0;
      return window
        .fetch(url, {
          cache: "no-store",
          credentials: "omit",
          signal: controller ? controller.signal : undefined
        })
        .finally(() => {
          if (timer) window.clearTimeout(timer);
        });
    }

    function handleSuccess(rawValue, didHit) {
      const n = Number(rawValue);
      if (!Number.isFinite(n) || n < 0) {
        applyFallback();
        return;
      }
      const displayNum = Math.max(1, Math.floor(n));
      renderGlobalCount(
        displayNum,
        true,
        isLocalHost ? "全体集計（ローカル閲覧は非加算）" : "全訪問者リアルタイム集計"
      );
      try {
        window.localStorage.setItem(VISITOR_LAST_COUNT_STORAGE, String(displayNum));
        if (didHit && !alreadyCountedToday) {
          window.localStorage.setItem(VISITOR_DAY_STORAGE, today);
        }
      } catch (_) {}
    }

    function callBackupCountApi(mode) {
      const endpoint = mode === "hit" ? "hit" : "get";
      const url = `https://countapi.mileshilliard.com/api/v1/${endpoint}/${FALLBACK_COUNTAPI_KEY}`;
      return fetchWithTimeout(url)
        .then((res) => {
          if (res.status === 404 && endpoint === "get" && !isLocalHost) {
            return callBackupCountApi("hit");
          }
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.json();
        })
        .then((payload) => {
          if (payload && payload.value !== undefined) {
            handleSuccess(payload.value, endpoint === "hit");
          } else {
            applyFallback();
          }
        })
        .catch(() => applyFallback());
    }

    function callAbacus(mode) {
      const url = `${VISITOR_API_BASE}/${mode}/${VISITOR_NAMESPACE}/${VISITOR_KEY}`;
      return fetchWithTimeout(url)
        .then((res) => {
          if (res.status === 404 && mode === "get" && !isLocalHost) {
            return callAbacus("hit");
          }
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.json();
        })
        .then((payload) => {
          if (!payload || typeof payload !== "object") return;
          handleSuccess(payload.value, mode === "hit");
        })
        .catch(() => callBackupCountApi(mode));
    }

    const initialMode = isLocalHost || alreadyCountedToday ? "get" : "hit";
    callAbacus(initialMode);
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  function boot() {
    initThemeAndNav();
    initLabTabs();
    const curriculumApi = initCurriculum();
    initReferenceSection();
    const qgApi = initQuizAndGlossary();
    initSearchModal(curriculumApi, qgApi);
    initVisitorCounter();

    LABS.initHeroStage(registerRedraw);
    LABS.initLabPlane(registerRedraw);
    LABS.initLabConformal(registerRedraw);
    LABS.initLabDomain(registerRedraw);
    LABS.initLabContour(registerRedraw);
    LABS.initLabSphere(registerRedraw);

    renderMath(document.body);
    window.addEventListener("load", () => {
      renderMath(document.body);
      redrawAllCanvases();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
