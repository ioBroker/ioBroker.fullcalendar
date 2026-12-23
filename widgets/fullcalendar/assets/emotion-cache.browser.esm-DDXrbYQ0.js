function e(e2) {
  if (e2.sheet) return e2.sheet;
  for (var t2 = 0; t2 < document.styleSheets.length; t2++) if (document.styleSheets[t2].ownerNode === e2) return document.styleSheets[t2];
}
var t = (function() {
  function t2(e2) {
    var t3 = this;
    this._insertTag = function(e3) {
      var n3 = t3.tags.length === 0 ? t3.insertionPoint ? t3.insertionPoint.nextSibling : t3.prepend ? t3.container.firstChild : t3.before : t3.tags[t3.tags.length - 1].nextSibling;
      t3.container.insertBefore(e3, n3), t3.tags.push(e3);
    }, this.isSpeedy = e2.speedy === void 0 || e2.speedy, this.tags = [], this.ctr = 0, this.nonce = e2.nonce, this.key = e2.key, this.container = e2.container, this.prepend = e2.prepend, this.insertionPoint = e2.insertionPoint, this.before = null;
  }
  var n2 = t2.prototype;
  return n2.hydrate = function(e2) {
    e2.forEach(this._insertTag);
  }, n2.insert = function(t3) {
    this.ctr % (this.isSpeedy ? 65e3 : 1) == 0 && this._insertTag((function(e2) {
      var t4 = document.createElement(`style`);
      return t4.setAttribute(`data-emotion`, e2.key), e2.nonce !== void 0 && t4.setAttribute(`nonce`, e2.nonce), t4.appendChild(document.createTextNode(``)), t4.setAttribute(`data-s`, ``), t4;
    })(this));
    var n3 = this.tags[this.tags.length - 1];
    if (this.isSpeedy) {
      var r2 = e(n3);
      try {
        r2.insertRule(t3, r2.cssRules.length);
      } catch {
      }
    } else n3.appendChild(document.createTextNode(t3));
    this.ctr++;
  }, n2.flush = function() {
    this.tags.forEach(function(e2) {
      var _a;
      return (_a = e2.parentNode) == null ? void 0 : _a.removeChild(e2);
    }), this.tags = [], this.ctr = 0;
  }, t2;
})(), n = `-ms-`, r = `-moz-`, i = `-webkit-`, a = `comm`, o = `rule`, s = `decl`, c = `@import`, l = `@keyframes`, u = `@layer`, d = Math.abs, f = String.fromCharCode, p = Object.assign;
function m(e2, t2) {
  return y(e2, 0) ^ 45 ? (((t2 << 2 ^ y(e2, 0)) << 2 ^ y(e2, 1)) << 2 ^ y(e2, 2)) << 2 ^ y(e2, 3) : 0;
}
function h(e2) {
  return e2.trim();
}
function g(e2, t2) {
  return (e2 = t2.exec(e2)) ? e2[0] : e2;
}
function _(e2, t2, n2) {
  return e2.replace(t2, n2);
}
function v(e2, t2) {
  return e2.indexOf(t2);
}
function y(e2, t2) {
  return e2.charCodeAt(t2) | 0;
}
function b(e2, t2, n2) {
  return e2.slice(t2, n2);
}
function x(e2) {
  return e2.length;
}
function S(e2) {
  return e2.length;
}
function C(e2, t2) {
  return t2.push(e2), e2;
}
function w(e2, t2) {
  return e2.map(t2).join(``);
}
var T = 1, E = 1, D = 0, O = 0, k = 0, A = ``;
function j(e2, t2, n2, r2, i2, a2, o2) {
  return { value: e2, root: t2, parent: n2, type: r2, props: i2, children: a2, line: T, column: E, length: o2, return: `` };
}
function M(e2, t2) {
  return p(j(``, null, null, ``, null, null, 0), e2, { length: -e2.length }, t2);
}
function N() {
  return k = O > 0 ? y(A, --O) : 0, E--, k === 10 && (E = 1, T--), k;
}
function P() {
  return k = O < D ? y(A, O++) : 0, E++, k === 10 && (E = 1, T++), k;
}
function F() {
  return y(A, O);
}
function I() {
  return O;
}
function L(e2, t2) {
  return b(A, e2, t2);
}
function R(e2) {
  switch (e2) {
    case 0:
    case 9:
    case 10:
    case 13:
    case 32:
      return 5;
    case 33:
    case 43:
    case 44:
    case 47:
    case 62:
    case 64:
    case 126:
    case 59:
    case 123:
    case 125:
      return 4;
    case 58:
      return 3;
    case 34:
    case 39:
    case 40:
    case 91:
      return 2;
    case 41:
    case 93:
      return 1;
  }
  return 0;
}
function z(e2) {
  return T = E = 1, D = x(A = e2), O = 0, [];
}
function B(e2) {
  return A = ``, e2;
}
function V(e2) {
  return h(L(O - 1, W(e2 === 91 ? e2 + 2 : e2 === 40 ? e2 + 1 : e2)));
}
function H(e2) {
  for (; (k = F()) && k < 33; ) P();
  return R(e2) > 2 || R(k) > 3 ? `` : ` `;
}
function U(e2, t2) {
  for (; --t2 && P() && !(k < 48 || k > 102 || k > 57 && k < 65 || k > 70 && k < 97); ) ;
  return L(e2, I() + (t2 < 6 && F() == 32 && P() == 32));
}
function W(e2) {
  for (; P(); ) switch (k) {
    case e2:
      return O;
    case 34:
    case 39:
      e2 !== 34 && e2 !== 39 && W(k);
      break;
    case 40:
      e2 === 41 && W(e2);
      break;
    case 92:
      P();
  }
  return O;
}
function G(e2, t2) {
  for (; P() && e2 + k !== 57 && (e2 + k !== 84 || F() !== 47); ) ;
  return `/*` + L(t2, O - 1) + `*` + f(e2 === 47 ? e2 : P());
}
function K(e2) {
  for (; !R(F()); ) P();
  return L(e2, O);
}
function q(e2, t2, n2, r2, i2, a2, o2, s2, c2) {
  for (var l2 = 0, u2 = 0, d2 = o2, p2 = 0, m2 = 0, h2 = 0, g2 = 1, b2 = 1, S2 = 1, w2 = 0, T2 = ``, E2 = i2, D2 = a2, O2 = r2, k2 = T2; b2; ) switch (h2 = w2, w2 = P()) {
    case 40:
      if (h2 != 108 && y(k2, d2 - 1) == 58) {
        v(k2 += _(V(w2), `&`, `&\f`), `&\f`) != -1 && (S2 = -1);
        break;
      }
    case 34:
    case 39:
    case 91:
      k2 += V(w2);
      break;
    case 9:
    case 10:
    case 13:
    case 32:
      k2 += H(h2);
      break;
    case 92:
      k2 += U(I() - 1, 7);
      continue;
    case 47:
      switch (F()) {
        case 42:
        case 47:
          C(Y(G(P(), I()), t2, n2), c2);
          break;
        default:
          k2 += `/`;
      }
      break;
    case 123 * g2:
      s2[l2++] = x(k2) * S2;
    case 125 * g2:
    case 59:
    case 0:
      switch (w2) {
        case 0:
        case 125:
          b2 = 0;
        case 59 + u2:
          S2 == -1 && (k2 = _(k2, /\f/g, ``)), m2 > 0 && x(k2) - d2 && C(m2 > 32 ? X(k2 + `;`, r2, n2, d2 - 1) : X(_(k2, ` `, ``) + `;`, r2, n2, d2 - 2), c2);
          break;
        case 59:
          k2 += `;`;
        default:
          if (C(O2 = J(k2, t2, n2, l2, u2, i2, s2, T2, E2 = [], D2 = [], d2), a2), w2 === 123) {
            if (u2 === 0) q(k2, t2, O2, O2, E2, a2, d2, s2, D2);
            else switch (p2 === 99 && y(k2, 3) === 110 ? 100 : p2) {
              case 100:
              case 108:
              case 109:
              case 115:
                q(e2, O2, O2, r2 && C(J(e2, O2, O2, 0, 0, i2, s2, T2, i2, E2 = [], d2), D2), i2, D2, d2, s2, r2 ? E2 : D2);
                break;
              default:
                q(k2, O2, O2, O2, [``], D2, 0, s2, D2);
            }
          }
      }
      l2 = u2 = m2 = 0, g2 = S2 = 1, T2 = k2 = ``, d2 = o2;
      break;
    case 58:
      d2 = 1 + x(k2), m2 = h2;
    default:
      if (g2 < 1) {
        if (w2 == 123) --g2;
        else if (w2 == 125 && g2++ == 0 && N() == 125) continue;
      }
      switch (k2 += f(w2), w2 * g2) {
        case 38:
          S2 = u2 > 0 ? 1 : (k2 += `\f`, -1);
          break;
        case 44:
          s2[l2++] = (x(k2) - 1) * S2, S2 = 1;
          break;
        case 64:
          F() === 45 && (k2 += V(P())), p2 = F(), u2 = d2 = x(T2 = k2 += K(I())), w2++;
          break;
        case 45:
          h2 === 45 && x(k2) == 2 && (g2 = 0);
      }
  }
  return a2;
}
function J(e2, t2, n2, r2, i2, a2, s2, c2, l2, u2, f2) {
  for (var p2 = i2 - 1, m2 = i2 === 0 ? a2 : [``], g2 = S(m2), v2 = 0, y2 = 0, x2 = 0; v2 < r2; ++v2) for (var C2 = 0, w2 = b(e2, p2 + 1, p2 = d(y2 = s2[v2])), T2 = e2; C2 < g2; ++C2) (T2 = h(y2 > 0 ? m2[C2] + ` ` + w2 : _(w2, /&\f/g, m2[C2]))) && (l2[x2++] = T2);
  return j(e2, t2, n2, i2 === 0 ? o : c2, l2, u2, f2);
}
function Y(e2, t2, n2) {
  return j(e2, t2, n2, a, f(k), b(e2, 2, -2), 0);
}
function X(e2, t2, n2, r2) {
  return j(e2, t2, n2, s, b(e2, 0, r2), b(e2, r2 + 1, -1), r2);
}
function Z(e2, t2) {
  for (var n2 = ``, r2 = S(e2), i2 = 0; i2 < r2; i2++) n2 += t2(e2[i2], i2, e2, t2) || ``;
  return n2;
}
function ee(e2, t2, n2, r2) {
  switch (e2.type) {
    case u:
      if (e2.children.length) break;
    case c:
    case s:
      return e2.return = e2.return || e2.value;
    case a:
      return ``;
    case l:
      return e2.return = e2.value + `{` + Z(e2.children, r2) + `}`;
    case o:
      e2.value = e2.props.join(`,`);
  }
  return x(n2 = Z(e2.children, r2)) ? e2.return = e2.value + `{` + n2 + `}` : ``;
}
function te(e2) {
  var t2 = S(e2);
  return function(n2, r2, i2, a2) {
    for (var o2 = ``, s2 = 0; s2 < t2; s2++) o2 += e2[s2](n2, r2, i2, a2) || ``;
    return o2;
  };
}
var ne = function(e2, t2, n2) {
  for (var r2 = 0, i2 = 0; r2 = i2, i2 = F(), r2 === 38 && i2 === 12 && (t2[n2] = 1), !R(i2); ) P();
  return L(e2, O);
}, re = function(e2, t2) {
  var n2 = -1, r2 = 44;
  do
    switch (R(r2)) {
      case 0:
        r2 === 38 && F() === 12 && (t2[n2] = 1), e2[n2] += ne(O - 1, t2, n2);
        break;
      case 2:
        e2[n2] += V(r2);
        break;
      case 4:
        if (r2 === 44) {
          e2[++n2] = F() === 58 ? `&\f` : ``, t2[n2] = e2[n2].length;
          break;
        }
      default:
        e2[n2] += f(r2);
    }
  while (r2 = P());
  return e2;
}, ie = function(e2, t2) {
  return B(re(z(e2), t2));
}, Q = /* @__PURE__ */ new WeakMap(), ae = function(e2) {
  if (!(e2.type !== `rule` || !e2.parent || e2.length < 1)) {
    for (var t2 = e2.value, n2 = e2.parent, r2 = e2.column === n2.column && e2.line === n2.line; n2.type !== `rule`; ) if (!(n2 = n2.parent)) return;
    if ((e2.props.length !== 1 || t2.charCodeAt(0) === 58 || Q.get(n2)) && !r2) {
      Q.set(e2, true);
      for (var i2 = [], a2 = ie(t2, i2), o2 = n2.props, s2 = 0, c2 = 0; s2 < a2.length; s2++) for (var l2 = 0; l2 < o2.length; l2++, c2++) e2.props[c2] = i2[s2] ? a2[s2].replace(/&\f/g, o2[l2]) : o2[l2] + ` ` + a2[s2];
    }
  }
}, oe = function(e2) {
  if (e2.type === `decl`) {
    var t2 = e2.value;
    t2.charCodeAt(0) === 108 && t2.charCodeAt(2) === 98 && (e2.return = ``, e2.value = ``);
  }
};
function $(e2, t2) {
  switch (m(e2, t2)) {
    case 5103:
      return i + `print-` + e2 + e2;
    case 5737:
    case 4201:
    case 3177:
    case 3433:
    case 1641:
    case 4457:
    case 2921:
    case 5572:
    case 6356:
    case 5844:
    case 3191:
    case 6645:
    case 3005:
    case 6391:
    case 5879:
    case 5623:
    case 6135:
    case 4599:
    case 4855:
    case 4215:
    case 6389:
    case 5109:
    case 5365:
    case 5621:
    case 3829:
      return i + e2 + e2;
    case 5349:
    case 4246:
    case 4810:
    case 6968:
    case 2756:
      return i + e2 + r + e2 + n + e2 + e2;
    case 6828:
    case 4268:
      return i + e2 + n + e2 + e2;
    case 6165:
      return i + e2 + n + `flex-` + e2 + e2;
    case 5187:
      return i + e2 + _(e2, /(\w+).+(:[^]+)/, i + `box-$1$2` + n + `flex-$1$2`) + e2;
    case 5443:
      return i + e2 + n + `flex-item-` + _(e2, /flex-|-self/, ``) + e2;
    case 4675:
      return i + e2 + n + `flex-line-pack` + _(e2, /align-content|flex-|-self/, ``) + e2;
    case 5548:
      return i + e2 + n + _(e2, `shrink`, `negative`) + e2;
    case 5292:
      return i + e2 + n + _(e2, `basis`, `preferred-size`) + e2;
    case 6060:
      return i + `box-` + _(e2, `-grow`, ``) + i + e2 + n + _(e2, `grow`, `positive`) + e2;
    case 4554:
      return i + _(e2, /([^-])(transform)/g, `$1` + i + `$2`) + e2;
    case 6187:
      return _(_(_(e2, /(zoom-|grab)/, i + `$1`), /(image-set)/, i + `$1`), e2, ``) + e2;
    case 5495:
    case 3959:
      return _(e2, /(image-set\([^]*)/, i + "$1$`$1");
    case 4968:
      return _(_(e2, /(.+:)(flex-)?(.*)/, i + `box-pack:$3` + n + `flex-pack:$3`), /s.+-b[^;]+/, `justify`) + i + e2 + e2;
    case 4095:
    case 3583:
    case 4068:
    case 2532:
      return _(e2, /(.+)-inline(.+)/, i + `$1$2`) + e2;
    case 8116:
    case 7059:
    case 5753:
    case 5535:
    case 5445:
    case 5701:
    case 4933:
    case 4677:
    case 5533:
    case 5789:
    case 5021:
    case 4765:
      if (x(e2) - 1 - t2 > 6) switch (y(e2, t2 + 1)) {
        case 109:
          if (y(e2, t2 + 4) !== 45) break;
        case 102:
          return _(e2, /(.+:)(.+)-([^]+)/, `$1` + i + `$2-$3$1` + r + (y(e2, t2 + 3) == 108 ? `$3` : `$2-$3`)) + e2;
        case 115:
          return ~v(e2, `stretch`) ? $(_(e2, `stretch`, `fill-available`), t2) + e2 : e2;
      }
      break;
    case 4949:
      if (y(e2, t2 + 1) !== 115) break;
    case 6444:
      switch (y(e2, x(e2) - 3 - (~v(e2, `!important`) && 10))) {
        case 107:
          return _(e2, `:`, `:` + i) + e2;
        case 101:
          return _(e2, /(.+:)([^;!]+)(;|!.+)?/, `$1` + i + (y(e2, 14) === 45 ? `inline-` : ``) + `box$3$1` + i + `$2$3$1` + n + `$2box$3`) + e2;
      }
      break;
    case 5936:
      switch (y(e2, t2 + 11)) {
        case 114:
          return i + e2 + n + _(e2, /[svh]\w+-[tblr]{2}/, `tb`) + e2;
        case 108:
          return i + e2 + n + _(e2, /[svh]\w+-[tblr]{2}/, `tb-rl`) + e2;
        case 45:
          return i + e2 + n + _(e2, /[svh]\w+-[tblr]{2}/, `lr`) + e2;
      }
      return i + e2 + n + e2 + e2;
  }
  return e2;
}
var se = [function(e2, t2, a2, c2) {
  if (e2.length > -1 && !e2.return) switch (e2.type) {
    case s:
      e2.return = $(e2.value, e2.length);
      break;
    case l:
      return Z([M(e2, { value: _(e2.value, `@`, `@` + i) })], c2);
    case o:
      if (e2.length) return w(e2.props, function(t3) {
        switch (g(t3, /(::plac\w+|:read-\w+)/)) {
          case `:read-only`:
          case `:read-write`:
            return Z([M(e2, { props: [_(t3, /:(read-\w+)/, `:` + r + `$1`)] })], c2);
          case `::placeholder`:
            return Z([M(e2, { props: [_(t3, /:(plac\w+)/, `:` + i + `input-$1`)] }), M(e2, { props: [_(t3, /:(plac\w+)/, `:` + r + `$1`)] }), M(e2, { props: [_(t3, /:(plac\w+)/, n + `input-$1`)] })], c2);
        }
        return ``;
      });
  }
}], ce = function(e2) {
  var n2 = e2.key;
  if (n2 === `css`) {
    var r2 = document.querySelectorAll(`style[data-emotion]:not([data-s])`);
    Array.prototype.forEach.call(r2, function(e3) {
      e3.getAttribute(`data-emotion`).indexOf(` `) !== -1 && (document.head.appendChild(e3), e3.setAttribute(`data-s`, ``));
    });
  }
  var i2 = e2.stylisPlugins || se, a2 = {}, o2, s2 = [];
  o2 = e2.container || document.head, Array.prototype.forEach.call(document.querySelectorAll(`style[data-emotion^="` + n2 + ` "]`), function(e3) {
    for (var t2 = e3.getAttribute(`data-emotion`).split(` `), n3 = 1; n3 < t2.length; n3++) a2[t2[n3]] = true;
    s2.push(e3);
  });
  var c2, l2 = [ae, oe], u2, d2 = [ee, /* @__PURE__ */ (function(e3) {
    return function(t2) {
      t2.root || (t2 = t2.return) && e3(t2);
    };
  })(function(e3) {
    u2.insert(e3);
  })], f2 = te(l2.concat(i2, d2)), p2 = function(e3) {
    return Z((function(e4) {
      return B(q(``, null, null, null, [``], e4 = z(e4), 0, [0], e4));
    })(e3), f2);
  };
  c2 = function(e3, t2, n3, r3) {
    u2 = n3, p2(e3 ? e3 + `{` + t2.styles + `}` : t2.styles), r3 && (m2.inserted[t2.name] = true);
  };
  var m2 = { key: n2, sheet: new t({ key: n2, container: o2, nonce: e2.nonce, speedy: e2.speedy, prepend: e2.prepend, insertionPoint: e2.insertionPoint }), nonce: e2.nonce, inserted: a2, registered: {}, insert: c2 };
  return m2.sheet.hydrate(s2), m2;
};
export {
  t as n,
  ce as t
};
