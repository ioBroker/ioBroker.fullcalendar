import { n as e } from "./rolldown-runtime-9C0vUP4u.js";
import { $ as t, $t as n, A as r, At as i, B as a, Bt as o, C as s, Ct as c, D as l, Dt as u, E as d, Et as f, F as p, Ft as m, G as h, Gt as g, H as _, Ht as v, I as y, It as b, J as x, Jt as S, K as C, Kt as ee, L as te, Lt as w, M as T, Mt as ne, N as E, Nt as D, O as re, Ot as ie, P as O, Pt as k, Q as A, Qt as j, R as M, Rt as N, S as P, St as F, T as ae, Tt as oe, U as se, Ut as ce, V as le, Vt as I, W as ue, Wt as de, X as L, Xt as R, Y as z, Yt as B, Z as V, Zt as fe, _ as H, a as U, an as pe, at as me, b as he, bt as ge, c as _e, ct as et, d as W, dn as tt, dt as nt, en as rt, et as it, f as G, fn as at, ft as K, g as ot, gt as st, h as ct, ht as lt, i as ut, in as dt, it as ft, j as pt, jt as mt, k as ht, kt as gt, l as _t, ln as en, lt as tn, m as nn, mt as rn, n as an, nn as on, nt as sn, o as cn, on as ln, ot as un, p as dn, pt as fn, q as pn, qt as mn, rn as hn, rt as gn, s as _n, sn as er, st as tr, tn as nr, tt as rr, u as ir, un as ar, ut as or, v as sr, w as cr, wt as lr, x as ur, xt as dr, y as fr, yt as pr, z as mr, zt as hr } from "./useMediaQuery-DVRIP7u5.js";
import { At as gr, Dt as _r, Et as ei, Ft as ti, G as ni, Gt as ri, H as ii, Ht as q, It as ai, J as oi, K as si, Lt as J, Pt as ci, Q as li, Tt as ui, V as di, W as Y, Wt as fi, Y as pi, q as mi } from "./_virtual_mf___mfe_internal__fullcalendar__mf_owner__188208763212322__loadShare__shared-D_rWJeyV.js";
import { n as hi, t as gi } from "./emotion-cache.browser.esm-DDXrbYQ0.js";
import { a as _i, c as ea, d as ta, i as na, l as ra, n as ia, o as X, r as aa, s as oa, t as sa } from "./createGrid-d_TDn2HY.js";
var ca = {}, la = /* @__PURE__ */ new Map(), ua = { insert: void 0 }, da = (e2, t2) => {
  let n2 = gi(e2);
  return n2.sheet = new t2({ key: n2.key, nonce: n2.sheet.nonce, container: n2.sheet.container, speedy: n2.sheet.isSpeedy, prepend: n2.sheet.prepend, insertionPoint: n2.sheet.insertionPoint }), n2;
}, Z;
if (typeof document == `object` && !(Z = document.querySelector(`[name="emotion-insertion-point"]`))) {
  (Z = document.createElement(`meta`)).setAttribute(`name`, `emotion-insertion-point`), Z.setAttribute(`content`, ``);
  let e2 = document.querySelector(`head`);
  e2 && e2.prepend(Z);
}
function fa(e2, t2) {
  if (e2 || t2) {
    class n2 extends hi {
      insert(e3, t3) {
        return ua.insert ? ua.insert(e3, t3) : (this.key && this.key.endsWith(`global`) && (this.before = Z), super.insert(e3, t3));
      }
    }
    let r2 = da({ key: t2 ? `mui` : `css`, insertionPoint: e2 ? Z : void 0 }, n2);
    if (t2) {
      let e3 = r2.insert;
      r2.insert = (...t3) => (t3[1].styles.match(/^@layer\s+[^{]*$/) || (t3[1].styles = `@layer mui {${t3[1].styles}}`), e3(...t3));
    }
    return r2;
  }
}
function pa(e2) {
  let { injectFirst: t2, enableCssLayer: n2, children: r2 } = e2, i2 = q(() => {
    let e3 = `${t2}-${n2}`;
    if (typeof document == `object` && la.has(e3)) return la.get(e3);
    let r3 = fa(t2, n2);
    return la.set(e3, r3), r3;
  }, [t2, n2]);
  return i2 ? Y(si, { value: i2, children: r2 }) : r2;
}
function ma(e2) {
  let { styles: t2, defaultTheme: n2 = {} } = e2;
  return Y(li, { styles: typeof t2 == `function` ? (e3) => t2(e3 == null || Object.keys(e3).length === 0 ? n2 : e3) : t2 });
}
function ha(e2) {
  let t2 = lr(e2);
  return e2 !== t2 && t2.styles ? (t2.styles.match(/^@layer\s+[^{]*$/) || (t2.styles = `@layer global{${t2.styles}}`), t2) : e2;
}
function ga({ styles: e2, themeId: t2, defaultTheme: n2 = {} }) {
  let r2 = H(n2), i2 = t2 && r2[t2] || r2, a2 = typeof e2 == `function` ? e2(i2) : e2;
  return i2.modularCssLayers && (a2 = Array.isArray(a2) ? a2.map((e3) => ha(typeof e3 == `function` ? e3(i2) : e3)) : ha(a2)), Y(ma, { styles: a2 });
}
function _a(e2) {
  let t2 = F(), n2 = lt() || ``, r2 = oe(), { modularCssLayers: i2 } = e2, a2 = `mui.global, mui.components, mui.theme, mui.custom, mui.sx`;
  return a2 = !i2 || t2 !== null ? `` : typeof i2 == `string` ? i2.replace(/mui(?!\.)/g, a2) : `@layer ${a2};`, c(() => {
    var _a2, _b;
    let e3 = document.querySelector(`head`);
    if (!e3) return;
    let t3 = e3.firstChild;
    if (a2) {
      if (t3 && ((_a2 = t3.hasAttribute) == null ? void 0 : _a2.call(t3, `data-mui-layer-order`)) && t3.getAttribute(`data-mui-layer-order`) === n2) return;
      let i3 = document.createElement(`style`);
      i3.setAttribute(`data-mui-layer-order`, n2), r2 && i3.setAttribute(`nonce`, r2), i3.textContent = a2, e3.prepend(i3);
    } else (_b = e3.querySelector(`style[data-mui-layer-order="${n2}"]`)) == null ? void 0 : _b.remove();
  }, [a2, n2, r2]), a2 ? Y(ga, { styles: a2 }) : null;
}
var eo = {};
function to(e2, t2, n2, r2 = false) {
  return q(() => {
    let i2 = e2 && t2[e2] || t2;
    if (typeof n2 == `function`) {
      let a2 = n2(i2), o2 = e2 ? { ...t2, [e2]: a2 } : a2;
      return r2 ? () => o2 : o2;
    }
    return e2 ? { ...t2, [e2]: n2 } : { ...t2, ...n2 };
  }, [e2, t2, n2, r2]);
}
function no(e2) {
  let { children: t2, theme: n2, themeId: r2 } = e2, i2 = F(eo), a2 = ii() || eo, o2 = to(r2, i2, n2), s2 = to(r2, a2, n2, true), c2 = (r2 ? o2[r2] : o2).direction === `rtl`, l2 = _a(o2);
  return Y(di, { theme: s2, children: Y(mi.Provider, { value: o2, children: Y(ge, { value: c2, children: ni(st, { value: r2 ? o2[r2].components : o2.components, children: [l2, t2] }) }) }) });
}
function ro() {
}
var io = ({ key: e2, storageWindow: t2 }) => (!t2 && typeof window < `u` && (t2 = window), { get(n2) {
  if (typeof window > `u`) return;
  if (!t2) return n2;
  let r2;
  try {
    r2 = t2.localStorage.getItem(e2);
  } catch {
  }
  return r2 || n2;
}, set: (n2) => {
  if (t2) try {
    t2.localStorage.setItem(e2, n2);
  } catch {
  }
}, subscribe: (n2) => {
  if (!t2) return ro;
  let r2 = (t3) => {
    let r3 = t3.newValue;
    t3.key === e2 && n2(r3);
  };
  return t2.addEventListener(`storage`, r2), () => {
    t2.removeEventListener(`storage`, r2);
  };
} });
function ao() {
}
function oo(e2) {
  if (typeof window < `u` && typeof window.matchMedia == `function` && e2 === `system`) return window.matchMedia(`(prefers-color-scheme: dark)`).matches ? `dark` : `light`;
}
function so(e2, t2) {
  if (e2.mode === `light` || e2.mode === `system` && e2.systemMode === `light`) return t2(`light`);
  if (e2.mode === `dark` || e2.mode === `system` && e2.systemMode === `dark`) return t2(`dark`);
}
function co(e2) {
  return so(e2, (t2) => {
    if (t2 === `light`) return e2.lightColorScheme;
    if (t2 === `dark`) return e2.darkColorScheme;
  });
}
function lo(e2) {
  let { defaultMode: t2 = `light`, defaultLightColorScheme: n2, defaultDarkColorScheme: r2, supportedColorSchemes: i2 = [], modeStorageKey: a2 = ra, colorSchemeStorageKey: o2 = ea, storageWindow: s2 = typeof window > `u` ? void 0 : window, storageManager: c2 = io, noSsr: l2 = false } = e2, u2 = i2.join(`,`), d2 = i2.length > 1, f2 = q(() => c2 == null ? void 0 : c2({ key: a2, storageWindow: s2 }), [c2, a2, s2]), p2 = q(() => c2 == null ? void 0 : c2({ key: `${o2}-light`, storageWindow: s2 }), [c2, o2, s2]), m2 = q(() => c2 == null ? void 0 : c2({ key: `${o2}-dark`, storageWindow: s2 }), [c2, o2, s2]), [h2, g2] = ri(() => {
    let e3 = (f2 == null ? void 0 : f2.get(t2)) || t2, i3 = (p2 == null ? void 0 : p2.get(n2)) || n2, a3 = (m2 == null ? void 0 : m2.get(r2)) || r2;
    return { mode: e3, systemMode: oo(e3), lightColorScheme: i3, darkColorScheme: a3 };
  }), [_2, v2] = ri(l2 || !d2);
  J(() => {
    v2(true);
  }, []);
  let y2 = co(h2), b2 = ci((e3) => {
    g2((n3) => {
      if (e3 === n3.mode) return n3;
      let r3 = e3 ?? t2;
      return f2 == null ? void 0 : f2.set(r3), { ...n3, mode: r3, systemMode: oo(r3) };
    });
  }, [f2, t2]), x2 = ci((e3) => {
    e3 ? typeof e3 == `string` ? e3 && !u2.includes(e3) ? console.error(`\`${e3}\` does not exist in \`theme.colorSchemes\`.`) : g2((t3) => {
      let n3 = { ...t3 };
      return so(t3, (t4) => {
        t4 === `light` && (p2 == null ? void 0 : p2.set(e3), n3.lightColorScheme = e3), t4 === `dark` && (m2 == null ? void 0 : m2.set(e3), n3.darkColorScheme = e3);
      }), n3;
    }) : g2((t3) => {
      let i3 = { ...t3 }, a3 = e3.light === null ? n2 : e3.light, o3 = e3.dark === null ? r2 : e3.dark;
      return a3 && (u2.includes(a3) ? (i3.lightColorScheme = a3, p2 == null ? void 0 : p2.set(a3)) : console.error(`\`${a3}\` does not exist in \`theme.colorSchemes\`.`)), o3 && (u2.includes(o3) ? (i3.darkColorScheme = o3, m2 == null ? void 0 : m2.set(o3)) : console.error(`\`${o3}\` does not exist in \`theme.colorSchemes\`.`)), i3;
    }) : g2((e4) => (p2 == null ? void 0 : p2.set(n2), m2 == null ? void 0 : m2.set(r2), { ...e4, lightColorScheme: n2, darkColorScheme: r2 }));
  }, [u2, p2, m2, n2, r2]), S2 = ci((e3) => {
    h2.mode === `system` && g2((t3) => {
      let n3 = (e3 == null ? void 0 : e3.matches) ? `dark` : `light`;
      return t3.systemMode === n3 ? t3 : { ...t3, systemMode: n3 };
    });
  }, [h2.mode]), C2 = fi(S2);
  return C2.current = S2, J(() => {
    if (typeof window.matchMedia != `function` || !d2) return;
    let e3 = (...e4) => C2.current(...e4), t3 = window.matchMedia(`(prefers-color-scheme: dark)`);
    return t3.addListener(e3), e3(t3), () => {
      t3.removeListener(e3);
    };
  }, [d2]), J(() => {
    if (d2) {
      let e3 = (f2 == null ? void 0 : f2.subscribe((e4) => {
        (!e4 || [`light`, `dark`, `system`].includes(e4)) && b2(e4 || t2);
      })) || ao, n3 = (p2 == null ? void 0 : p2.subscribe((e4) => {
        (!e4 || u2.match(e4)) && x2({ light: e4 });
      })) || ao, r3 = (m2 == null ? void 0 : m2.subscribe((e4) => {
        (!e4 || u2.match(e4)) && x2({ dark: e4 });
      })) || ao;
      return () => {
        e3(), n3(), r3();
      };
    }
  }, [x2, b2, u2, t2, s2, d2, f2, p2, m2]), { ...h2, mode: _2 ? h2.mode : void 0, systemMode: _2 ? h2.systemMode : void 0, colorScheme: _2 ? y2 : void 0, setMode: b2, setColorScheme: x2 };
}
var uo = `*{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}`;
function fo(e2) {
  let { themeId: t2, theme: n2 = {}, modeStorageKey: r2 = ra, colorSchemeStorageKey: i2 = ea, disableTransitionOnChange: a2 = false, defaultColorScheme: o2, resolveTheme: s2 } = e2, l2 = { allColorSchemes: [], colorScheme: void 0, darkColorScheme: void 0, lightColorScheme: void 0, mode: void 0, setColorScheme: () => {
  }, setMode: () => {
  }, systemMode: void 0 }, u2 = _r(void 0), d2 = () => ti(u2) || l2, f2 = {}, p2 = {}, m2 = typeof o2 == `string` ? o2 : o2.light, h2 = typeof o2 == `string` ? o2 : o2.dark;
  return { CssVarsProvider: function(e3) {
    var _a2, _b, _c2, _d2;
    let { children: l3, theme: d3, modeStorageKey: m3 = r2, colorSchemeStorageKey: h3 = i2, disableTransitionOnChange: g2 = a2, storageManager: _2, storageWindow: v2 = typeof window > `u` ? void 0 : window, documentNode: y2 = typeof document > `u` ? void 0 : document, colorSchemeNode: b2 = typeof document > `u` ? void 0 : document.documentElement, disableNestedContext: x2 = false, disableStyleSheetGeneration: S2 = false, defaultMode: C2 = `system`, forceThemeRerender: ee2 = false, noSsr: te2 } = e3, w2 = fi(false), T2 = oe(), ne2 = ii(), E2 = ti(u2), D2 = !!E2 && !x2, re2 = q(() => d3 || (typeof n2 == `function` ? n2() : n2), [d3]), ie2 = re2[t2], O2 = ie2 || re2, { colorSchemes: k2 = f2, components: A2 = p2, cssVarPrefix: j2 } = O2, M2 = Object.keys(k2).filter((e4) => !!k2[e4]).join(`,`), N2 = q(() => M2.split(`,`), [M2]), P2 = typeof o2 == `string` ? o2 : o2.light, F2 = typeof o2 == `string` ? o2 : o2.dark, { mode: ae2, setMode: se2, systemMode: ce2, lightColorScheme: le2, darkColorScheme: I2, colorScheme: ue2, setColorScheme: de2 } = lo({ supportedColorSchemes: N2, defaultLightColorScheme: P2, defaultDarkColorScheme: F2, modeStorageKey: m3, colorSchemeStorageKey: h3, defaultMode: k2[P2] && k2[F2] ? C2 : ((_b = (_a2 = k2[O2.defaultColorScheme]) == null ? void 0 : _a2.palette) == null ? void 0 : _b.mode) || ((_c2 = O2.palette) == null ? void 0 : _c2.mode), storageManager: _2, storageWindow: v2, noSsr: te2 }), L2 = ae2, R2 = ue2;
    D2 && (L2 = E2.mode, R2 = E2.colorScheme);
    let z2 = R2 || O2.defaultColorScheme;
    O2.vars && !ee2 && (z2 = O2.defaultColorScheme);
    let B2 = q(() => {
      var _a3;
      let e4 = ((_a3 = O2.generateThemeVars) == null ? void 0 : _a3.call(O2)) || O2.vars, t3 = { ...O2, components: A2, colorSchemes: k2, cssVarPrefix: j2, vars: e4 };
      if (typeof t3.generateSpacing == `function` && (t3.spacing = t3.generateSpacing()), z2) {
        let e5 = k2[z2];
        e5 && typeof e5 == `object` && Object.keys(e5).forEach((n3) => {
          e5[n3] && typeof e5[n3] == `object` ? t3[n3] = { ...t3[n3], ...e5[n3] } : t3[n3] = e5[n3];
        });
      }
      return s2 ? s2(t3) : t3;
    }, [O2, z2, A2, k2, j2]), V2 = O2.colorSchemeSelector;
    c(() => {
      if (R2 && b2 && V2 && V2 !== `media`) {
        let e4 = V2, t3 = V2;
        if (e4 === `class` && (t3 = `.%s`), e4 === `data` && (t3 = `[data-%s]`), (e4 == null ? void 0 : e4.startsWith(`data-`)) && !e4.includes(`%s`) && (t3 = `[${e4}="%s"]`), t3.startsWith(`.`)) b2.classList.remove(...N2.map((e5) => t3.substring(1).replace(`%s`, e5))), b2.classList.add(t3.substring(1).replace(`%s`, R2));
        else {
          let e5 = t3.replace(`%s`, R2).match(/\[([^\]]+)\]/);
          if (e5) {
            let [t4, n3] = e5[1].split(`=`);
            n3 || N2.forEach((e6) => {
              b2.removeAttribute(t4.replace(R2, e6));
            }), b2.setAttribute(t4, n3 ? n3.replace(/"|'/g, ``) : ``);
          } else b2.setAttribute(t3, R2);
        }
      }
    }, [R2, V2, b2, N2]), J(() => {
      let e4;
      if (g2 && w2.current && y2) {
        let t3 = y2.createElement(`style`);
        T2 && t3.setAttribute(`nonce`, T2), t3.appendChild(y2.createTextNode(uo)), y2.head.appendChild(t3), window.getComputedStyle(y2.body), e4 = setTimeout(() => {
          y2.head.removeChild(t3);
        }, 1);
      }
      return () => {
        clearTimeout(e4);
      };
    }, [R2, g2, y2, T2]), J(() => (w2.current = true, () => {
      w2.current = false;
    }), []);
    let fe2 = q(() => ({ allColorSchemes: N2, colorScheme: R2, darkColorScheme: I2, lightColorScheme: le2, mode: L2, setColorScheme: de2, setMode: se2, systemMode: ce2 }), [N2, R2, I2, le2, L2, de2, se2, ce2, B2.colorSchemeSelector]), H2 = true;
    (S2 || O2.cssVariables === false || D2 && (ne2 == null ? void 0 : ne2.cssVarPrefix) === j2) && (H2 = false);
    let U2 = ni(ai, { children: [Y(no, { themeId: ie2 ? t2 : void 0, theme: B2, children: l3 }), H2 && Y(ma, { styles: ((_d2 = B2.generateStyleSheets) == null ? void 0 : _d2.call(B2)) || [] })] });
    return D2 ? U2 : Y(u2.Provider, { value: fe2, children: U2 });
  }, useColorScheme: d2, getInitColorSchemeScript: (e3) => ta({ colorSchemeStorageKey: i2, defaultLightColorScheme: m2, defaultDarkColorScheme: h2, modeStorageKey: r2, ...e3 }) };
}
function po({ colorSchemeSelector: e2 = `[${oa}="%s"]`, ...t2 }) {
  let n2 = t2, r2 = ct(n2, { ...t2, prefix: t2.cssVarPrefix, colorSchemeSelector: e2 });
  return n2.vars = r2.vars, n2.generateThemeVars = r2.generateThemeVars, n2.generateStyleSheets = r2.generateStyleSheets, n2.colorSchemeSelector = e2, n2.getColorSchemeSelector = nn(e2), n2.internal_cache = {}, n2;
}
var mo = (e2) => {
  var _a2;
  let t2 = { systemProps: {}, otherProps: {} }, n2 = ((_a2 = e2 == null ? void 0 : e2.theme) == null ? void 0 : _a2.unstable_sxConfig) ?? ur;
  return Object.keys(e2).forEach((r2) => {
    n2[r2] ? t2.systemProps[r2] = e2[r2] : t2.otherProps[r2] = e2[r2];
  }), t2;
};
function ho(e2) {
  let { sx: t2, ...n2 } = e2, { systemProps: r2, otherProps: i2 } = mo(n2), a2;
  return a2 = Array.isArray(t2) ? [r2, ...t2] : typeof t2 == `function` ? (...e3) => {
    let n3 = t2(...e3);
    return ar(n3) ? { ...r2, ...n3 } : r2;
  } : { ...r2, ...t2 }, { ...i2, sx: a2 };
}
var go = sa();
function _o(e2) {
  return G(`MuiGrid`, e2);
}
var es = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], ts = [`column-reverse`, `column`, `row-reverse`, `row`], ns = [`nowrap`, `wrap-reverse`, `wrap`], Q = [`auto`, `grow`, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], rs = W(`MuiGrid`, [`root`, `container`, `item`, ...es.map((e2) => `spacing-xs-${e2}`), ...ts.map((e2) => `direction-xs-${e2}`), ...ns.map((e2) => `wrap-xs-${e2}`), ...Q.map((e2) => `grid-xs-${e2}`), ...Q.map((e2) => `grid-sm-${e2}`), ...Q.map((e2) => `grid-md-${e2}`), ...Q.map((e2) => `grid-lg-${e2}`), ...Q.map((e2) => `grid-xl-${e2}`)]), is = w({ prop: `displayPrint`, cssProperty: false, transform: (e2) => ({ "@media print": { display: e2 } }) }), as = w({ prop: `display` }), os = w({ prop: `overflow` }), ss = w({ prop: `textOverflow` }), cs = w({ prop: `visibility` }), ls = w({ prop: `whiteSpace` }), us = K(is, as, os, ss, cs, ls), ds = w({ prop: `flexBasis` }), fs = w({ prop: `flexDirection` }), ps = w({ prop: `flexWrap` }), ms = w({ prop: `justifyContent` }), hs = w({ prop: `alignItems` }), gs = w({ prop: `alignContent` }), _s = w({ prop: `order` }), ec = w({ prop: `flex` }), tc = w({ prop: `flexGrow` }), nc = w({ prop: `flexShrink` }), rc = w({ prop: `alignSelf` }), ic = w({ prop: `justifyItems` }), ac = w({ prop: `justifySelf` }), oc = K(ds, fs, ps, ms, hs, gs, _s, ec, tc, nc, rc, ic, ac), sc = w({ prop: `position` }), cc = w({ prop: `zIndex`, themeKey: `zIndex` }), lc = w({ prop: `top` }), uc = w({ prop: `right` }), dc = w({ prop: `bottom` }), fc = w({ prop: `left` }), pc = K(sc, cc, lc, uc, dc, fc), mc = w({ prop: `boxShadow`, themeKey: `shadows` }), hc = w({ prop: `fontFamily`, themeKey: `typography` }), gc = w({ prop: `fontSize`, themeKey: `typography` }), _c = w({ prop: `fontStyle`, themeKey: `typography` }), el = w({ prop: `fontWeight`, themeKey: `typography` }), tl = w({ prop: `letterSpacing` }), nl = w({ prop: `textTransform` }), rl = w({ prop: `lineHeight` }), il = w({ prop: `textAlign` }), al = w({ prop: `typography`, cssProperty: false, themeKey: `typography` }), ol = K(al, hc, gc, _c, el, tl, rl, il, nl), sl = { borders: tn, display: us, flexbox: oc, grid: a, positions: pc, palette: y, shadows: mc, sizing: r, spacing: k, typography: ol }, cl = Object.keys(sl).reduce((e2, t2) => {
  let n2 = sl[t2];
  for (let t3 of n2.filterProps) e2[t3] = n2;
  return e2;
}, {});
function ll(e2, t2, n2) {
  let r2 = { [e2]: t2, theme: n2 }, i2 = cl[e2];
  return i2 ? i2(r2) : { [e2]: t2 };
}
function ul(e2 = {}) {
  let { themeId: t2, defaultTheme: n2, defaultClassName: r2 = `MuiBox-root`, generateClassName: i2 } = e2, a2 = f(`div`, { shouldForwardProp: (e3) => e3 !== `theme` && e3 !== `sx` && e3 !== `as` })(fr);
  return gr(function(e3, o2) {
    let s2 = H(n2), { className: c2, component: l2 = `div`, ...u2 } = e3;
    return Y(a2, { as: l2, ref: o2, className: pr(c2, i2 ? i2(r2) : r2), theme: t2 && s2[t2] || s2, ...u2 });
  });
}
var dl = W(`MuiBox`, [`root`]), fl = ul({ defaultClassName: dl.root, generateClassName: dn.generate }), pl = { theme: void 0 };
function ml(e2) {
  let t2, n2;
  return function(r2) {
    let i2 = t2;
    return (i2 === void 0 || r2.theme !== n2) && (pl.theme = r2.theme, t2 = i2 = _t(e2(pl)), n2 = r2.theme), i2;
  };
}
function hl(e2 = ``) {
  function t2(...n2) {
    if (!n2.length) return ``;
    let r2 = n2[0];
    return typeof r2 == `string` && !r2.match(/(#|\(|\)|(-?(\d*\.)?\d+)(px|em|%|ex|ch|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc))|^(-?(\d*\.)?\d+)$|(\d+ \d+ \d+)/) ? `, var(--${e2 ? `${e2}-` : ``}${r2}${t2(...n2.slice(1))})` : `, ${r2}`;
  }
  return (n2, ...r2) => `var(--${e2 ? `${e2}-` : ``}${n2}${t2(...r2)})`;
}
var gl = `9.6.0`, _l = sr(), eu = X(`div`, { name: `MuiContainer`, slot: `Root`, overridesResolver: (e2, t2) => {
  let { ownerState: n2 } = e2;
  return [t2.root, t2[`maxWidth${N(String(n2.maxWidth))}`], n2.fixed && t2.fixed, n2.disableGutters && t2.disableGutters];
} }), tu = (e2) => ut({ props: e2, name: `MuiContainer`, defaultTheme: _l }), nu = (e2, t2) => {
  let n2 = (e3) => G(t2, e3), { classes: r2, fixed: i2, disableGutters: a2, maxWidth: o2 } = e2, s2 = { root: [`root`, o2 && `maxWidth${N(String(o2))}`, i2 && `fixed`, a2 && `disableGutters`] };
  return ir(s2, n2, r2);
};
function ru(e2 = {}) {
  let { createStyledComponent: t2 = eu, useThemeProps: n2 = tu, componentName: r2 = `MuiContainer` } = e2, i2 = t2(({ theme: e3, ownerState: t3 }) => ({ width: `100%`, marginLeft: `auto`, boxSizing: `border-box`, marginRight: `auto`, ...!t3.disableGutters && { paddingLeft: e3.spacing(2), paddingRight: e3.spacing(2), [e3.breakpoints.up(`sm`)]: { paddingLeft: e3.spacing(3), paddingRight: e3.spacing(3) } } }), ({ theme: e3, ownerState: t3 }) => t3.fixed && Object.keys(e3.breakpoints.values).reduce((t4, n3) => {
    let r3 = n3, i3 = e3.breakpoints.values[r3];
    return i3 !== 0 && (t4[e3.breakpoints.up(r3)] = { maxWidth: `${i3}${e3.breakpoints.unit}` }), t4;
  }, {}), ({ theme: e3, ownerState: t3 }) => ({ ...t3.maxWidth === `xs` && { [e3.breakpoints.up(`xs`)]: { maxWidth: Math.max(e3.breakpoints.values.xs, 444) } }, ...t3.maxWidth && t3.maxWidth !== `xs` && { [e3.breakpoints.up(t3.maxWidth)]: { maxWidth: `${e3.breakpoints.values[t3.maxWidth]}${e3.breakpoints.unit}` } } }));
  return gr(function(e3, t3) {
    let a2 = n2(e3), { className: o2, component: s2 = `div`, disableGutters: c2 = false, fixed: l2 = false, maxWidth: u2 = `lg`, classes: d2, ...f2 } = a2, p2 = { ...a2, component: s2, disableGutters: c2, fixed: l2, maxWidth: u2 }, m2 = nu(p2, r2);
    return Y(i2, { as: s2, ownerState: p2, className: pr(m2.root, o2), ref: t3, ...f2 });
  });
}
var iu = ru();
function au(e2) {
  return G(`MuiContainer`, e2);
}
var ou = W(`MuiContainer`, [`root`, `disableGutters`, `fixed`, `maxWidthXs`, `maxWidthSm`, `maxWidthMd`, `maxWidthLg`, `maxWidthXl`]), su = sr(), cu = X(`div`, { name: `MuiStack`, slot: `Root` });
function lu(e2) {
  return ut({ props: e2, name: `MuiStack`, defaultTheme: su });
}
var uu = (e2) => ({ row: `Left`, "row-reverse": `Right`, column: `Top`, "column-reverse": `Bottom` })[e2], du = ({ ownerState: e2, theme: t2 }) => {
  let n2 = { display: `flex`, flexDirection: `column`, ...hr({ theme: t2 }, I({ values: e2.direction, breakpoints: t2.breakpoints.values }), (e3) => ({ flexDirection: e3 })) };
  if (e2.spacing) {
    let r2 = u(t2), i2 = Object.keys(t2.breakpoints.values).reduce((t3, n3) => ((typeof e2.spacing == `object` && e2.spacing[n3] != null || typeof e2.direction == `object` && e2.direction[n3] != null) && (t3[n3] = true), t3), {}), a2 = I({ values: e2.direction, base: i2 }), o2 = I({ values: e2.spacing, base: i2 });
    typeof a2 == `object` && Object.keys(a2).forEach((e3, t3, n3) => {
      if (!a2[e3]) {
        let r3 = t3 > 0 ? a2[n3[t3 - 1]] : `column`;
        a2[e3] = r3;
      }
    }), n2 = en(n2, hr({ theme: t2 }, o2, (t3, n3) => e2.useFlexGap ? { gap: gt(r2, t3) } : { "& > :not(style):not(style)": { margin: 0 }, "& > :not(style) ~ :not(style)": { [`margin${uu(n3 && typeof a2 == `object` ? a2[n3] : e2.direction)}`]: gt(r2, t3) } }));
  }
  return n2 = o(t2.breakpoints, n2);
};
function fu(e2 = {}) {
  let { createStyledComponent: t2 = cu, useThemeProps: n2 = lu, componentName: r2 = `MuiStack` } = e2, i2 = () => ir({ root: [`root`] }, (e3) => G(r2, e3), {}), a2 = t2(du);
  return gr(function(e3, t3) {
    let { component: r3 = `div`, direction: o2 = `column`, spacing: s2 = 0, divider: c2, children: l2, className: u2, useFlexGap: d2 = false, ...f2 } = n2(e3), p2 = { direction: o2, spacing: s2, useFlexGap: d2 }, m2 = i2();
    return Y(a2, { as: r3, ownerState: p2, ref: t3, className: pr(m2.root, u2), ...f2, children: c2 ? (function(e4, t4) {
      let n3 = ui.toArray(e4).filter(Boolean);
      return n3.reduce((e5, r4, i3) => (e5.push(r4), i3 < n3.length - 1 && e5.push(ei(t4, { key: `separator-${i3}` })), e5), []);
    })(l2, c2) : l2 });
  });
}
var pu = fu();
function mu(e2) {
  return G(`MuiStack`, e2);
}
var hu = W(`MuiStack`, [`root`]), gu = e({ Box: () => fl, Container: () => iu, GlobalStyles: () => ga, Grid: () => go, RtlProvider: () => ge, Stack: () => pu, StyledEngineProvider: () => pa, ThemeProvider: () => no, alignContent: () => gs, alignItems: () => hs, alignSelf: () => rc, alpha: () => de, backgroundColor: () => E, bgcolor: () => O, blend: () => g, border: () => V, borderBottom: () => A, borderBottomColor: () => t, borderColor: () => it, borderLeft: () => rr, borderLeftColor: () => sn, borderRadius: () => gn, borderRight: () => ft, borderRightColor: () => me, borderTop: () => un, borderTopColor: () => tr, borderTransform: () => et, borders: () => tn, bottom: () => dc, boxClasses: () => dl, boxSizing: () => P, breakpoints: () => v, color: () => p, colorChannel: () => ee, columnGap: () => M, compose: () => K, containerClasses: () => ou, createBox: () => ul, createBreakpoints: () => tt, createContainer: () => ru, createGrid: () => sa, createSpacing: () => fn, createStack: () => fu, createStyled: () => cn, createTheme: () => sr, createUnarySpacing: () => u, createUnaryUnit: () => ie, css: () => oi, cssContainerQueries: () => ce, darken: () => mn, decomposeColor: () => S, display: () => us, emphasize: () => B, experimental_sx: () => _u, flex: () => ec, flexBasis: () => ds, flexDirection: () => fs, flexGrow: () => tc, flexShrink: () => nc, flexWrap: () => ps, flexbox: () => oc, fontFamily: () => hc, fontSize: () => gc, fontStyle: () => _c, fontWeight: () => el, gap: () => mr, getContainerUtilityClass: () => au, getContrastRatio: () => R, getGridUtilityClass: () => _o, getLuminance: () => fe, getPath: () => m, getStackUtilityClass: () => mu, getStyleValue: () => b, getThemeProps: () => U, getValue: () => gt, grid: () => a, gridArea: () => le, gridAutoColumns: () => _, gridAutoFlow: () => se, gridAutoRows: () => ue, gridClasses: () => rs, gridColumn: () => h, gridRow: () => C, gridTemplateAreas: () => pn, gridTemplateColumns: () => x, gridTemplateRows: () => z, handleBreakpoints: () => hr, height: () => s, hexToRgb: () => j, hslToRgb: () => n, justifyContent: () => ms, justifyItems: () => ic, justifySelf: () => ac, keyframes: () => pi, left: () => fc, letterSpacing: () => tl, lighten: () => rt, lineHeight: () => rl, major: () => 9, margin: () => i, marginKeys: () => mt, maxHeight: () => cr, maxWidth: () => ae, mergeBreakpointsInOrder: () => o, minHeight: () => d, minWidth: () => l, minor: () => 6, order: () => _s, outline: () => or, outlineColor: () => nt, padding: () => ne, paddingKeys: () => D, palette: () => y, paletteTransform: () => te, patch: () => 0, position: () => sc, positions: () => pc, prerelease: () => void 0, private_safeAlpha: () => nr, private_safeColorChannel: () => on, private_safeDarken: () => hn, private_safeEmphasize: () => dt, private_safeLighten: () => pe, recomposeColor: () => ln, responsivePropType: () => ca, rgbToHex: () => er, right: () => uc, rowGap: () => L, shadows: () => mc, shape: () => rn, shouldForwardProp: () => _n, sizeHeight: () => re, sizeWidth: () => ht, sizing: () => r, sizingTransform: () => pt, spacing: () => k, stackClasses: () => hu, style: () => w, styled: () => X, systemDefaultTheme: () => _e, textAlign: () => il, textTransform: () => nl, top: () => lc, typography: () => ol, typographyVariant: () => al, unstable_createCssVarsProvider: () => fo, unstable_createCssVarsTheme: () => po, unstable_createGetCssVar: () => hl, unstable_createStyleFunctionSx: () => he, unstable_cssVarsParser: () => ot, unstable_defaultSxConfig: () => ur, unstable_extendSxProp: () => ho, unstable_generateDirectionClasses: () => ia, unstable_generateSizeClassNames: () => aa, unstable_generateSpacingClassNames: () => na, unstable_getThemeValue: () => ll, unstable_memoTheme: () => ml, unstable_prepareCssVars: () => ct, unstable_resolveBreakpointValues: () => I, unstable_styleFunctionSx: () => fr, unstable_traverseBreakpoints: () => _i, useMediaQuery: () => an, useRtl: () => dr, useTheme: () => H, useThemeProps: () => ut, useThemeWithoutDefault: () => F, version: () => gl, width: () => T, zIndex: () => cc });
function _u() {
  throw Error(at(19));
}
var $ = gu, ed = $.experimental_sx, td = $.css, nd = $.keyframes, rd = $.StyledEngineProvider, id = $.GlobalStyles, ad = $.borders, od = $.breakpoints, sd = $.cssContainerQueries, cd = $.handleBreakpoints, ld = $.mergeBreakpointsInOrder, ud = $.unstable_resolveBreakpointValues, dd = $.compose, fd = $.display, pd = $.flexbox, md = $.grid, hd = $.palette, gd = $.positions, _d = $.shadows, ef = $.sizing, tf = $.spacing, nf = $.style, rf = $.getPath, af = $.getStyleValue, of = $.typography, sf = $.unstable_styleFunctionSx, cf = $.unstable_createStyleFunctionSx, lf = $.unstable_extendSxProp, uf = $.unstable_defaultSxConfig, df = $.unstable_getThemeValue, ff = $.Box, pf = $.createBox, mf = $.createStyled, hf = $.styled, gf = $.createTheme, _f = $.createBreakpoints, ep = $.createSpacing, tp = $.shape, np = $.useThemeProps, rp = $.getThemeProps, ip = $.useTheme, ap = $.useThemeWithoutDefault, op = $.useMediaQuery, sp = $.ThemeProvider, cp = $.unstable_memoTheme, lp = $.unstable_createCssVarsProvider, up = $.unstable_createGetCssVar, dp = $.unstable_cssVarsParser, fp = $.unstable_prepareCssVars, pp = $.unstable_createCssVarsTheme, mp = $.responsivePropType, hp = $.RtlProvider, gp = $.createContainer, _p = $.Container, em = $.Grid, tm = $.Stack, nm = $.borderTransform, rm = $.border, im = $.borderTop, am = $.borderRight, om = $.borderBottom, sm = $.borderLeft, cm = $.borderColor, lm = $.borderTopColor, um = $.borderRightColor, dm = $.borderBottomColor, fm = $.borderLeftColor, pm = $.outline, mm = $.outlineColor, hm = $.borderRadius, gm = $.flexBasis, _m = $.flexDirection, eh = $.flexWrap, th = $.justifyContent, nh = $.alignItems, rh = $.alignContent, ih = $.order, ah = $.flex, oh = $.flexGrow, sh = $.flexShrink, ch = $.alignSelf, lh = $.justifyItems, uh = $.justifySelf, dh = $.gap, fh = $.columnGap, ph = $.rowGap, mh = $.gridColumn, hh = $.gridRow, gh = $.gridAutoFlow, _h = $.gridAutoColumns, eg = $.gridAutoRows, tg = $.gridTemplateColumns, ng = $.gridTemplateRows, rg = $.gridTemplateAreas, ig = $.gridArea, ag = $.paletteTransform, og = $.color, sg = $.bgcolor, cg = $.backgroundColor, lg = $.position, ug = $.zIndex, dg = $.top, fg = $.right, pg = $.bottom, mg = $.left, hg = $.sizingTransform, gg = $.width, _g = $.maxWidth, e_ = $.minWidth, t_ = $.height, n_ = $.maxHeight, r_ = $.minHeight, i_ = $.sizeWidth, a_ = $.sizeHeight, o_ = $.boxSizing, s_ = $.marginKeys, c_ = $.paddingKeys, l_ = $.createUnaryUnit, u_ = $.createUnarySpacing, d_ = $.getValue, f_ = $.margin, p_ = $.padding, m_ = $.fontFamily, h_ = $.fontSize, g_ = $.fontStyle, __ = $.fontWeight, e1 = $.letterSpacing, t1 = $.textTransform, n1 = $.lineHeight, r1 = $.textAlign, i1 = $.typographyVariant, a1 = $.boxClasses, o1 = $.systemDefaultTheme, s1 = $.shouldForwardProp, c1 = $.hexToRgb, l1 = $.decomposeColor, u1 = $.colorChannel, d1 = $.private_safeColorChannel, f1 = $.recomposeColor, p1 = $.rgbToHex, m1 = $.hslToRgb, h1 = $.getLuminance, g1 = $.getContrastRatio, _1 = $.alpha, e0 = $.private_safeAlpha, t0 = $.darken, n0 = $.private_safeDarken, r0 = $.lighten, i0 = $.private_safeLighten, a0 = $.emphasize, o0 = $.private_safeEmphasize, s0 = $.blend, c0 = $.useRtl, l0 = $.version, u0 = $.major, d0 = $.minor, f0 = $.patch, p0 = $.prerelease, m0 = $.containerClasses, h0 = $.getContainerUtilityClass, g0 = $.createGrid, _0 = $.gridClasses, ev = $.unstable_traverseBreakpoints, tv = $.unstable_generateDirectionClasses, nv = $.unstable_generateSizeClassNames, rv = $.unstable_generateSpacingClassNames, iv = $.getGridUtilityClass, av = $.createStack, ov = $.stackClasses, sv = $.getStackUtilityClass, cv = Reflect.get(gu, `default`) ?? gu;
export {
  ff as Box,
  _p as Container,
  id as GlobalStyles,
  em as Grid,
  hp as RtlProvider,
  tm as Stack,
  rd as StyledEngineProvider,
  sp as ThemeProvider,
  rh as alignContent,
  nh as alignItems,
  ch as alignSelf,
  _1 as alpha,
  cg as backgroundColor,
  sg as bgcolor,
  s0 as blend,
  rm as border,
  om as borderBottom,
  dm as borderBottomColor,
  cm as borderColor,
  sm as borderLeft,
  fm as borderLeftColor,
  hm as borderRadius,
  am as borderRight,
  um as borderRightColor,
  im as borderTop,
  lm as borderTopColor,
  nm as borderTransform,
  ad as borders,
  pg as bottom,
  a1 as boxClasses,
  o_ as boxSizing,
  od as breakpoints,
  og as color,
  u1 as colorChannel,
  fh as columnGap,
  dd as compose,
  m0 as containerClasses,
  pf as createBox,
  _f as createBreakpoints,
  gp as createContainer,
  g0 as createGrid,
  ep as createSpacing,
  av as createStack,
  mf as createStyled,
  gf as createTheme,
  u_ as createUnarySpacing,
  l_ as createUnaryUnit,
  td as css,
  sd as cssContainerQueries,
  t0 as darken,
  l1 as decomposeColor,
  cv as default,
  fd as display,
  a0 as emphasize,
  ed as experimental_sx,
  ah as flex,
  gm as flexBasis,
  _m as flexDirection,
  oh as flexGrow,
  sh as flexShrink,
  eh as flexWrap,
  pd as flexbox,
  m_ as fontFamily,
  h_ as fontSize,
  g_ as fontStyle,
  __ as fontWeight,
  dh as gap,
  h0 as getContainerUtilityClass,
  g1 as getContrastRatio,
  iv as getGridUtilityClass,
  h1 as getLuminance,
  rf as getPath,
  sv as getStackUtilityClass,
  af as getStyleValue,
  rp as getThemeProps,
  d_ as getValue,
  md as grid,
  ig as gridArea,
  _h as gridAutoColumns,
  gh as gridAutoFlow,
  eg as gridAutoRows,
  _0 as gridClasses,
  mh as gridColumn,
  hh as gridRow,
  rg as gridTemplateAreas,
  tg as gridTemplateColumns,
  ng as gridTemplateRows,
  cd as handleBreakpoints,
  t_ as height,
  c1 as hexToRgb,
  m1 as hslToRgb,
  th as justifyContent,
  lh as justifyItems,
  uh as justifySelf,
  nd as keyframes,
  mg as left,
  e1 as letterSpacing,
  r0 as lighten,
  n1 as lineHeight,
  u0 as major,
  f_ as margin,
  s_ as marginKeys,
  n_ as maxHeight,
  _g as maxWidth,
  ld as mergeBreakpointsInOrder,
  r_ as minHeight,
  e_ as minWidth,
  d0 as minor,
  ih as order,
  pm as outline,
  mm as outlineColor,
  p_ as padding,
  c_ as paddingKeys,
  hd as palette,
  ag as paletteTransform,
  f0 as patch,
  lg as position,
  gd as positions,
  p0 as prerelease,
  e0 as private_safeAlpha,
  d1 as private_safeColorChannel,
  n0 as private_safeDarken,
  o0 as private_safeEmphasize,
  i0 as private_safeLighten,
  f1 as recomposeColor,
  mp as responsivePropType,
  p1 as rgbToHex,
  fg as right,
  ph as rowGap,
  _d as shadows,
  tp as shape,
  s1 as shouldForwardProp,
  a_ as sizeHeight,
  i_ as sizeWidth,
  ef as sizing,
  hg as sizingTransform,
  tf as spacing,
  ov as stackClasses,
  nf as style,
  hf as styled,
  o1 as systemDefaultTheme,
  r1 as textAlign,
  t1 as textTransform,
  dg as top,
  of as typography,
  i1 as typographyVariant,
  lp as unstable_createCssVarsProvider,
  pp as unstable_createCssVarsTheme,
  up as unstable_createGetCssVar,
  cf as unstable_createStyleFunctionSx,
  dp as unstable_cssVarsParser,
  uf as unstable_defaultSxConfig,
  lf as unstable_extendSxProp,
  tv as unstable_generateDirectionClasses,
  nv as unstable_generateSizeClassNames,
  rv as unstable_generateSpacingClassNames,
  df as unstable_getThemeValue,
  cp as unstable_memoTheme,
  fp as unstable_prepareCssVars,
  ud as unstable_resolveBreakpointValues,
  sf as unstable_styleFunctionSx,
  ev as unstable_traverseBreakpoints,
  op as useMediaQuery,
  c0 as useRtl,
  ip as useTheme,
  np as useThemeProps,
  ap as useThemeWithoutDefault,
  l0 as version,
  gg as width,
  ug as zIndex
};
