import { a as e, i as t, o as n, r, t as i } from "./utils-j2F5NlOi.js";
var a = null;
function o(e2) {
  var o2;
  let s = i(e2.name, e2.version), c = { ...e2, id: e2.id || `` };
  return s ? (s.initOptions(c), a || (a = s), s) : a = (o2 = new (t() || r)({ id: `${c.name}@${c.version || Date.now()}`, ...c }), n(o2), o2);
}
e(r);
export {
  o as t
};
