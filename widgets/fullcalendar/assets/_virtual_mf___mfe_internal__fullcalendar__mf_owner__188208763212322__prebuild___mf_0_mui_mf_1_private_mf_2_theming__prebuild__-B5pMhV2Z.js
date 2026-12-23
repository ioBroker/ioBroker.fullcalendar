import { n as e } from "./rolldown-runtime-9C0vUP4u.js";
import { Dt as t, Ft as n, Ht as r, W as i } from "./_virtual_mf___mfe_internal__fullcalendar__mf_owner__188208763212322__loadShare__shared-D_rWJeyV.js";
var a = t(null);
function o() {
  return n(a);
}
function s(e2) {
  let { children: t2, theme: n2 } = e2, s2 = o(), c2 = r(() => s2 === null ? { ...n2 } : (function(e3, t3) {
    return typeof t3 == `function` ? t3(e3) : { ...e3, ...t3 };
  })(s2, n2), [n2, s2]);
  return i(a.Provider, { value: c2, children: t2 });
}
var c = e({ ThemeProvider: () => s, useTheme: () => o }), l = c, u = l.ThemeProvider, d = l.useTheme, f = Reflect.get(c, `default`) ?? c;
export {
  u as ThemeProvider,
  f as default,
  d as useTheme
};
