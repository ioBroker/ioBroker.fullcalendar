import { i as e, t } from "./rolldown-runtime-9C0vUP4u.js";
import { n, t as r } from "./react-dom-BN2jWnG6.js";
var i = t(((e2) => {
  function t2(e3, t3) {
    var n3 = e3.length;
    for (e3.push(t3); 0 < n3; ) {
      var r3 = n3 - 1 >>> 1, a3 = e3[r3];
      if (0 < i2(a3, t3)) e3[r3] = t3, e3[n3] = a3, n3 = r3;
      else break;
    }
  }
  function n2(e3) {
    return e3.length === 0 ? null : e3[0];
  }
  function r2(e3) {
    if (e3.length === 0) return null;
    var t3 = e3[0], n3 = e3.pop();
    if (n3 !== t3) {
      e3[0] = n3;
      for (var r3 = 0, a3 = e3.length, o3 = a3 >>> 1; r3 < o3; ) {
        var s3 = 2 * (r3 + 1) - 1, c3 = e3[s3], l3 = s3 + 1, u3 = e3[l3];
        if (0 > i2(c3, n3)) l3 < a3 && 0 > i2(u3, c3) ? (e3[r3] = u3, e3[l3] = n3, r3 = l3) : (e3[r3] = c3, e3[s3] = n3, r3 = s3);
        else if (l3 < a3 && 0 > i2(u3, n3)) e3[r3] = u3, e3[l3] = n3, r3 = l3;
        else break;
      }
    }
    return t3;
  }
  function i2(e3, t3) {
    var n3 = e3.sortIndex - t3.sortIndex;
    return n3 === 0 ? e3.id - t3.id : n3;
  }
  if (e2.unstable_now = void 0, typeof performance == `object` && typeof performance.now == `function`) {
    var a2 = performance;
    e2.unstable_now = function() {
      return a2.now();
    };
  } else {
    var o2 = Date, s2 = o2.now();
    e2.unstable_now = function() {
      return o2.now() - s2;
    };
  }
  var c2 = [], l2 = [], u2 = 1, d2 = null, f2 = 3, p = false, m = false, h = false, g = false, _ = typeof setTimeout == `function` ? setTimeout : null, v = typeof clearTimeout == `function` ? clearTimeout : null, y = typeof setImmediate < `u` ? setImmediate : null;
  function b(e3) {
    for (var i3 = n2(l2); i3 !== null; ) {
      if (i3.callback === null) r2(l2);
      else if (i3.startTime <= e3) r2(l2), i3.sortIndex = i3.expirationTime, t2(c2, i3);
      else break;
      i3 = n2(l2);
    }
  }
  function ee(e3) {
    if (h = false, b(e3), !m) {
      if (n2(c2) !== null) m = true, te || (te = true, oe());
      else {
        var t3 = n2(l2);
        t3 !== null && le(ee, t3.startTime - e3);
      }
    }
  }
  var te = false, ne = -1, re = 5, ie = -1;
  function ae() {
    return g ? true : !(e2.unstable_now() - ie < re);
  }
  function x() {
    if (g = false, te) {
      var t3 = e2.unstable_now();
      ie = t3;
      var i3 = true;
      try {
        e: {
          m = false, h && (h = false, v(ne), ne = -1), p = true;
          var a3 = f2;
          try {
            t: {
              for (b(t3), d2 = n2(c2); d2 !== null && !(d2.expirationTime > t3 && ae()); ) {
                var o3 = d2.callback;
                if (typeof o3 == `function`) {
                  d2.callback = null, f2 = d2.priorityLevel;
                  var s3 = o3(d2.expirationTime <= t3);
                  if (t3 = e2.unstable_now(), typeof s3 == `function`) {
                    d2.callback = s3, b(t3), i3 = true;
                    break t;
                  }
                  d2 === n2(c2) && r2(c2), b(t3);
                } else r2(c2);
                d2 = n2(c2);
              }
              if (d2 !== null) i3 = true;
              else {
                var u3 = n2(l2);
                u3 !== null && le(ee, u3.startTime - t3), i3 = false;
              }
            }
            break e;
          } finally {
            d2 = null, f2 = a3, p = false;
          }
          i3 = void 0;
        }
      } finally {
        i3 ? oe() : te = false;
      }
    }
  }
  var oe;
  if (typeof y == `function`) oe = function() {
    y(x);
  };
  else if (typeof MessageChannel < `u`) {
    var se = new MessageChannel(), ce = se.port2;
    se.port1.onmessage = x, oe = function() {
      ce.postMessage(null);
    };
  } else oe = function() {
    _(x, 0);
  };
  function le(t3, n3) {
    ne = _(function() {
      t3(e2.unstable_now());
    }, n3);
  }
  e2.unstable_IdlePriority = 5, e2.unstable_ImmediatePriority = 1, e2.unstable_LowPriority = 4, e2.unstable_NormalPriority = 3, e2.unstable_Profiling = null, e2.unstable_UserBlockingPriority = 2, e2.unstable_cancelCallback = function(e3) {
    e3.callback = null;
  }, e2.unstable_forceFrameRate = function(e3) {
    0 > e3 || 125 < e3 ? console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`) : re = 0 < e3 ? Math.floor(1e3 / e3) : 5;
  }, e2.unstable_getCurrentPriorityLevel = function() {
    return f2;
  }, e2.unstable_next = function(e3) {
    switch (f2) {
      case 1:
      case 2:
      case 3:
        var t3 = 3;
        break;
      default:
        t3 = f2;
    }
    var n3 = f2;
    f2 = t3;
    try {
      return e3();
    } finally {
      f2 = n3;
    }
  }, e2.unstable_requestPaint = function() {
    g = true;
  }, e2.unstable_runWithPriority = function(e3, t3) {
    switch (e3) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        e3 = 3;
    }
    var n3 = f2;
    f2 = e3;
    try {
      return t3();
    } finally {
      f2 = n3;
    }
  }, e2.unstable_scheduleCallback = function(r3, i3, a3) {
    var o3 = e2.unstable_now();
    switch (typeof a3 == `object` && a3 ? (a3 = a3.delay, a3 = typeof a3 == `number` && 0 < a3 ? o3 + a3 : o3) : a3 = o3, r3) {
      case 1:
        var s3 = -1;
        break;
      case 2:
        s3 = 250;
        break;
      case 5:
        s3 = 1073741823;
        break;
      case 4:
        s3 = 1e4;
        break;
      default:
        s3 = 5e3;
    }
    return s3 = a3 + s3, r3 = { id: u2++, callback: i3, priorityLevel: r3, startTime: a3, expirationTime: s3, sortIndex: -1 }, a3 > o3 ? (r3.sortIndex = a3, t2(l2, r3), n2(c2) === null && r3 === n2(l2) && (h ? (v(ne), ne = -1) : h = true, le(ee, a3 - o3))) : (r3.sortIndex = s3, t2(c2, r3), m || p || (m = true, te || (te = true, oe()))), r3;
  }, e2.unstable_shouldYield = ae, e2.unstable_wrapCallback = function(e3) {
    var t3 = f2;
    return function() {
      var n3 = f2;
      f2 = t3;
      try {
        return e3.apply(this, arguments);
      } finally {
        f2 = n3;
      }
    };
  };
})), a = t(((e2, t2) => {
  t2.exports = i();
})), o = t(((e2) => {
  var t2 = a(), i2 = n(), o2 = r();
  function s2(e10) {
    var t10 = `https://react.dev/errors/` + e10;
    if (1 < arguments.length) {
      t10 += `?args[]=` + encodeURIComponent(arguments[1]);
      for (var n10 = 2; n10 < arguments.length; n10++) t10 += `&args[]=` + encodeURIComponent(arguments[n10]);
    }
    return `Minified React error #` + e10 + `; visit ` + t10 + ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`;
  }
  function c2(e10) {
    return !(!e10 || e10.nodeType !== 1 && e10.nodeType !== 9 && e10.nodeType !== 11);
  }
  function l2(e10) {
    for (var t10 = e10, n10 = t10; n10 && !n10.alternate; ) (t10 = n10).flags & 4098 && (e10 = t10.return), n10 = t10.return;
    for (; t10.return; ) t10 = t10.return;
    return t10.tag === 3 ? e10 : null;
  }
  function u2(e10) {
    if (e10.tag === 13) {
      var t10 = e10.memoizedState;
      if (t10 === null && (e10 = e10.alternate) !== null && (t10 = e10.memoizedState), t10 !== null) return t10.dehydrated;
    }
    return null;
  }
  function d2(e10) {
    if (e10.tag === 31) {
      var t10 = e10.memoizedState;
      if (t10 === null && (e10 = e10.alternate) !== null && (t10 = e10.memoizedState), t10 !== null) return t10.dehydrated;
    }
    return null;
  }
  function f2(e10) {
    if (l2(e10) !== e10) throw Error(s2(188));
  }
  function p(e10) {
    var t10 = e10.alternate;
    if (!t10) {
      if ((t10 = l2(e10)) === null) throw Error(s2(188));
      return t10 === e10 ? e10 : null;
    }
    for (var n10 = e10, r10 = t10; ; ) {
      var i10 = n10.return;
      if (i10 === null) break;
      var a10 = i10.alternate;
      if (a10 === null) {
        if ((r10 = i10.return) !== null) {
          n10 = r10;
          continue;
        }
        break;
      }
      if (i10.child === a10.child) {
        for (a10 = i10.child; a10; ) {
          if (a10 === n10) return f2(i10), e10;
          if (a10 === r10) return f2(i10), t10;
          a10 = a10.sibling;
        }
        throw Error(s2(188));
      }
      if (n10.return !== r10.return) n10 = i10, r10 = a10;
      else {
        for (var o9 = false, c9 = i10.child; c9; ) {
          if (c9 === n10) {
            o9 = true, n10 = i10, r10 = a10;
            break;
          }
          if (c9 === r10) {
            o9 = true, r10 = i10, n10 = a10;
            break;
          }
          c9 = c9.sibling;
        }
        if (!o9) {
          for (c9 = a10.child; c9; ) {
            if (c9 === n10) {
              o9 = true, n10 = a10, r10 = i10;
              break;
            }
            if (c9 === r10) {
              o9 = true, r10 = a10, n10 = i10;
              break;
            }
            c9 = c9.sibling;
          }
          if (!o9) throw Error(s2(189));
        }
      }
      if (n10.alternate !== r10) throw Error(s2(190));
    }
    if (n10.tag !== 3) throw Error(s2(188));
    return n10.stateNode.current === n10 ? e10 : t10;
  }
  function m(e10) {
    var t10 = e10.tag;
    if (t10 === 5 || t10 === 26 || t10 === 27 || t10 === 6) return e10;
    for (e10 = e10.child; e10 !== null; ) {
      if ((t10 = m(e10)) !== null) return t10;
      e10 = e10.sibling;
    }
    return null;
  }
  function h(e10, t10, n10, r10, i10, a10) {
    for (; e10 !== null; ) {
      if ((e10.tag === 5 || e10.tag === 27 || e10.tag === 6) && n10(e10, r10, i10, a10) || (e10.tag !== 22 || e10.memoizedState === null) && (t10 || e10.tag !== 5 && e10.tag !== 27) && h(e10.child, t10, n10, r10, i10, a10)) return true;
      e10 = e10.sibling;
    }
    return false;
  }
  function g(e10) {
    for (e10 = e10.return; e10 !== null; ) {
      if (e10.tag === 3 || e10.tag === 5 || e10.tag === 27) return e10;
      e10 = e10.return;
    }
    return null;
  }
  function _(e10) {
    var t10 = false;
    for (e10 = e10.return; e10 !== null && (e10.tag === 4 && (t10 = true), e10.tag !== 3 && e10.tag !== 5 && e10.tag !== 27); ) e10 = e10.return;
    return t10;
  }
  function v(e10) {
    var t10 = [null, null], n10 = g(e10);
    return n10 === null || y(t10, e10, n10.child, { foundSelf: false }), t10;
  }
  function y(e10, t10, n10, r10) {
    for (; n10 !== null; ) {
      if (n10 === t10) r10.foundSelf = true;
      else if (n10.tag === 5 || n10.tag === 27 || n10.tag === 6) {
        if (r10.foundSelf) return e10[1] = n10, true;
        e10[0] = n10;
      } else if ((n10.tag !== 22 || n10.memoizedState === null) && y(e10, t10, n10.child, r10)) return true;
      n10 = n10.sibling;
    }
    return false;
  }
  function b(e10) {
    switch (e10.tag) {
      case 5:
      case 27:
      case 6:
        return e10.stateNode;
      case 3:
        return e10.stateNode.containerInfo;
      default:
        throw Error(s2(559));
    }
  }
  var ee = null, te = null;
  function ne(e10, t10, n10) {
    return e10 === n10 || e10 === t10 && (ee = e10, true);
  }
  function re(e10, t10, n10) {
    return e10 === n10 ? (te = e10, false) : e10 === t10 && (te !== null && (ee = e10), true);
  }
  function ie(e10) {
    if (e10 === null) return null;
    do
      e10 = e10 === null ? null : e10.return;
    while (e10 && e10.tag !== 5 && e10.tag !== 27 && e10.tag !== 3);
    return e10 || null;
  }
  function ae(e10, t10, n10) {
    for (var r10 = 0, i10 = e10; i10; i10 = n10(i10)) r10++;
    i10 = 0;
    for (var a10 = t10; a10; a10 = n10(a10)) i10++;
    for (; 0 < r10 - i10; ) e10 = n10(e10), r10--;
    for (; 0 < i10 - r10; ) t10 = n10(t10), i10--;
    for (; r10--; ) {
      if (e10 === t10 || t10 !== null && e10 === t10.alternate) return e10;
      e10 = n10(e10), t10 = n10(t10);
    }
    return null;
  }
  var x = Object.assign, oe = /* @__PURE__ */ Symbol.for(`react.element`), se = /* @__PURE__ */ Symbol.for(`react.transitional.element`), ce = /* @__PURE__ */ Symbol.for(`react.portal`), le = /* @__PURE__ */ Symbol.for(`react.fragment`), ue = /* @__PURE__ */ Symbol.for(`react.strict_mode`), de = /* @__PURE__ */ Symbol.for(`react.profiler`), fe = /* @__PURE__ */ Symbol.for(`react.consumer`), pe = /* @__PURE__ */ Symbol.for(`react.context`), me = /* @__PURE__ */ Symbol.for(`react.forward_ref`), he = /* @__PURE__ */ Symbol.for(`react.suspense`), ge = /* @__PURE__ */ Symbol.for(`react.suspense_list`), _e = /* @__PURE__ */ Symbol.for(`react.memo`), ve = /* @__PURE__ */ Symbol.for(`react.lazy`), ye = /* @__PURE__ */ Symbol.for(`react.activity`), be = /* @__PURE__ */ Symbol.for(`react.legacy_hidden`), xe = /* @__PURE__ */ Symbol.for(`react.memo_cache_sentinel`), Se = /* @__PURE__ */ Symbol.for(`react.view_transition`), Ce = /* @__PURE__ */ Symbol.for(`react.recoverable`), we = Symbol.iterator;
  function Te(e10) {
    return typeof e10 != `object` || !e10 ? null : typeof (e10 = we && e10[we] || e10[`@@iterator`]) == `function` ? e10 : null;
  }
  var Ee = /* @__PURE__ */ Symbol.for(`react.client.reference`);
  function et(e10) {
    if (e10 == null) return null;
    if (typeof e10 == `function`) return e10.$$typeof === Ee ? null : e10.displayName || e10.name || null;
    if (typeof e10 == `string`) return e10;
    switch (e10) {
      case le:
        return `Fragment`;
      case de:
        return `Profiler`;
      case ue:
        return `StrictMode`;
      case he:
        return `Suspense`;
      case ge:
        return `SuspenseList`;
      case ye:
        return `Activity`;
      case Se:
        return `ViewTransition`;
    }
    if (typeof e10 == `object`) switch (e10.$$typeof) {
      case ce:
        return `Portal`;
      case pe:
        return e10.displayName || `Context`;
      case fe:
        return (e10._context.displayName || `Context`) + `.Consumer`;
      case me:
        var t10 = e10.render;
        return e10 = e10.displayName, e10 || (e10 = (e10 = t10.displayName || t10.name || ``) === `` ? `ForwardRef` : `ForwardRef(` + e10 + `)`);
      case _e:
        return (t10 = e10.displayName || null) === null ? et(e10.type) || `Memo` : t10;
      case ve:
        t10 = e10._payload, e10 = e10._init;
        try {
          return et(e10(t10));
        } catch {
        }
    }
    return null;
  }
  var tt = Array.isArray, S = i2.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, C = o2.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, nt = { pending: false, data: null, method: null, action: null }, rt = [], it = -1;
  function at(e10) {
    return { current: e10 };
  }
  function ot(e10) {
    0 > it || (e10.current = rt[it], rt[it] = null, it--);
  }
  function w(e10, t10) {
    it++, rt[it] = e10.current, e10.current = t10;
  }
  var st = at(null), ct = at(null), lt = at(null), ut = at(null);
  function dt(e10, t10) {
    switch (w(lt, t10), w(ct, e10), w(st, null), t10.nodeType) {
      case 9:
      case 11:
        e10 = (e10 = t10.documentElement) && (e10 = e10.namespaceURI) ? ab(e10) : 0;
        break;
      default:
        if (e10 = t10.tagName, t10 = t10.namespaceURI) t10 = ab(t10), e10 = ob(t10, e10);
        else switch (e10) {
          case `svg`:
            e10 = 1;
            break;
          case `math`:
            e10 = 2;
            break;
          default:
            e10 = 0;
        }
    }
    ot(st), w(st, e10);
  }
  function ft() {
    ot(st), ot(ct), ot(lt);
  }
  function pt(e10) {
    var t10 = e10.memoizedState;
    t10 !== null && (v5._currentValue = t10.memoizedState, w(ut, e10)), t10 = st.current;
    var n10 = ob(t10, e10.type);
    t10 !== n10 && (w(ct, e10), w(st, n10));
  }
  function mt(e10) {
    ct.current === e10 && (ot(st), ot(ct)), ut.current === e10 && (ot(ut), v5._currentValue = nt);
  }
  var ht, gt;
  function _t(e10) {
    if (ht === void 0) try {
      throw Error();
    } catch (e11) {
      var t10 = e11.stack.trim().match(/\n( *(at )?)/);
      ht = t10 && t10[1] || ``, gt = -1 < e11.stack.indexOf(`
    at`) ? ` (<anonymous>)` : -1 < e11.stack.indexOf(`@`) ? `@unknown:0:0` : ``;
    }
    return `
` + ht + e10 + gt;
  }
  var vt = false;
  function yt(e10, t10) {
    if (!e10 || vt) return ``;
    vt = true;
    var n10 = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var r10 = { DetermineComponentFrameRoot: function() {
        try {
          if (t10) {
            var n11 = function() {
              throw Error();
            };
            if (Object.defineProperty(n11.prototype, "props", { set: function() {
              throw Error();
            } }), typeof Reflect == `object` && Reflect.construct) {
              try {
                Reflect.construct(n11, []);
              } catch (e11) {
                var r11 = e11;
              }
              Reflect.construct(e10, [], n11);
            } else {
              try {
                n11.call();
              } catch (e11) {
                r11 = e11;
              }
              n11 = false;
              try {
                var i11 = Object.getOwnPropertyDescriptor(e10.prototype, `props`);
                Object.defineProperty(e10.prototype, "props", { configurable: true, set: function() {
                  throw Error();
                } }), n11 = true, new e10();
              } finally {
                n11 && (i11 === void 0 ? delete e10.prototype.props : Object.defineProperty(e10.prototype, "props", i11));
              }
            }
          } else {
            try {
              throw Error();
            } catch (e11) {
              r11 = e11;
            }
            (n11 = e10()) && typeof n11.catch == `function` && n11.catch(function() {
            });
          }
        } catch (e11) {
          if (e11 && r11 && typeof e11.stack == `string`) return [e11.stack, r11.stack];
        }
        return [null, null];
      } };
      r10.DetermineComponentFrameRoot.displayName = `DetermineComponentFrameRoot`;
      var i10 = Object.getOwnPropertyDescriptor(r10.DetermineComponentFrameRoot, `name`);
      i10 && i10.configurable && Object.defineProperty(r10.DetermineComponentFrameRoot, "name", { value: `DetermineComponentFrameRoot` });
      var a10 = r10.DetermineComponentFrameRoot(), o9 = a10[0], s9 = a10[1];
      if (o9 && s9) {
        var c9 = o9.split(`
`), l9 = s9.split(`
`);
        for (i10 = r10 = 0; r10 < c9.length && !c9[r10].includes(`DetermineComponentFrameRoot`); ) r10++;
        for (; i10 < l9.length && !l9[i10].includes(`DetermineComponentFrameRoot`); ) i10++;
        if (r10 === c9.length || i10 === l9.length) for (r10 = c9.length - 1, i10 = l9.length - 1; 1 <= r10 && 0 <= i10 && c9[r10] !== l9[i10]; ) i10--;
        for (; 1 <= r10 && 0 <= i10; r10--, i10--) if (c9[r10] !== l9[i10]) {
          if (r10 !== 1 || i10 !== 1) do
            if (r10--, i10--, 0 > i10 || c9[r10] !== l9[i10]) {
              var u9 = `
` + c9[r10].replace(` at new `, ` at `);
              return e10.displayName && u9.includes(`<anonymous>`) && (u9 = u9.replace(`<anonymous>`, e10.displayName)), u9;
            }
          while (1 <= r10 && 0 <= i10);
          break;
        }
      }
    } finally {
      vt = false, Error.prepareStackTrace = n10;
    }
    return (n10 = e10 ? e10.displayName || e10.name : ``) ? _t(n10) : ``;
  }
  function bt(e10, t10) {
    switch (e10.tag) {
      case 26:
      case 27:
      case 5:
        return _t(e10.type);
      case 16:
        return _t(`Lazy`);
      case 13:
        return e10.child !== t10 && t10 !== null ? _t(`Suspense Fallback`) : _t(`Suspense`);
      case 19:
        return _t(`SuspenseList`);
      case 0:
      case 15:
        return yt(e10.type, false);
      case 11:
        return yt(e10.type.render, false);
      case 1:
        return yt(e10.type, true);
      case 31:
        return _t(`Activity`);
      case 30:
        return _t(`ViewTransition`);
      default:
        return ``;
    }
  }
  function xt(e10) {
    try {
      var t10 = ``, n10 = null;
      do
        t10 += bt(e10, n10), n10 = e10, e10 = e10.return;
      while (e10);
      return t10;
    } catch (e11) {
      return `
Error generating stack: ` + e11.message + `
` + e11.stack;
    }
  }
  var St = Object.prototype.hasOwnProperty, Ct = t2.unstable_scheduleCallback, wt = t2.unstable_cancelCallback, Tt = t2.unstable_shouldYield, Et = t2.unstable_requestPaint, en = t2.unstable_now, tn = t2.unstable_getCurrentPriorityLevel, nn = t2.unstable_ImmediatePriority, rn = t2.unstable_UserBlockingPriority, an = t2.unstable_NormalPriority, on = t2.unstable_LowPriority, sn = t2.unstable_IdlePriority, cn = t2.log, ln = t2.unstable_setDisableYieldValue, un = null, dn = null;
  function fn(e10) {
    if (typeof cn == `function` && ln(e10), dn && typeof dn.setStrictMode == `function`) try {
      dn.setStrictMode(un, e10);
    } catch {
    }
  }
  var pn = Math.clz32 ? Math.clz32 : function(e10) {
    return (e10 >>>= 0) == 0 ? 32 : 31 - (mn(e10) / hn | 0) | 0;
  }, mn = Math.log, hn = Math.LN2, gn = 256, _n = 262144, vn = 4194304;
  function yn(e10) {
    var t10 = e10 & 42;
    if (t10 !== 0) return t10;
    switch (e10 & -e10) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return e10 & -e10;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e10 & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e10 & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e10;
    }
  }
  function bn(e10, t10, n10) {
    var r10 = e10.pendingLanes;
    if (r10 === 0) return 0;
    var i10 = 0, a10 = e10.suspendedLanes, o9 = e10.pingedLanes;
    e10 = e10.warmLanes;
    var s9 = r10 & 134217727;
    return s9 === 0 ? (s9 = r10 & ~a10) === 0 ? o9 === 0 ? n10 || (n10 = r10 & ~e10) !== 0 && (i10 = yn(n10)) : i10 = yn(o9) : i10 = yn(s9) : (r10 = s9 & ~a10) === 0 ? (o9 &= s9) === 0 ? n10 || (n10 = s9 & ~e10) !== 0 && (i10 = yn(n10)) : i10 = yn(o9) : i10 = yn(r10), i10 === 0 ? 0 : t10 !== 0 && t10 !== i10 && (t10 & a10) === 0 && (a10 = i10 & -i10, n10 = t10 & -t10, a10 >= n10 || a10 === 32 && n10 & 4194048) ? t10 : i10;
  }
  function xn(e10, t10) {
    return (e10.pendingLanes & ~(e10.suspendedLanes & ~e10.pingedLanes) & t10) === 0;
  }
  function Sn(e10, t10) {
    t10 & 8 && (t10 |= t10 & 32);
    var n10 = e10.entangledLanes;
    if (n10 !== 0) for (e10 = e10.entanglements, n10 &= t10; 0 < n10; ) {
      var r10 = 31 - pn(n10), i10 = 1 << r10;
      t10 |= e10[r10], n10 &= ~i10;
    }
    return t10;
  }
  function Cn(e10, t10) {
    switch (e10) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t10 + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t10 + 5e3;
      default:
        return -1;
    }
  }
  function wn() {
    var e10 = vn;
    return !((vn <<= 1) & 62914560) && (vn = 4194304), e10;
  }
  function Tn(e10) {
    for (var t10 = [], n10 = 0; 31 > n10; n10++) t10.push(e10);
    return t10;
  }
  function En(e10, t10) {
    e10.pendingLanes |= t10, t10 !== 268435456 && (e10.suspendedLanes = 0, e10.pingedLanes = 0, e10.warmLanes = 0);
  }
  function er(e10, t10, n10, r10, i10, a10) {
    var o9 = e10.pendingLanes;
    e10.pendingLanes = n10, e10.suspendedLanes = 0, e10.pingedLanes = 0, e10.warmLanes = 0, e10.expiredLanes &= n10, e10.entangledLanes &= n10, e10.errorRecoveryDisabledLanes &= n10, e10.shellSuspendCounter = 0;
    var s9 = e10.entanglements, c9 = e10.expirationTimes, l9 = e10.hiddenUpdates;
    for (n10 = o9 & ~n10; 0 < n10; ) {
      var u9 = 31 - pn(n10), d9 = 1 << u9;
      s9[u9] = 0, c9[u9] = -1;
      var f9 = l9[u9];
      if (f9 !== null) for (l9[u9] = null, u9 = 0; u9 < f9.length; u9++) {
        var p9 = f9[u9];
        p9 !== null && (p9.lane &= -536870913);
      }
      n10 &= ~d9;
    }
    r10 !== 0 && tr(e10, r10, 0), a10 !== 0 && i10 === 0 && e10.tag !== 0 && (e10.suspendedLanes |= a10 & ~(o9 & ~t10));
  }
  function tr(e10, t10, n10) {
    e10.pendingLanes |= t10, e10.suspendedLanes &= ~t10;
    var r10 = 31 - pn(t10);
    e10.entangledLanes |= t10, e10.entanglements[r10] = e10.entanglements[r10] | 1073741824 | n10 & 261930;
  }
  function nr(e10, t10) {
    var n10 = e10.entangledLanes |= t10;
    for (e10 = e10.entanglements; n10; ) {
      var r10 = 31 - pn(n10), i10 = 1 << r10;
      i10 & t10 | e10[r10] & t10 && (e10[r10] |= t10), n10 &= ~i10;
    }
  }
  function rr(e10, t10) {
    var n10 = t10 & -t10;
    return ((n10 = n10 & 42 ? 1 : ir(n10)) & (e10.suspendedLanes | t10)) === 0 ? n10 : 0;
  }
  function ir(e10) {
    switch (e10) {
      case 2:
        e10 = 1;
        break;
      case 8:
        e10 = 4;
        break;
      case 32:
        e10 = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        e10 = 128;
        break;
      case 268435456:
        e10 = 134217728;
        break;
      default:
        e10 = 0;
    }
    return e10;
  }
  function ar(e10) {
    return e10 &= -e10, 2 < e10 ? 8 < e10 ? e10 & 134217727 ? 32 : 268435456 : 8 : 2;
  }
  function or() {
    var e10 = C.p;
    return e10 === 0 ? (e10 = window.event) === void 0 ? 32 : s7(e10.type) : e10;
  }
  function sr(e10, t10) {
    var n10 = C.p;
    try {
      return C.p = e10, t10();
    } finally {
      C.p = n10;
    }
  }
  var cr = Math.random().toString(36).slice(2), lr = `__reactFiber$` + cr, ur = `__reactProps$` + cr, dr = `__reactContainer$` + cr, fr = `__reactEvents$` + cr, pr = `__reactListeners$` + cr, mr = `__reactHandles$` + cr, hr = `__reactResources$` + cr, gr = `__reactMarker$` + cr, _r = `__reactLoad$` + cr;
  function vr(e10) {
    delete e10[lr], delete e10[ur], delete e10[pr], delete e10[mr];
  }
  function yr(e10) {
    var t10;
    if (t10 = e10[lr]) return t10;
    for (var n10 = e10.parentNode; n10; ) {
      if (t10 = n10[dr] || n10[lr]) {
        if (n10 = t10.alternate, t10.child !== null || n10 !== null && n10.child !== null) for (e10 = ox(e10); e10 !== null; ) {
          if (n10 = e10[lr]) return n10;
          e10 = ox(e10);
        }
        return t10;
      }
      e10 = n10, n10 = e10.parentNode;
    }
    return null;
  }
  function br(e10) {
    if (e10 = e10[lr] || e10[dr]) {
      var t10 = e10.tag;
      if (t10 === 5 || t10 === 6 || t10 === 13 || t10 === 31 || t10 === 26 || t10 === 27 || t10 === 3) return e10;
    }
    return null;
  }
  function xr(e10) {
    var t10 = e10.tag;
    if (t10 === 5 || t10 === 26 || t10 === 27 || t10 === 6) return e10.stateNode;
    throw Error(s2(33));
  }
  function Sr(e10) {
    var t10 = e10[hr];
    return t10 || (t10 = e10[hr] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() });
  }
  function T(e10) {
    e10[gr] = true;
  }
  function Cr(e10) {
    e10[_r] = void 0;
  }
  var wr = /* @__PURE__ */ new Set(), Tr = {};
  function Er(e10, t10) {
    ei(e10, t10), ei(e10 + `Capture`, t10);
  }
  function ei(e10, t10) {
    for (Tr[e10] = t10, e10 = 0; e10 < t10.length; e10++) wr.add(t10[e10]);
  }
  var ti = RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`), ni = {}, ri = {};
  function ii(e10) {
    return St.call(ri, e10) ? true : St.call(ni, e10) ? false : ti.test(e10) ? ri[e10] = true : (ni[e10] = true, false);
  }
  var E = false;
  function ai() {
    var e10 = E;
    return E = false, e10;
  }
  function oi(e10, t10, n10) {
    if (ii(t10)) {
      if (n10 === null) e10.removeAttribute(t10);
      else {
        switch (typeof n10) {
          case `undefined`:
          case `function`:
          case `symbol`:
            e10.removeAttribute(t10);
            return;
          case `boolean`:
            var r10 = t10.toLowerCase().slice(0, 5);
            if (r10 !== `data-` && r10 !== `aria-`) {
              e10.removeAttribute(t10);
              return;
            }
        }
        e10.setAttribute(t10, n10);
      }
    }
  }
  function si(e10, t10, n10) {
    if (n10 === null) e10.removeAttribute(t10);
    else {
      switch (typeof n10) {
        case `undefined`:
        case `function`:
        case `symbol`:
        case `boolean`:
          e10.removeAttribute(t10);
          return;
      }
      e10.setAttribute(t10, n10);
    }
  }
  function ci(e10, t10, n10, r10) {
    if (r10 === null) e10.removeAttribute(n10);
    else {
      switch (typeof r10) {
        case `undefined`:
        case `function`:
        case `symbol`:
        case `boolean`:
          e10.removeAttribute(n10);
          return;
      }
      e10.setAttributeNS(t10, n10, r10);
    }
  }
  function li(e10) {
    switch (typeof e10) {
      case `bigint`:
      case `boolean`:
      case `number`:
      case `string`:
      case `undefined`:
      case `object`:
        return e10;
      default:
        return ``;
    }
  }
  function ui(e10) {
    var t10 = e10.type;
    return (e10 = e10.nodeName) && e10.toLowerCase() === `input` && (t10 === `checkbox` || t10 === `radio`);
  }
  function di(e10, t10, n10) {
    var r10 = Object.getOwnPropertyDescriptor(e10.constructor.prototype, t10);
    if (!e10.hasOwnProperty(t10) && r10 !== void 0 && typeof r10.get == `function` && typeof r10.set == `function`) {
      var i10 = r10.get, a10 = r10.set;
      return Object.defineProperty(e10, t10, { configurable: true, get: function() {
        return i10.call(this);
      }, set: function(e11) {
        n10 = `` + e11, a10.call(this, e11);
      } }), Object.defineProperty(e10, t10, { enumerable: r10.enumerable }), { getValue: function() {
        return n10;
      }, setValue: function(e11) {
        n10 = `` + e11;
      }, stopTracking: function() {
        e10._valueTracker = null, delete e10[t10];
      } };
    }
  }
  function fi(e10) {
    if (!e10._valueTracker) {
      var t10 = ui(e10) ? `checked` : `value`;
      e10._valueTracker = di(e10, t10, `` + e10[t10]);
    }
  }
  function pi(e10) {
    if (!e10) return false;
    var t10 = e10._valueTracker;
    if (!t10) return true;
    var n10 = t10.getValue(), r10 = ``;
    return e10 && (r10 = ui(e10) ? e10.checked ? `true` : `false` : e10.value), (e10 = r10) !== n10 && (t10.setValue(e10), true);
  }
  var mi = /[\n"\\]/g;
  function hi(e10) {
    return e10.replace(mi, function(e11) {
      return `\\` + e11.charCodeAt(0).toString(16) + ` `;
    });
  }
  function gi(e10, t10, n10, r10, i10, a10, o9, s9) {
    e10.name = ``, o9 != null && typeof o9 != `function` && typeof o9 != `symbol` && typeof o9 != `boolean` ? e10.type = o9 : e10.removeAttribute(`type`), t10 == null ? o9 !== `submit` && o9 !== `reset` || e10.removeAttribute(`value`) : o9 === `number` ? (t10 === 0 && e10.value === `` || e10.value != t10) && (e10.value = `` + li(t10)) : e10.value !== `` + li(t10) && (e10.value = `` + li(t10)), t10 == null ? n10 == null ? r10 != null && e10.removeAttribute(`value`) : vi(e10, li(n10)) : o9 === `number` && e10.value == t10 ? vi(e10, li(e10.value)) : vi(e10, li(t10)), i10 == null && a10 != null && (e10.defaultChecked = !!a10), i10 != null && (e10.checked = i10 && typeof i10 != `function` && typeof i10 != `symbol`), s9 != null && typeof s9 != `function` && typeof s9 != `symbol` && typeof s9 != `boolean` ? e10.name = `` + li(s9) : e10.removeAttribute(`name`);
  }
  function _i(e10, t10, n10, r10, i10, a10, o9, s9) {
    if (a10 != null && typeof a10 != `function` && typeof a10 != `symbol` && typeof a10 != `boolean` && (e10.type = a10), t10 != null || n10 != null) {
      if (!(a10 !== `submit` && a10 !== `reset` || t10 != null)) {
        fi(e10);
        return;
      }
      n10 = n10 == null ? `` : `` + li(n10), t10 = t10 == null ? n10 : `` + li(t10), s9 || t10 === e10.value || (e10.value = t10), e10.defaultValue = t10;
    }
    r10 ?? (r10 = i10), r10 = typeof r10 != `function` && typeof r10 != `symbol` && !!r10, e10.checked = s9 ? e10.checked : !!r10, e10.defaultChecked = !!r10, o9 != null && typeof o9 != `function` && typeof o9 != `symbol` && typeof o9 != `boolean` && (e10.name = o9), fi(e10);
  }
  function vi(e10, t10) {
    e10.defaultValue !== `` + t10 && (e10.defaultValue = `` + t10);
  }
  function yi(e10, t10, n10, r10) {
    if (e10 = e10.options, t10) {
      t10 = {};
      for (var i10 = 0; i10 < n10.length; i10++) t10[`$` + n10[i10]] = true;
      for (n10 = 0; n10 < e10.length; n10++) i10 = t10.hasOwnProperty(`$` + e10[n10].value), e10[n10].selected !== i10 && (e10[n10].selected = i10), i10 && r10 && (e10[n10].defaultSelected = true);
    } else {
      for (n10 = `` + li(n10), t10 = null, i10 = 0; i10 < e10.length; i10++) {
        if (e10[i10].value === n10) {
          e10[i10].selected = true, r10 && (e10[i10].defaultSelected = true);
          return;
        }
        t10 !== null || e10[i10].disabled || (t10 = e10[i10]);
      }
      t10 !== null && (t10.selected = true);
    }
  }
  function bi(e10, t10, n10) {
    t10 != null && ((t10 = `` + li(t10)) !== e10.value && (e10.value = t10), n10 == null) ? e10.defaultValue !== t10 && (e10.defaultValue = t10) : e10.defaultValue = n10 == null ? `` : `` + li(n10);
  }
  function xi(e10, t10, n10, r10) {
    if (t10 == null) {
      if (r10 != null) {
        if (n10 != null) throw Error(s2(92));
        if (tt(r10)) {
          if (1 < r10.length) throw Error(s2(93));
          r10 = r10[0];
        }
        n10 = r10;
      }
      t10 = n10 ?? (n10 = ``);
    }
    n10 = li(t10), e10.defaultValue = n10, (r10 = e10.textContent) === n10 && r10 !== `` && r10 !== null && (e10.value = r10), fi(e10);
  }
  function Si(e10, t10) {
    if (t10) {
      var n10 = e10.firstChild;
      if (n10 && n10 === e10.lastChild && n10.nodeType === 3) {
        n10.nodeValue = t10;
        return;
      }
    }
    e10.textContent = t10;
  }
  var Ci = new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));
  function wi(e10, t10, n10) {
    var r10 = t10.indexOf(`--`) === 0;
    n10 == null || typeof n10 == `boolean` || n10 === `` ? r10 ? e10.setProperty(t10, ``) : t10 === `float` ? e10.cssFloat = `` : e10[t10] = `` : r10 ? e10.setProperty(t10, n10) : typeof n10 != `number` || n10 === 0 || Ci.has(t10) ? t10 === `float` ? e10.cssFloat = n10 : e10[t10] = (`` + n10).trim() : e10[t10] = n10 + `px`;
  }
  function Ti(e10, t10, n10) {
    if (t10 != null && typeof t10 != `object`) throw Error(s2(62));
    if (e10 = e10.style, n10 != null) {
      for (var r10 in n10) !n10.hasOwnProperty(r10) || t10 != null && t10.hasOwnProperty(r10) || (r10.indexOf(`--`) === 0 ? e10.setProperty(r10, ``) : r10 === `float` ? e10.cssFloat = `` : e10[r10] = ``, E = true);
      for (var i10 in t10) r10 = t10[i10], t10.hasOwnProperty(i10) && n10[i10] !== r10 && (wi(e10, i10, r10), E = true);
    } else for (var a10 in t10) t10.hasOwnProperty(a10) && wi(e10, a10, t10[a10]);
  }
  function Ei(e10) {
    if (e10.indexOf(`-`) === -1) return false;
    switch (e10) {
      case `annotation-xml`:
      case `color-profile`:
      case `font-face`:
      case `font-face-src`:
      case `font-face-uri`:
      case `font-face-format`:
      case `font-face-name`:
      case `missing-glyph`:
        return false;
      default:
        return true;
    }
  }
  var ea = /* @__PURE__ */ new Map([[`acceptCharset`, `accept-charset`], [`htmlFor`, `for`], [`httpEquiv`, `http-equiv`], [`crossOrigin`, `crossorigin`], [`accentHeight`, `accent-height`], [`alignmentBaseline`, `alignment-baseline`], [`arabicForm`, `arabic-form`], [`baselineShift`, `baseline-shift`], [`capHeight`, `cap-height`], [`clipPath`, `clip-path`], [`clipRule`, `clip-rule`], [`colorInterpolation`, `color-interpolation`], [`colorInterpolationFilters`, `color-interpolation-filters`], [`colorProfile`, `color-profile`], [`colorRendering`, `color-rendering`], [`dominantBaseline`, `dominant-baseline`], [`enableBackground`, `enable-background`], [`fillOpacity`, `fill-opacity`], [`fillRule`, `fill-rule`], [`floodColor`, `flood-color`], [`floodOpacity`, `flood-opacity`], [`fontFamily`, `font-family`], [`fontSize`, `font-size`], [`fontSizeAdjust`, `font-size-adjust`], [`fontStretch`, `font-stretch`], [`fontStyle`, `font-style`], [`fontVariant`, `font-variant`], [`fontWeight`, `font-weight`], [`glyphName`, `glyph-name`], [`glyphOrientationHorizontal`, `glyph-orientation-horizontal`], [`glyphOrientationVertical`, `glyph-orientation-vertical`], [`horizAdvX`, `horiz-adv-x`], [`horizOriginX`, `horiz-origin-x`], [`imageRendering`, `image-rendering`], [`letterSpacing`, `letter-spacing`], [`lightingColor`, `lighting-color`], [`markerEnd`, `marker-end`], [`markerMid`, `marker-mid`], [`markerStart`, `marker-start`], [`maskType`, `mask-type`], [`overlinePosition`, `overline-position`], [`overlineThickness`, `overline-thickness`], [`paintOrder`, `paint-order`], [`panose-1`, `panose-1`], [`pointerEvents`, `pointer-events`], [`renderingIntent`, `rendering-intent`], [`shapeRendering`, `shape-rendering`], [`stopColor`, `stop-color`], [`stopOpacity`, `stop-opacity`], [`strikethroughPosition`, `strikethrough-position`], [`strikethroughThickness`, `strikethrough-thickness`], [`strokeDasharray`, `stroke-dasharray`], [`strokeDashoffset`, `stroke-dashoffset`], [`strokeLinecap`, `stroke-linecap`], [`strokeLinejoin`, `stroke-linejoin`], [`strokeMiterlimit`, `stroke-miterlimit`], [`strokeOpacity`, `stroke-opacity`], [`strokeWidth`, `stroke-width`], [`textAnchor`, `text-anchor`], [`textDecoration`, `text-decoration`], [`textRendering`, `text-rendering`], [`transformOrigin`, `transform-origin`], [`underlinePosition`, `underline-position`], [`underlineThickness`, `underline-thickness`], [`unicodeBidi`, `unicode-bidi`], [`unicodeRange`, `unicode-range`], [`unitsPerEm`, `units-per-em`], [`vAlphabetic`, `v-alphabetic`], [`vHanging`, `v-hanging`], [`vIdeographic`, `v-ideographic`], [`vMathematical`, `v-mathematical`], [`vectorEffect`, `vector-effect`], [`vertAdvY`, `vert-adv-y`], [`vertOriginX`, `vert-origin-x`], [`vertOriginY`, `vert-origin-y`], [`wordSpacing`, `word-spacing`], [`writingMode`, `writing-mode`], [`xmlnsXlink`, `xmlns:xlink`], [`xHeight`, `x-height`]]), ta = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function na(e10) {
    return ta.test(`` + e10) ? `javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')` : e10;
  }
  function ra() {
  }
  var ia = null;
  function aa(e10) {
    return (e10 = e10.target || e10.srcElement || window).correspondingUseElement && (e10 = e10.correspondingUseElement), e10.nodeType === 3 ? e10.parentNode : e10;
  }
  var oa = null, sa = null;
  function ca(e10) {
    var t10 = br(e10);
    if (t10 && (e10 = t10.stateNode)) {
      var n10 = e10[ur] || null;
      switch (e10 = t10.stateNode, t10.type) {
        case `input`:
          if (gi(e10, n10.value, n10.defaultValue, n10.defaultValue, n10.checked, n10.defaultChecked, n10.type, n10.name), t10 = n10.name, n10.type === `radio` && t10 != null) {
            for (n10 = e10; n10.parentNode; ) n10 = n10.parentNode;
            for (n10 = n10.querySelectorAll(`input[name="` + hi(`` + t10) + `"][type="radio"]`), t10 = 0; t10 < n10.length; t10++) {
              var r10 = n10[t10];
              if (r10 !== e10 && r10.form === e10.form) {
                var i10 = r10[ur] || null;
                if (!i10) throw Error(s2(90));
                gi(r10, i10.value, i10.defaultValue, i10.defaultValue, i10.checked, i10.defaultChecked, i10.type, i10.name);
              }
            }
            for (t10 = 0; t10 < n10.length; t10++) (r10 = n10[t10]).form === e10.form && pi(r10);
          }
          break;
        case `textarea`:
          bi(e10, n10.value, n10.defaultValue);
          break;
        case `select`:
          (t10 = n10.value) != null && yi(e10, !!n10.multiple, t10, false);
      }
    }
  }
  var la = false;
  function ua(e10, t10, n10) {
    if (la) return e10(t10, n10);
    la = true;
    try {
      return e10(t10);
    } finally {
      if (la = false, (oa !== null || sa !== null) && (d4(), oa && (t10 = oa, e10 = sa, sa = oa = null, ca(t10), e10))) for (t10 = 0; t10 < e10.length; t10++) ca(e10[t10]);
    }
  }
  function da(e10, t10) {
    var n10 = e10.stateNode;
    if (n10 === null) return null;
    var r10 = n10[ur] || null;
    if (r10 === null) return null;
    switch (n10 = r10[t10], t10) {
      case `onClick`:
      case `onClickCapture`:
      case `onDoubleClick`:
      case `onDoubleClickCapture`:
      case `onMouseDown`:
      case `onMouseDownCapture`:
      case `onMouseMove`:
      case `onMouseMoveCapture`:
      case `onMouseUp`:
      case `onMouseUpCapture`:
      case `onMouseEnter`:
        (r10 = !r10.disabled) || (e10 = e10.type, r10 = e10 !== `button` && e10 !== `input` && e10 !== `select` && e10 !== `textarea`), e10 = !r10;
        break;
      default:
        e10 = false;
    }
    if (e10) return null;
    if (n10 && typeof n10 != `function`) throw Error(s2(231, t10, typeof n10));
    return n10;
  }
  var fa = typeof window < `u` && window.document !== void 0 && window.document.createElement !== void 0, pa = false;
  if (fa) try {
    var ma = {};
    Object.defineProperty(ma, "passive", { get: function() {
      pa = true;
    } }), window.addEventListener(`test`, ma, ma), window.removeEventListener(`test`, ma, ma);
  } catch {
    pa = false;
  }
  var ha = null, ga = null, _a = null;
  function va() {
    if (_a) return _a;
    var e10, t10 = ga, n10 = t10.length, r10, i10 = `value` in ha ? ha.value : ha.textContent, a10 = i10.length;
    for (e10 = 0; e10 < n10 && t10[e10] === i10[e10]; e10++) ;
    var o9 = n10 - e10;
    for (r10 = 1; r10 <= o9 && t10[n10 - r10] === i10[a10 - r10]; r10++) ;
    return _a = i10.slice(e10, 1 < r10 ? 1 - r10 : void 0);
  }
  function ya(e10) {
    var t10 = e10.keyCode;
    return `charCode` in e10 ? (e10 = e10.charCode) === 0 && t10 === 13 && (e10 = 13) : e10 = t10, e10 === 10 && (e10 = 13), 32 <= e10 || e10 === 13 ? e10 : 0;
  }
  function ba() {
    return true;
  }
  function xa() {
    return false;
  }
  function Sa(e10) {
    function t10(t11, n10, r10, i10, a10) {
      for (var o9 in this._reactName = t11, this._targetInst = r10, this.type = n10, this.nativeEvent = i10, this.target = a10, this.currentTarget = null, e10) e10.hasOwnProperty(o9) && (t11 = e10[o9], this[o9] = t11 ? t11(i10) : i10[o9]);
      return this.isDefaultPrevented = (i10.defaultPrevented == null ? false === i10.returnValue : i10.defaultPrevented) ? ba : xa, this.isPropagationStopped = xa, this;
    }
    return x(t10.prototype, { preventDefault: function() {
      this.defaultPrevented = true;
      var e11 = this.nativeEvent;
      e11 && (e11.preventDefault ? e11.preventDefault() : typeof e11.returnValue != `unknown` && (e11.returnValue = false), this.isDefaultPrevented = ba);
    }, stopPropagation: function() {
      var e11 = this.nativeEvent;
      e11 && (e11.stopPropagation ? e11.stopPropagation() : typeof e11.cancelBubble != `unknown` && (e11.cancelBubble = true), this.isPropagationStopped = ba);
    }, persist: function() {
    }, isPersistent: ba }), t10;
  }
  var Ca = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e10) {
    return e10.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, wa = Sa(Ca), Ta = x({}, Ca, { view: 0, detail: 0 }), Ea = Sa(Ta), eo, to, no, ro = x({}, Ta, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: ho, button: 0, buttons: 0, relatedTarget: function(e10) {
    return e10.relatedTarget === void 0 ? e10.fromElement === e10.srcElement ? e10.toElement : e10.fromElement : e10.relatedTarget;
  }, movementX: function(e10) {
    return `movementX` in e10 ? e10.movementX : (e10 !== no && (no && e10.type === `mousemove` ? (eo = e10.screenX - no.screenX, to = e10.screenY - no.screenY) : to = eo = 0, no = e10), eo);
  }, movementY: function(e10) {
    return `movementY` in e10 ? e10.movementY : to;
  } }), io = Sa(ro), ao = Sa(x({}, ro, { dataTransfer: 0 })), oo = Sa(x({}, Ta, { relatedTarget: 0 })), so = Sa(x({}, Ca, { animationName: 0, elapsedTime: 0, pseudoElement: 0 })), co = Sa(x({}, Ca, { clipboardData: function(e10) {
    return `clipboardData` in e10 ? e10.clipboardData : window.clipboardData;
  } })), lo = Sa(x({}, Ca, { data: 0 })), uo = { Esc: `Escape`, Spacebar: ` `, Left: `ArrowLeft`, Up: `ArrowUp`, Right: `ArrowRight`, Down: `ArrowDown`, Del: `Delete`, Win: `OS`, Menu: `ContextMenu`, Apps: `ContextMenu`, Scroll: `ScrollLock`, MozPrintableKey: `Unidentified` }, fo = { 8: `Backspace`, 9: `Tab`, 12: `Clear`, 13: `Enter`, 16: `Shift`, 17: `Control`, 18: `Alt`, 19: `Pause`, 20: `CapsLock`, 27: `Escape`, 32: ` `, 33: `PageUp`, 34: `PageDown`, 35: `End`, 36: `Home`, 37: `ArrowLeft`, 38: `ArrowUp`, 39: `ArrowRight`, 40: `ArrowDown`, 45: `Insert`, 46: `Delete`, 112: `F1`, 113: `F2`, 114: `F3`, 115: `F4`, 116: `F5`, 117: `F6`, 118: `F7`, 119: `F8`, 120: `F9`, 121: `F10`, 122: `F11`, 123: `F12`, 144: `NumLock`, 145: `ScrollLock`, 224: `Meta` }, po = { Alt: `altKey`, Control: `ctrlKey`, Meta: `metaKey`, Shift: `shiftKey` };
  function mo(e10) {
    var t10 = this.nativeEvent;
    return t10.getModifierState ? t10.getModifierState(e10) : (e10 = po[e10]) ? !!t10[e10] : false;
  }
  function ho() {
    return mo;
  }
  var go = Sa(x({}, Ta, { key: function(e10) {
    if (e10.key) {
      var t10 = uo[e10.key] || e10.key;
      if (t10 !== `Unidentified`) return t10;
    }
    return e10.type === `keypress` ? (e10 = ya(e10)) === 13 ? `Enter` : String.fromCharCode(e10) : e10.type === `keydown` || e10.type === `keyup` ? fo[e10.keyCode] || `Unidentified` : ``;
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: ho, charCode: function(e10) {
    return e10.type === `keypress` ? ya(e10) : 0;
  }, keyCode: function(e10) {
    return e10.type === `keydown` || e10.type === `keyup` ? e10.keyCode : 0;
  }, which: function(e10) {
    return e10.type === `keypress` ? ya(e10) : e10.type === `keydown` || e10.type === `keyup` ? e10.keyCode : 0;
  } })), _o = Sa(x({}, ro, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 })), vo = Sa(x({}, Ca, { submitter: 0 })), yo = Sa(x({}, Ta, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: ho })), bo = Sa(x({}, Ca, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 })), xo = Sa(x({}, ro, { deltaX: function(e10) {
    return `deltaX` in e10 ? e10.deltaX : `wheelDeltaX` in e10 ? -e10.wheelDeltaX : 0;
  }, deltaY: function(e10) {
    return `deltaY` in e10 ? e10.deltaY : `wheelDeltaY` in e10 ? -e10.wheelDeltaY : `wheelDelta` in e10 ? -e10.wheelDelta : 0;
  }, deltaZ: 0, deltaMode: 0 })), So = Sa(x({}, Ca, { newState: 0, oldState: 0, source: 0 })), Co = [9, 13, 27, 32], wo = fa && `CompositionEvent` in window, To = null;
  fa && `documentMode` in document && (To = document.documentMode);
  var Eo = fa && `TextEvent` in window && !To, es = fa && (!wo || To && 8 < To && 11 >= To), ts = ` `, ns = false;
  function rs(e10, t10) {
    switch (e10) {
      case `keyup`:
        return Co.indexOf(t10.keyCode) !== -1;
      case `keydown`:
        return t10.keyCode !== 229;
      case `keypress`:
      case `mousedown`:
      case `focusout`:
        return true;
      default:
        return false;
    }
  }
  function is(e10) {
    return typeof (e10 = e10.detail) == `object` && `data` in e10 ? e10.data : null;
  }
  var as = false;
  function os(e10, t10) {
    switch (e10) {
      case `compositionend`:
        return is(t10);
      case `keypress`:
        return t10.which === 32 ? (ns = true, ts) : null;
      case `textInput`:
        return (e10 = t10.data) === ts && ns ? null : e10;
      default:
        return null;
    }
  }
  function ss(e10, t10) {
    if (as) return e10 === `compositionend` || !wo && rs(e10, t10) ? (e10 = va(), _a = ga = ha = null, as = false, e10) : null;
    switch (e10) {
      case `paste`:
        return null;
      case `keypress`:
        if (!(t10.ctrlKey || t10.altKey || t10.metaKey) || t10.ctrlKey && t10.altKey) {
          if (t10.char && 1 < t10.char.length) return t10.char;
          if (t10.which) return String.fromCharCode(t10.which);
        }
        return null;
      case `compositionend`:
        return es && t10.locale !== `ko` ? null : t10.data;
      default:
        return null;
    }
  }
  var cs = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
  function ls(e10) {
    var t10 = e10 && e10.nodeName && e10.nodeName.toLowerCase();
    return t10 === `input` ? !!cs[e10.type] : t10 === `textarea`;
  }
  function us(e10, t10, n10, r10) {
    oa ? sa ? sa.push(r10) : sa = [r10] : oa = r10, t10 = _6(t10, `onChange`), 0 < t10.length && (n10 = new wa(`onChange`, `change`, null, n10, r10), e10.push({ event: n10, listeners: t10 }));
  }
  var ds = null, fs = null;
  function ps(e10) {
    u6(e10, 0);
  }
  function ms(e10) {
    if (pi(xr(e10))) return e10;
  }
  function hs(e10, t10) {
    if (e10 === `change`) return t10;
  }
  var gs = false;
  if (fa) {
    var _s;
    if (fa) {
      var vs = `oninput` in document;
      if (!vs) {
        var ys = document.createElement(`div`);
        ys.setAttribute(`oninput`, `return;`), vs = typeof ys.oninput == `function`;
      }
      _s = vs;
    } else _s = false;
    gs = _s && (!document.documentMode || 9 < document.documentMode);
  }
  function bs() {
    ds && (ds.detachEvent(`onpropertychange`, xs), fs = ds = null);
  }
  function xs(e10) {
    if (e10.propertyName === `value` && ms(fs)) {
      var t10 = [];
      us(t10, fs, e10, aa(e10)), ua(ps, t10);
    }
  }
  function Ss(e10, t10, n10) {
    e10 === `focusin` ? (bs(), ds = t10, fs = n10, ds.attachEvent(`onpropertychange`, xs)) : e10 === `focusout` && bs();
  }
  function Cs(e10) {
    if (e10 === `selectionchange` || e10 === `keyup` || e10 === `keydown`) return ms(fs);
  }
  function ws(e10, t10) {
    if (e10 === `click`) return ms(t10);
  }
  function Ts(e10, t10) {
    if (e10 === `input` || e10 === `change`) return ms(t10);
  }
  var Es = typeof Object.is == `function` ? Object.is : function(e10, t10) {
    return e10 === t10 && (e10 !== 0 || 1 / e10 == 1 / t10) || e10 !== e10 && t10 !== t10;
  };
  function ec(e10, t10) {
    if (Es(e10, t10)) return true;
    if (typeof e10 != `object` || !e10 || typeof t10 != `object` || !t10) return false;
    var n10 = Object.keys(e10), r10 = Object.keys(t10);
    if (n10.length !== r10.length) return false;
    for (r10 = 0; r10 < n10.length; r10++) {
      var i10 = n10[r10];
      if (!St.call(t10, i10) || !Es(e10[i10], t10[i10])) return false;
    }
    return true;
  }
  function tc(e10) {
    if ((e10 || (e10 = typeof document < `u` ? document : void 0)) === void 0) return null;
    try {
      return e10.activeElement || e10.body;
    } catch {
      return e10.body;
    }
  }
  function nc(e10) {
    for (; e10 && e10.firstChild; ) e10 = e10.firstChild;
    return e10;
  }
  function rc(e10, t10) {
    var n10 = nc(e10);
    e10 = 0;
    for (var r10; n10; ) {
      if (n10.nodeType === 3) {
        if (r10 = e10 + n10.textContent.length, e10 <= t10 && r10 >= t10) return { node: n10, offset: t10 - e10 };
        e10 = r10;
      }
      e: {
        for (; n10; ) {
          if (n10.nextSibling) {
            n10 = n10.nextSibling;
            break e;
          }
          n10 = n10.parentNode;
        }
        n10 = void 0;
      }
      n10 = nc(n10);
    }
  }
  function ic(e10, t10) {
    return e10 && t10 ? e10 === t10 ? true : e10 && e10.nodeType === 3 ? false : t10 && t10.nodeType === 3 ? ic(e10, t10.parentNode) : `contains` in e10 ? e10.contains(t10) : e10.compareDocumentPosition ? !!(e10.compareDocumentPosition(t10) & 16) : false : false;
  }
  function ac(e10) {
    e10 = e10 != null && e10.ownerDocument != null && e10.ownerDocument.defaultView != null ? e10.ownerDocument.defaultView : window;
    for (var t10 = tc(e10.document); t10 instanceof e10.HTMLIFrameElement; ) {
      try {
        var n10 = typeof t10.contentWindow.location.href == `string`;
      } catch {
        n10 = false;
      }
      if (n10) e10 = t10.contentWindow;
      else break;
      t10 = tc(e10.document);
    }
    return t10;
  }
  function oc(e10) {
    var t10 = e10 && e10.nodeName && e10.nodeName.toLowerCase();
    return t10 && (t10 === `input` && (e10.type === `text` || e10.type === `search` || e10.type === `tel` || e10.type === `url` || e10.type === `password`) || t10 === `textarea` || e10.contentEditable === `true`);
  }
  var sc = fa && `documentMode` in document && 11 >= document.documentMode, cc = null, lc = null, uc = null, dc = false;
  function fc(e10, t10, n10) {
    var r10 = n10.window === n10 ? n10.document : n10.nodeType === 9 ? n10 : n10.ownerDocument;
    dc || cc == null || cc !== tc(r10) || (r10 = cc, `selectionStart` in r10 && oc(r10) ? r10 = { start: r10.selectionStart, end: r10.selectionEnd } : (r10 = (r10.ownerDocument && r10.ownerDocument.defaultView || window).getSelection(), r10 = { anchorNode: r10.anchorNode, anchorOffset: r10.anchorOffset, focusNode: r10.focusNode, focusOffset: r10.focusOffset }), uc && ec(uc, r10) || (uc = r10, r10 = _6(lc, `onSelect`), 0 < r10.length && (t10 = new wa(`onSelect`, `select`, null, t10, n10), e10.push({ event: t10, listeners: r10 }), t10.target = cc)));
  }
  function pc(e10, t10) {
    var n10 = {};
    return n10[e10.toLowerCase()] = t10.toLowerCase(), n10[`Webkit` + e10] = `webkit` + t10, n10[`Moz` + e10] = `moz` + t10, n10;
  }
  var mc = { animationend: pc(`Animation`, `AnimationEnd`), animationiteration: pc(`Animation`, `AnimationIteration`), animationstart: pc(`Animation`, `AnimationStart`), transitionrun: pc(`Transition`, `TransitionRun`), transitionstart: pc(`Transition`, `TransitionStart`), transitioncancel: pc(`Transition`, `TransitionCancel`), transitionend: pc(`Transition`, `TransitionEnd`) }, hc = {}, gc = {};
  fa && (gc = document.createElement(`div`).style, `AnimationEvent` in window || (delete mc.animationend.animation, delete mc.animationiteration.animation, delete mc.animationstart.animation), `TransitionEvent` in window || delete mc.transitionend.transition);
  function _c(e10) {
    if (hc[e10]) return hc[e10];
    if (!mc[e10]) return e10;
    var t10 = mc[e10], n10;
    for (n10 in t10) if (t10.hasOwnProperty(n10) && n10 in gc) return hc[e10] = t10[n10];
    return e10;
  }
  var vc = _c(`animationend`), yc = _c(`animationiteration`), bc = _c(`animationstart`), xc = _c(`transitionrun`), Sc = _c(`transitionstart`), Cc = _c(`transitioncancel`), wc = _c(`transitionend`), Tc = /* @__PURE__ */ new Map(), Ec = `abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);
  Ec.push(`scrollEnd`);
  function el(e10, t10) {
    Tc.set(e10, t10), Er(t10, [e10]);
  }
  var tl = 0;
  function nl(e10, t10) {
    if (e10.name != null && e10.name !== `auto`) return e10.name;
    if (t10.autoName !== null) return t10.autoName;
    e10 = y2.identifierPrefix;
    var n10 = tl++;
    return e10 = `_` + e10 + `t_` + n10.toString(32) + `_`, t10.autoName = e10;
  }
  function rl(e10) {
    if (e10 == null || typeof e10 == `string`) return e10;
    var t10 = null, n10 = e4;
    if (n10 !== null) for (var r10 = 0; r10 < n10.length; r10++) {
      var i10 = e10[n10[r10]];
      if (i10 != null) {
        if (i10 === `none`) return `none`;
        t10 = t10 == null ? i10 : t10 + (` ` + i10);
      }
    }
    return t10 ?? e10.default;
  }
  function il(e10, t10) {
    return e10 = rl(e10), (t10 = rl(t10)) == null ? e10 === `auto` ? null : e10 : t10 === `auto` ? null : t10;
  }
  var al = typeof reportError == `function` ? reportError : function(e10) {
    if (typeof window == `object` && typeof window.ErrorEvent == `function`) {
      var t10 = new window.ErrorEvent(`error`, { bubbles: true, cancelable: true, message: typeof e10 == `object` && e10 && typeof e10.message == `string` ? String(e10.message) : String(e10), error: e10 });
      if (!window.dispatchEvent(t10)) return;
    } else if (typeof process == `object` && typeof process.emit == `function`) {
      process.emit(`uncaughtException`, e10);
      return;
    }
    console.error(e10);
  }, ol = [], sl = 0, cl = 0;
  function ll() {
    for (var e10 = sl, t10 = cl = sl = 0; t10 < e10; ) {
      var n10 = ol[t10];
      ol[t10++] = null;
      var r10 = ol[t10];
      ol[t10++] = null;
      var i10 = ol[t10];
      ol[t10++] = null;
      var a10 = ol[t10];
      if (ol[t10++] = null, r10 !== null && i10 !== null) {
        var o9 = r10.pending;
        o9 === null ? i10.next = i10 : (i10.next = o9.next, o9.next = i10), r10.pending = i10;
      }
      a10 !== 0 && pl(n10, i10, a10);
    }
  }
  function ul(e10, t10, n10, r10) {
    ol[sl++] = e10, ol[sl++] = t10, ol[sl++] = n10, ol[sl++] = r10, cl |= r10, e10.lanes |= r10, (e10 = e10.alternate) !== null && (e10.lanes |= r10);
  }
  function dl(e10, t10, n10, r10) {
    return ul(e10, t10, n10, r10), ml(e10);
  }
  function fl(e10, t10) {
    return ul(e10, null, null, t10), ml(e10);
  }
  function pl(e10, t10, n10) {
    e10.lanes |= n10;
    var r10 = e10.alternate;
    r10 !== null && (r10.lanes |= n10);
    for (var i10 = false, a10 = e10.return; a10 !== null; ) a10.childLanes |= n10, (r10 = a10.alternate) !== null && (r10.childLanes |= n10), a10.tag === 22 && ((e10 = a10.stateNode) === null || e10._visibility & 1 || (i10 = true)), e10 = a10, a10 = a10.return;
    return e10.tag === 3 ? (a10 = e10.stateNode, i10 && t10 !== null && (i10 = 31 - pn(n10), e10 = a10.hiddenUpdates, (r10 = e10[i10]) === null ? e10[i10] = [t10] : r10.push(t10), t10.lane = n10 | 536870912), a10) : null;
  }
  function ml(e10) {
    if (50 < t4) throw t4 = 0, n4 = null, Error(s2(185));
    for (var t10 = e10.return; t10 !== null; ) e10 = t10, t10 = e10.return;
    return e10.tag === 3 ? e10.stateNode : null;
  }
  var hl = {};
  function gl(e10, t10, n10, r10) {
    this.tag = e10, this.key = n10, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t10, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r10, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function _l(e10, t10, n10, r10) {
    return new gl(e10, t10, n10, r10);
  }
  function vl(e10) {
    return !(!(e10 = e10.prototype) || !e10.isReactComponent);
  }
  function yl(e10, t10) {
    var n10 = e10.alternate;
    return n10 === null ? (n10 = _l(e10.tag, t10, e10.key, e10.mode), n10.elementType = e10.elementType, n10.type = e10.type, n10.stateNode = e10.stateNode, n10.alternate = e10, e10.alternate = n10) : (n10.pendingProps = t10, n10.type = e10.type, n10.flags = 0, n10.subtreeFlags = 0, n10.deletions = null), n10.flags = e10.flags & 1206910976, n10.childLanes = e10.childLanes, n10.lanes = e10.lanes, n10.child = e10.child, n10.memoizedProps = e10.memoizedProps, n10.memoizedState = e10.memoizedState, n10.updateQueue = e10.updateQueue, t10 = e10.dependencies, n10.dependencies = t10 === null ? null : { lanes: t10.lanes, firstContext: t10.firstContext }, n10.sibling = e10.sibling, n10.index = e10.index, n10.ref = e10.ref, n10.refCleanup = e10.refCleanup, n10;
  }
  function bl(e10, t10) {
    e10.flags &= 1206910978;
    var n10 = e10.alternate;
    return n10 === null ? (e10.childLanes = 0, e10.lanes = t10, e10.child = null, e10.subtreeFlags = 0, e10.memoizedProps = null, e10.memoizedState = null, e10.updateQueue = null, e10.dependencies = null, e10.stateNode = null) : (e10.childLanes = n10.childLanes, e10.lanes = n10.lanes, e10.child = n10.child, e10.subtreeFlags = 0, e10.deletions = null, e10.memoizedProps = n10.memoizedProps, e10.memoizedState = n10.memoizedState, e10.updateQueue = n10.updateQueue, e10.type = n10.type, t10 = n10.dependencies, e10.dependencies = t10 === null ? null : { lanes: t10.lanes, firstContext: t10.firstContext }), e10;
  }
  function xl(e10, t10, n10, r10, i10, a10) {
    var o9 = 0;
    if (typeof (r10 = e10) == `function`) vl(r10) && (o9 = 1);
    else if (typeof r10 == `string`) o9 = i5(e10, n10, st.current) ? 26 : e10 === `html` || e10 === `head` || e10 === `body` ? 27 : 5;
    else e: switch (r10) {
      case ye:
        return e10 = _l(31, n10, t10, i10), e10.elementType = ye, e10.lanes = a10, e10;
      case le:
        return Sl(n10.children, i10, a10, t10);
      case ue:
        o9 = 8, i10 |= 24;
        break;
      case de:
        return e10 = _l(12, n10, t10, i10 | 2), e10.elementType = de, e10.lanes = a10, e10;
      case he:
        return e10 = _l(13, n10, t10, i10), e10.elementType = he, e10.lanes = a10, e10;
      case ge:
        return e10 = _l(19, n10, t10, i10), e10.elementType = ge, e10.lanes = a10, e10;
      case be:
      case Se:
        return e10 = i10 | 32, e10 = _l(30, n10, t10, e10), e10.elementType = Se, e10.lanes = a10, e10.stateNode = { autoName: null, paired: null, clones: null, ref: null }, e10;
      default:
        if (typeof r10 == `object` && r10) switch (r10.$$typeof) {
          case pe:
            o9 = 10;
            break e;
          case fe:
            o9 = 9;
            break e;
          case me:
            o9 = 11;
            break e;
          case _e:
            o9 = 14;
            break e;
          case ve:
            o9 = 16, r10 = null;
            break e;
        }
        o9 = 29, n10 = Error(s2(130, e10 === null ? `null` : typeof e10, ``)), r10 = null;
    }
    return t10 = _l(o9, n10, t10, i10), t10.elementType = e10, t10.type = r10, t10.lanes = a10, t10;
  }
  function Sl(e10, t10, n10, r10) {
    return e10 = _l(7, e10, r10, t10), e10.lanes = n10, e10;
  }
  function Cl(e10, t10, n10) {
    return e10 = _l(6, e10, null, t10), e10.lanes = n10, e10;
  }
  function wl(e10) {
    var t10 = _l(18, null, null, 0);
    return t10.stateNode = e10, t10;
  }
  function Tl(e10, t10, n10) {
    return t10 = _l(4, e10.children === null ? [] : e10.children, e10.key, t10), t10.lanes = n10, t10.stateNode = { containerInfo: e10.containerInfo, pendingChildren: null, implementation: e10.implementation }, t10;
  }
  var El = /* @__PURE__ */ new WeakMap();
  function eu(e10, t10) {
    if (typeof e10 == `object` && e10) {
      var n10 = El.get(e10);
      return n10 === void 0 ? (t10 = { value: e10, source: t10, stack: xt(t10) }, El.set(e10, t10), t10) : n10;
    }
    return { value: e10, source: t10, stack: xt(t10) };
  }
  var tu = [], nu = 0, ru = null, iu = 0, au = [], ou = 0, su = null, cu = 1, lu = ``;
  function uu(e10, t10) {
    tu[nu++] = iu, tu[nu++] = ru, ru = e10, iu = t10;
  }
  function du(e10, t10, n10) {
    au[ou++] = cu, au[ou++] = lu, au[ou++] = su, su = e10;
    var r10 = cu;
    e10 = lu;
    var i10 = 32 - pn(r10) - 1;
    r10 &= ~(1 << i10), n10 += 1;
    var a10 = 32 - pn(t10) + i10;
    if (30 < a10) {
      var o9 = i10 - i10 % 5;
      a10 = (r10 & (1 << o9) - 1).toString(32), r10 >>= o9, i10 -= o9, cu = 1 << 32 - pn(t10) + i10 | n10 << i10 | r10, lu = a10 + e10;
    } else cu = 1 << a10 | n10 << i10 | r10, lu = e10;
  }
  function fu(e10) {
    e10.return !== null && (uu(e10, 1), du(e10, 1, 0));
  }
  function pu(e10) {
    for (; e10 === ru; ) ru = tu[--nu], tu[nu] = null, iu = tu[--nu], tu[nu] = null;
    for (; e10 === su; ) su = au[--ou], au[ou] = null, lu = au[--ou], au[ou] = null, cu = au[--ou], au[ou] = null;
  }
  function mu(e10, t10) {
    au[ou++] = cu, au[ou++] = lu, au[ou++] = su, cu = t10.id, lu = t10.overflow, su = e10;
  }
  var D = null, O = null, k = false, hu = null, gu = false, _u = Error(s2(519));
  function vu(e10) {
    throw wu(eu(Error(s2(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? `text` : `HTML`, ``)), e10)), _u;
  }
  function yu(e10) {
    var t10 = e10.stateNode, n10 = e10.type, r10 = e10.memoizedProps;
    switch (t10[lr] = e10, t10[ur] = r10, n10) {
      case `dialog`:
        Z(`cancel`, t10), Z(`close`, t10);
        break;
      case `iframe`:
      case `object`:
      case `embed`:
        Z(`load`, t10);
        break;
      case `video`:
      case `audio`:
        for (n10 = 0; n10 < c6.length; n10++) Z(c6[n10], t10);
        break;
      case `source`:
        Z(`error`, t10);
        break;
      case `img`:
      case `image`:
      case `link`:
        Z(`error`, t10), Z(`load`, t10);
        break;
      case `details`:
        Z(`toggle`, t10);
        break;
      case `input`:
        Z(`invalid`, t10), _i(t10, r10.value, r10.defaultValue, r10.checked, r10.defaultChecked, r10.type, r10.name, true);
        break;
      case `select`:
        Z(`invalid`, t10);
        break;
      case `textarea`:
        Z(`invalid`, t10), xi(t10, r10.value, r10.defaultValue, r10.children);
    }
    typeof (n10 = r10.children) != `string` && typeof n10 != `number` && typeof n10 != `bigint` || t10.textContent === `` + n10 || true === r10.suppressHydrationWarning || C6(t10.textContent, n10) ? (r10.popover != null && (Z(`beforetoggle`, t10), Z(`toggle`, t10)), r10.onScroll != null && Z(`scroll`, t10), r10.onScrollEnd != null && Z(`scrollend`, t10), r10.onClick != null && (t10.onclick = ra), t10 = true) : t10 = false, t10 || vu(e10, true);
  }
  function bu(e10) {
    for (D = e10.return; D; ) switch (D.tag) {
      case 5:
      case 31:
      case 13:
        gu = false;
        return;
      case 27:
      case 3:
        gu = true;
        return;
      default:
        D = D.return;
    }
  }
  function xu(e10) {
    if (e10 !== D) return false;
    if (!k) return bu(e10), k = true, false;
    var t10 = e10.tag, n10;
    if ((n10 = t10 !== 3 && t10 !== 27) && ((n10 = t10 === 5) && (n10 = e10.type, n10 = n10 === `form` || n10 === `button` || cb(e10.type, e10.memoizedProps)), n10 = !n10), n10 && O && vu(e10), bu(e10), t10 === 13) {
      if (e10 = e10.memoizedState, !(e10 = e10 === null ? null : e10.dehydrated)) throw Error(s2(317));
      O = ax(e10);
    } else if (t10 === 31) {
      if (e10 = e10.memoizedState, !(e10 = e10 === null ? null : e10.dehydrated)) throw Error(s2(317));
      O = ax(e10);
    } else t10 === 27 ? (t10 = O, gb(e10.type) ? (e10 = ix, ix = null, O = e10) : O = t10) : O = D ? rx(e10.stateNode.nextSibling) : null;
    return true;
  }
  function Su() {
    O = D = null, k = false;
  }
  function Cu() {
    var e10 = hu;
    return e10 !== null && (f22 === null ? f22 = e10 : f22.push.apply(f22, e10), hu = null), e10;
  }
  function wu(e10) {
    hu === null ? hu = [e10] : hu.push(e10);
  }
  var Tu = at(null), Eu = null, ed = null;
  function td(e10, t10, n10) {
    w(Tu, t10._currentValue), t10._currentValue = n10;
  }
  function nd(e10) {
    e10._currentValue = Tu.current, ot(Tu);
  }
  function rd(e10, t10, n10) {
    for (; e10 !== null; ) {
      var r10 = e10.alternate;
      if ((e10.childLanes & t10) === t10 ? r10 !== null && (r10.childLanes & t10) !== t10 && (r10.childLanes |= t10) : (e10.childLanes |= t10, r10 !== null && (r10.childLanes |= t10)), e10 === n10) break;
      e10 = e10.return;
    }
  }
  function id(e10, t10, n10, r10) {
    var i10 = e10.child;
    for (i10 !== null && (i10.return = e10); i10 !== null; ) {
      var a10 = i10.dependencies;
      if (a10 !== null) {
        var o9 = i10.child;
        a10 = a10.firstContext;
        e: for (; a10 !== null; ) {
          var c9 = a10;
          a10 = i10;
          for (var l9 = 0; l9 < t10.length; l9++) if (c9.context === t10[l9]) {
            a10.lanes |= n10, (c9 = a10.alternate) !== null && (c9.lanes |= n10), rd(a10.return, n10, e10), r10 || (o9 = null);
            break e;
          }
          a10 = c9.next;
        }
      } else if (i10.tag === 18) {
        if ((o9 = i10.return) === null) throw Error(s2(341));
        o9.lanes |= n10, (a10 = o9.alternate) !== null && (a10.lanes |= n10), rd(o9, n10, e10), o9 = null;
      } else i10.tag === 13 && i10.memoizedState !== null && i10.memoizedState.dehydrated === null ? (i10.lanes |= n10, (o9 = i10.alternate) !== null && (o9.lanes |= n10), rd(i10.return, n10, e10), o9 = i10.child, o9 = o9 === null ? null : o9.sibling) : o9 = i10.child;
      if (o9 !== null) o9.return = i10;
      else for (o9 = i10; o9 !== null; ) {
        if (o9 === e10) {
          o9 = null;
          break;
        }
        if ((i10 = o9.sibling) !== null) {
          i10.return = o9.return, o9 = i10;
          break;
        }
        o9 = o9.return;
      }
      i10 = o9;
    }
  }
  function ad(e10, t10, n10, r10) {
    e10 = null;
    for (var i10 = t10, a10 = false; i10 !== null; ) {
      if (!a10) {
        if (i10.flags & 524288) a10 = true;
        else if (i10.flags & 262144) break;
      }
      if (i10.tag === 10) {
        var o9 = i10.alternate;
        if (o9 === null) throw Error(s2(387));
        if ((o9 = o9.memoizedProps) !== null) {
          var c9 = i10.type;
          Es(i10.pendingProps.value, o9.value) || (e10 === null ? e10 = [c9] : e10.push(c9));
        }
      } else if (i10 === ut.current) {
        if ((o9 = i10.alternate) === null) throw Error(s2(387));
        o9.memoizedState.memoizedState !== i10.memoizedState.memoizedState && (e10 === null ? e10 = [v5] : e10.push(v5));
      }
      i10 = i10.return;
    }
    return e10 !== null && id(t10, e10, n10, r10), t10.flags |= 262144, e10 !== null;
  }
  function od(e10) {
    for (e10 = e10.firstContext; e10 !== null; ) {
      if (!Es(e10.context._currentValue, e10.memoizedValue)) return true;
      e10 = e10.next;
    }
    return false;
  }
  function sd(e10) {
    Eu = e10, ed = null, (e10 = e10.dependencies) !== null && (e10.firstContext = null);
  }
  function cd(e10) {
    return ud(Eu, e10);
  }
  function ld(e10, t10) {
    return Eu === null && sd(e10), ud(e10, t10);
  }
  function ud(e10, t10) {
    var n10 = t10._currentValue;
    if (t10 = { context: t10, memoizedValue: n10, next: null }, ed === null) {
      if (e10 === null) throw Error(s2(308));
      ed = t10, e10.dependencies = { lanes: 0, firstContext: t10 }, e10.flags |= 524288;
    } else ed = ed.next = t10;
    return n10;
  }
  var dd = typeof AbortController < `u` ? AbortController : function() {
    var e10 = [], t10 = this.signal = { aborted: false, addEventListener: function(t11, n10) {
      e10.push(n10);
    } };
    this.abort = function() {
      t10.aborted = true, e10.forEach(function(e11) {
        return e11();
      });
    };
  }, fd = t2.unstable_scheduleCallback, pd = t2.unstable_NormalPriority, A = { $$typeof: pe, Consumer: null, Provider: null, _currentValue: null, _currentValue2: null, _threadCount: 0 };
  function md() {
    return { controller: new dd(), data: /* @__PURE__ */ new Map(), refCount: 0 };
  }
  function hd(e10) {
    e10.refCount--, e10.refCount === 0 && fd(pd, function() {
      e10.controller.abort();
    });
  }
  function gd(e10, t10) {
    if (e10.pendingLanes & 4194048) {
      var n10 = e10.transitionTypes;
      for (n10 === null && (n10 = e10.transitionTypes = []), e10 = 0; e10 < t10.length; e10++) {
        var r10 = t10[e10];
        n10.indexOf(r10) === -1 && n10.push(r10);
      }
    }
  }
  var _d = null, vd = null, yd = 0, bd = 0, xd = null;
  function Sd(e10, t10) {
    if (vd === null) {
      var n10 = vd = [];
      yd = 0, bd = r6(), xd = { status: `pending`, value: void 0, then: function(e11) {
        n10.push(e11);
      } };
    }
    return yd++, t10.then(Cd, Cd), t10;
  }
  function Cd() {
    if (--yd === 0 && (_d = null, vd !== null)) {
      xd !== null && (xd.status = `fulfilled`);
      var e10 = vd;
      vd = null, bd = 0, xd = null;
      for (var t10 = 0; t10 < e10.length; t10++) (0, e10[t10])();
    }
  }
  function wd(e10, t10) {
    var n10 = [], r10 = { status: `pending`, value: null, reason: null, then: function(e11) {
      n10.push(e11);
    } };
    return e10.then(function() {
      r10.status = `fulfilled`, r10.value = t10;
      for (var e11 = 0; e11 < n10.length; e11++) (0, n10[e11])(t10);
    }, function(e11) {
      for (r10.status = `rejected`, r10.reason = e11, e11 = 0; e11 < n10.length; e11++) (0, n10[e11])(void 0);
    }), r10;
  }
  var Td = S.S;
  S.S = function(e10, t10) {
    if (h2 = en(), typeof t10 == `object` && t10 && typeof t10.then == `function` && Sd(e10, t10), _d !== null) for (var n10 = _3; n10 !== null; ) gd(n10, _d), n10 = n10.next;
    if ((n10 = e10.types) !== null) {
      for (var r10 = _3; r10 !== null; ) gd(r10, n10), r10 = r10.next;
      if (bd !== 0) {
        (r10 = _d) === null && (r10 = _d = []);
        for (var i10 = 0; i10 < n10.length; i10++) {
          var a10 = n10[i10];
          r10.indexOf(a10) === -1 && r10.push(a10);
        }
      }
    }
    Td !== null && Td(e10, t10);
  };
  var Ed = at(null);
  function ef() {
    var e10 = Ed.current;
    return e10 === null ? W.pooledCache : e10;
  }
  function tf(e10, t10) {
    t10 === null ? w(Ed, Ed.current) : w(Ed, t10.pool);
  }
  function nf() {
    var e10 = ef();
    return e10 === null ? null : { parent: A._currentValue, pool: e10 };
  }
  var rf = Error(s2(460)), af = Error(s2(474)), of = Error(s2(542)), sf = { then: function() {
  } };
  function cf(e10) {
    return (e10 = e10.status) === `fulfilled` || e10 === `rejected`;
  }
  function lf(e10, t10, n10) {
    switch ((n10 = e10[n10]) === void 0 ? e10.push(t10) : n10 !== t10 && (t10.then(ra, ra), t10 = n10), t10.status) {
      case `fulfilled`:
        return t10.value;
      case `rejected`:
        throw e10 = t10.reason, pf(e10), e10 === void 0 && !(`reason` in t10) ? Error(s2(600)) : e10;
      default:
        if (typeof t10.status == `string`) t10.then(ra, ra);
        else {
          if ((e10 = W) !== null && 100 < e10.shellSuspendCounter) throw Error(s2(482));
          e10 = t10, e10.status = `pending`, e10.then(function(e11) {
            if (t10.status === `pending`) {
              var n11 = t10;
              n11.status = `fulfilled`, n11.value = e11;
            }
          }, function(e11) {
            if (t10.status === `pending`) {
              var n11 = t10;
              n11.status = `rejected`, n11.reason = e11;
            }
          });
        }
        switch (t10.status) {
          case `fulfilled`:
            return t10.value;
          case `rejected`:
            throw e10 = t10.reason, pf(e10), e10;
        }
        throw df = t10, rf;
    }
  }
  function uf(e10) {
    try {
      return (0, e10._init)(e10._payload);
    } catch (e11) {
      throw typeof e11 == `object` && e11 && typeof e11.then == `function` ? (df = e11, rf) : e11;
    }
  }
  var df = null;
  function ff() {
    if (df === null) throw Error(s2(459));
    var e10 = df;
    return df = null, e10;
  }
  function pf(e10) {
    if (e10 === rf || e10 === of) throw Error(s2(483));
  }
  var mf = null, hf = 0;
  function gf(e10) {
    var t10 = hf;
    return hf += 1, mf === null && (mf = []), lf(mf, e10, t10);
  }
  function _f(e10, t10) {
    t10 = t10.props.ref, e10.ref = t10 === void 0 ? null : t10;
  }
  function vf(e10, t10) {
    throw t10.$$typeof === oe ? Error(s2(525)) : (e10 = Object.prototype.toString.call(t10), Error(s2(31, e10 === `[object Object]` ? `object with keys {` + Object.keys(t10).join(`, `) + `}` : e10)));
  }
  function yf(e10) {
    function t10(t11, n11) {
      if (e10) {
        var r11 = t11.deletions;
        r11 === null ? (t11.deletions = [n11], t11.flags |= 16) : r11.push(n11);
      }
    }
    function n10(n11, r11) {
      if (!e10) return null;
      for (; r11 !== null; ) t10(n11, r11), r11 = r11.sibling;
      return null;
    }
    function r10(e11) {
      for (var t11 = /* @__PURE__ */ new Map(); e11 !== null; ) e11.key === null ? t11.set(e11.index, e11) : t11.set(e11.key, e11), e11 = e11.sibling;
      return t11;
    }
    function i10(e11, t11) {
      return e11 = yl(e11, t11), e11.index = 0, e11.sibling = null, e11;
    }
    function a10(t11, n11, r11) {
      return t11.index = r11, e10 ? (r11 = t11.alternate) === null ? (t11.flags |= 134217730, n11) : (r11 = r11.index) < n11 ? (t11.flags |= 2, n11) : r11 : (t11.flags |= 1048576, n11);
    }
    function o9(t11) {
      return e10 && t11.alternate === null && (t11.flags |= 134217730), t11;
    }
    function c9(e11, t11, n11, r11) {
      return t11 === null || t11.tag !== 6 ? (t11 = Cl(n11, e11.mode, r11), t11.return = e11, t11) : (t11 = i10(t11, n11), t11.return = e11, t11);
    }
    function l9(e11, t11, n11, r11) {
      var a11 = n11.type;
      return a11 === le ? (e11 = d9(e11, t11, n11.props.children, r11, n11.key), _f(e11, n11), e11) : t11 !== null && (t11.elementType === a11 || typeof a11 == `object` && a11 && a11.$$typeof === ve && uf(a11) === t11.type) ? (t11 = i10(t11, n11.props), _f(t11, n11), t11.return = e11, t11) : (t11 = xl(n11.type, n11.key, n11.props, null, e11.mode, r11), _f(t11, n11), t11.return = e11, t11);
    }
    function u9(e11, t11, n11, r11) {
      return t11 === null || t11.tag !== 4 || t11.stateNode.containerInfo !== n11.containerInfo || t11.stateNode.implementation !== n11.implementation ? (t11 = Tl(n11, e11.mode, r11), t11.return = e11, t11) : (t11 = i10(t11, n11.children || []), t11.return = e11, t11);
    }
    function d9(e11, t11, n11, r11, a11) {
      return t11 === null || t11.tag !== 7 ? (t11 = Sl(n11, e11.mode, r11, a11), t11.return = e11, t11) : (t11 = i10(t11, n11), t11.return = e11, t11);
    }
    function f9(e11, t11, n11) {
      if (typeof t11 == `string` && t11 !== `` || typeof t11 == `number` || typeof t11 == `bigint`) return t11 = Cl(`` + t11, e11.mode, n11), t11.return = e11, t11;
      if (typeof t11 == `object` && t11) {
        switch (t11.$$typeof) {
          case se:
            return n11 = xl(t11.type, t11.key, t11.props, null, e11.mode, n11), _f(n11, t11), n11.return = e11, n11;
          case ce:
            return t11 = Tl(t11, e11.mode, n11), t11.return = e11, t11;
          case ve:
            return t11 = uf(t11), f9(e11, t11, n11);
        }
        if (tt(t11) || Te(t11)) return t11 = Sl(t11, e11.mode, n11, null), t11.return = e11, t11;
        if (typeof t11.then == `function`) return f9(e11, gf(t11), n11);
        if (t11.$$typeof === pe) return f9(e11, ld(e11, t11), n11);
        vf(e11, t11);
      }
      return null;
    }
    function p9(e11, t11, n11, r11) {
      var i11 = t11 === null ? null : t11.key;
      if (typeof n11 == `string` && n11 !== `` || typeof n11 == `number` || typeof n11 == `bigint`) return i11 === null ? c9(e11, t11, `` + n11, r11) : null;
      if (typeof n11 == `object` && n11) {
        switch (n11.$$typeof) {
          case se:
            return n11.key === i11 ? l9(e11, t11, n11, r11) : null;
          case ce:
            return n11.key === i11 ? u9(e11, t11, n11, r11) : null;
          case ve:
            return n11 = uf(n11), p9(e11, t11, n11, r11);
        }
        if (tt(n11) || Te(n11)) return i11 === null ? d9(e11, t11, n11, r11, null) : null;
        if (typeof n11.then == `function`) return p9(e11, t11, gf(n11), r11);
        if (n11.$$typeof === pe) return p9(e11, t11, ld(e11, n11), r11);
        vf(e11, n11);
      }
      return null;
    }
    function m9(e11, t11, n11, r11, i11) {
      if (typeof r11 == `string` && r11 !== `` || typeof r11 == `number` || typeof r11 == `bigint`) return e11 = e11.get(n11) || null, c9(t11, e11, `` + r11, i11);
      if (typeof r11 == `object` && r11) {
        switch (r11.$$typeof) {
          case se:
            return e11 = e11.get(r11.key === null ? n11 : r11.key) || null, l9(t11, e11, r11, i11);
          case ce:
            return e11 = e11.get(r11.key === null ? n11 : r11.key) || null, u9(t11, e11, r11, i11);
          case ve:
            return r11 = uf(r11), m9(e11, t11, n11, r11, i11);
        }
        if (tt(r11) || Te(r11)) return e11 = e11.get(n11) || null, d9(t11, e11, r11, i11, null);
        if (typeof r11.then == `function`) return m9(e11, t11, n11, gf(r11), i11);
        if (r11.$$typeof === pe) return m9(e11, t11, n11, ld(t11, r11), i11);
        vf(t11, r11);
      }
      return null;
    }
    function h9(i11, o10, s9, c10) {
      for (var l10 = null, u10 = null, d10 = o10, h10 = o10 = 0, g10 = null; d10 !== null && h10 < s9.length; h10++) {
        d10.index > h10 ? (g10 = d10, d10 = null) : g10 = d10.sibling;
        var _10 = p9(i11, d10, s9[h10], c10);
        if (_10 === null) {
          d10 === null && (d10 = g10);
          break;
        }
        e10 && d10 && _10.alternate === null && t10(i11, d10), o10 = a10(_10, o10, h10), u10 === null ? l10 = _10 : u10.sibling = _10, u10 = _10, d10 = g10;
      }
      if (h10 === s9.length) return n10(i11, d10), k && uu(i11, h10), l10;
      if (d10 === null) {
        for (; h10 < s9.length; h10++) (d10 = f9(i11, s9[h10], c10)) !== null && (o10 = a10(d10, o10, h10), u10 === null ? l10 = d10 : u10.sibling = d10, u10 = d10);
        return k && uu(i11, h10), l10;
      }
      for (d10 = r10(d10); h10 < s9.length; h10++) (g10 = m9(d10, i11, h10, s9[h10], c10)) !== null && (e10 && (_10 = g10.alternate) !== null && d10.delete(_10.key === null ? h10 : _10.key), o10 = a10(g10, o10, h10), u10 === null ? l10 = g10 : u10.sibling = g10, u10 = g10);
      return e10 && d10.forEach(function(e11) {
        return t10(i11, e11);
      }), k && uu(i11, h10), l10;
    }
    function g9(i11, o10, c10, l10) {
      if (c10 == null) throw Error(s2(151));
      for (var u10 = null, d10 = null, h10 = o10, g10 = o10 = 0, _10 = null, v9 = c10.next(); h10 !== null && !v9.done; g10++, v9 = c10.next()) {
        h10.index > g10 ? (_10 = h10, h10 = null) : _10 = h10.sibling;
        var y9 = p9(i11, h10, v9.value, l10);
        if (y9 === null) {
          h10 === null && (h10 = _10);
          break;
        }
        e10 && h10 && y9.alternate === null && t10(i11, h10), o10 = a10(y9, o10, g10), d10 === null ? u10 = y9 : d10.sibling = y9, d10 = y9, h10 = _10;
      }
      if (v9.done) return n10(i11, h10), k && uu(i11, g10), u10;
      if (h10 === null) {
        for (; !v9.done; g10++, v9 = c10.next()) (v9 = f9(i11, v9.value, l10)) !== null && (o10 = a10(v9, o10, g10), d10 === null ? u10 = v9 : d10.sibling = v9, d10 = v9);
        return k && uu(i11, g10), u10;
      }
      for (h10 = r10(h10); !v9.done; g10++, v9 = c10.next()) (v9 = m9(h10, i11, g10, v9.value, l10)) !== null && (e10 && (_10 = v9.alternate) !== null && h10.delete(_10.key === null ? g10 : _10.key), o10 = a10(v9, o10, g10), d10 === null ? u10 = v9 : d10.sibling = v9, d10 = v9);
      return e10 && h10.forEach(function(e11) {
        return t10(i11, e11);
      }), k && uu(i11, g10), u10;
    }
    function _9(e11, r11, a11, c10) {
      if (typeof a11 == `object` && a11 && a11.type === le && a11.key === null && a11.props.ref === void 0 && (a11 = a11.props.children), typeof a11 == `object` && a11) {
        switch (a11.$$typeof) {
          case se:
            e: {
              for (var l10 = a11.key; r11 !== null; ) {
                if (r11.key === l10) {
                  if ((l10 = a11.type) === le) {
                    if (r11.tag === 7) {
                      n10(e11, r11.sibling), c10 = i10(r11, a11.props.children), _f(c10, a11), c10.return = e11, e11 = c10;
                      break e;
                    }
                  } else if (r11.elementType === l10 || typeof l10 == `object` && l10 && l10.$$typeof === ve && uf(l10) === r11.type) {
                    n10(e11, r11.sibling), c10 = i10(r11, a11.props), _f(c10, a11), c10.return = e11, e11 = c10;
                    break e;
                  }
                  n10(e11, r11);
                  break;
                }
                t10(e11, r11), r11 = r11.sibling;
              }
              a11.type === le ? (c10 = Sl(a11.props.children, e11.mode, c10, a11.key), _f(c10, a11), c10.return = e11, e11 = c10) : (c10 = xl(a11.type, a11.key, a11.props, null, e11.mode, c10), _f(c10, a11), c10.return = e11, e11 = c10);
            }
            return o9(e11);
          case ce:
            e: {
              for (l10 = a11.key; r11 !== null; ) {
                if (r11.key === l10) {
                  if (r11.tag === 4 && r11.stateNode.containerInfo === a11.containerInfo && r11.stateNode.implementation === a11.implementation) {
                    n10(e11, r11.sibling), c10 = i10(r11, a11.children || []), c10.return = e11, e11 = c10;
                    break e;
                  }
                  n10(e11, r11);
                  break;
                }
                t10(e11, r11), r11 = r11.sibling;
              }
              c10 = Tl(a11, e11.mode, c10), c10.return = e11, e11 = c10;
            }
            return o9(e11);
          case ve:
            return a11 = uf(a11), _9(e11, r11, a11, c10);
        }
        if (tt(a11)) return h9(e11, r11, a11, c10);
        if (Te(a11)) {
          if (typeof (l10 = Te(a11)) != `function`) throw Error(s2(150));
          return a11 = l10.call(a11), g9(e11, r11, a11, c10);
        }
        if (typeof a11.then == `function`) return _9(e11, r11, gf(a11), c10);
        if (a11.$$typeof === pe) return _9(e11, r11, ld(e11, a11), c10);
        vf(e11, a11);
      }
      return typeof a11 == `string` && a11 !== `` || typeof a11 == `number` || typeof a11 == `bigint` ? (a11 = `` + a11, r11 !== null && r11.tag === 6 ? (n10(e11, r11.sibling), c10 = i10(r11, a11), c10.return = e11, e11 = c10) : (n10(e11, r11), c10 = Cl(a11, e11.mode, c10), c10.return = e11, e11 = c10), o9(e11)) : n10(e11, r11);
    }
    return function(e11, t11, n11, r11) {
      try {
        hf = 0;
        var i11 = _9(e11, t11, n11, r11);
        return mf = null, i11;
      } catch (t12) {
        if (t12 === rf || t12 === of) throw t12;
        var a11 = _l(29, t12, null, e11.mode);
        return a11.lanes = r11, a11.return = e11, a11;
      }
    };
  }
  var bf = yf(true), xf = yf(false), Sf = false;
  function Cf(e10) {
    e10.updateQueue = { baseState: e10.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, lanes: 0, hiddenCallbacks: null }, callbacks: null };
  }
  function wf(e10, t10) {
    e10 = e10.updateQueue, t10.updateQueue === e10 && (t10.updateQueue = { baseState: e10.baseState, firstBaseUpdate: e10.firstBaseUpdate, lastBaseUpdate: e10.lastBaseUpdate, shared: e10.shared, callbacks: null });
  }
  function Tf(e10) {
    return { lane: e10, tag: 0, payload: null, callback: null, next: null };
  }
  function Ef(e10, t10, n10) {
    var r10 = e10.updateQueue;
    if (r10 === null) return null;
    if (r10 = r10.shared, U & 2) {
      var i10 = r10.pending;
      return i10 === null ? t10.next = t10 : (t10.next = i10.next, i10.next = t10), r10.pending = t10, t10 = ml(e10), pl(e10, null, n10), t10;
    }
    return ul(e10, r10, t10, n10), ml(e10);
  }
  function ep(e10, t10, n10) {
    if ((t10 = t10.updateQueue) !== null && (t10 = t10.shared, n10 & 4194048)) {
      var r10 = t10.lanes;
      r10 &= e10.pendingLanes, n10 |= r10, t10.lanes = n10, nr(e10, n10);
    }
  }
  function tp(e10, t10) {
    var n10 = e10.updateQueue, r10 = e10.alternate;
    if (r10 !== null && (r10 = r10.updateQueue, n10 === r10)) {
      var i10 = null, a10 = null;
      if ((n10 = n10.firstBaseUpdate) !== null) {
        do {
          var o9 = { lane: n10.lane, tag: n10.tag, payload: n10.payload, callback: null, next: null };
          a10 === null ? i10 = a10 = o9 : a10 = a10.next = o9, n10 = n10.next;
        } while (n10 !== null);
        a10 === null ? i10 = a10 = t10 : a10 = a10.next = t10;
      } else i10 = a10 = t10;
      n10 = { baseState: r10.baseState, firstBaseUpdate: i10, lastBaseUpdate: a10, shared: r10.shared, callbacks: r10.callbacks }, e10.updateQueue = n10;
    } else (e10 = n10.lastBaseUpdate) === null ? n10.firstBaseUpdate = t10 : e10.next = t10, n10.lastBaseUpdate = t10;
  }
  var np = false;
  function rp() {
    if (np) {
      var e10 = xd;
      if (e10 !== null) throw e10;
    }
  }
  function ip(e10, t10, n10, r10) {
    np = false;
    var i10 = e10.updateQueue;
    Sf = false;
    var a10 = i10.firstBaseUpdate, o9 = i10.lastBaseUpdate, s9 = i10.shared.pending;
    if (s9 !== null) {
      i10.shared.pending = null;
      var c9 = s9, l9 = c9.next;
      c9.next = null, o9 === null ? a10 = l9 : o9.next = l9, o9 = c9;
      var u9 = e10.alternate;
      u9 !== null && (u9 = u9.updateQueue, (s9 = u9.lastBaseUpdate) !== o9 && (s9 === null ? u9.firstBaseUpdate = l9 : s9.next = l9, u9.lastBaseUpdate = c9));
    }
    if (a10 !== null) {
      var d9 = i10.baseState;
      o9 = 0, u9 = l9 = c9 = null, s9 = a10;
      do {
        var f9 = s9.lane & -536870913, p9 = f9 !== s9.lane;
        if (p9 ? (K & f9) === f9 : (r10 & f9) === f9) {
          f9 !== 0 && f9 === bd && (np = true), u9 !== null && (u9 = u9.next = { lane: 0, tag: s9.tag, payload: s9.payload, callback: null, next: null });
          e: {
            var m9 = e10, h9 = s9;
            f9 = t10;
            var g9 = n10;
            switch (h9.tag) {
              case 1:
                if (typeof (m9 = h9.payload) == `function`) {
                  d9 = m9.call(g9, d9, f9);
                  break e;
                }
                d9 = m9;
                break e;
              case 3:
                m9.flags = m9.flags & -65537 | 128;
              case 0:
                if (m9 = h9.payload, (f9 = typeof m9 == `function` ? m9.call(g9, d9, f9) : m9) == null) break e;
                d9 = x({}, d9, f9);
                break e;
              case 2:
                Sf = true;
            }
          }
          (f9 = s9.callback) !== null && (e10.flags |= 64, p9 && (e10.flags |= 8192), (p9 = i10.callbacks) === null ? i10.callbacks = [f9] : p9.push(f9));
        } else p9 = { lane: f9, tag: s9.tag, payload: s9.payload, callback: s9.callback, next: null }, u9 === null ? (l9 = u9 = p9, c9 = d9) : u9 = u9.next = p9, o9 |= f9;
        if ((s9 = s9.next) === null) {
          if ((s9 = i10.shared.pending) === null) break;
          p9 = s9, s9 = p9.next, p9.next = null, i10.lastBaseUpdate = p9, i10.shared.pending = null;
        }
      } while (1);
      u9 === null && (c9 = d9), i10.baseState = c9, i10.firstBaseUpdate = l9, i10.lastBaseUpdate = u9, a10 === null && (i10.shared.lanes = 0), o22 |= o9, e10.lanes = o9, e10.memoizedState = d9;
    }
  }
  function ap(e10, t10) {
    if (typeof e10 != `function`) throw Error(s2(191, e10));
    e10.call(t10);
  }
  function op(e10, t10) {
    var n10 = e10.callbacks;
    if (n10 !== null) for (e10.callbacks = null, e10 = 0; e10 < n10.length; e10++) ap(n10[e10], t10);
  }
  var sp = at(null), cp = at(0);
  function lp(e10, t10) {
    e10 = a2, w(cp, e10), w(sp, t10), a2 = e10 | t10.baseLanes;
  }
  function up() {
    w(cp, a2), w(sp, sp.current);
  }
  function dp() {
    a2 = cp.current, ot(sp), ot(cp);
  }
  var fp = at(null), pp = null;
  function mp(e10) {
    var t10 = e10.alternate;
    w(yp, yp.current & 1), w(fp, e10), pp === null && (t10 === null || sp.current !== null || t10.memoizedState !== null) && (pp = e10);
  }
  function hp(e10) {
    w(yp, yp.current), w(fp, e10), pp === null && (pp = e10);
  }
  function gp(e10) {
    e10.tag === 22 ? (w(yp, yp.current), w(fp, e10), pp === null && (pp = e10)) : _p();
  }
  function _p() {
    w(yp, yp.current), w(fp, fp.current);
  }
  function vp(e10) {
    ot(fp), pp === e10 && (pp = null), ot(yp);
  }
  var yp = at(0);
  function bp(e10, t10) {
    w(fp, fp.current), w(yp, t10);
  }
  function xp(e10) {
    ot(yp), ot(fp), pp === e10 && (pp = null);
  }
  function Sp(e10) {
    for (var t10 = e10; t10 !== null; ) {
      if (t10.tag === 13) {
        var n10 = t10.memoizedState;
        if (n10 !== null && ((n10 = n10.dehydrated) === null || ex(n10) || tx(n10))) return t10;
      } else if (t10.tag === 19 && t10.memoizedProps.revealOrder !== `independent`) {
        if (t10.flags & 128) return t10;
      } else if (t10.child !== null) {
        t10.child.return = t10, t10 = t10.child;
        continue;
      }
      if (t10 === e10) break;
      for (; t10.sibling === null; ) {
        if (t10.return === null || t10.return === e10) return null;
        t10 = t10.return;
      }
      t10.sibling.return = t10.return, t10 = t10.sibling;
    }
    return null;
  }
  var Cp = 0, j = null, M = null, N = null, wp = false, Tp = false, Ep = false, em = 0, tm = 0, nm = null, rm = 0;
  function P() {
    throw Error(s2(321));
  }
  function im(e10, t10) {
    if (t10 === null) return false;
    for (var n10 = 0; n10 < t10.length && n10 < e10.length; n10++) if (!Es(e10[n10], t10[n10])) return false;
    return true;
  }
  function am(e10, t10, n10, r10, i10, a10) {
    return Cp = a10, j = t10, t10.memoizedState = null, t10.updateQueue = null, t10.lanes = 0, S.H = e10 === null || e10.memoizedState === null ? xg : Sg, Ep = false, a10 = n10(r10, i10), Ep = false, Tp && (a10 = sm(t10, n10, r10, i10)), om(e10), a10;
  }
  function om(e10) {
    S.H = bg;
    var t10 = M !== null && M.next !== null;
    if (Cp = 0, N = M = j = null, wp = false, tm = 0, nm = null, t10) throw Error(s2(300));
    e10 === null || I || (e10 = e10.dependencies) !== null && od(e10) && (I = true);
  }
  function sm(e10, t10, n10, r10) {
    j = e10;
    var i10 = 0;
    do {
      if (Tp && (nm = null), tm = 0, Tp = false, 25 <= i10) throw Error(s2(301));
      if (i10 += 1, N = M = null, e10.updateQueue != null) {
        var a10 = e10.updateQueue;
        a10.lastEffect = null, a10.events = null, a10.stores = null, a10.memoCache != null && (a10.memoCache.index = 0);
      }
      S.H = Cg, a10 = t10(n10, r10);
    } while (Tp);
    return a10;
  }
  function cm() {
    var e10 = S.H, t10 = e10.useState()[0];
    return t10 = typeof t10.then == `function` ? mm(t10) : t10, e10 = e10.useState()[0], (M === null ? null : M.memoizedState) !== e10 && (j.flags |= 1024), t10;
  }
  function lm() {
    var e10 = em !== 0;
    return em = 0, e10;
  }
  function um(e10, t10, n10) {
    t10.updateQueue = e10.updateQueue, t10.flags &= -2053, e10.lanes &= ~n10;
  }
  function dm(e10) {
    if (wp) {
      for (e10 = e10.memoizedState; e10 !== null; ) {
        var t10 = e10.queue;
        t10 !== null && (t10.pending = null), e10 = e10.next;
      }
      wp = false;
    }
    Cp = 0, N = M = j = null, Tp = false, tm = em = 0, nm = null;
  }
  function fm() {
    var e10 = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return N === null ? j.memoizedState = N = e10 : N = N.next = e10, N;
  }
  function F() {
    if (M === null) {
      var e10 = j.alternate;
      e10 = e10 === null ? null : e10.memoizedState;
    } else e10 = M.next;
    var t10 = N === null ? j.memoizedState : N.next;
    if (t10 !== null) N = t10, M = e10;
    else {
      if (e10 === null) throw j.alternate === null ? Error(s2(467)) : Error(s2(310));
      M = e10, e10 = { memoizedState: M.memoizedState, baseState: M.baseState, baseQueue: M.baseQueue, queue: M.queue, next: null }, N === null ? j.memoizedState = N = e10 : N = N.next = e10;
    }
    return N;
  }
  function pm() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function mm(e10) {
    var t10 = tm;
    return tm += 1, nm === null && (nm = []), e10 = lf(nm, e10, t10), t10 = j, (N === null ? t10.memoizedState : N.next) === null && (t10 = t10.alternate, S.H = t10 === null || t10.memoizedState === null ? xg : Sg), e10;
  }
  function hm(e10) {
    if (typeof e10 == `object` && e10) {
      if (typeof e10.then == `function`) return mm(e10);
      if (e10.$$typeof === Ce) return;
      if (e10.$$typeof === pe) return cd(e10);
    }
    throw Error(s2(438, String(e10)));
  }
  function gm(e10) {
    var t10 = null, n10 = j.updateQueue;
    if (n10 !== null && (t10 = n10.memoCache), t10 == null) {
      var r10 = j.alternate;
      r10 !== null && (r10 = r10.updateQueue) !== null && (r10 = r10.memoCache) != null && (t10 = { data: r10.data.map(function(e11) {
        return e11.slice();
      }), index: 0 });
    }
    if (t10 ?? (t10 = { data: [], index: 0 }), n10 === null && (n10 = pm(), j.updateQueue = n10), n10.memoCache = t10, (n10 = t10.data[t10.index]) === void 0) for (n10 = t10.data[t10.index] = Array(e10), r10 = 0; r10 < e10; r10++) n10[r10] = xe;
    return t10.index++, n10;
  }
  function _m(e10, t10) {
    return typeof t10 == `function` ? t10(e10) : t10;
  }
  function vm(e10) {
    return ym(F(), M, e10);
  }
  function ym(e10, t10, n10) {
    var r10 = e10.queue;
    if (r10 === null) throw Error(s2(311));
    r10.lastRenderedReducer = n10;
    var i10 = e10.baseQueue, a10 = r10.pending;
    if (a10 !== null) {
      if (i10 !== null) {
        var o9 = i10.next;
        i10.next = a10.next, a10.next = o9;
      }
      t10.baseQueue = i10 = a10, r10.pending = null;
    }
    if (a10 = e10.baseState, i10 === null) e10.memoizedState = a10;
    else {
      t10 = i10.next;
      var c9 = o9 = null, l9 = null, u9 = t10, d9 = false;
      do {
        var f9 = u9.lane & -536870913;
        if (f9 === u9.lane ? (Cp & f9) === f9 : (K & f9) === f9) {
          var p9 = u9.revertLane;
          if (p9 === 0) l9 !== null && (l9 = l9.next = { lane: 0, revertLane: 0, gesture: null, action: u9.action, hasEagerState: u9.hasEagerState, eagerState: u9.eagerState, next: null }), f9 === bd && (d9 = true);
          else if ((Cp & p9) === p9) {
            u9 = u9.next, p9 === bd && (d9 = true);
            continue;
          } else f9 = { lane: 0, revertLane: u9.revertLane, gesture: null, action: u9.action, hasEagerState: u9.hasEagerState, eagerState: u9.eagerState, next: null }, l9 === null ? (c9 = l9 = f9, o9 = a10) : l9 = l9.next = f9, j.lanes |= p9, o22 |= p9;
          f9 = u9.action, Ep && n10(a10, f9), a10 = u9.hasEagerState ? u9.eagerState : n10(a10, f9);
        } else p9 = { lane: f9, revertLane: u9.revertLane, gesture: u9.gesture, action: u9.action, hasEagerState: u9.hasEagerState, eagerState: u9.eagerState, next: null }, l9 === null ? (c9 = l9 = p9, o9 = a10) : l9 = l9.next = p9, j.lanes |= f9, o22 |= f9;
        u9 = u9.next;
      } while (u9 !== null && u9 !== t10);
      if (l9 === null ? o9 = a10 : l9.next = c9, !Es(a10, e10.memoizedState) && (I = true, d9 && (n10 = xd) !== null)) throw n10;
      e10.memoizedState = a10, e10.baseState = o9, e10.baseQueue = l9, r10.lastRenderedState = a10;
    }
    return i10 === null && (r10.lanes = 0), [e10.memoizedState, r10.dispatch];
  }
  function bm(e10) {
    var t10 = F(), n10 = t10.queue;
    if (n10 === null) throw Error(s2(311));
    n10.lastRenderedReducer = e10;
    var r10 = n10.dispatch, i10 = n10.pending, a10 = t10.memoizedState;
    if (i10 !== null) {
      n10.pending = null;
      var o9 = i10 = i10.next;
      do
        a10 = e10(a10, o9.action), o9 = o9.next;
      while (o9 !== i10);
      Es(a10, t10.memoizedState) || (I = true), t10.memoizedState = a10, t10.baseQueue === null && (t10.baseState = a10), n10.lastRenderedState = a10;
    }
    return [a10, r10];
  }
  function xm(e10, t10, n10) {
    var r10 = j, i10 = F(), a10 = k;
    if (a10) {
      if (n10 === void 0) throw Error(s2(407));
      n10 = n10();
    } else n10 = t10();
    var o9 = !Es((M || i10).memoizedState, n10);
    if (o9 && (i10.memoizedState = n10, I = true), i10 = i10.queue, yh(wm.bind(null, r10, i10, e10), [e10]), e10 = i10.getSnapshot !== t10 || o9 || N !== null && !!(N.memoizedState.tag & 1), mh(e10 ? 9 : 8, { destroy: void 0 }, Cm.bind(null, r10, i10, n10, t10), null), e10) {
      if (r10.flags |= 2048, W === null) throw Error(s2(349));
      a10 || Cp & 127 || Sm(r10, t10, n10);
    }
    return n10;
  }
  function Sm(e10, t10, n10) {
    e10.flags |= 16384, e10 = { getSnapshot: t10, value: n10 }, (t10 = j.updateQueue) === null ? (t10 = pm(), j.updateQueue = t10, t10.stores = [e10]) : (n10 = t10.stores) === null ? t10.stores = [e10] : n10.push(e10);
  }
  function Cm(e10, t10, n10, r10) {
    t10.value = n10, t10.getSnapshot = r10, Tm(t10) && Em(e10);
  }
  function wm(e10, t10, n10) {
    return n10(function() {
      Tm(t10) && Em(e10);
    });
  }
  function Tm(e10) {
    var t10 = e10.getSnapshot;
    e10 = e10.value;
    try {
      var n10 = t10();
      return !Es(e10, n10);
    } catch {
      return true;
    }
  }
  function Em(e10) {
    var t10 = fl(e10, 2);
    t10 !== null && o4(t10, e10, 2);
  }
  function eh(e10) {
    var t10 = fm();
    if (typeof e10 == `function`) {
      var n10 = e10;
      if (e10 = n10(), Ep) {
        fn(true);
        try {
          n10();
        } finally {
          fn(false);
        }
      }
    }
    return t10.memoizedState = t10.baseState = e10, t10.queue = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: _m, lastRenderedState: e10 }, t10;
  }
  function th(e10, t10, n10, r10) {
    return e10.baseState = n10, ym(e10, M, typeof r10 == `function` ? r10 : _m);
  }
  function nh(e10, t10, n10, r10, i10) {
    if (_g(e10)) throw Error(s2(485));
    if ((e10 = t10.action) !== null) {
      var a10 = { payload: i10, action: e10, next: null, isTransition: true, status: `pending`, value: null, reason: null, listeners: [], then: function(e11) {
        a10.listeners.push(e11);
      } };
      S.T === null ? a10.isTransition = false : n10(true), r10(a10), (n10 = t10.pending) === null ? (a10.next = t10.pending = a10, rh(t10, a10)) : (a10.next = n10.next, t10.pending = n10.next = a10);
    }
  }
  function rh(e10, t10) {
    var n10 = t10.action, r10 = t10.payload, i10 = e10.state;
    if (t10.isTransition) {
      var a10 = S.T, o9 = {};
      o9.types = a10 === null ? null : a10.types, S.T = o9;
      try {
        var s9 = n10(i10, r10), c9 = S.S;
        c9 !== null && c9(o9, s9), ih(e10, t10, s9);
      } catch (n11) {
        oh(e10, t10, n11);
      } finally {
        a10 !== null && o9.types !== null && (a10.types = o9.types), S.T = a10;
      }
    } else try {
      a10 = n10(i10, r10), ih(e10, t10, a10);
    } catch (n11) {
      oh(e10, t10, n11);
    }
  }
  function ih(e10, t10, n10) {
    typeof n10 == `object` && n10 && typeof n10.then == `function` ? n10.then(function(n11) {
      ah(e10, t10, n11);
    }, function(n11) {
      return oh(e10, t10, n11);
    }) : ah(e10, t10, n10);
  }
  function ah(e10, t10, n10) {
    t10.status = `fulfilled`, t10.value = n10, sh(t10), e10.state = n10, (t10 = e10.pending) !== null && ((n10 = t10.next) === t10 ? e10.pending = null : (n10 = n10.next, t10.next = n10, rh(e10, n10)));
  }
  function oh(e10, t10, n10) {
    var r10 = e10.pending;
    if (e10.pending = null, r10 !== null) {
      r10 = r10.next;
      do
        t10.status = `rejected`, t10.reason = n10, sh(t10), t10 = t10.next;
      while (t10 !== r10);
    }
    e10.action = null;
  }
  function sh(e10) {
    e10 = e10.listeners;
    for (var t10 = 0; t10 < e10.length; t10++) (0, e10[t10])();
  }
  function ch(e10, t10) {
    return t10;
  }
  function lh(e10, t10) {
    if (k) {
      var n10 = W.formState;
      if (n10 !== null) {
        e: {
          var r10 = j;
          if (k) {
            if (O) {
              t: {
                for (var i10 = O, a10 = gu; i10.nodeType !== 8; ) if (!a10 || (i10 = rx(i10.nextSibling)) === null) {
                  i10 = null;
                  break t;
                }
                a10 = i10.data, i10 = a10 === `F!` || a10 === `F` ? i10 : null;
              }
              if (i10) {
                O = rx(i10.nextSibling), r10 = i10.data === `F!`;
                break e;
              }
            }
            vu(r10);
          }
          r10 = false;
        }
        r10 && (t10 = n10[0]);
      }
    }
    return n10 = fm(), n10.memoizedState = n10.baseState = t10, r10 = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: ch, lastRenderedState: t10 }, n10.queue = r10, n10 = mg.bind(null, j, r10), r10.dispatch = n10, r10 = eh(false), a10 = gg.bind(null, j, false, r10.queue), r10 = fm(), i10 = { state: t10, dispatch: null, action: e10, pending: null }, r10.queue = i10, n10 = nh.bind(null, j, i10, a10, n10), i10.dispatch = n10, r10.memoizedState = e10, [t10, n10, false];
  }
  function uh(e10) {
    return dh(F(), M, e10);
  }
  function dh(e10, t10, n10) {
    if (t10 = ym(e10, t10, ch)[0], e10 = vm(_m)[0], typeof t10 == `object` && t10 && typeof t10.then == `function`) try {
      var r10 = mm(t10);
    } catch (e11) {
      throw e11 === rf ? of : e11;
    }
    else r10 = t10;
    t10 = F();
    var i10 = t10.queue, a10 = i10.dispatch;
    return n10 !== t10.memoizedState && (j.flags |= 2048, mh(9, { destroy: void 0 }, fh.bind(null, i10, n10), null)), [r10, a10, e10];
  }
  function fh(e10, t10) {
    e10.action = t10;
  }
  function ph(e10) {
    var t10 = F(), n10 = M;
    if (n10 !== null) return dh(t10, n10, e10);
    F(), t10 = t10.memoizedState, n10 = F();
    var r10 = n10.queue.dispatch;
    return n10.memoizedState = e10, [t10, r10, false];
  }
  function mh(e10, t10, n10, r10) {
    return e10 = { tag: e10, create: n10, deps: r10, inst: t10, next: null }, (t10 = j.updateQueue) === null && (t10 = pm(), j.updateQueue = t10), (n10 = t10.lastEffect) === null ? t10.lastEffect = e10.next = e10 : (r10 = n10.next, n10.next = e10, e10.next = r10, t10.lastEffect = e10), e10;
  }
  function hh() {
    return F().memoizedState;
  }
  function gh(e10, t10, n10, r10) {
    var i10 = fm();
    j.flags |= e10, i10.memoizedState = mh(1 | t10, { destroy: void 0 }, n10, r10 === void 0 ? null : r10);
  }
  function _h(e10, t10, n10, r10) {
    var i10 = F();
    r10 = r10 === void 0 ? null : r10;
    var a10 = i10.memoizedState.inst;
    M !== null && r10 !== null && im(r10, M.memoizedState.deps) ? i10.memoizedState = mh(t10, a10, n10, r10) : (j.flags |= e10, i10.memoizedState = mh(1 | t10, a10, n10, r10));
  }
  function vh(e10, t10) {
    gh(8390656, 8, e10, t10);
  }
  function yh(e10, t10) {
    _h(2048, 8, e10, t10);
  }
  function bh(e10) {
    j.flags |= 4;
    var t10 = j.updateQueue;
    if (t10 === null) t10 = pm(), j.updateQueue = t10, t10.events = [e10];
    else {
      var n10 = t10.events;
      n10 === null ? t10.events = [e10] : n10.push(e10);
    }
  }
  function xh(e10) {
    var t10 = F().memoizedState;
    return bh({ ref: t10, nextImpl: e10 }), function() {
      if (U & 2) throw Error(s2(440));
      return t10.impl.apply(void 0, arguments);
    };
  }
  function Sh(e10, t10) {
    return _h(4, 2, e10, t10);
  }
  function Ch(e10, t10) {
    return _h(4, 4, e10, t10);
  }
  function wh(e10, t10) {
    if (typeof t10 == `function`) {
      e10 = e10();
      var n10 = t10(e10);
      return function() {
        typeof n10 == `function` ? n10() : t10(null);
      };
    }
    if (t10 != null) return e10 = e10(), t10.current = e10, function() {
      t10.current = null;
    };
  }
  function Th(e10, t10, n10) {
    n10 = n10 == null ? null : n10.concat([e10]), _h(4, 4, wh.bind(null, t10, e10), n10);
  }
  function Eh() {
  }
  function eg(e10, t10) {
    var n10 = F();
    t10 = t10 === void 0 ? null : t10;
    var r10 = n10.memoizedState;
    return t10 !== null && im(t10, r10[1]) ? r10[0] : (n10.memoizedState = [e10, t10], e10);
  }
  function tg(e10, t10) {
    var n10 = F();
    t10 = t10 === void 0 ? null : t10;
    var r10 = n10.memoizedState;
    if (t10 !== null && im(t10, r10[1])) return r10[0];
    if (r10 = e10(), Ep) {
      fn(true);
      try {
        e10();
      } finally {
        fn(false);
      }
    }
    return n10.memoizedState = [r10, t10], r10;
  }
  function ng(e10, t10, n10) {
    return n10 === void 0 || Cp & 1073741824 && !(K & 261930) ? e10.memoizedState = t10 : (e10.memoizedState = n10, e10 = i4(), j.lanes |= e10, o22 |= e10, n10);
  }
  function rg(e10, t10, n10, r10) {
    return Es(n10, t10) ? n10 : sp.current === null ? !(Cp & 106) || Cp & 1073741824 && !(K & 261930) ? (I = true, e10.memoizedState = n10) : (e10 = i4(), j.lanes |= e10, o22 |= e10, t10) : (e10 = ng(e10, n10, r10), Es(e10, t10) || (I = true), e10);
  }
  function ig(e10, t10, n10, r10, i10) {
    var a10 = C.p;
    C.p = a10 !== 0 && 8 > a10 ? a10 : 8;
    var o9 = S.T, s9 = {};
    s9.types = o9 === null ? null : o9.types, S.T = s9, gg(e10, false, t10, n10);
    try {
      var c9 = i10(), l9 = S.S;
      l9 !== null && l9(s9, c9), typeof c9 == `object` && c9 && typeof c9.then == `function` ? hg(e10, t10, wd(c9, r10), r4(e10)) : hg(e10, t10, r10, r4(e10));
    } catch (n11) {
      hg(e10, t10, { then: function() {
      }, status: `rejected`, reason: n11 }, r4());
    } finally {
      C.p = a10, o9 !== null && s9.types !== null && (o9.types = s9.types), S.T = o9;
    }
  }
  function ag() {
  }
  function og(e10, t10, n10, r10) {
    if (e10.tag !== 5) throw Error(s2(476));
    ig(e10, sg(e10).queue, t10, nt, n10 === null ? ag : function() {
      return cg(e10), n10(r10);
    });
  }
  function sg(e10) {
    var t10 = e10.memoizedState;
    if (t10 !== null) return t10;
    t10 = { memoizedState: nt, baseState: nt, baseQueue: null, queue: { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: _m, lastRenderedState: nt }, next: null };
    var n10 = {};
    return t10.next = { memoizedState: n10, baseState: n10, baseQueue: null, queue: { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: _m, lastRenderedState: n10 }, next: null }, e10.memoizedState = t10, (e10 = e10.alternate) !== null && (e10.memoizedState = t10), t10;
  }
  function cg(e10) {
    var t10 = sg(e10);
    t10.next === null && (t10 = e10.alternate.memoizedState), hg(e10, t10.next.queue, {}, r4());
  }
  function lg() {
    return cd(v5);
  }
  function ug() {
    return F().memoizedState;
  }
  function dg() {
    return F().memoizedState;
  }
  function fg(e10) {
    for (var t10 = e10.return; t10 !== null; ) {
      switch (t10.tag) {
        case 24:
        case 3:
          var n10 = r4();
          e10 = Tf(n10);
          var r10 = Ef(t10, e10, n10);
          r10 !== null && (o4(r10, t10, n10), ep(r10, t10, n10)), t10 = { cache: md() }, e10.payload = t10;
          return;
      }
      t10 = t10.return;
    }
  }
  function pg(e10, t10, n10) {
    var r10 = r4();
    n10 = { lane: r10, revertLane: 0, gesture: null, action: n10, hasEagerState: false, eagerState: null, next: null }, _g(e10) ? vg(t10, n10) : (n10 = dl(e10, t10, n10, r10)) !== null && (o4(n10, e10, r10), yg(n10, t10, r10));
  }
  function mg(e10, t10, n10) {
    hg(e10, t10, n10, r4());
  }
  function hg(e10, t10, n10, r10) {
    var i10 = { lane: r10, revertLane: 0, gesture: null, action: n10, hasEagerState: false, eagerState: null, next: null };
    if (_g(e10)) vg(t10, i10);
    else {
      var a10 = e10.alternate;
      if (e10.lanes === 0 && (a10 === null || a10.lanes === 0) && (a10 = t10.lastRenderedReducer) !== null) try {
        var o9 = t10.lastRenderedState, s9 = a10(o9, n10);
        if (i10.hasEagerState = true, i10.eagerState = s9, Es(s9, o9)) return ul(e10, t10, i10, 0), W === null && ll(), false;
      } catch {
      }
      if ((n10 = dl(e10, t10, i10, r10)) !== null) return o4(n10, e10, r10), yg(n10, t10, r10), true;
    }
    return false;
  }
  function gg(e10, t10, n10, r10) {
    if (r10 = { lane: 2, revertLane: r6(), gesture: null, action: r10, hasEagerState: false, eagerState: null, next: null }, _g(e10)) {
      if (t10) throw Error(s2(479));
    } else (t10 = dl(e10, n10, r10, 2)) !== null && o4(t10, e10, 2);
  }
  function _g(e10) {
    var t10 = e10.alternate;
    return e10 === j || t10 !== null && t10 === j;
  }
  function vg(e10, t10) {
    Tp = wp = true;
    var n10 = e10.pending;
    n10 === null ? t10.next = t10 : (t10.next = n10.next, n10.next = t10), e10.pending = t10;
  }
  function yg(e10, t10, n10) {
    if (n10 & 4194048) {
      var r10 = t10.lanes;
      r10 &= e10.pendingLanes, n10 |= r10, t10.lanes = n10, nr(e10, n10);
    }
  }
  var bg = { readContext: cd, use: hm, useCallback: P, useContext: P, useEffect: P, useImperativeHandle: P, useLayoutEffect: P, useInsertionEffect: P, useMemo: P, useReducer: P, useRef: P, useState: P, useDebugValue: P, useDeferredValue: P, useTransition: P, useSyncExternalStore: P, useId: P, useHostTransitionStatus: P, useFormState: P, useActionState: P, useOptimistic: P, useMemoCache: P, useCacheRefresh: P, useEffectEvent: P }, xg = { readContext: cd, use: hm, useCallback: function(e10, t10) {
    return fm().memoizedState = [e10, t10 === void 0 ? null : t10], e10;
  }, useContext: cd, useEffect: vh, useImperativeHandle: function(e10, t10, n10) {
    n10 = n10 == null ? null : n10.concat([e10]), gh(4194308, 4, wh.bind(null, t10, e10), n10);
  }, useLayoutEffect: function(e10, t10) {
    return gh(4194308, 4, e10, t10);
  }, useInsertionEffect: function(e10, t10) {
    gh(4, 2, e10, t10);
  }, useMemo: function(e10, t10) {
    var n10 = fm();
    t10 = t10 === void 0 ? null : t10;
    var r10 = e10();
    if (Ep) {
      fn(true);
      try {
        e10();
      } finally {
        fn(false);
      }
    }
    return n10.memoizedState = [r10, t10], r10;
  }, useReducer: function(e10, t10, n10) {
    var r10 = fm();
    if (n10 !== void 0) {
      var i10 = n10(t10);
      if (Ep) {
        fn(true);
        try {
          n10(t10);
        } finally {
          fn(false);
        }
      }
    } else i10 = t10;
    return r10.memoizedState = r10.baseState = i10, e10 = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: e10, lastRenderedState: i10 }, r10.queue = e10, e10 = e10.dispatch = pg.bind(null, j, e10), [r10.memoizedState, e10];
  }, useRef: function(e10) {
    var t10 = fm();
    return e10 = { current: e10 }, t10.memoizedState = e10;
  }, useState: function(e10) {
    e10 = eh(e10);
    var t10 = e10.queue, n10 = mg.bind(null, j, t10);
    return t10.dispatch = n10, [e10.memoizedState, n10];
  }, useDebugValue: Eh, useDeferredValue: function(e10, t10) {
    return ng(fm(), e10, t10);
  }, useTransition: function() {
    var e10 = eh(false);
    return e10 = ig.bind(null, j, e10.queue, true, false), fm().memoizedState = e10, [false, e10];
  }, useSyncExternalStore: function(e10, t10, n10) {
    var r10 = j, i10 = fm();
    if (k) {
      if (n10 === void 0) throw Error(s2(407));
      n10 = n10();
    } else {
      if (n10 = t10(), W === null) throw Error(s2(349));
      K & 127 || Sm(r10, t10, n10);
    }
    i10.memoizedState = n10;
    var a10 = { value: n10, getSnapshot: t10 };
    return i10.queue = a10, vh(wm.bind(null, r10, a10, e10), [e10]), r10.flags |= 2048, mh(9, { destroy: void 0 }, Cm.bind(null, r10, a10, n10, t10), null), n10;
  }, useId: function() {
    var e10 = fm(), t10 = W.identifierPrefix;
    if (k) {
      var n10 = lu, r10 = cu;
      n10 = (r10 & ~(1 << 32 - pn(r10) - 1)).toString(32) + n10, t10 = `_` + t10 + `R_` + n10, n10 = em++, 0 < n10 && (t10 += `H` + n10.toString(32)), t10 += `_`;
    } else n10 = rm++, t10 = `_` + t10 + `r_` + n10.toString(32) + `_`;
    return e10.memoizedState = t10;
  }, useHostTransitionStatus: lg, useFormState: lh, useActionState: lh, useOptimistic: function(e10) {
    var t10 = fm();
    t10.memoizedState = t10.baseState = e10;
    var n10 = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: null, lastRenderedState: null };
    return t10.queue = n10, t10 = gg.bind(null, j, true, n10), n10.dispatch = t10, [e10, t10];
  }, useMemoCache: gm, useCacheRefresh: function() {
    return fm().memoizedState = fg.bind(null, j);
  }, useEffectEvent: function(e10) {
    var t10 = fm(), n10 = { impl: e10 };
    return t10.memoizedState = n10, function() {
      if (U & 2) throw Error(s2(440));
      return n10.impl.apply(void 0, arguments);
    };
  } }, Sg = { readContext: cd, use: hm, useCallback: eg, useContext: cd, useEffect: yh, useImperativeHandle: Th, useInsertionEffect: Sh, useLayoutEffect: Ch, useMemo: tg, useReducer: vm, useRef: hh, useState: function() {
    return vm(_m);
  }, useDebugValue: Eh, useDeferredValue: function(e10, t10) {
    return rg(F(), M.memoizedState, e10, t10);
  }, useTransition: function() {
    var e10 = vm(_m)[0], t10 = F().memoizedState;
    return [typeof e10 == `boolean` ? e10 : mm(e10), t10];
  }, useSyncExternalStore: xm, useId: ug, useHostTransitionStatus: lg, useFormState: uh, useActionState: uh, useOptimistic: function(e10, t10) {
    return th(F(), M, e10, t10);
  }, useMemoCache: gm, useCacheRefresh: dg, useEffectEvent: xh }, Cg = { readContext: cd, use: hm, useCallback: eg, useContext: cd, useEffect: yh, useImperativeHandle: Th, useInsertionEffect: Sh, useLayoutEffect: Ch, useMemo: tg, useReducer: bm, useRef: hh, useState: function() {
    return bm(_m);
  }, useDebugValue: Eh, useDeferredValue: function(e10, t10) {
    var n10 = F();
    return M === null ? ng(n10, e10, t10) : rg(n10, M.memoizedState, e10, t10);
  }, useTransition: function() {
    var e10 = bm(_m)[0], t10 = F().memoizedState;
    return [typeof e10 == `boolean` ? e10 : mm(e10), t10];
  }, useSyncExternalStore: xm, useId: ug, useHostTransitionStatus: lg, useFormState: ph, useActionState: ph, useOptimistic: function(e10, t10) {
    var n10 = F();
    return M === null ? (n10.baseState = e10, [e10, n10.queue.dispatch]) : th(n10, M, e10, t10);
  }, useMemoCache: gm, useCacheRefresh: dg, useEffectEvent: xh };
  function wg(e10, t10, n10, r10) {
    t10 = e10.memoizedState, n10 = n10(r10, t10), n10 = n10 == null ? t10 : x({}, t10, n10), e10.memoizedState = n10, e10.lanes === 0 && (e10.updateQueue.baseState = n10);
  }
  var Tg = { enqueueSetState: function(e10, t10, n10) {
    e10 = e10._reactInternals;
    var r10 = r4(), i10 = Tf(r10);
    i10.payload = t10, n10 != null && (i10.callback = n10), (t10 = Ef(e10, i10, r10)) !== null && (o4(t10, e10, r10), ep(t10, e10, r10));
  }, enqueueReplaceState: function(e10, t10, n10) {
    e10 = e10._reactInternals;
    var r10 = r4(), i10 = Tf(r10);
    i10.tag = 1, i10.payload = t10, n10 != null && (i10.callback = n10), (t10 = Ef(e10, i10, r10)) !== null && (o4(t10, e10, r10), ep(t10, e10, r10));
  }, enqueueForceUpdate: function(e10, t10) {
    e10 = e10._reactInternals;
    var n10 = r4(), r10 = Tf(n10);
    r10.tag = 2, t10 != null && (r10.callback = t10), (t10 = Ef(e10, r10, n10)) !== null && (o4(t10, e10, n10), ep(t10, e10, n10));
  } };
  function Eg(e10, t10, n10, r10, i10, a10, o9) {
    return typeof (e10 = e10.stateNode).shouldComponentUpdate == `function` ? e10.shouldComponentUpdate(r10, a10, o9) : t10.prototype && t10.prototype.isPureReactComponent ? !ec(n10, r10) || !ec(i10, a10) : true;
  }
  function e_(e10, t10, n10, r10) {
    e10 = t10.state, typeof t10.componentWillReceiveProps == `function` && t10.componentWillReceiveProps(n10, r10), typeof t10.UNSAFE_componentWillReceiveProps == `function` && t10.UNSAFE_componentWillReceiveProps(n10, r10), t10.state !== e10 && Tg.enqueueReplaceState(t10, t10.state, null);
  }
  function t_(e10, t10) {
    var n10 = t10;
    if (`ref` in t10) for (var r10 in n10 = {}, t10) r10 !== `ref` && (n10[r10] = t10[r10]);
    if (e10 = e10.defaultProps) for (var i10 in n10 === t10 && (n10 = x({}, n10)), e10) n10[i10] === void 0 && (n10[i10] = e10[i10]);
    return n10;
  }
  function n_(e10) {
    al(e10);
  }
  function r_(e10) {
    console.error(e10);
  }
  function i_(e10) {
    al(e10);
  }
  function a_(e10, t10) {
    try {
      (0, e10.onUncaughtError)(t10.value, { componentStack: t10.stack });
    } catch (e11) {
      setTimeout(function() {
        throw e11;
      });
    }
  }
  function o_(e10, t10, n10) {
    try {
      (0, e10.onCaughtError)(n10.value, { componentStack: n10.stack, errorBoundary: t10.tag === 1 ? t10.stateNode : null });
    } catch (e11) {
      setTimeout(function() {
        throw e11;
      });
    }
  }
  function s_(e10, t10, n10) {
    return n10 = Tf(n10), n10.tag = 3, n10.payload = { element: null }, n10.callback = function() {
      a_(e10, t10);
    }, n10;
  }
  function c_(e10) {
    return e10 = Tf(e10), e10.tag = 3, e10;
  }
  function l_(e10, t10, n10, r10) {
    var i10 = n10.type.getDerivedStateFromError;
    if (typeof i10 == `function`) {
      var a10 = r10.value;
      e10.payload = function() {
        return i10(a10);
      }, e10.callback = function() {
        o_(t10, n10, r10);
      };
    }
    var o9 = n10.stateNode;
    o9 !== null && typeof o9.componentDidCatch == `function` && (e10.callback = function() {
      o_(t10, n10, r10), typeof i10 != `function` && (v2 === null ? v2 = /* @__PURE__ */ new Set([this]) : v2.add(this));
      var e11 = r10.stack;
      this.componentDidCatch(r10.value, { componentStack: e11 === null ? `` : e11 });
    });
  }
  function u_(e10, t10, n10, r10, i10) {
    if (n10.flags |= 32768, typeof r10 == `object` && r10 && typeof r10.then == `function`) {
      if ((t10 = n10.alternate) !== null && ad(t10, n10, i10, true), (n10 = fp.current) !== null) {
        switch (n10.tag) {
          case 31:
          case 13:
          case 19:
            return pp === null ? v4() : n10.alternate === null && J === 0 && (J = 3), n10.flags &= -257, n10.flags |= 65536, n10.lanes = i10, r10 === sf ? n10.flags |= 16384 : ((t10 = n10.updateQueue) === null ? n10.updateQueue = /* @__PURE__ */ new Set([r10]) : t10.add(r10), f3(e10, r10, i10)), false;
          case 22:
            return n10.flags |= 65536, r10 === sf ? n10.flags |= 16384 : ((t10 = n10.updateQueue) === null ? (t10 = { transitions: null, markerInstances: null, retryQueue: /* @__PURE__ */ new Set([r10]) }, n10.updateQueue = t10) : (n10 = t10.retryQueue) === null ? t10.retryQueue = /* @__PURE__ */ new Set([r10]) : n10.add(r10), f3(e10, r10, i10)), false;
        }
        throw Error(s2(435, n10.tag));
      }
      return f3(e10, r10, i10), v4(), false;
    }
    if (k) return (t10 = fp.current) === null ? (r10 !== _u && (t10 = Error(s2(423), { cause: r10 }), wu(eu(t10, n10))), e10 = e10.current.alternate, e10.flags |= 65536, i10 &= -i10, e10.lanes |= i10, r10 = eu(r10, n10), i10 = s_(e10.stateNode, r10, i10), tp(e10, i10), J !== 4 && (J = 2)) : (!(t10.flags & 65536) && (t10.flags |= 256), t10.flags |= 65536, t10.lanes = i10, r10 !== _u && (e10 = Error(s2(422), { cause: r10 }), wu(eu(e10, n10)))), false;
    var a10 = Error(s2(520), { cause: r10 });
    if (a10 = eu(a10, n10), d22 === null ? d22 = [a10] : d22.push(a10), J !== 4 && (J = 2), t10 === null) return true;
    r10 = eu(r10, n10), n10 = t10;
    do {
      switch (n10.tag) {
        case 3:
          return n10.flags |= 65536, e10 = i10 & -i10, n10.lanes |= e10, e10 = s_(n10.stateNode, r10, e10), tp(n10, e10), false;
        case 1:
          if (t10 = n10.type, a10 = n10.stateNode, !(n10.flags & 128) && (typeof t10.getDerivedStateFromError == `function` || a10 !== null && typeof a10.componentDidCatch == `function` && (v2 === null || !v2.has(a10)))) return n10.flags |= 65536, i10 &= -i10, n10.lanes |= i10, i10 = c_(i10), l_(i10, e10, n10, r10), tp(n10, i10), false;
          break;
        case 22:
          if (n10.memoizedState !== null) return n10.flags |= 65536, false;
      }
      n10 = n10.return;
    } while (n10 !== null);
    return false;
  }
  var d_ = Error(s2(461)), I = false;
  function L(e10, t10, n10, r10) {
    t10.child = e10 === null ? xf(t10, null, n10, r10) : bf(t10, e10.child, n10, r10);
  }
  function f_(e10, t10, n10, r10, i10) {
    n10 = n10.render;
    var a10 = t10.ref;
    if (`ref` in r10) {
      var o9 = {};
      for (var s9 in r10) s9 !== `ref` && (o9[s9] = r10[s9]);
    } else o9 = r10;
    return sd(t10), r10 = am(e10, t10, n10, o9, a10, i10), s9 = lm(), e10 !== null && !I ? (um(e10, t10, i10), p1(e10, t10, i10)) : (k && s9 && fu(t10), t10.flags |= 1, L(e10, t10, r10, i10), t10.child);
  }
  function p_(e10, t10, n10, r10, i10) {
    if (e10 === null) {
      var a10 = n10.type;
      return typeof a10 == `function` && !vl(a10) && a10.defaultProps === void 0 && n10.compare === null ? (t10.tag = 15, t10.type = a10, m_(e10, t10, a10, r10, i10)) : (e10 = xl(n10.type, null, r10, t10, t10.mode, i10), e10.ref = t10.ref, e10.return = t10, t10.child = e10);
    }
    if (a10 = e10.child, !m1(e10, i10)) {
      var o9 = a10.memoizedProps;
      if (n10 = n10.compare, n10 = n10 === null ? ec : n10, n10(o9, r10) && e10.ref === t10.ref) return p1(e10, t10, i10);
    }
    return t10.flags |= 1, e10 = yl(a10, r10), e10.ref = t10.ref, e10.return = t10, t10.child = e10;
  }
  function m_(e10, t10, n10, r10, i10) {
    if (e10 !== null) {
      var a10 = e10.memoizedProps;
      if (ec(a10, r10) && e10.ref === t10.ref) {
        if (I = false, t10.pendingProps = r10 = a10, m1(e10, i10)) e10.flags & 131072 && (I = true);
        else return t10.lanes = e10.lanes, p1(e10, t10, i10);
      }
    }
    return S_(e10, t10, n10, r10, i10);
  }
  function h_(e10, t10, n10, r10) {
    var i10 = r10.children, a10 = e10 === null ? null : e10.memoizedState;
    if (e10 === null && t10.stateNode === null && (t10.stateNode = { _visibility: 1, _pendingMarkers: null, _retryCache: null, _transitions: null }), r10.mode === `hidden`) {
      if (t10.flags & 128) {
        if (a10 = a10 === null ? n10 : a10.baseLanes | n10, e10 !== null) {
          for (r10 = t10.child = e10.child, i10 = 0; r10 !== null; ) i10 = i10 | r10.lanes | r10.childLanes, r10 = r10.sibling;
          r10 = i10 & ~a10;
        } else r10 = 0, t10.child = null;
        return __(e10, t10, a10, n10, r10);
      }
      if (n10 & 536870912) t10.memoizedState = { baseLanes: 0, cachePool: null }, e10 !== null && tf(t10, a10 === null ? null : a10.cachePool), a10 === null ? up() : lp(t10, a10), gp(t10);
      else return r10 = t10.lanes = 536870912, __(e10, t10, a10 === null ? n10 : a10.baseLanes | n10, n10, r10);
    } else a10 === null ? (e10 !== null && tf(t10, null), up(), _p()) : (tf(t10, a10.cachePool), lp(t10, a10), _p(), t10.memoizedState = null);
    return L(e10, t10, i10, n10), t10.child;
  }
  function g_(e10, t10) {
    return e10 !== null && e10.tag === 22 || t10.stateNode !== null || (t10.stateNode = { _visibility: 1, _pendingMarkers: null, _retryCache: null, _transitions: null }), t10.sibling;
  }
  function __(e10, t10, n10, r10, i10) {
    var a10 = ef();
    return a10 = a10 === null ? null : { parent: A._currentValue, pool: a10 }, t10.memoizedState = { baseLanes: n10, cachePool: a10 }, e10 !== null && tf(t10, null), up(), gp(t10), e10 !== null && ad(e10, t10, r10, true), t10.childLanes = i10, null;
  }
  function v_(e10, t10) {
    return t10 = i1({ mode: t10.mode, children: t10.children }, e10.mode), t10.ref = e10.ref, e10.child = t10, t10.return = e10, t10;
  }
  function y_(e10, t10, n10) {
    return bf(t10, e10.child, null, n10), e10 = v_(t10, t10.pendingProps), e10.flags |= 2, vp(t10), t10.memoizedState = null, e10;
  }
  function b_(e10, t10, n10) {
    var r10 = t10.pendingProps, i10 = !!(t10.flags & 128);
    if (t10.flags &= -129, e10 === null) {
      if (k) {
        if (r10.mode === `hidden`) return e10 = v_(t10, r10), t10.lanes = 536870912, e10.memoizedState = { baseLanes: 0, cachePool: null }, g_(null, e10);
        if (hp(t10), (e10 = O) ? (e10 = E8(e10, gu), (e10 = e10 !== null && e10.data === `&` ? e10 : null) !== null && (t10.memoizedState = { dehydrated: e10, treeContext: su === null ? null : { id: cu, overflow: lu }, retryLane: 536870912, hydrationErrors: null }, n10 = wl(e10), n10.return = t10, t10.child = n10, D = t10, O = null)) : e10 = null, e10 === null) throw vu(t10);
        return t10.lanes = 536870912, null;
      }
      return v_(t10, r10);
    }
    var a10 = e10.memoizedState;
    if (a10 !== null) {
      var o9 = a10.dehydrated;
      if (hp(t10), i10) {
        if (t10.flags & 256) t10.flags &= -257, t10 = y_(e10, t10, n10);
        else if (t10.memoizedState !== null) t10.child = e10.child, t10.flags |= 128, t10 = null;
        else throw Error(s2(558));
      } else if (I || ad(e10, t10, n10, false), i10 = (n10 & e10.childLanes) !== 0, I || i10) {
        if (sp.current === null) {
          if ((r10 = W) !== null && (o9 = rr(r10, n10)) !== 0 && o9 !== a10.retryLane) throw a10.retryLane = o9, fl(e10, o9), o4(r10, e10, o9), d_;
          v4();
        }
        t10 = y_(e10, t10, n10);
      } else e10 = a10.treeContext, O = rx(o9.nextSibling), D = t10, k = true, hu = null, gu = false, e10 !== null && mu(t10, e10), t10 = v_(t10, r10), t10.flags |= 134221824;
      return t10;
    }
    return e10 = yl(e10.child, { mode: r10.mode, children: r10.children }), e10.ref = t10.ref, t10.child = e10, e10.return = t10, e10;
  }
  function x_(e10, t10) {
    var n10 = t10.ref;
    if (n10 === null) e10 !== null && e10.ref !== null && (t10.flags |= 4194816);
    else {
      if (typeof n10 != `function` && typeof n10 != `object`) throw Error(s2(284));
      (e10 === null || e10.ref !== n10) && (t10.flags |= 4194816);
    }
  }
  function S_(e10, t10, n10, r10, i10) {
    return sd(t10), n10 = am(e10, t10, n10, r10, void 0, i10), r10 = lm(), e10 !== null && !I ? (um(e10, t10, i10), p1(e10, t10, i10)) : (k && r10 && fu(t10), t10.flags |= 1, L(e10, t10, n10, i10), t10.child);
  }
  function C_(e10, t10, n10, r10, i10, a10) {
    return sd(t10), t10.updateQueue = null, n10 = sm(t10, r10, n10, i10), om(e10), r10 = lm(), e10 !== null && !I ? (um(e10, t10, a10), p1(e10, t10, a10)) : (k && r10 && fu(t10), t10.flags |= 1, L(e10, t10, n10, a10), t10.child);
  }
  function w_(e10, t10, n10, r10, i10) {
    if (sd(t10), t10.stateNode === null) {
      var a10 = hl, o9 = n10.contextType;
      typeof o9 == `object` && o9 && (a10 = cd(o9)), a10 = new n10(r10, a10), t10.memoizedState = a10.state !== null && a10.state !== void 0 ? a10.state : null, a10.updater = Tg, t10.stateNode = a10, a10._reactInternals = t10, a10 = t10.stateNode, a10.props = r10, a10.state = t10.memoizedState, a10.refs = {}, Cf(t10), o9 = n10.contextType, a10.context = typeof o9 == `object` && o9 ? cd(o9) : hl, a10.state = t10.memoizedState, typeof (o9 = n10.getDerivedStateFromProps) == `function` && (wg(t10, n10, o9, r10), a10.state = t10.memoizedState), typeof n10.getDerivedStateFromProps == `function` || typeof a10.getSnapshotBeforeUpdate == `function` || typeof a10.UNSAFE_componentWillMount != `function` && typeof a10.componentWillMount != `function` || (o9 = a10.state, typeof a10.componentWillMount == `function` && a10.componentWillMount(), typeof a10.UNSAFE_componentWillMount == `function` && a10.UNSAFE_componentWillMount(), o9 !== a10.state && Tg.enqueueReplaceState(a10, a10.state, null), ip(t10, r10, a10, i10), rp(), a10.state = t10.memoizedState), typeof a10.componentDidMount == `function` && (t10.flags |= 4194308), r10 = true;
    } else if (e10 === null) {
      a10 = t10.stateNode;
      var s9 = t10.memoizedProps, c9 = t_(n10, s9);
      a10.props = c9;
      var l9 = a10.context, u9 = n10.contextType;
      o9 = hl, typeof u9 == `object` && u9 && (o9 = cd(u9));
      var d9 = n10.getDerivedStateFromProps;
      u9 = typeof d9 == `function` || typeof a10.getSnapshotBeforeUpdate == `function`, s9 = t10.pendingProps !== s9, u9 || typeof a10.UNSAFE_componentWillReceiveProps != `function` && typeof a10.componentWillReceiveProps != `function` || (s9 || l9 !== o9) && e_(t10, a10, r10, o9), Sf = false;
      var f9 = t10.memoizedState;
      a10.state = f9, ip(t10, r10, a10, i10), rp(), l9 = t10.memoizedState, s9 || f9 !== l9 || Sf ? (typeof d9 == `function` && (wg(t10, n10, d9, r10), l9 = t10.memoizedState), (c9 = Sf || Eg(t10, n10, c9, r10, f9, l9, o9)) ? (u9 || typeof a10.UNSAFE_componentWillMount != `function` && typeof a10.componentWillMount != `function` || (typeof a10.componentWillMount == `function` && a10.componentWillMount(), typeof a10.UNSAFE_componentWillMount == `function` && a10.UNSAFE_componentWillMount()), typeof a10.componentDidMount == `function` && (t10.flags |= 4194308)) : (typeof a10.componentDidMount == `function` && (t10.flags |= 4194308), t10.memoizedProps = r10, t10.memoizedState = l9), a10.props = r10, a10.state = l9, a10.context = o9, r10 = c9) : (typeof a10.componentDidMount == `function` && (t10.flags |= 4194308), r10 = false);
    } else {
      a10 = t10.stateNode, wf(e10, t10), o9 = t10.memoizedProps, u9 = t_(n10, o9), a10.props = u9, d9 = t10.pendingProps, f9 = a10.context, l9 = n10.contextType, c9 = hl, typeof l9 == `object` && l9 && (c9 = cd(l9)), s9 = n10.getDerivedStateFromProps, (l9 = typeof s9 == `function` || typeof a10.getSnapshotBeforeUpdate == `function`) || typeof a10.UNSAFE_componentWillReceiveProps != `function` && typeof a10.componentWillReceiveProps != `function` || (o9 !== d9 || f9 !== c9) && e_(t10, a10, r10, c9), Sf = false, f9 = t10.memoizedState, a10.state = f9, ip(t10, r10, a10, i10), rp();
      var p9 = t10.memoizedState;
      o9 !== d9 || f9 !== p9 || Sf || e10 !== null && e10.dependencies !== null && od(e10.dependencies) ? (typeof s9 == `function` && (wg(t10, n10, s9, r10), p9 = t10.memoizedState), (u9 = Sf || Eg(t10, n10, u9, r10, f9, p9, c9) || e10 !== null && e10.dependencies !== null && od(e10.dependencies)) ? (l9 || typeof a10.UNSAFE_componentWillUpdate != `function` && typeof a10.componentWillUpdate != `function` || (typeof a10.componentWillUpdate == `function` && a10.componentWillUpdate(r10, p9, c9), typeof a10.UNSAFE_componentWillUpdate == `function` && a10.UNSAFE_componentWillUpdate(r10, p9, c9)), typeof a10.componentDidUpdate == `function` && (t10.flags |= 4), typeof a10.getSnapshotBeforeUpdate == `function` && (t10.flags |= 1024)) : (typeof a10.componentDidUpdate != `function` || o9 === e10.memoizedProps && f9 === e10.memoizedState || (t10.flags |= 4), typeof a10.getSnapshotBeforeUpdate != `function` || o9 === e10.memoizedProps && f9 === e10.memoizedState || (t10.flags |= 1024), t10.memoizedProps = r10, t10.memoizedState = p9), a10.props = r10, a10.state = p9, a10.context = c9, r10 = u9) : (typeof a10.componentDidUpdate != `function` || o9 === e10.memoizedProps && f9 === e10.memoizedState || (t10.flags |= 4), typeof a10.getSnapshotBeforeUpdate != `function` || o9 === e10.memoizedProps && f9 === e10.memoizedState || (t10.flags |= 1024), r10 = false);
    }
    return a10 = r10, x_(e10, t10), r10 = !!(t10.flags & 128), a10 || r10 ? (a10 = t10.stateNode, n10 = r10 && typeof n10.getDerivedStateFromError != `function` ? null : a10.render(), t10.flags |= 1, e10 !== null && r10 ? (t10.child = bf(t10, e10.child, null, i10), t10.child = bf(t10, null, n10, i10)) : L(e10, t10, n10, i10), t10.memoizedState = a10.state, e10 = t10.child) : e10 = p1(e10, t10, i10), e10;
  }
  function T_(e10, t10, n10, r10) {
    return Su(), t10.flags |= 256, L(e10, t10, n10, r10), t10.child;
  }
  var E_ = { dehydrated: null, treeContext: null, retryLane: 0, hydrationErrors: null };
  function e1(e10) {
    return { baseLanes: e10, cachePool: nf() };
  }
  function t1(e10, t10, n10) {
    return e10 = e10 === null ? 0 : e10.childLanes & ~n10, t10 && (e10 |= l22), e10;
  }
  function n1(e10, t10, n10) {
    var r10 = t10.pendingProps, i10 = false, a10 = !!(t10.flags & 128), o9;
    if ((o9 = a10) || (o9 = e10 !== null && e10.memoizedState === null ? false : !!(yp.current & 2)), o9 && (i10 = true, t10.flags &= -129), o9 = !!(t10.flags & 32), t10.flags &= -33, e10 === null) {
      if (k) {
        if (i10 ? mp(t10) : _p(), (e10 = O) ? (e10 = E8(e10, gu), (e10 = e10 !== null && e10.data !== `&` ? e10 : null) !== null && (t10.memoizedState = { dehydrated: e10, treeContext: su === null ? null : { id: cu, overflow: lu }, retryLane: 536870912, hydrationErrors: null }, n10 = wl(e10), n10.return = t10, t10.child = n10, D = t10, O = null)) : e10 = null, e10 === null) throw vu(t10);
        return t10.lanes = tx(e10) ? 32 : 536870912, null;
      }
      return a10 = r10.children, r10 = r10.fallback, i10 ? (_p(), i10 = t10.mode, a10 = i1({ mode: `hidden`, children: a10 }, i10), r10 = Sl(r10, i10, n10, null), a10.return = t10, r10.return = t10, a10.sibling = r10, t10.child = a10, r10 = t10.child, r10.memoizedState = e1(n10), r10.childLanes = t1(e10, o9, n10), t10.memoizedState = E_, g_(null, r10)) : (mp(t10), r1(t10, a10));
    }
    var s9 = e10.memoizedState;
    if (s9 !== null) {
      var c9 = s9.dehydrated;
      if (c9 !== null) return o1(e10, t10, a10, o9, r10, c9, s9, n10);
    }
    return i10 ? (_p(), i10 = r10.fallback, a10 = t10.mode, s9 = e10.child, c9 = s9.sibling, r10 = yl(s9, { mode: `hidden`, children: r10.children }), r10.subtreeFlags = s9.subtreeFlags & 1206910976, c9 === null ? (i10 = Sl(i10, a10, n10, null), i10.flags |= 2) : i10 = yl(c9, i10), i10.return = t10, r10.return = t10, r10.sibling = i10, t10.child = r10, g_(null, r10), r10 = t10.child, (i10 = e10.child.memoizedState) === null ? i10 = e1(n10) : ((a10 = i10.cachePool) === null ? a10 = nf() : (s9 = A._currentValue, a10 = a10.parent === s9 ? a10 : { parent: s9, pool: s9 }), i10 = { baseLanes: i10.baseLanes | n10, cachePool: a10 }), r10.memoizedState = i10, r10.childLanes = t1(e10, o9, n10), t10.memoizedState = E_, g_(e10.child, r10)) : (mp(t10), n10 = e10.child, e10 = n10.sibling, n10 = yl(n10, { mode: `visible`, children: r10.children }), n10.return = t10, n10.sibling = null, e10 !== null && ((o9 = t10.deletions) === null ? (t10.deletions = [e10], t10.flags |= 16) : o9.push(e10)), t10.child = n10, t10.memoizedState = null, n10);
  }
  function r1(e10, t10) {
    return t10 = i1({ mode: `visible`, children: t10 }, e10.mode), t10.return = e10, e10.child = t10;
  }
  function i1(e10, t10) {
    return e10 = _l(22, e10, null, t10), e10.lanes = 0, e10;
  }
  function a1(e10, t10, n10) {
    return bf(t10, e10.child, null, n10), e10 = r1(t10, t10.pendingProps.children), e10.flags |= 2, t10.memoizedState = null, e10;
  }
  function o1(e10, t10, n10, r10, i10, a10, o9, c9) {
    if (n10) return t10.flags & 256 ? (mp(t10), t10.flags &= -257, a1(e10, t10, c9)) : t10.memoizedState === null ? (_p(), a10 = i10.fallback, o9 = t10.mode, i10 = i1({ mode: `visible`, children: i10.children }, o9), a10 = Sl(a10, o9, c9, null), a10.flags |= 2, i10.return = t10, a10.return = t10, i10.sibling = a10, t10.child = i10, bf(t10, e10.child, null, c9), i10 = t10.child, i10.memoizedState = e1(c9), i10.childLanes = t1(e10, r10, c9), t10.memoizedState = E_, g_(null, i10)) : (_p(), t10.child = e10.child, t10.flags |= 128, null);
    if (mp(t10), tx(a10)) {
      if (r10 = a10.nextSibling && a10.nextSibling.dataset) var l9 = r10.dgst;
      return (r10 = l9) !== `` && (i10 = Error(s2(419)), i10.stack = ``, i10.digest = r10, wu({ value: i10, source: null, stack: null })), a1(e10, t10, c9);
    }
    if (I || ad(e10, t10, c9, false), r10 = (c9 & e10.childLanes) !== 0, I || r10) {
      if (sp.current !== null) return a1(e10, t10, c9);
      if ((r10 = W) !== null && (i10 = rr(r10, c9)) !== 0 && i10 !== o9.retryLane) throw o9.retryLane = i10, fl(e10, i10), o4(r10, e10, i10), d_;
      return ex(a10) || v4(), a1(e10, t10, c9);
    }
    return ex(a10) ? (t10.flags |= 192, t10.child = e10.child, null) : (e10 = o9.treeContext, O = rx(a10.nextSibling), D = t10, k = true, hu = null, gu = false, e10 !== null && mu(t10, e10), t10 = r1(t10, i10.children), t10.flags |= 134221824, t10);
  }
  function s1(e10, t10, n10) {
    e10.lanes |= t10;
    var r10 = e10.alternate;
    r10 !== null && (r10.lanes |= t10), rd(e10.return, t10, n10);
  }
  function c1(e10) {
    for (var t10 = null; e10 !== null; ) {
      var n10 = e10.alternate;
      n10 !== null && Sp(n10) === null && (t10 = e10), e10 = e10.sibling;
    }
    return t10;
  }
  function l1(e10, t10, n10, r10, i10, a10) {
    var o9 = e10.memoizedState;
    o9 === null ? e10.memoizedState = { isBackwards: t10, rendering: null, renderingStartTime: 0, last: r10, tail: n10, tailMode: i10, treeForkCount: a10 } : (o9.isBackwards = t10, o9.rendering = null, o9.renderingStartTime = 0, o9.last = r10, o9.tail = n10, o9.tailMode = i10, o9.treeForkCount = a10);
  }
  function u1(e10) {
    var t10 = e10.child;
    for (e10.child = null; t10 !== null; ) {
      var n10 = t10.sibling;
      t10.sibling = e10.child, e10.child = t10, t10 = n10;
    }
  }
  function d1(e10, t10, n10) {
    var r10 = t10.pendingProps, i10 = r10.revealOrder, a10 = r10.tail;
    r10 = r10.children;
    var o9 = yp.current;
    if (t10.flags & 128) return bp(t10, o9), null;
    var s9 = !!(o9 & 2);
    if (s9 ? (o9 = o9 & 1 | 2, t10.flags |= 128) : o9 &= 1, bp(t10, o9), i10 === `backwards` && e10 !== null ? (u1(e10), L(e10, t10, r10, n10), u1(e10)) : L(e10, t10, r10, n10), r10 = k ? iu : 0, !s9 && e10 !== null && e10.flags & 128) e: for (e10 = t10.child; e10 !== null; ) {
      if (e10.tag === 13) e10.memoizedState !== null && s1(e10, n10, t10);
      else if (e10.tag === 19) s1(e10, n10, t10);
      else if (e10.child !== null) {
        e10.child.return = e10, e10 = e10.child;
        continue;
      }
      if (e10 === t10) break;
      for (; e10.sibling === null; ) {
        if (e10.return === null || e10.return === t10) break e;
        e10 = e10.return;
      }
      e10.sibling.return = e10.return, e10 = e10.sibling;
    }
    switch (i10) {
      case `backwards`:
        (n10 = c1(t10.child)) === null ? (i10 = t10.child, t10.child = null) : (i10 = n10.sibling, n10.sibling = null, u1(t10)), l1(t10, true, i10, null, a10, r10);
        break;
      case `unstable_legacy-backwards`:
        for (n10 = null, i10 = t10.child, t10.child = null; i10 !== null; ) {
          if ((e10 = i10.alternate) !== null && Sp(e10) === null) {
            t10.child = i10;
            break;
          }
          e10 = i10.sibling, i10.sibling = n10, n10 = i10, i10 = e10;
        }
        l1(t10, true, n10, null, a10, r10);
        break;
      case `together`:
        l1(t10, false, null, null, void 0, r10);
        break;
      case `independent`:
        t10.memoizedState = null;
        break;
      default:
        (n10 = c1(t10.child)) === null ? (i10 = t10.child, t10.child = null) : (i10 = n10.sibling, n10.sibling = null), l1(t10, false, i10, n10, a10, r10);
    }
    return t10.child;
  }
  function f1(e10, t10, n10) {
    var r10 = t10.pendingProps;
    return td(t10, t10.type, r10.value), L(e10, t10, r10.children, n10), t10.child;
  }
  function p1(e10, t10, n10) {
    if (e10 !== null && (t10.dependencies = e10.dependencies), o22 |= t10.lanes, (n10 & t10.childLanes) === 0) {
      if (e10 !== null) {
        if (ad(e10, t10, n10, false), (n10 & t10.childLanes) === 0) return null;
      } else return null;
    }
    if (e10 !== null && t10.child !== e10.child) throw Error(s2(153));
    if (t10.child !== null) {
      for (e10 = t10.child, n10 = yl(e10, e10.pendingProps), t10.child = n10, n10.return = t10; e10.sibling !== null; ) e10 = e10.sibling, n10 = n10.sibling = yl(e10, e10.pendingProps), n10.return = t10;
      n10.sibling = null;
    }
    return t10.child;
  }
  function m1(e10, t10) {
    return (e10.lanes & t10) !== 0 || !!((e10 = e10.dependencies) !== null && od(e10));
  }
  function h1(e10, t10, n10) {
    switch (t10.tag) {
      case 3:
        dt(t10, t10.stateNode.containerInfo), td(t10, A, e10.memoizedState.cache), Su();
        break;
      case 27:
      case 5:
        pt(t10);
        break;
      case 4:
        dt(t10, t10.stateNode.containerInfo);
        break;
      case 10:
        td(t10, t10.type, t10.memoizedProps.value);
        break;
      case 31:
        if (t10.memoizedState !== null) return t10.flags |= 128, hp(t10), null;
        break;
      case 13:
        var r10 = t10.memoizedState;
        if (r10 !== null) {
          if (r10.dehydrated !== null) return mp(t10), t10.flags |= 128, null;
          r10 = ad(e10, t10, n10, false);
          var i10 = t10.child.childLanes;
          return r10 || (n10 & i10) !== 0 ? n1(e10, t10, n10) : (mp(t10), (e10 = p1(e10, t10, n10)) === null ? null : e10.sibling);
        }
        mp(t10);
        break;
      case 19:
        if (t10.flags & 128) return d1(e10, t10, n10);
        if (i10 = !!(e10.flags & 128), r10 = (n10 & t10.childLanes) !== 0, r10 || (r10 = (ad(e10, t10, n10, false), (n10 & t10.childLanes) !== 0)), i10) {
          if (r10) return d1(e10, t10, n10);
          t10.flags |= 128;
        }
        if ((i10 = t10.memoizedState) !== null && (i10.rendering = null, i10.tail = null, i10.lastEffect = null), bp(t10, yp.current), r10) break;
        return null;
      case 22:
        return t10.lanes = 0, h_(e10, t10, n10, t10.pendingProps);
      case 24:
        td(t10, A, e10.memoizedState.cache);
    }
    return p1(e10, t10, n10);
  }
  function g1(e10, t10, n10) {
    if (e10 !== null) {
      if (e10.memoizedProps !== t10.pendingProps) I = true;
      else {
        if (!m1(e10, n10) && !(t10.flags & 128)) return I = false, h1(e10, t10, n10);
        I = !!(e10.flags & 131072);
      }
    } else I = false, k && t10.flags & 1048576 && du(t10, iu, t10.index);
    switch (t10.lanes = 0, t10.tag) {
      case 16:
        e: {
          var r10 = t10.pendingProps;
          if (e10 = uf(t10.elementType), t10.type = e10, typeof e10 == `function`) vl(e10) ? (r10 = t_(e10, r10), t10.tag = 1, t10 = w_(null, t10, e10, r10, n10)) : (t10.tag = 0, t10 = S_(null, t10, e10, r10, n10));
          else {
            if (e10 != null) {
              var i10 = e10.$$typeof;
              if (i10 === me) {
                t10.tag = 11, t10 = f_(null, t10, e10, r10, n10);
                break e;
              }
              if (i10 === _e) {
                t10.tag = 14, t10 = p_(null, t10, e10, r10, n10);
                break e;
              }
              if (i10 === pe) {
                t10.tag = 10, t10.type = e10, t10 = f1(null, t10, n10);
                break e;
              }
            }
            throw t10 = et(e10) || e10, Error(s2(306, t10, ``));
          }
        }
        return t10;
      case 0:
        return S_(e10, t10, t10.type, t10.pendingProps, n10);
      case 1:
        return r10 = t10.type, i10 = t_(r10, t10.pendingProps), w_(e10, t10, r10, i10, n10);
      case 3:
        e: {
          if (dt(t10, t10.stateNode.containerInfo), e10 === null) throw Error(s2(387));
          r10 = t10.pendingProps;
          var a10 = t10.memoizedState;
          i10 = a10.element, wf(e10, t10), ip(t10, r10, null, n10);
          var o9 = t10.memoizedState;
          if (r10 = o9.cache, td(t10, A, r10), r10 !== a10.cache && id(t10, [A], n10, true), rp(), r10 = o9.element, a10.isDehydrated) {
            if (a10 = { element: r10, isDehydrated: false, cache: o9.cache }, t10.updateQueue.baseState = a10, t10.memoizedState = a10, t10.flags & 256) {
              t10 = T_(e10, t10, r10, n10);
              break e;
            }
            if (r10 !== i10) {
              i10 = eu(Error(s2(424)), t10), wu(i10), t10 = T_(e10, t10, r10, n10);
              break e;
            }
            for (e10 = (e10 = t10.stateNode.containerInfo).nodeType === 9 ? e10.body : e10.nodeName === `HTML` ? e10.ownerDocument.body : e10, O = rx(e10.firstChild), D = t10, k = true, hu = null, gu = true, n10 = xf(t10, null, r10, n10), t10.child = n10; n10; ) n10.flags = n10.flags & -3 | 134221824, n10 = n10.sibling;
          } else {
            if (Su(), r10 === i10) {
              t10 = p1(e10, t10, n10);
              break e;
            }
            L(e10, t10, r10, n10);
          }
          t10 = t10.child;
        }
        return t10;
      case 26:
        return x_(e10, t10), e10 === null ? (n10 = _x(t10.type, null, t10.pendingProps, null)) ? t10.memoizedState = n10 : k || (t10.stateNode = sb(t10.type, t10.pendingProps, lt.current, t10)) : t10.memoizedState = _x(t10.type, e10.memoizedProps, t10.pendingProps, e10.memoizedState), null;
      case 27:
        return pt(t10), e10 === null && k && (r10 = t10.stateNode = cx(t10.type, t10.pendingProps, lt.current), D = t10, gu = true, i10 = O, gb(t10.type) ? (ix = i10, O = rx(r10.firstChild)) : O = i10), L(e10, t10, t10.pendingProps.children, n10), x_(e10, t10), e10 === null && (t10.flags |= 4194304), t10.child;
      case 5:
        return e10 === null && k && ((i10 = r10 = O) && ((r10 = w8(r10, t10.type, t10.pendingProps, gu)) === null ? i10 = false : (t10.stateNode = r10, D = t10, O = rx(r10.firstChild), gu = false, i10 = true)), i10 || vu(t10)), pt(t10), i10 = t10.type, a10 = t10.pendingProps, o9 = e10 === null ? null : e10.memoizedProps, r10 = a10.children, cb(i10, a10) ? r10 = null : o9 !== null && cb(i10, o9) && (t10.flags |= 32), t10.memoizedState !== null && (i10 = am(e10, t10, cm, null, null, n10), v5._currentValue = i10), x_(e10, t10), L(e10, t10, r10, n10), t10.child;
      case 6:
        return e10 === null && k && ((e10 = n10 = O) && ((n10 = T8(n10, t10.pendingProps, gu)) === null ? e10 = false : (t10.stateNode = n10, D = t10, O = null, e10 = true)), e10 || vu(t10)), null;
      case 13:
        return n1(e10, t10, n10);
      case 4:
        return dt(t10, t10.stateNode.containerInfo), r10 = t10.pendingProps, e10 === null ? t10.child = bf(t10, null, r10, n10) : L(e10, t10, r10, n10), t10.child;
      case 11:
        return f_(e10, t10, t10.type, t10.pendingProps, n10);
      case 7:
        return r10 = t10.pendingProps, x_(e10, t10), L(e10, t10, r10, n10), t10.child;
      case 8:
      case 12:
        return L(e10, t10, t10.pendingProps.children, n10), t10.child;
      case 10:
        return f1(e10, t10, n10);
      case 9:
        return i10 = t10.type._context, r10 = t10.pendingProps.children, sd(t10), i10 = cd(i10), r10 = r10(i10), t10.flags |= 1, L(e10, t10, r10, n10), t10.child;
      case 14:
        return p_(e10, t10, t10.type, t10.pendingProps, n10);
      case 15:
        return m_(e10, t10, t10.type, t10.pendingProps, n10);
      case 19:
        return d1(e10, t10, n10);
      case 31:
        return b_(e10, t10, n10);
      case 22:
        return h_(e10, t10, n10, t10.pendingProps);
      case 24:
        return sd(t10), r10 = cd(A), e10 === null ? ((i10 = ef()) === null && (i10 = W, a10 = md(), i10.pooledCache = a10, a10.refCount++, a10 !== null && (i10.pooledCacheLanes |= n10), i10 = a10), t10.memoizedState = { parent: r10, cache: i10 }, Cf(t10), td(t10, A, i10)) : ((e10.lanes & n10) !== 0 && (wf(e10, t10), ip(t10, null, null, n10), rp()), i10 = e10.memoizedState, a10 = t10.memoizedState, i10.parent === r10 ? (r10 = a10.cache, td(t10, A, r10), r10 !== i10.cache && id(t10, [A], n10, true)) : (i10 = { parent: r10, cache: r10 }, t10.memoizedState = i10, t10.lanes === 0 && (t10.memoizedState = t10.updateQueue.baseState = i10), td(t10, A, r10))), L(e10, t10, t10.pendingProps.children, n10), t10.child;
      case 30:
        return t10.stateNode === null && (t10.stateNode = { autoName: null, paired: null, clones: null, ref: null }), (r10 = t10.pendingProps).name != null && r10.name !== `auto` ? t10.flags |= e10 === null ? 18882560 : 18874368 : k && fu(t10), e10 !== null && e10.memoizedProps.name !== r10.name ? t10.flags |= 4194816 : x_(e10, t10), L(e10, t10, r10.children, n10), t10.child;
      case 29:
        throw t10.pendingProps;
    }
    throw Error(s2(156, t10.tag));
  }
  function _1(e10) {
    e10.flags |= 4;
  }
  function v1(e10, t10, n10, r10, i10) {
    var a10;
    if ((a10 = !!(e10.mode & 32)) && (a10 = n10 === null ? a5(t10, r10) : a5(t10, r10) && (r10.src !== n10.src || r10.srcSet !== n10.srcSet)), a10) {
      if (e10.flags |= 16777216, (i10 & 335544128) === i10) {
        if (e10.stateNode.complete) e10.flags |= 8192;
        else if (h4()) e10.flags |= 8192;
        else throw df = sf, af;
      }
    } else e10.flags &= -16777217;
  }
  function y1(e10, t10) {
    if (t10.type !== `stylesheet` || t10.state.loading & 4) e10.flags &= -16777217;
    else if (e10.flags |= 16777216, !o5(t10)) {
      if (h4()) e10.flags |= 8192;
      else throw df = sf, af;
    }
  }
  function b1(e10, t10) {
    t10 !== null && (e10.flags |= 4), e10.flags & 16384 && (t10 = e10.tag === 22 ? 536870912 : wn(), e10.lanes |= t10, u22 |= t10);
  }
  function x1(e10, t10) {
    if (!k) switch (e10.tailMode) {
      case `visible`:
        break;
      case `collapsed`:
        for (var n10 = e10.tail, r10 = null; n10 !== null; ) n10.alternate !== null && (r10 = n10), n10 = n10.sibling;
        r10 === null ? t10 || e10.tail === null ? e10.tail = null : e10.tail.sibling = null : r10.sibling = null;
        break;
      default:
        for (t10 = e10.tail, n10 = null; t10 !== null; ) t10.alternate !== null && (n10 = t10), t10 = t10.sibling;
        n10 === null ? e10.tail = null : n10.sibling = null;
    }
  }
  function R(e10) {
    var t10 = e10.alternate !== null && e10.alternate.child === e10.child, n10 = 0, r10 = 0;
    if (t10) for (var i10 = e10.child; i10 !== null; ) n10 |= i10.lanes | i10.childLanes, r10 |= i10.subtreeFlags & 1206910976, r10 |= i10.flags & 1206910976, i10.return = e10, i10 = i10.sibling;
    else for (i10 = e10.child; i10 !== null; ) n10 |= i10.lanes | i10.childLanes, r10 |= i10.subtreeFlags, r10 |= i10.flags, i10.return = e10, i10 = i10.sibling;
    return e10.subtreeFlags |= r10, e10.childLanes = n10, t10;
  }
  function S1(e10, t10, n10) {
    var r10 = t10.pendingProps;
    switch (pu(t10), t10.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
      case 1:
        return R(t10), null;
      case 3:
        return n10 = t10.stateNode, r10 = null, e10 !== null && (r10 = e10.memoizedState.cache), t10.memoizedState.cache !== r10 && (t10.flags |= 2048), nd(A), ft(), n10.pendingContext && (n10.context = n10.pendingContext, n10.pendingContext = null), (e10 === null || e10.child === null) && (xu(t10) ? _1(t10) : e10 === null || e10.memoizedState.isDehydrated && !(t10.flags & 256) || (t10.flags |= 1024, Cu())), R(t10), null;
      case 26:
        var i10 = t10.type, a10 = t10.memoizedState;
        return e10 === null ? (_1(t10), a10 === null ? (R(t10), v1(t10, i10, null, r10, n10)) : (R(t10), y1(t10, a10))) : a10 ? a10 === e10.memoizedState ? (R(t10), t10.flags &= -16777217) : (_1(t10), R(t10), y1(t10, a10)) : ((e10 = e10.memoizedProps) !== r10 && _1(t10), R(t10), v1(t10, i10, e10, r10, n10)), null;
      case 27:
        if (mt(t10), n10 = lt.current, i10 = t10.type, e10 !== null && t10.stateNode != null) e10.memoizedProps !== r10 && _1(t10);
        else {
          if (!r10) {
            if (t10.stateNode === null) throw Error(s2(166));
            return R(t10), t10.subtreeFlags &= -33554433, null;
          }
          e10 = st.current, xu(t10) ? yu(t10, e10) : (e10 = cx(i10, r10, n10), t10.stateNode = e10, _1(t10));
        }
        return R(t10), t10.subtreeFlags &= -33554433, null;
      case 5:
        if (mt(t10), i10 = t10.type, e10 !== null && t10.stateNode != null) e10.memoizedProps !== r10 && _1(t10);
        else {
          if (!r10) {
            if (t10.stateNode === null) throw Error(s2(166));
            return R(t10), t10.subtreeFlags &= -33554433, null;
          }
          if (a10 = st.current, xu(t10)) yu(t10, a10);
          else {
            var o9 = ib(lt.current);
            switch (a10) {
              case 1:
                a10 = o9.createElementNS(`http://www.w3.org/2000/svg`, i10);
                break;
              case 2:
                a10 = o9.createElementNS(`http://www.w3.org/1998/Math/MathML`, i10);
                break;
              default:
                switch (i10) {
                  case `svg`:
                    a10 = o9.createElementNS(`http://www.w3.org/2000/svg`, i10);
                    break;
                  case `math`:
                    a10 = o9.createElementNS(`http://www.w3.org/1998/Math/MathML`, i10);
                    break;
                  case `script`:
                    a10 = o9.createElement(`div`), a10.innerHTML = `<script><\/script>`, a10 = a10.removeChild(a10.firstChild);
                    break;
                  case `select`:
                    a10 = typeof r10.is == `string` ? o9.createElement(`select`, { is: r10.is }) : o9.createElement(`select`), r10.multiple ? a10.multiple = true : r10.size && (a10.size = r10.size);
                    break;
                  default:
                    a10 = typeof r10.is == `string` ? o9.createElement(i10, { is: r10.is }) : o9.createElement(i10);
                }
            }
            a10[lr] = t10, a10[ur] = r10;
            e: for (o9 = t10.child; o9 !== null; ) {
              if (o9.tag === 5 || o9.tag === 6) a10.appendChild(o9.stateNode);
              else if (o9.tag !== 4 && o9.tag !== 27 && o9.child !== null) {
                o9.child.return = o9, o9 = o9.child;
                continue;
              }
              if (o9 === t10) break;
              for (; o9.sibling === null; ) {
                if (o9.return === null || o9.return === t10) break e;
                o9 = o9.return;
              }
              o9.sibling.return = o9.return, o9 = o9.sibling;
            }
            switch (t10.stateNode = a10, $(a10, i10, r10), i10) {
              case `button`:
              case `input`:
              case `select`:
              case `textarea`:
                r10 = !!r10.autoFocus;
                break;
              case `img`:
                r10 = true;
                break;
              default:
                r10 = false;
            }
            r10 && _1(t10);
          }
        }
        return R(t10), t10.subtreeFlags &= -33554433, v1(t10, t10.type, e10 === null ? null : e10.memoizedProps, t10.pendingProps, n10), null;
      case 6:
        if (e10 && t10.stateNode != null) e10.memoizedProps !== r10 && _1(t10);
        else {
          if (typeof r10 != `string` && t10.stateNode === null) throw Error(s2(166));
          if (e10 = lt.current, xu(t10)) {
            if (e10 = t10.stateNode, n10 = t10.memoizedProps, r10 = null, (i10 = D) !== null) switch (i10.tag) {
              case 27:
              case 5:
                r10 = i10.memoizedProps;
            }
            e10[lr] = t10, (e10 = !!(e10.nodeValue === n10 || r10 !== null && true === r10.suppressHydrationWarning || C6(e10.nodeValue, n10))) || vu(t10, true);
          } else e10 = ib(e10).createTextNode(r10), e10[lr] = t10, t10.stateNode = e10;
        }
        return R(t10), null;
      case 31:
        if (n10 = t10.memoizedState, e10 === null || e10.memoizedState !== null) {
          if (r10 = xu(t10), n10 !== null) {
            if (e10 === null) {
              if (!r10) throw Error(s2(318));
              if (e10 = t10.memoizedState, !(e10 = e10 === null ? null : e10.dehydrated)) throw Error(s2(557));
              e10[lr] = t10;
            } else Su(), !(t10.flags & 128) && (t10.memoizedState = null), t10.flags |= 4;
            R(t10), e10 = false;
          } else n10 = Cu(), e10 !== null && e10.memoizedState !== null && (e10.memoizedState.hydrationErrors = n10), e10 = true;
          if (!e10) return t10.flags & 256 ? (vp(t10), t10) : (vp(t10), null);
          if (t10.flags & 128) throw Error(s2(558));
        }
        return R(t10), null;
      case 13:
        if (r10 = t10.memoizedState, e10 === null || e10.memoizedState !== null && e10.memoizedState.dehydrated !== null) {
          if (i10 = xu(t10), r10 !== null && r10.dehydrated !== null) {
            if (e10 === null) {
              if (!i10) throw Error(s2(318));
              if (i10 = t10.memoizedState, !(i10 = i10 === null ? null : i10.dehydrated)) throw Error(s2(317));
              i10[lr] = t10;
            } else Su(), !(t10.flags & 128) && (t10.memoizedState = null), t10.flags |= 4;
            R(t10), i10 = false;
          } else i10 = Cu(), e10 !== null && e10.memoizedState !== null && (e10.memoizedState.hydrationErrors = i10), i10 = true;
          if (!i10) return t10.flags & 256 ? (vp(t10), t10) : (vp(t10), null);
        }
        return vp(t10), t10.flags & 128 ? (t10.lanes = n10, t10) : (n10 = r10 !== null, e10 = e10 !== null && e10.memoizedState !== null, n10 && (r10 = t10.child, i10 = null, r10.alternate !== null && r10.alternate.memoizedState !== null && r10.alternate.memoizedState.cachePool !== null && (i10 = r10.alternate.memoizedState.cachePool.pool), a10 = null, r10.memoizedState !== null && r10.memoizedState.cachePool !== null && (a10 = r10.memoizedState.cachePool.pool), a10 !== i10 && (r10.flags |= 2048)), n10 !== e10 && n10 && (t10.child.flags |= 8192), b1(t10, t10.updateQueue), R(t10), null);
      case 4:
        return ft(), e10 === null && p6(t10.stateNode.containerInfo), t10.flags |= 67108864, R(t10), null;
      case 10:
        return nd(t10.type), R(t10), null;
      case 19:
        if (xp(t10), (r10 = t10.memoizedState) === null) return R(t10), null;
        if (i10 = !!(t10.flags & 128), (a10 = r10.rendering) === null) {
          if (i10) x1(r10, false);
          else {
            if (J !== 0 || e10 !== null && e10.flags & 128) for (e10 = t10.child; e10 !== null; ) {
              if ((a10 = Sp(e10)) !== null) {
                for (t10.flags |= 128, x1(r10, false), e10 = a10.updateQueue, t10.updateQueue = e10, b1(t10, e10), t10.subtreeFlags = 0, e10 = n10, n10 = t10.child; n10 !== null; ) bl(n10, e10), n10 = n10.sibling;
                return bp(t10, yp.current & 1 | 2), k && uu(t10, r10.treeForkCount), t10.child;
              }
              e10 = e10.sibling;
            }
            r10.tail !== null && en() > g2 && (t10.flags |= 128, i10 = true, x1(r10, false), t10.lanes = 4194304);
          }
        } else {
          if (!i10) {
            if ((e10 = Sp(a10)) !== null) {
              if (t10.flags |= 128, i10 = true, e10 = e10.updateQueue, t10.updateQueue = e10, b1(t10, e10), x1(r10, true), r10.tail === null && r10.tailMode !== `collapsed` && r10.tailMode !== `visible` && !a10.alternate && !k) return R(t10), null;
            } else 2 * en() - r10.renderingStartTime > g2 && n10 !== 536870912 && (t10.flags |= 128, i10 = true, x1(r10, false), t10.lanes = 4194304);
          }
          r10.isBackwards ? (a10.sibling = t10.child, t10.child = a10) : ((e10 = r10.last) === null ? t10.child = a10 : e10.sibling = a10, r10.last = a10);
        }
        if (r10.tail !== null) {
          e10 = r10.tail;
          e: {
            for (n10 = e10; n10 !== null; ) {
              if (n10.alternate !== null) {
                n10 = false;
                break e;
              }
              n10 = n10.sibling;
            }
            n10 = true;
          }
          return r10.rendering = e10, r10.tail = e10.sibling, r10.renderingStartTime = en(), e10.sibling = null, a10 = yp.current, a10 = i10 ? a10 & 1 | 2 : a10 & 1, r10.tailMode === `visible` || r10.tailMode === `collapsed` || !n10 || k ? bp(t10, a10) : (n10 = a10, w(fp, t10), w(yp, n10), pp === null && (pp = t10)), k && uu(t10, r10.treeForkCount), e10;
        }
        return R(t10), null;
      case 22:
      case 23:
        return vp(t10), dp(), r10 = t10.memoizedState !== null, e10 === null ? r10 && (t10.flags |= 8192) : e10.memoizedState !== null !== r10 && (t10.flags |= 8192), r10 ? n10 & 536870912 && !(t10.flags & 128) && (R(t10), t10.subtreeFlags & 6 && (t10.flags |= 8192)) : R(t10), (n10 = t10.updateQueue) !== null && b1(t10, n10.retryQueue), n10 = null, e10 !== null && e10.memoizedState !== null && e10.memoizedState.cachePool !== null && (n10 = e10.memoizedState.cachePool.pool), r10 = null, t10.memoizedState !== null && t10.memoizedState.cachePool !== null && (r10 = t10.memoizedState.cachePool.pool), r10 !== n10 && (t10.flags |= 2048), e10 !== null && ot(Ed), null;
      case 24:
        return n10 = null, e10 !== null && (n10 = e10.memoizedState.cache), t10.memoizedState.cache !== n10 && (t10.flags |= 2048), nd(A), R(t10), null;
      case 25:
        return null;
      case 30:
        return t10.flags |= 33554432, R(t10), null;
    }
    throw Error(s2(156, t10.tag));
  }
  function C1(e10, t10) {
    switch (pu(t10), t10.tag) {
      case 1:
        return (e10 = t10.flags) & 65536 ? (t10.flags = e10 & -65537 | 128, t10) : null;
      case 3:
        return nd(A), ft(), (e10 = t10.flags) & 65536 && !(e10 & 128) ? (t10.flags = e10 & -65537 | 128, t10) : null;
      case 26:
      case 27:
      case 5:
        return mt(t10), null;
      case 31:
        if (t10.memoizedState !== null) {
          if (vp(t10), t10.alternate === null) throw Error(s2(340));
          Su();
        }
        return (e10 = t10.flags) & 65536 ? (t10.flags = e10 & -65537 | 128, t10) : null;
      case 13:
        if (vp(t10), (e10 = t10.memoizedState) !== null && e10.dehydrated !== null) {
          if (t10.alternate === null) throw Error(s2(340));
          Su();
        }
        return (e10 = t10.flags) & 65536 ? (t10.flags = e10 & -65537 | 128, t10) : null;
      case 19:
        return xp(t10), (e10 = t10.flags) & 65536 ? (t10.flags = e10 & -65537 | 128, (e10 = t10.memoizedState) !== null && (e10.rendering = null, e10.tail = null), t10.flags |= 4, t10) : null;
      case 4:
        return ft(), null;
      case 10:
        return nd(t10.type), null;
      case 22:
      case 23:
        return vp(t10), dp(), e10 !== null && ot(Ed), (e10 = t10.flags) & 65536 ? (t10.flags = e10 & -65537 | 128, t10) : null;
      case 24:
        return nd(A), null;
      default:
        return null;
    }
  }
  function w1(e10, t10) {
    switch (pu(t10), t10.tag) {
      case 3:
        nd(A), ft();
        break;
      case 26:
      case 27:
      case 5:
        mt(t10);
        break;
      case 4:
        ft();
        break;
      case 31:
        t10.memoizedState !== null && vp(t10);
        break;
      case 13:
        vp(t10);
        break;
      case 19:
        xp(t10);
        break;
      case 10:
        nd(t10.type);
        break;
      case 22:
      case 23:
        vp(t10), dp(), e10 !== null && ot(Ed);
        break;
      case 24:
        nd(A);
    }
  }
  function T1(e10, t10) {
    try {
      var n10 = t10.updateQueue, r10 = n10 === null ? null : n10.lastEffect;
      if (r10 !== null) {
        var i10 = r10.next;
        n10 = i10;
        do {
          if ((n10.tag & e10) === e10) {
            r10 = void 0;
            var a10 = n10.create, o9 = n10.inst;
            r10 = a10(), o9.destroy = r10;
          }
          n10 = n10.next;
        } while (n10 !== i10);
      }
    } catch (e11) {
      X(t10, t10.return, e11);
    }
  }
  function E1(e10, t10, n10) {
    try {
      var r10 = t10.updateQueue, i10 = r10 === null ? null : r10.lastEffect;
      if (i10 !== null) {
        var a10 = i10.next;
        r10 = a10;
        do {
          if ((r10.tag & e10) === e10) {
            var o9 = r10.inst, s9 = o9.destroy;
            if (s9 !== void 0) {
              o9.destroy = void 0, i10 = t10;
              var c9 = n10, l9 = s9;
              try {
                l9();
              } catch (e11) {
                X(i10, c9, e11);
              }
            }
          }
          r10 = r10.next;
        } while (r10 !== a10);
      }
    } catch (e11) {
      X(t10, t10.return, e11);
    }
  }
  function e0(e10) {
    var t10 = e10.updateQueue;
    if (t10 !== null) {
      var n10 = e10.stateNode;
      try {
        op(t10, n10);
      } catch (t11) {
        X(e10, e10.return, t11);
      }
    }
  }
  function t0(e10, t10, n10) {
    n10.props = t_(e10.type, e10.memoizedProps), n10.state = e10.memoizedState;
    try {
      n10.componentWillUnmount();
    } catch (n11) {
      X(e10, t10, n11);
    }
  }
  function n0(e10, t10) {
    try {
      var n10 = e10.ref;
      if (n10 !== null) {
        switch (e10.tag) {
          case 26:
          case 27:
          case 5:
            var r10 = e10.stateNode;
            break;
          case 30:
            var i10 = e10.stateNode, a10 = nl(e10.memoizedProps, i10);
            (i10.ref === null || i10.ref.name !== a10) && (i10.ref = t8(a10)), r10 = i10.ref;
            break;
          case 7:
            if (e10.stateNode === null) {
              var o9 = new n8(e10);
              h(e10.child, false, y8, o9, void 0, void 0), e10.stateNode = o9;
            }
            r10 = e10.stateNode;
            break;
          default:
            r10 = e10.stateNode;
        }
        typeof n10 == `function` ? e10.refCleanup = n10(r10) : n10.current = r10;
      }
    } catch (n11) {
      X(e10, t10, n11);
    }
  }
  function r0(e10, t10) {
    var n10 = e10.ref, r10 = e10.refCleanup;
    if (n10 !== null) {
      if (typeof r10 == `function`) try {
        r10();
      } catch (n11) {
        X(e10, t10, n11);
      } finally {
        e10.refCleanup = null, (e10 = e10.alternate) != null && (e10.refCleanup = null);
      }
      else if (typeof n10 == `function`) try {
        n10(null);
      } catch (n11) {
        X(e10, t10, n11);
      }
      else n10.current = null;
    }
  }
  function i0(e10, t10) {
    if ((e10.tag === 5 || e10.tag === 27 || e10.tag === 6) && e10.alternate === null && t10 !== null) for (var n10 = 0; n10 < t10.length; n10++) x8(e10.stateNode, t10[n10]);
  }
  function a0(e10) {
    for (var t10 = e10.return; t10 !== null && (c0(t10) && x8(e10.stateNode, t10.stateNode), !s0(t10)); ) t10 = t10.return;
  }
  function o0(e10) {
    for (var t10 = e10.return; t10 !== null && (c0(t10) && S8(e10.stateNode, t10.stateNode), !s0(t10)); ) t10 = t10.return;
  }
  function s0(e10) {
    return e10.tag === 5 || e10.tag === 3 || e10.tag === 27;
  }
  function c0(e10) {
    return e10 && e10.tag === 7 && e10.stateNode !== null;
  }
  function l0(e10) {
    var t10 = e10.type, n10 = e10.memoizedProps, r10 = e10.stateNode;
    try {
      switch (t10) {
        case `button`:
        case `input`:
        case `select`:
        case `textarea`:
          n10.autoFocus && r10.focus();
          break;
        case `img`:
          n10.src ? r10.src = n10.src : n10.srcSet && (r10.srcset = n10.srcSet);
      }
    } catch (t11) {
      X(e10, e10.return, t11);
    }
  }
  function u0(e10, t10, n10) {
    try {
      var r10 = e10.stateNode;
      E6(r10, e10.type, n10, t10), r10[ur] = t10;
    } catch (t11) {
      X(e10, e10.return, t11);
    }
  }
  function d0(e10) {
    return e10.tag === 5 || e10.tag === 3 || e10.tag === 26 || e10.tag === 27 && gb(e10.type) || e10.tag === 4;
  }
  function f0(e10) {
    e: for (; ; ) {
      for (; e10.sibling === null; ) {
        if (e10.return === null || d0(e10.return)) return null;
        e10 = e10.return;
      }
      for (e10.sibling.return = e10.return, e10 = e10.sibling; e10.tag !== 5 && e10.tag !== 6 && e10.tag !== 18; ) {
        if (e10.tag === 27 && gb(e10.type) || e10.flags & 2 || e10.child === null || e10.tag === 4) continue e;
        e10.child.return = e10, e10 = e10.child;
      }
      if (!(e10.flags & 2)) return e10.stateNode;
    }
  }
  function p0(e10, t10, n10, r10) {
    var i10 = e10.tag;
    if (i10 === 5 || i10 === 6) i10 = e10.stateNode, t10 ? (n10.nodeType === 9 ? n10.body : n10.nodeName === `HTML` ? n10.ownerDocument.body : n10).insertBefore(i10, t10) : ((t10 = n10.nodeType === 9 ? n10.body : n10.nodeName === `HTML` ? n10.ownerDocument.body : n10).appendChild(i10), (n10 = n10._reactRootContainer) != null || t10.onclick !== null || (t10.onclick = ra)), i0(e10, r10), E = true;
    else if (i10 !== 4 && (i10 === 27 && (i0(e10, r10), r10 = null, gb(e10.type) && (n10 = e10.stateNode, t10 = null)), (e10 = e10.child) !== null)) for (p0(e10, t10, n10, r10), e10 = e10.sibling; e10 !== null; ) p0(e10, t10, n10, r10), e10 = e10.sibling;
  }
  function m0(e10, t10, n10, r10) {
    var i10 = e10.tag;
    if (i10 === 5 || i10 === 6) i10 = e10.stateNode, t10 ? n10.insertBefore(i10, t10) : n10.appendChild(i10), i0(e10, r10), E = true;
    else if (i10 !== 4 && (i10 === 27 && (i0(e10, r10), r10 = null, gb(e10.type) && (n10 = e10.stateNode)), (e10 = e10.child) !== null)) for (m0(e10, t10, n10, r10), e10 = e10.sibling; e10 !== null; ) m0(e10, t10, n10, r10), e10 = e10.sibling;
  }
  function h0(e10) {
    var t10 = e10.stateNode, n10 = e10.memoizedProps;
    try {
      for (var r10 = e10.type, i10 = t10.attributes; i10.length; ) t10.removeAttributeNode(i10[0]);
      $(t10, r10, n10), t10[lr] = e10, t10[ur] = n10;
    } catch (t11) {
      X(e10, e10.return, t11);
    }
  }
  var g0 = false, _0 = null;
  function v0(e10) {
    (e10.tag === 30 || e10.subtreeFlags & 33554432) && (g0 = true);
  }
  var y0 = null;
  function b0() {
    var e10 = y0;
    return y0 = null, e10;
  }
  var x0 = 0;
  function S0(e10, t10, n10, r10, i10) {
    return x0 = 0, C0(e10.child, t10, n10, r10, i10);
  }
  function C0(e10, t10, n10, r10, i10) {
    for (var a10 = false; e10 !== null; ) {
      if (e10.tag === 5) {
        var o9 = e10.stateNode;
        if (r10 !== null) {
          var s9 = Sb(o9);
          r10.push(s9), s9.view && (a10 = true);
        } else a10 || Sb(o9).view && (a10 = true);
        g0 = true, yb(o9, x0 === 0 ? t10 : t10 + `_` + x0, n10), x0++;
      } else e10.tag === 22 && e10.memoizedState !== null || e10.tag === 30 && i10 || C0(e10.child, t10, n10, r10, i10) && (a10 = true);
      e10 = e10.sibling;
    }
    return a10;
  }
  function w0(e10, t10) {
    for (; e10 !== null; ) e10.tag === 5 ? bb(e10.stateNode, e10.memoizedProps) : e10.tag === 22 && e10.memoizedState !== null || e10.tag === 30 && t10 || w0(e10.child, t10), e10 = e10.sibling;
  }
  function T0(e10) {
    if (e10.subtreeFlags & 18874368) for (e10 = e10.child; e10 !== null; ) {
      if ((e10.tag !== 22 || e10.memoizedState === null) && (T0(e10), e10.tag === 30 && e10.flags & 18874368 && e10.stateNode.paired)) {
        var t10 = e10.memoizedProps;
        if (t10.name == null || t10.name === `auto`) throw Error(s2(544));
        var n10 = t10.name;
        (t10 = il(t10.default, t10.share)) !== `none` && (S0(e10, n10, t10, null, false) || w0(e10.child, false));
      }
      e10 = e10.sibling;
    }
  }
  function E0(e10, t10) {
    if (e10.tag === 30) {
      var n10 = e10.stateNode, r10 = e10.memoizedProps, i10 = nl(r10, n10), a10 = il(r10.default, n10.paired ? r10.share : r10.enter);
      a10 === `none` ? T0(e10) : S0(e10, i10, a10, null, false) ? (T0(e10), n10.paired || t10 || a4(e10, r10.onEnter)) : w0(e10.child, false);
    } else if (e10.subtreeFlags & 33554432) for (e10 = e10.child; e10 !== null; ) E0(e10, t10), e10 = e10.sibling;
    else T0(e10);
  }
  function ev(e10) {
    if (_0 !== null && _0.size !== 0) {
      var t10 = _0;
      if (e10.subtreeFlags & 18874368) for (e10 = e10.child; e10 !== null; ) {
        if (e10.tag !== 22 || e10.memoizedState === null) {
          if (e10.tag === 30 && e10.flags & 18874368) {
            var n10 = e10.memoizedProps, r10 = n10.name;
            if (r10 != null && r10 !== `auto`) {
              var i10 = t10.get(r10);
              if (i10 !== void 0) {
                var a10 = il(n10.default, n10.share);
                if (a10 !== `none` && (S0(e10, r10, a10, null, false) ? (a10 = e10.stateNode, i10.paired = a10, a10.paired = i10, a4(e10, n10.onShare)) : w0(e10.child, false)), t10.delete(r10), t10.size === 0) break;
              }
            }
          }
          ev(e10);
        }
        e10 = e10.sibling;
      }
    }
  }
  function tv(e10) {
    if (e10.tag === 30) {
      var t10 = e10.memoizedProps, n10 = nl(t10, e10.stateNode), r10 = _0 === null ? void 0 : _0.get(n10), i10 = il(t10.default, r10 === void 0 ? t10.exit : t10.share);
      i10 !== `none` && (S0(e10, n10, i10, null, false) ? r10 === void 0 ? a4(e10, t10.onExit) : (i10 = e10.stateNode, r10.paired = i10, i10.paired = r10, _0.delete(n10), a4(e10, t10.onShare)) : w0(e10.child, false)), _0 !== null && ev(e10);
    } else if (e10.subtreeFlags & 33554432) for (e10 = e10.child; e10 !== null; ) tv(e10), e10 = e10.sibling;
    else _0 !== null && ev(e10);
  }
  function nv(e10) {
    for (e10 = e10.child; e10 !== null; ) {
      if (e10.tag === 30) {
        var t10 = e10.memoizedProps, n10 = nl(t10, e10.stateNode);
        t10 = il(t10.default, t10.update), e10.flags &= -5, t10 !== `none` && S0(e10, n10, t10, e10.memoizedState = [], false);
      } else e10.subtreeFlags & 33554432 && nv(e10);
      e10 = e10.sibling;
    }
  }
  function rv(e10) {
    if (e10.subtreeFlags & 18874368) for (e10 = e10.child; e10 !== null; ) {
      if (e10.tag !== 22 || e10.memoizedState === null) {
        if (e10.tag === 30 && e10.flags & 18874368) {
          var t10 = e10.stateNode;
          t10.paired !== null && (t10.paired = null, w0(e10.child, false));
        }
        rv(e10);
      }
      e10 = e10.sibling;
    }
  }
  function iv(e10) {
    if (e10.tag === 30) e10.stateNode.paired = null, w0(e10.child, false), rv(e10);
    else if (e10.subtreeFlags & 33554432) for (e10 = e10.child; e10 !== null; ) iv(e10), e10 = e10.sibling;
    else rv(e10);
  }
  function av(e10) {
    for (e10 = e10.child; e10 !== null; ) e10.tag === 30 ? w0(e10.child, false) : e10.subtreeFlags & 33554432 && av(e10), e10 = e10.sibling;
  }
  function ov(e10, t10, n10, r10, i10, a10, o9) {
    for (var s9 = false; t10 !== null; ) {
      if (t10.tag === 5) {
        var c9 = t10.stateNode;
        if (a10 !== null && x0 < a10.length) {
          var l9 = a10[x0], u9 = Sb(c9);
          (l9.view || u9.view) && (s9 = true);
          var d9;
          if (d9 = !(e10.flags & 4)) {
            if (u9.clip) d9 = true;
            else {
              d9 = l9.rect;
              var f9 = u9.rect;
              d9 = d9.y !== f9.y || d9.x !== f9.x || d9.height !== f9.height || d9.width !== f9.width;
            }
          }
          d9 && (e10.flags |= 4), u9.abs ? u9 = !l9.abs : (l9 = l9.rect, u9 = u9.rect, u9 = l9.height !== u9.height || l9.width !== u9.width), u9 && (e10.flags |= 32);
        } else e10.flags |= 32;
        e10.flags & 4 && yb(c9, x0 === 0 ? n10 : n10 + `_` + x0, i10), s9 && e10.flags & 4 || (y0 === null && (y0 = []), y0.push(c9, x0 === 0 ? r10 : r10 + `_` + x0, t10.memoizedProps)), x0++;
      } else (t10.tag !== 22 || t10.memoizedState === null) && (t10.tag === 30 && o9 ? e10.flags |= t10.flags & 32 : ov(e10, t10.child, n10, r10, i10, a10, o9) && (s9 = true));
      t10 = t10.sibling;
    }
    return s9;
  }
  function sv(e10, t10) {
    for (e10 = e10.child; e10 !== null; ) {
      if (e10.tag === 30) {
        var n10 = e10.memoizedProps, r10 = e10.stateNode, i10 = nl(n10, r10), a10 = il(n10.default, n10.update);
        if (t10) {
          r10 = r10.clones;
          var o9 = r10 === null ? null : r10.map(Cb);
        } else o9 = e10.memoizedState, e10.memoizedState = null;
        r10 = e10;
        var s9 = e10.child;
        x0 = 0, i10 = ov(r10, s9, i10, i10, a10, o9, false), e10.flags & 4 && i10 && (t10 || a4(e10, n10.onUpdate));
      } else e10.subtreeFlags & 33554432 && sv(e10, t10);
      e10 = e10.sibling;
    }
  }
  var z = false, B = false, cv = false, lv = false, uv = typeof WeakSet == `function` ? WeakSet : Set, V = null, dv = false, fv = false, pv = false, mv = false;
  function hv(e10, t10, n10) {
    if (e10 = e10.containerInfo, nb = e7, e10 = ac(e10), oc(e10)) {
      if (`selectionStart` in e10) var r10 = { start: e10.selectionStart, end: e10.selectionEnd };
      else e: {
        r10 = (r10 = e10.ownerDocument) && r10.defaultView || window;
        var i10 = r10.getSelection && r10.getSelection();
        if (i10 && i10.rangeCount !== 0) {
          r10 = i10.anchorNode;
          var a10 = i10.anchorOffset, o9 = i10.focusNode;
          i10 = i10.focusOffset;
          try {
            r10.nodeType, o9.nodeType;
          } catch {
            r10 = null;
            break e;
          }
          var s9 = 0, c9 = -1, l9 = -1, u9 = 0, d9 = 0, f9 = e10, p9 = null;
          t: for (; ; ) {
            for (var m9; f9 !== r10 || a10 !== 0 && f9.nodeType !== 3 || (c9 = s9 + a10), f9 !== o9 || i10 !== 0 && f9.nodeType !== 3 || (l9 = s9 + i10), f9.nodeType === 3 && (s9 += f9.nodeValue.length), (m9 = f9.firstChild) !== null; ) p9 = f9, f9 = m9;
            for (; ; ) {
              if (f9 === e10) break t;
              if (p9 === r10 && ++u9 === a10 && (c9 = s9), p9 === o9 && ++d9 === i10 && (l9 = s9), (m9 = f9.nextSibling) !== null) break;
              f9 = p9, p9 = f9.parentNode;
            }
            f9 = m9;
          }
          r10 = c9 === -1 || l9 === -1 ? null : { start: c9, end: l9 };
        } else r10 = null;
      }
      r10 || (r10 = { start: 0, end: 0 });
    } else r10 = null;
    for (rb = { focusedElem: e10, selectionRange: r10 }, e7 = false, n10 = (n10 & 335544064) === n10, V = t10, t10 = n10 ? 9270 : 1024; V !== null; ) {
      if (e10 = V, n10 && (r10 = e10.deletions) !== null) for (a10 = 0; a10 < r10.length; a10++) n10 && tv(r10[a10]);
      if (e10.alternate === null && e10.flags & 2) n10 && v0(e10), gv(n10);
      else {
        if (e10.tag === 22) {
          if (r10 = e10.alternate, e10.memoizedState !== null) {
            r10 !== null && r10.memoizedState === null && n10 && tv(r10), gv(n10);
            continue;
          }
          if (r10 !== null && r10.memoizedState !== null) {
            n10 && v0(e10), gv(n10);
            continue;
          }
        }
        r10 = e10.child, (e10.subtreeFlags & t10) !== 0 && r10 !== null ? (r10.return = e10, V = r10) : (n10 && nv(e10), gv(n10));
      }
    }
    _0 = null;
  }
  function gv(e10) {
    for (; V !== null; ) {
      var t10 = V, n10 = e10, r10 = t10.alternate, i10 = t10.flags;
      switch (t10.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (i10 & 1024 && r10 !== null) {
            n10 = void 0, i10 = r10.memoizedProps, r10 = r10.memoizedState;
            var a10 = t10.stateNode;
            try {
              var o9 = t_(t10.type, i10);
              n10 = a10.getSnapshotBeforeUpdate(o9, r10), a10.__reactInternalSnapshotBeforeUpdate = n10;
            } catch (e11) {
              X(t10, t10.return, e11);
            }
          }
          break;
        case 3:
          if (i10 & 1024) {
            if (r10 = t10.stateNode.containerInfo, (n10 = r10.nodeType) === 9) C8(r10);
            else if (n10 === 1) switch (r10.nodeName) {
              case `HEAD`:
              case `HTML`:
              case `BODY`:
                C8(r10);
                break;
              default:
                r10.textContent = ``;
            }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          n10 && r10 !== null && (n10 = nl(r10.memoizedProps, r10.stateNode), i10 = t10.memoizedProps, (i10 = il(i10.default, i10.update)) !== `none` && S0(r10, n10, i10, r10.memoizedState = [], true));
          break;
        default:
          if (i10 & 1024) throw Error(s2(163));
      }
      if ((r10 = t10.sibling) !== null) {
        r10.return = t10.return, V = r10;
        break;
      }
      V = t10.return;
    }
  }
  function _v(e10, t10, n10) {
    var r10 = n10.flags;
    switch (n10.tag) {
      case 0:
      case 11:
      case 15:
        ly(e10, n10), r10 & 4 && T1(5, n10);
        break;
      case 1:
        if (ly(e10, n10), r10 & 4) {
          if (e10 = n10.stateNode, t10 === null) try {
            e10.componentDidMount();
          } catch (e11) {
            X(n10, n10.return, e11);
          }
          else {
            var i10 = t_(n10.type, t10.memoizedProps);
            t10 = t10.memoizedState;
            try {
              e10.componentDidUpdate(i10, t10, e10.__reactInternalSnapshotBeforeUpdate);
            } catch (e11) {
              X(n10, n10.return, e11);
            }
          }
        }
        r10 & 64 && e0(n10), r10 & 512 && n0(n10, n10.return);
        break;
      case 3:
        if (ly(e10, n10), r10 & 64 && (e10 = n10.updateQueue) !== null) {
          if (t10 = null, n10.child !== null) switch (n10.child.tag) {
            case 27:
            case 5:
            case 1:
              t10 = n10.child.stateNode;
          }
          try {
            op(e10, t10);
          } catch (e11) {
            X(n10, n10.return, e11);
          }
        }
        break;
      case 27:
        t10 === null && r10 & 4 && h0(n10);
      case 26:
      case 5:
        ly(e10, n10), t10 === null && r10 & 4 && l0(n10), r10 & 512 && n0(n10, n10.return);
        break;
      case 12:
        ly(e10, n10);
        break;
      case 31:
        ly(e10, n10), r10 & 4 && Tv(e10, n10);
        break;
      case 13:
        ly(e10, n10), r10 & 4 && Ev(e10, n10), r10 & 64 && (e10 = n10.memoizedState) !== null && (e10 = e10.dehydrated) !== null && (n10 = h3.bind(null, n10), nx(e10, n10));
        break;
      case 22:
        if (!(r10 = n10.memoizedState !== null || z)) {
          var a10 = t10 !== null && t10.memoizedState !== null || B;
          t10 = z, i10 = B, z = r10, (B = a10) && !i10 ? (r10 = 2, n10.subtreeFlags & 8772 && (r10 |= 1), dy(e10, n10, r10)) : ly(e10, n10), z = t10, B = i10;
        }
        break;
      case 30:
        ly(e10, n10), r10 & 512 && n0(n10, n10.return);
        break;
      case 7:
        r10 & 512 && n0(n10, n10.return);
      default:
        ly(e10, n10);
    }
  }
  function vv(e10, t10) {
    for (e10 = e10.child; e10 !== null; ) yv(e10, t10), e10 = e10.sibling;
  }
  function yv(e10, t10) {
    switch (e10.tag) {
      case 5:
      case 26:
        try {
          var n10 = e10.stateNode;
          if (t10) {
            var r10 = n10.style;
            typeof r10.setProperty == `function` ? r10.setProperty(`display`, `none`, `important`) : r10.display = `none`;
          } else {
            var i10 = e10.stateNode, a10 = e10.memoizedProps.style, o9 = a10 != null && a10.hasOwnProperty(`display`) ? a10.display : null;
            i10.style.display = o9 == null || typeof o9 == `boolean` ? `` : (`` + o9).trim();
          }
        } catch (t11) {
          X(e10, e10.return, t11);
        }
        bv(e10, t10);
        break;
      case 6:
        try {
          e10.stateNode.nodeValue = t10 ? `` : e10.memoizedProps, E = true;
        } catch (t11) {
          X(e10, e10.return, t11);
        }
        break;
      case 18:
        try {
          var s9 = e10.stateNode;
          t10 ? vb(s9, true) : vb(e10.stateNode, false);
        } catch (t11) {
          X(e10, e10.return, t11);
        }
        break;
      case 22:
      case 23:
        e10.memoizedState === null && vv(e10, t10);
        break;
      default:
        vv(e10, t10);
    }
  }
  function bv(e10, t10) {
    if (e10.subtreeFlags & 67108864) for (e10 = e10.child; e10 !== null; ) {
      e: {
        var n10 = e10, r10 = t10;
        switch (n10.tag) {
          case 4:
            yv(n10, r10);
            break e;
          case 22:
            n10.memoizedState === null && bv(n10, r10);
            break e;
          default:
            bv(n10, r10);
        }
      }
      e10 = e10.sibling;
    }
  }
  function xv(e10) {
    var t10 = e10.alternate;
    t10 !== null && (e10.alternate = null, xv(t10)), e10.child = null, e10.deletions = null, e10.sibling = null, e10.tag === 5 && (t10 = e10.stateNode) !== null && vr(t10), e10.stateNode = null, e10.return = null, e10.dependencies = null, e10.memoizedProps = null, e10.memoizedState = null, e10.pendingProps = null, e10.stateNode = null, e10.updateQueue = null;
  }
  var H = null, Sv = false;
  function Cv(e10, t10, n10) {
    for (n10 = n10.child; n10 !== null; ) wv(e10, t10, n10), n10 = n10.sibling;
  }
  function wv(e10, t10, n10) {
    if (dn && typeof dn.onCommitFiberUnmount == `function`) try {
      dn.onCommitFiberUnmount(un, n10);
    } catch {
    }
    switch (n10.tag) {
      case 26:
        B || r0(n10, t10), Cv(e10, t10, n10), n10.memoizedState ? n10.memoizedState.count-- : n10.stateNode && !B && (n10 = n10.stateNode).parentNode.removeChild(n10);
        break;
      case 27:
        B || r0(n10, t10), o0(n10);
        var r10 = H, i10 = Sv;
        gb(n10.type) && (H = n10.stateNode, Sv = false), Cv(e10, t10, n10), lx(n10.stateNode, n10.type, n10.memoizedProps), H = r10, Sv = i10;
        break;
      case 5:
        B || r0(n10, t10), o0(n10);
      case 6:
        if (n10.tag === 6 && o0(n10), r10 = H, i10 = Sv, H = null, Cv(e10, t10, n10), H = r10, Sv = i10, H !== null) {
          if (Sv) try {
            (H.nodeType === 9 ? H.body : H.nodeName === `HTML` ? H.ownerDocument.body : H).removeChild(n10.stateNode), E = true;
          } catch (e11) {
            X(n10, t10, e11);
          }
          else try {
            H.removeChild(n10.stateNode), E = true;
          } catch (e11) {
            X(n10, t10, e11);
          }
        }
        break;
      case 18:
        H !== null && (Sv ? (e10 = H, _b(e10.nodeType === 9 ? e10.body : e10.nodeName === `HTML` ? e10.ownerDocument.body : e10, n10.stateNode), E7(e10)) : _b(H, n10.stateNode));
        break;
      case 4:
        r10 = H, i10 = Sv, H = n10.stateNode.containerInfo, Sv = true, Cv(e10, t10, n10), H = r10, Sv = i10;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        E1(2, n10, t10), B || E1(4, n10, t10), Cv(e10, t10, n10);
        break;
      case 1:
        B || (r0(n10, t10), typeof (r10 = n10.stateNode).componentWillUnmount == `function` && t0(n10, t10, r10)), Cv(e10, t10, n10);
        break;
      case 21:
        Cv(e10, t10, n10);
        break;
      case 22:
        B = (r10 = B) || n10.memoizedState !== null, Cv(e10, t10, n10), B = r10;
        break;
      case 30:
        r0(n10, t10), Cv(e10, t10, n10);
        break;
      case 7:
        B || r0(n10, t10), Cv(e10, t10, n10);
        break;
      default:
        Cv(e10, t10, n10);
    }
  }
  function Tv(e10, t10) {
    if (t10.memoizedState === null && (e10 = t10.alternate) !== null && (e10 = e10.memoizedState) !== null) {
      e10 = e10.dehydrated;
      try {
        E7(e10);
      } catch (e11) {
        X(t10, t10.return, e11);
      }
    }
  }
  function Ev(e10, t10) {
    if (t10.memoizedState === null && (e10 = t10.alternate) !== null && (e10 = e10.memoizedState) !== null && (e10 = e10.dehydrated) !== null) try {
      E7(e10);
    } catch (e11) {
      X(t10, t10.return, e11);
    }
  }
  function ey(e10) {
    switch (e10.tag) {
      case 31:
      case 13:
      case 19:
        var t10 = e10.stateNode;
        return t10 === null && (t10 = e10.stateNode = new uv()), t10;
      case 22:
        return e10 = e10.stateNode, (t10 = e10._retryCache) === null && (t10 = e10._retryCache = new uv()), t10;
      default:
        throw Error(s2(435, e10.tag));
    }
  }
  function ty(e10, t10) {
    var n10 = ey(e10);
    t10.forEach(function(t11) {
      if (!n10.has(t11)) {
        n10.add(t11);
        var r10 = g3.bind(null, e10, t11);
        t11.then(r10, r10);
      }
    });
  }
  function ny(e10, t10, n10) {
    var r10 = t10.deletions;
    if (r10 !== null) for (var i10 = 0; i10 < r10.length; i10++) {
      var a10 = r10[i10], o9 = e10, c9 = t10, l9 = c9;
      e: for (; l9 !== null; ) {
        switch (l9.tag) {
          case 27:
            if (gb(l9.type)) {
              H = l9.stateNode, Sv = false;
              break e;
            }
            break;
          case 5:
            H = l9.stateNode, Sv = false;
            break e;
          case 3:
          case 4:
            H = l9.stateNode.containerInfo, Sv = true;
            break e;
        }
        l9 = l9.return;
      }
      if (H === null) throw Error(s2(160));
      wv(o9, c9, a10), H = null, Sv = false, (o9 = a10.alternate) !== null && (o9.return = null), a10.return = null;
    }
    if (t10.subtreeFlags & 13886) for (t10 = t10.child; t10 !== null; ) iy(t10, e10, n10), t10 = t10.sibling;
  }
  var ry = null;
  function iy(e10, t10, n10) {
    var r10 = e10.alternate, i10 = e10.flags;
    switch (e10.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (i10 & 4 && (r10 = e10.updateQueue, (r10 = r10 === null ? null : r10.events) !== null)) for (var a10 = 0; a10 < r10.length; a10++) {
          var o9 = r10[a10];
          o9.ref.impl = o9.nextImpl;
        }
        ny(t10, e10, n10), ay(e10), i10 & 4 && (E1(3, e10, e10.return), T1(3, e10), E1(5, e10, e10.return));
        break;
      case 1:
        ny(t10, e10, n10), ay(e10), i10 & 512 && (B || r10 === null || r0(r10, r10.return)), i10 & 64 && z && (e10 = e10.updateQueue) !== null && (t10 = e10.callbacks) !== null && (n10 = e10.shared.hiddenCallbacks, e10.shared.hiddenCallbacks = n10 === null ? t10 : n10.concat(t10));
        break;
      case 26:
        if (a10 = ry, ny(t10, e10, n10), ay(e10), i10 & 512 && (B || r10 === null || r0(r10, r10.return)), i10 & 4) {
          if (i10 = r10 === null ? null : r10.memoizedState, n10 = e10.memoizedState, r10 === null) {
            if (n10 === null) {
              if (e10.stateNode === null) {
                if (z) e10.stateNode = sb(e10.type, e10.memoizedProps, t10.containerInfo, e10);
                else {
                  e: {
                    t10 = e10.type, n10 = e10.memoizedProps, i10 = a10.ownerDocument || a10;
                    t: switch (t10) {
                      case `title`:
                        (!(r10 = i10.getElementsByTagName(`title`)[0]) || r10[gr] || r10[lr] || r10.namespaceURI === `http://www.w3.org/2000/svg` || r10.hasAttribute(`itemprop`)) && (r10 = i10.createElement(t10), i10.head.insertBefore(r10, i10.querySelector(`head > title`))), $(r10, t10, n10), r10[lr] = e10, T(r10), t10 = r10;
                        break e;
                      case `link`:
                        if (a10 = n5(`link`, `href`, i10).get(t10 + (n10.href || ``))) {
                          for (o9 = 0; o9 < a10.length; o9++) if ((r10 = a10[o9]).getAttribute(`href`) === (n10.href == null || n10.href === `` ? null : n10.href) && r10.getAttribute(`rel`) === (n10.rel == null ? null : n10.rel) && r10.getAttribute(`title`) === (n10.title == null ? null : n10.title) && r10.getAttribute(`crossorigin`) === (n10.crossOrigin == null ? null : n10.crossOrigin)) {
                            a10.splice(o9, 1);
                            break t;
                          }
                        }
                        r10 = i10.createElement(t10), $(r10, t10, n10), i10.head.appendChild(r10);
                        break;
                      case `meta`:
                        if (a10 = n5(`meta`, `content`, i10).get(t10 + (n10.content || ``))) {
                          for (o9 = 0; o9 < a10.length; o9++) if ((r10 = a10[o9]).getAttribute(`content`) === (n10.content == null ? null : `` + n10.content) && r10.getAttribute(`name`) === (n10.name == null ? null : n10.name) && r10.getAttribute(`property`) === (n10.property == null ? null : n10.property) && r10.getAttribute(`http-equiv`) === (n10.httpEquiv == null ? null : n10.httpEquiv) && r10.getAttribute(`charset`) === (n10.charSet == null ? null : n10.charSet)) {
                            a10.splice(o9, 1);
                            break t;
                          }
                        }
                        r10 = i10.createElement(t10), $(r10, t10, n10), i10.head.appendChild(r10);
                        break;
                      default:
                        throw Error(s2(468, t10));
                    }
                    r10[lr] = e10, T(r10), t10 = r10;
                  }
                  e10.stateNode = t10;
                }
              } else z || r5(a10, e10.type, e10.stateNode);
            } else e10.stateNode = wx(a10, n10, e10.memoizedProps);
          } else i10 === n10 ? n10 === null && e10.stateNode !== null && u0(e10, e10.memoizedProps, r10.memoizedProps) : (i10 === null ? (t10 = r10.stateNode) === null || B || t10.parentNode.removeChild(t10) : i10.count--, n10 === null ? z || r5(a10, e10.type, e10.stateNode) : wx(a10, n10, e10.memoizedProps));
        }
        break;
      case 27:
        ny(t10, e10, n10), ay(e10), i10 & 512 && (B || r10 === null || r0(r10, r10.return)), r10 !== null && i10 & 4 && u0(e10, e10.memoizedProps, r10.memoizedProps);
        break;
      case 5:
        if (a10 = cv, cv = false, ny(t10, e10, n10), cv = a10, ay(e10), i10 & 512 && (B || r10 === null || r0(r10, r10.return)), e10.flags & 32) {
          t10 = e10.stateNode;
          try {
            Si(t10, ``), E = true;
          } catch (t11) {
            X(e10, e10.return, t11);
          }
        }
        i10 & 4 && e10.stateNode != null && (t10 = e10.memoizedProps, u0(e10, t10, r10 === null ? t10 : r10.memoizedProps)), i10 & 1024 && (lv = true);
        break;
      case 6:
        if (ny(t10, e10, n10), ay(e10), i10 & 4) {
          if (e10.stateNode === null) throw Error(s2(162));
          t10 = e10.memoizedProps, n10 = e10.stateNode;
          try {
            n10.nodeValue = t10, E = true;
          } catch (t11) {
            X(e10, e10.return, t11);
          }
        }
        break;
      case 3:
        if (E = false, t5 = null, a10 = ry, ry = px(t10.containerInfo), ny(t10, e10, n10), ry = a10, ay(e10), i10 & 4 && r10 !== null && r10.memoizedState.isDehydrated) try {
          E7(t10.containerInfo);
        } catch (t11) {
          X(e10, e10.return, t11);
        }
        lv && (lv = false, oy(e10)), E = false;
        break;
      case 4:
        i10 = cv, cv = z, r10 = ai(), a10 = ry, ry = px(e10.stateNode.containerInfo), ny(t10, e10, n10), ay(e10), ry = a10, E && fv && (pv = true), E = r10, cv = i10;
        break;
      case 12:
        ny(t10, e10, n10), ay(e10);
        break;
      case 31:
        ny(t10, e10, n10), ay(e10), i10 & 4 && (t10 = e10.updateQueue) !== null && (e10.updateQueue = null, ty(e10, t10));
        break;
      case 13:
        ny(t10, e10, n10), ay(e10), e10.child.flags & 8192 && e10.memoizedState !== null != (r10 !== null && r10.memoizedState !== null) && (m2 = en()), i10 & 4 && (t10 = e10.updateQueue) !== null && (e10.updateQueue = null, ty(e10, t10));
        break;
      case 22:
        a10 = e10.memoizedState !== null, o9 = r10 !== null && r10.memoizedState !== null;
        var c9 = z, l9 = B, u9 = cv;
        z = c9 || a10, cv = u9 || a10, B = l9 || o9, ny(t10, e10, n10), B = l9, cv = u9, z = c9, ay(e10), i10 & 8192 && (t10 = e10.stateNode, t10._visibility = a10 ? t10._visibility & -2 : t10._visibility | 1, !a10 || r10 === null || o9 || z || B || (t10 = o9 || B, n10 = z, r10 = B, z = a10 || z, B = t10, uy(e10, 2), z = n10, B = r10), !a10 && cv || vv(e10, a10)), i10 & 4 && (t10 = e10.updateQueue) !== null && (n10 = t10.retryQueue) !== null && (t10.retryQueue = null, ty(e10, n10));
        break;
      case 19:
        ny(t10, e10, n10), ay(e10), i10 & 4 && (t10 = e10.updateQueue) !== null && (e10.updateQueue = null, ty(e10, t10));
        break;
      case 30:
        i10 & 512 && (B || r10 === null || r0(r10, r10.return)), i10 = ai(), a10 = fv, o9 = (n10 & 335544064) === n10, c9 = e10.memoizedProps, fv = o9 && il(c9.default, c9.update) !== `none`, ny(t10, e10, n10), ay(e10), o9 && r10 !== null && E && (e10.flags |= 4), fv = a10, E = i10;
        break;
      case 21:
        break;
      case 7:
        i10 & 512 && (B || r10 === null || r0(r10, r10.return)), r10 && r10.stateNode !== null && (r10.stateNode._fragmentFiber = e10);
      default:
        ny(t10, e10, n10), ay(e10);
    }
  }
  function ay(e10) {
    var t10 = e10.flags;
    if (t10 & 2) {
      try {
        for (var n10, r10 = e10.return; r10 !== null; ) {
          if (d0(r10)) {
            n10 = r10;
            break;
          }
          r10 = r10.return;
        }
        r10 = null;
        for (var i10 = e10.return; i10 !== null; ) {
          if (c0(i10)) {
            var a10 = i10.stateNode;
            r10 === null ? r10 = [a10] : r10.push(a10);
          }
          if (s0(i10)) break;
          i10 = i10.return;
        }
        var o9 = r10;
        if (n10 == null) throw Error(s2(160));
        switch (n10.tag) {
          case 27:
            var c9 = n10.stateNode;
            m0(e10, f0(e10), c9, o9);
            break;
          case 5:
            var l9 = n10.stateNode;
            n10.flags & 32 && (Si(l9, ``), n10.flags &= -33), m0(e10, f0(e10), l9, o9);
            break;
          case 3:
          case 4:
            var u9 = n10.stateNode.containerInfo;
            p0(e10, f0(e10), u9, o9);
            break;
          default:
            throw Error(s2(161));
        }
      } catch (t11) {
        X(e10, e10.return, t11);
      }
      e10.flags &= -3;
    }
    t10 & 4096 && (e10.flags &= -4097);
  }
  function oy(e10) {
    if (e10.subtreeFlags & 1024) for (e10 = e10.child; e10 !== null; ) {
      var t10 = e10;
      oy(t10), t10.tag === 5 && t10.flags & 1024 && (t10 = t10.stateNode, e7 = true, t10.reset(), e7 = false), e10 = e10.sibling;
    }
  }
  function sy(e10, t10) {
    if (t10.subtreeFlags & 9270) for (t10 = t10.child; t10 !== null; ) cy(t10, e10), t10 = t10.sibling;
    else sv(t10, false);
  }
  function cy(e10, t10) {
    var n10 = e10.alternate;
    if (n10 === null) E0(e10, false);
    else switch (e10.tag) {
      case 3:
        if (mv = dv = false, b0(), sy(t10, e10), !dv && !pv) {
          if ((e10 = y0) !== null) for (var r10 = 0; r10 < e10.length; r10 += 3) {
            n10 = e10[r10];
            var i10 = e10[r10 + 1];
            bb(n10, e10[r10 + 2]), (n10 = n10.ownerDocument.documentElement) !== null && n10.animate({ opacity: [0, 0], pointerEvents: [`none`, `none`] }, { duration: 0, fill: `forwards`, pseudoElement: `::view-transition-group(` + i10 + `)` });
          }
          e10 = t10.containerInfo, (e10 = e10.nodeType === 9 ? e10.documentElement : e10.ownerDocument.documentElement) !== null && e10.style.viewTransitionName === `` && (e10.style.viewTransitionName = `none`, e10.animate({ opacity: [0, 0], pointerEvents: [`none`, `none`] }, { duration: 0, fill: `forwards`, pseudoElement: `::view-transition-group(root)` }), e10.animate({ width: [0, 0], height: [0, 0] }, { duration: 0, fill: `forwards`, pseudoElement: `::view-transition` })), mv = true;
        }
        y0 = null;
        break;
      case 5:
        sy(t10, e10);
        break;
      case 4:
        r10 = dv, dv = false, sy(t10, e10), dv && (pv = true), dv = r10;
        break;
      case 22:
        e10.memoizedState === null && (n10.memoizedState === null ? sy(t10, e10) : E0(e10, false));
        break;
      case 30:
        r10 = dv, i10 = b0(), dv = false, sy(t10, e10), dv && (e10.flags |= 4);
        var a10 = e10.memoizedProps, o9 = e10.stateNode;
        t10 = nl(a10, o9), o9 = nl(n10.memoizedProps, o9);
        var s9 = il(a10.default, a10.update);
        s9 === `none` ? t10 = false : (a10 = n10.memoizedState, n10.memoizedState = null, n10 = e10.child, x0 = 0, t10 = ov(e10, n10, t10, o9, s9, a10, true), x0 !== (a10 === null ? 0 : a10.length) && (e10.flags |= 32)), e10.flags & 4 && t10 ? (a4(e10, e10.memoizedProps.onUpdate), y0 = i10) : i10 !== null && (i10.push.apply(i10, y0), y0 = i10), dv = e10.flags & 32 ? true : r10;
        break;
      default:
        sy(t10, e10);
    }
  }
  function ly(e10, t10) {
    if (t10.subtreeFlags & 8772) for (t10 = t10.child; t10 !== null; ) _v(e10, t10.alternate, t10), t10 = t10.sibling;
  }
  function uy(e10, t10) {
    for (e10 = e10.child; e10 !== null; ) {
      var n10 = e10, r10 = t10;
      switch (n10.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          E1(4, n10, n10.return), uy(n10, r10);
          break;
        case 1:
          r0(n10, n10.return);
          var i10 = n10.stateNode;
          typeof i10.componentWillUnmount == `function` && t0(n10, n10.return, i10), uy(n10, r10);
          break;
        case 27:
          r10 & 2 && lx(n10.stateNode, n10.type, n10.memoizedProps);
        case 5:
          r0(n10, n10.return), n10.tag !== 5 && n10.tag !== 27 || o0(n10), uy(n10, r10);
          break;
        case 6:
          o0(n10);
          break;
        case 26:
          r0(n10, n10.return), i10 = n10.stateNode, n10.memoizedState !== null || i10 === null || B || i10.parentNode.removeChild(i10), uy(n10, r10);
          break;
        case 22:
          n10.memoizedState === null && uy(n10, r10);
          break;
        case 30:
          r0(n10, n10.return), uy(n10, r10);
          break;
        case 7:
          r0(n10, n10.return);
        default:
          uy(n10, r10);
      }
      e10 = e10.sibling;
    }
  }
  function dy(e10, t10, n10) {
    for (n10 = t10.subtreeFlags & 8772 ? n10 : n10 & -2, t10 = t10.child; t10 !== null; ) {
      var r10 = t10.alternate, i10 = e10, a10 = t10, o9 = a10.flags, s9 = !!(n10 & 1);
      switch (a10.tag) {
        case 0:
        case 11:
        case 15:
          dy(i10, a10, n10), T1(4, a10);
          break;
        case 1:
          if (dy(i10, a10, n10), r10 = a10, typeof (i10 = r10.stateNode).componentDidMount == `function`) try {
            i10.componentDidMount();
          } catch (e11) {
            X(r10, r10.return, e11);
          }
          if (r10 = a10, (i10 = r10.updateQueue) !== null) {
            var c9 = r10.stateNode;
            try {
              var l9 = i10.shared.hiddenCallbacks;
              if (l9 !== null) for (i10.shared.hiddenCallbacks = null, i10 = 0; i10 < l9.length; i10++) ap(l9[i10], c9);
            } catch (e11) {
              X(r10, r10.return, e11);
            }
          }
          s9 && o9 & 64 && e0(a10), n0(a10, a10.return);
          break;
        case 27:
          n10 & 2 && h0(a10);
        case 5:
          a10.tag !== 5 && a10.tag !== 27 || a0(a10), dy(i10, a10, n10), s9 && r10 === null && o9 & 4 && l0(a10), n0(a10, a10.return);
          break;
        case 6:
          a0(a10);
          break;
        case 26:
          c9 = a10.stateNode, a10.memoizedState !== null || c9 === null || z || r5(px(c9.ownerDocument), a10.type, c9), dy(i10, a10, n10), s9 && r10 === null && o9 & 4 && l0(a10), n0(a10, a10.return);
          break;
        case 12:
          dy(i10, a10, n10);
          break;
        case 31:
          dy(i10, a10, n10), s9 && o9 & 4 && Tv(i10, a10);
          break;
        case 13:
          dy(i10, a10, n10), s9 && o9 & 4 && Ev(i10, a10);
          break;
        case 22:
          a10.memoizedState === null && dy(i10, a10, n10), n0(a10, a10.return);
          break;
        case 30:
          dy(i10, a10, n10), n0(a10, a10.return);
          break;
        case 7:
          n0(a10, a10.return);
        default:
          dy(i10, a10, n10);
      }
      t10 = t10.sibling;
    }
  }
  function fy(e10, t10) {
    var n10 = null;
    e10 !== null && e10.memoizedState !== null && e10.memoizedState.cachePool !== null && (n10 = e10.memoizedState.cachePool.pool), e10 = null, t10.memoizedState !== null && t10.memoizedState.cachePool !== null && (e10 = t10.memoizedState.cachePool.pool), e10 !== n10 && (e10 != null && e10.refCount++, n10 != null && hd(n10));
  }
  function py(e10, t10) {
    e10 = null, t10.alternate !== null && (e10 = t10.alternate.memoizedState.cache), (t10 = t10.memoizedState.cache) !== e10 && (t10.refCount++, e10 != null && hd(e10));
  }
  function my(e10, t10, n10, r10) {
    var i10 = (n10 & 335544064) === n10;
    if (t10.subtreeFlags & (i10 ? 10262 : 10256)) for (t10 = t10.child; t10 !== null; ) hy(e10, t10, n10, r10), t10 = t10.sibling;
    else i10 && av(t10);
  }
  function hy(e10, t10, n10, r10) {
    var i10 = (n10 & 335544064) === n10;
    i10 && t10.alternate === null && t10.return !== null && t10.return.alternate !== null && iv(t10);
    var a10 = t10.flags;
    switch (t10.tag) {
      case 0:
      case 11:
      case 15:
        my(e10, t10, n10, r10), a10 & 2048 && T1(9, t10);
        break;
      case 1:
        my(e10, t10, n10, r10);
        break;
      case 3:
        my(e10, t10, n10, r10), i10 && mv && (e10 = e10.containerInfo, (e10 = e10.nodeType === 9 ? e10.body : e10.nodeName === `HTML` ? e10.ownerDocument.body : e10).style.viewTransitionName === `root` && (e10.style.viewTransitionName = ``), (e10 = e10.ownerDocument.documentElement) !== null && e10.style.viewTransitionName === `none` && (e10.style.viewTransitionName = ``)), a10 & 2048 && (a10 = null, t10.alternate !== null && (a10 = t10.alternate.memoizedState.cache), (t10 = t10.memoizedState.cache) !== a10 && (t10.refCount++, a10 != null && hd(a10)));
        break;
      case 12:
        if (a10 & 2048) {
          my(e10, t10, n10, r10), a10 = t10.stateNode;
          try {
            var o9 = t10.memoizedProps, s9 = o9.id, c9 = o9.onPostCommit;
            typeof c9 == `function` && c9(s9, t10.alternate === null ? `mount` : `update`, a10.passiveEffectDuration, -0);
          } catch (e11) {
            X(t10, t10.return, e11);
          }
        } else my(e10, t10, n10, r10);
        break;
      case 31:
      case 13:
        my(e10, t10, n10, r10);
        break;
      case 23:
        break;
      case 22:
        o9 = t10.stateNode, s9 = t10.alternate, t10.memoizedState === null ? (i10 && s9 !== null && s9.memoizedState !== null && iv(t10), o9._visibility & 2 ? my(e10, t10, n10, r10) : (o9._visibility |= 2, gy(e10, t10, n10, r10, !!(t10.subtreeFlags & 10256) || false))) : (i10 && s9 !== null && s9.memoizedState === null && iv(s9), o9._visibility & 2 ? my(e10, t10, n10, r10) : _y(e10, t10)), a10 & 2048 && fy(s9, t10);
        break;
      case 24:
        my(e10, t10, n10, r10), a10 & 2048 && py(t10.alternate, t10);
        break;
      case 30:
        i10 && (a10 = t10.alternate) !== null && (w0(a10.child, true), w0(t10.child, true)), my(e10, t10, n10, r10);
        break;
      default:
        my(e10, t10, n10, r10);
    }
  }
  function gy(e10, t10, n10, r10, i10) {
    for (i10 && (i10 = !!(t10.subtreeFlags & 10256) || false), t10 = t10.child; t10 !== null; ) {
      var a10 = e10, o9 = t10, s9 = n10, c9 = r10, l9 = o9.flags;
      switch (o9.tag) {
        case 0:
        case 11:
        case 15:
          gy(a10, o9, s9, c9, i10), T1(8, o9);
          break;
        case 23:
          break;
        case 22:
          var u9 = o9.stateNode;
          o9.memoizedState === null ? (u9._visibility |= 2, gy(a10, o9, s9, c9, i10)) : u9._visibility & 2 ? gy(a10, o9, s9, c9, i10) : _y(a10, o9), i10 && l9 & 2048 && fy(o9.alternate, o9);
          break;
        case 24:
          gy(a10, o9, s9, c9, i10), i10 && l9 & 2048 && py(o9.alternate, o9);
          break;
        default:
          gy(a10, o9, s9, c9, i10);
      }
      t10 = t10.sibling;
    }
  }
  function _y(e10, t10) {
    if (t10.subtreeFlags & 10256) for (t10 = t10.child; t10 !== null; ) {
      var n10 = e10, r10 = t10, i10 = r10.flags;
      switch (r10.tag) {
        case 22:
          _y(n10, r10), i10 & 2048 && fy(r10.alternate, r10);
          break;
        case 24:
          _y(n10, r10), i10 & 2048 && py(r10.alternate, r10);
          break;
        default:
          _y(n10, r10);
      }
      t10 = t10.sibling;
    }
  }
  var vy = 8192;
  function yy(e10, t10, n10) {
    if (e10.subtreeFlags & vy) for (e10 = e10.child; e10 !== null; ) by(e10, t10, n10), e10 = e10.sibling;
  }
  function by(e10, t10, n10) {
    switch (e10.tag) {
      case 26:
        yy(e10, t10, n10), e10.flags & vy && (e10.memoizedState === null ? (e10 = e10.stateNode, (t10 & 335544128) === t10 && c5(n10, e10)) : l5(n10, ry, e10.memoizedState, e10.memoizedProps));
        break;
      case 5:
        yy(e10, t10, n10), e10.flags & vy && (e10 = e10.stateNode, (t10 & 335544128) === t10 && c5(n10, e10));
        break;
      case 3:
      case 4:
        var r10 = ry;
        ry = px(e10.stateNode.containerInfo), yy(e10, t10, n10), ry = r10;
        break;
      case 22:
        e10.memoizedState === null && ((r10 = e10.alternate) !== null && r10.memoizedState !== null ? (r10 = vy, vy = 16777216, yy(e10, t10, n10), vy = r10) : yy(e10, t10, n10));
        break;
      case 30:
        if ((e10.flags & vy) !== 0 && (r10 = e10.memoizedProps.name) != null && r10 !== `auto`) {
          var i10 = e10.stateNode;
          i10.paired = null, _0 === null && (_0 = /* @__PURE__ */ new Map()), _0.set(r10, i10);
        }
        yy(e10, t10, n10);
        break;
      default:
        yy(e10, t10, n10);
    }
  }
  function xy(e10) {
    var t10 = e10.alternate;
    if (t10 !== null && (e10 = t10.child) !== null) {
      t10.child = null;
      do
        t10 = e10.sibling, e10.sibling = null, e10 = t10;
      while (e10 !== null);
    }
  }
  function Sy(e10) {
    var t10 = e10.deletions;
    if (e10.flags & 16) {
      if (t10 !== null) for (var n10 = 0; n10 < t10.length; n10++) {
        var r10 = t10[n10];
        V = r10, Ty(r10, e10);
      }
      xy(e10);
    }
    if (e10.subtreeFlags & 10256) for (e10 = e10.child; e10 !== null; ) Cy(e10), e10 = e10.sibling;
  }
  function Cy(e10) {
    switch (e10.tag) {
      case 0:
      case 11:
      case 15:
        Sy(e10), e10.flags & 2048 && E1(9, e10, e10.return);
        break;
      case 3:
      case 12:
        Sy(e10);
        break;
      case 22:
        var t10 = e10.stateNode;
        e10.memoizedState !== null && t10._visibility & 2 && (e10.return === null || e10.return.tag !== 13) ? (t10._visibility &= -3, wy(e10)) : Sy(e10);
        break;
      default:
        Sy(e10);
    }
  }
  function wy(e10) {
    var t10 = e10.deletions;
    if (e10.flags & 16) {
      if (t10 !== null) for (var n10 = 0; n10 < t10.length; n10++) {
        var r10 = t10[n10];
        V = r10, Ty(r10, e10);
      }
      xy(e10);
    }
    for (e10 = e10.child; e10 !== null; ) {
      switch ((t10 = e10).tag) {
        case 0:
        case 11:
        case 15:
          E1(8, t10, t10.return), wy(t10);
          break;
        case 22:
          (n10 = t10.stateNode)._visibility & 2 && (n10._visibility &= -3, wy(t10));
          break;
        default:
          wy(t10);
      }
      e10 = e10.sibling;
    }
  }
  function Ty(e10, t10) {
    for (; V !== null; ) {
      var n10 = V;
      switch (n10.tag) {
        case 0:
        case 11:
        case 15:
          E1(8, n10, t10);
          break;
        case 23:
        case 22:
          if (n10.memoizedState !== null && n10.memoizedState.cachePool !== null) {
            var r10 = n10.memoizedState.cachePool.pool;
            r10 != null && r10.refCount++;
          }
          break;
        case 24:
          hd(n10.memoizedState.cache);
      }
      if ((r10 = n10.child) !== null) r10.return = n10, V = r10;
      else for (n10 = e10; V !== null; ) {
        r10 = V;
        var i10 = r10.sibling, a10 = r10.return;
        if (xv(r10), r10 === n10) {
          V = null;
          break;
        }
        if (i10 !== null) {
          i10.return = a10, V = i10;
          break;
        }
        V = a10;
      }
    }
  }
  var Ey = { getCacheForType: function(e10) {
    var t10 = cd(A), n10 = t10.data.get(e10);
    return n10 === void 0 && (n10 = e10(), t10.data.set(e10, n10)), n10;
  }, cacheSignal: function() {
    return cd(A).controller.signal;
  } }, e22 = typeof WeakMap == `function` ? WeakMap : Map, U = 0, W = null, G = null, K = 0, q = 0, t22 = null, n2 = false, r2 = false, i22 = false, a2 = 0, J = 0, o22 = 0, s22 = 0, c22 = 0, l22 = 0, u22 = 0, d22 = null, f22 = null, p2 = false, m2 = 0, h2 = 0, g2 = 1 / 0, _2 = null, v2 = null, Y = 0, y2 = null, b2 = null, x2 = 0, S2 = 0, C2 = null, w2 = null, T2 = null, E2 = null, e4 = null, t4 = 0, n4 = null;
  function r4() {
    return U & 2 && K !== 0 ? K & -K : S.T === null ? or() : r6();
  }
  function i4() {
    if (l22 === 0) {
      if (!(K & 536870912) || k) {
        var e10 = _n;
        !((_n <<= 1) & 3932160) && (_n = 262144), l22 = e10;
      } else l22 = 536870912;
    }
    return (e10 = fp.current) !== null && (e10.flags |= 32), l22;
  }
  function a4(e10, t10) {
    if (t10 != null) {
      var n10 = e10.stateNode, r10 = n10.ref;
      r10 === null && (r10 = n10.ref = t8(nl(e10.memoizedProps, n10))), E2 === null && (E2 = []), E2.push(t10.bind(null, r10));
    }
  }
  function o4(e10, t10, n10) {
    (e10 === W && (q === 2 || q === 9) || e10.cancelPendingCommit !== null) && (p4(e10, 0), u4(e10, K, l22, false)), En(e10, n10), U & 2 && e10 === W || (e10 === W && (!(U & 2) && (s22 |= n10), J === 4 && u4(e10, K, l22, false)), C3(e10));
  }
  function s4(e10, t10, n10) {
    if (U & 6) throw Error(s2(327));
    var r10 = !n10 && !(t10 & 127) && (t10 & e10.expiredLanes) === 0 || xn(e10, t10), i10 = r10 ? x4(e10, t10) : y4(e10, t10, true), a10 = r10;
    do {
      if (i10 === 0) {
        r2 && !r10 && u4(e10, t10, 0, false);
        break;
      }
      if (n10 = e10.current.alternate, a10 && !l4(n10)) i10 = y4(e10, t10, false), a10 = false;
      else {
        if (i10 === 2) {
          if (a10 = t10, e10.errorRecoveryDisabledLanes & a10) var o9 = 0;
          else o9 = e10.pendingLanes & -536870913, o9 = o9 === 0 ? o9 & 536870912 ? 536870912 : 0 : o9;
          if (o9 !== 0) {
            t10 = o9;
            e: {
              var c9 = e10;
              i10 = d22;
              var l9 = c9.current.memoizedState.isDehydrated;
              if (l9 && (p4(c9, o9).flags |= 256), (o9 = y4(c9, o9, false)) !== 2 && o9 !== 6) {
                if (i22 && !l9) {
                  c9.errorRecoveryDisabledLanes |= a10, s22 |= a10, i10 = 4;
                  break e;
                }
                a10 = f22, f22 = i10, a10 !== null && (f22 === null ? f22 = a10 : f22.push.apply(f22, a10));
              }
              i10 = o9;
            }
            if (a10 = false, i10 !== 2) continue;
          }
        }
        if (i10 === 1) {
          p4(e10, 0), u4(e10, t10, 0, true);
          break;
        }
        e: {
          switch (r10 = e10, a10 = i10) {
            case 0:
            case 1:
              throw Error(s2(345));
            case 4:
              if ((t10 & 4194048) !== t10 && (t10 & 62914560) !== t10) break;
            case 6:
              u4(r10, t10, l22, !n2);
              break e;
            case 2:
              f22 = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(s2(329));
          }
          if ((t10 & 62914560) === t10 && (i10 = m2 + 300 - en(), 10 < i10)) {
            if (u4(r10, t10, l22, !n2), bn(r10, 0, true) !== 0) break e;
            x2 = t10, r10.timeoutHandle = ub(c4.bind(null, r10, n10, f22, _2, p2, t10, l22, s22, u22, n2, a10, `Throttled`, -0, 0), i10);
            break e;
          }
          c4(r10, n10, f22, _2, p2, t10, l22, s22, u22, n2, a10, null, -0, 0);
        }
        break;
      }
    } while (1);
    C3(e10);
  }
  function c4(e10, t10, n10, r10, i10, a10, o9, s9, c9, l9, u9, d9, f9, p9) {
    e10.timeoutHandle = -1;
    var m9 = t10.subtreeFlags, h9 = (a10 & 335544064) === a10;
    d9 = null, (h9 || m9 & 8192 || (m9 & 16785408) == 16785408) && (d9 = { stylesheets: null, count: 0, imgCount: 0, imgBytes: 0, suspenseyImages: [], waitingForImages: true, waitingForViewTransition: false, unsuspend: ra }, _0 = null, by(t10, a10, d9), h9 && (m9 = d9, h9 = e10.containerInfo, (h9 = (h9.nodeType === 9 ? h9 : h9.ownerDocument).__reactViewTransition) != null && (m9.count++, m9.waitingForViewTransition = true, m9 = p5.bind(m9), h9.finished.then(m9, m9))), m9 = (a10 & 62914560) === a10 ? m2 - en() : (a10 & 4194048) === a10 ? h2 - en() : 0, (m9 = d5(d9, m9)) !== null) ? (x2 = a10, e10.cancelPendingCommit = m9(t3.bind(null, e10, t10, a10, n10, r10, i10, o9, s9, c9, l9, u9, d9, null, f9, p9)), u4(e10, a10, o9, !l9)) : t3(e10, t10, a10, n10, r10, i10, o9, s9, c9, l9, u9, d9);
  }
  function l4(e10) {
    for (var t10 = e10; ; ) {
      var n10 = t10.tag;
      if ((n10 === 0 || n10 === 11 || n10 === 15) && t10.flags & 16384 && (n10 = t10.updateQueue) !== null && (n10 = n10.stores) !== null) for (var r10 = 0; r10 < n10.length; r10++) {
        var i10 = n10[r10], a10 = i10.getSnapshot;
        i10 = i10.value;
        try {
          if (!Es(a10(), i10)) return false;
        } catch {
          return false;
        }
      }
      if (n10 = t10.child, t10.subtreeFlags & 16384 && n10 !== null) n10.return = t10, t10 = n10;
      else {
        if (t10 === e10) break;
        for (; t10.sibling === null; ) {
          if (t10.return === null || t10.return === e10) return true;
          t10 = t10.return;
        }
        t10.sibling.return = t10.return, t10 = t10.sibling;
      }
    }
    return true;
  }
  function u4(e10, t10, n10, r10) {
    t10 = Sn(e10, t10), t10 &= ~c22, t10 &= ~s22, e10.suspendedLanes |= t10, e10.pingedLanes &= ~t10, r10 && (e10.warmLanes |= t10), r10 = e10.expirationTimes;
    for (var i10 = t10; 0 < i10; ) {
      var a10 = 31 - pn(i10), o9 = 1 << a10;
      r10[a10] = -1, i10 &= ~o9;
    }
    n10 !== 0 && tr(e10, n10, t10);
  }
  function d4() {
    return U & 6 ? true : (w3(0, false), false);
  }
  function f4() {
    if (G !== null) {
      if (q === 0) var e10 = G.return;
      else e10 = G, ed = Eu = null, dm(e10), mf = null, hf = 0, e10 = G;
      for (; e10 !== null; ) w1(e10.alternate, e10), e10 = e10.return;
      G = null;
    }
  }
  function p4(e10, t10) {
    var n10 = e10.timeoutHandle;
    return n10 !== -1 && (e10.timeoutHandle = -1, db(n10)), (n10 = e10.cancelPendingCommit) !== null && (e10.cancelPendingCommit = null, n10()), x2 = 0, f4(), W = e10, G = n10 = yl(e10.current, null), K = t10, q = 0, t22 = null, n2 = false, r2 = xn(e10, t10), i22 = false, u22 = l22 = c22 = s22 = o22 = J = 0, f22 = d22 = null, p2 = false, a2 = Sn(e10, t10), ll(), n10;
  }
  function m4(e10, t10) {
    j = null, S.H = bg, t10 === rf || t10 === of ? (t10 = ff(), q = 3) : t10 === af ? (t10 = ff(), q = 4) : q = t10 === d_ ? 8 : typeof t10 == `object` && t10 && typeof t10.then == `function` ? 6 : 1, t22 = t10, G === null && (J = 1, a_(e10, eu(t10, e10.current)));
  }
  function h4() {
    var e10 = fp.current;
    return e10 === null ? true : (K & 4194048) === K ? pp === null : (K & 62914560) === K || K & 536870912 ? e10 === pp : false;
  }
  function g4() {
    var e10 = S.H;
    return S.H = bg, e10 === null ? bg : e10;
  }
  function _4() {
    var e10 = S.A;
    return S.A = Ey, e10;
  }
  function v4() {
    J = 4, n2 || (K & 4194048) !== K && fp.current !== null || (r2 = true), !(o22 & 134217727) && !(s22 & 134217727) || W === null || u4(W, K, l22, false);
  }
  function y4(e10, t10, n10) {
    var r10 = U;
    U |= 2;
    var i10 = g4(), a10 = _4();
    (W !== e10 || K !== t10) && (_2 = null, p4(e10, t10)), t10 = false;
    var o9 = J;
    e: do
      try {
        if (q !== 0 && G !== null) {
          var s9 = G, c9 = t22;
          switch (q) {
            case 8:
              f4(), o9 = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              fp.current === null && (t10 = true);
              var l9 = q;
              if (q = 0, t22 = null, T4(e10, s9, c9, l9), n10 && r2) {
                o9 = 0;
                break e;
              }
              break;
            default:
              l9 = q, q = 0, t22 = null, T4(e10, s9, c9, l9);
          }
        }
        b4(), o9 = J;
        break;
      } catch (t11) {
        m4(e10, t11);
      }
    while (1);
    return t10 && e10.shellSuspendCounter++, ed = Eu = null, U = r10, S.H = i10, S.A = a10, G === null && (W = null, K = 0, ll()), o9;
  }
  function b4() {
    for (; G !== null; ) C4(G);
  }
  function x4(e10, t10) {
    var n10 = U;
    U |= 2;
    var r10 = g4(), i10 = _4();
    W !== e10 || K !== t10 ? (_2 = null, g2 = en() + 500, p4(e10, t10)) : r2 = xn(e10, t10);
    e: do
      try {
        if (q !== 0 && G !== null) {
          t10 = G;
          var a10 = t22;
          t: switch (q) {
            case 1:
              q = 0, t22 = null, T4(e10, t10, a10, 1);
              break;
            case 2:
            case 9:
              if (cf(a10)) {
                q = 0, t22 = null, w4(t10);
                break;
              }
              t10 = function() {
                q !== 2 && q !== 9 || W !== e10 || (q = 7), C3(e10);
              }, a10.then(t10, t10);
              break e;
            case 3:
              q = 7;
              break e;
            case 4:
              q = 5;
              break e;
            case 7:
              cf(a10) ? (q = 0, t22 = null, w4(t10)) : (q = 0, t22 = null, T4(e10, t10, a10, 7));
              break;
            case 5:
              var o9 = null;
              switch (G.tag) {
                case 26:
                  o9 = G.memoizedState;
                case 5:
                case 27:
                  var c9 = G;
                  if (o9 ? o5(o9) : c9.stateNode.complete) {
                    q = 0, t22 = null;
                    var l9 = c9.sibling;
                    if (l9 !== null) G = l9;
                    else {
                      var u9 = c9.return;
                      u9 === null ? G = null : (G = u9, E4(u9));
                    }
                    break t;
                  }
              }
              q = 0, t22 = null, T4(e10, t10, a10, 5);
              break;
            case 6:
              q = 0, t22 = null, T4(e10, t10, a10, 6);
              break;
            case 8:
              f4(), J = 6;
              break e;
            default:
              throw Error(s2(462));
          }
        }
        S4();
        break;
      } catch (t11) {
        m4(e10, t11);
      }
    while (1);
    return ed = Eu = null, S.H = r10, S.A = i10, U = n10, G === null ? (W = null, K = 0, ll(), J) : 0;
  }
  function S4() {
    for (; G !== null && !Tt(); ) C4(G);
  }
  function C4(e10) {
    var t10 = g1(e10.alternate, e10, a2);
    e10.memoizedProps = e10.pendingProps, t10 === null ? E4(e10) : G = t10;
  }
  function w4(e10) {
    var t10 = e10, n10 = t10.alternate;
    switch (t10.tag) {
      case 15:
      case 0:
        t10 = C_(n10, t10, t10.pendingProps, t10.type, void 0, K);
        break;
      case 11:
        t10 = C_(n10, t10, t10.pendingProps, t10.type.render, t10.ref, K);
        break;
      case 5:
        dm(t10);
        var r10 = t10;
        r10 === D && (k ? (bu(r10), r10.tag === 5 && r10.stateNode != null && (O = r10.stateNode)) : (bu(r10), k = true));
      default:
        w1(n10, t10), t10 = G = bl(t10, a2), t10 = g1(n10, t10, a2);
    }
    e10.memoizedProps = e10.pendingProps, t10 === null ? E4(e10) : G = t10;
  }
  function T4(e10, t10, n10, r10) {
    ed = Eu = null, dm(t10), mf = null, hf = 0;
    var i10 = t10.return;
    try {
      if (u_(e10, i10, t10, n10, K)) {
        J = 1, a_(e10, eu(n10, e10.current)), G = null;
        return;
      }
    } catch (t11) {
      if (i10 !== null) throw G = i10, t11;
      J = 1, a_(e10, eu(n10, e10.current)), G = null;
      return;
    }
    t10.flags & 32768 ? (k || r10 === 1 ? e10 = true : r2 || K & 536870912 ? e10 = false : (n2 = e10 = true, (r10 === 2 || r10 === 9 || r10 === 3 || r10 === 6) && (r10 = fp.current) !== null && r10.tag === 13 && (r10.flags |= 16384)), e3(t10, e10)) : E4(t10);
  }
  function E4(e10) {
    var t10 = e10;
    do {
      if (t10.flags & 32768) {
        e3(t10, n2);
        return;
      }
      e10 = t10.return;
      var n10 = S1(t10.alternate, t10, a2);
      if (n10 !== null) {
        G = n10;
        return;
      }
      if ((t10 = t10.sibling) !== null) {
        G = t10;
        return;
      }
      G = t10 = e10;
    } while (t10 !== null);
    J === 0 && (J = 5);
  }
  function e3(e10, t10) {
    do {
      var n10 = C1(e10.alternate, e10);
      if (n10 !== null) {
        n10.flags &= 32767, G = n10;
        return;
      }
      if ((n10 = e10.return) !== null && (n10.flags |= 32768, n10.subtreeFlags = 0, n10.deletions = null), !t10 && (e10 = e10.sibling) !== null) {
        G = e10;
        return;
      }
      G = e10 = n10;
    } while (e10 !== null);
    J = 6, G = null;
  }
  function t3(e10, t10, n10, r10, i10, a10, o9, c9, l9, u9, d9, f9) {
    e10.cancelPendingCommit = null;
    do
      l3();
    while (Y !== 0);
    if (U & 6) throw Error(s2(327));
    if (t10 !== null) {
      if (t10 === e10.current) throw Error(s2(177));
      e10 === W && (G = W = null, K = 0), b2 = t10, y2 = e10, x2 = n10, C2 = i10, w2 = r10, n3(e10, t10, n10, o9, c9, l9, f9);
    }
  }
  function n3(e10, t10, n10, r10, i10, a10, o9) {
    var s9 = t10.lanes | t10.childLanes;
    if (S2 = s9, s9 |= cl, er(e10, n10, s9, r10, i10, a10), E2 = null, (n10 & 335544064) === n10 ? (e4 = (function(e11) {
      var t11 = e11.transitionTypes;
      return e11.transitionTypes = null, t11;
    })(e10), r10 = 10262) : (e4 = null, r10 = 10256), (t10.subtreeFlags & r10) !== 0 || (t10.flags & r10) !== 0 ? (e10.callbackNode = null, e10.callbackPriority = 0, (function(e11, t11) {
      return Ct(e11, t11);
    })(an, function() {
      return u3(), null;
    })) : (e10.callbackNode = null, e10.callbackPriority = 0), g0 = false, r10 = !!(t10.flags & 13878), t10.subtreeFlags & 13878 || r10) {
      r10 = S.T, S.T = null, i10 = C.p, C.p = 2, a10 = U, U |= 4;
      try {
        hv(e10, t10, n10);
      } finally {
        U = a10, C.p = i10, S.T = r10;
      }
    }
    Y = 1, g0 ? T2 = Eb(o9, e10.containerInfo, e4, a3, o3, i3, s3, u3, r3, null, null) : (a3(), o3(), s3());
  }
  function r3(e10) {
    Y !== 0 && (0, y2.onRecoverableError)(e10, { componentStack: null });
  }
  function i3() {
    Y === 3 && (Y = 0, cy(b2, y2), Y = 4);
  }
  function a3() {
    if (Y === 1) {
      Y = 0;
      var e10 = y2, t10 = b2, n10 = x2, r10 = !!(t10.flags & 13878);
      if (t10.subtreeFlags & 13878 || r10) {
        r10 = S.T, S.T = null;
        var i10 = C.p;
        C.p = 2;
        var a10 = U;
        U |= 4;
        try {
          fv = pv = false, iy(t10, e10, n10), n10 = rb;
          var o9 = ac(e10.containerInfo), s9 = n10.focusedElem, c9 = n10.selectionRange;
          if (o9 !== s9 && s9 && s9.ownerDocument && ic(s9.ownerDocument.documentElement, s9)) {
            if (c9 !== null && oc(s9)) {
              var l9 = c9.start, u9 = c9.end;
              if (u9 === void 0 && (u9 = l9), `selectionStart` in s9) s9.selectionStart = l9, s9.selectionEnd = Math.min(u9, s9.value.length);
              else {
                var d9 = s9.ownerDocument || document, f9 = d9 && d9.defaultView || window;
                if (f9.getSelection) {
                  var p9 = f9.getSelection(), m9 = s9.textContent.length, h9 = Math.min(c9.start, m9), g9 = c9.end === void 0 ? h9 : Math.min(c9.end, m9);
                  !p9.extend && h9 > g9 && (o9 = g9, g9 = h9, h9 = o9);
                  var _9 = rc(s9, h9), v9 = rc(s9, g9);
                  if (_9 && v9 && (p9.rangeCount !== 1 || p9.anchorNode !== _9.node || p9.anchorOffset !== _9.offset || p9.focusNode !== v9.node || p9.focusOffset !== v9.offset)) {
                    var y9 = d9.createRange();
                    y9.setStart(_9.node, _9.offset), p9.removeAllRanges(), h9 > g9 ? (p9.addRange(y9), p9.extend(v9.node, v9.offset)) : (y9.setEnd(v9.node, v9.offset), p9.addRange(y9));
                  }
                }
              }
            }
            for (d9 = [], p9 = s9; p9 = p9.parentNode; ) p9.nodeType === 1 && d9.push({ element: p9, left: p9.scrollLeft, top: p9.scrollTop });
            for (typeof s9.focus == `function` && s9.focus(), s9 = 0; s9 < d9.length; s9++) {
              var b9 = d9[s9];
              b9.element.scrollLeft = b9.left, b9.element.scrollTop = b9.top;
            }
          }
          e7 = !!nb, rb = nb = null;
        } finally {
          U = a10, C.p = i10, S.T = r10;
        }
      }
      e10.current = t10, Y = 2;
    }
  }
  function o3() {
    if (Y === 2) {
      Y = 0;
      var e10 = y2, t10 = b2, n10 = !!(t10.flags & 8772);
      if (t10.subtreeFlags & 8772 || n10) {
        n10 = S.T, S.T = null;
        var r10 = C.p;
        C.p = 2;
        var i10 = U;
        U |= 4;
        try {
          _v(e10, t10.alternate, t10);
        } finally {
          U = i10, C.p = r10, S.T = n10;
        }
      }
      Y = 3;
    }
  }
  function s3() {
    if (Y === 4 || Y === 3) {
      Y = 0;
      var e10 = T2;
      T2 = null, Et();
      var t10 = y2, n10 = b2, r10 = x2, i10 = w2, a10 = (r10 & 335544064) === r10 ? 10262 : 10256;
      if ((n10.subtreeFlags & a10) !== 0 || (n10.flags & a10) !== 0 ? Y = 5 : (Y = 0, b2 = y2 = null, c3(t10, t10.pendingLanes)), (a10 = t10.pendingLanes) === 0 && (v2 = null), ar(r10), n10 = n10.stateNode, dn && typeof dn.onCommitFiberRoot == `function`) try {
        dn.onCommitFiberRoot(un, n10, void 0, (n10.current.flags & 128) == 128);
      } catch {
      }
      if (i10 !== null) {
        n10 = S.T, a10 = C.p, C.p = 2, S.T = null;
        try {
          for (var o9 = t10.onRecoverableError, s9 = 0; s9 < i10.length; s9++) {
            var c9 = i10[s9];
            o9(c9.value, { componentStack: c9.stack });
          }
        } finally {
          S.T = n10, C.p = a10;
        }
      }
      if (i10 = E2, o9 = e4, e4 = null, i10 !== null && (E2 = null, o9 === null && (o9 = []), e10 !== null)) for (c9 = 0; c9 < i10.length; c9++) (n10 = (0, i10[c9])(o9)) !== void 0 && e10.finished.finally(n10);
      x2 & 3 && l3(), C3(t10), a10 = t10.pendingLanes, r10 & 261930 && a10 & 42 ? t10 === n4 ? t4++ : (t4 = 0, n4 = t10) : (t4 = 0, n4 = null), w3(0, false);
    }
  }
  function c3(e10, t10) {
    (e10.pooledCacheLanes &= t10) === 0 && (t10 = e10.pooledCache) != null && (e10.pooledCache = null, hd(t10));
  }
  function l3() {
    return T2 !== null && (T2.skipTransition(), T2 = null), a3(), o3(), s3(), u3();
  }
  function u3() {
    if (Y !== 5) return false;
    var e10 = y2, t10 = S2;
    S2 = 0;
    var n10 = ar(x2), r10 = S.T, i10 = C.p;
    try {
      C.p = 32 > n10 ? 32 : n10, S.T = null, n10 = C2, C2 = null;
      var a10 = y2, o9 = x2;
      if (Y = 0, b2 = y2 = null, x2 = 0, U & 6) throw Error(s2(331));
      var c9 = U;
      if (U |= 4, Cy(a10.current), hy(a10, a10.current, o9, n10), U = c9, w3(0, false), dn && typeof dn.onPostCommitFiberRoot == `function`) try {
        dn.onPostCommitFiberRoot(un, a10);
      } catch {
      }
      return true;
    } finally {
      C.p = i10, S.T = r10, c3(e10, t10);
    }
  }
  function d3(e10, t10, n10) {
    t10 = eu(n10, t10), t10 = s_(e10.stateNode, t10, 2), (e10 = Ef(e10, t10, 2)) !== null && (En(e10, 2), C3(e10));
  }
  function X(e10, t10, n10) {
    if (e10.tag === 3) d3(e10, e10, n10);
    else for (; t10 !== null; ) {
      if (t10.tag === 3) {
        d3(t10, e10, n10);
        break;
      }
      if (t10.tag === 1) {
        var r10 = t10.stateNode;
        if (typeof t10.type.getDerivedStateFromError == `function` || typeof r10.componentDidCatch == `function` && (v2 === null || !v2.has(r10))) {
          e10 = eu(n10, e10), n10 = c_(2), (r10 = Ef(t10, n10, 2)) !== null && (l_(n10, r10, t10, e10), En(r10, 2), C3(r10));
          break;
        }
      }
      t10 = t10.return;
    }
  }
  function f3(e10, t10, n10) {
    var r10 = e10.pingCache;
    if (r10 === null) {
      r10 = e10.pingCache = new e22();
      var i10 = /* @__PURE__ */ new Set();
      r10.set(t10, i10);
    } else (i10 = r10.get(t10)) === void 0 && (i10 = /* @__PURE__ */ new Set(), r10.set(t10, i10));
    i10.has(n10) || (i22 = true, i10.add(n10), e10 = p3.bind(null, e10, t10, n10), t10.then(e10, e10));
  }
  function p3(e10, t10, n10) {
    var r10 = e10.pingCache;
    r10 !== null && r10.delete(t10), e10.pingedLanes |= e10.suspendedLanes & n10, e10.warmLanes &= ~n10, W === e10 && (K & n10) === n10 && (J === 4 || J === 3 && (K & 62914560) === K && 300 > en() - m2 ? U & 2 ? c22 |= n10 : p4(e10, 0) : c22 |= n10, u22 === K && (u22 = 0)), C3(e10);
  }
  function m3(e10, t10) {
    t10 === 0 && (t10 = wn()), (e10 = fl(e10, t10)) !== null && (En(e10, t10), C3(e10));
  }
  function h3(e10) {
    var t10 = e10.memoizedState, n10 = 0;
    t10 !== null && (n10 = t10.retryLane), m3(e10, n10);
  }
  function g3(e10, t10) {
    var n10 = 0;
    switch (e10.tag) {
      case 31:
      case 13:
        var r10 = e10.stateNode, i10 = e10.memoizedState;
        i10 !== null && (n10 = i10.retryLane);
        break;
      case 19:
        r10 = e10.stateNode;
        break;
      case 22:
        r10 = e10.stateNode._retryCache;
        break;
      default:
        throw Error(s2(314));
    }
    r10 !== null && r10.delete(t10), m3(e10, n10);
  }
  var _3 = null, v3 = null, y3 = false, b3 = false, x3 = false, S3 = 0;
  function C3(e10) {
    e10 !== v3 && e10.next === null && (v3 === null ? _3 = v3 = e10 : v3 = v3.next = e10), b3 = true, y3 || (y3 = true, mb(function() {
      U & 6 ? Ct(nn, T3) : E3();
    }));
  }
  function w3(e10, t10) {
    if (!x3 && b3) {
      x3 = true;
      do
        for (var n10 = false, r10 = _3; r10 !== null; ) {
          if (!t10) {
            if (e10 !== 0) {
              var i10 = r10.pendingLanes;
              if (i10 === 0) var a10 = 0;
              else {
                var o9 = r10.suspendedLanes, s9 = r10.pingedLanes;
                a10 = (1 << 31 - pn(42 | e10) + 1) - 1, a10 &= i10 & ~(o9 & ~s9), a10 = a10 & 201326741 ? a10 & 201326741 | 1 : a10 ? a10 | 2 : 0;
              }
              a10 !== 0 && (n10 = true, n6(r10, a10));
            } else a10 = K, !((a10 = bn(r10, r10 === W ? a10 : 0, r10.cancelPendingCommit !== null || r10.timeoutHandle !== -1)) & 3) || xn(r10, a10) || (n10 = true, n6(r10, a10));
          }
          r10 = r10.next;
        }
      while (n10);
      x3 = false;
    }
  }
  function T3() {
    E3();
  }
  function E3() {
    b3 = y3 = false;
    var e10 = 0;
    S3 !== 0 && (function() {
      var e11 = window.event;
      return e11 && e11.type === `popstate` ? e11 !== lb && (lb = e11, true) : (lb = null, false);
    })() && (e10 = S3);
    for (var t10 = en(), n10 = null, r10 = _3; r10 !== null; ) {
      var i10 = r10.next, a10 = e6(r10, t10);
      a10 === 0 ? (r10.next = null, n10 === null ? _3 = i10 : n10.next = i10, i10 === null && (v3 = n10)) : (n10 = r10, (e10 !== 0 || a10 & 3) && (b3 = true)), r10 = i10;
    }
    Y !== 0 && Y !== 5 || w3(e10, false), S3 !== 0 && (S3 = 0);
  }
  function e6(e10, t10) {
    for (var n10 = e10.suspendedLanes, r10 = e10.pingedLanes, i10 = e10.expirationTimes, a10 = e10.pendingLanes & -62914561; 0 < a10; ) {
      var o9 = 31 - pn(a10), s9 = 1 << o9, c9 = i10[o9];
      c9 === -1 ? ((s9 & n10) === 0 || (s9 & r10) !== 0) && (i10[o9] = Cn(s9, t10)) : c9 <= t10 && (e10.expiredLanes |= s9), a10 &= ~s9;
    }
    if (t10 = W, n10 = K, n10 = bn(e10, e10 === t10 ? n10 : 0, e10.cancelPendingCommit !== null || e10.timeoutHandle !== -1), r10 = e10.callbackNode, n10 === 0 || e10 === t10 && (q === 2 || q === 9) || e10.cancelPendingCommit !== null) return r10 !== null && r10 !== null && wt(r10), e10.callbackNode = null, e10.callbackPriority = 0;
    if (!(n10 & 3) || xn(e10, n10)) {
      if ((t10 = n10 & -n10) === e10.callbackPriority) return t10;
      switch (r10 !== null && wt(r10), ar(n10)) {
        case 2:
        case 8:
          n10 = rn;
          break;
        case 32:
          n10 = an;
          break;
        case 268435456:
          n10 = sn;
          break;
        default:
          n10 = an;
      }
      return r10 = t6.bind(null, e10), n10 = Ct(n10, r10), e10.callbackPriority = t10, e10.callbackNode = n10, t10;
    }
    return r10 !== null && r10 !== null && wt(r10), e10.callbackPriority = 2, e10.callbackNode = null, 2;
  }
  function t6(e10, t10) {
    if (Y !== 0 && Y !== 5) return e10.callbackNode = null, e10.callbackPriority = 0, null;
    var n10 = e10.callbackNode;
    if (l3() && e10.callbackNode !== n10) return null;
    var r10 = K;
    return (r10 = bn(e10, e10 === W ? r10 : 0, e10.cancelPendingCommit !== null || e10.timeoutHandle !== -1)) === 0 ? null : (s4(e10, r10, t10), e6(e10, en()), e10.callbackNode != null && e10.callbackNode === n10 ? t6.bind(null, e10) : null);
  }
  function n6(e10, t10) {
    if (l3()) return null;
    s4(e10, t10, true);
  }
  function r6() {
    if (S3 === 0) {
      var e10 = bd;
      e10 === 0 && (e10 = gn, !((gn <<= 1) & 261888) && (gn = 256)), S3 = e10;
    }
    return S3;
  }
  function i6(e10) {
    return e10 == null || typeof e10 == `symbol` || typeof e10 == `boolean` ? null : typeof e10 == `function` ? e10 : na(e10);
  }
  function a6(e10, t10, n10, r10, i10) {
    if (t10 === `submit` && n10 && n10.stateNode === i10) {
      var a10 = i6((i10[ur] || null).action), o9 = r10.submitter;
      o9 && (t10 = (t10 = o9[ur] || null) ? i6(t10.formAction) : o9.getAttribute(`formAction`)) !== null && (a10 = t10, o9 = null);
      var s9 = new wa(`action`, `action`, null, r10, i10);
      e10.push({ event: s9, listeners: [{ instance: null, listener: function() {
        if (r10.defaultPrevented) {
          if (S3 !== 0) {
            var e11 = new FormData(i10, o9);
            og(n10, { pending: true, data: e11, method: i10.method, action: a10 }, null, e11);
          }
        } else typeof a10 == `function` && (s9.preventDefault(), e11 = new FormData(i10, o9), og(n10, { pending: true, data: e11, method: i10.method, action: a10 }, a10, e11));
      }, currentTarget: i10 }] });
    }
  }
  for (var o6 = 0; o6 < Ec.length; o6++) {
    var s6 = Ec[o6];
    el(s6.toLowerCase(), `on` + (s6[0].toUpperCase() + s6.slice(1)));
  }
  el(vc, `onAnimationEnd`), el(yc, `onAnimationIteration`), el(bc, `onAnimationStart`), el(`dblclick`, `onDoubleClick`), el(`focusin`, `onFocus`), el(`focusout`, `onBlur`), el(xc, `onTransitionRun`), el(Sc, `onTransitionStart`), el(Cc, `onTransitionCancel`), el(wc, `onTransitionEnd`), ei(`onMouseEnter`, [`mouseout`, `mouseover`]), ei(`onMouseLeave`, [`mouseout`, `mouseover`]), ei(`onPointerEnter`, [`pointerout`, `pointerover`]), ei(`onPointerLeave`, [`pointerout`, `pointerover`]), Er(`onChange`, `change click focusin focusout input keydown keyup selectionchange`.split(` `)), Er(`onSelect`, `focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)), Er(`onBeforeInput`, [`compositionend`, `keypress`, `textInput`, `paste`]), Er(`onCompositionEnd`, `compositionend focusout keydown keypress keyup mousedown`.split(` `)), Er(`onCompositionStart`, `compositionstart focusout keydown keypress keyup mousedown`.split(` `)), Er(`onCompositionUpdate`, `compositionupdate focusout keydown keypress keyup mousedown`.split(` `));
  var c6 = `abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `), l6 = new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(c6));
  function u6(e10, t10) {
    t10 = !!(t10 & 4);
    for (var n10 = 0; n10 < e10.length; n10++) {
      var r10 = e10[n10], i10 = r10.event;
      r10 = r10.listeners;
      e: {
        var a10 = void 0;
        if (t10) for (var o9 = r10.length - 1; 0 <= o9; o9--) {
          var s9 = r10[o9], c9 = s9.instance, l9 = s9.currentTarget;
          if (s9 = s9.listener, c9 !== a10 && i10.isPropagationStopped()) break e;
          a10 = s9, i10.currentTarget = l9;
          try {
            a10(i10);
          } catch (e11) {
            al(e11);
          }
          i10.currentTarget = null, a10 = c9;
        }
        else for (o9 = 0; o9 < r10.length; o9++) {
          if (s9 = r10[o9], c9 = s9.instance, l9 = s9.currentTarget, s9 = s9.listener, c9 !== a10 && i10.isPropagationStopped()) break e;
          a10 = s9, i10.currentTarget = l9;
          try {
            a10(i10);
          } catch (e11) {
            al(e11);
          }
          i10.currentTarget = null, a10 = c9;
        }
      }
    }
  }
  function Z(e10, t10) {
    var n10 = t10[fr];
    n10 === void 0 && (n10 = t10[fr] = /* @__PURE__ */ new Set());
    var r10 = e10 + `__bubble`;
    n10.has(r10) || (m6(t10, e10, 2, false), n10.add(r10));
  }
  function d6(e10, t10, n10) {
    var r10 = 0;
    t10 && (r10 |= 4), m6(n10, e10, r10, t10);
  }
  var f6 = `_reactListening` + Math.random().toString(36).slice(2);
  function p6(e10) {
    if (!e10[f6]) {
      e10[f6] = true, wr.forEach(function(t11) {
        t11 !== `selectionchange` && (l6.has(t11) || d6(t11, false, e10), d6(t11, true, e10));
      });
      var t10 = e10.nodeType === 9 ? e10 : e10.ownerDocument;
      t10 === null || t10[f6] || (t10[f6] = true, d6(`selectionchange`, false, t10));
    }
  }
  function m6(e10, t10, n10, r10) {
    switch (s7(t10)) {
      case 2:
        var i10 = t7;
        break;
      case 8:
        i10 = n7;
        break;
      default:
        i10 = r7;
    }
    n10 = i10.bind(null, t10, n10, e10), i10 = void 0, !pa || t10 !== `touchstart` && t10 !== `touchmove` && t10 !== `wheel` || (i10 = true), r10 ? i10 === void 0 ? e10.addEventListener(t10, n10, true) : e10.addEventListener(t10, n10, { capture: true, passive: i10 }) : i10 === void 0 ? e10.addEventListener(t10, n10, false) : e10.addEventListener(t10, n10, { passive: i10 });
  }
  function h6(e10, t10, n10, r10, i10) {
    var a10 = r10;
    if (!(t10 & 1) && !(t10 & 2) && r10 !== null) e: for (; ; ) {
      if (r10 === null) return;
      var o9 = r10.tag;
      if (o9 === 3 || o9 === 4) {
        var s9 = r10.stateNode.containerInfo;
        if (s9 === i10) break;
        if (o9 === 4) for (o9 = r10.return; o9 !== null; ) {
          var c9 = o9.tag;
          if ((c9 === 3 || c9 === 4) && o9.stateNode.containerInfo === i10) return;
          o9 = o9.return;
        }
        for (; s9 !== null; ) {
          if ((o9 = yr(s9)) === null) return;
          if ((c9 = o9.tag) === 5 || c9 === 6 || c9 === 26 || c9 === 27) {
            r10 = a10 = o9;
            continue e;
          }
          s9 = s9.parentNode;
        }
      }
      r10 = r10.return;
    }
    ua(function() {
      var r11 = a10, i11 = aa(n10), o10 = [];
      e: {
        var s10 = Tc.get(e10);
        if (s10 !== void 0) {
          var c10 = wa, u9 = e10;
          switch (e10) {
            case `keypress`:
              if (ya(n10) === 0) break e;
            case `keydown`:
            case `keyup`:
              c10 = go;
              break;
            case `focusin`:
              u9 = `focus`, c10 = oo;
              break;
            case `focusout`:
              u9 = `blur`, c10 = oo;
              break;
            case `beforeblur`:
            case `afterblur`:
              c10 = oo;
              break;
            case `click`:
              if (n10.button === 2) break e;
            case `auxclick`:
            case `dblclick`:
            case `mousedown`:
            case `mousemove`:
            case `mouseup`:
            case `mouseout`:
            case `mouseover`:
            case `contextmenu`:
              c10 = io;
              break;
            case `drag`:
            case `dragend`:
            case `dragenter`:
            case `dragexit`:
            case `dragleave`:
            case `dragover`:
            case `dragstart`:
            case `drop`:
              c10 = ao;
              break;
            case `touchcancel`:
            case `touchend`:
            case `touchmove`:
            case `touchstart`:
              c10 = yo;
              break;
            case vc:
            case yc:
            case bc:
              c10 = so;
              break;
            case wc:
              c10 = bo;
              break;
            case `scroll`:
            case `scrollend`:
              c10 = Ea;
              break;
            case `wheel`:
              c10 = xo;
              break;
            case `copy`:
            case `cut`:
            case `paste`:
              c10 = co;
              break;
            case `gotpointercapture`:
            case `lostpointercapture`:
            case `pointercancel`:
            case `pointerdown`:
            case `pointermove`:
            case `pointerout`:
            case `pointerover`:
            case `pointerup`:
              c10 = _o;
              break;
            case `submit`:
              c10 = vo;
              break;
            case `toggle`:
            case `beforetoggle`:
              c10 = So;
          }
          var d9 = !!(t10 & 4), f9 = !d9 && (e10 === `scroll` || e10 === `scrollend`), p9 = d9 ? s10 === null ? null : s10 + `Capture` : s10;
          d9 = [];
          for (var m9 = r11, h9; m9 !== null; ) {
            var g9 = m9;
            if (h9 = g9.stateNode, (g9 = g9.tag) !== 5 && g9 !== 26 && g9 !== 27 || h9 === null || p9 === null || (g9 = da(m9, p9)) != null && d9.push(g6(m9, g9, h9)), f9) break;
            m9 = m9.return;
          }
          0 < d9.length && (s10 = new c10(s10, u9, null, n10, i11), o10.push({ event: s10, listeners: d9 }));
        }
      }
      if (!(t10 & 7)) {
        e: {
          if (c10 = e10 === `mouseover` || e10 === `pointerover`, s10 = e10 === `mouseout` || e10 === `pointerout`, c10 && n10 !== ia && (u9 = n10.relatedTarget || n10.fromElement) && (yr(u9) || u9[dr])) break e;
          (s10 || c10) && (u9 = i11.window === i11 ? i11 : (c10 = i11.ownerDocument) ? c10.defaultView || c10.parentWindow : window, s10 ? (c10 = n10.relatedTarget || n10.toElement, s10 = r11, (c10 = c10 ? yr(c10) : null) !== null && (f9 = l2(c10), d9 = c10.tag, c10 !== f9 || d9 !== 5 && d9 !== 27 && d9 !== 6) && (c10 = null)) : (s10 = null, c10 = r11), s10 !== c10 && (d9 = io, g9 = `onMouseLeave`, p9 = `onMouseEnter`, m9 = `mouse`, (e10 === `pointerout` || e10 === `pointerover`) && (d9 = _o, g9 = `onPointerLeave`, p9 = `onPointerEnter`, m9 = `pointer`), f9 = s10 == null ? u9 : xr(s10), h9 = c10 == null ? u9 : xr(c10), u9 = new d9(g9, m9 + `leave`, s10, n10, i11), u9.target = f9, u9.relatedTarget = h9, g9 = null, yr(i11) === r11 && (d9 = new d9(p9, m9 + `enter`, c10, n10, i11), d9.target = h9, d9.relatedTarget = f9, g9 = d9), f9 = g9, d9 = s10 && c10 ? ae(s10, c10, v6) : null, s10 !== null && y6(o10, u9, s10, d9, false), c10 !== null && f9 !== null && y6(o10, f9, c10, d9, true)));
        }
        e: {
          if (s10 = r11 ? xr(r11) : window, (c10 = s10.nodeName && s10.nodeName.toLowerCase()) === `select` || c10 === `input` && s10.type === `file`) var _9 = hs;
          else if (ls(s10)) {
            if (gs) _9 = Ts;
            else {
              _9 = Cs;
              var v9 = Ss;
            }
          } else !(c10 = s10.nodeName) || c10.toLowerCase() !== `input` || s10.type !== `checkbox` && s10.type !== `radio` ? r11 && Ei(r11.elementType) && (_9 = hs) : _9 = ws;
          if (_9 && (_9 = _9(e10, r11))) {
            us(o10, _9, n10, i11);
            break e;
          }
          v9 && v9(e10, s10, r11);
        }
        switch (v9 = r11 ? xr(r11) : window, e10) {
          case `focusin`:
            (ls(v9) || v9.contentEditable === `true`) && (cc = v9, lc = r11, uc = null);
            break;
          case `focusout`:
            uc = lc = cc = null;
            break;
          case `mousedown`:
            dc = true;
            break;
          case `contextmenu`:
          case `mouseup`:
          case `dragend`:
            dc = false, fc(o10, n10, i11);
            break;
          case `selectionchange`:
            if (sc) break;
          case `keydown`:
          case `keyup`:
            fc(o10, n10, i11);
        }
        var y9;
        if (wo) e: {
          switch (e10) {
            case `compositionstart`:
              var b9 = `onCompositionStart`;
              break e;
            case `compositionend`:
              b9 = `onCompositionEnd`;
              break e;
            case `compositionupdate`:
              b9 = `onCompositionUpdate`;
              break e;
          }
          b9 = void 0;
        }
        else as ? rs(e10, n10) && (b9 = `onCompositionEnd`) : e10 === `keydown` && n10.keyCode === 229 && (b9 = `onCompositionStart`);
        b9 && (es && n10.locale !== `ko` && (as || b9 !== `onCompositionStart` ? b9 === `onCompositionEnd` && as && (y9 = va()) : (ha = i11, ga = `value` in ha ? ha.value : ha.textContent, as = true)), v9 = _6(r11, b9), 0 < v9.length && (b9 = new lo(b9, e10, null, n10, i11), o10.push({ event: b9, listeners: v9 }), (y9 || (y9 = is(n10)) !== null) && (b9.data = y9))), (y9 = Eo ? os(e10, n10) : ss(e10, n10)) && (b9 = _6(r11, `onBeforeInput`), 0 < b9.length && (v9 = new lo(`onBeforeInput`, `beforeinput`, null, n10, i11), o10.push({ event: v9, listeners: b9 }), v9.data = y9)), a6(o10, e10, r11, n10, i11);
      }
      u6(o10, t10);
    });
  }
  function g6(e10, t10, n10) {
    return { instance: e10, listener: t10, currentTarget: n10 };
  }
  function _6(e10, t10) {
    for (var n10 = t10 + `Capture`, r10 = []; e10 !== null; ) {
      var i10 = e10, a10 = i10.stateNode;
      if ((i10 = i10.tag) !== 5 && i10 !== 26 && i10 !== 27 || a10 === null || ((i10 = da(e10, n10)) != null && r10.unshift(g6(e10, i10, a10)), (i10 = da(e10, t10)) != null && r10.push(g6(e10, i10, a10))), e10.tag === 3) return r10;
      e10 = e10.return;
    }
    return [];
  }
  function v6(e10) {
    if (e10 === null) return null;
    do
      e10 = e10.return;
    while (e10 && e10.tag !== 5 && e10.tag !== 27);
    return e10 || null;
  }
  function y6(e10, t10, n10, r10, i10) {
    for (var a10 = t10._reactName, o9 = []; n10 !== null && n10 !== r10; ) {
      var s9 = n10, c9 = s9.alternate, l9 = s9.stateNode;
      if (s9 = s9.tag, c9 !== null && c9 === r10) break;
      s9 !== 5 && s9 !== 26 && s9 !== 27 || l9 === null || (c9 = l9, i10 ? (l9 = da(n10, a10)) != null && o9.unshift(g6(n10, l9, c9)) : i10 || (l9 = da(n10, a10)) != null && o9.push(g6(n10, l9, c9))), n10 = n10.return;
    }
    o9.length !== 0 && e10.push({ event: t10, listeners: o9 });
  }
  var b6 = /\r\n?/g, x6 = /\u0000|\uFFFD/g;
  function S6(e10) {
    return (typeof e10 == `string` ? e10 : `` + e10).replace(b6, `
`).replace(x6, ``);
  }
  function C6(e10, t10) {
    return t10 = S6(t10), S6(e10) === t10;
  }
  function Q(e10, t10, n10, r10, i10, a10) {
    switch (n10) {
      case `children`:
        if (typeof r10 == `string`) t10 === `body` || t10 === `textarea` && r10 === `` || Si(e10, r10);
        else if (typeof r10 == `number` || typeof r10 == `bigint`) t10 !== `body` && Si(e10, `` + r10);
        else return;
        break;
      case `className`:
        si(e10, `class`, r10);
        break;
      case `tabIndex`:
        si(e10, `tabindex`, r10);
        break;
      case `dir`:
      case `role`:
      case `viewBox`:
      case `width`:
      case `height`:
        si(e10, n10, r10);
        break;
      case `style`:
        Ti(e10, r10, a10);
        return;
      case `data`:
        if (t10 !== `object`) {
          si(e10, `data`, r10);
          break;
        }
      case `src`:
      case `href`:
        if (r10 === `` && (t10 !== `a` || n10 !== `href`) || r10 == null || typeof r10 == `function` || typeof r10 == `symbol` || typeof r10 == `boolean`) {
          e10.removeAttribute(n10);
          break;
        }
        r10 = na(r10), e10.setAttribute(n10, r10);
        break;
      case `action`:
      case `formAction`:
        if (typeof r10 == `function`) {
          e10.setAttribute(n10, `javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);
          break;
        }
        if (typeof a10 == `function` && (n10 === `formAction` ? (t10 !== `input` && Q(e10, t10, `name`, i10.name, i10, null), Q(e10, t10, `formEncType`, i10.formEncType, i10, null), Q(e10, t10, `formMethod`, i10.formMethod, i10, null), Q(e10, t10, `formTarget`, i10.formTarget, i10, null)) : (Q(e10, t10, `encType`, i10.encType, i10, null), Q(e10, t10, `method`, i10.method, i10, null), Q(e10, t10, `target`, i10.target, i10, null))), r10 == null || typeof r10 == `symbol` || typeof r10 == `boolean`) {
          e10.removeAttribute(n10);
          break;
        }
        r10 = na(r10), e10.setAttribute(n10, r10);
        break;
      case `onClick`:
        r10 != null && (e10.onclick = ra);
        return;
      case `onScroll`:
        r10 != null && Z(`scroll`, e10);
        return;
      case `onScrollEnd`:
        r10 != null && Z(`scrollend`, e10);
        return;
      case `dangerouslySetInnerHTML`:
        if (r10 != null) {
          if (typeof r10 != `object` || !(`__html` in r10)) throw Error(s2(61));
          if ((n10 = r10.__html) != null) {
            if (i10.children != null) throw Error(s2(60));
            (a10 == null ? void 0 : a10.__html) !== n10 && (e10.innerHTML = n10);
          }
        }
        break;
      case `multiple`:
        e10.multiple = r10 && typeof r10 != `function` && typeof r10 != `symbol`;
        break;
      case `muted`:
        e10.muted = r10 && typeof r10 != `function` && typeof r10 != `symbol`;
        break;
      case `suppressContentEditableWarning`:
      case `suppressHydrationWarning`:
      case `defaultValue`:
      case `defaultChecked`:
      case `innerHTML`:
      case `ref`:
      case `autoFocus`:
        break;
      case `xlinkHref`:
        if (r10 == null || typeof r10 == `function` || typeof r10 == `boolean` || typeof r10 == `symbol`) {
          e10.removeAttribute(`xlink:href`);
          break;
        }
        n10 = na(r10), e10.setAttributeNS(`http://www.w3.org/1999/xlink`, `xlink:href`, n10);
        break;
      case `contentEditable`:
      case `spellCheck`:
      case `draggable`:
      case `value`:
      case `autoReverse`:
      case `externalResourcesRequired`:
      case `focusable`:
      case `preserveAlpha`:
        r10 != null && typeof r10 != `function` && typeof r10 != `symbol` ? e10.setAttribute(n10, r10) : e10.removeAttribute(n10);
        break;
      case `inert`:
      case `allowFullScreen`:
      case `async`:
      case `autoPlay`:
      case `controls`:
      case `credentialless`:
      case `default`:
      case `defer`:
      case `disabled`:
      case `disablePictureInPicture`:
      case `disableRemotePlayback`:
      case `formNoValidate`:
      case `hidden`:
      case `loop`:
      case `noModule`:
      case `noValidate`:
      case `open`:
      case `playsInline`:
      case `readOnly`:
      case `required`:
      case `reversed`:
      case `scoped`:
      case `seamless`:
      case `itemScope`:
        r10 && typeof r10 != `function` && typeof r10 != `symbol` ? e10.setAttribute(n10, ``) : e10.removeAttribute(n10);
        break;
      case `capture`:
      case `download`:
        true === r10 ? e10.setAttribute(n10, ``) : false !== r10 && r10 != null && typeof r10 != `function` && typeof r10 != `symbol` ? e10.setAttribute(n10, r10) : e10.removeAttribute(n10);
        break;
      case `cols`:
      case `rows`:
      case `size`:
      case `span`:
        r10 != null && typeof r10 != `function` && typeof r10 != `symbol` && !isNaN(r10) && 1 <= r10 ? e10.setAttribute(n10, r10) : e10.removeAttribute(n10);
        break;
      case `rowSpan`:
      case `start`:
        r10 == null || typeof r10 == `function` || typeof r10 == `symbol` || isNaN(r10) ? e10.removeAttribute(n10) : e10.setAttribute(n10, r10);
        break;
      case `popover`:
        Z(`beforetoggle`, e10), Z(`toggle`, e10), oi(e10, `popover`, r10);
        break;
      case `xlinkActuate`:
        ci(e10, `http://www.w3.org/1999/xlink`, `xlink:actuate`, r10);
        break;
      case `xlinkArcrole`:
        ci(e10, `http://www.w3.org/1999/xlink`, `xlink:arcrole`, r10);
        break;
      case `xlinkRole`:
        ci(e10, `http://www.w3.org/1999/xlink`, `xlink:role`, r10);
        break;
      case `xlinkShow`:
        ci(e10, `http://www.w3.org/1999/xlink`, `xlink:show`, r10);
        break;
      case `xlinkTitle`:
        ci(e10, `http://www.w3.org/1999/xlink`, `xlink:title`, r10);
        break;
      case `xlinkType`:
        ci(e10, `http://www.w3.org/1999/xlink`, `xlink:type`, r10);
        break;
      case `xmlBase`:
        ci(e10, `http://www.w3.org/XML/1998/namespace`, `xml:base`, r10);
        break;
      case `xmlLang`:
        ci(e10, `http://www.w3.org/XML/1998/namespace`, `xml:lang`, r10);
        break;
      case `xmlSpace`:
        ci(e10, `http://www.w3.org/XML/1998/namespace`, `xml:space`, r10);
        break;
      case `is`:
        oi(e10, `is`, r10);
        break;
      case `innerText`:
      case `textContent`:
        return;
      default:
        if (!(2 < n10.length) || n10[0] !== `o` && n10[0] !== `O` || n10[1] !== `n` && n10[1] !== `N`) n10 = ea.get(n10) || n10, oi(e10, n10, r10);
        else return;
    }
    E = true;
  }
  function w6(e10, t10, n10, r10, i10, a10) {
    switch (n10) {
      case `style`:
        Ti(e10, r10, a10);
        return;
      case `dangerouslySetInnerHTML`:
        if (r10 != null) {
          if (typeof r10 != `object` || !(`__html` in r10)) throw Error(s2(61));
          if ((n10 = r10.__html) != null) {
            if (i10.children != null) throw Error(s2(60));
            (a10 == null ? void 0 : a10.__html) !== n10 && (e10.innerHTML = n10);
          }
        }
        break;
      case `children`:
        if (typeof r10 == `string`) Si(e10, r10);
        else if (typeof r10 == `number` || typeof r10 == `bigint`) Si(e10, `` + r10);
        else return;
        break;
      case `onScroll`:
        r10 != null && Z(`scroll`, e10);
        return;
      case `onScrollEnd`:
        r10 != null && Z(`scrollend`, e10);
        return;
      case `onClick`:
        r10 != null && (e10.onclick = ra);
        return;
      case `suppressContentEditableWarning`:
      case `suppressHydrationWarning`:
      case `innerHTML`:
      case `ref`:
      case `innerText`:
      case `textContent`:
        return;
      default:
        if (!Tr.hasOwnProperty(n10)) e: {
          if (n10[0] === `o` && n10[1] === `n` && (i10 = n10.endsWith(`Capture`), a10 = n10.slice(2, i10 ? n10.length - 7 : void 0), t10 = e10[ur] || null, typeof (t10 = t10 == null ? null : t10[n10]) == `function` && e10.removeEventListener(a10, t10, i10), typeof r10 == `function`)) {
            typeof t10 != `function` && t10 !== null && (n10 in e10 ? e10[n10] = null : e10.hasAttribute(n10) && e10.removeAttribute(n10)), e10.addEventListener(a10, r10, i10);
            break e;
          }
          E = true, n10 in e10 ? e10[n10] = r10 : true === r10 ? e10.setAttribute(n10, ``) : oi(e10, n10, r10);
        }
        return;
    }
    E = true;
  }
  function $(e10, t10, n10) {
    switch (t10) {
      case `div`:
      case `span`:
      case `svg`:
      case `path`:
      case `a`:
      case `g`:
      case `p`:
      case `li`:
        break;
      case `img`:
        Z(`error`, e10), Z(`load`, e10);
        var r10 = false, i10 = false, a10;
        for (a10 in n10) if (n10.hasOwnProperty(a10)) {
          var o9 = n10[a10];
          if (o9 != null) switch (a10) {
            case `src`:
              r10 = true;
              break;
            case `srcSet`:
              i10 = true;
              break;
            case `children`:
            case `dangerouslySetInnerHTML`:
              throw Error(s2(137, t10));
            default:
              Q(e10, t10, a10, o9, n10, null);
          }
        }
        i10 && Q(e10, t10, `srcSet`, n10.srcSet, n10, null), r10 && Q(e10, t10, `src`, n10.src, n10, null);
        return;
      case `input`:
        Z(`invalid`, e10);
        var c9 = a10 = o9 = i10 = null, l9 = null, u9 = null;
        for (r10 in n10) if (n10.hasOwnProperty(r10)) {
          var d9 = n10[r10];
          if (d9 != null) switch (r10) {
            case `name`:
              i10 = d9;
              break;
            case `type`:
              o9 = d9;
              break;
            case `checked`:
              l9 = d9;
              break;
            case `defaultChecked`:
              u9 = d9;
              break;
            case `value`:
              a10 = d9;
              break;
            case `defaultValue`:
              c9 = d9;
              break;
            case `children`:
            case `dangerouslySetInnerHTML`:
              if (d9 != null) throw Error(s2(137, t10));
              break;
            default:
              Q(e10, t10, r10, d9, n10, null);
          }
        }
        _i(e10, a10, c9, l9, u9, o9, i10, false);
        return;
      case `select`:
        for (i10 in Z(`invalid`, e10), r10 = o9 = a10 = null, n10) if (n10.hasOwnProperty(i10) && (c9 = n10[i10]) != null) switch (i10) {
          case `value`:
            a10 = c9;
            break;
          case `defaultValue`:
            o9 = c9;
            break;
          case `multiple`:
            r10 = c9;
          default:
            Q(e10, t10, i10, c9, n10, null);
        }
        t10 = a10, n10 = o9, e10.multiple = !!r10, t10 == null ? n10 != null && yi(e10, !!r10, n10, true) : yi(e10, !!r10, t10, false);
        return;
      case `textarea`:
        for (o9 in Z(`invalid`, e10), a10 = i10 = r10 = null, n10) if (n10.hasOwnProperty(o9) && (c9 = n10[o9]) != null) switch (o9) {
          case `value`:
            r10 = c9;
            break;
          case `defaultValue`:
            i10 = c9;
            break;
          case `children`:
            a10 = c9;
            break;
          case `dangerouslySetInnerHTML`:
            if (c9 != null) throw Error(s2(91));
            break;
          default:
            Q(e10, t10, o9, c9, n10, null);
        }
        xi(e10, r10, i10, a10);
        return;
      case `option`:
        for (l9 in n10) n10.hasOwnProperty(l9) && (r10 = n10[l9]) != null && (l9 === `selected` ? e10.selected = r10 && typeof r10 != `function` && typeof r10 != `symbol` : Q(e10, t10, l9, r10, n10, null));
        return;
      case `dialog`:
        Z(`beforetoggle`, e10), Z(`toggle`, e10), Z(`cancel`, e10), Z(`close`, e10);
        break;
      case `iframe`:
      case `object`:
        Z(`load`, e10);
        break;
      case `video`:
      case `audio`:
        for (r10 = 0; r10 < c6.length; r10++) Z(c6[r10], e10);
        break;
      case `image`:
        Z(`error`, e10), Z(`load`, e10);
        break;
      case `details`:
        Z(`toggle`, e10);
        break;
      case `embed`:
      case `source`:
      case `link`:
        Z(`error`, e10), Z(`load`, e10);
      case `area`:
      case `base`:
      case `br`:
      case `col`:
      case `hr`:
      case `keygen`:
      case `meta`:
      case `param`:
      case `track`:
      case `wbr`:
      case `menuitem`:
        for (u9 in n10) if (n10.hasOwnProperty(u9) && (r10 = n10[u9]) != null) switch (u9) {
          case `children`:
          case `dangerouslySetInnerHTML`:
            throw Error(s2(137, t10));
          default:
            Q(e10, t10, u9, r10, n10, null);
        }
        return;
      default:
        if (Ei(t10)) {
          for (d9 in n10) n10.hasOwnProperty(d9) && (r10 = n10[d9]) !== void 0 && w6(e10, t10, d9, r10, n10, void 0);
          return;
        }
    }
    for (c9 in n10) n10.hasOwnProperty(c9) && (r10 = n10[c9]) != null && Q(e10, t10, c9, r10, n10, null);
  }
  var T6 = {};
  function E6(e10, t10, n10, r10) {
    switch (t10) {
      case `div`:
      case `span`:
      case `svg`:
      case `path`:
      case `a`:
      case `g`:
      case `p`:
      case `li`:
        break;
      case `input`:
        var i10 = null, a10 = null, o9 = null, c9 = null, l9 = null, u9 = null, d9 = null;
        for (m9 in n10) {
          var f9 = n10[m9];
          if (n10.hasOwnProperty(m9) && f9 != null) switch (m9) {
            case `checked`:
            case `value`:
              break;
            case `defaultValue`:
              l9 = f9;
            default:
              r10.hasOwnProperty(m9) || Q(e10, t10, m9, null, r10, f9);
          }
        }
        for (var p9 in r10) {
          var m9 = r10[p9];
          if (f9 = n10[p9], r10.hasOwnProperty(p9) && (m9 != null || f9 != null)) switch (p9) {
            case `type`:
              m9 !== f9 && (E = true), a10 = m9;
              break;
            case `name`:
              m9 !== f9 && (E = true), i10 = m9;
              break;
            case `checked`:
              m9 !== f9 && (E = true), u9 = m9;
              break;
            case `defaultChecked`:
              m9 !== f9 && (E = true), d9 = m9;
              break;
            case `value`:
              m9 !== f9 && (E = true), o9 = m9;
              break;
            case `defaultValue`:
              m9 !== f9 && (E = true), c9 = m9;
              break;
            case `children`:
            case `dangerouslySetInnerHTML`:
              if (m9 != null) throw Error(s2(137, t10));
              break;
            default:
              m9 !== f9 && Q(e10, t10, p9, m9, r10, f9);
          }
        }
        gi(e10, o9, c9, l9, u9, d9, a10, i10);
        return;
      case `select`:
        for (a10 in m9 = o9 = c9 = p9 = null, n10) if (l9 = n10[a10], n10.hasOwnProperty(a10) && l9 != null) switch (a10) {
          case `value`:
            break;
          case `multiple`:
            m9 = l9;
          default:
            r10.hasOwnProperty(a10) || Q(e10, t10, a10, null, r10, l9);
        }
        for (i10 in r10) if (a10 = r10[i10], l9 = n10[i10], r10.hasOwnProperty(i10) && (a10 != null || l9 != null)) switch (i10) {
          case `value`:
            a10 !== l9 && (E = true), p9 = a10;
            break;
          case `defaultValue`:
            a10 !== l9 && (E = true), c9 = a10;
            break;
          case `multiple`:
            a10 !== l9 && (E = true), o9 = a10;
          default:
            a10 !== l9 && Q(e10, t10, i10, a10, r10, l9);
        }
        t10 = c9, n10 = o9, r10 = m9, p9 == null ? !!r10 != !!n10 && (t10 == null ? yi(e10, !!n10, n10 ? [] : ``, false) : yi(e10, !!n10, t10, true)) : yi(e10, !!n10, p9, false);
        return;
      case `textarea`:
        for (c9 in m9 = p9 = null, n10) if (i10 = n10[c9], n10.hasOwnProperty(c9) && i10 != null && !r10.hasOwnProperty(c9)) switch (c9) {
          case `value`:
          case `children`:
            break;
          default:
            Q(e10, t10, c9, null, r10, i10);
        }
        for (o9 in r10) if (i10 = r10[o9], a10 = n10[o9], r10.hasOwnProperty(o9) && (i10 != null || a10 != null)) switch (o9) {
          case `value`:
            i10 !== a10 && (E = true), p9 = i10;
            break;
          case `defaultValue`:
            i10 !== a10 && (E = true), m9 = i10;
            break;
          case `children`:
            break;
          case `dangerouslySetInnerHTML`:
            if (i10 != null) throw Error(s2(91));
            break;
          default:
            i10 !== a10 && Q(e10, t10, o9, i10, r10, a10);
        }
        bi(e10, p9, m9);
        return;
      case `option`:
        for (var h9 in n10) p9 = n10[h9], n10.hasOwnProperty(h9) && p9 != null && !r10.hasOwnProperty(h9) && (h9 === `selected` ? e10.selected = false : Q(e10, t10, h9, null, r10, p9));
        for (l9 in r10) p9 = r10[l9], m9 = n10[l9], r10.hasOwnProperty(l9) && p9 !== m9 && (p9 != null || m9 != null) && (l9 === `selected` ? (p9 !== m9 && (E = true), e10.selected = p9 && typeof p9 != `function` && typeof p9 != `symbol`) : Q(e10, t10, l9, p9, r10, m9));
        return;
      case `img`:
      case `link`:
      case `area`:
      case `base`:
      case `br`:
      case `col`:
      case `embed`:
      case `hr`:
      case `keygen`:
      case `meta`:
      case `param`:
      case `source`:
      case `track`:
      case `wbr`:
      case `menuitem`:
        for (var g9 in n10) p9 = n10[g9], n10.hasOwnProperty(g9) && p9 != null && !r10.hasOwnProperty(g9) && Q(e10, t10, g9, null, r10, p9);
        for (u9 in r10) if (p9 = r10[u9], m9 = n10[u9], r10.hasOwnProperty(u9) && p9 !== m9 && (p9 != null || m9 != null)) switch (u9) {
          case `children`:
          case `dangerouslySetInnerHTML`:
            if (p9 != null) throw Error(s2(137, t10));
            break;
          default:
            Q(e10, t10, u9, p9, r10, m9);
        }
        return;
      default:
        if (Ei(t10)) {
          for (var _9 in n10) p9 = n10[_9], n10.hasOwnProperty(_9) && p9 !== void 0 && !r10.hasOwnProperty(_9) && w6(e10, t10, _9, void 0, r10, p9);
          for (d9 in r10) p9 = r10[d9], m9 = n10[d9], !r10.hasOwnProperty(d9) || p9 === m9 || p9 === void 0 && m9 === void 0 || w6(e10, t10, d9, p9, r10, m9);
          return;
        }
    }
    for (var v9 in n10) p9 = n10[v9], n10.hasOwnProperty(v9) && p9 != null && !r10.hasOwnProperty(v9) && Q(e10, t10, v9, null, r10, p9);
    for (f9 in r10) p9 = r10[f9], m9 = n10[f9], !r10.hasOwnProperty(f9) || p9 === m9 || p9 == null && m9 == null || Q(e10, t10, f9, p9, r10, m9);
  }
  function eb(e10) {
    switch (e10) {
      case `css`:
      case `script`:
      case `font`:
      case `img`:
      case `image`:
      case `input`:
      case `link`:
        return true;
      default:
        return false;
    }
  }
  function tb() {
    if (typeof performance.getEntriesByType == `function`) {
      for (var e10 = 0, t10 = 0, n10 = performance.getEntriesByType(`resource`), r10 = 0; r10 < n10.length; r10++) {
        var i10 = n10[r10], a10 = i10.transferSize, o9 = i10.initiatorType, s9 = i10.duration;
        if (a10 && s9 && eb(o9)) {
          for (o9 = 0, s9 = i10.responseEnd, r10 += 1; r10 < n10.length; r10++) {
            var c9 = n10[r10], l9 = c9.startTime;
            if (l9 > s9) break;
            var u9 = c9.transferSize, d9 = c9.initiatorType;
            u9 && eb(d9) && (c9 = c9.responseEnd, o9 += u9 * (c9 < s9 ? 1 : (s9 - l9) / (c9 - l9)));
          }
          if (--r10, t10 += 8 * (a10 + o9) / (i10.duration / 1e3), e10++, 10 < e10) break;
        }
      }
      if (0 < e10) return t10 / e10 / 1e6;
    }
    return navigator.connection && typeof (e10 = navigator.connection.downlink) == `number` ? e10 : 5;
  }
  var nb = null, rb = null;
  function ib(e10) {
    return e10.nodeType === 9 ? e10 : e10.ownerDocument;
  }
  function ab(e10) {
    switch (e10) {
      case `http://www.w3.org/2000/svg`:
        return 1;
      case `http://www.w3.org/1998/Math/MathML`:
        return 2;
      default:
        return 0;
    }
  }
  function ob(e10, t10) {
    if (e10 === 0) switch (t10) {
      case `svg`:
        return 1;
      case `math`:
        return 2;
      default:
        return 0;
    }
    return e10 === 1 && t10 === `foreignObject` ? 0 : e10;
  }
  function sb(e10, t10, n10, r10) {
    return n10 = ib(n10).createElement(e10), n10[lr] = r10, n10[ur] = t10, $(n10, e10, t10), T(n10), n10;
  }
  function cb(e10, t10) {
    return e10 === `textarea` || e10 === `noscript` || typeof t10.children == `string` || typeof t10.children == `number` || typeof t10.children == `bigint` || typeof t10.dangerouslySetInnerHTML == `object` && t10.dangerouslySetInnerHTML !== null && t10.dangerouslySetInnerHTML.__html != null;
  }
  var lb = null, ub = typeof setTimeout == `function` ? setTimeout : void 0, db = typeof clearTimeout == `function` ? clearTimeout : void 0, fb = typeof Promise == `function` ? Promise : void 0, pb = typeof requestAnimationFrame == `function` ? requestAnimationFrame : ub, mb = typeof queueMicrotask == `function` ? queueMicrotask : fb === void 0 ? ub : function(e10) {
    return fb.resolve(null).then(e10).catch(hb);
  };
  function hb(e10) {
    setTimeout(function() {
      throw e10;
    });
  }
  function gb(e10) {
    return e10 === `head`;
  }
  function _b(e10, t10) {
    var n10 = t10, r10 = 0;
    do {
      var i10 = n10.nextSibling;
      if (e10.removeChild(n10), i10 && i10.nodeType === 8) {
        if ((n10 = i10.data) === `/$` || n10 === `/&`) {
          if (r10 === 0) {
            e10.removeChild(i10), E7(t10);
            return;
          }
          r10--;
        } else if (n10 === `$` || n10 === `$?` || n10 === `$~` || n10 === `$!` || n10 === `&`) r10++;
        else if (n10 === `html`) ux(e10.ownerDocument.documentElement);
        else if (n10 === `head`) {
          n10 = e10.ownerDocument.head, ux(n10);
          for (var a10 = n10.firstChild; a10; ) {
            var o9 = a10.nextSibling, s9 = a10.nodeName;
            a10[gr] || s9 === `SCRIPT` || s9 === `STYLE` || s9 === `LINK` && a10.rel.toLowerCase() === `stylesheet` || n10.removeChild(a10), a10 = o9;
          }
        } else n10 === `body` && ux(e10.ownerDocument.body);
      }
      n10 = i10;
    } while (n10);
    E7(t10);
  }
  function vb(e10, t10) {
    var n10 = e10;
    e10 = 0;
    do {
      var r10 = n10.nextSibling;
      if (n10.nodeType === 1 ? t10 ? (n10._stashedDisplay = n10.style.display, n10.style.display = `none`) : (n10.style.display = n10._stashedDisplay || ``, n10.getAttribute(`style`) === `` && n10.removeAttribute(`style`)) : n10.nodeType === 3 && (t10 ? (n10._stashedText = n10.nodeValue, n10.nodeValue = ``) : n10.nodeValue = n10._stashedText || ``), r10 && r10.nodeType === 8) {
        if ((n10 = r10.data) === `/$`) {
          if (e10 === 0) break;
          e10--;
        } else n10 !== `$` && n10 !== `$?` && n10 !== `$~` && n10 !== `$!` || e10++;
      }
      n10 = r10;
    } while (n10);
  }
  function yb(e10, t10, n10) {
    if (t10 = CSS.escape(t10) === t10 ? t10 : `r-` + btoa(t10).replace(/=/g, ``), e10.style.viewTransitionName = t10, n10 != null && (e10.style.viewTransitionClass = n10), (n10 = getComputedStyle(e10)).display === `inline`) {
      if ((t10 = e10.getClientRects()).length === 1) var r10 = 1;
      else for (var i10 = r10 = 0; i10 < t10.length; i10++) {
        var a10 = t10[i10];
        0 < a10.width && 0 < a10.height && r10++;
      }
      r10 === 1 && (e10 = e10.style, e10.display = t10.length === 1 ? `inline-block` : `block`, e10.marginTop = `-` + n10.paddingTop, e10.marginBottom = `-` + n10.paddingBottom);
    }
  }
  function bb(e10, t10) {
    e10 = e10.style, t10 = t10.style;
    var n10 = t10 == null ? null : t10.hasOwnProperty(`viewTransitionName`) ? t10.viewTransitionName : t10.hasOwnProperty(`view-transition-name`) ? t10[`view-transition-name`] : null;
    e10.viewTransitionName = n10 == null || typeof n10 == `boolean` ? `` : (`` + n10).trim(), n10 = t10 == null ? null : t10.hasOwnProperty(`viewTransitionClass`) ? t10.viewTransitionClass : t10.hasOwnProperty(`view-transition-class`) ? t10[`view-transition-class`] : null, e10.viewTransitionClass = n10 == null || typeof n10 == `boolean` ? `` : (`` + n10).trim(), e10.display === `inline-block` && (t10 == null ? e10.display = e10.margin = `` : (n10 = t10.display, e10.display = n10 == null || typeof n10 == `boolean` ? `` : n10, (n10 = t10.margin) == null ? (n10 = t10.hasOwnProperty(`marginTop`) ? t10.marginTop : t10[`margin-top`], e10.marginTop = n10 == null || typeof n10 == `boolean` ? `` : n10, t10 = t10.hasOwnProperty(`marginBottom`) ? t10.marginBottom : t10[`margin-bottom`], e10.marginBottom = t10 == null || typeof t10 == `boolean` ? `` : t10) : e10.margin = n10));
  }
  function xb(e10, t10, n10) {
    return n10 = n10.ownerDocument.defaultView, { rect: e10, abs: t10.position === `absolute` || t10.position === `fixed`, clip: t10.clipPath !== `none` || t10.overflow !== `visible` || t10.filter !== `none` || t10.mask !== `none` || t10.mask !== `none` || t10.borderRadius !== `0px`, view: 0 <= e10.bottom && 0 <= e10.right && e10.top <= n10.innerHeight && e10.left <= n10.innerWidth };
  }
  function Sb(e10) {
    return xb(e10.getBoundingClientRect(), getComputedStyle(e10), e10);
  }
  function Cb(e10) {
    var t10 = e10.getBoundingClientRect();
    t10 = new DOMRect(t10.x + 2e4, t10.y + 2e4, t10.width, t10.height);
    var n10 = getComputedStyle(e10);
    return xb(t10, n10, e10);
  }
  function wb(e10) {
    return e10.documentElement.clientHeight;
  }
  function Tb(e10) {
    this.addEventListener(`load`, e10), this.addEventListener(`error`, e10);
  }
  function Eb(e10, t10, n10, r10, i10, a10, o9, s9, c9) {
    var l9 = t10.nodeType === 9 ? t10 : t10.ownerDocument;
    try {
      var u9 = l9.startViewTransition({ update: function() {
        var t11 = l9.defaultView, n11 = t11.navigation && t11.navigation.transition, o10 = l9.fonts.status;
        r10();
        var s10 = [];
        if (o10 === `loaded` && (wb(l9), l9.fonts.status === `loading` && s10.push(l9.fonts.ready)), o10 = s10.length, e10 !== null) for (var c10 = e10.suspenseyImages, u10 = 0, d10 = 0; d10 < c10.length; d10++) {
          var f9 = c10[d10];
          if (!f9.complete) {
            var p9 = f9.getBoundingClientRect();
            if (0 < p9.bottom && 0 < p9.right && p9.top < t11.innerHeight && p9.left < t11.innerWidth) {
              if ((u10 += s5(f9)) > u5) {
                s10.length = o10;
                break;
              }
              f9 = new Promise(Tb.bind(f9)), s10.push(f9);
            }
          }
        }
        if (0 < s10.length) return t11 = Promise.race([Promise.all(s10), new Promise(function(e11) {
          return setTimeout(e11, 500);
        })]).then(i10, i10), (n11 ? Promise.allSettled([n11.finished, t11]) : t11).then(a10, a10);
        if (i10(), n11) return n11.finished.then(a10, a10);
        a10();
      }, types: n10 });
      l9.__reactViewTransition = u9;
      var d9 = [];
      return u9.ready.then(function() {
        for (var e11 = l9.documentElement.getAnimations({ subtree: true }), t11 = 0; t11 < e11.length; t11++) {
          var n11 = e11[t11], r11 = n11.effect, i11 = r11.pseudoElement;
          if (i11 != null && i11.startsWith(`::view-transition`)) {
            d9.push(n11), n11 = r11.getKeyframes();
            for (var a11 = i11 = void 0, s10 = true, c10 = 0; c10 < n11.length; c10++) {
              var u10 = n11[c10], f9 = u10.width;
              if (i11 === void 0) i11 = f9;
              else if (i11 !== f9) {
                s10 = false;
                break;
              }
              if (f9 = u10.height, a11 === void 0) a11 = f9;
              else if (a11 !== f9) {
                s10 = false;
                break;
              }
              delete u10.width, delete u10.height, u10.transform === `none` && delete u10.transform;
            }
            s10 && i11 !== void 0 && a11 !== void 0 && (r11.setKeyframes(n11), (s10 = getComputedStyle(r11.target, r11.pseudoElement)).width !== i11 || s10.height !== a11) && (s10 = n11[0], s10.width = i11, s10.height = a11, s10 = n11[n11.length - 1], s10.width = i11, s10.height = a11, r11.setKeyframes(n11));
          }
        }
        o9();
      }, function(e11) {
        l9.__reactViewTransition === u9 && (l9.__reactViewTransition = null);
        try {
          if (typeof e11 == `object` && e11) switch (e11.name) {
            case `InvalidStateError`:
              (e11.message === `View transition was skipped because document visibility state is hidden.` || e11.message === `Skipping view transition because document visibility state has become hidden.` || e11.message === `Skipping view transition because viewport size changed.` || e11.message === `Transition was aborted because of invalid state`) && (e11 = null);
          }
          e11 !== null && c9(e11);
        } finally {
          r10(), i10(), o9();
        }
      }), u9.finished.finally(function() {
        for (var e11 = 0; e11 < d9.length; e11++) d9[e11].cancel();
        l9.__reactViewTransition === u9 && (l9.__reactViewTransition = null), s9();
      }), u9;
    } catch {
      return r10(), i10(), o9(), null;
    }
  }
  function e8(e10, t10) {
    this._scope = document.documentElement, this._selector = `::view-transition-` + e10 + `(` + t10 + `)`;
  }
  e8.prototype.animate = function(e10, t10) {
    return t10 = typeof t10 == `number` ? { duration: t10 } : x({}, t10), t10.pseudoElement = this._selector, this._scope.animate(e10, t10);
  }, e8.prototype.getAnimations = function() {
    for (var e10 = this._scope, t10 = this._selector, n10 = e10.getAnimations({ subtree: true }), r10 = [], i10 = 0; i10 < n10.length; i10++) {
      var a10 = n10[i10].effect;
      a10 !== null && a10.target === e10 && a10.pseudoElement === t10 && r10.push(n10[i10]);
    }
    return r10;
  }, e8.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function t8(e10) {
    return { name: e10, group: new e8(`group`, e10), imagePair: new e8(`image-pair`, e10), old: new e8(`old`, e10), new: new e8(`new`, e10) };
  }
  function n8(e10) {
    this._fragmentFiber = e10, this._observers = this._eventListeners = null;
  }
  n8.prototype.addEventListener = function(e10, t10, n10) {
    var r10 = null, i10 = null;
    if (!(n10 != null && typeof n10 != `boolean` && (r10 = n10.signal || null) !== null && r10.aborted)) {
      this._eventListeners === null && (this._eventListeners = []);
      var a10 = this._eventListeners;
      if (s8(a10, e10, t10, n10) === -1) {
        var o9 = this, s9 = t10;
        n10 != null && typeof n10 != `boolean` && true === n10.once && (s9 = function(r11) {
          o9.removeEventListener(e10, t10, n10), typeof t10 == `function` ? t10.call(this, r11) : t10.handleEvent(r11);
        }), r10 !== null && (i10 = o9.removeEventListener.bind(o9, e10, t10, n10), r10.addEventListener(`abort`, i10, { once: true }), i10 = r10.removeEventListener.bind(r10, `abort`, i10)), r10 = a8(n10), a10.push({ type: e10, listener: t10, optionsOrUseCapture: n10, attachedListener: s9, cleanup: i10 }), h(this._fragmentFiber.child, false, r8, e10, s9, r10);
      }
      this._eventListeners = a10;
    }
  };
  function r8(e10, t10, n10, r10) {
    return b(e10).addEventListener(t10, n10, r10), false;
  }
  n8.prototype.removeEventListener = function(e10, t10, n10) {
    var r10 = this._eventListeners;
    if (r10 !== null && (t10 = s8(r10, e10, t10, n10)) !== -1) {
      var i10 = r10[t10];
      n10 = i10.attachedListener;
      var a10 = i10.cleanup;
      i10 = a8(i10.optionsOrUseCapture), h(this._fragmentFiber.child, false, i8, e10, n10, i10), r10.splice(t10, 1), a10 !== null && a10();
    }
  };
  function i8(e10, t10, n10, r10) {
    return b(e10).removeEventListener(t10, n10, r10), false;
  }
  function a8(e10) {
    return e10 != null && typeof e10 != `boolean` && (true === e10.once || e10.signal instanceof AbortSignal) ? { capture: e10.capture, passive: e10.passive } : e10;
  }
  function o8(e10) {
    return e10 == null ? `c=0` : typeof e10 == `boolean` ? `c=` + (e10 ? `1` : `0`) : `c=` + (e10.capture ? `1` : `0`);
  }
  function s8(e10, t10, n10, r10) {
    if (e10.length === 0) return -1;
    r10 = o8(r10);
    for (var i10 = 0; i10 < e10.length; i10++) {
      var a10 = e10[i10];
      if (a10.type === t10 && a10.listener === n10 && o8(a10.optionsOrUseCapture) === r10) return i10;
    }
    return -1;
  }
  n8.prototype.dispatchEvent = function(e10) {
    var t10 = g(this._fragmentFiber);
    if (t10 === null) return true;
    t10 = b(t10);
    var n10 = this._eventListeners;
    if (n10 !== null && 0 < n10.length || !e10.bubbles) {
      var r10 = t10.nodeType === 9 ? t10.createComment(``) : document.createTextNode(``);
      if (n10) for (var i10 = 0; i10 < n10.length; i10++) {
        var a10 = n10[i10];
        r10.addEventListener(a10.type, a10.attachedListener, a8(a10.optionsOrUseCapture));
      }
      if (t10.appendChild(r10), e10 = r10.dispatchEvent(e10), n10) for (i10 = 0; i10 < n10.length; i10++) a10 = n10[i10], r10.removeEventListener(a10.type, a10.attachedListener, a8(a10.optionsOrUseCapture));
      return t10.removeChild(r10), e10;
    }
    return t10.dispatchEvent(e10);
  }, n8.prototype.focus = function(e10) {
    h(this._fragmentFiber.child, true, c8, e10, void 0, void 0);
  };
  function c8(e10, t10) {
    return e10.tag !== 6 && (e10 = b(e10), sx(e10, t10));
  }
  n8.prototype.focusLast = function(e10) {
    var t10 = [];
    h(this._fragmentFiber.child, true, l8, t10, void 0, void 0);
    for (var n10 = t10.length - 1; 0 <= n10 && !c8(t10[n10], e10); n10--) ;
  };
  function l8(e10, t10) {
    return t10.push(e10), false;
  }
  n8.prototype.blur = function() {
    var e10 = g(this._fragmentFiber);
    e10 !== null && (e10 = b(e10), (e10 = ib(e10).activeElement) !== null && h(this._fragmentFiber.child, false, u8, e10, void 0, void 0));
  };
  function u8(e10, t10) {
    return e10.tag === 6 ? false : (e10 = b(e10)) === t10 || e10.contains(t10) ? (t10.blur(), true) : false;
  }
  n8.prototype.observeUsing = function(e10) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e10), h(this._fragmentFiber.child, false, d8, e10, void 0, void 0);
  };
  function d8(e10, t10) {
    return e10.tag === 6 || (e10 = b(e10), t10.observe(e10)), false;
  }
  n8.prototype.unobserveUsing = function(e10) {
    var t10 = this._observers;
    if (t10 !== null && t10.has(e10)) {
      t10.delete(e10), h(this._fragmentFiber.child, false, f8, e10, void 0, void 0);
      for (var n10 = t10 = 0; n10 < p8.length; n10++) {
        var r10 = p8[n10];
        r10.fragmentInstance === this && r10.observer === e10 ? e10.unobserve(r10.instance) : p8[t10++] = r10;
      }
      p8.length = t10;
    }
  };
  function f8(e10, t10) {
    return e10.tag === 6 || (e10 = b(e10), t10.unobserve(e10)), false;
  }
  var p8 = [], m8 = false;
  function h8(e10, t10, n10) {
    p8.push({ fragmentInstance: e10, observer: t10, instance: n10 }), m8 || (m8 = true, (function(e11) {
      pb(function() {
        pb(function(t11) {
          return e11(t11);
        });
      });
    })(function() {
      m8 = false;
      var e11 = p8;
      p8 = [];
      for (var t11 = 0; t11 < e11.length; t11++) {
        var n11 = e11[t11];
        n11.observer.unobserve(n11.instance);
      }
    }));
  }
  n8.prototype.getClientRects = function() {
    var e10 = [];
    return h(this._fragmentFiber.child, false, g8, e10, void 0, void 0), e10;
  };
  function g8(e10, t10) {
    if (e10.tag === 6) {
      e10 = e10.stateNode;
      var n10 = e10.ownerDocument.createRange();
      n10.selectNodeContents(e10), t10.push.apply(t10, n10.getClientRects());
    } else e10 = b(e10), t10.push.apply(t10, e10.getClientRects());
    return false;
  }
  n8.prototype.getRootNode = function(e10) {
    var t10 = g(this._fragmentFiber);
    return t10 === null ? this : b(t10).getRootNode(e10);
  }, n8.prototype.compareDocumentPosition = function(e10) {
    var t10 = g(this._fragmentFiber);
    if (t10 === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n10 = [];
    h(this._fragmentFiber.child, false, l8, n10, void 0, void 0);
    var r10 = b(t10);
    if (n10.length === 0) {
      if (n10 = r10, _(this._fragmentFiber)) {
        e: {
          for (t10 = this._fragmentFiber.return; t10 !== null; ) {
            if (t10.tag === 4) {
              t10 = t10.stateNode.containerInfo;
              break e;
            }
            if (t10.tag === 3 || t10.tag === 5 || t10.tag === 27) break;
            t10 = t10.return;
          }
          t10 = null;
        }
        t10 != null && (n10 = t10);
      }
      t10 = this._fragmentFiber;
      var i10 = r10 = n10.compareDocumentPosition(e10);
      return n10 === e10 ? i10 = Node.DOCUMENT_POSITION_CONTAINS : r10 & Node.DOCUMENT_POSITION_CONTAINED_BY && ((n10 = v(t10)[1]) === null ? i10 = Node.DOCUMENT_POSITION_PRECEDING : (e10 = b(n10).compareDocumentPosition(e10), i10 = e10 === 0 || e10 & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i10 |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t10 = b(n10[0]), i10 = b(n10[n10.length - 1]);
    var a10 = _(this._fragmentFiber) ? t10.parentElement : r10;
    if (a10 == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    r10 = a10.compareDocumentPosition(t10) & Node.DOCUMENT_POSITION_CONTAINED_BY, a10 = a10.compareDocumentPosition(i10) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var o9 = t10.compareDocumentPosition(e10), s9 = i10.compareDocumentPosition(e10), c9 = o9 & Node.DOCUMENT_POSITION_CONTAINED_BY || s9 & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return s9 = r10 && a10 && o9 & Node.DOCUMENT_POSITION_FOLLOWING && s9 & Node.DOCUMENT_POSITION_PRECEDING, (t10 = r10 && t10 === e10 || a10 && i10 === e10 || c9 || s9 ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r10 && t10 === e10 || !a10 && i10 === e10 ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o9) & Node.DOCUMENT_POSITION_DISCONNECTED || t10 & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || _8(t10, this._fragmentFiber, n10[0], n10[n10.length - 1], e10) ? t10 : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function _8(e10, t10, n10, r10, i10) {
    var a10 = yr(i10);
    if (e10 & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (n10 = !!a10) e: {
        for (; a10 !== null; ) {
          if (a10.tag === 7 && (a10 === t10 || a10.alternate === t10)) {
            n10 = true;
            break e;
          }
          a10 = a10.return;
        }
        n10 = false;
      }
      return n10;
    }
    if (e10 & Node.DOCUMENT_POSITION_CONTAINS) {
      if (a10 === null) return a10 = i10.ownerDocument, i10 === a10 || i10 === a10.documentElement || i10 === a10.body;
      e: {
        for (a10 = t10, t10 = g(t10); a10 !== null; ) {
          if (!(a10.tag !== 5 && a10.tag !== 3 && a10.tag !== 27 || a10 !== t10 && a10.alternate !== t10)) {
            a10 = true;
            break e;
          }
          a10 = a10.return;
        }
        a10 = false;
      }
      return a10;
    }
    return e10 & Node.DOCUMENT_POSITION_PRECEDING ? ((t10 = !!a10) && !(t10 = a10 === n10) && ((t10 = ae(n10, a10, ie)) === null ? t10 = false : (h(t10, true, ne, a10, n10), a10 = ee, ee = null, t10 = a10 !== null)), t10) : e10 & Node.DOCUMENT_POSITION_FOLLOWING ? ((t10 = !!a10) && !(t10 = a10 === r10) && ((t10 = ae(r10, a10, ie)) === null ? t10 = false : (h(t10, true, re, a10, r10), a10 = ee, te = ee = null, t10 = a10 !== null)), t10) : false;
  }
  function v8(e10, t10) {
    var n10 = e10.ownerDocument.createRange();
    n10.selectNodeContents(e10), e10 = n10.getBoundingClientRect(), window.scrollTo(window.scrollX + e10.left, t10 ? window.scrollY + e10.top : window.scrollY + e10.bottom - window.innerHeight);
  }
  n8.prototype.scrollIntoView = function(e10) {
    if (typeof e10 == `object`) throw Error(s2(566));
    var t10 = [];
    h(this._fragmentFiber.child, false, l8, t10, void 0, void 0);
    var n10 = false !== e10;
    if (t10.length === 0) {
      var r10 = v(this._fragmentFiber);
      if ((r10 = n10 ? r10[1] || r10[0] || g(this._fragmentFiber) : r10[0] || r10[1]) === null) return;
      if (r10.tag === 6) {
        e10 = b(r10), v8(e10, n10);
        return;
      }
      if ((r10 = b(r10)).nodeType !== 9) {
        if (r10.nodeType === 11) {
          (n10 = `host` in r10 ? r10.host : null) !== null && n10.scrollIntoView(e10);
          return;
        }
        r10.scrollIntoView(e10);
      }
    }
    for (r10 = n10 ? t10.length - 1 : 0; r10 !== (n10 ? -1 : t10.length); ) {
      var i10 = t10[r10];
      i10.tag === 6 ? (i10 = b(i10), v8(i10, n10)) : b(i10).scrollIntoView(e10), r10 += n10 ? -1 : 1;
    }
  };
  function y8(e10, t10) {
    return e10 = b(e10), b8(e10, t10), false;
  }
  function b8(e10, t10) {
    e10.reactFragments ?? (e10.reactFragments = /* @__PURE__ */ new Set()), e10.reactFragments.add(t10);
  }
  function x8(e10, t10) {
    var n10 = t10._eventListeners;
    if (n10 !== null) for (var r10 = 0; r10 < n10.length; r10++) {
      var i10 = n10[r10];
      e10.addEventListener(i10.type, i10.attachedListener, a8(i10.optionsOrUseCapture));
    }
    e10.nodeType !== 3 && ((n10 = t10._observers) !== null && n10.forEach(function(n11) {
      for (var r11 = 0, i11 = 0; i11 < p8.length; i11++) {
        var a10 = p8[i11];
        (a10.fragmentInstance !== t10 || a10.observer !== n11 || a10.instance !== e10) && (p8[r11++] = a10);
      }
      p8.length = r11, n11.observe(e10);
    }), b8(e10, t10));
  }
  function S8(e10, t10) {
    var n10 = t10._eventListeners;
    if (n10 !== null) for (var r10 = 0; r10 < n10.length; r10++) {
      var i10 = n10[r10];
      e10.removeEventListener(i10.type, i10.attachedListener, a8(i10.optionsOrUseCapture));
    }
    e10.nodeType !== 3 && ((n10 = t10._observers) !== null && n10.forEach(function(n11) {
      typeof n11.rootMargin == `string` ? h8(t10, n11, e10) : n11.unobserve(e10);
    }), e10.reactFragments != null && e10.reactFragments.delete(t10));
  }
  function C8(e10) {
    var t10 = e10.firstChild;
    for (t10 && t10.nodeType === 10 && (t10 = t10.nextSibling); t10; ) {
      var n10 = t10;
      switch (t10 = t10.nextSibling, n10.nodeName) {
        case `HTML`:
        case `HEAD`:
        case `BODY`:
          C8(n10), vr(n10);
          continue;
        case `SCRIPT`:
        case `STYLE`:
          continue;
        case `LINK`:
          if (n10.rel.toLowerCase() === `stylesheet`) continue;
      }
      e10.removeChild(n10);
    }
  }
  function w8(e10, t10, n10, r10) {
    for (; e10.nodeType === 1; ) {
      var i10 = n10;
      if (e10.nodeName.toLowerCase() !== t10.toLowerCase()) {
        if (!r10 && (e10.nodeName !== `INPUT` || e10.type !== `hidden`)) break;
      } else if (!r10) {
        if (t10 === `input` && e10.type === `hidden`) {
          var a10 = i10.name == null ? null : `` + i10.name;
          if (i10.type === `hidden` && e10.getAttribute(`name`) === a10) return e10;
        } else return e10;
      } else if (!e10[gr]) switch (t10) {
        case `meta`:
          if (!e10.hasAttribute(`itemprop`)) break;
          return e10;
        case `link`:
          if ((a10 = e10.getAttribute(`rel`)) === `stylesheet` && e10.hasAttribute(`data-precedence`) || a10 !== i10.rel || e10.getAttribute(`href`) !== (i10.href == null || i10.href === `` ? null : i10.href) || e10.getAttribute(`crossorigin`) !== (i10.crossOrigin == null ? null : i10.crossOrigin) || e10.getAttribute(`title`) !== (i10.title == null ? null : i10.title)) break;
          return e10;
        case `style`:
          if (e10.hasAttribute(`data-precedence`)) break;
          return e10;
        case `script`:
          if (((a10 = e10.getAttribute(`src`)) !== (i10.src == null ? null : i10.src) || e10.getAttribute(`type`) !== (i10.type == null ? null : i10.type) || e10.getAttribute(`crossorigin`) !== (i10.crossOrigin == null ? null : i10.crossOrigin)) && a10 && e10.hasAttribute(`async`) && !e10.hasAttribute(`itemprop`)) break;
          return e10;
        default:
          return e10;
      }
      if ((e10 = rx(e10.nextSibling)) === null) break;
    }
    return null;
  }
  function T8(e10, t10, n10) {
    if (t10 === ``) return null;
    for (; e10.nodeType !== 3; ) if ((e10.nodeType !== 1 || e10.nodeName !== `INPUT` || e10.type !== `hidden`) && !n10 || (e10 = rx(e10.nextSibling)) === null) return null;
    return e10;
  }
  function E8(e10, t10) {
    for (; e10.nodeType !== 8; ) if ((e10.nodeType !== 1 || e10.nodeName !== `INPUT` || e10.type !== `hidden`) && !t10 || (e10 = rx(e10.nextSibling)) === null) return null;
    return e10;
  }
  function ex(e10) {
    return e10.data === `$?` || e10.data === `$~`;
  }
  function tx(e10) {
    return e10.data === `$!` || e10.data === `$?` && e10.ownerDocument.readyState !== `loading`;
  }
  function nx(e10, t10) {
    var n10 = e10.ownerDocument;
    if (e10.data === `$~`) e10._reactRetry = t10;
    else if (e10.data !== `$?` || n10.readyState !== `loading`) t10();
    else {
      var r10 = function() {
        t10(), n10.removeEventListener(`DOMContentLoaded`, r10);
      };
      n10.addEventListener(`DOMContentLoaded`, r10), e10._reactRetry = r10;
    }
  }
  function rx(e10) {
    for (; e10 != null; e10 = e10.nextSibling) {
      var t10 = e10.nodeType;
      if (t10 === 1 || t10 === 3) break;
      if (t10 === 8) {
        if ((t10 = e10.data) === `$` || t10 === `$!` || t10 === `$?` || t10 === `$~` || t10 === `&` || t10 === `F!` || t10 === `F`) break;
        if (t10 === `/$` || t10 === `/&`) return null;
      }
    }
    return e10;
  }
  var ix = null;
  function ax(e10) {
    e10 = e10.nextSibling;
    for (var t10 = 0; e10; ) {
      if (e10.nodeType === 8) {
        var n10 = e10.data;
        if (n10 === `/$` || n10 === `/&`) {
          if (t10 === 0) return rx(e10.nextSibling);
          t10--;
        } else n10 !== `$` && n10 !== `$!` && n10 !== `$?` && n10 !== `$~` && n10 !== `&` || t10++;
      }
      e10 = e10.nextSibling;
    }
    return null;
  }
  function ox(e10) {
    e10 = e10.previousSibling;
    for (var t10 = 0; e10; ) {
      if (e10.nodeType === 8) {
        var n10 = e10.data;
        if (n10 === `$` || n10 === `$!` || n10 === `$?` || n10 === `$~` || n10 === `&`) {
          if (t10 === 0) return e10;
          t10--;
        } else n10 !== `/$` && n10 !== `/&` || t10++;
      }
      e10 = e10.previousSibling;
    }
    return null;
  }
  function sx(e10, t10) {
    function n10() {
      r10 = true;
    }
    if (e10.ownerDocument.activeElement === e10) return true;
    var r10 = false;
    try {
      e10.ownerDocument.addEventListener(`focus`, n10, true), (e10.focus || HTMLElement.prototype.focus).call(e10, t10);
    } finally {
      e10.ownerDocument.removeEventListener(`focus`, n10, true);
    }
    return r10;
  }
  function cx(e10, t10, n10) {
    switch (t10 = ib(n10), e10) {
      case `html`:
        if (!(e10 = t10.documentElement)) throw Error(s2(452));
        return e10;
      case `head`:
        if (!(e10 = t10.head)) throw Error(s2(453));
        return e10;
      case `body`:
        if (!(e10 = t10.body)) throw Error(s2(454));
        return e10;
      default:
        throw Error(s2(451));
    }
  }
  function lx(e10, t10, n10) {
    for (var r10 in n10) {
      var i10 = n10[r10];
      n10.hasOwnProperty(r10) && i10 != null && Q(e10, t10, r10, null, T6, i10);
    }
    n10.dangerouslySetInnerHTML != null && (e10.textContent = ``), e10.onclick === ra && (e10.onclick = null), vr(e10);
  }
  function ux(e10) {
    for (var t10 = e10.attributes; t10.length; ) e10.removeAttributeNode(t10[0]);
    vr(e10);
  }
  var dx = /* @__PURE__ */ new Map(), fx = /* @__PURE__ */ new Set();
  function px(e10) {
    if (typeof e10.getRootNode == `function`) {
      var t10 = e10.getRootNode();
      if (t10.nodeType === 9 || t10.nodeType === 11) return t10;
    }
    return e10.nodeType === 9 ? e10 : e10.ownerDocument;
  }
  var mx = C.d;
  C.d = { f: function() {
    var e10 = mx.f(), t10 = d4();
    return e10 || t10;
  }, r: function(e10) {
    var t10 = br(e10);
    t10 !== null && t10.tag === 5 && t10.type === `form` ? cg(t10) : mx.r(e10);
  }, D: function(e10) {
    mx.D(e10), gx(`dns-prefetch`, e10, null);
  }, C: function(e10, t10) {
    mx.C(e10, t10), gx(`preconnect`, e10, t10);
  }, L: function(e10, t10, n10) {
    mx.L(e10, t10, n10);
    var r10 = hx;
    if (r10 && e10 && t10) {
      var i10 = `link[rel="preload"][as="` + hi(t10) + `"]`;
      t10 === `image` && n10 && n10.imageSrcSet ? (i10 += `[imagesrcset="` + hi(n10.imageSrcSet) + `"]`, typeof n10.imageSizes == `string` && (i10 += `[imagesizes="` + hi(n10.imageSizes) + `"]`)) : i10 += `[href="` + hi(e10) + `"]`;
      var a10 = i10;
      switch (t10) {
        case `style`:
          a10 = vx(e10);
          break;
        case `script`:
          a10 = Sx(e10);
      }
      if (!(dx.has(a10) || (e10 = x({ rel: `preload`, href: t10 === `image` && n10 && n10.imageSrcSet ? void 0 : e10, as: t10 }, n10), dx.set(a10, e10), r10.querySelector(i10) !== null || t10 === `style` && r10.querySelector(yx(a10)) || t10 === `script` && r10.querySelector(Cx(a10))))) {
        var o9 = r10.createElement(`link`);
        $(o9, `link`, e10), t10 === `style` && (o9[_r] = true, o9.onload = o9.onerror = function() {
          Cr(o9);
        }), T(o9), r10.head.appendChild(o9);
      }
    }
  }, m: function(e10, t10) {
    mx.m(e10, t10);
    var n10 = hx;
    if (n10 && e10) {
      var r10 = t10 && typeof t10.as == `string` ? t10.as : `script`, i10 = `link[rel="modulepreload"][as="` + hi(r10) + `"][href="` + hi(e10) + `"]`, a10 = i10;
      switch (r10) {
        case `audioworklet`:
        case `paintworklet`:
        case `serviceworker`:
        case `sharedworker`:
        case `worker`:
        case `script`:
          a10 = Sx(e10);
      }
      if (!dx.has(a10) && (e10 = x({ rel: `modulepreload`, href: e10 }, t10), dx.set(a10, e10), n10.querySelector(i10) === null)) {
        switch (r10) {
          case `audioworklet`:
          case `paintworklet`:
          case `serviceworker`:
          case `sharedworker`:
          case `worker`:
          case `script`:
            if (n10.querySelector(Cx(a10))) return;
        }
        r10 = n10.createElement(`link`), $(r10, `link`, e10), T(r10), n10.head.appendChild(r10);
      }
    }
  }, X: function(e10, t10) {
    mx.X(e10, t10);
    var n10 = hx;
    if (n10 && e10) {
      var r10 = Sr(n10).hoistableScripts, i10 = Sx(e10), a10 = r10.get(i10);
      a10 || ((a10 = n10.querySelector(Cx(i10))) || (e10 = x({ src: e10, async: true }, t10), (t10 = dx.get(i10)) && e5(e10, t10), a10 = n10.createElement(`script`), T(a10), $(a10, `link`, e10), n10.head.appendChild(a10)), a10 = { type: `script`, instance: a10, count: 1, state: null }, r10.set(i10, a10));
    }
  }, S: function(e10, t10, n10) {
    mx.S(e10, t10, n10);
    var r10 = hx;
    if (r10 && e10) {
      var i10 = Sr(r10).hoistableStyles, a10 = vx(e10);
      t10 || (t10 = `default`);
      var o9 = i10.get(a10);
      if (!o9) {
        var s9 = { loading: 0, preload: null };
        if (o9 = r10.querySelector(yx(a10))) s9.loading = 5;
        else {
          e10 = x({ rel: `stylesheet`, href: e10, "data-precedence": t10 }, n10), (n10 = dx.get(a10)) && Ex(e10, n10);
          var c9 = o9 = r10.createElement(`link`);
          T(c9), $(c9, `link`, e10), c9._p = new Promise(function(e11, t11) {
            c9.onload = e11, c9.onerror = t11;
          }), c9.addEventListener(`load`, function() {
            s9.loading |= 1;
          }), c9.addEventListener(`error`, function() {
            s9.loading |= 2;
          }), s9.loading |= 4, Tx(o9, t10, r10);
        }
        o9 = { type: `stylesheet`, instance: o9, count: 1, state: s9 }, i10.set(a10, o9);
      }
    }
  }, M: function(e10, t10) {
    mx.M(e10, t10);
    var n10 = hx;
    if (n10 && e10) {
      var r10 = Sr(n10).hoistableScripts, i10 = Sx(e10), a10 = r10.get(i10);
      a10 || ((a10 = n10.querySelector(Cx(i10))) || (e10 = x({ src: e10, async: true, type: `module` }, t10), (t10 = dx.get(i10)) && e5(e10, t10), a10 = n10.createElement(`script`), T(a10), $(a10, `link`, e10), n10.head.appendChild(a10)), a10 = { type: `script`, instance: a10, count: 1, state: null }, r10.set(i10, a10));
    }
  } };
  var hx = typeof document > `u` ? null : document;
  function gx(e10, t10, n10) {
    var r10 = hx;
    if (r10 && typeof t10 == `string` && t10) {
      var i10 = hi(t10);
      i10 = `link[rel="` + e10 + `"][href="` + i10 + `"]`, typeof n10 == `string` && (i10 += `[crossorigin="` + n10 + `"]`), fx.has(i10) || (fx.add(i10), e10 = { rel: e10, crossOrigin: n10, href: t10 }, r10.querySelector(i10) === null && (t10 = r10.createElement(`link`), $(t10, `link`, e10), T(t10), r10.head.appendChild(t10)));
    }
  }
  function _x(e10, t10, n10, r10) {
    var i10 = (i10 = lt.current) ? px(i10) : null;
    if (!i10) throw Error(s2(446));
    switch (e10) {
      case `meta`:
      case `title`:
        return null;
      case `style`:
        return typeof n10.precedence == `string` && typeof n10.href == `string` ? (n10 = vx(n10.href), t10 = Sr(i10).hoistableStyles, (r10 = t10.get(n10)) || (r10 = { type: `style`, instance: null, count: 0, state: null }, t10.set(n10, r10)), r10) : { type: `void`, instance: null, count: 0, state: null };
      case `link`:
        if (n10.rel === `stylesheet` && typeof n10.href == `string` && typeof n10.precedence == `string`) {
          e10 = vx(n10.href);
          var a10 = Sr(i10).hoistableStyles, o9 = a10.get(e10);
          if (o9 || (i10 = i10.ownerDocument || i10, o9 = { type: `stylesheet`, instance: null, count: 0, state: { loading: 0, preload: null } }, a10.set(e10, o9), (a10 = i10.querySelector(yx(e10))) ? a10._p || (o9.instance = a10, o9.state.loading = 5) : ((a10 = dx.get(e10)) || (a10 = { rel: `preload`, as: `style`, href: n10.href, crossOrigin: n10.crossOrigin, integrity: n10.integrity, media: n10.media, hrefLang: n10.hrefLang, referrerPolicy: n10.referrerPolicy }, dx.set(e10, a10)), xx(i10, e10, a10, o9.state))), t10 && r10 === null) throw Error(s2(528, ``));
          return o9;
        }
        if (t10 && r10 !== null) throw Error(s2(529, ``));
        return null;
      case `script`:
        return t10 = n10.async, typeof (n10 = n10.src) == `string` && t10 && typeof t10 != `function` && typeof t10 != `symbol` ? (n10 = Sx(n10), t10 = Sr(i10).hoistableScripts, (r10 = t10.get(n10)) || (r10 = { type: `script`, instance: null, count: 0, state: null }, t10.set(n10, r10)), r10) : { type: `void`, instance: null, count: 0, state: null };
      default:
        throw Error(s2(444, e10));
    }
  }
  function vx(e10) {
    return `href="` + hi(e10) + `"`;
  }
  function yx(e10) {
    return `link[rel="stylesheet"][` + e10 + `]`;
  }
  function bx(e10) {
    return x({}, e10, { "data-precedence": e10.precedence, precedence: null });
  }
  function xx(e10, t10, n10, r10) {
    if (t10 = e10.querySelector(`link[rel="preload"][as="style"][` + t10 + `]`)) {
      if (true !== t10[_r]) {
        r10.loading = 1;
        return;
      }
    } else t10 = e10.createElement(`link`), t10[_r] = true, t10.onload = t10.onerror = Cr.bind(null, t10), $(t10, `link`, n10), T(t10), e10.head.appendChild(t10);
    r10.preload = t10, t10.addEventListener(`load`, function() {
      return r10.loading |= 1;
    }), t10.addEventListener(`error`, function() {
      return r10.loading |= 2;
    });
  }
  function Sx(e10) {
    return `[src="` + hi(e10) + `"]`;
  }
  function Cx(e10) {
    return `script[async]` + e10;
  }
  function wx(e10, t10, n10) {
    if (t10.count++, t10.instance === null) switch (t10.type) {
      case `style`:
        var r10 = e10.querySelector(`style[data-href~="` + hi(n10.href) + `"]`);
        if (r10) return t10.instance = r10, T(r10), r10;
        var i10 = x({}, n10, { "data-href": n10.href, "data-precedence": n10.precedence, href: null, precedence: null });
        return r10 = (e10.ownerDocument || e10).createElement(`style`), T(r10), $(r10, `style`, i10), Tx(r10, n10.precedence, e10), t10.instance = r10;
      case `stylesheet`:
        i10 = vx(n10.href);
        var a10 = e10.querySelector(yx(i10));
        if (a10) return t10.state.loading |= 4, t10.instance = a10, T(a10), a10;
        r10 = bx(n10), (i10 = dx.get(i10)) && Ex(r10, i10), a10 = (e10.ownerDocument || e10).createElement(`link`), T(a10);
        var o9 = a10;
        return o9._p = new Promise(function(e11, t11) {
          o9.onload = e11, o9.onerror = t11;
        }), $(a10, `link`, r10), t10.state.loading |= 4, Tx(a10, n10.precedence, e10), t10.instance = a10;
      case `script`:
        return a10 = Sx(n10.src), (i10 = e10.querySelector(Cx(a10))) ? (t10.instance = i10, T(i10), i10) : (r10 = n10, (i10 = dx.get(a10)) && (r10 = x({}, n10), e5(r10, i10)), e10 = e10.ownerDocument || e10, i10 = e10.createElement(`script`), T(i10), $(i10, `link`, r10), e10.head.appendChild(i10), t10.instance = i10);
      case `void`:
        return null;
      default:
        throw Error(s2(443, t10.type));
    }
    else t10.type === `stylesheet` && !(t10.state.loading & 4) && (r10 = t10.instance, t10.state.loading |= 4, Tx(r10, n10.precedence, e10));
    return t10.instance;
  }
  function Tx(e10, t10, n10) {
    for (var r10 = n10.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`), i10 = r10.length ? r10[r10.length - 1] : null, a10 = i10, o9 = 0; o9 < r10.length; o9++) {
      var s9 = r10[o9];
      if (s9.dataset.precedence === t10) a10 = s9;
      else if (a10 !== i10) break;
    }
    a10 ? a10.parentNode.insertBefore(e10, a10.nextSibling) : (t10 = n10.nodeType === 9 ? n10.head : n10).insertBefore(e10, t10.firstChild);
  }
  function Ex(e10, t10) {
    e10.crossOrigin ?? (e10.crossOrigin = t10.crossOrigin), e10.referrerPolicy ?? (e10.referrerPolicy = t10.referrerPolicy), e10.title ?? (e10.title = t10.title);
  }
  function e5(e10, t10) {
    e10.crossOrigin ?? (e10.crossOrigin = t10.crossOrigin), e10.referrerPolicy ?? (e10.referrerPolicy = t10.referrerPolicy), e10.integrity ?? (e10.integrity = t10.integrity);
  }
  var t5 = null;
  function n5(e10, t10, n10) {
    if (t5 === null) {
      var r10 = /* @__PURE__ */ new Map(), i10 = t5 = /* @__PURE__ */ new Map();
      i10.set(n10, r10);
    } else i10 = t5, (r10 = i10.get(n10)) || (r10 = /* @__PURE__ */ new Map(), i10.set(n10, r10));
    if (r10.has(e10)) return r10;
    for (r10.set(e10, null), n10 = n10.getElementsByTagName(e10), i10 = 0; i10 < n10.length; i10++) {
      var a10 = n10[i10];
      if (!(a10[gr] || a10[lr] || e10 === `link` && a10.getAttribute(`rel`) === `stylesheet`) && a10.namespaceURI !== `http://www.w3.org/2000/svg`) {
        var o9 = a10.getAttribute(t10) || ``;
        o9 = e10 + o9;
        var s9 = r10.get(o9);
        s9 ? s9.push(a10) : r10.set(o9, [a10]);
      }
    }
    return r10;
  }
  function r5(e10, t10, n10) {
    (e10 = e10.ownerDocument || e10).head.insertBefore(n10, t10 === `title` ? e10.querySelector(`head > title`) : null);
  }
  function i5(e10, t10, n10) {
    if (n10 === 1 || t10.itemProp != null) return false;
    switch (e10) {
      case `meta`:
      case `title`:
        return true;
      case `style`:
        if (typeof t10.precedence != `string` || typeof t10.href != `string` || t10.href === ``) break;
        return true;
      case `link`:
        if (typeof t10.rel != `string` || typeof t10.href != `string` || t10.href === `` || t10.onLoad || t10.onError) break;
        return t10.rel !== `stylesheet` || (e10 = t10.disabled, typeof t10.precedence == `string` && e10 == null);
      case `script`:
        if (t10.async && typeof t10.async != `function` && typeof t10.async != `symbol` && !t10.onLoad && !t10.onError && t10.src && typeof t10.src == `string`) return true;
    }
    return false;
  }
  function a5(e10, t10) {
    return e10 === `img` && t10.src != null && t10.src !== `` && t10.onLoad == null && t10.loading !== `lazy`;
  }
  function o5(e10) {
    return !(e10.type === `stylesheet` && !(e10.state.loading & 3));
  }
  function s5(e10) {
    return (e10.width || 100) * (e10.height || 100) * (typeof devicePixelRatio == `number` ? devicePixelRatio : 1) * 0.25;
  }
  function c5(e10, t10) {
    typeof t10.decode == `function` && (e10.imgCount++, t10.complete || (e10.imgBytes += s5(t10), e10.suspenseyImages.push(t10)), e10 = m5.bind(e10), t10.decode().then(e10, e10));
  }
  function l5(e10, t10, n10, r10) {
    if (n10.type === `stylesheet` && (typeof r10.media != `string` || false !== matchMedia(r10.media).matches) && !(n10.state.loading & 4)) {
      if (n10.instance === null) {
        var i10 = vx(r10.href), a10 = t10.querySelector(yx(i10));
        if (a10) {
          typeof (t10 = a10._p) == `object` && t10 && typeof t10.then == `function` && (e10.count++, e10 = p5.bind(e10), t10.then(e10, e10)), n10.state.loading |= 4, n10.instance = a10, T(a10);
          return;
        }
        a10 = t10.ownerDocument || t10, r10 = bx(r10), (i10 = dx.get(i10)) && Ex(r10, i10), a10 = a10.createElement(`link`), T(a10);
        var o9 = a10;
        o9._p = new Promise(function(e11, t11) {
          o9.onload = e11, o9.onerror = t11;
        }), $(a10, `link`, r10), n10.instance = a10;
      }
      e10.stylesheets === null && (e10.stylesheets = /* @__PURE__ */ new Map()), e10.stylesheets.set(n10, t10), (t10 = n10.state.preload) && !(n10.state.loading & 3) && (e10.count++, n10 = p5.bind(e10), t10.addEventListener(`load`, n10), t10.addEventListener(`error`, n10));
    }
  }
  var u5 = 0;
  function d5(e10, t10) {
    return e10.stylesheets && e10.count === 0 && g5(e10, e10.stylesheets), 0 < e10.count || 0 < e10.imgCount ? function(n10) {
      var r10 = setTimeout(function() {
        if (e10.stylesheets && g5(e10, e10.stylesheets), e10.unsuspend) {
          var t11 = e10.unsuspend;
          e10.unsuspend = null, t11();
        }
      }, 6e4 + t10);
      0 < e10.imgBytes && u5 === 0 && (u5 = 62500 * tb());
      var i10 = setTimeout(function() {
        if (e10.waitingForImages = false, e10.count === 0 && (e10.stylesheets && g5(e10, e10.stylesheets), e10.unsuspend)) {
          var t11 = e10.unsuspend;
          e10.unsuspend = null, t11();
        }
      }, (e10.imgBytes > u5 ? 50 : 800) + t10);
      return e10.unsuspend = n10, function() {
        e10.unsuspend = null, clearTimeout(r10), clearTimeout(i10);
      };
    } : null;
  }
  function f5(e10) {
    if (e10.count === 0 && (e10.imgCount === 0 || !e10.waitingForImages)) {
      if (e10.stylesheets) g5(e10, e10.stylesheets);
      else if (e10.unsuspend) {
        var t10 = e10.unsuspend;
        e10.unsuspend = null, t10();
      }
    }
  }
  function p5() {
    this.count--, f5(this);
  }
  function m5() {
    this.imgCount--, f5(this);
  }
  var h5 = null;
  function g5(e10, t10) {
    e10.stylesheets = null, e10.unsuspend !== null && (e10.count++, h5 = /* @__PURE__ */ new Map(), t10.forEach(_5, e10), h5 = null, p5.call(e10));
  }
  function _5(e10, t10) {
    if (!(t10.state.loading & 4)) {
      var n10 = h5.get(e10);
      if (n10) var r10 = n10.get(null);
      else {
        n10 = /* @__PURE__ */ new Map(), h5.set(e10, n10);
        for (var i10 = e10.querySelectorAll(`link[data-precedence],style[data-precedence]`), a10 = 0; a10 < i10.length; a10++) {
          var o9 = i10[a10];
          (o9.nodeName === `LINK` || o9.getAttribute(`media`) !== `not all`) && (n10.set(o9.dataset.precedence, o9), r10 = o9);
        }
        r10 && n10.set(null, r10);
      }
      i10 = t10.instance, o9 = i10.getAttribute(`data-precedence`), (a10 = n10.get(o9) || r10) === r10 && n10.set(null, i10), n10.set(o9, i10), this.count++, r10 = p5.bind(this), i10.addEventListener(`load`, r10), i10.addEventListener(`error`, r10), a10 ? a10.parentNode.insertBefore(i10, a10.nextSibling) : (e10 = e10.nodeType === 9 ? e10.head : e10).insertBefore(i10, e10.firstChild), t10.state.loading |= 4;
    }
  }
  var v5 = { $$typeof: pe, Provider: null, Consumer: null, _currentValue: nt, _currentValue2: nt, _threadCount: 0 };
  function y5(e10, t10, n10, r10, i10, a10, o9, s9, c9) {
    this.tag = 1, this.containerInfo = e10, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Tn(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Tn(0), this.hiddenUpdates = Tn(null), this.identifierPrefix = r10, this.onUncaughtError = i10, this.onCaughtError = a10, this.onRecoverableError = o9, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c9, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function b5(e10, t10, n10, r10, i10, a10, o9, s9, c9, l9, u9, d9) {
    return e10 = new y5(e10, t10, n10, o9, c9, l9, u9, d9, s9), t10 = 1, true === a10 && (t10 |= 24), a10 = _l(3, null, null, t10), e10.current = a10, a10.stateNode = e10, t10 = md(), t10.refCount++, e10.pooledCache = t10, t10.refCount++, a10.memoizedState = { element: r10, isDehydrated: n10, cache: t10 }, Cf(a10), e10;
  }
  function x5(e10) {
    return e10 ? e10 = hl : hl;
  }
  function S5(e10, t10, n10, r10, i10, a10) {
    i10 = x5(i10), r10.context === null ? r10.context = i10 : r10.pendingContext = i10, r10 = Tf(t10), r10.payload = { element: n10 }, (a10 = a10 === void 0 ? null : a10) !== null && (r10.callback = a10), (n10 = Ef(e10, r10, t10)) !== null && (o4(n10, e10, t10), ep(n10, e10, t10));
  }
  function C5(e10, t10) {
    if ((e10 = e10.memoizedState) !== null && e10.dehydrated !== null) {
      var n10 = e10.retryLane;
      e10.retryLane = n10 !== 0 && n10 < t10 ? n10 : t10;
    }
  }
  function w5(e10, t10) {
    C5(e10, t10), (e10 = e10.alternate) && C5(e10, t10);
  }
  function T5(e10) {
    if (e10.tag === 13 || e10.tag === 31) {
      var t10 = fl(e10, 67108864);
      t10 !== null && o4(t10, e10, 67108864), w5(e10, 67108864);
    }
  }
  function E5(e10) {
    if (e10.tag === 13 || e10.tag === 31) {
      var t10 = r4();
      t10 = ir(t10);
      var n10 = fl(e10, t10);
      n10 !== null && o4(n10, e10, t10), w5(e10, t10);
    }
  }
  var e7 = true;
  function t7(e10, t10, n10, r10) {
    var i10 = S.T;
    S.T = null;
    var a10 = C.p;
    try {
      C.p = 2, r7(e10, t10, n10, r10);
    } finally {
      C.p = a10, S.T = i10;
    }
  }
  function n7(e10, t10, n10, r10) {
    var i10 = S.T;
    S.T = null;
    var a10 = C.p;
    try {
      C.p = 8, r7(e10, t10, n10, r10);
    } finally {
      C.p = a10, S.T = i10;
    }
  }
  function r7(e10, t10, n10, r10) {
    if (e7) {
      var i10 = i7(r10);
      if (i10 === null) h6(e10, t10, r10, a7, n10), g7(e10, r10);
      else if (v7(i10, e10, t10, n10, r10)) r10.stopPropagation();
      else if (g7(e10, r10), t10 & 4 && -1 < h7.indexOf(e10)) {
        for (; i10 !== null; ) {
          var a10 = br(i10);
          if (a10 !== null) switch (a10.tag) {
            case 3:
              if ((a10 = a10.stateNode).current.memoizedState.isDehydrated) {
                var o9 = yn(a10.pendingLanes);
                if (o9 !== 0) {
                  var s9 = a10;
                  for (s9.pendingLanes |= 2, s9.entangledLanes |= 2; o9; ) {
                    var c9 = 1 << 31 - pn(o9);
                    s9.entanglements[1] |= c9, o9 &= ~c9;
                  }
                  C3(a10), !(U & 6) && (g2 = en() + 500, w3(0, false));
                }
              }
              break;
            case 31:
            case 13:
              (s9 = fl(a10, 2)) !== null && o4(s9, a10, 2), d4(), w5(a10, 2);
          }
          if ((a10 = i7(r10)) === null && h6(e10, t10, r10, a7, n10), a10 === i10) break;
          i10 = a10;
        }
        i10 !== null && r10.stopPropagation();
      } else h6(e10, t10, r10, null, n10);
    }
  }
  function i7(e10) {
    return e10 = aa(e10), o7(e10);
  }
  var a7 = null;
  function o7(e10) {
    if (a7 = null, (e10 = yr(e10)) !== null) {
      var t10 = l2(e10);
      if (t10 === null) e10 = null;
      else {
        var n10 = t10.tag;
        if (n10 === 13) {
          if ((e10 = u2(t10)) !== null) return e10;
          e10 = null;
        } else if (n10 === 31) {
          if ((e10 = d2(t10)) !== null) return e10;
          e10 = null;
        } else if (n10 === 3) {
          if (t10.stateNode.current.memoizedState.isDehydrated) return t10.tag === 3 ? t10.stateNode.containerInfo : null;
          e10 = null;
        } else t10 !== e10 && (e10 = null);
      }
    }
    return a7 = e10, null;
  }
  function s7(e10) {
    switch (e10) {
      case `beforetoggle`:
      case `cancel`:
      case `click`:
      case `close`:
      case `contextmenu`:
      case `copy`:
      case `cut`:
      case `auxclick`:
      case `dblclick`:
      case `dragend`:
      case `dragstart`:
      case `drop`:
      case `focusin`:
      case `focusout`:
      case `input`:
      case `invalid`:
      case `keydown`:
      case `keypress`:
      case `keyup`:
      case `mousedown`:
      case `mouseup`:
      case `paste`:
      case `pause`:
      case `play`:
      case `pointercancel`:
      case `pointerdown`:
      case `pointerup`:
      case `ratechange`:
      case `reset`:
      case `seeked`:
      case `submit`:
      case `toggle`:
      case `touchcancel`:
      case `touchend`:
      case `touchstart`:
      case `volumechange`:
      case `change`:
      case `selectionchange`:
      case `textInput`:
      case `compositionstart`:
      case `compositionend`:
      case `compositionupdate`:
      case `beforeblur`:
      case `afterblur`:
      case `beforeinput`:
      case `blur`:
      case `fullscreenchange`:
      case `fullscreenerror`:
      case `focus`:
      case `hashchange`:
      case `popstate`:
      case `select`:
      case `selectstart`:
        return 2;
      case `drag`:
      case `dragenter`:
      case `dragexit`:
      case `dragleave`:
      case `dragover`:
      case `mousemove`:
      case `mouseout`:
      case `mouseover`:
      case `pointermove`:
      case `pointerout`:
      case `pointerover`:
      case `resize`:
      case `scroll`:
      case `touchmove`:
      case `wheel`:
      case `mouseenter`:
      case `mouseleave`:
      case `pointerenter`:
      case `pointerleave`:
        return 8;
      case `message`:
        switch (tn()) {
          case nn:
            return 2;
          case rn:
            return 8;
          case an:
          case on:
            return 32;
          case sn:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var c7 = false, l7 = null, u7 = null, d7 = null, f7 = /* @__PURE__ */ new Map(), p7 = /* @__PURE__ */ new Map(), m7 = [], h7 = `mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);
  function g7(e10, t10) {
    switch (e10) {
      case `focusin`:
      case `focusout`:
        l7 = null;
        break;
      case `dragenter`:
      case `dragleave`:
        u7 = null;
        break;
      case `mouseover`:
      case `mouseout`:
        d7 = null;
        break;
      case `pointerover`:
      case `pointerout`:
        f7.delete(t10.pointerId);
        break;
      case `gotpointercapture`:
      case `lostpointercapture`:
        p7.delete(t10.pointerId);
    }
  }
  function _7(e10, t10, n10, r10, i10, a10) {
    return e10 === null || e10.nativeEvent !== a10 ? (e10 = { blockedOn: t10, domEventName: n10, eventSystemFlags: r10, nativeEvent: a10, targetContainers: [i10] }, t10 !== null && (t10 = br(t10)) !== null && T5(t10), e10) : (e10.eventSystemFlags |= r10, t10 = e10.targetContainers, i10 !== null && t10.indexOf(i10) === -1 && t10.push(i10), e10);
  }
  function v7(e10, t10, n10, r10, i10) {
    switch (t10) {
      case `focusin`:
        return l7 = _7(l7, e10, t10, n10, r10, i10), true;
      case `dragenter`:
        return u7 = _7(u7, e10, t10, n10, r10, i10), true;
      case `mouseover`:
        return d7 = _7(d7, e10, t10, n10, r10, i10), true;
      case `pointerover`:
        var a10 = i10.pointerId;
        return f7.set(a10, _7(f7.get(a10) || null, e10, t10, n10, r10, i10)), true;
      case `gotpointercapture`:
        return a10 = i10.pointerId, p7.set(a10, _7(p7.get(a10) || null, e10, t10, n10, r10, i10)), true;
    }
    return false;
  }
  function y7(e10) {
    var t10 = yr(e10.target);
    if (t10 !== null) {
      var n10 = l2(t10);
      if (n10 !== null) {
        if ((t10 = n10.tag) === 13) {
          if ((t10 = u2(n10)) !== null) {
            e10.blockedOn = t10, sr(e10.priority, function() {
              E5(n10);
            });
            return;
          }
        } else if (t10 === 31) {
          if ((t10 = d2(n10)) !== null) {
            e10.blockedOn = t10, sr(e10.priority, function() {
              E5(n10);
            });
            return;
          }
        } else if (t10 === 3 && n10.stateNode.current.memoizedState.isDehydrated) {
          e10.blockedOn = n10.tag === 3 ? n10.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e10.blockedOn = null;
  }
  function b7(e10) {
    if (e10.blockedOn !== null) return false;
    for (var t10 = e10.targetContainers; 0 < t10.length; ) {
      var n10 = i7(e10.nativeEvent);
      if (n10 === null) {
        n10 = e10.nativeEvent;
        var r10 = new n10.constructor(n10.type, n10);
        ia = r10, n10.target.dispatchEvent(r10), ia = null;
      } else return (t10 = br(n10)) !== null && T5(t10), e10.blockedOn = n10, false;
      t10.shift();
    }
    return true;
  }
  function x7(e10, t10, n10) {
    b7(e10) && n10.delete(t10);
  }
  function S7() {
    c7 = false, l7 !== null && b7(l7) && (l7 = null), u7 !== null && b7(u7) && (u7 = null), d7 !== null && b7(d7) && (d7 = null), f7.forEach(x7), p7.forEach(x7);
  }
  function C7(e10, n10) {
    e10.blockedOn === n10 && (e10.blockedOn = null, c7 || (c7 = true, t2.unstable_scheduleCallback(t2.unstable_NormalPriority, S7)));
  }
  var w7 = null;
  function T7(e10) {
    w7 !== e10 && (w7 = e10, t2.unstable_scheduleCallback(t2.unstable_NormalPriority, function() {
      w7 === e10 && (w7 = null);
      for (var t10 = 0; t10 < e10.length; t10 += 3) {
        var n10 = e10[t10], r10 = e10[t10 + 1], i10 = e10[t10 + 2];
        if (typeof r10 != `function`) {
          if (o7(r10 || n10) === null) continue;
          break;
        }
        var a10 = br(n10);
        a10 !== null && (e10.splice(t10, 3), t10 -= 3, og(a10, { pending: true, data: i10, method: n10.method, action: r10 }, r10, i10));
      }
    }));
  }
  function E7(e10) {
    function t10(t11) {
      return C7(t11, e10);
    }
    l7 !== null && C7(l7, e10), u7 !== null && C7(u7, e10), d7 !== null && C7(d7, e10), f7.forEach(t10), p7.forEach(t10);
    for (var n10 = 0; n10 < m7.length; n10++) {
      var r10 = m7[n10];
      r10.blockedOn === e10 && (r10.blockedOn = null);
    }
    for (; 0 < m7.length && (n10 = m7[0]).blockedOn === null; ) y7(n10), n10.blockedOn === null && m7.shift();
    if ((n10 = (e10.ownerDocument || e10).$$reactFormReplay) != null) for (r10 = 0; r10 < n10.length; r10 += 3) {
      var i10 = n10[r10], a10 = n10[r10 + 1], o9 = i10[ur] || null;
      if (typeof a10 == `function`) o9 || T7(n10);
      else if (o9) {
        var s9 = null;
        if (a10 && a10.hasAttribute(`formAction`)) {
          if (i10 = a10, o9 = a10[ur] || null) s9 = o9.formAction;
          else if (o7(i10) !== null) continue;
        } else s9 = o9.action;
        typeof s9 == `function` ? n10[r10 + 1] = s9 : (n10.splice(r10, 3), r10 -= 3), T7(n10);
      }
    }
  }
  function e9() {
    function e10(e11) {
      e11.canIntercept && e11.info === `react-transition` && e11.intercept({ handler: function() {
        return new Promise(function(e12) {
          return i10 = e12;
        });
      }, focusReset: `manual`, scroll: `manual` });
    }
    function t10() {
      i10 !== null && (i10(), i10 = null), r10 || setTimeout(n10, 20);
    }
    function n10() {
      if (!r10 && !navigation.transition) {
        var e11 = navigation.currentEntry;
        e11 && e11.url != null && navigation.navigate(e11.url, { state: e11.getState(), info: `react-transition`, history: `replace` });
      }
    }
    if (typeof navigation == `object`) {
      var r10 = false, i10 = null;
      return navigation.addEventListener(`navigate`, e10), navigation.addEventListener(`navigatesuccess`, t10), navigation.addEventListener(`navigateerror`, t10), setTimeout(n10, 100), function() {
        r10 = true, navigation.removeEventListener(`navigate`, e10), navigation.removeEventListener(`navigatesuccess`, t10), navigation.removeEventListener(`navigateerror`, t10), i10 !== null && (i10(), i10 = null);
      };
    }
  }
  function t9(e10) {
    this._internalRoot = e10;
  }
  n9.prototype.render = t9.prototype.render = function(e10) {
    var t10 = this._internalRoot;
    if (t10 === null) throw Error(s2(409));
    S5(t10.current, r4(), e10, t10, null, null);
  }, n9.prototype.unmount = t9.prototype.unmount = function() {
    var e10 = this._internalRoot;
    if (e10 !== null) {
      this._internalRoot = null;
      var t10 = e10.containerInfo;
      S5(e10.current, 2, null, e10, null, null), d4(), t10[dr] = null;
    }
  };
  function n9(e10) {
    this._internalRoot = e10;
  }
  n9.prototype.unstable_scheduleHydration = function(e10) {
    if (e10) {
      var t10 = or();
      e10 = { blockedOn: null, target: e10, priority: t10 };
      for (var n10 = 0; n10 < m7.length && t10 !== 0 && t10 < m7[n10].priority; n10++) ;
      m7.splice(n10, 0, e10), n10 === 0 && y7(e10);
    }
  };
  var r9 = i2.version;
  if (r9 !== `19.3.1`) throw Error(s2(527, r9, `19.3.1`));
  C.findDOMNode = function(e10) {
    var t10 = e10._reactInternals;
    if (t10 === void 0) throw typeof e10.render == `function` ? Error(s2(188)) : (e10 = Object.keys(e10).join(`,`), Error(s2(268, e10)));
    return e10 = p(t10), e10 = e10 === null ? null : m(e10), e10 = e10 === null ? null : e10.stateNode;
  };
  var i9 = { bundleType: 0, version: `19.3.1`, rendererPackageName: `react-dom`, currentDispatcherRef: S, reconcilerVersion: `19.3.1` };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u`) {
    var a9 = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!a9.isDisabled && a9.supportsFiber) try {
      un = a9.inject(i9), dn = a9;
    } catch {
    }
  }
  e2.createRoot = function(e10, t10) {
    if (!c2(e10)) throw Error(s2(299));
    var n10 = false, r10 = ``, i10 = n_, a10 = r_, o9 = i_;
    return t10 != null && (true === t10.unstable_strictMode && (n10 = true), t10.identifierPrefix !== void 0 && (r10 = t10.identifierPrefix), t10.onUncaughtError !== void 0 && (i10 = t10.onUncaughtError), t10.onCaughtError !== void 0 && (a10 = t10.onCaughtError), t10.onRecoverableError !== void 0 && (o9 = t10.onRecoverableError)), t10 = b5(e10, 1, false, null, null, n10, r10, null, i10, a10, o9, e9), e10[dr] = t10.current, p6(e10), new t9(t10);
  }, e2.hydrateRoot = function(e10, t10, n10) {
    if (!c2(e10)) throw Error(s2(299));
    var r10 = false, i10 = ``, a10 = n_, o9 = r_, l9 = i_, u9 = null;
    return n10 != null && (true === n10.unstable_strictMode && (r10 = true), n10.identifierPrefix !== void 0 && (i10 = n10.identifierPrefix), n10.onUncaughtError !== void 0 && (a10 = n10.onUncaughtError), n10.onCaughtError !== void 0 && (o9 = n10.onCaughtError), n10.onRecoverableError !== void 0 && (l9 = n10.onRecoverableError), n10.formState !== void 0 && (u9 = n10.formState)), t10 = b5(e10, 1, true, t10, n10 ?? null, r10, i10, u9, a10, o9, l9, e9), t10.context = x5(null), n10 = t10.current, r10 = r4(), r10 = ir(r10), i10 = Tf(r10), i10.callback = null, Ef(n10, i10, r10), n10 = r10, t10.current.lanes = n10, En(t10, n10), C3(t10), e10[dr] = t10.current, p6(e10), new n9(t10);
  }, e2.version = `19.3.1`;
})), s = e(t(((e2, t2) => {
  function n2() {
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u` && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == `function`) try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n2);
    } catch (e3) {
      console.error(e3);
    }
  }
  n2(), t2.exports = o();
}))()), c = s, l = c.createRoot, u = c.hydrateRoot, d = c.version, f = Reflect.get(s, `default`) ?? s;
export {
  l as createRoot,
  f as default,
  u as hydrateRoot,
  d as version
};
