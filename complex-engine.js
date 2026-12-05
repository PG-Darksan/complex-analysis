/* ==========================================================================
   複素数・複素解析アトラス (Complex Analysis Atlas)
   High-Precision Complex Arithmetic, Special Functions, Expression Parser,
   Numerical Contour Integration & Domain Coloring Engine
   ========================================================================== */

(function (global) {
  "use strict";

  const PI = Math.PI;
  const TAU = 2 * Math.PI;
  const E = Math.E;

  function C(re, im = 0) {
    return { re: Number.isFinite(re) ? re : NaN, im: Number.isFinite(im) ? im : NaN };
  }

  function isValid(z) {
    return z && Number.isFinite(z.re) && Number.isFinite(z.im);
  }

  function add(a, b) {
    return { re: a.re + b.re, im: a.im + b.im };
  }

  function sub(a, b) {
    return { re: a.re - b.re, im: a.im - b.im };
  }

  function neg(a) {
    return { re: -a.re, im: -a.im };
  }

  function conj(a) {
    return { re: a.re, im: -a.im };
  }

  function scale(a, s) {
    return { re: a.re * s, im: a.im * s };
  }

  function mul(a, b) {
    return {
      re: a.re * b.re - a.im * b.im,
      im: a.re * b.im + a.im * b.re
    };
  }

  function div(a, b) {
    const ar = a.re, ai = a.im, br = b.re, bi = b.im;
    if (br === 0 && bi === 0) return { re: Infinity, im: Infinity };
    // Smith's algorithm to avoid overflow/underflow
    if (Math.abs(br) >= Math.abs(bi)) {
      const r = bi / br;
      const denom = br + bi * r;
      return { re: (ar + ai * r) / denom, im: (ai - ar * r) / denom };
    } else {
      const r = br / bi;
      const denom = bi + br * r;
      return { re: (ar * r + ai) / denom, im: (ai * r - ar) / denom };
    }
  }

  function inv(a) {
    return div({ re: 1, im: 0 }, a);
  }

  function abs2(a) {
    return a.re * a.re + a.im * a.im;
  }

  function abs(a) {
    return Math.hypot(a.re, a.im);
  }

  function arg(a) {
    return Math.atan2(a.im, a.re);
  }

  function fromPolar(r, theta) {
    return { re: r * Math.cos(theta), im: r * Math.sin(theta) };
  }

  function exp(z) {
    const er = Math.exp(z.re);
    return { re: er * Math.cos(z.im), im: er * Math.sin(z.im) };
  }

  function log(z) {
    const r = abs(z);
    if (r === 0) return { re: -Infinity, im: 0 };
    return { re: Math.log(r), im: arg(z) };
  }

  function sqrt(z) {
    const r = abs(z);
    const re = Math.sqrt(Math.max(0, (r + z.re) * 0.5));
    const imMag = Math.sqrt(Math.max(0, (r - z.re) * 0.5));
    return { re, im: z.im < 0 ? -imMag : imMag };
  }

  function powInt(z, n) {
    if (n === 0) return { re: 1, im: 0 };
    if (n < 0) return powInt(inv(z), -n);
    let res = { re: 1, im: 0 };
    let base = { re: z.re, im: z.im };
    let k = n;
    while (k > 0) {
      if (k & 1) res = mul(res, base);
      base = mul(base, base);
      k >>= 1;
    }
    return res;
  }

  function pow(a, b) {
    if (b.im === 0 && Number.isInteger(b.re) && Math.abs(b.re) <= 20) {
      return powInt(a, b.re);
    }
    if (a.re === 0 && a.im === 0) {
      return b.re > 0 ? { re: 0, im: 0 } : { re: NaN, im: NaN };
    }
    return exp(mul(b, log(a)));
  }

  function sin(z) {
    return {
      re: Math.sin(z.re) * Math.cosh(z.im),
      im: Math.cos(z.re) * Math.sinh(z.im)
    };
  }

  function cos(z) {
    return {
      re: Math.cos(z.re) * Math.cosh(z.im),
      im: -Math.sin(z.re) * Math.sinh(z.im)
    };
  }

  function tan(z) {
    return div(sin(z), cos(z));
  }

  function sinh(z) {
    return {
      re: Math.sinh(z.re) * Math.cos(z.im),
      im: Math.cosh(z.re) * Math.sin(z.im)
    };
  }

  function cosh(z) {
    return {
      re: Math.cosh(z.re) * Math.cos(z.im),
      im: Math.sinh(z.re) * Math.sin(z.im)
    };
  }

  function tanh(z) {
    return div(sinh(z), cosh(z));
  }

  // Complex Gamma Function via Lanczos approximation (g = 7, n = 9)
  const LANCZOS_G = 7;
  const LANCZOS_P = [
    0.99999999999980993,
    676.5203681218851,
    -1259.1392167224028,
    771.32342877765313,
    -176.61502916214059,
    12.507343278686905,
    -0.13857109526572012,
    9.9843695780195716e-6,
    1.5056327351493116e-7
  ];

  function gamma(z) {
    if (z.re < 0.5) {
      // Euler's reflection formula: Gamma(z) = pi / (sin(pi z) * Gamma(1 - z))
      const oneMinusZ = sub({ re: 1, im: 0 }, z);
      const piZ = scale(z, PI);
      const denom = mul(sin(piZ), gamma(oneMinusZ));
      return div({ re: PI, im: 0 }, denom);
    }
    const zm1 = { re: z.re - 1, im: z.im };
    let x = { re: LANCZOS_P[0], im: 0 };
    for (let i = 1; i < LANCZOS_P.length; i++) {
      x = add(x, div({ re: LANCZOS_P[i], im: 0 }, { re: zm1.re + i, im: zm1.im }));
    }
    const t = { re: zm1.re + LANCZOS_G + 0.5, im: zm1.im };
    const sqrt2Pi = Math.sqrt(TAU);
    const tPow = pow(t, { re: zm1.re + 0.5, im: zm1.im });
    return scale(mul(mul(tPow, exp(neg(t))), x), sqrt2Pi);
  }

  function mobius(z, a, b, c, d) {
    return div(add(mul(a, z), b), add(mul(c, z), d));
  }

  /* ------------------------------------------------------------------------
     Safe Recursive-Descent Complex Expression Parser & Compiler
     Supports: +, -, *, /, ^, implicit multiplication (2z, iz, (z-1)(z+1)),
     constants (z, i, pi, e), functions (sin, cos, tan, sinh, cosh, tanh,
     exp, log, ln, sqrt, abs, conj, re, im, gamma)
     ------------------------------------------------------------------------ */
  const FUNC_MAP = {
    sin,
    cos,
    tan,
    sinh,
    cosh,
    tanh,
    exp,
    log,
    ln: log,
    sqrt,
    conj,
    gamma,
    abs: (z) => ({ re: abs(z), im: 0 }),
    re: (z) => ({ re: z.re, im: 0 }),
    im: (z) => ({ re: z.im, im: 0 })
  };

  function tokenize(expr) {
    const tokens = [];
    const s = String(expr || "").trim();
    let idx = 0;

    while (idx < s.length) {
      const ch = s[idx];
      if (/\s/.test(ch)) {
        idx++;
        continue;
      }
      if (/[0-9.]/.test(ch)) {
        let numStr = "";
        let dotCount = 0;
        while (idx < s.length && /[0-9.]/.test(s[idx])) {
          if (s[idx] === ".") dotCount++;
          if (dotCount > 1) throw new Error("数値の小数点が不正です");
          numStr += s[idx++];
        }
        const val = parseFloat(numStr);
        if (!Number.isFinite(val)) throw new Error(`無効な数値: ${numStr}`);
        tokens.push({ type: "NUM", value: val });
        continue;
      }
      if (/[a-zA-Z_]/.test(ch)) {
        let id = "";
        while (idx < s.length && /[a-zA-Z0-9_]/.test(s[idx])) {
          id += s[idx++];
        }
        tokens.push({ type: "ID", value: id.toLowerCase() });
        continue;
      }
      if ("+-*/^(),".includes(ch)) {
        tokens.push({ type: "OP", value: ch });
        idx++;
        continue;
      }
      throw new Error(`未対応の文字です: "${ch}"`);
    }

    // Insert implicit multiplication tokens (e.g., 2z, 2i, 3(z+1), (z-1)(z+1), z sin(z))
    const out = [];
    for (let i = 0; i < tokens.length; i++) {
      const cur = tokens[i];
      if (out.length > 0) {
        const prev = out[out.length - 1];
        const prevEndsValue =
          prev.type === "NUM" ||
          (prev.type === "OP" && prev.value === ")") ||
          (prev.type === "ID" && !FUNC_MAP[prev.value]);
        const curStartsValue =
          cur.type === "NUM" ||
          cur.type === "ID" ||
          (cur.type === "OP" && cur.value === "(");
        if (prevEndsValue && curStartsValue) {
          out.push({ type: "OP", value: "*" });
        }
      }
      out.push(cur);
    }
    return out;
  }

  function compileComplexExpr(exprStr) {
    const tokens = tokenize(exprStr);
    if (tokens.length === 0) throw new Error("数式が空です");
    let pos = 0;

    function peek() {
      return tokens[pos] || null;
    }
    function consume() {
      return tokens[pos++];
    }

    function parseAddSub() {
      let left = parseMulDiv();
      while (peek() && peek().type === "OP" && (peek().value === "+" || peek().value === "-")) {
        const op = consume().value;
        const right = parseMulDiv();
        const lFn = left, rFn = right;
        left = op === "+" ? (z) => add(lFn(z), rFn(z)) : (z) => sub(lFn(z), rFn(z));
      }
      return left;
    }

    function parseMulDiv() {
      let left = parseUnary();
      while (peek() && peek().type === "OP" && (peek().value === "*" || peek().value === "/")) {
        const op = consume().value;
        const right = parseUnary();
        const lFn = left, rFn = right;
        left = op === "*" ? (z) => mul(lFn(z), rFn(z)) : (z) => div(lFn(z), rFn(z));
      }
      return left;
    }

    function parseUnary() {
      if (peek() && peek().type === "OP" && (peek().value === "+" || peek().value === "-")) {
        const op = consume().value;
        const operand = parseUnary();
        return op === "-" ? (z) => neg(operand(z)) : operand;
      }
      return parsePower();
    }

    function parsePower() {
      const base = parsePrimary();
      if (peek() && peek().type === "OP" && peek().value === "^") {
        consume();
        const exponent = parseUnary();
        return (z) => pow(base(z), exponent(z));
      }
      return base;
    }

    function parsePrimary() {
      const tok = peek();
      if (!tok) throw new Error("数式が途中で終わっています");

      if (tok.type === "NUM") {
        consume();
        const v = { re: tok.value, im: 0 };
        return () => v;
      }

      if (tok.type === "ID") {
        consume();
        const name = tok.value;
        if (name === "z") return (z) => z;
        if (name === "i") return () => ({ re: 0, im: 1 });
        if (name === "pi") return () => ({ re: PI, im: 0 });
        if (name === "e") return () => ({ re: E, im: 0 });
        if (FUNC_MAP[name]) {
          const fn = FUNC_MAP[name];
          if (!peek() || peek().type !== "OP" || peek().value !== "(") {
            throw new Error(`関数 ${name} の後ろに "(" が必要です`);
          }
          consume();
          const inner = parseAddSub();
          if (!peek() || peek().type !== "OP" || peek().value !== ")") {
            throw new Error(`関数 ${name} の閉じ括弧 ")" が不足しています`);
          }
          consume();
          return (z) => fn(inner(z));
        }
        throw new Error(`未定義の識別子: "${name}"`);
      }

      if (tok.type === "OP" && tok.value === "(") {
        consume();
        const inner = parseAddSub();
        if (!peek() || peek().type !== "OP" || peek().value !== ")") {
          throw new Error('閉じ括弧 ")" が不足しています');
        }
        consume();
        return inner;
      }

      throw new Error(`予期しないトークン: "${tok.value}"`);
    }

    const compiled = parseAddSub();
    if (pos < tokens.length) {
      throw new Error(`余分なトークン: "${tokens[pos].value}"`);
    }
    return compiled;
  }

  /* ------------------------------------------------------------------------
     Numerical Complex Differentiation & Contour Integration
     ------------------------------------------------------------------------ */
  function diff(fn, z, h = 1e-5) {
    const fPlus = fn({ re: z.re + h, im: z.im });
    const fMinus = fn({ re: z.re - h, im: z.im });
    return scale(sub(fPlus, fMinus), 0.5 / h);
  }

  /**
   * Composite Simpson's rule for \oint_C f(z) dz along t in [0, 1]
   * curveFn(t) -> z(t), derivFn(t) -> z'(t)
   */
  function contourIntegral(fn, curveFn, derivFn, steps = 400) {
    const N = steps % 2 === 0 ? steps : steps + 1;
    const h = 1 / N;
    let sumRe = 0;
    let sumIm = 0;

    for (let k = 0; k <= N; k++) {
      const t = k * h;
      const z = curveFn(t);
      const dz = derivFn(t);
      const fz = fn(z);
      if (!isValid(fz)) return { re: NaN, im: NaN };
      const integrand = mul(fz, dz);
      const w = k === 0 || k === N ? 1 : k % 2 === 1 ? 4 : 2;
      sumRe += w * integrand.re;
      sumIm += w * integrand.im;
    }

    const factor = h / 3;
    return { re: sumRe * factor, im: sumIm * factor };
  }

  /* ------------------------------------------------------------------------
     Domain Coloring Pixel Mapper (Hue = Arg f(z), Contours = log2|f(z)| & phase)
     ------------------------------------------------------------------------ */
  function hslToRgb(h, s, l) {
    const c = (1 - Math.abs(2 * l - 1)) * s;
    const hp = (((h % 360) + 360) % 360) / 60;
    const x = c * (1 - Math.abs((hp % 2) - 1));
    let r = 0, g = 0, b = 0;
    if (hp < 1) { r = c; g = x; }
    else if (hp < 2) { r = x; g = c; }
    else if (hp < 3) { g = c; b = x; }
    else if (hp < 4) { g = x; b = c; }
    else if (hp < 5) { r = x; b = c; }
    else { r = c; b = x; }
    const m = l - c * 0.5;
    return [
      Math.round(Math.max(0, Math.min(255, (r + m) * 255))),
      Math.round(Math.max(0, Math.min(255, (g + m) * 255))),
      Math.round(Math.max(0, Math.min(255, (b + m) * 255)))
    ];
  }

  function domainColor(w, showModContours = true, showPhaseRays = true) {
    if (!w || !Number.isFinite(w.re) || !Number.isFinite(w.im)) {
      return [248, 250, 252];
    }
    const r = Math.hypot(w.re, w.im);
    if (r > 1e12) return [252, 252, 255];
    if (r < 1e-12) return [12, 16, 24];

    const theta = Math.atan2(w.im, w.re); // [-pi, pi]
    const hue = ((theta * 180) / PI + 360) % 360;

    // Smooth lightness mapping: 0 -> dark, 1 -> vivid midtone, infinity -> bright white
    const baseL = (2 / PI) * Math.atan(Math.pow(r, 0.55));
    let l = 0.08 + 0.84 * baseL;
    let s = 0.86;

    // Modulus logarithmic contour rings (powers of 2)
    if (showModContours) {
      const log2r = Math.log2(r);
      const frac = log2r - Math.floor(log2r);
      // Subtle sawtooth + thin contour ring
      const saw = 0.92 + 0.08 * frac;
      const ringEdge = Math.min(frac, 1 - frac);
      const ringShade = ringEdge < 0.045 ? 0.82 + 4 * ringEdge : 1.0;
      l *= saw * ringShade;
    }

    // Phase rays (every pi/6 = 30 deg)
    if (showPhaseRays) {
      const sector = ((theta + PI) / (PI / 6));
      const pFrac = sector - Math.floor(sector);
      const pEdge = Math.min(pFrac, 1 - pFrac);
      if (pEdge < 0.032) {
        l *= 0.88 + 3.7 * pEdge;
      }
    }

    return hslToRgb(hue, s, Math.max(0.03, Math.min(0.97, l)));
  }

  /* ------------------------------------------------------------------------
     Stereographic Projection (C <-> Unit Sphere S^2)
     North pole N = (0, 0, 1) corresponds to infinity
     ------------------------------------------------------------------------ */
  function complexToSphere(z) {
    const r2 = z.re * z.re + z.im * z.im;
    const denom = r2 + 1;
    return {
      x: (2 * z.re) / denom,
      y: (2 * z.im) / denom,
      z: (r2 - 1) / denom
    };
  }

  function sphereToComplex(p) {
    if (Math.abs(1 - p.z) < 1e-6) return { re: Infinity, im: Infinity };
    return {
      re: p.x / (1 - p.z),
      im: p.y / (1 - p.z)
    };
  }

  /* ------------------------------------------------------------------------
     Formatting Helpers
     ------------------------------------------------------------------------ */
  function cleanZero(n, eps = 5e-4) {
    return Math.abs(n) < eps ? 0 : n;
  }

  function formatNum(n, digits = 2) {
    if (!Number.isFinite(n)) return n > 0 ? "∞" : n < 0 ? "-∞" : "NaN";
    const v = cleanZero(n, Math.pow(10, -(digits + 1)));
    return v.toFixed(digits);
  }

  function formatComplex(z, digits = 2) {
    if (!isValid(z)) return "∞ (極/発散)";
    const re = cleanZero(z.re, Math.pow(10, -(digits + 1)));
    const im = cleanZero(z.im, Math.pow(10, -(digits + 1)));
    const sign = im >= 0 ? "+" : "−";
    return `${re.toFixed(digits)} ${sign} ${Math.abs(im).toFixed(digits)}i`;
  }

  function formatAnglePi(rad) {
    const ratio = rad / PI;
    const niceFracs = [
      [0, "0"],
      [1, "π"],
      [-1, "-π"],
      [0.5, "π/2"],
      [-0.5, "-π/2"],
      [1 / 3, "π/3"],
      [-1 / 3, "-π/3"],
      [2 / 3, "2π/3"],
      [-2 / 3, "-2π/3"],
      [0.25, "π/4"],
      [-0.25, "-π/4"],
      [0.75, "3π/4"],
      [-0.75, "-3π/4"],
      [1 / 6, "π/6"],
      [-1 / 6, "-π/6"],
      [5 / 6, "5π/6"],
      [-5 / 6, "-5π/6"]
    ];
    for (const [val, label] of niceFracs) {
      if (Math.abs(ratio - val) < 0.012) return label;
    }
    return `${ratio.toFixed(2)}π`;
  }

  global.CA_MATH = {
    PI,
    TAU,
    E,
    C,
    isValid,
    add,
    sub,
    neg,
    conj,
    scale,
    mul,
    div,
    inv,
    abs2,
    abs,
    arg,
    fromPolar,
    exp,
    log,
    sqrt,
    powInt,
    pow,
    sin,
    cos,
    tan,
    sinh,
    cosh,
    tanh,
    gamma,
    mobius,
    compileComplexExpr,
    diff,
    contourIntegral,
    domainColor,
    complexToSphere,
    sphereToComplex,
    cleanZero,
    formatNum,
    formatComplex,
    formatAnglePi
  };
})(window);
