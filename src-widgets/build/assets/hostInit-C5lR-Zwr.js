import { t as e } from "./helpers-Bds0dtuo.js";
import { t } from "./vite-preload-helper-R788qrqa.js";
let i, a;
let __tla = (async () => {
  var _a, _b;
  var n = `__mf_module_cache__`;
  globalThis[n] || (globalThis[n] = {
    share: {},
    remote: {}
  }), (_a = globalThis[n]).share || (_a.share = {}), (_b = globalThis[n]).remote || (_b.remote = {});
  var r = globalThis[n];
  for (let e2 of Object.keys(r.share)) if (e2.startsWith(`default:`)) {
    let t2 = e2.slice(8);
    r.share[t2] === void 0 && (r.share[t2] = r.share[e2]);
  } else if (!e2.includes(`:`)) {
    let t2 = `default:` + e2;
    r.share[t2] === void 0 && (r.share[t2] = r.share[e2]);
  }
  a = async function() {
    return i || (i = (async () => {
      var _a2, _b2, _c, _d;
      let n2 = function(e2, t2, n3, r2) {
        let i3 = (Array.isArray(r2) ? r2[0] : r2) || `default`, a3 = t2 || !n3 ? e2 : e2 + `@` + n3, o2 = {
          canonical: i3 + `:` + a3
        };
        return i3 === "default" && (o2.aliases = [
          a3
        ]), o2;
      }, i2 = (e2, t2) => {
        let n3 = e2[t2.canonical];
        if (n3 !== void 0) return n3;
        let r2 = t2.aliases || [];
        for (let n4 of r2) {
          if (!Object.prototype.hasOwnProperty.call(e2, n4)) continue;
          let r3 = e2[n4];
          if (r3 !== void 0) return e2[t2.canonical] = r3, r3;
        }
      }, a2 = /* @__PURE__ */ Symbol.for(`module-federation.shared-cache-listeners`), o = /* @__PURE__ */ Symbol.for(`module-federation.shared-cache-owners`), s = (e2) => {
        let t2 = e2[o];
        return t2 === void 0 && (t2 = /* @__PURE__ */ Object.create(null), Object.defineProperty(e2, o, {
          value: t2,
          enumerable: false,
          configurable: false,
          writable: false
        })), t2;
      }, c = (e2, t2) => {
        var _a3;
        return (_a3 = e2[o]) == null ? void 0 : _a3[t2.canonical];
      }, l = (e2) => {
        let t2 = [
          e2,
          e2 == null ? void 0 : e2.default
        ];
        for (let e3 of t2) if (e3 && typeof e3 == `object`) {
          for (let t3 of [
            `__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE`,
            `__TEST_INTERNALS`,
            `__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED`
          ]) {
            let n3 = e3[t3];
            if (n3 && typeof n3 == `object`) return {
              internals: n3
            };
          }
          if (typeof e3.useState == `function`) return {
            hook: e3.useState
          };
        }
      }, u = (e2, t2) => {
        if (e2 === t2) return true;
        let n3 = l(e2), r2 = l(t2);
        if (!n3 || !r2) return false;
        let i3 = n3.internals, a3 = r2.internals;
        return i3 !== void 0 || a3 !== void 0 ? i3 !== void 0 && i3 === a3 : typeof n3.hook == `function` && n3.hook === r2.hook;
      }, d = (e2, t2, n3, r2) => {
        var _a3;
        let c2 = i2(e2, t2);
        if (c2 !== void 0 && u(c2, n3)) return n3;
        e2[t2.canonical] = n3;
        let l2 = t2.aliases || [];
        for (let t3 of l2) Object.defineProperty(e2, t3, {
          value: n3,
          enumerable: true,
          configurable: true,
          writable: true
        });
        let d2 = e2[o];
        r2 === void 0 ? d2 && delete d2[t2.canonical] : s(e2)[t2.canonical] = r2;
        let f2 = (_a3 = e2[a2]) == null ? void 0 : _a3[t2.canonical];
        if (f2) for (let e3 of f2) e3(n3);
        return n3;
      }, f = await (await t(() => import("../customWidgets.js").then(async (m2) => {
        await m2.__tla;
        return m2;
      }), [], import.meta.url)).init(), { usedShared: p, shareBatches: m } = await t(async () => {
        let { usedShared: e2, shareBatches: t2 } = await import("./_virtual_mf-localSharedImportMap___mfe_internal__fullcalendar__mf_owner__1-BcCngjnb.js").then(async (m2) => {
          await m2.__tla;
          return m2;
        });
        return {
          usedShared: e2,
          shareBatches: t2
        };
      }, [], import.meta.url), h = (e2) => {
        let t2 = e2;
        for (let e3 = 0; e3 < 5; e3++) {
          let e4 = t2 == null ? void 0 : t2.default;
          if (!e4 || typeof e4 != `object` || Object.keys(e4).length === 0) break;
          let n3 = Object.getPrototypeOf(e4);
          if (n3 !== null && n3 !== Object.prototype) break;
          let r2 = Object.keys(t2).filter((e5) => e5 !== "default").map((e5) => t2[e5]);
          if (r2.length > 0 && r2.some((e5) => e5 !== void 0)) break;
          t2 = e4;
        }
        return t2;
      }, g = (e2, t2) => b(t2).some((n3) => {
        var _a3, _b3;
        return Object.keys(((_b3 = (_a3 = f.shareScopeMap) == null ? void 0 : _a3[n3]) == null ? void 0 : _b3[e2]) || {}).some((e3) => e3 !== t2.version);
      }), _ = [
        ...m
      ];
      {
        let e2 = new Set(_.flat()), t2 = Object.keys(p).filter((t3) => !e2.has(t3));
        t2.length && _.push(t2);
      }
      let v = /* @__PURE__ */ Symbol(`mf.originalSharedProvider`), y = {
        emit: (e2) => e2
      }, b = (e2) => Array.isArray(e2.scope) ? e2.scope : [
        e2.scope || `default`
      ], x = (e2, t2) => {
        if (t2 !== `version-first`) return e2;
        let n3 = {};
        for (let [t3, r2] of Object.entries(e2)) n3[t3] = Object.assign({}, r2, {
          [v]: r2
        });
        return n3;
      }, S = (t2, n3, r2, i3) => {
        var _a3;
        if (!t2 || !r2) return;
        let a3 = Object.fromEntries(Object.entries(t2).filter(([, e2]) => {
          var _a4;
          return ((_a4 = e2 == null ? void 0 : e2.shareConfig) == null ? void 0 : _a4.import) !== false;
        }));
        if (Object.keys(a3).length === 0) return;
        let o2 = b(r2), s2 = x(a3, i3), c2 = {};
        for (let e2 of o2) c2[e2 || `default`] = {
          [n3]: s2
        };
        let l2 = (_a3 = e.getRegisteredShare(c2, n3, {
          ...r2,
          scope: o2,
          strategy: i3
        }, y)) == null ? void 0 : _a3.shared;
        return (l2 == null ? void 0 : l2[v]) || l2;
      }, C = (e2, t2, n3, r2) => {
        var _a3;
        return ((_a3 = n3.shareConfig) == null ? void 0 : _a3.singleton) ? Object.values(e2 || {}).some((e3) => {
          var _a4;
          return ((_a4 = e3 == null ? void 0 : e3.shareConfig) == null ? void 0 : _a4.import) !== false;
        }) : !!S(e2, t2, {
          ...n3,
          scope: [
            r2
          ]
        }, `version-first`);
      }, w = r.pinnedShareOwners || (r.pinnedShareOwners = /* @__PURE__ */ new Set()), T = r.hostShareInit, E;
      r.hostShareInit = new Promise((e2) => {
        E = e2;
      }), await T;
      try {
        for (let e2 of _) await Promise.all(e2.map(async (e3) => {
          var _a3, _b3, _c2, _d2, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o;
          let t2 = p[e3];
          if (!t2 || t2.materialize === false && !t2.lazy || t2.treeShaking) return;
          let a3 = n2(e3, (_a3 = t2.shareConfig) == null ? void 0 : _a3.singleton, t2.version, t2.scope), o2 = () => {
            var _a4, _b4;
            if (!((_a4 = t2.shareConfig) == null ? void 0 : _a4.singleton) || i2(r.share, a3) === void 0) return false;
            let e4 = c(r.share, a3);
            return e4 === void 0 ? false : e4 === `fullcalendar` ? w.has(e4) : !(((_b4 = f.options) == null ? void 0 : _b4.remotes) || []).some((t3) => t3.name === e4) && (w.add(e4), true);
          };
          if (!o2() && (i2(r.share, a3) === void 0 || g(e3, t2) || !((_b3 = t2.shareConfig) == null ? void 0 : _b3.singleton) && c(r.share, a3) !== `fullcalendar`)) {
            if (((_c2 = t2.shareConfig) == null ? void 0 : _c2.import) === false) {
              let n3 = b(t2), r2 = (n4) => {
                var _a4, _b4;
                return !C((_b4 = (_a4 = f.shareScopeMap) == null ? void 0 : _a4[n4]) == null ? void 0 : _b4[e3], e3, t2, n4);
              };
              if (n3.some(r2)) {
                f.__mfKeepAdoptedProviders || (f.__mfKeepAdoptedProviders = true, (_h = (_g = (_f = (_e = (_d2 = f.sharedHandler) == null ? void 0 : _d2.hooks) == null ? void 0 : _e.lifecycle) == null ? void 0 : _f.afterRegisterShare) == null ? void 0 : _g.on) == null ? void 0 : _h.call(_g, (e4) => {
                  var _a4, _b4, _c3, _d3, _e2;
                  let { shared: t3, previousShared: n4, registeredShared: r3 } = e4 || {}, i3 = (_b4 = (_a4 = f.shareScopeMap) == null ? void 0 : _a4[e4.scope]) == null ? void 0 : _b4[e4.pkgName];
                  t3 && i3 && (((_c3 = t3.shareConfig) == null ? void 0 : _c3.import) === false ? r3 === t3 && n4 && ((_d3 = n4.shareConfig) == null ? void 0 : _d3.import) !== false && i3[t3.version] === t3 && (i3[t3.version] = n4) : r3 !== t3 && ((_e2 = r3 == null ? void 0 : r3.shareConfig) == null ? void 0 : _e2.import) === false && !r3.loaded && i3[t3.version] === r3 && (i3[t3.version] = t3));
                }));
                for (let i3 of ((_i = globalThis.__FEDERATION__) == null ? void 0 : _i.__INSTANCES__) || []) for (let a4 of n3) {
                  let n4 = (_k = (_j = i3 == null ? void 0 : i3.shareScopeMap) == null ? void 0 : _j[a4]) == null ? void 0 : _k[e3];
                  if (!C(n4, e3, t2, a4) || !r2(a4)) continue;
                  let o3 = (_m = (_l = f.shareScopeMap)[a4] || (_l[a4] = {}))[e3] || (_m[e3] = {});
                  for (let [e4, t3] of Object.entries(n4)) ((_n = t3 == null ? void 0 : t3.shareConfig) == null ? void 0 : _n.import) !== false && (o3[e4] && ((_o = o3[e4].shareConfig) == null ? void 0 : _o.import) !== false || (o3[e4] = t3));
                }
              }
              if (n3.every(r2)) return;
            }
            await f.loadShare(e3, {
              customShareInfo: {
                shareConfig: t2.shareConfig
              }
            }).then(async (e4) => {
              if (e4 === false || o2()) return;
              let t3 = typeof e4 == `function` ? e4() : e4, n3 = h(await Promise.resolve(t3));
              d(r.share, a3, n3, `fullcalendar`);
            });
          }
        }));
      } finally {
        E();
      }
      for (let [e2, t2] of Object.entries(p)) {
        if (!t2.lib || t2.treeShaking || ((_a2 = t2.shareConfig) == null ? void 0 : _a2.import) === false) continue;
        let i3 = n2(e2, (_b2 = t2.shareConfig) == null ? void 0 : _b2.singleton, t2.version, t2.scope);
        if (c(r.share, i3) === `fullcalendar`) for (let n3 of Array.isArray(t2.scope) ? t2.scope : [
          t2.scope || `default`
        ]) {
          let r2 = (_d = (_c = f.shareScopeMap) == null ? void 0 : _c[n3]) == null ? void 0 : _d[e2], i4 = r2 == null ? void 0 : r2[t2.version];
          i4 && i4.get === t2.get && !i4.lib && (Object.values(r2).some((e3) => e3 !== i4 && ((e3 == null ? void 0 : e3.lib) || (e3 == null ? void 0 : e3.loaded))) || (i4.lib = t2.lib, i4.loaded = true));
        }
      }
      return f;
    })());
  };
  i = a();
})();
export {
  __tla,
  i as hostInitPromise,
  a as initHost
};
