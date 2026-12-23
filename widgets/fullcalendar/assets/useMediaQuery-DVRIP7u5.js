import { t as e } from "./rolldown-runtime-9C0vUP4u.js";
import { Dt as t, Ft as n, Gt as r, Ht as i, It as a, Lt as o, Ot as s, Pt as c, Vt as l, W as u, X as d, Yt as f, Z as p, jt as m, q as h } from "./_virtual_mf___mfe_internal__fullcalendar__mf_owner__188208763212322__loadShare__shared-D_rWJeyV.js";
import { a as g, c as _, i as ee, o as v, r as te, s as ne, t as y } from "./emotion-use-insertion-effect-with-fallbacks.browser.esm-MhEwgWbJ.js";
function b(e3, ...t2) {
  let n2 = new URL(`https://mui.com/production-error/?code=${e3}`);
  return t2.forEach((e4) => n2.searchParams.append(`args[]`, e4)), `Minified MUI error #${e3}; visit ${n2} for the full message.`;
}
var re = (e3) => {
  let t2 = Object.keys(e3).map((t3) => ({ key: t3, val: e3[t3] })) || [];
  return t2.sort((e4, t3) => e4.val - t3.val), t2.reduce((e4, t3) => ({ ...e4, [t3.key]: t3.val }), {});
};
function ie(e3) {
  let { values: t2 = { xs: 0, sm: 600, md: 900, lg: 1200, xl: 1536 }, unit: n2 = `px`, step: r2 = 5, ...i2 } = e3, a2 = re(t2), o2 = Object.keys(a2);
  function s2(e4) {
    let r3 = typeof t2[e4] == `number` ? t2[e4] : e4;
    return typeof r3 == `string` && Number.isNaN(Number(r3)) ? `@media (min-width:${r3})` : `@media (min-width:${r3}${n2})`;
  }
  function c2(e4) {
    return `@media (max-width:${(typeof t2[e4] == `number` ? t2[e4] : e4) - r2 / 100}${n2})`;
  }
  function l2(e4, i3) {
    let a3 = o2.indexOf(i3);
    return `@media (min-width:${typeof t2[e4] == `number` ? t2[e4] : e4}${n2}) and (max-width:${(a3 !== -1 && typeof t2[o2[a3]] == `number` ? t2[o2[a3]] : i3) - r2 / 100}${n2})`;
  }
  let u2 = [];
  for (let e4 = 0; e4 < o2.length; e4 += 1) u2.push(s2(o2[e4]));
  return { keys: o2, values: a2, up: s2, down: c2, between: l2, only: function(e4) {
    return o2.indexOf(e4) + 1 < o2.length ? l2(e4, o2[o2.indexOf(e4) + 1]) : s2(e4);
  }, not: function(e4) {
    let t3 = o2.indexOf(e4);
    return t3 === 0 ? s2(o2[1]) : t3 === o2.length - 1 ? c2(o2[t3]) : l2(e4, o2[o2.indexOf(e4) + 1]).replace(`@media`, `@media not all and`);
  }, unit: n2, internal_mediaKeys: u2, ...i2 };
}
var ae = e(((e3) => {
  var t2 = /* @__PURE__ */ Symbol.for(`react.fragment`), n2 = /* @__PURE__ */ Symbol.for(`react.strict_mode`), r2 = /* @__PURE__ */ Symbol.for(`react.profiler`), i2 = /* @__PURE__ */ Symbol.for(`react.consumer`), a2 = /* @__PURE__ */ Symbol.for(`react.context`), o2 = /* @__PURE__ */ Symbol.for(`react.forward_ref`), s2 = /* @__PURE__ */ Symbol.for(`react.suspense`), c2 = /* @__PURE__ */ Symbol.for(`react.suspense_list`), l2 = /* @__PURE__ */ Symbol.for(`react.memo`), u2 = /* @__PURE__ */ Symbol.for(`react.lazy`), d2 = /* @__PURE__ */ Symbol.for(`react.view_transition`), f2 = /* @__PURE__ */ Symbol.for(`react.client.reference`);
  e3.isValidElementType = function(e4) {
    return !!(typeof e4 == `string` || typeof e4 == `function` || e4 === t2 || e4 === r2 || e4 === n2 || e4 === s2 || e4 === c2 || e4 === d2 || typeof e4 == `object` && e4 && (e4.$$typeof === u2 || e4.$$typeof === l2 || e4.$$typeof === a2 || e4.$$typeof === i2 || e4.$$typeof === o2 || e4.$$typeof === f2 || e4.getModuleId !== void 0));
  };
})), oe = e(((e3, t2) => {
  t2.exports = ae();
}))();
function x(e3) {
  if (typeof e3 != `object` || !e3) return false;
  let t2 = Object.getPrototypeOf(e3);
  return (t2 === null || t2 === Object.prototype || Object.getPrototypeOf(t2) === null) && !(Symbol.toStringTag in e3) && !(Symbol.iterator in e3);
}
function se(e3) {
  if (m(e3) || oe.isValidElementType(e3) || !x(e3)) return e3;
  let t2 = {};
  return Object.keys(e3).forEach((n2) => {
    t2[n2] = se(e3[n2]);
  }), t2;
}
function S(e3, t2, n2 = { clone: true }) {
  let r2 = n2.clone ? { ...e3 } : e3;
  return x(e3) && x(t2) && Object.keys(t2).forEach((i2) => {
    m(t2[i2]) || oe.isValidElementType(t2[i2]) ? r2[i2] = t2[i2] : x(t2[i2]) && Object.prototype.hasOwnProperty.call(e3, i2) && x(e3[i2]) ? r2[i2] = S(e3[i2], t2[i2], n2) : n2.clone ? r2[i2] = x(t2[i2]) ? se(t2[i2]) : t2[i2] : r2[i2] = t2[i2];
  }), r2;
}
function ce(e3, t2 = -(2 ** 53 - 1), n2 = 2 ** 53 - 1) {
  return Math.max(t2, Math.min(e3, n2));
}
function le(e3, t2 = 0, n2 = 1) {
  return ce(e3, t2, n2);
}
function ue(e3) {
  e3 = e3.slice(1);
  let t2 = RegExp(`.{1,${e3.length >= 6 ? 2 : 1}}`, `g`), n2 = e3.match(t2);
  return n2 && n2[0].length === 1 && (n2 = n2.map((e4) => e4 + e4)), n2 ? `rgb${n2.length === 4 ? `a` : ``}(${n2.map((e4, t3) => t3 < 3 ? parseInt(e4, 16) : Math.round(parseInt(e4, 16) / 255 * 1e3) / 1e3).join(`, `)})` : ``;
}
function C(e3) {
  if (e3.type) return e3;
  if (e3.charAt(0) === `#`) return C(ue(e3));
  let t2 = e3.indexOf(`(`), n2 = e3.substring(0, t2);
  if (![`rgb`, `rgba`, `hsl`, `hsla`, `color`].includes(n2)) throw Error(b(9, e3));
  let r2 = e3.substring(t2 + 1, e3.length - 1), i2;
  if (n2 === `color`) {
    if (r2 = r2.split(/\s*\/\s*|\s+/), i2 = r2.shift(), ![`srgb`, `display-p3`, `a98-rgb`, `prophoto-rgb`, `rec-2020`].includes(i2)) throw Error(b(10, i2));
  } else r2 = r2.split(`,`);
  return r2 = r2.map((e4) => parseFloat(e4)), { type: n2, values: r2, colorSpace: i2 };
}
var de = (e3) => {
  let t2 = C(e3);
  return t2.values.slice(0, 3).map((e4, n2) => t2.type.includes(`hsl`) && n2 !== 0 ? `${e4}%` : e4).join(` `);
}, et = (e3, t2) => {
  try {
    return de(e3);
  } catch {
    return e3;
  }
};
function w(e3) {
  let { type: t2, colorSpace: n2 } = e3, { values: r2 } = e3;
  return t2.includes(`rgb`) ? r2 = r2.map((e4, t3) => t3 < 3 ? parseInt(e4, 10) : e4) : t2.includes(`hsl`) && (r2[1] = `${r2[1]}%`, r2[2] = `${r2[2]}%`), t2.includes(`color`) ? (r2.length === 4 && (r2 = [...r2.slice(0, 3), `/${r2[3]}`]), r2 = `${n2} ${r2.join(` `)}`) : r2 = `${r2.join(`, `)}`, `${t2}(${r2})`;
}
function tt(e3) {
  if (e3.startsWith(`#`)) return e3;
  let { values: t2 } = C(e3);
  return `#${t2.map((e4, t3) => (function(e5) {
    let t4 = e5.toString(16);
    return t4.length === 1 ? `0${t4}` : t4;
  })(t3 === 3 ? Math.round(255 * e4) : e4)).join(``)}`;
}
function nt(e3) {
  e3 = C(e3);
  let { values: t2 } = e3, n2 = t2[0], r2 = t2[1] / 100, i2 = t2[2] / 100, a2 = r2 * Math.min(i2, 1 - i2), o2 = (e4, t3 = (e4 + n2 / 30) % 12) => i2 - a2 * Math.max(Math.min(t3 - 3, 9 - t3, 1), -1), s2 = `rgb`, c2 = [Math.round(o2(0) * 255), Math.round(o2(8) * 255), Math.round(o2(4) * 255)];
  return e3.type === `hsla` && (s2 += `a`, c2.push(t2[3])), w({ type: s2, values: c2 });
}
function T(e3) {
  e3 = C(e3);
  let t2 = e3.type === `hsl` || e3.type === `hsla` ? C(nt(e3)).values : e3.values;
  return t2 = t2.map((t3) => (e3.type !== `color` && (t3 /= 255), t3 <= 0.03928 ? t3 / 12.92 : ((t3 + 0.055) / 1.055) ** 2.4)), Number((0.2126 * t2[0] + 0.7152 * t2[1] + 0.0722 * t2[2]).toFixed(3));
}
function rt(e3, t2) {
  let n2 = T(e3), r2 = T(t2);
  return (Math.max(n2, r2) + 0.05) / (Math.min(n2, r2) + 0.05);
}
function it(e3, t2) {
  return e3 = C(e3), t2 = le(t2), (e3.type === `rgb` || e3.type === `hsl`) && (e3.type += `a`), e3.values[3] = t2, w(e3);
}
function at(e3, t2, n2) {
  try {
    return it(e3, t2);
  } catch {
    return e3;
  }
}
function ot(e3, t2) {
  if (e3 = C(e3), t2 = le(t2), e3.type.includes(`hsl`)) e3.values[2] *= 1 - t2;
  else if (e3.type.includes(`rgb`) || e3.type.includes(`color`)) for (let n2 = 0; n2 < 3; n2 += 1) e3.values[n2] *= 1 - t2;
  return w(e3);
}
function st(e3, t2, n2) {
  try {
    return ot(e3, t2);
  } catch {
    return e3;
  }
}
function ct(e3, t2) {
  if (e3 = C(e3), t2 = le(t2), e3.type.includes(`hsl`)) e3.values[2] += (100 - e3.values[2]) * t2;
  else if (e3.type.includes(`rgb`)) for (let n2 = 0; n2 < 3; n2 += 1) e3.values[n2] += (255 - e3.values[n2]) * t2;
  else if (e3.type.includes(`color`)) for (let n2 = 0; n2 < 3; n2 += 1) e3.values[n2] += (1 - e3.values[n2]) * t2;
  return w(e3);
}
function lt(e3, t2, n2) {
  try {
    return ct(e3, t2);
  } catch {
    return e3;
  }
}
function ut(e3, t2 = 0.15) {
  return T(e3) > 0.5 ? ot(e3, t2) : ct(e3, t2);
}
function dt(e3, t2, n2) {
  try {
    return ut(e3, t2);
  } catch {
    return e3;
  }
}
function en(e3, t2, n2, r2 = 1) {
  let i2 = (e4, t3) => Math.round((e4 ** (1 / r2) * (1 - n2) + t3 ** (1 / r2) * n2) ** r2), a2 = C(e3), o2 = C(t2);
  return w({ type: `rgb`, values: [i2(a2.values[0], o2.values[0]), i2(a2.values[1], o2.values[1]), i2(a2.values[2], o2.values[2])] });
}
function tn(e3) {
  if (e3 == null) return true;
  for (let t2 in e3) return false;
  return true;
}
function E(e3, t2) {
  let n2 = Array.isArray(t2), r2 = Array.isArray(e3);
  return typeof t2 != `object` || !t2 ? t2 : typeof e3 != `object` || !e3 || e3 instanceof RegExp || e3 instanceof Date ? D(t2) : n2 && r2 ? an(e3, t2) : n2 === r2 ? (function(e4, t3) {
    for (let n3 in t3) n3 !== `__proto__` && n3 !== `constructor` && n3 !== `prototype` && (e4[n3] = n3 in e4 ? E(e4[n3], t3[n3]) : D(t3[n3]));
    return e4;
  })(e3, t2) : D(t2);
}
function nn(e3) {
  let t2 = 0, n2 = e3.length, r2 = Array(n2);
  for (t2 = 0; t2 < n2; t2 += 1) r2[t2] = D(e3[t2]);
  return r2;
}
function rn(e3) {
  let t2 = {};
  for (let n2 in e3) n2 !== `__proto__` && n2 !== `constructor` && n2 !== `prototype` && (t2[n2] = D(e3[n2]));
  return t2;
}
function an(e3, t2) {
  let n2 = e3.length;
  for (let r2 = 0; r2 < t2.length; r2 += 1) e3[n2 + r2] = D(t2[r2]);
  return e3;
}
function D(e3) {
  return typeof e3 == `object` && e3 && !(e3 instanceof RegExp) && !(e3 instanceof Date) ? Array.isArray(e3) ? nn(e3) : rn(e3) : e3;
}
var on = { clone: false }, sn = /min-width:\s*([0-9.]+)/;
function cn(e3, t2) {
  if (!e3.containerQueries || !ln(t2)) return t2;
  let n2 = [];
  for (let e4 in t2) e4.startsWith(`@container`) && n2.push(e4);
  n2.sort((e4, t3) => {
    var _a, _b;
    return +(((_a = e4.match(sn)) == null ? void 0 : _a[1]) || 0) - (((_b = t3.match(sn)) == null ? void 0 : _b[1]) || 0);
  });
  let r2 = t2;
  for (let e4 = 0; e4 < n2.length; e4 += 1) {
    let t3 = n2[e4], i2 = r2[t3];
    delete r2[t3], r2[t3] = i2;
  }
  return r2;
}
function ln(e3) {
  for (let t2 in e3) if (t2.startsWith(`@container`)) return true;
  return false;
}
function un(e3, t2) {
  return t2 === `@` || t2.startsWith(`@`) && (e3.some((e4) => t2.startsWith(`@${e4}`)) || !!t2.match(/^@\d/));
}
function dn(e3, t2) {
  let n2 = t2.match(/^@([^/]+)?\/?(.+)?$/);
  if (!n2) return null;
  let [, r2, i2] = n2, a2 = Number.isNaN(+r2) ? r2 || 0 : +r2;
  return e3.containerQueries(i2).up(a2);
}
function er(e3) {
  let t2 = (e4, t3) => e4.replace(`@media`, t3 ? `@container ${t3}` : `@container`);
  function n2(n3, r3) {
    n3.up = (...n4) => t2(e3.breakpoints.up(...n4), r3), n3.down = (...n4) => t2(e3.breakpoints.down(...n4), r3), n3.between = (...n4) => t2(e3.breakpoints.between(...n4), r3), n3.only = (...n4) => t2(e3.breakpoints.only(...n4), r3), n3.not = (...n4) => {
      let i2 = t2(e3.breakpoints.not(...n4), r3);
      return i2.includes(`not all and`) ? i2.replace(`not all and `, ``).replace(`min-width:`, `width<`).replace(`max-width:`, `width>`).replace(`) and (`, `) or (`) : i2;
    };
  }
  let r2 = (e4) => {
    let t3 = {};
    return n2(t3, e4), t3;
  };
  return n2(r2), { ...e3, containerQueries: r2 };
}
var tr = {}, O = { xs: 0, sm: 600, md: 900, lg: 1200, xl: 1536 }, k = ie({ values: O }), nr = { containerQueries: (e3) => ({ up: (t2) => {
  let n2 = typeof t2 == `number` ? t2 : O[t2] || t2;
  return typeof n2 == `number` && (n2 = `${n2}px`), e3 ? `@container ${e3} (min-width:${n2})` : `@container (min-width:${n2})`;
} }) };
function A(e3, t2, n2) {
  let r2 = {};
  return j(r2, e3.theme, t2, (e4, t3, i2) => {
    let a2 = n2(t3, i2);
    e4 ? r2[e4] = a2 : E(r2, a2);
  });
}
function j(e3, t2, n2, r2) {
  if (t2 ?? (t2 = tr), Array.isArray(n2)) {
    let i2 = t2.breakpoints ?? k;
    for (let t3 = 0; t3 < n2.length; t3 += 1) rr(e3, i2.up(i2.keys[t3]), n2[t3], void 0, r2);
    return e3;
  }
  if (typeof n2 == `object`) {
    let i2 = t2.breakpoints ?? k, a2 = i2.values ?? O;
    for (let o2 in n2) if (un(i2.keys, o2)) {
      let i3 = dn(t2.containerQueries ? t2 : nr, o2);
      i3 && rr(e3, i3, n2[o2], o2, r2);
    } else if (o2 in a2) rr(e3, i2.up(o2), n2[o2], o2, r2);
    else {
      let t3 = o2;
      e3[t3] = n2[t3];
    }
    return e3;
  }
  return r2(void 0, n2), e3;
}
function rr(e3, t2, n2, r2, i2) {
  e3[t2] ?? (e3[t2] = {}), i2(t2, n2, r2);
}
function ir(e3) {
  let t2 = (t3) => {
    let n2 = t3.theme || {}, r2 = e3(t3), i2 = n2.breakpoints || k;
    return (function(e4, t4) {
      return t4 ? S(e4, t4, on) : e4;
    })(r2, i2.keys.reduce((r3, a2) => (t3[a2] && (r3 || (r3 = {}), r3[i2.up(a2)] = e3({ theme: n2, ...t3[a2] })), r3), null));
  };
  return t2.propTypes = {}, t2.filterProps = [`xs`, `sm`, `md`, `lg`, `xl`, ...e3.filterProps], t2;
}
function ar(e3 = k) {
  let { internal_mediaKeys: t2 } = e3, n2 = {};
  for (let e4 = 0; e4 < t2.length; e4 += 1) n2[t2[e4]] = {};
  return n2;
}
function or(e3, t2) {
  let n2 = e3.internal_mediaKeys;
  for (let e4 = 0; e4 < n2.length; e4 += 1) {
    let r2 = n2[e4];
    tn(t2[r2]) && delete t2[r2];
  }
  return t2;
}
function sr(e3, ...t2) {
  return or(e3, [ar(e3), ...t2].reduce((e4, t3) => S(e4, t3), {}));
}
function cr(e3, t2) {
  if (typeof e3 != `object`) return {};
  let n2 = {}, r2 = Object.keys(t2);
  return Array.isArray(e3) ? r2.forEach((t3, r3) => {
    r3 < e3.length && (n2[t3] = true);
  }) : r2.forEach((t3) => {
    e3[t3] != null && (n2[t3] = true);
  }), n2;
}
function lr(e3) {
  let { values: t2, breakpoints: n2, base: r2 } = e3, i2 = r2 || cr(t2, n2), a2 = Object.keys(i2);
  if (a2.length === 0) return t2;
  let o2;
  return a2.reduce((e4, n3, r3) => {
    if (Array.isArray(t2)) e4[n3] = t2[r3] == null ? t2[o2] : t2[r3], o2 = r3;
    else if (typeof t2 == `object` && t2) {
      let r4 = t2;
      e4[n3] = r4[n3] == null ? r4[o2] : r4[n3], o2 = n3;
    } else e4[n3] = t2;
    return e4;
  }, {});
}
function ur(e3, t2) {
  if (Array.isArray(t2)) return true;
  if (typeof t2 == `object` && t2) {
    for (let n3 = 0; n3 < e3.keys.length; n3 += 1) if (e3.keys[n3] in t2) return true;
    let n2 = Object.keys(t2);
    for (let t3 = 0; t3 < n2.length; t3 += 1) if (un(e3.keys, n2[t3])) return true;
  }
  return false;
}
function dr(e3) {
  if (typeof e3 != `string`) throw Error(b(7));
  return e3.charAt(0).toUpperCase() + e3.slice(1);
}
function ei(e3, t2, n2, r2 = n2) {
  let i2;
  return i2 = typeof e3 == `function` ? e3(n2) : Array.isArray(e3) ? e3[n2] || r2 : typeof n2 == `string` && M(e3, n2) || r2, t2 && (i2 = t2(i2, r2, e3)), i2;
}
function ti(e3, t2, n2, r2) {
  let i2;
  return i2 = typeof e3 == `function` ? e3(n2) : Array.isArray(e3) ? e3[n2] || n2 : typeof n2 == `string` && M(e3, n2, true, r2) || n2, t2 && (i2 = t2(i2, n2, e3)), i2;
}
function M(e3, t2, n2 = true, r2 = void 0) {
  if (!e3 || !t2) return null;
  let i2 = t2.split(`.`);
  if (e3.vars && n2) {
    let t3 = ni(e3.vars, i2, r2);
    if (t3 != null) return t3;
  }
  return ni(e3, i2, r2);
}
function ni(e3, t2, n2 = void 0) {
  let r2, i2 = e3, a2 = 0;
  for (; a2 < t2.length; ) {
    if (i2 == null) return i2;
    r2 = i2, i2 = i2[t2[a2]], a2 += 1;
  }
  if (n2 && i2 === void 0) {
    let e4 = t2[t2.length - 1], i3 = `${n2}${e4 === "default" ? `` : dr(e4)}`;
    return r2 == null ? void 0 : r2[i3];
  }
  return i2;
}
function N(e3) {
  let { prop: t2, cssProperty: n2 = e3.prop, themeKey: r2, transform: i2 } = e3, a2 = (e4) => {
    if (e4[t2] == null) return null;
    let a3 = e4[t2], o2 = M(e4.theme, r2) || {};
    return A(e4, a3, (e5) => {
      let r3 = ti(o2, i2, e5, t2);
      return n2 === false ? r3 : { [n2]: r3 };
    });
  };
  return a2.propTypes = {}, a2.filterProps = [t2], a2;
}
var ri = { internal_cache: {} }, ii = { m: `margin`, p: `padding` }, ai = { t: `Top`, r: `Right`, b: `Bottom`, l: `Left`, x: [`Left`, `Right`], y: [`Top`, `Bottom`] }, oi = { marginX: `mx`, marginY: `my`, paddingX: `px`, paddingY: `py` }, P = {};
for (let e3 in ii) P[e3] = [ii[e3]];
for (let e3 in ii) for (let t2 in ai) {
  let n2 = ii[e3], r2 = ai[t2], i2 = Array.isArray(r2) ? r2.map((e4) => n2 + e4) : [n2 + r2];
  P[e3 + t2] = i2;
}
for (let e3 in oi) P[e3] = P[oi[e3]];
var F = /* @__PURE__ */ new Set([`m`, `mt`, `mr`, `mb`, `ml`, `mx`, `my`, `margin`, `marginTop`, `marginRight`, `marginBottom`, `marginLeft`, `marginX`, `marginY`, `marginInline`, `marginInlineStart`, `marginInlineEnd`, `marginBlock`, `marginBlockStart`, `marginBlockEnd`]), I = /* @__PURE__ */ new Set([`p`, `pt`, `pr`, `pb`, `pl`, `px`, `py`, `padding`, `paddingTop`, `paddingRight`, `paddingBottom`, `paddingLeft`, `paddingX`, `paddingY`, `paddingInline`, `paddingInlineStart`, `paddingInlineEnd`, `paddingBlock`, `paddingBlockStart`, `paddingBlockEnd`]), si = /* @__PURE__ */ new Set([...F, ...I]);
function ci(e3, t2, n2, r2) {
  let i2 = M(e3, t2, true) ?? n2;
  return typeof i2 == `number` || typeof i2 == `string` ? (e4) => typeof e4 == `string` ? e4 : typeof i2 == `string` ? i2.startsWith(`var(`) && e4 === 0 ? 0 : i2.startsWith(`var(`) && e4 === 1 ? i2 : `calc(${e4} * ${i2})` : i2 * e4 : Array.isArray(i2) ? (e4) => {
    if (typeof e4 == `string`) return e4;
    let t3 = i2[Math.abs(e4)];
    return e4 >= 0 ? t3 : typeof t3 == `number` ? -t3 : typeof t3 == `string` && t3.startsWith(`var(`) ? `calc(-1 * ${t3})` : `-${t3}`;
  } : typeof i2 == `function` ? i2 : () => void 0;
}
var li = /* @__PURE__ */ new WeakMap();
function L(e3, t2, n2, r2) {
  let i2 = ci(e3, t2, n2, r2), a2 = e3 == null ? void 0 : e3[t2];
  if ((function(e4, t3) {
    return typeof e4 == `function` && !!e4.keys && t3 !== e4;
  })(a2, i2)) {
    let t3 = li.get(e3);
    if (t3 && t3.scale === a2 || (t3 = { scale: a2, byProp: {} }, li.set(e3, t3)), !t3.byProp[r2]) {
      let e4 = (e5) => typeof e5 == `string` && a2.keys.has(e5) ? a2(e5) : i2(e5);
      e4.keys = a2.keys, t3.byProp[r2] = e4;
    }
    return t3.byProp[r2];
  }
  return i2;
}
function ui(e3) {
  return L(e3, `spacing`, 8, `spacing`);
}
function R(e3, t2) {
  var _a;
  return t2 == null ? t2 : typeof t2 == `string` ? ((_a = e3.keys) == null ? void 0 : _a.has(t2)) ? e3(t2) : t2 : e3(t2);
}
var di = [``];
function ea(e3, t2) {
  var _a;
  let n2 = e3.theme ?? ri, r2 = ((_a = n2 == null ? void 0 : n2.internal_cache) == null ? void 0 : _a.unarySpacing) ?? ui(n2), i2 = {};
  for (let n3 in e3) {
    if (!t2.has(n3)) continue;
    let a2 = P[n3] ?? (di[0] = n3, di), o2 = e3[n3];
    j(i2, e3.theme, o2, (e4, t3) => {
      let n4 = e4 ? i2[e4] : i2;
      for (let e5 = 0; e5 < a2.length; e5 += 1) n4[a2[e5]] = R(r2, t3);
    });
  }
  return i2;
}
function ta(e3) {
  return ea(e3, F);
}
ta.propTypes = {}, ta.filterProps = F;
var z = ta;
function na(e3) {
  return ea(e3, I);
}
na.propTypes = {}, na.filterProps = I;
var B = na;
function ra(e3) {
  return ea(e3, si);
}
ra.propTypes = {}, ra.filterProps = si;
var ia = ra, aa = /^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|fetchpriority|fetchPriority|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|popover|popoverTarget|popoverTargetAction|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/, oa = _(function(e3) {
  return aa.test(e3) || e3.charCodeAt(0) === 111 && e3.charCodeAt(1) === 110 && e3.charCodeAt(2) < 91;
}), sa = function(e3) {
  return e3 !== `theme`;
}, ca = function(e3) {
  return typeof e3 == `string` && e3.charCodeAt(0) > 96 ? oa : sa;
}, la = function(e3, t2, n2) {
  var r2;
  if (t2) {
    var i2 = t2.shouldForwardProp;
    r2 = e3.__emotion_forwardProp && i2 ? function(t3) {
      return e3.__emotion_forwardProp(t3) && i2(t3);
    } : i2;
  }
  return typeof r2 != `function` && n2 && (r2 = e3.__emotion_forwardProp), r2;
}, ua = function(e3) {
  var t2 = e3.cache, n2 = e3.serialized, r2 = e3.isStringTag;
  return v(t2, n2, r2), y(function() {
    return g(t2, n2, r2);
  }), null;
}, da = function e2(t2, r2) {
  var i2 = t2.__emotion_real === t2, o2 = i2 && t2.__emotion_base || t2, c2, l2;
  r2 !== void 0 && (c2 = r2.label, l2 = r2.target);
  var u2 = la(t2, r2, i2), d2 = u2 || ca(o2), f2 = !d2(`as`);
  return function() {
    var m2 = arguments, g2 = i2 && t2.__emotion_styles !== void 0 ? t2.__emotion_styles.slice(0) : [];
    if (c2 !== void 0 && g2.push(`label:` + c2 + `;`), m2[0] == null || m2[0].raw === void 0) g2.push.apply(g2, m2);
    else {
      var _2 = m2[0];
      g2.push(_2[0]);
      for (var v2 = m2.length, y2 = 1; y2 < v2; y2++) g2.push(m2[y2], _2[y2]);
    }
    var b2 = p(function(e3, t3, r3) {
      var i3 = f2 && e3.as || o2, c3 = ``, p2 = [], m3 = e3;
      if (e3.theme == null) {
        for (var _3 in m3 = {}, e3) m3[_3] = e3[_3];
        m3.theme = n(h);
      }
      typeof e3.className == `string` ? c3 = ee(t3.registered, p2, e3.className) : e3.className != null && (c3 = e3.className + ` `);
      var v3 = te(g2.concat(p2), t3.registered, m3);
      c3 += t3.key + `-` + v3.name, l2 !== void 0 && (c3 += ` ` + l2);
      var ne2 = f2 && u2 === void 0 ? ca(i3) : d2, y3 = {};
      for (var b3 in e3) f2 && b3 === `as` || ne2(b3) && (y3[b3] = e3[b3]);
      return y3.className = c3, r3 && (y3.ref = r3), s(a, null, s(ua, { cache: t3, serialized: v3, isStringTag: typeof i3 == `string` }), s(i3, y3));
    });
    return b2.displayName = c2 === void 0 ? `Styled(` + (typeof o2 == `string` ? o2 : o2.displayName || o2.name || `Component`) + `)` : c2, b2.defaultProps = t2.defaultProps, b2.__emotion_real = b2, b2.__emotion_base = o2, b2.__emotion_styles = g2, b2.__emotion_forwardProp = u2, Object.defineProperty(b2, "toString", { value: function() {
      return `.` + l2;
    } }), b2.withComponent = function(t3, n2) {
      return e2(t3, ne({}, r2, n2, { shouldForwardProp: la(b2, n2, true) })).apply(void 0, g2);
    }, b2;
  };
}, eo = `a.abbr.address.area.article.aside.audio.b.base.bdi.bdo.big.blockquote.body.br.button.canvas.caption.cite.code.col.colgroup.data.datalist.dd.del.details.dfn.dialog.div.dl.dt.em.embed.fieldset.figcaption.figure.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.iframe.img.input.ins.kbd.keygen.label.legend.li.link.main.map.mark.marquee.menu.menuitem.meta.meter.nav.noscript.object.ol.optgroup.option.output.p.param.picture.pre.progress.q.rp.rt.ruby.s.samp.script.section.select.small.source.span.strong.style.sub.summary.sup.table.tbody.td.textarea.tfoot.th.thead.time.title.tr.track.u.ul.var.video.wbr.circle.clipPath.defs.ellipse.foreignObject.g.image.line.linearGradient.mask.path.pattern.polygon.polyline.radialGradient.rect.stop.svg.text.tspan`.split(`.`), to = da.bind(null);
eo.forEach(function(e3) {
  to[e3] = to(e3);
});
function no(e3, t2) {
  return to(e3, t2);
}
var ro = [];
function V(e3) {
  return ro[0] = e3, te(ro);
}
function io() {
  var _a;
  return (_a = d()) == null ? void 0 : _a.nonce;
}
var ao = typeof window < `u` ? l : o;
function oo(e3 = null) {
  let t2 = n(h);
  return !t2 || (function(e4) {
    return Object.keys(e4).length === 0;
  })(t2) ? e3 : t2;
}
var so = t(void 0);
function co({ value: e3, ...t2 }) {
  return u(so.Provider, { value: e3 ?? true, ...t2 });
}
var lo = () => n(so) ?? false;
function uo(e3) {
  var t2, n2, r2 = ``;
  if (typeof e3 == `string` || typeof e3 == `number`) r2 += e3;
  else if (typeof e3 == `object`) {
    if (Array.isArray(e3)) {
      var i2 = e3.length;
      for (t2 = 0; t2 < i2; t2++) e3[t2] && (n2 = uo(e3[t2])) && (r2 && (r2 += ` `), r2 += n2);
    } else for (n2 in e3) e3[n2] && (r2 && (r2 += ` `), r2 += n2);
  }
  return r2;
}
function es() {
  for (var e3, t2, n2 = 0, r2 = ``, i2 = arguments.length; n2 < i2; n2++) (e3 = arguments[n2]) && (t2 = uo(e3)) && (r2 && (r2 += ` `), r2 += t2);
  return r2;
}
function H(e3, t2, n2 = false) {
  let r2 = { ...t2 };
  for (let i2 in e3) if (Object.prototype.hasOwnProperty.call(e3, i2)) {
    let a2 = i2;
    if (a2 === `components` || a2 === `slots`) r2[a2] = { ...e3[a2], ...r2[a2] };
    else if (a2 === `componentsProps` || a2 === `slotProps`) {
      let i3 = e3[a2], o2 = t2[a2];
      if (!o2) r2[a2] = i3 || {};
      else if (!i3) r2[a2] = o2;
      else {
        r2[a2] = { ...o2 };
        for (let e4 in i3) if (Object.prototype.hasOwnProperty.call(i3, e4)) {
          let t3 = e4, s2 = i3[t3], c2 = o2[t3];
          typeof s2 == `function` || typeof c2 == `function` ? r2[a2][t3] = (...e5) => H((typeof s2 == `function` ? s2(...e5) : s2) ?? {}, (typeof c2 == `function` ? c2(...e5) : c2) ?? {}, n2) : r2[a2][t3] = H(s2 ?? {}, c2 ?? {}, n2);
        }
      }
    } else a2 === `className` && n2 && t2.className !== void 0 ? r2.className = es(e3 == null ? void 0 : e3.className, t2 == null ? void 0 : t2.className) : a2 === `style` && n2 && t2.style ? r2.style = { ...e3 == null ? void 0 : e3.style, ...t2 == null ? void 0 : t2.style } : r2[a2] === void 0 && (r2[a2] = e3[a2]);
  }
  return r2;
}
var ts = t(void 0);
function ns({ value: e3, children: t2 }) {
  return u(ts.Provider, { value: e3, children: t2 });
}
function rs(e3) {
  let { theme: t2, name: n2, props: r2 } = e3;
  if (!t2 || !t2.components || !t2.components[n2]) return r2;
  let i2 = t2.components[n2];
  return i2.defaultProps ? H(i2.defaultProps, r2, t2.components.mergeClassNameAndStyle) : !i2.styleOverrides && !i2.variants ? H(i2, r2, t2.components.mergeClassNameAndStyle) : r2;
}
function is({ props: e3, name: t2 }) {
  return rs({ props: e3, name: t2, theme: { components: n(ts) } });
}
var as = 0, os = { ...f }.useId;
function ss(e3) {
  if (os !== void 0) {
    let t2 = os();
    return e3 ?? t2;
  }
  return (function(e4) {
    let [t2, n2] = r(e4), i2 = e4 || t2;
    return o(() => {
      t2 ?? (as += 1, n2(`mui-${as}`));
    }, [t2]), i2;
  })(e3);
}
var cs = { borderRadius: 4 };
function ls(e3 = 8, t2 = ui({ spacing: e3 })) {
  if (e3.mui) return e3;
  let n2 = (...e4) => (e4.length === 0 ? [1] : e4).map((e5) => {
    let n3 = t2(e5);
    return typeof n3 == `number` ? `${n3}px` : n3;
  }).join(` `);
  return n2.mui = true, n2;
}
function U(...e3) {
  let t2 = e3.reduce((e4, t3) => (t3.filterProps.forEach((n3) => {
    e4[n3] = t3;
  }), e4), {}), n2 = (e4) => {
    let n3 = {};
    for (let r2 in e4) t2[r2] && E(n3, t2[r2](e4));
    return n3;
  };
  return n2.propTypes = {}, n2.filterProps = e3.reduce((e4, t3) => e4.concat(t3.filterProps), []), n2;
}
function W(e3) {
  return typeof e3 == `number` ? `${e3}px solid` : e3;
}
function G(e3, t2) {
  return N({ prop: e3, themeKey: `borders`, transform: t2 });
}
var us = G(`border`, W), ds = G(`borderTop`, W), ec = G(`borderRight`, W), tc = G(`borderBottom`, W), nc = G(`borderLeft`, W), rc = G(`borderColor`), ic = G(`borderTopColor`), ac = G(`borderRightColor`), oc = G(`borderBottomColor`), sc = G(`borderLeftColor`), cc = G(`outline`, W), lc = G(`outlineColor`), K = (e3) => {
  if (e3.borderRadius !== void 0 && e3.borderRadius !== null) {
    let t2 = L(e3.theme, `shape.borderRadius`, 4, `borderRadius`);
    return A(e3, e3.borderRadius, (e4) => ({ borderRadius: R(t2, e4) }));
  }
  return null;
};
K.propTypes = {}, K.filterProps = [`borderRadius`];
var uc = U(us, ds, ec, tc, nc, rc, ic, ac, oc, sc, K, cc, lc), q = (e3) => {
  if (e3.gap !== void 0 && e3.gap !== null) {
    let t2 = L(e3.theme, `spacing`, 8, `gap`);
    return A(e3, e3.gap, (e4) => ({ gap: R(t2, e4) }));
  }
  return null;
};
q.propTypes = {}, q.filterProps = [`gap`];
var J = (e3) => {
  if (e3.columnGap !== void 0 && e3.columnGap !== null) {
    let t2 = L(e3.theme, `spacing`, 8, `columnGap`);
    return A(e3, e3.columnGap, (e4) => ({ columnGap: R(t2, e4) }));
  }
  return null;
};
J.propTypes = {}, J.filterProps = [`columnGap`];
var Y = (e3) => {
  if (e3.rowGap !== void 0 && e3.rowGap !== null) {
    let t2 = L(e3.theme, `spacing`, 8, `rowGap`);
    return A(e3, e3.rowGap, (e4) => ({ rowGap: R(t2, e4) }));
  }
  return null;
};
Y.propTypes = {}, Y.filterProps = [`rowGap`];
var dc = N({ prop: `gridColumn` }), el = N({ prop: `gridRow` }), tl = N({ prop: `gridAutoFlow` }), nl = N({ prop: `gridAutoColumns` }), rl = N({ prop: `gridAutoRows` }), il = N({ prop: `gridTemplateColumns` }), al = N({ prop: `gridTemplateRows` }), ol = N({ prop: `gridTemplateAreas` }), sl = N({ prop: `gridArea` }), cl = U(q, J, Y, dc, el, tl, nl, rl, il, al, ol, sl);
function X(e3, t2) {
  return t2 === `grey` ? t2 : e3;
}
var ll = N({ prop: `color`, themeKey: `palette`, transform: X }), ul = N({ prop: `bgcolor`, cssProperty: `backgroundColor`, themeKey: `palette`, transform: X }), dl = N({ prop: `backgroundColor`, themeKey: `palette`, transform: X }), eu = U(ll, ul, dl), tu = O;
function Z(e3) {
  return e3 <= 1 && e3 !== 0 ? `${e3 * 100}%` : e3;
}
var nu = N({ prop: `width`, transform: Z }), Q = (e3) => e3.maxWidth !== void 0 && e3.maxWidth !== null ? A(e3, e3.maxWidth, (t2) => {
  var _a, _b, _c, _d, _e;
  let n2 = ((_c = (_b = (_a = e3.theme) == null ? void 0 : _a.breakpoints) == null ? void 0 : _b.values) == null ? void 0 : _c[t2]) || tu[t2];
  return n2 ? ((_e = (_d = e3.theme) == null ? void 0 : _d.breakpoints) == null ? void 0 : _e.unit) === `px` ? { maxWidth: n2 } : { maxWidth: `${n2}${e3.theme.breakpoints.unit}` } : { maxWidth: Z(t2) };
}) : null;
Q.filterProps = [`maxWidth`];
var ru = N({ prop: `minWidth`, transform: Z }), iu = N({ prop: `height`, transform: Z }), au = N({ prop: `maxHeight`, transform: Z }), ou = N({ prop: `minHeight`, transform: Z }), su = N({ prop: `size`, cssProperty: `width`, transform: Z }), cu = N({ prop: `size`, cssProperty: `height`, transform: Z }), lu = N({ prop: `boxSizing` }), uu = U(nu, Q, ru, iu, au, ou, lu), du = { border: { themeKey: `borders`, transform: W }, borderTop: { themeKey: `borders`, transform: W }, borderRight: { themeKey: `borders`, transform: W }, borderBottom: { themeKey: `borders`, transform: W }, borderLeft: { themeKey: `borders`, transform: W }, borderColor: { themeKey: `palette` }, borderTopColor: { themeKey: `palette` }, borderRightColor: { themeKey: `palette` }, borderBottomColor: { themeKey: `palette` }, borderLeftColor: { themeKey: `palette` }, outline: { themeKey: `borders`, transform: W }, outlineColor: { themeKey: `palette` }, borderRadius: { themeKey: `shape.borderRadius`, style: K }, color: { themeKey: `palette`, transform: X }, bgcolor: { themeKey: `palette`, cssProperty: `backgroundColor`, transform: X }, backgroundColor: { themeKey: `palette`, transform: X }, p: { style: B }, pt: { style: B }, pr: { style: B }, pb: { style: B }, pl: { style: B }, px: { style: B }, py: { style: B }, padding: { style: B }, paddingTop: { style: B }, paddingRight: { style: B }, paddingBottom: { style: B }, paddingLeft: { style: B }, paddingX: { style: B }, paddingY: { style: B }, paddingInline: { style: B }, paddingInlineStart: { style: B }, paddingInlineEnd: { style: B }, paddingBlock: { style: B }, paddingBlockStart: { style: B }, paddingBlockEnd: { style: B }, m: { style: z }, mt: { style: z }, mr: { style: z }, mb: { style: z }, ml: { style: z }, mx: { style: z }, my: { style: z }, margin: { style: z }, marginTop: { style: z }, marginRight: { style: z }, marginBottom: { style: z }, marginLeft: { style: z }, marginX: { style: z }, marginY: { style: z }, marginInline: { style: z }, marginInlineStart: { style: z }, marginInlineEnd: { style: z }, marginBlock: { style: z }, marginBlockStart: { style: z }, marginBlockEnd: { style: z }, displayPrint: { cssProperty: false, transform: (e3) => ({ "@media print": { display: e3 } }) }, display: {}, overflow: {}, textOverflow: {}, visibility: {}, whiteSpace: {}, flexBasis: {}, flexDirection: {}, flexWrap: {}, justifyContent: {}, alignItems: {}, alignContent: {}, order: {}, flex: {}, flexGrow: {}, flexShrink: {}, alignSelf: {}, justifyItems: {}, justifySelf: {}, gap: { style: q }, rowGap: { style: Y }, columnGap: { style: J }, gridColumn: {}, gridRow: {}, gridAutoFlow: {}, gridAutoColumns: {}, gridAutoRows: {}, gridTemplateColumns: {}, gridTemplateRows: {}, gridTemplateAreas: {}, gridArea: {}, position: {}, zIndex: { themeKey: `zIndex` }, top: {}, right: {}, bottom: {}, left: {}, boxShadow: { themeKey: `shadows` }, width: { transform: Z }, maxWidth: { style: Q }, minWidth: { transform: Z }, height: { transform: Z }, maxHeight: { transform: Z }, minHeight: { transform: Z }, boxSizing: {}, font: { themeKey: `font` }, fontFamily: { themeKey: `typography` }, fontSize: { themeKey: `typography` }, fontStyle: { themeKey: `typography` }, fontWeight: { themeKey: `typography` }, letterSpacing: {}, textTransform: {}, lineHeight: {}, textAlign: {}, typography: { cssProperty: false, themeKey: `typography` } }, ed = {};
function td() {
  function e3(t2) {
    if (!t2.sx) return null;
    let { sx: n2, theme: r2 = ed, nested: i2 } = t2, a2 = r2.unstable_sxConfig ?? du, o2 = { sx: null, theme: r2, nested: true };
    function s2(n3) {
      let s3 = n3;
      if (typeof n3 == `function`) s3 = n3(r2);
      else if (typeof n3 != `object`) return n3;
      if (!s3) return null;
      let c2 = r2.breakpoints ?? k, l2 = ar(c2);
      for (let n4 in s3) {
        let i3 = id(s3[n4], r2);
        i3 != null && (typeof i3 == `object` ? a2[n4] ? rd(l2, n4, i3, r2, a2) : ur(c2, i3) ? j(l2, t2.theme, i3, (e4, t3) => {
          l2[e4][n4] = t3;
        }) : (o2.sx = i3, l2[n4] = e3(o2)) : rd(l2, n4, i3, r2, a2));
      }
      return !i2 && r2.modularCssLayers ? { "@layer sx": cn(r2, or(c2, l2)) } : cn(r2, or(c2, l2));
    }
    return Array.isArray(n2) ? n2.map(s2) : s2(n2);
  }
  return e3.filterProps = [`sx`], e3;
}
var nd = td();
function rd(e3, t2, n2, r2, i2) {
  let a2 = i2[t2];
  if (!a2) {
    e3[t2] = n2;
    return;
  }
  if (n2 == null) return;
  let { themeKey: o2 } = a2;
  if (o2 === `typography` && n2 === `inherit`) {
    e3[t2] = n2;
    return;
  }
  let { style: s2 } = a2;
  if (s2) {
    E(e3, s2({ [t2]: n2, theme: r2 }));
    return;
  }
  let { cssProperty: c2 = t2, transform: l2 } = a2, u2 = M(r2, o2);
  j(e3, r2, n2, (n3, r3) => {
    let i3 = ti(u2, l2, r3, t2);
    c2 === false ? E(n3 ? e3[n3] : e3, i3) : n3 ? e3[n3][c2] = i3 : e3[c2] = i3;
  });
}
function id(e3, t2) {
  return typeof e3 == `function` ? e3(t2) : e3;
}
function ad(e3, t2) {
  var _a;
  let n2 = this;
  if (n2.vars) {
    if (!((_a = n2.colorSchemes) == null ? void 0 : _a[e3]) || typeof n2.getColorSchemeSelector != `function`) return {};
    let r2 = n2.getColorSchemeSelector(e3);
    return r2 === `&` ? t2 : ((r2.includes(`data-`) || r2.includes(`.`)) && (r2 = `*:where(${r2.replace(/\s*&$/, ``)}) &`), { [r2]: t2 });
  }
  return n2.palette.mode === e3 ? t2 : {};
}
function od(e3 = {}, ...t2) {
  let { breakpoints: n2 = {}, palette: r2 = {}, spacing: i2, shape: a2 = {}, ...o2 } = e3, s2 = ie(n2), c2 = ls(i2), l2 = S({ breakpoints: s2, direction: `ltr`, components: {}, palette: { mode: `light`, ...r2 }, spacing: c2, shape: { ...cs, ...a2 } }, o2);
  return l2 = er(l2), l2.applyStyles = ad, l2 = t2.reduce((e4, t3) => S(e4, t3), l2), l2.unstable_sxConfig = { ...du, ...o2 == null ? void 0 : o2.unstable_sxConfig }, l2.unstable_sx = function(e4) {
    return nd({ sx: e4, theme: this });
  }, l2.internal_cache = {}, l2;
}
var sd = od();
function cd(e3 = sd) {
  return oo(e3);
}
var ld = /* @__PURE__ */ new Set([`__proto__`, `constructor`, `prototype`]), ud = (e3, t2, n2, r2 = []) => {
  let i2 = e3;
  for (let e4 = 0; e4 < t2.length; e4 += 1) {
    let a2 = t2[e4];
    if (ld.has(a2)) break;
    e4 === t2.length - 1 ? Array.isArray(i2) ? i2[Number(a2)] = n2 : i2 && typeof i2 == `object` && (i2[a2] = n2) : i2 && typeof i2 == `object` && (i2[a2] || (i2[a2] = r2.includes(a2) ? [] : {}), i2 = i2[a2]);
  }
}, dd = (e3, t2, n2) => {
  function r2(e4, i2 = [], a2 = []) {
    Object.entries(e4).forEach(([e5, o2]) => {
      (!n2 || n2 && !n2([...i2, e5])) && o2 != null && (typeof o2 == `object` && Object.keys(o2).length > 0 ? r2(o2, [...i2, e5], Array.isArray(o2) ? [...a2, e5] : a2) : t2([...i2, e5], o2, a2));
    });
  }
  r2(e3);
}, ef = (e3, t2) => typeof t2 == `number` ? [`lineHeight`, `fontWeight`, `opacity`, `zIndex`].some((t3) => e3.includes(t3)) || e3[e3.length - 1].toLowerCase().includes(`opacity`) ? t2 : `${t2}px` : t2;
function tf(e3, t2) {
  let { prefix: n2, shouldSkipGeneratingVar: r2 } = t2 || {}, i2 = {}, a2 = {}, o2 = {};
  return dd(e3, (e4, t3, s2) => {
    if ((typeof t3 == `string` || typeof t3 == `number`) && (!r2 || !r2(e4, t3))) {
      let r3 = `--${n2 ? `${n2}-` : ``}${e4.join(`-`)}`, c2 = ef(e4, t3);
      Object.assign(i2, { [r3]: c2 }), ud(a2, e4, `var(${r3})`, s2), ud(o2, e4, `var(${r3}, ${c2})`, s2);
    }
  }, (e4) => e4[0] === `vars`), { css: i2, vars: a2, varsWithDefaults: o2 };
}
function nf(e3, t2 = {}) {
  let { getSelector: n2 = function(t3, n3) {
    var _a, _b;
    let r3 = i2;
    if (i2 === `class` && (r3 = `.%s`), i2 === `data` && (r3 = `[data-%s]`), (i2 == null ? void 0 : i2.startsWith(`data-`)) && !i2.includes(`%s`) && (r3 = `[${i2}="%s"]`), t3) {
      if (r3 === `media`) return e3.defaultColorScheme === t3 ? `:root` : { [`@media (prefers-color-scheme: ${((_b = (_a = o2[t3]) == null ? void 0 : _a.palette) == null ? void 0 : _b.mode) || t3})`]: { ":root": n3 } };
      if (r3) return e3.defaultColorScheme === t3 ? `:root, ${r3.replace(`%s`, String(t3))}` : r3.replace(`%s`, String(t3));
    }
    return `:root`;
  }, disableCssColorScheme: r2, colorSchemeSelector: i2, enableContrastVars: a2 } = t2, { colorSchemes: o2 = {}, components: s2, defaultColorScheme: c2 = `light`, ...l2 } = e3, { vars: u2, css: d2, varsWithDefaults: f2 } = tf(l2, t2), p2 = f2, m2 = {}, { [c2]: h2, ...g2 } = o2;
  if (Object.entries(g2 || {}).forEach(([e4, n3]) => {
    let { vars: r3, css: i3, varsWithDefaults: a3 } = tf(n3, t2);
    p2 = S(p2, a3), m2[e4] = { css: i3, vars: r3 };
  }), h2) {
    let { css: e4, vars: n3, varsWithDefaults: r3 } = tf(h2, t2);
    p2 = S(p2, r3), m2[c2] = { css: e4, vars: n3 };
  }
  return { vars: p2, generateThemeVars: () => {
    let e4 = { ...u2 };
    return Object.entries(m2).forEach(([, { vars: t3 }]) => {
      e4 = S(e4, t3);
    }), e4;
  }, generateStyleSheets: () => {
    var _a, _b;
    let t3 = [], i3 = e3.defaultColorScheme || `light`;
    function s3(e4, n3) {
      Object.keys(n3).length && t3.push(typeof e4 == `string` ? { [e4]: { ...n3 } } : e4);
    }
    s3(n2(void 0, { ...d2 }), d2);
    let { [i3]: c3, ...l3 } = m2;
    if (c3) {
      let { css: e4 } = c3, t4 = (_b = (_a = o2[i3]) == null ? void 0 : _a.palette) == null ? void 0 : _b.mode, a3 = !r2 && t4 ? { colorScheme: t4, ...e4 } : { ...e4 };
      s3(n2(i3, { ...a3 }), a3);
    }
    return Object.entries(l3).forEach(([e4, { css: t4 }]) => {
      var _a2, _b2;
      let i4 = (_b2 = (_a2 = o2[e4]) == null ? void 0 : _a2.palette) == null ? void 0 : _b2.mode, a3 = !r2 && i4 ? { colorScheme: i4, ...t4 } : { ...t4 };
      s3(n2(e4, { ...a3 }), a3);
    }), a2 && t3.push({ ":root": { "--__l-threshold": `0.7`, "--__l": `clamp(0, (l / var(--__l-threshold) - 1) * -infinity, 1)`, "--__a": `clamp(0.87, (l / var(--__l-threshold) - 1) * -infinity, 1)` } }), t3;
  } };
}
function rf(e3) {
  return function(t2) {
    return e3 === `media` ? `@media (prefers-color-scheme: ${t2})` : e3 ? e3.startsWith(`data-`) && !e3.includes(`%s`) ? `[${e3}="${t2}"] &` : e3 === `class` ? `.${t2} &` : e3 === `data` ? `[data-${t2}] &` : `${e3.replace(`%s`, t2)} &` : `&`;
  };
}
var af = (e3) => e3, of = /* @__PURE__ */ (() => {
  let e3 = af;
  return { configure(t2) {
    e3 = t2;
  }, generate(t2) {
    return e3(t2);
  }, reset() {
    e3 = af;
  } };
})(), sf = { active: `active`, checked: `checked`, completed: `completed`, disabled: `disabled`, error: `error`, expanded: `expanded`, focused: `focused`, focusVisible: `focusVisible`, open: `open`, readOnly: `readOnly`, required: `required`, selected: `selected` };
function cf(e3, t2, n2 = `Mui`) {
  let r2 = sf[t2];
  return r2 ? `${n2}-${r2}` : `${of.generate(e3)}-${t2}`;
}
function lf(e3, t2, n2 = `Mui`) {
  let r2 = {};
  return t2.forEach((t3) => {
    r2[t3] = cf(e3, t3, n2);
  }), r2;
}
function uf(e3, t2, n2 = void 0) {
  let r2 = {};
  for (let i2 in e3) {
    let a2 = e3[i2], o2 = ``, s2 = true;
    for (let e4 = 0; e4 < a2.length; e4 += 1) {
      let r3 = a2[e4];
      r3 && (o2 += (s2 === true ? `` : ` `) + t2(r3), s2 = false, n2 && n2[r3] && (o2 += ` ` + n2[r3]));
    }
    r2[i2] = o2;
  }
  return r2;
}
function df(e3) {
  let { variants: t2, ...n2 } = e3, r2 = { variants: t2, style: V(n2), isProcessed: true };
  return r2.style === n2 || t2 && t2.forEach((e4) => {
    typeof e4.style != `function` && (e4.style = V(e4.style));
  }), r2;
}
var ep = od();
function tp(e3) {
  return e3 !== `ownerState` && e3 !== `theme` && e3 !== `sx` && e3 !== `as`;
}
function $(e3, t2) {
  return t2 && e3 && typeof e3 == `object` && e3.styles && !e3.styles.startsWith(`@layer`) && (e3.styles = `@layer ${t2}{${String(e3.styles)}}`), e3;
}
function np(e3, t2, n2) {
  let r2 = typeof t2 == `function` ? t2(e3) : t2;
  if (Array.isArray(r2)) return r2.flatMap((t3) => np(e3, t3, n2));
  if (Array.isArray(r2 == null ? void 0 : r2.variants)) {
    let t3;
    if (r2.isProcessed) t3 = n2 ? $(r2.style, n2) : r2.style;
    else {
      let { variants: e4, ...i2 } = r2;
      t3 = n2 ? $(V(i2), n2) : i2;
    }
    return rp(e3, r2.variants, [t3], n2);
  }
  return (r2 == null ? void 0 : r2.isProcessed) ? n2 ? $(V(r2.style), n2) : r2.style : n2 ? $(V(r2), n2) : r2;
}
function rp(e3, t2, n2 = [], r2 = void 0) {
  var _a;
  let i2;
  e: for (let a2 = 0; a2 < t2.length; a2 += 1) {
    let o2 = t2[a2];
    if (typeof o2.props == `function`) {
      if (i2 ?? (i2 = { ...e3, ...e3.ownerState, ownerState: e3.ownerState }), !o2.props(i2)) continue;
    } else for (let t3 in o2.props) if (e3[t3] !== o2.props[t3] && ((_a = e3.ownerState) == null ? void 0 : _a[t3]) !== o2.props[t3]) continue e;
    typeof o2.style == `function` ? (i2 ?? (i2 = { ...e3, ...e3.ownerState, ownerState: e3.ownerState }), n2.push(r2 ? $(V(o2.style(i2)), r2) : o2.style(i2))) : n2.push(r2 ? $(V(o2.style), r2) : o2.style);
  }
  return n2;
}
var ip = /* @__PURE__ */ new WeakSet();
function ap(e3 = {}) {
  let { themeId: t2, defaultTheme: n2 = ep, rootShouldForwardProp: r2 = tp, slotShouldForwardProp: i2 = tp } = e3;
  function a2(e4) {
    (function(e5, t3, n3) {
      e5.theme = tn(e5.theme) ? n3 : e5.theme[t3] || e5.theme;
    })(e4, t2, n2);
  }
  return (e4, t3 = {}) => {
    var n3;
    (function(e5, t4) {
      Array.isArray(e5.__emotion_styles) && (e5.__emotion_styles = t4(e5.__emotion_styles));
    })(e4, (e5) => e5.filter((e6) => !ip.has(e6)));
    let { name: o2, slot: s2, skipVariantsResolver: c2, skipSx: l2, overridesResolver: u2 = /* @__PURE__ */ (function(e5) {
      return e5 ? (t4, n4) => n4[e5] : null;
    })((n3 = s2) && n3.charAt(0).toLowerCase() + n3.slice(1)), ...d2 } = t3, f2 = o2 && o2.startsWith(`Mui`) || s2 ? `components` : `custom`, p2 = c2 === void 0 ? s2 && s2 !== `Root` && s2 !== `root` || false : c2, m2 = l2 || false, h2 = tp;
    s2 === `Root` || s2 === `root` ? h2 = r2 : s2 ? h2 = i2 : typeof e4 == `string` && e4.charCodeAt(0) > 96 && (h2 = void 0);
    let g2 = {}, _2 = no(e4, { shouldForwardProp: h2, label: void 0, ...d2, sxOwner: g2 }), ee2 = (e5) => {
      if (e5.__emotion_real === e5) return e5;
      if (typeof e5 == `function`) return function(t4) {
        return np(t4, e5, t4.theme.modularCssLayers ? f2 : void 0);
      };
      if (x(e5)) {
        let t4 = df(e5);
        return function(e6) {
          return t4.variants ? np(e6, t4, e6.theme.modularCssLayers ? f2 : void 0) : e6.theme.modularCssLayers ? $(t4.style, f2) : t4.style;
        };
      }
      return e5;
    }, v2 = (...t4) => {
      let n4 = [], r3 = t4.map(ee2), i3 = [];
      if (n4.push(a2), o2 && u2 && i3.push(function(e5) {
        var _a, _b;
        let t5 = (_b = (_a = e5.theme.components) == null ? void 0 : _a[o2]) == null ? void 0 : _b.styleOverrides;
        if (!t5) return null;
        let n5 = {};
        for (let r4 in t5) n5[r4] = np(e5, t5[r4], e5.theme.modularCssLayers ? `theme` : void 0);
        return u2(e5, n5);
      }), o2 && !p2 && i3.push(function(e5) {
        var _a, _b, _c;
        let t5 = (_c = (_b = (_a = e5.theme) == null ? void 0 : _a.components) == null ? void 0 : _b[o2]) == null ? void 0 : _c.variants;
        return t5 ? rp(e5, t5, [], e5.theme.modularCssLayers ? `theme` : void 0) : null;
      }), !m2) {
        let e5 = (e6) => e6.$muiSxOwner && e6.$muiSxOwner !== g2 ? null : nd(e6);
        ip.add(e5), i3.push(e5);
      }
      if (Array.isArray(r3[0])) {
        let e5 = r3.shift(), t5 = Array(n4.length).fill(``), a3 = Array(i3.length).fill(``), o3;
        o3 = [...t5, ...e5, ...a3], o3.raw = [...t5, ...e5.raw, ...a3], n4.unshift(o3);
      }
      let s3 = [...n4, ...r3, ...i3], c3 = _2(...s3);
      return e4.muiName && (c3.muiName = e4.muiName), c3;
    };
    return _2.withConfig && (v2.withConfig = _2.withConfig), v2;
  };
}
function op(e3) {
  let { theme: t2, name: n2, props: r2 } = e3;
  return !t2 || !t2.components || !t2.components[n2] || !t2.components[n2].defaultProps ? r2 : H(t2.components[n2].defaultProps, r2);
}
function sp(e3) {
  let { props: t2, name: n2, defaultTheme: r2, themeId: i2 } = e3, a2 = cd(r2);
  return i2 && (a2 = a2[i2] || a2), op({ theme: a2, name: n2, props: t2 });
}
function cp(e3, t2) {
  var _a, _b, _c;
  return m(e3) && t2.indexOf(e3.type.muiName ?? ((_c = (_b = (_a = e3.type) == null ? void 0 : _a._payload) == null ? void 0 : _b.value) == null ? void 0 : _c.muiName)) !== -1;
}
function lp(e3, t2, n2, i2, a2) {
  let [o2, s2] = r(() => a2 && n2 ? n2(e3).matches : i2 ? i2(e3).matches : t2);
  return ao(() => {
    if (!n2) return;
    let t3 = n2(e3), r2 = () => {
      s2(t3.matches);
    };
    return r2(), t3.addEventListener(`change`, r2), () => {
      t3.removeEventListener(`change`, r2);
    };
  }, [e3, n2]), o2;
}
var up = { ...f }.useSyncExternalStore;
function dp(e3, t2, n2, r2, a2) {
  let o2 = c(() => t2, [t2]), s2 = i(() => {
    if (a2 && n2) return () => n2(e3).matches;
    if (r2 !== null) {
      let { matches: t3 } = r2(e3);
      return () => t3;
    }
    return o2;
  }, [o2, e3, r2, a2, n2]), [l2, u2] = i(() => {
    if (n2 === null) return [o2, () => () => {
    }];
    let t3 = n2(e3);
    return [() => t3.matches, (e4) => (t3.addEventListener(`change`, e4), () => {
      t3.removeEventListener(`change`, e4);
    })];
  }, [o2, n2, e3]);
  return up(u2, l2, s2);
}
function em(e3 = {}) {
  let { themeId: t2 } = e3;
  return function(e4, n2 = {}) {
    let r2 = oo();
    r2 && t2 && (r2 = r2[t2] || r2);
    let a2 = typeof window < `u` && window.matchMedia !== void 0 ? window.matchMedia : null, { defaultMatches: o2 = false, matchMedia: s2, ssrMatchMedia: c2 = null, noSsr: l2 = false } = op({ name: `MuiUseMediaQuery`, props: n2, theme: r2 }), u2 = i(() => s2 === void 0 ? a2 === null ? null : a2.bind(window) : s2, [s2, a2]), d2 = typeof e4 == `function` ? e4(r2) : e4;
    return (d2 = d2.replace(/^@media( ?)/m, ``)).includes(`print`) && console.warn("MUI: You have provided a `print` query to the `useMediaQuery` hook.\nUsing the print media query to modify print styles can lead to unexpected results.\nConsider using the `displayPrint` field in the `sx` prop instead.\nMore information about `displayPrint` on our docs: https://mui.com/system/display/#display-in-print."), (up === void 0 ? lp : dp)(d2, o2, u2, c2, l2);
  };
}
var tm = em();
export {
  oc as $,
  nt as $t,
  uu as A,
  z as At,
  cl as B,
  sr as Bt,
  iu as C,
  ao as Ct,
  ru as D,
  ui as Dt,
  ou as E,
  no as Et,
  ll as F,
  M as Ft,
  dc as G,
  en as Gt,
  nl as H,
  ir as Ht,
  eu as I,
  ei as It,
  il as J,
  C as Jt,
  el as K,
  de as Kt,
  X as L,
  N as Lt,
  nu as M,
  B as Mt,
  dl as N,
  I as Nt,
  cu as O,
  L as Ot,
  ul as P,
  ia as Pt,
  tc as Q,
  ue as Qt,
  J as R,
  dr as Rt,
  lu as S,
  oo as St,
  Q as T,
  io as Tt,
  tl as U,
  er as Ut,
  sl as V,
  lr as Vt,
  rl as W,
  it as Wt,
  Y as X,
  rt as Xt,
  al as Y,
  ut as Yt,
  us as Z,
  T as Zt,
  cd as _,
  is as _t,
  op as a,
  lt as an,
  ac as at,
  td as b,
  co as bt,
  ep as c,
  ce as cn,
  W as ct,
  lf as d,
  ie as dn,
  lc as dt,
  ct as en,
  rc as et,
  cf as f,
  b as fn,
  U as ft,
  tf as g,
  ns as gt,
  nf as h,
  ss as ht,
  sp as i,
  dt as in,
  ec as it,
  Z as j,
  F as jt,
  su as k,
  R as kt,
  df as l,
  S as ln,
  uc as lt,
  rf as m,
  cs as mt,
  tm as n,
  et as nn,
  sc as nt,
  ap as o,
  w as on,
  ds as ot,
  of as p,
  ls as pt,
  ol as q,
  ot as qt,
  cp as r,
  st as rn,
  K as rt,
  tp as s,
  tt as sn,
  ic as st,
  em as t,
  at as tn,
  nc as tt,
  uf as u,
  x as un,
  cc as ut,
  od as v,
  H as vt,
  au as w,
  V as wt,
  du as x,
  lo as xt,
  nd as y,
  es as yt,
  q as z,
  A as zt
};
