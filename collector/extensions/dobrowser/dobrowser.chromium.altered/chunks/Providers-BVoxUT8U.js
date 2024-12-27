!(function () {
  try {
    var e =
        "undefined" != typeof window
          ? window
          : "undefined" != typeof global
          ? global
          : "undefined" != typeof self
          ? self
          : {},
      n = new e.Error().stack;
    n &&
      ((e._sentryDebugIds = e._sentryDebugIds || {}),
      (e._sentryDebugIds[n] = "58726a35-5eaa-5898-b6a6-bf655a4f8948"));
  } catch (e) {}
})();
var wa = (e) => {
  throw TypeError(e);
};
var gs = (e, t, n) => t.has(e) || wa("Cannot " + n);
var N = (e, t, n) => (
    gs(e, t, "read from private field"), n ? n.call(e) : t.get(e)
  ),
  V = (e, t, n) =>
    t.has(e)
      ? wa("Cannot add the same private member more than once")
      : t instanceof WeakSet
      ? t.add(e)
      : t.set(e, n),
  F = (e, t, n, r) => (
    gs(e, t, "write to private field"), r ? r.call(e, n) : t.set(e, n), n
  ),
  de = (e, t, n) => (gs(e, t, "access private method"), n);
var Do = (e, t, n, r) => ({
  set _(o) {
    F(e, t, o, n);
  },
  get _() {
    return N(e, t, r);
  },
});
function Ah(e, t) {
  for (var n = 0; n < t.length; n++) {
    const r = t[n];
    if (typeof r != "string" && !Array.isArray(r)) {
      for (const o in r)
        if (o !== "default" && !(o in e)) {
          const i = Object.getOwnPropertyDescriptor(r, o);
          i &&
            Object.defineProperty(
              e,
              o,
              i.get ? i : { enumerable: !0, get: () => r[o] }
            );
        }
    }
  }
  return Object.freeze(
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" })
  );
}
(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const o of document.querySelectorAll('link[rel="modulepreload"]')) r(o);
  new MutationObserver((o) => {
    for (const i of o)
      if (i.type === "childList")
        for (const s of i.addedNodes)
          s.tagName === "LINK" && s.rel === "modulepreload" && r(s);
  }).observe(document, { childList: !0, subtree: !0 });
  function n(o) {
    const i = {};
    return (
      o.integrity && (i.integrity = o.integrity),
      o.referrerPolicy && (i.referrerPolicy = o.referrerPolicy),
      o.crossOrigin === "use-credentials"
        ? (i.credentials = "include")
        : o.crossOrigin === "anonymous"
        ? (i.credentials = "omit")
        : (i.credentials = "same-origin"),
      i
    );
  }
  function r(o) {
    if (o.ep) return;
    o.ep = !0;
    const i = n(o);
    fetch(o.href, i);
  }
})();
try {
} catch (e) {
  console.error("[wxt] Failed to initialize plugins", e);
}
var q1 =
  typeof globalThis < "u"
    ? globalThis
    : typeof window < "u"
    ? window
    : typeof global < "u"
    ? global
    : typeof self < "u"
    ? self
    : {};
function tu(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default")
    ? e.default
    : e;
}
function J1(e) {
  if (e.__esModule) return e;
  var t = e.default;
  if (typeof t == "function") {
    var n = function r() {
      return this instanceof r
        ? Reflect.construct(t, arguments, this.constructor)
        : t.apply(this, arguments);
    };
    n.prototype = t.prototype;
  } else n = {};
  return (
    Object.defineProperty(n, "__esModule", { value: !0 }),
    Object.keys(e).forEach(function (r) {
      var o = Object.getOwnPropertyDescriptor(e, r);
      Object.defineProperty(
        n,
        r,
        o.get
          ? o
          : {
              enumerable: !0,
              get: function () {
                return e[r];
              },
            }
      );
    }),
    n
  );
}
var ff = { exports: {} },
  Gi = {},
  df = { exports: {} },
  U = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var _o = Symbol.for("react.element"),
  Lh = Symbol.for("react.portal"),
  Mh = Symbol.for("react.fragment"),
  Dh = Symbol.for("react.strict_mode"),
  Ih = Symbol.for("react.profiler"),
  zh = Symbol.for("react.provider"),
  Fh = Symbol.for("react.context"),
  jh = Symbol.for("react.forward_ref"),
  $h = Symbol.for("react.suspense"),
  Uh = Symbol.for("react.memo"),
  Bh = Symbol.for("react.lazy"),
  Sa = Symbol.iterator;
function Vh(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (Sa && e[Sa]) || e["@@iterator"]),
      typeof e == "function" ? e : null);
}
var pf = {
    isMounted: function () {
      return !1;
    },
    enqueueForceUpdate: function () {},
    enqueueReplaceState: function () {},
    enqueueSetState: function () {},
  },
  hf = Object.assign,
  mf = {};
function xr(e, t, n) {
  (this.props = e),
    (this.context = t),
    (this.refs = mf),
    (this.updater = n || pf);
}
xr.prototype.isReactComponent = {};
xr.prototype.setState = function (e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null)
    throw Error(
      "setState(...): takes an object of state variables to update or a function which returns an object of state variables."
    );
  this.updater.enqueueSetState(this, e, t, "setState");
};
xr.prototype.forceUpdate = function (e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function vf() {}
vf.prototype = xr.prototype;
function nu(e, t, n) {
  (this.props = e),
    (this.context = t),
    (this.refs = mf),
    (this.updater = n || pf);
}
var ru = (nu.prototype = new vf());
ru.constructor = nu;
hf(ru, xr.prototype);
ru.isPureReactComponent = !0;
var Ea = Array.isArray,
  yf = Object.prototype.hasOwnProperty,
  ou = { current: null },
  gf = { key: !0, ref: !0, __self: !0, __source: !0 };
function wf(e, t, n) {
  var r,
    o = {},
    i = null,
    s = null;
  if (t != null)
    for (r in (t.ref !== void 0 && (s = t.ref),
    t.key !== void 0 && (i = "" + t.key),
    t))
      yf.call(t, r) && !gf.hasOwnProperty(r) && (o[r] = t[r]);
  var l = arguments.length - 2;
  if (l === 1) o.children = n;
  else if (1 < l) {
    for (var u = Array(l), a = 0; a < l; a++) u[a] = arguments[a + 2];
    o.children = u;
  }
  if (e && e.defaultProps)
    for (r in ((l = e.defaultProps), l)) o[r] === void 0 && (o[r] = l[r]);
  return {
    $$typeof: _o,
    type: e,
    key: i,
    ref: s,
    props: o,
    _owner: ou.current,
  };
}
function Hh(e, t) {
  return {
    $$typeof: _o,
    type: e.type,
    key: t,
    ref: e.ref,
    props: e.props,
    _owner: e._owner,
  };
}
function iu(e) {
  return typeof e == "object" && e !== null && e.$$typeof === _o;
}
function Wh(e) {
  var t = { "=": "=0", ":": "=2" };
  return (
    "$" +
    e.replace(/[=:]/g, function (n) {
      return t[n];
    })
  );
}
var xa = /\/+/g;
function ws(e, t) {
  return typeof e == "object" && e !== null && e.key != null
    ? Wh("" + e.key)
    : t.toString(36);
}
function ni(e, t, n, r, o) {
  var i = typeof e;
  (i === "undefined" || i === "boolean") && (e = null);
  var s = !1;
  if (e === null) s = !0;
  else
    switch (i) {
      case "string":
      case "number":
        s = !0;
        break;
      case "object":
        switch (e.$$typeof) {
          case _o:
          case Lh:
            s = !0;
        }
    }
  if (s)
    return (
      (s = e),
      (o = o(s)),
      (e = r === "" ? "." + ws(s, 0) : r),
      Ea(o)
        ? ((n = ""),
          e != null && (n = e.replace(xa, "$&/") + "/"),
          ni(o, t, n, "", function (a) {
            return a;
          }))
        : o != null &&
          (iu(o) &&
            (o = Hh(
              o,
              n +
                (!o.key || (s && s.key === o.key)
                  ? ""
                  : ("" + o.key).replace(xa, "$&/") + "/") +
                e
            )),
          t.push(o)),
      1
    );
  if (((s = 0), (r = r === "" ? "." : r + ":"), Ea(e)))
    for (var l = 0; l < e.length; l++) {
      i = e[l];
      var u = r + ws(i, l);
      s += ni(i, t, n, u, o);
    }
  else if (((u = Vh(e)), typeof u == "function"))
    for (e = u.call(e), l = 0; !(i = e.next()).done; )
      (i = i.value), (u = r + ws(i, l++)), (s += ni(i, t, n, u, o));
  else if (i === "object")
    throw (
      ((t = String(e)),
      Error(
        "Objects are not valid as a React child (found: " +
          (t === "[object Object]"
            ? "object with keys {" + Object.keys(e).join(", ") + "}"
            : t) +
          "). If you meant to render a collection of children, use an array instead."
      ))
    );
  return s;
}
function Io(e, t, n) {
  if (e == null) return e;
  var r = [],
    o = 0;
  return (
    ni(e, r, "", "", function (i) {
      return t.call(n, i, o++);
    }),
    r
  );
}
function Qh(e) {
  if (e._status === -1) {
    var t = e._result;
    (t = t()),
      t.then(
        function (n) {
          (e._status === 0 || e._status === -1) &&
            ((e._status = 1), (e._result = n));
        },
        function (n) {
          (e._status === 0 || e._status === -1) &&
            ((e._status = 2), (e._result = n));
        }
      ),
      e._status === -1 && ((e._status = 0), (e._result = t));
  }
  if (e._status === 1) return e._result.default;
  throw e._result;
}
var xe = { current: null },
  ri = { transition: null },
  Kh = {
    ReactCurrentDispatcher: xe,
    ReactCurrentBatchConfig: ri,
    ReactCurrentOwner: ou,
  };
function Sf() {
  throw Error("act(...) is not supported in production builds of React.");
}
U.Children = {
  map: Io,
  forEach: function (e, t, n) {
    Io(
      e,
      function () {
        t.apply(this, arguments);
      },
      n
    );
  },
  count: function (e) {
    var t = 0;
    return (
      Io(e, function () {
        t++;
      }),
      t
    );
  },
  toArray: function (e) {
    return (
      Io(e, function (t) {
        return t;
      }) || []
    );
  },
  only: function (e) {
    if (!iu(e))
      throw Error(
        "React.Children.only expected to receive a single React element child."
      );
    return e;
  },
};
U.Component = xr;
U.Fragment = Mh;
U.Profiler = Ih;
U.PureComponent = nu;
U.StrictMode = Dh;
U.Suspense = $h;
U.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Kh;
U.act = Sf;
U.cloneElement = function (e, t, n) {
  if (e == null)
    throw Error(
      "React.cloneElement(...): The argument must be a React element, but you passed " +
        e +
        "."
    );
  var r = hf({}, e.props),
    o = e.key,
    i = e.ref,
    s = e._owner;
  if (t != null) {
    if (
      (t.ref !== void 0 && ((i = t.ref), (s = ou.current)),
      t.key !== void 0 && (o = "" + t.key),
      e.type && e.type.defaultProps)
    )
      var l = e.type.defaultProps;
    for (u in t)
      yf.call(t, u) &&
        !gf.hasOwnProperty(u) &&
        (r[u] = t[u] === void 0 && l !== void 0 ? l[u] : t[u]);
  }
  var u = arguments.length - 2;
  if (u === 1) r.children = n;
  else if (1 < u) {
    l = Array(u);
    for (var a = 0; a < u; a++) l[a] = arguments[a + 2];
    r.children = l;
  }
  return { $$typeof: _o, type: e.type, key: o, ref: i, props: r, _owner: s };
};
U.createContext = function (e) {
  return (
    (e = {
      $$typeof: Fh,
      _currentValue: e,
      _currentValue2: e,
      _threadCount: 0,
      Provider: null,
      Consumer: null,
      _defaultValue: null,
      _globalName: null,
    }),
    (e.Provider = { $$typeof: zh, _context: e }),
    (e.Consumer = e)
  );
};
U.createElement = wf;
U.createFactory = function (e) {
  var t = wf.bind(null, e);
  return (t.type = e), t;
};
U.createRef = function () {
  return { current: null };
};
U.forwardRef = function (e) {
  return { $$typeof: jh, render: e };
};
U.isValidElement = iu;
U.lazy = function (e) {
  return { $$typeof: Bh, _payload: { _status: -1, _result: e }, _init: Qh };
};
U.memo = function (e, t) {
  return { $$typeof: Uh, type: e, compare: t === void 0 ? null : t };
};
U.startTransition = function (e) {
  var t = ri.transition;
  ri.transition = {};
  try {
    e();
  } finally {
    ri.transition = t;
  }
};
U.unstable_act = Sf;
U.useCallback = function (e, t) {
  return xe.current.useCallback(e, t);
};
U.useContext = function (e) {
  return xe.current.useContext(e);
};
U.useDebugValue = function () {};
U.useDeferredValue = function (e) {
  return xe.current.useDeferredValue(e);
};
U.useEffect = function (e, t) {
  return xe.current.useEffect(e, t);
};
U.useId = function () {
  return xe.current.useId();
};
U.useImperativeHandle = function (e, t, n) {
  return xe.current.useImperativeHandle(e, t, n);
};
U.useInsertionEffect = function (e, t) {
  return xe.current.useInsertionEffect(e, t);
};
U.useLayoutEffect = function (e, t) {
  return xe.current.useLayoutEffect(e, t);
};
U.useMemo = function (e, t) {
  return xe.current.useMemo(e, t);
};
U.useReducer = function (e, t, n) {
  return xe.current.useReducer(e, t, n);
};
U.useRef = function (e) {
  return xe.current.useRef(e);
};
U.useState = function (e) {
  return xe.current.useState(e);
};
U.useSyncExternalStore = function (e, t, n) {
  return xe.current.useSyncExternalStore(e, t, n);
};
U.useTransition = function () {
  return xe.current.useTransition();
};
U.version = "18.3.1";
df.exports = U;
var g = df.exports;
const Ef = tu(g),
  Z1 = Ah({ __proto__: null, default: Ef }, [g]);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Gh = g,
  Yh = Symbol.for("react.element"),
  Xh = Symbol.for("react.fragment"),
  qh = Object.prototype.hasOwnProperty,
  Jh = Gh.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
  Zh = { key: !0, ref: !0, __self: !0, __source: !0 };
function xf(e, t, n) {
  var r,
    o = {},
    i = null,
    s = null;
  n !== void 0 && (i = "" + n),
    t.key !== void 0 && (i = "" + t.key),
    t.ref !== void 0 && (s = t.ref);
  for (r in t) qh.call(t, r) && !Zh.hasOwnProperty(r) && (o[r] = t[r]);
  if (e && e.defaultProps)
    for (r in ((t = e.defaultProps), t)) o[r] === void 0 && (o[r] = t[r]);
  return {
    $$typeof: Yh,
    type: e,
    key: i,
    ref: s,
    props: o,
    _owner: Jh.current,
  };
}
Gi.Fragment = Xh;
Gi.jsx = xf;
Gi.jsxs = xf;
ff.exports = Gi;
var $ = ff.exports,
  Ca = {},
  Cf = { exports: {} },
  je = {},
  kf = { exports: {} },
  Pf = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ (function (e) {
  function t(_, L) {
    var M = _.length;
    _.push(L);
    e: for (; 0 < M; ) {
      var W = (M - 1) >>> 1,
        re = _[W];
      if (0 < o(re, L)) (_[W] = L), (_[M] = re), (M = W);
      else break e;
    }
  }
  function n(_) {
    return _.length === 0 ? null : _[0];
  }
  function r(_) {
    if (_.length === 0) return null;
    var L = _[0],
      M = _.pop();
    if (M !== L) {
      _[0] = M;
      e: for (var W = 0, re = _.length, In = re >>> 1; W < In; ) {
        var yt = 2 * (W + 1) - 1,
          Tr = _[yt],
          gt = yt + 1,
          cn = _[gt];
        if (0 > o(Tr, M))
          gt < re && 0 > o(cn, Tr)
            ? ((_[W] = cn), (_[gt] = M), (W = gt))
            : ((_[W] = Tr), (_[yt] = M), (W = yt));
        else if (gt < re && 0 > o(cn, M)) (_[W] = cn), (_[gt] = M), (W = gt);
        else break e;
      }
    }
    return L;
  }
  function o(_, L) {
    var M = _.sortIndex - L.sortIndex;
    return M !== 0 ? M : _.id - L.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var i = performance;
    e.unstable_now = function () {
      return i.now();
    };
  } else {
    var s = Date,
      l = s.now();
    e.unstable_now = function () {
      return s.now() - l;
    };
  }
  var u = [],
    a = [],
    f = 1,
    p = null,
    h = 3,
    y = !1,
    w = !1,
    S = !1,
    P = typeof setTimeout == "function" ? setTimeout : null,
    m = typeof clearTimeout == "function" ? clearTimeout : null,
    c = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" &&
    navigator.scheduling !== void 0 &&
    navigator.scheduling.isInputPending !== void 0 &&
    navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function d(_) {
    for (var L = n(a); L !== null; ) {
      if (L.callback === null) r(a);
      else if (L.startTime <= _)
        r(a), (L.sortIndex = L.expirationTime), t(u, L);
      else break;
      L = n(a);
    }
  }
  function v(_) {
    if (((S = !1), d(_), !w))
      if (n(u) !== null) (w = !0), X(E);
      else {
        var L = n(a);
        L !== null && b(v, L.startTime - _);
      }
  }
  function E(_, L) {
    (w = !1), S && ((S = !1), m(k), (k = -1)), (y = !0);
    var M = h;
    try {
      for (
        d(L), p = n(u);
        p !== null && (!(p.expirationTime > L) || (_ && !I()));

      ) {
        var W = p.callback;
        if (typeof W == "function") {
          (p.callback = null), (h = p.priorityLevel);
          var re = W(p.expirationTime <= L);
          (L = e.unstable_now()),
            typeof re == "function" ? (p.callback = re) : p === n(u) && r(u),
            d(L);
        } else r(u);
        p = n(u);
      }
      if (p !== null) var In = !0;
      else {
        var yt = n(a);
        yt !== null && b(v, yt.startTime - L), (In = !1);
      }
      return In;
    } finally {
      (p = null), (h = M), (y = !1);
    }
  }
  var x = !1,
    C = null,
    k = -1,
    T = 5,
    R = -1;
  function I() {
    return !(e.unstable_now() - R < T);
  }
  function D() {
    if (C !== null) {
      var _ = e.unstable_now();
      R = _;
      var L = !0;
      try {
        L = C(!0, _);
      } finally {
        L ? j() : ((x = !1), (C = null));
      }
    } else x = !1;
  }
  var j;
  if (typeof c == "function")
    j = function () {
      c(D);
    };
  else if (typeof MessageChannel < "u") {
    var z = new MessageChannel(),
      ke = z.port2;
    (z.port1.onmessage = D),
      (j = function () {
        ke.postMessage(null);
      });
  } else
    j = function () {
      P(D, 0);
    };
  function X(_) {
    (C = _), x || ((x = !0), j());
  }
  function b(_, L) {
    k = P(function () {
      _(e.unstable_now());
    }, L);
  }
  (e.unstable_IdlePriority = 5),
    (e.unstable_ImmediatePriority = 1),
    (e.unstable_LowPriority = 4),
    (e.unstable_NormalPriority = 3),
    (e.unstable_Profiling = null),
    (e.unstable_UserBlockingPriority = 2),
    (e.unstable_cancelCallback = function (_) {
      _.callback = null;
    }),
    (e.unstable_continueExecution = function () {
      w || y || ((w = !0), X(E));
    }),
    (e.unstable_forceFrameRate = function (_) {
      0 > _ || 125 < _
        ? console.error(
            "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
          )
        : (T = 0 < _ ? Math.floor(1e3 / _) : 5);
    }),
    (e.unstable_getCurrentPriorityLevel = function () {
      return h;
    }),
    (e.unstable_getFirstCallbackNode = function () {
      return n(u);
    }),
    (e.unstable_next = function (_) {
      switch (h) {
        case 1:
        case 2:
        case 3:
          var L = 3;
          break;
        default:
          L = h;
      }
      var M = h;
      h = L;
      try {
        return _();
      } finally {
        h = M;
      }
    }),
    (e.unstable_pauseExecution = function () {}),
    (e.unstable_requestPaint = function () {}),
    (e.unstable_runWithPriority = function (_, L) {
      switch (_) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          _ = 3;
      }
      var M = h;
      h = _;
      try {
        return L();
      } finally {
        h = M;
      }
    }),
    (e.unstable_scheduleCallback = function (_, L, M) {
      var W = e.unstable_now();
      switch (
        (typeof M == "object" && M !== null
          ? ((M = M.delay), (M = typeof M == "number" && 0 < M ? W + M : W))
          : (M = W),
        _)
      ) {
        case 1:
          var re = -1;
          break;
        case 2:
          re = 250;
          break;
        case 5:
          re = 1073741823;
          break;
        case 4:
          re = 1e4;
          break;
        default:
          re = 5e3;
      }
      return (
        (re = M + re),
        (_ = {
          id: f++,
          callback: L,
          priorityLevel: _,
          startTime: M,
          expirationTime: re,
          sortIndex: -1,
        }),
        M > W
          ? ((_.sortIndex = M),
            t(a, _),
            n(u) === null &&
              _ === n(a) &&
              (S ? (m(k), (k = -1)) : (S = !0), b(v, M - W)))
          : ((_.sortIndex = re), t(u, _), w || y || ((w = !0), X(E))),
        _
      );
    }),
    (e.unstable_shouldYield = I),
    (e.unstable_wrapCallback = function (_) {
      var L = h;
      return function () {
        var M = h;
        h = L;
        try {
          return _.apply(this, arguments);
        } finally {
          h = M;
        }
      };
    });
})(Pf);
kf.exports = Pf;
var bh = kf.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var em = g,
  Fe = bh;
function O(e) {
  for (
    var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1;
    n < arguments.length;
    n++
  )
    t += "&args[]=" + encodeURIComponent(arguments[n]);
  return (
    "Minified React error #" +
    e +
    "; visit " +
    t +
    " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
  );
}
var Nf = new Set(),
  no = {};
function An(e, t) {
  pr(e, t), pr(e + "Capture", t);
}
function pr(e, t) {
  for (no[e] = t, e = 0; e < t.length; e++) Nf.add(t[e]);
}
var Nt = !(
    typeof window > "u" ||
    typeof window.document > "u" ||
    typeof window.document.createElement > "u"
  ),
  el = Object.prototype.hasOwnProperty,
  tm =
    /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
  ka = {},
  Pa = {};
function nm(e) {
  return el.call(Pa, e)
    ? !0
    : el.call(ka, e)
    ? !1
    : tm.test(e)
    ? (Pa[e] = !0)
    : ((ka[e] = !0), !1);
}
function rm(e, t, n, r) {
  if (n !== null && n.type === 0) return !1;
  switch (typeof t) {
    case "function":
    case "symbol":
      return !0;
    case "boolean":
      return r
        ? !1
        : n !== null
        ? !n.acceptsBooleans
        : ((e = e.toLowerCase().slice(0, 5)), e !== "data-" && e !== "aria-");
    default:
      return !1;
  }
}
function om(e, t, n, r) {
  if (t === null || typeof t > "u" || rm(e, t, n, r)) return !0;
  if (r) return !1;
  if (n !== null)
    switch (n.type) {
      case 3:
        return !t;
      case 4:
        return t === !1;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
  return !1;
}
function Ce(e, t, n, r, o, i, s) {
  (this.acceptsBooleans = t === 2 || t === 3 || t === 4),
    (this.attributeName = r),
    (this.attributeNamespace = o),
    (this.mustUseProperty = n),
    (this.propertyName = e),
    (this.type = t),
    (this.sanitizeURL = i),
    (this.removeEmptyString = s);
}
var fe = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
  .split(" ")
  .forEach(function (e) {
    fe[e] = new Ce(e, 0, !1, e, null, !1, !1);
  });
[
  ["acceptCharset", "accept-charset"],
  ["className", "class"],
  ["htmlFor", "for"],
  ["httpEquiv", "http-equiv"],
].forEach(function (e) {
  var t = e[0];
  fe[t] = new Ce(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function (e) {
  fe[e] = new Ce(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
[
  "autoReverse",
  "externalResourcesRequired",
  "focusable",
  "preserveAlpha",
].forEach(function (e) {
  fe[e] = new Ce(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
  .split(" ")
  .forEach(function (e) {
    fe[e] = new Ce(e, 3, !1, e.toLowerCase(), null, !1, !1);
  });
["checked", "multiple", "muted", "selected"].forEach(function (e) {
  fe[e] = new Ce(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function (e) {
  fe[e] = new Ce(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function (e) {
  fe[e] = new Ce(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function (e) {
  fe[e] = new Ce(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var su = /[\-:]([a-z])/g;
function lu(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
  .split(" ")
  .forEach(function (e) {
    var t = e.replace(su, lu);
    fe[t] = new Ce(t, 1, !1, e, null, !1, !1);
  });
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
  .split(" ")
  .forEach(function (e) {
    var t = e.replace(su, lu);
    fe[t] = new Ce(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  });
["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
  var t = e.replace(su, lu);
  fe[t] = new Ce(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function (e) {
  fe[e] = new Ce(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
fe.xlinkHref = new Ce(
  "xlinkHref",
  1,
  !1,
  "xlink:href",
  "http://www.w3.org/1999/xlink",
  !0,
  !1
);
["src", "href", "action", "formAction"].forEach(function (e) {
  fe[e] = new Ce(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function uu(e, t, n, r) {
  var o = fe.hasOwnProperty(t) ? fe[t] : null;
  (o !== null
    ? o.type !== 0
    : r ||
      !(2 < t.length) ||
      (t[0] !== "o" && t[0] !== "O") ||
      (t[1] !== "n" && t[1] !== "N")) &&
    (om(t, n, o, r) && (n = null),
    r || o === null
      ? nm(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n))
      : o.mustUseProperty
      ? (e[o.propertyName] = n === null ? (o.type === 3 ? !1 : "") : n)
      : ((t = o.attributeName),
        (r = o.attributeNamespace),
        n === null
          ? e.removeAttribute(t)
          : ((o = o.type),
            (n = o === 3 || (o === 4 && n === !0) ? "" : "" + n),
            r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var Lt = em.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
  zo = Symbol.for("react.element"),
  $n = Symbol.for("react.portal"),
  Un = Symbol.for("react.fragment"),
  au = Symbol.for("react.strict_mode"),
  tl = Symbol.for("react.profiler"),
  _f = Symbol.for("react.provider"),
  Of = Symbol.for("react.context"),
  cu = Symbol.for("react.forward_ref"),
  nl = Symbol.for("react.suspense"),
  rl = Symbol.for("react.suspense_list"),
  fu = Symbol.for("react.memo"),
  It = Symbol.for("react.lazy"),
  Rf = Symbol.for("react.offscreen"),
  Na = Symbol.iterator;
function Lr(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (Na && e[Na]) || e["@@iterator"]),
      typeof e == "function" ? e : null);
}
var Z = Object.assign,
  Ss;
function Vr(e) {
  if (Ss === void 0)
    try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      Ss = (t && t[1]) || "";
    }
  return (
    `
` +
    Ss +
    e
  );
}
var Es = !1;
function xs(e, t) {
  if (!e || Es) return "";
  Es = !0;
  var n = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (t)
      if (
        ((t = function () {
          throw Error();
        }),
        Object.defineProperty(t.prototype, "props", {
          set: function () {
            throw Error();
          },
        }),
        typeof Reflect == "object" && Reflect.construct)
      ) {
        try {
          Reflect.construct(t, []);
        } catch (a) {
          var r = a;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (a) {
          r = a;
        }
        e.call(t.prototype);
      }
    else {
      try {
        throw Error();
      } catch (a) {
        r = a;
      }
      e();
    }
  } catch (a) {
    if (a && r && typeof a.stack == "string") {
      for (
        var o = a.stack.split(`
`),
          i = r.stack.split(`
`),
          s = o.length - 1,
          l = i.length - 1;
        1 <= s && 0 <= l && o[s] !== i[l];

      )
        l--;
      for (; 1 <= s && 0 <= l; s--, l--)
        if (o[s] !== i[l]) {
          if (s !== 1 || l !== 1)
            do
              if ((s--, l--, 0 > l || o[s] !== i[l])) {
                var u =
                  `
` + o[s].replace(" at new ", " at ");
                return (
                  e.displayName &&
                    u.includes("<anonymous>") &&
                    (u = u.replace("<anonymous>", e.displayName)),
                  u
                );
              }
            while (1 <= s && 0 <= l);
          break;
        }
    }
  } finally {
    (Es = !1), (Error.prepareStackTrace = n);
  }
  return (e = e ? e.displayName || e.name : "") ? Vr(e) : "";
}
function im(e) {
  switch (e.tag) {
    case 5:
      return Vr(e.type);
    case 16:
      return Vr("Lazy");
    case 13:
      return Vr("Suspense");
    case 19:
      return Vr("SuspenseList");
    case 0:
    case 2:
    case 15:
      return (e = xs(e.type, !1)), e;
    case 11:
      return (e = xs(e.type.render, !1)), e;
    case 1:
      return (e = xs(e.type, !0)), e;
    default:
      return "";
  }
}
function ol(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case Un:
      return "Fragment";
    case $n:
      return "Portal";
    case tl:
      return "Profiler";
    case au:
      return "StrictMode";
    case nl:
      return "Suspense";
    case rl:
      return "SuspenseList";
  }
  if (typeof e == "object")
    switch (e.$$typeof) {
      case Of:
        return (e.displayName || "Context") + ".Consumer";
      case _f:
        return (e._context.displayName || "Context") + ".Provider";
      case cu:
        var t = e.render;
        return (
          (e = e.displayName),
          e ||
            ((e = t.displayName || t.name || ""),
            (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
          e
        );
      case fu:
        return (
          (t = e.displayName || null), t !== null ? t : ol(e.type) || "Memo"
        );
      case It:
        (t = e._payload), (e = e._init);
        try {
          return ol(e(t));
        } catch {}
    }
  return null;
}
function sm(e) {
  var t = e.type;
  switch (e.tag) {
    case 24:
      return "Cache";
    case 9:
      return (t.displayName || "Context") + ".Consumer";
    case 10:
      return (t._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return (
        (e = t.render),
        (e = e.displayName || e.name || ""),
        t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")
      );
    case 7:
      return "Fragment";
    case 5:
      return t;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return ol(t);
    case 8:
      return t === au ? "StrictMode" : "Mode";
    case 22:
      return "Offscreen";
    case 12:
      return "Profiler";
    case 21:
      return "Scope";
    case 13:
      return "Suspense";
    case 19:
      return "SuspenseList";
    case 25:
      return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if (typeof t == "function") return t.displayName || t.name || null;
      if (typeof t == "string") return t;
  }
  return null;
}
function en(e) {
  switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return e;
    case "object":
      return e;
    default:
      return "";
  }
}
function Tf(e) {
  var t = e.type;
  return (
    (e = e.nodeName) &&
    e.toLowerCase() === "input" &&
    (t === "checkbox" || t === "radio")
  );
}
function lm(e) {
  var t = Tf(e) ? "checked" : "value",
    n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
    r = "" + e[t];
  if (
    !e.hasOwnProperty(t) &&
    typeof n < "u" &&
    typeof n.get == "function" &&
    typeof n.set == "function"
  ) {
    var o = n.get,
      i = n.set;
    return (
      Object.defineProperty(e, t, {
        configurable: !0,
        get: function () {
          return o.call(this);
        },
        set: function (s) {
          (r = "" + s), i.call(this, s);
        },
      }),
      Object.defineProperty(e, t, { enumerable: n.enumerable }),
      {
        getValue: function () {
          return r;
        },
        setValue: function (s) {
          r = "" + s;
        },
        stopTracking: function () {
          (e._valueTracker = null), delete e[t];
        },
      }
    );
  }
}
function Fo(e) {
  e._valueTracker || (e._valueTracker = lm(e));
}
function Af(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(),
    r = "";
  return (
    e && (r = Tf(e) ? (e.checked ? "true" : "false") : e.value),
    (e = r),
    e !== n ? (t.setValue(e), !0) : !1
  );
}
function mi(e) {
  if (((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u"))
    return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function il(e, t) {
  var n = t.checked;
  return Z({}, t, {
    defaultChecked: void 0,
    defaultValue: void 0,
    value: void 0,
    checked: n ?? e._wrapperState.initialChecked,
  });
}
function _a(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue,
    r = t.checked != null ? t.checked : t.defaultChecked;
  (n = en(t.value != null ? t.value : n)),
    (e._wrapperState = {
      initialChecked: r,
      initialValue: n,
      controlled:
        t.type === "checkbox" || t.type === "radio"
          ? t.checked != null
          : t.value != null,
    });
}
function Lf(e, t) {
  (t = t.checked), t != null && uu(e, "checked", t, !1);
}
function sl(e, t) {
  Lf(e, t);
  var n = en(t.value),
    r = t.type;
  if (n != null)
    r === "number"
      ? ((n === 0 && e.value === "") || e.value != n) && (e.value = "" + n)
      : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value")
    ? ll(e, t.type, n)
    : t.hasOwnProperty("defaultValue") && ll(e, t.type, en(t.defaultValue)),
    t.checked == null &&
      t.defaultChecked != null &&
      (e.defaultChecked = !!t.defaultChecked);
}
function Oa(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (
      !(
        (r !== "submit" && r !== "reset") ||
        (t.value !== void 0 && t.value !== null)
      )
    )
      return;
    (t = "" + e._wrapperState.initialValue),
      n || t === e.value || (e.value = t),
      (e.defaultValue = t);
  }
  (n = e.name),
    n !== "" && (e.name = ""),
    (e.defaultChecked = !!e._wrapperState.initialChecked),
    n !== "" && (e.name = n);
}
function ll(e, t, n) {
  (t !== "number" || mi(e.ownerDocument) !== e) &&
    (n == null
      ? (e.defaultValue = "" + e._wrapperState.initialValue)
      : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var Hr = Array.isArray;
function Jn(e, t, n, r) {
  if (((e = e.options), t)) {
    t = {};
    for (var o = 0; o < n.length; o++) t["$" + n[o]] = !0;
    for (n = 0; n < e.length; n++)
      (o = t.hasOwnProperty("$" + e[n].value)),
        e[n].selected !== o && (e[n].selected = o),
        o && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + en(n), t = null, o = 0; o < e.length; o++) {
      if (e[o].value === n) {
        (e[o].selected = !0), r && (e[o].defaultSelected = !0);
        return;
      }
      t !== null || e[o].disabled || (t = e[o]);
    }
    t !== null && (t.selected = !0);
  }
}
function ul(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(O(91));
  return Z({}, t, {
    value: void 0,
    defaultValue: void 0,
    children: "" + e._wrapperState.initialValue,
  });
}
function Ra(e, t) {
  var n = t.value;
  if (n == null) {
    if (((n = t.children), (t = t.defaultValue), n != null)) {
      if (t != null) throw Error(O(92));
      if (Hr(n)) {
        if (1 < n.length) throw Error(O(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), (n = t);
  }
  e._wrapperState = { initialValue: en(n) };
}
function Mf(e, t) {
  var n = en(t.value),
    r = en(t.defaultValue);
  n != null &&
    ((n = "" + n),
    n !== e.value && (e.value = n),
    t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
    r != null && (e.defaultValue = "" + r);
}
function Ta(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function Df(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function al(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml"
    ? Df(t)
    : e === "http://www.w3.org/2000/svg" && t === "foreignObject"
    ? "http://www.w3.org/1999/xhtml"
    : e;
}
var jo,
  If = (function (e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
      ? function (t, n, r, o) {
          MSApp.execUnsafeLocalFunction(function () {
            return e(t, n, r, o);
          });
        }
      : e;
  })(function (e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
      e.innerHTML = t;
    else {
      for (
        jo = jo || document.createElement("div"),
          jo.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
          t = jo.firstChild;
        e.firstChild;

      )
        e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
function ro(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var Kr = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0,
  },
  um = ["Webkit", "ms", "Moz", "O"];
Object.keys(Kr).forEach(function (e) {
  um.forEach(function (t) {
    (t = t + e.charAt(0).toUpperCase() + e.substring(1)), (Kr[t] = Kr[e]);
  });
});
function zf(e, t, n) {
  return t == null || typeof t == "boolean" || t === ""
    ? ""
    : n || typeof t != "number" || t === 0 || (Kr.hasOwnProperty(e) && Kr[e])
    ? ("" + t).trim()
    : t + "px";
}
function Ff(e, t) {
  e = e.style;
  for (var n in t)
    if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0,
        o = zf(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, o) : (e[n] = o);
    }
}
var am = Z(
  { menuitem: !0 },
  {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0,
  }
);
function cl(e, t) {
  if (t) {
    if (am[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
      throw Error(O(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(O(60));
      if (
        typeof t.dangerouslySetInnerHTML != "object" ||
        !("__html" in t.dangerouslySetInnerHTML)
      )
        throw Error(O(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(O(62));
  }
}
function fl(e, t) {
  if (e.indexOf("-") === -1) return typeof t.is == "string";
  switch (e) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return !1;
    default:
      return !0;
  }
}
var dl = null;
function du(e) {
  return (
    (e = e.target || e.srcElement || window),
    e.correspondingUseElement && (e = e.correspondingUseElement),
    e.nodeType === 3 ? e.parentNode : e
  );
}
var pl = null,
  Zn = null,
  bn = null;
function Aa(e) {
  if ((e = To(e))) {
    if (typeof pl != "function") throw Error(O(280));
    var t = e.stateNode;
    t && ((t = Zi(t)), pl(e.stateNode, e.type, t));
  }
}
function jf(e) {
  Zn ? (bn ? bn.push(e) : (bn = [e])) : (Zn = e);
}
function $f() {
  if (Zn) {
    var e = Zn,
      t = bn;
    if (((bn = Zn = null), Aa(e), t)) for (e = 0; e < t.length; e++) Aa(t[e]);
  }
}
function Uf(e, t) {
  return e(t);
}
function Bf() {}
var Cs = !1;
function Vf(e, t, n) {
  if (Cs) return e(t, n);
  Cs = !0;
  try {
    return Uf(e, t, n);
  } finally {
    (Cs = !1), (Zn !== null || bn !== null) && (Bf(), $f());
  }
}
function oo(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = Zi(n);
  if (r === null) return null;
  n = r[t];
  e: switch (t) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
      (r = !r.disabled) ||
        ((e = e.type),
        (r = !(
          e === "button" ||
          e === "input" ||
          e === "select" ||
          e === "textarea"
        ))),
        (e = !r);
      break e;
    default:
      e = !1;
  }
  if (e) return null;
  if (n && typeof n != "function") throw Error(O(231, t, typeof n));
  return n;
}
var hl = !1;
if (Nt)
  try {
    var Mr = {};
    Object.defineProperty(Mr, "passive", {
      get: function () {
        hl = !0;
      },
    }),
      window.addEventListener("test", Mr, Mr),
      window.removeEventListener("test", Mr, Mr);
  } catch {
    hl = !1;
  }
function cm(e, t, n, r, o, i, s, l, u) {
  var a = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, a);
  } catch (f) {
    this.onError(f);
  }
}
var Gr = !1,
  vi = null,
  yi = !1,
  ml = null,
  fm = {
    onError: function (e) {
      (Gr = !0), (vi = e);
    },
  };
function dm(e, t, n, r, o, i, s, l, u) {
  (Gr = !1), (vi = null), cm.apply(fm, arguments);
}
function pm(e, t, n, r, o, i, s, l, u) {
  if ((dm.apply(this, arguments), Gr)) {
    if (Gr) {
      var a = vi;
      (Gr = !1), (vi = null);
    } else throw Error(O(198));
    yi || ((yi = !0), (ml = a));
  }
}
function Ln(e) {
  var t = e,
    n = e;
  if (e.alternate) for (; t.return; ) t = t.return;
  else {
    e = t;
    do (t = e), t.flags & 4098 && (n = t.return), (e = t.return);
    while (e);
  }
  return t.tag === 3 ? n : null;
}
function Hf(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (
      (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
      t !== null)
    )
      return t.dehydrated;
  }
  return null;
}
function La(e) {
  if (Ln(e) !== e) throw Error(O(188));
}
function hm(e) {
  var t = e.alternate;
  if (!t) {
    if (((t = Ln(e)), t === null)) throw Error(O(188));
    return t !== e ? null : e;
  }
  for (var n = e, r = t; ; ) {
    var o = n.return;
    if (o === null) break;
    var i = o.alternate;
    if (i === null) {
      if (((r = o.return), r !== null)) {
        n = r;
        continue;
      }
      break;
    }
    if (o.child === i.child) {
      for (i = o.child; i; ) {
        if (i === n) return La(o), e;
        if (i === r) return La(o), t;
        i = i.sibling;
      }
      throw Error(O(188));
    }
    if (n.return !== r.return) (n = o), (r = i);
    else {
      for (var s = !1, l = o.child; l; ) {
        if (l === n) {
          (s = !0), (n = o), (r = i);
          break;
        }
        if (l === r) {
          (s = !0), (r = o), (n = i);
          break;
        }
        l = l.sibling;
      }
      if (!s) {
        for (l = i.child; l; ) {
          if (l === n) {
            (s = !0), (n = i), (r = o);
            break;
          }
          if (l === r) {
            (s = !0), (r = i), (n = o);
            break;
          }
          l = l.sibling;
        }
        if (!s) throw Error(O(189));
      }
    }
    if (n.alternate !== r) throw Error(O(190));
  }
  if (n.tag !== 3) throw Error(O(188));
  return n.stateNode.current === n ? e : t;
}
function Wf(e) {
  return (e = hm(e)), e !== null ? Qf(e) : null;
}
function Qf(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = Qf(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var Kf = Fe.unstable_scheduleCallback,
  Ma = Fe.unstable_cancelCallback,
  mm = Fe.unstable_shouldYield,
  vm = Fe.unstable_requestPaint,
  ne = Fe.unstable_now,
  ym = Fe.unstable_getCurrentPriorityLevel,
  pu = Fe.unstable_ImmediatePriority,
  Gf = Fe.unstable_UserBlockingPriority,
  gi = Fe.unstable_NormalPriority,
  gm = Fe.unstable_LowPriority,
  Yf = Fe.unstable_IdlePriority,
  Yi = null,
  dt = null;
function wm(e) {
  if (dt && typeof dt.onCommitFiberRoot == "function")
    try {
      dt.onCommitFiberRoot(Yi, e, void 0, (e.current.flags & 128) === 128);
    } catch {}
}
var tt = Math.clz32 ? Math.clz32 : xm,
  Sm = Math.log,
  Em = Math.LN2;
function xm(e) {
  return (e >>>= 0), e === 0 ? 32 : (31 - ((Sm(e) / Em) | 0)) | 0;
}
var $o = 64,
  Uo = 4194304;
function Wr(e) {
  switch (e & -e) {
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
      return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return e & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return e;
  }
}
function wi(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0,
    o = e.suspendedLanes,
    i = e.pingedLanes,
    s = n & 268435455;
  if (s !== 0) {
    var l = s & ~o;
    l !== 0 ? (r = Wr(l)) : ((i &= s), i !== 0 && (r = Wr(i)));
  } else (s = n & ~o), s !== 0 ? (r = Wr(s)) : i !== 0 && (r = Wr(i));
  if (r === 0) return 0;
  if (
    t !== 0 &&
    t !== r &&
    !(t & o) &&
    ((o = r & -r), (i = t & -t), o >= i || (o === 16 && (i & 4194240) !== 0))
  )
    return t;
  if ((r & 4 && (r |= n & 16), (t = e.entangledLanes), t !== 0))
    for (e = e.entanglements, t &= r; 0 < t; )
      (n = 31 - tt(t)), (o = 1 << n), (r |= e[n]), (t &= ~o);
  return r;
}
function Cm(e, t) {
  switch (e) {
    case 1:
    case 2:
    case 4:
      return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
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
      return t + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function km(e, t) {
  for (
    var n = e.suspendedLanes,
      r = e.pingedLanes,
      o = e.expirationTimes,
      i = e.pendingLanes;
    0 < i;

  ) {
    var s = 31 - tt(i),
      l = 1 << s,
      u = o[s];
    u === -1
      ? (!(l & n) || l & r) && (o[s] = Cm(l, t))
      : u <= t && (e.expiredLanes |= l),
      (i &= ~l);
  }
}
function vl(e) {
  return (
    (e = e.pendingLanes & -1073741825),
    e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
  );
}
function Xf() {
  var e = $o;
  return ($o <<= 1), !($o & 4194240) && ($o = 64), e;
}
function ks(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function Oo(e, t, n) {
  (e.pendingLanes |= t),
    t !== 536870912 && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
    (e = e.eventTimes),
    (t = 31 - tt(t)),
    (e[t] = n);
}
function Pm(e, t) {
  var n = e.pendingLanes & ~t;
  (e.pendingLanes = t),
    (e.suspendedLanes = 0),
    (e.pingedLanes = 0),
    (e.expiredLanes &= t),
    (e.mutableReadLanes &= t),
    (e.entangledLanes &= t),
    (t = e.entanglements);
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var o = 31 - tt(n),
      i = 1 << o;
    (t[o] = 0), (r[o] = -1), (e[o] = -1), (n &= ~i);
  }
}
function hu(e, t) {
  var n = (e.entangledLanes |= t);
  for (e = e.entanglements; n; ) {
    var r = 31 - tt(n),
      o = 1 << r;
    (o & t) | (e[r] & t) && (e[r] |= t), (n &= ~o);
  }
}
var H = 0;
function qf(e) {
  return (e &= -e), 1 < e ? (4 < e ? (e & 268435455 ? 16 : 536870912) : 4) : 1;
}
var Jf,
  mu,
  Zf,
  bf,
  ed,
  yl = !1,
  Bo = [],
  Kt = null,
  Gt = null,
  Yt = null,
  io = new Map(),
  so = new Map(),
  Ft = [],
  Nm =
    "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
      " "
    );
function Da(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      Kt = null;
      break;
    case "dragenter":
    case "dragleave":
      Gt = null;
      break;
    case "mouseover":
    case "mouseout":
      Yt = null;
      break;
    case "pointerover":
    case "pointerout":
      io.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      so.delete(t.pointerId);
  }
}
function Dr(e, t, n, r, o, i) {
  return e === null || e.nativeEvent !== i
    ? ((e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: r,
        nativeEvent: i,
        targetContainers: [o],
      }),
      t !== null && ((t = To(t)), t !== null && mu(t)),
      e)
    : ((e.eventSystemFlags |= r),
      (t = e.targetContainers),
      o !== null && t.indexOf(o) === -1 && t.push(o),
      e);
}
function _m(e, t, n, r, o) {
  switch (t) {
    case "focusin":
      return (Kt = Dr(Kt, e, t, n, r, o)), !0;
    case "dragenter":
      return (Gt = Dr(Gt, e, t, n, r, o)), !0;
    case "mouseover":
      return (Yt = Dr(Yt, e, t, n, r, o)), !0;
    case "pointerover":
      var i = o.pointerId;
      return io.set(i, Dr(io.get(i) || null, e, t, n, r, o)), !0;
    case "gotpointercapture":
      return (
        (i = o.pointerId), so.set(i, Dr(so.get(i) || null, e, t, n, r, o)), !0
      );
  }
  return !1;
}
function td(e) {
  var t = vn(e.target);
  if (t !== null) {
    var n = Ln(t);
    if (n !== null) {
      if (((t = n.tag), t === 13)) {
        if (((t = Hf(n)), t !== null)) {
          (e.blockedOn = t),
            ed(e.priority, function () {
              Zf(n);
            });
          return;
        }
      } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
        e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
        return;
      }
    }
  }
  e.blockedOn = null;
}
function oi(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = gl(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      (dl = r), n.target.dispatchEvent(r), (dl = null);
    } else return (t = To(n)), t !== null && mu(t), (e.blockedOn = n), !1;
    t.shift();
  }
  return !0;
}
function Ia(e, t, n) {
  oi(e) && n.delete(t);
}
function Om() {
  (yl = !1),
    Kt !== null && oi(Kt) && (Kt = null),
    Gt !== null && oi(Gt) && (Gt = null),
    Yt !== null && oi(Yt) && (Yt = null),
    io.forEach(Ia),
    so.forEach(Ia);
}
function Ir(e, t) {
  e.blockedOn === t &&
    ((e.blockedOn = null),
    yl ||
      ((yl = !0),
      Fe.unstable_scheduleCallback(Fe.unstable_NormalPriority, Om)));
}
function lo(e) {
  function t(o) {
    return Ir(o, e);
  }
  if (0 < Bo.length) {
    Ir(Bo[0], e);
    for (var n = 1; n < Bo.length; n++) {
      var r = Bo[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (
    Kt !== null && Ir(Kt, e),
      Gt !== null && Ir(Gt, e),
      Yt !== null && Ir(Yt, e),
      io.forEach(t),
      so.forEach(t),
      n = 0;
    n < Ft.length;
    n++
  )
    (r = Ft[n]), r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < Ft.length && ((n = Ft[0]), n.blockedOn === null); )
    td(n), n.blockedOn === null && Ft.shift();
}
var er = Lt.ReactCurrentBatchConfig,
  Si = !0;
function Rm(e, t, n, r) {
  var o = H,
    i = er.transition;
  er.transition = null;
  try {
    (H = 1), vu(e, t, n, r);
  } finally {
    (H = o), (er.transition = i);
  }
}
function Tm(e, t, n, r) {
  var o = H,
    i = er.transition;
  er.transition = null;
  try {
    (H = 4), vu(e, t, n, r);
  } finally {
    (H = o), (er.transition = i);
  }
}
function vu(e, t, n, r) {
  if (Si) {
    var o = gl(e, t, n, r);
    if (o === null) Ds(e, t, r, Ei, n), Da(e, r);
    else if (_m(o, e, t, n, r)) r.stopPropagation();
    else if ((Da(e, r), t & 4 && -1 < Nm.indexOf(e))) {
      for (; o !== null; ) {
        var i = To(o);
        if (
          (i !== null && Jf(i),
          (i = gl(e, t, n, r)),
          i === null && Ds(e, t, r, Ei, n),
          i === o)
        )
          break;
        o = i;
      }
      o !== null && r.stopPropagation();
    } else Ds(e, t, r, null, n);
  }
}
var Ei = null;
function gl(e, t, n, r) {
  if (((Ei = null), (e = du(r)), (e = vn(e)), e !== null))
    if (((t = Ln(e)), t === null)) e = null;
    else if (((n = t.tag), n === 13)) {
      if (((e = Hf(t)), e !== null)) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated)
        return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
  return (Ei = e), null;
}
function nd(e) {
  switch (e) {
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
      return 1;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 4;
    case "message":
      switch (ym()) {
        case pu:
          return 1;
        case Gf:
          return 4;
        case gi:
        case gm:
          return 16;
        case Yf:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var Wt = null,
  yu = null,
  ii = null;
function rd() {
  if (ii) return ii;
  var e,
    t = yu,
    n = t.length,
    r,
    o = "value" in Wt ? Wt.value : Wt.textContent,
    i = o.length;
  for (e = 0; e < n && t[e] === o[e]; e++);
  var s = n - e;
  for (r = 1; r <= s && t[n - r] === o[i - r]; r++);
  return (ii = o.slice(e, 1 < r ? 1 - r : void 0));
}
function si(e) {
  var t = e.keyCode;
  return (
    "charCode" in e
      ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
      : (e = t),
    e === 10 && (e = 13),
    32 <= e || e === 13 ? e : 0
  );
}
function Vo() {
  return !0;
}
function za() {
  return !1;
}
function $e(e) {
  function t(n, r, o, i, s) {
    (this._reactName = n),
      (this._targetInst = o),
      (this.type = r),
      (this.nativeEvent = i),
      (this.target = s),
      (this.currentTarget = null);
    for (var l in e)
      e.hasOwnProperty(l) && ((n = e[l]), (this[l] = n ? n(i) : i[l]));
    return (
      (this.isDefaultPrevented = (
        i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1
      )
        ? Vo
        : za),
      (this.isPropagationStopped = za),
      this
    );
  }
  return (
    Z(t.prototype, {
      preventDefault: function () {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n &&
          (n.preventDefault
            ? n.preventDefault()
            : typeof n.returnValue != "unknown" && (n.returnValue = !1),
          (this.isDefaultPrevented = Vo));
      },
      stopPropagation: function () {
        var n = this.nativeEvent;
        n &&
          (n.stopPropagation
            ? n.stopPropagation()
            : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
          (this.isPropagationStopped = Vo));
      },
      persist: function () {},
      isPersistent: Vo,
    }),
    t
  );
}
var Cr = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function (e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0,
  },
  gu = $e(Cr),
  Ro = Z({}, Cr, { view: 0, detail: 0 }),
  Am = $e(Ro),
  Ps,
  Ns,
  zr,
  Xi = Z({}, Ro, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: wu,
    button: 0,
    buttons: 0,
    relatedTarget: function (e) {
      return e.relatedTarget === void 0
        ? e.fromElement === e.srcElement
          ? e.toElement
          : e.fromElement
        : e.relatedTarget;
    },
    movementX: function (e) {
      return "movementX" in e
        ? e.movementX
        : (e !== zr &&
            (zr && e.type === "mousemove"
              ? ((Ps = e.screenX - zr.screenX), (Ns = e.screenY - zr.screenY))
              : (Ns = Ps = 0),
            (zr = e)),
          Ps);
    },
    movementY: function (e) {
      return "movementY" in e ? e.movementY : Ns;
    },
  }),
  Fa = $e(Xi),
  Lm = Z({}, Xi, { dataTransfer: 0 }),
  Mm = $e(Lm),
  Dm = Z({}, Ro, { relatedTarget: 0 }),
  _s = $e(Dm),
  Im = Z({}, Cr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
  zm = $e(Im),
  Fm = Z({}, Cr, {
    clipboardData: function (e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    },
  }),
  jm = $e(Fm),
  $m = Z({}, Cr, { data: 0 }),
  ja = $e($m),
  Um = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified",
  },
  Bm = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta",
  },
  Vm = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey",
  };
function Hm(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = Vm[e]) ? !!t[e] : !1;
}
function wu() {
  return Hm;
}
var Wm = Z({}, Ro, {
    key: function (e) {
      if (e.key) {
        var t = Um[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress"
        ? ((e = si(e)), e === 13 ? "Enter" : String.fromCharCode(e))
        : e.type === "keydown" || e.type === "keyup"
        ? Bm[e.keyCode] || "Unidentified"
        : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: wu,
    charCode: function (e) {
      return e.type === "keypress" ? si(e) : 0;
    },
    keyCode: function (e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function (e) {
      return e.type === "keypress"
        ? si(e)
        : e.type === "keydown" || e.type === "keyup"
        ? e.keyCode
        : 0;
    },
  }),
  Qm = $e(Wm),
  Km = Z({}, Xi, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0,
  }),
  $a = $e(Km),
  Gm = Z({}, Ro, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: wu,
  }),
  Ym = $e(Gm),
  Xm = Z({}, Cr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
  qm = $e(Xm),
  Jm = Z({}, Xi, {
    deltaX: function (e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function (e) {
      return "deltaY" in e
        ? e.deltaY
        : "wheelDeltaY" in e
        ? -e.wheelDeltaY
        : "wheelDelta" in e
        ? -e.wheelDelta
        : 0;
    },
    deltaZ: 0,
    deltaMode: 0,
  }),
  Zm = $e(Jm),
  bm = [9, 13, 27, 32],
  Su = Nt && "CompositionEvent" in window,
  Yr = null;
Nt && "documentMode" in document && (Yr = document.documentMode);
var ev = Nt && "TextEvent" in window && !Yr,
  od = Nt && (!Su || (Yr && 8 < Yr && 11 >= Yr)),
  Ua = " ",
  Ba = !1;
function id(e, t) {
  switch (e) {
    case "keyup":
      return bm.indexOf(t.keyCode) !== -1;
    case "keydown":
      return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
      return !0;
    default:
      return !1;
  }
}
function sd(e) {
  return (e = e.detail), typeof e == "object" && "data" in e ? e.data : null;
}
var Bn = !1;
function tv(e, t) {
  switch (e) {
    case "compositionend":
      return sd(t);
    case "keypress":
      return t.which !== 32 ? null : ((Ba = !0), Ua);
    case "textInput":
      return (e = t.data), e === Ua && Ba ? null : e;
    default:
      return null;
  }
}
function nv(e, t) {
  if (Bn)
    return e === "compositionend" || (!Su && id(e, t))
      ? ((e = rd()), (ii = yu = Wt = null), (Bn = !1), e)
      : null;
  switch (e) {
    case "paste":
      return null;
    case "keypress":
      if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
        if (t.char && 1 < t.char.length) return t.char;
        if (t.which) return String.fromCharCode(t.which);
      }
      return null;
    case "compositionend":
      return od && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var rv = {
  color: !0,
  date: !0,
  datetime: !0,
  "datetime-local": !0,
  email: !0,
  month: !0,
  number: !0,
  password: !0,
  range: !0,
  search: !0,
  tel: !0,
  text: !0,
  time: !0,
  url: !0,
  week: !0,
};
function Va(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!rv[e.type] : t === "textarea";
}
function ld(e, t, n, r) {
  jf(r),
    (t = xi(t, "onChange")),
    0 < t.length &&
      ((n = new gu("onChange", "change", null, n, r)),
      e.push({ event: n, listeners: t }));
}
var Xr = null,
  uo = null;
function ov(e) {
  gd(e, 0);
}
function qi(e) {
  var t = Wn(e);
  if (Af(t)) return e;
}
function iv(e, t) {
  if (e === "change") return t;
}
var ud = !1;
if (Nt) {
  var Os;
  if (Nt) {
    var Rs = "oninput" in document;
    if (!Rs) {
      var Ha = document.createElement("div");
      Ha.setAttribute("oninput", "return;"),
        (Rs = typeof Ha.oninput == "function");
    }
    Os = Rs;
  } else Os = !1;
  ud = Os && (!document.documentMode || 9 < document.documentMode);
}
function Wa() {
  Xr && (Xr.detachEvent("onpropertychange", ad), (uo = Xr = null));
}
function ad(e) {
  if (e.propertyName === "value" && qi(uo)) {
    var t = [];
    ld(t, uo, e, du(e)), Vf(ov, t);
  }
}
function sv(e, t, n) {
  e === "focusin"
    ? (Wa(), (Xr = t), (uo = n), Xr.attachEvent("onpropertychange", ad))
    : e === "focusout" && Wa();
}
function lv(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown")
    return qi(uo);
}
function uv(e, t) {
  if (e === "click") return qi(t);
}
function av(e, t) {
  if (e === "input" || e === "change") return qi(t);
}
function cv(e, t) {
  return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
}
var rt = typeof Object.is == "function" ? Object.is : cv;
function ao(e, t) {
  if (rt(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null)
    return !1;
  var n = Object.keys(e),
    r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var o = n[r];
    if (!el.call(t, o) || !rt(e[o], t[o])) return !1;
  }
  return !0;
}
function Qa(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function Ka(e, t) {
  var n = Qa(e);
  e = 0;
  for (var r; n; ) {
    if (n.nodeType === 3) {
      if (((r = e + n.textContent.length), e <= t && r >= t))
        return { node: n, offset: t - e };
      e = r;
    }
    e: {
      for (; n; ) {
        if (n.nextSibling) {
          n = n.nextSibling;
          break e;
        }
        n = n.parentNode;
      }
      n = void 0;
    }
    n = Qa(n);
  }
}
function cd(e, t) {
  return e && t
    ? e === t
      ? !0
      : e && e.nodeType === 3
      ? !1
      : t && t.nodeType === 3
      ? cd(e, t.parentNode)
      : "contains" in e
      ? e.contains(t)
      : e.compareDocumentPosition
      ? !!(e.compareDocumentPosition(t) & 16)
      : !1
    : !1;
}
function fd() {
  for (var e = window, t = mi(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = mi(e.document);
  }
  return t;
}
function Eu(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return (
    t &&
    ((t === "input" &&
      (e.type === "text" ||
        e.type === "search" ||
        e.type === "tel" ||
        e.type === "url" ||
        e.type === "password")) ||
      t === "textarea" ||
      e.contentEditable === "true")
  );
}
function fv(e) {
  var t = fd(),
    n = e.focusedElem,
    r = e.selectionRange;
  if (
    t !== n &&
    n &&
    n.ownerDocument &&
    cd(n.ownerDocument.documentElement, n)
  ) {
    if (r !== null && Eu(n)) {
      if (
        ((t = r.start),
        (e = r.end),
        e === void 0 && (e = t),
        "selectionStart" in n)
      )
        (n.selectionStart = t), (n.selectionEnd = Math.min(e, n.value.length));
      else if (
        ((e = ((t = n.ownerDocument || document) && t.defaultView) || window),
        e.getSelection)
      ) {
        e = e.getSelection();
        var o = n.textContent.length,
          i = Math.min(r.start, o);
        (r = r.end === void 0 ? i : Math.min(r.end, o)),
          !e.extend && i > r && ((o = r), (r = i), (i = o)),
          (o = Ka(n, i));
        var s = Ka(n, r);
        o &&
          s &&
          (e.rangeCount !== 1 ||
            e.anchorNode !== o.node ||
            e.anchorOffset !== o.offset ||
            e.focusNode !== s.node ||
            e.focusOffset !== s.offset) &&
          ((t = t.createRange()),
          t.setStart(o.node, o.offset),
          e.removeAllRanges(),
          i > r
            ? (e.addRange(t), e.extend(s.node, s.offset))
            : (t.setEnd(s.node, s.offset), e.addRange(t)));
      }
    }
    for (t = [], e = n; (e = e.parentNode); )
      e.nodeType === 1 &&
        t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++)
      (e = t[n]),
        (e.element.scrollLeft = e.left),
        (e.element.scrollTop = e.top);
  }
}
var dv = Nt && "documentMode" in document && 11 >= document.documentMode,
  Vn = null,
  wl = null,
  qr = null,
  Sl = !1;
function Ga(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  Sl ||
    Vn == null ||
    Vn !== mi(r) ||
    ((r = Vn),
    "selectionStart" in r && Eu(r)
      ? (r = { start: r.selectionStart, end: r.selectionEnd })
      : ((r = (
          (r.ownerDocument && r.ownerDocument.defaultView) ||
          window
        ).getSelection()),
        (r = {
          anchorNode: r.anchorNode,
          anchorOffset: r.anchorOffset,
          focusNode: r.focusNode,
          focusOffset: r.focusOffset,
        })),
    (qr && ao(qr, r)) ||
      ((qr = r),
      (r = xi(wl, "onSelect")),
      0 < r.length &&
        ((t = new gu("onSelect", "select", null, t, n)),
        e.push({ event: t, listeners: r }),
        (t.target = Vn))));
}
function Ho(e, t) {
  var n = {};
  return (
    (n[e.toLowerCase()] = t.toLowerCase()),
    (n["Webkit" + e] = "webkit" + t),
    (n["Moz" + e] = "moz" + t),
    n
  );
}
var Hn = {
    animationend: Ho("Animation", "AnimationEnd"),
    animationiteration: Ho("Animation", "AnimationIteration"),
    animationstart: Ho("Animation", "AnimationStart"),
    transitionend: Ho("Transition", "TransitionEnd"),
  },
  Ts = {},
  dd = {};
Nt &&
  ((dd = document.createElement("div").style),
  "AnimationEvent" in window ||
    (delete Hn.animationend.animation,
    delete Hn.animationiteration.animation,
    delete Hn.animationstart.animation),
  "TransitionEvent" in window || delete Hn.transitionend.transition);
function Ji(e) {
  if (Ts[e]) return Ts[e];
  if (!Hn[e]) return e;
  var t = Hn[e],
    n;
  for (n in t) if (t.hasOwnProperty(n) && n in dd) return (Ts[e] = t[n]);
  return e;
}
var pd = Ji("animationend"),
  hd = Ji("animationiteration"),
  md = Ji("animationstart"),
  vd = Ji("transitionend"),
  yd = new Map(),
  Ya =
    "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
      " "
    );
function sn(e, t) {
  yd.set(e, t), An(t, [e]);
}
for (var As = 0; As < Ya.length; As++) {
  var Ls = Ya[As],
    pv = Ls.toLowerCase(),
    hv = Ls[0].toUpperCase() + Ls.slice(1);
  sn(pv, "on" + hv);
}
sn(pd, "onAnimationEnd");
sn(hd, "onAnimationIteration");
sn(md, "onAnimationStart");
sn("dblclick", "onDoubleClick");
sn("focusin", "onFocus");
sn("focusout", "onBlur");
sn(vd, "onTransitionEnd");
pr("onMouseEnter", ["mouseout", "mouseover"]);
pr("onMouseLeave", ["mouseout", "mouseover"]);
pr("onPointerEnter", ["pointerout", "pointerover"]);
pr("onPointerLeave", ["pointerout", "pointerover"]);
An(
  "onChange",
  "change click focusin focusout input keydown keyup selectionchange".split(" ")
);
An(
  "onSelect",
  "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
    " "
  )
);
An("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
An(
  "onCompositionEnd",
  "compositionend focusout keydown keypress keyup mousedown".split(" ")
);
An(
  "onCompositionStart",
  "compositionstart focusout keydown keypress keyup mousedown".split(" ")
);
An(
  "onCompositionUpdate",
  "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
);
var Qr =
    "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
      " "
    ),
  mv = new Set("cancel close invalid load scroll toggle".split(" ").concat(Qr));
function Xa(e, t, n) {
  var r = e.type || "unknown-event";
  (e.currentTarget = n), pm(r, t, void 0, e), (e.currentTarget = null);
}
function gd(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n],
      o = r.event;
    r = r.listeners;
    e: {
      var i = void 0;
      if (t)
        for (var s = r.length - 1; 0 <= s; s--) {
          var l = r[s],
            u = l.instance,
            a = l.currentTarget;
          if (((l = l.listener), u !== i && o.isPropagationStopped())) break e;
          Xa(o, l, a), (i = u);
        }
      else
        for (s = 0; s < r.length; s++) {
          if (
            ((l = r[s]),
            (u = l.instance),
            (a = l.currentTarget),
            (l = l.listener),
            u !== i && o.isPropagationStopped())
          )
            break e;
          Xa(o, l, a), (i = u);
        }
    }
  }
  if (yi) throw ((e = ml), (yi = !1), (ml = null), e);
}
function K(e, t) {
  var n = t[Pl];
  n === void 0 && (n = t[Pl] = new Set());
  var r = e + "__bubble";
  n.has(r) || (wd(t, e, 2, !1), n.add(r));
}
function Ms(e, t, n) {
  var r = 0;
  t && (r |= 4), wd(n, e, r, t);
}
var Wo = "_reactListening" + Math.random().toString(36).slice(2);
function co(e) {
  if (!e[Wo]) {
    (e[Wo] = !0),
      Nf.forEach(function (n) {
        n !== "selectionchange" && (mv.has(n) || Ms(n, !1, e), Ms(n, !0, e));
      });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[Wo] || ((t[Wo] = !0), Ms("selectionchange", !1, t));
  }
}
function wd(e, t, n, r) {
  switch (nd(t)) {
    case 1:
      var o = Rm;
      break;
    case 4:
      o = Tm;
      break;
    default:
      o = vu;
  }
  (n = o.bind(null, t, n, e)),
    (o = void 0),
    !hl ||
      (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
      (o = !0),
    r
      ? o !== void 0
        ? e.addEventListener(t, n, { capture: !0, passive: o })
        : e.addEventListener(t, n, !0)
      : o !== void 0
      ? e.addEventListener(t, n, { passive: o })
      : e.addEventListener(t, n, !1);
}
function Ds(e, t, n, r, o) {
  var i = r;
  if (!(t & 1) && !(t & 2) && r !== null)
    e: for (;;) {
      if (r === null) return;
      var s = r.tag;
      if (s === 3 || s === 4) {
        var l = r.stateNode.containerInfo;
        if (l === o || (l.nodeType === 8 && l.parentNode === o)) break;
        if (s === 4)
          for (s = r.return; s !== null; ) {
            var u = s.tag;
            if (
              (u === 3 || u === 4) &&
              ((u = s.stateNode.containerInfo),
              u === o || (u.nodeType === 8 && u.parentNode === o))
            )
              return;
            s = s.return;
          }
        for (; l !== null; ) {
          if (((s = vn(l)), s === null)) return;
          if (((u = s.tag), u === 5 || u === 6)) {
            r = i = s;
            continue e;
          }
          l = l.parentNode;
        }
      }
      r = r.return;
    }
  Vf(function () {
    var a = i,
      f = du(n),
      p = [];
    e: {
      var h = yd.get(e);
      if (h !== void 0) {
        var y = gu,
          w = e;
        switch (e) {
          case "keypress":
            if (si(n) === 0) break e;
          case "keydown":
          case "keyup":
            y = Qm;
            break;
          case "focusin":
            (w = "focus"), (y = _s);
            break;
          case "focusout":
            (w = "blur"), (y = _s);
            break;
          case "beforeblur":
          case "afterblur":
            y = _s;
            break;
          case "click":
            if (n.button === 2) break e;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            y = Fa;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            y = Mm;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            y = Ym;
            break;
          case pd:
          case hd:
          case md:
            y = zm;
            break;
          case vd:
            y = qm;
            break;
          case "scroll":
            y = Am;
            break;
          case "wheel":
            y = Zm;
            break;
          case "copy":
          case "cut":
          case "paste":
            y = jm;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            y = $a;
        }
        var S = (t & 4) !== 0,
          P = !S && e === "scroll",
          m = S ? (h !== null ? h + "Capture" : null) : h;
        S = [];
        for (var c = a, d; c !== null; ) {
          d = c;
          var v = d.stateNode;
          if (
            (d.tag === 5 &&
              v !== null &&
              ((d = v),
              m !== null && ((v = oo(c, m)), v != null && S.push(fo(c, v, d)))),
            P)
          )
            break;
          c = c.return;
        }
        0 < S.length &&
          ((h = new y(h, w, null, n, f)), p.push({ event: h, listeners: S }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (
          ((h = e === "mouseover" || e === "pointerover"),
          (y = e === "mouseout" || e === "pointerout"),
          h &&
            n !== dl &&
            (w = n.relatedTarget || n.fromElement) &&
            (vn(w) || w[_t]))
        )
          break e;
        if (
          (y || h) &&
          ((h =
            f.window === f
              ? f
              : (h = f.ownerDocument)
              ? h.defaultView || h.parentWindow
              : window),
          y
            ? ((w = n.relatedTarget || n.toElement),
              (y = a),
              (w = w ? vn(w) : null),
              w !== null &&
                ((P = Ln(w)), w !== P || (w.tag !== 5 && w.tag !== 6)) &&
                (w = null))
            : ((y = null), (w = a)),
          y !== w)
        ) {
          if (
            ((S = Fa),
            (v = "onMouseLeave"),
            (m = "onMouseEnter"),
            (c = "mouse"),
            (e === "pointerout" || e === "pointerover") &&
              ((S = $a),
              (v = "onPointerLeave"),
              (m = "onPointerEnter"),
              (c = "pointer")),
            (P = y == null ? h : Wn(y)),
            (d = w == null ? h : Wn(w)),
            (h = new S(v, c + "leave", y, n, f)),
            (h.target = P),
            (h.relatedTarget = d),
            (v = null),
            vn(f) === a &&
              ((S = new S(m, c + "enter", w, n, f)),
              (S.target = d),
              (S.relatedTarget = P),
              (v = S)),
            (P = v),
            y && w)
          )
            t: {
              for (S = y, m = w, c = 0, d = S; d; d = zn(d)) c++;
              for (d = 0, v = m; v; v = zn(v)) d++;
              for (; 0 < c - d; ) (S = zn(S)), c--;
              for (; 0 < d - c; ) (m = zn(m)), d--;
              for (; c--; ) {
                if (S === m || (m !== null && S === m.alternate)) break t;
                (S = zn(S)), (m = zn(m));
              }
              S = null;
            }
          else S = null;
          y !== null && qa(p, h, y, S, !1),
            w !== null && P !== null && qa(p, P, w, S, !0);
        }
      }
      e: {
        if (
          ((h = a ? Wn(a) : window),
          (y = h.nodeName && h.nodeName.toLowerCase()),
          y === "select" || (y === "input" && h.type === "file"))
        )
          var E = iv;
        else if (Va(h))
          if (ud) E = av;
          else {
            E = lv;
            var x = sv;
          }
        else
          (y = h.nodeName) &&
            y.toLowerCase() === "input" &&
            (h.type === "checkbox" || h.type === "radio") &&
            (E = uv);
        if (E && (E = E(e, a))) {
          ld(p, E, n, f);
          break e;
        }
        x && x(e, h, a),
          e === "focusout" &&
            (x = h._wrapperState) &&
            x.controlled &&
            h.type === "number" &&
            ll(h, "number", h.value);
      }
      switch (((x = a ? Wn(a) : window), e)) {
        case "focusin":
          (Va(x) || x.contentEditable === "true") &&
            ((Vn = x), (wl = a), (qr = null));
          break;
        case "focusout":
          qr = wl = Vn = null;
          break;
        case "mousedown":
          Sl = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          (Sl = !1), Ga(p, n, f);
          break;
        case "selectionchange":
          if (dv) break;
        case "keydown":
        case "keyup":
          Ga(p, n, f);
      }
      var C;
      if (Su)
        e: {
          switch (e) {
            case "compositionstart":
              var k = "onCompositionStart";
              break e;
            case "compositionend":
              k = "onCompositionEnd";
              break e;
            case "compositionupdate":
              k = "onCompositionUpdate";
              break e;
          }
          k = void 0;
        }
      else
        Bn
          ? id(e, n) && (k = "onCompositionEnd")
          : e === "keydown" && n.keyCode === 229 && (k = "onCompositionStart");
      k &&
        (od &&
          n.locale !== "ko" &&
          (Bn || k !== "onCompositionStart"
            ? k === "onCompositionEnd" && Bn && (C = rd())
            : ((Wt = f),
              (yu = "value" in Wt ? Wt.value : Wt.textContent),
              (Bn = !0))),
        (x = xi(a, k)),
        0 < x.length &&
          ((k = new ja(k, e, null, n, f)),
          p.push({ event: k, listeners: x }),
          C ? (k.data = C) : ((C = sd(n)), C !== null && (k.data = C)))),
        (C = ev ? tv(e, n) : nv(e, n)) &&
          ((a = xi(a, "onBeforeInput")),
          0 < a.length &&
            ((f = new ja("onBeforeInput", "beforeinput", null, n, f)),
            p.push({ event: f, listeners: a }),
            (f.data = C)));
    }
    gd(p, t);
  });
}
function fo(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function xi(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var o = e,
      i = o.stateNode;
    o.tag === 5 &&
      i !== null &&
      ((o = i),
      (i = oo(e, n)),
      i != null && r.unshift(fo(e, i, o)),
      (i = oo(e, t)),
      i != null && r.push(fo(e, i, o))),
      (e = e.return);
  }
  return r;
}
function zn(e) {
  if (e === null) return null;
  do e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function qa(e, t, n, r, o) {
  for (var i = t._reactName, s = []; n !== null && n !== r; ) {
    var l = n,
      u = l.alternate,
      a = l.stateNode;
    if (u !== null && u === r) break;
    l.tag === 5 &&
      a !== null &&
      ((l = a),
      o
        ? ((u = oo(n, i)), u != null && s.unshift(fo(n, u, l)))
        : o || ((u = oo(n, i)), u != null && s.push(fo(n, u, l)))),
      (n = n.return);
  }
  s.length !== 0 && e.push({ event: t, listeners: s });
}
var vv = /\r\n?/g,
  yv = /\u0000|\uFFFD/g;
function Ja(e) {
  return (typeof e == "string" ? e : "" + e)
    .replace(
      vv,
      `
`
    )
    .replace(yv, "");
}
function Qo(e, t, n) {
  if (((t = Ja(t)), Ja(e) !== t && n)) throw Error(O(425));
}
function Ci() {}
var El = null,
  xl = null;
function Cl(e, t) {
  return (
    e === "textarea" ||
    e === "noscript" ||
    typeof t.children == "string" ||
    typeof t.children == "number" ||
    (typeof t.dangerouslySetInnerHTML == "object" &&
      t.dangerouslySetInnerHTML !== null &&
      t.dangerouslySetInnerHTML.__html != null)
  );
}
var kl = typeof setTimeout == "function" ? setTimeout : void 0,
  gv = typeof clearTimeout == "function" ? clearTimeout : void 0,
  Za = typeof Promise == "function" ? Promise : void 0,
  wv =
    typeof queueMicrotask == "function"
      ? queueMicrotask
      : typeof Za < "u"
      ? function (e) {
          return Za.resolve(null).then(e).catch(Sv);
        }
      : kl;
function Sv(e) {
  setTimeout(function () {
    throw e;
  });
}
function Is(e, t) {
  var n = t,
    r = 0;
  do {
    var o = n.nextSibling;
    if ((e.removeChild(n), o && o.nodeType === 8))
      if (((n = o.data), n === "/$")) {
        if (r === 0) {
          e.removeChild(o), lo(t);
          return;
        }
        r--;
      } else (n !== "$" && n !== "$?" && n !== "$!") || r++;
    n = o;
  } while (n);
  lo(t);
}
function Xt(e) {
  for (; e != null; e = e.nextSibling) {
    var t = e.nodeType;
    if (t === 1 || t === 3) break;
    if (t === 8) {
      if (((t = e.data), t === "$" || t === "$!" || t === "$?")) break;
      if (t === "/$") return null;
    }
  }
  return e;
}
function ba(e) {
  e = e.previousSibling;
  for (var t = 0; e; ) {
    if (e.nodeType === 8) {
      var n = e.data;
      if (n === "$" || n === "$!" || n === "$?") {
        if (t === 0) return e;
        t--;
      } else n === "/$" && t++;
    }
    e = e.previousSibling;
  }
  return null;
}
var kr = Math.random().toString(36).slice(2),
  ft = "__reactFiber$" + kr,
  po = "__reactProps$" + kr,
  _t = "__reactContainer$" + kr,
  Pl = "__reactEvents$" + kr,
  Ev = "__reactListeners$" + kr,
  xv = "__reactHandles$" + kr;
function vn(e) {
  var t = e[ft];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if ((t = n[_t] || n[ft])) {
      if (
        ((n = t.alternate),
        t.child !== null || (n !== null && n.child !== null))
      )
        for (e = ba(e); e !== null; ) {
          if ((n = e[ft])) return n;
          e = ba(e);
        }
      return t;
    }
    (e = n), (n = e.parentNode);
  }
  return null;
}
function To(e) {
  return (
    (e = e[ft] || e[_t]),
    !e || (e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3) ? null : e
  );
}
function Wn(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(O(33));
}
function Zi(e) {
  return e[po] || null;
}
var Nl = [],
  Qn = -1;
function ln(e) {
  return { current: e };
}
function G(e) {
  0 > Qn || ((e.current = Nl[Qn]), (Nl[Qn] = null), Qn--);
}
function Q(e, t) {
  Qn++, (Nl[Qn] = e.current), (e.current = t);
}
var tn = {},
  ye = ln(tn),
  _e = ln(!1),
  Pn = tn;
function hr(e, t) {
  var n = e.type.contextTypes;
  if (!n) return tn;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
    return r.__reactInternalMemoizedMaskedChildContext;
  var o = {},
    i;
  for (i in n) o[i] = t[i];
  return (
    r &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = t),
      (e.__reactInternalMemoizedMaskedChildContext = o)),
    o
  );
}
function Oe(e) {
  return (e = e.childContextTypes), e != null;
}
function ki() {
  G(_e), G(ye);
}
function ec(e, t, n) {
  if (ye.current !== tn) throw Error(O(168));
  Q(ye, t), Q(_e, n);
}
function Sd(e, t, n) {
  var r = e.stateNode;
  if (((t = t.childContextTypes), typeof r.getChildContext != "function"))
    return n;
  r = r.getChildContext();
  for (var o in r) if (!(o in t)) throw Error(O(108, sm(e) || "Unknown", o));
  return Z({}, n, r);
}
function Pi(e) {
  return (
    (e =
      ((e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext) || tn),
    (Pn = ye.current),
    Q(ye, e),
    Q(_e, _e.current),
    !0
  );
}
function tc(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(O(169));
  n
    ? ((e = Sd(e, t, Pn)),
      (r.__reactInternalMemoizedMergedChildContext = e),
      G(_e),
      G(ye),
      Q(ye, e))
    : G(_e),
    Q(_e, n);
}
var Et = null,
  bi = !1,
  zs = !1;
function Ed(e) {
  Et === null ? (Et = [e]) : Et.push(e);
}
function Cv(e) {
  (bi = !0), Ed(e);
}
function un() {
  if (!zs && Et !== null) {
    zs = !0;
    var e = 0,
      t = H;
    try {
      var n = Et;
      for (H = 1; e < n.length; e++) {
        var r = n[e];
        do r = r(!0);
        while (r !== null);
      }
      (Et = null), (bi = !1);
    } catch (o) {
      throw (Et !== null && (Et = Et.slice(e + 1)), Kf(pu, un), o);
    } finally {
      (H = t), (zs = !1);
    }
  }
  return null;
}
var Kn = [],
  Gn = 0,
  Ni = null,
  _i = 0,
  Be = [],
  Ve = 0,
  Nn = null,
  Ct = 1,
  kt = "";
function hn(e, t) {
  (Kn[Gn++] = _i), (Kn[Gn++] = Ni), (Ni = e), (_i = t);
}
function xd(e, t, n) {
  (Be[Ve++] = Ct), (Be[Ve++] = kt), (Be[Ve++] = Nn), (Nn = e);
  var r = Ct;
  e = kt;
  var o = 32 - tt(r) - 1;
  (r &= ~(1 << o)), (n += 1);
  var i = 32 - tt(t) + o;
  if (30 < i) {
    var s = o - (o % 5);
    (i = (r & ((1 << s) - 1)).toString(32)),
      (r >>= s),
      (o -= s),
      (Ct = (1 << (32 - tt(t) + o)) | (n << o) | r),
      (kt = i + e);
  } else (Ct = (1 << i) | (n << o) | r), (kt = e);
}
function xu(e) {
  e.return !== null && (hn(e, 1), xd(e, 1, 0));
}
function Cu(e) {
  for (; e === Ni; )
    (Ni = Kn[--Gn]), (Kn[Gn] = null), (_i = Kn[--Gn]), (Kn[Gn] = null);
  for (; e === Nn; )
    (Nn = Be[--Ve]),
      (Be[Ve] = null),
      (kt = Be[--Ve]),
      (Be[Ve] = null),
      (Ct = Be[--Ve]),
      (Be[Ve] = null);
}
var Ie = null,
  De = null,
  Y = !1,
  et = null;
function Cd(e, t) {
  var n = We(5, null, null, 0);
  (n.elementType = "DELETED"),
    (n.stateNode = t),
    (n.return = e),
    (t = e.deletions),
    t === null ? ((e.deletions = [n]), (e.flags |= 16)) : t.push(n);
}
function nc(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return (
        (t =
          t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase()
            ? null
            : t),
        t !== null
          ? ((e.stateNode = t), (Ie = e), (De = Xt(t.firstChild)), !0)
          : !1
      );
    case 6:
      return (
        (t = e.pendingProps === "" || t.nodeType !== 3 ? null : t),
        t !== null ? ((e.stateNode = t), (Ie = e), (De = null), !0) : !1
      );
    case 13:
      return (
        (t = t.nodeType !== 8 ? null : t),
        t !== null
          ? ((n = Nn !== null ? { id: Ct, overflow: kt } : null),
            (e.memoizedState = {
              dehydrated: t,
              treeContext: n,
              retryLane: 1073741824,
            }),
            (n = We(18, null, null, 0)),
            (n.stateNode = t),
            (n.return = e),
            (e.child = n),
            (Ie = e),
            (De = null),
            !0)
          : !1
      );
    default:
      return !1;
  }
}
function _l(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function Ol(e) {
  if (Y) {
    var t = De;
    if (t) {
      var n = t;
      if (!nc(e, t)) {
        if (_l(e)) throw Error(O(418));
        t = Xt(n.nextSibling);
        var r = Ie;
        t && nc(e, t)
          ? Cd(r, n)
          : ((e.flags = (e.flags & -4097) | 2), (Y = !1), (Ie = e));
      }
    } else {
      if (_l(e)) throw Error(O(418));
      (e.flags = (e.flags & -4097) | 2), (Y = !1), (Ie = e);
    }
  }
}
function rc(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; )
    e = e.return;
  Ie = e;
}
function Ko(e) {
  if (e !== Ie) return !1;
  if (!Y) return rc(e), (Y = !0), !1;
  var t;
  if (
    ((t = e.tag !== 3) &&
      !(t = e.tag !== 5) &&
      ((t = e.type),
      (t = t !== "head" && t !== "body" && !Cl(e.type, e.memoizedProps))),
    t && (t = De))
  ) {
    if (_l(e)) throw (kd(), Error(O(418)));
    for (; t; ) Cd(e, t), (t = Xt(t.nextSibling));
  }
  if ((rc(e), e.tag === 13)) {
    if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
      throw Error(O(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              De = Xt(e.nextSibling);
              break e;
            }
            t--;
          } else (n !== "$" && n !== "$!" && n !== "$?") || t++;
        }
        e = e.nextSibling;
      }
      De = null;
    }
  } else De = Ie ? Xt(e.stateNode.nextSibling) : null;
  return !0;
}
function kd() {
  for (var e = De; e; ) e = Xt(e.nextSibling);
}
function mr() {
  (De = Ie = null), (Y = !1);
}
function ku(e) {
  et === null ? (et = [e]) : et.push(e);
}
var kv = Lt.ReactCurrentBatchConfig;
function Fr(e, t, n) {
  if (
    ((e = n.ref), e !== null && typeof e != "function" && typeof e != "object")
  ) {
    if (n._owner) {
      if (((n = n._owner), n)) {
        if (n.tag !== 1) throw Error(O(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(O(147, e));
      var o = r,
        i = "" + e;
      return t !== null &&
        t.ref !== null &&
        typeof t.ref == "function" &&
        t.ref._stringRef === i
        ? t.ref
        : ((t = function (s) {
            var l = o.refs;
            s === null ? delete l[i] : (l[i] = s);
          }),
          (t._stringRef = i),
          t);
    }
    if (typeof e != "string") throw Error(O(284));
    if (!n._owner) throw Error(O(290, e));
  }
  return e;
}
function Go(e, t) {
  throw (
    ((e = Object.prototype.toString.call(t)),
    Error(
      O(
        31,
        e === "[object Object]"
          ? "object with keys {" + Object.keys(t).join(", ") + "}"
          : e
      )
    ))
  );
}
function oc(e) {
  var t = e._init;
  return t(e._payload);
}
function Pd(e) {
  function t(m, c) {
    if (e) {
      var d = m.deletions;
      d === null ? ((m.deletions = [c]), (m.flags |= 16)) : d.push(c);
    }
  }
  function n(m, c) {
    if (!e) return null;
    for (; c !== null; ) t(m, c), (c = c.sibling);
    return null;
  }
  function r(m, c) {
    for (m = new Map(); c !== null; )
      c.key !== null ? m.set(c.key, c) : m.set(c.index, c), (c = c.sibling);
    return m;
  }
  function o(m, c) {
    return (m = bt(m, c)), (m.index = 0), (m.sibling = null), m;
  }
  function i(m, c, d) {
    return (
      (m.index = d),
      e
        ? ((d = m.alternate),
          d !== null
            ? ((d = d.index), d < c ? ((m.flags |= 2), c) : d)
            : ((m.flags |= 2), c))
        : ((m.flags |= 1048576), c)
    );
  }
  function s(m) {
    return e && m.alternate === null && (m.flags |= 2), m;
  }
  function l(m, c, d, v) {
    return c === null || c.tag !== 6
      ? ((c = Hs(d, m.mode, v)), (c.return = m), c)
      : ((c = o(c, d)), (c.return = m), c);
  }
  function u(m, c, d, v) {
    var E = d.type;
    return E === Un
      ? f(m, c, d.props.children, v, d.key)
      : c !== null &&
        (c.elementType === E ||
          (typeof E == "object" &&
            E !== null &&
            E.$$typeof === It &&
            oc(E) === c.type))
      ? ((v = o(c, d.props)), (v.ref = Fr(m, c, d)), (v.return = m), v)
      : ((v = pi(d.type, d.key, d.props, null, m.mode, v)),
        (v.ref = Fr(m, c, d)),
        (v.return = m),
        v);
  }
  function a(m, c, d, v) {
    return c === null ||
      c.tag !== 4 ||
      c.stateNode.containerInfo !== d.containerInfo ||
      c.stateNode.implementation !== d.implementation
      ? ((c = Ws(d, m.mode, v)), (c.return = m), c)
      : ((c = o(c, d.children || [])), (c.return = m), c);
  }
  function f(m, c, d, v, E) {
    return c === null || c.tag !== 7
      ? ((c = kn(d, m.mode, v, E)), (c.return = m), c)
      : ((c = o(c, d)), (c.return = m), c);
  }
  function p(m, c, d) {
    if ((typeof c == "string" && c !== "") || typeof c == "number")
      return (c = Hs("" + c, m.mode, d)), (c.return = m), c;
    if (typeof c == "object" && c !== null) {
      switch (c.$$typeof) {
        case zo:
          return (
            (d = pi(c.type, c.key, c.props, null, m.mode, d)),
            (d.ref = Fr(m, null, c)),
            (d.return = m),
            d
          );
        case $n:
          return (c = Ws(c, m.mode, d)), (c.return = m), c;
        case It:
          var v = c._init;
          return p(m, v(c._payload), d);
      }
      if (Hr(c) || Lr(c))
        return (c = kn(c, m.mode, d, null)), (c.return = m), c;
      Go(m, c);
    }
    return null;
  }
  function h(m, c, d, v) {
    var E = c !== null ? c.key : null;
    if ((typeof d == "string" && d !== "") || typeof d == "number")
      return E !== null ? null : l(m, c, "" + d, v);
    if (typeof d == "object" && d !== null) {
      switch (d.$$typeof) {
        case zo:
          return d.key === E ? u(m, c, d, v) : null;
        case $n:
          return d.key === E ? a(m, c, d, v) : null;
        case It:
          return (E = d._init), h(m, c, E(d._payload), v);
      }
      if (Hr(d) || Lr(d)) return E !== null ? null : f(m, c, d, v, null);
      Go(m, d);
    }
    return null;
  }
  function y(m, c, d, v, E) {
    if ((typeof v == "string" && v !== "") || typeof v == "number")
      return (m = m.get(d) || null), l(c, m, "" + v, E);
    if (typeof v == "object" && v !== null) {
      switch (v.$$typeof) {
        case zo:
          return (m = m.get(v.key === null ? d : v.key) || null), u(c, m, v, E);
        case $n:
          return (m = m.get(v.key === null ? d : v.key) || null), a(c, m, v, E);
        case It:
          var x = v._init;
          return y(m, c, d, x(v._payload), E);
      }
      if (Hr(v) || Lr(v)) return (m = m.get(d) || null), f(c, m, v, E, null);
      Go(c, v);
    }
    return null;
  }
  function w(m, c, d, v) {
    for (
      var E = null, x = null, C = c, k = (c = 0), T = null;
      C !== null && k < d.length;
      k++
    ) {
      C.index > k ? ((T = C), (C = null)) : (T = C.sibling);
      var R = h(m, C, d[k], v);
      if (R === null) {
        C === null && (C = T);
        break;
      }
      e && C && R.alternate === null && t(m, C),
        (c = i(R, c, k)),
        x === null ? (E = R) : (x.sibling = R),
        (x = R),
        (C = T);
    }
    if (k === d.length) return n(m, C), Y && hn(m, k), E;
    if (C === null) {
      for (; k < d.length; k++)
        (C = p(m, d[k], v)),
          C !== null &&
            ((c = i(C, c, k)), x === null ? (E = C) : (x.sibling = C), (x = C));
      return Y && hn(m, k), E;
    }
    for (C = r(m, C); k < d.length; k++)
      (T = y(C, m, k, d[k], v)),
        T !== null &&
          (e && T.alternate !== null && C.delete(T.key === null ? k : T.key),
          (c = i(T, c, k)),
          x === null ? (E = T) : (x.sibling = T),
          (x = T));
    return (
      e &&
        C.forEach(function (I) {
          return t(m, I);
        }),
      Y && hn(m, k),
      E
    );
  }
  function S(m, c, d, v) {
    var E = Lr(d);
    if (typeof E != "function") throw Error(O(150));
    if (((d = E.call(d)), d == null)) throw Error(O(151));
    for (
      var x = (E = null), C = c, k = (c = 0), T = null, R = d.next();
      C !== null && !R.done;
      k++, R = d.next()
    ) {
      C.index > k ? ((T = C), (C = null)) : (T = C.sibling);
      var I = h(m, C, R.value, v);
      if (I === null) {
        C === null && (C = T);
        break;
      }
      e && C && I.alternate === null && t(m, C),
        (c = i(I, c, k)),
        x === null ? (E = I) : (x.sibling = I),
        (x = I),
        (C = T);
    }
    if (R.done) return n(m, C), Y && hn(m, k), E;
    if (C === null) {
      for (; !R.done; k++, R = d.next())
        (R = p(m, R.value, v)),
          R !== null &&
            ((c = i(R, c, k)), x === null ? (E = R) : (x.sibling = R), (x = R));
      return Y && hn(m, k), E;
    }
    for (C = r(m, C); !R.done; k++, R = d.next())
      (R = y(C, m, k, R.value, v)),
        R !== null &&
          (e && R.alternate !== null && C.delete(R.key === null ? k : R.key),
          (c = i(R, c, k)),
          x === null ? (E = R) : (x.sibling = R),
          (x = R));
    return (
      e &&
        C.forEach(function (D) {
          return t(m, D);
        }),
      Y && hn(m, k),
      E
    );
  }
  function P(m, c, d, v) {
    if (
      (typeof d == "object" &&
        d !== null &&
        d.type === Un &&
        d.key === null &&
        (d = d.props.children),
      typeof d == "object" && d !== null)
    ) {
      switch (d.$$typeof) {
        case zo:
          e: {
            for (var E = d.key, x = c; x !== null; ) {
              if (x.key === E) {
                if (((E = d.type), E === Un)) {
                  if (x.tag === 7) {
                    n(m, x.sibling),
                      (c = o(x, d.props.children)),
                      (c.return = m),
                      (m = c);
                    break e;
                  }
                } else if (
                  x.elementType === E ||
                  (typeof E == "object" &&
                    E !== null &&
                    E.$$typeof === It &&
                    oc(E) === x.type)
                ) {
                  n(m, x.sibling),
                    (c = o(x, d.props)),
                    (c.ref = Fr(m, x, d)),
                    (c.return = m),
                    (m = c);
                  break e;
                }
                n(m, x);
                break;
              } else t(m, x);
              x = x.sibling;
            }
            d.type === Un
              ? ((c = kn(d.props.children, m.mode, v, d.key)),
                (c.return = m),
                (m = c))
              : ((v = pi(d.type, d.key, d.props, null, m.mode, v)),
                (v.ref = Fr(m, c, d)),
                (v.return = m),
                (m = v));
          }
          return s(m);
        case $n:
          e: {
            for (x = d.key; c !== null; ) {
              if (c.key === x)
                if (
                  c.tag === 4 &&
                  c.stateNode.containerInfo === d.containerInfo &&
                  c.stateNode.implementation === d.implementation
                ) {
                  n(m, c.sibling),
                    (c = o(c, d.children || [])),
                    (c.return = m),
                    (m = c);
                  break e;
                } else {
                  n(m, c);
                  break;
                }
              else t(m, c);
              c = c.sibling;
            }
            (c = Ws(d, m.mode, v)), (c.return = m), (m = c);
          }
          return s(m);
        case It:
          return (x = d._init), P(m, c, x(d._payload), v);
      }
      if (Hr(d)) return w(m, c, d, v);
      if (Lr(d)) return S(m, c, d, v);
      Go(m, d);
    }
    return (typeof d == "string" && d !== "") || typeof d == "number"
      ? ((d = "" + d),
        c !== null && c.tag === 6
          ? (n(m, c.sibling), (c = o(c, d)), (c.return = m), (m = c))
          : (n(m, c), (c = Hs(d, m.mode, v)), (c.return = m), (m = c)),
        s(m))
      : n(m, c);
  }
  return P;
}
var vr = Pd(!0),
  Nd = Pd(!1),
  Oi = ln(null),
  Ri = null,
  Yn = null,
  Pu = null;
function Nu() {
  Pu = Yn = Ri = null;
}
function _u(e) {
  var t = Oi.current;
  G(Oi), (e._currentValue = t);
}
function Rl(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if (
      ((e.childLanes & t) !== t
        ? ((e.childLanes |= t), r !== null && (r.childLanes |= t))
        : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
      e === n)
    )
      break;
    e = e.return;
  }
}
function tr(e, t) {
  (Ri = e),
    (Pu = Yn = null),
    (e = e.dependencies),
    e !== null &&
      e.firstContext !== null &&
      (e.lanes & t && (Ne = !0), (e.firstContext = null));
}
function Ge(e) {
  var t = e._currentValue;
  if (Pu !== e)
    if (((e = { context: e, memoizedValue: t, next: null }), Yn === null)) {
      if (Ri === null) throw Error(O(308));
      (Yn = e), (Ri.dependencies = { lanes: 0, firstContext: e });
    } else Yn = Yn.next = e;
  return t;
}
var yn = null;
function Ou(e) {
  yn === null ? (yn = [e]) : yn.push(e);
}
function _d(e, t, n, r) {
  var o = t.interleaved;
  return (
    o === null ? ((n.next = n), Ou(t)) : ((n.next = o.next), (o.next = n)),
    (t.interleaved = n),
    Ot(e, r)
  );
}
function Ot(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; )
    (e.childLanes |= t),
      (n = e.alternate),
      n !== null && (n.childLanes |= t),
      (n = e),
      (e = e.return);
  return n.tag === 3 ? n.stateNode : null;
}
var zt = !1;
function Ru(e) {
  e.updateQueue = {
    baseState: e.memoizedState,
    firstBaseUpdate: null,
    lastBaseUpdate: null,
    shared: { pending: null, interleaved: null, lanes: 0 },
    effects: null,
  };
}
function Od(e, t) {
  (e = e.updateQueue),
    t.updateQueue === e &&
      (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects,
      });
}
function Pt(e, t) {
  return {
    eventTime: e,
    lane: t,
    tag: 0,
    payload: null,
    callback: null,
    next: null,
  };
}
function qt(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (((r = r.shared), B & 2)) {
    var o = r.pending;
    return (
      o === null ? (t.next = t) : ((t.next = o.next), (o.next = t)),
      (r.pending = t),
      Ot(e, n)
    );
  }
  return (
    (o = r.interleaved),
    o === null ? ((t.next = t), Ou(r)) : ((t.next = o.next), (o.next = t)),
    (r.interleaved = t),
    Ot(e, n)
  );
}
function li(e, t, n) {
  if (
    ((t = t.updateQueue), t !== null && ((t = t.shared), (n & 4194240) !== 0))
  ) {
    var r = t.lanes;
    (r &= e.pendingLanes), (n |= r), (t.lanes = n), hu(e, n);
  }
}
function ic(e, t) {
  var n = e.updateQueue,
    r = e.alternate;
  if (r !== null && ((r = r.updateQueue), n === r)) {
    var o = null,
      i = null;
    if (((n = n.firstBaseUpdate), n !== null)) {
      do {
        var s = {
          eventTime: n.eventTime,
          lane: n.lane,
          tag: n.tag,
          payload: n.payload,
          callback: n.callback,
          next: null,
        };
        i === null ? (o = i = s) : (i = i.next = s), (n = n.next);
      } while (n !== null);
      i === null ? (o = i = t) : (i = i.next = t);
    } else o = i = t;
    (n = {
      baseState: r.baseState,
      firstBaseUpdate: o,
      lastBaseUpdate: i,
      shared: r.shared,
      effects: r.effects,
    }),
      (e.updateQueue = n);
    return;
  }
  (e = n.lastBaseUpdate),
    e === null ? (n.firstBaseUpdate = t) : (e.next = t),
    (n.lastBaseUpdate = t);
}
function Ti(e, t, n, r) {
  var o = e.updateQueue;
  zt = !1;
  var i = o.firstBaseUpdate,
    s = o.lastBaseUpdate,
    l = o.shared.pending;
  if (l !== null) {
    o.shared.pending = null;
    var u = l,
      a = u.next;
    (u.next = null), s === null ? (i = a) : (s.next = a), (s = u);
    var f = e.alternate;
    f !== null &&
      ((f = f.updateQueue),
      (l = f.lastBaseUpdate),
      l !== s &&
        (l === null ? (f.firstBaseUpdate = a) : (l.next = a),
        (f.lastBaseUpdate = u)));
  }
  if (i !== null) {
    var p = o.baseState;
    (s = 0), (f = a = u = null), (l = i);
    do {
      var h = l.lane,
        y = l.eventTime;
      if ((r & h) === h) {
        f !== null &&
          (f = f.next =
            {
              eventTime: y,
              lane: 0,
              tag: l.tag,
              payload: l.payload,
              callback: l.callback,
              next: null,
            });
        e: {
          var w = e,
            S = l;
          switch (((h = t), (y = n), S.tag)) {
            case 1:
              if (((w = S.payload), typeof w == "function")) {
                p = w.call(y, p, h);
                break e;
              }
              p = w;
              break e;
            case 3:
              w.flags = (w.flags & -65537) | 128;
            case 0:
              if (
                ((w = S.payload),
                (h = typeof w == "function" ? w.call(y, p, h) : w),
                h == null)
              )
                break e;
              p = Z({}, p, h);
              break e;
            case 2:
              zt = !0;
          }
        }
        l.callback !== null &&
          l.lane !== 0 &&
          ((e.flags |= 64),
          (h = o.effects),
          h === null ? (o.effects = [l]) : h.push(l));
      } else
        (y = {
          eventTime: y,
          lane: h,
          tag: l.tag,
          payload: l.payload,
          callback: l.callback,
          next: null,
        }),
          f === null ? ((a = f = y), (u = p)) : (f = f.next = y),
          (s |= h);
      if (((l = l.next), l === null)) {
        if (((l = o.shared.pending), l === null)) break;
        (h = l),
          (l = h.next),
          (h.next = null),
          (o.lastBaseUpdate = h),
          (o.shared.pending = null);
      }
    } while (!0);
    if (
      (f === null && (u = p),
      (o.baseState = u),
      (o.firstBaseUpdate = a),
      (o.lastBaseUpdate = f),
      (t = o.shared.interleaved),
      t !== null)
    ) {
      o = t;
      do (s |= o.lane), (o = o.next);
      while (o !== t);
    } else i === null && (o.shared.lanes = 0);
    (On |= s), (e.lanes = s), (e.memoizedState = p);
  }
}
function sc(e, t, n) {
  if (((e = t.effects), (t.effects = null), e !== null))
    for (t = 0; t < e.length; t++) {
      var r = e[t],
        o = r.callback;
      if (o !== null) {
        if (((r.callback = null), (r = n), typeof o != "function"))
          throw Error(O(191, o));
        o.call(r);
      }
    }
}
var Ao = {},
  pt = ln(Ao),
  ho = ln(Ao),
  mo = ln(Ao);
function gn(e) {
  if (e === Ao) throw Error(O(174));
  return e;
}
function Tu(e, t) {
  switch ((Q(mo, t), Q(ho, e), Q(pt, Ao), (e = t.nodeType), e)) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : al(null, "");
      break;
    default:
      (e = e === 8 ? t.parentNode : t),
        (t = e.namespaceURI || null),
        (e = e.tagName),
        (t = al(t, e));
  }
  G(pt), Q(pt, t);
}
function yr() {
  G(pt), G(ho), G(mo);
}
function Rd(e) {
  gn(mo.current);
  var t = gn(pt.current),
    n = al(t, e.type);
  t !== n && (Q(ho, e), Q(pt, n));
}
function Au(e) {
  ho.current === e && (G(pt), G(ho));
}
var q = ln(0);
function Ai(e) {
  for (var t = e; t !== null; ) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if (
        n !== null &&
        ((n = n.dehydrated), n === null || n.data === "$?" || n.data === "$!")
      )
        return t;
    } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
      if (t.flags & 128) return t;
    } else if (t.child !== null) {
      (t.child.return = t), (t = t.child);
      continue;
    }
    if (t === e) break;
    for (; t.sibling === null; ) {
      if (t.return === null || t.return === e) return null;
      t = t.return;
    }
    (t.sibling.return = t.return), (t = t.sibling);
  }
  return null;
}
var Fs = [];
function Lu() {
  for (var e = 0; e < Fs.length; e++)
    Fs[e]._workInProgressVersionPrimary = null;
  Fs.length = 0;
}
var ui = Lt.ReactCurrentDispatcher,
  js = Lt.ReactCurrentBatchConfig,
  _n = 0,
  J = null,
  ie = null,
  le = null,
  Li = !1,
  Jr = !1,
  vo = 0,
  Pv = 0;
function pe() {
  throw Error(O(321));
}
function Mu(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++)
    if (!rt(e[n], t[n])) return !1;
  return !0;
}
function Du(e, t, n, r, o, i) {
  if (
    ((_n = i),
    (J = t),
    (t.memoizedState = null),
    (t.updateQueue = null),
    (t.lanes = 0),
    (ui.current = e === null || e.memoizedState === null ? Rv : Tv),
    (e = n(r, o)),
    Jr)
  ) {
    i = 0;
    do {
      if (((Jr = !1), (vo = 0), 25 <= i)) throw Error(O(301));
      (i += 1),
        (le = ie = null),
        (t.updateQueue = null),
        (ui.current = Av),
        (e = n(r, o));
    } while (Jr);
  }
  if (
    ((ui.current = Mi),
    (t = ie !== null && ie.next !== null),
    (_n = 0),
    (le = ie = J = null),
    (Li = !1),
    t)
  )
    throw Error(O(300));
  return e;
}
function Iu() {
  var e = vo !== 0;
  return (vo = 0), e;
}
function lt() {
  var e = {
    memoizedState: null,
    baseState: null,
    baseQueue: null,
    queue: null,
    next: null,
  };
  return le === null ? (J.memoizedState = le = e) : (le = le.next = e), le;
}
function Ye() {
  if (ie === null) {
    var e = J.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = ie.next;
  var t = le === null ? J.memoizedState : le.next;
  if (t !== null) (le = t), (ie = e);
  else {
    if (e === null) throw Error(O(310));
    (ie = e),
      (e = {
        memoizedState: ie.memoizedState,
        baseState: ie.baseState,
        baseQueue: ie.baseQueue,
        queue: ie.queue,
        next: null,
      }),
      le === null ? (J.memoizedState = le = e) : (le = le.next = e);
  }
  return le;
}
function yo(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function $s(e) {
  var t = Ye(),
    n = t.queue;
  if (n === null) throw Error(O(311));
  n.lastRenderedReducer = e;
  var r = ie,
    o = r.baseQueue,
    i = n.pending;
  if (i !== null) {
    if (o !== null) {
      var s = o.next;
      (o.next = i.next), (i.next = s);
    }
    (r.baseQueue = o = i), (n.pending = null);
  }
  if (o !== null) {
    (i = o.next), (r = r.baseState);
    var l = (s = null),
      u = null,
      a = i;
    do {
      var f = a.lane;
      if ((_n & f) === f)
        u !== null &&
          (u = u.next =
            {
              lane: 0,
              action: a.action,
              hasEagerState: a.hasEagerState,
              eagerState: a.eagerState,
              next: null,
            }),
          (r = a.hasEagerState ? a.eagerState : e(r, a.action));
      else {
        var p = {
          lane: f,
          action: a.action,
          hasEagerState: a.hasEagerState,
          eagerState: a.eagerState,
          next: null,
        };
        u === null ? ((l = u = p), (s = r)) : (u = u.next = p),
          (J.lanes |= f),
          (On |= f);
      }
      a = a.next;
    } while (a !== null && a !== i);
    u === null ? (s = r) : (u.next = l),
      rt(r, t.memoizedState) || (Ne = !0),
      (t.memoizedState = r),
      (t.baseState = s),
      (t.baseQueue = u),
      (n.lastRenderedState = r);
  }
  if (((e = n.interleaved), e !== null)) {
    o = e;
    do (i = o.lane), (J.lanes |= i), (On |= i), (o = o.next);
    while (o !== e);
  } else o === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function Us(e) {
  var t = Ye(),
    n = t.queue;
  if (n === null) throw Error(O(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch,
    o = n.pending,
    i = t.memoizedState;
  if (o !== null) {
    n.pending = null;
    var s = (o = o.next);
    do (i = e(i, s.action)), (s = s.next);
    while (s !== o);
    rt(i, t.memoizedState) || (Ne = !0),
      (t.memoizedState = i),
      t.baseQueue === null && (t.baseState = i),
      (n.lastRenderedState = i);
  }
  return [i, r];
}
function Td() {}
function Ad(e, t) {
  var n = J,
    r = Ye(),
    o = t(),
    i = !rt(r.memoizedState, o);
  if (
    (i && ((r.memoizedState = o), (Ne = !0)),
    (r = r.queue),
    zu(Dd.bind(null, n, r, e), [e]),
    r.getSnapshot !== t || i || (le !== null && le.memoizedState.tag & 1))
  ) {
    if (
      ((n.flags |= 2048),
      go(9, Md.bind(null, n, r, o, t), void 0, null),
      ue === null)
    )
      throw Error(O(349));
    _n & 30 || Ld(n, t, o);
  }
  return o;
}
function Ld(e, t, n) {
  (e.flags |= 16384),
    (e = { getSnapshot: t, value: n }),
    (t = J.updateQueue),
    t === null
      ? ((t = { lastEffect: null, stores: null }),
        (J.updateQueue = t),
        (t.stores = [e]))
      : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e));
}
function Md(e, t, n, r) {
  (t.value = n), (t.getSnapshot = r), Id(t) && zd(e);
}
function Dd(e, t, n) {
  return n(function () {
    Id(t) && zd(e);
  });
}
function Id(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !rt(e, n);
  } catch {
    return !0;
  }
}
function zd(e) {
  var t = Ot(e, 1);
  t !== null && nt(t, e, 1, -1);
}
function lc(e) {
  var t = lt();
  return (
    typeof e == "function" && (e = e()),
    (t.memoizedState = t.baseState = e),
    (e = {
      pending: null,
      interleaved: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: yo,
      lastRenderedState: e,
    }),
    (t.queue = e),
    (e = e.dispatch = Ov.bind(null, J, e)),
    [t.memoizedState, e]
  );
}
function go(e, t, n, r) {
  return (
    (e = { tag: e, create: t, destroy: n, deps: r, next: null }),
    (t = J.updateQueue),
    t === null
      ? ((t = { lastEffect: null, stores: null }),
        (J.updateQueue = t),
        (t.lastEffect = e.next = e))
      : ((n = t.lastEffect),
        n === null
          ? (t.lastEffect = e.next = e)
          : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e))),
    e
  );
}
function Fd() {
  return Ye().memoizedState;
}
function ai(e, t, n, r) {
  var o = lt();
  (J.flags |= e),
    (o.memoizedState = go(1 | t, n, void 0, r === void 0 ? null : r));
}
function es(e, t, n, r) {
  var o = Ye();
  r = r === void 0 ? null : r;
  var i = void 0;
  if (ie !== null) {
    var s = ie.memoizedState;
    if (((i = s.destroy), r !== null && Mu(r, s.deps))) {
      o.memoizedState = go(t, n, i, r);
      return;
    }
  }
  (J.flags |= e), (o.memoizedState = go(1 | t, n, i, r));
}
function uc(e, t) {
  return ai(8390656, 8, e, t);
}
function zu(e, t) {
  return es(2048, 8, e, t);
}
function jd(e, t) {
  return es(4, 2, e, t);
}
function $d(e, t) {
  return es(4, 4, e, t);
}
function Ud(e, t) {
  if (typeof t == "function")
    return (
      (e = e()),
      t(e),
      function () {
        t(null);
      }
    );
  if (t != null)
    return (
      (e = e()),
      (t.current = e),
      function () {
        t.current = null;
      }
    );
}
function Bd(e, t, n) {
  return (
    (n = n != null ? n.concat([e]) : null), es(4, 4, Ud.bind(null, t, e), n)
  );
}
function Fu() {}
function Vd(e, t) {
  var n = Ye();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Mu(t, r[1])
    ? r[0]
    : ((n.memoizedState = [e, t]), e);
}
function Hd(e, t) {
  var n = Ye();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Mu(t, r[1])
    ? r[0]
    : ((e = e()), (n.memoizedState = [e, t]), e);
}
function Wd(e, t, n) {
  return _n & 21
    ? (rt(n, t) || ((n = Xf()), (J.lanes |= n), (On |= n), (e.baseState = !0)),
      t)
    : (e.baseState && ((e.baseState = !1), (Ne = !0)), (e.memoizedState = n));
}
function Nv(e, t) {
  var n = H;
  (H = n !== 0 && 4 > n ? n : 4), e(!0);
  var r = js.transition;
  js.transition = {};
  try {
    e(!1), t();
  } finally {
    (H = n), (js.transition = r);
  }
}
function Qd() {
  return Ye().memoizedState;
}
function _v(e, t, n) {
  var r = Zt(e);
  if (
    ((n = {
      lane: r,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
    Kd(e))
  )
    Gd(t, n);
  else if (((n = _d(e, t, n, r)), n !== null)) {
    var o = Ee();
    nt(n, e, r, o), Yd(n, t, r);
  }
}
function Ov(e, t, n) {
  var r = Zt(e),
    o = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (Kd(e)) Gd(t, o);
  else {
    var i = e.alternate;
    if (
      e.lanes === 0 &&
      (i === null || i.lanes === 0) &&
      ((i = t.lastRenderedReducer), i !== null)
    )
      try {
        var s = t.lastRenderedState,
          l = i(s, n);
        if (((o.hasEagerState = !0), (o.eagerState = l), rt(l, s))) {
          var u = t.interleaved;
          u === null
            ? ((o.next = o), Ou(t))
            : ((o.next = u.next), (u.next = o)),
            (t.interleaved = o);
          return;
        }
      } catch {
      } finally {
      }
    (n = _d(e, t, o, r)),
      n !== null && ((o = Ee()), nt(n, e, r, o), Yd(n, t, r));
  }
}
function Kd(e) {
  var t = e.alternate;
  return e === J || (t !== null && t === J);
}
function Gd(e, t) {
  Jr = Li = !0;
  var n = e.pending;
  n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
    (e.pending = t);
}
function Yd(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    (r &= e.pendingLanes), (n |= r), (t.lanes = n), hu(e, n);
  }
}
var Mi = {
    readContext: Ge,
    useCallback: pe,
    useContext: pe,
    useEffect: pe,
    useImperativeHandle: pe,
    useInsertionEffect: pe,
    useLayoutEffect: pe,
    useMemo: pe,
    useReducer: pe,
    useRef: pe,
    useState: pe,
    useDebugValue: pe,
    useDeferredValue: pe,
    useTransition: pe,
    useMutableSource: pe,
    useSyncExternalStore: pe,
    useId: pe,
    unstable_isNewReconciler: !1,
  },
  Rv = {
    readContext: Ge,
    useCallback: function (e, t) {
      return (lt().memoizedState = [e, t === void 0 ? null : t]), e;
    },
    useContext: Ge,
    useEffect: uc,
    useImperativeHandle: function (e, t, n) {
      return (
        (n = n != null ? n.concat([e]) : null),
        ai(4194308, 4, Ud.bind(null, t, e), n)
      );
    },
    useLayoutEffect: function (e, t) {
      return ai(4194308, 4, e, t);
    },
    useInsertionEffect: function (e, t) {
      return ai(4, 2, e, t);
    },
    useMemo: function (e, t) {
      var n = lt();
      return (
        (t = t === void 0 ? null : t), (e = e()), (n.memoizedState = [e, t]), e
      );
    },
    useReducer: function (e, t, n) {
      var r = lt();
      return (
        (t = n !== void 0 ? n(t) : t),
        (r.memoizedState = r.baseState = t),
        (e = {
          pending: null,
          interleaved: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: e,
          lastRenderedState: t,
        }),
        (r.queue = e),
        (e = e.dispatch = _v.bind(null, J, e)),
        [r.memoizedState, e]
      );
    },
    useRef: function (e) {
      var t = lt();
      return (e = { current: e }), (t.memoizedState = e);
    },
    useState: lc,
    useDebugValue: Fu,
    useDeferredValue: function (e) {
      return (lt().memoizedState = e);
    },
    useTransition: function () {
      var e = lc(!1),
        t = e[0];
      return (e = Nv.bind(null, e[1])), (lt().memoizedState = e), [t, e];
    },
    useMutableSource: function () {},
    useSyncExternalStore: function (e, t, n) {
      var r = J,
        o = lt();
      if (Y) {
        if (n === void 0) throw Error(O(407));
        n = n();
      } else {
        if (((n = t()), ue === null)) throw Error(O(349));
        _n & 30 || Ld(r, t, n);
      }
      o.memoizedState = n;
      var i = { value: n, getSnapshot: t };
      return (
        (o.queue = i),
        uc(Dd.bind(null, r, i, e), [e]),
        (r.flags |= 2048),
        go(9, Md.bind(null, r, i, n, t), void 0, null),
        n
      );
    },
    useId: function () {
      var e = lt(),
        t = ue.identifierPrefix;
      if (Y) {
        var n = kt,
          r = Ct;
        (n = (r & ~(1 << (32 - tt(r) - 1))).toString(32) + n),
          (t = ":" + t + "R" + n),
          (n = vo++),
          0 < n && (t += "H" + n.toString(32)),
          (t += ":");
      } else (n = Pv++), (t = ":" + t + "r" + n.toString(32) + ":");
      return (e.memoizedState = t);
    },
    unstable_isNewReconciler: !1,
  },
  Tv = {
    readContext: Ge,
    useCallback: Vd,
    useContext: Ge,
    useEffect: zu,
    useImperativeHandle: Bd,
    useInsertionEffect: jd,
    useLayoutEffect: $d,
    useMemo: Hd,
    useReducer: $s,
    useRef: Fd,
    useState: function () {
      return $s(yo);
    },
    useDebugValue: Fu,
    useDeferredValue: function (e) {
      var t = Ye();
      return Wd(t, ie.memoizedState, e);
    },
    useTransition: function () {
      var e = $s(yo)[0],
        t = Ye().memoizedState;
      return [e, t];
    },
    useMutableSource: Td,
    useSyncExternalStore: Ad,
    useId: Qd,
    unstable_isNewReconciler: !1,
  },
  Av = {
    readContext: Ge,
    useCallback: Vd,
    useContext: Ge,
    useEffect: zu,
    useImperativeHandle: Bd,
    useInsertionEffect: jd,
    useLayoutEffect: $d,
    useMemo: Hd,
    useReducer: Us,
    useRef: Fd,
    useState: function () {
      return Us(yo);
    },
    useDebugValue: Fu,
    useDeferredValue: function (e) {
      var t = Ye();
      return ie === null ? (t.memoizedState = e) : Wd(t, ie.memoizedState, e);
    },
    useTransition: function () {
      var e = Us(yo)[0],
        t = Ye().memoizedState;
      return [e, t];
    },
    useMutableSource: Td,
    useSyncExternalStore: Ad,
    useId: Qd,
    unstable_isNewReconciler: !1,
  };
function qe(e, t) {
  if (e && e.defaultProps) {
    (t = Z({}, t)), (e = e.defaultProps);
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function Tl(e, t, n, r) {
  (t = e.memoizedState),
    (n = n(r, t)),
    (n = n == null ? t : Z({}, t, n)),
    (e.memoizedState = n),
    e.lanes === 0 && (e.updateQueue.baseState = n);
}
var ts = {
  isMounted: function (e) {
    return (e = e._reactInternals) ? Ln(e) === e : !1;
  },
  enqueueSetState: function (e, t, n) {
    e = e._reactInternals;
    var r = Ee(),
      o = Zt(e),
      i = Pt(r, o);
    (i.payload = t),
      n != null && (i.callback = n),
      (t = qt(e, i, o)),
      t !== null && (nt(t, e, o, r), li(t, e, o));
  },
  enqueueReplaceState: function (e, t, n) {
    e = e._reactInternals;
    var r = Ee(),
      o = Zt(e),
      i = Pt(r, o);
    (i.tag = 1),
      (i.payload = t),
      n != null && (i.callback = n),
      (t = qt(e, i, o)),
      t !== null && (nt(t, e, o, r), li(t, e, o));
  },
  enqueueForceUpdate: function (e, t) {
    e = e._reactInternals;
    var n = Ee(),
      r = Zt(e),
      o = Pt(n, r);
    (o.tag = 2),
      t != null && (o.callback = t),
      (t = qt(e, o, r)),
      t !== null && (nt(t, e, r, n), li(t, e, r));
  },
};
function ac(e, t, n, r, o, i, s) {
  return (
    (e = e.stateNode),
    typeof e.shouldComponentUpdate == "function"
      ? e.shouldComponentUpdate(r, i, s)
      : t.prototype && t.prototype.isPureReactComponent
      ? !ao(n, r) || !ao(o, i)
      : !0
  );
}
function Xd(e, t, n) {
  var r = !1,
    o = tn,
    i = t.contextType;
  return (
    typeof i == "object" && i !== null
      ? (i = Ge(i))
      : ((o = Oe(t) ? Pn : ye.current),
        (r = t.contextTypes),
        (i = (r = r != null) ? hr(e, o) : tn)),
    (t = new t(n, i)),
    (e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null),
    (t.updater = ts),
    (e.stateNode = t),
    (t._reactInternals = e),
    r &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = o),
      (e.__reactInternalMemoizedMaskedChildContext = i)),
    t
  );
}
function cc(e, t, n, r) {
  (e = t.state),
    typeof t.componentWillReceiveProps == "function" &&
      t.componentWillReceiveProps(n, r),
    typeof t.UNSAFE_componentWillReceiveProps == "function" &&
      t.UNSAFE_componentWillReceiveProps(n, r),
    t.state !== e && ts.enqueueReplaceState(t, t.state, null);
}
function Al(e, t, n, r) {
  var o = e.stateNode;
  (o.props = n), (o.state = e.memoizedState), (o.refs = {}), Ru(e);
  var i = t.contextType;
  typeof i == "object" && i !== null
    ? (o.context = Ge(i))
    : ((i = Oe(t) ? Pn : ye.current), (o.context = hr(e, i))),
    (o.state = e.memoizedState),
    (i = t.getDerivedStateFromProps),
    typeof i == "function" && (Tl(e, t, i, n), (o.state = e.memoizedState)),
    typeof t.getDerivedStateFromProps == "function" ||
      typeof o.getSnapshotBeforeUpdate == "function" ||
      (typeof o.UNSAFE_componentWillMount != "function" &&
        typeof o.componentWillMount != "function") ||
      ((t = o.state),
      typeof o.componentWillMount == "function" && o.componentWillMount(),
      typeof o.UNSAFE_componentWillMount == "function" &&
        o.UNSAFE_componentWillMount(),
      t !== o.state && ts.enqueueReplaceState(o, o.state, null),
      Ti(e, n, o, r),
      (o.state = e.memoizedState)),
    typeof o.componentDidMount == "function" && (e.flags |= 4194308);
}
function gr(e, t) {
  try {
    var n = "",
      r = t;
    do (n += im(r)), (r = r.return);
    while (r);
    var o = n;
  } catch (i) {
    o =
      `
Error generating stack: ` +
      i.message +
      `
` +
      i.stack;
  }
  return { value: e, source: t, stack: o, digest: null };
}
function Bs(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function Ll(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function () {
      throw n;
    });
  }
}
var Lv = typeof WeakMap == "function" ? WeakMap : Map;
function qd(e, t, n) {
  (n = Pt(-1, n)), (n.tag = 3), (n.payload = { element: null });
  var r = t.value;
  return (
    (n.callback = function () {
      Ii || ((Ii = !0), (Vl = r)), Ll(e, t);
    }),
    n
  );
}
function Jd(e, t, n) {
  (n = Pt(-1, n)), (n.tag = 3);
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var o = t.value;
    (n.payload = function () {
      return r(o);
    }),
      (n.callback = function () {
        Ll(e, t);
      });
  }
  var i = e.stateNode;
  return (
    i !== null &&
      typeof i.componentDidCatch == "function" &&
      (n.callback = function () {
        Ll(e, t),
          typeof r != "function" &&
            (Jt === null ? (Jt = new Set([this])) : Jt.add(this));
        var s = t.stack;
        this.componentDidCatch(t.value, {
          componentStack: s !== null ? s : "",
        });
      }),
    n
  );
}
function fc(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new Lv();
    var o = new Set();
    r.set(t, o);
  } else (o = r.get(t)), o === void 0 && ((o = new Set()), r.set(t, o));
  o.has(n) || (o.add(n), (e = Kv.bind(null, e, t, n)), t.then(e, e));
}
function dc(e) {
  do {
    var t;
    if (
      ((t = e.tag === 13) &&
        ((t = e.memoizedState), (t = t !== null ? t.dehydrated !== null : !0)),
      t)
    )
      return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function pc(e, t, n, r, o) {
  return e.mode & 1
    ? ((e.flags |= 65536), (e.lanes = o), e)
    : (e === t
        ? (e.flags |= 65536)
        : ((e.flags |= 128),
          (n.flags |= 131072),
          (n.flags &= -52805),
          n.tag === 1 &&
            (n.alternate === null
              ? (n.tag = 17)
              : ((t = Pt(-1, 1)), (t.tag = 2), qt(n, t, 1))),
          (n.lanes |= 1)),
      e);
}
var Mv = Lt.ReactCurrentOwner,
  Ne = !1;
function we(e, t, n, r) {
  t.child = e === null ? Nd(t, null, n, r) : vr(t, e.child, n, r);
}
function hc(e, t, n, r, o) {
  n = n.render;
  var i = t.ref;
  return (
    tr(t, o),
    (r = Du(e, t, n, r, i, o)),
    (n = Iu()),
    e !== null && !Ne
      ? ((t.updateQueue = e.updateQueue),
        (t.flags &= -2053),
        (e.lanes &= ~o),
        Rt(e, t, o))
      : (Y && n && xu(t), (t.flags |= 1), we(e, t, r, o), t.child)
  );
}
function mc(e, t, n, r, o) {
  if (e === null) {
    var i = n.type;
    return typeof i == "function" &&
      !Qu(i) &&
      i.defaultProps === void 0 &&
      n.compare === null &&
      n.defaultProps === void 0
      ? ((t.tag = 15), (t.type = i), Zd(e, t, i, r, o))
      : ((e = pi(n.type, null, r, t, t.mode, o)),
        (e.ref = t.ref),
        (e.return = t),
        (t.child = e));
  }
  if (((i = e.child), !(e.lanes & o))) {
    var s = i.memoizedProps;
    if (
      ((n = n.compare), (n = n !== null ? n : ao), n(s, r) && e.ref === t.ref)
    )
      return Rt(e, t, o);
  }
  return (
    (t.flags |= 1),
    (e = bt(i, r)),
    (e.ref = t.ref),
    (e.return = t),
    (t.child = e)
  );
}
function Zd(e, t, n, r, o) {
  if (e !== null) {
    var i = e.memoizedProps;
    if (ao(i, r) && e.ref === t.ref)
      if (((Ne = !1), (t.pendingProps = r = i), (e.lanes & o) !== 0))
        e.flags & 131072 && (Ne = !0);
      else return (t.lanes = e.lanes), Rt(e, t, o);
  }
  return Ml(e, t, n, r, o);
}
function bd(e, t, n) {
  var r = t.pendingProps,
    o = r.children,
    i = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden")
    if (!(t.mode & 1))
      (t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        Q(qn, Ae),
        (Ae |= n);
    else {
      if (!(n & 1073741824))
        return (
          (e = i !== null ? i.baseLanes | n : n),
          (t.lanes = t.childLanes = 1073741824),
          (t.memoizedState = {
            baseLanes: e,
            cachePool: null,
            transitions: null,
          }),
          (t.updateQueue = null),
          Q(qn, Ae),
          (Ae |= e),
          null
        );
      (t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        (r = i !== null ? i.baseLanes : n),
        Q(qn, Ae),
        (Ae |= r);
    }
  else
    i !== null ? ((r = i.baseLanes | n), (t.memoizedState = null)) : (r = n),
      Q(qn, Ae),
      (Ae |= r);
  return we(e, t, o, n), t.child;
}
function ep(e, t) {
  var n = t.ref;
  ((e === null && n !== null) || (e !== null && e.ref !== n)) &&
    ((t.flags |= 512), (t.flags |= 2097152));
}
function Ml(e, t, n, r, o) {
  var i = Oe(n) ? Pn : ye.current;
  return (
    (i = hr(t, i)),
    tr(t, o),
    (n = Du(e, t, n, r, i, o)),
    (r = Iu()),
    e !== null && !Ne
      ? ((t.updateQueue = e.updateQueue),
        (t.flags &= -2053),
        (e.lanes &= ~o),
        Rt(e, t, o))
      : (Y && r && xu(t), (t.flags |= 1), we(e, t, n, o), t.child)
  );
}
function vc(e, t, n, r, o) {
  if (Oe(n)) {
    var i = !0;
    Pi(t);
  } else i = !1;
  if ((tr(t, o), t.stateNode === null))
    ci(e, t), Xd(t, n, r), Al(t, n, r, o), (r = !0);
  else if (e === null) {
    var s = t.stateNode,
      l = t.memoizedProps;
    s.props = l;
    var u = s.context,
      a = n.contextType;
    typeof a == "object" && a !== null
      ? (a = Ge(a))
      : ((a = Oe(n) ? Pn : ye.current), (a = hr(t, a)));
    var f = n.getDerivedStateFromProps,
      p =
        typeof f == "function" ||
        typeof s.getSnapshotBeforeUpdate == "function";
    p ||
      (typeof s.UNSAFE_componentWillReceiveProps != "function" &&
        typeof s.componentWillReceiveProps != "function") ||
      ((l !== r || u !== a) && cc(t, s, r, a)),
      (zt = !1);
    var h = t.memoizedState;
    (s.state = h),
      Ti(t, r, s, o),
      (u = t.memoizedState),
      l !== r || h !== u || _e.current || zt
        ? (typeof f == "function" && (Tl(t, n, f, r), (u = t.memoizedState)),
          (l = zt || ac(t, n, l, r, h, u, a))
            ? (p ||
                (typeof s.UNSAFE_componentWillMount != "function" &&
                  typeof s.componentWillMount != "function") ||
                (typeof s.componentWillMount == "function" &&
                  s.componentWillMount(),
                typeof s.UNSAFE_componentWillMount == "function" &&
                  s.UNSAFE_componentWillMount()),
              typeof s.componentDidMount == "function" && (t.flags |= 4194308))
            : (typeof s.componentDidMount == "function" && (t.flags |= 4194308),
              (t.memoizedProps = r),
              (t.memoizedState = u)),
          (s.props = r),
          (s.state = u),
          (s.context = a),
          (r = l))
        : (typeof s.componentDidMount == "function" && (t.flags |= 4194308),
          (r = !1));
  } else {
    (s = t.stateNode),
      Od(e, t),
      (l = t.memoizedProps),
      (a = t.type === t.elementType ? l : qe(t.type, l)),
      (s.props = a),
      (p = t.pendingProps),
      (h = s.context),
      (u = n.contextType),
      typeof u == "object" && u !== null
        ? (u = Ge(u))
        : ((u = Oe(n) ? Pn : ye.current), (u = hr(t, u)));
    var y = n.getDerivedStateFromProps;
    (f =
      typeof y == "function" ||
      typeof s.getSnapshotBeforeUpdate == "function") ||
      (typeof s.UNSAFE_componentWillReceiveProps != "function" &&
        typeof s.componentWillReceiveProps != "function") ||
      ((l !== p || h !== u) && cc(t, s, r, u)),
      (zt = !1),
      (h = t.memoizedState),
      (s.state = h),
      Ti(t, r, s, o);
    var w = t.memoizedState;
    l !== p || h !== w || _e.current || zt
      ? (typeof y == "function" && (Tl(t, n, y, r), (w = t.memoizedState)),
        (a = zt || ac(t, n, a, r, h, w, u) || !1)
          ? (f ||
              (typeof s.UNSAFE_componentWillUpdate != "function" &&
                typeof s.componentWillUpdate != "function") ||
              (typeof s.componentWillUpdate == "function" &&
                s.componentWillUpdate(r, w, u),
              typeof s.UNSAFE_componentWillUpdate == "function" &&
                s.UNSAFE_componentWillUpdate(r, w, u)),
            typeof s.componentDidUpdate == "function" && (t.flags |= 4),
            typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024))
          : (typeof s.componentDidUpdate != "function" ||
              (l === e.memoizedProps && h === e.memoizedState) ||
              (t.flags |= 4),
            typeof s.getSnapshotBeforeUpdate != "function" ||
              (l === e.memoizedProps && h === e.memoizedState) ||
              (t.flags |= 1024),
            (t.memoizedProps = r),
            (t.memoizedState = w)),
        (s.props = r),
        (s.state = w),
        (s.context = u),
        (r = a))
      : (typeof s.componentDidUpdate != "function" ||
          (l === e.memoizedProps && h === e.memoizedState) ||
          (t.flags |= 4),
        typeof s.getSnapshotBeforeUpdate != "function" ||
          (l === e.memoizedProps && h === e.memoizedState) ||
          (t.flags |= 1024),
        (r = !1));
  }
  return Dl(e, t, n, r, i, o);
}
function Dl(e, t, n, r, o, i) {
  ep(e, t);
  var s = (t.flags & 128) !== 0;
  if (!r && !s) return o && tc(t, n, !1), Rt(e, t, i);
  (r = t.stateNode), (Mv.current = t);
  var l =
    s && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return (
    (t.flags |= 1),
    e !== null && s
      ? ((t.child = vr(t, e.child, null, i)), (t.child = vr(t, null, l, i)))
      : we(e, t, l, i),
    (t.memoizedState = r.state),
    o && tc(t, n, !0),
    t.child
  );
}
function tp(e) {
  var t = e.stateNode;
  t.pendingContext
    ? ec(e, t.pendingContext, t.pendingContext !== t.context)
    : t.context && ec(e, t.context, !1),
    Tu(e, t.containerInfo);
}
function yc(e, t, n, r, o) {
  return mr(), ku(o), (t.flags |= 256), we(e, t, n, r), t.child;
}
var Il = { dehydrated: null, treeContext: null, retryLane: 0 };
function zl(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function np(e, t, n) {
  var r = t.pendingProps,
    o = q.current,
    i = !1,
    s = (t.flags & 128) !== 0,
    l;
  if (
    ((l = s) ||
      (l = e !== null && e.memoizedState === null ? !1 : (o & 2) !== 0),
    l
      ? ((i = !0), (t.flags &= -129))
      : (e === null || e.memoizedState !== null) && (o |= 1),
    Q(q, o & 1),
    e === null)
  )
    return (
      Ol(t),
      (e = t.memoizedState),
      e !== null && ((e = e.dehydrated), e !== null)
        ? (t.mode & 1
            ? e.data === "$!"
              ? (t.lanes = 8)
              : (t.lanes = 1073741824)
            : (t.lanes = 1),
          null)
        : ((s = r.children),
          (e = r.fallback),
          i
            ? ((r = t.mode),
              (i = t.child),
              (s = { mode: "hidden", children: s }),
              !(r & 1) && i !== null
                ? ((i.childLanes = 0), (i.pendingProps = s))
                : (i = os(s, r, 0, null)),
              (e = kn(e, r, n, null)),
              (i.return = t),
              (e.return = t),
              (i.sibling = e),
              (t.child = i),
              (t.child.memoizedState = zl(n)),
              (t.memoizedState = Il),
              e)
            : ju(t, s))
    );
  if (((o = e.memoizedState), o !== null && ((l = o.dehydrated), l !== null)))
    return Dv(e, t, s, r, l, o, n);
  if (i) {
    (i = r.fallback), (s = t.mode), (o = e.child), (l = o.sibling);
    var u = { mode: "hidden", children: r.children };
    return (
      !(s & 1) && t.child !== o
        ? ((r = t.child),
          (r.childLanes = 0),
          (r.pendingProps = u),
          (t.deletions = null))
        : ((r = bt(o, u)), (r.subtreeFlags = o.subtreeFlags & 14680064)),
      l !== null ? (i = bt(l, i)) : ((i = kn(i, s, n, null)), (i.flags |= 2)),
      (i.return = t),
      (r.return = t),
      (r.sibling = i),
      (t.child = r),
      (r = i),
      (i = t.child),
      (s = e.child.memoizedState),
      (s =
        s === null
          ? zl(n)
          : {
              baseLanes: s.baseLanes | n,
              cachePool: null,
              transitions: s.transitions,
            }),
      (i.memoizedState = s),
      (i.childLanes = e.childLanes & ~n),
      (t.memoizedState = Il),
      r
    );
  }
  return (
    (i = e.child),
    (e = i.sibling),
    (r = bt(i, { mode: "visible", children: r.children })),
    !(t.mode & 1) && (r.lanes = n),
    (r.return = t),
    (r.sibling = null),
    e !== null &&
      ((n = t.deletions),
      n === null ? ((t.deletions = [e]), (t.flags |= 16)) : n.push(e)),
    (t.child = r),
    (t.memoizedState = null),
    r
  );
}
function ju(e, t) {
  return (
    (t = os({ mode: "visible", children: t }, e.mode, 0, null)),
    (t.return = e),
    (e.child = t)
  );
}
function Yo(e, t, n, r) {
  return (
    r !== null && ku(r),
    vr(t, e.child, null, n),
    (e = ju(t, t.pendingProps.children)),
    (e.flags |= 2),
    (t.memoizedState = null),
    e
  );
}
function Dv(e, t, n, r, o, i, s) {
  if (n)
    return t.flags & 256
      ? ((t.flags &= -257), (r = Bs(Error(O(422)))), Yo(e, t, s, r))
      : t.memoizedState !== null
      ? ((t.child = e.child), (t.flags |= 128), null)
      : ((i = r.fallback),
        (o = t.mode),
        (r = os({ mode: "visible", children: r.children }, o, 0, null)),
        (i = kn(i, o, s, null)),
        (i.flags |= 2),
        (r.return = t),
        (i.return = t),
        (r.sibling = i),
        (t.child = r),
        t.mode & 1 && vr(t, e.child, null, s),
        (t.child.memoizedState = zl(s)),
        (t.memoizedState = Il),
        i);
  if (!(t.mode & 1)) return Yo(e, t, s, null);
  if (o.data === "$!") {
    if (((r = o.nextSibling && o.nextSibling.dataset), r)) var l = r.dgst;
    return (r = l), (i = Error(O(419))), (r = Bs(i, r, void 0)), Yo(e, t, s, r);
  }
  if (((l = (s & e.childLanes) !== 0), Ne || l)) {
    if (((r = ue), r !== null)) {
      switch (s & -s) {
        case 4:
          o = 2;
          break;
        case 16:
          o = 8;
          break;
        case 64:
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
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          o = 32;
          break;
        case 536870912:
          o = 268435456;
          break;
        default:
          o = 0;
      }
      (o = o & (r.suspendedLanes | s) ? 0 : o),
        o !== 0 &&
          o !== i.retryLane &&
          ((i.retryLane = o), Ot(e, o), nt(r, e, o, -1));
    }
    return Wu(), (r = Bs(Error(O(421)))), Yo(e, t, s, r);
  }
  return o.data === "$?"
    ? ((t.flags |= 128),
      (t.child = e.child),
      (t = Gv.bind(null, e)),
      (o._reactRetry = t),
      null)
    : ((e = i.treeContext),
      (De = Xt(o.nextSibling)),
      (Ie = t),
      (Y = !0),
      (et = null),
      e !== null &&
        ((Be[Ve++] = Ct),
        (Be[Ve++] = kt),
        (Be[Ve++] = Nn),
        (Ct = e.id),
        (kt = e.overflow),
        (Nn = t)),
      (t = ju(t, r.children)),
      (t.flags |= 4096),
      t);
}
function gc(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), Rl(e.return, t, n);
}
function Vs(e, t, n, r, o) {
  var i = e.memoizedState;
  i === null
    ? (e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: n,
        tailMode: o,
      })
    : ((i.isBackwards = t),
      (i.rendering = null),
      (i.renderingStartTime = 0),
      (i.last = r),
      (i.tail = n),
      (i.tailMode = o));
}
function rp(e, t, n) {
  var r = t.pendingProps,
    o = r.revealOrder,
    i = r.tail;
  if ((we(e, t, r.children, n), (r = q.current), r & 2))
    (r = (r & 1) | 2), (t.flags |= 128);
  else {
    if (e !== null && e.flags & 128)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && gc(e, n, t);
        else if (e.tag === 19) gc(e, n, t);
        else if (e.child !== null) {
          (e.child.return = e), (e = e.child);
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        (e.sibling.return = e.return), (e = e.sibling);
      }
    r &= 1;
  }
  if ((Q(q, r), !(t.mode & 1))) t.memoizedState = null;
  else
    switch (o) {
      case "forwards":
        for (n = t.child, o = null; n !== null; )
          (e = n.alternate),
            e !== null && Ai(e) === null && (o = n),
            (n = n.sibling);
        (n = o),
          n === null
            ? ((o = t.child), (t.child = null))
            : ((o = n.sibling), (n.sibling = null)),
          Vs(t, !1, o, n, i);
        break;
      case "backwards":
        for (n = null, o = t.child, t.child = null; o !== null; ) {
          if (((e = o.alternate), e !== null && Ai(e) === null)) {
            t.child = o;
            break;
          }
          (e = o.sibling), (o.sibling = n), (n = o), (o = e);
        }
        Vs(t, !0, n, null, i);
        break;
      case "together":
        Vs(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
  return t.child;
}
function ci(e, t) {
  !(t.mode & 1) &&
    e !== null &&
    ((e.alternate = null), (t.alternate = null), (t.flags |= 2));
}
function Rt(e, t, n) {
  if (
    (e !== null && (t.dependencies = e.dependencies),
    (On |= t.lanes),
    !(n & t.childLanes))
  )
    return null;
  if (e !== null && t.child !== e.child) throw Error(O(153));
  if (t.child !== null) {
    for (
      e = t.child, n = bt(e, e.pendingProps), t.child = n, n.return = t;
      e.sibling !== null;

    )
      (e = e.sibling), (n = n.sibling = bt(e, e.pendingProps)), (n.return = t);
    n.sibling = null;
  }
  return t.child;
}
function Iv(e, t, n) {
  switch (t.tag) {
    case 3:
      tp(t), mr();
      break;
    case 5:
      Rd(t);
      break;
    case 1:
      Oe(t.type) && Pi(t);
      break;
    case 4:
      Tu(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context,
        o = t.memoizedProps.value;
      Q(Oi, r._currentValue), (r._currentValue = o);
      break;
    case 13:
      if (((r = t.memoizedState), r !== null))
        return r.dehydrated !== null
          ? (Q(q, q.current & 1), (t.flags |= 128), null)
          : n & t.child.childLanes
          ? np(e, t, n)
          : (Q(q, q.current & 1),
            (e = Rt(e, t, n)),
            e !== null ? e.sibling : null);
      Q(q, q.current & 1);
      break;
    case 19:
      if (((r = (n & t.childLanes) !== 0), e.flags & 128)) {
        if (r) return rp(e, t, n);
        t.flags |= 128;
      }
      if (
        ((o = t.memoizedState),
        o !== null &&
          ((o.rendering = null), (o.tail = null), (o.lastEffect = null)),
        Q(q, q.current),
        r)
      )
        break;
      return null;
    case 22:
    case 23:
      return (t.lanes = 0), bd(e, t, n);
  }
  return Rt(e, t, n);
}
var op, Fl, ip, sp;
op = function (e, t) {
  for (var n = t.child; n !== null; ) {
    if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
    else if (n.tag !== 4 && n.child !== null) {
      (n.child.return = n), (n = n.child);
      continue;
    }
    if (n === t) break;
    for (; n.sibling === null; ) {
      if (n.return === null || n.return === t) return;
      n = n.return;
    }
    (n.sibling.return = n.return), (n = n.sibling);
  }
};
Fl = function () {};
ip = function (e, t, n, r) {
  var o = e.memoizedProps;
  if (o !== r) {
    (e = t.stateNode), gn(pt.current);
    var i = null;
    switch (n) {
      case "input":
        (o = il(e, o)), (r = il(e, r)), (i = []);
        break;
      case "select":
        (o = Z({}, o, { value: void 0 })),
          (r = Z({}, r, { value: void 0 })),
          (i = []);
        break;
      case "textarea":
        (o = ul(e, o)), (r = ul(e, r)), (i = []);
        break;
      default:
        typeof o.onClick != "function" &&
          typeof r.onClick == "function" &&
          (e.onclick = Ci);
    }
    cl(n, r);
    var s;
    n = null;
    for (a in o)
      if (!r.hasOwnProperty(a) && o.hasOwnProperty(a) && o[a] != null)
        if (a === "style") {
          var l = o[a];
          for (s in l) l.hasOwnProperty(s) && (n || (n = {}), (n[s] = ""));
        } else
          a !== "dangerouslySetInnerHTML" &&
            a !== "children" &&
            a !== "suppressContentEditableWarning" &&
            a !== "suppressHydrationWarning" &&
            a !== "autoFocus" &&
            (no.hasOwnProperty(a)
              ? i || (i = [])
              : (i = i || []).push(a, null));
    for (a in r) {
      var u = r[a];
      if (
        ((l = o != null ? o[a] : void 0),
        r.hasOwnProperty(a) && u !== l && (u != null || l != null))
      )
        if (a === "style")
          if (l) {
            for (s in l)
              !l.hasOwnProperty(s) ||
                (u && u.hasOwnProperty(s)) ||
                (n || (n = {}), (n[s] = ""));
            for (s in u)
              u.hasOwnProperty(s) &&
                l[s] !== u[s] &&
                (n || (n = {}), (n[s] = u[s]));
          } else n || (i || (i = []), i.push(a, n)), (n = u);
        else
          a === "dangerouslySetInnerHTML"
            ? ((u = u ? u.__html : void 0),
              (l = l ? l.__html : void 0),
              u != null && l !== u && (i = i || []).push(a, u))
            : a === "children"
            ? (typeof u != "string" && typeof u != "number") ||
              (i = i || []).push(a, "" + u)
            : a !== "suppressContentEditableWarning" &&
              a !== "suppressHydrationWarning" &&
              (no.hasOwnProperty(a)
                ? (u != null && a === "onScroll" && K("scroll", e),
                  i || l === u || (i = []))
                : (i = i || []).push(a, u));
    }
    n && (i = i || []).push("style", n);
    var a = i;
    (t.updateQueue = a) && (t.flags |= 4);
  }
};
sp = function (e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function jr(e, t) {
  if (!Y)
    switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null; )
          t.alternate !== null && (n = t), (t = t.sibling);
        n === null ? (e.tail = null) : (n.sibling = null);
        break;
      case "collapsed":
        n = e.tail;
        for (var r = null; n !== null; )
          n.alternate !== null && (r = n), (n = n.sibling);
        r === null
          ? t || e.tail === null
            ? (e.tail = null)
            : (e.tail.sibling = null)
          : (r.sibling = null);
    }
}
function he(e) {
  var t = e.alternate !== null && e.alternate.child === e.child,
    n = 0,
    r = 0;
  if (t)
    for (var o = e.child; o !== null; )
      (n |= o.lanes | o.childLanes),
        (r |= o.subtreeFlags & 14680064),
        (r |= o.flags & 14680064),
        (o.return = e),
        (o = o.sibling);
  else
    for (o = e.child; o !== null; )
      (n |= o.lanes | o.childLanes),
        (r |= o.subtreeFlags),
        (r |= o.flags),
        (o.return = e),
        (o = o.sibling);
  return (e.subtreeFlags |= r), (e.childLanes = n), t;
}
function zv(e, t, n) {
  var r = t.pendingProps;
  switch ((Cu(t), t.tag)) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return he(t), null;
    case 1:
      return Oe(t.type) && ki(), he(t), null;
    case 3:
      return (
        (r = t.stateNode),
        yr(),
        G(_e),
        G(ye),
        Lu(),
        r.pendingContext &&
          ((r.context = r.pendingContext), (r.pendingContext = null)),
        (e === null || e.child === null) &&
          (Ko(t)
            ? (t.flags |= 4)
            : e === null ||
              (e.memoizedState.isDehydrated && !(t.flags & 256)) ||
              ((t.flags |= 1024), et !== null && (Ql(et), (et = null)))),
        Fl(e, t),
        he(t),
        null
      );
    case 5:
      Au(t);
      var o = gn(mo.current);
      if (((n = t.type), e !== null && t.stateNode != null))
        ip(e, t, n, r, o),
          e.ref !== t.ref && ((t.flags |= 512), (t.flags |= 2097152));
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(O(166));
          return he(t), null;
        }
        if (((e = gn(pt.current)), Ko(t))) {
          (r = t.stateNode), (n = t.type);
          var i = t.memoizedProps;
          switch (((r[ft] = t), (r[po] = i), (e = (t.mode & 1) !== 0), n)) {
            case "dialog":
              K("cancel", r), K("close", r);
              break;
            case "iframe":
            case "object":
            case "embed":
              K("load", r);
              break;
            case "video":
            case "audio":
              for (o = 0; o < Qr.length; o++) K(Qr[o], r);
              break;
            case "source":
              K("error", r);
              break;
            case "img":
            case "image":
            case "link":
              K("error", r), K("load", r);
              break;
            case "details":
              K("toggle", r);
              break;
            case "input":
              _a(r, i), K("invalid", r);
              break;
            case "select":
              (r._wrapperState = { wasMultiple: !!i.multiple }),
                K("invalid", r);
              break;
            case "textarea":
              Ra(r, i), K("invalid", r);
          }
          cl(n, i), (o = null);
          for (var s in i)
            if (i.hasOwnProperty(s)) {
              var l = i[s];
              s === "children"
                ? typeof l == "string"
                  ? r.textContent !== l &&
                    (i.suppressHydrationWarning !== !0 &&
                      Qo(r.textContent, l, e),
                    (o = ["children", l]))
                  : typeof l == "number" &&
                    r.textContent !== "" + l &&
                    (i.suppressHydrationWarning !== !0 &&
                      Qo(r.textContent, l, e),
                    (o = ["children", "" + l]))
                : no.hasOwnProperty(s) &&
                  l != null &&
                  s === "onScroll" &&
                  K("scroll", r);
            }
          switch (n) {
            case "input":
              Fo(r), Oa(r, i, !0);
              break;
            case "textarea":
              Fo(r), Ta(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof i.onClick == "function" && (r.onclick = Ci);
          }
          (r = o), (t.updateQueue = r), r !== null && (t.flags |= 4);
        } else {
          (s = o.nodeType === 9 ? o : o.ownerDocument),
            e === "http://www.w3.org/1999/xhtml" && (e = Df(n)),
            e === "http://www.w3.org/1999/xhtml"
              ? n === "script"
                ? ((e = s.createElement("div")),
                  (e.innerHTML = "<script></script>"),
                  (e = e.removeChild(e.firstChild)))
                : typeof r.is == "string"
                ? (e = s.createElement(n, { is: r.is }))
                : ((e = s.createElement(n)),
                  n === "select" &&
                    ((s = e),
                    r.multiple
                      ? (s.multiple = !0)
                      : r.size && (s.size = r.size)))
              : (e = s.createElementNS(e, n)),
            (e[ft] = t),
            (e[po] = r),
            op(e, t, !1, !1),
            (t.stateNode = e);
          e: {
            switch (((s = fl(n, r)), n)) {
              case "dialog":
                K("cancel", e), K("close", e), (o = r);
                break;
              case "iframe":
              case "object":
              case "embed":
                K("load", e), (o = r);
                break;
              case "video":
              case "audio":
                for (o = 0; o < Qr.length; o++) K(Qr[o], e);
                o = r;
                break;
              case "source":
                K("error", e), (o = r);
                break;
              case "img":
              case "image":
              case "link":
                K("error", e), K("load", e), (o = r);
                break;
              case "details":
                K("toggle", e), (o = r);
                break;
              case "input":
                _a(e, r), (o = il(e, r)), K("invalid", e);
                break;
              case "option":
                o = r;
                break;
              case "select":
                (e._wrapperState = { wasMultiple: !!r.multiple }),
                  (o = Z({}, r, { value: void 0 })),
                  K("invalid", e);
                break;
              case "textarea":
                Ra(e, r), (o = ul(e, r)), K("invalid", e);
                break;
              default:
                o = r;
            }
            cl(n, o), (l = o);
            for (i in l)
              if (l.hasOwnProperty(i)) {
                var u = l[i];
                i === "style"
                  ? Ff(e, u)
                  : i === "dangerouslySetInnerHTML"
                  ? ((u = u ? u.__html : void 0), u != null && If(e, u))
                  : i === "children"
                  ? typeof u == "string"
                    ? (n !== "textarea" || u !== "") && ro(e, u)
                    : typeof u == "number" && ro(e, "" + u)
                  : i !== "suppressContentEditableWarning" &&
                    i !== "suppressHydrationWarning" &&
                    i !== "autoFocus" &&
                    (no.hasOwnProperty(i)
                      ? u != null && i === "onScroll" && K("scroll", e)
                      : u != null && uu(e, i, u, s));
              }
            switch (n) {
              case "input":
                Fo(e), Oa(e, r, !1);
                break;
              case "textarea":
                Fo(e), Ta(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + en(r.value));
                break;
              case "select":
                (e.multiple = !!r.multiple),
                  (i = r.value),
                  i != null
                    ? Jn(e, !!r.multiple, i, !1)
                    : r.defaultValue != null &&
                      Jn(e, !!r.multiple, r.defaultValue, !0);
                break;
              default:
                typeof o.onClick == "function" && (e.onclick = Ci);
            }
            switch (n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                r = !!r.autoFocus;
                break e;
              case "img":
                r = !0;
                break e;
              default:
                r = !1;
            }
          }
          r && (t.flags |= 4);
        }
        t.ref !== null && ((t.flags |= 512), (t.flags |= 2097152));
      }
      return he(t), null;
    case 6:
      if (e && t.stateNode != null) sp(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(O(166));
        if (((n = gn(mo.current)), gn(pt.current), Ko(t))) {
          if (
            ((r = t.stateNode),
            (n = t.memoizedProps),
            (r[ft] = t),
            (i = r.nodeValue !== n) && ((e = Ie), e !== null))
          )
            switch (e.tag) {
              case 3:
                Qo(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 &&
                  Qo(r.nodeValue, n, (e.mode & 1) !== 0);
            }
          i && (t.flags |= 4);
        } else
          (r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r)),
            (r[ft] = t),
            (t.stateNode = r);
      }
      return he(t), null;
    case 13:
      if (
        (G(q),
        (r = t.memoizedState),
        e === null ||
          (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
      ) {
        if (Y && De !== null && t.mode & 1 && !(t.flags & 128))
          kd(), mr(), (t.flags |= 98560), (i = !1);
        else if (((i = Ko(t)), r !== null && r.dehydrated !== null)) {
          if (e === null) {
            if (!i) throw Error(O(318));
            if (
              ((i = t.memoizedState),
              (i = i !== null ? i.dehydrated : null),
              !i)
            )
              throw Error(O(317));
            i[ft] = t;
          } else
            mr(), !(t.flags & 128) && (t.memoizedState = null), (t.flags |= 4);
          he(t), (i = !1);
        } else et !== null && (Ql(et), (et = null)), (i = !0);
        if (!i) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128
        ? ((t.lanes = n), t)
        : ((r = r !== null),
          r !== (e !== null && e.memoizedState !== null) &&
            r &&
            ((t.child.flags |= 8192),
            t.mode & 1 &&
              (e === null || q.current & 1 ? se === 0 && (se = 3) : Wu())),
          t.updateQueue !== null && (t.flags |= 4),
          he(t),
          null);
    case 4:
      return (
        yr(), Fl(e, t), e === null && co(t.stateNode.containerInfo), he(t), null
      );
    case 10:
      return _u(t.type._context), he(t), null;
    case 17:
      return Oe(t.type) && ki(), he(t), null;
    case 19:
      if ((G(q), (i = t.memoizedState), i === null)) return he(t), null;
      if (((r = (t.flags & 128) !== 0), (s = i.rendering), s === null))
        if (r) jr(i, !1);
        else {
          if (se !== 0 || (e !== null && e.flags & 128))
            for (e = t.child; e !== null; ) {
              if (((s = Ai(e)), s !== null)) {
                for (
                  t.flags |= 128,
                    jr(i, !1),
                    r = s.updateQueue,
                    r !== null && ((t.updateQueue = r), (t.flags |= 4)),
                    t.subtreeFlags = 0,
                    r = n,
                    n = t.child;
                  n !== null;

                )
                  (i = n),
                    (e = r),
                    (i.flags &= 14680066),
                    (s = i.alternate),
                    s === null
                      ? ((i.childLanes = 0),
                        (i.lanes = e),
                        (i.child = null),
                        (i.subtreeFlags = 0),
                        (i.memoizedProps = null),
                        (i.memoizedState = null),
                        (i.updateQueue = null),
                        (i.dependencies = null),
                        (i.stateNode = null))
                      : ((i.childLanes = s.childLanes),
                        (i.lanes = s.lanes),
                        (i.child = s.child),
                        (i.subtreeFlags = 0),
                        (i.deletions = null),
                        (i.memoizedProps = s.memoizedProps),
                        (i.memoizedState = s.memoizedState),
                        (i.updateQueue = s.updateQueue),
                        (i.type = s.type),
                        (e = s.dependencies),
                        (i.dependencies =
                          e === null
                            ? null
                            : {
                                lanes: e.lanes,
                                firstContext: e.firstContext,
                              })),
                    (n = n.sibling);
                return Q(q, (q.current & 1) | 2), t.child;
              }
              e = e.sibling;
            }
          i.tail !== null &&
            ne() > wr &&
            ((t.flags |= 128), (r = !0), jr(i, !1), (t.lanes = 4194304));
        }
      else {
        if (!r)
          if (((e = Ai(s)), e !== null)) {
            if (
              ((t.flags |= 128),
              (r = !0),
              (n = e.updateQueue),
              n !== null && ((t.updateQueue = n), (t.flags |= 4)),
              jr(i, !0),
              i.tail === null && i.tailMode === "hidden" && !s.alternate && !Y)
            )
              return he(t), null;
          } else
            2 * ne() - i.renderingStartTime > wr &&
              n !== 1073741824 &&
              ((t.flags |= 128), (r = !0), jr(i, !1), (t.lanes = 4194304));
        i.isBackwards
          ? ((s.sibling = t.child), (t.child = s))
          : ((n = i.last),
            n !== null ? (n.sibling = s) : (t.child = s),
            (i.last = s));
      }
      return i.tail !== null
        ? ((t = i.tail),
          (i.rendering = t),
          (i.tail = t.sibling),
          (i.renderingStartTime = ne()),
          (t.sibling = null),
          (n = q.current),
          Q(q, r ? (n & 1) | 2 : n & 1),
          t)
        : (he(t), null);
    case 22:
    case 23:
      return (
        Hu(),
        (r = t.memoizedState !== null),
        e !== null && (e.memoizedState !== null) !== r && (t.flags |= 8192),
        r && t.mode & 1
          ? Ae & 1073741824 && (he(t), t.subtreeFlags & 6 && (t.flags |= 8192))
          : he(t),
        null
      );
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(O(156, t.tag));
}
function Fv(e, t) {
  switch ((Cu(t), t.tag)) {
    case 1:
      return (
        Oe(t.type) && ki(),
        (e = t.flags),
        e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 3:
      return (
        yr(),
        G(_e),
        G(ye),
        Lu(),
        (e = t.flags),
        e & 65536 && !(e & 128) ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 5:
      return Au(t), null;
    case 13:
      if ((G(q), (e = t.memoizedState), e !== null && e.dehydrated !== null)) {
        if (t.alternate === null) throw Error(O(340));
        mr();
      }
      return (
        (e = t.flags), e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 19:
      return G(q), null;
    case 4:
      return yr(), null;
    case 10:
      return _u(t.type._context), null;
    case 22:
    case 23:
      return Hu(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var Xo = !1,
  ve = !1,
  jv = typeof WeakSet == "function" ? WeakSet : Set,
  A = null;
function Xn(e, t) {
  var n = e.ref;
  if (n !== null)
    if (typeof n == "function")
      try {
        n(null);
      } catch (r) {
        te(e, t, r);
      }
    else n.current = null;
}
function jl(e, t, n) {
  try {
    n();
  } catch (r) {
    te(e, t, r);
  }
}
var wc = !1;
function $v(e, t) {
  if (((El = Si), (e = fd()), Eu(e))) {
    if ("selectionStart" in e)
      var n = { start: e.selectionStart, end: e.selectionEnd };
    else
      e: {
        n = ((n = e.ownerDocument) && n.defaultView) || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var o = r.anchorOffset,
            i = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, i.nodeType;
          } catch {
            n = null;
            break e;
          }
          var s = 0,
            l = -1,
            u = -1,
            a = 0,
            f = 0,
            p = e,
            h = null;
          t: for (;;) {
            for (
              var y;
              p !== n || (o !== 0 && p.nodeType !== 3) || (l = s + o),
                p !== i || (r !== 0 && p.nodeType !== 3) || (u = s + r),
                p.nodeType === 3 && (s += p.nodeValue.length),
                (y = p.firstChild) !== null;

            )
              (h = p), (p = y);
            for (;;) {
              if (p === e) break t;
              if (
                (h === n && ++a === o && (l = s),
                h === i && ++f === r && (u = s),
                (y = p.nextSibling) !== null)
              )
                break;
              (p = h), (h = p.parentNode);
            }
            p = y;
          }
          n = l === -1 || u === -1 ? null : { start: l, end: u };
        } else n = null;
      }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (xl = { focusedElem: e, selectionRange: n }, Si = !1, A = t; A !== null; )
    if (((t = A), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null))
      (e.return = t), (A = e);
    else
      for (; A !== null; ) {
        t = A;
        try {
          var w = t.alternate;
          if (t.flags & 1024)
            switch (t.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (w !== null) {
                  var S = w.memoizedProps,
                    P = w.memoizedState,
                    m = t.stateNode,
                    c = m.getSnapshotBeforeUpdate(
                      t.elementType === t.type ? S : qe(t.type, S),
                      P
                    );
                  m.__reactInternalSnapshotBeforeUpdate = c;
                }
                break;
              case 3:
                var d = t.stateNode.containerInfo;
                d.nodeType === 1
                  ? (d.textContent = "")
                  : d.nodeType === 9 &&
                    d.documentElement &&
                    d.removeChild(d.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(O(163));
            }
        } catch (v) {
          te(t, t.return, v);
        }
        if (((e = t.sibling), e !== null)) {
          (e.return = t.return), (A = e);
          break;
        }
        A = t.return;
      }
  return (w = wc), (wc = !1), w;
}
function Zr(e, t, n) {
  var r = t.updateQueue;
  if (((r = r !== null ? r.lastEffect : null), r !== null)) {
    var o = (r = r.next);
    do {
      if ((o.tag & e) === e) {
        var i = o.destroy;
        (o.destroy = void 0), i !== void 0 && jl(t, n, i);
      }
      o = o.next;
    } while (o !== r);
  }
}
function ns(e, t) {
  if (
    ((t = t.updateQueue), (t = t !== null ? t.lastEffect : null), t !== null)
  ) {
    var n = (t = t.next);
    do {
      if ((n.tag & e) === e) {
        var r = n.create;
        n.destroy = r();
      }
      n = n.next;
    } while (n !== t);
  }
}
function $l(e) {
  var t = e.ref;
  if (t !== null) {
    var n = e.stateNode;
    switch (e.tag) {
      case 5:
        e = n;
        break;
      default:
        e = n;
    }
    typeof t == "function" ? t(e) : (t.current = e);
  }
}
function lp(e) {
  var t = e.alternate;
  t !== null && ((e.alternate = null), lp(t)),
    (e.child = null),
    (e.deletions = null),
    (e.sibling = null),
    e.tag === 5 &&
      ((t = e.stateNode),
      t !== null &&
        (delete t[ft], delete t[po], delete t[Pl], delete t[Ev], delete t[xv])),
    (e.stateNode = null),
    (e.return = null),
    (e.dependencies = null),
    (e.memoizedProps = null),
    (e.memoizedState = null),
    (e.pendingProps = null),
    (e.stateNode = null),
    (e.updateQueue = null);
}
function up(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function Sc(e) {
  e: for (;;) {
    for (; e.sibling === null; ) {
      if (e.return === null || up(e.return)) return null;
      e = e.return;
    }
    for (
      e.sibling.return = e.return, e = e.sibling;
      e.tag !== 5 && e.tag !== 6 && e.tag !== 18;

    ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      (e.child.return = e), (e = e.child);
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function Ul(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    (e = e.stateNode),
      t
        ? n.nodeType === 8
          ? n.parentNode.insertBefore(e, t)
          : n.insertBefore(e, t)
        : (n.nodeType === 8
            ? ((t = n.parentNode), t.insertBefore(e, n))
            : ((t = n), t.appendChild(e)),
          (n = n._reactRootContainer),
          n != null || t.onclick !== null || (t.onclick = Ci));
  else if (r !== 4 && ((e = e.child), e !== null))
    for (Ul(e, t, n), e = e.sibling; e !== null; ) Ul(e, t, n), (e = e.sibling);
}
function Bl(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    (e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && ((e = e.child), e !== null))
    for (Bl(e, t, n), e = e.sibling; e !== null; ) Bl(e, t, n), (e = e.sibling);
}
var ae = null,
  be = !1;
function Mt(e, t, n) {
  for (n = n.child; n !== null; ) ap(e, t, n), (n = n.sibling);
}
function ap(e, t, n) {
  if (dt && typeof dt.onCommitFiberUnmount == "function")
    try {
      dt.onCommitFiberUnmount(Yi, n);
    } catch {}
  switch (n.tag) {
    case 5:
      ve || Xn(n, t);
    case 6:
      var r = ae,
        o = be;
      (ae = null),
        Mt(e, t, n),
        (ae = r),
        (be = o),
        ae !== null &&
          (be
            ? ((e = ae),
              (n = n.stateNode),
              e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n))
            : ae.removeChild(n.stateNode));
      break;
    case 18:
      ae !== null &&
        (be
          ? ((e = ae),
            (n = n.stateNode),
            e.nodeType === 8
              ? Is(e.parentNode, n)
              : e.nodeType === 1 && Is(e, n),
            lo(e))
          : Is(ae, n.stateNode));
      break;
    case 4:
      (r = ae),
        (o = be),
        (ae = n.stateNode.containerInfo),
        (be = !0),
        Mt(e, t, n),
        (ae = r),
        (be = o);
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (
        !ve &&
        ((r = n.updateQueue), r !== null && ((r = r.lastEffect), r !== null))
      ) {
        o = r = r.next;
        do {
          var i = o,
            s = i.destroy;
          (i = i.tag),
            s !== void 0 && (i & 2 || i & 4) && jl(n, t, s),
            (o = o.next);
        } while (o !== r);
      }
      Mt(e, t, n);
      break;
    case 1:
      if (
        !ve &&
        (Xn(n, t),
        (r = n.stateNode),
        typeof r.componentWillUnmount == "function")
      )
        try {
          (r.props = n.memoizedProps),
            (r.state = n.memoizedState),
            r.componentWillUnmount();
        } catch (l) {
          te(n, t, l);
        }
      Mt(e, t, n);
      break;
    case 21:
      Mt(e, t, n);
      break;
    case 22:
      n.mode & 1
        ? ((ve = (r = ve) || n.memoizedState !== null), Mt(e, t, n), (ve = r))
        : Mt(e, t, n);
      break;
    default:
      Mt(e, t, n);
  }
}
function Ec(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new jv()),
      t.forEach(function (r) {
        var o = Yv.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(o, o));
      });
  }
}
function Xe(e, t) {
  var n = t.deletions;
  if (n !== null)
    for (var r = 0; r < n.length; r++) {
      var o = n[r];
      try {
        var i = e,
          s = t,
          l = s;
        e: for (; l !== null; ) {
          switch (l.tag) {
            case 5:
              (ae = l.stateNode), (be = !1);
              break e;
            case 3:
              (ae = l.stateNode.containerInfo), (be = !0);
              break e;
            case 4:
              (ae = l.stateNode.containerInfo), (be = !0);
              break e;
          }
          l = l.return;
        }
        if (ae === null) throw Error(O(160));
        ap(i, s, o), (ae = null), (be = !1);
        var u = o.alternate;
        u !== null && (u.return = null), (o.return = null);
      } catch (a) {
        te(o, t, a);
      }
    }
  if (t.subtreeFlags & 12854)
    for (t = t.child; t !== null; ) cp(t, e), (t = t.sibling);
}
function cp(e, t) {
  var n = e.alternate,
    r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if ((Xe(t, e), st(e), r & 4)) {
        try {
          Zr(3, e, e.return), ns(3, e);
        } catch (S) {
          te(e, e.return, S);
        }
        try {
          Zr(5, e, e.return);
        } catch (S) {
          te(e, e.return, S);
        }
      }
      break;
    case 1:
      Xe(t, e), st(e), r & 512 && n !== null && Xn(n, n.return);
      break;
    case 5:
      if (
        (Xe(t, e),
        st(e),
        r & 512 && n !== null && Xn(n, n.return),
        e.flags & 32)
      ) {
        var o = e.stateNode;
        try {
          ro(o, "");
        } catch (S) {
          te(e, e.return, S);
        }
      }
      if (r & 4 && ((o = e.stateNode), o != null)) {
        var i = e.memoizedProps,
          s = n !== null ? n.memoizedProps : i,
          l = e.type,
          u = e.updateQueue;
        if (((e.updateQueue = null), u !== null))
          try {
            l === "input" && i.type === "radio" && i.name != null && Lf(o, i),
              fl(l, s);
            var a = fl(l, i);
            for (s = 0; s < u.length; s += 2) {
              var f = u[s],
                p = u[s + 1];
              f === "style"
                ? Ff(o, p)
                : f === "dangerouslySetInnerHTML"
                ? If(o, p)
                : f === "children"
                ? ro(o, p)
                : uu(o, f, p, a);
            }
            switch (l) {
              case "input":
                sl(o, i);
                break;
              case "textarea":
                Mf(o, i);
                break;
              case "select":
                var h = o._wrapperState.wasMultiple;
                o._wrapperState.wasMultiple = !!i.multiple;
                var y = i.value;
                y != null
                  ? Jn(o, !!i.multiple, y, !1)
                  : h !== !!i.multiple &&
                    (i.defaultValue != null
                      ? Jn(o, !!i.multiple, i.defaultValue, !0)
                      : Jn(o, !!i.multiple, i.multiple ? [] : "", !1));
            }
            o[po] = i;
          } catch (S) {
            te(e, e.return, S);
          }
      }
      break;
    case 6:
      if ((Xe(t, e), st(e), r & 4)) {
        if (e.stateNode === null) throw Error(O(162));
        (o = e.stateNode), (i = e.memoizedProps);
        try {
          o.nodeValue = i;
        } catch (S) {
          te(e, e.return, S);
        }
      }
      break;
    case 3:
      if (
        (Xe(t, e), st(e), r & 4 && n !== null && n.memoizedState.isDehydrated)
      )
        try {
          lo(t.containerInfo);
        } catch (S) {
          te(e, e.return, S);
        }
      break;
    case 4:
      Xe(t, e), st(e);
      break;
    case 13:
      Xe(t, e),
        st(e),
        (o = e.child),
        o.flags & 8192 &&
          ((i = o.memoizedState !== null),
          (o.stateNode.isHidden = i),
          !i ||
            (o.alternate !== null && o.alternate.memoizedState !== null) ||
            (Bu = ne())),
        r & 4 && Ec(e);
      break;
    case 22:
      if (
        ((f = n !== null && n.memoizedState !== null),
        e.mode & 1 ? ((ve = (a = ve) || f), Xe(t, e), (ve = a)) : Xe(t, e),
        st(e),
        r & 8192)
      ) {
        if (
          ((a = e.memoizedState !== null),
          (e.stateNode.isHidden = a) && !f && e.mode & 1)
        )
          for (A = e, f = e.child; f !== null; ) {
            for (p = A = f; A !== null; ) {
              switch (((h = A), (y = h.child), h.tag)) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Zr(4, h, h.return);
                  break;
                case 1:
                  Xn(h, h.return);
                  var w = h.stateNode;
                  if (typeof w.componentWillUnmount == "function") {
                    (r = h), (n = h.return);
                    try {
                      (t = r),
                        (w.props = t.memoizedProps),
                        (w.state = t.memoizedState),
                        w.componentWillUnmount();
                    } catch (S) {
                      te(r, n, S);
                    }
                  }
                  break;
                case 5:
                  Xn(h, h.return);
                  break;
                case 22:
                  if (h.memoizedState !== null) {
                    Cc(p);
                    continue;
                  }
              }
              y !== null ? ((y.return = h), (A = y)) : Cc(p);
            }
            f = f.sibling;
          }
        e: for (f = null, p = e; ; ) {
          if (p.tag === 5) {
            if (f === null) {
              f = p;
              try {
                (o = p.stateNode),
                  a
                    ? ((i = o.style),
                      typeof i.setProperty == "function"
                        ? i.setProperty("display", "none", "important")
                        : (i.display = "none"))
                    : ((l = p.stateNode),
                      (u = p.memoizedProps.style),
                      (s =
                        u != null && u.hasOwnProperty("display")
                          ? u.display
                          : null),
                      (l.style.display = zf("display", s)));
              } catch (S) {
                te(e, e.return, S);
              }
            }
          } else if (p.tag === 6) {
            if (f === null)
              try {
                p.stateNode.nodeValue = a ? "" : p.memoizedProps;
              } catch (S) {
                te(e, e.return, S);
              }
          } else if (
            ((p.tag !== 22 && p.tag !== 23) ||
              p.memoizedState === null ||
              p === e) &&
            p.child !== null
          ) {
            (p.child.return = p), (p = p.child);
            continue;
          }
          if (p === e) break e;
          for (; p.sibling === null; ) {
            if (p.return === null || p.return === e) break e;
            f === p && (f = null), (p = p.return);
          }
          f === p && (f = null), (p.sibling.return = p.return), (p = p.sibling);
        }
      }
      break;
    case 19:
      Xe(t, e), st(e), r & 4 && Ec(e);
      break;
    case 21:
      break;
    default:
      Xe(t, e), st(e);
  }
}
function st(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (up(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(O(160));
      }
      switch (r.tag) {
        case 5:
          var o = r.stateNode;
          r.flags & 32 && (ro(o, ""), (r.flags &= -33));
          var i = Sc(e);
          Bl(e, i, o);
          break;
        case 3:
        case 4:
          var s = r.stateNode.containerInfo,
            l = Sc(e);
          Ul(e, l, s);
          break;
        default:
          throw Error(O(161));
      }
    } catch (u) {
      te(e, e.return, u);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function Uv(e, t, n) {
  (A = e), fp(e);
}
function fp(e, t, n) {
  for (var r = (e.mode & 1) !== 0; A !== null; ) {
    var o = A,
      i = o.child;
    if (o.tag === 22 && r) {
      var s = o.memoizedState !== null || Xo;
      if (!s) {
        var l = o.alternate,
          u = (l !== null && l.memoizedState !== null) || ve;
        l = Xo;
        var a = ve;
        if (((Xo = s), (ve = u) && !a))
          for (A = o; A !== null; )
            (s = A),
              (u = s.child),
              s.tag === 22 && s.memoizedState !== null
                ? kc(o)
                : u !== null
                ? ((u.return = s), (A = u))
                : kc(o);
        for (; i !== null; ) (A = i), fp(i), (i = i.sibling);
        (A = o), (Xo = l), (ve = a);
      }
      xc(e);
    } else
      o.subtreeFlags & 8772 && i !== null ? ((i.return = o), (A = i)) : xc(e);
  }
}
function xc(e) {
  for (; A !== null; ) {
    var t = A;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772)
          switch (t.tag) {
            case 0:
            case 11:
            case 15:
              ve || ns(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !ve)
                if (n === null) r.componentDidMount();
                else {
                  var o =
                    t.elementType === t.type
                      ? n.memoizedProps
                      : qe(t.type, n.memoizedProps);
                  r.componentDidUpdate(
                    o,
                    n.memoizedState,
                    r.__reactInternalSnapshotBeforeUpdate
                  );
                }
              var i = t.updateQueue;
              i !== null && sc(t, i, r);
              break;
            case 3:
              var s = t.updateQueue;
              if (s !== null) {
                if (((n = null), t.child !== null))
                  switch (t.child.tag) {
                    case 5:
                      n = t.child.stateNode;
                      break;
                    case 1:
                      n = t.child.stateNode;
                  }
                sc(t, s, n);
              }
              break;
            case 5:
              var l = t.stateNode;
              if (n === null && t.flags & 4) {
                n = l;
                var u = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    u.autoFocus && n.focus();
                    break;
                  case "img":
                    u.src && (n.src = u.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (t.memoizedState === null) {
                var a = t.alternate;
                if (a !== null) {
                  var f = a.memoizedState;
                  if (f !== null) {
                    var p = f.dehydrated;
                    p !== null && lo(p);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(O(163));
          }
        ve || (t.flags & 512 && $l(t));
      } catch (h) {
        te(t, t.return, h);
      }
    }
    if (t === e) {
      A = null;
      break;
    }
    if (((n = t.sibling), n !== null)) {
      (n.return = t.return), (A = n);
      break;
    }
    A = t.return;
  }
}
function Cc(e) {
  for (; A !== null; ) {
    var t = A;
    if (t === e) {
      A = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      (n.return = t.return), (A = n);
      break;
    }
    A = t.return;
  }
}
function kc(e) {
  for (; A !== null; ) {
    var t = A;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            ns(4, t);
          } catch (u) {
            te(t, n, u);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var o = t.return;
            try {
              r.componentDidMount();
            } catch (u) {
              te(t, o, u);
            }
          }
          var i = t.return;
          try {
            $l(t);
          } catch (u) {
            te(t, i, u);
          }
          break;
        case 5:
          var s = t.return;
          try {
            $l(t);
          } catch (u) {
            te(t, s, u);
          }
      }
    } catch (u) {
      te(t, t.return, u);
    }
    if (t === e) {
      A = null;
      break;
    }
    var l = t.sibling;
    if (l !== null) {
      (l.return = t.return), (A = l);
      break;
    }
    A = t.return;
  }
}
var Bv = Math.ceil,
  Di = Lt.ReactCurrentDispatcher,
  $u = Lt.ReactCurrentOwner,
  Ke = Lt.ReactCurrentBatchConfig,
  B = 0,
  ue = null,
  oe = null,
  ce = 0,
  Ae = 0,
  qn = ln(0),
  se = 0,
  wo = null,
  On = 0,
  rs = 0,
  Uu = 0,
  br = null,
  Pe = null,
  Bu = 0,
  wr = 1 / 0,
  St = null,
  Ii = !1,
  Vl = null,
  Jt = null,
  qo = !1,
  Qt = null,
  zi = 0,
  eo = 0,
  Hl = null,
  fi = -1,
  di = 0;
function Ee() {
  return B & 6 ? ne() : fi !== -1 ? fi : (fi = ne());
}
function Zt(e) {
  return e.mode & 1
    ? B & 2 && ce !== 0
      ? ce & -ce
      : kv.transition !== null
      ? (di === 0 && (di = Xf()), di)
      : ((e = H),
        e !== 0 || ((e = window.event), (e = e === void 0 ? 16 : nd(e.type))),
        e)
    : 1;
}
function nt(e, t, n, r) {
  if (50 < eo) throw ((eo = 0), (Hl = null), Error(O(185)));
  Oo(e, n, r),
    (!(B & 2) || e !== ue) &&
      (e === ue && (!(B & 2) && (rs |= n), se === 4 && jt(e, ce)),
      Re(e, r),
      n === 1 && B === 0 && !(t.mode & 1) && ((wr = ne() + 500), bi && un()));
}
function Re(e, t) {
  var n = e.callbackNode;
  km(e, t);
  var r = wi(e, e === ue ? ce : 0);
  if (r === 0)
    n !== null && Ma(n), (e.callbackNode = null), (e.callbackPriority = 0);
  else if (((t = r & -r), e.callbackPriority !== t)) {
    if ((n != null && Ma(n), t === 1))
      e.tag === 0 ? Cv(Pc.bind(null, e)) : Ed(Pc.bind(null, e)),
        wv(function () {
          !(B & 6) && un();
        }),
        (n = null);
    else {
      switch (qf(r)) {
        case 1:
          n = pu;
          break;
        case 4:
          n = Gf;
          break;
        case 16:
          n = gi;
          break;
        case 536870912:
          n = Yf;
          break;
        default:
          n = gi;
      }
      n = wp(n, dp.bind(null, e));
    }
    (e.callbackPriority = t), (e.callbackNode = n);
  }
}
function dp(e, t) {
  if (((fi = -1), (di = 0), B & 6)) throw Error(O(327));
  var n = e.callbackNode;
  if (nr() && e.callbackNode !== n) return null;
  var r = wi(e, e === ue ? ce : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = Fi(e, r);
  else {
    t = r;
    var o = B;
    B |= 2;
    var i = hp();
    (ue !== e || ce !== t) && ((St = null), (wr = ne() + 500), Cn(e, t));
    do
      try {
        Wv();
        break;
      } catch (l) {
        pp(e, l);
      }
    while (!0);
    Nu(),
      (Di.current = i),
      (B = o),
      oe !== null ? (t = 0) : ((ue = null), (ce = 0), (t = se));
  }
  if (t !== 0) {
    if (
      (t === 2 && ((o = vl(e)), o !== 0 && ((r = o), (t = Wl(e, o)))), t === 1)
    )
      throw ((n = wo), Cn(e, 0), jt(e, r), Re(e, ne()), n);
    if (t === 6) jt(e, r);
    else {
      if (
        ((o = e.current.alternate),
        !(r & 30) &&
          !Vv(o) &&
          ((t = Fi(e, r)),
          t === 2 && ((i = vl(e)), i !== 0 && ((r = i), (t = Wl(e, i)))),
          t === 1))
      )
        throw ((n = wo), Cn(e, 0), jt(e, r), Re(e, ne()), n);
      switch (((e.finishedWork = o), (e.finishedLanes = r), t)) {
        case 0:
        case 1:
          throw Error(O(345));
        case 2:
          mn(e, Pe, St);
          break;
        case 3:
          if (
            (jt(e, r), (r & 130023424) === r && ((t = Bu + 500 - ne()), 10 < t))
          ) {
            if (wi(e, 0) !== 0) break;
            if (((o = e.suspendedLanes), (o & r) !== r)) {
              Ee(), (e.pingedLanes |= e.suspendedLanes & o);
              break;
            }
            e.timeoutHandle = kl(mn.bind(null, e, Pe, St), t);
            break;
          }
          mn(e, Pe, St);
          break;
        case 4:
          if ((jt(e, r), (r & 4194240) === r)) break;
          for (t = e.eventTimes, o = -1; 0 < r; ) {
            var s = 31 - tt(r);
            (i = 1 << s), (s = t[s]), s > o && (o = s), (r &= ~i);
          }
          if (
            ((r = o),
            (r = ne() - r),
            (r =
              (120 > r
                ? 120
                : 480 > r
                ? 480
                : 1080 > r
                ? 1080
                : 1920 > r
                ? 1920
                : 3e3 > r
                ? 3e3
                : 4320 > r
                ? 4320
                : 1960 * Bv(r / 1960)) - r),
            10 < r)
          ) {
            e.timeoutHandle = kl(mn.bind(null, e, Pe, St), r);
            break;
          }
          mn(e, Pe, St);
          break;
        case 5:
          mn(e, Pe, St);
          break;
        default:
          throw Error(O(329));
      }
    }
  }
  return Re(e, ne()), e.callbackNode === n ? dp.bind(null, e) : null;
}
function Wl(e, t) {
  var n = br;
  return (
    e.current.memoizedState.isDehydrated && (Cn(e, t).flags |= 256),
    (e = Fi(e, t)),
    e !== 2 && ((t = Pe), (Pe = n), t !== null && Ql(t)),
    e
  );
}
function Ql(e) {
  Pe === null ? (Pe = e) : Pe.push.apply(Pe, e);
}
function Vv(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && ((n = n.stores), n !== null))
        for (var r = 0; r < n.length; r++) {
          var o = n[r],
            i = o.getSnapshot;
          o = o.value;
          try {
            if (!rt(i(), o)) return !1;
          } catch {
            return !1;
          }
        }
    }
    if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
      (n.return = t), (t = n);
    else {
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return !0;
        t = t.return;
      }
      (t.sibling.return = t.return), (t = t.sibling);
    }
  }
  return !0;
}
function jt(e, t) {
  for (
    t &= ~Uu,
      t &= ~rs,
      e.suspendedLanes |= t,
      e.pingedLanes &= ~t,
      e = e.expirationTimes;
    0 < t;

  ) {
    var n = 31 - tt(t),
      r = 1 << n;
    (e[n] = -1), (t &= ~r);
  }
}
function Pc(e) {
  if (B & 6) throw Error(O(327));
  nr();
  var t = wi(e, 0);
  if (!(t & 1)) return Re(e, ne()), null;
  var n = Fi(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = vl(e);
    r !== 0 && ((t = r), (n = Wl(e, r)));
  }
  if (n === 1) throw ((n = wo), Cn(e, 0), jt(e, t), Re(e, ne()), n);
  if (n === 6) throw Error(O(345));
  return (
    (e.finishedWork = e.current.alternate),
    (e.finishedLanes = t),
    mn(e, Pe, St),
    Re(e, ne()),
    null
  );
}
function Vu(e, t) {
  var n = B;
  B |= 1;
  try {
    return e(t);
  } finally {
    (B = n), B === 0 && ((wr = ne() + 500), bi && un());
  }
}
function Rn(e) {
  Qt !== null && Qt.tag === 0 && !(B & 6) && nr();
  var t = B;
  B |= 1;
  var n = Ke.transition,
    r = H;
  try {
    if (((Ke.transition = null), (H = 1), e)) return e();
  } finally {
    (H = r), (Ke.transition = n), (B = t), !(B & 6) && un();
  }
}
function Hu() {
  (Ae = qn.current), G(qn);
}
function Cn(e, t) {
  (e.finishedWork = null), (e.finishedLanes = 0);
  var n = e.timeoutHandle;
  if ((n !== -1 && ((e.timeoutHandle = -1), gv(n)), oe !== null))
    for (n = oe.return; n !== null; ) {
      var r = n;
      switch ((Cu(r), r.tag)) {
        case 1:
          (r = r.type.childContextTypes), r != null && ki();
          break;
        case 3:
          yr(), G(_e), G(ye), Lu();
          break;
        case 5:
          Au(r);
          break;
        case 4:
          yr();
          break;
        case 13:
          G(q);
          break;
        case 19:
          G(q);
          break;
        case 10:
          _u(r.type._context);
          break;
        case 22:
        case 23:
          Hu();
      }
      n = n.return;
    }
  if (
    ((ue = e),
    (oe = e = bt(e.current, null)),
    (ce = Ae = t),
    (se = 0),
    (wo = null),
    (Uu = rs = On = 0),
    (Pe = br = null),
    yn !== null)
  ) {
    for (t = 0; t < yn.length; t++)
      if (((n = yn[t]), (r = n.interleaved), r !== null)) {
        n.interleaved = null;
        var o = r.next,
          i = n.pending;
        if (i !== null) {
          var s = i.next;
          (i.next = o), (r.next = s);
        }
        n.pending = r;
      }
    yn = null;
  }
  return e;
}
function pp(e, t) {
  do {
    var n = oe;
    try {
      if ((Nu(), (ui.current = Mi), Li)) {
        for (var r = J.memoizedState; r !== null; ) {
          var o = r.queue;
          o !== null && (o.pending = null), (r = r.next);
        }
        Li = !1;
      }
      if (
        ((_n = 0),
        (le = ie = J = null),
        (Jr = !1),
        (vo = 0),
        ($u.current = null),
        n === null || n.return === null)
      ) {
        (se = 1), (wo = t), (oe = null);
        break;
      }
      e: {
        var i = e,
          s = n.return,
          l = n,
          u = t;
        if (
          ((t = ce),
          (l.flags |= 32768),
          u !== null && typeof u == "object" && typeof u.then == "function")
        ) {
          var a = u,
            f = l,
            p = f.tag;
          if (!(f.mode & 1) && (p === 0 || p === 11 || p === 15)) {
            var h = f.alternate;
            h
              ? ((f.updateQueue = h.updateQueue),
                (f.memoizedState = h.memoizedState),
                (f.lanes = h.lanes))
              : ((f.updateQueue = null), (f.memoizedState = null));
          }
          var y = dc(s);
          if (y !== null) {
            (y.flags &= -257),
              pc(y, s, l, i, t),
              y.mode & 1 && fc(i, a, t),
              (t = y),
              (u = a);
            var w = t.updateQueue;
            if (w === null) {
              var S = new Set();
              S.add(u), (t.updateQueue = S);
            } else w.add(u);
            break e;
          } else {
            if (!(t & 1)) {
              fc(i, a, t), Wu();
              break e;
            }
            u = Error(O(426));
          }
        } else if (Y && l.mode & 1) {
          var P = dc(s);
          if (P !== null) {
            !(P.flags & 65536) && (P.flags |= 256),
              pc(P, s, l, i, t),
              ku(gr(u, l));
            break e;
          }
        }
        (i = u = gr(u, l)),
          se !== 4 && (se = 2),
          br === null ? (br = [i]) : br.push(i),
          (i = s);
        do {
          switch (i.tag) {
            case 3:
              (i.flags |= 65536), (t &= -t), (i.lanes |= t);
              var m = qd(i, u, t);
              ic(i, m);
              break e;
            case 1:
              l = u;
              var c = i.type,
                d = i.stateNode;
              if (
                !(i.flags & 128) &&
                (typeof c.getDerivedStateFromError == "function" ||
                  (d !== null &&
                    typeof d.componentDidCatch == "function" &&
                    (Jt === null || !Jt.has(d))))
              ) {
                (i.flags |= 65536), (t &= -t), (i.lanes |= t);
                var v = Jd(i, l, t);
                ic(i, v);
                break e;
              }
          }
          i = i.return;
        } while (i !== null);
      }
      vp(n);
    } catch (E) {
      (t = E), oe === n && n !== null && (oe = n = n.return);
      continue;
    }
    break;
  } while (!0);
}
function hp() {
  var e = Di.current;
  return (Di.current = Mi), e === null ? Mi : e;
}
function Wu() {
  (se === 0 || se === 3 || se === 2) && (se = 4),
    ue === null || (!(On & 268435455) && !(rs & 268435455)) || jt(ue, ce);
}
function Fi(e, t) {
  var n = B;
  B |= 2;
  var r = hp();
  (ue !== e || ce !== t) && ((St = null), Cn(e, t));
  do
    try {
      Hv();
      break;
    } catch (o) {
      pp(e, o);
    }
  while (!0);
  if ((Nu(), (B = n), (Di.current = r), oe !== null)) throw Error(O(261));
  return (ue = null), (ce = 0), se;
}
function Hv() {
  for (; oe !== null; ) mp(oe);
}
function Wv() {
  for (; oe !== null && !mm(); ) mp(oe);
}
function mp(e) {
  var t = gp(e.alternate, e, Ae);
  (e.memoizedProps = e.pendingProps),
    t === null ? vp(e) : (oe = t),
    ($u.current = null);
}
function vp(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (((e = t.return), t.flags & 32768)) {
      if (((n = Fv(n, t)), n !== null)) {
        (n.flags &= 32767), (oe = n);
        return;
      }
      if (e !== null)
        (e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null);
      else {
        (se = 6), (oe = null);
        return;
      }
    } else if (((n = zv(n, t, Ae)), n !== null)) {
      oe = n;
      return;
    }
    if (((t = t.sibling), t !== null)) {
      oe = t;
      return;
    }
    oe = t = e;
  } while (t !== null);
  se === 0 && (se = 5);
}
function mn(e, t, n) {
  var r = H,
    o = Ke.transition;
  try {
    (Ke.transition = null), (H = 1), Qv(e, t, n, r);
  } finally {
    (Ke.transition = o), (H = r);
  }
  return null;
}
function Qv(e, t, n, r) {
  do nr();
  while (Qt !== null);
  if (B & 6) throw Error(O(327));
  n = e.finishedWork;
  var o = e.finishedLanes;
  if (n === null) return null;
  if (((e.finishedWork = null), (e.finishedLanes = 0), n === e.current))
    throw Error(O(177));
  (e.callbackNode = null), (e.callbackPriority = 0);
  var i = n.lanes | n.childLanes;
  if (
    (Pm(e, i),
    e === ue && ((oe = ue = null), (ce = 0)),
    (!(n.subtreeFlags & 2064) && !(n.flags & 2064)) ||
      qo ||
      ((qo = !0),
      wp(gi, function () {
        return nr(), null;
      })),
    (i = (n.flags & 15990) !== 0),
    n.subtreeFlags & 15990 || i)
  ) {
    (i = Ke.transition), (Ke.transition = null);
    var s = H;
    H = 1;
    var l = B;
    (B |= 4),
      ($u.current = null),
      $v(e, n),
      cp(n, e),
      fv(xl),
      (Si = !!El),
      (xl = El = null),
      (e.current = n),
      Uv(n),
      vm(),
      (B = l),
      (H = s),
      (Ke.transition = i);
  } else e.current = n;
  if (
    (qo && ((qo = !1), (Qt = e), (zi = o)),
    (i = e.pendingLanes),
    i === 0 && (Jt = null),
    wm(n.stateNode),
    Re(e, ne()),
    t !== null)
  )
    for (r = e.onRecoverableError, n = 0; n < t.length; n++)
      (o = t[n]), r(o.value, { componentStack: o.stack, digest: o.digest });
  if (Ii) throw ((Ii = !1), (e = Vl), (Vl = null), e);
  return (
    zi & 1 && e.tag !== 0 && nr(),
    (i = e.pendingLanes),
    i & 1 ? (e === Hl ? eo++ : ((eo = 0), (Hl = e))) : (eo = 0),
    un(),
    null
  );
}
function nr() {
  if (Qt !== null) {
    var e = qf(zi),
      t = Ke.transition,
      n = H;
    try {
      if (((Ke.transition = null), (H = 16 > e ? 16 : e), Qt === null))
        var r = !1;
      else {
        if (((e = Qt), (Qt = null), (zi = 0), B & 6)) throw Error(O(331));
        var o = B;
        for (B |= 4, A = e.current; A !== null; ) {
          var i = A,
            s = i.child;
          if (A.flags & 16) {
            var l = i.deletions;
            if (l !== null) {
              for (var u = 0; u < l.length; u++) {
                var a = l[u];
                for (A = a; A !== null; ) {
                  var f = A;
                  switch (f.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Zr(8, f, i);
                  }
                  var p = f.child;
                  if (p !== null) (p.return = f), (A = p);
                  else
                    for (; A !== null; ) {
                      f = A;
                      var h = f.sibling,
                        y = f.return;
                      if ((lp(f), f === a)) {
                        A = null;
                        break;
                      }
                      if (h !== null) {
                        (h.return = y), (A = h);
                        break;
                      }
                      A = y;
                    }
                }
              }
              var w = i.alternate;
              if (w !== null) {
                var S = w.child;
                if (S !== null) {
                  w.child = null;
                  do {
                    var P = S.sibling;
                    (S.sibling = null), (S = P);
                  } while (S !== null);
                }
              }
              A = i;
            }
          }
          if (i.subtreeFlags & 2064 && s !== null) (s.return = i), (A = s);
          else
            e: for (; A !== null; ) {
              if (((i = A), i.flags & 2048))
                switch (i.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Zr(9, i, i.return);
                }
              var m = i.sibling;
              if (m !== null) {
                (m.return = i.return), (A = m);
                break e;
              }
              A = i.return;
            }
        }
        var c = e.current;
        for (A = c; A !== null; ) {
          s = A;
          var d = s.child;
          if (s.subtreeFlags & 2064 && d !== null) (d.return = s), (A = d);
          else
            e: for (s = c; A !== null; ) {
              if (((l = A), l.flags & 2048))
                try {
                  switch (l.tag) {
                    case 0:
                    case 11:
                    case 15:
                      ns(9, l);
                  }
                } catch (E) {
                  te(l, l.return, E);
                }
              if (l === s) {
                A = null;
                break e;
              }
              var v = l.sibling;
              if (v !== null) {
                (v.return = l.return), (A = v);
                break e;
              }
              A = l.return;
            }
        }
        if (
          ((B = o), un(), dt && typeof dt.onPostCommitFiberRoot == "function")
        )
          try {
            dt.onPostCommitFiberRoot(Yi, e);
          } catch {}
        r = !0;
      }
      return r;
    } finally {
      (H = n), (Ke.transition = t);
    }
  }
  return !1;
}
function Nc(e, t, n) {
  (t = gr(n, t)),
    (t = qd(e, t, 1)),
    (e = qt(e, t, 1)),
    (t = Ee()),
    e !== null && (Oo(e, 1, t), Re(e, t));
}
function te(e, t, n) {
  if (e.tag === 3) Nc(e, e, n);
  else
    for (; t !== null; ) {
      if (t.tag === 3) {
        Nc(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (
          typeof t.type.getDerivedStateFromError == "function" ||
          (typeof r.componentDidCatch == "function" &&
            (Jt === null || !Jt.has(r)))
        ) {
          (e = gr(n, e)),
            (e = Jd(t, e, 1)),
            (t = qt(t, e, 1)),
            (e = Ee()),
            t !== null && (Oo(t, 1, e), Re(t, e));
          break;
        }
      }
      t = t.return;
    }
}
function Kv(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t),
    (t = Ee()),
    (e.pingedLanes |= e.suspendedLanes & n),
    ue === e &&
      (ce & n) === n &&
      (se === 4 || (se === 3 && (ce & 130023424) === ce && 500 > ne() - Bu)
        ? Cn(e, 0)
        : (Uu |= n)),
    Re(e, t);
}
function yp(e, t) {
  t === 0 &&
    (e.mode & 1
      ? ((t = Uo), (Uo <<= 1), !(Uo & 130023424) && (Uo = 4194304))
      : (t = 1));
  var n = Ee();
  (e = Ot(e, t)), e !== null && (Oo(e, t, n), Re(e, n));
}
function Gv(e) {
  var t = e.memoizedState,
    n = 0;
  t !== null && (n = t.retryLane), yp(e, n);
}
function Yv(e, t) {
  var n = 0;
  switch (e.tag) {
    case 13:
      var r = e.stateNode,
        o = e.memoizedState;
      o !== null && (n = o.retryLane);
      break;
    case 19:
      r = e.stateNode;
      break;
    default:
      throw Error(O(314));
  }
  r !== null && r.delete(t), yp(e, n);
}
var gp;
gp = function (e, t, n) {
  if (e !== null)
    if (e.memoizedProps !== t.pendingProps || _e.current) Ne = !0;
    else {
      if (!(e.lanes & n) && !(t.flags & 128)) return (Ne = !1), Iv(e, t, n);
      Ne = !!(e.flags & 131072);
    }
  else (Ne = !1), Y && t.flags & 1048576 && xd(t, _i, t.index);
  switch (((t.lanes = 0), t.tag)) {
    case 2:
      var r = t.type;
      ci(e, t), (e = t.pendingProps);
      var o = hr(t, ye.current);
      tr(t, n), (o = Du(null, t, r, e, o, n));
      var i = Iu();
      return (
        (t.flags |= 1),
        typeof o == "object" &&
        o !== null &&
        typeof o.render == "function" &&
        o.$$typeof === void 0
          ? ((t.tag = 1),
            (t.memoizedState = null),
            (t.updateQueue = null),
            Oe(r) ? ((i = !0), Pi(t)) : (i = !1),
            (t.memoizedState =
              o.state !== null && o.state !== void 0 ? o.state : null),
            Ru(t),
            (o.updater = ts),
            (t.stateNode = o),
            (o._reactInternals = t),
            Al(t, r, e, n),
            (t = Dl(null, t, r, !0, i, n)))
          : ((t.tag = 0), Y && i && xu(t), we(null, t, o, n), (t = t.child)),
        t
      );
    case 16:
      r = t.elementType;
      e: {
        switch (
          (ci(e, t),
          (e = t.pendingProps),
          (o = r._init),
          (r = o(r._payload)),
          (t.type = r),
          (o = t.tag = qv(r)),
          (e = qe(r, e)),
          o)
        ) {
          case 0:
            t = Ml(null, t, r, e, n);
            break e;
          case 1:
            t = vc(null, t, r, e, n);
            break e;
          case 11:
            t = hc(null, t, r, e, n);
            break e;
          case 14:
            t = mc(null, t, r, qe(r.type, e), n);
            break e;
        }
        throw Error(O(306, r, ""));
      }
      return t;
    case 0:
      return (
        (r = t.type),
        (o = t.pendingProps),
        (o = t.elementType === r ? o : qe(r, o)),
        Ml(e, t, r, o, n)
      );
    case 1:
      return (
        (r = t.type),
        (o = t.pendingProps),
        (o = t.elementType === r ? o : qe(r, o)),
        vc(e, t, r, o, n)
      );
    case 3:
      e: {
        if ((tp(t), e === null)) throw Error(O(387));
        (r = t.pendingProps),
          (i = t.memoizedState),
          (o = i.element),
          Od(e, t),
          Ti(t, r, null, n);
        var s = t.memoizedState;
        if (((r = s.element), i.isDehydrated))
          if (
            ((i = {
              element: r,
              isDehydrated: !1,
              cache: s.cache,
              pendingSuspenseBoundaries: s.pendingSuspenseBoundaries,
              transitions: s.transitions,
            }),
            (t.updateQueue.baseState = i),
            (t.memoizedState = i),
            t.flags & 256)
          ) {
            (o = gr(Error(O(423)), t)), (t = yc(e, t, r, n, o));
            break e;
          } else if (r !== o) {
            (o = gr(Error(O(424)), t)), (t = yc(e, t, r, n, o));
            break e;
          } else
            for (
              De = Xt(t.stateNode.containerInfo.firstChild),
                Ie = t,
                Y = !0,
                et = null,
                n = Nd(t, null, r, n),
                t.child = n;
              n;

            )
              (n.flags = (n.flags & -3) | 4096), (n = n.sibling);
        else {
          if ((mr(), r === o)) {
            t = Rt(e, t, n);
            break e;
          }
          we(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return (
        Rd(t),
        e === null && Ol(t),
        (r = t.type),
        (o = t.pendingProps),
        (i = e !== null ? e.memoizedProps : null),
        (s = o.children),
        Cl(r, o) ? (s = null) : i !== null && Cl(r, i) && (t.flags |= 32),
        ep(e, t),
        we(e, t, s, n),
        t.child
      );
    case 6:
      return e === null && Ol(t), null;
    case 13:
      return np(e, t, n);
    case 4:
      return (
        Tu(t, t.stateNode.containerInfo),
        (r = t.pendingProps),
        e === null ? (t.child = vr(t, null, r, n)) : we(e, t, r, n),
        t.child
      );
    case 11:
      return (
        (r = t.type),
        (o = t.pendingProps),
        (o = t.elementType === r ? o : qe(r, o)),
        hc(e, t, r, o, n)
      );
    case 7:
      return we(e, t, t.pendingProps, n), t.child;
    case 8:
      return we(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return we(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (
          ((r = t.type._context),
          (o = t.pendingProps),
          (i = t.memoizedProps),
          (s = o.value),
          Q(Oi, r._currentValue),
          (r._currentValue = s),
          i !== null)
        )
          if (rt(i.value, s)) {
            if (i.children === o.children && !_e.current) {
              t = Rt(e, t, n);
              break e;
            }
          } else
            for (i = t.child, i !== null && (i.return = t); i !== null; ) {
              var l = i.dependencies;
              if (l !== null) {
                s = i.child;
                for (var u = l.firstContext; u !== null; ) {
                  if (u.context === r) {
                    if (i.tag === 1) {
                      (u = Pt(-1, n & -n)), (u.tag = 2);
                      var a = i.updateQueue;
                      if (a !== null) {
                        a = a.shared;
                        var f = a.pending;
                        f === null
                          ? (u.next = u)
                          : ((u.next = f.next), (f.next = u)),
                          (a.pending = u);
                      }
                    }
                    (i.lanes |= n),
                      (u = i.alternate),
                      u !== null && (u.lanes |= n),
                      Rl(i.return, n, t),
                      (l.lanes |= n);
                    break;
                  }
                  u = u.next;
                }
              } else if (i.tag === 10) s = i.type === t.type ? null : i.child;
              else if (i.tag === 18) {
                if (((s = i.return), s === null)) throw Error(O(341));
                (s.lanes |= n),
                  (l = s.alternate),
                  l !== null && (l.lanes |= n),
                  Rl(s, n, t),
                  (s = i.sibling);
              } else s = i.child;
              if (s !== null) s.return = i;
              else
                for (s = i; s !== null; ) {
                  if (s === t) {
                    s = null;
                    break;
                  }
                  if (((i = s.sibling), i !== null)) {
                    (i.return = s.return), (s = i);
                    break;
                  }
                  s = s.return;
                }
              i = s;
            }
        we(e, t, o.children, n), (t = t.child);
      }
      return t;
    case 9:
      return (
        (o = t.type),
        (r = t.pendingProps.children),
        tr(t, n),
        (o = Ge(o)),
        (r = r(o)),
        (t.flags |= 1),
        we(e, t, r, n),
        t.child
      );
    case 14:
      return (
        (r = t.type),
        (o = qe(r, t.pendingProps)),
        (o = qe(r.type, o)),
        mc(e, t, r, o, n)
      );
    case 15:
      return Zd(e, t, t.type, t.pendingProps, n);
    case 17:
      return (
        (r = t.type),
        (o = t.pendingProps),
        (o = t.elementType === r ? o : qe(r, o)),
        ci(e, t),
        (t.tag = 1),
        Oe(r) ? ((e = !0), Pi(t)) : (e = !1),
        tr(t, n),
        Xd(t, r, o),
        Al(t, r, o, n),
        Dl(null, t, r, !0, e, n)
      );
    case 19:
      return rp(e, t, n);
    case 22:
      return bd(e, t, n);
  }
  throw Error(O(156, t.tag));
};
function wp(e, t) {
  return Kf(e, t);
}
function Xv(e, t, n, r) {
  (this.tag = e),
    (this.key = n),
    (this.sibling =
      this.child =
      this.return =
      this.stateNode =
      this.type =
      this.elementType =
        null),
    (this.index = 0),
    (this.ref = null),
    (this.pendingProps = t),
    (this.dependencies =
      this.memoizedState =
      this.updateQueue =
      this.memoizedProps =
        null),
    (this.mode = r),
    (this.subtreeFlags = this.flags = 0),
    (this.deletions = null),
    (this.childLanes = this.lanes = 0),
    (this.alternate = null);
}
function We(e, t, n, r) {
  return new Xv(e, t, n, r);
}
function Qu(e) {
  return (e = e.prototype), !(!e || !e.isReactComponent);
}
function qv(e) {
  if (typeof e == "function") return Qu(e) ? 1 : 0;
  if (e != null) {
    if (((e = e.$$typeof), e === cu)) return 11;
    if (e === fu) return 14;
  }
  return 2;
}
function bt(e, t) {
  var n = e.alternate;
  return (
    n === null
      ? ((n = We(e.tag, t, e.key, e.mode)),
        (n.elementType = e.elementType),
        (n.type = e.type),
        (n.stateNode = e.stateNode),
        (n.alternate = e),
        (e.alternate = n))
      : ((n.pendingProps = t),
        (n.type = e.type),
        (n.flags = 0),
        (n.subtreeFlags = 0),
        (n.deletions = null)),
    (n.flags = e.flags & 14680064),
    (n.childLanes = e.childLanes),
    (n.lanes = e.lanes),
    (n.child = e.child),
    (n.memoizedProps = e.memoizedProps),
    (n.memoizedState = e.memoizedState),
    (n.updateQueue = e.updateQueue),
    (t = e.dependencies),
    (n.dependencies =
      t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
    (n.sibling = e.sibling),
    (n.index = e.index),
    (n.ref = e.ref),
    n
  );
}
function pi(e, t, n, r, o, i) {
  var s = 2;
  if (((r = e), typeof e == "function")) Qu(e) && (s = 1);
  else if (typeof e == "string") s = 5;
  else
    e: switch (e) {
      case Un:
        return kn(n.children, o, i, t);
      case au:
        (s = 8), (o |= 8);
        break;
      case tl:
        return (
          (e = We(12, n, t, o | 2)), (e.elementType = tl), (e.lanes = i), e
        );
      case nl:
        return (e = We(13, n, t, o)), (e.elementType = nl), (e.lanes = i), e;
      case rl:
        return (e = We(19, n, t, o)), (e.elementType = rl), (e.lanes = i), e;
      case Rf:
        return os(n, o, i, t);
      default:
        if (typeof e == "object" && e !== null)
          switch (e.$$typeof) {
            case _f:
              s = 10;
              break e;
            case Of:
              s = 9;
              break e;
            case cu:
              s = 11;
              break e;
            case fu:
              s = 14;
              break e;
            case It:
              (s = 16), (r = null);
              break e;
          }
        throw Error(O(130, e == null ? e : typeof e, ""));
    }
  return (
    (t = We(s, n, t, o)), (t.elementType = e), (t.type = r), (t.lanes = i), t
  );
}
function kn(e, t, n, r) {
  return (e = We(7, e, r, t)), (e.lanes = n), e;
}
function os(e, t, n, r) {
  return (
    (e = We(22, e, r, t)),
    (e.elementType = Rf),
    (e.lanes = n),
    (e.stateNode = { isHidden: !1 }),
    e
  );
}
function Hs(e, t, n) {
  return (e = We(6, e, null, t)), (e.lanes = n), e;
}
function Ws(e, t, n) {
  return (
    (t = We(4, e.children !== null ? e.children : [], e.key, t)),
    (t.lanes = n),
    (t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation,
    }),
    t
  );
}
function Jv(e, t, n, r, o) {
  (this.tag = t),
    (this.containerInfo = e),
    (this.finishedWork =
      this.pingCache =
      this.current =
      this.pendingChildren =
        null),
    (this.timeoutHandle = -1),
    (this.callbackNode = this.pendingContext = this.context = null),
    (this.callbackPriority = 0),
    (this.eventTimes = ks(0)),
    (this.expirationTimes = ks(-1)),
    (this.entangledLanes =
      this.finishedLanes =
      this.mutableReadLanes =
      this.expiredLanes =
      this.pingedLanes =
      this.suspendedLanes =
      this.pendingLanes =
        0),
    (this.entanglements = ks(0)),
    (this.identifierPrefix = r),
    (this.onRecoverableError = o),
    (this.mutableSourceEagerHydrationData = null);
}
function Ku(e, t, n, r, o, i, s, l, u) {
  return (
    (e = new Jv(e, t, n, l, u)),
    t === 1 ? ((t = 1), i === !0 && (t |= 8)) : (t = 0),
    (i = We(3, null, null, t)),
    (e.current = i),
    (i.stateNode = e),
    (i.memoizedState = {
      element: r,
      isDehydrated: n,
      cache: null,
      transitions: null,
      pendingSuspenseBoundaries: null,
    }),
    Ru(i),
    e
  );
}
function Zv(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return {
    $$typeof: $n,
    key: r == null ? null : "" + r,
    children: e,
    containerInfo: t,
    implementation: n,
  };
}
function Sp(e) {
  if (!e) return tn;
  e = e._reactInternals;
  e: {
    if (Ln(e) !== e || e.tag !== 1) throw Error(O(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (Oe(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(O(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (Oe(n)) return Sd(e, n, t);
  }
  return t;
}
function Ep(e, t, n, r, o, i, s, l, u) {
  return (
    (e = Ku(n, r, !0, e, o, i, s, l, u)),
    (e.context = Sp(null)),
    (n = e.current),
    (r = Ee()),
    (o = Zt(n)),
    (i = Pt(r, o)),
    (i.callback = t ?? null),
    qt(n, i, o),
    (e.current.lanes = o),
    Oo(e, o, r),
    Re(e, r),
    e
  );
}
function is(e, t, n, r) {
  var o = t.current,
    i = Ee(),
    s = Zt(o);
  return (
    (n = Sp(n)),
    t.context === null ? (t.context = n) : (t.pendingContext = n),
    (t = Pt(i, s)),
    (t.payload = { element: e }),
    (r = r === void 0 ? null : r),
    r !== null && (t.callback = r),
    (e = qt(o, t, s)),
    e !== null && (nt(e, o, s, i), li(e, o, s)),
    s
  );
}
function ji(e) {
  if (((e = e.current), !e.child)) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function _c(e, t) {
  if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function Gu(e, t) {
  _c(e, t), (e = e.alternate) && _c(e, t);
}
function bv() {
  return null;
}
var xp =
  typeof reportError == "function"
    ? reportError
    : function (e) {
        console.error(e);
      };
function Yu(e) {
  this._internalRoot = e;
}
ss.prototype.render = Yu.prototype.render = function (e) {
  var t = this._internalRoot;
  if (t === null) throw Error(O(409));
  is(e, t, null, null);
};
ss.prototype.unmount = Yu.prototype.unmount = function () {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    Rn(function () {
      is(null, e, null, null);
    }),
      (t[_t] = null);
  }
};
function ss(e) {
  this._internalRoot = e;
}
ss.prototype.unstable_scheduleHydration = function (e) {
  if (e) {
    var t = bf();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < Ft.length && t !== 0 && t < Ft[n].priority; n++);
    Ft.splice(n, 0, e), n === 0 && td(e);
  }
};
function Xu(e) {
  return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
}
function ls(e) {
  return !(
    !e ||
    (e.nodeType !== 1 &&
      e.nodeType !== 9 &&
      e.nodeType !== 11 &&
      (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
  );
}
function Oc() {}
function ey(e, t, n, r, o) {
  if (o) {
    if (typeof r == "function") {
      var i = r;
      r = function () {
        var a = ji(s);
        i.call(a);
      };
    }
    var s = Ep(t, r, e, 0, null, !1, !1, "", Oc);
    return (
      (e._reactRootContainer = s),
      (e[_t] = s.current),
      co(e.nodeType === 8 ? e.parentNode : e),
      Rn(),
      s
    );
  }
  for (; (o = e.lastChild); ) e.removeChild(o);
  if (typeof r == "function") {
    var l = r;
    r = function () {
      var a = ji(u);
      l.call(a);
    };
  }
  var u = Ku(e, 0, !1, null, null, !1, !1, "", Oc);
  return (
    (e._reactRootContainer = u),
    (e[_t] = u.current),
    co(e.nodeType === 8 ? e.parentNode : e),
    Rn(function () {
      is(t, u, n, r);
    }),
    u
  );
}
function us(e, t, n, r, o) {
  var i = n._reactRootContainer;
  if (i) {
    var s = i;
    if (typeof o == "function") {
      var l = o;
      o = function () {
        var u = ji(s);
        l.call(u);
      };
    }
    is(t, s, e, o);
  } else s = ey(n, t, e, o, r);
  return ji(s);
}
Jf = function (e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = Wr(t.pendingLanes);
        n !== 0 &&
          (hu(t, n | 1), Re(t, ne()), !(B & 6) && ((wr = ne() + 500), un()));
      }
      break;
    case 13:
      Rn(function () {
        var r = Ot(e, 1);
        if (r !== null) {
          var o = Ee();
          nt(r, e, 1, o);
        }
      }),
        Gu(e, 1);
  }
};
mu = function (e) {
  if (e.tag === 13) {
    var t = Ot(e, 134217728);
    if (t !== null) {
      var n = Ee();
      nt(t, e, 134217728, n);
    }
    Gu(e, 134217728);
  }
};
Zf = function (e) {
  if (e.tag === 13) {
    var t = Zt(e),
      n = Ot(e, t);
    if (n !== null) {
      var r = Ee();
      nt(n, e, t, r);
    }
    Gu(e, t);
  }
};
bf = function () {
  return H;
};
ed = function (e, t) {
  var n = H;
  try {
    return (H = e), t();
  } finally {
    H = n;
  }
};
pl = function (e, t, n) {
  switch (t) {
    case "input":
      if ((sl(e, n), (t = n.name), n.type === "radio" && t != null)) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (
          n = n.querySelectorAll(
            "input[name=" + JSON.stringify("" + t) + '][type="radio"]'
          ),
            t = 0;
          t < n.length;
          t++
        ) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var o = Zi(r);
            if (!o) throw Error(O(90));
            Af(r), sl(r, o);
          }
        }
      }
      break;
    case "textarea":
      Mf(e, n);
      break;
    case "select":
      (t = n.value), t != null && Jn(e, !!n.multiple, t, !1);
  }
};
Uf = Vu;
Bf = Rn;
var ty = { usingClientEntryPoint: !1, Events: [To, Wn, Zi, jf, $f, Vu] },
  $r = {
    findFiberByHostInstance: vn,
    bundleType: 0,
    version: "18.3.1",
    rendererPackageName: "react-dom",
  },
  ny = {
    bundleType: $r.bundleType,
    version: $r.version,
    rendererPackageName: $r.rendererPackageName,
    rendererConfig: $r.rendererConfig,
    overrideHookState: null,
    overrideHookStateDeletePath: null,
    overrideHookStateRenamePath: null,
    overrideProps: null,
    overridePropsDeletePath: null,
    overridePropsRenamePath: null,
    setErrorHandler: null,
    setSuspenseHandler: null,
    scheduleUpdate: null,
    currentDispatcherRef: Lt.ReactCurrentDispatcher,
    findHostInstanceByFiber: function (e) {
      return (e = Wf(e)), e === null ? null : e.stateNode;
    },
    findFiberByHostInstance: $r.findFiberByHostInstance || bv,
    findHostInstancesForRefresh: null,
    scheduleRefresh: null,
    scheduleRoot: null,
    setRefreshHandler: null,
    getCurrentFiber: null,
    reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
  };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var Jo = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!Jo.isDisabled && Jo.supportsFiber)
    try {
      (Yi = Jo.inject(ny)), (dt = Jo);
    } catch {}
}
je.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ty;
je.createPortal = function (e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!Xu(t)) throw Error(O(200));
  return Zv(e, t, null, n);
};
je.createRoot = function (e, t) {
  if (!Xu(e)) throw Error(O(299));
  var n = !1,
    r = "",
    o = xp;
  return (
    t != null &&
      (t.unstable_strictMode === !0 && (n = !0),
      t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
      t.onRecoverableError !== void 0 && (o = t.onRecoverableError)),
    (t = Ku(e, 1, !1, null, null, n, !1, r, o)),
    (e[_t] = t.current),
    co(e.nodeType === 8 ? e.parentNode : e),
    new Yu(t)
  );
};
je.findDOMNode = function (e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function"
      ? Error(O(188))
      : ((e = Object.keys(e).join(",")), Error(O(268, e)));
  return (e = Wf(t)), (e = e === null ? null : e.stateNode), e;
};
je.flushSync = function (e) {
  return Rn(e);
};
je.hydrate = function (e, t, n) {
  if (!ls(t)) throw Error(O(200));
  return us(null, e, t, !0, n);
};
je.hydrateRoot = function (e, t, n) {
  if (!Xu(e)) throw Error(O(405));
  var r = (n != null && n.hydratedSources) || null,
    o = !1,
    i = "",
    s = xp;
  if (
    (n != null &&
      (n.unstable_strictMode === !0 && (o = !0),
      n.identifierPrefix !== void 0 && (i = n.identifierPrefix),
      n.onRecoverableError !== void 0 && (s = n.onRecoverableError)),
    (t = Ep(t, null, e, 1, n ?? null, o, !1, i, s)),
    (e[_t] = t.current),
    co(e),
    r)
  )
    for (e = 0; e < r.length; e++)
      (n = r[e]),
        (o = n._getVersion),
        (o = o(n._source)),
        t.mutableSourceEagerHydrationData == null
          ? (t.mutableSourceEagerHydrationData = [n, o])
          : t.mutableSourceEagerHydrationData.push(n, o);
  return new ss(t);
};
je.render = function (e, t, n) {
  if (!ls(t)) throw Error(O(200));
  return us(null, e, t, !1, n);
};
je.unmountComponentAtNode = function (e) {
  if (!ls(e)) throw Error(O(40));
  return e._reactRootContainer
    ? (Rn(function () {
        us(null, null, e, !1, function () {
          (e._reactRootContainer = null), (e[_t] = null);
        });
      }),
      !0)
    : !1;
};
je.unstable_batchedUpdates = Vu;
je.unstable_renderSubtreeIntoContainer = function (e, t, n, r) {
  if (!ls(n)) throw Error(O(200));
  if (e == null || e._reactInternals === void 0) throw Error(O(38));
  return us(e, t, n, !1, r);
};
je.version = "18.3.1-next-f1338f8080-20240426";
function Cp() {
  if (
    !(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    )
  )
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Cp);
    } catch (e) {
      console.error(e);
    }
}
Cp(), (Cf.exports = je);
var as = Cf.exports;
const b1 = tu(as);
var ry,
  Rc = as;
(ry = Ca.createRoot = Rc.createRoot), (Ca.hydrateRoot = Rc.hydrateRoot);
function oy(e, t) {
  typeof e == "function" ? e(t) : e != null && (e.current = t);
}
function kp(...e) {
  return (t) => e.forEach((n) => oy(n, t));
}
function Mn(...e) {
  return g.useCallback(kp(...e), e);
}
var an = g.forwardRef((e, t) => {
  const { children: n, ...r } = e,
    o = g.Children.toArray(n),
    i = o.find(iy);
  if (i) {
    const s = i.props.children,
      l = o.map((u) =>
        u === i
          ? g.Children.count(s) > 1
            ? g.Children.only(null)
            : g.isValidElement(s)
            ? s.props.children
            : null
          : u
      );
    return $.jsx(Kl, {
      ...r,
      ref: t,
      children: g.isValidElement(s) ? g.cloneElement(s, void 0, l) : null,
    });
  }
  return $.jsx(Kl, { ...r, ref: t, children: n });
});
an.displayName = "Slot";
var Kl = g.forwardRef((e, t) => {
  const { children: n, ...r } = e;
  if (g.isValidElement(n)) {
    const o = ly(n);
    return g.cloneElement(n, { ...sy(r, n.props), ref: t ? kp(t, o) : o });
  }
  return g.Children.count(n) > 1 ? g.Children.only(null) : null;
});
Kl.displayName = "SlotClone";
var Pp = ({ children: e }) => $.jsx($.Fragment, { children: e });
function iy(e) {
  return g.isValidElement(e) && e.type === Pp;
}
function sy(e, t) {
  const n = { ...t };
  for (const r in t) {
    const o = e[r],
      i = t[r];
    /^on[A-Z]/.test(r)
      ? o && i
        ? (n[r] = (...l) => {
            i(...l), o(...l);
          })
        : o && (n[r] = o)
      : r === "style"
      ? (n[r] = { ...o, ...i })
      : r === "className" && (n[r] = [o, i].filter(Boolean).join(" "));
  }
  return { ...e, ...n };
}
function ly(e) {
  var r, o;
  let t =
      (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null
        ? void 0
        : r.get,
    n = t && "isReactWarning" in t && t.isReactWarning;
  return n
    ? e.ref
    : ((t =
        (o = Object.getOwnPropertyDescriptor(e, "ref")) == null
          ? void 0
          : o.get),
      (n = t && "isReactWarning" in t && t.isReactWarning),
      n ? e.props.ref : e.props.ref || e.ref);
}
var uy = [
    "a",
    "button",
    "div",
    "form",
    "h2",
    "h3",
    "img",
    "input",
    "label",
    "li",
    "nav",
    "ol",
    "p",
    "span",
    "svg",
    "ul",
  ],
  Dn = uy.reduce((e, t) => {
    const n = g.forwardRef((r, o) => {
      const { asChild: i, ...s } = r,
        l = i ? an : t;
      return (
        typeof window < "u" && (window[Symbol.for("radix-ui")] = !0),
        $.jsx(l, { ...s, ref: o })
      );
    });
    return (n.displayName = `Primitive.${t}`), { ...e, [t]: n };
  }, {});
function ay(e, t) {
  e && as.flushSync(() => e.dispatchEvent(t));
}
var cy = "VisuallyHidden",
  qu = g.forwardRef((e, t) =>
    $.jsx(Dn.span, {
      ...e,
      ref: t,
      style: {
        position: "absolute",
        border: 0,
        width: 1,
        height: 1,
        padding: 0,
        margin: -1,
        overflow: "hidden",
        clip: "rect(0, 0, 0, 0)",
        whiteSpace: "nowrap",
        wordWrap: "normal",
        ...e.style,
      },
    })
  );
qu.displayName = cy;
var fy = qu,
  Np = { exports: {} };
/*!
	Copyright (c) 2018 Jed Watson.
	Licensed under the MIT License (MIT), see
	http://jedwatson.github.io/classnames
*/ (function (e) {
  (function () {
    var t = {}.hasOwnProperty;
    function n() {
      for (var i = "", s = 0; s < arguments.length; s++) {
        var l = arguments[s];
        l && (i = o(i, r(l)));
      }
      return i;
    }
    function r(i) {
      if (typeof i == "string" || typeof i == "number") return i;
      if (typeof i != "object") return "";
      if (Array.isArray(i)) return n.apply(null, i);
      if (
        i.toString !== Object.prototype.toString &&
        !i.toString.toString().includes("[native code]")
      )
        return i.toString();
      var s = "";
      for (var l in i) t.call(i, l) && i[l] && (s = o(s, l));
      return s;
    }
    function o(i, s) {
      return s ? (i ? i + " " + s : i + s) : i;
    }
    e.exports ? ((n.default = n), (e.exports = n)) : (window.classNames = n);
  })();
})(Np);
var dy = Np.exports;
const Qe = tu(dy);
function ew(e, t) {
  const n = g.createContext(t),
    r = (i) => {
      const { children: s, ...l } = i,
        u = g.useMemo(() => l, Object.values(l));
      return $.jsx(n.Provider, { value: u, children: s });
    };
  r.displayName = e + "Provider";
  function o(i) {
    const s = g.useContext(n);
    if (s) return s;
    if (t !== void 0) return t;
    throw new Error(`\`${i}\` must be used within \`${e}\``);
  }
  return [r, o];
}
function py(e, t = []) {
  let n = [];
  function r(i, s) {
    const l = g.createContext(s),
      u = n.length;
    n = [...n, s];
    const a = (p) => {
      var m;
      const { scope: h, children: y, ...w } = p,
        S = ((m = h == null ? void 0 : h[e]) == null ? void 0 : m[u]) || l,
        P = g.useMemo(() => w, Object.values(w));
      return $.jsx(S.Provider, { value: P, children: y });
    };
    a.displayName = i + "Provider";
    function f(p, h) {
      var S;
      const y = ((S = h == null ? void 0 : h[e]) == null ? void 0 : S[u]) || l,
        w = g.useContext(y);
      if (w) return w;
      if (s !== void 0) return s;
      throw new Error(`\`${p}\` must be used within \`${i}\``);
    }
    return [a, f];
  }
  const o = () => {
    const i = n.map((s) => g.createContext(s));
    return function (l) {
      const u = (l == null ? void 0 : l[e]) || i;
      return g.useMemo(() => ({ [`__scope${e}`]: { ...l, [e]: u } }), [l, u]);
    };
  };
  return (o.scopeName = e), [r, hy(o, ...t)];
}
function hy(...e) {
  const t = e[0];
  if (e.length === 1) return t;
  const n = () => {
    const r = e.map((o) => ({ useScope: o(), scopeName: o.scopeName }));
    return function (i) {
      const s = r.reduce((l, { useScope: u, scopeName: a }) => {
        const p = u(i)[`__scope${a}`];
        return { ...l, ...p };
      }, {});
      return g.useMemo(() => ({ [`__scope${t.scopeName}`]: s }), [s]);
    };
  };
  return (n.scopeName = t.scopeName), n;
}
function xt(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return function (o) {
    if ((e == null || e(o), n === !1 || !o.defaultPrevented))
      return t == null ? void 0 : t(o);
  };
}
var So =
  globalThis != null && globalThis.document ? g.useLayoutEffect : () => {};
function cs(e) {
  const t = g.useRef(e);
  return (
    g.useEffect(() => {
      t.current = e;
    }),
    g.useMemo(
      () =>
        (...n) => {
          var r;
          return (r = t.current) == null ? void 0 : r.call(t, ...n);
        },
      []
    )
  );
}
function my(e, t = globalThis == null ? void 0 : globalThis.document) {
  const n = cs(e);
  g.useEffect(() => {
    const r = (o) => {
      o.key === "Escape" && n(o);
    };
    return (
      t.addEventListener("keydown", r, { capture: !0 }),
      () => t.removeEventListener("keydown", r, { capture: !0 })
    );
  }, [n, t]);
}
var vy = "DismissableLayer",
  Gl = "dismissableLayer.update",
  yy = "dismissableLayer.pointerDownOutside",
  gy = "dismissableLayer.focusOutside",
  Tc,
  _p = g.createContext({
    layers: new Set(),
    layersWithOutsidePointerEventsDisabled: new Set(),
    branches: new Set(),
  }),
  Op = g.forwardRef((e, t) => {
    const {
        disableOutsidePointerEvents: n = !1,
        onEscapeKeyDown: r,
        onPointerDownOutside: o,
        onFocusOutside: i,
        onInteractOutside: s,
        onDismiss: l,
        ...u
      } = e,
      a = g.useContext(_p),
      [f, p] = g.useState(null),
      h =
        (f == null ? void 0 : f.ownerDocument) ??
        (globalThis == null ? void 0 : globalThis.document),
      [, y] = g.useState({}),
      w = Mn(t, (C) => p(C)),
      S = Array.from(a.layers),
      [P] = [...a.layersWithOutsidePointerEventsDisabled].slice(-1),
      m = S.indexOf(P),
      c = f ? S.indexOf(f) : -1,
      d = a.layersWithOutsidePointerEventsDisabled.size > 0,
      v = c >= m,
      E = Ey((C) => {
        const k = C.target,
          T = [...a.branches].some((R) => R.contains(k));
        !v ||
          T ||
          (o == null || o(C),
          s == null || s(C),
          C.defaultPrevented || l == null || l());
      }, h),
      x = xy((C) => {
        const k = C.target;
        [...a.branches].some((R) => R.contains(k)) ||
          (i == null || i(C),
          s == null || s(C),
          C.defaultPrevented || l == null || l());
      }, h);
    return (
      my((C) => {
        c === a.layers.size - 1 &&
          (r == null || r(C),
          !C.defaultPrevented && l && (C.preventDefault(), l()));
      }, h),
      g.useEffect(() => {
        if (f)
          return (
            n &&
              (a.layersWithOutsidePointerEventsDisabled.size === 0 &&
                ((Tc = h.body.style.pointerEvents),
                (h.body.style.pointerEvents = "none")),
              a.layersWithOutsidePointerEventsDisabled.add(f)),
            a.layers.add(f),
            Ac(),
            () => {
              n &&
                a.layersWithOutsidePointerEventsDisabled.size === 1 &&
                (h.body.style.pointerEvents = Tc);
            }
          );
      }, [f, h, n, a]),
      g.useEffect(
        () => () => {
          f &&
            (a.layers.delete(f),
            a.layersWithOutsidePointerEventsDisabled.delete(f),
            Ac());
        },
        [f, a]
      ),
      g.useEffect(() => {
        const C = () => y({});
        return (
          document.addEventListener(Gl, C),
          () => document.removeEventListener(Gl, C)
        );
      }, []),
      $.jsx(Dn.div, {
        ...u,
        ref: w,
        style: {
          pointerEvents: d ? (v ? "auto" : "none") : void 0,
          ...e.style,
        },
        onFocusCapture: xt(e.onFocusCapture, x.onFocusCapture),
        onBlurCapture: xt(e.onBlurCapture, x.onBlurCapture),
        onPointerDownCapture: xt(
          e.onPointerDownCapture,
          E.onPointerDownCapture
        ),
      })
    );
  });
Op.displayName = vy;
var wy = "DismissableLayerBranch",
  Sy = g.forwardRef((e, t) => {
    const n = g.useContext(_p),
      r = g.useRef(null),
      o = Mn(t, r);
    return (
      g.useEffect(() => {
        const i = r.current;
        if (i)
          return (
            n.branches.add(i),
            () => {
              n.branches.delete(i);
            }
          );
      }, [n.branches]),
      $.jsx(Dn.div, { ...e, ref: o })
    );
  });
Sy.displayName = wy;
function Ey(e, t = globalThis == null ? void 0 : globalThis.document) {
  const n = cs(e),
    r = g.useRef(!1),
    o = g.useRef(() => {});
  return (
    g.useEffect(() => {
      const i = (l) => {
          if (l.target && !r.current) {
            let u = function () {
              Rp(yy, n, a, { discrete: !0 });
            };
            const a = { originalEvent: l };
            l.pointerType === "touch"
              ? (t.removeEventListener("click", o.current),
                (o.current = u),
                t.addEventListener("click", o.current, { once: !0 }))
              : u();
          } else t.removeEventListener("click", o.current);
          r.current = !1;
        },
        s = window.setTimeout(() => {
          t.addEventListener("pointerdown", i);
        }, 0);
      return () => {
        window.clearTimeout(s),
          t.removeEventListener("pointerdown", i),
          t.removeEventListener("click", o.current);
      };
    }, [t, n]),
    { onPointerDownCapture: () => (r.current = !0) }
  );
}
function xy(e, t = globalThis == null ? void 0 : globalThis.document) {
  const n = cs(e),
    r = g.useRef(!1);
  return (
    g.useEffect(() => {
      const o = (i) => {
        i.target &&
          !r.current &&
          Rp(gy, n, { originalEvent: i }, { discrete: !1 });
      };
      return (
        t.addEventListener("focusin", o),
        () => t.removeEventListener("focusin", o)
      );
    }, [t, n]),
    {
      onFocusCapture: () => (r.current = !0),
      onBlurCapture: () => (r.current = !1),
    }
  );
}
function Ac() {
  const e = new CustomEvent(Gl);
  document.dispatchEvent(e);
}
function Rp(e, t, n, { discrete: r }) {
  const o = n.originalEvent.target,
    i = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: n });
  t && o.addEventListener(e, t, { once: !0 }),
    r ? ay(o, i) : o.dispatchEvent(i);
}
function Cy(e, t) {
  return g.useReducer((n, r) => t[n][r] ?? n, e);
}
var Tp = (e) => {
  const { present: t, children: n } = e,
    r = ky(t),
    o =
      typeof n == "function" ? n({ present: r.isPresent }) : g.Children.only(n),
    i = Mn(r.ref, Py(o));
  return typeof n == "function" || r.isPresent
    ? g.cloneElement(o, { ref: i })
    : null;
};
Tp.displayName = "Presence";
function ky(e) {
  const [t, n] = g.useState(),
    r = g.useRef({}),
    o = g.useRef(e),
    i = g.useRef("none"),
    s = e ? "mounted" : "unmounted",
    [l, u] = Cy(s, {
      mounted: { UNMOUNT: "unmounted", ANIMATION_OUT: "unmountSuspended" },
      unmountSuspended: { MOUNT: "mounted", ANIMATION_END: "unmounted" },
      unmounted: { MOUNT: "mounted" },
    });
  return (
    g.useEffect(() => {
      const a = Zo(r.current);
      i.current = l === "mounted" ? a : "none";
    }, [l]),
    So(() => {
      const a = r.current,
        f = o.current;
      if (f !== e) {
        const h = i.current,
          y = Zo(a);
        e
          ? u("MOUNT")
          : y === "none" || (a == null ? void 0 : a.display) === "none"
          ? u("UNMOUNT")
          : u(f && h !== y ? "ANIMATION_OUT" : "UNMOUNT"),
          (o.current = e);
      }
    }, [e, u]),
    So(() => {
      if (t) {
        let a;
        const f = t.ownerDocument.defaultView ?? window,
          p = (y) => {
            const S = Zo(r.current).includes(y.animationName);
            if (y.target === t && S && (u("ANIMATION_END"), !o.current)) {
              const P = t.style.animationFillMode;
              (t.style.animationFillMode = "forwards"),
                (a = f.setTimeout(() => {
                  t.style.animationFillMode === "forwards" &&
                    (t.style.animationFillMode = P);
                }));
            }
          },
          h = (y) => {
            y.target === t && (i.current = Zo(r.current));
          };
        return (
          t.addEventListener("animationstart", h),
          t.addEventListener("animationcancel", p),
          t.addEventListener("animationend", p),
          () => {
            f.clearTimeout(a),
              t.removeEventListener("animationstart", h),
              t.removeEventListener("animationcancel", p),
              t.removeEventListener("animationend", p);
          }
        );
      } else u("ANIMATION_END");
    }, [t, u]),
    {
      isPresent: ["mounted", "unmountSuspended"].includes(l),
      ref: g.useCallback((a) => {
        a && (r.current = getComputedStyle(a)), n(a);
      }, []),
    }
  );
}
function Zo(e) {
  return (e == null ? void 0 : e.animationName) || "none";
}
function Py(e) {
  var r, o;
  let t =
      (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null
        ? void 0
        : r.get,
    n = t && "isReactWarning" in t && t.isReactWarning;
  return n
    ? e.ref
    : ((t =
        (o = Object.getOwnPropertyDescriptor(e, "ref")) == null
          ? void 0
          : o.get),
      (n = t && "isReactWarning" in t && t.isReactWarning),
      n ? e.props.ref : e.props.ref || e.ref);
}
const Pr = { asChild: { type: "boolean" } },
  Ny = {
    width: {
      type: "string",
      className: "rt-r-w",
      customProperties: ["--width"],
      responsive: !0,
    },
    minWidth: {
      type: "string",
      className: "rt-r-min-w",
      customProperties: ["--min-width"],
      responsive: !0,
    },
    maxWidth: {
      type: "string",
      className: "rt-r-max-w",
      customProperties: ["--max-width"],
      responsive: !0,
    },
  },
  _y = {
    height: {
      type: "string",
      className: "rt-r-h",
      customProperties: ["--height"],
      responsive: !0,
    },
    minHeight: {
      type: "string",
      className: "rt-r-min-h",
      customProperties: ["--min-height"],
      responsive: !0,
    },
    maxHeight: {
      type: "string",
      className: "rt-r-max-h",
      customProperties: ["--max-height"],
      responsive: !0,
    },
  },
  Ju = [
    "gray",
    "gold",
    "bronze",
    "brown",
    "yellow",
    "amber",
    "orange",
    "tomato",
    "red",
    "ruby",
    "crimson",
    "pink",
    "plum",
    "purple",
    "violet",
    "iris",
    "indigo",
    "blue",
    "cyan",
    "teal",
    "jade",
    "green",
    "grass",
    "lime",
    "mint",
    "sky",
  ],
  Oy = ["auto", "gray", "mauve", "slate", "sage", "olive", "sand"],
  Ry = { color: { type: "enum", values: Ju, default: void 0 } },
  Ty = { color: { type: "enum", values: Ju, default: "" } },
  Ap = {
    highContrast: {
      type: "boolean",
      className: "rt-high-contrast",
      default: void 0,
    },
  },
  Ay = ["normal", "start", "end", "both"],
  Ly = {
    trim: { type: "enum", className: "rt-r-lt", values: Ay, responsive: !0 },
  },
  My = ["left", "center", "right"],
  Dy = {
    align: { type: "enum", className: "rt-r-ta", values: My, responsive: !0 },
  },
  Iy = ["wrap", "nowrap", "pretty", "balance"],
  zy = {
    wrap: { type: "enum", className: "rt-r-tw", values: Iy, responsive: !0 },
  },
  Fy = { truncate: { type: "boolean", className: "rt-truncate" } },
  jy = ["light", "regular", "medium", "bold"],
  $y = {
    weight: {
      type: "enum",
      className: "rt-r-weight",
      values: jy,
      responsive: !0,
    },
  },
  Zu = ["initial", "xs", "sm", "md", "lg", "xl"];
function Lp(e, t) {
  return Object.prototype.hasOwnProperty.call(e, t);
}
function to(e) {
  return typeof e == "object" && Object.keys(e).some((t) => Zu.includes(t));
}
function Uy({ className: e, customProperties: t, ...n }) {
  const r = Mp({ allowArbitraryValues: !0, className: e, ...n }),
    o = By({ customProperties: t, ...n });
  return [r, o];
}
function Mp({
  allowArbitraryValues: e,
  value: t,
  className: n,
  propValues: r,
  parseValue: o = (i) => i,
}) {
  const i = [];
  if (t) {
    if (typeof t == "string" && r.includes(t)) return Lc(n, t, o);
    if (to(t)) {
      const s = t;
      for (const l in s) {
        if (!Lp(s, l) || !Zu.includes(l)) continue;
        const u = s[l];
        if (u !== void 0) {
          if (r.includes(u)) {
            const a = Lc(n, u, o),
              f = l === "initial" ? a : `${l}:${a}`;
            i.push(f);
          } else if (e) {
            const a = l === "initial" ? n : `${l}:${n}`;
            i.push(a);
          }
        }
      }
      return i.join(" ");
    }
    if (e) return n;
  }
}
function Lc(e, t, n) {
  const r = e ? "-" : "",
    o = n(t),
    i = o == null ? void 0 : o.startsWith("-"),
    s = i ? "-" : "",
    l = i ? (o == null ? void 0 : o.substring(1)) : o;
  return `${s}${e}${r}${l}`;
}
function By({
  customProperties: e,
  value: t,
  propValues: n,
  parseValue: r = (o) => o,
}) {
  let o = {};
  if (!(!t || (typeof t == "string" && n.includes(t)))) {
    if (
      (typeof t == "string" && (o = Object.fromEntries(e.map((i) => [i, t]))),
      to(t))
    ) {
      const i = t;
      for (const s in i) {
        if (!Lp(i, s) || !Zu.includes(s)) continue;
        const l = i[s];
        if (!n.includes(l))
          for (const u of e)
            o = { [s === "initial" ? u : `${u}-${s}`]: l, ...o };
      }
    }
    for (const i in o) {
      const s = o[i];
      s !== void 0 && (o[i] = r(s));
    }
    return o;
  }
}
function Mc(...e) {
  let t = {};
  for (const n of e) n && (t = { ...t, ...n });
  return Object.keys(t).length ? t : void 0;
}
function Vy(...e) {
  return Object.assign({}, ...e);
}
function Nr(e, ...t) {
  let n, r;
  const o = { ...e },
    i = Vy(...t);
  for (const s in i) {
    let l = o[s];
    const u = i[s];
    if (
      (u.default !== void 0 && l === void 0 && (l = u.default),
      u.type === "enum" &&
        ![u.default, ...u.values].includes(l) &&
        !to(l) &&
        (l = u.default),
      (o[s] = l),
      "className" in u && u.className)
    ) {
      delete o[s];
      const a = "responsive" in u;
      if (!l || (to(l) && !a)) continue;
      if (
        (to(l) &&
          (u.default !== void 0 &&
            l.initial === void 0 &&
            (l.initial = u.default),
          u.type === "enum" &&
            ([u.default, ...u.values].includes(l.initial) ||
              (l.initial = u.default))),
        u.type === "enum")
      ) {
        const f = Mp({
          allowArbitraryValues: !1,
          value: l,
          className: u.className,
          propValues: u.values,
          parseValue: u.parseValue,
        });
        n = Qe(n, f);
        continue;
      }
      if (u.type === "string" || u.type === "enum | string") {
        const f = u.type === "string" ? [] : u.values,
          [p, h] = Uy({
            className: u.className,
            customProperties: u.customProperties,
            propValues: f,
            parseValue: u.parseValue,
            value: l,
          });
        (r = Mc(r, h)), (n = Qe(n, p));
        continue;
      }
      if (u.type === "boolean" && l) {
        n = Qe(n, u.className);
        continue;
      }
    }
  }
  return (o.className = Qe(n, e.className)), (o.style = Mc(r, e.style)), o;
}
const fn = [
    "0",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "-1",
    "-2",
    "-3",
    "-4",
    "-5",
    "-6",
    "-7",
    "-8",
    "-9",
  ],
  _r = {
    m: {
      type: "enum | string",
      values: fn,
      responsive: !0,
      className: "rt-r-m",
      customProperties: ["--m"],
    },
    mx: {
      type: "enum | string",
      values: fn,
      responsive: !0,
      className: "rt-r-mx",
      customProperties: ["--ml", "--mr"],
    },
    my: {
      type: "enum | string",
      values: fn,
      responsive: !0,
      className: "rt-r-my",
      customProperties: ["--mt", "--mb"],
    },
    mt: {
      type: "enum | string",
      values: fn,
      responsive: !0,
      className: "rt-r-mt",
      customProperties: ["--mt"],
    },
    mr: {
      type: "enum | string",
      values: fn,
      responsive: !0,
      className: "rt-r-mr",
      customProperties: ["--mr"],
    },
    mb: {
      type: "enum | string",
      values: fn,
      responsive: !0,
      className: "rt-r-mb",
      customProperties: ["--mb"],
    },
    ml: {
      type: "enum | string",
      values: fn,
      responsive: !0,
      className: "rt-r-ml",
      customProperties: ["--ml"],
    },
  },
  Hy = ["span", "div", "label", "p"],
  Wy = ["1", "2", "3", "4", "5", "6", "7", "8", "9"],
  Qy = {
    as: { type: "enum", values: Hy, default: "span" },
    ...Pr,
    size: { type: "enum", className: "rt-r-size", values: Wy, responsive: !0 },
    ...$y,
    ...Dy,
    ...Ly,
    ...Fy,
    ...zy,
    ...Ry,
    ...Ap,
  },
  Ky = g.forwardRef((e, t) => {
    const {
      children: n,
      className: r,
      asChild: o,
      as: i = "span",
      color: s,
      ...l
    } = Nr(e, Qy, _r);
    return g.createElement(
      an,
      { "data-accent-color": s, ...l, ref: t, className: Qe("rt-Text", r) },
      o ? n : g.createElement(i, null, n)
    );
  });
Ky.displayName = "Text";
const Gy = ["top", "right", "bottom", "left"],
  nn = Math.min,
  Me = Math.max,
  $i = Math.round,
  bo = Math.floor,
  ht = (e) => ({ x: e, y: e }),
  Yy = { left: "right", right: "left", bottom: "top", top: "bottom" },
  Xy = { start: "end", end: "start" };
function Yl(e, t, n) {
  return Me(e, nn(t, n));
}
function Tt(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function At(e) {
  return e.split("-")[0];
}
function Or(e) {
  return e.split("-")[1];
}
function bu(e) {
  return e === "x" ? "y" : "x";
}
function ea(e) {
  return e === "y" ? "height" : "width";
}
function rn(e) {
  return ["top", "bottom"].includes(At(e)) ? "y" : "x";
}
function ta(e) {
  return bu(rn(e));
}
function qy(e, t, n) {
  n === void 0 && (n = !1);
  const r = Or(e),
    o = ta(e),
    i = ea(o);
  let s =
    o === "x"
      ? r === (n ? "end" : "start")
        ? "right"
        : "left"
      : r === "start"
      ? "bottom"
      : "top";
  return t.reference[i] > t.floating[i] && (s = Ui(s)), [s, Ui(s)];
}
function Jy(e) {
  const t = Ui(e);
  return [Xl(e), t, Xl(t)];
}
function Xl(e) {
  return e.replace(/start|end/g, (t) => Xy[t]);
}
function Zy(e, t, n) {
  const r = ["left", "right"],
    o = ["right", "left"],
    i = ["top", "bottom"],
    s = ["bottom", "top"];
  switch (e) {
    case "top":
    case "bottom":
      return n ? (t ? o : r) : t ? r : o;
    case "left":
    case "right":
      return t ? i : s;
    default:
      return [];
  }
}
function by(e, t, n, r) {
  const o = Or(e);
  let i = Zy(At(e), n === "start", r);
  return (
    o && ((i = i.map((s) => s + "-" + o)), t && (i = i.concat(i.map(Xl)))), i
  );
}
function Ui(e) {
  return e.replace(/left|right|bottom|top/g, (t) => Yy[t]);
}
function eg(e) {
  return { top: 0, right: 0, bottom: 0, left: 0, ...e };
}
function Dp(e) {
  return typeof e != "number"
    ? eg(e)
    : { top: e, right: e, bottom: e, left: e };
}
function Bi(e) {
  const { x: t, y: n, width: r, height: o } = e;
  return {
    width: r,
    height: o,
    top: n,
    left: t,
    right: t + r,
    bottom: n + o,
    x: t,
    y: n,
  };
}
function Dc(e, t, n) {
  let { reference: r, floating: o } = e;
  const i = rn(t),
    s = ta(t),
    l = ea(s),
    u = At(t),
    a = i === "y",
    f = r.x + r.width / 2 - o.width / 2,
    p = r.y + r.height / 2 - o.height / 2,
    h = r[l] / 2 - o[l] / 2;
  let y;
  switch (u) {
    case "top":
      y = { x: f, y: r.y - o.height };
      break;
    case "bottom":
      y = { x: f, y: r.y + r.height };
      break;
    case "right":
      y = { x: r.x + r.width, y: p };
      break;
    case "left":
      y = { x: r.x - o.width, y: p };
      break;
    default:
      y = { x: r.x, y: r.y };
  }
  switch (Or(t)) {
    case "start":
      y[s] -= h * (n && a ? -1 : 1);
      break;
    case "end":
      y[s] += h * (n && a ? -1 : 1);
      break;
  }
  return y;
}
const tg = async (e, t, n) => {
  const {
      placement: r = "bottom",
      strategy: o = "absolute",
      middleware: i = [],
      platform: s,
    } = n,
    l = i.filter(Boolean),
    u = await (s.isRTL == null ? void 0 : s.isRTL(t));
  let a = await s.getElementRects({ reference: e, floating: t, strategy: o }),
    { x: f, y: p } = Dc(a, r, u),
    h = r,
    y = {},
    w = 0;
  for (let S = 0; S < l.length; S++) {
    const { name: P, fn: m } = l[S],
      {
        x: c,
        y: d,
        data: v,
        reset: E,
      } = await m({
        x: f,
        y: p,
        initialPlacement: r,
        placement: h,
        strategy: o,
        middlewareData: y,
        rects: a,
        platform: s,
        elements: { reference: e, floating: t },
      });
    (f = c ?? f),
      (p = d ?? p),
      (y = { ...y, [P]: { ...y[P], ...v } }),
      E &&
        w <= 50 &&
        (w++,
        typeof E == "object" &&
          (E.placement && (h = E.placement),
          E.rects &&
            (a =
              E.rects === !0
                ? await s.getElementRects({
                    reference: e,
                    floating: t,
                    strategy: o,
                  })
                : E.rects),
          ({ x: f, y: p } = Dc(a, h, u))),
        (S = -1));
  }
  return { x: f, y: p, placement: h, strategy: o, middlewareData: y };
};
async function Eo(e, t) {
  var n;
  t === void 0 && (t = {});
  const { x: r, y: o, platform: i, rects: s, elements: l, strategy: u } = e,
    {
      boundary: a = "clippingAncestors",
      rootBoundary: f = "viewport",
      elementContext: p = "floating",
      altBoundary: h = !1,
      padding: y = 0,
    } = Tt(t, e),
    w = Dp(y),
    P = l[h ? (p === "floating" ? "reference" : "floating") : p],
    m = Bi(
      await i.getClippingRect({
        element:
          (n = await (i.isElement == null ? void 0 : i.isElement(P))) == null ||
          n
            ? P
            : P.contextElement ||
              (await (i.getDocumentElement == null
                ? void 0
                : i.getDocumentElement(l.floating))),
        boundary: a,
        rootBoundary: f,
        strategy: u,
      })
    ),
    c =
      p === "floating"
        ? { x: r, y: o, width: s.floating.width, height: s.floating.height }
        : s.reference,
    d = await (i.getOffsetParent == null
      ? void 0
      : i.getOffsetParent(l.floating)),
    v = (await (i.isElement == null ? void 0 : i.isElement(d)))
      ? (await (i.getScale == null ? void 0 : i.getScale(d))) || { x: 1, y: 1 }
      : { x: 1, y: 1 },
    E = Bi(
      i.convertOffsetParentRelativeRectToViewportRelativeRect
        ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
            elements: l,
            rect: c,
            offsetParent: d,
            strategy: u,
          })
        : c
    );
  return {
    top: (m.top - E.top + w.top) / v.y,
    bottom: (E.bottom - m.bottom + w.bottom) / v.y,
    left: (m.left - E.left + w.left) / v.x,
    right: (E.right - m.right + w.right) / v.x,
  };
}
const ng = (e) => ({
    name: "arrow",
    options: e,
    async fn(t) {
      const {
          x: n,
          y: r,
          placement: o,
          rects: i,
          platform: s,
          elements: l,
          middlewareData: u,
        } = t,
        { element: a, padding: f = 0 } = Tt(e, t) || {};
      if (a == null) return {};
      const p = Dp(f),
        h = { x: n, y: r },
        y = ta(o),
        w = ea(y),
        S = await s.getDimensions(a),
        P = y === "y",
        m = P ? "top" : "left",
        c = P ? "bottom" : "right",
        d = P ? "clientHeight" : "clientWidth",
        v = i.reference[w] + i.reference[y] - h[y] - i.floating[w],
        E = h[y] - i.reference[y],
        x = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(a));
      let C = x ? x[d] : 0;
      (!C || !(await (s.isElement == null ? void 0 : s.isElement(x)))) &&
        (C = l.floating[d] || i.floating[w]);
      const k = v / 2 - E / 2,
        T = C / 2 - S[w] / 2 - 1,
        R = nn(p[m], T),
        I = nn(p[c], T),
        D = R,
        j = C - S[w] - I,
        z = C / 2 - S[w] / 2 + k,
        ke = Yl(D, z, j),
        X =
          !u.arrow &&
          Or(o) != null &&
          z !== ke &&
          i.reference[w] / 2 - (z < D ? R : I) - S[w] / 2 < 0,
        b = X ? (z < D ? z - D : z - j) : 0;
      return {
        [y]: h[y] + b,
        data: {
          [y]: ke,
          centerOffset: z - ke - b,
          ...(X && { alignmentOffset: b }),
        },
        reset: X,
      };
    },
  }),
  rg = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        name: "flip",
        options: e,
        async fn(t) {
          var n, r;
          const {
              placement: o,
              middlewareData: i,
              rects: s,
              initialPlacement: l,
              platform: u,
              elements: a,
            } = t,
            {
              mainAxis: f = !0,
              crossAxis: p = !0,
              fallbackPlacements: h,
              fallbackStrategy: y = "bestFit",
              fallbackAxisSideDirection: w = "none",
              flipAlignment: S = !0,
              ...P
            } = Tt(e, t);
          if ((n = i.arrow) != null && n.alignmentOffset) return {};
          const m = At(o),
            c = rn(l),
            d = At(l) === l,
            v = await (u.isRTL == null ? void 0 : u.isRTL(a.floating)),
            E = h || (d || !S ? [Ui(l)] : Jy(l)),
            x = w !== "none";
          !h && x && E.push(...by(l, S, w, v));
          const C = [l, ...E],
            k = await Eo(t, P),
            T = [];
          let R = ((r = i.flip) == null ? void 0 : r.overflows) || [];
          if ((f && T.push(k[m]), p)) {
            const z = qy(o, s, v);
            T.push(k[z[0]], k[z[1]]);
          }
          if (
            ((R = [...R, { placement: o, overflows: T }]),
            !T.every((z) => z <= 0))
          ) {
            var I, D;
            const z = (((I = i.flip) == null ? void 0 : I.index) || 0) + 1,
              ke = C[z];
            if (ke)
              return {
                data: { index: z, overflows: R },
                reset: { placement: ke },
              };
            let X =
              (D = R.filter((b) => b.overflows[0] <= 0).sort(
                (b, _) => b.overflows[1] - _.overflows[1]
              )[0]) == null
                ? void 0
                : D.placement;
            if (!X)
              switch (y) {
                case "bestFit": {
                  var j;
                  const b =
                    (j = R.filter((_) => {
                      if (x) {
                        const L = rn(_.placement);
                        return L === c || L === "y";
                      }
                      return !0;
                    })
                      .map((_) => [
                        _.placement,
                        _.overflows
                          .filter((L) => L > 0)
                          .reduce((L, M) => L + M, 0),
                      ])
                      .sort((_, L) => _[1] - L[1])[0]) == null
                      ? void 0
                      : j[0];
                  b && (X = b);
                  break;
                }
                case "initialPlacement":
                  X = l;
                  break;
              }
            if (o !== X) return { reset: { placement: X } };
          }
          return {};
        },
      }
    );
  };
function Ic(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width,
  };
}
function zc(e) {
  return Gy.some((t) => e[t] >= 0);
}
const og = function (e) {
  return (
    e === void 0 && (e = {}),
    {
      name: "hide",
      options: e,
      async fn(t) {
        const { rects: n } = t,
          { strategy: r = "referenceHidden", ...o } = Tt(e, t);
        switch (r) {
          case "referenceHidden": {
            const i = await Eo(t, { ...o, elementContext: "reference" }),
              s = Ic(i, n.reference);
            return {
              data: { referenceHiddenOffsets: s, referenceHidden: zc(s) },
            };
          }
          case "escaped": {
            const i = await Eo(t, { ...o, altBoundary: !0 }),
              s = Ic(i, n.floating);
            return { data: { escapedOffsets: s, escaped: zc(s) } };
          }
          default:
            return {};
        }
      },
    }
  );
};
async function ig(e, t) {
  const { placement: n, platform: r, elements: o } = e,
    i = await (r.isRTL == null ? void 0 : r.isRTL(o.floating)),
    s = At(n),
    l = Or(n),
    u = rn(n) === "y",
    a = ["left", "top"].includes(s) ? -1 : 1,
    f = i && u ? -1 : 1,
    p = Tt(t, e);
  let {
    mainAxis: h,
    crossAxis: y,
    alignmentAxis: w,
  } = typeof p == "number"
    ? { mainAxis: p, crossAxis: 0, alignmentAxis: null }
    : {
        mainAxis: p.mainAxis || 0,
        crossAxis: p.crossAxis || 0,
        alignmentAxis: p.alignmentAxis,
      };
  return (
    l && typeof w == "number" && (y = l === "end" ? w * -1 : w),
    u ? { x: y * f, y: h * a } : { x: h * a, y: y * f }
  );
}
const sg = function (e) {
    return (
      e === void 0 && (e = 0),
      {
        name: "offset",
        options: e,
        async fn(t) {
          var n, r;
          const { x: o, y: i, placement: s, middlewareData: l } = t,
            u = await ig(t, e);
          return s === ((n = l.offset) == null ? void 0 : n.placement) &&
            (r = l.arrow) != null &&
            r.alignmentOffset
            ? {}
            : { x: o + u.x, y: i + u.y, data: { ...u, placement: s } };
        },
      }
    );
  },
  lg = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        name: "shift",
        options: e,
        async fn(t) {
          const { x: n, y: r, placement: o } = t,
            {
              mainAxis: i = !0,
              crossAxis: s = !1,
              limiter: l = {
                fn: (P) => {
                  let { x: m, y: c } = P;
                  return { x: m, y: c };
                },
              },
              ...u
            } = Tt(e, t),
            a = { x: n, y: r },
            f = await Eo(t, u),
            p = rn(At(o)),
            h = bu(p);
          let y = a[h],
            w = a[p];
          if (i) {
            const P = h === "y" ? "top" : "left",
              m = h === "y" ? "bottom" : "right",
              c = y + f[P],
              d = y - f[m];
            y = Yl(c, y, d);
          }
          if (s) {
            const P = p === "y" ? "top" : "left",
              m = p === "y" ? "bottom" : "right",
              c = w + f[P],
              d = w - f[m];
            w = Yl(c, w, d);
          }
          const S = l.fn({ ...t, [h]: y, [p]: w });
          return {
            ...S,
            data: { x: S.x - n, y: S.y - r, enabled: { [h]: i, [p]: s } },
          };
        },
      }
    );
  },
  ug = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        options: e,
        fn(t) {
          const { x: n, y: r, placement: o, rects: i, middlewareData: s } = t,
            { offset: l = 0, mainAxis: u = !0, crossAxis: a = !0 } = Tt(e, t),
            f = { x: n, y: r },
            p = rn(o),
            h = bu(p);
          let y = f[h],
            w = f[p];
          const S = Tt(l, t),
            P =
              typeof S == "number"
                ? { mainAxis: S, crossAxis: 0 }
                : { mainAxis: 0, crossAxis: 0, ...S };
          if (u) {
            const d = h === "y" ? "height" : "width",
              v = i.reference[h] - i.floating[d] + P.mainAxis,
              E = i.reference[h] + i.reference[d] - P.mainAxis;
            y < v ? (y = v) : y > E && (y = E);
          }
          if (a) {
            var m, c;
            const d = h === "y" ? "width" : "height",
              v = ["top", "left"].includes(At(o)),
              E =
                i.reference[p] -
                i.floating[d] +
                ((v && ((m = s.offset) == null ? void 0 : m[p])) || 0) +
                (v ? 0 : P.crossAxis),
              x =
                i.reference[p] +
                i.reference[d] +
                (v ? 0 : ((c = s.offset) == null ? void 0 : c[p]) || 0) -
                (v ? P.crossAxis : 0);
            w < E ? (w = E) : w > x && (w = x);
          }
          return { [h]: y, [p]: w };
        },
      }
    );
  },
  ag = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        name: "size",
        options: e,
        async fn(t) {
          var n, r;
          const { placement: o, rects: i, platform: s, elements: l } = t,
            { apply: u = () => {}, ...a } = Tt(e, t),
            f = await Eo(t, a),
            p = At(o),
            h = Or(o),
            y = rn(o) === "y",
            { width: w, height: S } = i.floating;
          let P, m;
          p === "top" || p === "bottom"
            ? ((P = p),
              (m =
                h ===
                ((await (s.isRTL == null ? void 0 : s.isRTL(l.floating)))
                  ? "start"
                  : "end")
                  ? "left"
                  : "right"))
            : ((m = p), (P = h === "end" ? "top" : "bottom"));
          const c = S - f.top - f.bottom,
            d = w - f.left - f.right,
            v = nn(S - f[P], c),
            E = nn(w - f[m], d),
            x = !t.middlewareData.shift;
          let C = v,
            k = E;
          if (
            ((n = t.middlewareData.shift) != null && n.enabled.x && (k = d),
            (r = t.middlewareData.shift) != null && r.enabled.y && (C = c),
            x && !h)
          ) {
            const R = Me(f.left, 0),
              I = Me(f.right, 0),
              D = Me(f.top, 0),
              j = Me(f.bottom, 0);
            y
              ? (k = w - 2 * (R !== 0 || I !== 0 ? R + I : Me(f.left, f.right)))
              : (C =
                  S - 2 * (D !== 0 || j !== 0 ? D + j : Me(f.top, f.bottom)));
          }
          await u({ ...t, availableWidth: k, availableHeight: C });
          const T = await s.getDimensions(l.floating);
          return w !== T.width || S !== T.height
            ? { reset: { rects: !0 } }
            : {};
        },
      }
    );
  };
function fs() {
  return typeof window < "u";
}
function Rr(e) {
  return Ip(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function ze(e) {
  var t;
  return (
    (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) ||
    window
  );
}
function vt(e) {
  var t;
  return (t = (Ip(e) ? e.ownerDocument : e.document) || window.document) == null
    ? void 0
    : t.documentElement;
}
function Ip(e) {
  return fs() ? e instanceof Node || e instanceof ze(e).Node : !1;
}
function ot(e) {
  return fs() ? e instanceof Element || e instanceof ze(e).Element : !1;
}
function mt(e) {
  return fs() ? e instanceof HTMLElement || e instanceof ze(e).HTMLElement : !1;
}
function Fc(e) {
  return !fs() || typeof ShadowRoot > "u"
    ? !1
    : e instanceof ShadowRoot || e instanceof ze(e).ShadowRoot;
}
function Lo(e) {
  const { overflow: t, overflowX: n, overflowY: r, display: o } = it(e);
  return (
    /auto|scroll|overlay|hidden|clip/.test(t + r + n) &&
    !["inline", "contents"].includes(o)
  );
}
function cg(e) {
  return ["table", "td", "th"].includes(Rr(e));
}
function ds(e) {
  return [":popover-open", ":modal"].some((t) => {
    try {
      return e.matches(t);
    } catch {
      return !1;
    }
  });
}
function na(e) {
  const t = ra(),
    n = ot(e) ? it(e) : e;
  return (
    n.transform !== "none" ||
    n.perspective !== "none" ||
    (n.containerType ? n.containerType !== "normal" : !1) ||
    (!t && (n.backdropFilter ? n.backdropFilter !== "none" : !1)) ||
    (!t && (n.filter ? n.filter !== "none" : !1)) ||
    ["transform", "perspective", "filter"].some((r) =>
      (n.willChange || "").includes(r)
    ) ||
    ["paint", "layout", "strict", "content"].some((r) =>
      (n.contain || "").includes(r)
    )
  );
}
function fg(e) {
  let t = on(e);
  for (; mt(t) && !Sr(t); ) {
    if (na(t)) return t;
    if (ds(t)) return null;
    t = on(t);
  }
  return null;
}
function ra() {
  return typeof CSS > "u" || !CSS.supports
    ? !1
    : CSS.supports("-webkit-backdrop-filter", "none");
}
function Sr(e) {
  return ["html", "body", "#document"].includes(Rr(e));
}
function it(e) {
  return ze(e).getComputedStyle(e);
}
function ps(e) {
  return ot(e)
    ? { scrollLeft: e.scrollLeft, scrollTop: e.scrollTop }
    : { scrollLeft: e.scrollX, scrollTop: e.scrollY };
}
function on(e) {
  if (Rr(e) === "html") return e;
  const t = e.assignedSlot || e.parentNode || (Fc(e) && e.host) || vt(e);
  return Fc(t) ? t.host : t;
}
function zp(e) {
  const t = on(e);
  return Sr(t)
    ? e.ownerDocument
      ? e.ownerDocument.body
      : e.body
    : mt(t) && Lo(t)
    ? t
    : zp(t);
}
function xo(e, t, n) {
  var r;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const o = zp(e),
    i = o === ((r = e.ownerDocument) == null ? void 0 : r.body),
    s = ze(o);
  if (i) {
    const l = ql(s);
    return t.concat(
      s,
      s.visualViewport || [],
      Lo(o) ? o : [],
      l && n ? xo(l) : []
    );
  }
  return t.concat(o, xo(o, [], n));
}
function ql(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function Fp(e) {
  const t = it(e);
  let n = parseFloat(t.width) || 0,
    r = parseFloat(t.height) || 0;
  const o = mt(e),
    i = o ? e.offsetWidth : n,
    s = o ? e.offsetHeight : r,
    l = $i(n) !== i || $i(r) !== s;
  return l && ((n = i), (r = s)), { width: n, height: r, $: l };
}
function oa(e) {
  return ot(e) ? e : e.contextElement;
}
function rr(e) {
  const t = oa(e);
  if (!mt(t)) return ht(1);
  const n = t.getBoundingClientRect(),
    { width: r, height: o, $: i } = Fp(t);
  let s = (i ? $i(n.width) : n.width) / r,
    l = (i ? $i(n.height) : n.height) / o;
  return (
    (!s || !Number.isFinite(s)) && (s = 1),
    (!l || !Number.isFinite(l)) && (l = 1),
    { x: s, y: l }
  );
}
const dg = ht(0);
function jp(e) {
  const t = ze(e);
  return !ra() || !t.visualViewport
    ? dg
    : { x: t.visualViewport.offsetLeft, y: t.visualViewport.offsetTop };
}
function pg(e, t, n) {
  return t === void 0 && (t = !1), !n || (t && n !== ze(e)) ? !1 : t;
}
function Tn(e, t, n, r) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const o = e.getBoundingClientRect(),
    i = oa(e);
  let s = ht(1);
  t && (r ? ot(r) && (s = rr(r)) : (s = rr(e)));
  const l = pg(i, n, r) ? jp(i) : ht(0);
  let u = (o.left + l.x) / s.x,
    a = (o.top + l.y) / s.y,
    f = o.width / s.x,
    p = o.height / s.y;
  if (i) {
    const h = ze(i),
      y = r && ot(r) ? ze(r) : r;
    let w = h,
      S = ql(w);
    for (; S && r && y !== w; ) {
      const P = rr(S),
        m = S.getBoundingClientRect(),
        c = it(S),
        d = m.left + (S.clientLeft + parseFloat(c.paddingLeft)) * P.x,
        v = m.top + (S.clientTop + parseFloat(c.paddingTop)) * P.y;
      (u *= P.x),
        (a *= P.y),
        (f *= P.x),
        (p *= P.y),
        (u += d),
        (a += v),
        (w = ze(S)),
        (S = ql(w));
    }
  }
  return Bi({ width: f, height: p, x: u, y: a });
}
function ia(e, t) {
  const n = ps(e).scrollLeft;
  return t ? t.left + n : Tn(vt(e)).left + n;
}
function $p(e, t, n) {
  n === void 0 && (n = !1);
  const r = e.getBoundingClientRect(),
    o = r.left + t.scrollLeft - (n ? 0 : ia(e, r)),
    i = r.top + t.scrollTop;
  return { x: o, y: i };
}
function hg(e) {
  let { elements: t, rect: n, offsetParent: r, strategy: o } = e;
  const i = o === "fixed",
    s = vt(r),
    l = t ? ds(t.floating) : !1;
  if (r === s || (l && i)) return n;
  let u = { scrollLeft: 0, scrollTop: 0 },
    a = ht(1);
  const f = ht(0),
    p = mt(r);
  if (
    (p || (!p && !i)) &&
    ((Rr(r) !== "body" || Lo(s)) && (u = ps(r)), mt(r))
  ) {
    const y = Tn(r);
    (a = rr(r)), (f.x = y.x + r.clientLeft), (f.y = y.y + r.clientTop);
  }
  const h = s && !p && !i ? $p(s, u, !0) : ht(0);
  return {
    width: n.width * a.x,
    height: n.height * a.y,
    x: n.x * a.x - u.scrollLeft * a.x + f.x + h.x,
    y: n.y * a.y - u.scrollTop * a.y + f.y + h.y,
  };
}
function mg(e) {
  return Array.from(e.getClientRects());
}
function vg(e) {
  const t = vt(e),
    n = ps(e),
    r = e.ownerDocument.body,
    o = Me(t.scrollWidth, t.clientWidth, r.scrollWidth, r.clientWidth),
    i = Me(t.scrollHeight, t.clientHeight, r.scrollHeight, r.clientHeight);
  let s = -n.scrollLeft + ia(e);
  const l = -n.scrollTop;
  return (
    it(r).direction === "rtl" && (s += Me(t.clientWidth, r.clientWidth) - o),
    { width: o, height: i, x: s, y: l }
  );
}
function yg(e, t) {
  const n = ze(e),
    r = vt(e),
    o = n.visualViewport;
  let i = r.clientWidth,
    s = r.clientHeight,
    l = 0,
    u = 0;
  if (o) {
    (i = o.width), (s = o.height);
    const a = ra();
    (!a || (a && t === "fixed")) && ((l = o.offsetLeft), (u = o.offsetTop));
  }
  return { width: i, height: s, x: l, y: u };
}
function gg(e, t) {
  const n = Tn(e, !0, t === "fixed"),
    r = n.top + e.clientTop,
    o = n.left + e.clientLeft,
    i = mt(e) ? rr(e) : ht(1),
    s = e.clientWidth * i.x,
    l = e.clientHeight * i.y,
    u = o * i.x,
    a = r * i.y;
  return { width: s, height: l, x: u, y: a };
}
function jc(e, t, n) {
  let r;
  if (t === "viewport") r = yg(e, n);
  else if (t === "document") r = vg(vt(e));
  else if (ot(t)) r = gg(t, n);
  else {
    const o = jp(e);
    r = { x: t.x - o.x, y: t.y - o.y, width: t.width, height: t.height };
  }
  return Bi(r);
}
function Up(e, t) {
  const n = on(e);
  return n === t || !ot(n) || Sr(n)
    ? !1
    : it(n).position === "fixed" || Up(n, t);
}
function wg(e, t) {
  const n = t.get(e);
  if (n) return n;
  let r = xo(e, [], !1).filter((l) => ot(l) && Rr(l) !== "body"),
    o = null;
  const i = it(e).position === "fixed";
  let s = i ? on(e) : e;
  for (; ot(s) && !Sr(s); ) {
    const l = it(s),
      u = na(s);
    !u && l.position === "fixed" && (o = null),
      (
        i
          ? !u && !o
          : (!u &&
              l.position === "static" &&
              !!o &&
              ["absolute", "fixed"].includes(o.position)) ||
            (Lo(s) && !u && Up(e, s))
      )
        ? (r = r.filter((f) => f !== s))
        : (o = l),
      (s = on(s));
  }
  return t.set(e, r), r;
}
function Sg(e) {
  let { element: t, boundary: n, rootBoundary: r, strategy: o } = e;
  const s = [
      ...(n === "clippingAncestors"
        ? ds(t)
          ? []
          : wg(t, this._c)
        : [].concat(n)),
      r,
    ],
    l = s[0],
    u = s.reduce((a, f) => {
      const p = jc(t, f, o);
      return (
        (a.top = Me(p.top, a.top)),
        (a.right = nn(p.right, a.right)),
        (a.bottom = nn(p.bottom, a.bottom)),
        (a.left = Me(p.left, a.left)),
        a
      );
    }, jc(t, l, o));
  return {
    width: u.right - u.left,
    height: u.bottom - u.top,
    x: u.left,
    y: u.top,
  };
}
function Eg(e) {
  const { width: t, height: n } = Fp(e);
  return { width: t, height: n };
}
function xg(e, t, n) {
  const r = mt(t),
    o = vt(t),
    i = n === "fixed",
    s = Tn(e, !0, i, t);
  let l = { scrollLeft: 0, scrollTop: 0 };
  const u = ht(0);
  if (r || (!r && !i))
    if (((Rr(t) !== "body" || Lo(o)) && (l = ps(t)), r)) {
      const h = Tn(t, !0, i, t);
      (u.x = h.x + t.clientLeft), (u.y = h.y + t.clientTop);
    } else o && (u.x = ia(o));
  const a = o && !r && !i ? $p(o, l) : ht(0),
    f = s.left + l.scrollLeft - u.x - a.x,
    p = s.top + l.scrollTop - u.y - a.y;
  return { x: f, y: p, width: s.width, height: s.height };
}
function Qs(e) {
  return it(e).position === "static";
}
function $c(e, t) {
  if (!mt(e) || it(e).position === "fixed") return null;
  if (t) return t(e);
  let n = e.offsetParent;
  return vt(e) === n && (n = n.ownerDocument.body), n;
}
function Bp(e, t) {
  const n = ze(e);
  if (ds(e)) return n;
  if (!mt(e)) {
    let o = on(e);
    for (; o && !Sr(o); ) {
      if (ot(o) && !Qs(o)) return o;
      o = on(o);
    }
    return n;
  }
  let r = $c(e, t);
  for (; r && cg(r) && Qs(r); ) r = $c(r, t);
  return r && Sr(r) && Qs(r) && !na(r) ? n : r || fg(e) || n;
}
const Cg = async function (e) {
  const t = this.getOffsetParent || Bp,
    n = this.getDimensions,
    r = await n(e.floating);
  return {
    reference: xg(e.reference, await t(e.floating), e.strategy),
    floating: { x: 0, y: 0, width: r.width, height: r.height },
  };
};
function kg(e) {
  return it(e).direction === "rtl";
}
const Pg = {
  convertOffsetParentRelativeRectToViewportRelativeRect: hg,
  getDocumentElement: vt,
  getClippingRect: Sg,
  getOffsetParent: Bp,
  getElementRects: Cg,
  getClientRects: mg,
  getDimensions: Eg,
  getScale: rr,
  isElement: ot,
  isRTL: kg,
};
function Ng(e, t) {
  let n = null,
    r;
  const o = vt(e);
  function i() {
    var l;
    clearTimeout(r), (l = n) == null || l.disconnect(), (n = null);
  }
  function s(l, u) {
    l === void 0 && (l = !1), u === void 0 && (u = 1), i();
    const { left: a, top: f, width: p, height: h } = e.getBoundingClientRect();
    if ((l || t(), !p || !h)) return;
    const y = bo(f),
      w = bo(o.clientWidth - (a + p)),
      S = bo(o.clientHeight - (f + h)),
      P = bo(a),
      c = {
        rootMargin: -y + "px " + -w + "px " + -S + "px " + -P + "px",
        threshold: Me(0, nn(1, u)) || 1,
      };
    let d = !0;
    function v(E) {
      const x = E[0].intersectionRatio;
      if (x !== u) {
        if (!d) return s();
        x
          ? s(!1, x)
          : (r = setTimeout(() => {
              s(!1, 1e-7);
            }, 1e3));
      }
      d = !1;
    }
    try {
      n = new IntersectionObserver(v, { ...c, root: o.ownerDocument });
    } catch {
      n = new IntersectionObserver(v, c);
    }
    n.observe(e);
  }
  return s(!0), i;
}
function _g(e, t, n, r) {
  r === void 0 && (r = {});
  const {
      ancestorScroll: o = !0,
      ancestorResize: i = !0,
      elementResize: s = typeof ResizeObserver == "function",
      layoutShift: l = typeof IntersectionObserver == "function",
      animationFrame: u = !1,
    } = r,
    a = oa(e),
    f = o || i ? [...(a ? xo(a) : []), ...xo(t)] : [];
  f.forEach((m) => {
    o && m.addEventListener("scroll", n, { passive: !0 }),
      i && m.addEventListener("resize", n);
  });
  const p = a && l ? Ng(a, n) : null;
  let h = -1,
    y = null;
  s &&
    ((y = new ResizeObserver((m) => {
      let [c] = m;
      c &&
        c.target === a &&
        y &&
        (y.unobserve(t),
        cancelAnimationFrame(h),
        (h = requestAnimationFrame(() => {
          var d;
          (d = y) == null || d.observe(t);
        }))),
        n();
    })),
    a && !u && y.observe(a),
    y.observe(t));
  let w,
    S = u ? Tn(e) : null;
  u && P();
  function P() {
    const m = Tn(e);
    S &&
      (m.x !== S.x ||
        m.y !== S.y ||
        m.width !== S.width ||
        m.height !== S.height) &&
      n(),
      (S = m),
      (w = requestAnimationFrame(P));
  }
  return (
    n(),
    () => {
      var m;
      f.forEach((c) => {
        o && c.removeEventListener("scroll", n),
          i && c.removeEventListener("resize", n);
      }),
        p == null || p(),
        (m = y) == null || m.disconnect(),
        (y = null),
        u && cancelAnimationFrame(w);
    }
  );
}
const Og = sg,
  Rg = lg,
  Tg = rg,
  Ag = ag,
  Lg = og,
  Uc = ng,
  Mg = ug,
  Dg = (e, t, n) => {
    const r = new Map(),
      o = { platform: Pg, ...n },
      i = { ...o.platform, _c: r };
    return tg(e, t, { ...o, platform: i });
  };
var hi = typeof document < "u" ? g.useLayoutEffect : g.useEffect;
function Vi(e, t) {
  if (e === t) return !0;
  if (typeof e != typeof t) return !1;
  if (typeof e == "function" && e.toString() === t.toString()) return !0;
  let n, r, o;
  if (e && t && typeof e == "object") {
    if (Array.isArray(e)) {
      if (((n = e.length), n !== t.length)) return !1;
      for (r = n; r-- !== 0; ) if (!Vi(e[r], t[r])) return !1;
      return !0;
    }
    if (((o = Object.keys(e)), (n = o.length), n !== Object.keys(t).length))
      return !1;
    for (r = n; r-- !== 0; ) if (!{}.hasOwnProperty.call(t, o[r])) return !1;
    for (r = n; r-- !== 0; ) {
      const i = o[r];
      if (!(i === "_owner" && e.$$typeof) && !Vi(e[i], t[i])) return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function Vp(e) {
  return typeof window > "u"
    ? 1
    : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Bc(e, t) {
  const n = Vp(e);
  return Math.round(t * n) / n;
}
function Ks(e) {
  const t = g.useRef(e);
  return (
    hi(() => {
      t.current = e;
    }),
    t
  );
}
function Ig(e) {
  e === void 0 && (e = {});
  const {
      placement: t = "bottom",
      strategy: n = "absolute",
      middleware: r = [],
      platform: o,
      elements: { reference: i, floating: s } = {},
      transform: l = !0,
      whileElementsMounted: u,
      open: a,
    } = e,
    [f, p] = g.useState({
      x: 0,
      y: 0,
      strategy: n,
      placement: t,
      middlewareData: {},
      isPositioned: !1,
    }),
    [h, y] = g.useState(r);
  Vi(h, r) || y(r);
  const [w, S] = g.useState(null),
    [P, m] = g.useState(null),
    c = g.useCallback((_) => {
      _ !== x.current && ((x.current = _), S(_));
    }, []),
    d = g.useCallback((_) => {
      _ !== C.current && ((C.current = _), m(_));
    }, []),
    v = i || w,
    E = s || P,
    x = g.useRef(null),
    C = g.useRef(null),
    k = g.useRef(f),
    T = u != null,
    R = Ks(u),
    I = Ks(o),
    D = Ks(a),
    j = g.useCallback(() => {
      if (!x.current || !C.current) return;
      const _ = { placement: t, strategy: n, middleware: h };
      I.current && (_.platform = I.current),
        Dg(x.current, C.current, _).then((L) => {
          const M = { ...L, isPositioned: D.current !== !1 };
          z.current &&
            !Vi(k.current, M) &&
            ((k.current = M),
            as.flushSync(() => {
              p(M);
            }));
        });
    }, [h, t, n, I, D]);
  hi(() => {
    a === !1 &&
      k.current.isPositioned &&
      ((k.current.isPositioned = !1), p((_) => ({ ..._, isPositioned: !1 })));
  }, [a]);
  const z = g.useRef(!1);
  hi(
    () => (
      (z.current = !0),
      () => {
        z.current = !1;
      }
    ),
    []
  ),
    hi(() => {
      if ((v && (x.current = v), E && (C.current = E), v && E)) {
        if (R.current) return R.current(v, E, j);
        j();
      }
    }, [v, E, j, R, T]);
  const ke = g.useMemo(
      () => ({ reference: x, floating: C, setReference: c, setFloating: d }),
      [c, d]
    ),
    X = g.useMemo(() => ({ reference: v, floating: E }), [v, E]),
    b = g.useMemo(() => {
      const _ = { position: n, left: 0, top: 0 };
      if (!X.floating) return _;
      const L = Bc(X.floating, f.x),
        M = Bc(X.floating, f.y);
      return l
        ? {
            ..._,
            transform: "translate(" + L + "px, " + M + "px)",
            ...(Vp(X.floating) >= 1.5 && { willChange: "transform" }),
          }
        : { position: n, left: L, top: M };
    }, [n, l, X.floating, f.x, f.y]);
  return g.useMemo(
    () => ({ ...f, update: j, refs: ke, elements: X, floatingStyles: b }),
    [f, j, ke, X, b]
  );
}
const zg = (e) => {
    function t(n) {
      return {}.hasOwnProperty.call(n, "current");
    }
    return {
      name: "arrow",
      options: e,
      fn(n) {
        const { element: r, padding: o } = typeof e == "function" ? e(n) : e;
        return r && t(r)
          ? r.current != null
            ? Uc({ element: r.current, padding: o }).fn(n)
            : {}
          : r
          ? Uc({ element: r, padding: o }).fn(n)
          : {};
      },
    };
  },
  Fg = (e, t) => ({ ...Og(e), options: [e, t] }),
  jg = (e, t) => ({ ...Rg(e), options: [e, t] }),
  $g = (e, t) => ({ ...Mg(e), options: [e, t] }),
  Ug = (e, t) => ({ ...Tg(e), options: [e, t] }),
  Bg = (e, t) => ({ ...Ag(e), options: [e, t] }),
  Vg = (e, t) => ({ ...Lg(e), options: [e, t] }),
  Hg = (e, t) => ({ ...zg(e), options: [e, t] });
var Wg = "Arrow",
  Hp = g.forwardRef((e, t) => {
    const { children: n, width: r = 10, height: o = 5, ...i } = e;
    return $.jsx(Dn.svg, {
      ...i,
      ref: t,
      width: r,
      height: o,
      viewBox: "0 0 30 10",
      preserveAspectRatio: "none",
      children: e.asChild ? n : $.jsx("polygon", { points: "0,0 30,0 15,10" }),
    });
  });
Hp.displayName = Wg;
var Qg = Hp;
function Kg(e, t = []) {
  let n = [];
  function r(i, s) {
    const l = g.createContext(s),
      u = n.length;
    n = [...n, s];
    function a(p) {
      const { scope: h, children: y, ...w } = p,
        S = (h == null ? void 0 : h[e][u]) || l,
        P = g.useMemo(() => w, Object.values(w));
      return $.jsx(S.Provider, { value: P, children: y });
    }
    function f(p, h) {
      const y = (h == null ? void 0 : h[e][u]) || l,
        w = g.useContext(y);
      if (w) return w;
      if (s !== void 0) return s;
      throw new Error(`\`${p}\` must be used within \`${i}\``);
    }
    return (a.displayName = i + "Provider"), [a, f];
  }
  const o = () => {
    const i = n.map((s) => g.createContext(s));
    return function (l) {
      const u = (l == null ? void 0 : l[e]) || i;
      return g.useMemo(() => ({ [`__scope${e}`]: { ...l, [e]: u } }), [l, u]);
    };
  };
  return (o.scopeName = e), [r, Gg(o, ...t)];
}
function Gg(...e) {
  const t = e[0];
  if (e.length === 1) return t;
  const n = () => {
    const r = e.map((o) => ({ useScope: o(), scopeName: o.scopeName }));
    return function (i) {
      const s = r.reduce((l, { useScope: u, scopeName: a }) => {
        const p = u(i)[`__scope${a}`];
        return { ...l, ...p };
      }, {});
      return g.useMemo(() => ({ [`__scope${t.scopeName}`]: s }), [s]);
    };
  };
  return (n.scopeName = t.scopeName), n;
}
function Yg(e) {
  const [t, n] = g.useState(void 0);
  return (
    So(() => {
      if (e) {
        n({ width: e.offsetWidth, height: e.offsetHeight });
        const r = new ResizeObserver((o) => {
          if (!Array.isArray(o) || !o.length) return;
          const i = o[0];
          let s, l;
          if ("borderBoxSize" in i) {
            const u = i.borderBoxSize,
              a = Array.isArray(u) ? u[0] : u;
            (s = a.inlineSize), (l = a.blockSize);
          } else (s = e.offsetWidth), (l = e.offsetHeight);
          n({ width: s, height: l });
        });
        return r.observe(e, { box: "border-box" }), () => r.unobserve(e);
      } else n(void 0);
    }, [e]),
    t
  );
}
var sa = "Popper",
  [Wp, Qp] = Kg(sa),
  [Xg, Kp] = Wp(sa),
  Gp = (e) => {
    const { __scopePopper: t, children: n } = e,
      [r, o] = g.useState(null);
    return $.jsx(Xg, { scope: t, anchor: r, onAnchorChange: o, children: n });
  };
Gp.displayName = sa;
var Yp = "PopperAnchor",
  Xp = g.forwardRef((e, t) => {
    const { __scopePopper: n, virtualRef: r, ...o } = e,
      i = Kp(Yp, n),
      s = g.useRef(null),
      l = Mn(t, s);
    return (
      g.useEffect(() => {
        i.onAnchorChange((r == null ? void 0 : r.current) || s.current);
      }),
      r ? null : $.jsx(Dn.div, { ...o, ref: l })
    );
  });
Xp.displayName = Yp;
var la = "PopperContent",
  [qg, Jg] = Wp(la),
  qp = g.forwardRef((e, t) => {
    var cn, pa, ha, ma, va, ya;
    const {
        __scopePopper: n,
        side: r = "bottom",
        sideOffset: o = 0,
        align: i = "center",
        alignOffset: s = 0,
        arrowPadding: l = 0,
        avoidCollisions: u = !0,
        collisionBoundary: a = [],
        collisionPadding: f = 0,
        sticky: p = "partial",
        hideWhenDetached: h = !1,
        updatePositionStrategy: y = "optimized",
        onPlaced: w,
        ...S
      } = e,
      P = Kp(la, n),
      [m, c] = g.useState(null),
      d = Mn(t, (Ar) => c(Ar)),
      [v, E] = g.useState(null),
      x = Yg(v),
      C = (x == null ? void 0 : x.width) ?? 0,
      k = (x == null ? void 0 : x.height) ?? 0,
      T = r + (i !== "center" ? "-" + i : ""),
      R =
        typeof f == "number"
          ? f
          : { top: 0, right: 0, bottom: 0, left: 0, ...f },
      I = Array.isArray(a) ? a : [a],
      D = I.length > 0,
      j = { padding: R, boundary: I.filter(bg), altBoundary: D },
      {
        refs: z,
        floatingStyles: ke,
        placement: X,
        isPositioned: b,
        middlewareData: _,
      } = Ig({
        strategy: "fixed",
        placement: T,
        whileElementsMounted: (...Ar) =>
          _g(...Ar, { animationFrame: y === "always" }),
        elements: { reference: P.anchor },
        middleware: [
          Fg({ mainAxis: o + k, alignmentAxis: s }),
          u &&
            jg({
              mainAxis: !0,
              crossAxis: !1,
              limiter: p === "partial" ? $g() : void 0,
              ...j,
            }),
          u && Ug({ ...j }),
          Bg({
            ...j,
            apply: ({
              elements: Ar,
              rects: ga,
              availableWidth: _h,
              availableHeight: Oh,
            }) => {
              const { width: Rh, height: Th } = ga.reference,
                Mo = Ar.floating.style;
              Mo.setProperty("--radix-popper-available-width", `${_h}px`),
                Mo.setProperty("--radix-popper-available-height", `${Oh}px`),
                Mo.setProperty("--radix-popper-anchor-width", `${Rh}px`),
                Mo.setProperty("--radix-popper-anchor-height", `${Th}px`);
            },
          }),
          v && Hg({ element: v, padding: l }),
          e0({ arrowWidth: C, arrowHeight: k }),
          h && Vg({ strategy: "referenceHidden", ...j }),
        ],
      }),
      [L, M] = bp(X),
      W = cs(w);
    So(() => {
      b && (W == null || W());
    }, [b, W]);
    const re = (cn = _.arrow) == null ? void 0 : cn.x,
      In = (pa = _.arrow) == null ? void 0 : pa.y,
      yt = ((ha = _.arrow) == null ? void 0 : ha.centerOffset) !== 0,
      [Tr, gt] = g.useState();
    return (
      So(() => {
        m && gt(window.getComputedStyle(m).zIndex);
      }, [m]),
      $.jsx("div", {
        ref: z.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...ke,
          transform: b ? ke.transform : "translate(0, -200%)",
          minWidth: "max-content",
          zIndex: Tr,
          "--radix-popper-transform-origin": [
            (ma = _.transformOrigin) == null ? void 0 : ma.x,
            (va = _.transformOrigin) == null ? void 0 : va.y,
          ].join(" "),
          ...(((ya = _.hide) == null ? void 0 : ya.referenceHidden) && {
            visibility: "hidden",
            pointerEvents: "none",
          }),
        },
        dir: e.dir,
        children: $.jsx(qg, {
          scope: n,
          placedSide: L,
          onArrowChange: E,
          arrowX: re,
          arrowY: In,
          shouldHideArrow: yt,
          children: $.jsx(Dn.div, {
            "data-side": L,
            "data-align": M,
            ...S,
            ref: d,
            style: { ...S.style, animation: b ? void 0 : "none" },
          }),
        }),
      })
    );
  });
qp.displayName = la;
var Jp = "PopperArrow",
  Zg = { top: "bottom", right: "left", bottom: "top", left: "right" },
  Zp = g.forwardRef(function (t, n) {
    const { __scopePopper: r, ...o } = t,
      i = Jg(Jp, r),
      s = Zg[i.placedSide];
    return $.jsx("span", {
      ref: i.onArrowChange,
      style: {
        position: "absolute",
        left: i.arrowX,
        top: i.arrowY,
        [s]: 0,
        transformOrigin: {
          top: "",
          right: "0 0",
          bottom: "center 0",
          left: "100% 0",
        }[i.placedSide],
        transform: {
          top: "translateY(100%)",
          right: "translateY(50%) rotate(90deg) translateX(-50%)",
          bottom: "rotate(180deg)",
          left: "translateY(50%) rotate(-90deg) translateX(50%)",
        }[i.placedSide],
        visibility: i.shouldHideArrow ? "hidden" : void 0,
      },
      children: $.jsx(Qg, {
        ...o,
        ref: n,
        style: { ...o.style, display: "block" },
      }),
    });
  });
Zp.displayName = Jp;
function bg(e) {
  return e !== null;
}
var e0 = (e) => ({
  name: "transformOrigin",
  options: e,
  fn(t) {
    var P, m, c;
    const { placement: n, rects: r, middlewareData: o } = t,
      s = ((P = o.arrow) == null ? void 0 : P.centerOffset) !== 0,
      l = s ? 0 : e.arrowWidth,
      u = s ? 0 : e.arrowHeight,
      [a, f] = bp(n),
      p = { start: "0%", center: "50%", end: "100%" }[f],
      h = (((m = o.arrow) == null ? void 0 : m.x) ?? 0) + l / 2,
      y = (((c = o.arrow) == null ? void 0 : c.y) ?? 0) + u / 2;
    let w = "",
      S = "";
    return (
      a === "bottom"
        ? ((w = s ? p : `${h}px`), (S = `${-u}px`))
        : a === "top"
        ? ((w = s ? p : `${h}px`), (S = `${r.floating.height + u}px`))
        : a === "right"
        ? ((w = `${-u}px`), (S = s ? p : `${y}px`))
        : a === "left" &&
          ((w = `${r.floating.width + u}px`), (S = s ? p : `${y}px`)),
      { data: { x: w, y: S } }
    );
  },
});
function bp(e) {
  const [t, n = "center"] = e.split("-");
  return [t, n];
}
var tw = Gp,
  t0 = Xp,
  n0 = qp,
  r0 = Zp,
  [hs, nw] = py("Tooltip", [Qp]),
  ua = Qp(),
  eh = "TooltipProvider",
  o0 = 700,
  Vc = "tooltip.open",
  [i0, th] = hs(eh),
  nh = (e) => {
    const {
        __scopeTooltip: t,
        delayDuration: n = o0,
        skipDelayDuration: r = 300,
        disableHoverableContent: o = !1,
        children: i,
      } = e,
      [s, l] = g.useState(!0),
      u = g.useRef(!1),
      a = g.useRef(0);
    return (
      g.useEffect(() => {
        const f = a.current;
        return () => window.clearTimeout(f);
      }, []),
      $.jsx(i0, {
        scope: t,
        isOpenDelayed: s,
        delayDuration: n,
        onOpen: g.useCallback(() => {
          window.clearTimeout(a.current), l(!1);
        }, []),
        onClose: g.useCallback(() => {
          window.clearTimeout(a.current),
            (a.current = window.setTimeout(() => l(!0), r));
        }, [r]),
        isPointerInTransitRef: u,
        onPointerInTransitChange: g.useCallback((f) => {
          u.current = f;
        }, []),
        disableHoverableContent: o,
        children: i,
      })
    );
  };
nh.displayName = eh;
var rh = "Tooltip",
  [rw, ms] = hs(rh),
  Jl = "TooltipTrigger",
  s0 = g.forwardRef((e, t) => {
    const { __scopeTooltip: n, ...r } = e,
      o = ms(Jl, n),
      i = th(Jl, n),
      s = ua(n),
      l = g.useRef(null),
      u = Mn(t, l, o.onTriggerChange),
      a = g.useRef(!1),
      f = g.useRef(!1),
      p = g.useCallback(() => (a.current = !1), []);
    return (
      g.useEffect(
        () => () => document.removeEventListener("pointerup", p),
        [p]
      ),
      $.jsx(t0, {
        asChild: !0,
        ...s,
        children: $.jsx(Dn.button, {
          "aria-describedby": o.open ? o.contentId : void 0,
          "data-state": o.stateAttribute,
          ...r,
          ref: u,
          onPointerMove: xt(e.onPointerMove, (h) => {
            h.pointerType !== "touch" &&
              !f.current &&
              !i.isPointerInTransitRef.current &&
              (o.onTriggerEnter(), (f.current = !0));
          }),
          onPointerLeave: xt(e.onPointerLeave, () => {
            o.onTriggerLeave(), (f.current = !1);
          }),
          onPointerDown: xt(e.onPointerDown, () => {
            (a.current = !0),
              document.addEventListener("pointerup", p, { once: !0 });
          }),
          onFocus: xt(e.onFocus, () => {
            a.current || o.onOpen();
          }),
          onBlur: xt(e.onBlur, o.onClose),
          onClick: xt(e.onClick, o.onClose),
        }),
      })
    );
  });
s0.displayName = Jl;
var l0 = "TooltipPortal",
  [ow, u0] = hs(l0, { forceMount: void 0 }),
  Er = "TooltipContent",
  a0 = g.forwardRef((e, t) => {
    const n = u0(Er, e.__scopeTooltip),
      { forceMount: r = n.forceMount, side: o = "top", ...i } = e,
      s = ms(Er, e.__scopeTooltip);
    return $.jsx(Tp, {
      present: r || s.open,
      children: s.disableHoverableContent
        ? $.jsx(oh, { side: o, ...i, ref: t })
        : $.jsx(c0, { side: o, ...i, ref: t }),
    });
  }),
  c0 = g.forwardRef((e, t) => {
    const n = ms(Er, e.__scopeTooltip),
      r = th(Er, e.__scopeTooltip),
      o = g.useRef(null),
      i = Mn(t, o),
      [s, l] = g.useState(null),
      { trigger: u, onClose: a } = n,
      f = o.current,
      { onPointerInTransitChange: p } = r,
      h = g.useCallback(() => {
        l(null), p(!1);
      }, [p]),
      y = g.useCallback(
        (w, S) => {
          const P = w.currentTarget,
            m = { x: w.clientX, y: w.clientY },
            c = h0(m, P.getBoundingClientRect()),
            d = m0(m, c),
            v = v0(S.getBoundingClientRect()),
            E = g0([...d, ...v]);
          l(E), p(!0);
        },
        [p]
      );
    return (
      g.useEffect(() => () => h(), [h]),
      g.useEffect(() => {
        if (u && f) {
          const w = (P) => y(P, f),
            S = (P) => y(P, u);
          return (
            u.addEventListener("pointerleave", w),
            f.addEventListener("pointerleave", S),
            () => {
              u.removeEventListener("pointerleave", w),
                f.removeEventListener("pointerleave", S);
            }
          );
        }
      }, [u, f, y, h]),
      g.useEffect(() => {
        if (s) {
          const w = (S) => {
            const P = S.target,
              m = { x: S.clientX, y: S.clientY },
              c =
                (u == null ? void 0 : u.contains(P)) ||
                (f == null ? void 0 : f.contains(P)),
              d = !y0(m, s);
            c ? h() : d && (h(), a());
          };
          return (
            document.addEventListener("pointermove", w),
            () => document.removeEventListener("pointermove", w)
          );
        }
      }, [u, f, s, a, h]),
      $.jsx(oh, { ...e, ref: i })
    );
  }),
  [f0, d0] = hs(rh, { isInside: !1 }),
  oh = g.forwardRef((e, t) => {
    const {
        __scopeTooltip: n,
        children: r,
        "aria-label": o,
        onEscapeKeyDown: i,
        onPointerDownOutside: s,
        ...l
      } = e,
      u = ms(Er, n),
      a = ua(n),
      { onClose: f } = u;
    return (
      g.useEffect(
        () => (
          document.addEventListener(Vc, f),
          () => document.removeEventListener(Vc, f)
        ),
        [f]
      ),
      g.useEffect(() => {
        if (u.trigger) {
          const p = (h) => {
            const y = h.target;
            y != null && y.contains(u.trigger) && f();
          };
          return (
            window.addEventListener("scroll", p, { capture: !0 }),
            () => window.removeEventListener("scroll", p, { capture: !0 })
          );
        }
      }, [u.trigger, f]),
      $.jsx(Op, {
        asChild: !0,
        disableOutsidePointerEvents: !1,
        onEscapeKeyDown: i,
        onPointerDownOutside: s,
        onFocusOutside: (p) => p.preventDefault(),
        onDismiss: f,
        children: $.jsxs(n0, {
          "data-state": u.stateAttribute,
          ...a,
          ...l,
          ref: t,
          style: {
            ...l.style,
            "--radix-tooltip-content-transform-origin":
              "var(--radix-popper-transform-origin)",
            "--radix-tooltip-content-available-width":
              "var(--radix-popper-available-width)",
            "--radix-tooltip-content-available-height":
              "var(--radix-popper-available-height)",
            "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
            "--radix-tooltip-trigger-height":
              "var(--radix-popper-anchor-height)",
          },
          children: [
            $.jsx(Pp, { children: r }),
            $.jsx(f0, {
              scope: n,
              isInside: !0,
              children: $.jsx(fy, {
                id: u.contentId,
                role: "tooltip",
                children: o || r,
              }),
            }),
          ],
        }),
      })
    );
  });
a0.displayName = Er;
var ih = "TooltipArrow",
  p0 = g.forwardRef((e, t) => {
    const { __scopeTooltip: n, ...r } = e,
      o = ua(n);
    return d0(ih, n).isInside ? null : $.jsx(r0, { ...o, ...r, ref: t });
  });
p0.displayName = ih;
function h0(e, t) {
  const n = Math.abs(t.top - e.y),
    r = Math.abs(t.bottom - e.y),
    o = Math.abs(t.right - e.x),
    i = Math.abs(t.left - e.x);
  switch (Math.min(n, r, o, i)) {
    case i:
      return "left";
    case o:
      return "right";
    case n:
      return "top";
    case r:
      return "bottom";
    default:
      throw new Error("unreachable");
  }
}
function m0(e, t, n = 5) {
  const r = [];
  switch (t) {
    case "top":
      r.push({ x: e.x - n, y: e.y + n }, { x: e.x + n, y: e.y + n });
      break;
    case "bottom":
      r.push({ x: e.x - n, y: e.y - n }, { x: e.x + n, y: e.y - n });
      break;
    case "left":
      r.push({ x: e.x + n, y: e.y - n }, { x: e.x + n, y: e.y + n });
      break;
    case "right":
      r.push({ x: e.x - n, y: e.y - n }, { x: e.x - n, y: e.y + n });
      break;
  }
  return r;
}
function v0(e) {
  const { top: t, right: n, bottom: r, left: o } = e;
  return [
    { x: o, y: t },
    { x: n, y: t },
    { x: n, y: r },
    { x: o, y: r },
  ];
}
function y0(e, t) {
  const { x: n, y: r } = e;
  let o = !1;
  for (let i = 0, s = t.length - 1; i < t.length; s = i++) {
    const l = t[i].x,
      u = t[i].y,
      a = t[s].x,
      f = t[s].y;
    u > r != f > r && n < ((a - l) * (r - u)) / (f - u) + l && (o = !o);
  }
  return o;
}
function g0(e) {
  const t = e.slice();
  return (
    t.sort((n, r) =>
      n.x < r.x ? -1 : n.x > r.x ? 1 : n.y < r.y ? -1 : n.y > r.y ? 1 : 0
    ),
    w0(t)
  );
}
function w0(e) {
  if (e.length <= 1) return e.slice();
  const t = [];
  for (let r = 0; r < e.length; r++) {
    const o = e[r];
    for (; t.length >= 2; ) {
      const i = t[t.length - 1],
        s = t[t.length - 2];
      if ((i.x - s.x) * (o.y - s.y) >= (i.y - s.y) * (o.x - s.x)) t.pop();
      else break;
    }
    t.push(o);
  }
  t.pop();
  const n = [];
  for (let r = e.length - 1; r >= 0; r--) {
    const o = e[r];
    for (; n.length >= 2; ) {
      const i = n[n.length - 1],
        s = n[n.length - 2];
      if ((i.x - s.x) * (o.y - s.y) >= (i.y - s.y) * (o.x - s.x)) n.pop();
      else break;
    }
    n.push(o);
  }
  return (
    n.pop(),
    t.length === 1 && n.length === 1 && t[0].x === n[0].x && t[0].y === n[0].y
      ? t
      : t.concat(n)
  );
}
var S0 = nh,
  sh = g.createContext(void 0),
  E0 = (e) => {
    const { dir: t, children: n } = e;
    return $.jsx(sh.Provider, { value: t, children: n });
  };
function iw(e) {
  const t = g.useContext(sh);
  return e || t || "ltr";
}
function x0(e) {
  switch (e) {
    case "tomato":
    case "red":
    case "ruby":
    case "crimson":
    case "pink":
    case "plum":
    case "purple":
    case "violet":
      return "mauve";
    case "iris":
    case "indigo":
    case "blue":
    case "sky":
    case "cyan":
      return "slate";
    case "teal":
    case "jade":
    case "mint":
    case "green":
      return "sage";
    case "grass":
    case "lime":
      return "olive";
    case "yellow":
    case "amber":
    case "orange":
    case "brown":
    case "gold":
    case "bronze":
      return "sand";
    case "gray":
      return "gray";
  }
}
const lh = ["none", "small", "medium", "large", "full"],
  C0 = { radius: { type: "enum", values: lh, default: void 0 } },
  k0 = ["inherit", "light", "dark"],
  P0 = ["solid", "translucent"],
  N0 = ["90%", "95%", "100%", "105%", "110%"],
  Le = {
    ...Pr,
    hasBackground: { type: "boolean", default: !0 },
    appearance: { type: "enum", values: k0, default: "inherit" },
    accentColor: { type: "enum", values: Ju, default: "indigo" },
    grayColor: { type: "enum", values: Oy, default: "auto" },
    panelBackground: { type: "enum", values: P0, default: "translucent" },
    radius: { type: "enum", values: lh, default: "medium" },
    scaling: { type: "enum", values: N0, default: "100%" },
  },
  Fn = () => {},
  Hi = g.createContext(void 0);
function sw() {
  const e = g.useContext(Hi);
  if (e === void 0)
    throw new Error("`useThemeContext` must be used within a `Theme`");
  return e;
}
const uh = g.forwardRef((e, t) =>
  g.useContext(Hi) === void 0
    ? g.createElement(
        S0,
        { delayDuration: 200 },
        g.createElement(
          E0,
          { dir: "ltr" },
          g.createElement(ah, { ...e, ref: t })
        )
      )
    : g.createElement(aa, { ...e, ref: t })
);
uh.displayName = "Theme";
const ah = g.forwardRef((e, t) => {
  const {
      appearance: n = Le.appearance.default,
      accentColor: r = Le.accentColor.default,
      grayColor: o = Le.grayColor.default,
      panelBackground: i = Le.panelBackground.default,
      radius: s = Le.radius.default,
      scaling: l = Le.scaling.default,
      hasBackground: u = Le.hasBackground.default,
      ...a
    } = e,
    [f, p] = g.useState(n);
  g.useEffect(() => p(n), [n]);
  const [h, y] = g.useState(r);
  g.useEffect(() => y(r), [r]);
  const [w, S] = g.useState(o);
  g.useEffect(() => S(o), [o]);
  const [P, m] = g.useState(i);
  g.useEffect(() => m(i), [i]);
  const [c, d] = g.useState(s);
  g.useEffect(() => d(s), [s]);
  const [v, E] = g.useState(l);
  return (
    g.useEffect(() => E(l), [l]),
    g.createElement(aa, {
      ...a,
      ref: t,
      isRoot: !0,
      hasBackground: u,
      appearance: f,
      accentColor: h,
      grayColor: w,
      panelBackground: P,
      radius: c,
      scaling: v,
      onAppearanceChange: p,
      onAccentColorChange: y,
      onGrayColorChange: S,
      onPanelBackgroundChange: m,
      onRadiusChange: d,
      onScalingChange: E,
    })
  );
});
ah.displayName = "ThemeRoot";
const aa = g.forwardRef((e, t) => {
  const n = g.useContext(Hi),
    {
      asChild: r,
      isRoot: o,
      hasBackground: i,
      appearance: s = (n == null ? void 0 : n.appearance) ??
        Le.appearance.default,
      accentColor: l = (n == null ? void 0 : n.accentColor) ??
        Le.accentColor.default,
      grayColor: u = (n == null ? void 0 : n.resolvedGrayColor) ??
        Le.grayColor.default,
      panelBackground: a = (n == null ? void 0 : n.panelBackground) ??
        Le.panelBackground.default,
      radius: f = (n == null ? void 0 : n.radius) ?? Le.radius.default,
      scaling: p = (n == null ? void 0 : n.scaling) ?? Le.scaling.default,
      onAppearanceChange: h = Fn,
      onAccentColorChange: y = Fn,
      onGrayColorChange: w = Fn,
      onPanelBackgroundChange: S = Fn,
      onRadiusChange: P = Fn,
      onScalingChange: m = Fn,
      ...c
    } = e,
    d = r ? an : "div",
    v = u === "auto" ? x0(l) : u,
    E = e.appearance === "light" || e.appearance === "dark",
    x = i === void 0 ? o || E : i;
  return g.createElement(
    Hi.Provider,
    {
      value: g.useMemo(
        () => ({
          appearance: s,
          accentColor: l,
          grayColor: u,
          resolvedGrayColor: v,
          panelBackground: a,
          radius: f,
          scaling: p,
          onAppearanceChange: h,
          onAccentColorChange: y,
          onGrayColorChange: w,
          onPanelBackgroundChange: S,
          onRadiusChange: P,
          onScalingChange: m,
        }),
        [s, l, u, v, a, f, p, h, y, w, S, P, m]
      ),
    },
    g.createElement(d, {
      "data-is-root-theme": o ? "true" : "false",
      "data-accent-color": l,
      "data-gray-color": v,
      "data-has-background": x ? "true" : "false",
      "data-panel-background": a,
      "data-radius": f,
      "data-scaling": p,
      ref: t,
      ...c,
      className: Qe(
        "radix-themes",
        { light: s === "light", dark: s === "dark" },
        c.className
      ),
    })
  );
});
aa.displayName = "ThemeImpl";
function lw(e, t) {
  const { asChild: n, children: r } = e;
  if (!n) return typeof t == "function" ? t(r) : t;
  const o = g.Children.only(r);
  return g.cloneElement(o, {
    children: typeof t == "function" ? t(o.props.children) : t,
  });
}
const _0 = ["div", "span"],
  O0 = ["none", "inline", "inline-block", "block"],
  R0 = {
    as: { type: "enum", values: _0, default: "div" },
    ...Pr,
    display: {
      type: "enum",
      className: "rt-r-display",
      values: O0,
      responsive: !0,
    },
  },
  dn = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
  T0 = {
    p: {
      type: "enum | string",
      className: "rt-r-p",
      customProperties: ["--p"],
      values: dn,
      responsive: !0,
    },
    px: {
      type: "enum | string",
      className: "rt-r-px",
      customProperties: ["--pl", "--pr"],
      values: dn,
      responsive: !0,
    },
    py: {
      type: "enum | string",
      className: "rt-r-py",
      customProperties: ["--pt", "--pb"],
      values: dn,
      responsive: !0,
    },
    pt: {
      type: "enum | string",
      className: "rt-r-pt",
      customProperties: ["--pt"],
      values: dn,
      responsive: !0,
    },
    pr: {
      type: "enum | string",
      className: "rt-r-pr",
      customProperties: ["--pr"],
      values: dn,
      responsive: !0,
    },
    pb: {
      type: "enum | string",
      className: "rt-r-pb",
      customProperties: ["--pb"],
      values: dn,
      responsive: !0,
    },
    pl: {
      type: "enum | string",
      className: "rt-r-pl",
      customProperties: ["--pl"],
      values: dn,
      responsive: !0,
    },
  },
  Gs = ["visible", "hidden", "clip", "scroll", "auto"],
  A0 = ["static", "relative", "absolute", "fixed", "sticky"],
  Ur = [
    "0",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "-1",
    "-2",
    "-3",
    "-4",
    "-5",
    "-6",
    "-7",
    "-8",
    "-9",
  ],
  L0 = ["0", "1"],
  M0 = ["0", "1"],
  ch = {
    ...T0,
    ...Ny,
    ..._y,
    position: {
      type: "enum",
      className: "rt-r-position",
      values: A0,
      responsive: !0,
    },
    inset: {
      type: "enum | string",
      className: "rt-r-inset",
      customProperties: ["--inset"],
      values: Ur,
      responsive: !0,
    },
    top: {
      type: "enum | string",
      className: "rt-r-top",
      customProperties: ["--top"],
      values: Ur,
      responsive: !0,
    },
    right: {
      type: "enum | string",
      className: "rt-r-right",
      customProperties: ["--right"],
      values: Ur,
      responsive: !0,
    },
    bottom: {
      type: "enum | string",
      className: "rt-r-bottom",
      customProperties: ["--bottom"],
      values: Ur,
      responsive: !0,
    },
    left: {
      type: "enum | string",
      className: "rt-r-left",
      customProperties: ["--left"],
      values: Ur,
      responsive: !0,
    },
    overflow: {
      type: "enum",
      className: "rt-r-overflow",
      values: Gs,
      responsive: !0,
    },
    overflowX: {
      type: "enum",
      className: "rt-r-ox",
      values: Gs,
      responsive: !0,
    },
    overflowY: {
      type: "enum",
      className: "rt-r-oy",
      values: Gs,
      responsive: !0,
    },
    flexBasis: {
      type: "string",
      className: "rt-r-fb",
      customProperties: ["--flex-basis"],
      responsive: !0,
    },
    flexShrink: {
      type: "enum | string",
      className: "rt-r-fs",
      customProperties: ["--flex-shrink"],
      values: L0,
      responsive: !0,
    },
    flexGrow: {
      type: "enum | string",
      className: "rt-r-fg",
      customProperties: ["--flex-grow"],
      values: M0,
      responsive: !0,
    },
    gridArea: {
      type: "string",
      className: "rt-r-ga",
      customProperties: ["--grid-area"],
      responsive: !0,
    },
    gridColumn: {
      type: "string",
      className: "rt-r-gc",
      customProperties: ["--grid-column"],
      responsive: !0,
    },
    gridColumnStart: {
      type: "string",
      className: "rt-r-gcs",
      customProperties: ["--grid-column-start"],
      responsive: !0,
    },
    gridColumnEnd: {
      type: "string",
      className: "rt-r-gce",
      customProperties: ["--grid-column-end"],
      responsive: !0,
    },
    gridRow: {
      type: "string",
      className: "rt-r-gr",
      customProperties: ["--grid-row"],
      responsive: !0,
    },
    gridRowStart: {
      type: "string",
      className: "rt-r-grs",
      customProperties: ["--grid-row-start"],
      responsive: !0,
    },
    gridRowEnd: {
      type: "string",
      className: "rt-r-gre",
      customProperties: ["--grid-row-end"],
      responsive: !0,
    },
  },
  D0 = g.forwardRef((e, t) => {
    const { className: n, asChild: r, as: o = "div", ...i } = Nr(e, R0, ch, _r);
    return g.createElement(r ? an : o, {
      ...i,
      ref: t,
      className: Qe("rt-Box", n),
    });
  });
D0.displayName = "Box";
const I0 = ["1", "2", "3", "4"],
  z0 = ["classic", "solid", "soft", "surface", "outline", "ghost"],
  Hc = {
    ...Pr,
    size: {
      type: "enum",
      className: "rt-r-size",
      values: I0,
      default: "2",
      responsive: !0,
    },
    variant: {
      type: "enum",
      className: "rt-variant",
      values: z0,
      default: "solid",
    },
    ...Ty,
    ...Ap,
    ...C0,
    loading: { type: "boolean", className: "rt-loading", default: !1 },
  },
  Ys = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
  F0 = {
    gap: {
      type: "enum | string",
      className: "rt-r-gap",
      customProperties: ["--gap"],
      values: Ys,
      responsive: !0,
    },
    gapX: {
      type: "enum | string",
      className: "rt-r-cg",
      customProperties: ["--column-gap"],
      values: Ys,
      responsive: !0,
    },
    gapY: {
      type: "enum | string",
      className: "rt-r-rg",
      customProperties: ["--row-gap"],
      values: Ys,
      responsive: !0,
    },
  },
  j0 = ["div", "span"],
  $0 = ["none", "inline-flex", "flex"],
  U0 = ["row", "column", "row-reverse", "column-reverse"],
  B0 = ["start", "center", "end", "baseline", "stretch"],
  V0 = ["start", "center", "end", "between"],
  H0 = ["nowrap", "wrap", "wrap-reverse"],
  W0 = {
    as: { type: "enum", values: j0, default: "div" },
    ...Pr,
    display: {
      type: "enum",
      className: "rt-r-display",
      values: $0,
      responsive: !0,
    },
    direction: {
      type: "enum",
      className: "rt-r-fd",
      values: U0,
      responsive: !0,
    },
    align: { type: "enum", className: "rt-r-ai", values: B0, responsive: !0 },
    justify: {
      type: "enum",
      className: "rt-r-jc",
      values: V0,
      parseValue: Q0,
      responsive: !0,
    },
    wrap: { type: "enum", className: "rt-r-fw", values: H0, responsive: !0 },
    ...F0,
  };
function Q0(e) {
  return e === "between" ? "space-between" : e;
}
const Wi = g.forwardRef((e, t) => {
  const { className: n, asChild: r, as: o = "div", ...i } = Nr(e, W0, ch, _r);
  return g.createElement(r ? an : o, {
    ...i,
    ref: t,
    className: Qe("rt-Flex", n),
  });
});
Wi.displayName = "Flex";
const K0 = ["1", "2", "3"],
  G0 = {
    size: {
      type: "enum",
      className: "rt-r-size",
      values: K0,
      default: "2",
      responsive: !0,
    },
    loading: { type: "boolean", default: !0 },
  },
  fh = g.forwardRef((e, t) => {
    const { className: n, children: r, loading: o, ...i } = Nr(e, G0, _r);
    if (!o) return r;
    const s = g.createElement(
      "span",
      { ...i, ref: t, className: Qe("rt-Spinner", n) },
      g.createElement("span", { className: "rt-SpinnerLeaf" }),
      g.createElement("span", { className: "rt-SpinnerLeaf" }),
      g.createElement("span", { className: "rt-SpinnerLeaf" }),
      g.createElement("span", { className: "rt-SpinnerLeaf" }),
      g.createElement("span", { className: "rt-SpinnerLeaf" }),
      g.createElement("span", { className: "rt-SpinnerLeaf" }),
      g.createElement("span", { className: "rt-SpinnerLeaf" }),
      g.createElement("span", { className: "rt-SpinnerLeaf" })
    );
    return r === void 0
      ? s
      : g.createElement(
          Wi,
          {
            asChild: !0,
            position: "relative",
            align: "center",
            justify: "center",
          },
          g.createElement(
            "span",
            null,
            g.createElement(
              "span",
              {
                "aria-hidden": !0,
                style: { display: "contents", visibility: "hidden" },
                inert: void 0,
              },
              r
            ),
            g.createElement(
              Wi,
              {
                asChild: !0,
                align: "center",
                justify: "center",
                position: "absolute",
                inset: "0",
              },
              g.createElement("span", null, s)
            )
          )
        );
  });
fh.displayName = "Spinner";
function Y0(e, t) {
  if (e !== void 0)
    return typeof e == "string"
      ? t(e)
      : Object.fromEntries(Object.entries(e).map(([n, r]) => [n, t(r)]));
}
function uw(e) {
  return e === "3" ? "3" : "2";
}
function X0(e) {
  switch (e) {
    case "1":
      return "1";
    case "2":
    case "3":
      return "2";
    case "4":
      return "3";
  }
}
const dh = g.forwardRef((e, t) => {
  const { size: n = Hc.size.default } = e,
    {
      className: r,
      children: o,
      asChild: i,
      color: s,
      radius: l,
      disabled: u = e.loading,
      ...a
    } = Nr(e, Hc, _r);
  return g.createElement(
    i ? an : "button",
    {
      "data-disabled": u || void 0,
      "data-accent-color": s,
      "data-radius": l,
      ...a,
      ref: t,
      className: Qe("rt-reset", "rt-BaseButton", r),
      disabled: u,
    },
    e.loading
      ? g.createElement(
          g.Fragment,
          null,
          g.createElement(
            "span",
            {
              style: { display: "contents", visibility: "hidden" },
              "aria-hidden": !0,
            },
            o
          ),
          g.createElement(qu, null, o),
          g.createElement(
            Wi,
            {
              asChild: !0,
              align: "center",
              justify: "center",
              position: "absolute",
              inset: "0",
            },
            g.createElement(
              "span",
              null,
              g.createElement(fh, { size: Y0(n, X0) })
            )
          )
        )
      : o
  );
});
dh.displayName = "BaseButton";
const q0 = g.forwardRef(({ className: e, ...t }, n) =>
  g.createElement(dh, { ...t, ref: n, className: Qe("rt-Button", e) })
);
q0.displayName = "Button";
const J0 = ["1", "2", "3", "4", "5"],
  Z0 = ["surface", "classic", "ghost"],
  b0 = {
    ...Pr,
    size: {
      type: "enum",
      className: "rt-r-size",
      values: J0,
      default: "1",
      responsive: !0,
    },
    variant: {
      type: "enum",
      className: "rt-variant",
      values: Z0,
      default: "surface",
    },
  },
  e1 = g.forwardRef((e, t) => {
    const { asChild: n, className: r, ...o } = Nr(e, b0, _r);
    return g.createElement(n ? an : "div", {
      ref: t,
      ...o,
      className: Qe("rt-reset", "rt-BaseCard", "rt-Card", r),
    });
  });
e1.displayName = "Card";
function t1() {
  const [e, t] = g.useState(() => !0);
  return (
    g.useEffect(function () {
      const r = window.matchMedia("(prefers-color-scheme: dark)");
      function o(i) {
        t(i.matches);
      }
      return (
        r.addEventListener("change", o),
        function () {
          r.removeEventListener("change", o);
        }
      );
    }, []),
    { isDark: e, appearance: e ? "dark" : "light" }
  );
}
const n1 = g.createContext("light");
function r1({ children: e, appearance: t = "auto" }) {
  const { appearance: n } = t1(),
    r = t === "auto" ? n : t;
  return $.jsx(n1.Provider, {
    value: r,
    children: $.jsx(uh, {
      accentColor: "plum",
      radius: "full",
      appearance: r,
      panelBackground: "translucent",
      children: e,
    }),
  });
}
const He = {
  BASE_URL: "/",
  BROWSER: "chrome",
  CHROME: !0,
  COMMAND: "build",
  DEV: !1,
  EDGE: !1,
  ENTRYPOINT: "html",
  FIREFOX: !1,
  MANIFEST_VERSION: 3,
  MODE: "production",
  OPERA: !1,
  PROD: !0,
  SAFARI: !1,
  SSR: !1,
  VITE_BASE_URL: "https://www.dobrowser.io",
  VITE_CJS_IGNORE_WARNING: "true",
  VITE_SUPABASE_ANON_KEY:
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9jdmtqaGJ5emhpb3BhcXFoa2djIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzIwNTQxMDEsImV4cCI6MjA0NzYzMDEwMX0.e4O_ZULtowQD6-uOBhOXKVt2re1tS0sk1LgpoiAeYKE",
  VITE_SUPABASE_URL: "https://ocvkjhbyzhiopaqqhkgc.supabase.co",
};
let o1 = 0;
function Wc(e, t) {
  const n = `atom${++o1}`,
    r = {
      toString() {
        return (He ? "production" : void 0) !== "production" && this.debugLabel
          ? n + ":" + this.debugLabel
          : n;
      },
    };
  return (
    typeof e == "function"
      ? (r.read = e)
      : ((r.init = e), (r.read = i1), (r.write = s1)),
    t && (r.write = t),
    r
  );
}
function i1(e) {
  return e(this);
}
function s1(e, t, n) {
  return t(this, typeof n == "function" ? n(e(this)) : n);
}
const Qc = (e, t) => (e.unstable_is ? e.unstable_is(t) : t === e),
  Xs = (e) => "init" in e,
  qs = (e) => !!e.write,
  Qi = new WeakMap(),
  Zl = (e) => {
    var t;
    return bl(e) && !((t = Qi.get(e)) != null && t[1]);
  },
  l1 = (e, t) => {
    const n = Qi.get(e);
    if (n) (n[1] = !0), n[0].forEach((r) => r(t));
    else if ((He ? "production" : void 0) !== "production")
      throw new Error("[Bug] cancelable promise not found");
  },
  u1 = (e) => {
    if (Qi.has(e)) return;
    const t = [new Set(), !1];
    Qi.set(e, t);
    const n = () => {
      t[1] = !0;
    };
    e.then(n, n),
      (e.onCancel = (r) => {
        t[0].add(r);
      });
  },
  bl = (e) => typeof (e == null ? void 0 : e.then) == "function",
  Kc = (e) => "v" in e || "e" in e,
  ei = (e) => {
    if ("e" in e) throw e.e;
    if ((He ? "production" : void 0) !== "production" && !("v" in e))
      throw new Error("[Bug] atom state is not initialized");
    return e.v;
  },
  ph = (e, t, n) => {
    n.p.has(e) ||
      (n.p.add(e),
      t.then(
        () => {
          n.p.delete(e);
        },
        () => {
          n.p.delete(e);
        }
      ));
  },
  Gc = (e, t, n, r, o) => {
    var i;
    if ((He ? "production" : void 0) !== "production" && r === t)
      throw new Error("[Bug] atom cannot depend on itself");
    n.d.set(r, o.n),
      Zl(n.v) && ph(t, n.v, o),
      (i = o.m) == null || i.t.add(t),
      e && a1(e, r, t);
  },
  jn = () => [new Map(), new Map(), new Set()],
  Js = (e, t, n) => {
    e[0].has(t) || e[0].set(t, new Set()), e[1].set(t, n);
  },
  a1 = (e, t, n) => {
    const r = e[0].get(t);
    r && r.add(n);
  },
  c1 = (e, t) => e[0].get(t),
  Yc = (e, t) => {
    e[2].add(t);
  },
  pn = (e) => {
    for (; e[1].size || e[2].size; ) {
      e[0].clear();
      const t = new Set(e[1].values());
      e[1].clear();
      const n = new Set(e[2]);
      e[2].clear(),
        t.forEach((r) => {
          var o;
          return (o = r.m) == null ? void 0 : o.l.forEach((i) => i());
        }),
        n.forEach((r) => r());
    }
  },
  hh = (...[e, t, n, r]) => {
    let o;
    (He ? "production" : void 0) !== "production" && (o = new Set());
    const i = (c, d, v) => {
        const E = "v" in d,
          x = d.v,
          C = Zl(d.v) ? d.v : null;
        if (bl(v)) {
          u1(v);
          for (const k of d.d.keys()) ph(c, v, e(k));
          (d.v = v), delete d.e;
        } else (d.v = v), delete d.e;
        (!E || !Object.is(x, d.v)) && (++d.n, C && l1(C, v));
      },
      s = (c, d, v) => {
        var E;
        const x = e(d);
        if (
          Kc(x) &&
          ((x.m && !(v != null && v.has(d))) ||
            Array.from(x.d).every(([D, j]) => s(c, D, v).n === j))
        )
          return x;
        x.d.clear();
        let C = !0;
        const k = (D) => {
          if (Qc(d, D)) {
            const z = e(D);
            if (!Kc(z))
              if (Xs(D)) i(D, z, D.init);
              else throw new Error("no atom init");
            return ei(z);
          }
          const j = s(c, D, v);
          if (C) Gc(c, d, x, D, j);
          else {
            const z = jn();
            Gc(z, d, x, D, j), h(z, d, x), pn(z);
          }
          return ei(j);
        };
        let T, R;
        const I = {
          get signal() {
            return T || (T = new AbortController()), T.signal;
          },
          get setSelf() {
            return (
              (He ? "production" : void 0) !== "production" &&
                !qs(d) &&
                console.warn(
                  "setSelf function cannot be used with read-only atom"
                ),
              !R &&
                qs(d) &&
                (R = (...D) => {
                  if (
                    ((He ? "production" : void 0) !== "production" &&
                      C &&
                      console.warn("setSelf function cannot be called in sync"),
                    !C)
                  )
                    return p(d, ...D);
                }),
              R
            );
          },
        };
        try {
          const D = t(d, k, I);
          if ((i(d, x, D), bl(D))) {
            (E = D.onCancel) == null ||
              E.call(D, () => (T == null ? void 0 : T.abort()));
            const j = () => {
              if (x.m) {
                const z = jn();
                h(z, d, x), pn(z);
              }
            };
            D.then(j, j);
          }
          return x;
        } catch (D) {
          return delete x.v, (x.e = D), ++x.n, x;
        } finally {
          C = !1;
        }
      },
      l = (c) => ei(s(void 0, c)),
      u = (c, d, v) => {
        var E, x;
        const C = new Map();
        for (const k of ((E = v.m) == null ? void 0 : E.t) || [])
          C.set(k, e(k));
        for (const k of v.p) C.set(k, e(k));
        return (
          (x = c1(c, d)) == null ||
            x.forEach((k) => {
              C.set(k, e(k));
            }),
          C
        );
      },
      a = (c, d, v) => {
        const E = [],
          x = new Set(),
          C = (T, R) => {
            if (!x.has(T)) {
              x.add(T);
              for (const [I, D] of u(c, T, R)) T !== I && C(I, D);
              E.push([T, R, R.n]);
            }
          };
        C(d, v);
        const k = new Set([d]);
        for (let T = E.length - 1; T >= 0; --T) {
          const [R, I, D] = E[T];
          let j = !1;
          for (const z of I.d.keys())
            if (z !== R && k.has(z)) {
              j = !0;
              break;
            }
          j && (s(c, R, x), h(c, R, I), D !== I.n && (Js(c, R, I), k.add(R))),
            x.delete(R);
        }
      },
      f = (c, d, ...v) =>
        n(
          d,
          (k) => ei(s(c, k)),
          (k, ...T) => {
            const R = e(k);
            let I;
            if (Qc(d, k)) {
              if (!Xs(k)) throw new Error("atom not writable");
              const D = "v" in R,
                j = R.v,
                z = T[0];
              i(k, R, z),
                h(c, k, R),
                (!D || !Object.is(j, R.v)) && (Js(c, k, R), a(c, k, R));
            } else I = f(c, k, ...T);
            return pn(c), I;
          },
          ...v
        ),
      p = (c, ...d) => {
        const v = jn(),
          E = f(v, c, ...d);
        return pn(v), E;
      },
      h = (c, d, v) => {
        if (v.m && !Zl(v.v)) {
          for (const E of v.d.keys())
            v.m.d.has(E) || (y(c, E, e(E)).t.add(d), v.m.d.add(E));
          for (const E of v.m.d || [])
            if (!v.d.has(E)) {
              v.m.d.delete(E);
              const x = w(c, E, e(E));
              x == null || x.t.delete(d);
            }
        }
      },
      y = (c, d, v) => {
        if (!v.m) {
          s(c, d);
          for (const E of v.d.keys()) y(c, E, e(E)).t.add(d);
          if (
            ((v.m = { l: new Set(), d: new Set(v.d.keys()), t: new Set() }),
            (He ? "production" : void 0) !== "production" && o.add(d),
            qs(d))
          ) {
            const E = v.m;
            Yc(c, () => {
              const x = r(d, (...C) => f(c, d, ...C));
              x && (E.u = x);
            });
          }
        }
        return v.m;
      },
      w = (c, d, v) => {
        if (
          v.m &&
          !v.m.l.size &&
          !Array.from(v.m.t).some((E) => {
            var x;
            return (x = e(E).m) == null ? void 0 : x.d.has(d);
          })
        ) {
          const E = v.m.u;
          E && Yc(c, E),
            delete v.m,
            (He ? "production" : void 0) !== "production" && o.delete(d);
          for (const x of v.d.keys()) {
            const C = w(c, x, e(x));
            C == null || C.t.delete(d);
          }
          return;
        }
        return v.m;
      },
      m = {
        get: l,
        set: p,
        sub: (c, d) => {
          const v = jn(),
            E = e(c),
            x = y(v, c, E);
          pn(v);
          const C = x.l;
          return (
            C.add(d),
            () => {
              C.delete(d);
              const k = jn();
              w(k, c, E), pn(k);
            }
          );
        },
        unstable_derive: (c) => hh(...c(e, t, n, r)),
      };
    return (
      (He ? "production" : void 0) !== "production" &&
        Object.assign(m, {
          dev4_get_internal_weak_map: () => ({
            get: (d) => {
              const v = e(d);
              if (v.n !== 0) return v;
            },
          }),
          dev4_get_mounted_atoms: () => o,
          dev4_restore_atoms: (d) => {
            const v = jn();
            for (const [E, x] of d)
              if (Xs(E)) {
                const C = e(E),
                  k = "v" in C,
                  T = C.v;
                i(E, C, x),
                  h(v, E, C),
                  (!k || !Object.is(T, C.v)) && (Js(v, E, C), a(v, E, C));
              }
            pn(v);
          },
        }),
      m
    );
  },
  f1 = () => {
    const e = new WeakMap();
    return hh(
      (n) => {
        if ((He ? "production" : void 0) !== "production" && !n)
          throw new Error("Atom is undefined or null");
        let r = e.get(n);
        return (
          r || ((r = { d: new Map(), p: new Set(), n: 0 }), e.set(n, r)), r
        );
      },
      (n, ...r) => n.read(...r),
      (n, ...r) => n.write(...r),
      (n, ...r) => {
        var o;
        return (o = n.onMount) == null ? void 0 : o.call(n, ...r);
      }
    );
  };
let Br;
const d1 = () => (
    Br ||
      ((Br = f1()),
      (He ? "production" : void 0) !== "production" &&
        (globalThis.__JOTAI_DEFAULT_STORE__ ||
          (globalThis.__JOTAI_DEFAULT_STORE__ = Br),
        globalThis.__JOTAI_DEFAULT_STORE__ !== Br &&
          console.warn(
            "Detected multiple Jotai instances. It may cause unexpected behavior with the default store. https://github.com/pmndrs/jotai/discussions/2044"
          ))),
    Br
  ),
  mh = {
    BASE_URL: "/",
    BROWSER: "chrome",
    CHROME: !0,
    COMMAND: "build",
    DEV: !1,
    EDGE: !1,
    ENTRYPOINT: "html",
    FIREFOX: !1,
    MANIFEST_VERSION: 3,
    MODE: "production",
    OPERA: !1,
    PROD: !0,
    SAFARI: !1,
    SSR: !1,
    VITE_BASE_URL: "https://www.dobrowser.io",
    VITE_CJS_IGNORE_WARNING: "true",
    VITE_SUPABASE_ANON_KEY:
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9jdmtqaGJ5emhpb3BhcXFoa2djIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzIwNTQxMDEsImV4cCI6MjA0NzYzMDEwMX0.e4O_ZULtowQD6-uOBhOXKVt2re1tS0sk1LgpoiAeYKE",
    VITE_SUPABASE_URL: "https://ocvkjhbyzhiopaqqhkgc.supabase.co",
  },
  p1 = g.createContext(void 0),
  vh = (e) => g.useContext(p1) || d1(),
  yh = (e) => typeof (e == null ? void 0 : e.then) == "function",
  h1 = (e) => {
    (e.status = "pending"),
      e.then(
        (t) => {
          (e.status = "fulfilled"), (e.value = t);
        },
        (t) => {
          (e.status = "rejected"), (e.reason = t);
        }
      );
  },
  m1 =
    Ef.use ||
    ((e) => {
      if (e.status === "pending") throw e;
      if (e.status === "fulfilled") return e.value;
      throw e.status === "rejected" ? e.reason : (h1(e), e);
    }),
  Zs = new WeakMap(),
  v1 = (e) => {
    let t = Zs.get(e);
    return (
      t ||
        ((t = new Promise((n, r) => {
          let o = e;
          const i = (u) => (a) => {
              o === u && n(a);
            },
            s = (u) => (a) => {
              o === u && r(a);
            },
            l = (u) => {
              "onCancel" in u &&
                typeof u.onCancel == "function" &&
                u.onCancel((a) => {
                  if ((mh ? "production" : void 0) !== "production" && a === u)
                    throw new Error(
                      "[Bug] p is not updated even after cancelation"
                    );
                  yh(a)
                    ? (Zs.set(a, t), (o = a), a.then(i(a), s(a)), l(a))
                    : n(a);
                });
            };
          e.then(i(e), s(e)), l(e);
        })),
        Zs.set(e, t)),
      t
    );
  };
function gh(e, t) {
  const n = vh(),
    [[r, o, i], s] = g.useReducer(
      (a) => {
        const f = n.get(e);
        return Object.is(a[0], f) && a[1] === n && a[2] === e ? a : [f, n, e];
      },
      void 0,
      () => [n.get(e), n, e]
    );
  let l = r;
  if (
    ((o !== n || i !== e) && (s(), (l = n.get(e))),
    g.useEffect(() => {
      const a = n.sub(e, () => {
        s();
      });
      return s(), a;
    }, [n, e, void 0]),
    g.useDebugValue(l),
    yh(l))
  ) {
    const a = v1(l);
    return m1(a);
  }
  return l;
}
function y1(e, t) {
  const n = vh();
  return g.useCallback(
    (...o) => {
      if ((mh ? "production" : void 0) !== "production" && !("write" in e))
        throw new Error("not writable atom");
      return n.set(e, ...o);
    },
    [n, e]
  );
}
function aw(e, t) {
  return [gh(e), y1(e)];
}
const ca = {
    BASE_URL: "/",
    BROWSER: "chrome",
    CHROME: !0,
    COMMAND: "build",
    DEV: !1,
    EDGE: !1,
    ENTRYPOINT: "html",
    FIREFOX: !1,
    MANIFEST_VERSION: 3,
    MODE: "production",
    OPERA: !1,
    PROD: !0,
    SAFARI: !1,
    SSR: !1,
    VITE_BASE_URL: "https://www.dobrowser.io",
    VITE_CJS_IGNORE_WARNING: "true",
    VITE_SUPABASE_ANON_KEY:
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9jdmtqaGJ5emhpb3BhcXFoa2djIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzIwNTQxMDEsImV4cCI6MjA0NzYzMDEwMX0.e4O_ZULtowQD6-uOBhOXKVt2re1tS0sk1LgpoiAeYKE",
    VITE_SUPABASE_URL: "https://ocvkjhbyzhiopaqqhkgc.supabase.co",
  },
  g1 = Symbol((ca ? "production" : void 0) !== "production" ? "RESET" : ""),
  w1 = (e) => typeof (e == null ? void 0 : e.then) == "function";
function S1(
  e = () => {
    try {
      return window.localStorage;
    } catch (n) {
      (ca ? "production" : void 0) !== "production" &&
        typeof window < "u" &&
        console.warn(n);
      return;
    }
  },
  t
) {
  var n;
  let r, o;
  const i = {
      getItem: (u, a) => {
        var f, p;
        const h = (w) => {
            if (((w = w || ""), r !== w)) {
              try {
                o = JSON.parse(w, t == null ? void 0 : t.reviver);
              } catch {
                return a;
              }
              r = w;
            }
            return o;
          },
          y =
            (p = (f = e()) == null ? void 0 : f.getItem(u)) != null ? p : null;
        return w1(y) ? y.then(h) : h(y);
      },
      setItem: (u, a) => {
        var f;
        return (f = e()) == null
          ? void 0
          : f.setItem(u, JSON.stringify(a, void 0));
      },
      removeItem: (u) => {
        var a;
        return (a = e()) == null ? void 0 : a.removeItem(u);
      },
    },
    s = (u) => (a, f, p) =>
      u(a, (h) => {
        let y;
        try {
          y = JSON.parse(h || "");
        } catch {
          y = p;
        }
        f(y);
      });
  let l;
  try {
    l = (n = e()) == null ? void 0 : n.subscribe;
  } catch {}
  return (
    !l &&
      typeof window < "u" &&
      typeof window.addEventListener == "function" &&
      window.Storage &&
      (l = (u, a) => {
        if (!(e() instanceof window.Storage)) return () => {};
        const f = (p) => {
          p.storageArea === e() && p.key === u && a(p.newValue);
        };
        return (
          window.addEventListener("storage", f),
          () => {
            window.removeEventListener("storage", f);
          }
        );
      }),
    l && (i.subscribe = s(l)),
    i
  );
}
const E1 = S1();
function x1(e, t, n = E1, r) {
  const o = Wc(t);
  return (
    (ca ? "production" : void 0) !== "production" && (o.debugPrivate = !0),
    (o.onMount = (s) => {
      s(n.getItem(e, t));
      let l;
      return n.subscribe && (l = n.subscribe(e, s, t)), l;
    }),
    Wc(
      (s) => s(o),
      (s, l, u) => {
        const a = typeof u == "function" ? u(s(o)) : u;
        return a === g1
          ? (l(o, t), n.removeItem(e))
          : a instanceof Promise
          ? a.then((f) => (l(o, f), n.setItem(e, f)))
          : (l(o, a), n.setItem(e, a));
      }
    )
  );
}
function C1(e, t) {
  return x1(e, t, {
    getItem: async (n) => {
      const r = await chrome.storage.local.get(n);
      return r[n] === void 0 ? t : r[n];
    },
    setItem: async (n, r) => {
      await chrome.storage.local.set({ [n]: r });
    },
    removeItem: async (n) => {
      await chrome.storage.local.remove(n);
    },
  });
}
const k1 = C1("theme", "auto");
var vs = class {
    constructor() {
      (this.listeners = new Set()),
        (this.subscribe = this.subscribe.bind(this));
    }
    subscribe(e) {
      return (
        this.listeners.add(e),
        this.onSubscribe(),
        () => {
          this.listeners.delete(e), this.onUnsubscribe();
        }
      );
    }
    hasListeners() {
      return this.listeners.size > 0;
    }
    onSubscribe() {}
    onUnsubscribe() {}
  },
  ys = typeof window > "u" || "Deno" in globalThis;
function Je() {}
function P1(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function N1(e) {
  return typeof e == "number" && e >= 0 && e !== 1 / 0;
}
function _1(e, t) {
  return Math.max(e + (t || 0) - Date.now(), 0);
}
function Xc(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function O1(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function qc(e, t) {
  const {
    type: n = "all",
    exact: r,
    fetchStatus: o,
    predicate: i,
    queryKey: s,
    stale: l,
  } = e;
  if (s) {
    if (r) {
      if (t.queryHash !== fa(s, t.options)) return !1;
    } else if (!ko(t.queryKey, s)) return !1;
  }
  if (n !== "all") {
    const u = t.isActive();
    if ((n === "active" && !u) || (n === "inactive" && u)) return !1;
  }
  return !(
    (typeof l == "boolean" && t.isStale() !== l) ||
    (o && o !== t.state.fetchStatus) ||
    (i && !i(t))
  );
}
function Jc(e, t) {
  const { exact: n, status: r, predicate: o, mutationKey: i } = e;
  if (i) {
    if (!t.options.mutationKey) return !1;
    if (n) {
      if (Co(t.options.mutationKey) !== Co(i)) return !1;
    } else if (!ko(t.options.mutationKey, i)) return !1;
  }
  return !((r && t.state.status !== r) || (o && !o(t)));
}
function fa(e, t) {
  return ((t == null ? void 0 : t.queryKeyHashFn) || Co)(e);
}
function Co(e) {
  return JSON.stringify(e, (t, n) =>
    eu(n)
      ? Object.keys(n)
          .sort()
          .reduce((r, o) => ((r[o] = n[o]), r), {})
      : n
  );
}
function ko(e, t) {
  return e === t
    ? !0
    : typeof e != typeof t
    ? !1
    : e && t && typeof e == "object" && typeof t == "object"
    ? !Object.keys(t).some((n) => !ko(e[n], t[n]))
    : !1;
}
function wh(e, t) {
  if (e === t) return e;
  const n = Zc(e) && Zc(t);
  if (n || (eu(e) && eu(t))) {
    const r = n ? e : Object.keys(e),
      o = r.length,
      i = n ? t : Object.keys(t),
      s = i.length,
      l = n ? [] : {};
    let u = 0;
    for (let a = 0; a < s; a++) {
      const f = n ? a : i[a];
      ((!n && r.includes(f)) || n) && e[f] === void 0 && t[f] === void 0
        ? ((l[f] = void 0), u++)
        : ((l[f] = wh(e[f], t[f])), l[f] === e[f] && e[f] !== void 0 && u++);
    }
    return o === s && u === o ? e : l;
  }
  return t;
}
function cw(e, t) {
  if (!t || Object.keys(e).length !== Object.keys(t).length) return !1;
  for (const n in e) if (e[n] !== t[n]) return !1;
  return !0;
}
function Zc(e) {
  return Array.isArray(e) && e.length === Object.keys(e).length;
}
function eu(e) {
  if (!bc(e)) return !1;
  const t = e.constructor;
  if (t === void 0) return !0;
  const n = t.prototype;
  return !(
    !bc(n) ||
    !n.hasOwnProperty("isPrototypeOf") ||
    Object.getPrototypeOf(e) !== Object.prototype
  );
}
function bc(e) {
  return Object.prototype.toString.call(e) === "[object Object]";
}
function R1(e) {
  return new Promise((t) => {
    setTimeout(t, e);
  });
}
function T1(e, t, n) {
  return typeof n.structuralSharing == "function"
    ? n.structuralSharing(e, t)
    : n.structuralSharing !== !1
    ? wh(e, t)
    : t;
}
function A1(e, t, n = 0) {
  const r = [...e, t];
  return n && r.length > n ? r.slice(1) : r;
}
function L1(e, t, n = 0) {
  const r = [t, ...e];
  return n && r.length > n ? r.slice(0, -1) : r;
}
var da = Symbol();
function Sh(e, t) {
  return !e.queryFn && t != null && t.initialPromise
    ? () => t.initialPromise
    : !e.queryFn || e.queryFn === da
    ? () => Promise.reject(new Error(`Missing queryFn: '${e.queryHash}'`))
    : e.queryFn;
}
var wn,
  $t,
  or,
  nf,
  M1 =
    ((nf = class extends vs {
      constructor() {
        super();
        V(this, wn);
        V(this, $t);
        V(this, or);
        F(this, or, (t) => {
          if (!ys && window.addEventListener) {
            const n = () => t();
            return (
              window.addEventListener("visibilitychange", n, !1),
              () => {
                window.removeEventListener("visibilitychange", n);
              }
            );
          }
        });
      }
      onSubscribe() {
        N(this, $t) || this.setEventListener(N(this, or));
      }
      onUnsubscribe() {
        var t;
        this.hasListeners() ||
          ((t = N(this, $t)) == null || t.call(this), F(this, $t, void 0));
      }
      setEventListener(t) {
        var n;
        F(this, or, t),
          (n = N(this, $t)) == null || n.call(this),
          F(
            this,
            $t,
            t((r) => {
              typeof r == "boolean" ? this.setFocused(r) : this.onFocus();
            })
          );
      }
      setFocused(t) {
        N(this, wn) !== t && (F(this, wn, t), this.onFocus());
      }
      onFocus() {
        const t = this.isFocused();
        this.listeners.forEach((n) => {
          n(t);
        });
      }
      isFocused() {
        var t;
        return typeof N(this, wn) == "boolean"
          ? N(this, wn)
          : ((t = globalThis.document) == null ? void 0 : t.visibilityState) !==
              "hidden";
      }
    }),
    (wn = new WeakMap()),
    ($t = new WeakMap()),
    (or = new WeakMap()),
    nf),
  Eh = new M1(),
  ir,
  Ut,
  sr,
  rf,
  D1 =
    ((rf = class extends vs {
      constructor() {
        super();
        V(this, ir, !0);
        V(this, Ut);
        V(this, sr);
        F(this, sr, (t) => {
          if (!ys && window.addEventListener) {
            const n = () => t(!0),
              r = () => t(!1);
            return (
              window.addEventListener("online", n, !1),
              window.addEventListener("offline", r, !1),
              () => {
                window.removeEventListener("online", n),
                  window.removeEventListener("offline", r);
              }
            );
          }
        });
      }
      onSubscribe() {
        N(this, Ut) || this.setEventListener(N(this, sr));
      }
      onUnsubscribe() {
        var t;
        this.hasListeners() ||
          ((t = N(this, Ut)) == null || t.call(this), F(this, Ut, void 0));
      }
      setEventListener(t) {
        var n;
        F(this, sr, t),
          (n = N(this, Ut)) == null || n.call(this),
          F(this, Ut, t(this.setOnline.bind(this)));
      }
      setOnline(t) {
        N(this, ir) !== t &&
          (F(this, ir, t),
          this.listeners.forEach((r) => {
            r(t);
          }));
      }
      isOnline() {
        return N(this, ir);
      }
    }),
    (ir = new WeakMap()),
    (Ut = new WeakMap()),
    (sr = new WeakMap()),
    rf),
  Ki = new D1();
function I1() {
  let e, t;
  const n = new Promise((o, i) => {
    (e = o), (t = i);
  });
  (n.status = "pending"), n.catch(() => {});
  function r(o) {
    Object.assign(n, o), delete n.resolve, delete n.reject;
  }
  return (
    (n.resolve = (o) => {
      r({ status: "fulfilled", value: o }), e(o);
    }),
    (n.reject = (o) => {
      r({ status: "rejected", reason: o }), t(o);
    }),
    n
  );
}
function z1(e) {
  return Math.min(1e3 * 2 ** e, 3e4);
}
function xh(e) {
  return (e ?? "online") === "online" ? Ki.isOnline() : !0;
}
var Ch = class extends Error {
  constructor(e) {
    super("CancelledError"),
      (this.revert = e == null ? void 0 : e.revert),
      (this.silent = e == null ? void 0 : e.silent);
  }
};
function bs(e) {
  return e instanceof Ch;
}
function kh(e) {
  let t = !1,
    n = 0,
    r = !1,
    o;
  const i = I1(),
    s = (S) => {
      var P;
      r || (h(new Ch(S)), (P = e.abort) == null || P.call(e));
    },
    l = () => {
      t = !0;
    },
    u = () => {
      t = !1;
    },
    a = () =>
      Eh.isFocused() &&
      (e.networkMode === "always" || Ki.isOnline()) &&
      e.canRun(),
    f = () => xh(e.networkMode) && e.canRun(),
    p = (S) => {
      var P;
      r ||
        ((r = !0),
        (P = e.onSuccess) == null || P.call(e, S),
        o == null || o(),
        i.resolve(S));
    },
    h = (S) => {
      var P;
      r ||
        ((r = !0),
        (P = e.onError) == null || P.call(e, S),
        o == null || o(),
        i.reject(S));
    },
    y = () =>
      new Promise((S) => {
        var P;
        (o = (m) => {
          (r || a()) && S(m);
        }),
          (P = e.onPause) == null || P.call(e);
      }).then(() => {
        var S;
        (o = void 0), r || (S = e.onContinue) == null || S.call(e);
      }),
    w = () => {
      if (r) return;
      let S;
      const P = n === 0 ? e.initialPromise : void 0;
      try {
        S = P ?? e.fn();
      } catch (m) {
        S = Promise.reject(m);
      }
      Promise.resolve(S)
        .then(p)
        .catch((m) => {
          var x;
          if (r) return;
          const c = e.retry ?? (ys ? 0 : 3),
            d = e.retryDelay ?? z1,
            v = typeof d == "function" ? d(n, m) : d,
            E =
              c === !0 ||
              (typeof c == "number" && n < c) ||
              (typeof c == "function" && c(n, m));
          if (t || !E) {
            h(m);
            return;
          }
          n++,
            (x = e.onFail) == null || x.call(e, n, m),
            R1(v)
              .then(() => (a() ? void 0 : y()))
              .then(() => {
                t ? h(m) : w();
              });
        });
    };
  return {
    promise: i,
    cancel: s,
    continue: () => (o == null || o(), i),
    cancelRetry: l,
    continueRetry: u,
    canStart: f,
    start: () => (f() ? w() : y().then(w), i),
  };
}
function F1() {
  let e = [],
    t = 0,
    n = (l) => {
      l();
    },
    r = (l) => {
      l();
    },
    o = (l) => setTimeout(l, 0);
  const i = (l) => {
      t
        ? e.push(l)
        : o(() => {
            n(l);
          });
    },
    s = () => {
      const l = e;
      (e = []),
        l.length &&
          o(() => {
            r(() => {
              l.forEach((u) => {
                n(u);
              });
            });
          });
    };
  return {
    batch: (l) => {
      let u;
      t++;
      try {
        u = l();
      } finally {
        t--, t || s();
      }
      return u;
    },
    batchCalls:
      (l) =>
      (...u) => {
        i(() => {
          l(...u);
        });
      },
    schedule: i,
    setNotifyFunction: (l) => {
      n = l;
    },
    setBatchNotifyFunction: (l) => {
      r = l;
    },
    setScheduler: (l) => {
      o = l;
    },
  };
}
var Se = F1(),
  Sn,
  of,
  Ph =
    ((of = class {
      constructor() {
        V(this, Sn);
      }
      destroy() {
        this.clearGcTimeout();
      }
      scheduleGc() {
        this.clearGcTimeout(),
          N1(this.gcTime) &&
            F(
              this,
              Sn,
              setTimeout(() => {
                this.optionalRemove();
              }, this.gcTime)
            );
      }
      updateGcTime(e) {
        this.gcTime = Math.max(
          this.gcTime || 0,
          e ?? (ys ? 1 / 0 : 5 * 60 * 1e3)
        );
      }
      clearGcTimeout() {
        N(this, Sn) && (clearTimeout(N(this, Sn)), F(this, Sn, void 0));
      }
    }),
    (Sn = new WeakMap()),
    of),
  lr,
  ur,
  Ue,
  me,
  Po,
  En,
  Ze,
  wt,
  sf,
  j1 =
    ((sf = class extends Ph {
      constructor(t) {
        super();
        V(this, Ze);
        V(this, lr);
        V(this, ur);
        V(this, Ue);
        V(this, me);
        V(this, Po);
        V(this, En);
        F(this, En, !1),
          F(this, Po, t.defaultOptions),
          this.setOptions(t.options),
          (this.observers = []),
          F(this, Ue, t.cache),
          (this.queryKey = t.queryKey),
          (this.queryHash = t.queryHash),
          F(this, lr, U1(this.options)),
          (this.state = t.state ?? N(this, lr)),
          this.scheduleGc();
      }
      get meta() {
        return this.options.meta;
      }
      get promise() {
        var t;
        return (t = N(this, me)) == null ? void 0 : t.promise;
      }
      setOptions(t) {
        (this.options = { ...N(this, Po), ...t }),
          this.updateGcTime(this.options.gcTime);
      }
      optionalRemove() {
        !this.observers.length &&
          this.state.fetchStatus === "idle" &&
          N(this, Ue).remove(this);
      }
      setData(t, n) {
        const r = T1(this.state.data, t, this.options);
        return (
          de(this, Ze, wt).call(this, {
            data: r,
            type: "success",
            dataUpdatedAt: n == null ? void 0 : n.updatedAt,
            manual: n == null ? void 0 : n.manual,
          }),
          r
        );
      }
      setState(t, n) {
        de(this, Ze, wt).call(this, {
          type: "setState",
          state: t,
          setStateOptions: n,
        });
      }
      cancel(t) {
        var r, o;
        const n = (r = N(this, me)) == null ? void 0 : r.promise;
        return (
          (o = N(this, me)) == null || o.cancel(t),
          n ? n.then(Je).catch(Je) : Promise.resolve()
        );
      }
      destroy() {
        super.destroy(), this.cancel({ silent: !0 });
      }
      reset() {
        this.destroy(), this.setState(N(this, lr));
      }
      isActive() {
        return this.observers.some((t) => O1(t.options.enabled, this) !== !1);
      }
      isDisabled() {
        return this.getObserversCount() > 0
          ? !this.isActive()
          : this.options.queryFn === da ||
              this.state.dataUpdateCount + this.state.errorUpdateCount === 0;
      }
      isStale() {
        return this.state.isInvalidated
          ? !0
          : this.getObserversCount() > 0
          ? this.observers.some((t) => t.getCurrentResult().isStale)
          : this.state.data === void 0;
      }
      isStaleByTime(t = 0) {
        return (
          this.state.isInvalidated ||
          this.state.data === void 0 ||
          !_1(this.state.dataUpdatedAt, t)
        );
      }
      onFocus() {
        var n;
        const t = this.observers.find((r) => r.shouldFetchOnWindowFocus());
        t == null || t.refetch({ cancelRefetch: !1 }),
          (n = N(this, me)) == null || n.continue();
      }
      onOnline() {
        var n;
        const t = this.observers.find((r) => r.shouldFetchOnReconnect());
        t == null || t.refetch({ cancelRefetch: !1 }),
          (n = N(this, me)) == null || n.continue();
      }
      addObserver(t) {
        this.observers.includes(t) ||
          (this.observers.push(t),
          this.clearGcTimeout(),
          N(this, Ue).notify({
            type: "observerAdded",
            query: this,
            observer: t,
          }));
      }
      removeObserver(t) {
        this.observers.includes(t) &&
          ((this.observers = this.observers.filter((n) => n !== t)),
          this.observers.length ||
            (N(this, me) &&
              (N(this, En)
                ? N(this, me).cancel({ revert: !0 })
                : N(this, me).cancelRetry()),
            this.scheduleGc()),
          N(this, Ue).notify({
            type: "observerRemoved",
            query: this,
            observer: t,
          }));
      }
      getObserversCount() {
        return this.observers.length;
      }
      invalidate() {
        this.state.isInvalidated ||
          de(this, Ze, wt).call(this, { type: "invalidate" });
      }
      fetch(t, n) {
        var u, a, f;
        if (this.state.fetchStatus !== "idle") {
          if (this.state.data !== void 0 && n != null && n.cancelRefetch)
            this.cancel({ silent: !0 });
          else if (N(this, me))
            return N(this, me).continueRetry(), N(this, me).promise;
        }
        if ((t && this.setOptions(t), !this.options.queryFn)) {
          const p = this.observers.find((h) => h.options.queryFn);
          p && this.setOptions(p.options);
        }
        const r = new AbortController(),
          o = (p) => {
            Object.defineProperty(p, "signal", {
              enumerable: !0,
              get: () => (F(this, En, !0), r.signal),
            });
          },
          i = () => {
            const p = Sh(this.options, n),
              h = { queryKey: this.queryKey, meta: this.meta };
            return (
              o(h),
              F(this, En, !1),
              this.options.persister ? this.options.persister(p, h, this) : p(h)
            );
          },
          s = {
            fetchOptions: n,
            options: this.options,
            queryKey: this.queryKey,
            state: this.state,
            fetchFn: i,
          };
        o(s),
          (u = this.options.behavior) == null || u.onFetch(s, this),
          F(this, ur, this.state),
          (this.state.fetchStatus === "idle" ||
            this.state.fetchMeta !==
              ((a = s.fetchOptions) == null ? void 0 : a.meta)) &&
            de(this, Ze, wt).call(this, {
              type: "fetch",
              meta: (f = s.fetchOptions) == null ? void 0 : f.meta,
            });
        const l = (p) => {
          var h, y, w, S;
          (bs(p) && p.silent) ||
            de(this, Ze, wt).call(this, { type: "error", error: p }),
            bs(p) ||
              ((y = (h = N(this, Ue).config).onError) == null ||
                y.call(h, p, this),
              (S = (w = N(this, Ue).config).onSettled) == null ||
                S.call(w, this.state.data, p, this)),
            this.scheduleGc();
        };
        return (
          F(
            this,
            me,
            kh({
              initialPromise: n == null ? void 0 : n.initialPromise,
              fn: s.fetchFn,
              abort: r.abort.bind(r),
              onSuccess: (p) => {
                var h, y, w, S;
                if (p === void 0) {
                  l(new Error(`${this.queryHash} data is undefined`));
                  return;
                }
                try {
                  this.setData(p);
                } catch (P) {
                  l(P);
                  return;
                }
                (y = (h = N(this, Ue).config).onSuccess) == null ||
                  y.call(h, p, this),
                  (S = (w = N(this, Ue).config).onSettled) == null ||
                    S.call(w, p, this.state.error, this),
                  this.scheduleGc();
              },
              onError: l,
              onFail: (p, h) => {
                de(this, Ze, wt).call(this, {
                  type: "failed",
                  failureCount: p,
                  error: h,
                });
              },
              onPause: () => {
                de(this, Ze, wt).call(this, { type: "pause" });
              },
              onContinue: () => {
                de(this, Ze, wt).call(this, { type: "continue" });
              },
              retry: s.options.retry,
              retryDelay: s.options.retryDelay,
              networkMode: s.options.networkMode,
              canRun: () => !0,
            })
          ),
          N(this, me).start()
        );
      }
    }),
    (lr = new WeakMap()),
    (ur = new WeakMap()),
    (Ue = new WeakMap()),
    (me = new WeakMap()),
    (Po = new WeakMap()),
    (En = new WeakMap()),
    (Ze = new WeakSet()),
    (wt = function (t) {
      const n = (r) => {
        switch (t.type) {
          case "failed":
            return {
              ...r,
              fetchFailureCount: t.failureCount,
              fetchFailureReason: t.error,
            };
          case "pause":
            return { ...r, fetchStatus: "paused" };
          case "continue":
            return { ...r, fetchStatus: "fetching" };
          case "fetch":
            return {
              ...r,
              ...$1(r.data, this.options),
              fetchMeta: t.meta ?? null,
            };
          case "success":
            return {
              ...r,
              data: t.data,
              dataUpdateCount: r.dataUpdateCount + 1,
              dataUpdatedAt: t.dataUpdatedAt ?? Date.now(),
              error: null,
              isInvalidated: !1,
              status: "success",
              ...(!t.manual && {
                fetchStatus: "idle",
                fetchFailureCount: 0,
                fetchFailureReason: null,
              }),
            };
          case "error":
            const o = t.error;
            return bs(o) && o.revert && N(this, ur)
              ? { ...N(this, ur), fetchStatus: "idle" }
              : {
                  ...r,
                  error: o,
                  errorUpdateCount: r.errorUpdateCount + 1,
                  errorUpdatedAt: Date.now(),
                  fetchFailureCount: r.fetchFailureCount + 1,
                  fetchFailureReason: o,
                  fetchStatus: "idle",
                  status: "error",
                };
          case "invalidate":
            return { ...r, isInvalidated: !0 };
          case "setState":
            return { ...r, ...t.state };
        }
      };
      (this.state = n(this.state)),
        Se.batch(() => {
          this.observers.forEach((r) => {
            r.onQueryUpdate();
          }),
            N(this, Ue).notify({ query: this, type: "updated", action: t });
        });
    }),
    sf);
function $1(e, t) {
  return {
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchStatus: xh(t.networkMode) ? "fetching" : "paused",
    ...(e === void 0 && { error: null, status: "pending" }),
  };
}
function U1(e) {
  const t =
      typeof e.initialData == "function" ? e.initialData() : e.initialData,
    n = t !== void 0,
    r = n
      ? typeof e.initialDataUpdatedAt == "function"
        ? e.initialDataUpdatedAt()
        : e.initialDataUpdatedAt
      : 0;
  return {
    data: t,
    dataUpdateCount: 0,
    dataUpdatedAt: n ? r ?? Date.now() : 0,
    error: null,
    errorUpdateCount: 0,
    errorUpdatedAt: 0,
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchMeta: null,
    isInvalidated: !1,
    status: n ? "success" : "pending",
    fetchStatus: "idle",
  };
}
var ut,
  lf,
  B1 =
    ((lf = class extends vs {
      constructor(t = {}) {
        super();
        V(this, ut);
        (this.config = t), F(this, ut, new Map());
      }
      build(t, n, r) {
        const o = n.queryKey,
          i = n.queryHash ?? fa(o, n);
        let s = this.get(i);
        return (
          s ||
            ((s = new j1({
              cache: this,
              queryKey: o,
              queryHash: i,
              options: t.defaultQueryOptions(n),
              state: r,
              defaultOptions: t.getQueryDefaults(o),
            })),
            this.add(s)),
          s
        );
      }
      add(t) {
        N(this, ut).has(t.queryHash) ||
          (N(this, ut).set(t.queryHash, t),
          this.notify({ type: "added", query: t }));
      }
      remove(t) {
        const n = N(this, ut).get(t.queryHash);
        n &&
          (t.destroy(),
          n === t && N(this, ut).delete(t.queryHash),
          this.notify({ type: "removed", query: t }));
      }
      clear() {
        Se.batch(() => {
          this.getAll().forEach((t) => {
            this.remove(t);
          });
        });
      }
      get(t) {
        return N(this, ut).get(t);
      }
      getAll() {
        return [...N(this, ut).values()];
      }
      find(t) {
        const n = { exact: !0, ...t };
        return this.getAll().find((r) => qc(n, r));
      }
      findAll(t = {}) {
        const n = this.getAll();
        return Object.keys(t).length > 0 ? n.filter((r) => qc(t, r)) : n;
      }
      notify(t) {
        Se.batch(() => {
          this.listeners.forEach((n) => {
            n(t);
          });
        });
      }
      onFocus() {
        Se.batch(() => {
          this.getAll().forEach((t) => {
            t.onFocus();
          });
        });
      }
      onOnline() {
        Se.batch(() => {
          this.getAll().forEach((t) => {
            t.onOnline();
          });
        });
      }
    }),
    (ut = new WeakMap()),
    lf),
  at,
  ge,
  xn,
  ct,
  Dt,
  uf,
  V1 =
    ((uf = class extends Ph {
      constructor(t) {
        super();
        V(this, ct);
        V(this, at);
        V(this, ge);
        V(this, xn);
        (this.mutationId = t.mutationId),
          F(this, ge, t.mutationCache),
          F(this, at, []),
          (this.state = t.state || H1()),
          this.setOptions(t.options),
          this.scheduleGc();
      }
      setOptions(t) {
        (this.options = t), this.updateGcTime(this.options.gcTime);
      }
      get meta() {
        return this.options.meta;
      }
      addObserver(t) {
        N(this, at).includes(t) ||
          (N(this, at).push(t),
          this.clearGcTimeout(),
          N(this, ge).notify({
            type: "observerAdded",
            mutation: this,
            observer: t,
          }));
      }
      removeObserver(t) {
        F(
          this,
          at,
          N(this, at).filter((n) => n !== t)
        ),
          this.scheduleGc(),
          N(this, ge).notify({
            type: "observerRemoved",
            mutation: this,
            observer: t,
          });
      }
      optionalRemove() {
        N(this, at).length ||
          (this.state.status === "pending"
            ? this.scheduleGc()
            : N(this, ge).remove(this));
      }
      continue() {
        var t;
        return (
          ((t = N(this, xn)) == null ? void 0 : t.continue()) ??
          this.execute(this.state.variables)
        );
      }
      async execute(t) {
        var o, i, s, l, u, a, f, p, h, y, w, S, P, m, c, d, v, E, x, C;
        F(
          this,
          xn,
          kh({
            fn: () =>
              this.options.mutationFn
                ? this.options.mutationFn(t)
                : Promise.reject(new Error("No mutationFn found")),
            onFail: (k, T) => {
              de(this, ct, Dt).call(this, {
                type: "failed",
                failureCount: k,
                error: T,
              });
            },
            onPause: () => {
              de(this, ct, Dt).call(this, { type: "pause" });
            },
            onContinue: () => {
              de(this, ct, Dt).call(this, { type: "continue" });
            },
            retry: this.options.retry ?? 0,
            retryDelay: this.options.retryDelay,
            networkMode: this.options.networkMode,
            canRun: () => N(this, ge).canRun(this),
          })
        );
        const n = this.state.status === "pending",
          r = !N(this, xn).canStart();
        try {
          if (!n) {
            de(this, ct, Dt).call(this, {
              type: "pending",
              variables: t,
              isPaused: r,
            }),
              await ((i = (o = N(this, ge).config).onMutate) == null
                ? void 0
                : i.call(o, t, this));
            const T = await ((l = (s = this.options).onMutate) == null
              ? void 0
              : l.call(s, t));
            T !== this.state.context &&
              de(this, ct, Dt).call(this, {
                type: "pending",
                context: T,
                variables: t,
                isPaused: r,
              });
          }
          const k = await N(this, xn).start();
          return (
            await ((a = (u = N(this, ge).config).onSuccess) == null
              ? void 0
              : a.call(u, k, t, this.state.context, this)),
            await ((p = (f = this.options).onSuccess) == null
              ? void 0
              : p.call(f, k, t, this.state.context)),
            await ((y = (h = N(this, ge).config).onSettled) == null
              ? void 0
              : y.call(
                  h,
                  k,
                  null,
                  this.state.variables,
                  this.state.context,
                  this
                )),
            await ((S = (w = this.options).onSettled) == null
              ? void 0
              : S.call(w, k, null, t, this.state.context)),
            de(this, ct, Dt).call(this, { type: "success", data: k }),
            k
          );
        } catch (k) {
          try {
            throw (
              (await ((m = (P = N(this, ge).config).onError) == null
                ? void 0
                : m.call(P, k, t, this.state.context, this)),
              await ((d = (c = this.options).onError) == null
                ? void 0
                : d.call(c, k, t, this.state.context)),
              await ((E = (v = N(this, ge).config).onSettled) == null
                ? void 0
                : E.call(
                    v,
                    void 0,
                    k,
                    this.state.variables,
                    this.state.context,
                    this
                  )),
              await ((C = (x = this.options).onSettled) == null
                ? void 0
                : C.call(x, void 0, k, t, this.state.context)),
              k)
            );
          } finally {
            de(this, ct, Dt).call(this, { type: "error", error: k });
          }
        } finally {
          N(this, ge).runNext(this);
        }
      }
    }),
    (at = new WeakMap()),
    (ge = new WeakMap()),
    (xn = new WeakMap()),
    (ct = new WeakSet()),
    (Dt = function (t) {
      const n = (r) => {
        switch (t.type) {
          case "failed":
            return {
              ...r,
              failureCount: t.failureCount,
              failureReason: t.error,
            };
          case "pause":
            return { ...r, isPaused: !0 };
          case "continue":
            return { ...r, isPaused: !1 };
          case "pending":
            return {
              ...r,
              context: t.context,
              data: void 0,
              failureCount: 0,
              failureReason: null,
              error: null,
              isPaused: t.isPaused,
              status: "pending",
              variables: t.variables,
              submittedAt: Date.now(),
            };
          case "success":
            return {
              ...r,
              data: t.data,
              failureCount: 0,
              failureReason: null,
              error: null,
              status: "success",
              isPaused: !1,
            };
          case "error":
            return {
              ...r,
              data: void 0,
              error: t.error,
              failureCount: r.failureCount + 1,
              failureReason: t.error,
              isPaused: !1,
              status: "error",
            };
        }
      };
      (this.state = n(this.state)),
        Se.batch(() => {
          N(this, at).forEach((r) => {
            r.onMutationUpdate(t);
          }),
            N(this, ge).notify({ mutation: this, type: "updated", action: t });
        });
    }),
    uf);
function H1() {
  return {
    context: void 0,
    data: void 0,
    error: null,
    failureCount: 0,
    failureReason: null,
    isPaused: !1,
    status: "idle",
    variables: void 0,
    submittedAt: 0,
  };
}
var Te,
  No,
  af,
  W1 =
    ((af = class extends vs {
      constructor(t = {}) {
        super();
        V(this, Te);
        V(this, No);
        (this.config = t), F(this, Te, new Map()), F(this, No, Date.now());
      }
      build(t, n, r) {
        const o = new V1({
          mutationCache: this,
          mutationId: ++Do(this, No)._,
          options: t.defaultMutationOptions(n),
          state: r,
        });
        return this.add(o), o;
      }
      add(t) {
        const n = ti(t),
          r = N(this, Te).get(n) ?? [];
        r.push(t),
          N(this, Te).set(n, r),
          this.notify({ type: "added", mutation: t });
      }
      remove(t) {
        var r;
        const n = ti(t);
        if (N(this, Te).has(n)) {
          const o =
            (r = N(this, Te).get(n)) == null
              ? void 0
              : r.filter((i) => i !== t);
          o && (o.length === 0 ? N(this, Te).delete(n) : N(this, Te).set(n, o));
        }
        this.notify({ type: "removed", mutation: t });
      }
      canRun(t) {
        var r;
        const n =
          (r = N(this, Te).get(ti(t))) == null
            ? void 0
            : r.find((o) => o.state.status === "pending");
        return !n || n === t;
      }
      runNext(t) {
        var r;
        const n =
          (r = N(this, Te).get(ti(t))) == null
            ? void 0
            : r.find((o) => o !== t && o.state.isPaused);
        return (n == null ? void 0 : n.continue()) ?? Promise.resolve();
      }
      clear() {
        Se.batch(() => {
          this.getAll().forEach((t) => {
            this.remove(t);
          });
        });
      }
      getAll() {
        return [...N(this, Te).values()].flat();
      }
      find(t) {
        const n = { exact: !0, ...t };
        return this.getAll().find((r) => Jc(n, r));
      }
      findAll(t = {}) {
        return this.getAll().filter((n) => Jc(t, n));
      }
      notify(t) {
        Se.batch(() => {
          this.listeners.forEach((n) => {
            n(t);
          });
        });
      }
      resumePausedMutations() {
        const t = this.getAll().filter((n) => n.state.isPaused);
        return Se.batch(() =>
          Promise.all(t.map((n) => n.continue().catch(Je)))
        );
      }
    }),
    (Te = new WeakMap()),
    (No = new WeakMap()),
    af);
function ti(e) {
  var t;
  return (
    ((t = e.options.scope) == null ? void 0 : t.id) ?? String(e.mutationId)
  );
}
function ef(e) {
  return {
    onFetch: (t, n) => {
      var f, p, h, y, w;
      const r = t.options,
        o =
          (h =
            (p = (f = t.fetchOptions) == null ? void 0 : f.meta) == null
              ? void 0
              : p.fetchMore) == null
            ? void 0
            : h.direction,
        i = ((y = t.state.data) == null ? void 0 : y.pages) || [],
        s = ((w = t.state.data) == null ? void 0 : w.pageParams) || [];
      let l = { pages: [], pageParams: [] },
        u = 0;
      const a = async () => {
        let S = !1;
        const P = (d) => {
            Object.defineProperty(d, "signal", {
              enumerable: !0,
              get: () => (
                t.signal.aborted
                  ? (S = !0)
                  : t.signal.addEventListener("abort", () => {
                      S = !0;
                    }),
                t.signal
              ),
            });
          },
          m = Sh(t.options, t.fetchOptions),
          c = async (d, v, E) => {
            if (S) return Promise.reject();
            if (v == null && d.pages.length) return Promise.resolve(d);
            const x = {
              queryKey: t.queryKey,
              pageParam: v,
              direction: E ? "backward" : "forward",
              meta: t.options.meta,
            };
            P(x);
            const C = await m(x),
              { maxPages: k } = t.options,
              T = E ? L1 : A1;
            return {
              pages: T(d.pages, C, k),
              pageParams: T(d.pageParams, v, k),
            };
          };
        if (o && i.length) {
          const d = o === "backward",
            v = d ? Q1 : tf,
            E = { pages: i, pageParams: s },
            x = v(r, E);
          l = await c(E, x, d);
        } else {
          const d = e ?? i.length;
          do {
            const v = u === 0 ? s[0] ?? r.initialPageParam : tf(r, l);
            if (u > 0 && v == null) break;
            (l = await c(l, v)), u++;
          } while (u < d);
        }
        return l;
      };
      t.options.persister
        ? (t.fetchFn = () => {
            var S, P;
            return (P = (S = t.options).persister) == null
              ? void 0
              : P.call(
                  S,
                  a,
                  {
                    queryKey: t.queryKey,
                    meta: t.options.meta,
                    signal: t.signal,
                  },
                  n
                );
          })
        : (t.fetchFn = a);
    },
  };
}
function tf(e, { pages: t, pageParams: n }) {
  const r = t.length - 1;
  return t.length > 0 ? e.getNextPageParam(t[r], t, n[r], n) : void 0;
}
function Q1(e, { pages: t, pageParams: n }) {
  var r;
  return t.length > 0
    ? (r = e.getPreviousPageParam) == null
      ? void 0
      : r.call(e, t[0], t, n[0], n)
    : void 0;
}
var ee,
  Bt,
  Vt,
  ar,
  cr,
  Ht,
  fr,
  dr,
  cf,
  K1 =
    ((cf = class {
      constructor(e = {}) {
        V(this, ee);
        V(this, Bt);
        V(this, Vt);
        V(this, ar);
        V(this, cr);
        V(this, Ht);
        V(this, fr);
        V(this, dr);
        F(this, ee, e.queryCache || new B1()),
          F(this, Bt, e.mutationCache || new W1()),
          F(this, Vt, e.defaultOptions || {}),
          F(this, ar, new Map()),
          F(this, cr, new Map()),
          F(this, Ht, 0);
      }
      mount() {
        Do(this, Ht)._++,
          N(this, Ht) === 1 &&
            (F(
              this,
              fr,
              Eh.subscribe(async (e) => {
                e &&
                  (await this.resumePausedMutations(), N(this, ee).onFocus());
              })
            ),
            F(
              this,
              dr,
              Ki.subscribe(async (e) => {
                e &&
                  (await this.resumePausedMutations(), N(this, ee).onOnline());
              })
            ));
      }
      unmount() {
        var e, t;
        Do(this, Ht)._--,
          N(this, Ht) === 0 &&
            ((e = N(this, fr)) == null || e.call(this),
            F(this, fr, void 0),
            (t = N(this, dr)) == null || t.call(this),
            F(this, dr, void 0));
      }
      isFetching(e) {
        return N(this, ee).findAll({ ...e, fetchStatus: "fetching" }).length;
      }
      isMutating(e) {
        return N(this, Bt).findAll({ ...e, status: "pending" }).length;
      }
      getQueryData(e) {
        var n;
        const t = this.defaultQueryOptions({ queryKey: e });
        return (n = N(this, ee).get(t.queryHash)) == null
          ? void 0
          : n.state.data;
      }
      ensureQueryData(e) {
        const t = this.getQueryData(e.queryKey);
        if (t === void 0) return this.fetchQuery(e);
        {
          const n = this.defaultQueryOptions(e),
            r = N(this, ee).build(this, n);
          return (
            e.revalidateIfStale &&
              r.isStaleByTime(Xc(n.staleTime, r)) &&
              this.prefetchQuery(n),
            Promise.resolve(t)
          );
        }
      }
      getQueriesData(e) {
        return N(this, ee)
          .findAll(e)
          .map(({ queryKey: t, state: n }) => {
            const r = n.data;
            return [t, r];
          });
      }
      setQueryData(e, t, n) {
        const r = this.defaultQueryOptions({ queryKey: e }),
          o = N(this, ee).get(r.queryHash),
          i = o == null ? void 0 : o.state.data,
          s = P1(t, i);
        if (s !== void 0)
          return N(this, ee)
            .build(this, r)
            .setData(s, { ...n, manual: !0 });
      }
      setQueriesData(e, t, n) {
        return Se.batch(() =>
          N(this, ee)
            .findAll(e)
            .map(({ queryKey: r }) => [r, this.setQueryData(r, t, n)])
        );
      }
      getQueryState(e) {
        var n;
        const t = this.defaultQueryOptions({ queryKey: e });
        return (n = N(this, ee).get(t.queryHash)) == null ? void 0 : n.state;
      }
      removeQueries(e) {
        const t = N(this, ee);
        Se.batch(() => {
          t.findAll(e).forEach((n) => {
            t.remove(n);
          });
        });
      }
      resetQueries(e, t) {
        const n = N(this, ee),
          r = { type: "active", ...e };
        return Se.batch(
          () => (
            n.findAll(e).forEach((o) => {
              o.reset();
            }),
            this.refetchQueries(r, t)
          )
        );
      }
      cancelQueries(e, t = {}) {
        const n = { revert: !0, ...t },
          r = Se.batch(() =>
            N(this, ee)
              .findAll(e)
              .map((o) => o.cancel(n))
          );
        return Promise.all(r).then(Je).catch(Je);
      }
      invalidateQueries(e, t = {}) {
        return Se.batch(() => {
          if (
            (N(this, ee)
              .findAll(e)
              .forEach((r) => {
                r.invalidate();
              }),
            (e == null ? void 0 : e.refetchType) === "none")
          )
            return Promise.resolve();
          const n = {
            ...e,
            type:
              (e == null ? void 0 : e.refetchType) ??
              (e == null ? void 0 : e.type) ??
              "active",
          };
          return this.refetchQueries(n, t);
        });
      }
      refetchQueries(e, t = {}) {
        const n = { ...t, cancelRefetch: t.cancelRefetch ?? !0 },
          r = Se.batch(() =>
            N(this, ee)
              .findAll(e)
              .filter((o) => !o.isDisabled())
              .map((o) => {
                let i = o.fetch(void 0, n);
                return (
                  n.throwOnError || (i = i.catch(Je)),
                  o.state.fetchStatus === "paused" ? Promise.resolve() : i
                );
              })
          );
        return Promise.all(r).then(Je);
      }
      fetchQuery(e) {
        const t = this.defaultQueryOptions(e);
        t.retry === void 0 && (t.retry = !1);
        const n = N(this, ee).build(this, t);
        return n.isStaleByTime(Xc(t.staleTime, n))
          ? n.fetch(t)
          : Promise.resolve(n.state.data);
      }
      prefetchQuery(e) {
        return this.fetchQuery(e).then(Je).catch(Je);
      }
      fetchInfiniteQuery(e) {
        return (e.behavior = ef(e.pages)), this.fetchQuery(e);
      }
      prefetchInfiniteQuery(e) {
        return this.fetchInfiniteQuery(e).then(Je).catch(Je);
      }
      ensureInfiniteQueryData(e) {
        return (e.behavior = ef(e.pages)), this.ensureQueryData(e);
      }
      resumePausedMutations() {
        return Ki.isOnline()
          ? N(this, Bt).resumePausedMutations()
          : Promise.resolve();
      }
      getQueryCache() {
        return N(this, ee);
      }
      getMutationCache() {
        return N(this, Bt);
      }
      getDefaultOptions() {
        return N(this, Vt);
      }
      setDefaultOptions(e) {
        F(this, Vt, e);
      }
      setQueryDefaults(e, t) {
        N(this, ar).set(Co(e), { queryKey: e, defaultOptions: t });
      }
      getQueryDefaults(e) {
        const t = [...N(this, ar).values()],
          n = {};
        return (
          t.forEach((r) => {
            ko(e, r.queryKey) && Object.assign(n, r.defaultOptions);
          }),
          n
        );
      }
      setMutationDefaults(e, t) {
        N(this, cr).set(Co(e), { mutationKey: e, defaultOptions: t });
      }
      getMutationDefaults(e) {
        const t = [...N(this, cr).values()];
        let n = {};
        return (
          t.forEach((r) => {
            ko(e, r.mutationKey) && (n = { ...n, ...r.defaultOptions });
          }),
          n
        );
      }
      defaultQueryOptions(e) {
        if (e._defaulted) return e;
        const t = {
          ...N(this, Vt).queries,
          ...this.getQueryDefaults(e.queryKey),
          ...e,
          _defaulted: !0,
        };
        return (
          t.queryHash || (t.queryHash = fa(t.queryKey, t)),
          t.refetchOnReconnect === void 0 &&
            (t.refetchOnReconnect = t.networkMode !== "always"),
          t.throwOnError === void 0 && (t.throwOnError = !!t.suspense),
          !t.networkMode && t.persister && (t.networkMode = "offlineFirst"),
          t.enabled !== !0 && t.queryFn === da && (t.enabled = !1),
          t
        );
      }
      defaultMutationOptions(e) {
        return e != null && e._defaulted
          ? e
          : {
              ...N(this, Vt).mutations,
              ...((e == null ? void 0 : e.mutationKey) &&
                this.getMutationDefaults(e.mutationKey)),
              ...e,
              _defaulted: !0,
            };
      }
      clear() {
        N(this, ee).clear(), N(this, Bt).clear();
      }
    }),
    (ee = new WeakMap()),
    (Bt = new WeakMap()),
    (Vt = new WeakMap()),
    (ar = new WeakMap()),
    (cr = new WeakMap()),
    (Ht = new WeakMap()),
    (fr = new WeakMap()),
    (dr = new WeakMap()),
    cf),
  Nh = g.createContext(void 0),
  fw = (e) => {
    const t = g.useContext(Nh);
    if (!t)
      throw new Error("No QueryClient set, use QueryClientProvider to set one");
    return t;
  },
  G1 = ({ client: e, children: t }) => (
    g.useEffect(
      () => (
        e.mount(),
        () => {
          e.unmount();
        }
      ),
      [e]
    ),
    $.jsx(Nh.Provider, { value: e, children: t })
  );
const Y1 = new K1();
function dw({ children: e }) {
  const t = gh(k1);
  return $.jsx(r1, {
    appearance: t,
    children: $.jsx(G1, { client: Y1, children: e }),
  });
}
export {
  qu as $,
  $y as A,
  Dy as B,
  Ly as C,
  Op as D,
  Fy as E,
  zy as F,
  Ry as G,
  Ap as H,
  Ty as I,
  C0 as J,
  Y0 as K,
  uw as L,
  Kg as M,
  iw as N,
  Uy as O,
  dw as P,
  Mc as Q,
  Ef as R,
  an as S,
  Mp as T,
  uh as U,
  dh as V,
  Qp as W,
  t0 as X,
  as as Y,
  n0 as Z,
  r0 as _,
  _r as a,
  tw as a0,
  sw as a1,
  Yg as a2,
  W0 as a3,
  T0 as a4,
  kp as a5,
  q1 as a6,
  tu as a7,
  vs as a8,
  I1 as a9,
  O1 as aa,
  cw as ab,
  Xc as ac,
  Je as ad,
  ys as ae,
  N1 as af,
  _1 as ag,
  Eh as ah,
  $1 as ai,
  T1 as aj,
  Se as ak,
  fw as al,
  J1 as am,
  Wc as an,
  d1 as ao,
  gh as ap,
  C1 as aq,
  x1 as ar,
  aw as as,
  y1 as at,
  fh as au,
  k1 as av,
  Ca as aw,
  e1 as b,
  ry as c,
  lw as d,
  _y as e,
  Wi as f,
  Ky as g,
  q0 as h,
  So as i,
  $ as j,
  Z1 as k,
  cs as l,
  Mn as m,
  Dn as n,
  Pr as o,
  D0 as p,
  b1 as q,
  g as r,
  py as s,
  Ny as t,
  ch as u,
  Nr as v,
  xt as w,
  Tp as x,
  Qe as y,
  ew as z,
};
//# sourceMappingURL=Providers-BVoxUT8U.js.map

//# debugId=58726a35-5eaa-5898-b6a6-bf655a4f8948
