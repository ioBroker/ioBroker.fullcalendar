const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./react.production-Cx7Kw7Hj.js","./useMediaQuery-DVRIP7u5.js","./emotion-use-insertion-effect-with-fallbacks.browser.esm-MhEwgWbJ.js","./emotion-cache.browser.esm-DDXrbYQ0.js","./createGrid-d_TDn2HY.js","./react-dom-BN2jWnG6.js","./useMediaQuery-CN5aTeGL.js"])))=>i.map(i=>d[i]);
import { n as e } from "./rolldown-runtime-9C0vUP4u.js";
import { t } from "./vite-preload-helper-R788qrqa.js";
let or, td, ct, sc, b, ou, ai, uu, g, lu, h, od, on, rs, T, ds, S, sd, le, ao, ae, eo, E, cd, ln, rd, ce, id, dt, du, _, ad, an, io, ld, v, au, ii, cu, se, ts, C, us, x, ns, w, no, oo, l, ro, eu, ei, ef, ea, ru, ni, rl, ra, ol, oa, si, sl, sa, dl, dr, ul, ur, dd, di, nd, lt, ed, st, il, ia, ll, cr, ud, li, tf, ta, cl, sr, to, m, nl, ui, nf, na, uf, ci, al, aa, tu, ti, su, oi, iu, ri, nu, lr, oc, y;
let __tla = (async () => {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p;
  let n, r, i, a, o, ee, s, te, c, u, d;
  n = (e2, t2) => {
    let n2 = e2[t2.canonical];
    if (n2 !== void 0) return n2;
    let r2 = t2.aliases || [];
    for (let n3 of r2) {
      if (!Object.prototype.hasOwnProperty.call(e2, n3)) continue;
      let r3 = e2[n3];
      if (r3 !== void 0) return e2[t2.canonical] = r3, r3;
    }
  };
  r = /* @__PURE__ */ Symbol.for(`module-federation.shared-cache-listeners`);
  i = (e2) => {
    let t2 = e2[r];
    return t2 === void 0 && (t2 = /* @__PURE__ */ Object.create(null), Object.defineProperty(e2, r, {
      value: t2,
      enumerable: false,
      configurable: false,
      writable: false
    })), t2;
  };
  a = (e2, t2, n2) => {
    var _a2;
    let r2 = i(e2);
    (r2[_a2 = t2.canonical] || (r2[_a2] = /* @__PURE__ */ new Set())).add(n2);
  };
  o = /* @__PURE__ */ Symbol.for(`module-federation.shared-cache-owners`);
  ee = (e2) => {
    let t2 = e2[o];
    return t2 === void 0 && (t2 = /* @__PURE__ */ Object.create(null), Object.defineProperty(e2, o, {
      value: t2,
      enumerable: false,
      configurable: false,
      writable: false
    })), t2;
  };
  s = (e2) => {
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
        let n2 = e3[t3];
        if (n2 && typeof n2 == `object`) return {
          internals: n2
        };
      }
      if (typeof e3.useState == `function`) return {
        hook: e3.useState
      };
    }
  };
  te = (e2, t2) => {
    if (e2 === t2) return true;
    let n2 = s(e2), r2 = s(t2);
    if (!n2 || !r2) return false;
    let i2 = n2.internals, a2 = r2.internals;
    return i2 !== void 0 || a2 !== void 0 ? i2 !== void 0 && i2 === a2 : typeof n2.hook == `function` && n2.hook === r2.hook;
  };
  c = (e2, t2, i2, a2) => {
    var _a2;
    let s2 = n(e2, t2);
    if (s2 !== void 0 && te(s2, i2)) return i2;
    e2[t2.canonical] = i2;
    let c2 = t2.aliases || [];
    for (let t3 of c2) Object.defineProperty(e2, t3, {
      value: i2,
      enumerable: true,
      configurable: true,
      writable: true
    });
    let l2 = e2[o];
    a2 === void 0 ? l2 && delete l2[t2.canonical] : ee(e2)[t2.canonical] = a2;
    let u2 = (_a2 = e2[r]) == null ? void 0 : _a2[t2.canonical];
    if (u2) for (let e3 of u2) e3(i2);
    return i2;
  };
  l = e({
    Activity: () => oe,
    Children: () => se,
    Component: () => ce,
    Fragment: () => le,
    Profiler: () => ue,
    PureComponent: () => m,
    StrictMode: () => de,
    Suspense: () => et,
    ViewTransition: () => tt,
    __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE: () => nt,
    __COMPILER_RUNTIME: () => rt,
    __moduleExports: () => O,
    addTransitionType: () => it,
    cache: () => at,
    cacheSignal: () => ot,
    cloneElement: () => h,
    createContext: () => g,
    createElement: () => _,
    createRef: () => st,
    default: () => ae,
    forwardRef: () => ct,
    isValidElement: () => lt,
    lazy: () => ut,
    memo: () => dt,
    startTransition: () => en,
    unstable_useCacheRefresh: () => tn,
    use: () => nn,
    useActionState: () => rn,
    useCallback: () => an,
    useContext: () => on,
    useDebugValue: () => sn,
    useDeferredValue: () => cn,
    useEffect: () => ln,
    useEffectEvent: () => un,
    useId: () => v,
    useImperativeHandle: () => y,
    useInsertionEffect: () => b,
    useLayoutEffect: () => x,
    useMemo: () => S,
    useOptimistic: () => dn,
    useReducer: () => C,
    useRef: () => w,
    useState: () => T,
    useSyncExternalStore: () => er,
    useTransition: () => tr,
    version: () => E
  });
  u = `__mf_init__virtual:mf:__mfe_internal__fullcalendar__mf_owner__188208763212322__mf_v__runtimeInit__mf_v__.js__`;
  d = globalThis[u];
  if (!d) {
    let e2, t2, n2 = new Promise((n3, r2) => {
      e2 = n3, t2 = r2;
    });
    d = globalThis[u] = {
      initPromise: n2,
      initResolve: e2,
      initReject: t2
    };
  }
  var ne = d.initPromise, f = `__mf_module_cache__`;
  globalThis[f] || (globalThis[f] = {
    share: {},
    remote: {}
  }), (_a = globalThis[f]).share || (_a.share = {}), (_b = globalThis[f]).remote || (_b.remote = {});
  var p = globalThis[f], re = (e2) => {
    let t2 = p.pendingShareLoads || (p.pendingShareLoads = []);
    t2.push(e2);
    let n2 = () => {
      let n3 = t2.indexOf(e2);
      n3 !== -1 && t2.splice(n3, 1);
    };
    return e2.then(n2, n2), e2;
  };
  for (let e2 of Object.keys(p.share)) if (e2.startsWith(`default:`)) {
    let t2 = e2.slice(8);
    p.share[t2] === void 0 && (p.share[t2] = p.share[e2]);
  } else if (!e2.includes(`:`)) {
    let t2 = `default:` + e2;
    p.share[t2] === void 0 && (p.share[t2] = p.share[e2]);
  }
  let ie, oe, ue, de, et, tt, nt, rt, it, at, ot, ut, en, tn, nn, rn, sn, cn, un, dn, er, tr, D;
  ie = (e2) => {
    let t2 = (() => {
      let t3 = e2;
      for (let e3 = 0; e3 < 5; e3++) {
        let e4 = t3 == null ? void 0 : t3.default;
        if (!e4 || typeof e4 != `object`) break;
        let n2 = Object.keys(t3).filter((e5) => e5 !== "default").map((e5) => t3[e5]);
        if (n2.length > 0 && n2.some((e5) => e5 !== void 0)) break;
        t3 = e4;
      }
      return t3;
    })();
    return t2 && Object.getPrototypeOf(t2) === null ? Object.assign({}, t2) : t2;
  };
  D = (e2) => {
    O = e2, oe = e2.Activity, se = e2.Children, ce = e2.Component, le = e2.Fragment, ue = e2.Profiler, m = e2.PureComponent, de = e2.StrictMode, et = e2.Suspense, tt = e2.ViewTransition, nt = e2.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, rt = e2.__COMPILER_RUNTIME, it = e2.addTransitionType, at = e2.cache, ot = e2.cacheSignal, h = e2.cloneElement, g = e2.createContext, _ = e2.createElement, st = e2.createRef, ct = e2.forwardRef, lt = e2.isValidElement, ut = e2.lazy, dt = e2.memo, en = e2.startTransition, tn = e2.unstable_useCacheRefresh, nn = e2.use, rn = e2.useActionState, an = e2.useCallback, on = e2.useContext, sn = e2.useDebugValue, cn = e2.useDeferredValue, ln = e2.useEffect, un = e2.useEffectEvent, v = e2.useId, y = e2.useImperativeHandle, b = e2.useInsertionEffect, x = e2.useLayoutEffect, S = e2.useMemo, dn = e2.useOptimistic, C = e2.useReducer, w = e2.useRef, T = e2.useState, er = e2.useSyncExternalStore, tr = e2.useTransition, E = e2.version, ae = e2.default ?? e2;
  };
  a(p.share, {
    canonical: `default:react`,
    aliases: [
      `react`
    ]
  }, D);
  var O = n(p.share, {
    canonical: `default:react`,
    aliases: [
      `react`
    ]
  });
  O === void 0 ? re(ne.then(() => {
    if ((O = n(p.share, {
      canonical: `default:react`,
      aliases: [
        `react`
      ]
    })) !== void 0) D(O);
    else return t(() => import("./_virtual_mf___mfe_internal__fullcalendar__mf_owner__188208763212322__prebuild__react__prebuild__-BDFAr558.js").then(async (m2) => {
      await m2.__tla;
      return m2;
    }).then((e2) => {
      O = ie(e2), c(p.share, {
        canonical: `default:react`,
        aliases: [
          `react`
        ]
      }, O, `fullcalendar`);
    }), __vite__mapDeps([0]), import.meta.url);
  })) : D(O);
  var nr = `__mf_init__virtual:mf:__mfe_internal__fullcalendar__mf_owner__188208763212322__mf_v__runtimeInit__mf_v__.js__`, k = globalThis[nr];
  if (!k) {
    let e2, t2, n2 = new Promise((n3, r2) => {
      e2 = n3, t2 = r2;
    });
    k = globalThis[nr] = {
      initPromise: n2,
      initResolve: e2,
      initReject: t2
    };
  }
  var rr = k.initPromise, A = `__mf_module_cache__`;
  globalThis[A] || (globalThis[A] = {
    share: {},
    remote: {}
  }), (_c = globalThis[A]).share || (_c.share = {}), (_d = globalThis[A]).remote || (_d.remote = {});
  var j = globalThis[A], ir = (e2) => {
    let t2 = j.pendingShareLoads || (j.pendingShareLoads = []);
    t2.push(e2);
    let n2 = () => {
      let n3 = t2.indexOf(e2);
      n3 !== -1 && t2.splice(n3, 1);
    };
    return e2.then(n2, n2), e2;
  };
  for (let e2 of Object.keys(j.share)) if (e2.startsWith(`default:`)) {
    let t2 = e2.slice(8);
    j.share[t2] === void 0 && (j.share[t2] = j.share[e2]);
  } else if (!e2.includes(`:`)) {
    let t2 = `default:` + e2;
    j.share[t2] === void 0 && (j.share[t2] = j.share[e2]);
  }
  let ar, M;
  ar = (e2) => {
    let t2 = (() => {
      let t3 = e2;
      for (let e3 = 0; e3 < 5; e3++) {
        let e4 = t3 == null ? void 0 : t3.default;
        if (!e4 || typeof e4 != `object`) break;
        let n2 = Object.keys(t3).filter((e5) => e5 !== "default").map((e5) => t3[e5]);
        if (n2.length > 0 && n2.some((e5) => e5 !== void 0)) break;
        t3 = e4;
      }
      return t3;
    })();
    return t2 && Object.getPrototypeOf(t2) === null ? Object.assign({}, t2) : t2;
  };
  M = (e2) => {
    N = e2, e2.experimental_sx, or = e2.css, sr = e2.keyframes, cr = e2.StyledEngineProvider, lr = e2.GlobalStyles, e2.borders, e2.breakpoints, e2.cssContainerQueries, e2.handleBreakpoints, e2.mergeBreakpointsInOrder, e2.unstable_resolveBreakpointValues, e2.compose, e2.display, e2.flexbox, e2.grid, e2.palette, e2.positions, e2.shadows, e2.sizing, e2.spacing, e2.style, e2.getPath, e2.getStyleValue, e2.typography, e2.unstable_styleFunctionSx, e2.unstable_createStyleFunctionSx, e2.unstable_extendSxProp, e2.unstable_defaultSxConfig, e2.unstable_getThemeValue, e2.Box, ur = e2.createBox, e2.createStyled, e2.styled, e2.createTheme, dr = e2.createBreakpoints, ei = e2.createSpacing, e2.shape, e2.useThemeProps, e2.getThemeProps, ti = e2.useTheme, e2.useThemeWithoutDefault, e2.useMediaQuery, ni = e2.ThemeProvider, ri = e2.unstable_memoTheme, ii = e2.unstable_createCssVarsProvider, ai = e2.unstable_createGetCssVar, e2.unstable_cssVarsParser, e2.unstable_prepareCssVars, e2.unstable_createCssVarsTheme, e2.responsivePropType, e2.RtlProvider, oi = e2.createContainer, e2.Container, e2.Grid, e2.Stack, e2.borderTransform, e2.border, e2.borderTop, e2.borderRight, e2.borderBottom, e2.borderLeft, e2.borderColor, e2.borderTopColor, e2.borderRightColor, e2.borderBottomColor, e2.borderLeftColor, e2.outline, e2.outlineColor, e2.borderRadius, e2.flexBasis, e2.flexDirection, e2.flexWrap, e2.justifyContent, e2.alignItems, e2.alignContent, e2.order, e2.flex, e2.flexGrow, e2.flexShrink, e2.alignSelf, e2.justifyItems, e2.justifySelf, e2.gap, e2.columnGap, e2.rowGap, e2.gridColumn, e2.gridRow, e2.gridAutoFlow, e2.gridAutoColumns, e2.gridAutoRows, e2.gridTemplateColumns, e2.gridTemplateRows, e2.gridTemplateAreas, e2.gridArea, e2.paletteTransform, e2.color, e2.bgcolor, e2.backgroundColor, e2.position, e2.zIndex, e2.top, e2.right, e2.bottom, e2.left, e2.sizingTransform, e2.width, e2.maxWidth, e2.minWidth, e2.height, e2.maxHeight, e2.minHeight, e2.sizeWidth, e2.sizeHeight, e2.boxSizing, e2.marginKeys, e2.paddingKeys, e2.createUnaryUnit, e2.createUnarySpacing, e2.getValue, e2.margin, e2.padding, e2.fontFamily, e2.fontSize, e2.fontStyle, e2.fontWeight, e2.letterSpacing, e2.textTransform, e2.lineHeight, e2.textAlign, e2.typographyVariant, e2.boxClasses, e2.systemDefaultTheme, si = e2.shouldForwardProp, ci = e2.hexToRgb, li = e2.decomposeColor, e2.colorChannel, e2.private_safeColorChannel, ui = e2.recomposeColor, di = e2.rgbToHex, ea = e2.hslToRgb, ta = e2.getLuminance, na = e2.getContrastRatio, ra = e2.alpha, e2.private_safeAlpha, ia = e2.darken, e2.private_safeDarken, aa = e2.lighten, e2.private_safeLighten, oa = e2.emphasize, e2.private_safeEmphasize, e2.blend, e2.useRtl, e2.version, e2.major, e2.minor, e2.patch, e2.prerelease, e2.containerClasses, e2.getContainerUtilityClass, e2.createGrid, e2.gridClasses, e2.unstable_traverseBreakpoints, e2.unstable_generateDirectionClasses, e2.unstable_generateSizeClassNames, e2.unstable_generateSpacingClassNames, e2.getGridUtilityClass, sa = e2.createStack, e2.stackClasses, e2.getStackUtilityClass, e2.default;
  };
  a(j.share, {
    canonical: `default:@mui/system`,
    aliases: [
      `@mui/system`
    ]
  }, M);
  var N = n(j.share, {
    canonical: `default:@mui/system`,
    aliases: [
      `@mui/system`
    ]
  });
  N === void 0 ? ir(rr.then(() => {
    if ((N = n(j.share, {
      canonical: `default:@mui/system`,
      aliases: [
        `@mui/system`
      ]
    })) !== void 0) M(N);
    else return t(() => import("./_virtual_mf___mfe_internal__fullcalendar__mf_owner__188208763212322__prebuild___mf_0_mui_mf_1_system__prebuild__-DxQ-JPd5.js").then(async (m2) => {
      await m2.__tla;
      return m2;
    }).then((e2) => {
      N = ar(e2), c(j.share, {
        canonical: `default:@mui/system`,
        aliases: [
          `@mui/system`
        ]
      }, N, `fullcalendar`);
    }), __vite__mapDeps([1,2,3,4]), import.meta.url);
  })) : M(N);
  var ca = `__mf_init__virtual:mf:__mfe_internal__fullcalendar__mf_owner__188208763212322__mf_v__runtimeInit__mf_v__.js__`, P = globalThis[ca];
  if (!P) {
    let e2, t2, n2 = new Promise((n3, r2) => {
      e2 = n3, t2 = r2;
    });
    P = globalThis[ca] = {
      initPromise: n2,
      initResolve: e2,
      initReject: t2
    };
  }
  var la = P.initPromise, F = `__mf_module_cache__`;
  globalThis[F] || (globalThis[F] = {
    share: {},
    remote: {}
  }), (_e = globalThis[F]).share || (_e.share = {}), (_f = globalThis[F]).remote || (_f.remote = {});
  var I = globalThis[F], ua = (e2) => {
    let t2 = I.pendingShareLoads || (I.pendingShareLoads = []);
    t2.push(e2);
    let n2 = () => {
      let n3 = t2.indexOf(e2);
      n3 !== -1 && t2.splice(n3, 1);
    };
    return e2.then(n2, n2), e2;
  };
  for (let e2 of Object.keys(I.share)) if (e2.startsWith(`default:`)) {
    let t2 = e2.slice(8);
    I.share[t2] === void 0 && (I.share[t2] = I.share[e2]);
  } else if (!e2.includes(`:`)) {
    let t2 = `default:` + e2;
    I.share[t2] === void 0 && (I.share[t2] = I.share[e2]);
  }
  let da, L;
  da = (e2) => {
    let t2 = (() => {
      let t3 = e2;
      for (let e3 = 0; e3 < 5; e3++) {
        let e4 = t3 == null ? void 0 : t3.default;
        if (!e4 || typeof e4 != `object`) break;
        let n2 = Object.keys(t3).filter((e5) => e5 !== "default").map((e5) => t3[e5]);
        if (n2.length > 0 && n2.some((e5) => e5 !== void 0)) break;
        t3 = e4;
      }
      return t3;
    })();
    return t2 && Object.getPrototypeOf(t2) === null ? Object.assign({}, t2) : t2;
  };
  L = (e2) => {
    R = e2, eo = e2.CacheProvider, to = e2.ThemeContext, e2.ThemeProvider, no = e2.__unsafe_useEmotionCache, e2.useTheme, ro = e2.withEmotionCache, e2.withTheme, e2.ClassNames, io = e2.Global, e2.createElement, ao = e2.css, e2.jsx, oo = e2.keyframes, e2.default;
  };
  a(I.share, {
    canonical: `default:@emotion/react`,
    aliases: [
      `@emotion/react`
    ]
  }, L);
  var R = n(I.share, {
    canonical: `default:@emotion/react`,
    aliases: [
      `@emotion/react`
    ]
  });
  R === void 0 ? ua(la.then(() => {
    if ((R = n(I.share, {
      canonical: `default:@emotion/react`,
      aliases: [
        `@emotion/react`
      ]
    })) !== void 0) L(R);
    else return t(() => import("./_virtual_mf___mfe_internal__fullcalendar__mf_owner__188208763212322__prebuild___mf_0_emotion_mf_1_react__prebuild__-Dqm5wALx.js").then(async (m2) => {
      await m2.__tla;
      return m2;
    }).then((e2) => {
      R = da(e2), c(I.share, {
        canonical: `default:@emotion/react`,
        aliases: [
          `@emotion/react`
        ]
      }, R, `fullcalendar`);
    }), __vite__mapDeps([3,2]), import.meta.url);
  })) : L(R);
  var so = `__mf_init__virtual:mf:__mfe_internal__fullcalendar__mf_owner__188208763212322__mf_v__runtimeInit__mf_v__.js__`, co = globalThis[so];
  if (!co) {
    let e2, t2, n2 = new Promise((n3, r2) => {
      e2 = n3, t2 = r2;
    });
    co = globalThis[so] = {
      initPromise: n2,
      initResolve: e2,
      initReject: t2
    };
  }
  var lo = co.initPromise, z = `__mf_module_cache__`;
  globalThis[z] || (globalThis[z] = {
    share: {},
    remote: {}
  }), (_g = globalThis[z]).share || (_g.share = {}), (_h = globalThis[z]).remote || (_h.remote = {});
  var B = globalThis[z], uo = (e2) => {
    let t2 = B.pendingShareLoads || (B.pendingShareLoads = []);
    t2.push(e2);
    let n2 = () => {
      let n3 = t2.indexOf(e2);
      n3 !== -1 && t2.splice(n3, 1);
    };
    return e2.then(n2, n2), e2;
  };
  for (let e2 of Object.keys(B.share)) if (e2.startsWith(`default:`)) {
    let t2 = e2.slice(8);
    B.share[t2] === void 0 && (B.share[t2] = B.share[e2]);
  } else if (!e2.includes(`:`)) {
    let t2 = `default:` + e2;
    B.share[t2] === void 0 && (B.share[t2] = B.share[e2]);
  }
  let es, is;
  es = (e2) => {
    let t2 = (() => {
      let t3 = e2;
      for (let e3 = 0; e3 < 5; e3++) {
        let e4 = t3 == null ? void 0 : t3.default;
        if (!e4 || typeof e4 != `object`) break;
        let n2 = Object.keys(t3).filter((e5) => e5 !== "default").map((e5) => t3[e5]);
        if (n2.length > 0 && n2.some((e5) => e5 !== void 0)) break;
        t3 = e4;
      }
      return t3;
    })();
    return t2 && Object.getPrototypeOf(t2) === null ? Object.assign({}, t2) : t2;
  };
  is = (e2) => {
    V = e2, ts = e2.Fragment, ns = e2.jsx, rs = e2.jsxs, e2.default;
  };
  a(B.share, {
    canonical: `default:react/jsx-runtime`,
    aliases: [
      `react/jsx-runtime`
    ]
  }, is);
  var V = n(B.share, {
    canonical: `default:react/jsx-runtime`,
    aliases: [
      `react/jsx-runtime`
    ]
  });
  V === void 0 ? uo(lo.then(() => {
    if ((V = n(B.share, {
      canonical: `default:react/jsx-runtime`,
      aliases: [
        `react/jsx-runtime`
      ]
    })) !== void 0) is(V);
    else return t(() => import("./_virtual_mf___mfe_internal__fullcalendar__mf_owner__188208763212322__prebuild__react_mf_1_jsx_mf_2_runtime__prebuild__-zz9YX-g2.js").then(async (m2) => {
      await m2.__tla;
      return m2;
    }).then((e2) => {
      V = es(e2), c(B.share, {
        canonical: `default:react/jsx-runtime`,
        aliases: [
          `react/jsx-runtime`
        ]
      }, V, `fullcalendar`);
    }), [], import.meta.url);
  })) : is(V);
  var as = `__mf_init__virtual:mf:__mfe_internal__fullcalendar__mf_owner__188208763212322__mf_v__runtimeInit__mf_v__.js__`, os = globalThis[as];
  if (!os) {
    let e2, t2, n2 = new Promise((n3, r2) => {
      e2 = n3, t2 = r2;
    });
    os = globalThis[as] = {
      initPromise: n2,
      initResolve: e2,
      initReject: t2
    };
  }
  var ss = os.initPromise, H = `__mf_module_cache__`;
  globalThis[H] || (globalThis[H] = {
    share: {},
    remote: {}
  }), (_i = globalThis[H]).share || (_i.share = {}), (_j = globalThis[H]).remote || (_j.remote = {});
  var U = globalThis[H], cs = (e2) => {
    let t2 = U.pendingShareLoads || (U.pendingShareLoads = []);
    t2.push(e2);
    let n2 = () => {
      let n3 = t2.indexOf(e2);
      n3 !== -1 && t2.splice(n3, 1);
    };
    return e2.then(n2, n2), e2;
  };
  for (let e2 of Object.keys(U.share)) if (e2.startsWith(`default:`)) {
    let t2 = e2.slice(8);
    U.share[t2] === void 0 && (U.share[t2] = U.share[e2]);
  } else if (!e2.includes(`:`)) {
    let t2 = `default:` + e2;
    U.share[t2] === void 0 && (U.share[t2] = U.share[e2]);
  }
  let ls, ec;
  ls = (e2) => {
    let t2 = (() => {
      let t3 = e2;
      for (let e3 = 0; e3 < 5; e3++) {
        let e4 = t3 == null ? void 0 : t3.default;
        if (!e4 || typeof e4 != `object`) break;
        let n2 = Object.keys(t3).filter((e5) => e5 !== "default").map((e5) => t3[e5]);
        if (n2.length > 0 && n2.some((e5) => e5 !== void 0)) break;
        t3 = e4;
      }
      return t3;
    })();
    return t2 && Object.getPrototypeOf(t2) === null ? Object.assign({}, t2) : t2;
  };
  ec = (e2) => {
    W = e2, us = e2.ThemeProvider, ds = e2.useTheme, e2.default;
  };
  a(U.share, {
    canonical: `default:@mui/private-theming`,
    aliases: [
      `@mui/private-theming`
    ]
  }, ec);
  var W = n(U.share, {
    canonical: `default:@mui/private-theming`,
    aliases: [
      `@mui/private-theming`
    ]
  });
  W === void 0 ? cs(ss.then(() => {
    if ((W = n(U.share, {
      canonical: `default:@mui/private-theming`,
      aliases: [
        `@mui/private-theming`
      ]
    })) !== void 0) ec(W);
    else return t(() => import("./_virtual_mf___mfe_internal__fullcalendar__mf_owner__188208763212322__prebuild___mf_0_mui_mf_1_private_mf_2_theming__prebuild__-B5pMhV2Z.js").then(async (m2) => {
      await m2.__tla;
      return m2;
    }).then((e2) => {
      W = ls(e2), c(U.share, {
        canonical: `default:@mui/private-theming`,
        aliases: [
          `@mui/private-theming`
        ]
      }, W, `fullcalendar`);
    }), [], import.meta.url);
  })) : ec(W);
  var tc = `__mf_init__virtual:mf:__mfe_internal__fullcalendar__mf_owner__188208763212322__mf_v__runtimeInit__mf_v__.js__`, nc = globalThis[tc];
  if (!nc) {
    let e2, t2, n2 = new Promise((n3, r2) => {
      e2 = n3, t2 = r2;
    });
    nc = globalThis[tc] = {
      initPromise: n2,
      initResolve: e2,
      initReject: t2
    };
  }
  var rc = nc.initPromise, G = `__mf_module_cache__`;
  globalThis[G] || (globalThis[G] = {
    share: {},
    remote: {}
  }), (_k = globalThis[G]).share || (_k.share = {}), (_l = globalThis[G]).remote || (_l.remote = {});
  var K = globalThis[G], ic = (e2) => {
    let t2 = K.pendingShareLoads || (K.pendingShareLoads = []);
    t2.push(e2);
    let n2 = () => {
      let n3 = t2.indexOf(e2);
      n3 !== -1 && t2.splice(n3, 1);
    };
    return e2.then(n2, n2), e2;
  };
  for (let e2 of Object.keys(K.share)) if (e2.startsWith(`default:`)) {
    let t2 = e2.slice(8);
    K.share[t2] === void 0 && (K.share[t2] = K.share[e2]);
  } else if (!e2.includes(`:`)) {
    let t2 = `default:` + e2;
    K.share[t2] === void 0 && (K.share[t2] = K.share[e2]);
  }
  let ac, cc;
  ac = (e2) => {
    let t2 = (() => {
      let t3 = e2;
      for (let e3 = 0; e3 < 5; e3++) {
        let e4 = t3 == null ? void 0 : t3.default;
        if (!e4 || typeof e4 != `object`) break;
        let n2 = Object.keys(t3).filter((e5) => e5 !== "default").map((e5) => t3[e5]);
        if (n2.length > 0 && n2.some((e5) => e5 !== void 0)) break;
        t3 = e4;
      }
      return t3;
    })();
    return t2 && Object.getPrototypeOf(t2) === null ? Object.assign({}, t2) : t2;
  };
  cc = (e2) => {
    q = e2, e2.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, e2.browser, oc = e2.createPortal, sc = e2.flushSync, e2.preconnect, e2.prefetchDNS, e2.preinit, e2.preinitModule, e2.preload, e2.preloadModule, e2.requestFormReset, e2.unstable_batchedUpdates, e2.useFormState, e2.useFormStatus, e2.version, e2.default;
  };
  a(K.share, {
    canonical: `default:react-dom`,
    aliases: [
      `react-dom`
    ]
  }, cc);
  var q = n(K.share, {
    canonical: `default:react-dom`,
    aliases: [
      `react-dom`
    ]
  });
  q === void 0 ? ic(rc.then(() => {
    if ((q = n(K.share, {
      canonical: `default:react-dom`,
      aliases: [
        `react-dom`
      ]
    })) !== void 0) cc(q);
    else return t(() => import("./_virtual_mf___mfe_internal__fullcalendar__mf_owner__188208763212322__prebuild__react_mf_2_dom__prebuild__-D4-Q2jfT.js").then(async (m2) => {
      await m2.__tla;
      return m2;
    }).then((e2) => {
      q = ac(e2), c(K.share, {
        canonical: `default:react-dom`,
        aliases: [
          `react-dom`
        ]
      }, q, `fullcalendar`);
    }), __vite__mapDeps([5,0]), import.meta.url);
  })) : cc(q);
  var lc = `__mf_init__virtual:mf:__mfe_internal__fullcalendar__mf_owner__188208763212322__mf_v__runtimeInit__mf_v__.js__`, uc = globalThis[lc];
  if (!uc) {
    let e2, t2, n2 = new Promise((n3, r2) => {
      e2 = n3, t2 = r2;
    });
    uc = globalThis[lc] = {
      initPromise: n2,
      initResolve: e2,
      initReject: t2
    };
  }
  var dc = uc.initPromise, J = `__mf_module_cache__`;
  globalThis[J] || (globalThis[J] = {
    share: {},
    remote: {}
  }), (_m = globalThis[J]).share || (_m.share = {}), (_n = globalThis[J]).remote || (_n.remote = {});
  var Y = globalThis[J], el = (e2) => {
    let t2 = Y.pendingShareLoads || (Y.pendingShareLoads = []);
    t2.push(e2);
    let n2 = () => {
      let n3 = t2.indexOf(e2);
      n3 !== -1 && t2.splice(n3, 1);
    };
    return e2.then(n2, n2), e2;
  };
  for (let e2 of Object.keys(Y.share)) if (e2.startsWith(`default:`)) {
    let t2 = e2.slice(8);
    Y.share[t2] === void 0 && (Y.share[t2] = Y.share[e2]);
  } else if (!e2.includes(`:`)) {
    let t2 = `default:` + e2;
    Y.share[t2] === void 0 && (Y.share[t2] = Y.share[e2]);
  }
  let tl, rf;
  tl = (e2) => {
    let t2 = (() => {
      let t3 = e2;
      for (let e3 = 0; e3 < 5; e3++) {
        let e4 = t3 == null ? void 0 : t3.default;
        if (!e4 || typeof e4 != `object`) break;
        let n2 = Object.keys(t3).filter((e5) => e5 !== "default").map((e5) => t3[e5]);
        if (n2.length > 0 && n2.some((e5) => e5 !== void 0)) break;
        t3 = e4;
      }
      return t3;
    })();
    return t2 && Object.getPrototypeOf(t2) === null ? Object.assign({}, t2) : t2;
  };
  rf = (e2) => {
    X = e2, e2.colors, e2.Accordion, e2.AccordionActions, e2.AccordionDetails, e2.AccordionSummary, e2.Alert, e2.AlertTitle, e2.AppBar, e2.Autocomplete, e2.Avatar, e2.AvatarGroup, e2.Backdrop, nl = e2.Badge, e2.BottomNavigation, e2.BottomNavigationAction, rl = e2.Box, e2.Breadcrumbs, il = e2.Button, e2.ButtonBase, e2.ButtonGroup, e2.Card, e2.CardActionArea, e2.CardActions, e2.CardContent, e2.CardHeader, e2.CardMedia, al = e2.Checkbox, e2.Chip, ol = e2.CircularProgress, e2.ClickAwayListener, e2.Collapse, e2.Container, e2.CssBaseline, e2.darkScrollbar, sl = e2.Dialog, cl = e2.DialogActions, ll = e2.DialogContent, ul = e2.DialogContentText, dl = e2.DialogTitle, eu = e2.Divider, e2.Drawer, tu = e2.Fab, e2.Fade, e2.FilledInput, nu = e2.FormControl, ru = e2.FormControlLabel, e2.FormGroup, e2.FormHelperText, e2.FormLabel, iu = e2.Grid, e2.Grow, e2.Icon, au = e2.IconButton, e2.ImageList, e2.ImageListItem, e2.ImageListItemBar, ou = e2.Input, su = e2.InputAdornment, e2.InputBase, cu = e2.InputLabel, lu = e2.LinearProgress, e2.Link, uu = e2.List, du = e2.ListItem, e2.ListItemAvatar, ed = e2.ListItemButton, td = e2.ListItemIcon, e2.ListItemSecondaryAction, nd = e2.ListItemText, e2.ListSubheader, rd = e2.Menu, id = e2.MenuItem, e2.MenuList, e2.MobileStepper, e2.Modal, e2.NativeSelect, e2.NoSsr, e2.OutlinedInput, e2.Pagination, e2.PaginationItem, ad = e2.Paper, od = e2.Popover, e2.Popper, e2.Portal, e2.Radio, e2.RadioGroup, e2.Rating, e2.ScopedCssBaseline, sd = e2.Select, cd = e2.Skeleton, e2.Slide, e2.Slider, ld = e2.Snackbar, e2.SnackbarContent, e2.SpeedDial, e2.SpeedDialAction, e2.SpeedDialIcon, e2.Stack, e2.Step, e2.StepButton, e2.StepConnector, e2.StepContent, e2.StepIcon, e2.StepLabel, e2.Stepper, e2.SvgIcon, e2.SwipeableDrawer, ud = e2.Switch, e2.Tab, e2.Table, e2.TableBody, e2.TableCell, e2.TableContainer, e2.TableFooter, e2.TableHead, e2.TablePagination, e2.TablePaginationActions, e2.TableRow, e2.TableSortLabel, e2.Tabs, e2.TabScrollButton, dd = e2.TextField, e2.TextareaAutosize, ef = e2.ToggleButton, tf = e2.ToggleButtonGroup, e2.Toolbar, nf = e2.Tooltip, e2.Typography, e2.useMediaQuery, e2.usePagination, e2.useScrollTrigger, e2.Zoom, e2.useAutocomplete, e2.GlobalStyles, e2.unstable_composeClasses, e2.generateUtilityClass, e2.generateUtilityClasses, e2.Unstable_TrapFocus, e2.InitColorSchemeScript, e2.experimental_sx, e2.THEME_ID, e2.adaptV4Theme, e2.hexToRgb, e2.rgbToHex, e2.hslToRgb, e2.decomposeColor, e2.recomposeColor, e2.getContrastRatio, e2.getLuminance, e2.emphasize, e2.alpha, e2.darken, e2.lighten, e2.css, e2.keyframes, e2.unstable_createBreakpoints, e2.createTheme, e2.enhanceHighContrast, e2.unstable_enhanceDensity, e2.unstable_createMuiStrictModeTheme, e2.createStyles, e2.unstable_getUnit, e2.unstable_toUnitless, e2.responsiveFontSizes, e2.createTransitions, e2.duration, e2.easing, e2.createColorScheme, e2.useTheme, e2.useThemeProps, e2.styled, e2.ThemeProvider, e2.StyledEngineProvider, e2.makeStyles, e2.withStyles, e2.withTheme, e2.extendTheme, e2.experimental_extendTheme, e2.getOverlayAlpha, e2.shouldSkipGeneratingVar, e2.private_createTypography, e2.private_createMixins, e2.private_excludeVariablesFromRoot, e2.private_applyChildrenFocusVisible, e2.CssVarsProvider, e2.useColorScheme, e2.getInitColorSchemeScript, e2.Experimental_CssVarsProvider, e2.unstable_ClassNameGenerator, e2.capitalize, e2.createChainedFunction, e2.createSvgIcon, e2.debounce, e2.deprecatedPropType, e2.isMuiElement, e2.getActiveElement, e2.unstable_memoTheme, e2.ownerDocument, e2.ownerWindow, e2.requirePropFactory, e2.setRef, e2.unstable_useEnhancedEffect, e2.unstable_useId, e2.unsupportedProp, e2.useControlled, e2.useEventCallback, e2.useForkRef, e2.mergeSlotProps, e2.accordionClasses, e2.getAccordionUtilityClass, e2.accordionActionsClasses, e2.getAccordionActionsUtilityClass, e2.accordionDetailsClasses, e2.getAccordionDetailsUtilityClass, e2.accordionSummaryClasses, e2.getAccordionSummaryUtilityClass, e2.alertClasses, e2.getAlertUtilityClass, e2.alertTitleClasses, e2.getAlertTitleUtilityClass, e2.appBarClasses, e2.getAppBarUtilityClass, e2.createFilterOptions, e2.autocompleteClasses, e2.getAutocompleteUtilityClass, e2.avatarClasses, e2.getAvatarUtilityClass, e2.avatarGroupClasses, e2.getAvatarGroupUtilityClass, e2.backdropClasses, e2.getBackdropUtilityClass, e2.badgeClasses, e2.getBadgeUtilityClass, e2.bottomNavigationClasses, e2.getBottomNavigationUtilityClass, e2.bottomNavigationActionClasses, e2.getBottomNavigationActionUtilityClass, e2.boxClasses, e2.breadcrumbsClasses, e2.getBreadcrumbsUtilityClass, e2.buttonClasses, e2.getButtonUtilityClass, e2.buttonBaseClasses, e2.touchRippleClasses, e2.getButtonBaseUtilityClass, e2.getTouchRippleUtilityClass, e2.buttonGroupClasses, e2.ButtonGroupContext, e2.ButtonGroupButtonContext, e2.getButtonGroupUtilityClass, e2.cardClasses, e2.getCardUtilityClass, e2.cardActionAreaClasses, e2.getCardActionAreaUtilityClass, e2.cardActionsClasses, e2.getCardActionsUtilityClass, e2.cardContentClasses, e2.getCardContentUtilityClass, e2.cardHeaderClasses, e2.getCardHeaderUtilityClass, e2.cardMediaClasses, e2.getCardMediaUtilityClass, e2.checkboxClasses, e2.getCheckboxUtilityClass, e2.chipClasses, e2.getChipUtilityClass, e2.circularProgressClasses, e2.getCircularProgressUtilityClass, e2.collapseClasses, e2.getCollapseUtilityClass, e2.containerClasses, e2.getContainerUtilityClass, e2.dialogClasses, e2.getDialogUtilityClass, e2.dialogActionsClasses, e2.getDialogActionsUtilityClass, e2.dialogContentClasses, e2.getDialogContentUtilityClass, e2.dialogContentTextClasses, e2.getDialogContentTextUtilityClass, e2.dialogTitleClasses, e2.getDialogTitleUtilityClass, e2.dividerClasses, e2.getDividerUtilityClass, e2.drawerClasses, e2.getDrawerUtilityClass, e2.fabClasses, e2.getFabUtilityClass, e2.filledInputClasses, e2.getFilledInputUtilityClass, e2.useFormControl, e2.formControlClasses, e2.getFormControlUtilityClasses, e2.formControlLabelClasses, e2.getFormControlLabelUtilityClasses, e2.formGroupClasses, e2.getFormGroupUtilityClass, e2.formHelperTextClasses, e2.getFormHelperTextUtilityClasses, e2.formLabelClasses, e2.FormLabelRoot, e2.getFormLabelUtilityClasses, e2.gridClasses, e2.getGridUtilityClass, e2.iconClasses, e2.getIconUtilityClass, e2.iconButtonClasses, e2.getIconButtonUtilityClass, e2.imageListClasses, e2.getImageListUtilityClass, e2.imageListItemClasses, e2.getImageListItemUtilityClass, e2.imageListItemBarClasses, e2.getImageListItemBarUtilityClass, e2.inputClasses, e2.getInputUtilityClass, e2.inputAdornmentClasses, e2.getInputAdornmentUtilityClass, e2.inputBaseClasses, e2.getInputBaseUtilityClass, e2.inputLabelClasses, e2.getInputLabelUtilityClasses, e2.linearProgressClasses, e2.getLinearProgressUtilityClass, e2.linkClasses, e2.getLinkUtilityClass, e2.listClasses, e2.getListUtilityClass, e2.listItemClasses, e2.getListItemUtilityClass, e2.listItemAvatarClasses, e2.getListItemAvatarUtilityClass, e2.listItemButtonClasses, e2.getListItemButtonUtilityClass, e2.listItemIconClasses, e2.getListItemIconUtilityClass, e2.listItemSecondaryActionClasses, e2.getListItemSecondaryActionClassesUtilityClass, e2.listItemTextClasses, e2.getListItemTextUtilityClass, e2.listSubheaderClasses, e2.getListSubheaderUtilityClass, e2.menuClasses, e2.getMenuUtilityClass, e2.menuItemClasses, e2.getMenuItemUtilityClass, e2.mobileStepperClasses, e2.getMobileStepperUtilityClass, e2.ModalManager, e2.modalClasses, e2.getModalUtilityClass, e2.nativeSelectClasses, e2.getNativeSelectUtilityClasses, e2.outlinedInputClasses, e2.getOutlinedInputUtilityClass, e2.paginationClasses, e2.getPaginationUtilityClass, e2.paginationItemClasses, e2.getPaginationItemUtilityClass, e2.paperClasses, e2.getPaperUtilityClass, e2.popoverClasses, e2.getOffsetTop, e2.getOffsetLeft, e2.PopoverRoot, e2.PopoverPaper, e2.getPopoverUtilityClass, e2.popperClasses, e2.getPopperUtilityClass, e2.radioClasses, e2.getRadioUtilityClass, e2.useRadioGroup, e2.radioGroupClasses, e2.getRadioGroupUtilityClass, e2.ratingClasses, e2.getRatingUtilityClass, e2.scopedCssBaselineClasses, e2.getScopedCssBaselineUtilityClass, e2.selectClasses, e2.getOpenInteractionType, e2.isEmpty, e2.areEqualValues, e2.useSelectFocusSource, e2.SelectFocusSourceProvider, e2.getSelectUtilityClasses, e2.skeletonClasses, e2.getSkeletonUtilityClass, e2.sliderClasses, e2.SliderRoot, e2.SliderRail, e2.SliderTrack, e2.SliderThumb, e2.SliderMark, e2.SliderMarkLabel, e2.SliderValueLabel, e2.getSliderUtilityClass, e2.snackbarClasses, e2.getSnackbarUtilityClass, e2.snackbarContentClasses, e2.getSnackbarContentUtilityClass, e2.speedDialClasses, e2.getSpeedDialUtilityClass, e2.speedDialActionClasses, e2.getSpeedDialActionUtilityClass, e2.speedDialIconClasses, e2.getSpeedDialIconUtilityClass, e2.stackClasses, e2.getStackUtilityClass, e2.stepClasses, e2.StepContext, e2.getStepUtilityClass, e2.useStepContext, e2.stepButtonClasses, e2.getStepButtonUtilityClass, e2.stepConnectorClasses, e2.getStepConnectorUtilityClass, e2.stepContentClasses, e2.getStepContentUtilityClass, e2.stepIconClasses, e2.getStepIconUtilityClass, e2.stepLabelClasses, e2.getStepLabelUtilityClass, e2.stepperClasses, e2.StepperContext, e2.getStepperUtilityClass, e2.useStepperContext, e2.svgIconClasses, e2.getSvgIconUtilityClass, e2.switchClasses, e2.getSwitchUtilityClass, e2.tabClasses, e2.getTabUtilityClass, e2.tableClasses, e2.getTableUtilityClass, e2.tableBodyClasses, e2.getTableBodyUtilityClass, e2.tableCellClasses, e2.getTableCellUtilityClass, e2.tableContainerClasses, e2.getTableContainerUtilityClass, e2.tableFooterClasses, e2.getTableFooterUtilityClass, e2.tableHeadClasses, e2.getTableHeadUtilityClass, e2.tablePaginationClasses, e2.getTablePaginationUtilityClass, e2.tablePaginationActionsClasses, e2.getTablePaginationActionsUtilityClass, e2.tableRowClasses, e2.getTableRowUtilityClass, e2.tableSortLabelClasses, e2.getTableSortLabelUtilityClass, e2.tabsClasses, e2.getTabsUtilityClass, e2.tabScrollButtonClasses, e2.getTabScrollButtonUtilityClass, e2.textFieldClasses, e2.getTextFieldUtilityClass, e2.toggleButtonClasses, e2.getToggleButtonUtilityClass, e2.toggleButtonGroupClasses, e2.getToggleButtonGroupUtilityClass, e2.toolbarClasses, e2.getToolbarUtilityClass, e2.tooltipClasses, e2.getTooltipUtilityClass, e2.typographyClasses, e2.getTypographyUtilityClass, e2.version, e2.major, e2.minor, e2.patch, e2.prerelease, e2.default;
  };
  a(Y.share, {
    canonical: `default:@mui/material`,
    aliases: [
      `@mui/material`
    ]
  }, rf);
  var X = n(Y.share, {
    canonical: `default:@mui/material`,
    aliases: [
      `@mui/material`
    ]
  });
  X === void 0 ? el(dc.then(() => {
    if ((X = n(Y.share, {
      canonical: `default:@mui/material`,
      aliases: [
        `@mui/material`
      ]
    })) !== void 0) rf(X);
    else return t(() => import("./_virtual_mf___mfe_internal__fullcalendar__mf_owner__188208763212322__prebuild___mf_0_mui_mf_1_material__prebuild__-X9Lh-ktX.js").then(async (m2) => {
      await m2.__tla;
      return m2;
    }).then((e2) => {
      X = tl(e2), c(Y.share, {
        canonical: `default:@mui/material`,
        aliases: [
          `@mui/material`
        ]
      }, X, `fullcalendar`);
    }), __vite__mapDeps([6,1,2,4]), import.meta.url);
  })) : rf(X);
  var af = `__mf_init__virtual:mf:__mfe_internal__fullcalendar__mf_owner__188208763212322__mf_v__runtimeInit__mf_v__.js__`, of = globalThis[af];
  if (!of) {
    let e2, t2, n2 = new Promise((n3, r2) => {
      e2 = n3, t2 = r2;
    });
    of = globalThis[af] = {
      initPromise: n2,
      initResolve: e2,
      initReject: t2
    };
  }
  var sf = of.initPromise, Z = `__mf_module_cache__`;
  globalThis[Z] || (globalThis[Z] = {
    share: {},
    remote: {}
  }), (_o = globalThis[Z]).share || (_o.share = {}), (_p = globalThis[Z]).remote || (_p.remote = {});
  var Q = globalThis[Z], cf = (e2) => {
    let t2 = Q.pendingShareLoads || (Q.pendingShareLoads = []);
    t2.push(e2);
    let n2 = () => {
      let n3 = t2.indexOf(e2);
      n3 !== -1 && t2.splice(n3, 1);
    };
    return e2.then(n2, n2), e2;
  };
  for (let e2 of Object.keys(Q.share)) if (e2.startsWith(`default:`)) {
    let t2 = e2.slice(8);
    Q.share[t2] === void 0 && (Q.share[t2] = Q.share[e2]);
  } else if (!e2.includes(`:`)) {
    let t2 = `default:` + e2;
    Q.share[t2] === void 0 && (Q.share[t2] = Q.share[e2]);
  }
  let lf, df;
  lf = (e2) => {
    let t2 = (() => {
      let t3 = e2;
      for (let e3 = 0; e3 < 5; e3++) {
        let e4 = t3 == null ? void 0 : t3.default;
        if (!e4 || typeof e4 != `object`) break;
        let n2 = Object.keys(t3).filter((e5) => e5 !== "default").map((e5) => t3[e5]);
        if (n2.length > 0 && n2.some((e5) => e5 !== void 0)) break;
        t3 = e4;
      }
      return t3;
    })();
    return t2 && Object.getPrototypeOf(t2) === null ? Object.assign({}, t2) : t2;
  };
  df = (e2) => {
    $ = e2, e2.momentProperties, e2.suppressDeprecationWarnings, e2.deprecationHandler, e2.parseTwoDigitYear, e2.createFromInputFallback, e2._getDefaultDateParts, e2.ISO_8601, e2.RFC_2822, e2.updateOffset, e2.defaultFormat, e2.defaultFormatUtc, e2.lang, e2.langData, e2.version, e2.fn, e2.min, e2.max, e2.now, e2.utc, e2.unix, e2.months, e2.isDate, e2.locale, e2.invalid, e2.duration, e2.isMoment, e2.weekdays, e2.parseZone, e2.localeData, e2.isDuration, e2.monthsShort, e2.weekdaysMin, e2.defineLocale, e2.updateLocale, e2.locales, e2.weekdaysShort, e2.normalizeUnits, e2.relativeTimeRounding, e2.relativeTimeThreshold, e2.calendarFormat, e2.HTML5_FMT, uf = e2.default ?? e2;
  };
  a(Q.share, {
    canonical: `default:moment`,
    aliases: [
      `moment`
    ]
  }, df);
  var $ = n(Q.share, {
    canonical: `default:moment`,
    aliases: [
      `moment`
    ]
  });
  $ === void 0 ? cf(sf.then(() => {
    if (($ = n(Q.share, {
      canonical: `default:moment`,
      aliases: [
        `moment`
      ]
    })) !== void 0) df($);
    else return t(() => import("./_virtual_mf___mfe_internal__fullcalendar__mf_owner__188208763212322__prebuild__moment__prebuild__-DuCdmMbY.js").then(async (m2) => {
      await m2.__tla;
      return m2;
    }).then((e2) => {
      $ = lf(e2), c(Q.share, {
        canonical: `default:moment`,
        aliases: [
          `moment`
        ]
      }, $, `fullcalendar`);
    }), [], import.meta.url);
  })) : df($);
})();
export {
  or as $,
  td as A,
  ct as At,
  sc as B,
  b as Bt,
  ou as C,
  ai as Ct,
  uu as D,
  g as Dt,
  lu as E,
  h as Et,
  od as F,
  on as Ft,
  rs as G,
  T as Gt,
  ds as H,
  S as Ht,
  sd as I,
  le as It,
  ao as J,
  ae as Jt,
  eo as K,
  E as Kt,
  cd as L,
  ln as Lt,
  rd as M,
  ce as Mt,
  id as N,
  dt as Nt,
  du as O,
  _ as Ot,
  ad as P,
  an as Pt,
  io as Q,
  ld as R,
  v as Rt,
  au as S,
  ii as St,
  cu as T,
  se as Tt,
  ts as U,
  C as Ut,
  us as V,
  x as Vt,
  ns as W,
  w as Wt,
  no as X,
  oo as Y,
  l as Yt,
  ro as Z,
  eu as _,
  __tla,
  ei as _t,
  ef as a,
  ea as at,
  ru as b,
  ni as bt,
  rl as c,
  ra as ct,
  ol as d,
  oa as dt,
  si as et,
  sl as f,
  sa as ft,
  dl as g,
  dr as gt,
  ul as h,
  ur as ht,
  dd as i,
  di as it,
  nd as j,
  lt as jt,
  ed as k,
  st as kt,
  il as l,
  ia as lt,
  ll as m,
  cr as mt,
  ud as n,
  li as nt,
  tf as o,
  ta as ot,
  cl as p,
  sr as pt,
  to as q,
  m as qt,
  nl as r,
  ui as rt,
  nf as s,
  na as st,
  uf as t,
  ci as tt,
  al as u,
  aa as ut,
  tu as v,
  ti as vt,
  su as w,
  oi as wt,
  iu as x,
  ri as xt,
  nu as y,
  lr as yt,
  oc as z,
  y as zt
};
