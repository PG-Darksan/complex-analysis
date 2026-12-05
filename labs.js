/* ==========================================================================
   複素数・複素解析アトラス (Complex Analysis Atlas)
   Interactive Mathematical Laboratories (Hero Stage + 5 Full Laboratories)
   ========================================================================== */

(function (global) {
  "use strict";

  const M = global.CA_MATH;
  const PI = Math.PI;
  const TAU = 2 * Math.PI;

  function $(sel, root = document) {
    return root.querySelector(sel);
  }
  function $$(sel, root = document) {
    return Array.from(root.querySelectorAll(sel));
  }

  function getPalette() {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    if (dark) {
      return {
        dark: true,
        bg: "#0F1724",
        bgAlt: "#141E2F",
        grid: "rgba(148, 163, 184, 0.12)",
        gridBold: "rgba(148, 163, 184, 0.24)",
        axis: "rgba(226, 232, 240, 0.52)",
        text: "#E5ECF4",
        muted: "#94A3B8",
        primary: "#46B3D6",
        primarySoft: "rgba(70, 179, 214, 0.22)",
        warm: "#F29A52",
        warmSoft: "rgba(242, 154, 82, 0.22)",
        emerald: "#34D399",
        emeraldSoft: "rgba(52, 211, 153, 0.22)",
        crimson: "#FB7185",
        crimsonSoft: "rgba(251, 113, 133, 0.22)",
        unitCircle: "rgba(148, 163, 184, 0.36)"
      };
    }
    return {
      dark: false,
      bg: "#FCFBF8",
      bgAlt: "#F5F2EB",
      grid: "rgba(20, 27, 41, 0.08)",
      gridBold: "rgba(20, 27, 41, 0.15)",
      axis: "rgba(20, 27, 41, 0.45)",
      text: "#141B29",
      muted: "#5B6577",
      primary: "#0F5C78",
      primarySoft: "rgba(15, 92, 120, 0.15)",
      warm: "#C2591A",
      warmSoft: "rgba(194, 89, 26, 0.16)",
      emerald: "#177A5C",
      emeraldSoft: "rgba(23, 122, 92, 0.16)",
      crimson: "#BE2B45",
      crimsonSoft: "rgba(190, 43, 69, 0.16)",
      unitCircle: "rgba(20, 27, 41, 0.28)"
    };
  }

  function setupCanvas(canvas) {
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const w = Math.floor(rect.width);
    const h = Math.floor(rect.height);
    if (w <= 0 || h <= 0) return null;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h, dpr };
  }

  function drawArrow(ctx, x1, y1, x2, y2, color, width = 2.2, headLen = 9) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 1e-3) return;
    const ang = Math.atan2(dy, dx);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    const hl = Math.min(headLen, len * 0.45);
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - hl * Math.cos(ang - 0.42), y2 - hl * Math.sin(ang - 0.42));
    ctx.lineTo(x2 - hl * Math.cos(ang + 0.42), y2 - hl * Math.sin(ang + 0.42));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawHandle(ctx, x, y, color, label, pal, radius = 6.5) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, radius + 4, 0, TAU);
    ctx.fillStyle = pal.dark ? "rgba(255,255,255,0.08)" : "rgba(20,27,41,0.07)";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(x, y, radius, 0, TAU);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = pal.bg;
    ctx.stroke();

    if (label) {
      ctx.font = '600 12px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.text;
      ctx.fillText(label, x + radius + 5, y - radius - 1);
    }
    ctx.restore();
  }

  function drawComplexGrid(ctx, w, h, cx, cy, scale, pal, opts = {}) {
    const { showUnitCircle = true, step = 1, xLabel = "Re", yLabel = "Im" } = opts;
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, w, h);

    const minX = Math.floor(-cx / scale / step) * step;
    const maxX = Math.ceil((w - cx) / scale / step) * step;
    const minY = Math.floor(-(h - cy) / scale / step) * step;
    const maxY = Math.ceil(cy / scale / step) * step;

    ctx.lineWidth = 1;
    for (let x = minX; x <= maxX; x += step) {
      if (Math.abs(x) < 1e-6) continue;
      const px = cx + x * scale;
      ctx.strokeStyle = pal.grid;
      ctx.beginPath();
      ctx.moveTo(px, 0);
      ctx.lineTo(px, h);
      ctx.stroke();
    }
    for (let y = minY; y <= maxY; y += step) {
      if (Math.abs(y) < 1e-6) continue;
      const py = cy - y * scale;
      ctx.strokeStyle = pal.grid;
      ctx.beginPath();
      ctx.moveTo(0, py);
      ctx.lineTo(w, py);
      ctx.stroke();
    }

    if (showUnitCircle) {
      ctx.save();
      ctx.strokeStyle = pal.unitCircle;
      ctx.lineWidth = 1.25;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.arc(cx, cy, scale, 0, TAU);
      ctx.stroke();
      ctx.restore();
    }

    // Axes
    ctx.strokeStyle = pal.axis;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, cy);
    ctx.lineTo(w, cy);
    ctx.moveTo(cx, 0);
    ctx.lineTo(cx, h);
    ctx.stroke();

    // Axis ticks & labels
    ctx.font = '500 11px "JetBrains Mono", monospace';
    ctx.fillStyle = pal.muted;
    for (let x = minX; x <= maxX; x += step) {
      if (Math.abs(x) < 1e-6) continue;
      const px = cx + x * scale;
      if (px > 16 && px < w - 24) {
        ctx.fillText(String(Number(x.toFixed(1))), px - 4, Math.min(h - 6, Math.max(14, cy + 14)));
      }
    }
    for (let y = minY; y <= maxY; y += step) {
      if (Math.abs(y) < 1e-6) continue;
      const py = cy - y * scale;
      if (py > 14 && py < h - 14) {
        const txt = y === 1 ? "i" : y === -1 ? "-i" : `${Number(y.toFixed(1))}i`;
        ctx.fillText(txt, Math.min(w - 30, Math.max(6, cx + 6)), py + 4);
      }
    }

    ctx.font = '600 11px "JetBrains Mono", monospace';
    ctx.fillStyle = pal.text;
    ctx.fillText(xLabel, w - 26, Math.max(16, cy - 8));
    ctx.fillText(yLabel, Math.min(w - 26, cx + 8), 16);
  }

  function pointerToCanvas(canvas, e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  }

  /* ========================================================================
     0. Hero Live Complex Plane Stage
     ======================================================================== */
  function initHeroStage(registerRedraw) {
    const canvas = $("#hero-canvas");
    if (!canvas) return;

    const state = {
      mode: "euler", // euler | roots | spiral | fourier
      z: M.fromPolar(1.0, PI / 3),
      animating: true,
      angle: PI / 3,
      dragging: false
    };

    const readoutEl = $("#hero-readout");
    const playBtn = $("#hero-play-btn");
    const presetBtns = $$("[data-hero-preset]");

    function setPreset(mode) {
      state.mode = mode;
      presetBtns.forEach((b) => b.classList.toggle("is-active", b.getAttribute("data-hero-preset") === mode));
      if (mode === "euler") {
        state.z = M.fromPolar(1, state.angle);
      } else if (mode === "spiral") {
        state.z = M.fromPolar(0.86, 0.55);
      } else if (mode === "roots") {
        state.z = M.fromPolar(1, PI / 3);
      } else if (mode === "fourier") {
        state.z = M.fromPolar(1, state.angle);
      }
      draw();
    }

    presetBtns.forEach((btn) => {
      btn.addEventListener("click", () => setPreset(btn.getAttribute("data-hero-preset")));
    });

    if (playBtn) {
      playBtn.addEventListener("click", () => {
        state.animating = !state.animating;
        playBtn.textContent = state.animating ? "一時停止" : "回転再生";
      });
    }

    function getMetric(w, h) {
      const cx = w * 0.5;
      const cy = h * 0.52;
      const scale = Math.min(w, h) * 0.29;
      return { cx, cy, scale };
    }

    function draw() {
      const env = setupCanvas(canvas);
      if (!env) return;
      const { ctx, w, h } = env;
      const pal = getPalette();
      const { cx, cy, scale } = getMetric(w, h);

      drawComplexGrid(ctx, w, h, cx, cy, scale, pal, { showUnitCircle: true, step: 1 });

      const toScreen = (z) => ({ x: cx + z.re * scale, y: cy - z.im * scale });

      if (state.mode === "euler") {
        const theta = M.arg(state.z);
        const r = M.abs(state.z);
        const pt = toScreen(state.z);

        // Angle sector
        ctx.save();
        ctx.fillStyle = pal.warmSoft;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, Math.min(scale * 0.42, r * scale * 0.6), 0, -theta, theta > 0);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = pal.warm;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(cx, cy, Math.min(scale * 0.42, r * scale * 0.6), 0, -theta, theta > 0);
        ctx.stroke();

        // Real / Imag projections
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = pal.emerald;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(pt.x, pt.y);
        ctx.lineTo(pt.x, cy);
        ctx.stroke();

        ctx.strokeStyle = pal.primary;
        ctx.beginPath();
        ctx.moveTo(pt.x, pt.y);
        ctx.lineTo(cx, pt.y);
        ctx.stroke();
        ctx.setLineDash([]);

        // Real leg & imag leg highlights
        ctx.strokeStyle = pal.emerald;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(pt.x, cy);
        ctx.stroke();

        // Conjugate point
        const conjPt = toScreen(M.conj(state.z));
        ctx.setLineDash([3, 4]);
        ctx.strokeStyle = pal.muted;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(conjPt.x, conjPt.y);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.arc(conjPt.x, conjPt.y, 4, 0, TAU);
        ctx.fillStyle = pal.muted;
        ctx.fill();
        ctx.font = '500 11px "JetBrains Mono", monospace';
        ctx.fillText("z̄", conjPt.x + 7, conjPt.y + 4);
        ctx.restore();

        drawArrow(ctx, cx, cy, pt.x, pt.y, pal.primary, 2.6);
        drawHandle(ctx, pt.x, pt.y, pal.warm, "z", pal, 7);

        if (readoutEl) {
          readoutEl.textContent = `z = ${M.formatComplex(state.z, 2)}   |z| = ${r.toFixed(2)}   θ = ${M.formatAnglePi(theta)} (${((theta * 180) / PI).toFixed(0)}°)`;
        }
      } else if (state.mode === "roots") {
        const n = 6;
        const baseTheta = state.angle * 0.5;
        const pts = [];
        for (let k = 0; k < n; k++) {
          const ang = baseTheta + (TAU * k) / n;
          const z = M.fromPolar(1, ang);
          pts.push({ z, p: toScreen(z), k });
        }

        // Polygon fill
        ctx.save();
        ctx.fillStyle = pal.primarySoft;
        ctx.strokeStyle = pal.primary;
        ctx.lineWidth = 2;
        ctx.beginPath();
        pts.forEach((item, idx) => {
          if (idx === 0) ctx.moveTo(item.p.x, item.p.y);
          else ctx.lineTo(item.p.x, item.p.y);
        });
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        pts.forEach((item, idx) => {
          drawArrow(ctx, cx, cy, item.p.x, item.p.y, idx === 0 ? pal.warm : pal.primary, idx === 0 ? 2.2 : 1.4, 7);
          drawHandle(ctx, item.p.x, item.p.y, idx === 0 ? pal.warm : pal.emerald, `ζ${idx}`, pal, idx === 0 ? 6 : 4.5);
        });

        if (readoutEl) {
          const normAng = Math.atan2(Math.sin(baseTheta * 6), Math.cos(baseTheta * 6));
          readoutEl.textContent = `z⁶ = e^{i·${M.formatAnglePi(normAng)}} の6乗根（正六角形） · 重心 Σζₖ = 0`;
        }
      } else if (state.mode === "spiral") {
        const pts = [];
        let cur = M.C(1, 0);
        for (let k = 0; k <= 12; k++) {
          pts.push({ k, z: cur, p: toScreen(cur) });
          cur = M.mul(cur, state.z);
        }

        ctx.save();
        ctx.strokeStyle = pal.primary;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        pts.forEach((item, idx) => {
          if (idx === 0) ctx.moveTo(item.p.x, item.p.y);
          else ctx.lineTo(item.p.x, item.p.y);
        });
        ctx.stroke();
        ctx.restore();

        pts.forEach((item) => {
          if (item.k === 1) return;
          ctx.beginPath();
          ctx.arc(item.p.x, item.p.y, item.k === 0 ? 4 : 3.5, 0, TAU);
          ctx.fillStyle = item.k === 0 ? pal.muted : pal.emerald;
          ctx.fill();
          if (item.k <= 5) {
            ctx.font = '500 10px "JetBrains Mono", monospace';
            ctx.fillStyle = pal.muted;
            ctx.fillText(`z^${item.k}`, item.p.x + 6, item.p.y - 4);
          }
        });

        const p1 = toScreen(state.z);
        drawArrow(ctx, cx, cy, p1.x, p1.y, pal.warm, 2.5);
        drawHandle(ctx, p1.x, p1.y, pal.warm, "z¹ (ドラッグ)", pal, 7);

        const r = M.abs(state.z);
        const behavior = r < 0.98 ? "原点へ収束渦" : r > 1.02 ? "無限遠へ発散渦" : "単位円上を回転";
        if (readoutEl) {
          readoutEl.textContent = `zⁿ 軌道（n=0..12）  |z| = ${r.toFixed(2)}  θ = ${M.formatAnglePi(M.arg(state.z))}  [${behavior}]`;
        }
      } else if (state.mode === "fourier") {
        // Epicycle: e^(i t) + 0.42 e^(i 3 t) + 0.2 e^(-i 2 t)
        const trace = [];
        const samples = 220;
        for (let k = 0; k <= samples; k++) {
          const t = (TAU * k) / samples;
          const v = M.add(
            M.add(M.fromPolar(0.88, t), M.fromPolar(0.38, 3 * t)),
            M.fromPolar(0.18, -2 * t)
          );
          trace.push(toScreen(v));
        }
        ctx.save();
        ctx.strokeStyle = pal.primarySoft;
        ctx.lineWidth = 4;
        ctx.beginPath();
        trace.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
        ctx.closePath();
        ctx.stroke();

        ctx.strokeStyle = pal.primary;
        ctx.lineWidth = 1.8;
        ctx.stroke();

        const t = state.angle;
        const v1 = M.fromPolar(0.88, t);
        const v2 = M.add(v1, M.fromPolar(0.38, 3 * t));
        const v3 = M.add(v2, M.fromPolar(0.18, -2 * t));
        const p1 = toScreen(v1);
        const p2 = toScreen(v2);
        const p3 = toScreen(v3);

        // Epicycle circles
        ctx.strokeStyle = pal.gridBold;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, 0.38 * scale, 0, TAU);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(p2.x, p2.y, 0.18 * scale, 0, TAU);
        ctx.stroke();
        ctx.restore();

        drawArrow(ctx, cx, cy, p1.x, p1.y, pal.emerald, 2.0, 7);
        drawArrow(ctx, p1.x, p1.y, p2.x, p2.y, pal.primary, 2.0, 7);
        drawArrow(ctx, p2.x, p2.y, p3.x, p3.y, pal.warm, 2.2, 7);
        drawHandle(ctx, p3.x, p3.y, pal.warm, "f(t)", pal, 6);

        if (readoutEl) {
          readoutEl.textContent = `フーリエ複素周転円: 0.88e^{it} + 0.38e^{3it} + 0.18e^{-2it}   t = ${M.formatAnglePi(M.arg(M.fromPolar(1, t)))}`;
        }
      }
    }

    function updateFromPointer(e) {
      const rect = canvas.getBoundingClientRect();
      const { cx, cy, scale } = getMetric(rect.width, rect.height);
      const pt = pointerToCanvas(canvas, e);
      const re = Math.max(-1.65, Math.min(1.65, (pt.x - cx) / scale));
      const im = Math.max(-1.65, Math.min(1.65, (cy - pt.y) / scale));
      if (state.mode === "euler" || state.mode === "spiral") {
        state.z = M.C(re, im);
        state.angle = M.arg(state.z);
        draw();
      }
    }

    canvas.addEventListener("pointerdown", (e) => {
      if (state.mode === "euler" || state.mode === "spiral") {
        state.dragging = true;
        state.animating = false;
        if (playBtn) playBtn.textContent = "回転再生";
        canvas.setPointerCapture(e.pointerId);
        updateFromPointer(e);
      }
    });
    canvas.addEventListener("pointermove", (e) => {
      if (state.dragging) updateFromPointer(e);
    });
    canvas.addEventListener("pointerup", () => {
      state.dragging = false;
    });

    let lastTs = 0;
    function tick(ts) {
      if (lastTs === 0) lastTs = ts;
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      if (state.animating && !state.dragging) {
        state.angle += dt * 0.72;
        if (state.mode === "euler") {
          const r = M.abs(state.z) || 1;
          state.z = M.fromPolar(r, state.angle);
        } else if (state.mode === "spiral") {
          const r = M.abs(state.z);
          state.z = M.fromPolar(r, state.angle * 0.45);
        }
        draw();
      }
      window.requestAnimationFrame(tick);
    }

    registerRedraw(draw);
    draw();
    window.requestAnimationFrame(tick);
  }

  /* ========================================================================
     Lab 01: Complex Plane, Polar Form & De Moivre's Theorem Playground
     ======================================================================== */
  function initLabPlane(registerRedraw) {
    const canvas = $("#lab1-canvas");
    if (!canvas) return;

    const state = {
      mode: "mul", // add | mul | div | pow | roots
      z1: M.C(1.2, 0.9),
      z2: M.C(0.7, 1.1),
      n: 4,
      dragging: null
    };

    const modeBtns = $$("[data-lab1-mode]");
    const nSlider = $("#lab1-n");
    const nValue = $("#lab1-n-val");
    const nGroup = $("#lab1-n-group");
    const readout = $("#lab1-readout");
    const resetBtn = $("#lab1-reset");

    function updateControls() {
      modeBtns.forEach((b) => b.classList.toggle("is-active", b.getAttribute("data-lab1-mode") === state.mode));
      const needsN = state.mode === "pow" || state.mode === "roots";
      if (nGroup) nGroup.hidden = !needsN;
      if (nSlider) {
        nSlider.min = state.mode === "roots" ? "2" : "-6";
        nSlider.max = "12";
        if (state.mode === "roots" && state.n < 2) state.n = 4;
        nSlider.value = String(state.n);
      }
      if (nValue) nValue.textContent = `n = ${state.n}`;
    }

    modeBtns.forEach((b) => {
      b.addEventListener("click", () => {
        state.mode = b.getAttribute("data-lab1-mode");
        updateControls();
        draw();
      });
    });

    if (nSlider) {
      nSlider.addEventListener("input", () => {
        state.n = parseInt(nSlider.value, 10);
        if (nValue) nValue.textContent = `n = ${state.n}`;
        draw();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.z1 = M.C(1.2, 0.9);
        state.z2 = M.C(0.7, 1.1);
        state.n = 4;
        updateControls();
        draw();
      });
    }

    function getMetric(w, h) {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const scale = Math.min(w, h) / 7.2;
      return { cx, cy, scale };
    }

    function draw() {
      const env = setupCanvas(canvas);
      if (!env) return;
      const { ctx, w, h } = env;
      const pal = getPalette();
      const { cx, cy, scale } = getMetric(w, h);
      const toS = (z) => ({ x: cx + z.re * scale, y: cy - z.im * scale });

      drawComplexGrid(ctx, w, h, cx, cy, scale, pal, { showUnitCircle: true, step: 1 });

      const p1 = toS(state.z1);
      const p2 = toS(state.z2);
      const r1 = M.abs(state.z1), t1 = M.arg(state.z1);
      const r2 = M.abs(state.z2), t2 = M.arg(state.z2);

      let resultHTML = "";

      if (state.mode === "add") {
        const res = M.add(state.z1, state.z2);
        const pr = toS(res);

        // Parallelogram
        ctx.save();
        ctx.fillStyle = pal.warmSoft;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(p1.x, p1.y);
        ctx.lineTo(pr.x, pr.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.closePath();
        ctx.fill();

        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = pal.muted;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(pr.x, pr.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
        ctx.restore();

        drawArrow(ctx, cx, cy, p1.x, p1.y, pal.primary, 2.3);
        drawArrow(ctx, cx, cy, p2.x, p2.y, pal.emerald, 2.3);
        drawArrow(ctx, cx, cy, pr.x, pr.y, pal.warm, 2.8);
        drawHandle(ctx, p1.x, p1.y, pal.primary, "z₁", pal);
        drawHandle(ctx, p2.x, p2.y, pal.emerald, "z₂", pal);
        drawHandle(ctx, pr.x, pr.y, pal.warm, "z₁ + z₂", pal, 5.5);

        resultHTML = `
          <div class="metric-row"><span>z₁</span><strong class="mono">${M.formatComplex(state.z1)}</strong></div>
          <div class="metric-row"><span>z₂</span><strong class="mono">${M.formatComplex(state.z2)}</strong></div>
          <div class="metric-row is-highlight"><span>z₁ + z₂</span><strong class="mono">${M.formatComplex(res)}</strong></div>
          <div class="metric-row"><span>三角不等式</span><strong class="mono">${M.abs(res).toFixed(2)} ≤ ${(r1 + r2).toFixed(2)}</strong></div>
        `;
      } else if (state.mode === "mul" || state.mode === "div") {
        const isMul = state.mode === "mul";
        const res = isMul ? M.mul(state.z1, state.z2) : M.div(state.z1, state.z2);
        const pr = toS(res);
        const rr = M.abs(res);
        const tr = M.arg(res);

        // Angle arcs
        ctx.save();
        ctx.lineWidth = 2;
        ctx.strokeStyle = pal.primary;
        ctx.beginPath();
        ctx.arc(cx, cy, 24, 0, -t1, t1 > 0);
        ctx.stroke();

        ctx.strokeStyle = pal.emerald;
        ctx.beginPath();
        ctx.arc(cx, cy, 34, 0, -t2, t2 > 0);
        ctx.stroke();

        ctx.strokeStyle = pal.warm;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(cx, cy, 44, 0, -tr, tr > 0);
        ctx.stroke();
        ctx.restore();

        drawArrow(ctx, cx, cy, p1.x, p1.y, pal.primary, 2.3);
        drawArrow(ctx, cx, cy, p2.x, p2.y, pal.emerald, 2.3);
        if (M.isValid(res)) {
          drawArrow(ctx, cx, cy, pr.x, pr.y, pal.warm, 2.8);
          drawHandle(ctx, pr.x, pr.y, pal.warm, isMul ? "z₁·z₂" : "z₁/z₂", pal, 5.5);
        }
        drawHandle(ctx, p1.x, p1.y, pal.primary, "z₁", pal);
        drawHandle(ctx, p2.x, p2.y, pal.emerald, "z₂", pal);

        const opSym = isMul ? "×" : "÷";
        const angSym = isMul ? "+" : "−";
        resultHTML = `
          <div class="metric-row"><span>z₁ (極形式)</span><strong class="mono">${r1.toFixed(2)}·e^{i·${M.formatAnglePi(t1)}}</strong></div>
          <div class="metric-row"><span>z₂ (極形式)</span><strong class="mono">${r2.toFixed(2)}·e^{i·${M.formatAnglePi(t2)}}</strong></div>
          <div class="metric-row is-highlight"><span>${isMul ? "z₁·z₂" : "z₁ / z₂"}</span><strong class="mono">${M.formatComplex(res)}</strong></div>
          <div class="metric-row"><span>絶対値の${isMul ? "積" : "商"}</span><strong class="mono">${r1.toFixed(2)} ${opSym} ${r2.toFixed(2)} = ${rr.toFixed(2)}</strong></div>
          <div class="metric-row"><span>偏角の${isMul ? "和" : "差"}</span><strong class="mono">${((t1 * 180) / PI).toFixed(0)}° ${angSym} ${((t2 * 180) / PI).toFixed(0)}° ≡ ${((tr * 180) / PI).toFixed(0)}°</strong></div>
          <div class="metric-row"><span>z₁ の2×2行列表現</span><strong class="mono">[${state.z1.re.toFixed(1)}, ${(-state.z1.im).toFixed(1)}; ${state.z1.im.toFixed(1)}, ${state.z1.re.toFixed(1)}]</strong></div>
        `;
      } else if (state.mode === "pow") {
        const n = state.n;
        const res = M.powInt(state.z1, n);
        const pr = toS(res);

        // Draw intermediate powers if n >= 2
        if (n >= 2) {
          ctx.save();
          ctx.strokeStyle = pal.primarySoft;
          ctx.lineWidth = 2;
          ctx.beginPath();
          let cur = M.C(1, 0);
          const p0 = toS(cur);
          ctx.moveTo(p0.x, p0.y);
          for (let k = 1; k <= n; k++) {
            cur = M.mul(cur, state.z1);
            const pk = toS(cur);
            ctx.lineTo(pk.x, pk.y);
          }
          ctx.stroke();

          cur = M.C(1, 0);
          for (let k = 0; k <= n; k++) {
            const pk = toS(cur);
            if (k > 1 && k < n) {
              ctx.beginPath();
              ctx.arc(pk.x, pk.y, 3.5, 0, TAU);
              ctx.fillStyle = pal.emerald;
              ctx.fill();
            }
            cur = M.mul(cur, state.z1);
          }
          ctx.restore();
        }

        drawArrow(ctx, cx, cy, p1.x, p1.y, pal.primary, 2.3);
        if (M.isValid(res)) {
          drawArrow(ctx, cx, cy, pr.x, pr.y, pal.warm, 2.8);
          drawHandle(ctx, pr.x, pr.y, pal.warm, `z₁^${n}`, pal, 6);
        }
        drawHandle(ctx, p1.x, p1.y, pal.primary, "z₁", pal);

        resultHTML = `
          <div class="metric-row"><span>底 z₁</span><strong class="mono">${M.formatComplex(state.z1)} (r=${r1.toFixed(2)}, θ=${((t1 * 180) / PI).toFixed(0)}°)</strong></div>
          <div class="metric-row is-highlight"><span>z₁^(${n})</span><strong class="mono">${M.formatComplex(res)}</strong></div>
          <div class="metric-row"><span>絶対値 r^n</span><strong class="mono">${Math.pow(r1, n).toFixed(3)}</strong></div>
          <div class="metric-row"><span>偏角 nθ</span><strong class="mono">${((n * t1 * 180) / PI).toFixed(0)}° (主値 ${((M.arg(res) * 180) / PI).toFixed(0)}°)</strong></div>
        `;
      } else if (state.mode === "roots") {
        const n = Math.max(2, state.n);
        const rootR = Math.pow(Math.max(1e-6, r1), 1 / n);
        const roots = [];
        for (let k = 0; k < n; k++) {
          const ang = (t1 + TAU * k) / n;
          const rk = M.fromPolar(rootR, ang);
          roots.push({ k, z: rk, p: toS(rk) });
        }

        // Circle of radius r^(1/n)
        ctx.save();
        ctx.strokeStyle = pal.emerald;
        ctx.lineWidth = 1.4;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.arc(cx, cy, rootR * scale, 0, TAU);
        ctx.stroke();
        ctx.setLineDash([]);

        // Regular n-gon
        ctx.fillStyle = pal.emeraldSoft;
        ctx.strokeStyle = pal.emerald;
        ctx.lineWidth = 2;
        ctx.beginPath();
        roots.forEach((item, idx) => (idx === 0 ? ctx.moveTo(item.p.x, item.p.y) : ctx.lineTo(item.p.x, item.p.y)));
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        drawArrow(ctx, cx, cy, p1.x, p1.y, pal.primary, 2.3);
        roots.forEach((item) => {
          drawArrow(ctx, cx, cy, item.p.x, item.p.y, pal.emerald, 1.5, 6);
          drawHandle(ctx, item.p.x, item.p.y, item.k === 0 ? pal.warm : pal.emerald, `w${item.k}`, pal, item.k === 0 ? 5.5 : 4.2);
        });
        drawHandle(ctx, p1.x, p1.y, pal.primary, "z₁ (ドラッグ)", pal);

        resultHTML = `
          <div class="metric-row"><span>方程式</span><strong class="mono">w^${n} = z₁ = ${M.formatComplex(state.z1)}</strong></div>
          <div class="metric-row is-highlight"><span>解の半径 |wₖ| = r^(1/${n})</span><strong class="mono">${rootR.toFixed(3)}</strong></div>
          <div class="metric-row"><span>主根 w₀</span><strong class="mono">${M.formatComplex(roots[0].z)}</strong></div>
          <div class="metric-row"><span>隣接角の差 2π/${n}</span><strong class="mono">${(360 / n).toFixed(1)}°（正${n}角形）</strong></div>
        `;
      }

      if (readout) readout.innerHTML = resultHTML;
    }

    canvas.addEventListener("pointerdown", (e) => {
      const rect = canvas.getBoundingClientRect();
      const { cx, cy, scale } = getMetric(rect.width, rect.height);
      const pt = pointerToCanvas(canvas, e);
      const p1 = { x: cx + state.z1.re * scale, y: cy - state.z1.im * scale };
      const p2 = { x: cx + state.z2.re * scale, y: cy - state.z2.im * scale };
      const d1 = Math.hypot(pt.x - p1.x, pt.y - p1.y);
      const d2 = Math.hypot(pt.x - p2.x, pt.y - p2.y);
      const usesZ2 = state.mode === "add" || state.mode === "mul" || state.mode === "div";

      if (usesZ2 && d2 < d1 && d2 < 34) {
        state.dragging = "z2";
      } else if (d1 < 34 || !usesZ2) {
        state.dragging = "z1";
      } else {
        state.dragging = d1 <= d2 ? "z1" : "z2";
      }
      canvas.setPointerCapture(e.pointerId);
      movePoint(e);
    });

    function movePoint(e) {
      if (!state.dragging) return;
      const rect = canvas.getBoundingClientRect();
      const { cx, cy, scale } = getMetric(rect.width, rect.height);
      const pt = pointerToCanvas(canvas, e);
      const re = Math.max(-3.2, Math.min(3.2, (pt.x - cx) / scale));
      const im = Math.max(-3.2, Math.min(3.2, (cy - pt.y) / scale));
      if (state.dragging === "z1") state.z1 = M.C(re, im);
      else state.z2 = M.C(re, im);
      draw();
    }

    canvas.addEventListener("pointermove", movePoint);
    canvas.addEventListener("pointerup", () => {
      state.dragging = null;
    });

    updateControls();
    registerRedraw(draw);
    draw();
  }

  /* ========================================================================
     Lab 02: Conformal Mappings, Möbius & Joukowsky Airfoil Laboratory
     ======================================================================== */
  function initLabConformal(registerRedraw) {
    const zCanvas = $("#lab2-z-canvas");
    const wCanvas = $("#lab2-w-canvas");
    if (!zCanvas || !wCanvas) return;

    const MAPS = {
      z2: {
        label: "w = z²",
        fn: (z) => M.mul(z, z),
        zScaleDiv: 5.2,
        wScaleDiv: 7.5,
        grid: "cartesian",
        note: "原点以外で等角。直交格子が互いに直交する放物線群に写り、原点で角度が2倍に開く。"
      },
      inv: {
        label: "w = 1 / z",
        fn: (z) => M.inv(z),
        zScaleDiv: 5.2,
        wScaleDiv: 5.2,
        grid: "cartesian",
        note: "反転写像。原点を通らない直線は原点を通る円へ、単位円の内部は外部へ写る。"
      },
      exp: {
        label: "w = eᶻ",
        fn: (z) => M.exp(z),
        zScaleDiv: 6.4,
        wScaleDiv: 7.0,
        grid: "cartesian",
        note: "垂直線 x=const が同心円 |w|=eˣ に、水平線 y=const が放射状半直線に写る。"
      },
      sin: {
        label: "w = sin z",
        fn: (z) => M.sin(z),
        zScaleDiv: 5.8,
        wScaleDiv: 7.2,
        grid: "cartesian",
        note: "直交格子が焦点 ±1 を共有する共焦点楕円と双曲線の美しい直交網に写る。"
      },
      cayley: {
        label: "w = (z − i) / (z + i)",
        fn: (z) => M.div(M.sub(z, M.C(0, 1)), M.add(z, M.C(0, 1))),
        zScaleDiv: 6.2,
        wScaleDiv: 3.4,
        grid: "upper",
        note: "ケイリー変換（メビウス変換）。上半平面 Im(z)>0 全体が単位円板 |w|<1 内部へ完全に収まる！"
      },
      joukowsky: {
        label: "w = ½(z + 1/z)（翼型）",
        fn: (z) => M.scale(M.add(z, M.inv(z)), 0.5),
        zScaleDiv: 5.0,
        wScaleDiv: 5.0,
        grid: "airfoil",
        note: "ジューコフスキー変換。点 z=1 を通り中心を左上にずらした円が、飛行機の翼断面（翼型）に大変身！"
      }
    };

    const state = {
      mapKey: "z2",
      probe: M.C(0.9, 0.7),
      airfoilCenter: M.C(-0.14, 0.18),
      dragging: false
    };

    const mapBtns = $$("[data-lab2-map]");
    const readout = $("#lab2-readout");
    const noteEl = $("#lab2-note");

    function selectMap(key) {
      state.mapKey = key;
      mapBtns.forEach((b) => b.classList.toggle("is-active", b.getAttribute("data-lab2-map") === key));
      if (key === "cayley") state.probe = M.C(0.6, 1.1);
      else if (key === "joukowsky") state.probe = M.C(-0.14, 0.18);
      else state.probe = M.C(0.9, 0.7);
      if (noteEl) noteEl.textContent = MAPS[key].note;
      draw();
    }

    mapBtns.forEach((b) => b.addEventListener("click", () => selectMap(b.getAttribute("data-lab2-map"))));

    function drawMappedCurve(ctx, pts, fn, wMetric, color, width = 1.6) {
      const { cx, cy, scale } = wMetric;
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      let started = false;
      let prevX = 0, prevY = 0;

      for (let i = 0; i < pts.length; i++) {
        const w = fn(pts[i]);
        if (!M.isValid(w) || M.abs(w) > 40) {
          started = false;
          continue;
        }
        const px = cx + w.re * scale;
        const py = cy - w.im * scale;
        if (started && Math.hypot(px - prevX, py - prevY) > 120) {
          started = false;
        }
        if (!started) {
          ctx.moveTo(px, py);
          started = true;
        } else {
          ctx.lineTo(px, py);
        }
        prevX = px;
        prevY = py;
      }
      ctx.stroke();
      ctx.restore();
    }

    function draw() {
      const zEnv = setupCanvas(zCanvas);
      const wEnv = setupCanvas(wCanvas);
      if (!zEnv || !wEnv) return;
      const pal = getPalette();
      const map = MAPS[state.mapKey];

      const zMetric = { cx: zEnv.w * 0.5, cy: zEnv.h * 0.5, scale: Math.min(zEnv.w, zEnv.h) / map.zScaleDiv };
      const wMetric = { cx: wEnv.w * 0.5, cy: wEnv.h * 0.5, scale: Math.min(wEnv.w, wEnv.h) / map.wScaleDiv };

      drawComplexGrid(zEnv.ctx, zEnv.w, zEnv.h, zMetric.cx, zMetric.cy, zMetric.scale, pal, {
        showUnitCircle: true,
        step: 1,
        xLabel: "Re(z)",
        yLabel: "Im(z)"
      });
      drawComplexGrid(wEnv.ctx, wEnv.w, wEnv.h, wMetric.cx, wMetric.cy, wMetric.scale, pal, {
        showUnitCircle: true,
        step: 1,
        xLabel: "Re(w)",
        yLabel: "Im(w)"
      });

      const zToS = (z) => ({ x: zMetric.cx + z.re * zMetric.scale, y: zMetric.cy - z.im * zMetric.scale });
      const wToS = (w) => ({ x: wMetric.cx + w.re * wMetric.scale, y: wMetric.cy - w.im * wMetric.scale });

      const vCol = pal.primary;
      const hCol = pal.emerald;

      if (map.grid === "cartesian") {
        // Vertical lines x = const (primary), Horizontal lines y = const (emerald)
        const vals = [-1.6, -1.2, -0.8, -0.4, 0, 0.4, 0.8, 1.2, 1.6];
        vals.forEach((x) => {
          const pts = [];
          for (let k = 0; k <= 80; k++) pts.push(M.C(x, -1.8 + (3.6 * k) / 80));
          drawMappedCurve(zEnv.ctx, pts, (z) => z, zMetric, vCol, 1.2);
          drawMappedCurve(wEnv.ctx, pts, map.fn, wMetric, vCol, 1.5);
        });
        vals.forEach((y) => {
          const pts = [];
          for (let k = 0; k <= 80; k++) pts.push(M.C(-1.8 + (3.6 * k) / 80, y));
          drawMappedCurve(zEnv.ctx, pts, (z) => z, zMetric, hCol, 1.2);
          drawMappedCurve(wEnv.ctx, pts, map.fn, wMetric, hCol, 1.5);
        });
      } else if (map.grid === "upper") {
        // Upper half plane grid
        const xs = [-2.0, -1.2, -0.6, 0, 0.6, 1.2, 2.0];
        const ys = [0, 0.35, 0.75, 1.25, 2.0];
        xs.forEach((x) => {
          const pts = [];
          for (let k = 0; k <= 80; k++) pts.push(M.C(x, (3.2 * k) / 80));
          drawMappedCurve(zEnv.ctx, pts, (z) => z, zMetric, vCol, 1.3);
          drawMappedCurve(wEnv.ctx, pts, map.fn, wMetric, vCol, 1.5);
        });
        ys.forEach((y) => {
          const pts = [];
          for (let k = 0; k <= 100; k++) pts.push(M.C(-4 + (8 * k) / 100, y));
          drawMappedCurve(zEnv.ctx, pts, (z) => z, zMetric, y === 0 ? pal.warm : hCol, y === 0 ? 2.2 : 1.3);
          drawMappedCurve(wEnv.ctx, pts, map.fn, wMetric, y === 0 ? pal.warm : hCol, y === 0 ? 2.2 : 1.5);
        });
      } else if (map.grid === "airfoil") {
        // Circle passing through z = 1 centered at state.probe (clamped near origin)
        const c = state.probe;
        const R = M.abs(M.sub(M.C(1, 0), c));
        const circlePts = [];
        for (let k = 0; k <= 160; k++) {
          const ang = (TAU * k) / 160;
          circlePts.push(M.add(c, M.fromPolar(R, ang)));
        }
        // Concentric outer flow circles
        [1.18, 1.42].forEach((mult) => {
          const outer = [];
          for (let k = 0; k <= 120; k++) {
            const ang = (TAU * k) / 120;
            outer.push(M.add(c, M.fromPolar(R * mult, ang)));
          }
          drawMappedCurve(zEnv.ctx, outer, (z) => z, zMetric, pal.gridBold, 1.2);
          drawMappedCurve(wEnv.ctx, outer, map.fn, wMetric, pal.primary, 1.25);
        });

        // Fill airfoil in w-plane
        wEnv.ctx.save();
        wEnv.ctx.fillStyle = pal.warmSoft;
        wEnv.ctx.beginPath();
        circlePts.forEach((pt, idx) => {
          const w = map.fn(pt);
          const s = wToS(w);
          if (idx === 0) wEnv.ctx.moveTo(s.x, s.y);
          else wEnv.ctx.lineTo(s.x, s.y);
        });
        wEnv.ctx.closePath();
        wEnv.ctx.fill();
        wEnv.ctx.restore();

        drawMappedCurve(zEnv.ctx, circlePts, (z) => z, zMetric, pal.warm, 2.4);
        drawMappedCurve(wEnv.ctx, circlePts, map.fn, wMetric, pal.warm, 2.6);

        // Anchor point z = 1
        const pAnchor = zToS(M.C(1, 0));
        drawHandle(zEnv.ctx, pAnchor.x, pAnchor.y, pal.emerald, "1 (後縁)", pal, 4.5);
        const pCenter = zToS(c);
        drawHandle(zEnv.ctx, pCenter.x, pCenter.y, pal.warm, "中心 (ドラッグ)", pal, 7);

        if (readout) {
          readout.innerHTML = `
            <div class="metric-row"><span>円の中心 c</span><strong class="mono">${M.formatComplex(c, 2)}</strong></div>
            <div class="metric-row"><span>円の半径 R = |1−c|</span><strong class="mono">${R.toFixed(3)}</strong></div>
            <div class="metric-row is-highlight"><span>翼の厚み / 反り</span><strong class="mono">Re(c)で厚み · Im(c)で反り調整</strong></div>
          `;
        }
        return;
      }

      // Local orthogonal tangent crosshair at state.probe to demonstrate angle preservation!
      const z0 = state.probe;
      const w0 = map.fn(z0);
      const df = M.diff(map.fn, z0, 1e-4);
      const eps = 0.24;

      const pz0 = zToS(z0);
      const pzx = zToS(M.add(z0, M.C(eps, 0)));
      const pzy = zToS(M.add(z0, M.C(0, eps)));
      drawArrow(zEnv.ctx, pz0.x, pz0.y, pzx.x, pzx.y, pal.warm, 2.6, 8);
      drawArrow(zEnv.ctx, pz0.x, pz0.y, pzy.x, pzy.y, pal.crimson, 2.6, 8);
      drawHandle(zEnv.ctx, pz0.x, pz0.y, pal.warm, "z₀ (ドラッグ)", pal, 6.5);

      if (M.isValid(w0) && M.isValid(df)) {
        const pw0 = wToS(w0);
        // Normalized or scaled tangent vectors in w-plane (use derivative directly, cap length for visibility)
        const mag = M.abs(df);
        const drawScale = mag > 1e-4 ? Math.min(0.85, Math.max(0.28, mag * eps)) / mag : 0;
        const dxW = M.scale(df, drawScale);
        const dyW = M.mul(M.C(0, 1), dxW); // rotated exactly +90 deg!
        const pwx = wToS(M.add(w0, dxW));
        const pwy = wToS(M.add(w0, dyW));
        drawArrow(wEnv.ctx, pw0.x, pw0.y, pwx.x, pwx.y, pal.warm, 2.6, 8);
        drawArrow(wEnv.ctx, pw0.x, pw0.y, pwy.x, pwy.y, pal.crimson, 2.6, 8);
        drawHandle(wEnv.ctx, pw0.x, pw0.y, pal.warm, "w₀ = f(z₀)", pal, 6);
      }

      if (readout) {
        const mag = M.abs(df);
        const rot = (M.arg(df) * 180) / PI;
        readout.innerHTML = `
          <div class="metric-row"><span>入力 z₀</span><strong class="mono">${M.formatComplex(z0)}</strong></div>
          <div class="metric-row"><span>像 w₀ = f(z₀)</span><strong class="mono">${M.formatComplex(w0)}</strong></div>
          <div class="metric-row is-highlight"><span>局所拡大率 |f'(z₀)|</span><strong class="mono">${Number.isFinite(mag) ? mag.toFixed(3) : "∞"} 倍</strong></div>
          <div class="metric-row"><span>局所回転角 arg f'(z₀)</span><strong class="mono">${Number.isFinite(rot) ? rot.toFixed(1) + "°（直交 90° 保存）" : "—"}</strong></div>
        `;
      }
    }

    function updateProbe(e) {
      const rect = zCanvas.getBoundingClientRect();
      const map = MAPS[state.mapKey];
      const cx = rect.width * 0.5;
      const cy = rect.height * 0.5;
      const scale = Math.min(rect.width, rect.height) / map.zScaleDiv;
      const pt = pointerToCanvas(zCanvas, e);
      let re = (pt.x - cx) / scale;
      let im = (cy - pt.y) / scale;
      if (state.mapKey === "joukowsky") {
        re = Math.max(-0.55, Math.min(0.25, re));
        im = Math.max(-0.45, Math.min(0.45, im));
      } else if (state.mapKey === "cayley") {
        re = Math.max(-2.6, Math.min(2.6, re));
        im = Math.max(0.08, Math.min(2.8, im));
      } else {
        re = Math.max(-2.2, Math.min(2.2, re));
        im = Math.max(-2.2, Math.min(2.2, im));
      }
      state.probe = M.C(re, im);
      draw();
    }

    zCanvas.addEventListener("pointerdown", (e) => {
      state.dragging = true;
      zCanvas.setPointerCapture(e.pointerId);
      updateProbe(e);
    });
    zCanvas.addEventListener("pointermove", (e) => {
      if (state.dragging) updateProbe(e);
    });
    zCanvas.addEventListener("pointerup", () => {
      state.dragging = false;
    });

    selectMap("z2");
    registerRedraw(draw);
  }

  /* ========================================================================
     Lab 03: Domain Coloring Studio (4D Complex Function Visualization)
     ======================================================================== */
  function initLabDomain(registerRedraw) {
    const canvas = $("#lab3-canvas");
    if (!canvas) return;

    const exprInput = $("#lab3-expr");
    const applyBtn = $("#lab3-apply");
    const errEl = $("#lab3-error");
    const rangeSlider = $("#lab3-range");
    const rangeVal = $("#lab3-range-val");
    const modCheck = $("#lab3-mod-contours");
    const phaseCheck = $("#lab3-phase-rays");
    const presetBtns = $$("[data-lab3-expr]");
    const inspectEl = $("#lab3-inspect");

    const state = {
      expr: "(z - 1) / (z^2 + z + 1)",
      fn: M.compileComplexExpr("(z - 1) / (z^2 + z + 1)"),
      range: 2.6,
      showMod: true,
      showPhase: true,
      hoverZ: null
    };

    function applyExpression(rawStr) {
      try {
        const compiled = M.compileComplexExpr(rawStr);
        // Test evaluate once
        compiled(M.C(0.3, 0.4));
        state.expr = rawStr;
        state.fn = compiled;
        if (errEl) {
          errEl.textContent = "";
          errEl.hidden = true;
        }
        if (exprInput && exprInput.value !== rawStr) exprInput.value = rawStr;
        presetBtns.forEach((b) => b.classList.toggle("is-active", b.getAttribute("data-lab3-expr") === rawStr));
        draw();
      } catch (err) {
        if (errEl) {
          errEl.textContent = `数式エラー: ${err.message}`;
          errEl.hidden = false;
        }
      }
    }

    presetBtns.forEach((btn) => {
      btn.addEventListener("click", () => applyExpression(btn.getAttribute("data-lab3-expr")));
    });

    if (applyBtn && exprInput) {
      applyBtn.addEventListener("click", () => applyExpression(exprInput.value));
      exprInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") applyExpression(exprInput.value);
      });
    }

    if (rangeSlider) {
      rangeSlider.addEventListener("input", () => {
        state.range = parseFloat(rangeSlider.value);
        if (rangeVal) rangeVal.textContent = `±${state.range.toFixed(1)}`;
        draw();
      });
    }

    if (modCheck) {
      modCheck.addEventListener("change", () => {
        state.showMod = modCheck.checked;
        draw();
      });
    }
    if (phaseCheck) {
      phaseCheck.addEventListener("change", () => {
        state.showPhase = phaseCheck.checked;
        draw();
      });
    }

    // Offscreen cache so hover crosshair doesn't recompute pixels
    let cachedImage = null;
    let cachedW = 0;
    let cachedH = 0;

    function renderPixels(w, h) {
      // Compute at up to 360px logical resolution for instant 60fps updates
      const rw = Math.min(w, 380);
      const rh = Math.max(1, Math.round((rw * h) / w));
      const off = document.createElement("canvas");
      off.width = rw;
      off.height = rh;
      const octx = off.getContext("2d");
      const img = octx.createImageData(rw, rh);
      const data = img.data;

      const aspect = rw / rh;
      const halfY = state.range;
      const halfX = state.range * aspect;

      let p = 0;
      for (let py = 0; py < rh; py++) {
        const im = halfY - (py / (rh - 1)) * 2 * halfY;
        for (let px = 0; px < rw; px++) {
          const re = -halfX + (px / (rw - 1)) * 2 * halfX;
          let val;
          try {
            val = state.fn({ re, im });
          } catch (_) {
            val = { re: NaN, im: NaN };
          }
          const [r, g, b] = M.domainColor(val, state.showMod, state.showPhase);
          data[p++] = r;
          data[p++] = g;
          data[p++] = b;
          data[p++] = 255;
        }
      }
      octx.putImageData(img, 0, 0);
      cachedImage = off;
      cachedW = w;
      cachedH = h;
    }

    function drawOverlayOnly() {
      const env = setupCanvas(canvas);
      if (!env || !cachedImage) return;
      const { ctx, w, h } = env;
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(cachedImage, 0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.5;
      const scale = h / (2 * state.range);

      // Subtle axes & unit circle overlay
      ctx.save();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, cy);
      ctx.lineTo(w, cy);
      ctx.moveTo(cx, 0);
      ctx.lineTo(cx, h);
      ctx.stroke();

      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.65)";
      ctx.beginPath();
      ctx.arc(cx, cy, scale, 0, TAU);
      ctx.stroke();
      ctx.setLineDash([]);

      // Hover crosshair
      if (state.hoverZ) {
        const hx = cx + state.hoverZ.re * scale;
        const hy = cy - state.hoverZ.im * scale;
        ctx.strokeStyle = "rgba(255,255,255,0.92)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(hx, hy, 6, 0, TAU);
        ctx.stroke();
      }
      ctx.restore();
    }

    function draw() {
      const env = setupCanvas(canvas);
      if (!env) return;
      renderPixels(env.w, env.h);
      drawOverlayOnly();
    }

    canvas.addEventListener("pointermove", (e) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const pt = pointerToCanvas(canvas, e);
      const scale = rect.height / (2 * state.range);
      const z = M.C((pt.x - rect.width * 0.5) / scale, (rect.height * 0.5 - pt.y) / scale);
      state.hoverZ = z;
      if (cachedImage && cachedW === Math.floor(rect.width) && cachedH === Math.floor(rect.height)) {
        drawOverlayOnly();
      }
      if (inspectEl) {
        const fz = state.fn(z);
        const dfz = M.diff(state.fn, z, 1e-4);
        const r = M.abs(fz);
        const ang = M.arg(fz);
        inspectEl.innerHTML = `
          <div class="metric-row"><span>座標 z</span><strong class="mono">${M.formatComplex(z, 2)}</strong></div>
          <div class="metric-row is-highlight"><span>関数値 f(z)</span><strong class="mono">${M.formatComplex(fz, 3)}</strong></div>
          <div class="metric-row"><span>絶対値 |f(z)|</span><strong class="mono">${Number.isFinite(r) ? r.toFixed(3) : "∞"}</strong></div>
          <div class="metric-row"><span>偏角 Arg f(z)</span><strong class="mono">${Number.isFinite(ang) ? M.formatAnglePi(ang) + " (" + ((ang * 180) / PI).toFixed(0) + "°)" : "—"}</strong></div>
          <div class="metric-row"><span>微分係数 f'(z)</span><strong class="mono">${M.formatComplex(dfz, 2)}</strong></div>
        `;
      }
    });

    canvas.addEventListener("pointerleave", () => {
      state.hoverZ = null;
      drawOverlayOnly();
    });

    applyExpression(state.expr);
    registerRedraw(draw);
  }

  /* ========================================================================
     Lab 04: Complex Contour Integration, Cauchy's Theorem & Residue Simulator
     ======================================================================== */
  function initLabContour(registerRedraw) {
    const canvas = $("#lab4-canvas");
    if (!canvas) return;

    const PRESETS = {
      inv_z: {
        name: "f(z) = 1 / z",
        fn: (z) => M.inv(z),
        poles: [{ z: M.C(0, 0), order: 1, res: M.C(1, 0), label: "z = 0 (1位, Res = 1)" }]
      },
      two_poles: {
        name: "f(z) = 1 / (z² − 1)",
        fn: (z) => M.inv(M.sub(M.mul(z, z), M.C(1, 0))),
        poles: [
          { z: M.C(1, 0), order: 1, res: M.C(0.5, 0), label: "z = 1 (1位, Res = +0.5)" },
          { z: M.C(-1, 0), order: 1, res: M.C(-0.5, 0), label: "z = −1 (1位, Res = −0.5)" }
        ]
      },
      real_int: {
        name: "f(z) = 1 / (z² + 1)",
        fn: (z) => M.inv(M.add(M.mul(z, z), M.C(1, 0))),
        poles: [
          { z: M.C(0, 1), order: 1, res: M.C(0, -0.5), label: "z = i (1位, Res = −0.5i → 2πi·Res = π)" },
          { z: M.C(0, -1), order: 1, res: M.C(0, 0.5), label: "z = −i (1位, Res = +0.5i)" }
        ]
      },
      exp_poles: {
        name: "f(z) = eᶻ / (z(z − 1.5))",
        fn: (z) => M.div(M.exp(z), M.mul(z, M.sub(z, M.C(1.5, 0)))),
        poles: [
          { z: M.C(0, 0), order: 1, res: M.C(-2 / 3, 0), label: "z = 0 (1位, Res = −0.667)" },
          { z: M.C(1.5, 0), order: 1, res: M.C(Math.exp(1.5) / 1.5, 0), label: `z = 1.5 (1位, Res = ${(Math.exp(1.5) / 1.5).toFixed(3)})` }
        ]
      },
      double_pole: {
        name: "f(z) = z / ((z − i)(z + 1)²)",
        fn: (z) => M.div(z, M.mul(M.sub(z, M.C(0, 1)), M.powInt(M.add(z, M.C(1, 0)), 2))),
        poles: [
          // Res at z=i: i / (i+1)^2 = i / (2i) = 0.5
          // Res at z=-1: d/dz [z/(z-i)] at -1 = -i / (-1-i)^2 = -i / (2i) = -0.5
          { z: M.C(0, 1), order: 1, res: M.C(0.5, 0), label: "z = i (1位, Res = +0.5)" },
          { z: M.C(-1, 0), order: 2, res: M.C(-0.5, 0), label: "z = −1 (2位の極, Res = −0.5)" }
        ]
      }
    };

    const state = {
      preset: "two_poles",
      shape: "circle", // circle | rect | ellipse
      center: M.C(0.85, 0.15),
      radius: 0.95,
      dir: 1, // +1 CCW, -1 CW
      tAnim: 0,
      dragging: false
    };

    const presetBtns = $$("[data-lab4-preset]");
    const shapeBtns = $$("[data-lab4-shape]");
    const radiusSlider = $("#lab4-radius");
    const radiusVal = $("#lab4-radius-val");
    const dirBtn = $("#lab4-dir-btn");
    const readout = $("#lab4-readout");
    const polesList = $("#lab4-poles");

    function curvePoint(t) {
      const s = state.dir === 1 ? t : 1 - t;
      const cx = state.center.re, cy = state.center.im, R = state.radius;
      if (state.shape === "circle") {
        const ang = TAU * s;
        return M.C(cx + R * Math.cos(ang), cy + R * Math.sin(ang));
      }
      if (state.shape === "ellipse") {
        const ang = TAU * s;
        return M.C(cx + R * 1.35 * Math.cos(ang), cy + R * 0.78 * Math.sin(ang));
      }
      // Square / Rectangle perimeter
      const u = ((s % 1) + 1) % 1;
      const side = u * 4;
      const a = R * 1.1, b = R * 0.85;
      if (side < 1) return M.C(cx - a + 2 * a * side, cy - b);
      if (side < 2) return M.C(cx + a, cy - b + 2 * b * (side - 1));
      if (side < 3) return M.C(cx + a - 2 * a * (side - 2), cy + b);
      return M.C(cx - a, cy + b - 2 * b * (side - 3));
    }

    function curveDeriv(t) {
      const s = state.dir === 1 ? t : 1 - t;
      const sign = state.dir;
      const R = state.radius;
      if (state.shape === "circle") {
        const ang = TAU * s;
        return M.C(-sign * TAU * R * Math.sin(ang), sign * TAU * R * Math.cos(ang));
      }
      if (state.shape === "ellipse") {
        const ang = TAU * s;
        return M.C(-sign * TAU * R * 1.35 * Math.sin(ang), sign * TAU * R * 0.78 * Math.cos(ang));
      }
      const u = ((s % 1) + 1) % 1;
      const side = u * 4;
      const a = R * 1.1, b = R * 0.85;
      if (side < 1) return M.C(sign * 8 * a, 0);
      if (side < 2) return M.C(0, sign * 8 * b);
      if (side < 3) return M.C(-sign * 8 * a, 0);
      return M.C(0, -sign * 8 * b);
    }

    function isPoleInside(p) {
      const dx = p.re - state.center.re;
      const dy = p.im - state.center.im;
      const R = state.radius;
      if (state.shape === "circle") {
        const d = Math.hypot(dx, dy);
        if (Math.abs(d - R) < 0.055) return "boundary";
        return d < R ? "inside" : "outside";
      }
      if (state.shape === "ellipse") {
        const val = (dx / (R * 1.35)) ** 2 + (dy / (R * 0.78)) ** 2;
        if (Math.abs(val - 1) < 0.09) return "boundary";
        return val < 1 ? "inside" : "outside";
      }
      const a = R * 1.1, b = R * 0.85;
      if (
        (Math.abs(Math.abs(dx) - a) < 0.055 && Math.abs(dy) <= b + 0.055) ||
        (Math.abs(Math.abs(dy) - b) < 0.055 && Math.abs(dx) <= a + 0.055)
      ) {
        return "boundary";
      }
      return Math.abs(dx) < a && Math.abs(dy) < b ? "inside" : "outside";
    }

    function getMetric(w, h) {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const scale = Math.min(w, h) / 6.2;
      return { cx, cy, scale };
    }

    function computeStats() {
      const preset = PRESETS[state.preset];
      let onBoundary = false;
      let resSum = M.C(0, 0);
      const poleStates = preset.poles.map((p) => {
        const status = isPoleInside(p.z);
        if (status === "boundary") onBoundary = true;
        if (status === "inside") resSum = M.add(resSum, p.res);
        return { ...p, status };
      });

      const theory = M.mul(M.C(0, state.dir * TAU), resSum);
      const numerical = onBoundary ? { re: NaN, im: NaN } : M.contourIntegral(preset.fn, curvePoint, curveDeriv, 480);

      if (readout) {
        const insideCount = poleStates.filter((p) => p.status === "inside").length;
        const badgeText = onBoundary
          ? "極が積分路上に接触（発散）"
          : insideCount === 0
          ? "内部に極なし → コーシーの積分定理により 0！"
          : `内部の極 ${insideCount} 個 → 留数定理 2πi·ΣRes と一致！`;

        readout.innerHTML = `
          <div class="metric-row"><span>被積分関数</span><strong class="mono">${preset.name}</strong></div>
          <div class="metric-row"><span>数値線積分 ∮ f(z)dz</span><strong class="mono">${onBoundary ? "積分路上に極あり" : M.formatComplex(numerical, 4)}</strong></div>
          <div class="metric-row is-highlight"><span>留数定理 理論値 (${state.dir > 0 ? "+" : "−"}2πi·ΣRes)</span><strong class="mono">${onBoundary ? "—" : M.formatComplex(theory, 4)}</strong></div>
          <div class="metric-row"><span>判定</span><strong style="color:${insideCount === 0 && !onBoundary ? "var(--emerald)" : "var(--warm)"}">${badgeText}</strong></div>
        `;
      }

      if (polesList) {
        polesList.innerHTML = poleStates
          .map((p) => {
            const cls = p.status === "inside" ? "pole-badge is-inside" : p.status === "boundary" ? "pole-badge is-warn" : "pole-badge";
            const st = p.status === "inside" ? "内部（加算）" : p.status === "boundary" ? "境界上" : "外部（0）";
            return `<div class="${cls}"><span>${p.label}</span><strong>${st}</strong></div>`;
          })
          .join("");
      }

      return poleStates;
    }

    let lastPoleStates = [];

    function draw() {
      const env = setupCanvas(canvas);
      if (!env) return;
      const { ctx, w, h } = env;
      const pal = getPalette();
      const { cx, cy, scale } = getMetric(w, h);
      const toS = (z) => ({ x: cx + z.re * scale, y: cy - z.im * scale });

      drawComplexGrid(ctx, w, h, cx, cy, scale, pal, { showUnitCircle: true, step: 1 });

      // Draw contour fill & stroke
      ctx.save();
      ctx.beginPath();
      const N = 160;
      for (let k = 0; k <= N; k++) {
        const pt = toS(curvePoint(k / N));
        if (k === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.closePath();
      ctx.fillStyle = pal.primarySoft;
      ctx.fill();
      ctx.strokeStyle = pal.primary;
      ctx.lineWidth = 2.6;
      ctx.stroke();

      // Direction arrows along contour
      [0.12, 0.37, 0.62, 0.87].forEach((t) => {
        const p = curvePoint(t);
        const d = curveDeriv(t);
        const len = M.abs(d);
        if (len > 1e-6) {
          const u = M.scale(d, 0.16 / len);
          const s1 = toS(p);
          const s2 = toS(M.add(p, u));
          drawArrow(ctx, s1.x, s1.y, s2.x, s2.y, pal.primary, 2.2, 8);
        }
      });
      ctx.restore();

      // Animated tracer particle on contour
      const tracerZ = curvePoint(state.tAnim);
      const tracerS = toS(tracerZ);
      ctx.save();
      ctx.beginPath();
      ctx.arc(tracerS.x, tracerS.y, 5, 0, TAU);
      ctx.fillStyle = pal.warm;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = pal.bg;
      ctx.stroke();
      ctx.restore();

      // Contour center drag handle
      const centerS = toS(state.center);
      drawHandle(ctx, centerS.x, centerS.y, pal.primary, "C の中心 (ドラッグ)", pal, 6);

      // Draw poles
      lastPoleStates.forEach((p) => {
        const ps = toS(p.z);
        const color = p.status === "inside" ? pal.crimson : pal.muted;
        ctx.save();
        if (p.status === "inside") {
          ctx.beginPath();
          ctx.arc(ps.x, ps.y, 13, 0, TAU);
          ctx.fillStyle = pal.crimsonSoft;
          ctx.fill();
        }
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.6;
        const r = 6;
        ctx.beginPath();
        ctx.moveTo(ps.x - r, ps.y - r);
        ctx.lineTo(ps.x + r, ps.y + r);
        ctx.moveTo(ps.x + r, ps.y - r);
        ctx.lineTo(ps.x - r, ps.y + r);
        ctx.stroke();

        ctx.font = '600 11px "JetBrains Mono", monospace';
        ctx.fillStyle = color;
        ctx.fillText(p.order > 1 ? `× (${p.order}位)` : "極", ps.x + 10, ps.y - 8);
        ctx.restore();
      });
    }

    function updateAll() {
      lastPoleStates = computeStats();
      draw();
    }

    presetBtns.forEach((b) => {
      b.addEventListener("click", () => {
        state.preset = b.getAttribute("data-lab4-preset");
        if (state.preset === "real_int") state.center = M.C(0, 0.9);
        else if (state.preset === "inv_z") state.center = M.C(0, 0);
        else if (state.preset === "double_pole") state.center = M.C(-0.9, 0);
        else state.center = M.C(0.85, 0.15);
        presetBtns.forEach((x) => x.classList.toggle("is-active", x === b));
        updateAll();
      });
    });

    shapeBtns.forEach((b) => {
      b.addEventListener("click", () => {
        state.shape = b.getAttribute("data-lab4-shape");
        shapeBtns.forEach((x) => x.classList.toggle("is-active", x === b));
        updateAll();
      });
    });

    if (radiusSlider) {
      radiusSlider.addEventListener("input", () => {
        state.radius = parseFloat(radiusSlider.value);
        if (radiusVal) radiusVal.textContent = `R = ${state.radius.toFixed(2)}`;
        updateAll();
      });
    }

    if (dirBtn) {
      dirBtn.addEventListener("click", () => {
        state.dir = -state.dir;
        dirBtn.textContent = state.dir > 0 ? "向き: 反時計回り (+)" : "向き: 時計回り (−)";
        updateAll();
      });
    }

    function moveCenter(e) {
      const rect = canvas.getBoundingClientRect();
      const { cx, cy, scale } = getMetric(rect.width, rect.height);
      const pt = pointerToCanvas(canvas, e);
      state.center = M.C(
        Math.max(-2.4, Math.min(2.4, (pt.x - cx) / scale)),
        Math.max(-2.4, Math.min(2.4, (cy - pt.y) / scale))
      );
      updateAll();
    }

    canvas.addEventListener("pointerdown", (e) => {
      state.dragging = true;
      canvas.setPointerCapture(e.pointerId);
      moveCenter(e);
    });
    canvas.addEventListener("pointermove", (e) => {
      if (state.dragging) moveCenter(e);
    });
    canvas.addEventListener("pointerup", () => {
      state.dragging = false;
    });

    // Smooth contour particle animation only when canvas is visible
    let lastTs = 0;
    function tick(ts) {
      if (lastTs === 0) lastTs = ts;
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        state.tAnim = (state.tAnim + dt * 0.22) % 1;
        draw();
      }
      window.requestAnimationFrame(tick);
    }

    updateAll();
    registerRedraw(updateAll);
    window.requestAnimationFrame(tick);
  }

  /* ========================================================================
     Lab 05: Riemann Sphere (3D Stereographic Projection) & Mandelbrot/Julia Lab
     ======================================================================== */
  function initLabSphere(registerRedraw) {
    const spherePane = $("#lab5-sphere-pane");
    const fractalPane = $("#lab5-fractal-pane");
    const subTabs = $$("[data-lab5-mode]");

    const sphereCanvas = $("#lab5-sphere-canvas");
    const mandelCanvas = $("#lab5-mandel-canvas");
    const juliaCanvas = $("#lab5-julia-canvas");
    if (!sphereCanvas || !mandelCanvas || !juliaCanvas) return;

    let activeSub = "sphere";

    /* --- Sub-mode A: 3D Riemann Sphere --- */
    const sState = {
      yaw: 0.62,
      pitch: 0.38,
      r: 1.4,
      theta: PI / 4,
      dragging: false,
      lastX: 0,
      lastY: 0
    };

    const rSlider = $("#lab5-r");
    const rVal = $("#lab5-r-val");
    const thSlider = $("#lab5-theta");
    const thVal = $("#lab5-theta-val");
    const sReadout = $("#lab5-sphere-readout");

    function project3D(p, w, h) {
      const cy = Math.cos(sState.yaw), sy = Math.sin(sState.yaw);
      const cp = Math.cos(sState.pitch), sp = Math.sin(sState.pitch);
      // Rotate around Z (yaw), then tilt X (pitch)
      const x1 = p.x * cy - p.y * sy;
      const y1 = p.x * sy + p.y * cy;
      const z1 = p.z;
      const y2 = y1 * cp - z1 * sp;
      const z2 = y1 * sp + z1 * cp;
      const dist = 4.6;
      const persp = dist / (dist - y2);
      const sc = Math.min(w, h) * 0.29;
      return {
        x: w * 0.5 + x1 * sc * persp,
        y: h * 0.54 - z2 * sc * persp,
        depth: y2
      };
    }

    function draw3DCurve(ctx, pts3, w, h, color, width = 1.4, dashed = false) {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      if (dashed) ctx.setLineDash([4, 4]);
      ctx.beginPath();
      pts3.forEach((p, idx) => {
        const s = project3D(p, w, h);
        if (idx === 0) ctx.moveTo(s.x, s.y);
        else ctx.lineTo(s.x, s.y);
      });
      ctx.stroke();
      ctx.restore();
    }

    function drawSphere() {
      const env = setupCanvas(sphereCanvas);
      if (!env) return;
      const { ctx, w, h } = env;
      const pal = getPalette();

      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, w, h);

      // 1. Complex plane z = 0 (equatorial plane)
      const planeExtent = 2.4;
      for (let v = -2; v <= 2; v += 1) {
        const lineX = [];
        const lineY = [];
        for (let k = 0; k <= 30; k++) {
          const t = -planeExtent + (2 * planeExtent * k) / 30;
          lineX.push({ x: t, y: v, z: 0 });
          lineY.push({ x: v, y: t, z: 0 });
        }
        draw3DCurve(ctx, lineX, w, h, v === 0 ? pal.axis : pal.gridBold, v === 0 ? 1.5 : 1);
        draw3DCurve(ctx, lineY, w, h, v === 0 ? pal.axis : pal.gridBold, v === 0 ? 1.5 : 1);
      }

      // 2. Sphere silhouette & wireframe latitude/longitude
      const center2D = project3D({ x: 0, y: 0, z: 0 }, w, h);
      const sc = Math.min(w, h) * 0.29;
      ctx.save();
      ctx.beginPath();
      ctx.arc(center2D.x, center2D.y, sc * 1.01, 0, TAU);
      ctx.fillStyle = pal.dark ? "rgba(70,179,214,0.08)" : "rgba(15,92,120,0.06)";
      ctx.fill();
      ctx.strokeStyle = pal.primary;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();

      // Unit circle (equator on both sphere and C!)
      const eqPts = [];
      for (let k = 0; k <= 80; k++) {
        const a = (TAU * k) / 80;
        eqPts.push({ x: Math.cos(a), y: Math.sin(a), z: 0 });
      }
      draw3DCurve(ctx, eqPts, w, h, pal.emerald, 2.0);

      // Mapped straight lines from C (x = 1 and y = 1 -> circles passing through North Pole N!)
      const lineOnC = [];
      const circleOnS = [];
      for (let k = 0; k <= 100; k++) {
        const t = -4 + (8 * k) / 100;
        const z = M.C(1, t);
        if (Math.abs(t) <= planeExtent) lineOnC.push({ x: z.re, y: z.im, z: 0 });
        circleOnS.push(M.complexToSphere(z));
      }
      circleOnS.push({ x: 0, y: 0, z: 1 });
      draw3DCurve(ctx, lineOnC, w, h, pal.primarySoft, 2.4);
      draw3DCurve(ctx, circleOnS, w, h, pal.primary, 2.0);

      // Selected point z in C and its stereographic image P on S^2
      const z = M.fromPolar(sState.r, sState.theta);
      const pPlane = { x: z.re, y: z.im, z: 0 };
      const pSphere = M.complexToSphere(z);
      const northPole = { x: 0, y: 0, z: 1 };

      // Projection ray from North Pole through P and z
      const sN = project3D(northPole, w, h);
      const sP = project3D(pSphere, w, h);
      const sZ = project3D(pPlane, w, h);

      ctx.save();
      ctx.strokeStyle = pal.warm;
      ctx.lineWidth = 1.9;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(sN.x, sN.y);
      if (sState.r >= 1) {
        ctx.lineTo(sP.x, sP.y);
        ctx.lineTo(sZ.x, sZ.y);
      } else {
        ctx.lineTo(sZ.x, sZ.y);
        ctx.lineTo(sP.x, sP.y);
      }
      ctx.stroke();
      ctx.restore();

      drawHandle(ctx, sN.x, sN.y, pal.crimson, "", pal, 5.5);
      drawHandle(ctx, sZ.x, sZ.y, pal.emerald, "", pal, 5.5);
      drawHandle(ctx, sP.x, sP.y, pal.warm, "", pal, 6.5);

      ctx.save();
      ctx.font = '600 12px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.crimson;
      ctx.fillText("N = ∞ (北極)", sN.x - 42, sN.y - 12);
      ctx.fillStyle = pal.warm;
      ctx.fillText("P(z) ∈ S²", sP.x + 11, sP.y - 4);
      ctx.fillStyle = pal.emerald;
      ctx.fillText("z ∈ ℂ", sZ.x + 11, sZ.y + 15);
      ctx.restore();

      if (sReadout) {
        const hemisphere = sState.r > 1.01 ? "北半球（|z| > 1）" : sState.r < 0.99 ? "南半球（|z| < 1）" : "赤道（単位円 |z| = 1）";
        sReadout.innerHTML = `
          <div class="metric-row"><span>複素平面上の点 z</span><strong class="mono">${M.formatComplex(z, 2)} (|z| = ${sState.r.toFixed(2)})</strong></div>
          <div class="metric-row is-highlight"><span>球面座標 P(X, Y, Z)</span><strong class="mono">(${pSphere.x.toFixed(2)}, ${pSphere.y.toFixed(2)}, ${pSphere.z.toFixed(2)})</strong></div>
          <div class="metric-row"><span>位置</span><strong>${hemisphere} · |z|→∞ で北極 (0,0,1) へ収束</strong></div>
        `;
      }
    }

    sphereCanvas.addEventListener("pointerdown", (e) => {
      sState.dragging = true;
      sState.lastX = e.clientX;
      sState.lastY = e.clientY;
      sphereCanvas.setPointerCapture(e.pointerId);
    });
    sphereCanvas.addEventListener("pointermove", (e) => {
      if (!sState.dragging) return;
      sState.yaw += (e.clientX - sState.lastX) * 0.01;
      sState.pitch = Math.max(-1.1, Math.min(1.25, sState.pitch + (e.clientY - sState.lastY) * 0.01));
      sState.lastX = e.clientX;
      sState.lastY = e.clientY;
      drawSphere();
    });
    sphereCanvas.addEventListener("pointerup", () => {
      sState.dragging = false;
    });

    if (rSlider) {
      rSlider.addEventListener("input", () => {
        sState.r = parseFloat(rSlider.value);
        if (rVal) rVal.textContent = `|z| = ${sState.r.toFixed(2)}`;
        drawSphere();
      });
    }
    if (thSlider) {
      thSlider.addEventListener("input", () => {
        sState.theta = (parseFloat(thSlider.value) * PI) / 180;
        if (thVal) thVal.textContent = `θ = ${thSlider.value}°`;
        drawSphere();
      });
    }

    /* --- Sub-mode B: Mandelbrot & Julia Set Explorer --- */
    const fState = {
      c: M.C(-0.74, 0.14),
      dragging: false
    };
    const fReadout = $("#lab5-fractal-readout");
    const cPresets = $$("[data-lab5-c]");

    let mandelCache = null;

    function paletteFractal(iter, maxIter, dark) {
      if (iter >= maxIter) return dark ? [10, 15, 25] : [18, 25, 40];
      const t = iter / maxIter;
      const r = Math.round(9 * (1 - t) * t * t * t * 255 + (1 - t) * (dark ? 18 : 242));
      const g = Math.round(15 * (1 - t) * (1 - t) * t * t * 255 + 65 * t + (dark ? 22 : 210) * (1 - t));
      const b = Math.round(8.5 * (1 - t) * (1 - t) * (1 - t) * t * 255 + 110 * Math.sqrt(t) + (dark ? 45 : 195) * (1 - t));
      return [Math.min(255, r), Math.min(255, g), Math.min(255, b)];
    }

    function renderMandelbrotImage(w, h, dark) {
      const rw = Math.min(w, 340);
      const rh = Math.max(1, Math.round((rw * h) / w));
      const off = document.createElement("canvas");
      off.width = rw;
      off.height = rh;
      const octx = off.getContext("2d");
      const img = octx.createImageData(rw, rh);
      const data = img.data;
      const maxIter = 72;

      let p = 0;
      for (let py = 0; py < rh; py++) {
        const ci = 1.35 - (py / (rh - 1)) * 2.7;
        for (let px = 0; px < rw; px++) {
          const cr = -2.1 + (px / (rw - 1)) * 2.9;
          let zr = 0, zi = 0, iter = 0;
          while (zr * zr + zi * zi <= 4 && iter < maxIter) {
            const nr = zr * zr - zi * zi + cr;
            zi = 2 * zr * zi + ci;
            zr = nr;
            iter++;
          }
          const [r, g, b] = paletteFractal(iter, maxIter, dark);
          data[p++] = r;
          data[p++] = g;
          data[p++] = b;
          data[p++] = 255;
        }
      }
      octx.putImageData(img, 0, 0);
      mandelCache = { off, dark };
    }

    function drawMandelbrot() {
      const env = setupCanvas(mandelCanvas);
      if (!env) return;
      const { ctx, w, h } = env;
      const pal = getPalette();

      if (!mandelCache || mandelCache.dark !== pal.dark) {
        renderMandelbrotImage(w, h, pal.dark);
      }
      ctx.drawImage(mandelCache.off, 0, 0, w, h);

      // Selected c crosshair
      const cx = ((fState.c.re - -2.1) / 2.9) * w;
      const cy = ((1.35 - fState.c.im) / 2.7) * h;
      ctx.save();
      ctx.strokeStyle = "#F59E0B";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, 7, 0, TAU);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - 12, cy);
      ctx.lineTo(cx + 12, cy);
      ctx.moveTo(cx, cy - 12);
      ctx.lineTo(cx, cy + 12);
      ctx.stroke();
      ctx.restore();
    }

    function drawJulia() {
      const env = setupCanvas(juliaCanvas);
      if (!env) return;
      const { ctx, w, h } = env;
      const pal = getPalette();
      const rw = Math.min(w, 280);
      const rh = Math.max(1, Math.round((rw * h) / w));
      const off = document.createElement("canvas");
      off.width = rw;
      off.height = rh;
      const octx = off.getContext("2d");
      const img = octx.createImageData(rw, rh);
      const data = img.data;
      const maxIter = 64;
      const cr = fState.c.re, ci = fState.c.im;

      let p = 0;
      for (let py = 0; py < rh; py++) {
        const y0 = 1.55 - (py / (rh - 1)) * 3.1;
        for (let px = 0; px < rw; px++) {
          const x0 = -1.65 + (px / (rw - 1)) * 3.3;
          let zr = x0, zi = y0, iter = 0;
          while (zr * zr + zi * zi <= 4 && iter < maxIter) {
            const nr = zr * zr - zi * zi + cr;
            zi = 2 * zr * zi + ci;
            zr = nr;
            iter++;
          }
          const [r, g, b] = paletteFractal(iter, maxIter, pal.dark);
          data[p++] = r;
          data[p++] = g;
          data[p++] = b;
          data[p++] = 255;
        }
      }
      octx.putImageData(img, 0, 0);
      ctx.drawImage(off, 0, 0, w, h);

      // Check whether c is inside Mandelbrot set (connectivity of Julia set!)
      let zr = 0, zi = 0, inM = true;
      for (let k = 0; k < 120; k++) {
        const nr = zr * zr - zi * zi + cr;
        zi = 2 * zr * zi + ci;
        zr = nr;
        if (zr * zr + zi * zi > 4) {
          inM = false;
          break;
        }
      }
      if (fReadout) {
        fReadout.innerHTML = `
          <div class="metric-row"><span>選択パラメータ c</span><strong class="mono">c = ${M.formatComplex(fState.c, 3)}</strong></div>
          <div class="metric-row is-highlight"><span>ファトゥ＝ジュリアの二分定理</span><strong>${inM ? "c ∈ M → ジュリア集合は連結（1つに繋がる）" : "c ∉ M → ジュリア集合は完全不連結（カントール塵）"}</strong></div>
        `;
      }
    }

    function updateCFromPointer(e) {
      const rect = mandelCanvas.getBoundingClientRect();
      const pt = pointerToCanvas(mandelCanvas, e);
      const cr = -2.1 + (pt.x / rect.width) * 2.9;
      const ci = 1.35 - (pt.y / rect.height) * 2.7;
      fState.c = M.C(Math.max(-2.0, Math.min(0.75, cr)), Math.max(-1.3, Math.min(1.3, ci)));
      drawMandelbrot();
      drawJulia();
    }

    mandelCanvas.addEventListener("pointerdown", (e) => {
      fState.dragging = true;
      mandelCanvas.setPointerCapture(e.pointerId);
      updateCFromPointer(e);
    });
    mandelCanvas.addEventListener("pointermove", (e) => {
      if (fState.dragging) updateCFromPointer(e);
    });
    mandelCanvas.addEventListener("pointerup", () => {
      fState.dragging = false;
    });

    cPresets.forEach((b) => {
      b.addEventListener("click", () => {
        const [re, im] = b.getAttribute("data-lab5-c").split(",").map(Number);
        fState.c = M.C(re, im);
        drawMandelbrot();
        drawJulia();
      });
    });

    function redrawActive() {
      if (activeSub === "sphere") drawSphere();
      else {
        drawMandelbrot();
        drawJulia();
      }
    }

    subTabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSub = btn.getAttribute("data-lab5-mode");
        subTabs.forEach((b) => b.classList.toggle("is-active", b === btn));
        if (spherePane) spherePane.hidden = activeSub !== "sphere";
        if (fractalPane) fractalPane.hidden = activeSub !== "fractal";
        window.requestAnimationFrame(redrawActive);
      });
    });

    registerRedraw(redrawActive);
    drawSphere();
  }

  global.CA_LABS = {
    initHeroStage,
    initLabPlane,
    initLabConformal,
    initLabDomain,
    initLabContour,
    initLabSphere
  };
})(window);
