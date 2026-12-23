import { i as e, t } from "./rolldown-runtime-9C0vUP4u.js";
var n = t(((e2) => {
  var t2 = /* @__PURE__ */ Symbol.for(`react.transitional.element`);
  function n2(e3, n3, r2) {
    var i2 = null;
    if (r2 !== void 0 && (i2 = `` + r2), n3.key !== void 0 && (i2 = `` + n3.key), `key` in n3) for (var a2 in r2 = {}, n3) a2 !== `key` && (r2[a2] = n3[a2]);
    else r2 = n3;
    return n3 = r2.ref, { $$typeof: t2, type: e3, key: i2, ref: n3 === void 0 ? null : n3, props: r2 };
  }
  e2.Fragment = /* @__PURE__ */ Symbol.for(`react.fragment`), e2.jsx = n2, e2.jsxs = n2;
})), r = e(t(((e2, t2) => {
  t2.exports = n();
}))()), i = Reflect.get(r, `default`) ?? r, a = i.Fragment, o = i.jsx, s = i.jsxs;
export {
  a as Fragment,
  i as default,
  o as jsx,
  s as jsxs
};
