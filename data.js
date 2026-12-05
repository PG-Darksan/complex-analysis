/* ==========================================================================
   複素数・複素解析アトラス (Complex Analysis Atlas)
   Curriculum Data (12 Chapters from High School to University Complex Analysis),
   Holomorphic Equivalence Map, Singularity Table, Pitfalls, 20 Quizzes & 50 Glossary Terms
   ========================================================================== */

(function (global) {
  "use strict";

  const STAGES = [
    { id: "all", label: "全12章", range: "高校〜大学" },
    { id: "stage1", label: "Stage I · 複素数と複素平面", range: "高校数II・数C" },
    { id: "stage2", label: "Stage II · 初等関数と正則性", range: "大学1–2年" },
    { id: "stage3", label: "Stage III · 複素積分と留数", range: "大学2–3年" },
    { id: "stage4", label: "Stage IV · 解析接続と現代応用", range: "大学専門・応用" }
  ];

  const CHAPTERS = [
    {
      id: "ch-01",
      num: "01",
      stage: "stage1",
      level: "高校数II · 基礎",
      title: "虚数の誕生と複素数の代数構造",
      en: "Imaginary Unit & Algebraic Structure of ℂ",
      tagline: "実数直線の外へ飛び出した数 i が、代数学を完全に閉じる",
      labTarget: "lab-plane",
      keyFormula: "$$z = a + bi \\quad (a, b \\in \\mathbb{R},\\; i^2 = -1), \\qquad |z|^2 = z\\bar{z} = a^2 + b^2$$",
      summary:
        "2次方程式 $x^2+1=0$ の解として導入される虚数単位 $i$ は、歴史的には3次方程式の実数解を求める途中で不可欠なものとして発見されました。複素数体 $\\mathbb{C}$ の四則演算・共役・絶対値、そして $2\\times 2$ 実行列表現までを整理します。",
      sections: [
        {
          heading: "1. 歴史的必然：なぜ「実数の3次方程式」で虚数が必要になったか",
          body:
            "虚数は単なる空想の産物ではありません。16世紀のイタリアでカルダノの公式を3次方程式 $x^3 - 15x - 4 = 0$（実数解 $x = 4$ をもつ）に適用すると、途中の式に $\\sqrt{-121} = 11i$ が避けられず現れます。ボンベリが $(2+i)^3 = 2+11i$ と計算して虚部同士が打ち消し合い実数解 $4$ が得られることを示して以来、複素数は「実数の世界を正しく理解するためにも不可欠な数」となりました。"
        },
        {
          heading: "2. 四則演算・複素共役・絶対値",
          body:
            "複素数 $z = a + bi$（$a = \\mathrm{Re}(z)$ を実部、$b = \\mathrm{Im}(z)$ を虚部）に対し、虚部の符号を反転した $\\bar{z} = a - bi$ を**複素共役**と呼びます。共役は和と積を保つ自己同型（$\\overline{z+w}=\\bar{z}+\\bar{w},\\; \\overline{zw}=\\bar{z}\\bar{w}$）であり、割り算は分母に共役を掛けて実数化します：$$\\frac{1}{z} = \\frac{\\bar{z}}{|z|^2} = \\frac{a - bi}{a^2 + b^2} \\quad (z \\neq 0)$$"
        },
        {
          heading: "3. 順序体になれない理由と 2×2 行列表現",
          body:
            "複素数全体 $\\mathbb{C}$ は四則演算が閉じた**体（field）**ですが、実数のような大小関係（順序体）は入れられません。もし $i > 0$ なら両辺に $i$ を掛けて $-1 > 0$ と矛盾し、$i < 0$ でも $(-i)>0$ より同様に矛盾するためです。また $a+bi$ を実行列 $\\begin{pmatrix} a & -b \\\\ b & a \\end{pmatrix}$ に対応させると、複素数の和・積が行列の和・積と完全に一致し、虚数単位 $i$ は $90^\\circ$ 回転行列 $\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$ そのものであることが見えます。"
        }
      ],
      example: {
        problem: "複素数 $z = \\dfrac{3 + 4i}{1 - 2i}$ を $a + bi$ の形に表し、絶対値 $|z|$ を求めよ。",
        steps:
          "分母の共役 $1 + 2i$ を分子・分母に掛ける：$$z = \\frac{(3+4i)(1+2i)}{(1-2i)(1+2i)} = \\frac{(3 - 8) + (6 + 4)i}{1^2 + 2^2} = \\frac{-5 + 10i}{5} = -1 + 2i$$絶対値は $|z| = \\sqrt{(-1)^2 + 2^2} = \\sqrt{5}$。（あるいは $|z| = \\frac{|3+4i|}{|1-2i|} = \\frac{5}{\\sqrt{5}} = \\sqrt{5}$ と積・商の絶対値公式から一発で求まる！）"
      },
      insight:
        "「$i$ を掛ける＝反時計回りに $90^\\circ$ 回転する」という視点を持つと、$i^2 = -1$ は「$90^\\circ$ 回転を2回行うと $180^\\circ$ 反転（$-1$倍）になる」という極めて自然な幾何学的事実になります。"
    },
    {
      id: "ch-02",
      num: "02",
      stage: "stage1",
      level: "高校数C · 基礎",
      title: "複素平面（ガウス平面）と極形式",
      en: "Complex Plane & Polar Form",
      tagline: "掛け算が「回転と拡大」になる瞬間、幾何学と代数学が融合する",
      labTarget: "lab-plane",
      keyFormula: "$$z = r(\\cos\\theta + i\\sin\\theta), \\qquad z_1 z_2 = r_1 r_2 \\bigl(\\cos(\\theta_1+\\theta_2) + i\\sin(\\theta_1+\\theta_2)\\bigr)$$",
      summary:
        "横軸を実軸、縦軸を虚軸にとる複素平面（ガウス平面 / アルガン図）上で複素数を点・ベクトルとして捉えます。極形式を用いることで、乗除の幾何学的意味や円・直線の方程式が驚くほど簡潔になります。",
      sections: [
        {
          heading: "1. 直交座標から極形式へ：絶対値と偏角",
          body:
            "$z = x + yi \\neq 0$ に対し、原点からの距離 $r = |z| = \\sqrt{x^2 + y^2}$ と実軸正方向からの角度 $\\theta = \\arg z$ を用いて $z = r(\\cos\\theta + i\\sin\\theta)$ と表すのを**極形式**といいます。偏角は $2\\pi$ の整数倍の不定性を持つため、通常 $-\\pi < \\mathrm{Arg}\\,z \\le \\pi$（または $0 \\le \\theta < 2\\pi$）に制限した**主値** $\\mathrm{Arg}\\,z$ を用います。"
        },
        {
          heading: "2. 乗除の幾何学：長さは積、角度は和",
          body:
            "加法定理を適用すると、2つの複素数 $z_1 = r_1(\\cos\\theta_1 + i\\sin\\theta_1)$ と $z_2 = r_2(\\cos\\theta_2 + i\\sin\\theta_2)$ の積と商は次を満たします：$$|z_1 z_2| = |z_1||z_2|, \\quad \\arg(z_1 z_2) \\equiv \\arg z_1 + \\arg z_2 \\pmod{2\\pi}$$$$\\left|\\frac{z_1}{z_2}\\right| = \\frac{|z_1|}{|z_2|}, \\quad \\arg\\left(\\frac{z_1}{z_2}\\right) \\equiv \\arg z_1 - \\arg z_2 \\pmod{2\\pi}$$特に点 $\\alpha$ を中心に点 $z$ を角 $\\varphi$ だけ回転した点 $w$ は $w - \\alpha = (\\cos\\varphi + i\\sin\\varphi)(z - \\alpha)$ という1行の式で書けます。"
        },
        {
          heading: "3. 複素平面上の図形と三角不等式",
          body:
            "距離が $|z - \\alpha|$ で表せるため、基本図形は次のように表されます：円は $|z - \\alpha| = R$、線分 $\\alpha\\beta$ の垂直二等分線は $|z - \\alpha| = |z - \\beta|$、アポロニウスの円は $|z - \\alpha| = k|z - \\beta|$（$k \\neq 1$）。また3点 $\\alpha, \\beta, \\gamma$ がなす角は $\\arg\\frac{\\gamma - \\alpha}{\\beta - \\alpha}$ であり、これが実数なら共線、純虚数なら直交です。距離の基本性質として三角不等式 $\\bigl||z_1| - |z_2|\\bigr| \\le |z_1 + z_2| \\le |z_1| + |z_2|$ が解析評価の要となります。"
        }
      ],
      example: {
        problem: "点 $A(1 + i)$ を原点中心に反時計回りに $60^\\circ$（$\\frac{\\pi}{3}$）回転した点 $B$ の複素数を求めよ。",
        steps:
          "$\\cos\\frac{\\pi}{3} + i\\sin\\frac{\\pi}{3} = \\frac{1 + \\sqrt{3}i}{2}$ を掛ければよい：$$w = (1 + i)\\cdot\\frac{1 + \\sqrt{3}i}{2} = \\frac{(1 - \\sqrt{3}) + (1 + \\sqrt{3})i}{2}$$検算：$|1+i| = \\sqrt{2}$、$|w| = \\frac{\\sqrt{(1-\\sqrt{3})^2+(1+\\sqrt{3})^2}}{2} = \\frac{\\sqrt{8}}{2} = \\sqrt{2}$ で長さが保たれている。"
      },
      insight:
        "ベクトル平面 $\\mathbb{R}^2$ には「ベクトル同士の割り算」がありませんが、複素平面 $\\mathbb{C}$ には自然な乗算と除算があります。これが平面幾何や波動・回転を扱う際に複素数が圧倒的な威力を発揮する理由です。"
    },
    {
      id: "ch-03",
      num: "03",
      stage: "stage1",
      level: "高校数C〜大学導入",
      title: "ド・モアブルの定理・1のn乗根・代数学の基本定理",
      en: "De Moivre's Theorem, Roots of Unity & Fundamental Theorem of Algebra",
      tagline: "べき乗と開平が正多角形を描き、すべての方程式が解を持つことを保証する",
      labTarget: "lab-plane",
      keyFormula: "$$(\\cos\\theta + i\\sin\\theta)^n = \\cos n\\theta + i\\sin n\\theta \\quad (n \\in \\mathbb{Z}), \\qquad \\zeta_k = e^{2\\pi i k / n}$$",
      summary:
        "極形式の乗算を繰り返すことで得られるド・モアブルの定理から、1の $n$ 乗根が作る正 $n$ 角形の対称性、一般の複素数の $n$ 乗根、そして複素数体の最大の栄冠「代数学の基本定理」の幾何学的意味を学びます。",
      sections: [
        {
          heading: "1. ド・モアブルの定理とその応用",
          body:
            "任意の整数 $n \\in \\mathbb{Z}$ に対して $(\\cos\\theta + i\\sin\\theta)^n = \\cos n\\theta + i\\sin n\\theta$ が成り立ちます（$n \\ge 0$ は数学的帰納法、$n < 0$ は逆数と共役から証明）。この定理の両辺を二項展開して実部・虚部を比較すれば、$\\cos 3\\theta, \\sin 5\\theta$ といった任意の倍角公式やチェビシェフ多項式を機械的に導出できます。"
        },
        {
          heading: "2. 1の n 乗根と正 n 角形の幾何学",
          body:
            "方程式 $z^n = 1$ の解は単位円周を $n$ 等分する $n$ 個の点 $\\zeta_k = \\cos\\frac{2\\pi k}{n} + i\\sin\\frac{2\\pi k}{n}$（$k = 0, 1, \\dots, n-1$）です。$\\zeta = \\zeta_1$ とおけば解は $1, \\zeta, \\zeta^2, \\dots, \\zeta^{n-1}$ となり、その重心は原点：$1 + \\zeta + \\zeta^2 + \\dots + \\zeta^{n-1} = 0$（$n \\ge 2$）。一般の方程式 $z^n = r(\\cos\\phi + i\\sin\\phi)$ の解も同様に半径 $r^{1/n}$ の円上の正 $n$ 角形の頂点：$$z_k = r^{1/n}\\left(\\cos\\frac{\\phi + 2\\pi k}{n} + i\\sin\\frac{\\phi + 2\\pi k}{n}\\right) \\quad (k=0,1,\\dots,n-1)$$"
        },
        {
          heading: "3. 代数学の基本定理と巻き数の直感",
          body:
            "**代数学の基本定理**：「次数 $n \\ge 1$ の任意の複素係数多項式 $P(z) = a_n z^n + \\dots + a_0$ は、複素数体 $\\mathbb{C}$ の中に少なくとも1つの根をもつ（したがって重複度を含めちょうど $n$ 個の1次式の積に因数分解できる）」。直感的には、$z$ が巨大な円 $|z|=R$ を1周すると $P(z) \\approx a_n z^n$ は原点の周りを $n$ 周します。円の半径 $R$ を $0$ まで連続的に縮めたとき、もし $P(z)$ が一度も原点 $0$ を通らないなら巻き数は $n$ から $0$ へ変化できず矛盾します！つまり必ずどこかで $P(z_0)=0$ となる点を通過します。"
        }
      ],
      example: {
        problem: "方程式 $z^4 = -16$ の4つの複素数解をすべて求めよ。",
        steps:
          "$-16 = 16(\\cos\\pi + i\\sin\\pi)$ なので、$z = r(\\cos\\theta + i\\sin\\theta)$ とおくと $r^4 = 16 \\Rightarrow r = 2$、$4\\theta = \\pi + 2\\pi k$（$k=0,1,2,3$）より $\\theta = \\frac{\\pi}{4}, \\frac{3\\pi}{4}, \\frac{5\\pi}{4}, \\frac{7\\pi}{4}$。よって4つの解は：$$z = \\sqrt{2} + \\sqrt{2}i,\\quad -\\sqrt{2} + \\sqrt{2}i,\\quad -\\sqrt{2} - \\sqrt{2}i,\\quad \\sqrt{2} - \\sqrt{2}i$$これらは半径 $2$ の円に内接する正方形の4頂点をなす。"
      },
      insight:
        "実数係数の多項式 $P(z) = 0$ が虚数解 $\\alpha$ を持つとき、必ず共役 $\\bar{\\alpha}$ も解になります（$\\overline{P(\\alpha)} = P(\\bar{\\alpha}) = 0$）。そのため奇数次の実係数方程式は必ず少なくとも1つの実数解を持ちます。"
    },
    {
      id: "ch-04",
      num: "04",
      stage: "stage2",
      level: "大学1–2年 · 導入",
      title: "オイラーの公式と初等複素関数・多価性",
      en: "Euler's Formula, Elementary Functions & Branch Cuts",
      tagline: "指数関数・三角関数・双曲線関数が複素平面上で1つに統一される",
      labTarget: "lab-domain",
      keyFormula: "$$e^{i\\theta} = \\cos\\theta + i\\sin\\theta, \\qquad e^{i\\pi} + 1 = 0, \\qquad \\log z = \\ln|z| + i(\\mathrm{Arg}\\,z + 2\\pi k)$$",
      summary:
        "大学数学の扉を開くオイラーの公式から、複素指数・三角・双曲線関数を定義します。さらに複素対数関数やべき乗関数に現れる「多価性」「分岐点」「分枝切断」という複素解析特有の概念を明確に掴みます。",
      sections: [
        {
          heading: "1. べき級数によるオイラーの公式と複素指数関数",
          body:
            "実数のマクローリン展開 $e^x = \\sum_{n=0}^\\infty \\frac{x^n}{n!}$ の $x$ を複素数 $z$ に拡張した級数は全複素平面で絶対収束します。$z = i\\theta$ を代入して実部（偶数乗）と虚部（奇数乗）を分けると**オイラーの公式** $e^{i\\theta} = \\cos\\theta + i\\sin\\theta$ が得られます。一般の $z = x + iy$ に対し $$e^z = e^x(\\cos y + i\\sin y)$$ となり、$|e^z| = e^x > 0$（決して $0$ にならない！）、かつ純虚周期 $2\\pi i$（$e^{z+2\\pi i} = e^z$）を持ちます。"
        },
        {
          heading: "2. 三角関数と双曲線関数の驚くべき統一",
          body:
            "オイラーの公式を逆に解くことで、複素三角関数が指数関数で定義されます：$$\\cos z = \\frac{e^{iz} + e^{-iz}}{2}, \\qquad \\sin z = \\frac{e^{iz} - e^{-iz}}{2i}$$ここに $z = iy$ を入れると $\\cos(iy) = \\cosh y$、$\\sin(iy) = i\\sinh y$ となり、実数の世界では別物に見えた三角関数と双曲線関数が「複素平面上で $90^\\circ$ 回転した同じ関数」であることが判明します。同時に、$|\\sin(iy)| = |\\sinh y| \\to \\infty$ より、複素三角関数は**有界ではない**という重要な事実がわかります。"
        },
        {
          heading: "3. 複素対数関数と多価性・分枝切断（ブランチカット）",
          body:
            "$e^w = z$（$z \\neq 0$）の逆関数である複素対数関数は、偏角の $2\\pi$ 不定性のため無限個の値をとる**多価関数**になります：$$\\log z = \\ln|z| + i(\\mathrm{Arg}\\,z + 2\\pi k) \\quad (k \\in \\mathbb{Z})$$$k=0$ に選んだものを主値 $\\mathrm{Log}\\,z$ と呼びますが、負の実軸 $(-\\infty, 0]$ をまたぐと虚部が $+\\pi$ から $-\\pi$ へ不連続にジャンプします。この切り目を**分枝切断（branch cut）**、原点を**分岐点（branch point）**と呼びます。一般べき乗も $z^\\alpha = e^{\\alpha \\log z}$ で定義されます（例えば $i^i = e^{i(\\frac{\\pi}{2}+2\\pi k)i} = e^{-\\frac{\\pi}{2}-2\\pi k}$ は無限個の実数値！）。"
        }
      ],
      example: {
        problem: "方程式 $\\sin z = 2$ の複素数解をすべて求めよ（実数では解なしだが複素数では存在する！）。",
        steps:
          "$\\frac{e^{iz} - e^{-iz}}{2i} = 2$ より $w = e^{iz}$ とおくと $w - w^{-1} = 4i \\Rightarrow w^2 - 4iw - 1 = 0$。解の公式より $w = 2i \\pm \\sqrt{-4 + 1} = (2 \\pm \\sqrt{3})i$。絶対値は $2\\pm\\sqrt{3}$、偏角は $\\frac{\\pi}{2} + 2\\pi k$ なので：$$iz = \\ln(2 \\pm \\sqrt{3}) + i\\left(\\frac{\\pi}{2} + 2\\pi k\\right) \\implies z = \\left(\\frac{\\pi}{2} + 2\\pi k\\right) - i\\ln(2 \\pm \\sqrt{3}) = \\left(\\frac{\\pi}{2} + 2\\pi k\\right) \\mp i\\ln(2 + \\sqrt{3})$$ここで $\\ln(2-\\sqrt{3}) = -\\ln(2+\\sqrt{3})$ を用いた。"
      },
      insight:
        "ドメインカラーリング実験室で `log(z)` を表示すると、負の実軸に鮮やかな色の断層（分枝切断）がくっきり見えます。これが「1周回ると $2\\pi i$ 上の階に登ってしまう螺旋階段」の切り口です。"
    },
    {
      id: "ch-05",
      num: "05",
      stage: "stage2",
      level: "大学2年 · 核心",
      title: "複素微分とコーシー＝リーマン方程式",
      en: "Complex Differentiation & Cauchy–Riemann Equations",
      tagline: "「あらゆる方向から同じ極限」というただ1つの条件が、複素解析の奇跡を生む",
      labTarget: "lab-conformal",
      keyFormula: "$$\\frac{\\partial u}{\\partial x} = \\frac{\\partial v}{\\partial y}, \\qquad \\frac{\\partial u}{\\partial y} = -\\frac{\\partial v}{\\partial x} \\quad \\Longleftrightarrow \\quad \\frac{\\partial f}{\\partial \\bar{z}} = 0$$",
      summary:
        "複素関数 $f(z) = u(x,y) + i v(x,y)$ の微分可能性を定義し、実2変数微分との決定的な違いを学びます。コーシー＝リーマン方程式と調和関数との深い関係も徹底解説します。",
      sections: [
        {
          heading: "1. 複素微分可能性の厳しさ",
          body:
            "複素関数 $f$ の点 $z_0$ での微分係数は実数と同じ形の極限 $$f'(z_0) = \\lim_{h \\to 0} \\frac{f(z_0 + h) - f(z_0)}{h}$$ で定義されます。しかし決定的に異なるのは、$h \\in \\mathbb{C}$ が実軸方向・虚軸方向・斜め・螺旋など**複素平面上のあらゆる方向から $0$ に近づいたとき、すべて同じ複素数に収束しなければならない**点です。領域内の各点で複素微分可能な関数を**正則関数（holomorphic function）**といいます。"
        },
        {
          heading: "2. コーシー＝リーマン方程式とヤコビ行列",
          body:
            "$h = \\Delta x$（実軸方向）と $h = i\\Delta y$（虚軸方向）の2方向から極限をとって等置すると、実部 $u$ と虚部 $v$ が満たすべき**コーシー＝リーマン（CR）方程式** $$u_x = v_y, \\qquad u_y = -v_x$$ が導かれます。逆に $u, v$ が実 $C^1$ 級（あるいは全微分可能）で CR 方程式を満たせば $f$ は複素微分可能です。これはヤコビ行列 $J = \\begin{pmatrix} u_x & u_y \\\\ v_x & v_y \\end{pmatrix}$ が $\\begin{pmatrix} a & -b \\\\ b & a \\end{pmatrix}$ 型（つまり**局所的な拡大回転行列**）であることと完全に同値です！"
        },
        {
          heading: "3. Wirtinger 微分と調和関数（ラプラス方程式）",
          body:
            "$z = x+iy,\\; \\bar{z} = x-iy$ を独立変数と見なす Wirtinger 微分 $\\frac{\\partial}{\\partial \\bar{z}} = \\frac{1}{2}\\left(\\frac{\\partial}{\\partial x} + i\\frac{\\partial}{\\partial y}\\right)$ を用いると、CR 方程式は単に $\\frac{\\partial f}{\\partial \\bar{z}} = 0$（つまり「$f$ は $\\bar{z}$ に依存しない $z$ だけの関数」）と表せます。さらに CR 方程式をもう一度偏微分すると $$\\Delta u = u_{xx} + u_{yy} = 0, \\qquad \\Delta v = v_{xx} + v_{yy} = 0$$ が得られ、正則関数の実部・虚部は自動的に**調和関数**（静電場・定常熱分布・非圧縮渦なし流のポテンシャル）になります。"
        }
      ],
      example: {
        problem: "$f(z) = \\bar{z}$ および $g(z) = |z|^2$ は複素微分可能か？CR 方程式を用いて調べよ。",
        steps:
          "(1) $f(z) = x - iy$ では $u=x, v=-y$ より $u_x = 1,\\; v_y = -1$。$u_x \\neq v_y$ なので、実関数としては滑らかなのに複素平面の**どこでも複素微分不可能**！\n(2) $g(z) = x^2 + y^2$ では $u=x^2+y^2, v=0$ より $u_x=2x, u_y=2y, v_x=v_y=0$。CR 方程式は $x=y=0$ でのみ成立し、$g$ は**原点 $z=0$ でのみ複素微分可能**（しかし原点のどんな近傍でも正則ではない）。"
      },
      insight:
        "CR 方程式により、$\\nabla u \\cdot \\nabla v = u_x v_x + u_y v_y = u_x(-u_y) + u_y u_x = 0$ が成り立ちます。つまり正則関数の等位線 $u = \\text{const}$ と $v = \\text{const}$ は必ず直交します（静電場の等電位線と電気力線、流体の等ポテンシャル線と流線が直交する数学的理由！）。"
    },
    {
      id: "ch-06",
      num: "06",
      stage: "stage2",
      level: "大学2–3年 · 幾何",
      title: "等角写像・メビウス変換とリーマン球面",
      en: "Conformal Mappings, Möbius Transformations & Riemann Sphere",
      tagline: "正則写像は微小な角度を完璧に保ち、無限遠点を1点に閉じて球面を描く",
      labTarget: "lab-conformal",
      keyFormula: "$$w = \\frac{az + b}{cz + d} \\quad (ad - bc \\neq 0), \\qquad w = \\frac{1}{2}\\left(z + \\frac{1}{z}\\right)$$",
      summary:
        "正則関数を「2次元平面から2次元平面への変換」として幾何学的に理解します。角度を保つ等角写像、円を円へ写すメビウス変換、無限遠点を幾何学的に扱うリーマン球面、翼型を生むジューコフスキー変換までを網羅します。",
      sections: [
        {
          heading: "1. 等角写像（Conformal Mapping）の本質",
          body:
            "正則関数 $w = f(z)$ が $f'(z_0) \\neq 0$ を満たす点 $z_0$ の近くでは、$f(z) \\approx f(z_0) + f'(z_0)(z - z_0)$ と近似できます。これは微小変位ベクトルがすべて一様に倍率 $|f'(z_0)|$ 倍・角度 $\\arg f'(z_0)$ だけ回転されることを意味します。したがって $z_0$ で交わる任意の2曲線のなす角と向きがそのまま保存されます（**等角性**）。逆に $f'(z_0)=0$ の臨界点（例：$w=z^2$ の原点）では角度が2倍以上に開きます。"
        },
        {
          heading: "2. 一次分数変換（メビウス変換）と円円対応",
          body:
            "$ad - bc \\neq 0$ を満たす $w = \\frac{az+b}{cz+d}$ を**メビウス変換（一次分数変換）**といいます。平行移動・拡大回転・反転 $1/z$ の合成に分解できるため、(1) 直線を「無限遠点を通る円」と見なした**一般化円を必ず一般化円に写す**、(2) 異なる3点を任意の3点へ一意に写せる、(3) 4点の複比を保つ、(4) 合成に関して群 $PSL(2,\\mathbb{C})$ をなす、という美しい性質を持ちます。特にケイリー変換 $w = \\frac{z - i}{z + i}$ は上半平面 $\\mathrm{Im}(z) > 0$ を単位円板 $|w| < 1$ へ等角に写します。"
        },
        {
          heading: "3. リーマン球面とジューコフスキー変換・リーマンの写像定理",
          body:
            "複素平面 $\\mathbb{C}$ にただ1つの無限遠点 $\\infty$ を加えた $\\widehat{\\mathbb{C}} = \\mathbb{C} \\cup \\{\\infty\\}$ は、単位球面 $S^2$ の北極 $N=(0,0,1)$ からの**立体射影**によって球面と1対1対応します（**リーマン球面**）。平面上の直線は北極を通る球面上の円になります。応用上有名な**ジューコフスキー変換** $w = \\frac{1}{2}(z + 1/z)$ は、原点から少しずらした円を飛行機の断面（翼型）へ写し、円柱周りの流れから翼周りの揚力を計算可能にしました。さらに**リーマンの写像定理**は、$\\mathbb{C}$ 全体でない任意の単連結領域は単位円板へ双正則（全単射等角）に写せることを保証します。"
        }
      ],
      example: {
        problem: "ケイリー変換 $w = \\dfrac{z - i}{z + i}$ によって、実軸 $y = 0$ と上半平面 $y > 0$ がそれぞれ $w$-平面のどこに写るか示せ。",
        steps:
          "任意の $z = x + iy$ に対し、$|w|^2 = \\dfrac{|z-i|^2}{|z+i|^2} = \\dfrac{x^2 + (y-1)^2}{x^2 + (y+1)^2}$。分子と分母の差は $(y-1)^2 - (y+1)^2 = -4y$。\n・実軸 $y = 0$ では分子＝分母なので $|w| = 1$（単位円周全体、ただし $z=\\infty \\mapsto w=1$）。\n・上半平面 $y > 0$ では分子 $<$ 分母なので $|w| < 1$（単位円板の内部）！等角写像実験室で直交格子が円板内に美しく折りたたまれる様子を確認できます。"
      },
      insight:
        "流体力学や電磁気学で複雑な形状（翼型・角のある導線など）のラプラス方程式を解きたいとき、等角写像で単純な上半平面や単位円板へ変換して解いてから逆写像で戻す手法は「調和関数は等角写像で保たれる」という定理に基づいています。"
    },
    {
      id: "ch-07",
      num: "07",
      stage: "stage3",
      level: "大学2–3年 · 核心",
      title: "複素線積分とコーシーの積分定理",
      en: "Complex Contour Integration & Cauchy's Integral Theorem",
      tagline: "特異点を囲まない限り、どんな遠回りでも積分値は変わらない",
      labTarget: "lab-contour",
      keyFormula: "$$\\oint_C f(z)\\,dz = 0 \\quad (\\text{単連結領域で正則}), \\qquad \\oint_{|z|=R} \\frac{dz}{z} = 2\\pi i$$",
      summary:
        "複素解析の心臓部である複素線積分に入ります。基本例 $\\oint z^n dz$ の計算から、複素解析で最も重要な定理の1つ「コーシーの積分定理」と積分路の連続変形（ホモトピー不変性）を学びます。",
      sections: [
        {
          heading: "1. 複素線積分の定義と ML 不等式",
          body:
            "滑らかな曲線 $C: z(t)\\; (a \\le t \\le b)$ に沿う複素線積分は $$\\int_C f(z)\\,dz = \\int_a^b f\\bigl(z(t)\\bigr) z'(t)\\,dt$$ で定義されます。積分の大きさの評価には **ML 不等式**（ダルブーの不等式）が極めて重要です：曲線 $C$ 上で $|f(z)| \\le M$、曲線の長さが $L$ ならば $$\\left|\\int_C f(z)\\,dz\\right| \\le M L$$"
        },
        {
          heading: "2. 決定的な計算例：なぜ 1/z の1周積分だけ 2πi なのか",
          body:
            "原点中心・半径 $R$ の反時計回りの円 $C: z(t) = R e^{it}\\; (0 \\le t \\le 2\\pi)$ 上で $z^n$（$n \\in \\mathbb{Z}$）を積分すると、$z'(t) = i R e^{it}$ より $$\\oint_C z^n\\,dz = i R^{n+1} \\int_0^{2\\pi} e^{i(n+1)t}\\,dt = \\begin{cases} 2\\pi i & (n = -1) \\\\ 0 & (n \\neq -1) \\end{cases}$$ $n = -1$ のときだけ半径 $R$ が消えて $2\\pi i$ が残ります！このたった1つの計算が、後のコーシー積分公式や留数定理のすべての源泉です。"
        },
        {
          heading: "3. コーシーの積分定理（コーシー＝グルサの定理）",
          body:
            "**定理**：単連結領域 $D$（穴のない領域）で $f(z)$ が正則ならば、$D$ 内の任意の閉曲線 $C$ に沿う複素線積分は $0$ である：$$\\oint_C f(z)\\,dz = 0$$（$f'$ の連続性を仮定すればグリーンの定理と CR 方程式 $u_x=v_y, u_y=-v_x$ から直ちに従い、グルサは正則性のみで十分であることを三角形分割法で証明しました）。系として、**特異点を横切らない限り積分路をゴム紐のように連続変形しても積分値は一切変わりません**。"
        }
      ],
      example: {
        problem: "関数 $f(z) = \\dfrac{1}{z^2 - 1}$ を、中心 $z = 1$、半径 $1$ の反時計回りの円 $C$ に沿って積分せよ。",
        steps:
          "部分分数分解すると $f(z) = \\frac{1}{2}\\left(\\frac{1}{z-1} - \\frac{1}{z+1}\\right)$。\n・$\\frac{1}{z+1}$ の特異点 $z = -1$ は円 $C$（$|z-1|=1$）の外部にあるため、コーシーの積分定理により $\\oint_C \\frac{dz}{z+1} = 0$。\n・$\\frac{1}{z-1}$ の特異点 $z = 1$ は円 $C$ の内部にあるため、$\\oint_C \\frac{dz}{z-1} = 2\\pi i$。\nしたがって $\\oint_C \\frac{dz}{z^2-1} = \\frac{1}{2}(2\\pi i - 0) = \\pi i$。"
      },
      insight:
        "「正則関数の閉曲線積分がゼロになる」ということは、2点を結ぶ積分が経路によらず決まること、すなわち単連結領域では正則関数に必ず原始関数 $F(z) = \\int_{z_0}^z f(\\zeta)\\,d\\zeta$ が存在することを意味します。"
    },
    {
      id: "ch-08",
      num: "08",
      stage: "stage3",
      level: "大学2–3年 · 核心",
      title: "コーシーの積分公式と正則関数の驚異的剛性",
      en: "Cauchy's Integral Formula & Rigidity of Holomorphic Functions",
      tagline: "境界上の値だけで内部のすべての点と無限階の微分係数が完全に決まる",
      labTarget: "lab-contour",
      keyFormula: "$$f(z_0) = \\frac{1}{2\\pi i}\\oint_C \\frac{f(z)}{z - z_0}\\,dz, \\qquad f^{(n)}(z_0) = \\frac{n!}{2\\pi i}\\oint_C \\frac{f(z)}{(z - z_0)^{n+1}}\\,dz$$",
      summary:
        "複素解析で最も美しい公式「コーシーの積分公式」を学びます。ここから「1回複素微分可能なら無限回微分可能」「リウヴィルの定理」「代数学の基本定理の3行証明」「最大値原理」「一致の定理」がドミノ倒しのように導かれます。",
      sections: [
        {
          heading: "1. コーシーの積分公式と高階導関数公式",
          body:
            "単連結領域 $D$ で正則な $f(z)$ と、$D$ 内の単純閉曲線 $C$ の内部の点 $z_0$ に対して、$z_0$ を囲む小さな円 $|z-z_0|=\\varepsilon$ へ積分路を縮めることで **コーシーの積分公式** が得られます：$$f(z_0) = \\frac{1}{2\\pi i}\\oint_C \\frac{f(z)}{z - z_0}\\,dz$$さらに $z_0$ に関して積分記号下で何回でも微分できるため、高階導関数公式が成り立ち、**「複素関数は1回微分可能（正則）ならば自動的に無限回微分可能（$C^\\infty$ 級）」**という実解析では到底ありえない驚異的事実が証明されます。"
        },
        {
          heading: "2. コーシーの不等式とリウヴィルの定理",
          body:
            "半径 $R$ の円周上で $|f(z)| \\le M$ ならば高階導関数公式＋ML 不等式から **コーシーの不等式** $|f^{(n)}(z_0)| \\le \\frac{n!\\,M}{R^n}$ が従います。特に全平面 $\\mathbb{C}$ で正則かつ有界（$|f(z)| \\le M$）な整関数では $R \\to \\infty$ として $f'(z_0) = 0$ がすべての点で成り立つため定数になります（**リウヴィルの定理**）。これを使えば**代数学の基本定理**はたった3行で証明できます：「もし多項式 $P(z)$ に根がなければ $1/P(z)$ は有界な整関数となり、リウヴィルの定理より定数となって矛盾！」。"
        },
        {
          heading: "3. 平均値の性質・最大値原理・一致の定理",
          body:
            "円周上の積分公式から、$f(z_0)$ は中心 $z_0$ の任意の円周上の値の平均に等しくなります（平均値の性質）。その結果、非定数正則関数の絶対値 $|f(z)|$ は領域内部で極大値を持てず、最大値は必ず境界上で達成されます（**最大値原理**）。さらに、集積点を持つ点列上で一致する2つの正則関数は連結領域全体で恒等的に一致するという強力な**一致の定理**が成り立ちます。正則関数はまるで結晶のように極めて「硬い（rigid）」構造を持つのです。"
        }
      ],
      example: {
        problem: "コーシーの積分公式を用いて $\\displaystyle \\oint_{|z|=2} \\frac{e^z}{(z - 1)^3}\\,dz$ を計算せよ。",
        steps:
          "$f(z) = e^z$ は全平面で正則であり、$z_0 = 1$ は円 $|z| = 2$ の内部にある。高階導関数公式（$n = 2$）を適用すると：$$\\oint_{|z|=2} \\frac{e^z}{(z - 1)^{2+1}}\\,dz = \\frac{2\\pi i}{2!} f''(1) = \\pi i \\cdot e^1 = \\pi e i$$直接パラメータ置換で計算すると絶望的に複雑だが、積分公式を使えばわずか2行で厳密値が出る！"
      },
      insight:
        "実数の世界では1回微分可能でも2階導関数が存在しない関数（例：$x|x|$）や、無限回微分可能でもテイラー展開に一致しない関数（$e^{-1/x^2}$）がいくらでもあります。複素微分可能という条件がどれほど強い制約を課しているかを実感できます。"
    },
    {
      id: "ch-09",
      num: "09",
      stage: "stage3",
      level: "大学2–3年 · 核心",
      title: "テイラー展開・ローラン展開と孤立特異点の分類",
      en: "Taylor & Laurent Series, Classification of Isolated Singularities",
      tagline: "負べき項を含むローラン展開が、特異点の性格を3種類に完全に暴く",
      labTarget: "lab-domain",
      keyFormula: "$$f(z) = \\sum_{n=-\\infty}^{\\infty} c_n (z - a)^n, \\qquad c_n = \\frac{1}{2\\pi i}\\oint_C \\frac{f(\\zeta)}{(\\zeta - a)^{n+1}}\\,d\\zeta$$",
      summary:
        "正則関数のテイラー展開と収束半径の幾何学的意味を理解し、穴あき円環領域での「ローラン展開」へ拡張します。負べき項（主要部）の個数から孤立特異点を3種類に完全分類します。",
      sections: [
        {
          heading: "1. テイラー展開と収束半径の秘密",
          body:
            "円板 $|z-a| < R$ で正則な関数 $f(z)$ は、コーシー積分公式の核 $\\frac{1}{\\zeta - z}$ を等比級数展開することで、その円板内で必ずテイラー級数 $f(z) = \\sum_{n=0}^\\infty \\frac{f^{(n)}(a)}{n!}(z-a)^n$ に収束します。最大の収束半径 $R$ は**中心 $a$ から最も近い特異点までの距離**に厳密に一致します。実関数 $\\frac{1}{1+x^2}$ は実軸上のどこでも滑らかなのにマクローリン展開が $|x| < 1$ でしか収束しない謎は、複素平面の虚軸上に極 $z = \\pm i$（距離 $1$）が存在するからだったのです！"
        },
        {
          heading: "2. ローラン展開：正則部と主要部",
          body:
            "中心 $a$ に特異点があっても、円環領域 $r < |z - a| < R$ で正則なら、負の整数乗まで許した**ローラン展開** $$f(z) = \\underbrace{\\sum_{n=0}^{\\infty} c_n (z-a)^n}_{\\text{正則部}} + \\underbrace{\\sum_{m=1}^{\\infty} \\frac{c_{-m}}{(z-a)^m}}_{\\text{主要部（特異部）}}$$ が一意に存在します。特に $(z-a)^{-1}$ の係数 $c_{-1} = \\frac{1}{2\\pi i}\\oint_C f(z)\\,dz$ が次章の主役「留数」です。"
        },
        {
          heading: "3. 孤立特異点の3分類とピカールの大定理",
          body:
            "孤立特異点 $z = a$ の周りのローラン展開の主要部により、特異点は次の3種に完全分類されます：\n1. **除去可能特異点**（主要部が $0$）：例 $\\frac{\\sin z}{z}$ の $z=0$。$f(0)=1$ と定義し直せば正則になる。\n2. **$m$ 位の極**（主要部が有限個、最高次が $(z-a)^{-m}$）：例 $\\frac{1}{(z-1)^2}$。$|f(z)| \\to \\infty$ と綺麗に発散。\n3. **真性特異点**（主要部が無限個）：例 $e^{1/z} = \\sum_{n=0}^\\infty \\frac{1}{n! z^n}$ の $z=0$。どんなに小さな近傍でも像が $\\mathbb{C}$ で稠密（カゾラーティ＝ワイエルシュトラスの定理）、さらには高々1点を除くすべての複素数値を無限回とる（**ピカールの大定理**）という凄まじい振る舞いを示します。"
        }
      ],
      example: {
        problem: "関数 $f(z) = \\dfrac{1}{z(z - 1)}$ を円環領域 (1) $0 < |z| < 1$ および (2) $|z| > 1$ でそれぞれローラン展開せよ。",
        steps:
          "部分分数分解は $f(z) = -\\frac{1}{z} + \\frac{1}{z-1}$。\n(1) $0 < |z| < 1$ では $|z| < 1$ より $\\frac{1}{z-1} = -\\frac{1}{1-z} = -\\sum_{n=0}^\\infty z^n$ なので：$$f(z) = -\\frac{1}{z} - 1 - z - z^2 - \\dots$$（$z=0$ は1位の極、留数 $c_{-1} = -1$）\n(2) $|z| > 1$ では $|1/z| < 1$ より $\\frac{1}{z-1} = \\frac{1}{z}\\cdot\\frac{1}{1-1/z} = \\sum_{n=1}^\\infty z^{-n}$ なので：$$f(z) = -\\frac{1}{z} + \\left(\\frac{1}{z} + \\frac{1}{z^2} + \\frac{1}{z^3} + \\dots\\right) = \\sum_{n=2}^{\\infty} \\frac{1}{z^n}$$同じ関数でも領域によってローラン展開は異なる！"
      },
      insight:
        "ドメインカラーリング実験室で `exp(1/z)` を選ぶと、原点の周りに虹色の渦が無限に密集する「真性特異点」の圧倒的な姿を自分の目で観察できます。"
    },
    {
      id: "ch-10",
      num: "10",
      stage: "stage3",
      level: "大学2–3年 · 核心",
      title: "留数定理と実定積分・級数和への応用",
      en: "Residue Theorem & Evaluation of Real Integrals",
      tagline: "実数だけでは解けない定積分を、複素平面の「極の留数」で鮮やかに撃ち抜く",
      labTarget: "lab-contour",
      keyFormula: "$$\\oint_C f(z)\\,dz = 2\\pi i \\sum_{k} \\mathrm{Res}(f, a_k), \\qquad \\mathrm{Res}(f, a) = \\frac{1}{(m-1)!}\\lim_{z\\to a}\\frac{d^{m-1}}{dz^{m-1}}\\bigl[(z-a)^m f(z)\\bigr]$$",
      summary:
        "複素解析最大の計算ツール「コーシーの留数定理」を習得します。1位の極・高位の極の留数公式、実定積分への応用（半円積分路・ジョルダンの補題・ディリクレ積分）、偏角の原理・ルーシェの定理まで網羅します。",
      sections: [
        {
          heading: "1. コーシーの留数定理と留数計算の3公式",
          body:
            "単純閉曲線 $C$ の内部に有限個の孤立特異点 $a_1, \\dots, a_N$ を持つ正則関数 $f$ に対し、積分路を各特異点を囲む小円へ変形すると、ローラン展開の $(z-a_k)^{-1}$ の係数 $c_{-1} = \\mathrm{Res}(f, a_k)$ だけが $2\\pi i$ 倍で生き残ります：$$\\oint_C f(z)\\,dz = 2\\pi i \\sum_{k=1}^N \\mathrm{Res}(f, a_k)$$実用上よく使う留数計算公式：\n・**1位の極**：$\\mathrm{Res}(f, a) = \\lim_{z\\to a}(z-a)f(z)$\n・**商の形 $P(z)/Q(z)$**（$Q(a)=0, Q'(a)\\neq 0$）：$\\mathrm{Res}(f, a) = \\dfrac{P(a)}{Q'(a)}$\n・**$m$ 位の極**：$\\mathrm{Res}(f, a) = \\dfrac{1}{(m-1)!}\\lim_{z\\to a}\\dfrac{d^{m-1}}{dz^{m-1}}\\bigl[(z-a)^m f(z)\\bigr]$"
        },
        {
          heading: "2. 実定積分への3大応用パターン",
          body:
            "1. **三角関数の有理式 $\\int_0^{2\\pi} R(\\cos\\theta, \\sin\\theta)\\,d\\theta$**：$z = e^{i\\theta}$ とおき、$\\cos\\theta=\\frac{z+z^{-1}}{2},\\; d\\theta=\\frac{dz}{iz}$ として単位円 $|z|=1$ 内の極の留数和に帰着。\n2. **有理関数の広義積分 $\\int_{-\\infty}^{\\infty} \\frac{P(x)}{Q(x)}\\,dx$**：上半平面の半円閉路をとり、半径 $R\\to\\infty$ で円弧部分が $0$ になる（$\\deg Q \\ge \\deg P + 2$）ことを示して上半平面の極の留数和 $\\times 2\\pi i$ で算出。\n3. **フーリエ型積分 $\\int_{-\\infty}^{\\infty} f(x) e^{i\\omega x}\\,dx$**：**ジョルダンの補題**により $|f(z)|\\to 0$ だけで上半円弧積分が消え、ディリクレ積分 $\\int_0^\\infty \\frac{\\sin x}{x}\\,dx = \\frac{\\pi}{2}$ や物理のグリーン関数が鮮やかに求まります。"
        },
        {
          heading: "3. 偏角の原理とルーシェの定理",
          body:
            "有理型関数 $f$ の対数微分 $f'/f$ に留数定理を適用すると、零点では $+$(重複度)、極では $-$(位数) の留数が出るため、**偏角の原理** $$\\frac{1}{2\\pi i}\\oint_C \\frac{f'(z)}{f(z)}\\,dz = N - P = \\frac{1}{2\\pi}\\Delta_C \\arg f(z)$$（$N$ は内部の零点個数、$P$ は極の個数）が得られます。さらに閉曲線 $C$ 上で $|g(z)| < |f(z)|$ なら $f$ と $f+g$ は内部に同数の零点を持つという**ルーシェの定理**は、制御工学のナイキスト安定判別法や多項式の根の配置判定に直結します。"
        }
      ],
      example: {
        problem: "留数定理を用いて広義実定積分 $\\displaystyle I = \\int_{-\\infty}^{\\infty} \\frac{dx}{(x^2 + 1)^2}$ を求めよ。",
        steps:
          "複素関数 $f(z) = \\frac{1}{(z^2+1)^2} = \\frac{1}{(z-i)^2(z+i)^2}$ を上半平面の半円閉路（$-R \\to R$ と上半円弧 $C_R$）で積分する。$C_R$ 上では $|f(z)| \\sim R^{-4}$、弧長 $\\pi R$ より $|\\int_{C_R}| \\to 0$。\n上半平面にある極は $z = i$（2位の極）のみ。留数は：$$\\mathrm{Res}(f, i) = \\lim_{z\\to i} \\frac{d}{dz}\\left[\\frac{1}{(z+i)^2}\\right] = \\lim_{z\\to i} \\frac{-2}{(z+i)^3} = \\frac{-2}{(2i)^3} = \\frac{-2}{-8i} = \\frac{1}{4i}$$よって $I = 2\\pi i \\cdot \\frac{1}{4i} = \\dfrac{\\pi}{2}$。"
      },
      insight:
        "「実軸上の2点をつなぐ最短路は、複素平面を通る回り道である」— 数学者アダマールの有名な言葉は、まさに留数定理による実積分計算の本質を突いています。"
    },
    {
      id: "ch-11",
      num: "11",
      stage: "stage4",
      level: "大学3–4年 · 発展",
      title: "解析接続・リーマン面と特殊関数（ガンマ・ゼータ）",
      en: "Analytic Continuation, Riemann Surfaces, Gamma & Zeta Functions",
      tagline: "関数の本当の定義域を広げ、多価関数を美しい曲面の上で1価にする",
      labTarget: "lab-domain",
      keyFormula: "$$\\Gamma(z)\\Gamma(1-z) = \\frac{\\pi}{\\sin(\\pi z)}, \\qquad \\zeta(s) = \\sum_{n=1}^{\\infty} \\frac{1}{n^s} \\; (\\mathrm{Re}\\,s > 1) \\;\\leadsto\\; \\zeta(-1) = -\\frac{1}{12}$$",
      summary:
        "一致の定理が生み出す「解析接続」の思想、多価関数を自然に扱う幾何学的舞台「リーマン面」、そして階乗を複素平面全体へ拡張するガンマ関数と素数の秘密を握るリーマン・ゼータ関数を展望します。",
      sections: [
        {
          heading: "1. 解析接続：局所の数式から大域の正体へ",
          body:
            "等比級数 $\\sum_{n=0}^\\infty z^n$ は $|z| < 1$ でしか収束しませんが、その和 $\\frac{1}{1-z}$ は $z = 1$ を除く全複素平面 $\\mathbb{C}\\setminus\\{1\\}$ で正則です。一致の定理により、ある領域で正則な関数を別の領域へ正則性を保って延長する方法は**存在するなら一意**に決まります（**解析接続**）。元の級数表示は関数の「局所的な1枚の顔」にすぎず、解析接続によって関数本来の完全な姿が現れます。"
        },
        {
          heading: "2. リーマン面：多価関数を住まわせる多層空間",
          body:
            "$w = \\sqrt{z}$ は1つの $z$ に2つの値 $+\\sqrt{z}, -\\sqrt{z}$ が対応し、原点を1周すると符号が入れ替わり、2周して元に戻ります。リーマンは「複素平面を2枚用意して分枝切断で十字に貼り合わせた曲面」を考えれば、$w = \\sqrt{z}$ はその上で完璧な**1価正則関数**になることを見抜きました。同様に $\\log z$ のリーマン面は無限に続く螺旋階段であり、楕円積分のリーマン面はトーラス（ドーナツ型）になります。この発想が現代の複素多様体・代数幾何学を生みました。"
        },
        {
          heading: "3. ガンマ関数とリーマン・ゼータ関数・リーマン予想",
          body:
            "階乗の一般化 $\\Gamma(z) = \\int_0^\\infty t^{z-1} e^{-t}\\,dt$（$\\mathrm{Re}\\,z > 0$）は、関数等式 $\\Gamma(z+1)=z\\Gamma(z)$ によって $z = 0, -1, -2, \\dots$ に1位の極を持つ有理型関数へ解析接続されます（ドメインカラーリング実験室で `gamma(z)` を直接見られます！）。また**リーマン・ゼータ関数** $\\zeta(s) = \\sum_{n=1}^\\infty n^{-s} = \\prod_p (1 - p^{-s})^{-1}$ も $s=1$（1位の極）を除く全平面へ解析接続され、$\\zeta(-1) = -\\frac{1}{12}$ となります（これは $1+2+3+\\dots$ の普通の和ではなく、解析接続先の値です）。$\\zeta(s)$ の非自明な零点がすべて臨界線 $\\mathrm{Re}(s) = \\frac{1}{2}$ 上にあるという**リーマン予想**は、素数分布の誤差を支配する現代数学最大の未解決問題です。"
        }
      ],
      example: {
        problem: "オイラーの反射公式 $\\Gamma(z)\\Gamma(1-z) = \\dfrac{\\pi}{\\sin(\\pi z)}$ を用いて $\\Gamma\\left(\\dfrac{1}{2}\\right)$ の値と、$\\Gamma(z)$ の $z = -n$（$n=0,1,2,\\dots$）での留数を求めよ。",
        steps:
          "(1) $z = \\frac{1}{2}$ を代入すると $\\bigl[\\Gamma(\\frac{1}{2})\\bigr]^2 = \\frac{\\pi}{\\sin(\\pi/2)} = \\pi$。$\\Gamma(\\frac{1}{2}) > 0$ より $\\Gamma\\left(\\frac{1}{2}\\right) = \\sqrt{\\pi}$（ガウス積分 $\\int_{-\\infty}^\\infty e^{-x^2}dx = \\sqrt{\\pi}$ に対応！）。\n(2) $\\Gamma(z) = \\frac{\\Gamma(z+n+1)}{z(z+1)\\cdots(z+n)}$ より、$z = -n$（1位の極）での留数は $$\\mathrm{Res}(\\Gamma, -n) = \\lim_{z\\to -n}(z+n)\\Gamma(z) = \\frac{\\Gamma(1)}{(-n)(-n+1)\\cdots(-1)} = \\frac{(-1)^n}{n!}$$"
      },
      insight:
        "リーマンが1859年のわずか8ページの論文でゼータ関数を複素変数 $s = \\sigma + it$ へと拡張したことで、「離散的な素数の個数」と「複素平面上の零点の位置」という全く異質な世界が結ばれました。"
    },
    {
      id: "ch-12",
      num: "12",
      stage: "stage4",
      level: "大学専門 · 理工応用",
      title: "複素解析と理工学・現代科学の接点",
      en: "Applications in Physics, Engineering, Signal Processing & Fractals",
      tagline: "交流回路・制御安定性・フーリエ変換・量子波動関数・フラクタルを貫く共通言語",
      labTarget: "lab-sphere",
      keyFormula: "$$Z(\\omega) = R + i\\omega L + \\frac{1}{i\\omega C}, \\qquad i\\hbar\\frac{\\partial \\psi}{\\partial t} = \\hat{H}\\psi, \\qquad z_{n+1} = z_n^2 + c$$",
      summary:
        "複素数は純粋数学にとどまらず、現代の物理学・電気工学・信号処理・流体力学・力学系の標準言語です。実際の理工学で複素平面や極・留数がどう使われているかを俯瞰します。",
      sections: [
        {
          heading: "1. 電気回路のフェーザ表示・フーリエ変換・ラプラス変換",
          body:
            "交流回路では正弦波 $A\\cos(\\omega t + \\phi) = \\mathrm{Re}(A e^{i\\phi} e^{i\\omega t})$ と複素表示（フェーザ）することで、微積分方程式が単なる複素オームの法則 $V = Z I$ に変わります。また信号処理の**フーリエ変換** $\\hat{f}(\\omega) = \\int f(t)e^{-i\\omega t}dt$ は波を複素回転成分に分解し、制御工学の**ラプラス変換** $F(s) = \\int_0^\\infty f(t)e^{-st}dt$ では「伝達関数の**極が複素 $s$-平面の左半平面 $\\mathrm{Re}(s) < 0$ にすべて収まること**」がシステム安定性の必要十分条件になります（極の虚部が振動周波数、実部が減衰率！）。"
        },
        {
          heading: "2. 量子力学の複素波動関数と位相干渉",
          body:
            "量子力学では粒子の状態は複素確率振幅（波動関数）$\\psi(x,t) \\in \\mathbb{C}$ で記述され、観測確率密度は絶対値の2乗 $|\\psi|^2$ です。2つの経路の重ね合わせ $|\\psi_1 + \\psi_2|^2 = |\\psi_1|^2 + |\\psi_2|^2 + 2\\mathrm{Re}(\\bar{\\psi}_1\\psi_2)$ に現れる交差項こそが量子干渉の正体であり、複素位相 $e^{i\\phi}$ の差が建設的・破壊的干渉を生み出します。量子コンピュータの量子ビット（ブロッホ球）は、まさに複素射影直線＝リーマン球面そのものです。"
        },
        {
          heading: "3. 複素力学系：マンデルブロ集合とジュリア集合",
          body:
            "単純な2次漸化式 $z_{n+1} = z_n^2 + c$ の反復を複素平面上で調べると、無限の自己相似構造（フラクタル）が現れます。初期値 $z_0 = 0$ の軌道が有界にとどまるパラメータ $c \\in \\mathbb{C}$ の集合が**マンデルブロ集合** $\\mathcal{M}$、特定の $c$ を固定したとき軌道が有界となる初期値 $z_0$ の境界が**ジュリア集合** $J_c$ です。驚くべきことに、「$c \\in \\mathcal{M} \\iff J_c$ が連結（1つに繋がっている）」という美しい二分定理（ファトゥ＝ジュリアの定理）が成り立ちます。"
        }
      ],
      example: {
        problem: "RLC 直列回路の複素インピーダンス $Z(\\omega) = R + i\\left(\\omega L - \\frac{1}{\\omega C}\\right)$ で、電流振幅が最大（共振）となる角周波数 $\\omega_0$ とそのときの位相差を求めよ。",
        steps:
          "インピーダンスの大きさは $|Z(\\omega)| = \\sqrt{R^2 + \\left(\\omega L - \\frac{1}{\\omega C}\\right)^2}$。これが最小となるのは虚部（リアクタンス）が $0$ になるとき：$$\\omega_0 L - \\frac{1}{\\omega_0 C} = 0 \\implies \\omega_0 = \\frac{1}{\\sqrt{LC}}$$このとき $Z(\\omega_0) = R$（純実数）となり、偏角 $\\arg Z(\\omega_0) = 0$ すなわち電圧と電流の位相差がゼロ（同相）になる。"
      },
      insight:
        "高校の複素平面から始まった「回転・位相・極」の概念は、大学の留数定理を経て、回路の共振・ロケットの姿勢制御・量子ビット・フラクタル幾何学まで1本の美しい糸で貫かれています。"
    }
  ];

  // Holomorphic Equivalence Map (8 Great Equivalent / Connected Characterizations on a Simply Connected Domain)
  const EQUIVALENCES = [
    {
      num: "01",
      title: "複素微分可能（正則）",
      formula: "$$f'(z_0) = \\lim_{h\\to 0}\\frac{f(z_0+h)-f(z_0)}{h} \\text{ が各点で存在}$$",
      detail: "複素平面のあらゆる方向からの極限が一致する。複素解析の出発点となる定義。"
    },
    {
      num: "02",
      title: "コーシー＝リーマン方程式（$C^1$）",
      formula: "$$u_x = v_y,\\; u_y = -v_x \\iff \\frac{\\partial f}{\\partial \\bar{z}} = 0$$",
      detail: "実2変数関数 $(u,v)$ が全微分可能で CR 方程式を満たすことと同値。ヤコビ行列が拡大回転行列になる。"
    },
    {
      num: "03",
      title: "任意の閉曲線で線積分ゼロ",
      formula: "$$\\oint_C f(z)\\,dz = 0 \\quad (\\forall\\text{ 閉曲線 } C \\subset D)$$",
      detail: "コーシーの積分定理（正則 $\\Rightarrow$ 0）とモレラの定理（連続かつすべての三角形周上で0 $\\Rightarrow$ 正則）により完全同値！"
    },
    {
      num: "04",
      title: "コーシーの積分公式が成立",
      formula: "$$f(z_0) = \\frac{1}{2\\pi i}\\oint_C \\frac{f(z)}{z-z_0}\\,dz$$",
      detail: "境界値から内部の値とすべての高階導関数が積分表示で復元される。"
    },
    {
      num: "05",
      title: "局所べき級数展開可能（解析的）",
      formula: "$$f(z) = \\sum_{n=0}^{\\infty} a_n (z - z_0)^n \\quad (|z - z_0| < R)$$",
      detail: "複素の世界では「正則（1回微分可能）」と「複素解析的（テイラー級数展開可能）」が完全に同値になる。"
    },
    {
      num: "06",
      title: "無限回複素微分可能（$C^\\infty$）",
      formula: "$$f^{(n)}(z) \\text{ がすべての } n \\ge 1 \\text{ で存在}$$",
      detail: "1回複素微分可能なら自動的に何回でも微分可能。実解析との最大の違い。"
    },
    {
      num: "07",
      title: "局所的な等角写像（$f'\\neq 0$）",
      formula: "$$\\det J_f = |f'(z)|^2 > 0,\\; \\text{向きと角度を保存}$$",
      detail: "臨界点を除けば、微小な図形を「回転＋一様拡大」で写す幾何学的変換。"
    },
    {
      num: "08",
      title: "共役調和関数の対",
      formula: "$$\\Delta u = 0,\\; \\Delta v = 0,\\; \\nabla u \\perp \\nabla v$$",
      detail: "単連結領域では、任意の調和関数 $u$ に対し CR 方程式を満たす調和関数 $v$ が定数差を除き一意に存在する。"
    }
  ];

  // Singularity Classification Comparison Table
  const SINGULARITIES = [
    {
      name: "除去可能特異点",
      en: "Removable Singularity",
      laurent: "$c_n = 0 \\;(\\forall n < 0)$<br>主要部なし",
      behavior: "$\\lim_{z\\to a} f(z)$ が有限値に収束（近傍で有界）",
      residue: "$\\mathrm{Res}(f,a) = 0$",
      example: "$\\dfrac{\\sin z}{z},\\; \\dfrac{e^z - 1}{z}$ （$z=0$）",
      visual: "色相が連続で、欠損点を埋めるだけで正則になる"
    },
    {
      name: "1位の極（単純極）",
      en: "Simple Pole (Order 1)",
      laurent: "$\\dfrac{c_{-1}}{z-a} + \\sum_{n\\ge 0} c_n (z-a)^n$",
      behavior: "$|f(z)| \\sim |c_{-1}|/|z-a| \\to \\infty$",
      residue: "$\\lim_{z\\to a}(z-a)f(z)$",
      example: "$\\dfrac{1}{z},\\; \\tan z,\\; \\Gamma(z)$",
      visual: "白く輝き、色相が時計回りにちょうど1周する"
    },
    {
      name: "$m$ 位の極",
      en: "Pole of Order m (m ≥ 2)",
      laurent: "$\\dfrac{c_{-m}}{(z-a)^m} + \\dots + \\dfrac{c_{-1}}{z-a} + \\dots$",
      behavior: "$|f(z)| \\sim |c_{-m}|/|z-a|^m \\to \\infty$",
      residue: "$\\frac{1}{(m-1)!}\\lim_{z\\to a}((z-a)^m f)^{(m-1)}$",
      example: "$\\dfrac{1}{(z-1)^2},\\; \\dfrac{e^z}{z^3}$",
      visual: "白く輝き、色相が時計回りに $m$ 周する"
    },
    {
      name: "真性特異点",
      en: "Essential Singularity",
      laurent: "$c_{-n} \\neq 0$ が無限個存在",
      behavior: "極限なし。高々1点を除く全複素数値を無限回とる（ピカール）",
      residue: "級数展開から $c_{-1}$ を直接抽出",
      example: "$e^{1/z},\\; \\sin(1/z)$ （$z=0$）",
      visual: "極限的に細かい虹色の渦と明暗が無限に密集する"
    },
    {
      name: "分岐点（非孤立的特異構造）",
      en: "Branch Point & Branch Cut",
      laurent: "1価ローラン展開不可（多価関数）",
      behavior: "点を1周すると別の枝（値）に移る",
      residue: "分枝切断を避けるキーホール積分路等で処理",
      example: "$\\sqrt{z},\\; \\log z,\\; z^\\alpha$ （$z=0$）",
      visual: "点から伸びる線（分枝切断）に沿って色相が不連続にジャンプ"
    }
  ];

  // Classic Pitfalls in Complex Analysis
  const PITFALLS = [
    {
      myth: "よくある誤解 #1",
      title: "「√(-1) × √(-1) = √((-1)(-1)) = √1 = 1 ？」",
      desc: "実数の正の数に対する公式 $\\sqrt{a}\\sqrt{b} = \\sqrt{ab}$ は、負の数や複素数では一般には成り立ちません。平方根は複素平面では2価関数であり、主値の偏角を足すと $\\pi/2 + \\pi/2 = \\pi$ になるため符号が反転します。",
      counter: "正しくは $\\sqrt{-1}\\cdot\\sqrt{-1} = i \\cdot i = i^2 = -1$。$\\sqrt{ab} = \\sqrt{a}\\sqrt{b}$ は $\\mathrm{Arg}\\,a + \\mathrm{Arg}\\,b \\in (-\\pi, \\pi]$ のときだけ主値で成立します。"
    },
    {
      myth: "よくある誤解 #2",
      title: "「|sin z| ≤ 1、|cos z| ≤ 1 は複素数でも成り立つ？」",
      desc: "実数では $-1 \\le \\sin x \\le 1$ ですが、複素平面に拡張した瞬間、三角関数は有界性を完全に失います（もし有界な整関数ならリウヴィルの定理で定数になってしまいます！）。",
      counter: "反例：$z = iy$ を代入すると $\\sin(iy) = i\\sinh y$、$\\cos(iy) = \\cosh y$。$y \\to \\infty$ で指数関数的に $\\infty$ へ発散します。"
    },
    {
      myth: "よくある誤解 #3",
      title: "「主値対数で Log(z₁z₂) = Log z₁ + Log z₂ が常に成立？」",
      desc: "多価関数としての $\\log(z_1 z_2) = \\log z_1 + \\log z_2$ は集合として成り立ちますが、偏角を $(-\\pi, \\pi]$ に制限した主値 $\\mathrm{Log}$ では偏角の和が範囲をはみ出して $2\\pi i$ ズレることがあります。",
      counter: "反例：$z_1 = z_2 = e^{3\\pi i/4}$ のとき $\\mathrm{Log}\\,z_1 + \\mathrm{Log}\\,z_2 = \\frac{3\\pi}{2}i$ だが、$z_1 z_2 = e^{-\\pi i/2}$ より $\\mathrm{Log}(z_1 z_2) = -\\frac{\\pi}{2}i$（差が $2\\pi i$！）。"
    },
    {
      myth: "よくある誤解 #4",
      title: "「1/(1+x²) は実数全体で滑らかなのに、なぜ |x|<1 でしか級数収束しない？」",
      desc: "実数直線だけを見ていると $f(x) = \\frac{1}{1+x^2}$ には何の異常も見えません。しかしテイラー展開の収束半径は実軸ではなく**複素平面全体**での最も近い特異点までの距離で決まります。",
      counter: "理由：$z^2 + 1 = 0$ の解 $z = \\pm i$ が虚軸上の距離 $1$ の位置に極として待ち構えているため、原点中心の収束円は必ず半径 $R = 1$ で止められます！"
    },
    {
      myth: "よくある誤解 #5",
      title: "「CR 方程式を満たせば必ず複素微分可能？」",
      desc: "CR 方程式は必要条件ですが、単なる偏微分の存在＋CR 方程式だけでは十分条件になりません（偏微分の連続性、または実2変数としての全微分可能性が必要です）。",
      counter: "反例：$f(z) = \\sqrt{|xy|}$ は原点で $u_x=u_y=v_x=v_y=0$ となり CR 方程式を満たすが、直線 $y=x$ に沿う極限が存在せず原点で複素微分不可能（Looman–Menchoff の定理は領域上の連続性を仮定）。"
    },
    {
      myth: "よくある誤解 #6",
      title: "「ゼータ関数の値 ζ(-1) = -1/12 は 1+2+3+4+… = -1/12 のこと？」",
      desc: "無限級数 $1+2+3+\\dots$ は通常の意味では明らかに $+\\infty$ に発散します。$-1/12$ は級数そのものの和ではなく、$\\mathrm{Re}(s)>1$ で定義された $\\zeta(s)$ を $s=-1$ へ**解析接続**したときの関数値です。",
      counter: "正確な理解：級数表示 $\\sum n^{-s}$ の適用範囲は $\\mathrm{Re}(s) > 1$ に限られます。関数等式で延長した先の値 $\\zeta(-1) = -1/12$ が弦理論の臨界次元計算などで物理的意味を持ちます。"
    }
  ];

  // 20 Practice Quiz Questions (High School to University Complex Analysis)
  const QUIZ = [
    {
      id: "q1",
      cat: "高校・複素平面",
      question: "複素数 $z = 1 - \\sqrt{3}i$ の極形式 $r(\\cos\\theta + i\\sin\\theta)$（$-\\pi < \\theta \\le \\pi$）として正しいものはどれか？",
      options: [
        "$2\\bigl(\\cos(-\\frac{\\pi}{3}) + i\\sin(-\\frac{\\pi}{3})\\bigr)$",
        "$2\\bigl(\\cos\\frac{\\pi}{3} + i\\sin\\frac{\\pi}{3}\\bigr)$",
        "$2\\bigl(\\cos(-\\frac{\\pi}{6}) + i\\sin(-\\frac{\\pi}{6})\\bigr)$",
        "$4\\bigl(\\cos(-\\frac{\\pi}{3}) + i\\sin(-\\frac{\\pi}{3})\\bigr)$"
      ],
      answer: 0,
      explanation: "絶対値は $r = \\sqrt{1^2 + (-\\sqrt{3})^2} = 2$。$\\cos\\theta = \\frac{1}{2},\\; \\sin\\theta = -\\frac{\\sqrt{3}}{2}$ より、第4象限の主値偏角は $\\theta = -\\frac{\\pi}{3}$ です。"
    },
    {
      id: "q2",
      cat: "高校・複素平面",
      question: "ド・モアブルの定理を用いて $(1 + i)^8$ を計算した値はどれか？",
      options: ["$8$", "$16$", "$-16$", "$16i$"],
      answer: 1,
      explanation: "$1 + i = \\sqrt{2}\\,e^{i\\pi/4}$ より $(1+i)^8 = (\\sqrt{2})^8 e^{i\\cdot 8\\pi/4} = 16 e^{2\\pi i} = 16$ です。"
    },
    {
      id: "q3",
      cat: "高校・複素平面",
      question: "複素平面上で方程式 $|z - 2i| = |z + 4|$ が表す図形はどれか？",
      options: [
        "点 $2i$ と点 $-4$ を直径の両端とする円",
        "点 $2i$ と点 $-4$ を結ぶ線分の垂直二等分線",
        "中心 $2i$、半径 $4$ の円",
        "原点を通る放物線"
      ],
      answer: 1,
      explanation: "$|z - \\alpha| = |z - \\beta|$ は「2点 $\\alpha = 2i$ と $\\beta = -4$ からの距離が等しい点 $z$ の軌跡」なので、線分の垂直二等分線になります。"
    },
    {
      id: "q4",
      cat: "高校・複素平面",
      question: "1の5乗根のうち $1$ 以外の4つを $\\zeta, \\zeta^2, \\zeta^3, \\zeta^4$ とするとき、$1 + \\zeta + \\zeta^2 + \\zeta^3 + \\zeta^4$ の値は？",
      options: ["$5$", "$1$", "$0$", "$-1$"],
      answer: 2,
      explanation: "$\\zeta^5 - 1 = (\\zeta - 1)(1 + \\zeta + \\zeta^2 + \\zeta^3 + \\zeta^4) = 0$ かつ $\\zeta \\neq 1$ より、和は $0$ です。幾何学的には正五角形の5頂点の重心が原点であることに対応します。"
    },
    {
      id: "q5",
      cat: "高校・複素平面",
      question: "複素数 $a + bi$ に対応する $2\\times 2$ 実行列表現（乗算・加算を保つ同型）はどれか？",
      options: [
        "$\\begin{pmatrix} a & b \\\\ b & a \\end{pmatrix}$",
        "$\\begin{pmatrix} a & -b \\\\ b & a \\end{pmatrix}$",
        "$\\begin{pmatrix} a & b \\\\ -b & -a \\end{pmatrix}$",
        "$\\begin{pmatrix} a & 0 \\\\ 0 & b \\end{pmatrix}$"
      ],
      answer: 1,
      explanation: "$\\begin{pmatrix} a & -b \\\\ b & a \\end{pmatrix} = a I + b J$（$J = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$）とおくと $J^2 = -I$ となり、複素数の代数構造と完全一致します。"
    },
    {
      id: "q6",
      cat: "正則・等角写像",
      question: "複素指数関数 $e^z$ の性質として**誤っている**ものはどれか？",
      options: [
        "全複素平面 $\\mathbb{C}$ で正則である",
        "任意の $z \\in \\mathbb{C}$ で $e^z \\neq 0$ である",
        "周期 $2\\pi i$ をもつ（$e^{z+2\\pi i} = e^z$）",
        "全複素平面で有界（$|e^z| \\le M$）である"
      ],
      answer: 3,
      explanation: "$|e^{x+iy}| = e^x$ なので、$x \\to +\\infty$ で無限大に発散し、有界ではありません（リウヴィルの定理からも非定数整関数は有界になり得ません）。"
    },
    {
      id: "q7",
      cat: "正則・等角写像",
      question: "複素数 $i^i$ の主値（$\\mathrm{Log}\\,i = i\\frac{\\pi}{2}$ を使用）は次のどれか？",
      options: ["$-1$", "$i$", "$e^{-\\pi/2}$", "$e^{\\pi/2}$"],
      answer: 2,
      explanation: "$i^i = e^{i \\mathrm{Log}\\,i} = e^{i (i\\pi/2)} = e^{-\\pi/2} \\approx 0.20788$。虚数の虚数乗が純粋な実数になる象徴的な結果です！"
    },
    {
      id: "q8",
      cat: "正則・等角写像",
      question: "次の複素関数のうち、複素平面全体 $\\mathbb{C}$ で正則なものはどれか？",
      options: [
        "$f(z) = \\bar{z}$",
        "$f(z) = |z|^2$",
        "$f(z) = \\mathrm{Re}(z)$",
        "$f(z) = z^2 + \\cos z$"
      ],
      answer: 3,
      explanation: "$\\bar{z}, |z|^2, \\mathrm{Re}(z)$ はいずれも $\\frac{\\partial f}{\\partial \\bar{z}} \\neq 0$（CR 方程式を領域で満たさない）ため正則ではありません。多項式と $\\cos z$ の和は整関数です。"
    },
    {
      id: "q9",
      cat: "正則・等角写像",
      question: "調和関数 $u(x, y) = x^2 - y^2$ に対し、$f(z) = u + iv$ が正則になる共役調和関数 $v(x, y)$ はどれか？（$C$ は実定数）",
      options: ["$v = 2xy + C$", "$v = -2xy + C$", "$v = x^2 + y^2 + C$", "$v = xy + C$"],
      answer: 0,
      explanation: "CR 方程式 $v_y = u_x = 2x,\\; v_x = -u_y = 2y$ を積分すると $v = 2xy + C$。実際 $z^2 = (x^2-y^2) + i(2xy)$ です。"
    },
    {
      id: "q10",
      cat: "正則・等角写像",
      question: "写像 $w = z^2$ において、等角性（2曲線の交角保存）が**破れる**点はどこか？",
      options: ["$z = 1$", "$z = i$", "$z = 0$", "すべての点で等角である"],
      answer: 2,
      explanation: "$f'(z) = 2z$ なので $z = 0$ でのみ $f'(0) = 0$ となり、原点を通る2曲線の交角は2倍に拡大されます。"
    },
    {
      id: "q11",
      cat: "正則・等角写像",
      question: "メビウス変換 $w = \\dfrac{az+b}{cz+d}$（$ad-bc \\neq 0$）の基本幾何学的性質として正しいものはどれか？",
      options: [
        "すべての円を必ず円（直線ではない）に写す",
        "一般化円（円または直線）を必ず一般化円に写す",
        "2点間のユークリッド距離を常に保つ",
        "複素平面上の面積を常に保つ"
      ],
      answer: 1,
      explanation: "メビウス変換は「円円対応」を持ち、極 $z = -d/c$ を通る円は直線に、極を通らない直線は円に写ります（リーマン球面上ではすべて円→円）。"
    },
    {
      id: "q12",
      cat: "複素積分・留数",
      question: "正の向き（反時計回り）の円 $|z| = 3$ に沿う線積分 $\\displaystyle \\oint_{|z|=3} \\frac{dz}{z - 1}$ の値は？",
      options: ["$0$", "$\\pi i$", "$2\\pi i$", "$6\\pi i$"],
      answer: 2,
      explanation: "極 $z = 1$ は円 $|z| = 3$ の内部にあるため、コーシーの積分公式（または留数定理）より値は $2\\pi i$ です。"
    },
    {
      id: "q13",
      cat: "複素積分・留数",
      question: "反時計回りの単位円 $|z| = 1$ に沿う積分 $\\displaystyle \\oint_{|z|=1} \\frac{\\cos z}{z}\\,dz$ の値は？",
      options: ["$0$", "$2\\pi i$", "$-2\\pi i$", "$\\pi i$"],
      answer: 1,
      explanation: "$f(z) = \\cos z$ は正則なのでコーシーの積分公式より $\\oint_{|z|=1} \\frac{\\cos z}{z-0}\\,dz = 2\\pi i \\cos(0) = 2\\pi i$ です。"
    },
    {
      id: "q14",
      cat: "複素積分・留数",
      question: "関数 $f(z) = \\dfrac{e^z}{z^3}$ の原点 $z = 0$ における留数 $\\mathrm{Res}(f, 0)$ はいくらか？",
      options: ["$1$", "$\\dfrac{1}{2}$", "$\\dfrac{1}{6}$", "$0$"],
      answer: 1,
      explanation: "$\\frac{e^z}{z^3} = \\frac{1}{z^3}\\left(1 + z + \\frac{z^2}{2!} + \\frac{z^3}{3!} + \\dots\\right) = \\frac{1}{z^3} + \\frac{1}{z^2} + \\frac{1}{2z} + \\dots$ より、$z^{-1}$ の係数は $\\frac{1}{2}$ です。"
    },
    {
      id: "q15",
      cat: "複素積分・留数",
      question: "関数 $f(z) = \\dfrac{1}{(z-1)(z+2)}$ を原点中心・半径 $1.5$ の反時計回りの円で積分した値 $\\displaystyle \\oint_{|z|=1.5} f(z)\\,dz$ は？",
      options: ["$0$", "$\\dfrac{2\\pi i}{3}$", "$-\\dfrac{2\\pi i}{3}$", "$2\\pi i$"],
      answer: 1,
      explanation: "円 $|z|=1.5$ の内部にある極は $z = 1$ のみ（$z = -2$ は外部）。$\\mathrm{Res}(f, 1) = \\frac{1}{1+2} = \\frac{1}{3}$ より積分値は $2\\pi i \\cdot \\frac{1}{3} = \\frac{2\\pi i}{3}$ です。"
    },
    {
      id: "q16",
      cat: "複素積分・留数",
      question: "関数 $f(z) = e^{1/z}$ の原点 $z = 0$ はどの種類の孤立特異点か？",
      options: ["除去可能特異点", "1位の極", "2位の極", "真性特異点"],
      answer: 3,
      explanation: "ローラン展開 $e^{1/z} = 1 + \\frac{1}{z} + \\frac{1}{2! z^2} + \\frac{1}{3! z^3} + \\dots$ の負べき項が無限個続くため、真性特異点です。"
    },
    {
      id: "q17",
      cat: "複素積分・留数",
      question: "関数 $f(z) = \\dfrac{1}{z^2 + 4}$ を中心 $z_0 = 1$ の周りでテイラー展開したときの収束半径 $R$ はいくらか？",
      options: ["$1$", "$2$", "$\\sqrt{5}$", "$\\infty$"],
      answer: 2,
      explanation: "特異点は $z = \\pm 2i$。中心 $z_0 = 1$ から最も近い特異点までの距離は $|1 - 2i| = \\sqrt{1^2 + (-2)^2} = \\sqrt{5}$ です。"
    },
    {
      id: "q18",
      cat: "発展・応用",
      question: "「全複素平面 $\\mathbb{C}$ で正則かつ有界な関数は定数に限る」という定理の名前は？",
      options: ["モレラの定理", "リウヴィルの定理", "ルーシェの定理", "ピカールの小定理"],
      answer: 1,
      explanation: "リウヴィルの定理（Liouville's theorem）です。コーシーの不等式から直ちに従い、代数学の基本定理の最短証明を与えます。"
    },
    {
      id: "q19",
      cat: "発展・応用",
      question: "連続時間制御システムの伝達関数 $H(s)$ が漸近安定であるための、複素 $s$-平面上の極の配置条件は？",
      options: [
        "すべての極が右半平面 $\\mathrm{Re}(s) > 0$ にある",
        "すべての極が左半平面 $\\mathrm{Re}(s) < 0$ にある",
        "すべての極が単位円 $|s| < 1$ の内部にある",
        "すべての極が虚軸上 $\\mathrm{Re}(s) = 0$ にある"
      ],
      answer: 1,
      explanation: "逆ラプラス変換の応答は $e^{s_k t} = e^{\\mathrm{Re}(s_k)t} e^{i\\mathrm{Im}(s_k)t}$ を含むため、時間経過で減衰するにはすべての極が左半平面 $\\mathrm{Re}(s) < 0$ にある必要があります（単位円内部は離散時間 $z$-変換の条件）。"
    },
    {
      id: "q20",
      cat: "発展・応用",
      question: "多項式 $P(z) = z^5 + 4z + 1$ は単位円板 $|z| < 1$ の内部に何個の零点を持つか？（ルーシェの定理）",
      options: ["$0$ 個", "$1$ 個", "$4$ 個", "$5$ 個"],
      answer: 1,
      explanation: "単位円周 $|z|=1$ 上で $f(z) = 4z$、$g(z) = z^5 + 1$ と分けると、$|f(z)| = 4 > 2 \\ge |z^5| + 1 \\ge |g(z)|$。ルーシェの定理より $P = f + g$ の零点数は $f(z)=4z$ と同じ **$1$ 個** です！"
    }
  ];

  // 50 Searchable Glossary Terms & Formulas
  const GLOSSARY = [
    { term: "虚数単位", en: "Imaginary unit", cat: "基礎・代数", def: "$i^2 = -1$ を満たす数。複素平面上では原点中心の $90^\\circ$ 反時計回り回転を表す。" },
    { term: "複素数", en: "Complex number", cat: "基礎・代数", def: "実数 $a, b$ を用いて $z = a + bi$ と表される数。全体集合を $\\mathbb{C}$ と書く。" },
    { term: "実部・虚部", en: "Real & Imaginary part", cat: "基礎・代数", def: "$z = a + bi$ における $a = \\mathrm{Re}(z)$、$b = \\mathrm{Im}(z)$。虚部 $b$ 自体は実数であることに注意。" },
    { term: "複素共役", en: "Complex conjugate", cat: "基礎・代数", def: "$z = a + bi$ に対して $\\bar{z} = a - bi$。複素平面上で実軸に関する鏡映反転に対応する。" },
    { term: "絶対値（モジュラス）", en: "Modulus / Absolute value", cat: "基礎・代数", def: "$|z| = \\sqrt{a^2 + b^2} = \\sqrt{z\\bar{z}}$。複素平面上の原点から点 $z$ までの距離。" },
    { term: "代数学の基本定理", en: "Fundamental theorem of algebra", cat: "基礎・代数", def: "次数1以上の任意の複素係数多項式は $\\mathbb{C}$ 内に少なくとも1つの根をもつという大定理。" },
    { term: "複素平面（ガウス平面）", en: "Complex plane / Argand diagram", cat: "複素平面・極形式", def: "横軸を実軸、縦軸を虚軸として複素数 $x + iy$ を点 $(x,y)$ に対応させた2次元平面。" },
    { term: "極形式", en: "Polar form", cat: "複素平面・極形式", def: "$z = r(\\cos\\theta + i\\sin\\theta) = r e^{i\\theta}$ の表示。乗除とべき乗が劇的に簡単になる。" },
    { term: "偏角・主値偏角", en: "Argument / Principal argument", cat: "複素平面・極形式", def: "実軸正方向からの角度 $\\arg z$。$-\\pi < \\mathrm{Arg}\\,z \\le \\pi$ に制限した値を主値偏角と呼ぶ。" },
    { term: "ド・モアブルの定理", en: "De Moivre's theorem", cat: "複素平面・極形式", def: "整数 $n$ に対し $(\\cos\\theta + i\\sin\\theta)^n = \\cos n\\theta + i\\sin n\\theta$ が成り立つ定理。" },
    { term: "1の n 乗根", en: "nth roots of unity", cat: "複素平面・極形式", def: "$z^n = 1$ の解 $\\zeta_k = e^{2\\pi i k/n}$。単位円上に正 $n$ 角形の頂点を形成する。" },
    { term: "三角不等式", en: "Triangle inequality", cat: "複素平面・極形式", def: "$\\bigl||z_1| - |z_2|\\bigr| \\le |z_1 + z_2| \\le |z_1| + |z_2|$。解析的評価の基本不等式。" },
    { term: "オイラーの公式", en: "Euler's formula", cat: "初等関数・多価性", def: "$e^{i\\theta} = \\cos\\theta + i\\sin\\theta$。指数関数と三角関数を結びつける複素解析の礎。" },
    { term: "オイラーの等式", en: "Euler's identity", cat: "初等関数・多価性", def: "$e^{i\\pi} + 1 = 0$。数学の基本定数 $e, i, \\pi, 1, 0$ を1つの式に結ぶ等式。" },
    { term: "複素指数関数", en: "Complex exponential", cat: "初等関数・多価性", def: "$e^{x+iy} = e^x(\\cos y + i\\sin y)$。零点を持たず、純虚周期 $2\\pi i$ を持つ整関数。" },
    { term: "複素三角関数", en: "Complex trigonometric functions", cat: "初等関数・多価性", def: "$\\cos z = \\frac{e^{iz}+e^{-iz}}{2},\\; \\sin z = \\frac{e^{iz}-e^{-iz}}{2i}$。実軸外では指数関数的に増大し非有界。" },
    { term: "複素対数関数", en: "Complex logarithm", cat: "初等関数・多価性", def: "$\\log z = \\ln|z| + i(\\mathrm{Arg}\\,z + 2\\pi k)$。$2\\pi i$ の整数倍の不定性を持つ多価関数。" },
    { term: "分岐点", en: "Branch point", cat: "初等関数・多価性", def: "その周りを1周すると多価関数の値が別の枝へ移ってしまう特異点（例：$\\sqrt{z}, \\log z$ の $z=0$）。" },
    { term: "分枝切断（ブランチカット）", en: "Branch cut", cat: "初等関数・多価性", def: "多価関数から1価の連続な枝を取り出すために複素平面に入れる切り線（例：主値 $\\mathrm{Log}\\,z$ の負の実軸）。" },
    { term: "正則関数", en: "Holomorphic function", cat: "正則性・等角写像", def: "開集合の各点で複素微分可能な関数。自動的に無限回微分可能かつ局所テイラー展開可能になる。" },
    { term: "整関数", en: "Entire function", cat: "正則性・等角写像", def: "全複素平面 $\\mathbb{C}$ で正則な関数（例：多項式、$e^z, \\sin z, \\cos z$）。" },
    { term: "有理型関数", en: "Meromorphic function", cat: "正則性・等角写像", def: "孤立特異点として極のみを許す関数（例：有理関数、$\\tan z, \\Gamma(z), \\zeta(s)$）。" },
    { term: "コーシー＝リーマン方程式", en: "Cauchy–Riemann equations", cat: "正則性・等角写像", def: "$u_x = v_y,\\; u_y = -v_x$。複素微分可能性を実部・虚部の偏微分で特徴づける基本方程式。" },
    { term: "Wirtinger 微分", en: "Wirtinger derivatives", cat: "正則性・等角写像", def: "$\\partial_z = \\frac{1}{2}(\\partial_x - i\\partial_y),\\; \\partial_{\\bar{z}} = \\frac{1}{2}(\\partial_x + i\\partial_y)$。正則性は $\\partial_{\\bar{z}} f = 0$ と簡潔に書ける。" },
    { term: "調和関数", en: "Harmonic function", cat: "正則性・等角写像", def: "ラプラス方程式 $\\Delta u = u_{xx} + u_{yy} = 0$ を満たす関数。正則関数の実部と虚部は常に調和関数。" },
    { term: "等角写像", en: "Conformal mapping", cat: "正則性・等角写像", def: "2曲線の交角と向きを局所的に保存する写像。$f'(z_0)\\neq 0$ の正則関数はすべて等角写像。" },
    { term: "メビウス変換（一次分数変換）", en: "Möbius transformation", cat: "正則性・等角写像", def: "$w = \\frac{az+b}{cz+d}$ ($ad-bc\\neq 0$)。リーマン球面上の自己同型であり一般化円を一般化円に写す。" },
    { term: "ケイリー変換", en: "Cayley transform", cat: "正則性・等角写像", def: "$w = \\frac{z-i}{z+i}$。上半平面を単位円板へ1対1かつ等角に写す代表的メビウス変換。" },
    { term: "ジューコフスキー変換", en: "Joukowsky transform", cat: "正則性・等角写像", def: "$w = \\frac{1}{2}(z + 1/z)$。円を翼型（エアフォイル）へ写す航空流体力学の古典的等角写像。" },
    { term: "リーマン球面", en: "Riemann sphere", cat: "正則性・等角写像", def: "$\\widehat{\\mathbb{C}} = \\mathbb{C} \\cup \\{\\infty\\}$ を立体射影により単位球面 $S^2$ と同一視したコンパクト複素多様体。" },
    { term: "リーマンの写像定理", en: "Riemann mapping theorem", cat: "正則性・等角写像", def: "$\\mathbb{C}$ 全体でない任意の空でない単連結開領域は、単位円板と双正則同型であるという定理。" },
    { term: "複素線積分", en: "Complex contour integral", cat: "積分・特異点・留数", def: "曲線 $C: z(t)$ に沿う積分 $\\int_C f(z)dz = \\int_a^b f(z(t))z'(t)dt$。" },
    { term: "ML 不等式", en: "ML inequality (Estimation lemma)", cat: "積分・特異点・留数", def: "$C$ 上で $|f(z)|\\le M$、長さ $L$ のとき $|\\int_C f(z)dz| \\le ML$。円弧積分の収束評価に不可欠。" },
    { term: "コーシーの積分定理", en: "Cauchy's integral theorem", cat: "積分・特異点・留数", def: "単連結領域で正則な関数 $f$ の任意の閉曲線に沿う線積分は $0$ になるという複素解析の柱。" },
    { term: "コーシーの積分公式", en: "Cauchy's integral formula", cat: "積分・特異点・留数", def: "$f(z_0) = \\frac{1}{2\\pi i}\\oint_C \\frac{f(z)}{z-z_0}dz$。境界上の値から内部の値と全高階導関数を決定する。" },
    { term: "リウヴィルの定理", en: "Liouville's theorem", cat: "積分・特異点・留数", def: "全平面で正則かつ有界な関数は定数に限る。代数学の基本定理を数行で証明する鍵。" },
    { term: "モレラの定理", en: "Morera's theorem", cat: "積分・特異点・留数", def: "連続関数 $f$ の任意の閉三角形に沿う積分が $0$ なら $f$ は正則である（コーシーの積分定理の逆）。" },
    { term: "最大値原理", en: "Maximum modulus principle", cat: "積分・特異点・留数", def: "連結領域上の非定数正則関数の絶対値 $|f(z)|$ は内部で極大値をとれない。" },
    { term: "一致の定理", en: "Identity theorem", cat: "積分・特異点・留数", def: "連結領域の2つの正則関数が集積点をもつ集合上で一致すれば、領域全体で恒等的に一致する。" },
    { term: "収束半径", en: "Radius of convergence", cat: "積分・特異点・留数", def: "テイラー級数が収束する最大円板の半径。中心から最も近い特異点までの距離に一致する。" },
    { term: "ローラン展開", en: "Laurent series", cat: "積分・特異点・留数", def: "円環領域 $r < |z-a| < R$ で正則な関数の、負べき項を含む両側べき級数展開 $\\sum_{n=-\\infty}^\\infty c_n(z-a)^n$。" },
    { term: "極（ポール）", en: "Pole", cat: "積分・特異点・留数", def: "ローラン展開の主要部が有限個の孤立特異点。最高次 $m$ を極の位数と呼ぶ。" },
    { term: "真性特異点", en: "Essential singularity", cat: "積分・特異点・留数", def: "ローラン展開の主要部が無限個続く孤立特異点（例：$e^{1/z}$）。近傍で激しく振動・発散する。" },
    { term: "留数", en: "Residue", cat: "積分・特異点・留数", def: "孤立特異点 $a$ 周りのローラン展開における $(z-a)^{-1}$ の係数 $c_{-1} = \\mathrm{Res}(f,a)$。" },
    { term: "留数定理", en: "Residue theorem", cat: "積分・特異点・留数", def: "$\\oint_C f(z)dz = 2\\pi i \\sum \\mathrm{Res}(f, a_k)$。複素線積分と実広義積分を一挙に解く最強の定理。" },
    { term: "ジョルダンの補題", en: "Jordan's lemma", cat: "積分・特異点・留数", def: "上半平面で $|f(z)|\\to 0$ なら $\\omega > 0$ に対し上半円弧上の $\\int f(z)e^{i\\omega z}dz \\to 0$ となる補題。" },
    { term: "ルーシェの定理", en: "Rouché's theorem", cat: "積分・特異点・留数", def: "閉曲線 $C$ 上で $|g| < |f|$ なら $f$ と $f+g$ は $C$ 内部に同数の零点をもつ。" },
    { term: "解析接続", en: "Analytic continuation", cat: "発展・現代応用", def: "一致の定理に基づき、正則関数の定義域を正則性を保ちながら一意に拡張する手法。" },
    { term: "リーマン面", en: "Riemann surface", cat: "発展・現代応用", def: "多価関数を1価正則関数として自然に定義するための1次元複素多様体（多層曲面）。" },
    { term: "ドメインカラーリング", en: "Domain coloring", cat: "発展・現代応用", def: "複素関数 $w=f(z)$ の偏角 $\\arg w$ を色相、絶対値 $|w|$ を明度・等高線で表す4次元可視化法。" }
  ];

  global.CA_DATA = {
    STAGES,
    CHAPTERS,
    EQUIVALENCES,
    SINGULARITIES,
    PITFALLS,
    QUIZ,
    GLOSSARY
  };
})(window);
