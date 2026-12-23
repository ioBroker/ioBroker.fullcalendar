import { $ as e, At as t, Ct as n, Dt as r, Et as i, Ft as a, G as o, Gt as s, Ht as c, It as l, Jt as u, Kt as d, Lt as f, Nt as p, Pt as m, Tt as h, W as g, Wt as _, Yt as v, _t as y, jt as b, pt as x, vt as S, xt as C, z as w, zt as T } from "./_virtual_mf___mfe_internal__fullcalendar__mf_owner__188208763212322__loadShare__shared-D_rWJeyV.js";
import { $t as E, Ct as D, Dt as O, Kt as k, Rt as A, Wt as j, Xt as M, _t as N, an as P, d as F, en as I, f as L, fn as R, h as ee, ht as te, i as ne, in as z, ln as B, m as re, nn as V, o as ie, qt as ae, r as H, rn as U, t as oe, tn as se, u as W, un as ce, v as le, vt as ue, x as de, xt as fe, y as pe, yt as G } from "./useMediaQuery-DVRIP7u5.js";
var me = { black: `#000`, white: `#fff` }, he = { 50: `#ffebee`, 100: `#ffcdd2`, 200: `#ef9a9a`, 300: `#e57373`, 400: `#ef5350`, 500: `#f44336`, 600: `#e53935`, 700: `#d32f2f`, 800: `#c62828`, 900: `#b71c1c`, A100: `#ff8a80`, A200: `#ff5252`, A400: `#ff1744`, A700: `#d50000` }, ge = { 50: `#f3e5f5`, 100: `#e1bee7`, 200: `#ce93d8`, 300: `#ba68c8`, 400: `#ab47bc`, 500: `#9c27b0`, 600: `#8e24aa`, 700: `#7b1fa2`, 800: `#6a1b9a`, 900: `#4a148c`, A100: `#ea80fc`, A200: `#e040fb`, A400: `#d500f9`, A700: `#aa00ff` }, _e = { 50: `#e3f2fd`, 100: `#bbdefb`, 200: `#90caf9`, 300: `#64b5f6`, 400: `#42a5f5`, 500: `#2196f3`, 600: `#1e88e5`, 700: `#1976d2`, 800: `#1565c0`, 900: `#0d47a1`, A100: `#82b1ff`, A200: `#448aff`, A400: `#2979ff`, A700: `#2962ff` }, et = { 50: `#e1f5fe`, 100: `#b3e5fc`, 200: `#81d4fa`, 300: `#4fc3f7`, 400: `#29b6f6`, 500: `#03a9f4`, 600: `#039be5`, 700: `#0288d1`, 800: `#0277bd`, 900: `#01579b`, A100: `#80d8ff`, A200: `#40c4ff`, A400: `#00b0ff`, A700: `#0091ea` }, tt = { 50: `#e8f5e9`, 100: `#c8e6c9`, 200: `#a5d6a7`, 300: `#81c784`, 400: `#66bb6a`, 500: `#4caf50`, 600: `#43a047`, 700: `#388e3c`, 800: `#2e7d32`, 900: `#1b5e20`, A100: `#b9f6ca`, A200: `#69f0ae`, A400: `#00e676`, A700: `#00c853` }, nt = { 50: `#fff3e0`, 100: `#ffe0b2`, 200: `#ffcc80`, 300: `#ffb74d`, 400: `#ffa726`, 500: `#ff9800`, 600: `#fb8c00`, 700: `#f57c00`, 800: `#ef6c00`, 900: `#e65100`, A100: `#ffd180`, A200: `#ffab40`, A400: `#ff9100`, A700: `#ff6d00` }, rt = { 50: `#fafafa`, 100: `#f5f5f5`, 200: `#eeeeee`, 300: `#e0e0e0`, 400: `#bdbdbd`, 500: `#9e9e9e`, 600: `#757575`, 700: `#616161`, 800: `#424242`, 900: `#212121`, A100: `#f5f5f5`, A200: `#eeeeee`, A400: `#bdbdbd`, A700: `#616161` }, it = `$$material`;
function at() {
  return { text: { primary: `rgba(0, 0, 0, 0.87)`, secondary: `rgba(0, 0, 0, 0.6)`, disabled: `rgba(0, 0, 0, 0.38)` }, divider: `rgba(0, 0, 0, 0.12)`, background: { paper: me.white, default: me.white }, action: { active: `rgba(0, 0, 0, 0.54)`, hover: `rgba(0, 0, 0, 0.04)`, hoverOpacity: 0.04, selected: `rgba(0, 0, 0, 0.08)`, selectedOpacity: 0.08, disabled: `rgba(0, 0, 0, 0.26)`, disabledBackground: `rgba(0, 0, 0, 0.12)`, disabledOpacity: 0.38, focus: `rgba(0, 0, 0, 0.12)`, focusOpacity: 0.12, activatedOpacity: 0.12 } };
}
var ot = at();
function st() {
  return { text: { primary: me.white, secondary: `rgba(255, 255, 255, 0.7)`, disabled: `rgba(255, 255, 255, 0.5)`, icon: `rgba(255, 255, 255, 0.5)` }, divider: `rgba(255, 255, 255, 0.12)`, background: { paper: `#121212`, default: `#121212` }, action: { active: me.white, hover: `rgba(255, 255, 255, 0.08)`, hoverOpacity: 0.08, selected: `rgba(255, 255, 255, 0.16)`, selectedOpacity: 0.16, disabled: `rgba(255, 255, 255, 0.3)`, disabledBackground: `rgba(255, 255, 255, 0.12)`, disabledOpacity: 0.38, focus: `rgba(255, 255, 255, 0.12)`, focusOpacity: 0.12, activatedOpacity: 0.24 } };
}
var ct = st();
function lt(e5, t5, n5, r5) {
  let i5 = r5.light || r5, a5 = r5.dark || r5 * 1.5;
  e5[t5] || (e5.hasOwnProperty(n5) ? e5[t5] = e5[n5] : t5 === `light` ? e5.light = I(e5.main, i5) : t5 === `dark` && (e5.dark = ae(e5.main, a5)));
}
function ut(e5, t5, n5, r5, i5) {
  let a5 = i5.light || i5, o5 = i5.dark || i5 * 1.5;
  t5[n5] || (t5.hasOwnProperty(r5) ? t5[n5] = t5[r5] : n5 === `light` ? t5.light = `color-mix(in ${e5}, ${t5.main}, #fff ${(a5 * 100).toFixed(0)}%)` : n5 === `dark` && (t5.dark = `color-mix(in ${e5}, ${t5.main}, #000 ${(o5 * 100).toFixed(0)}%)`));
}
function dt(e5 = `light`) {
  return e5 === `dark` ? { main: _e[200], light: _e[50], dark: _e[400] } : { main: _e[700], light: _e[400], dark: _e[800] };
}
function ft(e5 = `light`) {
  return e5 === `dark` ? { main: ge[200], light: ge[50], dark: ge[400] } : { main: ge[500], light: ge[300], dark: ge[700] };
}
function pt(e5 = `light`) {
  return e5 === `dark` ? { main: he[500], light: he[300], dark: he[700] } : { main: he[700], light: he[400], dark: he[800] };
}
function mt(e5 = `light`) {
  return e5 === `dark` ? { main: et[400], light: et[300], dark: et[700] } : { main: et[700], light: et[500], dark: et[900] };
}
function ht(e5 = `light`) {
  return e5 === `dark` ? { main: tt[400], light: tt[300], dark: tt[700] } : { main: tt[800], light: tt[500], dark: tt[900] };
}
function gt(e5 = `light`) {
  return e5 === `dark` ? { main: nt[400], light: nt[300], dark: nt[700] } : { main: `#ed6c02`, light: nt[500], dark: nt[900] };
}
function _t(e5) {
  let { mode: t5 = `light`, contrastThreshold: n5 = 3, tonalOffset: r5 = 0.2, colorSpace: i5, ...a5 } = e5, o5 = e5.primary || dt(t5), s5 = e5.secondary || ft(t5), c5 = e5.error || pt(t5), l5 = e5.info || mt(t5), u5 = e5.success || ht(t5), d5 = e5.warning || gt(t5);
  function f5(e7) {
    return i5 ? (function(e9) {
      return `oklch(from ${e9} var(--__l) 0 h / var(--__a))`;
    })(e7) : M(e7, ct.text.primary) >= n5 ? ct.text.primary : ot.text.primary;
  }
  let p5 = ({ color: e7, name: t7, mainShade: n7 = 500, lightShade: a7 = 300, darkShade: o7 = 700 }) => {
    if (!(e7 = { ...e7 }).main && e7[n7] && (e7.main = e7[n7]), !e7.hasOwnProperty(`main`)) throw Error(R(11, t7 ? ` (${t7})` : ``, n7));
    if (typeof e7.main != `string`) throw Error(R(12, t7 ? ` (${t7})` : ``, JSON.stringify(e7.main)));
    return i5 ? (ut(i5, e7, `light`, a7, r5), ut(i5, e7, `dark`, o7, r5)) : (lt(e7, `light`, a7, r5), lt(e7, `dark`, o7, r5)), e7.contrastText || (e7.contrastText = f5(e7.main)), e7;
  }, m5;
  return t5 === `light` ? m5 = at() : t5 === `dark` && (m5 = st()), B({ common: { ...me }, mode: t5, primary: p5({ color: o5, name: `primary` }), secondary: p5({ color: s5, name: `secondary`, mainShade: `A400`, lightShade: `A200`, darkShade: `A700` }), error: p5({ color: c5, name: `error` }), warning: p5({ color: d5, name: `warning` }), info: p5({ color: l5, name: `info` }), success: p5({ color: u5, name: `success` }), grey: rt, contrastThreshold: n5, getContrastText: f5, augmentColor: p5, tonalOffset: r5, ...m5 }, a5);
}
var en = `--_focusVisible-shadow`, tn = 2;
function nn(e5) {
  return { [en]: e5 };
}
function rn(e5, t5) {
  return t5.reduce((e7, t7) => t7 && `focusVisible` in t7 ? B(e7, { focusVisible: t7.focusVisible }) : e7, { focusVisible: e5 }).focusVisible;
}
var an = /* @__PURE__ */ new WeakSet();
function on(e5, t5) {
  let n5 = [e5, ...t5.filter((e7) => e7 && `focusVisible` in e7).map((e7) => e7.focusVisible)];
  for (let e7 = n5.length - 1; e7 >= 0; --e7) {
    let t7 = n5[e7];
    if (typeof t7 != `object` || !t7) return false;
    if (t7.outlineColor !== void 0) return an.has(t7);
  }
  return false;
}
function sn(e5, t5) {
  let n5 = { outlineStyle: `solid`, outlineColor: t5, outlineWidth: 2, outlineOffset: tn, boxShadow: `var(${en}, 0 0)`, ...e5 === true ? null : e5 };
  return delete n5.insetOverrides, an.add(n5), n5;
}
function cn(e5, t5, n5) {
  if (t5 == null || t5 === false) {
    delete e5.unstable_focusVisibleInsetOverrides;
    return;
  }
  let { insetOverrides: r5 } = t5 === true ? {} : t5;
  e5.focusVisible = sn(t5, n5), r5 && (e5.unstable_focusVisibleInsetOverrides = B(e5.unstable_focusVisibleInsetOverrides ?? {}, r5));
}
var ln = /* @__PURE__ */ new Set([`thin`, `medium`, `thick`, `inherit`, `initial`, `unset`, `revert`, `revert-layer`]), un = /* @__PURE__ */ new Set([`none`, `initial`, `inherit`, `unset`, `revert`, `revert-layer`]);
function dn(e5, t5 = tn) {
  return typeof e5 == `number` ? -e5 : typeof e5 == `string` && !ln.has(e5.trim().toLowerCase()) ? `calc(-1 * ${e5})` : typeof t5 == `number` ? -t5 : `calc(-1 * ${t5})`;
}
function fn({ outlineOffset: e5, outlineWidth: t5, boxShadow: n5 }) {
  return { outlineOffset: dn(t5, e5), ...typeof n5 == `string` && { boxShadow: un.has(n5.trim().toLowerCase()) || /\binset\b/.test(n5) ? n5 : `inset ${n5}` } };
}
function pn(e5) {
  let t5 = this.focusVisible;
  if (!t5) return {};
  if (e5 === `outset`) return t5;
  let n5 = this.unstable_focusVisibleInsetOverrides;
  return { ...t5, ...fn({ ...t5, outlineWidth: (n5 == null ? void 0 : n5.outlineWidth) ?? t5.outlineWidth }), ...n5 };
}
function mn(e5, t5) {
  let { outlineOffset: n5 = 0 } = e5;
  return { ...e5, outlineOffset: typeof n5 == `number` ? Math.min(n5, -t5) : `min(${n5}, ${-t5}px)` };
}
function hn(e5) {
  let t5 = {};
  return Object.entries(e5).forEach((e7) => {
    let [n5, r5] = e7;
    typeof r5 == `object` && (t5[n5] = `${r5.fontStyle ? `${r5.fontStyle} ` : ``}${r5.fontVariant ? `${r5.fontVariant} ` : ``}${r5.fontWeight ? `${r5.fontWeight} ` : ``}${r5.fontStretch ? `${r5.fontStretch} ` : ``}${r5.fontSize || ``}${r5.lineHeight ? `/${r5.lineHeight} ` : ``}${r5.fontFamily || ``}`);
  }), t5;
}
function gn(e5, t5) {
  return { toolbar: { minHeight: 56, [e5.up(`xs`)]: { "@media (orientation: landscape)": { minHeight: 48 } }, [e5.up(`sm`)]: { minHeight: 64 } }, ...t5 };
}
var _n = { textTransform: `uppercase` }, er = `"Roboto", "Helvetica", "Arial", sans-serif`;
function tr(e5, t5) {
  let { fontFamily: n5 = er, fontSize: r5 = 14, fontWeightLight: i5 = 300, fontWeightRegular: a5 = 400, fontWeightMedium: o5 = 500, fontWeightBold: s5 = 700, htmlFontSize: c5 = 16, allVariants: l5, pxToRem: u5, ...d5 } = typeof t5 == `function` ? t5(e5) : t5, f5 = r5 / 14, p5 = u5 || ((e7) => `${e7 / c5 * f5}rem`), m5 = (e7, t7, r7, i7, a7) => ({ fontFamily: n5, fontWeight: e7, fontSize: p5(t7), lineHeight: r7, ...n5 === er ? { letterSpacing: `${(function(e9) {
    return Math.round(e9 * 1e5) / 1e5;
  })(i7 / t7)}em` } : {}, ...a7, ...l5 }), h5 = { h1: m5(i5, 96, 1.167, -1.5), h2: m5(i5, 60, 1.2, -0.5), h3: m5(a5, 48, 1.167, 0), h4: m5(a5, 34, 1.235, 0.25), h5: m5(a5, 24, 1.334, 0), h6: m5(o5, 20, 1.6, 0.15), subtitle1: m5(a5, 16, 1.75, 0.15), subtitle2: m5(o5, 14, 1.57, 0.1), body1: m5(a5, 16, 1.5, 0.15), body2: m5(a5, 14, 1.43, 0.15), button: m5(o5, 14, 1.75, 0.4, _n), caption: m5(a5, 12, 1.66, 0.4), overline: m5(a5, 12, 2.66, 1, _n), inherit: { fontFamily: `inherit`, fontWeight: `inherit`, fontSize: `inherit`, lineHeight: `inherit`, letterSpacing: `inherit` } };
  return B({ htmlFontSize: c5, pxToRem: p5, fontFamily: n5, fontSize: r5, fontWeightLight: i5, fontWeightRegular: a5, fontWeightMedium: o5, fontWeightBold: s5, ...h5 }, d5, { clone: false });
}
var nr = 0.2, rr = 0.14, ir = 0.12;
function K(...e5) {
  return [`${e5[0]}px ${e5[1]}px ${e5[2]}px ${e5[3]}px rgba(0,0,0,${nr})`, `${e5[4]}px ${e5[5]}px ${e5[6]}px ${e5[7]}px rgba(0,0,0,${rr})`, `${e5[8]}px ${e5[9]}px ${e5[10]}px ${e5[11]}px rgba(0,0,0,${ir})`].join(`,`);
}
var ar = [`none`, K(0, 2, 1, -1, 0, 1, 1, 0, 0, 1, 3, 0), K(0, 3, 1, -2, 0, 2, 2, 0, 0, 1, 5, 0), K(0, 3, 3, -2, 0, 3, 4, 0, 0, 1, 8, 0), K(0, 2, 4, -1, 0, 4, 5, 0, 0, 1, 10, 0), K(0, 3, 5, -1, 0, 5, 8, 0, 0, 1, 14, 0), K(0, 3, 5, -1, 0, 6, 10, 0, 0, 1, 18, 0), K(0, 4, 5, -2, 0, 7, 10, 1, 0, 2, 16, 1), K(0, 5, 5, -3, 0, 8, 10, 1, 0, 3, 14, 2), K(0, 5, 6, -3, 0, 9, 12, 1, 0, 3, 16, 2), K(0, 6, 6, -3, 0, 10, 14, 1, 0, 4, 18, 3), K(0, 6, 7, -4, 0, 11, 15, 1, 0, 4, 20, 3), K(0, 7, 8, -4, 0, 12, 17, 2, 0, 5, 22, 4), K(0, 7, 8, -4, 0, 13, 19, 2, 0, 5, 24, 4), K(0, 7, 9, -4, 0, 14, 21, 2, 0, 5, 26, 4), K(0, 8, 9, -5, 0, 15, 22, 2, 0, 6, 28, 5), K(0, 8, 10, -5, 0, 16, 24, 2, 0, 6, 30, 5), K(0, 8, 11, -5, 0, 17, 26, 2, 0, 6, 32, 5), K(0, 9, 11, -5, 0, 18, 28, 2, 0, 7, 34, 6), K(0, 9, 12, -6, 0, 19, 29, 2, 0, 7, 36, 6), K(0, 10, 13, -6, 0, 20, 31, 3, 0, 8, 38, 7), K(0, 10, 13, -6, 0, 21, 33, 3, 0, 8, 40, 7), K(0, 10, 14, -6, 0, 22, 35, 3, 0, 8, 42, 7), K(0, 11, 14, -7, 0, 23, 36, 3, 0, 9, 44, 8), K(0, 11, 15, -7, 0, 24, 38, 3, 0, 9, 46, 8)], or = [`all`], sr = {}, cr = { easeInOut: `cubic-bezier(0.4, 0, 0.2, 1)`, easeOut: `cubic-bezier(0.0, 0, 0.2, 1)`, easeIn: `cubic-bezier(0.4, 0, 1, 1)`, sharp: `cubic-bezier(0.4, 0, 0.6, 1)` }, lr = { shortest: 150, shorter: 200, short: 250, standard: 300, complex: 375, enteringScreen: 225, leavingScreen: 195 };
function ur(e5) {
  return `${Math.round(e5)}ms`;
}
function dr(e5) {
  if (!e5) return 0;
  let t5 = e5 / 36;
  return Math.min(Math.round((4 + 15 * t5 ** 0.25 + t5 / 5) * 10), 3e3);
}
function fr(e5) {
  let t5 = { ...e5 };
  delete t5.reducedMotion;
  let n5 = { ...cr, ...t5.easing }, r5 = { ...lr, ...t5.duration };
  return { getAutoHeightDuration: dr, create: t5.create ?? ((e7 = or, t7 = sr) => {
    let { duration: i5 = r5.standard, easing: a5 = n5.easeInOut, delay: o5 = 0, ...s5 } = t7;
    return (Array.isArray(e7) ? e7 : [e7]).map((e9) => `${e9} ${typeof i5 == `string` ? i5 : ur(i5)} ${a5} ${typeof o5 == `string` ? o5 : ur(o5)}`).join(`,`);
  }), ...t5, easing: n5, duration: r5 };
}
var pr = {};
function mr(e5 = pr) {
  return { reducedMotion: `never`, ...e5 };
}
var hr = { mobileStepper: 1e3, fab: 1050, speedDial: 1050, appBar: 1100, drawer: 1200, modal: 1300, snackbar: 1400, tooltip: 1500 };
function gr(e5) {
  return ce(e5) || e5 === void 0 || typeof e5 == `string` || typeof e5 == `boolean` || typeof e5 == `number` || Array.isArray(e5);
}
function _r(e5 = {}) {
  let t5 = { ...e5 };
  function n5(e7) {
    let t7 = Object.entries(e7);
    for (let r5 = 0; r5 < t7.length; r5++) {
      let [i5, a5] = t7[r5];
      !gr(a5) || i5.startsWith(`unstable_`) || i5.startsWith(`internal_`) ? delete e7[i5] : ce(a5) && (e7[i5] = { ...a5 }, n5(e7[i5]));
    }
  }
  return n5(t5), `import { unstable_createBreakpoints as createBreakpoints, createTransitions } from '@mui/material/styles';

const theme = ${JSON.stringify(t5, null, 2)};

theme.breakpoints = createBreakpoints(theme.breakpoints || {});
theme.motion = { reducedMotion: 'never', ...theme.motion };
theme.transitions = createTransitions(theme.transitions || {});

export default theme;`;
}
function ei(e5) {
  return typeof e5 == `number` ? `${(e5 * 100).toFixed(0)}%` : `calc((${e5}) * 100%)`;
}
var ti = (e5) => {
  if (!Number.isNaN(+e5)) return +e5;
  let t5 = e5.match(/\d*\.?\d+/g);
  if (!t5) return 0;
  let n5 = 0;
  for (let e7 = 0; e7 < t5.length; e7 += 1) n5 += +t5[e7];
  return n5;
};
function ni(e5) {
  return e5.startsWith(`hsl`) ? E(e5) : e5;
}
function ri(e5, t5, n5 = ``) {
  let r5 = n5.trim();
  if (r5 && !r5.startsWith(`color(`)) try {
    let e7 = k(ni(r5));
    if (e7.split(` `).length === 3 && !e7.includes(`NaN`)) return `var(--${t5}Channel, ${e7})`;
  } catch {
  }
  return `var(--${t5}Channel)`;
}
function ii(e5) {
  Object.assign(e5, { alpha(t5, n5) {
    let r5 = this || e5;
    if (r5.colorSpace) return `oklch(from ${t5} l c h / ${typeof n5 == `string` ? `calc(${n5})` : n5})`;
    if (r5.vars) {
      let e7 = typeof n5 == `string` ? `calc(${n5})` : n5;
      return t5.startsWith(`color(`) ? t5.replace(/\s*(?:\/[^)]*)?\)$/, ` / ${e7})`) : `rgba(${t5.includes(`var(`) ? t5.replace(/var\(--([^,\s)]+)(?:,((?:[^()]|\([^()]*\))+)\)|(?:,[^)]+)?\)+)/g, ri) : V(ni(t5))} / ${e7})`;
    }
    return j(t5, ti(n5));
  }, lighten(t5, n5) {
    let r5 = this || e5;
    return r5.colorSpace ? `color-mix(in ${r5.colorSpace}, ${t5}, #fff ${ei(n5)})` : I(t5, n5);
  }, darken(t5, n5) {
    let r5 = this || e5;
    return r5.colorSpace ? `color-mix(in ${r5.colorSpace}, ${t5}, #000 ${ei(n5)})` : ae(t5, n5);
  } });
}
function ai(e5 = {}, ...t5) {
  let { breakpoints: n5, mixins: r5 = {}, spacing: i5, palette: a5 = {}, motion: o5 = {}, transitions: s5 = {}, typography: c5 = {}, shape: l5, colorSpace: u5, ...d5 } = e5;
  if (e5.vars && e5.generateThemeVars === void 0) throw Error(R(22));
  let f5 = _t({ ...a5, colorSpace: u5 }), p5 = le(e5), m5 = B(p5, { mixins: gn(p5.breakpoints, r5), palette: f5, shadows: ar.slice(), typography: tr(f5, c5), motion: mr(o5), transitions: fr(s5), zIndex: { ...hr } });
  return m5 = B(m5, d5), m5 = t5.reduce((e7, t7) => B(e7, t7), m5), delete m5.transitions.reducedMotion, cn(m5, m5.focusVisible, m5.palette.primary.main), m5.unstable_sxConfig = { ...de, ...d5 == null ? void 0 : d5.unstable_sxConfig }, m5.unstable_sx = function(e7) {
    return pe({ sx: e7, theme: this });
  }, m5.toRuntimeSource = _r, m5.applyFocusVisible = pn, ii(m5), m5;
}
function oi(e5) {
  let t5;
  return t5 = e5 < 1 ? 5.11916 * e5 ** 2 : 4.5 * Math.log(e5 + 1) + 2, Math.round(t5 * 10) / 1e3;
}
var si = [...Array(25)].map((e5, t5) => {
  if (t5 === 0) return `none`;
  let n5 = oi(t5);
  return `linear-gradient(rgba(255 255 255 / ${n5}), rgba(255 255 255 / ${n5}))`;
});
function ci(e5) {
  return { inputPlaceholder: e5 === `dark` ? 0.5 : 0.42, inputUnderline: e5 === `dark` ? 0.7 : 0.42, switchTrackDisabled: e5 === `dark` ? 0.2 : 0.12, switchTrack: e5 === `dark` ? 0.3 : 0.38 };
}
function li(e5) {
  return e5 === `dark` ? si : [];
}
function ui(e5) {
  let { palette: t5 = { mode: `light` }, opacity: n5, overlays: r5, colorSpace: i5, ...a5 } = e5, o5 = _t({ ...t5, colorSpace: i5 });
  return { palette: o5, opacity: { ...ci(o5.mode), ...n5 }, overlays: r5 || li(o5.mode), ...a5 };
}
function di(e5) {
  var _a2;
  return e5[0] === `motion` || e5[0] === `focusVisible` || e5[0] === `unstable_focusVisibleInsetOverrides` || !!e5[0].match(/(cssVarPrefix|colorSchemeSelector|modularCssLayers|rootSelector|typography|mixins|breakpoints|direction|transitions)/) || !!e5[0].match(/sxConfig$/) || e5[0] === `palette` && !!((_a2 = e5[1]) == null ? void 0 : _a2.match(/(mode|contrastThreshold|tonalOffset)/));
}
var fi = (e5) => [...[...Array(25)].map((t5, n5) => `--${e5 ? `${e5}-` : ``}overlays-${n5}`), `--${e5 ? `${e5}-` : ``}palette-AppBar-darkBg`, `--${e5 ? `${e5}-` : ``}palette-AppBar-darkColor`], pi = (e5) => (t5, n5) => {
  let r5 = e5.rootSelector || `:root`, i5 = e5.colorSchemeSelector, a5 = i5;
  if (i5 === `class` && (a5 = `.%s`), i5 === `data` && (a5 = `[data-%s]`), (i5 == null ? void 0 : i5.startsWith(`data-`)) && !i5.includes(`%s`) && (a5 = `[${i5}="%s"]`), e5.defaultColorScheme === t5) {
    if (t5 === `dark`) {
      let i7 = {};
      return fi(e5.cssVarPrefix).forEach((e7) => {
        i7[e7] = n5[e7], delete n5[e7];
      }), a5 === `media` ? { [r5]: n5, "@media (prefers-color-scheme: dark)": { [r5]: i7 } } : a5 ? { [a5.replace(`%s`, t5)]: i7, [`${r5}, ${a5.replace(`%s`, t5)}`]: n5 } : { [r5]: { ...n5, ...i7 } };
    }
    if (a5 && a5 !== `media`) return `${r5}, ${a5.replace(`%s`, String(t5))}`;
  } else if (t5) {
    if (a5 === `media`) return { [`@media (prefers-color-scheme: ${String(t5)})`]: { [r5]: n5 } };
    if (a5) return a5.replace(`%s`, String(t5));
  }
  return r5;
};
function q(e5, t5, n5) {
  !e5[t5] && n5 && (e5[t5] = n5);
}
function mi(e5) {
  return typeof e5 != `string` || !e5.startsWith(`hsl`) ? e5 : E(e5);
}
function hi(e5, t5) {
  `${t5}Channel` in e5 || (e5[`${t5}Channel`] = V(mi(e5[t5]), `MUI: Can't create \`palette.${t5}Channel\` because \`palette.${t5}\` is not one of these formats: #nnn, #nnnnnn, rgb(), rgba(), hsl(), hsla(), color().
To suppress this warning, you need to explicitly provide the \`palette.${t5}Channel\` as a string (in rgb format, for example "12 12 12") or undefined if you want to remove the channel token.`));
}
function gi(e5, t5) {
  Object.keys(t5).forEach((n5) => {
    `${n5}Channel` in t5 || delete e5[`${n5}Channel`];
  });
}
var _i = (e5) => {
  try {
    return e5();
  } catch {
  }
}, ea = (e5 = `mui`) => n(e5);
function ta(e5, t5, n5, r5, i5) {
  if (!n5) return;
  n5 = n5 === true ? {} : n5;
  let a5 = i5 === `dark` ? `dark` : `light`;
  if (!r5) {
    t5[i5] = ui({ ...n5, palette: { mode: a5, ...n5 == null ? void 0 : n5.palette }, colorSpace: e5 });
    return;
  }
  let { palette: o5, ...s5 } = ai({ ...r5, palette: { mode: a5, ...n5 == null ? void 0 : n5.palette }, colorSpace: e5 });
  return t5[i5] = { ...n5, palette: o5, opacity: { ...ci(a5), ...n5 == null ? void 0 : n5.opacity }, overlays: (n5 == null ? void 0 : n5.overlays) || li(a5) }, s5;
}
function na(e5 = {}, ...t5) {
  var n5;
  let { colorSchemes: r5 = { light: true }, defaultColorScheme: i5, disableCssColorScheme: a5 = false, cssVarPrefix: o5 = `mui`, nativeColor: s5 = false, shouldSkipGeneratingVar: c5 = di, colorSchemeSelector: l5 = r5.light && r5.dark ? `media` : void 0, rootSelector: u5 = `:root`, ...d5 } = e5, f5 = Object.keys(r5)[0], p5 = i5 || (r5.light && f5 !== `light` ? `light` : f5), m5 = ea(o5), { [p5]: h5, light: g5, dark: _5, ...v2 } = r5, b2 = { ...v2 }, x2 = h5;
  if ((p5 === `dark` && !(`dark` in r5) || p5 === `light` && !(`light` in r5)) && (x2 = true), !x2) throw Error(R(21, p5));
  let S2;
  s5 && (S2 = `oklch`);
  let C2 = ta(S2, b2, x2, d5, p5);
  g5 && !b2.light && ta(S2, b2, g5, void 0, `light`), _5 && !b2.dark && ta(S2, b2, _5, void 0, `dark`);
  let w2 = t5.map((e7) => {
    if (!(e7 == null ? void 0 : e7.palette)) return e7;
    let { palette: t7, ...n7 } = e7, r7 = B(b2[p5].palette, t7);
    return gi(r7, t7), Object.keys(t7).forEach((e9) => {
      t7[e9] && typeof t7[e9] == `object` && gi(r7[e9], t7[e9]);
    }), b2[p5].palette = r7, n7;
  }), T2 = { defaultColorScheme: p5, ...C2, cssVarPrefix: o5, colorSchemeSelector: l5, rootSelector: u5, getCssVar: m5, colorSchemes: b2, font: { ...hn(C2.typography), ...C2.font }, spacing: typeof (n5 = d5.spacing) == `number` ? `${n5}px` : typeof n5 == `string` || typeof n5 == `function` || Array.isArray(n5) ? n5 : `8px` };
  Object.keys(T2.colorSchemes).forEach((e7) => {
    let t7 = T2.colorSchemes[e7].palette, n7 = (e9) => {
      let n9 = e9.split(`-`), r9 = n9[1], i7 = n9[2];
      return m5(e9, t7[r9][i7]);
    };
    t7.mode === `light` && (q(t7.common, `background`, `#fff`), q(t7.common, `onBackground`, `#000`)), t7.mode === `dark` && (q(t7.common, `background`, `#000`), q(t7.common, `onBackground`, `#fff`)), s5 || hi(t7.text, `primary`);
    function r7(e9, t9, n9) {
      if (S2) {
        let r9;
        return e9 === se && (r9 = `transparent ${((1 - n9) * 100).toFixed(0)}%`), e9 === U && (r9 = `#000 ${(n9 * 100).toFixed(0)}%`), e9 === P && (r9 = `#fff ${(n9 * 100).toFixed(0)}%`), `color-mix(in ${S2}, ${t9}, ${r9})`;
      }
      return e9(t9, n9);
    }
    if ((function(e9, t9) {
      t9.forEach((t10) => {
        e9[t10] || (e9[t10] = {});
      });
    })(t7, [`Alert`, `AppBar`, `Avatar`, `Button`, `Chip`, `FilledInput`, `Input`, `LinearProgress`, `Skeleton`, `Slider`, `SnackbarContent`, `SpeedDialAction`, `StepConnector`, `StepContent`, `Switch`, `TableCell`, `Tooltip`]), t7.mode === `light`) {
      q(t7.Alert, `errorColor`, r7(U, s5 ? m5(`palette-error-light`) : t7.error.light, 0.6)), q(t7.Alert, `infoColor`, r7(U, s5 ? m5(`palette-info-light`) : t7.info.light, 0.6)), q(t7.Alert, `successColor`, r7(U, s5 ? m5(`palette-success-light`) : t7.success.light, 0.6)), q(t7.Alert, `warningColor`, r7(U, s5 ? m5(`palette-warning-light`) : t7.warning.light, 0.6)), q(t7.Alert, `errorFilledBg`, n7(`palette-error-main`)), q(t7.Alert, `infoFilledBg`, n7(`palette-info-main`)), q(t7.Alert, `successFilledBg`, n7(`palette-success-main`)), q(t7.Alert, `warningFilledBg`, n7(`palette-warning-main`)), q(t7.Alert, `errorFilledColor`, _i(() => t7.getContrastText(t7.error.main))), q(t7.Alert, `infoFilledColor`, _i(() => t7.getContrastText(t7.info.main))), q(t7.Alert, `successFilledColor`, _i(() => t7.getContrastText(t7.success.main))), q(t7.Alert, `warningFilledColor`, _i(() => t7.getContrastText(t7.warning.main))), q(t7.Alert, `errorStandardBg`, r7(P, s5 ? m5(`palette-error-light`) : t7.error.light, 0.9)), q(t7.Alert, `infoStandardBg`, r7(P, s5 ? m5(`palette-info-light`) : t7.info.light, 0.9)), q(t7.Alert, `successStandardBg`, r7(P, s5 ? m5(`palette-success-light`) : t7.success.light, 0.9)), q(t7.Alert, `warningStandardBg`, r7(P, s5 ? m5(`palette-warning-light`) : t7.warning.light, 0.9)), q(t7.Alert, `errorIconColor`, n7(`palette-error-main`)), q(t7.Alert, `infoIconColor`, n7(`palette-info-main`)), q(t7.Alert, `successIconColor`, n7(`palette-success-main`)), q(t7.Alert, `warningIconColor`, n7(`palette-warning-main`)), q(t7.AppBar, `defaultBg`, n7(`palette-grey-100`)), q(t7.Avatar, `defaultBg`, n7(`palette-grey-400`)), q(t7.Button, `inheritContainedBg`, n7(`palette-grey-300`)), q(t7.Button, `inheritContainedHoverBg`, n7(`palette-grey-A100`)), q(t7.Chip, `defaultBorder`, n7(`palette-grey-400`)), q(t7.Chip, `defaultAvatarColor`, n7(`palette-common-black`)), q(t7.Chip, `defaultIconColor`, n7(`palette-grey-700`)), q(t7.FilledInput, `bg`, `rgba(0, 0, 0, 0.06)`), q(t7.FilledInput, `hoverBg`, `rgba(0, 0, 0, 0.09)`), q(t7.FilledInput, `disabledBg`, `rgba(0, 0, 0, 0.12)`), q(t7.Input, `autofillWebkitBoxShadow`, `none`), q(t7.LinearProgress, `primaryBg`, r7(P, s5 ? m5(`palette-primary-main`) : t7.primary.main, 0.62)), q(t7.LinearProgress, `secondaryBg`, r7(P, s5 ? m5(`palette-secondary-main`) : t7.secondary.main, 0.62)), q(t7.LinearProgress, `errorBg`, r7(P, s5 ? m5(`palette-error-main`) : t7.error.main, 0.62)), q(t7.LinearProgress, `infoBg`, r7(P, s5 ? m5(`palette-info-main`) : t7.info.main, 0.62)), q(t7.LinearProgress, `successBg`, r7(P, s5 ? m5(`palette-success-main`) : t7.success.main, 0.62)), q(t7.LinearProgress, `warningBg`, r7(P, s5 ? m5(`palette-warning-light`) : t7.warning.main, 0.62)), q(t7.Skeleton, `bg`, S2 ? r7(se, s5 ? m5(`palette-text-primary`) : t7.text.primary, 0.11) : `rgba(${n7(`palette-text-primaryChannel`)} / 0.11)`), q(t7.Slider, `primaryTrack`, r7(P, s5 ? m5(`palette-primary-main`) : t7.primary.main, 0.62)), q(t7.Slider, `secondaryTrack`, r7(P, s5 ? m5(`palette-secondary-main`) : t7.secondary.main, 0.62)), q(t7.Slider, `errorTrack`, r7(P, s5 ? m5(`palette-error-main`) : t7.error.main, 0.62)), q(t7.Slider, `infoTrack`, r7(P, s5 ? m5(`palette-info-main`) : t7.info.main, 0.62)), q(t7.Slider, `successTrack`, r7(P, s5 ? m5(`palette-success-main`) : t7.success.main, 0.62)), q(t7.Slider, `warningTrack`, r7(P, s5 ? m5(`palette-warning-main`) : t7.warning.main, 0.62));
      let e9 = S2 ? r7(U, s5 ? m5(`palette-background-default`) : t7.background.default, 0.6825) : z(t7.background.default, 0.8);
      q(t7.SnackbarContent, `bg`, e9), q(t7.SnackbarContent, `color`, _i(() => S2 ? ct.text.primary : t7.getContrastText(e9))), q(t7.SpeedDialAction, `fabHoverBg`, z(t7.background.paper, 0.15)), q(t7.StepConnector, `border`, n7(`palette-grey-400`)), q(t7.StepContent, `border`, n7(`palette-grey-400`)), q(t7.Switch, `defaultColor`, n7(`palette-common-white`)), q(t7.Switch, `defaultDisabledColor`, n7(`palette-grey-100`)), q(t7.Switch, `primaryDisabledColor`, r7(P, s5 ? m5(`palette-primary-main`) : t7.primary.main, 0.62)), q(t7.Switch, `secondaryDisabledColor`, r7(P, s5 ? m5(`palette-secondary-main`) : t7.secondary.main, 0.62)), q(t7.Switch, `errorDisabledColor`, r7(P, s5 ? m5(`palette-error-main`) : t7.error.main, 0.62)), q(t7.Switch, `infoDisabledColor`, r7(P, s5 ? m5(`palette-info-main`) : t7.info.main, 0.62)), q(t7.Switch, `successDisabledColor`, r7(P, s5 ? m5(`palette-success-main`) : t7.success.main, 0.62)), q(t7.Switch, `warningDisabledColor`, r7(P, s5 ? m5(`palette-warning-main`) : t7.warning.main, 0.62)), q(t7.TableCell, `border`, r7(P, s5 ? `oklch(from ${m5(`palette-divider`)} l c h / 1)` : se(t7.divider, 1), 0.88)), q(t7.Tooltip, `bg`, r7(se, s5 ? m5(`palette-grey-700`) : t7.grey[700], 0.92));
    }
    if (t7.mode === `dark`) {
      q(t7.Alert, `errorColor`, r7(P, s5 ? m5(`palette-error-light`) : t7.error.light, 0.6)), q(t7.Alert, `infoColor`, r7(P, s5 ? m5(`palette-info-light`) : t7.info.light, 0.6)), q(t7.Alert, `successColor`, r7(P, s5 ? m5(`palette-success-light`) : t7.success.light, 0.6)), q(t7.Alert, `warningColor`, r7(P, s5 ? m5(`palette-warning-light`) : t7.warning.light, 0.6)), q(t7.Alert, `errorFilledBg`, n7(`palette-error-dark`)), q(t7.Alert, `infoFilledBg`, n7(`palette-info-dark`)), q(t7.Alert, `successFilledBg`, n7(`palette-success-dark`)), q(t7.Alert, `warningFilledBg`, n7(`palette-warning-dark`)), q(t7.Alert, `errorFilledColor`, _i(() => t7.getContrastText(t7.error.dark))), q(t7.Alert, `infoFilledColor`, _i(() => t7.getContrastText(t7.info.dark))), q(t7.Alert, `successFilledColor`, _i(() => t7.getContrastText(t7.success.dark))), q(t7.Alert, `warningFilledColor`, _i(() => t7.getContrastText(t7.warning.dark))), q(t7.Alert, `errorStandardBg`, r7(U, s5 ? m5(`palette-error-light`) : t7.error.light, 0.9)), q(t7.Alert, `infoStandardBg`, r7(U, s5 ? m5(`palette-info-light`) : t7.info.light, 0.9)), q(t7.Alert, `successStandardBg`, r7(U, s5 ? m5(`palette-success-light`) : t7.success.light, 0.9)), q(t7.Alert, `warningStandardBg`, r7(U, s5 ? m5(`palette-warning-light`) : t7.warning.light, 0.9)), q(t7.Alert, `errorIconColor`, n7(`palette-error-main`)), q(t7.Alert, `infoIconColor`, n7(`palette-info-main`)), q(t7.Alert, `successIconColor`, n7(`palette-success-main`)), q(t7.Alert, `warningIconColor`, n7(`palette-warning-main`)), q(t7.AppBar, `defaultBg`, n7(`palette-grey-900`)), q(t7.AppBar, `darkBg`, n7(`palette-background-paper`)), q(t7.AppBar, `darkColor`, n7(`palette-text-primary`)), q(t7.Avatar, `defaultBg`, n7(`palette-grey-600`)), q(t7.Button, `inheritContainedBg`, n7(`palette-grey-800`)), q(t7.Button, `inheritContainedHoverBg`, n7(`palette-grey-700`)), q(t7.Chip, `defaultBorder`, n7(`palette-grey-700`)), q(t7.Chip, `defaultAvatarColor`, n7(`palette-common-white`)), q(t7.Chip, `defaultIconColor`, n7(`palette-grey-300`)), q(t7.FilledInput, `bg`, `rgba(255, 255, 255, 0.09)`), q(t7.FilledInput, `hoverBg`, `rgba(255, 255, 255, 0.13)`), q(t7.FilledInput, `disabledBg`, `rgba(255, 255, 255, 0.12)`), q(t7.Input, `autofillWebkitBoxShadow`, `0 0 0 100px #266798 inset`), q(t7.LinearProgress, `primaryBg`, r7(U, s5 ? m5(`palette-primary-main`) : t7.primary.main, 0.5)), q(t7.LinearProgress, `secondaryBg`, r7(U, s5 ? m5(`palette-secondary-main`) : t7.secondary.main, 0.5)), q(t7.LinearProgress, `errorBg`, r7(U, s5 ? m5(`palette-error-main`) : t7.error.main, 0.5)), q(t7.LinearProgress, `infoBg`, r7(U, s5 ? m5(`palette-info-main`) : t7.info.main, 0.5)), q(t7.LinearProgress, `successBg`, r7(U, s5 ? m5(`palette-success-main`) : t7.success.main, 0.5)), q(t7.LinearProgress, `warningBg`, r7(U, s5 ? m5(`palette-warning-main`) : t7.warning.main, 0.5)), q(t7.Skeleton, `bg`, S2 ? r7(se, s5 ? m5(`palette-text-primary`) : t7.text.primary, 0.13) : `rgba(${n7(`palette-text-primaryChannel`)} / 0.13)`), q(t7.Slider, `primaryTrack`, r7(U, s5 ? m5(`palette-primary-main`) : t7.primary.main, 0.5)), q(t7.Slider, `secondaryTrack`, r7(U, s5 ? m5(`palette-secondary-main`) : t7.secondary.main, 0.5)), q(t7.Slider, `errorTrack`, r7(U, s5 ? m5(`palette-error-main`) : t7.error.main, 0.5)), q(t7.Slider, `infoTrack`, r7(U, s5 ? m5(`palette-info-main`) : t7.info.main, 0.5)), q(t7.Slider, `successTrack`, r7(U, s5 ? m5(`palette-success-main`) : t7.success.main, 0.5)), q(t7.Slider, `warningTrack`, r7(U, s5 ? m5(`palette-warning-light`) : t7.warning.main, 0.5));
      let e9 = S2 ? r7(P, s5 ? m5(`palette-background-default`) : t7.background.default, 0.985) : z(t7.background.default, 0.98);
      q(t7.SnackbarContent, `bg`, e9), q(t7.SnackbarContent, `color`, _i(() => S2 ? ot.text.primary : t7.getContrastText(e9))), q(t7.SpeedDialAction, `fabHoverBg`, z(t7.background.paper, 0.15)), q(t7.StepConnector, `border`, n7(`palette-grey-600`)), q(t7.StepContent, `border`, n7(`palette-grey-600`)), q(t7.Switch, `defaultColor`, n7(`palette-grey-300`)), q(t7.Switch, `defaultDisabledColor`, n7(`palette-grey-600`)), q(t7.Switch, `primaryDisabledColor`, r7(U, s5 ? m5(`palette-primary-main`) : t7.primary.main, 0.55)), q(t7.Switch, `secondaryDisabledColor`, r7(U, s5 ? m5(`palette-secondary-main`) : t7.secondary.main, 0.55)), q(t7.Switch, `errorDisabledColor`, r7(U, s5 ? m5(`palette-error-main`) : t7.error.main, 0.55)), q(t7.Switch, `infoDisabledColor`, r7(U, s5 ? m5(`palette-info-main`) : t7.info.main, 0.55)), q(t7.Switch, `successDisabledColor`, r7(U, s5 ? m5(`palette-success-main`) : t7.success.main, 0.55)), q(t7.Switch, `warningDisabledColor`, r7(U, s5 ? m5(`palette-warning-light`) : t7.warning.main, 0.55)), q(t7.TableCell, `border`, r7(U, s5 ? `oklch(from ${m5(`palette-divider`)} l c h / 1)` : se(t7.divider, 1), 0.68)), q(t7.Tooltip, `bg`, r7(se, s5 ? m5(`palette-grey-700`) : t7.grey[700], 0.92));
    }
    s5 || (hi(t7.background, `default`), hi(t7.background, `paper`), hi(t7.common, `background`), hi(t7.common, `onBackground`), hi(t7, `divider`)), Object.keys(t7).forEach((e9) => {
      let n9 = t7[e9];
      e9 !== `tonalOffset` && !s5 && n9 && typeof n9 == `object` && (n9.main && q(t7[e9], `mainChannel`, V(mi(n9.main))), n9.light && q(t7[e9], `lightChannel`, V(mi(n9.light))), n9.dark && q(t7[e9], `darkChannel`, V(mi(n9.dark))), n9.contrastText && q(t7[e9], `contrastTextChannel`, V(mi(n9.contrastText))), e9 === `text` && (hi(t7[e9], `primary`), hi(t7[e9], `secondary`)), e9 === `action` && (n9.active && hi(t7[e9], `active`), n9.selected && hi(t7[e9], `selected`)));
    });
  }), T2 = w2.reduce((e7, t7) => B(e7, t7), T2), cn(T2, rn(e5.focusVisible, t5), m5(`palette-primary-main`));
  let E2 = { prefix: o5, disableCssColorScheme: a5, shouldSkipGeneratingVar: c5, getSelector: pi(T2), enableContrastVars: s5 }, { vars: D2, generateThemeVars: k2, generateStyleSheets: A2 } = ee(T2, E2);
  return T2.vars = D2, Object.entries(T2.colorSchemes[T2.defaultColorScheme]).forEach(([e7, t7]) => {
    T2[e7] = t7;
  }), T2.generateThemeVars = k2, T2.generateStyleSheets = A2, T2.generateSpacing = function() {
    return y(d5.spacing, O(this));
  }, T2.getColorSchemeSelector = re(l5), T2.spacing = T2.generateSpacing(), T2.shouldSkipGeneratingVar = c5, T2.unstable_sxConfig = { ...de, ...d5 == null ? void 0 : d5.unstable_sxConfig }, T2.unstable_sx = function(e7) {
    return pe({ sx: e7, theme: this });
  }, T2.internal_cache = {}, T2.toRuntimeSource = _r, T2;
}
function ra(e5, t5, n5) {
  e5.colorSchemes && n5 && (e5.colorSchemes[t5] = { ...n5 !== true && n5, palette: _t({ ...n5 === true ? {} : n5.palette, mode: t5 }) });
}
function ia(e5 = {}, ...t5) {
  let { palette: n5, cssVariables: r5 = false, colorSchemes: i5 = n5 ? void 0 : { light: true }, defaultColorScheme: a5 = n5 == null ? void 0 : n5.mode, ...o5 } = e5, s5 = a5 || `light`, c5 = i5 == null ? void 0 : i5[s5], l5 = { ...i5, ...n5 ? { [s5]: { ...typeof c5 != `boolean` && c5, palette: n5 } } : void 0 };
  if (r5 === false) {
    if (!(`colorSchemes` in e5)) return ai(e5, ...t5);
    let r7 = n5;
    `palette` in e5 || l5[s5] && (l5[s5] === true ? s5 === `dark` && (r7 = { mode: `dark` }) : r7 = l5[s5].palette);
    let i7 = ai({ ...e5, palette: r7 }, ...t5);
    if (i7.defaultColorScheme = s5, i7.colorSchemes = l5, i7.palette.mode === `light` && (i7.colorSchemes.light = { ...l5.light !== true && l5.light, palette: i7.palette }, ra(i7, `dark`, l5.dark)), i7.palette.mode === `dark` && (i7.colorSchemes.dark = { ...l5.dark !== true && l5.dark, palette: i7.palette }, ra(i7, `light`, l5.light)), i7.focusVisible != null && i7.focusVisible !== false) {
      let n7 = i7.focusVisible, r9 = rn(e5.focusVisible, t5), a7 = r9 && typeof r9 == `object` ? r9.outlineColor : void 0;
      if (!a7 || on(e5.focusVisible, t5) && a7 === i7.palette.primary.main) {
        let { outlineColor: e7, ...t7 } = n7;
        n7 = t7;
      }
      Object.keys(i7.colorSchemes).forEach((e7) => {
        var _a2, _b2;
        let t7 = (_b2 = (_a2 = i7.colorSchemes) == null ? void 0 : _a2[e7]) == null ? void 0 : _b2.palette;
        (t7 == null ? void 0 : t7.primary) && (i7.colorSchemes[e7].focusVisible = sn(n7, t7.primary.main));
      });
    }
    return i7;
  }
  return !n5 && !(`light` in l5) && s5 === `light` && (l5.light = true), na({ ...o5, colorSchemes: l5, defaultColorScheme: s5, ...typeof r5 != `boolean` && r5 }, ...t5);
}
function aa(e5) {
  return typeof e5 == `string`;
}
function oa(...e5) {
  let t5 = _(void 0), n5 = m((t7) => {
    let n7 = e5.map((e7) => {
      if (e7 == null) return null;
      if (typeof e7 == `function`) {
        let n9 = e7, r5 = n9(t7);
        return typeof r5 == `function` ? r5 : () => {
          n9(null);
        };
      }
      return e7.current = t7, () => {
        e7.current = null;
      };
    });
    return () => {
      n7.forEach((e7) => e7 == null ? void 0 : e7());
    };
  }, e5);
  return c(() => e5.every((e7) => e7 == null) ? null : (e7) => {
    t5.current && (t5.current = (t5.current(), void 0)), e7 != null && (t5.current = n5(e7));
  }, e5);
}
function sa(e5) {
  let t5 = _(e5);
  return D(() => {
    t5.current = e5;
  }), _((...e7) => (0, t5.current)(...e7)).current;
}
function ca(e5) {
  return e5 && e5.ownerDocument || document;
}
function la(e5) {
  return ca(e5).defaultView || window;
}
var ua = r(void 0);
function da() {
  return a(ua);
}
function fa({ props: e5, states: t5 }) {
  let n5 = a(ua), r5 = {};
  return t5.forEach((t7) => {
    let i5 = e5[t7];
    r5[t7] = i5 === void 0 && n5 ? n5[t7] : i5;
  }), [r5, n5];
}
var pa = ia();
function ma() {
  let e5 = S(pa);
  return e5.$$material || e5;
}
function ha(e5) {
  return e5 !== `ownerState` && e5 !== `theme` && e5 !== `sx` && e5 !== `as`;
}
var ga = (e5) => ha(e5) && e5 !== `classes`, J = ie({ themeId: it, defaultTheme: pa, rootShouldForwardProp: ga }), Y = C;
function X(e5) {
  return N(e5);
}
var Z = A, _a = oa, eo = D, to = ca;
function no(e5) {
  var _a2;
  let t5 = e5.activeElement;
  for (; ((_a2 = t5 == null ? void 0 : t5.shadowRoot) == null ? void 0 : _a2.activeElement) != null; ) t5 = t5.shadowRoot.activeElement;
  return t5;
}
var ro = no;
function io(e5) {
  return e5 != null && !(Array.isArray(e5) && e5.length === 0);
}
function ao(e5, t5 = false) {
  return e5 && (io(e5.value) && e5.value !== `` || t5 && io(e5.defaultValue) && e5.defaultValue !== ``);
}
var oo = { transition: `none` }, so = (e5) => e5.scrollTop, co = { offsetX: 0, offsetY: 0 }, lo = {}, uo = [`all`], fo = {}, po = { matrix: [4, 5], matrix3d: [12, 13], translate: [0, 1], translate3d: [0, 1], translateX: [0, null], translateY: [null, 0] };
function mo(e5) {
  let t5 = parseFloat(e5 ?? ``);
  return Number.isNaN(t5) ? 0 : t5;
}
function ho(e5, t5) {
  return t5 === null ? 0 : e5[t5] || 0;
}
function go(e5) {
  if (!e5 || e5 === `none`) return co;
  let t5 = (function(e7) {
    let t7 = e7.match(/^(matrix|matrix3d|translate|translate3d|translateX|translateY)\((.+)\)$/);
    return t7 ? { type: t7[1], values: t7[2].split(`,`).map(mo) } : null;
  })(e5);
  if (!t5) return co;
  let { type: n5, values: r5 } = t5, i5 = po[n5];
  return i5 ? { offsetX: ho(r5, i5[0]), offsetY: ho(r5, i5[1]) } : co;
}
function _o(e5, t5) {
  return (n5) => {
    if (t5) {
      let r5 = e5.current;
      n5 === void 0 ? t5(r5) : t5(r5, n5);
    }
  };
}
function es(e5, t5, n5, r5, i5, a5) {
  let o5 = e5 === `exited` && !t5 ? r5 : n5[e5] || n5.exited;
  return i5 || a5 ? { ...o5, ...i5, ...a5 } : o5;
}
function ts(e5, t5) {
  let { timeout: n5, easing: r5, style: i5 = lo } = e5;
  return { duration: i5.transitionDuration ?? (typeof n5 == `number` ? n5 : n5[t5.mode] || 0), easing: i5.transitionTimingFunction ?? (typeof r5 == `object` ? r5[t5.mode] : r5), delay: i5.transitionDelay };
}
function ns(e5, t5) {
  var _a2;
  let n5 = t5 ?? oo;
  return /* @__PURE__ */ (function(e7, t7) {
    return e7 === `always` ? t7 : e7 === `system` ? { "@media (prefers-reduced-motion: reduce)": t7 } : null;
  })((_a2 = e5.motion) == null ? void 0 : _a2.reducedMotion, n5);
}
function rs(e5, t5 = uo, n5 = fo) {
  var _a2, _b2;
  let r5 = (_b2 = (_a2 = e5.transitions) == null ? void 0 : _a2.create) == null ? void 0 : _b2.call(_a2, t5, n5), i5 = ns(e5);
  if (r5 === void 0) return i5 ?? lo;
  let a5 = { transition: r5 };
  return i5 ? { ...a5, ...i5 } : a5;
}
function is(e5) {
  return L(`MuiFormHelperText`, e5);
}
var as = F(`MuiFormHelperText`, [`root`, `error`, `disabled`, `sizeSmall`, `sizeMedium`, `contained`, `focused`, `filled`, `required`]);
function os(e5) {
  return L(`MuiFormLabel`, e5);
}
var ss = F(`MuiFormLabel`, [`root`, `colorSecondary`, `focused`, `disabled`, `error`, `filled`, `required`, `asterisk`]);
function cs(e5) {
  return L(`MuiListItemButton`, e5);
}
var ls = F(`MuiListItemButton`, [`root`, `focusVisible`, `dense`, `alignItemsFlexStart`, `disabled`, `divider`, `gutters`, `selected`]);
function us(e5) {
  return L(`MuiMenuItem`, e5);
}
var ds = F(`MuiMenuItem`, [`root`, `focusVisible`, `dense`, `disabled`, `divider`, `gutters`, `selected`]);
function fs(e5) {
  return L(`MuiButtonBase`, e5);
}
var ps = F(`MuiButtonBase`, [`root`, `disabled`, `focusVisible`]);
function ms(e5) {
  return L(`MuiInputLabel`, e5);
}
var hs = F(`MuiInputLabel`, [`root`, `focused`, `disabled`, `error`, `required`, `asterisk`, `formControl`, `sizeSmall`, `shrink`, `animated`, `standard`, `filled`, `outlined`]);
function gs(e5) {
  return L(`MuiInputAdornment`, e5);
}
var _s = F(`MuiInputAdornment`, [`root`, `filled`, `standard`, `outlined`, `positionStart`, `positionEnd`, `disablePointerEvents`, `hiddenLabel`, `sizeSmall`]);
function ec(e5) {
  return L(`MuiListItemIcon`, e5);
}
var tc = F(`MuiListItemIcon`, [`root`, `alignItemsFlexStart`]);
function nc(e5) {
  return L(`MuiDialogTitle`, e5);
}
var rc = F(`MuiDialogTitle`, [`root`]);
function ic(e5) {
  return L(`MuiDivider`, e5);
}
var ac = F(`MuiDivider`, [`root`, `absolute`, `fullWidth`, `inset`, `middle`, `flexItem`, `vertical`, `withChildren`, `textAlignRight`, `textAlignLeft`, `wrapper`, `wrapperVertical`]);
function oc(e5) {
  return L(`MuiListItemText`, e5);
}
var sc = F(`MuiListItemText`, [`root`, `multiline`, `dense`, `inset`, `primary`, `secondary`]);
function cc({ props: e5, name: t5 }) {
  return ne({ props: e5, name: t5, defaultTheme: pa, themeId: it });
}
function lc(...e5) {
  return e5.reduce((e7, t5) => t5 == null ? e7 : function(...n5) {
    e7.apply(this, n5), t5.apply(this, n5);
  }, () => {
  });
}
function uc(e5) {
  return L(`MuiSvgIcon`, e5);
}
var dc = F(`MuiSvgIcon`, [`root`, `colorPrimary`, `colorSecondary`, `colorAction`, `colorError`, `colorDisabled`, `fontSizeInherit`, `fontSizeSmall`, `fontSizeMedium`, `fontSizeLarge`]), fc = (e5) => {
  let { color: t5, fontSize: n5, classes: r5 } = e5, i5 = { root: [`root`, t5 !== `inherit` && `color${Z(t5)}`, `fontSize${Z(n5)}`] };
  return W(i5, uc, r5);
}, pc = J(`svg`, { name: `MuiSvgIcon`, slot: `Root`, overridesResolver: (e5, t5) => {
  let { ownerState: n5 } = e5;
  return [t5.root, n5.color !== `inherit` && t5[`color${Z(n5.color)}`], t5[`fontSize${Z(n5.fontSize)}`]];
} })(Y(({ theme: e5 }) => {
  var _a2, _b2, _c2, _d2, _e2, _f2, _g2, _h2, _i2, _j, _k, _l2;
  return { userSelect: `none`, width: `1em`, height: `1em`, display: `inline-block`, flexShrink: 0, ...rs(e5, `fill`, { duration: (_b2 = (_a2 = (e5.vars ?? e5).transitions) == null ? void 0 : _a2.duration) == null ? void 0 : _b2.shorter }), variants: [{ props: (e7) => !e7.hasSvgAsChild, style: { fill: `currentColor` } }, { props: { fontSize: `inherit` }, style: { fontSize: `inherit` } }, { props: { fontSize: `small` }, style: { fontSize: ((_d2 = (_c2 = e5.typography) == null ? void 0 : _c2.pxToRem) == null ? void 0 : _d2.call(_c2, 20)) || `1.25rem` } }, { props: { fontSize: `medium` }, style: { fontSize: ((_f2 = (_e2 = e5.typography) == null ? void 0 : _e2.pxToRem) == null ? void 0 : _f2.call(_e2, 24)) || `1.5rem` } }, { props: { fontSize: `large` }, style: { fontSize: ((_h2 = (_g2 = e5.typography) == null ? void 0 : _g2.pxToRem) == null ? void 0 : _h2.call(_g2, 35)) || `2.1875rem` } }, ...Object.entries((e5.vars ?? e5).palette).filter(([, e7]) => e7 && e7.main).map(([t5]) => {
    var _a3, _b3;
    return { props: { color: t5 }, style: { color: (_b3 = (_a3 = (e5.vars ?? e5).palette) == null ? void 0 : _a3[t5]) == null ? void 0 : _b3.main } };
  }), { props: { color: `action` }, style: { color: (_j = (_i2 = (e5.vars ?? e5).palette) == null ? void 0 : _i2.action) == null ? void 0 : _j.active } }, { props: { color: `disabled` }, style: { color: (_l2 = (_k = (e5.vars ?? e5).palette) == null ? void 0 : _k.action) == null ? void 0 : _l2.disabled } }, { props: { color: `inherit` }, style: { color: void 0 } }] };
})), mc = t(function(e5, t5) {
  let n5 = X({ props: e5, name: `MuiSvgIcon` }), { children: r5, className: i5, color: a5 = `inherit`, component: s5 = `svg`, fontSize: c5 = `medium`, htmlColor: l5, inheritViewBox: u5 = false, titleAccess: d5, viewBox: f5 = `0 0 24 24`, ...p5 } = n5, m5 = b(r5) && r5.type === `svg`, h5 = { ...n5, color: a5, component: s5, fontSize: c5, instanceFontSize: e5.fontSize, inheritViewBox: u5, viewBox: f5, hasSvgAsChild: m5 }, _5 = {};
  u5 || (_5.viewBox = f5);
  let v2 = fc(h5);
  return o(pc, { as: s5, className: G(v2.root, i5), focusable: `false`, color: l5, "aria-hidden": !d5 || void 0, role: d5 ? `img` : void 0, ref: t5, ..._5, ...p5, ...m5 && r5.props, ownerState: h5, children: [m5 ? r5.props.children : r5, d5 ? g(`title`, { children: d5 }) : null] });
});
mc.muiName = `SvgIcon`;
function hc(e5, n5) {
  function r5(t5, n7) {
    return g(mc, { "data-testid": void 0, ref: n7, ...t5, children: e5 });
  }
  return r5.muiName = mc.muiName, p(t(r5));
}
var gc = H, _c = la;
function el(e5, t5) {
  typeof e5 == `function` ? e5(t5) : e5 && (e5.current = t5);
}
var tl = te;
function nl(e5) {
  let { controlled: t5, default: n5, name: r5, state: i5 = `value` } = e5, { current: a5 } = _(t5 !== void 0), [o5, c5] = s(n5);
  return [a5 ? t5 : o5, m((e7) => {
    a5 || c5(e7);
  }, [])];
}
var rl = sa;
function il(e5, t5) {
  let n5 = e5.charCodeAt(2);
  return e5[0] === `o` && e5[1] === `n` && n5 >= 65 && n5 <= 90 && typeof t5 == `function`;
}
var al = {};
function ol(e5, t5) {
  let n5 = _(al);
  return n5.current === al && (n5.current = e5(t5)), n5;
}
function sl(e5) {
  let t5 = ol(() => /* @__PURE__ */ (function(e7) {
    let t7 = { current: e7, next: e7, effect: () => {
      t7.current = t7.next;
    } };
    return t7;
  })(e5)).current;
  return t5.next = e5, D(t5.effect), t5;
}
var cl = u.createContext(null);
function ll(e5) {
  if (e5 == null) return { appear: void 0, enter: void 0, exit: void 0 };
  if (typeof e5 == `number`) return { appear: e5, enter: e5, exit: e5 };
  let t5 = e5.enter, n5 = e5.exit;
  return { appear: e5.appear === void 0 ? t5 : e5.appear, enter: t5, exit: n5 };
}
function ul(e5) {
  if (e5.autoTimeout != null) return e5.autoTimeout;
  let t5 = ll(e5.timeout);
  return e5.currentStatus === `entering` ? e5.isAppearing ? t5.appear ?? t5.enter ?? null : t5.enter ?? null : t5.exit ?? null;
}
function dl(e5) {
  let { in: t5 = false, appear: n5 = false, enter: r5 = true, exit: i5 = true, mountOnEnter: o5 = false, unmountOnExit: c5 = false, timeout: l5, addEndListener: u5, reduceMotion: d5 = false, getAutoTimeout: f5, nodeRef: p5, onEnter: h5, onEntering: v2, onEntered: y2, onExit: b2, onExiting: x2, onExited: S2, children: C2, ...w2 } = e5, T2 = a(cl), E2 = T2 && !T2.isMounting ? r5 : n5, [O2, k2] = s(() => t5 ? E2 ? `exited` : `entered` : o5 || c5 ? `unmounted` : `exited`), A2 = _(O2);
  A2.current = O2, t5 && O2 === `unmounted` && (A2.current = `exited`, k2(`exited`));
  let j2 = _(t5 && E2), M2 = _(false), N2 = _(null), P2 = _(O2), F2 = _(false), I2 = _(d5), L2 = sl({ timeout: l5, addEndListener: u5, reduceMotion: d5, getAutoTimeout: f5, onEnter: h5, onEntering: v2, onEntered: y2, onExit: b2, onExiting: x2, onExited: S2, enter: r5, exit: i5, mountOnEnter: o5, unmountOnExit: c5, nodeRef: p5, parentGroup: T2 }), R2 = m(() => {
    N2.current !== null && (N2.current.cancel(), N2.current = null);
  }, []), ee2 = m((e7) => {
    let t7 = true, n7 = () => {
      t7 && (t7 = false, N2.current = null, e7());
    };
    return n7.cancel = () => {
      t7 = false;
    }, N2.current = n7, n7;
  }, []), te2 = m((e7, t7) => {
    var _a2, _b2;
    let n7, r7 = () => {
      n7 !== void 0 && (clearTimeout(n7), n7 = void 0);
    }, i7 = ee2(() => {
      r7(), A2.current = e7, k2(e7);
    }), a5 = i7.cancel;
    i7.cancel = () => {
      r7(), a5();
    };
    let o7 = L2.current.nodeRef.current, s5 = L2.current.addEndListener, c7 = L2.current.getAutoTimeout !== void 0, l7 = (_b2 = (_a2 = L2.current).getAutoTimeout) == null ? void 0 : _b2.call(_a2), u7 = ul({ currentStatus: t7, isAppearing: F2.current, timeout: L2.current.timeout, autoTimeout: l7 }), d7 = I2.current, f7 = u7 ?? (d7 && c7 ? 0 : null), p7 = (e9) => {
      n7 = setTimeout(i7, e9);
    };
    o7 ? s5 ? (f7 != null && p7(d7 ? 0 : f7), s5.length >= 2 ? s5(o7, i7) : s5(i7)) : p7(d7 ? 0 : u7 ?? 0) : p7(0);
  }, [ee2, L2]), ne2 = m((e7) => {
    var _a2;
    let t7 = L2.current, n7 = t7.parentGroup ? t7.parentGroup.isMounting : e7;
    F2.current = n7, !e7 && !t7.enter ? (A2.current = `entered`, k2(`entered`)) : (I2.current = t7.reduceMotion, (_a2 = t7.onEnter) == null ? void 0 : _a2.call(t7, n7), A2.current = `entering`, k2(`entering`));
  }, [L2]), z2 = m(() => {
    var _a2;
    let e7 = L2.current;
    e7.exit ? (I2.current = e7.reduceMotion, (_a2 = e7.onExit) == null ? void 0 : _a2.call(e7), A2.current = `exiting`, k2(`exiting`)) : (A2.current = `exited`, k2(`exited`));
  }, [L2]), B2 = m((e7, t7) => {
    if (R2(), t7 === `entering`) {
      let t9 = L2.current;
      if (t9.mountOnEnter || t9.unmountOnExit) {
        let e9 = t9.nodeRef.current;
        e9 && so(e9);
      }
      ne2(e7);
    } else z2();
  }, [R2, ne2, z2, L2]);
  return D(() => (M2.current = true, j2.current && (j2.current = false, B2(true, `entering`)), () => {
    M2.current = false, R2();
  }), [R2, B2]), D(() => {
    if (!M2.current) return;
    let e7 = A2.current;
    t5 ? e7 !== `entering` && e7 !== `entered` && B2(false, `entering`) : e7 === `entering` || e7 === `entered` ? B2(false, `exiting`) : e7 === `exited` && c5 && (A2.current = `unmounted`, k2(`unmounted`));
  }, [t5, O2, c5, B2]), D(() => {
    var _a2, _b2, _c2, _d2;
    if (O2 === `unmounted` || P2.current === `unmounted`) {
      P2.current = O2;
      return;
    }
    let e7 = P2.current !== O2;
    e7 && (P2.current = O2);
    let t7 = L2.current;
    O2 === `entering` ? (e7 && ((_a2 = t7.onEntering) == null ? void 0 : _a2.call(t7, F2.current)), N2.current === null && A2.current === O2 && te2(`entered`, `entering`)) : O2 === `exiting` ? (e7 && ((_b2 = t7.onExiting) == null ? void 0 : _b2.call(t7)), N2.current === null && A2.current === O2 && te2(`exited`, `exiting`)) : O2 === `entered` && e7 ? (_c2 = t7.onEntered) == null ? void 0 : _c2.call(t7, F2.current) : O2 === `exited` && e7 && ((_d2 = t7.onExited) == null ? void 0 : _d2.call(t7));
  }, [L2, te2, O2]), O2 === `unmounted` ? null : g(cl.Provider, { value: null, children: C2(O2, w2) });
}
var fl = `(prefers-reduced-motion: reduce)`, pl = 0, ml = `0ms`, hl = () => {
}, gl = () => false, _l = () => true, eu = () => hl, tu = { ...v }.useSyncExternalStore, nu = tu === void 0 ? function(e5) {
  let [t5, n5] = s(() => ({ enabled: e5, matches: e5 ? null : false })), r5 = t5.matches;
  return t5.enabled !== e5 && (r5 = null, e5 || (r5 = false)), D(() => {
    let r7 = (t7) => {
      n5((n7) => n7.enabled === e5 && n7.matches === t7 ? n7 : { enabled: e5, matches: t7 });
    };
    if (!e5) {
      t5.enabled && r7(false);
      return;
    }
    if (typeof window > `u` || typeof window.matchMedia != `function`) {
      r7(false);
      return;
    }
    let i5 = window.matchMedia(fl), a5 = () => {
      r7(i5.matches);
    };
    return a5(), i5.addEventListener(`change`, a5), () => {
      i5.removeEventListener(`change`, a5);
    };
  }, [e5, t5.enabled]), r5;
} : function(e5) {
  let t5 = e5 ? _l : gl, [n5, r5] = c(() => {
    if (!e5 || typeof window > `u` || typeof window.matchMedia != `function`) return [gl, eu];
    let t7 = window.matchMedia(fl);
    return [() => t7.matches, (e7) => (t7.addEventListener(`change`, e7), () => {
      t7.removeEventListener(`change`, e7);
    })];
  }, [e5]);
  return tu(r5, n5, t5);
};
function ru(e5, t5) {
  let n5 = nu(!t5 && e5 === `system`), r5 = !t5 && (e5 === `always` || e5 === `system` && n5 !== false);
  return c(() => ({ shouldReduceMotion: r5, getTransitionTiming(e7) {
    return r5 ? { duration: pl, delay: ml } : e7;
  } }), [r5]);
}
function iu(e5, t5, n5) {
  return e5 === void 0 || aa(e5) ? t5 : { ...t5, ownerState: { ...t5.ownerState, ...n5 } };
}
function au(e5, t5, n5) {
  return typeof e5 == `function` ? e5(t5, n5) : e5;
}
function ou(e5) {
  if (e5 === void 0) return {};
  let t5 = {}, n5 = Object.keys(e5);
  for (let r5 = 0; r5 < n5.length; r5 += 1) {
    let i5 = n5[r5];
    il(i5, e5[i5]) && (t5[i5] = e5[i5]);
  }
  return t5;
}
function su(e5) {
  if (e5 === void 0) return {};
  let t5 = {}, n5 = Object.keys(e5);
  for (let r5 = 0; r5 < n5.length; r5 += 1) {
    let i5 = n5[r5];
    il(i5, e5[i5]) || (t5[i5] = e5[i5]);
  }
  return t5;
}
function cu(e5) {
  let { getSlotProps: t5, additionalProps: n5, externalSlotProps: r5, externalForwardedProps: i5, className: a5 } = e5;
  if (!t5) {
    let e7 = G(n5 == null ? void 0 : n5.className, a5, i5 == null ? void 0 : i5.className, r5 == null ? void 0 : r5.className), t7 = { ...n5, ...i5, ...r5 };
    if (e7.length > 0 && (t7.className = e7), (n5 == null ? void 0 : n5.style) || (i5 == null ? void 0 : i5.style) || (r5 == null ? void 0 : r5.style)) {
      let e9 = { ...n5 == null ? void 0 : n5.style, ...i5 == null ? void 0 : i5.style, ...r5 == null ? void 0 : r5.style };
      Object.keys(e9).length > 0 && (t7.style = e9);
    }
    return { props: t7, internalRef: void 0 };
  }
  let o5 = ou({ ...i5, ...r5 }), s5 = su(r5), c5 = su(i5), l5 = t5(o5), u5 = G(l5 == null ? void 0 : l5.className, n5 == null ? void 0 : n5.className, a5, i5 == null ? void 0 : i5.className, r5 == null ? void 0 : r5.className), d5 = { ...l5, ...n5, ...c5, ...s5 };
  if (u5.length > 0 && (d5.className = u5), (l5 == null ? void 0 : l5.style) || (n5 == null ? void 0 : n5.style) || (i5 == null ? void 0 : i5.style) || (r5 == null ? void 0 : r5.style)) {
    let e7 = { ...l5 == null ? void 0 : l5.style, ...n5 == null ? void 0 : n5.style, ...i5 == null ? void 0 : i5.style, ...r5 == null ? void 0 : r5.style };
    Object.keys(e7).length > 0 && (d5.style = e7);
  }
  return { props: d5, internalRef: l5.ref };
}
function lu(e5, t5) {
  let { className: n5, elementType: r5, ownerState: i5, externalForwardedProps: a5, internalForwardedProps: o5, shouldForwardComponentProp: s5 = false, ...c5 } = t5, { component: l5, slots: u5 = { [e5]: void 0 }, slotProps: d5 = { [e5]: void 0 }, ...f5 } = a5, p5 = u5[e5] || r5, m5 = au(d5[e5], i5), { props: { component: h5, ...g5 }, internalRef: _5 } = cu({ className: n5, ...c5, externalForwardedProps: e5 === `root` ? f5 : void 0, externalSlotProps: m5 }), v2 = oa(_5, m5 == null ? void 0 : m5.ref, t5.ref), y2 = e5 === `root` ? h5 || l5 : h5;
  return [p5, iu(p5, { ...e5 === `root` && !l5 && !u5[e5] && o5, ...e5 !== `root` && !u5[e5] && o5, ...g5, ...y2 && !s5 && { as: y2 }, ...y2 && s5 && { component: y2 }, ref: v2 }, i5)];
}
function uu(e5) {
  return L(`MuiPaper`, e5);
}
var du = F(`MuiPaper`, `root.rounded.outlined.elevation.elevation0.elevation1.elevation2.elevation3.elevation4.elevation5.elevation6.elevation7.elevation8.elevation9.elevation10.elevation11.elevation12.elevation13.elevation14.elevation15.elevation16.elevation17.elevation18.elevation19.elevation20.elevation21.elevation22.elevation23.elevation24`.split(`.`)), fu = (e5) => {
  let { square: t5, elevation: n5, variant: r5, classes: i5 } = e5, a5 = { root: [`root`, r5, !t5 && `rounded`, r5 === `elevation` && `elevation${n5}`] };
  return W(a5, uu, i5);
}, pu = J(`div`, { name: `MuiPaper`, slot: `Root`, overridesResolver: (e5, t5) => {
  let { ownerState: n5 } = e5;
  return [t5.root, t5[n5.variant], !n5.square && t5.rounded, n5.variant === `elevation` && t5[`elevation${n5.elevation}`]];
} })(Y(({ theme: e5 }) => ({ backgroundColor: (e5.vars || e5).palette.background.paper, color: (e5.vars || e5).palette.text.primary, ...rs(e5, `box-shadow`), variants: [{ props: ({ ownerState: e7 }) => !e7.square, style: { borderRadius: (e5.vars || e5).shape.borderRadius } }, { props: { variant: `outlined` }, style: { border: `1px solid ${(e5.vars || e5).palette.divider}` } }, { props: { variant: `elevation` }, style: { boxShadow: `var(--Paper-shadow)`, backgroundImage: `var(--Paper-overlay)` } }] }))), mu = t(function(e5, t5) {
  var _a2;
  let n5 = X({ props: e5, name: `MuiPaper` }), r5 = ma(), { className: i5, component: a5 = `div`, elevation: o5 = 1, square: s5 = false, variant: c5 = `elevation`, ...l5 } = n5, u5 = { ...n5, component: a5, elevation: o5, square: s5, variant: c5 }, d5 = fu(u5);
  return g(pu, { as: a5, ownerState: u5, className: G(d5.root, i5), ref: t5, ...l5, style: { ...c5 === `elevation` && { "--Paper-shadow": (r5.vars || r5).shadows[o5], ...r5.vars && { "--Paper-overlay": (_a2 = r5.vars.overlays) == null ? void 0 : _a2[o5] }, ...!r5.vars && r5.palette.mode === `dark` && { "--Paper-overlay": `linear-gradient(${j(`#fff`, oi(o5))}, ${j(`#fff`, oi(o5))})` } }, ...l5.style } });
});
function hu(e5) {
  try {
    return e5.matches(`:focus-visible`);
  } catch {
  }
  return false;
}
function gu(e5) {
  let { focusableWhenDisabled: t5, disabled: n5, composite: r5 = false, tabIndex: i5 = 0, isNativeButton: a5 } = e5, o5 = r5 && t5 !== false, s5 = r5 && t5 === false;
  return c(() => {
    let e7 = { onKeyDown(e9) {
      n5 && t5 && e9.key !== `Tab` && e9.preventDefault();
    } };
    return r5 || (e7.tabIndex = i5, !a5 && n5 && (e7.tabIndex = t5 ? i5 : -1)), (a5 && (t5 || o5) || !a5 && n5) && (e7[`aria-disabled`] = n5), a5 && (!t5 || s5) && (e7.disabled = n5), e7;
  }, [r5, n5, t5, o5, s5, a5, i5]);
}
var _u = {};
function ed(e5) {
  let { nativeButton: t5, nativeButtonProp: n5, internalNativeButton: r5 = t5, allowInferredHostMismatch: i5 = false, disabled: a5, type: o5, hasFormAction: s5 = false, tabIndex: l5 = 0, focusableWhenDisabled: u5, stopEventPropagation: d5 = false, onBeforeKeyDown: f5, onBeforeKeyUp: p5 } = e5, h5 = _(null), g5 = u5 === true, v2 = gu({ focusableWhenDisabled: g5, disabled: a5, isNativeButton: t5, tabIndex: l5 }), y2 = m(() => {
    let e7 = h5.current;
    return e7 == null ? t5 : e7.tagName === `BUTTON` || !!(e7.tagName === `A` && e7.href);
  }, [t5]), b2 = c(() => {
    let e7 = g5 ? {} : { tabIndex: a5 ? -1 : l5 };
    return t5 ? (e7.type = o5 === void 0 && !s5 ? `button` : o5, g5 || (e7.disabled = a5)) : (e7.role = `button`, !g5 && a5 && (e7[`aria-disabled`] = a5)), g5 ? { ...e7, ...v2 } : e7;
  }, [a5, g5, v2, s5, t5, l5, o5]);
  return { getButtonProps: m((e7 = _u) => {
    let { onClick: t7, onKeyDown: n7, onKeyUp: r7, ...i7 } = e7, o7 = (e9) => {
      d5 && e9.stopPropagation(), a5 ? e9.preventDefault() : t7 == null ? void 0 : t7(e9);
    }, s7 = (e9) => {
      g5 && v2.onKeyDown(e9), a5 || (f5 == null ? void 0 : f5(e9), n7 == null ? void 0 : n7(e9), e9.defaultMuiPrevented || e9.target !== e9.currentTarget || y2() || (e9.key === ` ` ? e9.preventDefault() : e9.key === `Enter` && (e9.preventDefault(), e9.currentTarget.click())));
    }, c5 = (e9) => {
      a5 || (p5 == null ? void 0 : p5(e9), r7 == null ? void 0 : r7(e9), e9.defaultMuiPrevented || e9.target !== e9.currentTarget || y2() || e9.key !== ` ` || e9.defaultPrevented || e9.currentTarget.click());
    };
    return { ...b2, ...i7, onClick: o7, onKeyDown: s7, onKeyUp: c5 };
  }, [b2, a5, g5, v2, y2, f5, p5, d5]), rootRef: h5 };
}
var td = class e2 {
  ref = { current: null };
  shouldMount = false;
  mounted = null;
  didMount = false;
  setShouldMount = null;
  static create() {
    return new e2();
  }
  static use() {
    let t5 = ol(e2.create).current, [n5, r5] = s(false);
    return t5.shouldMount = n5, t5.setShouldMount = r5, f(t5.mountEffect, [n5]), t5;
  }
  mount() {
    return this.mounted || (this.mounted = nd(), this.shouldMount = true, this.setShouldMount(this.shouldMount)), this.mounted;
  }
  mountEffect = () => {
    this.shouldMount && !this.didMount && (this.ref.current !== null && (this.didMount = true), this.mounted.resolve());
  };
  start(...e5) {
    this.mount().then(() => {
      var _a2;
      return (_a2 = this.ref.current) == null ? void 0 : _a2.start(...e5);
    });
  }
  stop(...e5) {
    this.mount().then(() => {
      var _a2;
      return (_a2 = this.ref.current) == null ? void 0 : _a2.stop(...e5);
    });
  }
  pulsate(...e5) {
    this.mount().then(() => {
      var _a2;
      return (_a2 = this.ref.current) == null ? void 0 : _a2.pulsate(...e5);
    });
  }
};
function nd() {
  let e5, t5, n5 = new Promise((n7, r5) => {
    e5 = n7, t5 = r5;
  });
  return n5.resolve = e5, n5.reject = t5, n5;
}
var rd = [];
function id(e5) {
  f(e5, rd);
}
var ad = class e3 {
  static create() {
    return new e3();
  }
  currentId = null;
  start(e5, t5) {
    this.clear(), this.currentId = setTimeout(() => {
      this.currentId = null, t5();
    }, e5);
  }
  clear = () => {
    this.currentId !== null && (clearTimeout(this.currentId), this.currentId = null);
  };
  disposeEffect = () => this.clear;
};
function od() {
  let e5 = ol(ad.create).current;
  return id(e5.disposeEffect), e5;
}
function sd(e5) {
  return L(`MuiTouchRipple`, e5);
}
var Q = F(`MuiTouchRipple`, [`root`, `ripple`, `rippleVisible`, `ripplePulsate`, `child`, `childLeaving`, `childPulsate`]), cd = 550, ld = {}, ud = [], dd = () => {
};
function fd(e5, t5) {
  let n5 = new Set(t5), r5 = /* @__PURE__ */ new Map(), i5 = [];
  for (let t7 of e5) n5.has(t7) ? i5.length > 0 && (r5.set(t7, i5), i5 = []) : i5.push(t7);
  let a5 = [];
  for (let e7 of t5) {
    let t7 = r5.get(e7);
    t7 && a5.push(...t7), a5.push(e7);
  }
  return a5.push(...i5), a5;
}
function pd({ event: e5, element: t5, center: n5 }) {
  let r5 = t5 ? t5.getBoundingClientRect() : { width: 0, height: 0, left: 0, top: 0 }, i5, a5, o5;
  if (n5 || e5 === void 0 || e5.clientX === 0 && e5.clientY === 0 || !e5.clientX && !e5.touches) i5 = Math.round(r5.width / 2), a5 = Math.round(r5.height / 2);
  else {
    let { clientX: t7, clientY: n7 } = e5.touches && e5.touches.length > 0 ? e5.touches[0] : e5;
    i5 = Math.round(t7 - r5.left), a5 = Math.round(n7 - r5.top);
  }
  if (n5) (o5 = Math.sqrt((2 * r5.width ** 2 + r5.height ** 2) / 3)) % 2 == 0 && (o5 += 1);
  else {
    let e7 = Math.max(Math.abs((t5 ? t5.clientWidth : 0) - i5), i5) * 2 + 2, n7 = Math.max(Math.abs((t5 ? t5.clientHeight : 0) - a5), a5) * 2 + 2;
    o5 = Math.sqrt(e7 ** 2 + n7 ** 2);
  }
  return { rippleX: i5, rippleY: a5, rippleSize: o5 };
}
var md = x`
  0% {
    transform: scale(0);
    opacity: 0.1;
  }

  100% {
    transform: scale(1);
    opacity: 0.3;
  }
`, hd = x`
  0% {
    opacity: 1;
  }

  100% {
    opacity: 0;
  }
`, gd = x`
  0% {
    transform: scale(1);
  }

  50% {
    transform: scale(0.92);
  }

  100% {
    transform: scale(1);
  }
`;
function _d(t5) {
  if (t5.motion.reducedMotion === `always`) return null;
  let n5 = e`
    &.${Q.rippleVisible} {
      animation-name: ${md};
      animation-duration: ${cd}ms;
      animation-timing-function: ${t5.transitions.easing.easeInOut};
    }

    &.${Q.ripplePulsate} {
      animation-duration: ${t5.transitions.duration.shorter}ms;
    }

    & .${Q.childLeaving} {
      animation-name: ${hd};
      animation-duration: ${cd}ms;
      animation-timing-function: ${t5.transitions.easing.easeInOut};
    }

    & .${Q.childPulsate} {
      animation-name: ${gd};
      animation-duration: 2500ms;
      animation-timing-function: ${t5.transitions.easing.easeInOut};
      animation-iteration-count: infinite;
      animation-delay: 200ms;
    }
  `;
  return t5.motion.reducedMotion === `system` ? e`
      @media (prefers-reduced-motion: no-preference) {
        ${n5}
      }
    ` : n5;
}
var ef = J(`span`, { name: `MuiTouchRipple`, slot: `Root` })({ overflow: `hidden`, pointerEvents: `none`, position: `absolute`, zIndex: 0, top: 0, right: 0, bottom: 0, left: 0, borderRadius: `inherit` }), tf = J(function(e5) {
  let { className: t5, classes: n5, pulsate: r5 = false, rippleX: i5, rippleY: a5, rippleSize: o5, in: c5, onExited: l5, timeout: u5 } = e5, [d5, p5] = s(false), m5 = od(), h5 = _(false), v2 = _(l5);
  v2.current = l5;
  let y2 = l5 != null, b2 = G(t5, n5.ripple, n5.rippleVisible, r5 && n5.ripplePulsate), x2 = { width: o5, height: o5, top: -(o5 / 2) + a5, left: -(o5 / 2) + i5 }, S2 = G(n5.child, d5 && n5.childLeaving, r5 && n5.childPulsate);
  return !c5 && !d5 && p5(true), f(() => {
    !c5 && y2 ? h5.current || (h5.current = true, m5.start(u5, () => {
      var _a2;
      h5.current = false, (_a2 = v2.current) == null ? void 0 : _a2.call(v2);
    })) : (h5.current = false, m5.clear());
  }, [m5, y2, c5, u5]), g(`span`, { className: b2, style: x2, children: g(`span`, { className: S2 }) });
}, { name: `MuiTouchRipple`, slot: `Ripple` })`
  opacity: 0;
  position: absolute;

  &.${Q.rippleVisible} {
    opacity: 0.3;
    transform: scale(1);
  }

  /*
   * Order matters: 'child', 'childLeaving' and 'childPulsate' apply to the same
   * element with equal specificity, so the later rule wins. 'child' must come
   * before 'childLeaving' so the leaving 'opacity: 0' takes precedence. A focus
   * (pulsate) ripple keeps 'pulsateKeyframe' (no opacity animation) on exit, so
   * it relies on this static 'opacity: 0' to disappear on blur instead of
   * lingering until removal.
   */
  & .${Q.child} {
    opacity: 1;
    display: block;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background-color: currentColor;
  }

  & .${Q.childLeaving} {
    opacity: 0;
  }

  & .${Q.childPulsate} {
    position: absolute;
    /* @noflip */
    left: 0px;
    top: 0;
  }

  ${({ theme: e5 }) => _d(e5)}
`, nf = t(function(e5, t5) {
  let n5 = X({ props: e5, name: `MuiTouchRipple` }), r5 = ru(ma().motion.reducedMotion, false), { center: i5 = false, classes: a5 = ld, className: o5, ...c5 } = n5, [l5, u5] = s({ items: ud, order: ud }), d5 = l5.items, p5 = _(0), m5 = _(null), h5 = _(false);
  id(() => (h5.current = true, () => {
    h5.current = false;
  })), f(() => {
    m5.current && (m5.current = (m5.current(), null));
  }, [d5]);
  let v2 = _(false), y2 = od(), b2 = _(null), x2 = _(null), S2 = rl((e7) => {
    h5.current && u5((t7) => {
      let n7 = t7.items.filter((t9) => t9.key !== e7);
      return { items: n7, order: fd(t7.order.filter((t9) => t9 !== e7), n7.filter((e9) => !e9.exiting).map((e9) => e9.key)) };
    });
  }), C2 = rl((e7) => {
    let { pulsate: t7, rippleX: n7, rippleY: r7, rippleSize: i7, cb: a7 } = e7, o7 = p5.current;
    p5.current += 1, u5((e9) => {
      let a9 = [...e9.items, { key: o7, pulsate: t7, rippleX: n7, rippleY: r7, rippleSize: i7, exiting: false }];
      return { items: a9, order: fd(e9.order, a9.filter((e10) => !e10.exiting).map((e10) => e10.key)) };
    }), m5.current = a7;
  }), w2 = rl((e7 = ld, t7 = ld, n7 = dd) => {
    let { pulsate: r7 = false, center: a7 = i5 || t7.pulsate, fakeElement: o7 = false } = t7;
    if ((e7 == null ? void 0 : e7.type) === `mousedown` && v2.current) {
      v2.current = false;
      return;
    }
    (e7 == null ? void 0 : e7.type) === `touchstart` && (v2.current = true);
    let { rippleX: s5, rippleY: c7, rippleSize: l7 } = pd({ event: e7, element: o7 ? null : x2.current, center: a7 });
    (e7 == null ? void 0 : e7.touches) ? b2.current === null && (b2.current = () => {
      C2({ pulsate: r7, rippleX: s5, rippleY: c7, rippleSize: l7, cb: n7 });
    }, y2.start(80, () => {
      b2.current && (b2.current = (b2.current(), null));
    })) : C2({ pulsate: r7, rippleX: s5, rippleY: c7, rippleSize: l7, cb: n7 });
  }), E2 = rl(() => {
    w2(ld, { pulsate: true });
  }), D2 = rl((e7, t7) => {
    y2.clear(), (e7 == null ? void 0 : e7.type) === `touchend` && b2.current ? (b2.current(), b2.current = null, y2.start(0, () => {
      D2(e7, t7);
    })) : (b2.current = null, u5((e9) => {
      let t9 = e9.items.findIndex((e10) => !e10.exiting);
      if (t9 === -1) return e9;
      let n7 = e9.items.slice();
      return n7[t9] = { ...n7[t9], exiting: true }, { items: n7, order: fd(e9.order, n7.filter((e10) => !e10.exiting).map((e10) => e10.key)) };
    }), m5.current = t7);
  });
  T(t5, () => ({ pulsate: E2, start: w2, stop: D2 }), [E2, w2, D2]);
  let O2 = new Map(d5.map((e7) => [e7.key, e7])), k2 = l5.order.map((e7) => O2.get(e7)).filter(Boolean);
  return g(ef, { className: G(Q.root, a5.root, o5), ref: x2, ...c5, children: k2.map((e7) => g(tf, { classes: { ripple: G(a5.ripple, Q.ripple), rippleVisible: G(a5.rippleVisible, Q.rippleVisible), ripplePulsate: G(a5.ripplePulsate, Q.ripplePulsate), child: G(a5.child, Q.child), childLeaving: G(a5.childLeaving, Q.childLeaving), childPulsate: G(a5.childPulsate, Q.childPulsate) }, timeout: r5.shouldReduceMotion ? 0 : cd, pulsate: e7.pulsate, rippleX: e7.rippleX, rippleY: e7.rippleY, rippleSize: e7.rippleSize, in: !e7.exiting, onExited: () => S2(e7.key) }, e7.key)) });
}), rf = (e5) => {
  let { disabled: t5, focusVisible: n5, focusVisibleClassName: r5, suppressFocusVisible: i5, classes: a5 } = e5, o5 = W({ root: [`root`, t5 && `disabled`, n5 && !i5 && `focusVisible`] }, fs, a5);
  return n5 && !i5 && r5 && (o5.root += ` ${r5}`), o5;
}, af = J(`button`, { name: `MuiButtonBase`, slot: `Root` })(Y(({ theme: e5 }) => ({ display: `inline-flex`, alignItems: `center`, justifyContent: `center`, position: `relative`, boxSizing: `border-box`, WebkitTapHighlightColor: `transparent`, backgroundColor: `transparent`, outline: 0, border: 0, margin: 0, borderRadius: 0, padding: 0, cursor: `pointer`, userSelect: `none`, verticalAlign: `middle`, MozAppearance: `none`, WebkitAppearance: `none`, textDecoration: `none`, color: `inherit`, "&::-moz-focus-inner": { borderStyle: `none` }, [`&.${ps.disabled}`]: { pointerEvents: `none`, cursor: `default` }, "@media print": { colorAdjust: `exact` }, variants: [{ props: { internalDisabledThemeFocusVisible: false }, style: e5.focusVisible && { [`&.${ps.focusVisible}`]: e5.focusVisible } }] }))), of = t(function(e5, t5) {
  let n5 = X({ props: e5, name: `MuiButtonBase` }), { action: r5, centerRipple: i5 = false, children: a5, className: c5, component: l5 = `button`, disabled: u5 = false, disableRipple: d5 = false, disableTouchRipple: p5 = false, focusRipple: m5 = false, focusVisibleClassName: h5, focusableWhenDisabled: _5, suppressFocusVisible: v2 = false, internalNativeButton: y2, internalDisabledThemeFocusVisible: b2 = false, LinkComponent: x2 = `a`, nativeButton: S2, onBlur: C2, onClick: w2, onContextMenu: E2, onDragLeave: D2, onFocus: O2, onFocusVisible: k2, onKeyDown: A2, onKeyUp: j2, onMouseDown: M2, onMouseLeave: N2, onMouseUp: P2, onTouchEnd: F2, onTouchMove: I2, onTouchStart: L2, tabIndex: R2 = 0, TouchRippleProps: ee2, touchRippleRef: te2, type: ne2, ...z2 } = n5, B2 = !!(z2.href || z2.to), re2 = !!z2.formAction, V2 = l5;
  V2 === `button` && B2 && (V2 = x2);
  let ie2 = typeof V2 == `string` ? V2 === `button` : y2 ?? false, ae2 = S2 ?? ie2, H2 = td.use(), U2 = _a(H2.ref, te2), [oe2, se2] = s(false);
  (u5 || v2) && oe2 && se2(false);
  let W2 = rl((e7) => {
    m5 && !e7.repeat && oe2 && e7.key === ` ` && H2.stop(e7, () => {
      H2.start(e7);
    });
  }), ce2 = rl((e7) => {
    m5 && e7.key === ` ` && oe2 && !e7.defaultPrevented && H2.stop(e7, () => {
      H2.pulsate(e7);
    });
  }), { getButtonProps: le2, rootRef: ue2 } = ed({ nativeButton: ae2, nativeButtonProp: S2, internalNativeButton: ie2, allowInferredHostMismatch: B2 || typeof V2 == `string`, disabled: u5, type: ne2, hasFormAction: re2, tabIndex: R2, onBeforeKeyDown: W2, onBeforeKeyUp: ce2 }), { onClick: de2, onKeyDown: fe2, onKeyUp: pe2, ...me2 } = le2({ onClick: w2, onKeyDown: A2, onKeyUp: j2 });
  T(r5, () => ({ focusVisible: () => {
    se2(true), ue2.current.focus();
  } }), [ue2]);
  let he2 = H2.shouldMount && !d5 && !u5;
  f(() => {
    oe2 && m5 && !d5 && H2.pulsate();
  }, [d5, m5, oe2, H2]);
  let ge2 = sf(H2, `start`, M2, p5), _e2 = sf(H2, `stop`, E2, p5), et2 = sf(H2, `stop`, D2, p5), tt2 = sf(H2, `stop`, P2, p5), nt2 = sf(H2, `stop`, (e7) => {
    oe2 && e7.preventDefault(), N2 && N2(e7);
  }, p5), rt2 = sf(H2, `start`, L2, p5), it2 = sf(H2, `stop`, F2, p5), at2 = sf(H2, `stop`, I2, p5), ot2 = sf(H2, `stop`, (e7) => {
    hu(e7.target) || se2(false), C2 && C2(e7);
  }, false), st2 = rl((e7) => {
    ue2.current || (ue2.current = e7.currentTarget), !v2 && hu(e7.target) && (se2(true), k2 && k2(e7)), O2 && O2(e7);
  }), ct2 = {};
  B2 && (ct2.tabIndex = u5 ? -1 : R2, u5 && (ct2[`aria-disabled`] = u5), ct2.type = ne2);
  let lt2 = _a(t5, ue2), ut2 = { ...n5, centerRipple: i5, component: l5, disabled: u5, disableRipple: d5, disableTouchRipple: p5, focusRipple: m5, suppressFocusVisible: v2, tabIndex: R2, focusVisible: oe2, internalDisabledThemeFocusVisible: b2 }, dt2 = rf(ut2);
  return o(af, { as: V2, className: G(dt2.root, c5), ownerState: ut2, onBlur: ot2, onClick: de2, onContextMenu: _e2, onFocus: st2, onKeyDown: fe2, onKeyUp: pe2, onMouseDown: ge2, onMouseLeave: nt2, onMouseUp: tt2, onDragLeave: et2, onTouchEnd: it2, onTouchMove: at2, onTouchStart: rt2, ref: lt2, ...B2 ? ct2 : me2, ...z2, children: [a5, he2 ? g(nf, { ref: U2, center: i5, ...ee2 }) : null] });
});
function sf(e5, t5, n5, r5 = false) {
  return rl((i5) => (n5 && n5(i5), r5 || e5[t5](i5), true));
}
function cf(e5, t5 = []) {
  if (!(function(e7) {
    return typeof e7.main == `string`;
  })(e5)) return false;
  for (let n5 of t5) if (!e5.hasOwnProperty(n5) || typeof e5[n5] != `string`) return false;
  return true;
}
function lf(e5 = []) {
  return ([, t5]) => t5 && cf(t5, e5);
}
function uf(e5) {
  return L(`MuiCircularProgress`, e5);
}
var df = F(`MuiCircularProgress`, [`root`, `determinate`, `indeterminate`, `colorPrimary`, `colorSecondary`, `svg`, `track`, `circle`, `circleDisableShrink`]), ff = 44, pf = x`
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
`, mf = x`
  0% {
    stroke-dasharray: 1px, 200px;
    stroke-dashoffset: 0;
  }

  50% {
    stroke-dasharray: 100px, 200px;
    stroke-dashoffset: -15px;
  }

  100% {
    stroke-dasharray: 1px, 200px;
    stroke-dashoffset: -126px;
  }
`, hf = typeof pf == `string` ? null : e`
        animation: ${pf} 1.4s linear infinite;
      `, gf = typeof mf == `string` ? null : e`
        animation: ${mf} 1.4s ease-in-out infinite;
      `, _f = (e5) => {
  let { classes: t5, variant: n5, color: r5, disableShrink: i5 } = e5, a5 = { root: [`root`, n5, `color${Z(r5)}`], svg: [`svg`], track: [`track`], circle: [`circle`, i5 && `circleDisableShrink`] };
  return W(a5, uf, t5);
}, ep = J(`span`, { name: `MuiCircularProgress`, slot: `Root`, overridesResolver: (e5, t5) => {
  let { ownerState: n5 } = e5;
  return [t5.root, t5[n5.variant], t5[`color${Z(n5.color)}`]];
} })(Y(({ theme: e5 }) => {
  let t5 = ns(e5, { animation: `none` });
  return { display: `inline-block`, variants: [{ props: { variant: `determinate` }, style: { ...rs(e5, `transform`) } }, { props: { variant: `indeterminate` }, style: hf || { animation: `${pf} 1.4s linear infinite` } }, ...t5 ? [{ props: { variant: `indeterminate` }, style: t5 }] : [], ...Object.entries(e5.palette).filter(lf()).map(([t7]) => ({ props: { color: t7 }, style: { color: (e5.vars || e5).palette[t7].main } }))] };
})), tp = J(`svg`, { name: `MuiCircularProgress`, slot: `Svg` })({ display: `block` }), np = J(`circle`, { name: `MuiCircularProgress`, slot: `Circle`, overridesResolver: (e5, t5) => {
  let { ownerState: n5 } = e5;
  return [t5.circle, n5.disableShrink && t5.circleDisableShrink];
} })(Y(({ theme: e5 }) => {
  let t5 = ns(e5, { animation: `none` });
  return { stroke: `currentColor`, variants: [{ props: { variant: `determinate` }, style: { ...rs(e5, `stroke-dashoffset`) } }, { props: { variant: `indeterminate` }, style: { strokeDasharray: `80px, 200px`, strokeDashoffset: 0 } }, { props: ({ ownerState: e7 }) => e7.variant === `indeterminate` && !e7.disableShrink, style: gf || { animation: `${mf} 1.4s ease-in-out infinite` } }, ...t5 ? [{ props: ({ ownerState: e7 }) => e7.variant === `indeterminate` && !e7.disableShrink, style: t5 }] : []] };
})), rp = J(`circle`, { name: `MuiCircularProgress`, slot: `Track` })(Y(({ theme: e5 }) => ({ stroke: `currentColor`, opacity: (e5.vars || e5).palette.action.activatedOpacity }))), ip = t(function(e5, t5) {
  let n5 = X({ props: e5, name: `MuiCircularProgress` }), { className: r5, color: i5 = `primary`, disableShrink: a5 = false, enableTrackSlot: s5 = false, min: c5, max: l5, size: u5 = 40, style: d5, thickness: f5 = 3.6, value: p5 = n5.min ?? 0, variant: m5 = `indeterminate`, ...h5 } = n5, _5 = c5 ?? 0, v2 = l5 ?? 100, y2 = { ...n5, color: i5, disableShrink: a5, size: u5, thickness: f5, value: p5, variant: m5, enableTrackSlot: s5 }, b2 = _f(y2), x2 = {}, S2 = {}, C2 = {};
  if (m5 === `determinate`) {
    let e7 = 2 * Math.PI * ((ff - f5) / 2), t7 = v2 - _5;
    x2.strokeDasharray = e7.toFixed(3), x2.strokeDashoffset = t7 > 0 ? `${((v2 - p5) / t7 * e7).toFixed(3)}px` : `${e7.toFixed(3)}px`, S2.transform = `rotate(-90deg)`, C2[`aria-valuenow`] = p5, C2[`aria-valuemin`] = _5, C2[`aria-valuemax`] = v2;
  }
  return g(ep, { className: G(b2.root, r5), style: { width: u5, height: u5, ...S2, ...d5 }, ownerState: y2, ref: t5, role: `progressbar`, ...C2, ...h5, children: o(tp, { className: b2.svg, ownerState: y2, viewBox: `${ff / 2} ${ff / 2} ${ff} ${ff}`, children: [s5 ? g(rp, { className: b2.track, ownerState: y2, cx: ff, cy: ff, r: (ff - f5) / 2, fill: `none`, strokeWidth: f5, "aria-hidden": `true` }) : null, g(np, { className: b2.circle, style: x2, ownerState: y2, cx: ff, cy: ff, r: (ff - f5) / 2, fill: `none`, strokeWidth: f5 })] }) });
});
function ap(e5) {
  return L(`MuiIconButton`, e5);
}
var op = F(`MuiIconButton`, [`root`, `disabled`, `colorInherit`, `colorPrimary`, `colorSecondary`, `colorError`, `colorInfo`, `colorSuccess`, `colorWarning`, `edgeStart`, `edgeEnd`, `sizeSmall`, `sizeMedium`, `sizeLarge`, `loading`, `loadingIndicator`, `loadingWrapper`]), sp = (e5) => {
  let { classes: t5, disabled: n5, color: r5, edge: i5, size: a5, loading: o5 } = e5, s5 = { root: [`root`, o5 && `loading`, n5 && `disabled`, r5 !== "default" && `color${Z(r5)}`, i5 && `edge${Z(i5)}`, `size${Z(a5)}`], loadingIndicator: [`loadingIndicator`], loadingWrapper: [`loadingWrapper`] };
  return W(s5, ap, t5);
}, cp = J(of, { name: `MuiIconButton`, slot: `Root`, overridesResolver: (e5, t5) => {
  let { ownerState: n5 } = e5;
  return [t5.root, n5.loading && t5.loading, n5.color !== "default" && t5[`color${Z(n5.color)}`], n5.edge && t5[`edge${Z(n5.edge)}`], t5[`size${Z(n5.size)}`]];
} })(Y(({ theme: e5 }) => ({ textAlign: `center`, flex: `0 0 auto`, fontSize: e5.typography.pxToRem(24), padding: 8, borderRadius: `50%`, color: (e5.vars || e5).palette.action.active, ...rs(e5, `background-color`, { duration: e5.transitions.duration.shortest }), variants: [{ props: (e7) => !e7.disableRipple, style: { "--IconButton-hoverBg": e5.alpha((e5.vars || e5).palette.action.active, (e5.vars || e5).palette.action.hoverOpacity), "&:hover": { backgroundColor: `var(--IconButton-hoverBg)`, "@media (hover: none)": { backgroundColor: `transparent` } } } }, { props: { edge: `start` }, style: { marginLeft: -12 } }, { props: { edge: `start`, size: `small` }, style: { marginLeft: -3 } }, { props: { edge: `end` }, style: { marginRight: -12 } }, { props: { edge: `end`, size: `small` }, style: { marginRight: -3 } }] })), Y(({ theme: e5 }) => ({ variants: [{ props: { color: `inherit` }, style: { color: `inherit` } }, ...Object.entries(e5.palette).filter(lf()).map(([t5]) => ({ props: { color: t5 }, style: { color: (e5.vars || e5).palette[t5].main, "--IconButton-hoverBg": e5.alpha((e5.vars || e5).palette[t5].main, (e5.vars || e5).palette.action.hoverOpacity) } })), { props: { size: `small` }, style: { padding: 5, fontSize: e5.typography.pxToRem(18) } }, { props: { size: `large` }, style: { padding: 12, fontSize: e5.typography.pxToRem(28) } }], [`&.${op.disabled}`]: { backgroundColor: `transparent`, color: (e5.vars || e5).palette.action.disabled }, [`&.${op.loading}`]: { color: `transparent` } }))), lp = J(`span`, { name: `MuiIconButton`, slot: `LoadingIndicator` })(({ theme: e5 }) => ({ display: `none`, position: `absolute`, visibility: `visible`, top: `50%`, left: `50%`, transform: `translate(-50%, -50%)`, color: (e5.vars || e5).palette.action.disabled, variants: [{ props: { loading: true }, style: { display: `flex` } }] })), up = t(function(e5, t5) {
  let n5 = X({ props: e5, name: `MuiIconButton` }), { edge: r5 = false, children: i5, className: a5, color: s5 = `default`, disabled: c5 = false, disableFocusRipple: l5 = false, size: u5 = `medium`, id: d5, loading: f5 = null, loadingIndicator: p5, ...m5 } = n5, h5 = tl(d5), _5 = p5 ?? g(ip, { "aria-labelledby": h5, color: `inherit`, size: 16 }), v2 = { ...n5, edge: r5, color: s5, disabled: c5, disableFocusRipple: l5, loading: f5, loadingIndicator: _5, size: u5 }, y2 = sp(v2);
  return o(cp, { id: f5 ? h5 : d5, className: G(y2.root, a5), centerRipple: true, internalNativeButton: true, focusRipple: !l5, disabled: c5 || f5, ref: t5, ...m5, ownerState: v2, children: [typeof f5 == `boolean` && g(`span`, { className: y2.loadingWrapper, style: { display: `contents` }, children: g(lp, { className: y2.loadingIndicator, ownerState: v2, children: f5 && _5 }) }), i5] });
});
function dp(e5) {
  return L(`MuiTypography`, e5);
}
var fp = F(`MuiTypography`, [`root`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `subtitle1`, `subtitle2`, `body1`, `body2`, `inherit`, `button`, `caption`, `overline`, `alignLeft`, `alignRight`, `alignCenter`, `alignJustify`, `noWrap`, `gutterBottom`]), pp = (e5) => {
  let { align: t5, gutterBottom: n5, noWrap: r5, variant: i5, classes: a5 } = e5, o5 = { root: [`root`, i5, e5.align !== `inherit` && `align${Z(t5)}`, n5 && `gutterBottom`, r5 && `noWrap`] };
  return W(o5, dp, a5);
}, mp = J(`span`, { name: `MuiTypography`, slot: `Root`, overridesResolver: (e5, t5) => {
  let { ownerState: n5 } = e5;
  return [t5.root, n5.variant && t5[n5.variant], n5.align !== `inherit` && t5[`align${Z(n5.align)}`], n5.noWrap && t5.noWrap, n5.gutterBottom && t5.gutterBottom];
} })(Y(({ theme: e5 }) => {
  var _a2;
  return { margin: 0, variants: [{ props: { variant: `inherit` }, style: { font: `inherit`, lineHeight: `inherit`, letterSpacing: `inherit` } }, ...Object.entries(e5.typography).filter(([e7, t5]) => e7 !== `inherit` && t5 && typeof t5 == `object`).map(([e7, t5]) => ({ props: { variant: e7 }, style: t5 })), ...Object.entries(e5.palette).filter(lf()).map(([t5]) => ({ props: { color: t5 }, style: { color: (e5.vars || e5).palette[t5].main } })), ...Object.entries(((_a2 = e5.palette) == null ? void 0 : _a2.text) || {}).filter(([, e7]) => typeof e7 == `string`).map(([t5]) => ({ props: { color: `text${Z(t5)}` }, style: { color: (e5.vars || e5).palette.text[t5] } })), { props: ({ ownerState: e7 }) => e7.align !== `inherit`, style: { textAlign: `var(--Typography-textAlign)` } }, { props: ({ ownerState: e7 }) => e7.noWrap, style: { overflow: `hidden`, textOverflow: `ellipsis`, whiteSpace: `nowrap` } }, { props: ({ ownerState: e7 }) => e7.gutterBottom, style: { marginBottom: `0.35em` } }] };
})), hp = { h1: `h1`, h2: `h2`, h3: `h3`, h4: `h4`, h5: `h5`, h6: `h6`, subtitle1: `h6`, subtitle2: `h6`, body1: `p`, body2: `p`, inherit: `p` }, gp = t(function(e5, t5) {
  let n5 = X({ props: e5, name: `MuiTypography` }), { color: r5, align: i5 = `inherit`, className: a5, component: o5, gutterBottom: s5 = false, noWrap: c5 = false, variant: l5 = `body1`, variantMapping: u5 = hp, ...d5 } = n5, f5 = { ...n5, align: i5, color: r5, className: a5, component: o5, gutterBottom: s5, noWrap: c5, variant: l5, variantMapping: u5 }, p5 = o5 || u5[l5] || hp[l5] || `span`, m5 = pp(f5);
  return g(mp, { as: p5, ref: t5, className: G(m5.root, a5), ...d5, ownerState: f5, style: { ...i5 !== `inherit` && { "--Typography-textAlign": i5 }, ...d5.style } });
});
function _p(e5, t5) {
  var _a2, _b2, _c2;
  if (!e5 || !t5) return false;
  if (e5.contains(t5)) return true;
  let n5 = (_a2 = t5.getRootNode) == null ? void 0 : _a2.call(t5);
  if (n5 && n5 instanceof (((_c2 = (_b2 = t5.ownerDocument) == null ? void 0 : _b2.defaultView) == null ? void 0 : _c2.ShadowRoot) ?? ShadowRoot)) {
    let n7 = t5;
    for (; n7; ) {
      if (e5 === n7) return true;
      n7 = n7.parentNode ?? n7.host ?? null;
    }
  }
  return false;
}
var em = `bottom`, tm = `right`, nm = `left`, rm = [`top`, em, tm, nm], im = `start`, am = `clippingParents`, om = `viewport`, sm = `popper`, cm = `reference`, lm = rm.reduce(function(e5, t5) {
  return e5.concat([t5 + `-` + im, t5 + `-end`]);
}, []), um = [].concat(rm, [`auto`]).reduce(function(e5, t5) {
  return e5.concat([t5, t5 + `-` + im, t5 + `-end`]);
}, []), dm = [`beforeRead`, `read`, `afterRead`, `beforeMain`, `main`, `afterMain`, `beforeWrite`, `write`, `afterWrite`];
function fm(e5) {
  return e5 ? (e5.nodeName || ``).toLowerCase() : null;
}
function pm(e5) {
  if (e5 == null) return window;
  if (e5.toString() !== `[object Window]`) {
    var t5 = e5.ownerDocument;
    return t5 && t5.defaultView || window;
  }
  return e5;
}
function mm(e5) {
  return e5 instanceof pm(e5).Element || e5 instanceof Element;
}
function hm(e5) {
  return e5 instanceof pm(e5).HTMLElement || e5 instanceof HTMLElement;
}
function gm(e5) {
  return typeof ShadowRoot > `u` ? false : e5 instanceof pm(e5).ShadowRoot || e5 instanceof ShadowRoot;
}
var _m = { name: `applyStyles`, enabled: true, phase: `write`, fn: function(e5) {
  var t5 = e5.state;
  Object.keys(t5.elements).forEach(function(e7) {
    var n5 = t5.styles[e7] || {}, r5 = t5.attributes[e7] || {}, i5 = t5.elements[e7];
    hm(i5) && fm(i5) && (Object.assign(i5.style, n5), Object.keys(r5).forEach(function(e9) {
      var t7 = r5[e9];
      t7 === false ? i5.removeAttribute(e9) : i5.setAttribute(e9, t7 === true ? `` : t7);
    }));
  });
}, effect: function(e5) {
  var t5 = e5.state, n5 = { popper: { position: t5.options.strategy, left: `0`, top: `0`, margin: `0` }, arrow: { position: `absolute` }, reference: {} };
  return Object.assign(t5.elements.popper.style, n5.popper), t5.styles = n5, t5.elements.arrow && Object.assign(t5.elements.arrow.style, n5.arrow), function() {
    Object.keys(t5.elements).forEach(function(e7) {
      var r5 = t5.elements[e7], i5 = t5.attributes[e7] || {}, a5 = Object.keys(t5.styles.hasOwnProperty(e7) ? t5.styles[e7] : n5[e7]).reduce(function(e9, t7) {
        return e9[t7] = ``, e9;
      }, {});
      hm(r5) && fm(r5) && (Object.assign(r5.style, a5), Object.keys(i5).forEach(function(e9) {
        r5.removeAttribute(e9);
      }));
    });
  };
}, requires: [`computeStyles`] };
function eh(e5) {
  return e5.split(`-`)[0];
}
var th = Math.max, nh = Math.min, rh = Math.round;
function ih() {
  var e5 = navigator.userAgentData;
  return e5 != null && e5.brands && Array.isArray(e5.brands) ? e5.brands.map(function(e7) {
    return e7.brand + `/` + e7.version;
  }).join(` `) : navigator.userAgent;
}
function ah() {
  return !/^((?!chrome|android).)*safari/i.test(ih());
}
function oh(e5, t5, n5) {
  t5 === void 0 && (t5 = false), n5 === void 0 && (n5 = false);
  var r5 = e5.getBoundingClientRect(), i5 = 1, a5 = 1;
  t5 && hm(e5) && (i5 = e5.offsetWidth > 0 && rh(r5.width) / e5.offsetWidth || 1, a5 = e5.offsetHeight > 0 && rh(r5.height) / e5.offsetHeight || 1);
  var o5 = (mm(e5) ? pm(e5) : window).visualViewport, s5 = !ah() && n5, c5 = (r5.left + (s5 && o5 ? o5.offsetLeft : 0)) / i5, l5 = (r5.top + (s5 && o5 ? o5.offsetTop : 0)) / a5, u5 = r5.width / i5, d5 = r5.height / a5;
  return { width: u5, height: d5, top: l5, right: c5 + u5, bottom: l5 + d5, left: c5, x: c5, y: l5 };
}
function sh(e5) {
  var t5 = oh(e5), n5 = e5.offsetWidth, r5 = e5.offsetHeight;
  return Math.abs(t5.width - n5) <= 1 && (n5 = t5.width), Math.abs(t5.height - r5) <= 1 && (r5 = t5.height), { x: e5.offsetLeft, y: e5.offsetTop, width: n5, height: r5 };
}
function ch(e5, t5) {
  var n5 = t5.getRootNode && t5.getRootNode();
  if (e5.contains(t5)) return true;
  if (n5 && gm(n5)) {
    var r5 = t5;
    do {
      if (r5 && e5.isSameNode(r5)) return true;
      r5 = r5.parentNode || r5.host;
    } while (r5);
  }
  return false;
}
function lh(e5) {
  return pm(e5).getComputedStyle(e5);
}
function uh(e5) {
  return [`table`, `td`, `th`].indexOf(fm(e5)) >= 0;
}
function dh(e5) {
  return ((mm(e5) ? e5.ownerDocument : e5.document) || window.document).documentElement;
}
function fh(e5) {
  return fm(e5) === `html` ? e5 : e5.assignedSlot || e5.parentNode || (gm(e5) ? e5.host : null) || dh(e5);
}
function ph(e5) {
  return !hm(e5) || lh(e5).position === `fixed` ? null : e5.offsetParent;
}
function mh(e5) {
  var t5 = /firefox/i.test(ih());
  if (/Trident/i.test(ih()) && hm(e5) && lh(e5).position === `fixed`) return null;
  var n5 = fh(e5);
  for (gm(n5) && (n5 = n5.host); hm(n5) && [`html`, `body`].indexOf(fm(n5)) < 0; ) {
    var r5 = lh(n5);
    if (r5.transform !== `none` || r5.perspective !== `none` || r5.contain === `paint` || [`transform`, `perspective`].indexOf(r5.willChange) !== -1 || t5 && r5.willChange === `filter` || t5 && r5.filter && r5.filter !== `none`) return n5;
    n5 = n5.parentNode;
  }
  return null;
}
function hh(e5) {
  for (var t5 = pm(e5), n5 = ph(e5); n5 && uh(n5) && lh(n5).position === `static`; ) n5 = ph(n5);
  return n5 && (fm(n5) === `html` || fm(n5) === `body` && lh(n5).position === `static`) ? t5 : n5 || mh(e5) || t5;
}
function gh(e5) {
  return [`top`, `bottom`].indexOf(e5) >= 0 ? `x` : `y`;
}
function _h(e5, t5, n5) {
  return th(e5, nh(t5, n5));
}
function eg() {
  return { top: 0, right: 0, bottom: 0, left: 0 };
}
function tg(e5) {
  return Object.assign({}, eg(), e5);
}
function ng(e5, t5) {
  return t5.reduce(function(t7, n5) {
    return t7[n5] = e5, t7;
  }, {});
}
var rg = function(e5, t5) {
  return e5 = typeof e5 == `function` ? e5(Object.assign({}, t5.rects, { placement: t5.placement })) : e5, tg(typeof e5 == `number` ? ng(e5, rm) : e5);
}, ig = { name: `arrow`, enabled: true, phase: `main`, fn: function(e5) {
  var t5, n5 = e5.state, r5 = e5.name, i5 = e5.options, a5 = n5.elements.arrow, o5 = n5.modifiersData.popperOffsets, s5 = eh(n5.placement), c5 = gh(s5), l5 = [`left`, `right`].indexOf(s5) >= 0 ? `height` : `width`;
  if (a5 && o5) {
    var u5 = rg(i5.padding, n5), d5 = sh(a5), f5 = c5 === `y` ? `top` : nm, p5 = c5 === `y` ? em : tm, m5 = n5.rects.reference[l5] + n5.rects.reference[c5] - o5[c5] - n5.rects.popper[l5], h5 = o5[c5] - n5.rects.reference[c5], g5 = hh(a5), _5 = g5 ? c5 === `y` ? g5.clientHeight || 0 : g5.clientWidth || 0 : 0, v2 = m5 / 2 - h5 / 2, y2 = u5[f5], b2 = _5 - d5[l5] - u5[p5], x2 = _5 / 2 - d5[l5] / 2 + v2, S2 = _h(y2, x2, b2), C2 = c5;
    n5.modifiersData[r5] = (t5 = {}, t5[C2] = S2, t5.centerOffset = S2 - x2, t5);
  }
}, effect: function(e5) {
  var t5 = e5.state, n5 = e5.options.element, r5 = n5 === void 0 ? `[data-popper-arrow]` : n5;
  r5 != null && (typeof r5 != `string` || (r5 = t5.elements.popper.querySelector(r5))) && ch(t5.elements.popper, r5) && (t5.elements.arrow = r5);
}, requires: [`popperOffsets`], requiresIfExists: [`preventOverflow`] };
function ag(e5) {
  return e5.split(`-`)[1];
}
var og = { top: `auto`, right: `auto`, bottom: `auto`, left: `auto` };
function sg(e5) {
  var t5, n5 = e5.popper, r5 = e5.popperRect, i5 = e5.placement, a5 = e5.variation, o5 = e5.offsets, s5 = e5.position, c5 = e5.gpuAcceleration, l5 = e5.adaptive, u5 = e5.roundOffsets, d5 = e5.isFixed, f5 = o5.x, p5 = f5 === void 0 ? 0 : f5, m5 = o5.y, h5 = m5 === void 0 ? 0 : m5, g5 = typeof u5 == `function` ? u5({ x: p5, y: h5 }) : { x: p5, y: h5 };
  p5 = g5.x, h5 = g5.y;
  var _5 = o5.hasOwnProperty(`x`), v2 = o5.hasOwnProperty(`y`), y2 = nm, b2 = `top`, x2 = window;
  if (l5) {
    var S2 = hh(n5), C2 = `clientHeight`, w2 = `clientWidth`;
    if (S2 === pm(n5) && (S2 = dh(n5), lh(S2).position !== `static` && s5 === `absolute` && (C2 = `scrollHeight`, w2 = `scrollWidth`)), S2 = S2, i5 === `top` || (i5 === `left` || i5 === `right`) && a5 === `end`) {
      b2 = em;
      var T2 = d5 && S2 === x2 && x2.visualViewport ? x2.visualViewport.height : S2[C2];
      h5 -= T2 - r5.height, h5 *= c5 ? 1 : -1;
    }
    if (i5 === `left` || (i5 === `top` || i5 === `bottom`) && a5 === `end`) {
      y2 = tm;
      var E2 = d5 && S2 === x2 && x2.visualViewport ? x2.visualViewport.width : S2[w2];
      p5 -= E2 - r5.width, p5 *= c5 ? 1 : -1;
    }
  }
  var D2 = Object.assign({ position: s5 }, l5 && og), O2 = u5 === true ? (function(e7, t7) {
    var n7 = e7.x, r7 = e7.y, i7 = t7.devicePixelRatio || 1;
    return { x: rh(n7 * i7) / i7 || 0, y: rh(r7 * i7) / i7 || 0 };
  })({ x: p5, y: h5 }, pm(n5)) : { x: p5, y: h5 };
  if (p5 = O2.x, h5 = O2.y, c5) {
    var k2;
    return Object.assign({}, D2, (k2 = {}, k2[b2] = v2 ? `0` : ``, k2[y2] = _5 ? `0` : ``, k2.transform = (x2.devicePixelRatio || 1) <= 1 ? `translate(` + p5 + `px, ` + h5 + `px)` : `translate3d(` + p5 + `px, ` + h5 + `px, 0)`, k2));
  }
  return Object.assign({}, D2, (t5 = {}, t5[b2] = v2 ? h5 + `px` : ``, t5[y2] = _5 ? p5 + `px` : ``, t5.transform = ``, t5));
}
var cg = { name: `computeStyles`, enabled: true, phase: `beforeWrite`, fn: function(e5) {
  var t5 = e5.state, n5 = e5.options, r5 = n5.gpuAcceleration, i5 = r5 === void 0 || r5, a5 = n5.adaptive, o5 = a5 === void 0 || a5, s5 = n5.roundOffsets, c5 = s5 === void 0 || s5, l5 = { placement: eh(t5.placement), variation: ag(t5.placement), popper: t5.elements.popper, popperRect: t5.rects.popper, gpuAcceleration: i5, isFixed: t5.options.strategy === `fixed` };
  t5.modifiersData.popperOffsets != null && (t5.styles.popper = Object.assign({}, t5.styles.popper, sg(Object.assign({}, l5, { offsets: t5.modifiersData.popperOffsets, position: t5.options.strategy, adaptive: o5, roundOffsets: c5 })))), t5.modifiersData.arrow != null && (t5.styles.arrow = Object.assign({}, t5.styles.arrow, sg(Object.assign({}, l5, { offsets: t5.modifiersData.arrow, position: `absolute`, adaptive: false, roundOffsets: c5 })))), t5.attributes.popper = Object.assign({}, t5.attributes.popper, { "data-popper-placement": t5.placement });
}, data: {} }, lg = { passive: true }, ug = { name: `eventListeners`, enabled: true, phase: `write`, fn: function() {
}, effect: function(e5) {
  var t5 = e5.state, n5 = e5.instance, r5 = e5.options, i5 = r5.scroll, a5 = i5 === void 0 || i5, o5 = r5.resize, s5 = o5 === void 0 || o5, c5 = pm(t5.elements.popper), l5 = [].concat(t5.scrollParents.reference, t5.scrollParents.popper);
  return a5 && l5.forEach(function(e7) {
    e7.addEventListener(`scroll`, n5.update, lg);
  }), s5 && c5.addEventListener(`resize`, n5.update, lg), function() {
    a5 && l5.forEach(function(e7) {
      e7.removeEventListener(`scroll`, n5.update, lg);
    }), s5 && c5.removeEventListener(`resize`, n5.update, lg);
  };
}, data: {} }, dg = { left: `right`, right: `left`, bottom: `top`, top: `bottom` };
function fg(e5) {
  return e5.replace(/left|right|bottom|top/g, function(e7) {
    return dg[e7];
  });
}
var pg = { start: `end`, end: `start` };
function mg(e5) {
  return e5.replace(/start|end/g, function(e7) {
    return pg[e7];
  });
}
function hg(e5) {
  var t5 = pm(e5);
  return { scrollLeft: t5.pageXOffset, scrollTop: t5.pageYOffset };
}
function gg(e5) {
  return oh(dh(e5)).left + hg(e5).scrollLeft;
}
function _g(e5, t5) {
  var n5 = pm(e5), r5 = dh(e5), i5 = n5.visualViewport, a5 = r5.clientWidth, o5 = r5.clientHeight, s5 = 0, c5 = 0;
  if (i5) {
    a5 = i5.width, o5 = i5.height;
    var l5 = ah();
    (l5 || !l5 && t5 === `fixed`) && (s5 = i5.offsetLeft, c5 = i5.offsetTop);
  }
  return { width: a5, height: o5, x: s5 + gg(e5), y: c5 };
}
function e_(e5) {
  var _a2;
  var t5 = dh(e5), n5 = hg(e5), r5 = (_a2 = e5.ownerDocument) == null ? void 0 : _a2.body, i5 = th(t5.scrollWidth, t5.clientWidth, r5 ? r5.scrollWidth : 0, r5 ? r5.clientWidth : 0), a5 = th(t5.scrollHeight, t5.clientHeight, r5 ? r5.scrollHeight : 0, r5 ? r5.clientHeight : 0), o5 = -n5.scrollLeft + gg(e5), s5 = -n5.scrollTop;
  return lh(r5 || t5).direction === `rtl` && (o5 += th(t5.clientWidth, r5 ? r5.clientWidth : 0) - i5), { width: i5, height: a5, x: o5, y: s5 };
}
function t_(e5) {
  var t5 = lh(e5), n5 = t5.overflow, r5 = t5.overflowX, i5 = t5.overflowY;
  return /auto|scroll|overlay|hidden/.test(n5 + i5 + r5);
}
function n_(e5) {
  return [`html`, `body`, `#document`].indexOf(fm(e5)) >= 0 ? e5.ownerDocument.body : hm(e5) && t_(e5) ? e5 : n_(fh(e5));
}
function r_(e5, t5) {
  var _a2;
  t5 === void 0 && (t5 = []);
  var n5 = n_(e5), r5 = n5 === ((_a2 = e5.ownerDocument) == null ? void 0 : _a2.body), i5 = pm(n5), a5 = r5 ? [i5].concat(i5.visualViewport || [], t_(n5) ? n5 : []) : n5, o5 = t5.concat(a5);
  return r5 ? o5 : o5.concat(r_(fh(a5)));
}
function i_(e5) {
  return Object.assign({}, e5, { left: e5.x, top: e5.y, right: e5.x + e5.width, bottom: e5.y + e5.height });
}
function a_(e5, t5) {
  var n5 = oh(e5, false, t5 === `fixed`);
  return n5.top += e5.clientTop, n5.left += e5.clientLeft, n5.bottom = n5.top + e5.clientHeight, n5.right = n5.left + e5.clientWidth, n5.width = e5.clientWidth, n5.height = e5.clientHeight, n5.x = n5.left, n5.y = n5.top, n5;
}
function o_(e5, t5, n5) {
  return t5 === `viewport` ? i_(_g(e5, n5)) : mm(t5) ? a_(t5, n5) : i_(e_(dh(e5)));
}
function s_(e5, t5, n5, r5) {
  var i5 = t5 === `clippingParents` ? (function(e7) {
    var t7 = r_(fh(e7)), n7 = [`absolute`, `fixed`].indexOf(lh(e7).position) >= 0 && hm(e7) ? hh(e7) : e7;
    return mm(n7) ? t7.filter(function(e9) {
      return mm(e9) && ch(e9, n7) && fm(e9) !== `body`;
    }) : [];
  })(e5) : [].concat(t5), a5 = [].concat(i5, [n5]), o5 = a5[0], s5 = a5.reduce(function(t7, n7) {
    var i7 = o_(e5, n7, r5);
    return t7.top = th(i7.top, t7.top), t7.right = nh(i7.right, t7.right), t7.bottom = nh(i7.bottom, t7.bottom), t7.left = th(i7.left, t7.left), t7;
  }, o_(e5, o5, r5));
  return s5.width = s5.right - s5.left, s5.height = s5.bottom - s5.top, s5.x = s5.left, s5.y = s5.top, s5;
}
function c_(e5) {
  var t5 = e5.reference, n5 = e5.element, r5 = e5.placement, i5 = r5 ? eh(r5) : null, a5 = r5 ? ag(r5) : null, o5 = t5.x + t5.width / 2 - n5.width / 2, s5 = t5.y + t5.height / 2 - n5.height / 2, c5;
  switch (i5) {
    case `top`:
      c5 = { x: o5, y: t5.y - n5.height };
      break;
    case em:
      c5 = { x: o5, y: t5.y + t5.height };
      break;
    case tm:
      c5 = { x: t5.x + t5.width, y: s5 };
      break;
    case nm:
      c5 = { x: t5.x - n5.width, y: s5 };
      break;
    default:
      c5 = { x: t5.x, y: t5.y };
  }
  var l5 = i5 ? gh(i5) : null;
  if (l5 != null) {
    var u5 = l5 === `y` ? `height` : `width`;
    switch (a5) {
      case im:
        c5[l5] = c5[l5] - (t5[u5] / 2 - n5[u5] / 2);
        break;
      case `end`:
        c5[l5] = c5[l5] + (t5[u5] / 2 - n5[u5] / 2);
    }
  }
  return c5;
}
function l_(e5, t5) {
  t5 === void 0 && (t5 = {});
  var n5 = t5, r5 = n5.placement, i5 = r5 === void 0 ? e5.placement : r5, a5 = n5.strategy, o5 = a5 === void 0 ? e5.strategy : a5, s5 = n5.boundary, c5 = s5 === void 0 ? am : s5, l5 = n5.rootBoundary, u5 = l5 === void 0 ? om : l5, d5 = n5.elementContext, f5 = d5 === void 0 ? sm : d5, p5 = n5.altBoundary, m5 = p5 !== void 0 && p5, h5 = n5.padding, g5 = h5 === void 0 ? 0 : h5, _5 = tg(typeof g5 == `number` ? ng(g5, rm) : g5), v2 = f5 === `popper` ? cm : sm, y2 = e5.rects.popper, b2 = e5.elements[m5 ? v2 : f5], x2 = s_(mm(b2) ? b2 : b2.contextElement || dh(e5.elements.popper), c5, u5, o5), S2 = oh(e5.elements.reference), C2 = c_({ reference: S2, element: y2, strategy: `absolute`, placement: i5 }), w2 = i_(Object.assign({}, y2, C2)), T2 = f5 === `popper` ? w2 : S2, E2 = { top: x2.top - T2.top + _5.top, bottom: T2.bottom - x2.bottom + _5.bottom, left: x2.left - T2.left + _5.left, right: T2.right - x2.right + _5.right }, D2 = e5.modifiersData.offset;
  if (f5 === `popper` && D2) {
    var O2 = D2[i5];
    Object.keys(E2).forEach(function(e7) {
      var t7 = [`right`, `bottom`].indexOf(e7) >= 0 ? 1 : -1, n7 = [`top`, `bottom`].indexOf(e7) >= 0 ? `y` : `x`;
      E2[e7] += O2[n7] * t7;
    });
  }
  return E2;
}
function u_(e5, t5) {
  t5 === void 0 && (t5 = {});
  var n5 = t5, r5 = n5.placement, i5 = n5.boundary, a5 = n5.rootBoundary, o5 = n5.padding, s5 = n5.flipVariations, c5 = n5.allowedAutoPlacements, l5 = c5 === void 0 ? um : c5, u5 = ag(r5), d5 = u5 ? s5 ? lm : lm.filter(function(e7) {
    return ag(e7) === u5;
  }) : rm, f5 = d5.filter(function(e7) {
    return l5.indexOf(e7) >= 0;
  });
  f5.length === 0 && (f5 = d5);
  var p5 = f5.reduce(function(t7, n7) {
    return t7[n7] = l_(e5, { placement: n7, boundary: i5, rootBoundary: a5, padding: o5 })[eh(n7)], t7;
  }, {});
  return Object.keys(p5).sort(function(e7, t7) {
    return p5[e7] - p5[t7];
  });
}
function d_(e5) {
  if (eh(e5) === `auto`) return [];
  var t5 = fg(e5);
  return [mg(e5), t5, mg(t5)];
}
var f_ = { name: `flip`, enabled: true, phase: `main`, fn: function(e5) {
  var t5 = e5.state, n5 = e5.options, r5 = e5.name;
  if (!t5.modifiersData[r5]._skip) {
    for (var i5 = n5.mainAxis, a5 = i5 === void 0 || i5, o5 = n5.altAxis, s5 = o5 === void 0 || o5, c5 = n5.fallbackPlacements, l5 = n5.padding, u5 = n5.boundary, d5 = n5.rootBoundary, f5 = n5.altBoundary, p5 = n5.flipVariations, m5 = p5 === void 0 || p5, h5 = n5.allowedAutoPlacements, g5 = t5.options.placement, _5 = eh(g5) === g5, v2 = c5 || (_5 || !m5 ? [fg(g5)] : d_(g5)), y2 = [g5].concat(v2).reduce(function(e7, n7) {
      return e7.concat(eh(n7) === `auto` ? u_(t5, { placement: n7, boundary: u5, rootBoundary: d5, padding: l5, flipVariations: m5, allowedAutoPlacements: h5 }) : n7);
    }, []), b2 = t5.rects.reference, x2 = t5.rects.popper, S2 = /* @__PURE__ */ new Map(), C2 = true, w2 = y2[0], T2 = 0; T2 < y2.length; T2++) {
      var E2 = y2[T2], D2 = eh(E2), O2 = ag(E2) === im, k2 = [`top`, em].indexOf(D2) >= 0, A2 = k2 ? `width` : `height`, j2 = l_(t5, { placement: E2, boundary: u5, rootBoundary: d5, altBoundary: f5, padding: l5 }), M2 = k2 ? O2 ? tm : nm : O2 ? em : `top`;
      b2[A2] > x2[A2] && (M2 = fg(M2));
      var N2 = fg(M2), P2 = [];
      if (a5 && P2.push(j2[D2] <= 0), s5 && P2.push(j2[M2] <= 0, j2[N2] <= 0), P2.every(function(e7) {
        return e7;
      })) {
        w2 = E2, C2 = false;
        break;
      }
      S2.set(E2, P2);
    }
    if (C2) for (var F2 = m5 ? 3 : 1, I2 = function(e7) {
      var t7 = y2.find(function(t9) {
        var n7 = S2.get(t9);
        if (n7) return n7.slice(0, e7).every(function(e9) {
          return e9;
        });
      });
      if (t7) return w2 = t7, `break`;
    }, L2 = F2; L2 > 0 && I2(L2) !== `break`; L2--) ;
    t5.placement !== w2 && (t5.modifiersData[r5]._skip = true, t5.placement = w2, t5.reset = true);
  }
}, requiresIfExists: [`offset`], data: { _skip: false } };
function p_(e5, t5, n5) {
  return n5 === void 0 && (n5 = { x: 0, y: 0 }), { top: e5.top - t5.height - n5.y, right: e5.right - t5.width + n5.x, bottom: e5.bottom - t5.height + n5.y, left: e5.left - t5.width - n5.x };
}
function m_(e5) {
  return [`top`, tm, em, nm].some(function(t5) {
    return e5[t5] >= 0;
  });
}
var h_ = { name: `hide`, enabled: true, phase: `main`, requiresIfExists: [`preventOverflow`], fn: function(e5) {
  var t5 = e5.state, n5 = e5.name, r5 = t5.rects.reference, i5 = t5.rects.popper, a5 = t5.modifiersData.preventOverflow, o5 = l_(t5, { elementContext: `reference` }), s5 = l_(t5, { altBoundary: true }), c5 = p_(o5, r5), l5 = p_(s5, i5, a5), u5 = m_(c5), d5 = m_(l5);
  t5.modifiersData[n5] = { referenceClippingOffsets: c5, popperEscapeOffsets: l5, isReferenceHidden: u5, hasPopperEscaped: d5 }, t5.attributes.popper = Object.assign({}, t5.attributes.popper, { "data-popper-reference-hidden": u5, "data-popper-escaped": d5 });
} };
function g_(e5, t5, n5) {
  var r5 = eh(e5), i5 = [`left`, `top`].indexOf(r5) >= 0 ? -1 : 1, a5 = typeof n5 == `function` ? n5(Object.assign({}, t5, { placement: e5 })) : n5, o5 = a5[0], s5 = a5[1];
  return o5 || (o5 = 0), s5 = (s5 || 0) * i5, [`left`, `right`].indexOf(r5) >= 0 ? { x: s5, y: o5 } : { x: o5, y: s5 };
}
var __ = { name: `offset`, enabled: true, phase: `main`, requires: [`popperOffsets`], fn: function(e5) {
  var t5 = e5.state, n5 = e5.options, r5 = e5.name, i5 = n5.offset, a5 = i5 === void 0 ? [0, 0] : i5, o5 = um.reduce(function(e7, n7) {
    return e7[n7] = g_(n7, t5.rects, a5), e7;
  }, {}), s5 = o5[t5.placement], c5 = s5.x, l5 = s5.y;
  t5.modifiersData.popperOffsets != null && (t5.modifiersData.popperOffsets.x += c5, t5.modifiersData.popperOffsets.y += l5), t5.modifiersData[r5] = o5;
} }, e1 = { name: `popperOffsets`, enabled: true, phase: `read`, fn: function(e5) {
  var t5 = e5.state, n5 = e5.name;
  t5.modifiersData[n5] = c_({ reference: t5.rects.reference, element: t5.rects.popper, strategy: `absolute`, placement: t5.placement });
}, data: {} }, t1 = { name: `preventOverflow`, enabled: true, phase: `main`, fn: function(e5) {
  var t5 = e5.state, n5 = e5.options, r5 = e5.name, i5 = n5.mainAxis, a5 = i5 === void 0 || i5, o5 = n5.altAxis, s5 = o5 !== void 0 && o5, c5 = n5.boundary, l5 = n5.rootBoundary, u5 = n5.altBoundary, d5 = n5.padding, f5 = n5.tether, p5 = f5 === void 0 || f5, m5 = n5.tetherOffset, h5 = m5 === void 0 ? 0 : m5, g5 = l_(t5, { boundary: c5, rootBoundary: l5, padding: d5, altBoundary: u5 }), _5 = eh(t5.placement), v2 = ag(t5.placement), y2 = !v2, b2 = gh(_5), x2 = b2 === `x` ? `y` : `x`, S2 = t5.modifiersData.popperOffsets, C2 = t5.rects.reference, w2 = t5.rects.popper, T2 = typeof h5 == `function` ? h5(Object.assign({}, t5.rects, { placement: t5.placement })) : h5, E2 = typeof T2 == `number` ? { mainAxis: T2, altAxis: T2 } : Object.assign({ mainAxis: 0, altAxis: 0 }, T2), D2 = t5.modifiersData.offset ? t5.modifiersData.offset[t5.placement] : null, O2 = { x: 0, y: 0 };
  if (S2) {
    if (a5) {
      var k2 = b2 === `y` ? `top` : nm, A2 = b2 === `y` ? em : tm, j2 = b2 === `y` ? `height` : `width`, M2 = S2[b2], N2 = M2 + g5[k2], P2 = M2 - g5[A2], F2 = p5 ? -w2[j2] / 2 : 0, I2 = v2 === `start` ? C2[j2] : w2[j2], L2 = v2 === `start` ? -w2[j2] : -C2[j2], R2 = t5.elements.arrow, ee2 = p5 && R2 ? sh(R2) : { width: 0, height: 0 }, te2 = t5.modifiersData[`arrow#persistent`] ? t5.modifiersData[`arrow#persistent`].padding : eg(), ne2 = te2[k2], z2 = te2[A2], B2 = _h(0, C2[j2], ee2[j2]), re2 = y2 ? C2[j2] / 2 - F2 - B2 - ne2 - E2.mainAxis : I2 - B2 - ne2 - E2.mainAxis, V2 = y2 ? -C2[j2] / 2 + F2 + B2 + z2 + E2.mainAxis : L2 + B2 + z2 + E2.mainAxis, ie2 = t5.elements.arrow && hh(t5.elements.arrow), ae2 = ie2 ? b2 === `y` ? ie2.clientTop || 0 : ie2.clientLeft || 0 : 0, H2 = (D2 == null ? void 0 : D2[b2]) ?? 0, U2 = M2 + re2 - H2 - ae2, oe2 = M2 + V2 - H2, se2 = _h(p5 ? nh(N2, U2) : N2, M2, p5 ? th(P2, oe2) : P2);
      S2[b2] = se2, O2[b2] = se2 - M2;
    }
    if (s5) {
      var W2 = b2 === `x` ? `top` : nm, ce2 = b2 === `x` ? em : tm, le2 = S2[x2], ue2 = x2 === `y` ? `height` : `width`, de2 = le2 + g5[W2], fe2 = le2 - g5[ce2], pe2 = [`top`, nm].indexOf(_5) !== -1, G2 = (D2 == null ? void 0 : D2[x2]) ?? 0, me2 = pe2 ? de2 : le2 - C2[ue2] - w2[ue2] - G2 + E2.altAxis, he2 = pe2 ? le2 + C2[ue2] + w2[ue2] - G2 - E2.altAxis : fe2, ge2 = p5 && pe2 ? (function(e7, t7, n7) {
        var r7 = _h(e7, t7, n7);
        return r7 > n7 ? n7 : r7;
      })(me2, le2, he2) : _h(p5 ? me2 : de2, le2, p5 ? he2 : fe2);
      S2[x2] = ge2, O2[x2] = ge2 - le2;
    }
    t5.modifiersData[r5] = O2;
  }
}, requiresIfExists: [`offset`] };
function n1(e5, t5, n5) {
  n5 === void 0 && (n5 = false);
  var r5 = hm(t5), i5 = hm(t5) && (function(e7) {
    var t7 = e7.getBoundingClientRect(), n7 = rh(t7.width) / e7.offsetWidth || 1, r7 = rh(t7.height) / e7.offsetHeight || 1;
    return n7 !== 1 || r7 !== 1;
  })(t5), a5 = dh(t5), o5 = oh(e5, i5, n5), s5 = { scrollLeft: 0, scrollTop: 0 }, c5 = { x: 0, y: 0 };
  return (r5 || !r5 && !n5) && ((fm(t5) !== `body` || t_(a5)) && (s5 = t5 === pm(t5) || !hm(t5) ? hg(t5) : { scrollLeft: t5.scrollLeft, scrollTop: t5.scrollTop }), hm(t5) ? (c5 = oh(t5, true), c5.x += t5.clientLeft, c5.y += t5.clientTop) : a5 && (c5.x = gg(a5))), { x: o5.left + s5.scrollLeft - c5.x, y: o5.top + s5.scrollTop - c5.y, width: o5.width, height: o5.height };
}
function r1(e5) {
  var t5 = /* @__PURE__ */ new Map(), n5 = /* @__PURE__ */ new Set(), r5 = [];
  e5.forEach(function(e7) {
    t5.set(e7.name, e7);
  });
  function i5(e7) {
    n5.add(e7.name), [].concat(e7.requires || [], e7.requiresIfExists || []).forEach(function(e9) {
      if (!n5.has(e9)) {
        var r7 = t5.get(e9);
        r7 && i5(r7);
      }
    }), r5.push(e7);
  }
  return e5.forEach(function(e7) {
    n5.has(e7.name) || i5(e7);
  }), r5;
}
function i1(e5) {
  var t5 = r1(e5);
  return dm.reduce(function(e7, n5) {
    return e7.concat(t5.filter(function(e9) {
      return e9.phase === n5;
    }));
  }, []);
}
function a1(e5) {
  var t5;
  return function() {
    return t5 || (t5 = new Promise(function(n5) {
      Promise.resolve().then(function() {
        t5 = void 0, n5(e5());
      });
    }));
  };
}
function o1(e5) {
  var t5 = e5.reduce(function(e7, t7) {
    var n5 = e7[t7.name];
    return e7[t7.name] = n5 ? Object.assign({}, n5, t7, { options: Object.assign({}, n5.options, t7.options), data: Object.assign({}, n5.data, t7.data) }) : t7, e7;
  }, {});
  return Object.keys(t5).map(function(e7) {
    return t5[e7];
  });
}
var s1 = { placement: `bottom`, modifiers: [], strategy: `absolute` };
function c1() {
  return ![...arguments].some(function(e5) {
    return !(e5 && typeof e5.getBoundingClientRect == `function`);
  });
}
var l1 = (function(e5) {
  e5 === void 0 && (e5 = {});
  var t5 = e5, n5 = t5.defaultModifiers, r5 = n5 === void 0 ? [] : n5, i5 = t5.defaultOptions, a5 = i5 === void 0 ? s1 : i5;
  return function(e7, t7, n7) {
    n7 === void 0 && (n7 = a5);
    var i7 = { placement: `bottom`, orderedModifiers: [], options: Object.assign({}, s1, a5), modifiersData: {}, elements: { reference: e7, popper: t7 }, attributes: {}, styles: {} }, o5 = [], s5 = false, c5 = { state: i7, setOptions: function(n9) {
      var o7 = typeof n9 == `function` ? n9(i7.options) : n9;
      u5(), i7.options = Object.assign({}, a5, i7.options, o7), i7.scrollParents = { reference: mm(e7) ? r_(e7) : e7.contextElement ? r_(e7.contextElement) : [], popper: r_(t7) };
      var s7 = i1(o1([].concat(r5, i7.options.modifiers)));
      return i7.orderedModifiers = s7.filter(function(e9) {
        return e9.enabled;
      }), l5(), c5.update();
    }, forceUpdate: function() {
      if (!s5) {
        var e9 = i7.elements, t9 = e9.reference, n9 = e9.popper;
        if (c1(t9, n9)) {
          i7.rects = { reference: n1(t9, hh(n9), i7.options.strategy === `fixed`), popper: sh(n9) }, i7.reset = false, i7.placement = i7.options.placement, i7.orderedModifiers.forEach(function(e10) {
            return i7.modifiersData[e10.name] = Object.assign({}, e10.data);
          });
          for (var r7 = 0; r7 < i7.orderedModifiers.length; r7++) if (i7.reset === true) i7.reset = false, r7 = -1;
          else {
            var a7 = i7.orderedModifiers[r7], o7 = a7.fn, l7 = a7.options, u7 = l7 === void 0 ? {} : l7, d5 = a7.name;
            typeof o7 == `function` && (i7 = o7({ state: i7, options: u7, name: d5, instance: c5 }) || i7);
          }
        }
      }
    }, update: a1(function() {
      return new Promise(function(e9) {
        c5.forceUpdate(), e9(i7);
      });
    }), destroy: function() {
      u5(), s5 = true;
    } };
    if (!c1(e7, t7)) return c5;
    c5.setOptions(n7).then(function(e9) {
      !s5 && n7.onFirstUpdate && n7.onFirstUpdate(e9);
    });
    function l5() {
      i7.orderedModifiers.forEach(function(e9) {
        var t9 = e9.name, n9 = e9.options, r7 = n9 === void 0 ? {} : n9, a7 = e9.effect;
        if (typeof a7 == `function`) {
          var s7 = a7({ state: i7, name: t9, instance: c5, options: r7 });
          o5.push(s7 || function() {
          });
        }
      });
    }
    function u5() {
      o5.forEach(function(e9) {
        return e9();
      }), o5 = [];
    }
    return c5;
  };
})({ defaultModifiers: [ug, e1, cg, _m, __, f_, t1, ig, h_] });
function u1(e5) {
  var _a2;
  let { elementType: t5, externalSlotProps: n5, ownerState: r5, skipResolvingSlotProps: i5 = false, ...a5 } = e5, o5 = i5 ? {} : au(n5, r5), { props: s5, internalRef: c5 } = cu({ ...a5, externalSlotProps: o5 }), l5 = oa(c5, o5 == null ? void 0 : o5.ref, (_a2 = e5.additionalProps) == null ? void 0 : _a2.ref);
  return iu(t5, { ...s5, ref: l5 }, r5);
}
function d1(e5) {
  var _a2;
  return parseInt(d, 10) >= 19 ? ((_a2 = e5 == null ? void 0 : e5.props) == null ? void 0 : _a2.ref) || null : (e5 == null ? void 0 : e5.ref) || null;
}
var f1 = t(function(e5, t5) {
  let { children: n5, container: r5, disablePortal: a5 = false } = e5, [o5, c5] = s(null), l5 = oa(b(n5) ? d1(n5) : null, t5);
  return D(() => {
    var e7;
    a5 || c5((typeof (e7 = r5) == `function` ? e7() : e7) || document.body);
  }, [r5, a5]), D(() => {
    if (o5 && !a5) return el(t5, o5), () => {
      el(t5, null);
    };
  }, [t5, o5, a5]), a5 ? b(n5) ? i(n5, { ref: l5 }) : n5 : o5 && w(n5, o5);
});
function p1(e5) {
  return L(`MuiPopper`, e5);
}
var m1 = F(`MuiPopper`, [`root`]);
function h1(e5, t5) {
  if (t5 === `ltr`) return e5;
  switch (e5) {
    case `bottom-end`:
      return `bottom-start`;
    case `bottom-start`:
      return `bottom-end`;
    case `top-end`:
      return `top-start`;
    case `top-start`:
      return `top-end`;
    default:
      return e5;
  }
}
function g1(e5) {
  return typeof e5 == `function` ? e5() : e5;
}
var _1 = (e5) => {
  let { classes: t5 } = e5;
  return W({ root: [`root`] }, p1, t5);
}, e0 = {}, t0 = t(function(e5, t5) {
  let { anchorEl: n5, children: r5, direction: i5, disablePortal: a5, modifiers: o5, open: l5, placement: u5, popperOptions: d5, popperRef: p5, slotProps: m5 = {}, slots: h5 = {}, TransitionProps: v2, ownerState: y2, ...b2 } = e5, x2 = _(null), S2 = oa(x2, t5), C2 = _(null), w2 = oa(C2, p5), E2 = _(w2);
  D(() => {
    E2.current = w2;
  }, [w2]), T(p5, () => C2.current, []);
  let O2 = h1(u5, i5), [k2, A2] = s(O2), j2 = _(O2), M2 = c(() => g1(n5), [n5]);
  f(() => {
    C2.current && C2.current.forceUpdate();
  }), D(() => {
    if (!M2 || !l5) return;
    let e7 = (e9) => {
      e9.placement !== j2.current && (j2.current = e9.placement, A2(e9.placement));
    }, t7 = [{ name: `preventOverflow`, options: { altBoundary: a5 } }, { name: `flip`, options: { altBoundary: a5 } }, { name: `onUpdate`, enabled: true, phase: `afterWrite`, fn: ({ state: t9 }) => {
      e7(t9);
    } }];
    o5 != null && (t7 = t7.concat(o5)), d5 && d5.modifiers != null && (t7 = t7.concat(d5.modifiers));
    let n7 = l1(M2, x2.current, { placement: O2, ...d5, modifiers: t7 });
    E2.current(n7);
    let r7 = x2.current;
    return () => {
      if (r7) {
        let { style: e9 } = r7, t9 = e9.position, i7 = e9.top, a7 = e9.left, o7 = e9.transform;
        n7.destroy(), e9.position = t9, e9.top = i7, e9.left = a7, e9.transform = o7;
      } else n7.destroy();
      E2.current(null);
    };
  }, [M2, a5, o5, l5, d5, O2]);
  let N2 = { placement: k2 };
  v2 !== null && (N2.TransitionProps = v2);
  let P2 = _1(e5), F2 = h5.root ?? `div`, I2 = u1({ elementType: F2, externalSlotProps: m5.root, externalForwardedProps: b2, additionalProps: { role: `tooltip`, ref: S2 }, ownerState: e5, className: P2.root });
  return g(F2, { ...I2, children: typeof r5 == `function` ? r5(N2) : r5 });
}), n0 = J(t(function(e5, t5) {
  let { anchorEl: n5, children: r5, container: i5, direction: a5 = `ltr`, disablePortal: o5 = false, keepMounted: c5 = false, modifiers: l5, open: u5, placement: d5 = `bottom`, popperOptions: f5 = e0, popperRef: p5, style: m5, transition: h5 = false, slotProps: _5 = {}, slots: v2 = {}, ...y2 } = e5, [b2, x2] = s(true), S2 = () => {
    x2(false);
  }, C2 = () => {
    x2(true);
  }, w2;
  if (!c5 && !u5 && (!h5 || b2)) return null;
  if (i5) w2 = i5;
  else if (n5) {
    let e7 = g1(n5);
    w2 = e7 && e7.nodeType !== void 0 ? ca(e7).body : ca(null).body;
  }
  let T2 = !u5 && c5 && (!h5 || b2) ? `none` : void 0, E2 = h5 ? { in: u5, onEnter: S2, onExited: C2 } : void 0;
  return g(f1, { disablePortal: o5, container: w2, children: g(t0, { anchorEl: n5, direction: a5, disablePortal: o5, modifiers: l5, ref: t5, open: h5 ? !b2 : u5, placement: d5, popperOptions: f5, popperRef: p5, slotProps: _5, slots: v2, ...y2, style: { position: `fixed`, top: 0, left: 0, display: T2, ...m5 }, TransitionProps: E2, children: r5 }) });
}), { name: `MuiPopper`, slot: `Root` })({}), r0 = t(function(e5, t5) {
  let n5 = fe(), { anchorEl: r5, component: i5, container: a5, disablePortal: o5, keepMounted: s5, modifiers: c5, open: l5, placement: u5, popperOptions: d5, popperRef: f5, transition: p5, slots: m5, slotProps: h5, ..._5 } = X({ props: e5, name: `MuiPopper` }), v2 = { anchorEl: r5, container: a5, disablePortal: o5, keepMounted: s5, modifiers: c5, open: l5, placement: u5, popperOptions: d5, popperRef: f5, transition: p5, ..._5 };
  return g(n0, { as: i5, direction: n5 ? `rtl` : `ltr`, slots: m5, slotProps: h5, ...v2, ref: t5 });
}), i0 = hc(g(`path`, { d: `M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z` }), `Cancel`);
function a0(e5) {
  return L(`MuiChip`, e5);
}
var $ = F(`MuiChip`, [`root`, `sizeSmall`, `sizeMedium`, `colorDefault`, `colorError`, `colorInfo`, `colorPrimary`, `colorSecondary`, `colorSuccess`, `colorWarning`, `disabled`, `clickable`, `deletable`, `outlined`, `filled`, `avatar`, `icon`, `label`, `deleteIcon`, `focusVisible`]), o0 = (e5) => {
  let { classes: t5, disabled: n5, size: r5, color: i5, onDelete: a5, clickable: o5, variant: s5 } = e5, c5 = { root: [`root`, s5, n5 && `disabled`, `size${Z(r5)}`, `color${Z(i5)}`, o5 && `clickable`, a5 && `deletable`], label: [`label`], avatar: [`avatar`], icon: [`icon`], deleteIcon: [`deleteIcon`] };
  return W(c5, a0, t5);
}, s0 = J(`div`, { name: `MuiChip`, slot: `Root`, shouldForwardProp: (e5) => ga(e5) && e5 !== `focusableWhenDisabled` && e5 !== `skipFocusWhenDisabled`, overridesResolver: (e5, t5) => {
  let { ownerState: n5 } = e5, { color: r5, clickable: i5, onDelete: a5, size: o5, variant: s5 } = n5;
  return [{ [`& .${$.avatar}`]: t5.avatar }, { [`& .${$.icon}`]: t5.icon }, { [`& .${$.deleteIcon}`]: t5.deleteIcon }, t5.root, t5[`size${Z(o5)}`], t5[`color${Z(r5)}`], i5 && t5.clickable, a5 && t5.deletable, t5[s5]];
} })(Y(({ theme: e5 }) => {
  let t5 = e5.palette.mode === `light` ? e5.palette.grey[700] : e5.palette.grey[300], n5 = e5.palette.mode === `light` ? e5.palette.common.black : e5.palette.common.white;
  return { maxWidth: `100%`, fontFamily: e5.typography.fontFamily, fontSize: e5.typography.pxToRem(13), display: `inline-flex`, alignItems: `center`, justifyContent: `center`, height: 32, lineHeight: 1.5, color: (e5.vars || e5).palette.text.primary, backgroundColor: (e5.vars || e5).palette.action.selected, borderRadius: 16, whiteSpace: `nowrap`, ...rs(e5, [`background-color`, `box-shadow`]), cursor: `unset`, outline: 0, textDecoration: `none`, border: 0, padding: 0, verticalAlign: `middle`, boxSizing: `border-box`, [`&.${$.disabled}`]: { opacity: (e5.vars || e5).palette.action.disabledOpacity, pointerEvents: `none` }, [`& .${$.avatar}`]: { marginLeft: 5, marginRight: -6, width: 24, height: 24, color: e5.vars ? e5.vars.palette.Chip.defaultAvatarColor : n5, fontSize: e5.typography.pxToRem(12) }, [`& .${$.icon}`]: { marginLeft: 5, marginRight: -6 }, [`& .${$.deleteIcon}`]: { WebkitTapHighlightColor: `transparent`, color: e5.alpha((e5.vars || e5).palette.text.primary, 0.26), fontSize: 22, cursor: `pointer`, margin: `0 5px 0 -6px`, "&:hover": { color: e5.alpha((e5.vars || e5).palette.text.primary, 0.4) } }, variants: [{ props: { color: `primary` }, style: { [`& .${$.avatar}`]: { color: (e5.vars || e5).palette.primary.contrastText, backgroundColor: (e5.vars || e5).palette.primary.dark } } }, { props: { color: `secondary` }, style: { [`& .${$.avatar}`]: { color: (e5.vars || e5).palette.secondary.contrastText, backgroundColor: (e5.vars || e5).palette.secondary.dark } } }, { props: { size: `small` }, style: { height: 24, [`& .${$.avatar}`]: { marginLeft: 4, marginRight: -4, width: 18, height: 18, fontSize: e5.typography.pxToRem(10) }, [`& .${$.icon}`]: { fontSize: 18, marginLeft: 4, marginRight: -4 }, [`& .${$.deleteIcon}`]: { fontSize: 16, marginRight: 4, marginLeft: -4 } } }, ...Object.entries(e5.palette).filter(lf([`contrastText`])).map(([t7]) => ({ props: { color: t7 }, style: { backgroundColor: (e5.vars || e5).palette[t7].main, color: (e5.vars || e5).palette[t7].contrastText, [`& .${$.deleteIcon}`]: { color: e5.alpha((e5.vars || e5).palette[t7].contrastText, 0.7), "&:hover, &:active": { color: (e5.vars || e5).palette[t7].contrastText } } } })), { props: (e7) => e7.iconColor === e7.color, style: { [`& .${$.icon}`]: { color: e5.vars ? e5.vars.palette.Chip.defaultIconColor : t5 } } }, { props: (e7) => e7.iconColor === e7.color && e7.color !== "default", style: { [`& .${$.icon}`]: { color: `inherit` } } }, { props: { onDelete: true }, style: !e5.focusVisible && { [`&.${$.focusVisible}`]: { backgroundColor: e5.alpha((e5.vars || e5).palette.action.selected, `${(e5.vars || e5).palette.action.selectedOpacity} + ${(e5.vars || e5).palette.action.focusOpacity}`) } } }, ...Object.entries(e5.palette).filter(lf([`dark`])).map(([t7]) => ({ props: { color: t7, onDelete: true }, style: !e5.focusVisible && { [`&.${$.focusVisible}`]: { background: (e5.vars || e5).palette[t7].dark } } })), { props: { clickable: true }, style: { userSelect: `none`, WebkitTapHighlightColor: `transparent`, cursor: `pointer`, "&:hover": { backgroundColor: e5.alpha((e5.vars || e5).palette.action.selected, `${(e5.vars || e5).palette.action.selectedOpacity} + ${(e5.vars || e5).palette.action.hoverOpacity}`) }, ...!e5.focusVisible && { [`&.${$.focusVisible}`]: { backgroundColor: e5.alpha((e5.vars || e5).palette.action.selected, `${(e5.vars || e5).palette.action.selectedOpacity} + ${(e5.vars || e5).palette.action.focusOpacity}`) } }, "&:active": { boxShadow: (e5.vars || e5).shadows[1] } } }, ...Object.entries(e5.palette).filter(lf([`dark`])).map(([t7]) => ({ props: { color: t7, clickable: true }, style: { "&:hover": { backgroundColor: (e5.vars || e5).palette[t7].dark }, ...!e5.focusVisible && { [`&.${$.focusVisible}`]: { backgroundColor: (e5.vars || e5).palette[t7].dark } } } })), { props: { variant: `outlined` }, style: { backgroundColor: `transparent`, border: e5.vars ? `1px solid ${e5.vars.palette.Chip.defaultBorder}` : `1px solid ${e5.palette.mode === `light` ? e5.palette.grey[400] : e5.palette.grey[700]}`, [`&.${$.clickable}:hover`]: { backgroundColor: (e5.vars || e5).palette.action.hover }, ...!e5.focusVisible && { [`&.${$.focusVisible}`]: { backgroundColor: (e5.vars || e5).palette.action.focus } }, [`& .${$.avatar}`]: { marginLeft: 4 }, [`& .${$.icon}`]: { marginLeft: 4 }, [`& .${$.deleteIcon}`]: { marginRight: 5 } } }, { props: { size: `small`, variant: `outlined` }, style: { [`& .${$.avatar}`]: { marginLeft: 2 }, [`& .${$.icon}`]: { marginLeft: 2 }, [`& .${$.deleteIcon}`]: { marginRight: 3 } } }, ...Object.entries(e5.palette).filter(lf()).map(([t7]) => ({ props: { variant: `outlined`, color: t7 }, style: { color: (e5.vars || e5).palette[t7].main, border: `1px solid ${e5.alpha((e5.vars || e5).palette[t7].main, 0.7)}`, [`&.${$.clickable}:hover`]: { backgroundColor: e5.alpha((e5.vars || e5).palette[t7].main, (e5.vars || e5).palette.action.hoverOpacity) }, ...!e5.focusVisible && { [`&.${$.focusVisible}`]: { backgroundColor: e5.alpha((e5.vars || e5).palette[t7].main, (e5.vars || e5).palette.action.focusOpacity) } }, [`& .${$.deleteIcon}`]: { color: e5.alpha((e5.vars || e5).palette[t7].main, 0.7), "&:hover, &:active": { color: (e5.vars || e5).palette[t7].main } } } }))] };
})), c0 = J(`span`, { name: `MuiChip`, slot: `Label` })({ overflow: `hidden`, textOverflow: `ellipsis`, paddingLeft: 12, paddingRight: 12, whiteSpace: `nowrap`, variants: [{ props: { variant: `outlined` }, style: { paddingLeft: 11, paddingRight: 11 } }, { props: { size: `small` }, style: { paddingLeft: 8, paddingRight: 8 } }, { props: { size: `small`, variant: `outlined` }, style: { paddingLeft: 7, paddingRight: 7 } }] });
function l0(e5) {
  return e5.key === `Backspace` || e5.key === `Delete`;
}
var u0 = t(function(e5, t5) {
  let n5 = X({ props: e5, name: `MuiChip` }), { avatar: r5, className: a5, clickable: s5, color: c5 = `default`, component: l5, deleteIcon: u5, disabled: d5 = false, icon: f5, label: p5, onClick: m5, onDelete: h5, onKeyDown: v2, onKeyUp: y2, size: x2 = `medium`, variant: S2 = `filled`, tabIndex: C2, skipFocusWhenDisabled: w2 = false, slots: T2 = {}, slotProps: E2 = {}, ...D2 } = n5, { nativeButton: O2, ...k2 } = D2, A2 = _a(_(null), t5), j2 = (e7) => {
    e7.stopPropagation(), h5(e7);
  }, M2 = (e7) => {
    e7.currentTarget === e7.target && l0(e7) && e7.preventDefault(), v2 && v2(e7);
  }, N2 = (e7) => {
    e7.currentTarget === e7.target && h5 && !d5 && l0(e7) && h5(e7), y2 && y2(e7);
  }, P2 = s5 !== false && m5 ? true : s5, F2 = P2 || h5 ? of : l5 || `div`, I2 = { ...n5, component: F2, disabled: d5, size: x2, color: c5, iconColor: b(f5) && f5.props.color || c5, onDelete: !!h5, clickable: P2, variant: S2 }, L2 = o0(I2), R2 = F2 === of ? { component: l5 || `div`, internalNativeButton: false, focusVisibleClassName: L2.focusVisible, ...h5 && { disableRipple: true }, ...O2 !== void 0 && { nativeButton: O2 } } : {}, ee2 = null;
  h5 && (ee2 = u5 && b(u5) ? i(u5, { className: G(u5.props.className, L2.deleteIcon), onClick: j2 }) : g(i0, { className: L2.deleteIcon, onClick: j2 }));
  let te2 = null;
  r5 && b(r5) && (te2 = i(r5, { className: G(L2.avatar, r5.props.className) }));
  let ne2 = null;
  f5 && b(f5) && (ne2 = i(f5, { className: G(L2.icon, f5.props.className) }));
  let z2 = { slots: T2, slotProps: E2 }, [B2, re2] = lu(`root`, { elementType: s0, externalForwardedProps: { ...z2, ...k2 }, ownerState: I2, shouldForwardComponentProp: true, ref: A2, className: G(L2.root, a5), additionalProps: { disabled: P2 && d5 ? true : void 0, tabIndex: w2 && d5 ? -1 : C2, ...R2 }, getSlotProps: (e7) => ({ ...e7, onClick: (t7) => {
    var _a2;
    (_a2 = e7.onClick) == null ? void 0 : _a2.call(e7, t7), m5 == null ? void 0 : m5(t7);
  }, onKeyDown: (t7) => {
    var _a2;
    (_a2 = e7.onKeyDown) == null ? void 0 : _a2.call(e7, t7), M2(t7);
  }, onKeyUp: (t7) => {
    var _a2;
    (_a2 = e7.onKeyUp) == null ? void 0 : _a2.call(e7, t7), N2(t7);
  } }) }), [V2, ie2] = lu(`label`, { elementType: c0, externalForwardedProps: z2, ownerState: I2, className: L2.label });
  return o(B2, { as: F2, ...re2, children: [te2 || ne2, g(V2, { ...ie2, children: p5 }), ee2] });
}), d0 = { entering: { opacity: 1 }, entered: { opacity: 1 }, exiting: { opacity: 0 }, exited: { opacity: 0 } }, f0 = { opacity: 0, visibility: `hidden` }, p0 = t(function(e5, t5) {
  let n5 = ma(), r5 = { enter: n5.transitions.duration.enteringScreen, exit: n5.transitions.duration.leavingScreen }, { addEndListener: a5, appear: o5 = true, children: s5, disablePrefersReducedMotion: c5 = false, easing: l5, in: u5, onEnter: d5, onEntered: f5, onEntering: p5, onExit: m5, onExited: h5, onExiting: v2, style: y2, timeout: b2 = r5, ...x2 } = e5, S2 = ru(n5.motion.reducedMotion, c5), C2 = _(null), w2 = _a(C2, d1(s5), t5), T2 = _o(C2, p5), E2 = _o(C2, (e7, t7) => {
    S2.shouldReduceMotion || so(e7);
    let r7 = ts({ style: y2, timeout: b2, easing: l5 }, { mode: `enter` }), i5 = S2.getTransitionTiming({ duration: r7.duration, delay: r7.delay });
    e7.style.transition = n5.transitions.create(`opacity`, { duration: i5.duration, easing: r7.easing, delay: i5.delay }), d5 && d5(e7, t7);
  }), D2 = _o(C2, f5), O2 = _o(C2, v2), k2 = _o(C2, (e7) => {
    let t7 = ts({ style: y2, timeout: b2, easing: l5 }, { mode: `exit` }), r7 = S2.getTransitionTiming({ duration: t7.duration, delay: t7.delay });
    e7.style.transition = n5.transitions.create(`opacity`, { duration: r7.duration, easing: t7.easing, delay: r7.delay }), m5 && m5(e7);
  }), A2 = _o(C2, (e7) => {
    e7.style.transition = ``, h5 && h5(e7);
  });
  return g(dl, { appear: o5, in: u5, nodeRef: C2, onEnter: E2, onEntered: D2, onEntering: T2, onExit: k2, onExited: A2, onExiting: O2, addEndListener: a5 ? (e7) => {
    a5(C2.current, e7);
  } : void 0, reduceMotion: S2.shouldReduceMotion, timeout: b2, ...x2, children: (e7, { ownerState: t7, ...n7 }) => {
    let r7 = es(e7, u5, d0, f0, y2, s5.props.style);
    return i(s5, { style: r7, ref: w2, ...n7 });
  } });
});
function m0(e5) {
  return L(`MuiBackdrop`, e5);
}
var h0 = F(`MuiBackdrop`, [`root`, `invisible`]), g0 = (e5) => {
  let { classes: t5, invisible: n5 } = e5;
  return W({ root: [`root`, n5 && `invisible`] }, m0, t5);
}, _0 = J(`div`, { name: `MuiBackdrop`, slot: `Root`, overridesResolver: (e5, t5) => {
  let { ownerState: n5 } = e5;
  return [t5.root, n5.invisible && t5.invisible];
} })({ position: `fixed`, display: `flex`, alignItems: `center`, justifyContent: `center`, right: 0, bottom: 0, top: 0, left: 0, backgroundColor: `rgba(0, 0, 0, 0.5)`, WebkitTapHighlightColor: `transparent`, variants: [{ props: { invisible: true }, style: { backgroundColor: `transparent` } }] }), ev = t(function(e5, t5) {
  let n5 = X({ props: e5, name: `MuiBackdrop` }), { children: r5, className: i5, component: a5 = `div`, invisible: o5 = false, open: s5, slotProps: c5 = {}, slots: l5 = {}, transitionDuration: u5, ...d5 } = n5, f5 = { ...n5, component: a5, invisible: o5 }, p5 = g0(f5), m5 = { component: a5, slots: l5, slotProps: c5 }, [h5, _5] = lu(`root`, { elementType: _0, externalForwardedProps: m5, className: G(p5.root, i5), ownerState: f5 }), [v2, y2] = lu(`transition`, { elementType: p0, externalForwardedProps: m5, ownerState: f5 });
  return g(v2, { in: s5, timeout: u5, ...d5, ...y2, children: g(h5, { ..._5, ref: t5, children: r5 }) });
});
function tv(e5) {
  return L(`MuiButton`, e5);
}
var nv = F(`MuiButton`, `root.text.outlined.contained.disableElevation.focusVisible.disabled.colorInherit.colorPrimary.colorSecondary.colorSuccess.colorError.colorInfo.colorWarning.sizeMedium.sizeSmall.sizeLarge.fullWidth.startIcon.endIcon.icon.loading.loadingWrapper.loadingIconPlaceholder.loadingIndicator.loadingPositionCenter.loadingPositionStart.loadingPositionEnd`.split(`.`)), rv = r({}), iv = r(void 0), av = (e5) => {
  let { color: t5, disableElevation: n5, fullWidth: r5, size: i5, variant: a5, loading: o5, loadingPosition: s5, classes: c5 } = e5, l5 = { root: [`root`, o5 && `loading`, a5, `size${Z(i5)}`, `color${Z(t5)}`, n5 && `disableElevation`, r5 && `fullWidth`, o5 && `loadingPosition${Z(s5)}`], startIcon: [`icon`, `startIcon`], endIcon: [`icon`, `endIcon`], loadingIndicator: [`loadingIndicator`], loadingWrapper: [`loadingWrapper`] }, u5 = W(l5, tv, c5);
  return { ...c5, ...u5 };
}, ov = [{ props: { size: `small` }, style: { "& > *:nth-of-type(1)": { fontSize: 18 } } }, { props: { size: `medium` }, style: { "& > *:nth-of-type(1)": { fontSize: 20 } } }, { props: { size: `large` }, style: { "& > *:nth-of-type(1)": { fontSize: 22 } } }], sv = J(of, { shouldForwardProp: (e5) => ga(e5) || e5 === `classes`, name: `MuiButton`, slot: `Root`, overridesResolver: (e5, t5) => {
  let { ownerState: n5 } = e5;
  return [t5.root, t5[n5.variant], t5[`size${Z(n5.size)}`], n5.color === `inherit` && t5.colorInherit, n5.disableElevation && t5.disableElevation, n5.fullWidth && t5.fullWidth, n5.loading && t5.loading];
} })(Y(({ theme: e5 }) => {
  var _a2, _b2;
  let t5 = e5.palette.mode === `light` ? e5.palette.grey[300] : e5.palette.grey[800], n5 = e5.palette.mode === `light` ? e5.palette.grey.A100 : e5.palette.grey[700];
  return { ...e5.typography.button, minWidth: 64, padding: `6px 16px`, border: 0, borderRadius: (e5.vars || e5).shape.borderRadius, ...rs(e5, [`background-color`, `box-shadow`, `border-color`, `color`], { duration: e5.transitions.duration.short }), "&:hover": { textDecoration: `none` }, [`&.${nv.disabled}`]: { color: (e5.vars || e5).palette.action.disabled }, variants: [{ props: { variant: `contained` }, style: { color: `var(--variant-containedColor)`, backgroundColor: `var(--variant-containedBg)`, boxShadow: (e5.vars || e5).shadows[2], "&:hover": { boxShadow: (e5.vars || e5).shadows[4], "@media (hover: none)": { boxShadow: (e5.vars || e5).shadows[2] } }, "&:active": { boxShadow: (e5.vars || e5).shadows[8] }, [`&.${nv.focusVisible}`]: { ...e5.focusVisible, boxShadow: ((_a2 = e5.focusVisible) == null ? void 0 : _a2.boxShadow) ? `${(e5.vars || e5).shadows[6]}, ${e5.focusVisible.boxShadow}` : (e5.vars || e5).shadows[6] }, [`&.${nv.disabled}`]: { color: (e5.vars || e5).palette.action.disabled, boxShadow: (e5.vars || e5).shadows[0], backgroundColor: (e5.vars || e5).palette.action.disabledBackground } } }, { props: { variant: `outlined` }, style: { padding: `5px 15px`, border: `1px solid currentColor`, borderColor: `var(--variant-outlinedBorder, currentColor)`, backgroundColor: `var(--variant-outlinedBg)`, color: `var(--variant-outlinedColor)`, [`&.${nv.disabled}`]: { border: `1px solid ${(e5.vars || e5).palette.action.disabledBackground}` } } }, { props: { variant: `text` }, style: { padding: `6px 8px`, color: `var(--variant-textColor)`, backgroundColor: `var(--variant-textBg)` } }, ...Object.entries(e5.palette).filter(lf()).map(([t7]) => ({ props: { color: t7 }, style: { "--variant-textColor": (e5.vars || e5).palette[t7].main, "--variant-outlinedColor": (e5.vars || e5).palette[t7].main, "--variant-outlinedBorder": e5.alpha((e5.vars || e5).palette[t7].main, 0.5), "--variant-containedColor": (e5.vars || e5).palette[t7].contrastText, "--variant-containedBg": (e5.vars || e5).palette[t7].main, "@media (hover: hover)": { "&:hover": { "--variant-containedBg": (e5.vars || e5).palette[t7].dark, "--variant-textBg": e5.alpha((e5.vars || e5).palette[t7].main, (e5.vars || e5).palette.action.hoverOpacity), "--variant-outlinedBorder": (e5.vars || e5).palette[t7].main, "--variant-outlinedBg": e5.alpha((e5.vars || e5).palette[t7].main, (e5.vars || e5).palette.action.hoverOpacity) } } } })), { props: { color: `inherit` }, style: { color: `inherit`, borderColor: `currentColor`, "--variant-containedBg": e5.vars ? e5.vars.palette.Button.inheritContainedBg : t5, "@media (hover: hover)": { "&:hover": { "--variant-containedBg": e5.vars ? e5.vars.palette.Button.inheritContainedHoverBg : n5, "--variant-textBg": e5.alpha((e5.vars || e5).palette.text.primary, (e5.vars || e5).palette.action.hoverOpacity), "--variant-outlinedBg": e5.alpha((e5.vars || e5).palette.text.primary, (e5.vars || e5).palette.action.hoverOpacity) } } } }, { props: { size: `small`, variant: `text` }, style: { padding: `4px 5px`, fontSize: e5.typography.pxToRem(13) } }, { props: { size: `large`, variant: `text` }, style: { padding: `8px 11px`, fontSize: e5.typography.pxToRem(15) } }, { props: { size: `small`, variant: `outlined` }, style: { padding: `3px 9px`, fontSize: e5.typography.pxToRem(13) } }, { props: { size: `large`, variant: `outlined` }, style: { padding: `7px 21px`, fontSize: e5.typography.pxToRem(15) } }, { props: { size: `small`, variant: `contained` }, style: { padding: `4px 10px`, fontSize: e5.typography.pxToRem(13) } }, { props: { size: `large`, variant: `contained` }, style: { padding: `8px 22px`, fontSize: e5.typography.pxToRem(15) } }, { props: { disableElevation: true }, style: { boxShadow: `none`, "&:hover": { boxShadow: `none` }, [`&.${nv.focusVisible}`]: { boxShadow: ((_b2 = e5.focusVisible) == null ? void 0 : _b2.boxShadow) ?? `none` }, "&:active": { boxShadow: `none` }, [`&.${nv.disabled}`]: { boxShadow: `none` } } }, { props: { fullWidth: true }, style: { width: `100%` } }, { props: { loading: true, loadingPosition: `center` }, style: { ...rs(e5, [`background-color`, `box-shadow`, `border-color`], { duration: e5.transitions.duration.short }), [`&.${nv.loading}`]: { color: `transparent` } } }] };
})), cv = J(`span`, { name: `MuiButton`, slot: `StartIcon`, overridesResolver: (e5, t5) => {
  let { ownerState: n5 } = e5;
  return [t5.startIcon, n5.loading && t5.startIconLoadingStart];
} })(({ theme: e5 }) => ({ display: `inherit`, alignItems: `center`, marginRight: 8, marginLeft: -4, "&::before": { content: `"\\200b"`, width: 0, overflow: `hidden` }, variants: [{ props: { size: `small` }, style: { marginLeft: -2 } }, { props: { loadingPosition: `start`, loading: true }, style: { ...rs(e5, [`opacity`], { duration: e5.transitions.duration.short }), opacity: 0 } }, { props: { loadingPosition: `start`, loading: true, fullWidth: true }, style: { marginRight: -8 } }, ...ov] })), lv = J(`span`, { name: `MuiButton`, slot: `EndIcon`, overridesResolver: (e5, t5) => {
  let { ownerState: n5 } = e5;
  return [t5.endIcon, n5.loading && t5.endIconLoadingEnd];
} })(({ theme: e5 }) => ({ display: `inherit`, marginRight: -4, marginLeft: 8, variants: [{ props: { size: `small` }, style: { marginRight: -2 } }, { props: { loadingPosition: `end`, loading: true }, style: { ...rs(e5, [`opacity`], { duration: e5.transitions.duration.short }), opacity: 0 } }, { props: { loadingPosition: `end`, loading: true, fullWidth: true }, style: { marginLeft: -8 } }, ...ov] })), uv = J(`span`, { name: `MuiButton`, slot: `LoadingIndicator` })(({ theme: e5 }) => ({ display: `none`, position: `absolute`, visibility: `visible`, variants: [{ props: { loading: true }, style: { display: `flex` } }, { props: { loadingPosition: `start` }, style: { left: 14 } }, { props: { loadingPosition: `start`, size: `small` }, style: { left: 10 } }, { props: { variant: `text`, loadingPosition: `start` }, style: { left: 6 } }, { props: { loadingPosition: `center` }, style: { left: `50%`, transform: `translate(-50%)`, color: (e5.vars || e5).palette.action.disabled } }, { props: { loadingPosition: `end` }, style: { right: 14 } }, { props: { loadingPosition: `end`, size: `small` }, style: { right: 10 } }, { props: { variant: `text`, loadingPosition: `end` }, style: { right: 6 } }, { props: { loadingPosition: `start`, fullWidth: true }, style: { position: `relative`, left: -10 } }, { props: { loadingPosition: `end`, fullWidth: true }, style: { position: `relative`, right: -10 } }] })), dv = J(`span`, { name: `MuiButton`, slot: `LoadingIconPlaceholder` })({ display: `inline-block`, width: `1em`, height: `1em` }), fv = t(function(e5, t5) {
  let n5 = a(rv), r5 = a(iv), i5 = X({ props: ue(n5, e5), name: `MuiButton` }), { children: s5, color: c5 = `primary`, component: l5 = `button`, className: u5, disabled: d5 = false, disableElevation: f5 = false, disableFocusRipple: p5 = false, endIcon: m5, focusVisibleClassName: h5, fullWidth: _5 = false, id: v2, loading: y2 = null, loadingIndicator: b2, loadingPosition: x2 = `center`, size: S2 = `medium`, startIcon: C2, type: w2, variant: T2 = `text`, ...E2 } = i5, D2 = tl(v2), O2 = b2 ?? g(ip, { "aria-labelledby": D2, color: `inherit`, size: 16 }), k2 = { ...i5, color: c5, component: l5, disabled: d5, disableElevation: f5, disableFocusRipple: p5, fullWidth: _5, loading: y2, loadingIndicator: O2, loadingPosition: x2, size: S2, type: w2, variant: T2 }, A2 = av(k2), j2 = (C2 || y2 && x2 === `start`) && g(cv, { className: A2.startIcon, ownerState: k2, children: C2 || g(dv, { className: A2.loadingIconPlaceholder, ownerState: k2 }) }), M2 = (m5 || y2 && x2 === `end`) && g(lv, { className: A2.endIcon, ownerState: k2, children: m5 || g(dv, { className: A2.loadingIconPlaceholder, ownerState: k2 }) }), N2 = r5 || ``, P2 = typeof y2 == `boolean` ? g(`span`, { className: A2.loadingWrapper, style: { display: `contents` }, children: y2 && g(uv, { className: A2.loadingIndicator, ownerState: k2, children: O2 }) }) : null, { root: F2, ...I2 } = A2;
  return o(sv, { ownerState: k2, className: G(n5.className, A2.root, u5, N2), component: l5, disabled: d5 || y2, focusRipple: !p5, focusVisibleClassName: G(A2.focusVisible, h5), ref: t5, internalNativeButton: true, type: w2, id: y2 ? D2 : v2, ...E2, classes: I2, children: [j2, x2 !== `end` && P2, s5, x2 === `end` && P2, M2] });
});
function pv(e5 = window) {
  let t5 = e5.document.documentElement.clientWidth;
  return e5.innerWidth - t5;
}
function mv(e5, t5) {
  t5 ? e5.setAttribute(`aria-hidden`, `true`) : e5.removeAttribute(`aria-hidden`);
}
function hv(e5) {
  return parseFloat(la(e5).getComputedStyle(e5).paddingRight) || 0;
}
function gv(e5, t5) {
  let n5 = /* @__PURE__ */ new Set(), r5 = e5;
  for (; r5 && r5 !== t5; ) n5.add(r5), r5 = r5.parentElement;
  return r5 === t5 ? n5 : /* @__PURE__ */ new Set();
}
function _v(e5, t5, n5, r5) {
  [].forEach.call(e5.children, (e7) => {
    e7 === t5 || (function(e9) {
      let t7 = [`TEMPLATE`, `SCRIPT`, `STYLE`, `LINK`, `MAP`, `META`, `NOSCRIPT`, `PICTURE`, `COL`, `COLGROUP`, `PARAM`, `SLOT`, `SOURCE`, `TRACK`].includes(e9.tagName), n7 = e9.tagName === `INPUT` && e9.getAttribute(`type`) === `hidden`;
      return t7 || n7;
    })(e7) || (n5.has(e7) ? _v(e7, t5, n5, r5) : r5.add(e7));
  });
}
function ey(e5) {
  let { container: t5, modals: n5 } = e5, r5 = n5[n5.length - 1].modalRef, i5 = /* @__PURE__ */ new Set();
  _v(t5, r5, gv(r5, t5), i5), i5.forEach((t7) => {
    !e5.hiddenSet.has(t7) && t7.getAttribute(`aria-hidden`) === `true` && i5.delete(t7);
  }), e5.hiddenSet.forEach((e7) => {
    i5.has(e7) || mv(e7, false);
  }), i5.forEach((e7) => mv(e7, true)), r5 && mv(r5, false), e5.hiddenSet = i5;
}
function ty(e5, t5) {
  let n5 = [], r5 = e5.container;
  if (!t5.disableScrollLock) {
    let e7;
    if (r5.parentNode instanceof DocumentFragment) e7 = ca(r5).body;
    else {
      let t7 = r5.parentElement, n7 = la(r5);
      e7 = (t7 == null ? void 0 : t7.nodeName) === `HTML` && n7.getComputedStyle(t7).overflowY === `scroll` ? t7 : r5;
    }
    if ((function(e9) {
      let t7 = ca(e9);
      return e9 === t7.body || e9 === t7.documentElement ? la(e9).innerWidth > t7.documentElement.clientWidth : e9.scrollHeight > e9.clientHeight;
    })(e7)) {
      let t7 = pv(la(e7));
      n5.push({ value: e7.style.paddingRight, property: `padding-right`, el: e7 }), e7.style.paddingRight = `${hv(e7) + t7}px`;
      let i5 = ca(r5).querySelectorAll(`.mui-fixed`);
      [].forEach.call(i5, (e9) => {
        n5.push({ value: e9.style.paddingRight, property: `padding-right`, el: e9 }), e9.style.paddingRight = `${hv(e9) + t7}px`;
      });
    }
    n5.push({ value: e7.style.overflow, property: `overflow`, el: e7 }, { value: e7.style.overflowX, property: `overflow-x`, el: e7 }, { value: e7.style.overflowY, property: `overflow-y`, el: e7 }), e7.style.overflow = `hidden`;
  }
  return () => {
    n5.forEach(({ value: e7, el: t7, property: n7 }) => {
      e7 ? t7.style.setProperty(n7, e7) : t7.style.removeProperty(n7);
    });
  };
}
var ny = class {
  containers = [];
  modals = [];
  add(e5, t5) {
    let n5 = this.modals.indexOf(e5);
    if (n5 !== -1) return n5;
    n5 = this.modals.length, this.modals.push(e5), e5.modalRef && mv(e5.modalRef, false);
    let r5 = this.containers.findIndex((e7) => e7.container === t5);
    if (r5 !== -1) return this.containers[r5].modals.push(e5), ey(this.containers[r5]), n5;
    let i5 = { modals: [e5], container: t5, restore: null, hiddenSet: /* @__PURE__ */ new Set() };
    return this.containers.push(i5), ey(i5), n5;
  }
  mount(e5, t5) {
    let n5 = this.containers.findIndex((t7) => t7.modals.includes(e5)), r5 = this.containers[n5];
    r5.restore || (r5.restore = ty(r5, t5));
  }
  remove(e5, t5 = true) {
    let n5 = this.modals.indexOf(e5);
    if (n5 === -1) return n5;
    let r5 = this.containers.findIndex((t7) => t7.modals.includes(e5)), i5 = this.containers[r5];
    return i5.modals.splice(i5.modals.indexOf(e5), 1), this.modals.splice(n5, 1), i5.modals.length === 0 ? (i5.restore && i5.restore(), e5.modalRef && mv(e5.modalRef, t5), i5.hiddenSet.forEach((e7) => mv(e7, false)), i5.hiddenSet.clear(), this.containers.splice(r5, 1)) : (ey(i5), e5.modalRef && mv(e5.modalRef, t5)), n5;
  }
  isTopModal(e5) {
    return this.modals.length > 0 && this.modals[this.modals.length - 1] === e5;
  }
}, ry = _p, iy = `data-mui-focusable`;
function ay(e5) {
  return e5 ? e5.hasAttribute(`data-mui-focusable`) ? e5 : e5.querySelector(`[${iy}]`) : null;
}
var oy = `input,select,textarea,a[href],button,[tabindex],audio[controls],video[controls],[contenteditable]:not([contenteditable="false"])`;
function sy(e5) {
  let t5 = parseInt(e5.getAttribute(`tabindex`) || ``, 10);
  return Number.isNaN(t5) ? e5.contentEditable === `true` || (e5.nodeName === `AUDIO` || e5.nodeName === `VIDEO` || e5.nodeName === `DETAILS`) && e5.getAttribute(`tabindex`) === null ? 0 : e5.tabIndex : t5;
}
function cy(e5) {
  if (e5.tagName !== `INPUT` || e5.type !== `radio` || !e5.name) return false;
  let t5 = (t7) => e5.ownerDocument.querySelector(`input[type="radio"]${t7}`), n5 = t5(`[name="${e5.name}"]:checked`);
  return (n5 || (n5 = t5(`[name="${e5.name}"]`))) !== e5;
}
function ly(e5) {
  let t5 = [], n5 = [];
  return Array.from(e5.querySelectorAll(oy)).forEach((e7, r5) => {
    let i5 = sy(e7);
    i5 !== -1 && !(e7.disabled || e7.tagName === `INPUT` && e7.type === `hidden` || cy(e7)) && (i5 === 0 ? t5.push(e7) : n5.push({ documentOrder: r5, tabIndex: i5, node: e7 }));
  }), n5.sort((e7, t7) => e7.tabIndex === t7.tabIndex ? e7.documentOrder - t7.documentOrder : e7.tabIndex - t7.tabIndex).map((e7) => e7.node).concat(t5);
}
function uy() {
  return true;
}
function dy(e5) {
  let { children: t5, disableAutoFocus: n5 = false, disableEnforceFocus: r5 = false, disableRestoreFocus: a5 = false, getTabbable: s5 = ly, isEnabled: c5 = uy, open: u5 } = e5, d5 = _(false), p5 = _(null), m5 = _(null), h5 = _(null), v2 = _(null), y2 = _(null), b2 = _(false), x2 = _(null), S2 = oa(d1(t5), x2), C2 = _(null);
  f(() => {
    u5 && x2.current && (b2.current = !n5 || ry(x2.current, ro(ca(x2.current))));
  }, [n5, u5]), f(() => {
    d5.current = false;
    let e7 = v2.current;
    if (v2.current = null, !u5 || !x2.current) return;
    let t7 = x2.current, n7 = ca(t7), r7 = ro(n7), i5 = ay(t7) ?? t7;
    return ry(t7, r7) || (i5.hasAttribute(`tabIndex`) || i5.setAttribute(`tabIndex`, `-1`), e7 && ry(t7, e7) && e7.focus(), b2.current && !ry(t7, ro(n7)) && i5.focus()), () => {
      if (!a5 && h5.current) {
        let e9 = ro(n7);
        ry(t7, e9) && (v2.current = e9), d5.current = true, h5.current.focus(), h5.current = null;
      }
    };
  }, [u5]), f(() => {
    if (!u5 || !x2.current) return;
    let e7 = ca(x2.current), t7 = (t9) => {
      if (C2.current = t9, r5 || !c5() || t9.key !== `Tab`) return;
      let n9 = x2.current, i7 = ro(e7);
      if (n9 === null) return;
      let a7 = ay(n9);
      if (i7 === n9 || i7 === a7) {
        let e9 = s5(n9);
        if (e9.length === 0) return;
        t9.preventDefault(), t9.shiftKey ? e9[e9.length - 1].focus() : e9[0].focus();
      } else if (ry(n9, i7)) {
        let e9 = s5(n9), r7 = e9.indexOf(i7);
        if (r7 === -1 || !e9.some((e10) => sy(e10) > 0)) return;
        t9.preventDefault();
        let a9 = 0;
        a9 = t9.shiftKey ? r7 <= 0 ? e9.length - 1 : r7 - 1 : r7 === e9.length - 1 ? 0 : r7 + 1, e9[a9].focus();
      }
    }, n7 = () => {
      var _a2, _b2;
      let t9 = x2.current;
      if (t9 === null) return;
      let n9 = ro(e7);
      if (!e7.hasFocus() || !c5() || d5.current) {
        d5.current = false;
        return;
      }
      if (ry(t9, n9) || r5 && n9 !== p5.current && n9 !== m5.current) return;
      if (n9 !== y2.current) y2.current = null;
      else if (y2.current !== null) return;
      if (!b2.current) return;
      let i7 = [];
      if ((n9 === p5.current || n9 === m5.current) && (i7 = s5(x2.current)), i7.length > 0) {
        let e9 = !!(((_a2 = C2.current) == null ? void 0 : _a2.shiftKey) && ((_b2 = C2.current) == null ? void 0 : _b2.key) === `Tab`), t10 = i7[0], n10 = i7[i7.length - 1];
        typeof t10 != `string` && typeof n10 != `string` && (e9 ? n10.focus() : t10.focus());
      } else t9.focus();
    };
    e7.addEventListener(`focusin`, n7), e7.addEventListener(`keydown`, t7, true);
    let i5 = setInterval(() => {
      let t9 = ro(e7);
      t9 && t9.tagName === `BODY` && n7();
    }, 50);
    return () => {
      clearInterval(i5), e7.removeEventListener(`focusin`, n7), e7.removeEventListener(`keydown`, t7, true);
    };
  }, [n5, r5, a5, c5, u5, s5]);
  let w2 = (e7) => {
    h5.current === null && (h5.current = e7.relatedTarget), b2.current = true, y2.current = e7.target;
    let n7 = t5.props.onFocus;
    n7 && n7(e7);
  }, T2 = (e7) => {
    h5.current === null && (h5.current = e7.relatedTarget), b2.current = true;
  };
  return o(l, { children: [g(`div`, { tabIndex: u5 ? 0 : -1, onFocus: T2, ref: p5, "data-testid": `sentinelStart` }), i(t5, { ref: S2, onFocus: w2 }), g(`div`, { tabIndex: u5 ? 0 : -1, onFocus: T2, ref: m5, "data-testid": `sentinelEnd` })] });
}
var fy = () => {
}, py = new ny();
function my(e5) {
  var t5;
  let { container: n5, disableScrollLock: r5 = false, closeAfterTransition: i5 = false, onTransitionEnter: a5, onTransitionExited: o5, children: c5, onClose: l5, open: u5, rootRef: d5 } = e5, p5 = _({}), h5 = _(null), g5 = _(null), v2 = _(null), y2 = oa(v2, d5), [b2, x2] = s(!u5), S2 = (t5 = c5) ? t5.props.hasOwnProperty(`in`) : false, C2 = true;
  (e5[`aria-hidden`] === `false` || e5[`aria-hidden`] === false) && (C2 = false);
  let w2 = () => ca(h5.current), T2 = () => (p5.current.modalRef = v2.current, p5.current.mount = h5.current, p5.current), E2 = () => {
    py.mount(T2(), { disableScrollLock: r5 }), v2.current && (v2.current.scrollTop = 0);
  }, D2 = sa(() => {
    var e7;
    let t7 = (typeof (e7 = n5) == `function` ? e7() : e7) || w2().body;
    py.add(T2(), t7), v2.current && E2();
  }), O2 = () => py.isTopModal(T2()), k2 = sa((e7) => {
    h5.current = e7, e7 && (g5.current = e7, u5 && O2() ? E2() : v2.current && mv(v2.current, C2));
  }), A2 = m(() => {
    py.remove(T2(), C2);
  }, [C2]);
  f(() => () => {
    A2();
  }, [A2]), f(() => {
    u5 ? D2() : S2 && i5 || A2();
  }, [u5, A2, S2, i5, D2]);
  let j2 = (e7) => (t7) => {
    var _a2;
    (_a2 = e7.onKeyDown) == null ? void 0 : _a2.call(e7, t7), t7.key === `Escape` && t7.which !== 229 && O2() && (t7.stopPropagation(), l5 && l5(t7, `escapeKeyDown`));
  }, M2 = (e7) => (t7) => {
    var _a2;
    (_a2 = e7.onClick) == null ? void 0 : _a2.call(e7, t7), t7.target === t7.currentTarget && l5 && l5(t7, `backdropClick`);
  };
  return { getRootProps: (t7 = {}) => {
    let n7 = ou(e5);
    delete n7.onTransitionEnter, delete n7.onTransitionExited;
    let r7 = { ...n7, ...t7 };
    return { role: `presentation`, ...r7, onKeyDown: j2(r7), ref: y2 };
  }, getBackdropProps: (e7 = {}) => {
    let t7 = e7;
    return { "aria-hidden": true, ...t7, onClick: M2(t7), open: u5 };
  }, getTransitionProps: () => ({ onEnter: lc(() => {
    x2(false), a5 && a5();
  }, (c5 == null ? void 0 : c5.props.onEnter) ?? fy), onExited: lc(() => {
    x2(true), o5 && o5(), i5 && A2();
  }, (c5 == null ? void 0 : c5.props.onExited) ?? fy) }), rootRef: y2, portalRef: k2, portalContainer: !u5 && S2 && !b2 ? g5.current ?? n5 : n5, isTopModal: O2, exited: b2, hasTransition: S2 };
}
function hy(e5) {
  return L(`MuiModal`, e5);
}
var gy = F(`MuiModal`, [`root`, `hidden`, `backdrop`]), _y = (e5) => {
  let { open: t5, exited: n5, classes: r5 } = e5;
  return W({ root: [`root`, !t5 && n5 && `hidden`], backdrop: [`backdrop`] }, hy, r5);
}, e22 = J(`div`, { name: `MuiModal`, slot: `Root`, overridesResolver: (e5, t5) => {
  let { ownerState: n5 } = e5;
  return [t5.root, !n5.open && n5.exited && t5.hidden];
} })(Y(({ theme: e5 }) => ({ position: `fixed`, zIndex: (e5.vars || e5).zIndex.modal, right: 0, bottom: 0, top: 0, left: 0, variants: [{ props: ({ ownerState: e7 }) => !e7.open && e7.exited, style: { visibility: `hidden` } }] }))), t2 = J(ev, { name: `MuiModal`, slot: `Backdrop` })({ zIndex: -1 }), n2 = t(function(e5, t5) {
  let n5 = X({ name: `MuiModal`, props: e5 }), { classes: r5, className: a5, closeAfterTransition: s5 = false, children: c5, container: l5, component: u5, disableAutoFocus: d5 = false, disableEnforceFocus: f5 = false, disablePortal: p5 = false, disableRestoreFocus: m5 = false, disableScrollLock: h5 = false, hideBackdrop: _5 = false, keepMounted: v2 = false, onClose: y2, onTransitionEnter: b2, onTransitionExited: x2, open: S2, slotProps: C2 = {}, slots: w2 = {}, theme: T2, ...E2 } = n5, D2 = { ...n5, closeAfterTransition: s5, disableAutoFocus: d5, disableEnforceFocus: f5, disablePortal: p5, disableRestoreFocus: m5, disableScrollLock: h5, hideBackdrop: _5, keepMounted: v2 }, { getRootProps: O2, getBackdropProps: k2, getTransitionProps: A2, portalRef: j2, portalContainer: M2, isTopModal: N2, exited: P2, hasTransition: F2 } = my({ ...D2, rootRef: t5 }), I2 = { ...D2, exited: P2 }, L2 = _y(I2), R2 = {};
  if (c5.props.tabIndex === void 0 && (R2.tabIndex = `-1`), F2) {
    let { onEnter: e7, onExited: t7 } = A2();
    R2.onEnter = e7, R2.onExited = t7;
  }
  let ee2 = { slots: w2, slotProps: C2 }, [te2, ne2] = lu(`root`, { ref: t5, elementType: e22, externalForwardedProps: { ...ee2, ...E2, component: u5 }, getSlotProps: O2, ownerState: I2, className: G(a5, L2 == null ? void 0 : L2.root, !I2.open && I2.exited && (L2 == null ? void 0 : L2.hidden)) }), [z2, B2] = lu(`backdrop`, { elementType: t2, externalForwardedProps: ee2, shouldForwardComponentProp: true, getSlotProps: (e7) => k2({ ...e7, onClick: (t7) => {
    (e7 == null ? void 0 : e7.onClick) && e7.onClick(t7);
  } }), className: L2 == null ? void 0 : L2.backdrop, ownerState: I2 });
  return !v2 && !S2 && (!F2 || P2) ? null : g(f1, { ref: j2, container: M2, disablePortal: p5, children: o(te2, { ...ne2, children: [_5 ? null : g(z2, { ...B2 }), g(dy, { disableEnforceFocus: f5, disableAutoFocus: d5, disableRestoreFocus: m5, isEnabled: N2, open: S2, children: i(c5, R2) })] }) });
});
function r2(e5) {
  return L(`MuiDialog`, e5);
}
var i2 = F(`MuiDialog`, [`root`, `backdrop`, `scrollPaper`, `scrollBody`, `container`, `paper`, `paperWidthFalse`, `paperWidthXs`, `paperWidthSm`, `paperWidthMd`, `paperWidthLg`, `paperWidthXl`, `paperFullWidth`, `paperFullScreen`]), a2 = r({}), o2 = J(ev, { name: `MuiDialog`, slot: `Backdrop` })({ zIndex: -1 }), s2 = (e5) => {
  let { classes: t5, scroll: n5, maxWidth: r5, fullWidth: i5, fullScreen: a5 } = e5, o5 = { root: [`root`], backdrop: [`backdrop`], container: [`container`, `scroll${Z(n5)}`], paper: [`paper`, `paperWidth${Z(String(r5))}`, i5 && `paperFullWidth`, a5 && `paperFullScreen`] };
  return W(o5, r2, t5);
}, c2 = J(n2, { name: `MuiDialog`, slot: `Root` })({ "@media print": { position: `absolute !important` } }), l2 = J(`div`, { name: `MuiDialog`, slot: `Container`, overridesResolver: (e5, t5) => {
  let { ownerState: n5 } = e5;
  return [t5.container, t5[`scroll${Z(n5.scroll)}`]];
} })({ height: `100%`, "@media print": { height: `auto` }, outline: 0, variants: [{ props: { scroll: `paper` }, style: { display: `flex`, justifyContent: `center`, alignItems: `center` } }, { props: { scroll: `body` }, style: { overflowY: `auto`, overflowX: `hidden`, textAlign: `center`, "&::after": { content: `""`, display: `inline-block`, verticalAlign: `middle`, height: `100%`, width: `0` } } }] }), u2 = J(mu, { name: `MuiDialog`, slot: `Paper`, overridesResolver: (e5, t5) => {
  let { ownerState: n5 } = e5;
  return [t5.paper, t5[`paperWidth${Z(String(n5.maxWidth))}`], n5.fullWidth && t5.paperFullWidth, n5.fullScreen && t5.paperFullScreen];
} })(Y(({ theme: e5 }) => ({ "--_dialogMargin": `32px`, margin: `var(--_dialogMargin)`, position: `relative`, overflowY: `auto`, outline: 0, "@media print": { overflowY: `visible`, boxShadow: `none` }, variants: [{ props: { scroll: `paper` }, style: { display: `flex`, flexDirection: `column`, maxHeight: `calc(100% - 2*var(--_dialogMargin))` } }, { props: { scroll: `body` }, style: { display: `inline-block`, verticalAlign: `middle`, textAlign: `initial` } }, { props: ({ ownerState: e7 }) => !e7.maxWidth, style: { maxWidth: `calc(100% - 2*var(--_dialogMargin))` } }, { props: { maxWidth: `xs` }, style: { maxWidth: e5.breakpoints.unit === `px` ? Math.max(e5.breakpoints.values.xs, 444) : `max(${e5.breakpoints.values.xs}${e5.breakpoints.unit}, 444px)` } }, { props: { maxWidth: `xs`, scroll: `body` }, style: { [e5.breakpoints.down(Math.max(e5.breakpoints.values.xs, 444) + 64)]: { maxWidth: `calc(100% - 64px)` } } }, ...Object.keys(e5.breakpoints.values).filter((e7) => e7 !== `xs`).map((t5) => ({ props: { maxWidth: t5 }, style: { maxWidth: `${e5.breakpoints.values[t5]}${e5.breakpoints.unit}` } })), ...Object.keys(e5.breakpoints.values).filter((e7) => e7 !== `xs`).map((t5) => ({ props: { maxWidth: t5, scroll: `body` }, style: { [e5.breakpoints.down(e5.breakpoints.values[t5] + 64)]: { maxWidth: `calc(100% - 64px)` } } })), { props: ({ ownerState: e7 }) => e7.fullWidth, style: { width: `calc(100% - 2*var(--_dialogMargin))` } }, { props: ({ ownerState: e7 }) => e7.fullScreen, style: { margin: 0, width: `100%`, maxWidth: `100%`, height: `100%`, maxHeight: `none`, borderRadius: 0 } }, { props: ({ ownerState: e7 }) => e7.fullScreen && e7.scroll === `body`, style: { margin: 0, maxWidth: `100%` } }] }))), d2 = t(function(e5, t5) {
  let n5 = X({ props: e5, name: `MuiDialog` }), r5 = ma(), i5 = { enter: r5.transitions.duration.enteringScreen, exit: r5.transitions.duration.leavingScreen }, { "aria-describedby": a5, "aria-labelledby": o5, "aria-modal": s5 = true, children: l5, className: u5, fullScreen: d5 = false, fullWidth: f5 = false, maxWidth: p5 = `sm`, onClick: m5, onClose: h5, open: v2, PaperComponent: y2 = mu, role: b2 = `dialog`, scroll: x2 = `paper`, slots: S2 = {}, slotProps: C2 = {}, transitionDuration: w2 = i5, ...T2 } = n5, E2 = { ...n5, fullScreen: d5, fullWidth: f5, maxWidth: p5, scroll: x2 }, D2 = s2(E2), O2 = _(), k2 = (e7) => {
    O2.current = e7.target === e7.currentTarget;
  }, A2 = (e7) => {
    m5 && m5(e7), O2.current && (O2.current = null, h5 && h5(e7, `backdropClick`));
  }, j2 = te(o5), M2 = c(() => ({ titleId: j2 }), [j2]), N2 = { slots: S2, slotProps: C2 }, [P2, F2] = lu(`root`, { elementType: c2, shouldForwardComponentProp: true, externalForwardedProps: N2, ownerState: E2, className: G(D2.root, u5), ref: t5 }), [I2, L2] = lu(`backdrop`, { elementType: o2, shouldForwardComponentProp: true, externalForwardedProps: N2, ownerState: E2, className: D2.backdrop }), [R2, ee2] = lu(`paper`, { elementType: u2, shouldForwardComponentProp: true, externalForwardedProps: N2, ownerState: E2, className: D2.paper, additionalProps: { elevation: 24, role: b2, "aria-describedby": a5, "aria-labelledby": j2, "aria-modal": s5, tabIndex: -1, [iy]: `` } }), [ne2, z2] = lu(`container`, { elementType: l2, externalForwardedProps: N2, ownerState: E2, className: D2.container }), [B2, re2] = lu(`transition`, { elementType: p0, externalForwardedProps: N2, ownerState: E2, additionalProps: { appear: true, in: v2, timeout: w2, role: `presentation` } });
  return g(P2, { closeAfterTransition: true, slots: { backdrop: I2 }, slotProps: { backdrop: { transitionDuration: w2, ...L2 } }, onClose: h5, open: v2, onClick: A2, ...F2, ...T2, children: g(B2, { ...re2, children: g(ne2, { onMouseDown: k2, ...z2, children: g(R2, { as: y2, ...ee2, children: g(a2.Provider, { value: M2, children: l5 }) }) }) }) });
});
function f2(e5) {
  return L(`MuiDialogActions`, e5);
}
var p2 = F(`MuiDialogActions`, [`root`, `spacing`]), m2 = (e5) => {
  let { classes: t5, disableSpacing: n5 } = e5;
  return W({ root: [`root`, !n5 && `spacing`] }, f2, t5);
}, h2 = J(`div`, { name: `MuiDialogActions`, slot: `Root`, overridesResolver: (e5, t5) => {
  let { ownerState: n5 } = e5;
  return [t5.root, !n5.disableSpacing && t5.spacing];
} })({ display: `flex`, alignItems: `center`, padding: 8, justifyContent: `flex-end`, flex: `0 0 auto`, variants: [{ props: ({ ownerState: e5 }) => !e5.disableSpacing, style: { "& > :not(style) ~ :not(style)": { marginLeft: 8 } } }] }), g2 = t(function(e5, t5) {
  let n5 = X({ props: e5, name: `MuiDialogActions` }), { className: r5, disableSpacing: i5 = false, ...a5 } = n5, o5 = { ...n5, disableSpacing: i5 }, s5 = m2(o5);
  return g(h2, { className: G(s5.root, r5), ownerState: o5, ref: t5, ...a5 });
});
function _2(e5) {
  return L(`MuiDialogContent`, e5);
}
var e4 = F(`MuiDialogContent`, [`root`, `dividers`]), t4 = (e5) => {
  let { classes: t5, dividers: n5 } = e5;
  return W({ root: [`root`, n5 && `dividers`] }, _2, t5);
}, n4 = J(`div`, { name: `MuiDialogContent`, slot: `Root`, overridesResolver: (e5, t5) => {
  let { ownerState: n5 } = e5;
  return [t5.root, n5.dividers && t5.dividers];
} })(Y(({ theme: e5 }) => ({ flex: `1 1 auto`, WebkitOverflowScrolling: `touch`, overflowY: `auto`, padding: `20px 24px`, ...e5.focusVisible && { "&:focus-visible": e5.applyFocusVisible(`inset`) }, variants: [{ props: ({ ownerState: e7 }) => e7.dividers, style: { padding: `16px 24px`, borderTop: `1px solid ${(e5.vars || e5).palette.divider}`, borderBottom: `1px solid ${(e5.vars || e5).palette.divider}` } }, { props: ({ ownerState: e7 }) => !e7.dividers, style: { [`.${rc.root} + &`]: { paddingTop: 0 } } }] }))), r4 = t(function(e5, t5) {
  let n5 = X({ props: e5, name: `MuiDialogContent` }), { className: r5, dividers: i5 = false, ...a5 } = n5, o5 = { ...n5, dividers: i5 }, s5 = t4(o5);
  return g(n4, { className: G(s5.root, r5), ownerState: o5, ref: t5, ...a5 });
});
function i4(e5) {
  return L(`MuiFormControl`, e5);
}
var a4 = F(`MuiFormControl`, [`root`, `marginNone`, `marginNormal`, `marginDense`, `fullWidth`, `disabled`]), o4 = (e5) => {
  let { classes: t5, margin: n5, fullWidth: r5 } = e5, i5 = { root: [`root`, n5 !== `none` && `margin${Z(n5)}`, r5 && `fullWidth`] };
  return W(i5, i4, t5);
}, s4 = J(`div`, { name: `MuiFormControl`, slot: `Root`, overridesResolver: (e5, t5) => {
  let { ownerState: n5 } = e5;
  return [t5.root, t5[`margin${Z(n5.margin)}`], n5.fullWidth && t5.fullWidth];
} })({ display: `inline-flex`, flexDirection: `column`, position: `relative`, minWidth: 0, padding: 0, margin: 0, border: 0, verticalAlign: `top`, variants: [{ props: { margin: `normal` }, style: { marginTop: 16, marginBottom: 8 } }, { props: { margin: `dense` }, style: { marginTop: 8, marginBottom: 4 } }, { props: { fullWidth: true }, style: { width: `100%` } }] }), c4 = t(function(e5, t5) {
  let n5 = X({ props: e5, name: `MuiFormControl` }), { children: r5, className: i5, color: a5 = `primary`, component: o5 = `div`, disabled: l5 = false, error: u5 = false, focused: d5, fullWidth: f5 = false, hiddenLabel: p5 = false, margin: v2 = `none`, required: y2 = false, size: b2 = `medium`, variant: x2 = `outlined`, ...S2 } = n5, C2 = { ...n5, color: a5, component: o5, disabled: l5, error: u5, fullWidth: f5, hiddenLabel: p5, margin: v2, required: y2, size: b2, variant: x2 }, w2 = o4(C2), [T2, E2] = s(() => {
    let e7 = false;
    return r5 && h.forEach(r5, (t7) => {
      if (!gc(t7, [`Input`, `Select`])) return;
      let n7 = gc(t7, [`Select`]) ? t7.props.input : t7;
      n7 && n7.props.startAdornment && (e7 = true);
    }), e7;
  }), [D2, O2] = s(() => {
    let e7 = false;
    return r5 && h.forEach(r5, (t7) => {
      gc(t7, [`Input`, `Select`]) && (ao(t7.props, true) || ao(t7.props.inputProps, true)) && (e7 = true);
    }), e7;
  }), [k2, A2] = s(false);
  l5 && k2 && A2(false);
  let j2 = d5 !== void 0 && !l5 ? d5 : k2, M2;
  _(false);
  let N2 = m(() => {
    O2(true);
  }, []), P2 = m(() => {
    O2(false);
  }, []), F2 = c(() => ({ adornedStart: T2, setAdornedStart: E2, color: a5, disabled: l5, error: u5, filled: D2, focused: j2, fullWidth: f5, hiddenLabel: p5, size: b2, onBlur: () => {
    A2(false);
  }, onFocus: () => {
    A2(true);
  }, onEmpty: P2, onFilled: N2, registerEffect: M2, required: y2, variant: x2 }), [T2, a5, l5, u5, D2, j2, f5, p5, M2, P2, N2, y2, b2, x2]);
  return g(ua.Provider, { value: F2, children: g(s4, { as: o5, ownerState: C2, className: G(w2.root, i5), ref: t5, ...S2, children: r5 }) });
}), l4, u4 = (e5) => {
  let { classes: t5, contained: n5, size: r5, disabled: i5, error: a5, filled: o5, focused: s5, required: c5 } = e5, l5 = { root: [`root`, i5 && `disabled`, a5 && `error`, r5 && `size${Z(r5)}`, n5 && `contained`, s5 && `focused`, o5 && `filled`, c5 && `required`] };
  return W(l5, is, t5);
}, d4 = J(`p`, { name: `MuiFormHelperText`, slot: `Root`, overridesResolver: (e5, t5) => {
  let { ownerState: n5 } = e5;
  return [t5.root, n5.size && t5[`size${Z(n5.size)}`], n5.contained && t5.contained, n5.filled && t5.filled];
} })(Y(({ theme: e5 }) => ({ color: (e5.vars || e5).palette.text.secondary, ...e5.typography.caption, textAlign: `left`, marginTop: 3, marginRight: 0, marginBottom: 0, marginLeft: 0, [`&.${as.disabled}`]: { color: (e5.vars || e5).palette.text.disabled }, [`&.${as.error}`]: { color: (e5.vars || e5).palette.error.main }, variants: [{ props: { size: `small` }, style: { marginTop: 4 } }, { props: ({ ownerState: e7 }) => e7.contained, style: { marginLeft: 14, marginRight: 14 } }] }))), f4 = t(function(e5, t5) {
  let n5 = X({ props: e5, name: `MuiFormHelperText` }), { children: r5, className: i5, component: a5 = `p`, disabled: o5, error: s5, filled: c5, focused: l5, margin: u5, required: d5, variant: f5, ...p5 } = n5, [m5] = fa({ props: n5, states: [`variant`, `size`, `disabled`, `error`, `filled`, `focused`, `required`] }), h5 = { ...n5, component: a5, contained: m5.variant === `filled` || m5.variant === `outlined`, variant: m5.variant, size: m5.size, disabled: m5.disabled, error: m5.error, filled: m5.filled, focused: m5.focused, required: m5.required };
  delete h5.ownerState;
  let _5 = u4(h5);
  return g(d4, { as: a5, className: G(_5.root, i5), ref: t5, ...p5, ownerState: h5, children: r5 === ` ` ? l4 || (l4 = g(`span`, { className: `notranslate`, "aria-hidden": true, children: `\u200B` })) : r5 });
}), p4 = (e5) => {
  let { classes: t5, color: n5, focused: r5, disabled: i5, error: a5, filled: o5, required: s5 } = e5, c5 = { root: [`root`, `color${Z(n5)}`, i5 && `disabled`, a5 && `error`, o5 && `filled`, r5 && `focused`, s5 && `required`], asterisk: [`asterisk`, a5 && `error`] };
  return W(c5, os, t5);
}, m4 = J(`label`, { name: `MuiFormLabel`, slot: `Root`, overridesResolver: (e5, t5) => {
  let { ownerState: n5 } = e5;
  return [t5.root, n5.color === `secondary` && t5.colorSecondary, n5.filled && t5.filled];
} })(Y(({ theme: e5 }) => ({ color: (e5.vars || e5).palette.text.secondary, ...e5.typography.body1, lineHeight: `1.4375em`, padding: 0, position: `relative`, variants: [...Object.entries(e5.palette).filter(lf()).map(([t5]) => ({ props: { color: t5 }, style: { [`&.${ss.focused}`]: { color: (e5.vars || e5).palette[t5].main } } })), { props: {}, style: { [`&.${ss.disabled}`]: { color: (e5.vars || e5).palette.text.disabled }, [`&.${ss.error}`]: { color: (e5.vars || e5).palette.error.main } } }] }))), h4 = J(`span`, { name: `MuiFormLabel`, slot: `Asterisk` })(Y(({ theme: e5 }) => ({ [`&.${ss.error}`]: { color: (e5.vars || e5).palette.error.main } }))), g4 = t(function(e5, t5) {
  let n5 = X({ props: e5, name: `MuiFormLabel` }), { children: r5, className: i5, color: a5, component: s5 = `label`, disabled: c5, error: l5, filled: u5, focused: d5, required: f5, ...p5 } = n5, [m5] = fa({ props: n5, states: [`color`, `required`, `focused`, `disabled`, `error`, `filled`] }), h5 = { ...n5, color: m5.color || `primary`, component: s5, disabled: m5.disabled, error: m5.error, filled: m5.filled, focused: m5.focused, required: m5.required }, g5 = p4(h5);
  return o(m4, { as: s5, ownerState: h5, className: G(g5.root, i5), ref: t5, ...p5, children: [r5, m5.required && o(h4, { ownerState: h5, "aria-hidden": true, className: g5.asterisk, children: [`\u2009`, `*`] })] });
});
function _4(e5) {
  return `scale(${e5}, ${e5 ** 2})`;
}
var e32 = { entering: { opacity: 1, transform: _4(1) }, entered: { opacity: 1, transform: `none` }, exiting: { opacity: 0, transform: _4(0.75) }, exited: { opacity: 0, transform: _4(0.75) } }, t3 = { opacity: 0, transform: _4(0.75), visibility: `hidden` }, n3 = t(function(e5, t5) {
  let { addEndListener: n5, appear: r5 = true, children: a5, disablePrefersReducedMotion: o5 = false, easing: s5, in: c5, onEnter: l5, onEntered: u5, onEntering: d5, onExit: f5, onExited: p5, onExiting: m5, style: h5, timeout: v2 = `auto`, ...y2 } = e5, b2 = _(null), x2 = ma(), S2 = ru(x2.motion.reducedMotion, o5), C2 = _(null), w2 = _a(C2, d1(a5), t5), T2 = _o(C2, d5), E2 = _o(C2, (e7, t7) => {
    S2.shouldReduceMotion || so(e7);
    let { duration: n7, delay: r7, easing: i5 } = ts({ style: h5, timeout: v2, easing: s5 }, { mode: `enter` }), a7;
    v2 === `auto` && !S2.shouldReduceMotion ? (a7 = x2.transitions.getAutoHeightDuration(e7.clientHeight), b2.current = a7) : (a7 = n7, b2.current = null);
    let o7 = S2.getTransitionTiming({ duration: a7, delay: r7 });
    e7.style.transition = [x2.transitions.create(`opacity`, { duration: o7.duration, delay: o7.delay }), x2.transitions.create(`transform`, { duration: typeof o7.duration == `string` ? o7.duration : o7.duration * 0.666, delay: o7.delay, easing: i5 })].join(`,`), l5 && l5(e7, t7);
  }), D2 = _o(C2, u5), O2 = _o(C2, m5), k2 = _o(C2, (e7) => {
    let { duration: t7, delay: n7, easing: r7 } = ts({ style: h5, timeout: v2, easing: s5 }, { mode: `exit` }), i5;
    v2 === `auto` && !S2.shouldReduceMotion ? (i5 = x2.transitions.getAutoHeightDuration(e7.clientHeight), b2.current = i5) : (i5 = t7, b2.current = null);
    let a7 = S2.getTransitionTiming({ duration: i5, delay: n7 });
    e7.style.transition = [x2.transitions.create(`opacity`, { duration: a7.duration, delay: a7.delay }), x2.transitions.create(`transform`, { duration: typeof a7.duration == `string` ? a7.duration : a7.duration * 0.666, delay: a7.delay || (typeof a7.duration == `string` ? a7.duration : a7.duration * 0.333), easing: r7 })].join(`,`), e7.style.opacity = 0, e7.style.transform = _4(0.75), f5 && f5(e7);
  }), A2 = _o(C2, (e7) => {
    e7.style.transition = ``, p5 && p5(e7);
  });
  return g(dl, { appear: r5, in: c5, nodeRef: C2, onEnter: E2, onEntered: D2, onEntering: T2, onExit: k2, onExited: A2, onExiting: O2, addEndListener: n5 ? (e7) => {
    n5(C2.current, e7);
  } : void 0, getAutoTimeout: v2 === `auto` ? () => b2.current : void 0, reduceMotion: S2.shouldReduceMotion, timeout: v2 === `auto` ? null : v2, ...y2, children: (e7, { ownerState: t7, ...n7 }) => {
    let r7 = es(e7, c5, e32, t3, h5, a5.props.style);
    return i(a5, { style: r7, ref: w2, ...n7 });
  } });
});
n3 && (n3.muiSupportAuto = true);
var r3, i3 = (e5, t5) => {
  let { ownerState: n5 } = e5;
  return [t5.root, t5[`position${Z(n5.position)}`], n5.disablePointerEvents === true && t5.disablePointerEvents, t5[n5.variant]];
}, a3 = (e5) => {
  let { classes: t5, disablePointerEvents: n5, hiddenLabel: r5, position: i5, size: a5, variant: o5 } = e5, s5 = { root: [`root`, n5 && `disablePointerEvents`, i5 && `position${Z(i5)}`, o5, r5 && `hiddenLabel`, a5 && `size${Z(a5)}`] };
  return W(s5, gs, t5);
}, o3 = J(`div`, { name: `MuiInputAdornment`, slot: `Root`, overridesResolver: i3 })(Y(({ theme: e5 }) => ({ display: `flex`, maxHeight: `2em`, alignItems: `center`, whiteSpace: `nowrap`, color: (e5.vars || e5).palette.action.active, variants: [{ props: { variant: `filled` }, style: { [`&.${_s.positionStart}&:not(.${_s.hiddenLabel})`]: { marginTop: 16 } } }, { props: { position: `start` }, style: { marginRight: 8 } }, { props: { position: `end` }, style: { marginLeft: 8 } }, { props: { disablePointerEvents: true }, style: { pointerEvents: `none` } }] }))), s3 = t(function(e5, t5) {
  let n5 = X({ props: e5, name: `MuiInputAdornment` }), { children: r5, className: i5, component: a5 = `div`, disablePointerEvents: s5 = false, disableTypography: c5 = false, position: u5, variant: d5, ...f5 } = n5, p5 = da() || {}, m5 = d5;
  d5 && p5.variant, p5 && !m5 && (m5 = p5.variant);
  let h5 = { ...n5, hiddenLabel: p5.hiddenLabel, size: p5.size, disablePointerEvents: s5, position: u5, variant: m5 }, _5 = a3(h5);
  return g(ua.Provider, { value: null, children: g(o3, { as: a5, ownerState: h5, className: G(_5.root, i5), ref: t5, ...f5, children: typeof r5 == `string` && !c5 ? g(gp, { color: `textSecondary`, children: r5 }) : o(l, { children: [u5 === `start` ? r3 || (r3 = g(`span`, { className: `notranslate`, "aria-hidden": true, children: `\u200B` })) : null, r5] }) }) });
}), c3 = (e5) => {
  let { classes: t5, formControl: n5, size: r5, shrink: i5, disableAnimation: a5, variant: o5, required: s5 } = e5, c5 = { root: [`root`, n5 && `formControl`, !a5 && `animated`, i5 && `shrink`, r5 && r5 !== `medium` && `size${Z(r5)}`, o5], asterisk: [s5 && `asterisk`] }, l5 = W(c5, ms, t5);
  return { ...t5, ...l5 };
}, l3 = J(g4, { shouldForwardProp: (e5) => ga(e5) || e5 === `classes`, name: `MuiInputLabel`, slot: `Root`, overridesResolver: (e5, t5) => {
  let { ownerState: n5 } = e5;
  return [{ [`& .${ss.asterisk}`]: t5.asterisk }, t5.root, n5.formControl && t5.formControl, n5.size === `small` && t5.sizeSmall, n5.shrink && t5.shrink, !n5.disableAnimation && t5.animated, n5.focused && t5.focused, t5[n5.variant]];
} })(Y(({ theme: e5 }) => ({ display: `block`, transformOrigin: `top left`, whiteSpace: `nowrap`, overflow: `hidden`, textOverflow: `ellipsis`, maxWidth: `100%`, variants: [{ props: ({ ownerState: e7 }) => e7.formControl, style: { position: `absolute`, left: 0, top: 0, transform: `translate(0, 20px) scale(1)` } }, { props: { size: `small` }, style: { transform: `translate(0, 17px) scale(1)` } }, { props: ({ ownerState: e7 }) => e7.shrink, style: { transform: `translate(0, -1.5px) scale(0.75)`, transformOrigin: `top left`, maxWidth: `133%` } }, { props: ({ ownerState: e7 }) => !e7.disableAnimation, style: { ...rs(e5, [`color`, `transform`, `max-width`], { duration: e5.transitions.duration.shorter, easing: e5.transitions.easing.easeOut }) } }, { props: { variant: `filled` }, style: { zIndex: 1, pointerEvents: `none`, transform: `translate(12px, 16px) scale(1)`, maxWidth: `calc(100% - 24px)` } }, { props: { variant: `filled`, size: `small` }, style: { transform: `translate(12px, 13px) scale(1)` } }, { props: ({ variant: e7, ownerState: t5 }) => e7 === `filled` && t5.shrink, style: { userSelect: `none`, pointerEvents: `auto`, transform: `translate(12px, 7px) scale(0.75)`, maxWidth: `calc(133% - 24px)` } }, { props: ({ variant: e7, ownerState: t5, size: n5 }) => e7 === `filled` && t5.shrink && n5 === `small`, style: { transform: `translate(12px, 4px) scale(0.75)` } }, { props: { variant: `outlined` }, style: { zIndex: 1, pointerEvents: `none`, transform: `translate(14px, 16px) scale(1)`, maxWidth: `calc(100% - 24px)` } }, { props: { variant: `outlined`, size: `small` }, style: { transform: `translate(14px, 9px) scale(1)` } }, { props: ({ variant: e7, ownerState: t5 }) => e7 === `outlined` && t5.shrink, style: { userSelect: `none`, pointerEvents: `auto`, maxWidth: `calc(133% - 32px)`, transform: `translate(14px, -9px) scale(0.75)` } }] }))), u3 = t(function(e5, t5) {
  let n5 = X({ name: `MuiInputLabel`, props: e5 }), { disableAnimation: r5 = false, margin: i5, shrink: a5, variant: o5, className: s5, ...c5 } = n5, [l5, u5] = fa({ props: n5, states: [`size`, `variant`, `required`, `focused`] }), d5 = a5;
  d5 === void 0 && u5 && (d5 = u5.filled || u5.focused || u5.adornedStart);
  let f5 = { ...n5, disableAnimation: r5, formControl: u5, shrink: d5, size: l5.size, variant: l5.variant, required: l5.required, focused: l5.focused }, p5 = c3(f5);
  return g(l3, { "data-shrink": d5, ref: t5, className: G(p5.root, s5), ...c5, ownerState: f5, classes: p5 });
}), d3 = r({});
function f3(e5) {
  return L(`MuiList`, e5);
}
var p3 = F(`MuiList`, [`root`, `padding`, `dense`, `subheader`]), m3 = (e5) => {
  let { classes: t5, disablePadding: n5, dense: r5, subheader: i5 } = e5;
  return W({ root: [`root`, !n5 && `padding`, r5 && `dense`, i5 && `subheader`] }, f3, t5);
}, h3 = J(`ul`, { name: `MuiList`, slot: `Root`, overridesResolver: (e5, t5) => {
  let { ownerState: n5 } = e5;
  return [t5.root, !n5.disablePadding && t5.padding, n5.dense && t5.dense, n5.subheader && t5.subheader];
} })({ listStyle: `none`, margin: 0, padding: 0, position: `relative`, variants: [{ props: ({ ownerState: e5 }) => !e5.disablePadding, style: { paddingTop: 8, paddingBottom: 8 } }, { props: ({ ownerState: e5 }) => e5.subheader, style: { paddingTop: 0, isolation: `isolate` } }] }), g3 = t(function(e5, t5) {
  let n5 = X({ props: e5, name: `MuiList` }), { children: r5, className: i5, component: a5 = `ul`, dense: s5 = false, disablePadding: l5 = false, subheader: u5, ...d5 } = n5, f5 = c(() => ({ dense: s5 }), [s5]), p5 = { ...n5, component: a5, dense: s5, disablePadding: l5 }, m5 = m3(p5);
  return g(d3.Provider, { value: f5, children: o(h3, { as: a5, className: G(m5.root, i5), ref: t5, ownerState: p5, ...d5, children: [u5, r5] }) });
});
function _3(e5) {
  return L(`MuiListItem`, e5);
}
var e6 = F(`MuiListItem`, [`root`, `dense`, `alignItemsFlexStart`, `divider`, `gutters`, `padding`, `secondaryAction`]);
function t6(e5) {
  return L(`MuiListItemSecondaryAction`, e5);
}
var n6 = F(`MuiListItemSecondaryAction`, [`root`, `disableGutters`]), r6 = (e5) => {
  let { disableGutters: t5, classes: n5 } = e5;
  return W({ root: [`root`, t5 && `disableGutters`] }, t6, n5);
}, i6 = J(`div`, { name: `MuiListItemSecondaryAction`, slot: `Root`, overridesResolver: (e5, t5) => {
  let { ownerState: n5 } = e5;
  return [t5.root, n5.disableGutters && t5.disableGutters];
} })({ position: `absolute`, right: 16, top: `50%`, transform: `translateY(-50%)`, variants: [{ props: ({ ownerState: e5 }) => e5.disableGutters, style: { right: 0 } }] }), a6 = t(function(e5, t5) {
  let n5 = X({ props: e5, name: `MuiListItemSecondaryAction` }), { className: r5, component: i5, ...o5 } = n5, s5 = a(d3), c5 = { ...n5, disableGutters: s5.disableGutters }, l5 = r6(c5);
  return g(i6, { as: i5, className: G(l5.root, r5), ownerState: c5, ref: t5, ...o5 });
});
a6.muiName = `ListItemSecondaryAction`;
var o6 = (e5, t5) => {
  let { ownerState: n5 } = e5;
  return [t5.root, n5.dense && t5.dense, n5.alignItems === `flex-start` && t5.alignItemsFlexStart, n5.divider && t5.divider, !n5.disableGutters && t5.gutters, !n5.disablePadding && t5.padding];
}, s6 = (e5) => {
  let { alignItems: t5, classes: n5, dense: r5, disableGutters: i5, disablePadding: a5, divider: o5 } = e5;
  return W({ root: [`root`, r5 && `dense`, !i5 && `gutters`, !a5 && `padding`, o5 && `divider`, t5 === `flex-start` && `alignItemsFlexStart`], secondaryAction: [`secondaryAction`] }, _3, n5);
}, c6 = J(`div`, { name: `MuiListItem`, slot: `Root`, overridesResolver: o6 })(Y(({ theme: e5 }) => ({ display: `flex`, justifyContent: `flex-start`, alignItems: `center`, position: `relative`, textDecoration: `none`, width: `100%`, boxSizing: `border-box`, textAlign: `left`, variants: [{ props: ({ ownerState: e7 }) => !e7.disablePadding, style: { paddingTop: 8, paddingBottom: 8 } }, { props: ({ ownerState: e7 }) => !e7.disablePadding && e7.dense, style: { paddingTop: 4, paddingBottom: 4 } }, { props: ({ ownerState: e7 }) => !e7.disablePadding && !e7.disableGutters, style: { paddingLeft: 16, paddingRight: 16 } }, { props: ({ ownerState: e7 }) => !e7.disablePadding && !!e7.secondaryAction, style: { paddingRight: 48 } }, { props: ({ ownerState: e7 }) => !!e7.secondaryAction, style: { [`& > .${ls.root}`]: { paddingRight: 48 } } }, { props: { alignItems: `flex-start` }, style: { alignItems: `flex-start` } }, { props: ({ ownerState: e7 }) => e7.divider, style: { borderBottom: `1px solid ${(e5.vars || e5).palette.divider}`, backgroundClip: `padding-box` } }, { props: ({ ownerState: e7 }) => e7.button, style: { ...rs(e5, `background-color`, { duration: e5.transitions.duration.shortest }), "&:hover": { textDecoration: `none`, backgroundColor: (e5.vars || e5).palette.action.hover, "@media (hover: none)": { backgroundColor: `transparent` } } } }] }))), l6 = J(a6, { name: `MuiListItem`, slot: `secondaryAction` })({}), u6 = t(function(e5, t5) {
  let n5 = X({ props: e5, name: `MuiListItem` }), { alignItems: r5 = `center`, children: i5, className: s5, component: l5 = `li`, dense: u5 = false, disableGutters: d5 = false, disablePadding: f5 = false, divider: p5 = false, secondaryAction: m5, slotProps: h5 = {}, slots: _5 = {}, ...v2 } = n5, y2 = a(d3), b2 = c(() => ({ dense: u5 || y2.dense || false, alignItems: r5, disableGutters: d5 }), [r5, y2.dense, u5, d5]), x2 = { ...n5, alignItems: r5, dense: b2.dense, disableGutters: d5, disablePadding: f5, divider: p5, secondaryAction: m5 }, S2 = s6(x2), C2 = { slots: _5, slotProps: h5 }, [w2, T2] = lu(`root`, { ref: t5, elementType: c6, externalForwardedProps: { component: l5, ...C2, ...v2 }, ownerState: x2, className: G(S2.root, s5) }), [E2, D2] = lu(`secondaryAction`, { elementType: l6, shouldForwardComponentProp: true, externalForwardedProps: C2, ownerState: x2, className: S2.secondaryAction });
  return g(d3.Provider, { value: b2, children: o(w2, { ...T2, children: [i5, m5 && g(E2, { ...D2, children: m5 })] }) });
}), d6 = r(void 0);
function f6() {
  let e5 = a(d6);
  if (e5 === void 0) throw Error(`MUI: RovingTabIndexContext is missing. Roving tab index items must be placed within a roving tab index provider.`);
  return e5;
}
var p6 = Object.is;
function m6(e5, t5) {
  if (e5 === t5) return true;
  if (!(e5 instanceof Object) || !(t5 instanceof Object)) return false;
  let n5 = 0, r5 = 0;
  for (let r7 in e5) if (n5 += 1, !p6(e5[r7], t5[r7]) || !(r7 in t5)) return false;
  for (let e7 in t5) r5 += 1;
  return n5 === r5;
}
var h6 = [`ArrowRight`, `ArrowLeft`, `ArrowUp`, `ArrowDown`, `Home`, `End`];
function g6(e5) {
  let { activeItemId: t5, getDefaultActiveItemId: n5, orientation: r5, isRtl: i5 = false, isItemFocusable: a5 = db, wrap: o5 = true } = e5, [l5, u5] = s(t5), [d5, f5] = s(t5), p5 = l5;
  t5 !== d5 && (f5(t5), t5 !== void 0 && t5 !== l5 && (p5 = t5, u5(t5)));
  let h5 = _(null), g5 = _(/* @__PURE__ */ new Map()), [v2, y2] = s(0), b2 = c(() => cb(g5.current), [v2]), x2 = eb(p5, b2, a5, n5), S2 = _(x2);
  S2.current = x2;
  let C2 = m(() => {
    let e7 = cb(g5.current);
    return ab(e7, eb(S2.current, e7, a5, n5));
  }, [n5, a5]), w2 = m(() => g5.current, []), T2 = sa((e7) => {
    m6(g5.current.get(e7.id) ?? null, e7) || (g5.current.set(e7.id, e7), y2((e9) => e9 + 1));
  }), E2 = sa((e7) => {
    g5.current.delete(e7) && y2((e9) => e9 + 1);
  }), D2 = sa((e7) => {
    u5(e7);
  }), O2 = m((e7) => S2.current === e7, []), k2 = m((e7, t7, n7, r7) => {
    var _a2;
    let i7 = rb(lb(g5.current), e7, t7, n7, r7 ?? a5);
    return i7 ? ((_a2 = i7.element) == null ? void 0 : _a2.focus(), u5(i7.id), i7) : null;
  }, [a5]), A2 = m((e7, t7, n7) => ({ onFocus: (e9) => {
    t7 == null ? void 0 : t7(e9);
    let n9 = lb(g5.current), r7 = sb(n9, e9.target);
    r7 !== -1 && u5(n9[r7].id);
  }, onKeyDown: (e9) => {
    if (n7 == null ? void 0 : n7(e9), e9.defaultPrevented || e9.altKey || e9.shiftKey || e9.ctrlKey || e9.metaKey || !h6.includes(e9.key)) return;
    let t9 = r5 === `horizontal` ? `ArrowLeft` : `ArrowUp`, a7 = r5 === `horizontal` ? `ArrowRight` : `ArrowDown`;
    r5 === `horizontal` && i5 && (t9 = `ArrowRight`, a7 = `ArrowLeft`);
    let s5 = lb(g5.current), c5 = no(ca(h5.current)), l7 = c5 === h5.current, u7 = nb(s5, c5, S2.current), d7 = `next`;
    switch (e9.key) {
      case t9:
        d7 = `previous`, e9.preventDefault(), l7 && (u7 = s5.length);
        break;
      case a7:
        e9.preventDefault(), l7 && (u7 = -1);
        break;
      case `Home`:
        e9.preventDefault(), u7 = -1;
        break;
      case `End`:
        e9.preventDefault(), d7 = `previous`, u7 = s5.length;
        break;
      default:
        return;
    }
    k2(u7, d7, o5);
  }, ref: mb(e7, (e9) => {
    h5.current = e9;
  }) }), [k2, i5, r5, o5]), j2 = m((e7) => {
    var _a2;
    let t7 = lb(g5.current), n7 = no(ca(h5.current)), r7 = n7 === h5.current ? -1 : nb(t7, n7, S2.current);
    return ((_a2 = k2(r7, `next`, true, e7)) == null ? void 0 : _a2.id) ?? null;
  }, [k2]);
  return c(() => ({ activeItemId: x2, focusNext: j2, getActiveItem: C2, getContainerProps: A2, getItemMap: w2, isItemActive: O2, registerItem: T2, setActiveItemId: D2, unregisterItem: E2 }), [x2, j2, C2, A2, w2, O2, T2, D2, E2]);
}
function _6(e5) {
  let { activeItemId: t5, registerItem: n5, unregisterItem: r5 } = f6(), i5 = _(null), a5 = c(() => ({ disabled: e5.disabled ?? false, element: null, focusableWhenDisabled: e5.focusableWhenDisabled ?? false, id: e5.id, selected: e5.selected ?? false, textValue: e5.textValue }), [e5.disabled, e5.focusableWhenDisabled, e5.id, e5.selected, e5.textValue]), o5 = _(a5);
  o5.current = a5;
  let s5 = m((t7) => {
    i5.current = t7, t7 == null ? queueMicrotask(() => {
      i5.current ?? r5(e5.id);
    }) : n5({ ...o5.current, element: t7 });
  }, [e5.id, n5, r5]), l5 = oa(e5.ref, s5);
  return D(() => {
    i5.current && n5({ ...a5, element: i5.current });
  }, [a5, n5]), D(() => {
    let t7 = e5.id;
    return () => {
      r5(t7);
    };
  }, [e5.id, r5]), { ref: l5, tabIndex: t5 === e5.id ? 0 : -1 };
}
function eb(e5, t5, n5, r5) {
  return e5 == null ? tb(t5, n5, r5) : (function(e7, t7, n7) {
    var _a2;
    let r7 = ob(t7, e7);
    return r7 === -1 ? ib(t7, n7) : n7(t7[r7]) ? t7[r7].id : ((_a2 = rb(t7, r7, `next`, true, n7)) == null ? void 0 : _a2.id) ?? null;
  })(e5, t5, n5);
}
function tb(e5, t5, n5) {
  let r5 = n5 == null ? void 0 : n5(e5);
  if (r5 != null) {
    let n7 = ab(e5, r5);
    if (n7 && t5(n7)) return n7.id;
  }
  return ib(e5, t5);
}
function nb(e5, t5, n5) {
  if (t5) {
    let n7 = sb(e5, t5);
    if (n7 !== -1) return n7;
  }
  return ob(e5, n5);
}
function rb(e5, t5, n5, r5, i5) {
  let a5 = e5.length - 1;
  if (a5 === -1) return null;
  let o5 = false, s5 = ub(t5, a5, n5, r5), c5 = s5;
  for (; s5 !== -1; ) {
    if (s5 === c5) {
      if (o5) return null;
      o5 = true;
    }
    let t7 = e5[s5];
    if (!t7 || !i5(t7)) s5 = ub(s5, a5, n5, r5);
    else return t7;
  }
  return null;
}
function ib(e5, t5) {
  var _a2;
  return ((_a2 = e5.find((e7) => t5(e7))) == null ? void 0 : _a2.id) ?? null;
}
function ab(e5, t5) {
  return t5 == null ? null : e5.find((e7) => e7.id === t5) ?? null;
}
function ob(e5, t5) {
  return t5 == null ? -1 : e5.findIndex((e7) => e7.id === t5);
}
function sb(e5, t5) {
  return t5 ? e5.findIndex((e7) => {
    var _a2;
    return e7.element === t5 || ((_a2 = e7.element) == null ? void 0 : _a2.contains(t5));
  }) : -1;
}
function cb(e5) {
  let t5 = Array.from(e5.values());
  if (t5.every((e7) => e7.element == null)) return t5;
  let n5 = t5.filter(fb).sort((e7, t7) => pb(e7.element, t7.element)), r5 = t5.filter((e7) => !fb(e7));
  return [...n5, ...r5];
}
function lb(e5) {
  return cb(e5).filter(fb);
}
function ub(e5, t5, n5, r5 = true) {
  return n5 === `next` ? e5 === t5 ? r5 ? 0 : -1 : e5 + 1 : e5 <= 0 ? r5 ? t5 : -1 : e5 - 1;
}
function db(e5) {
  return e5.element ? e5.focusableWhenDisabled ? true : !e5.disabled && !e5.element.hasAttribute(`disabled`) && e5.element.getAttribute(`aria-disabled`) !== `true` && e5.element.hasAttribute(`tabindex`) : false;
}
function fb(e5) {
  return e5.element != null && e5.element.isConnected;
}
function pb(e5, t5) {
  if (e5 === t5) return 0;
  let n5 = e5.compareDocumentPosition(t5);
  return n5 & Node.DOCUMENT_POSITION_FOLLOWING || n5 & Node.DOCUMENT_POSITION_CONTAINED_BY ? -1 : n5 & Node.DOCUMENT_POSITION_PRECEDING || n5 & Node.DOCUMENT_POSITION_CONTAINS ? 1 : 0;
}
function mb(...e5) {
  return (t5) => {
    e5.forEach((e7) => {
      el(e7 ?? null, t5);
    });
  };
}
var hb = pv;
function gb(e5, t5) {
  if (t5 == null) e5.focus();
  else try {
    e5.focus({ focusVisible: t5 === `keyboard` });
  } catch {
    e5.focus();
  }
}
var _b = r(null);
function e8() {
  return a(_b);
}
var t8 = _b.Provider, n8 = r(void 0);
function r8() {
  let e5 = a(n8);
  if (e5 === void 0) throw Error(`MUI: MenuListContext is missing. MenuItems must be placed within Menu or MenuList.`);
  return e5;
}
function i8(e5) {
  let t5 = (e5 == null ? void 0 : e5.element) ?? e5;
  if (!t5) return ``;
  if ((e5 == null ? void 0 : e5.textValue) !== void 0) return e5.textValue;
  let n5 = t5.innerText;
  return n5 === void 0 && (n5 = t5.textContent), n5 ?? ``;
}
function a8(e5, t5) {
  if (t5 === void 0) return true;
  let n5 = i8(e5);
  return (n5 = n5.trim().toLowerCase()).length === 0 ? false : t5.repeating ? n5[0] === t5.keys[0] : n5.startsWith(t5.keys.join(``));
}
var o8 = t(function(e5, t5) {
  let { actions: n5, autoFocus: r5 = false, autoFocusItem: i5 = false, children: a5, className: o5, disabledItemsFocusable: l5 = false, disableListWrap: u5 = false, onKeyDown: d5, variant: f5 = `selectedMenu`, ...p5 } = X({ props: e5, name: `MuiMenuList` }), h5 = _(null), v2 = _(false), [y2, b2] = s(false), x2 = e8(), S2 = _({ keys: [], repeating: true, previousKeyMatched: true, lastTime: null }), C2 = g6({ activeItemId: void 0, getDefaultActiveItemId: m((e7) => {
    var _a2, _b2, _c2;
    return f5 === `selectedMenu` ? ((_a2 = e7.find((e9) => e9.selected && db(e9))) == null ? void 0 : _a2.id) ?? ((_b2 = e7.find((e9) => db(e9))) == null ? void 0 : _b2.id) ?? null : ((_c2 = e7.find((e9) => db(e9))) == null ? void 0 : _c2.id) ?? null;
  }, [f5]), orientation: `vertical`, wrap: !u5 }), { activeItemId: w2, focusNext: E2, getActiveItem: D2, getContainerProps: O2, getItemMap: k2 } = C2, A2 = rl((e7 = false) => {
    if (!h5.current || !e7 && v2.current) return null;
    if (i5) {
      let e9 = ro(to(h5.current)), t7 = e9 ? Array.from(k2().values()).find((t9) => t9.element === e9 && db(t9)) : void 0;
      if (t7) return v2.current = true, t7.element;
      let n7 = D2();
      if (n7 == null ? void 0 : n7.element) {
        let e10 = Array.from(k2().values()).some((e11) => e11.selected), t9 = f5 === `menu` && e10 && !n7.selected && x2 == null;
        return b2(t9), (function(e11, t10) {
          gb(e11, t10);
        })(n7.element, x2), v2.current = true, n7.element;
      }
      return r5 ? (b2(false), h5.current.focus(), h5.current) : null;
    }
    return r5 ? (b2(false), h5.current.focus(), v2.current = true, h5.current) : (b2(false), null);
  });
  eo(() => {
    !r5 && !i5 ? (v2.current = false, b2(false)) : A2();
  }, [w2, i5, r5, A2]), T(n5, () => ({ adjustStyleForScrollbar: (e7, { direction: t7 }) => {
    let n7 = !h5.current.style.width;
    if (e7.clientHeight < h5.current.clientHeight && n7) {
      let n9 = _c(e7), r7 = hb(n9);
      if (r7 > 0) {
        let e9 = `${r7}px`, i7 = t7 === `rtl` ? `paddingLeft` : `paddingRight`, a7 = parseFloat(n9.getComputedStyle(h5.current)[i7]) || 0;
        h5.current.style[i7] = `${a7 + r7}px`, h5.current.style.width = `calc(100% + ${e9})`;
      }
    }
    return h5.current;
  }, focusInitialTarget: () => {
    if (!h5.current) return null;
    let e7 = ro(to(h5.current));
    return e7 && ry(h5.current, e7) ? e7 : A2(true);
  } }), [A2]);
  let j2 = O2(void 0, p5.onFocus), M2 = _a(h5, j2.ref, t5), N2 = c(() => ({ itemsFocusableWhenDisabled: l5, suppressInitialFocusVisible: y2, variant: f5 }), [l5, y2, f5]), P2 = rl((e7) => {
    if (y2 && b2(false), (e7.ctrlKey || e7.metaKey || e7.altKey) && d5) d5(e7);
    else {
      if (j2.onKeyDown(e7), e7.key.length === 1) {
        let t7 = S2.current, n7 = e7.key.toLowerCase(), r7 = performance.now();
        t7.keys.length > 0 && (r7 - t7.lastTime > 500 ? (t7.keys = [], t7.repeating = true, t7.previousKeyMatched = true) : t7.repeating && n7 !== t7.keys[0] && (t7.repeating = false)), t7.lastTime = r7, t7.keys.push(n7);
        let i7 = ro(to(h5.current)), a7 = i7 && !t7.repeating && a8(i7, t7);
        t7.previousKeyMatched && (a7 || E2((e9) => (function(e10, t9) {
          return a8(e10, t9) ? db(e10) : false;
        })(e9, t7)) != null) ? e7.preventDefault() : t7.previousKeyMatched = false;
      }
      d5 && d5(e7);
    }
  });
  return g(g3, { role: `menu`, ref: M2, className: o5, onKeyDown: P2, tabIndex: -1, ...p5, onFocus: j2.onFocus, children: g(n8.Provider, { value: N2, children: g(d6.Provider, { value: C2, children: a5 }) }) });
}), s8 = (e5, t5) => {
  let { ownerState: n5 } = e5;
  return [t5.root, n5.dense && t5.dense, n5.divider && t5.divider, !n5.disableGutters && t5.gutters];
}, c8 = (e5) => {
  let { disabled: t5, dense: n5, divider: r5, disableGutters: i5, selected: a5, classes: o5 } = e5, s5 = W({ root: [`root`, n5 && `dense`, t5 && `disabled`, !i5 && `gutters`, r5 && `divider`, a5 && `selected`] }, us, o5);
  return { ...o5, ...s5 };
}, l8 = J(of, { shouldForwardProp: (e5) => ga(e5) || e5 === `classes`, name: `MuiMenuItem`, slot: `Root`, overridesResolver: s8 })(Y(({ theme: e5 }) => ({ ...e5.typography.body1, display: `flex`, justifyContent: `flex-start`, alignItems: `center`, position: `relative`, textDecoration: `none`, minHeight: 48, paddingTop: 6, paddingBottom: 6, boxSizing: `border-box`, whiteSpace: `nowrap`, "&:hover": { textDecoration: `none`, backgroundColor: (e5.vars || e5).palette.action.hover, "@media (hover: none)": { backgroundColor: `transparent` } }, [`&.${ds.selected}`]: { backgroundColor: e5.alpha((e5.vars || e5).palette.primary.main, (e5.vars || e5).palette.action.selectedOpacity), ...!e5.focusVisible && { [`&.${ds.focusVisible}`]: { backgroundColor: e5.alpha((e5.vars || e5).palette.primary.main, `${(e5.vars || e5).palette.action.selectedOpacity} + ${(e5.vars || e5).palette.action.focusOpacity}`) } } }, [`&.${ds.selected}:hover`]: { backgroundColor: e5.alpha((e5.vars || e5).palette.primary.main, `${(e5.vars || e5).palette.action.selectedOpacity} + ${(e5.vars || e5).palette.action.hoverOpacity}`), "@media (hover: none)": { backgroundColor: e5.alpha((e5.vars || e5).palette.primary.main, (e5.vars || e5).palette.action.selectedOpacity) } }, [`&.${ds.focusVisible}`]: e5.focusVisible ? e5.applyFocusVisible(`inset`) : { backgroundColor: (e5.vars || e5).palette.action.focus }, [`&.${ds.disabled}`]: { opacity: (e5.vars || e5).palette.action.disabledOpacity }, [`& + .${ac.root}`]: { marginTop: e5.spacing(1), marginBottom: e5.spacing(1) }, [`& + .${ac.inset}`]: { marginLeft: 52 }, [`& .${sc.root}`]: { marginTop: 0, marginBottom: 0 }, [`& .${sc.inset}`]: { paddingLeft: 36 }, [`& .${tc.root}`]: { minWidth: 36 }, variants: [{ props: ({ ownerState: e7 }) => !e7.disableGutters, style: { paddingLeft: 16, paddingRight: 16 } }, { props: ({ ownerState: e7 }) => e7.divider, style: { borderBottom: `1px solid ${(e5.vars || e5).palette.divider}`, backgroundClip: `padding-box` } }, { props: ({ ownerState: e7 }) => !e7.dense, style: { [e5.breakpoints.up(`sm`)]: { minHeight: `auto` } } }, { props: ({ ownerState: e7 }) => e7.dense, style: { minHeight: 32, paddingTop: 4, paddingBottom: 4, ...e5.typography.body2, [`& .${tc.root} svg`]: { fontSize: `1.25rem` } } }] }))), u8 = t(function(e5, t5) {
  let n5 = X({ props: e5, name: `MuiMenuItem` }), { autoFocus: r5 = false, component: i5 = `li`, dense: o5 = false, divider: l5 = false, disableGutters: u5 = false, focusVisibleClassName: d5, role: f5 = `menuitem`, tabIndex: p5, className: m5, ...h5 } = n5, v2 = f5 === `menuitemcheckbox` || f5 === `menuitemradio` ? !!n5.selected : void 0, y2 = e8(), b2 = a(d3), x2 = c(() => ({ dense: o5 || b2.dense || false, disableGutters: u5 }), [b2.dense, o5, u5]), S2 = r8(), C2 = tl(), [w2] = s(() => C2 ?? /* @__PURE__ */ Symbol(`MenuItem`)), T2 = S2.suppressInitialFocusVisible, E2 = S2.itemsFocusableWhenDisabled, D2 = _(null);
  eo(() => {
    r5 && (!n5.disabled || E2) && D2.current && gb(D2.current, y2);
  }, [r5]);
  let O2 = { ...n5, dense: x2.dense, divider: l5, disableGutters: u5 }, k2 = c8(n5), { root: A2, ...j2 } = k2, M2 = _6({ id: w2, ref: t5, disabled: n5.disabled, focusableWhenDisabled: E2, selected: n5.selected }), N2 = _a(D2, M2.ref), P2;
  return p5 === void 0 ? S2.variant === `selectedMenu` ? P2 = M2.tabIndex : (!n5.disabled || E2) && (P2 = -1) : P2 = p5, g(d3.Provider, { value: x2, children: g(l8, { ref: N2, role: f5, "aria-checked": v2, tabIndex: P2, component: i5, internalNativeButton: false, focusableWhenDisabled: E2, suppressFocusVisible: T2, focusVisibleClassName: G(k2.focusVisible, d5), className: G(k2.root, m5), ...h5, ownerState: O2, classes: j2 }) });
}), d8 = { border: 0, clipPath: `inset(50%)`, height: `1px`, margin: `-1px`, overflow: `hidden`, padding: 0, position: `absolute`, whiteSpace: `nowrap`, width: `1px` }, f8 = oe({ themeId: it });
export {
  h0 as $,
  cr as $n,
  rc as $t,
  r4 as A,
  X as An,
  du as At,
  n2 as B,
  la as Bn,
  el as Bt,
  n3 as C,
  so as Cn,
  sd as Ct,
  c4 as D,
  eo as Dn,
  hu as Dt,
  f4 as E,
  to as En,
  od as Et,
  f2 as F,
  ma as Fn,
  dl as Ft,
  ry as G,
  ia as Gn,
  uc as Gt,
  gy as H,
  sa as Hn,
  gc as Ht,
  d2 as I,
  pa as In,
  il as It,
  iv as J,
  di as Jn,
  cc as Jt,
  ny as K,
  na as Kn,
  dc as Kt,
  a2 as L,
  da as Ln,
  rl as Lt,
  _2 as M,
  J as Mn,
  ou as Mt,
  g2 as N,
  ga as Nn,
  au as Nt,
  a4 as O,
  _a as On,
  mu as Ot,
  p2 as P,
  ha as Pn,
  ru as Pt,
  ev as Q,
  lr as Qn,
  ic as Qt,
  i2 as R,
  fa as Rn,
  nl as Rt,
  s3 as S,
  _o as Sn,
  of as St,
  m4 as T,
  ro as Tn,
  ad as Tt,
  dy as U,
  oa as Un,
  hc as Ut,
  hy as V,
  ca as Vn,
  _c as Vt,
  iy as W,
  aa as Wn,
  mc as Wt,
  nv as X,
  oi as Xn,
  sc as Xt,
  rv as Y,
  ui as Yn,
  oc as Yt,
  tv as Z,
  fr as Zn,
  ac as Zt,
  g3 as _,
  ns as _n,
  op as _t,
  t8 as a,
  ms as an,
  rt as ar,
  r0 as at,
  d3 as b,
  rs as bn,
  uf as bt,
  g6 as c,
  fs as cn,
  et as cr,
  f1 as ct,
  u6 as d,
  cs as dn,
  he as dr,
  _p as dt,
  nc as en,
  tr as er,
  m0 as et,
  a6 as f,
  ls as fn,
  me as fr,
  gp as ft,
  e6 as g,
  is as gn,
  ap as gt,
  _3 as h,
  as as hn,
  up as ht,
  o8 as i,
  _s as in,
  it as ir,
  a0 as it,
  e4 as j,
  Y as jn,
  lu as jt,
  i4 as k,
  Z as kn,
  uu as kt,
  d6 as l,
  us as ln,
  _e as lr,
  d1 as lt,
  n6 as m,
  os as mn,
  fp as mt,
  d8 as n,
  tc as nn,
  nn as nr,
  u0 as nt,
  e8 as o,
  hs as on,
  nt as or,
  p1 as ot,
  t6 as p,
  ss as pn,
  dp as pt,
  fv as q,
  fi as qn,
  lc as qt,
  u8 as r,
  gs as rn,
  mn as rr,
  $ as rt,
  _6 as s,
  ps as sn,
  tt as sr,
  m1 as st,
  f8 as t,
  ec as tn,
  gn as tr,
  p0 as tt,
  f6 as u,
  ds as un,
  ge as ur,
  u1 as ut,
  f3 as v,
  es as vn,
  ip as vt,
  g4 as w,
  ao as wn,
  Q as wt,
  u3 as x,
  go as xn,
  lf as xt,
  p3 as y,
  ts as yn,
  df as yt,
  r2 as z,
  ua as zn,
  tl as zt
};
