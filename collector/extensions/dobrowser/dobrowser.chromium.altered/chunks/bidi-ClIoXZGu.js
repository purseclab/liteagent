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
      (e._sentryDebugIds[n] = "87d93a2f-1d34-5533-b629-b54e56e10bcb"));
  } catch (e) {}
})();
var Uf = Object.defineProperty;
var qf = Object.getPrototypeOf;
var Hf = Reflect.get;
var ou = (n) => {
  throw TypeError(n);
};
var Kf = (n, e, t) =>
  e in n
    ? Uf(n, e, { enumerable: !0, configurable: !0, writable: !0, value: t })
    : (n[e] = t);
var F = (n, e, t) => Kf(n, typeof e != "symbol" ? e + "" : e, t),
  cu = (n, e, t) => e.has(n) || ou("Cannot " + t),
  ao = (n, e) =>
    Object(e) !== e
      ? ou('Cannot use the "in" operator on this value')
      : n.has(e),
  s = (n, e, t) => (
    cu(n, e, "read from private field"), t ? t.call(n) : e.get(n)
  ),
  u = (n, e, t) =>
    e.has(n)
      ? ou("Cannot add the same private member more than once")
      : e instanceof WeakSet
      ? e.add(n)
      : e.set(n, t),
  f = (n, e, t, r) => (
    cu(n, e, "write to private field"), r ? r.call(n, t) : e.set(n, t), t
  ),
  m = (n, e, t) => (cu(n, e, "access private method"), t);
var uu = (n, e, t, r) => ({
    set _(i) {
      f(n, e, i, t);
    },
    get _() {
      return s(n, e, r);
    },
  }),
  el = (n, e, t) => Hf(qf(n), t, e);
import { am as Yl, a6 as ut } from "./Providers-BVoxUT8U.js";
import {
  C as zf,
  D as Wf,
  U as H,
  T as Nd,
  E as W,
  a as Vf,
  b as Ne,
  d as Re,
  c as Od,
  e as _t,
  f as re,
  i as Es,
  t as q,
  g as Gf,
  J as Xf,
  A as Ql,
  h as Jf,
  j as Yf,
  k as Qf,
  s as Zl,
  l as Zf,
  S as em,
  H as tm,
  m as sm,
  n as tl,
  o as rm,
  q as nm,
  r as im,
  u as am,
  v as om,
  w as cm,
  P as bo,
  x as um,
  y as dm,
  R as lm,
  z as hm,
  B as pm,
  F as fm,
  G as eh,
  L as sl,
  I as rl,
  K as nl,
  W as mm,
  M as Sr,
  N as oo,
  O as Tt,
  Q as si,
  V as il,
  X as Ds,
  Y as Lo,
  Z as gm,
  _ as wm,
  $ as ym,
  a0 as vm,
  a1 as th,
  a2 as Uo,
  a3 as du,
  a4 as bm,
  a5 as Cm,
  a6 as xm,
  a7 as Ss,
  a8 as Em,
  a9 as Sm,
  aa as Yt,
  ab as Pm,
  ac as _m,
  ad as km,
  ae as Im,
  af as Tm,
  ag as Rm,
  ah as al,
  ai as Dm,
  aj as Nm,
  ak as Om,
  al as Cc,
  am as xc,
  an as Ec,
  ao as ol,
  ap as jm,
  aq as Mm,
} from "./sidepanel-C0NrH9oU.js";
var Sc = {},
  Pc = {},
  Cr = {};
function Fm(n) {
  return {
    all: (n = n || new Map()),
    on: function (e, t) {
      var r = n.get(e);
      r ? r.push(t) : n.set(e, [t]);
    },
    off: function (e, t) {
      var r = n.get(e);
      r && (t ? r.splice(r.indexOf(t) >>> 0, 1) : n.set(e, []));
    },
    emit: function (e, t) {
      var r = n.get(e);
      r &&
        r.slice().map(function (i) {
          i(t);
        }),
        (r = n.get("*")) &&
          r.slice().map(function (i) {
            i(e, t);
          });
    },
  };
}
const Am = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Fm },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  $m = Yl(Am);
var Bm =
  (ut && ut.__importDefault) ||
  function (n) {
    return n && n.__esModule ? n : { default: n };
  };
Object.defineProperty(Cr, "__esModule", { value: !0 });
Cr.EventEmitter = void 0;
const Lm = Bm($m);
var Qt;
class Um {
  constructor() {
    u(this, Qt, (0, Lm.default)());
  }
  on(e, t) {
    return s(this, Qt).on(e, t), this;
  }
  once(e, t) {
    const r = (i) => {
      t(i), this.off(e, r);
    };
    return this.on(e, r);
  }
  off(e, t) {
    return s(this, Qt).off(e, t), this;
  }
  emit(e, t) {
    s(this, Qt).emit(e, t);
  }
  removeAllListeners(e) {
    return e ? s(this, Qt).all.delete(e) : s(this, Qt).all.clear(), this;
  }
}
Qt = new WeakMap();
Cr.EventEmitter = Um;
var je = {};
Object.defineProperty(je, "__esModule", { value: !0 });
je.LogType = void 0;
var cl;
(function (n) {
  (n.bidi = "bidi"),
    (n.cdp = "cdp"),
    (n.debug = "debug"),
    (n.debugError = "debug:error"),
    (n.debugInfo = "debug:info");
})(cl || (je.LogType = cl = {}));
var _c = {},
  sh;
Object.defineProperty(_c, "__esModule", { value: !0 });
_c.ProcessingQueue = void 0;
const lu = je;
var Os, Si, Lr, Ur, Go, rh;
class jd {
  constructor(e, t) {
    u(this, Go);
    u(this, Os);
    u(this, Si);
    u(this, Lr, []);
    u(this, Ur, !1);
    f(this, Si, e), f(this, Os, t);
  }
  add(e, t) {
    s(this, Lr).push([e, t]), m(this, Go, rh).call(this);
  }
}
(Os = new WeakMap()),
  (Si = new WeakMap()),
  (Lr = new WeakMap()),
  (Ur = new WeakMap()),
  (Go = new WeakSet()),
  (rh = async function () {
    var e;
    if (!s(this, Ur)) {
      for (f(this, Ur, !0); s(this, Lr).length > 0; ) {
        const t = s(this, Lr).shift();
        if (!t) continue;
        const [r, i] = t;
        (e = s(this, Os)) == null ||
          e.call(this, sh.LOGGER_PREFIX, "Processing event:", i),
          await r
            .then((a) => {
              var o;
              if (a.kind === "error") {
                (o = s(this, Os)) == null ||
                  o.call(
                    this,
                    lu.LogType.debugError,
                    "Event threw before sending:",
                    a.error.message,
                    a.error.stack
                  );
                return;
              }
              return s(this, Si).call(this, a.value);
            })
            .catch((a) => {
              var o;
              (o = s(this, Os)) == null ||
                o.call(
                  this,
                  lu.LogType.debugError,
                  "Event was not processed:",
                  a == null ? void 0 : a.message
                );
            });
      }
      f(this, Ur, !1);
    }
  }),
  F(jd, "LOGGER_PREFIX", `${lu.LogType.debug}:queue`);
_c.ProcessingQueue = jd;
sh = jd;
var kc = {},
  Z = {},
  nh = {};
Object.defineProperty(nh, "__esModule", { value: !0 });
var Se = {};
Object.defineProperty(Se, "__esModule", { value: !0 });
Se.EVENT_NAMES =
  Se.Bluetooth =
  Se.Network =
  Se.BrowsingContext =
  Se.Log =
  Se.Script =
  Se.BiDiModule =
    void 0;
var Su;
(function (n) {
  (n.Bluetooth = "bluetooth"),
    (n.Browser = "browser"),
    (n.BrowsingContext = "browsingContext"),
    (n.Cdp = "cdp"),
    (n.Input = "input"),
    (n.Log = "log"),
    (n.Network = "network"),
    (n.Script = "script"),
    (n.Session = "session");
})(Su || (Se.BiDiModule = Su = {}));
var Pu;
(function (n) {
  (function (e) {
    (e.Message = "script.message"),
      (e.RealmCreated = "script.realmCreated"),
      (e.RealmDestroyed = "script.realmDestroyed");
  })(n.EventNames || (n.EventNames = {}));
})(Pu || (Se.Script = Pu = {}));
var _u;
(function (n) {
  (function (e) {
    e.LogEntryAdded = "log.entryAdded";
  })(n.EventNames || (n.EventNames = {}));
})(_u || (Se.Log = _u = {}));
var ku;
(function (n) {
  (function (e) {
    (e.ContextCreated = "browsingContext.contextCreated"),
      (e.ContextDestroyed = "browsingContext.contextDestroyed"),
      (e.DomContentLoaded = "browsingContext.domContentLoaded"),
      (e.DownloadWillBegin = "browsingContext.downloadWillBegin"),
      (e.FragmentNavigated = "browsingContext.fragmentNavigated"),
      (e.Load = "browsingContext.load"),
      (e.NavigationAborted = "browsingContext.navigationAborted"),
      (e.NavigationFailed = "browsingContext.navigationFailed"),
      (e.NavigationStarted = "browsingContext.navigationStarted"),
      (e.UserPromptClosed = "browsingContext.userPromptClosed"),
      (e.UserPromptOpened = "browsingContext.userPromptOpened");
  })(n.EventNames || (n.EventNames = {}));
})(ku || (Se.BrowsingContext = ku = {}));
var Iu;
(function (n) {
  (function (e) {
    (e.AuthRequired = "network.authRequired"),
      (e.BeforeRequestSent = "network.beforeRequestSent"),
      (e.FetchError = "network.fetchError"),
      (e.ResponseCompleted = "network.responseCompleted"),
      (e.ResponseStarted = "network.responseStarted");
  })(n.EventNames || (n.EventNames = {}));
})(Iu || (Se.Network = Iu = {}));
var ul;
(function (n) {
  (function (e) {
    e.RequestDevicePromptUpdated = "bluetooth.requestDevicePromptUpdated";
  })(n.EventNames || (n.EventNames = {}));
})(ul || (Se.Bluetooth = ul = {}));
Se.EVENT_NAMES = new Set([
  ...Object.values(Su),
  ...Object.values(ku.EventNames),
  ...Object.values(_u.EventNames),
  ...Object.values(Iu.EventNames),
  ...Object.values(Pu.EventNames),
]);
var ih = {};
Object.defineProperty(ih, "__esModule", { value: !0 });
var B = {};
Object.defineProperty(B, "__esModule", { value: !0 });
B.UnderspecifiedStoragePartitionException =
  B.UnableToSetFileInputException =
  B.UnableToSetCookieException =
  B.NoSuchStoragePartitionException =
  B.UnsupportedOperationException =
  B.UnableToCloseBrowserException =
  B.UnableToCaptureScreenException =
  B.UnknownErrorException =
  B.UnknownCommandException =
  B.SessionNotCreatedException =
  B.NoSuchUserContextException =
  B.NoSuchScriptException =
  B.NoSuchRequestException =
  B.NoSuchNodeException =
  B.NoSuchInterceptException =
  B.NoSuchHistoryEntryException =
  B.NoSuchHandleException =
  B.NoSuchFrameException =
  B.NoSuchElementException =
  B.NoSuchAlertException =
  B.MoveTargetOutOfBoundsException =
  B.InvalidSessionIdException =
  B.InvalidSelectorException =
  B.InvalidArgumentException =
  B.Exception =
    void 0;
class ne extends Error {
  constructor(t, r, i) {
    super();
    F(this, "error");
    F(this, "message");
    F(this, "stacktrace");
    (this.error = t), (this.message = r), (this.stacktrace = i);
  }
  toErrorResponse(t) {
    return {
      type: "error",
      id: t,
      error: this.error,
      message: this.message,
      stacktrace: this.stacktrace,
    };
  }
}
B.Exception = ne;
class qm extends ne {
  constructor(e, t) {
    super("invalid argument", e, t);
  }
}
B.InvalidArgumentException = qm;
class Hm extends ne {
  constructor(e, t) {
    super("invalid selector", e, t);
  }
}
B.InvalidSelectorException = Hm;
class Km extends ne {
  constructor(e, t) {
    super("invalid session id", e, t);
  }
}
B.InvalidSessionIdException = Km;
class zm extends ne {
  constructor(e, t) {
    super("move target out of bounds", e, t);
  }
}
B.MoveTargetOutOfBoundsException = zm;
class Wm extends ne {
  constructor(e, t) {
    super("no such alert", e, t);
  }
}
B.NoSuchAlertException = Wm;
class Vm extends ne {
  constructor(e, t) {
    super("no such element", e, t);
  }
}
B.NoSuchElementException = Vm;
class Gm extends ne {
  constructor(e, t) {
    super("no such frame", e, t);
  }
}
B.NoSuchFrameException = Gm;
class Xm extends ne {
  constructor(e, t) {
    super("no such handle", e, t);
  }
}
B.NoSuchHandleException = Xm;
class Jm extends ne {
  constructor(e, t) {
    super("no such history entry", e, t);
  }
}
B.NoSuchHistoryEntryException = Jm;
class Ym extends ne {
  constructor(e, t) {
    super("no such intercept", e, t);
  }
}
B.NoSuchInterceptException = Ym;
class Qm extends ne {
  constructor(e, t) {
    super("no such node", e, t);
  }
}
B.NoSuchNodeException = Qm;
class Zm extends ne {
  constructor(e, t) {
    super("no such request", e, t);
  }
}
B.NoSuchRequestException = Zm;
class eg extends ne {
  constructor(e, t) {
    super("no such script", e, t);
  }
}
B.NoSuchScriptException = eg;
class tg extends ne {
  constructor(e, t) {
    super("no such user context", e, t);
  }
}
B.NoSuchUserContextException = tg;
class sg extends ne {
  constructor(e, t) {
    super("session not created", e, t);
  }
}
B.SessionNotCreatedException = sg;
class rg extends ne {
  constructor(e, t) {
    super("unknown command", e, t);
  }
}
B.UnknownCommandException = rg;
class ng extends ne {
  constructor(e, t = new Error().stack) {
    super("unknown error", e, t);
  }
}
B.UnknownErrorException = ng;
class ig extends ne {
  constructor(e, t) {
    super("unable to capture screen", e, t);
  }
}
B.UnableToCaptureScreenException = ig;
class ag extends ne {
  constructor(e, t) {
    super("unable to close browser", e, t);
  }
}
B.UnableToCloseBrowserException = ag;
class og extends ne {
  constructor(e, t) {
    super("unsupported operation", e, t);
  }
}
B.UnsupportedOperationException = og;
class cg extends ne {
  constructor(e, t) {
    super("no such storage partition", e, t);
  }
}
B.NoSuchStoragePartitionException = cg;
class ug extends ne {
  constructor(e, t) {
    super("unable to set cookie", e, t);
  }
}
B.UnableToSetCookieException = ug;
class dg extends ne {
  constructor(e, t) {
    super("unable to set file input", e, t);
  }
}
B.UnableToSetFileInputException = dg;
class lg extends ne {
  constructor(e, t) {
    super("underspecified storage partition", e, t);
  }
}
B.UnderspecifiedStoragePartitionException = lg;
var ah = {};
Object.defineProperty(ah, "__esModule", { value: !0 });
var oh = {};
Object.defineProperty(oh, "__esModule", { value: !0 });
(function (n) {
  var e =
      (ut && ut.__createBinding) ||
      (Object.create
        ? function (a, o, c, l) {
            l === void 0 && (l = c);
            var d = Object.getOwnPropertyDescriptor(o, c);
            (!d ||
              ("get" in d ? !o.__esModule : d.writable || d.configurable)) &&
              (d = {
                enumerable: !0,
                get: function () {
                  return o[c];
                },
              }),
              Object.defineProperty(a, l, d);
          }
        : function (a, o, c, l) {
            l === void 0 && (l = c), (a[l] = o[c]);
          }),
    t =
      (ut && ut.__setModuleDefault) ||
      (Object.create
        ? function (a, o) {
            Object.defineProperty(a, "default", { enumerable: !0, value: o });
          }
        : function (a, o) {
            a.default = o;
          }),
    r =
      (ut && ut.__importStar) ||
      function (a) {
        if (a && a.__esModule) return a;
        var o = {};
        if (a != null)
          for (var c in a)
            c !== "default" &&
              Object.prototype.hasOwnProperty.call(a, c) &&
              e(o, a, c);
        return t(o, a), o;
      },
    i =
      (ut && ut.__exportStar) ||
      function (a, o) {
        for (var c in a)
          c !== "default" &&
            !Object.prototype.hasOwnProperty.call(o, c) &&
            e(o, a, c);
      };
  Object.defineProperty(n, "__esModule", { value: !0 }),
    (n.ChromiumBidi = n.Cdp = void 0),
    (n.Cdp = r(nh)),
    (n.ChromiumBidi = r(Se)),
    i(ih, n),
    i(B, n),
    i(ah, n),
    i(oh, n);
})(Z);
var Ic = {};
Object.defineProperty(Ic, "__esModule", { value: !0 });
Ic.BidiNoOpParser = void 0;
class hg {
  parseHandleRequestDevicePromptParams(e) {
    return e;
  }
  parseRemoveUserContextParams(e) {
    return e;
  }
  parseActivateParams(e) {
    return e;
  }
  parseCaptureScreenshotParams(e) {
    return e;
  }
  parseCloseParams(e) {
    return e;
  }
  parseCreateParams(e) {
    return e;
  }
  parseGetTreeParams(e) {
    return e;
  }
  parseHandleUserPromptParams(e) {
    return e;
  }
  parseLocateNodesParams(e) {
    return e;
  }
  parseNavigateParams(e) {
    return e;
  }
  parsePrintParams(e) {
    return e;
  }
  parseReloadParams(e) {
    return e;
  }
  parseSetViewportParams(e) {
    return e;
  }
  parseTraverseHistoryParams(e) {
    return e;
  }
  parseGetSessionParams(e) {
    return e;
  }
  parseResolveRealmParams(e) {
    return e;
  }
  parseSendCommandParams(e) {
    return e;
  }
  parseAddPreloadScriptParams(e) {
    return e;
  }
  parseCallFunctionParams(e) {
    return e;
  }
  parseDisownParams(e) {
    return e;
  }
  parseEvaluateParams(e) {
    return e;
  }
  parseGetRealmsParams(e) {
    return e;
  }
  parseRemovePreloadScriptParams(e) {
    return e;
  }
  parsePerformActionsParams(e) {
    return e;
  }
  parseReleaseActionsParams(e) {
    return e;
  }
  parseSetFilesParams(e) {
    return e;
  }
  parseAddInterceptParams(e) {
    return e;
  }
  parseContinueRequestParams(e) {
    return e;
  }
  parseContinueResponseParams(e) {
    return e;
  }
  parseContinueWithAuthParams(e) {
    return e;
  }
  parseFailRequestParams(e) {
    return e;
  }
  parseProvideResponseParams(e) {
    return e;
  }
  parseRemoveInterceptParams(e) {
    return e;
  }
  parseSetCacheBehavior(e) {
    return e;
  }
  parseSetPermissionsParams(e) {
    return e;
  }
  parseSubscribeParams(e) {
    return e;
  }
  parseDeleteCookiesParams(e) {
    return e;
  }
  parseGetCookiesParams(e) {
    return e;
  }
  parseSetCookieParams(e) {
    return e;
  }
}
Ic.BidiNoOpParser = hg;
var Tc = {};
Object.defineProperty(Tc, "__esModule", { value: !0 });
Tc.BrowserProcessor = void 0;
const dl = Z;
var Zt;
class pg {
  constructor(e) {
    u(this, Zt);
    f(this, Zt, e);
  }
  close() {
    return setTimeout(() => s(this, Zt).sendCommand("Browser.close"), 0), {};
  }
  async createUserContext(e) {
    const t = { proxyServer: e["goog:proxyServer"] ?? void 0 },
      r = e["goog:proxyBypassList"] ?? void 0;
    return (
      r && (t.proxyBypassList = r.join(",")),
      {
        userContext: (
          await s(this, Zt).sendCommand("Target.createBrowserContext", t)
        ).browserContextId,
      }
    );
  }
  async removeUserContext(e) {
    const t = e.userContext;
    if (t === "default")
      throw new dl.InvalidArgumentException(
        "`default` user context cannot be removed"
      );
    try {
      await s(this, Zt).sendCommand("Target.disposeBrowserContext", {
        browserContextId: t,
      });
    } catch (r) {
      throw r.message.startsWith("Failed to find context with id")
        ? new dl.NoSuchUserContextException(r.message)
        : r;
    }
    return {};
  }
  async getUserContexts() {
    const e = await s(this, Zt).sendCommand("Target.getBrowserContexts");
    return {
      userContexts: [
        { userContext: "default" },
        ...e.browserContextIds.map((t) => ({ userContext: t })),
      ],
    };
  }
}
Zt = new WeakMap();
Tc.BrowserProcessor = pg;
var Rc = {};
Object.defineProperty(Rc, "__esModule", { value: !0 });
Rc.CdpProcessor = void 0;
const fg = Z;
var Pi, _i, ki, Ii;
class mg {
  constructor(e, t, r, i) {
    u(this, Pi);
    u(this, _i);
    u(this, ki);
    u(this, Ii);
    f(this, Pi, e), f(this, _i, t), f(this, ki, r), f(this, Ii, i);
  }
  getSession(e) {
    const t = e.context,
      r = s(this, Pi).getContext(t).cdpTarget.cdpSessionId;
    return r === void 0 ? {} : { session: r };
  }
  resolveRealm(e) {
    const t = e.realm,
      r = s(this, _i).getRealm({ realmId: t });
    if (r === void 0)
      throw new fg.UnknownErrorException(`Could not find realm ${e.realm}`);
    return { executionContextId: r.executionContextId };
  }
  async sendCommand(e) {
    return {
      result: await (e.session
        ? s(this, ki).getCdpClient(e.session)
        : s(this, Ii)
      ).sendCommand(e.method, e.params),
      session: e.session,
    };
  }
}
(Pi = new WeakMap()),
  (_i = new WeakMap()),
  (ki = new WeakMap()),
  (Ii = new WeakMap());
Rc.CdpProcessor = mg;
var Dc = {};
Object.defineProperty(Dc, "__esModule", { value: !0 });
Dc.BrowsingContextProcessor = void 0;
const it = Z;
var es, le, qr, Xo, ch;
class gg {
  constructor(e, t, r) {
    u(this, Xo);
    u(this, es);
    u(this, le);
    u(this, qr);
    f(this, es, e),
      f(this, le, t),
      f(this, qr, r),
      s(this, qr).addSubscribeHook(
        it.ChromiumBidi.BrowsingContext.EventNames.ContextCreated,
        m(this, Xo, ch).bind(this)
      );
  }
  getTree(e) {
    return {
      contexts: (e.root === void 0
        ? s(this, le).getTopLevelContexts()
        : [s(this, le).getContext(e.root)]
      ).map((r) => r.serializeToBidiValue(e.maxDepth ?? Number.MAX_VALUE)),
    };
  }
  async create(e) {
    let t,
      r = "default";
    if (e.referenceContext !== void 0) {
      if (
        ((t = s(this, le).getContext(e.referenceContext)),
        !t.isTopLevelContext())
      )
        throw new it.InvalidArgumentException(
          "referenceContext should be a top-level context"
        );
      r = t.userContext;
    }
    e.userContext !== void 0 && (r = e.userContext);
    const i = s(this, le)
      .getAllContexts()
      .filter((d) => d.userContext === r);
    let a = !1;
    switch (e.type) {
      case "tab":
        a = !1;
        break;
      case "window":
        a = !0;
        break;
    }
    i.length || (a = !0);
    let o;
    try {
      o = await s(this, es).sendCommand("Target.createTarget", {
        url: "about:blank",
        newWindow: a,
        browserContextId: r === "default" ? void 0 : r,
        background: e.background === !0,
      });
    } catch (d) {
      throw d.message.startsWith("Failed to find browser context with id") ||
        d.message === "browserContextId"
        ? new it.NoSuchUserContextException(`The context ${r} was not found`)
        : d;
    }
    const c = o.targetId,
      l = s(this, le).getContext(c);
    return await l.lifecycleLoaded(), { context: l.id };
  }
  navigate(e) {
    return s(this, le)
      .getContext(e.context)
      .navigate(e.url, e.wait ?? "none");
  }
  reload(e) {
    return s(this, le)
      .getContext(e.context)
      .reload(e.ignoreCache ?? !1, e.wait ?? "none");
  }
  async activate(e) {
    const t = s(this, le).getContext(e.context);
    if (!t.isTopLevelContext())
      throw new it.InvalidArgumentException(
        "Activation is only supported on the top-level context"
      );
    return await t.activate(), {};
  }
  async captureScreenshot(e) {
    return await s(this, le).getContext(e.context).captureScreenshot(e);
  }
  async print(e) {
    return await s(this, le).getContext(e.context).print(e);
  }
  async setViewport(e) {
    const t = s(this, le).getContext(e.context);
    if (!t.isTopLevelContext())
      throw new it.InvalidArgumentException(
        "Emulating viewport is only supported on the top-level context"
      );
    return await t.setViewport(e.viewport, e.devicePixelRatio), {};
  }
  async traverseHistory(e) {
    const t = s(this, le).getContext(e.context);
    if (!t)
      throw new it.InvalidArgumentException(
        `No browsing context with id ${e.context}`
      );
    if (!t.isTopLevelContext())
      throw new it.InvalidArgumentException(
        "Traversing history is only supported on the top-level context"
      );
    return await t.traverseHistory(e.delta), {};
  }
  async handleUserPrompt(e) {
    var r;
    const t = s(this, le).getContext(e.context);
    try {
      await t.handleUserPrompt(e.accept, e.userText);
    } catch (i) {
      throw (r = i.message) != null && r.includes("No dialog is showing")
        ? new it.NoSuchAlertException("No dialog is showing")
        : i;
    }
    return {};
  }
  async close(e) {
    const t = s(this, le).getContext(e.context);
    if (!t.isTopLevelContext())
      throw new it.InvalidArgumentException(
        `Non top-level browsing context ${t.id} cannot be closed.`
      );
    try {
      const r = new Promise((i) => {
        const a = (o) => {
          o.targetId === e.context &&
            (s(this, es).off("Target.detachedFromTarget", a), i());
        };
        s(this, es).on("Target.detachedFromTarget", a);
      });
      e.promptUnload
        ? await t.close()
        : await s(this, es).sendCommand("Target.closeTarget", {
            targetId: e.context,
          }),
        await r;
    } catch (r) {
      if (!(r.code === -32e3 && r.message === "Not attached to an active page"))
        throw r;
    }
    return {};
  }
  async locateNodes(e) {
    return await s(this, le).getContext(e.context).locateNodes(e);
  }
}
(es = new WeakMap()),
  (le = new WeakMap()),
  (qr = new WeakMap()),
  (Xo = new WeakSet()),
  (ch = function (e) {
    return (
      [
        s(this, le).getContext(e),
        ...s(this, le).getContext(e).allChildren,
      ].forEach((i) => {
        s(this, qr).registerEvent(
          {
            type: "event",
            method: it.ChromiumBidi.BrowsingContext.EventNames.ContextCreated,
            params: i.serializeToBidiValue(),
          },
          i.id
        );
      }),
      Promise.resolve()
    );
  });
Dc.BrowsingContextProcessor = gg;
var Nc = {},
  Gt = {};
Object.defineProperty(Gt, "__esModule", { value: !0 });
Gt.assert = wg;
function wg(n, e) {
  if (!n) throw new Error(e ?? "Internal assertion failed.");
}
var Oc = {},
  jc = {};
Object.defineProperty(jc, "__esModule", { value: !0 });
jc.isSingleComplexGrapheme = yg;
jc.isSingleGrapheme = uh;
function yg(n) {
  return uh(n) && n.length > 1;
}
function uh(n) {
  return (
    [...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(n)]
      .length === 1
  );
}
var st = {};
Object.defineProperty(st, "__esModule", { value: !0 });
st.WheelSource = st.PointerSource = st.KeySource = st.NoneSource = void 0;
class vg {
  constructor() {
    F(this, "type", "none");
  }
}
st.NoneSource = vg;
var dt, js, hi;
class bg {
  constructor() {
    u(this, js);
    F(this, "type", "key");
    F(this, "pressed", new Set());
    u(this, dt, 0);
  }
  get modifiers() {
    return s(this, dt);
  }
  get alt() {
    return (s(this, dt) & 1) === 1;
  }
  set alt(e) {
    m(this, js, hi).call(this, e, 1);
  }
  get ctrl() {
    return (s(this, dt) & 2) === 2;
  }
  set ctrl(e) {
    m(this, js, hi).call(this, e, 2);
  }
  get meta() {
    return (s(this, dt) & 4) === 4;
  }
  set meta(e) {
    m(this, js, hi).call(this, e, 4);
  }
  get shift() {
    return (s(this, dt) & 8) === 8;
  }
  set shift(e) {
    m(this, js, hi).call(this, e, 8);
  }
}
(dt = new WeakMap()),
  (js = new WeakSet()),
  (hi = function (e, t) {
    e ? f(this, dt, s(this, dt) | t) : f(this, dt, s(this, dt) & ~t);
  });
st.KeySource = bg;
var St, Jo, Ti, Hr, Kr, zr, Wr;
class dh {
  constructor(e, t) {
    F(this, "type", "pointer");
    F(this, "subtype");
    F(this, "pointerId");
    F(this, "pressed", new Set());
    F(this, "x", 0);
    F(this, "y", 0);
    F(this, "radiusX");
    F(this, "radiusY");
    F(this, "force");
    u(this, Wr, new Map());
    (this.pointerId = e), (this.subtype = t);
  }
  get buttons() {
    let e = 0;
    for (const t of this.pressed)
      switch (t) {
        case 0:
          e |= 1;
          break;
        case 1:
          e |= 4;
          break;
        case 2:
          e |= 2;
          break;
        case 3:
          e |= 8;
          break;
        case 4:
          e |= 16;
          break;
      }
    return e;
  }
  setClickCount(e, t) {
    let r = s(this, Wr).get(e);
    return (
      (!r || r.compare(t)) && (r = t), ++r.count, s(this, Wr).set(e, r), r.count
    );
  }
  getClickCount(e) {
    var t;
    return ((t = s(this, Wr).get(e)) == null ? void 0 : t.count) ?? 0;
  }
}
(Wr = new WeakMap()),
  F(
    dh,
    "ClickContext",
    ((St = class {
      constructor(t, r, i) {
        F(this, "count", 0);
        u(this, Hr);
        u(this, Kr);
        u(this, zr);
        f(this, Hr, t), f(this, Kr, r), f(this, zr, i);
      }
      compare(t) {
        return (
          s(t, zr) - s(this, zr) > s(St, Jo) ||
          Math.abs(s(t, Hr) - s(this, Hr)) > s(St, Ti) ||
          Math.abs(s(t, Kr) - s(this, Kr)) > s(St, Ti)
        );
      }
    }),
    (Jo = new WeakMap()),
    (Ti = new WeakMap()),
    (Hr = new WeakMap()),
    (Kr = new WeakMap()),
    (zr = new WeakMap()),
    u(St, Jo, 500),
    u(St, Ti, 2),
    St)
  );
st.PointerSource = dh;
class Cg {
  constructor() {
    F(this, "type", "wheel");
  }
}
st.WheelSource = Cg;
var Za = {};
Object.defineProperty(Za, "__esModule", { value: !0 });
Za.getNormalizedKey = xg;
Za.getKeyCode = Eg;
Za.getKeyLocation = Sg;
function xg(n) {
  switch (n) {
    case "":
      return "Unidentified";
    case "":
      return "Cancel";
    case "":
      return "Help";
    case "":
      return "Backspace";
    case "":
      return "Tab";
    case "":
      return "Clear";
    case "":
    case "":
      return "Enter";
    case "":
      return "Shift";
    case "":
      return "Control";
    case "":
      return "Alt";
    case "":
      return "Pause";
    case "":
      return "Escape";
    case "":
      return " ";
    case "":
      return "PageUp";
    case "":
      return "PageDown";
    case "":
      return "End";
    case "":
      return "Home";
    case "":
      return "ArrowLeft";
    case "":
      return "ArrowUp";
    case "":
      return "ArrowRight";
    case "":
      return "ArrowDown";
    case "":
      return "Insert";
    case "":
      return "Delete";
    case "":
      return ";";
    case "":
      return "=";
    case "":
      return "0";
    case "":
      return "1";
    case "":
      return "2";
    case "":
      return "3";
    case "":
      return "4";
    case "":
      return "5";
    case "":
      return "6";
    case "":
      return "7";
    case "":
      return "8";
    case "":
      return "9";
    case "":
      return "*";
    case "":
      return "+";
    case "":
      return ",";
    case "":
      return "-";
    case "":
      return ".";
    case "":
      return "/";
    case "":
      return "F1";
    case "":
      return "F2";
    case "":
      return "F3";
    case "":
      return "F4";
    case "":
      return "F5";
    case "":
      return "F6";
    case "":
      return "F7";
    case "":
      return "F8";
    case "":
      return "F9";
    case "":
      return "F10";
    case "":
      return "F11";
    case "":
      return "F12";
    case "":
      return "Meta";
    case "":
      return "ZenkakuHankaku";
    case "":
      return "Shift";
    case "":
      return "Control";
    case "":
      return "Alt";
    case "":
      return "Meta";
    case "":
      return "PageUp";
    case "":
      return "PageDown";
    case "":
      return "End";
    case "":
      return "Home";
    case "":
      return "ArrowLeft";
    case "":
      return "ArrowUp";
    case "":
      return "ArrowRight";
    case "":
      return "ArrowDown";
    case "":
      return "Insert";
    case "":
      return "Delete";
    default:
      return n;
  }
}
function Eg(n) {
  switch (n) {
    case "`":
    case "~":
      return "Backquote";
    case "\\":
    case "|":
      return "Backslash";
    case "":
      return "Backspace";
    case "[":
    case "{":
      return "BracketLeft";
    case "]":
    case "}":
      return "BracketRight";
    case ",":
    case "<":
      return "Comma";
    case "0":
    case ")":
      return "Digit0";
    case "1":
    case "!":
      return "Digit1";
    case "2":
    case "@":
      return "Digit2";
    case "3":
    case "#":
      return "Digit3";
    case "4":
    case "$":
      return "Digit4";
    case "5":
    case "%":
      return "Digit5";
    case "6":
    case "^":
      return "Digit6";
    case "7":
    case "&":
      return "Digit7";
    case "8":
    case "*":
      return "Digit8";
    case "9":
    case "(":
      return "Digit9";
    case "=":
    case "+":
      return "Equal";
    case ">":
      return "IntlBackslash";
    case "a":
    case "A":
      return "KeyA";
    case "b":
    case "B":
      return "KeyB";
    case "c":
    case "C":
      return "KeyC";
    case "d":
    case "D":
      return "KeyD";
    case "e":
    case "E":
      return "KeyE";
    case "f":
    case "F":
      return "KeyF";
    case "g":
    case "G":
      return "KeyG";
    case "h":
    case "H":
      return "KeyH";
    case "i":
    case "I":
      return "KeyI";
    case "j":
    case "J":
      return "KeyJ";
    case "k":
    case "K":
      return "KeyK";
    case "l":
    case "L":
      return "KeyL";
    case "m":
    case "M":
      return "KeyM";
    case "n":
    case "N":
      return "KeyN";
    case "o":
    case "O":
      return "KeyO";
    case "p":
    case "P":
      return "KeyP";
    case "q":
    case "Q":
      return "KeyQ";
    case "r":
    case "R":
      return "KeyR";
    case "s":
    case "S":
      return "KeyS";
    case "t":
    case "T":
      return "KeyT";
    case "u":
    case "U":
      return "KeyU";
    case "v":
    case "V":
      return "KeyV";
    case "w":
    case "W":
      return "KeyW";
    case "x":
    case "X":
      return "KeyX";
    case "y":
    case "Y":
      return "KeyY";
    case "z":
    case "Z":
      return "KeyZ";
    case "-":
    case "_":
      return "Minus";
    case ".":
      return "Period";
    case "'":
    case '"':
      return "Quote";
    case ";":
    case ":":
      return "Semicolon";
    case "/":
    case "?":
      return "Slash";
    case "":
      return "AltLeft";
    case "":
      return "AltRight";
    case "":
      return "ControlLeft";
    case "":
      return "ControlRight";
    case "":
      return "Enter";
    case "":
      return "Pause";
    case "":
      return "MetaLeft";
    case "":
      return "MetaRight";
    case "":
      return "ShiftLeft";
    case "":
      return "ShiftRight";
    case " ":
    case "":
      return "Space";
    case "":
      return "Tab";
    case "":
      return "Delete";
    case "":
      return "End";
    case "":
      return "Help";
    case "":
      return "Home";
    case "":
      return "Insert";
    case "":
      return "PageDown";
    case "":
      return "PageUp";
    case "":
      return "ArrowDown";
    case "":
      return "ArrowLeft";
    case "":
      return "ArrowRight";
    case "":
      return "ArrowUp";
    case "":
      return "Escape";
    case "":
      return "F1";
    case "":
      return "F2";
    case "":
      return "F3";
    case "":
      return "F4";
    case "":
      return "F5";
    case "":
      return "F6";
    case "":
      return "F7";
    case "":
      return "F8";
    case "":
      return "F9";
    case "":
      return "F10";
    case "":
      return "F11";
    case "":
      return "F12";
    case "":
      return "NumpadEqual";
    case "":
    case "":
      return "Numpad0";
    case "":
    case "":
      return "Numpad1";
    case "":
    case "":
      return "Numpad2";
    case "":
    case "":
      return "Numpad3";
    case "":
    case "":
      return "Numpad4";
    case "":
      return "Numpad5";
    case "":
    case "":
      return "Numpad6";
    case "":
    case "":
      return "Numpad7";
    case "":
    case "":
      return "Numpad8";
    case "":
    case "":
      return "Numpad9";
    case "":
      return "NumpadAdd";
    case "":
      return "NumpadComma";
    case "":
    case "":
      return "NumpadDecimal";
    case "":
      return "NumpadDivide";
    case "":
      return "NumpadEnter";
    case "":
      return "NumpadMultiply";
    case "":
      return "NumpadSubtract";
    default:
      return;
  }
}
function Sg(n) {
  switch (n) {
    case "":
    case "":
    case "":
    case "":
    case "":
      return 1;
    case "":
    case "":
    case "":
    case "":
    case "":
    case "":
    case "":
    case "":
    case "":
    case "":
    case "":
    case "":
    case "":
    case "":
    case "":
    case "":
    case "":
    case "":
    case "":
    case "":
    case "":
    case "":
    case "":
    case "":
    case "":
    case "":
    case "":
      return 3;
    case "":
    case "":
    case "":
    case "":
      return 2;
    default:
      return 0;
  }
}
var Mc = {};
Object.defineProperty(Mc, "__esModule", { value: !0 });
Mc.KeyToKeyCode = void 0;
Mc.KeyToKeyCode = {
  0: 48,
  1: 49,
  2: 50,
  3: 51,
  4: 52,
  5: 53,
  6: 54,
  7: 55,
  8: 56,
  9: 57,
  Abort: 3,
  Help: 6,
  Backspace: 8,
  Tab: 9,
  Numpad5: 12,
  NumpadEnter: 13,
  Enter: 13,
  "\\r": 13,
  "\\n": 13,
  ShiftLeft: 16,
  ShiftRight: 16,
  ControlLeft: 17,
  ControlRight: 17,
  AltLeft: 18,
  AltRight: 18,
  Pause: 19,
  CapsLock: 20,
  Escape: 27,
  Convert: 28,
  NonConvert: 29,
  Space: 32,
  Numpad9: 33,
  PageUp: 33,
  Numpad3: 34,
  PageDown: 34,
  End: 35,
  Numpad1: 35,
  Home: 36,
  Numpad7: 36,
  ArrowLeft: 37,
  Numpad4: 37,
  Numpad8: 38,
  ArrowUp: 38,
  ArrowRight: 39,
  Numpad6: 39,
  Numpad2: 40,
  ArrowDown: 40,
  Select: 41,
  Open: 43,
  PrintScreen: 44,
  Insert: 45,
  Numpad0: 45,
  Delete: 46,
  NumpadDecimal: 46,
  Digit0: 48,
  Digit1: 49,
  Digit2: 50,
  Digit3: 51,
  Digit4: 52,
  Digit5: 53,
  Digit6: 54,
  Digit7: 55,
  Digit8: 56,
  Digit9: 57,
  KeyA: 65,
  KeyB: 66,
  KeyC: 67,
  KeyD: 68,
  KeyE: 69,
  KeyF: 70,
  KeyG: 71,
  KeyH: 72,
  KeyI: 73,
  KeyJ: 74,
  KeyK: 75,
  KeyL: 76,
  KeyM: 77,
  KeyN: 78,
  KeyO: 79,
  KeyP: 80,
  KeyQ: 81,
  KeyR: 82,
  KeyS: 83,
  KeyT: 84,
  KeyU: 85,
  KeyV: 86,
  KeyW: 87,
  KeyX: 88,
  KeyY: 89,
  KeyZ: 90,
  MetaLeft: 91,
  MetaRight: 92,
  ContextMenu: 93,
  NumpadMultiply: 106,
  NumpadAdd: 107,
  NumpadSubtract: 109,
  NumpadDivide: 111,
  F1: 112,
  F2: 113,
  F3: 114,
  F4: 115,
  F5: 116,
  F6: 117,
  F7: 118,
  F8: 119,
  F9: 120,
  F10: 121,
  F11: 122,
  F12: 123,
  F13: 124,
  F14: 125,
  F15: 126,
  F16: 127,
  F17: 128,
  F18: 129,
  F19: 130,
  F20: 131,
  F21: 132,
  F22: 133,
  F23: 134,
  F24: 135,
  NumLock: 144,
  ScrollLock: 145,
  AudioVolumeMute: 173,
  AudioVolumeDown: 174,
  AudioVolumeUp: 175,
  MediaTrackNext: 176,
  MediaTrackPrevious: 177,
  MediaStop: 178,
  MediaPlayPause: 179,
  Semicolon: 186,
  Equal: 187,
  NumpadEqual: 187,
  Comma: 188,
  Minus: 189,
  Period: 190,
  Slash: 191,
  Backquote: 192,
  BracketLeft: 219,
  Backslash: 220,
  BracketRight: 221,
  Quote: 222,
  AltGraph: 225,
  Props: 247,
  Cancel: 3,
  Clear: 12,
  Shift: 16,
  Control: 17,
  Alt: 18,
  Accept: 30,
  ModeChange: 31,
  " ": 32,
  Print: 42,
  Execute: 43,
  "\\u0000": 46,
  a: 65,
  b: 66,
  c: 67,
  d: 68,
  e: 69,
  f: 70,
  g: 71,
  h: 72,
  i: 73,
  j: 74,
  k: 75,
  l: 76,
  m: 77,
  n: 78,
  o: 79,
  p: 80,
  q: 81,
  r: 82,
  s: 83,
  t: 84,
  u: 85,
  v: 86,
  w: 87,
  x: 88,
  y: 89,
  z: 90,
  Meta: 91,
  "*": 106,
  "+": 107,
  "-": 109,
  "/": 111,
  ";": 186,
  "=": 187,
  ",": 188,
  ".": 190,
  "`": 192,
  "[": 219,
  "\\\\": 220,
  "]": 221,
  "'": 222,
  Attn: 246,
  CrSel: 247,
  ExSel: 248,
  EraseEof: 249,
  Play: 250,
  ZoomOut: 251,
  ")": 48,
  "!": 49,
  "@": 50,
  "#": 51,
  $: 52,
  "%": 53,
  "^": 54,
  "&": 55,
  "(": 57,
  A: 65,
  B: 66,
  C: 67,
  D: 68,
  E: 69,
  F: 70,
  G: 71,
  H: 72,
  I: 73,
  J: 74,
  K: 75,
  L: 76,
  M: 77,
  N: 78,
  O: 79,
  P: 80,
  Q: 81,
  R: 82,
  S: 83,
  T: 84,
  U: 85,
  V: 86,
  W: 87,
  X: 88,
  Y: 89,
  Z: 90,
  ":": 186,
  "<": 188,
  _: 189,
  ">": 190,
  "?": 191,
  "~": 192,
  "{": 219,
  "|": 220,
  "}": 221,
  '"': 222,
  Camera: 44,
  EndCall: 95,
  VolumeDown: 182,
  VolumeUp: 183,
};
Object.defineProperty(Oc, "__esModule", { value: !0 });
Oc.ActionDispatcher = void 0;
const Dr = Z,
  bi = Gt,
  co = jc,
  Pg = st,
  Pr = Za,
  ll = Mc,
  _g = ((n) => {
    const e = n.getClientRects()[0],
      t = Math.max(0, Math.min(e.x, e.x + e.width)),
      r = Math.min(window.innerWidth, Math.max(e.x, e.x + e.width)),
      i = Math.max(0, Math.min(e.y, e.y + e.height)),
      a = Math.min(window.innerHeight, Math.max(e.y, e.y + e.height));
    return [t + ((r - t) >> 1), i + ((a - i) >> 1)];
  }).toString(),
  kg = (() => navigator.platform.toLowerCase().includes("mac")).toString();
async function Ig(n, e) {
  var o, c, l, d;
  const r = await (
    await n.getOrCreateSandbox(void 0)
  ).callFunction(_g, !1, { type: "undefined" }, [e]);
  if (r.type === "exception")
    throw new Dr.NoSuchElementException(
      `Origin element ${e.sharedId} was not found`
    );
  (0, bi.assert)(r.result.type === "array"),
    (0, bi.assert)(
      ((c = (o = r.result.value) == null ? void 0 : o[0]) == null
        ? void 0
        : c.type) === "number"
    ),
    (0, bi.assert)(
      ((d = (l = r.result.value) == null ? void 0 : l[1]) == null
        ? void 0
        : d.type) === "number"
    );
  const {
    result: {
      value: [{ value: i }, { value: a }],
    },
  } = r;
  return { x: i, y: a };
}
var Vr, Nt, Ot, Pe, Ms, we, hh, ph, fh, mh, Tu, gh, wh, yh;
class lh {
  constructor(e, t, r) {
    u(this, we);
    u(this, Vr, 0);
    u(this, Nt, 0);
    u(this, Ot);
    u(this, Pe);
    u(this, Ms);
    f(this, Ot, e), f(this, Pe, t), f(this, Ms, r);
  }
  async dispatchActions(e) {
    await s(this, Ot).queue.run(async () => {
      for (const t of e) await this.dispatchTickActions(t);
    });
  }
  async dispatchTickActions(e) {
    f(this, Vr, performance.now()), f(this, Nt, 0);
    for (const { action: r } of e)
      "duration" in r &&
        r.duration !== void 0 &&
        f(this, Nt, Math.max(s(this, Nt), r.duration));
    const t = [new Promise((r) => setTimeout(r, s(this, Nt)))];
    for (const r of e) t.push(m(this, we, hh).call(this, r));
    await Promise.all(t);
  }
}
(Vr = new WeakMap()),
  (Nt = new WeakMap()),
  (Ot = new WeakMap()),
  (Pe = new WeakMap()),
  (Ms = new WeakMap()),
  (we = new WeakSet()),
  (hh = async function ({ id: e, action: t }) {
    const r = s(this, Ot).get(e),
      i = s(this, Ot).getGlobalKeyState();
    switch (t.type) {
      case "keyDown": {
        await m(this, we, wh).call(this, r, t),
          s(this, Ot).cancelList.push({
            id: e,
            action: { ...t, type: "keyUp" },
          });
        break;
      }
      case "keyUp": {
        await m(this, we, yh).call(this, r, t);
        break;
      }
      case "pause":
        break;
      case "pointerDown": {
        await m(this, we, ph).call(this, r, i, t),
          s(this, Ot).cancelList.push({
            id: e,
            action: { ...t, type: "pointerUp" },
          });
        break;
      }
      case "pointerMove": {
        await m(this, we, mh).call(this, r, i, t);
        break;
      }
      case "pointerUp": {
        await m(this, we, fh).call(this, r, i, t);
        break;
      }
      case "scroll": {
        await m(this, we, gh).call(this, r, i, t);
        break;
      }
    }
  }),
  (ph = async function (e, t, r) {
    const { button: i } = r;
    if (e.pressed.has(i)) return;
    e.pressed.add(i);
    const { x: a, y: o, subtype: c } = e,
      { width: l, height: d, pressure: p, twist: h, tangentialPressure: w } = r,
      { tiltX: b, tiltY: x } = fl(r),
      { modifiers: C } = t,
      { radiusX: y, radiusY: v } = ml(l ?? 1, d ?? 1);
    switch (c) {
      case "mouse":
      case "pen":
        await s(this, Pe).cdpTarget.cdpClient.sendCommand(
          "Input.dispatchMouseEvent",
          {
            type: "mousePressed",
            x: a,
            y: o,
            modifiers: C,
            button: uo(i),
            buttons: e.buttons,
            clickCount: e.setClickCount(
              i,
              new Pg.PointerSource.ClickContext(a, o, performance.now())
            ),
            pointerType: c,
            tangentialPressure: w,
            tiltX: b,
            tiltY: x,
            twist: h,
            force: p,
          }
        );
        break;
      case "touch":
        await s(this, Pe).cdpTarget.cdpClient.sendCommand(
          "Input.dispatchTouchEvent",
          {
            type: "touchStart",
            touchPoints: [
              {
                x: a,
                y: o,
                radiusX: y,
                radiusY: v,
                tangentialPressure: w,
                tiltX: b,
                tiltY: x,
                twist: h,
                force: p,
                id: e.pointerId,
              },
            ],
            modifiers: C,
          }
        );
        break;
    }
    (e.radiusX = y), (e.radiusY = v), (e.force = p);
  }),
  (fh = function (e, t, r) {
    const { button: i } = r;
    if (!e.pressed.has(i)) return;
    e.pressed.delete(i);
    const { x: a, y: o, force: c, radiusX: l, radiusY: d, subtype: p } = e,
      { modifiers: h } = t;
    switch (p) {
      case "mouse":
      case "pen":
        return s(this, Pe).cdpTarget.cdpClient.sendCommand(
          "Input.dispatchMouseEvent",
          {
            type: "mouseReleased",
            x: a,
            y: o,
            modifiers: h,
            button: uo(i),
            buttons: e.buttons,
            clickCount: e.getClickCount(i),
            pointerType: p,
          }
        );
      case "touch":
        return s(this, Pe).cdpTarget.cdpClient.sendCommand(
          "Input.dispatchTouchEvent",
          {
            type: "touchEnd",
            touchPoints: [
              { x: a, y: o, id: e.pointerId, force: c, radiusX: l, radiusY: d },
            ],
            modifiers: h,
          }
        );
    }
  }),
  (mh = async function (e, t, r) {
    const { x: i, y: a, subtype: o } = e,
      {
        width: c,
        height: l,
        pressure: d,
        twist: p,
        tangentialPressure: h,
        x: w,
        y: b,
        origin: x = "viewport",
        duration: C = s(this, Nt),
      } = r,
      { tiltX: y, tiltY: v } = fl(r),
      { radiusX: k, radiusY: P } = ml(c ?? 1, l ?? 1),
      { targetX: T, targetY: D } = await m(this, we, Tu).call(
        this,
        x,
        w,
        b,
        i,
        a
      );
    if (T < 0 || D < 0)
      throw new Dr.MoveTargetOutOfBoundsException(
        `Cannot move beyond viewport (x: ${T}, y: ${D})`
      );
    let N;
    do {
      const E = C > 0 ? (performance.now() - s(this, Vr)) / C : 1;
      N = E >= 1;
      let g, I;
      if (
        (N
          ? ((g = T), (I = D))
          : ((g = Math.round(E * (T - i) + i)),
            (I = Math.round(E * (D - a) + a))),
        e.x !== g || e.y !== I)
      ) {
        const { modifiers: M } = t;
        switch (o) {
          case "mouse":
            await s(this, Pe).cdpTarget.cdpClient.sendCommand(
              "Input.dispatchMouseEvent",
              {
                type: "mouseMoved",
                x: g,
                y: I,
                modifiers: M,
                clickCount: 0,
                button: uo(e.pressed.values().next().value ?? 5),
                buttons: e.buttons,
                pointerType: o,
                tangentialPressure: h,
                tiltX: y,
                tiltY: v,
                twist: p,
                force: d,
              }
            );
            break;
          case "pen":
            e.pressed.size !== 0 &&
              (await s(this, Pe).cdpTarget.cdpClient.sendCommand(
                "Input.dispatchMouseEvent",
                {
                  type: "mouseMoved",
                  x: g,
                  y: I,
                  modifiers: M,
                  clickCount: 0,
                  button: uo(e.pressed.values().next().value ?? 5),
                  buttons: e.buttons,
                  pointerType: o,
                  tangentialPressure: h,
                  tiltX: y,
                  tiltY: v,
                  twist: p,
                  force: d ?? 0.5,
                }
              ));
            break;
          case "touch":
            e.pressed.size !== 0 &&
              (await s(this, Pe).cdpTarget.cdpClient.sendCommand(
                "Input.dispatchTouchEvent",
                {
                  type: "touchMove",
                  touchPoints: [
                    {
                      x: g,
                      y: I,
                      radiusX: k,
                      radiusY: P,
                      tangentialPressure: h,
                      tiltX: y,
                      tiltY: v,
                      twist: p,
                      force: d,
                      id: e.pointerId,
                    },
                  ],
                  modifiers: M,
                }
              ));
            break;
        }
        (e.x = g), (e.y = I), (e.radiusX = k), (e.radiusY = P), (e.force = d);
      }
    } while (!N);
  }),
  (Tu = async function (e, t, r, i, a) {
    let o, c;
    switch (e) {
      case "viewport":
        (o = t), (c = r);
        break;
      case "pointer":
        (o = i + t), (c = a + r);
        break;
      default: {
        const { x: l, y: d } = await Ig(s(this, Pe), e.element);
        (o = l + t), (c = d + r);
        break;
      }
    }
    return { targetX: o, targetY: c };
  }),
  (gh = async function (e, t, r) {
    const {
      deltaX: i,
      deltaY: a,
      x: o,
      y: c,
      origin: l = "viewport",
      duration: d = s(this, Nt),
    } = r;
    if (l === "pointer")
      throw new Dr.InvalidArgumentException(
        '"pointer" origin is invalid for scrolling.'
      );
    const { targetX: p, targetY: h } = await m(this, we, Tu).call(
      this,
      l,
      o,
      c,
      0,
      0
    );
    if (p < 0 || h < 0)
      throw new Dr.MoveTargetOutOfBoundsException(
        `Cannot move beyond viewport (x: ${p}, y: ${h})`
      );
    let w = 0,
      b = 0,
      x;
    do {
      const C = d > 0 ? (performance.now() - s(this, Vr)) / d : 1;
      x = C >= 1;
      let y, v;
      if (
        (x
          ? ((y = i - w), (v = a - b))
          : ((y = Math.round(C * i - w)), (v = Math.round(C * a - b))),
        y !== 0 || v !== 0)
      ) {
        const { modifiers: k } = t;
        await s(this, Pe).cdpTarget.cdpClient.sendCommand(
          "Input.dispatchMouseEvent",
          { type: "mouseWheel", deltaX: y, deltaY: v, x: p, y: h, modifiers: k }
        ),
          (w += y),
          (b += v);
      }
    } while (!x);
  }),
  (wh = async function (e, t) {
    const r = t.value;
    if (!(0, co.isSingleGrapheme)(r))
      throw new Dr.InvalidArgumentException(`Invalid key value: ${r}`);
    const i = (0, co.isSingleComplexGrapheme)(r),
      a = (0, Pr.getNormalizedKey)(r),
      o = e.pressed.has(a),
      c = (0, Pr.getKeyCode)(r),
      l = (0, Pr.getKeyLocation)(r);
    switch (a) {
      case "Alt":
        e.alt = !0;
        break;
      case "Shift":
        e.shift = !0;
        break;
      case "Control":
        e.ctrl = !0;
        break;
      case "Meta":
        e.meta = !0;
        break;
    }
    e.pressed.add(a);
    const { modifiers: d } = e,
      p = hl(a, e, i),
      h = pl(c ?? "", e) ?? p;
    let w;
    if (s(this, Ms) && e.meta)
      switch (c) {
        case "KeyA":
          w = "SelectAll";
          break;
        case "KeyC":
          w = "Copy";
          break;
        case "KeyV":
          w = e.shift ? "PasteAndMatchStyle" : "Paste";
          break;
        case "KeyX":
          w = "Cut";
          break;
        case "KeyZ":
          w = e.shift ? "Redo" : "Undo";
          break;
      }
    const b = [
      s(this, Pe).cdpTarget.cdpClient.sendCommand("Input.dispatchKeyEvent", {
        type: h ? "keyDown" : "rawKeyDown",
        windowsVirtualKeyCode: ll.KeyToKeyCode[a],
        key: a,
        code: c,
        text: h,
        unmodifiedText: p,
        autoRepeat: o,
        isSystemKey: e.alt || void 0,
        location: l < 3 ? l : void 0,
        isKeypad: l === 3,
        modifiers: d,
        commands: w ? [w] : void 0,
      }),
    ];
    a === "Escape" &&
      !e.alt &&
      ((s(this, Ms) && !e.ctrl && !e.meta) || !s(this, Ms)) &&
      b.push(
        s(this, Pe).cdpTarget.cdpClient.sendCommand("Input.cancelDragging")
      ),
      await Promise.all(b);
  }),
  (yh = function (e, t) {
    const r = t.value;
    if (!(0, co.isSingleGrapheme)(r))
      throw new Dr.InvalidArgumentException(`Invalid key value: ${r}`);
    const i = (0, co.isSingleComplexGrapheme)(r),
      a = (0, Pr.getNormalizedKey)(r);
    if (!e.pressed.has(a)) return;
    const o = (0, Pr.getKeyCode)(r),
      c = (0, Pr.getKeyLocation)(r);
    switch (a) {
      case "Alt":
        e.alt = !1;
        break;
      case "Shift":
        e.shift = !1;
        break;
      case "Control":
        e.ctrl = !1;
        break;
      case "Meta":
        e.meta = !1;
        break;
    }
    e.pressed.delete(a);
    const { modifiers: l } = e,
      d = hl(a, e, i),
      p = pl(o ?? "", e) ?? d;
    return s(this, Pe).cdpTarget.cdpClient.sendCommand(
      "Input.dispatchKeyEvent",
      {
        type: "keyUp",
        windowsVirtualKeyCode: ll.KeyToKeyCode[a],
        key: a,
        code: o,
        text: p,
        unmodifiedText: d,
        location: c < 3 ? c : void 0,
        isSystemKey: e.alt || void 0,
        isKeypad: c === 3,
        modifiers: l,
      }
    );
  }),
  F(lh, "isMacOS", async (e) => {
    const t = await (await e.getOrCreateSandbox(void 0)).callFunction(kg, !1);
    return (
      (0, bi.assert)(t.type !== "exception"),
      (0, bi.assert)(t.result.type === "boolean"),
      t.result.value
    );
  });
Oc.ActionDispatcher = lh;
const hl = (n, e, t) =>
    t
      ? n
      : n === "Enter"
      ? "\r"
      : [...n].length === 1
      ? e.shift
        ? n.toLocaleUpperCase("en-US")
        : n
      : void 0,
  pl = (n, e) => {
    if (e.ctrl) {
      switch (n) {
        case "Digit2":
          if (e.shift) return "\0";
          break;
        case "KeyA":
          return "";
        case "KeyB":
          return "";
        case "KeyC":
          return "";
        case "KeyD":
          return "";
        case "KeyE":
          return "";
        case "KeyF":
          return "";
        case "KeyG":
          return "\x07";
        case "KeyH":
          return "\b";
        case "KeyI":
          return "	";
        case "KeyJ":
          return `
`;
        case "KeyK":
          return "\v";
        case "KeyL":
          return "\f";
        case "KeyM":
          return "\r";
        case "KeyN":
          return "";
        case "KeyO":
          return "";
        case "KeyP":
          return "";
        case "KeyQ":
          return "";
        case "KeyR":
          return "";
        case "KeyS":
          return "";
        case "KeyT":
          return "";
        case "KeyU":
          return "";
        case "KeyV":
          return "";
        case "KeyW":
          return "";
        case "KeyX":
          return "";
        case "KeyY":
          return "";
        case "KeyZ":
          return "";
        case "BracketLeft":
          return "\x1B";
        case "Backslash":
          return "";
        case "BracketRight":
          return "";
        case "Digit6":
          if (e.shift) return "";
          break;
        case "Minus":
          return "";
      }
      return "";
    }
    if (e.alt) return "";
  };
function uo(n) {
  switch (n) {
    case 0:
      return "left";
    case 1:
      return "middle";
    case 2:
      return "right";
    case 3:
      return "back";
    case 4:
      return "forward";
    default:
      return "none";
  }
}
function fl(n) {
  const e = n.altitudeAngle ?? Math.PI / 2,
    t = n.azimuthAngle ?? 0;
  let r = 0,
    i = 0;
  if (
    (e === 0 &&
      ((t === 0 || t === 2 * Math.PI) && (r = Math.PI / 2),
      t === Math.PI / 2 && (i = Math.PI / 2),
      t === Math.PI && (r = -Math.PI / 2),
      t === (3 * Math.PI) / 2 && (i = -Math.PI / 2),
      t > 0 && t < Math.PI / 2 && ((r = Math.PI / 2), (i = Math.PI / 2)),
      t > Math.PI / 2 && t < Math.PI && ((r = -Math.PI / 2), (i = Math.PI / 2)),
      t > Math.PI &&
        t < (3 * Math.PI) / 2 &&
        ((r = -Math.PI / 2), (i = -Math.PI / 2)),
      t > (3 * Math.PI) / 2 &&
        t < 2 * Math.PI &&
        ((r = Math.PI / 2), (i = -Math.PI / 2))),
    e !== 0)
  ) {
    const o = Math.tan(e);
    (r = Math.atan(Math.cos(t) / o)), (i = Math.atan(Math.sin(t) / o));
  }
  const a = 180 / Math.PI;
  return { tiltX: Math.round(r * a), tiltY: Math.round(i * a) };
}
function ml(n, e) {
  return { radiusX: n ? n / 2 : 0.5, radiusY: e ? e / 2 : 0.5 };
}
var Fc = {},
  Ac = {},
  $c = {};
Object.defineProperty($c, "__esModule", { value: !0 });
$c.Mutex = void 0;
var Gr, Ri, Di, Ru;
class Tg {
  constructor() {
    u(this, Di);
    u(this, Gr, !1);
    u(this, Ri, []);
  }
  acquire() {
    const e = { resolved: !1 };
    return s(this, Gr)
      ? new Promise((t) => {
          s(this, Ri).push(() => t(m(this, Di, Ru).bind(this, e)));
        })
      : (f(this, Gr, !0), Promise.resolve(m(this, Di, Ru).bind(this, e)));
  }
  async run(e) {
    const t = await this.acquire();
    try {
      return await e();
    } finally {
      t();
    }
  }
}
(Gr = new WeakMap()),
  (Ri = new WeakMap()),
  (Di = new WeakSet()),
  (Ru = function (e) {
    if (e.resolved) throw new Error("Cannot release more than once.");
    e.resolved = !0;
    const t = s(this, Ri).shift();
    if (!t) {
      f(this, Gr, !1);
      return;
    }
    t();
  });
$c.Mutex = Tg;
Object.defineProperty(Ac, "__esModule", { value: !0 });
Ac.InputState = void 0;
const hu = Z,
  Rg = $c,
  ri = st;
var ts, Yo;
class Dg {
  constructor() {
    F(this, "cancelList", []);
    u(this, ts, new Map());
    u(this, Yo, new Rg.Mutex());
  }
  getOrCreate(e, t, r) {
    let i = s(this, ts).get(e);
    if (!i) {
      switch (t) {
        case "none":
          i = new ri.NoneSource();
          break;
        case "key":
          i = new ri.KeySource();
          break;
        case "pointer": {
          let a = r === "mouse" ? 0 : 2;
          const o = new Set();
          for (const [, c] of s(this, ts))
            c.type === "pointer" && o.add(c.pointerId);
          for (; o.has(a); ) ++a;
          i = new ri.PointerSource(a, r);
          break;
        }
        case "wheel":
          i = new ri.WheelSource();
          break;
        default:
          throw new hu.InvalidArgumentException(
            `Expected "none", "key", "pointer", or "wheel". Found unknown source type ${t}.`
          );
      }
      return s(this, ts).set(e, i), i;
    }
    if (i.type !== t)
      throw new hu.InvalidArgumentException(
        `Input source type of ${e} is ${i.type}, but received ${t}.`
      );
    return i;
  }
  get(e) {
    const t = s(this, ts).get(e);
    if (!t) throw new hu.UnknownErrorException("Internal error.");
    return t;
  }
  getGlobalKeyState() {
    const e = new ri.KeySource();
    for (const [, t] of s(this, ts))
      if (t.type === "key") {
        for (const r of t.pressed) e.pressed.add(r);
        e.alt || (e.alt = t.alt),
          e.ctrl || (e.ctrl = t.ctrl),
          e.meta || (e.meta = t.meta),
          e.shift || (e.shift = t.shift);
      }
    return e;
  }
  get queue() {
    return s(this, Yo);
  }
}
(ts = new WeakMap()), (Yo = new WeakMap());
Ac.InputState = Dg;
Object.defineProperty(Fc, "__esModule", { value: !0 });
Fc.InputStateManager = void 0;
const Ng = Gt,
  Og = Ac;
class jg extends WeakMap {
  get(e) {
    return (
      (0, Ng.assert)(e.isTopLevelContext()),
      this.has(e) || this.set(e, new Og.InputState()),
      super.get(e)
    );
  }
}
Fc.InputStateManager = jg;
Object.defineProperty(Nc, "__esModule", { value: !0 });
Nc.InputProcessor = void 0;
const Ps = Z,
  lo = Gt,
  ho = Oc,
  Mg = Fc;
var Fs, Xr, Qo, vh;
class Fg {
  constructor(e) {
    u(this, Qo);
    u(this, Fs);
    u(this, Xr, new Mg.InputStateManager());
    f(this, Fs, e);
  }
  async performActions(e) {
    const t = s(this, Fs).getContext(e.context),
      r = s(this, Xr).get(t.top),
      i = m(this, Qo, vh).call(this, e, r);
    return (
      await new ho.ActionDispatcher(
        r,
        t,
        await ho.ActionDispatcher.isMacOS(t).catch(() => !1)
      ).dispatchActions(i),
      {}
    );
  }
  async releaseActions(e) {
    const t = s(this, Fs).getContext(e.context),
      r = t.top,
      i = s(this, Xr).get(r);
    return (
      await new ho.ActionDispatcher(
        i,
        t,
        await ho.ActionDispatcher.isMacOS(t).catch(() => !1)
      ).dispatchTickActions(i.cancelList.reverse()),
      s(this, Xr).delete(r),
      {}
    );
  }
  async setFiles(e) {
    const r = await s(this, Fs)
      .getContext(e.context)
      .getOrCreateSandbox(void 0);
    let i;
    try {
      i = await r.callFunction(
        String(function (l) {
          if (!(this instanceof HTMLInputElement))
            return this instanceof Element ? 1 : 0;
          if (this.type !== "file") return 2;
          if (this.disabled) return 3;
          if (l > 1 && !this.multiple) return 4;
        }),
        !1,
        e.element,
        [{ type: "number", value: e.files.length }]
      );
    } catch {
      throw new Ps.NoSuchNodeException(
        `Could not find element ${e.element.sharedId}`
      );
    }
    if (((0, lo.assert)(i.type === "success"), i.result.type === "number"))
      switch (i.result.value) {
        case 0:
          throw new Ps.NoSuchElementException(
            `Could not find element ${e.element.sharedId}`
          );
        case 1:
          throw new Ps.UnableToSetFileInputException(
            `Element ${e.element.sharedId} is not a input`
          );
        case 2:
          throw new Ps.UnableToSetFileInputException(
            `Input element ${e.element.sharedId} is not a file type`
          );
        case 3:
          throw new Ps.UnableToSetFileInputException(
            `Input element ${e.element.sharedId} is disabled`
          );
        case 4:
          throw new Ps.UnableToSetFileInputException(
            "Cannot set multiple files on a non-multiple input element"
          );
      }
    if (e.files.length === 0)
      return (
        await r.callFunction(
          String(function () {
            var l;
            if (((l = this.files) == null ? void 0 : l.length) === 0) {
              this.dispatchEvent(new Event("cancel", { bubbles: !0 }));
              return;
            }
            (this.files = new DataTransfer().files),
              this.dispatchEvent(
                new Event("input", { bubbles: !0, composed: !0 })
              ),
              this.dispatchEvent(new Event("change", { bubbles: !0 }));
          }),
          !1,
          e.element
        ),
        {}
      );
    const a = [];
    for (let c = 0; c < e.files.length; ++c) {
      const l = await r.callFunction(
        String(function (w) {
          var b;
          return (b = this.files) == null ? void 0 : b.item(w);
        }),
        !1,
        e.element,
        [{ type: "number", value: 0 }],
        "root"
      );
      if (((0, lo.assert)(l.type === "success"), l.result.type !== "object"))
        break;
      const { handle: d } = l.result;
      (0, lo.assert)(d !== void 0);
      const { path: p } = await r.cdpClient.sendCommand("DOM.getFileInfo", {
        objectId: d,
      });
      a.push(p), r.disown(d).catch(void 0);
    }
    a.sort();
    const o = [...e.files].sort();
    if (a.length !== e.files.length || o.some((c, l) => a[l] !== c)) {
      const { objectId: c } = await r.deserializeForCdp(e.element);
      (0, lo.assert)(c !== void 0),
        await r.cdpClient.sendCommand("DOM.setFileInputFiles", {
          files: e.files,
          objectId: c,
        });
    } else
      await r.callFunction(
        String(function () {
          this.dispatchEvent(new Event("cancel", { bubbles: !0 }));
        }),
        !1,
        e.element
      );
    return {};
  }
}
(Fs = new WeakMap()),
  (Xr = new WeakMap()),
  (Qo = new WeakSet()),
  (vh = function (e, t) {
    var i;
    const r = [];
    for (const a of e.actions) {
      switch (a.type) {
        case "pointer": {
          a.parameters ?? (a.parameters = { pointerType: "mouse" }),
            (i = a.parameters).pointerType ?? (i.pointerType = "mouse");
          const c = t.getOrCreate(a.id, "pointer", a.parameters.pointerType);
          if (c.subtype !== a.parameters.pointerType)
            throw new Ps.InvalidArgumentException(
              `Expected input source ${a.id} to be ${c.subtype}; got ${a.parameters.pointerType}.`
            );
          break;
        }
        default:
          t.getOrCreate(a.id, a.type);
      }
      const o = a.actions.map((c) => ({ id: a.id, action: c }));
      for (let c = 0; c < o.length; c++)
        r.length === c && r.push([]), r[c].push(o[c]);
    }
    return r;
  });
Nc.InputProcessor = Fg;
var eo = {},
  Yn = {},
  Md = Object.defineProperty,
  Ag = Object.getOwnPropertyDescriptor,
  $g = Object.getOwnPropertyNames,
  Bg = Object.prototype.hasOwnProperty,
  Lg = (n, e) => {
    for (var t in e) Md(n, t, { get: e[t], enumerable: !0 });
  },
  Ug = (n, e, t, r) => {
    if ((e && typeof e == "object") || typeof e == "function")
      for (let i of $g(e))
        !Bg.call(n, i) &&
          i !== t &&
          Md(n, i, {
            get: () => e[i],
            enumerable: !(r = Ag(e, i)) || r.enumerable,
          });
    return n;
  },
  qg = (n) => Ug(Md({}, "__esModule", { value: !0 }), n),
  bh = {};
Lg(bh, { URLPattern: () => mw });
var Hg = qg(bh),
  Ci = class {
    constructor(n, e, t, r, i, a) {
      F(this, "type", 3);
      F(this, "name", "");
      F(this, "prefix", "");
      F(this, "value", "");
      F(this, "suffix", "");
      F(this, "modifier", 3);
      (this.type = n),
        (this.name = e),
        (this.prefix = t),
        (this.value = r),
        (this.suffix = i),
        (this.modifier = a);
    }
    hasCustomName() {
      return this.name !== "" && typeof this.name != "number";
    }
  },
  Kg = /[$_\p{ID_Start}]/u,
  zg = /[$_\u200C\u200D\p{ID_Continue}]/u,
  Du = ".*";
function Wg(n, e) {
  return /^[\x00-\x7F]*$/.test(n);
}
function Ch(n, e = !1) {
  let t = [],
    r = 0;
  for (; r < n.length; ) {
    let i = n[r],
      a = function (o) {
        if (!e) throw new TypeError(o);
        t.push({ type: "INVALID_CHAR", index: r, value: n[r++] });
      };
    if (i === "*") {
      t.push({ type: "ASTERISK", index: r, value: n[r++] });
      continue;
    }
    if (i === "+" || i === "?") {
      t.push({ type: "OTHER_MODIFIER", index: r, value: n[r++] });
      continue;
    }
    if (i === "\\") {
      t.push({ type: "ESCAPED_CHAR", index: r++, value: n[r++] });
      continue;
    }
    if (i === "{") {
      t.push({ type: "OPEN", index: r, value: n[r++] });
      continue;
    }
    if (i === "}") {
      t.push({ type: "CLOSE", index: r, value: n[r++] });
      continue;
    }
    if (i === ":") {
      let o = "",
        c = r + 1;
      for (; c < n.length; ) {
        let l = n.substr(c, 1);
        if ((c === r + 1 && Kg.test(l)) || (c !== r + 1 && zg.test(l))) {
          o += n[c++];
          continue;
        }
        break;
      }
      if (!o) {
        a(`Missing parameter name at ${r}`);
        continue;
      }
      t.push({ type: "NAME", index: r, value: o }), (r = c);
      continue;
    }
    if (i === "(") {
      let o = 1,
        c = "",
        l = r + 1,
        d = !1;
      if (n[l] === "?") {
        a(`Pattern cannot start with "?" at ${l}`);
        continue;
      }
      for (; l < n.length; ) {
        if (!Wg(n[l])) {
          a(`Invalid character '${n[l]}' at ${l}.`), (d = !0);
          break;
        }
        if (n[l] === "\\") {
          c += n[l++] + n[l++];
          continue;
        }
        if (n[l] === ")") {
          if ((o--, o === 0)) {
            l++;
            break;
          }
        } else if (n[l] === "(" && (o++, n[l + 1] !== "?")) {
          a(`Capturing groups are not allowed at ${l}`), (d = !0);
          break;
        }
        c += n[l++];
      }
      if (d) continue;
      if (o) {
        a(`Unbalanced pattern at ${r}`);
        continue;
      }
      if (!c) {
        a(`Missing pattern at ${r}`);
        continue;
      }
      t.push({ type: "REGEX", index: r, value: c }), (r = l);
      continue;
    }
    t.push({ type: "CHAR", index: r, value: n[r++] });
  }
  return t.push({ type: "END", index: r, value: "" }), t;
}
function xh(n, e = {}) {
  let t = Ch(n);
  e.delimiter ?? (e.delimiter = "/#?"), e.prefixes ?? (e.prefixes = "./");
  let r = `[^${Ue(e.delimiter)}]+?`,
    i = [],
    a = 0,
    o = 0,
    c = new Set(),
    l = (k) => {
      if (o < t.length && t[o].type === k) return t[o++].value;
    },
    d = () => l("OTHER_MODIFIER") ?? l("ASTERISK"),
    p = (k) => {
      let P = l(k);
      if (P !== void 0) return P;
      let { type: T, index: D } = t[o];
      throw new TypeError(`Unexpected ${T} at ${D}, expected ${k}`);
    },
    h = () => {
      let k = "",
        P;
      for (; (P = l("CHAR") ?? l("ESCAPED_CHAR")); ) k += P;
      return k;
    },
    w = (k) => k,
    b = e.encodePart || w,
    x = "",
    C = (k) => {
      x += k;
    },
    y = () => {
      x.length && (i.push(new Ci(3, "", "", b(x), "", 3)), (x = ""));
    },
    v = (k, P, T, D, N) => {
      let E = 3;
      switch (N) {
        case "?":
          E = 1;
          break;
        case "*":
          E = 0;
          break;
        case "+":
          E = 2;
          break;
      }
      if (!P && !T && E === 3) {
        C(k);
        return;
      }
      if ((y(), !P && !T)) {
        if (!k) return;
        i.push(new Ci(3, "", "", b(k), "", E));
        return;
      }
      let g;
      T ? (T === "*" ? (g = Du) : (g = T)) : (g = r);
      let I = 2;
      g === r ? ((I = 1), (g = "")) : g === Du && ((I = 0), (g = ""));
      let M;
      if ((P ? (M = P) : T && (M = a++), c.has(M)))
        throw new TypeError(`Duplicate name '${M}'.`);
      c.add(M), i.push(new Ci(I, M, b(k), g, b(D), E));
    };
  for (; o < t.length; ) {
    let k = l("CHAR"),
      P = l("NAME"),
      T = l("REGEX");
    if ((!P && !T && (T = l("ASTERISK")), P || T)) {
      let N = k ?? "";
      e.prefixes.indexOf(N) === -1 && (C(N), (N = "")), y();
      let E = d();
      v(N, P, T, "", E);
      continue;
    }
    let D = k ?? l("ESCAPED_CHAR");
    if (D) {
      C(D);
      continue;
    }
    if (l("OPEN")) {
      let N = h(),
        E = l("NAME"),
        g = l("REGEX");
      !E && !g && (g = l("ASTERISK"));
      let I = h();
      p("CLOSE");
      let M = d();
      v(N, E, g, I, M);
      continue;
    }
    y(), p("END");
  }
  return i;
}
function Ue(n) {
  return n.replace(/([.+*?^${}()[\]|/\\])/g, "\\$1");
}
function gl(n) {
  return n && n.ignoreCase ? "ui" : "u";
}
function Vg(n, e, t) {
  return Eh(xh(n, t), e, t);
}
function $r(n) {
  switch (n) {
    case 0:
      return "*";
    case 1:
      return "?";
    case 2:
      return "+";
    case 3:
      return "";
  }
}
function Eh(n, e, t = {}) {
  t.delimiter ?? (t.delimiter = "/#?"),
    t.prefixes ?? (t.prefixes = "./"),
    t.sensitive ?? (t.sensitive = !1),
    t.strict ?? (t.strict = !1),
    t.end ?? (t.end = !0),
    t.start ?? (t.start = !0),
    (t.endsWith = "");
  let r = t.start ? "^" : "";
  for (let c of n) {
    if (c.type === 3) {
      c.modifier === 3
        ? (r += Ue(c.value))
        : (r += `(?:${Ue(c.value)})${$r(c.modifier)}`);
      continue;
    }
    e && e.push(c.name);
    let l = `[^${Ue(t.delimiter)}]+?`,
      d = c.value;
    if (
      (c.type === 1 ? (d = l) : c.type === 0 && (d = Du),
      !c.prefix.length && !c.suffix.length)
    ) {
      c.modifier === 3 || c.modifier === 1
        ? (r += `(${d})${$r(c.modifier)}`)
        : (r += `((?:${d})${$r(c.modifier)})`);
      continue;
    }
    if (c.modifier === 3 || c.modifier === 1) {
      (r += `(?:${Ue(c.prefix)}(${d})${Ue(c.suffix)})`), (r += $r(c.modifier));
      continue;
    }
    (r += `(?:${Ue(c.prefix)}`),
      (r += `((?:${d})(?:`),
      (r += Ue(c.suffix)),
      (r += Ue(c.prefix)),
      (r += `(?:${d}))*)${Ue(c.suffix)})`),
      c.modifier === 0 && (r += "?");
  }
  let i = `[${Ue(t.endsWith)}]|$`,
    a = `[${Ue(t.delimiter)}]`;
  if (t.end)
    return (
      t.strict || (r += `${a}?`),
      t.endsWith.length ? (r += `(?=${i})`) : (r += "$"),
      new RegExp(r, gl(t))
    );
  t.strict || (r += `(?:${a}(?=${i}))?`);
  let o = !1;
  if (n.length) {
    let c = n[n.length - 1];
    c.type === 3 && c.modifier === 3 && (o = t.delimiter.indexOf(c) > -1);
  }
  return o || (r += `(?=${a}|${i})`), new RegExp(r, gl(t));
}
var Jt = { delimiter: "", prefixes: "", sensitive: !0, strict: !0 },
  Gg = { delimiter: ".", prefixes: "", sensitive: !0, strict: !0 },
  Xg = { delimiter: "/", prefixes: "/", sensitive: !0, strict: !0 };
function Jg(n, e) {
  return n.length
    ? n[0] === "/"
      ? !0
      : !e || n.length < 2
      ? !1
      : (n[0] == "\\" || n[0] == "{") && n[1] == "/"
    : !1;
}
function Sh(n, e) {
  return n.startsWith(e) ? n.substring(e.length, n.length) : n;
}
function Yg(n, e) {
  return n.endsWith(e) ? n.substr(0, n.length - e.length) : n;
}
function Ph(n) {
  return !n || n.length < 2
    ? !1
    : n[0] === "[" || ((n[0] === "\\" || n[0] === "{") && n[1] === "[");
}
var _h = ["ftp", "file", "http", "https", "ws", "wss"];
function kh(n) {
  if (!n) return !0;
  for (let e of _h) if (n.test(e)) return !0;
  return !1;
}
function Qg(n, e) {
  if (((n = Sh(n, "#")), e || n === "")) return n;
  let t = new URL("https://example.com");
  return (t.hash = n), t.hash ? t.hash.substring(1, t.hash.length) : "";
}
function Zg(n, e) {
  if (((n = Sh(n, "?")), e || n === "")) return n;
  let t = new URL("https://example.com");
  return (t.search = n), t.search ? t.search.substring(1, t.search.length) : "";
}
function ew(n, e) {
  return e || n === "" ? n : Ph(n) ? Rh(n) : Th(n);
}
function tw(n, e) {
  if (e || n === "") return n;
  let t = new URL("https://example.com");
  return (t.password = n), t.password;
}
function sw(n, e) {
  if (e || n === "") return n;
  let t = new URL("https://example.com");
  return (t.username = n), t.username;
}
function rw(n, e, t) {
  if (t || n === "") return n;
  if (e && !_h.includes(e)) return new URL(`${e}:${n}`).pathname;
  let r = n[0] == "/";
  return (
    (n = new URL(r ? n : "/-" + n, "https://example.com").pathname),
    r || (n = n.substring(2, n.length)),
    n
  );
}
function nw(n, e, t) {
  return Ih(e) === n && (n = ""), t || n === "" ? n : Dh(n);
}
function iw(n, e) {
  return (n = Yg(n, ":")), e || n === "" ? n : Fd(n);
}
function Ih(n) {
  switch (n) {
    case "ws":
    case "http":
      return "80";
    case "wws":
    case "https":
      return "443";
    case "ftp":
      return "21";
    default:
      return "";
  }
}
function Fd(n) {
  if (n === "") return n;
  if (/^[-+.A-Za-z0-9]*$/.test(n)) return n.toLowerCase();
  throw new TypeError(`Invalid protocol '${n}'.`);
}
function aw(n) {
  if (n === "") return n;
  let e = new URL("https://example.com");
  return (e.username = n), e.username;
}
function ow(n) {
  if (n === "") return n;
  let e = new URL("https://example.com");
  return (e.password = n), e.password;
}
function Th(n) {
  if (n === "") return n;
  if (/[\t\n\r #%/:<>?@[\]^\\|]/g.test(n))
    throw new TypeError(`Invalid hostname '${n}'`);
  let e = new URL("https://example.com");
  return (e.hostname = n), e.hostname;
}
function Rh(n) {
  if (n === "") return n;
  if (/[^0-9a-fA-F[\]:]/g.test(n))
    throw new TypeError(`Invalid IPv6 hostname '${n}'`);
  return n.toLowerCase();
}
function Dh(n) {
  if (n === "" || (/^[0-9]*$/.test(n) && parseInt(n) <= 65535)) return n;
  throw new TypeError(`Invalid port '${n}'.`);
}
function cw(n) {
  if (n === "") return n;
  let e = new URL("https://example.com");
  return (
    (e.pathname = n[0] !== "/" ? "/-" + n : n),
    n[0] !== "/" ? e.pathname.substring(2, e.pathname.length) : e.pathname
  );
}
function uw(n) {
  return n === "" ? n : new URL(`data:${n}`).pathname;
}
function dw(n) {
  if (n === "") return n;
  let e = new URL("https://example.com");
  return (e.search = n), e.search.substring(1, e.search.length);
}
function lw(n) {
  if (n === "") return n;
  let e = new URL("https://example.com");
  return (e.hash = n), e.hash.substring(1, e.hash.length);
}
var Jr,
  ke,
  ve,
  te,
  As,
  Yr,
  Fe,
  Qr,
  Zr,
  en,
  O,
  pe,
  Nh,
  Nu,
  pi,
  Co,
  qe,
  Ou,
  Oh,
  xo,
  jh,
  Mh,
  Eo,
  Nr,
  ks,
  Fh,
  Ah,
  $h,
  Bh,
  ot,
  Lh,
  Wl,
  hw =
    ((Wl = class {
      constructor(n) {
        u(this, O);
        u(this, Jr);
        u(this, ke, []);
        u(this, ve, {});
        u(this, te, 0);
        u(this, As, 1);
        u(this, Yr, 0);
        u(this, Fe, 0);
        u(this, Qr, 0);
        u(this, Zr, 0);
        u(this, en, !1);
        f(this, Jr, n);
      }
      get result() {
        return s(this, ve);
      }
      parse() {
        for (
          f(this, ke, Ch(s(this, Jr), !0));
          s(this, te) < s(this, ke).length;
          f(this, te, s(this, te) + s(this, As))
        ) {
          if ((f(this, As, 1), s(this, ke)[s(this, te)].type === "END")) {
            if (s(this, Fe) === 0) {
              m(this, O, Nu).call(this),
                m(this, O, ks).call(this)
                  ? m(this, O, pe).call(this, 9, 1)
                  : m(this, O, Nr).call(this)
                  ? m(this, O, pe).call(this, 8, 1)
                  : m(this, O, pe).call(this, 7, 0);
              continue;
            } else if (s(this, Fe) === 2) {
              m(this, O, pi).call(this, 5);
              continue;
            }
            m(this, O, pe).call(this, 10, 0);
            break;
          }
          if (s(this, Qr) > 0)
            if (m(this, O, Ah).call(this)) f(this, Qr, s(this, Qr) - 1);
            else continue;
          if (m(this, O, Fh).call(this)) {
            f(this, Qr, s(this, Qr) + 1);
            continue;
          }
          switch (s(this, Fe)) {
            case 0:
              m(this, O, Ou).call(this) && m(this, O, pi).call(this, 1);
              break;
            case 1:
              if (m(this, O, Ou).call(this)) {
                m(this, O, Lh).call(this);
                let n = 7,
                  e = 1;
                m(this, O, Oh).call(this)
                  ? ((n = 2), (e = 3))
                  : s(this, en) && (n = 2),
                  m(this, O, pe).call(this, n, e);
              }
              break;
            case 2:
              m(this, O, xo).call(this)
                ? m(this, O, pi).call(this, 3)
                : (m(this, O, Eo).call(this) ||
                    m(this, O, Nr).call(this) ||
                    m(this, O, ks).call(this)) &&
                  m(this, O, pi).call(this, 5);
              break;
            case 3:
              m(this, O, jh).call(this)
                ? m(this, O, pe).call(this, 4, 1)
                : m(this, O, xo).call(this) && m(this, O, pe).call(this, 5, 1);
              break;
            case 4:
              m(this, O, xo).call(this) && m(this, O, pe).call(this, 5, 1);
              break;
            case 5:
              m(this, O, $h).call(this)
                ? f(this, Zr, s(this, Zr) + 1)
                : m(this, O, Bh).call(this) && f(this, Zr, s(this, Zr) - 1),
                m(this, O, Mh).call(this) && !s(this, Zr)
                  ? m(this, O, pe).call(this, 6, 1)
                  : m(this, O, Eo).call(this)
                  ? m(this, O, pe).call(this, 7, 0)
                  : m(this, O, Nr).call(this)
                  ? m(this, O, pe).call(this, 8, 1)
                  : m(this, O, ks).call(this) &&
                    m(this, O, pe).call(this, 9, 1);
              break;
            case 6:
              m(this, O, Eo).call(this)
                ? m(this, O, pe).call(this, 7, 0)
                : m(this, O, Nr).call(this)
                ? m(this, O, pe).call(this, 8, 1)
                : m(this, O, ks).call(this) && m(this, O, pe).call(this, 9, 1);
              break;
            case 7:
              m(this, O, Nr).call(this)
                ? m(this, O, pe).call(this, 8, 1)
                : m(this, O, ks).call(this) && m(this, O, pe).call(this, 9, 1);
              break;
            case 8:
              m(this, O, ks).call(this) && m(this, O, pe).call(this, 9, 1);
              break;
          }
        }
        s(this, ve).hostname !== void 0 &&
          s(this, ve).port === void 0 &&
          (s(this, ve).port = "");
      }
    }),
    (Jr = new WeakMap()),
    (ke = new WeakMap()),
    (ve = new WeakMap()),
    (te = new WeakMap()),
    (As = new WeakMap()),
    (Yr = new WeakMap()),
    (Fe = new WeakMap()),
    (Qr = new WeakMap()),
    (Zr = new WeakMap()),
    (en = new WeakMap()),
    (O = new WeakSet()),
    (pe = function (n, e) {
      var t, r, i;
      switch (s(this, Fe)) {
        case 0:
          break;
        case 1:
          s(this, ve).protocol = m(this, O, ot).call(this);
          break;
        case 2:
          break;
        case 3:
          s(this, ve).username = m(this, O, ot).call(this);
          break;
        case 4:
          s(this, ve).password = m(this, O, ot).call(this);
          break;
        case 5:
          s(this, ve).hostname = m(this, O, ot).call(this);
          break;
        case 6:
          s(this, ve).port = m(this, O, ot).call(this);
          break;
        case 7:
          s(this, ve).pathname = m(this, O, ot).call(this);
          break;
        case 8:
          s(this, ve).search = m(this, O, ot).call(this);
          break;
        case 9:
          s(this, ve).hash = m(this, O, ot).call(this);
          break;
      }
      s(this, Fe) !== 0 &&
        n !== 10 &&
        ([1, 2, 3, 4].includes(s(this, Fe)) &&
          [6, 7, 8, 9].includes(n) &&
          ((t = s(this, ve)).hostname ?? (t.hostname = "")),
        [1, 2, 3, 4, 5, 6].includes(s(this, Fe)) &&
          [8, 9].includes(n) &&
          ((r = s(this, ve)).pathname ?? (r.pathname = s(this, en) ? "/" : "")),
        [1, 2, 3, 4, 5, 6, 7].includes(s(this, Fe)) &&
          n === 9 &&
          ((i = s(this, ve)).search ?? (i.search = ""))),
        m(this, O, Nh).call(this, n, e);
    }),
    (Nh = function (n, e) {
      f(this, Fe, n),
        f(this, Yr, s(this, te) + e),
        f(this, te, s(this, te) + e),
        f(this, As, 0);
    }),
    (Nu = function () {
      f(this, te, s(this, Yr)), f(this, As, 0);
    }),
    (pi = function (n) {
      m(this, O, Nu).call(this), f(this, Fe, n);
    }),
    (Co = function (n) {
      return (
        n < 0 && (n = s(this, ke).length - n),
        n < s(this, ke).length
          ? s(this, ke)[n]
          : s(this, ke)[s(this, ke).length - 1]
      );
    }),
    (qe = function (n, e) {
      let t = m(this, O, Co).call(this, n);
      return (
        t.value === e &&
        (t.type === "CHAR" ||
          t.type === "ESCAPED_CHAR" ||
          t.type === "INVALID_CHAR")
      );
    }),
    (Ou = function () {
      return m(this, O, qe).call(this, s(this, te), ":");
    }),
    (Oh = function () {
      return (
        m(this, O, qe).call(this, s(this, te) + 1, "/") &&
        m(this, O, qe).call(this, s(this, te) + 2, "/")
      );
    }),
    (xo = function () {
      return m(this, O, qe).call(this, s(this, te), "@");
    }),
    (jh = function () {
      return m(this, O, qe).call(this, s(this, te), ":");
    }),
    (Mh = function () {
      return m(this, O, qe).call(this, s(this, te), ":");
    }),
    (Eo = function () {
      return m(this, O, qe).call(this, s(this, te), "/");
    }),
    (Nr = function () {
      if (m(this, O, qe).call(this, s(this, te), "?")) return !0;
      if (s(this, ke)[s(this, te)].value !== "?") return !1;
      let n = m(this, O, Co).call(this, s(this, te) - 1);
      return (
        n.type !== "NAME" &&
        n.type !== "REGEX" &&
        n.type !== "CLOSE" &&
        n.type !== "ASTERISK"
      );
    }),
    (ks = function () {
      return m(this, O, qe).call(this, s(this, te), "#");
    }),
    (Fh = function () {
      return s(this, ke)[s(this, te)].type == "OPEN";
    }),
    (Ah = function () {
      return s(this, ke)[s(this, te)].type == "CLOSE";
    }),
    ($h = function () {
      return m(this, O, qe).call(this, s(this, te), "[");
    }),
    (Bh = function () {
      return m(this, O, qe).call(this, s(this, te), "]");
    }),
    (ot = function () {
      let n = s(this, ke)[s(this, te)],
        e = m(this, O, Co).call(this, s(this, Yr)).index;
      return s(this, Jr).substring(e, n.index);
    }),
    (Lh = function () {
      let n = {};
      Object.assign(n, Jt), (n.encodePart = Fd);
      let e = Vg(m(this, O, ot).call(this), void 0, n);
      f(this, en, kh(e));
    }),
    Wl),
  pu = [
    "protocol",
    "username",
    "password",
    "hostname",
    "port",
    "pathname",
    "search",
    "hash",
  ],
  Xt = "*";
function wl(n, e) {
  if (typeof n != "string")
    throw new TypeError("parameter 1 is not of type 'string'.");
  let t = new URL(n, e);
  return {
    protocol: t.protocol.substring(0, t.protocol.length - 1),
    username: t.username,
    password: t.password,
    hostname: t.hostname,
    port: t.port,
    pathname: t.pathname,
    search: t.search !== "" ? t.search.substring(1, t.search.length) : void 0,
    hash: t.hash !== "" ? t.hash.substring(1, t.hash.length) : void 0,
  };
}
function Rt(n, e) {
  return e ? fi(n) : n;
}
function ni(n, e, t) {
  let r;
  if (typeof e.baseURL == "string")
    try {
      (r = new URL(e.baseURL)),
        e.protocol === void 0 &&
          (n.protocol = Rt(r.protocol.substring(0, r.protocol.length - 1), t)),
        !t &&
          e.protocol === void 0 &&
          e.hostname === void 0 &&
          e.port === void 0 &&
          e.username === void 0 &&
          (n.username = Rt(r.username, t)),
        !t &&
          e.protocol === void 0 &&
          e.hostname === void 0 &&
          e.port === void 0 &&
          e.username === void 0 &&
          e.password === void 0 &&
          (n.password = Rt(r.password, t)),
        e.protocol === void 0 &&
          e.hostname === void 0 &&
          (n.hostname = Rt(r.hostname, t)),
        e.protocol === void 0 &&
          e.hostname === void 0 &&
          e.port === void 0 &&
          (n.port = Rt(r.port, t)),
        e.protocol === void 0 &&
          e.hostname === void 0 &&
          e.port === void 0 &&
          e.pathname === void 0 &&
          (n.pathname = Rt(r.pathname, t)),
        e.protocol === void 0 &&
          e.hostname === void 0 &&
          e.port === void 0 &&
          e.pathname === void 0 &&
          e.search === void 0 &&
          (n.search = Rt(r.search.substring(1, r.search.length), t)),
        e.protocol === void 0 &&
          e.hostname === void 0 &&
          e.port === void 0 &&
          e.pathname === void 0 &&
          e.search === void 0 &&
          e.hash === void 0 &&
          (n.hash = Rt(r.hash.substring(1, r.hash.length), t));
    } catch {
      throw new TypeError(`invalid baseURL '${e.baseURL}'.`);
    }
  if (
    (typeof e.protocol == "string" && (n.protocol = iw(e.protocol, t)),
    typeof e.username == "string" && (n.username = sw(e.username, t)),
    typeof e.password == "string" && (n.password = tw(e.password, t)),
    typeof e.hostname == "string" && (n.hostname = ew(e.hostname, t)),
    typeof e.port == "string" && (n.port = nw(e.port, n.protocol, t)),
    typeof e.pathname == "string")
  ) {
    if (((n.pathname = e.pathname), r && !Jg(n.pathname, t))) {
      let i = r.pathname.lastIndexOf("/");
      i >= 0 &&
        (n.pathname = Rt(r.pathname.substring(0, i + 1), t) + n.pathname);
    }
    n.pathname = rw(n.pathname, n.protocol, t);
  }
  return (
    typeof e.search == "string" && (n.search = Zg(e.search, t)),
    typeof e.hash == "string" && (n.hash = Qg(e.hash, t)),
    n
  );
}
function fi(n) {
  return n.replace(/([+*?:{}()\\])/g, "\\$1");
}
function pw(n) {
  return n.replace(/([.+*?^${}()[\]|/\\])/g, "\\$1");
}
function fw(n, e) {
  e.delimiter ?? (e.delimiter = "/#?"),
    e.prefixes ?? (e.prefixes = "./"),
    e.sensitive ?? (e.sensitive = !1),
    e.strict ?? (e.strict = !1),
    e.end ?? (e.end = !0),
    e.start ?? (e.start = !0),
    (e.endsWith = "");
  let t = ".*",
    r = `[^${pw(e.delimiter)}]+?`,
    i = /[$_\u200C\u200D\p{ID_Continue}]/u,
    a = "";
  for (let o = 0; o < n.length; ++o) {
    let c = n[o];
    if (c.type === 3) {
      if (c.modifier === 3) {
        a += fi(c.value);
        continue;
      }
      a += `{${fi(c.value)}}${$r(c.modifier)}`;
      continue;
    }
    let l = c.hasCustomName(),
      d =
        !!c.suffix.length ||
        (!!c.prefix.length &&
          (c.prefix.length !== 1 || !e.prefixes.includes(c.prefix))),
      p = o > 0 ? n[o - 1] : null,
      h = o < n.length - 1 ? n[o + 1] : null;
    if (
      !d &&
      l &&
      c.type === 1 &&
      c.modifier === 3 &&
      h &&
      !h.prefix.length &&
      !h.suffix.length
    )
      if (h.type === 3) {
        let w = h.value.length > 0 ? h.value[0] : "";
        d = i.test(w);
      } else d = !h.hasCustomName();
    if (!d && !c.prefix.length && p && p.type === 3) {
      let w = p.value[p.value.length - 1];
      d = e.prefixes.includes(w);
    }
    d && (a += "{"),
      (a += fi(c.prefix)),
      l && (a += `:${c.name}`),
      c.type === 2
        ? (a += `(${c.value})`)
        : c.type === 1
        ? l || (a += `(${r})`)
        : c.type === 0 &&
          (!l &&
          (!p || p.type === 3 || p.modifier !== 3 || d || c.prefix !== "")
            ? (a += "*")
            : (a += `(${t})`)),
      c.type === 1 &&
        l &&
        c.suffix.length &&
        i.test(c.suffix[0]) &&
        (a += "\\"),
      (a += fi(c.suffix)),
      d && (a += "}"),
      c.modifier !== 3 && (a += $r(c.modifier));
  }
  return a;
}
var lt,
  $s,
  tn,
  be,
  Ze,
  sn,
  Vl,
  mw =
    ((Vl = class {
      constructor(n = {}, e, t) {
        u(this, lt);
        u(this, $s, {});
        u(this, tn, {});
        u(this, be, {});
        u(this, Ze, {});
        u(this, sn, !1);
        try {
          let r;
          if (
            (typeof e == "string" ? (r = e) : (t = e), typeof n == "string")
          ) {
            let c = new hw(n);
            if (
              (c.parse(),
              (n = c.result),
              r === void 0 && typeof n.protocol != "string")
            )
              throw new TypeError(
                "A base URL must be provided for a relative constructor string."
              );
            n.baseURL = r;
          } else {
            if (!n || typeof n != "object")
              throw new TypeError(
                "parameter 1 is not of type 'string' and cannot convert to dictionary."
              );
            if (r) throw new TypeError("parameter 1 is not of type 'string'.");
          }
          typeof t > "u" && (t = { ignoreCase: !1 });
          let i = { ignoreCase: t.ignoreCase === !0 };
          f(
            this,
            lt,
            ni(
              {
                pathname: Xt,
                protocol: Xt,
                username: Xt,
                password: Xt,
                hostname: Xt,
                port: Xt,
                search: Xt,
                hash: Xt,
              },
              n,
              !0
            )
          ),
            Ih(s(this, lt).protocol) === s(this, lt).port &&
              (s(this, lt).port = "");
          let o;
          for (o of pu) {
            if (!(o in s(this, lt))) continue;
            let c = {},
              l = s(this, lt)[o];
            switch (((s(this, tn)[o] = []), o)) {
              case "protocol":
                Object.assign(c, Jt), (c.encodePart = Fd);
                break;
              case "username":
                Object.assign(c, Jt), (c.encodePart = aw);
                break;
              case "password":
                Object.assign(c, Jt), (c.encodePart = ow);
                break;
              case "hostname":
                Object.assign(c, Gg),
                  Ph(l) ? (c.encodePart = Rh) : (c.encodePart = Th);
                break;
              case "port":
                Object.assign(c, Jt), (c.encodePart = Dh);
                break;
              case "pathname":
                kh(s(this, $s).protocol)
                  ? (Object.assign(c, Xg, i), (c.encodePart = cw))
                  : (Object.assign(c, Jt, i), (c.encodePart = uw));
                break;
              case "search":
                Object.assign(c, Jt, i), (c.encodePart = dw);
                break;
              case "hash":
                Object.assign(c, Jt, i), (c.encodePart = lw);
                break;
            }
            try {
              (s(this, Ze)[o] = xh(l, c)),
                (s(this, $s)[o] = Eh(s(this, Ze)[o], s(this, tn)[o], c)),
                (s(this, be)[o] = fw(s(this, Ze)[o], c)),
                f(
                  this,
                  sn,
                  s(this, sn) || s(this, Ze)[o].some((d) => d.type === 2)
                );
            } catch {
              throw new TypeError(`invalid ${o} pattern '${s(this, lt)[o]}'.`);
            }
          }
        } catch (r) {
          throw new TypeError(`Failed to construct 'URLPattern': ${r.message}`);
        }
      }
      test(n = {}, e) {
        let t = {
          pathname: "",
          protocol: "",
          username: "",
          password: "",
          hostname: "",
          port: "",
          search: "",
          hash: "",
        };
        if (typeof n != "string" && e)
          throw new TypeError("parameter 1 is not of type 'string'.");
        if (typeof n > "u") return !1;
        try {
          typeof n == "object" ? (t = ni(t, n, !1)) : (t = ni(t, wl(n, e), !1));
        } catch {
          return !1;
        }
        let r;
        for (r of pu) if (!s(this, $s)[r].exec(t[r])) return !1;
        return !0;
      }
      exec(n = {}, e) {
        let t = {
          pathname: "",
          protocol: "",
          username: "",
          password: "",
          hostname: "",
          port: "",
          search: "",
          hash: "",
        };
        if (typeof n != "string" && e)
          throw new TypeError("parameter 1 is not of type 'string'.");
        if (typeof n > "u") return;
        try {
          typeof n == "object" ? (t = ni(t, n, !1)) : (t = ni(t, wl(n, e), !1));
        } catch {
          return null;
        }
        let r = {};
        e ? (r.inputs = [n, e]) : (r.inputs = [n]);
        let i;
        for (i of pu) {
          let a = s(this, $s)[i].exec(t[i]);
          if (!a) return null;
          let o = {};
          for (let [c, l] of s(this, tn)[i].entries())
            if (typeof l == "string" || typeof l == "number") {
              let d = a[c + 1];
              o[l] = d;
            }
          r[i] = { input: t[i] ?? "", groups: o };
        }
        return r;
      }
      static compareComponent(n, e, t) {
        let r = (c, l) => {
            for (let d of ["type", "modifier", "prefix", "value", "suffix"]) {
              if (c[d] < l[d]) return -1;
              if (c[d] !== l[d]) return 1;
            }
            return 0;
          },
          i = new Ci(3, "", "", "", "", 3),
          a = new Ci(0, "", "", "", "", 3),
          o = (c, l) => {
            let d = 0;
            for (; d < Math.min(c.length, l.length); ++d) {
              let p = r(c[d], l[d]);
              if (p) return p;
            }
            return c.length === l.length ? 0 : r(c[d] ?? i, l[d] ?? i);
          };
        return !s(e, be)[n] && !s(t, be)[n]
          ? 0
          : s(e, be)[n] && !s(t, be)[n]
          ? o(s(e, Ze)[n], [a])
          : !s(e, be)[n] && s(t, be)[n]
          ? o([a], s(t, Ze)[n])
          : o(s(e, Ze)[n], s(t, Ze)[n]);
      }
      get protocol() {
        return s(this, be).protocol;
      }
      get username() {
        return s(this, be).username;
      }
      get password() {
        return s(this, be).password;
      }
      get hostname() {
        return s(this, be).hostname;
      }
      get port() {
        return s(this, be).port;
      }
      get pathname() {
        return s(this, be).pathname;
      }
      get search() {
        return s(this, be).search;
      }
      get hash() {
        return s(this, be).hash;
      }
      get hasRegExpGroups() {
        return s(this, sn);
      }
    }),
    (lt = new WeakMap()),
    ($s = new WeakMap()),
    (tn = new WeakMap()),
    (be = new WeakMap()),
    (Ze = new WeakMap()),
    (sn = new WeakMap()),
    Vl);
const { URLPattern: Uh } = Hg;
var gw = { URLPattern: Uh };
globalThis.URLPattern || (globalThis.URLPattern = Uh);
Object.defineProperty(Yn, "__esModule", { value: !0 });
Yn.URLPattern = void 0;
const ww = gw;
let qh = ww.URLPattern;
Yn.URLPattern = qh;
"URLPattern" in globalThis && (Yn.URLPattern = qh = globalThis.URLPattern);
Object.defineProperty(eo, "__esModule", { value: !0 });
eo.NetworkProcessor = void 0;
const fe = Z,
  yw = Yn;
var jt, ss, Pt, Mu, mi;
const He = class He {
  constructor(e, t) {
    u(this, Pt);
    u(this, jt);
    u(this, ss);
    f(this, jt, e), f(this, ss, t);
  }
  async addIntercept(e) {
    s(this, jt).verifyTopLevelContextsList(e.contexts);
    const t = e.urlPatterns ?? [],
      r = He.parseUrlPatterns(t),
      i = s(this, ss).addIntercept({
        urlPatterns: r,
        phases: e.phases,
        contexts: e.contexts,
      });
    return (
      await Promise.all(
        s(this, jt)
          .getAllContexts()
          .map((a) => a.cdpTarget.toggleFetchIfNeeded())
      ),
      { intercept: i }
    );
  }
  async continueRequest(e) {
    if (
      (e.url !== void 0 && He.parseUrlString(e.url),
      e.method !== void 0 && !He.isMethodValid(e.method))
    )
      throw new fe.InvalidArgumentException(`Method '${e.method}' is invalid.`);
    e.headers && He.validateHeaders(e.headers);
    const t = m(this, Pt, mi).call(this, e.request, ["beforeRequestSent"]);
    try {
      await t.continueRequest(e);
    } catch (r) {
      throw He.wrapInterceptionError(r);
    }
    return {};
  }
  async continueResponse(e) {
    e.headers && He.validateHeaders(e.headers);
    const t = m(this, Pt, mi).call(this, e.request, [
      "authRequired",
      "responseStarted",
    ]);
    try {
      await t.continueResponse(e);
    } catch (r) {
      throw He.wrapInterceptionError(r);
    }
    return {};
  }
  async continueWithAuth(e) {
    const t = e.request;
    return (
      await m(this, Pt, mi).call(this, t, ["authRequired"]).continueWithAuth(e),
      {}
    );
  }
  async failRequest({ request: e }) {
    const t = m(this, Pt, Mu).call(this, e);
    if (t.interceptPhase === "authRequired")
      throw new fe.InvalidArgumentException(
        `Request '${e}' in 'authRequired' phase cannot be failed`
      );
    if (!t.interceptPhase)
      throw new fe.NoSuchRequestException(
        `No blocked request found for network id '${e}'`
      );
    return await t.failRequest("Failed"), {};
  }
  async provideResponse(e) {
    e.headers && He.validateHeaders(e.headers);
    const t = m(this, Pt, mi).call(this, e.request, [
      "beforeRequestSent",
      "responseStarted",
      "authRequired",
    ]);
    try {
      await t.provideResponse(e);
    } catch (r) {
      throw He.wrapInterceptionError(r);
    }
    return {};
  }
  async removeIntercept(e) {
    return (
      s(this, ss).removeIntercept(e.intercept),
      await Promise.all(
        s(this, jt)
          .getAllContexts()
          .map((t) => t.cdpTarget.toggleFetchIfNeeded())
      ),
      {}
    );
  }
  async setCacheBehavior(e) {
    const t = s(this, jt).verifyTopLevelContextsList(e.contexts);
    if (t.size === 0)
      return (
        (s(this, ss).defaultCacheBehavior = e.cacheBehavior),
        await Promise.all(
          s(this, jt)
            .getAllContexts()
            .map((i) => i.cdpTarget.toggleSetCacheDisabled())
        ),
        {}
      );
    const r = e.cacheBehavior === "bypass";
    return (
      await Promise.all(
        [...t.values()].map((i) => i.cdpTarget.toggleSetCacheDisabled(r))
      ),
      {}
    );
  }
  static validateHeaders(e) {
    for (const t of e) {
      let r;
      if (
        (t.value.type === "string"
          ? (r = t.value.value)
          : (r = atob(t.value.value)),
        r !== r.trim() ||
          r.includes(`
`) ||
          r.includes("\0"))
      )
        throw new fe.InvalidArgumentException(
          `Header value '${r}' is not acceptable value`
        );
    }
  }
  static isMethodValid(e) {
    return /^[!#$%&'*+\-.^_`|~a-zA-Z\d]+$/.test(e);
  }
  static parseUrlString(e) {
    try {
      return new URL(e);
    } catch (t) {
      throw new fe.InvalidArgumentException(`Invalid URL '${e}': ${t}`);
    }
  }
  static parseUrlPatterns(e) {
    return e.map((t) => {
      var r, i, a;
      switch (t.type) {
        case "string":
          return He.parseUrlString(t.pattern), t;
        case "pattern":
          if (
            t.protocol === void 0 &&
            t.hostname === void 0 &&
            t.port === void 0 &&
            t.pathname === void 0 &&
            t.search === void 0
          )
            return t;
          if (
            t.protocol &&
            ((t.protocol = ii(t.protocol)), !t.protocol.match(/^[a-zA-Z+-.]+$/))
          )
            throw new fe.InvalidArgumentException("Forbidden characters");
          if (
            (t.hostname && (t.hostname = ii(t.hostname)),
            t.port && (t.port = ii(t.port)),
            t.pathname)
          ) {
            if (
              ((t.pathname = ii(t.pathname)),
              t.pathname[0] !== "/" && (t.pathname = `/${t.pathname}`),
              t.pathname.includes("#") || t.pathname.includes("?"))
            )
              throw new fe.InvalidArgumentException("Forbidden characters");
          } else t.pathname === "" && (t.pathname = "/");
          if (
            t.search &&
            ((t.search = ii(t.search)),
            t.search[0] !== "?" && (t.search = `?${t.search}`),
            t.search.includes("#"))
          )
            throw new fe.InvalidArgumentException("Forbidden characters");
          if (t.protocol === "")
            throw new fe.InvalidArgumentException(
              "URL pattern must specify a protocol"
            );
          if (t.hostname === "")
            throw new fe.InvalidArgumentException(
              "URL pattern must specify a hostname"
            );
          if ((((r = t.hostname) == null ? void 0 : r.length) ?? 0) > 0) {
            if ((i = t.protocol) != null && i.match(/^file/i))
              throw new fe.InvalidArgumentException(
                "URL pattern protocol cannot be 'file'"
              );
            if ((a = t.hostname) != null && a.includes(":"))
              throw new fe.InvalidArgumentException(
                "URL pattern hostname must not contain a colon"
              );
          }
          if (t.port === "")
            throw new fe.InvalidArgumentException(
              "URL pattern must specify a port"
            );
          try {
            new yw.URLPattern(t);
          } catch (o) {
            throw new fe.InvalidArgumentException(`${o}`);
          }
          return t;
      }
    });
  }
  static wrapInterceptionError(e) {
    return e != null && e.message.includes("Invalid header")
      ? new fe.InvalidArgumentException("Invalid header")
      : e;
  }
};
(jt = new WeakMap()),
  (ss = new WeakMap()),
  (Pt = new WeakSet()),
  (Mu = function (e) {
    const t = s(this, ss).getRequestById(e);
    if (!t)
      throw new fe.NoSuchRequestException(
        `Network request with ID '${e}' doesn't exist`
      );
    return t;
  }),
  (mi = function (e, t) {
    const r = m(this, Pt, Mu).call(this, e);
    if (!r.interceptPhase)
      throw new fe.NoSuchRequestException(
        `No blocked request found for network id '${e}'`
      );
    if (r.interceptPhase && !t.includes(r.interceptPhase))
      throw new fe.InvalidArgumentException(
        `Blocked request for network id '${e}' is in '${r.interceptPhase}' phase`
      );
    return r;
  });
let ju = He;
eo.NetworkProcessor = ju;
function ii(n) {
  const e = new Set(["(", ")", "*", "{", "}"]);
  let t = "",
    r = !1;
  for (const i of n) {
    if (!r) {
      if (e.has(i))
        throw new fe.InvalidArgumentException("Forbidden characters");
      if (i === "\\") {
        r = !0;
        continue;
      }
    }
    (t += i), (r = !1);
  }
  return t;
}
var Bc = {};
Object.defineProperty(Bc, "__esModule", { value: !0 });
Bc.PermissionsProcessor = void 0;
const vw = Z;
var Ni;
class bw {
  constructor(e) {
    u(this, Ni);
    f(this, Ni, e);
  }
  async setPermissions(e) {
    try {
      const t = e["goog:userContext"] || e.userContext;
      await s(this, Ni).sendCommand("Browser.setPermission", {
        origin: e.origin,
        browserContextId: t && t !== "default" ? t : void 0,
        permission: { name: e.descriptor.name },
        setting: e.state,
      });
    } catch (t) {
      if (t.message === "Permission can't be granted to opaque origins.")
        return {};
      throw new vw.InvalidArgumentException(t.message);
    }
    return {};
  }
}
Ni = new WeakMap();
Bc.PermissionsProcessor = bw;
var Lc = {},
  Uc = {},
  xr = {};
const Cw = {},
  xw = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Cw },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  Ew = Yl(xw);
Object.defineProperty(xr, "__esModule", { value: !0 });
xr.uuidv4 = Sw;
function ai(n) {
  return n.reduce((e, t) => e + t.toString(16).padStart(2, "0"), "");
}
function Sw() {
  if ("crypto" in globalThis && "randomUUID" in globalThis.crypto)
    return globalThis.crypto.randomUUID();
  const n = new Uint8Array(16);
  return (
    "crypto" in globalThis && "getRandomValues" in globalThis.crypto
      ? globalThis.crypto.getRandomValues(n)
      : Ew.webcrypto.getRandomValues(n),
    (n[6] = (n[6] & 15) | 64),
    (n[8] = (n[8] & 63) | 128),
    [
      ai(n.subarray(0, 4)),
      ai(n.subarray(4, 6)),
      ai(n.subarray(6, 8)),
      ai(n.subarray(8, 10)),
      ai(n.subarray(10, 16)),
    ].join("-")
  );
}
var to = {};
Object.defineProperty(to, "__esModule", { value: !0 });
to.ChannelProxy = void 0;
const Pw = Z,
  yl = je,
  _w = xr;
var Bs, rn, nn, Vt, Au, Hh, Kh, vr, $u, zh;
const Br = class Br {
  constructor(e, t) {
    u(this, vr);
    u(this, Bs);
    u(this, rn, (0, _w.uuidv4)());
    u(this, nn);
    f(this, Bs, e), f(this, nn, t);
  }
  async init(e, t) {
    var a, o;
    const r = await m((a = Br), Vt, Hh).call(a, e),
      i = await m((o = Br), Vt, Kh).call(o, e, r);
    return m(this, vr, $u).call(this, e, r, t), i;
  }
  async startListenerFromWindow(e, t) {
    var r;
    try {
      const i = await m(this, vr, zh).call(this, e);
      m(this, vr, $u).call(this, e, i, t);
    } catch (i) {
      (r = s(this, nn)) == null || r.call(this, yl.LogType.debugError, i);
    }
  }
  getEvalInWindowStr() {
    var r;
    const e = String((i, a) => {
        const o = window;
        return (
          o[i] === void 0 ? (o[i] = a) : (o[i](a), delete o[i]), a.sendMessage
        );
      }),
      t = m((r = Br), Vt, Au).call(r);
    return `(${e})('${s(this, rn)}',${t})`;
  }
};
(Bs = new WeakMap()),
  (rn = new WeakMap()),
  (nn = new WeakMap()),
  (Vt = new WeakSet()),
  (Au = function () {
    return `(${String(() => {
      const t = [];
      let r = null;
      return {
        async getMessage() {
          return (
            await (t.length > 0
              ? Promise.resolve()
              : new Promise((a) => {
                  r = a;
                })),
            t.shift()
          );
        },
        sendMessage(i) {
          t.push(i), r !== null && (r(), (r = null));
        },
      };
    })})()`;
  }),
  (Hh = async function (e) {
    const t = await e.cdpClient.sendCommand("Runtime.evaluate", {
      expression: m(this, Vt, Au).call(this),
      contextId: e.executionContextId,
      serializationOptions: { serialization: "idOnly" },
    });
    if (t.exceptionDetails || t.result.objectId === void 0)
      throw new Error("Cannot create channel");
    return t.result.objectId;
  }),
  (Kh = async function (e, t) {
    return (
      await e.cdpClient.sendCommand("Runtime.callFunctionOn", {
        functionDeclaration: String((i) => i.sendMessage),
        arguments: [{ objectId: t }],
        executionContextId: e.executionContextId,
        serializationOptions: { serialization: "idOnly" },
      })
    ).result.objectId;
  }),
  (vr = new WeakSet()),
  ($u = async function (e, t, r) {
    var i, a;
    for (;;)
      try {
        const o = await e.cdpClient.sendCommand("Runtime.callFunctionOn", {
          functionDeclaration: String(async (c) => await c.getMessage()),
          arguments: [{ objectId: t }],
          awaitPromise: !0,
          executionContextId: e.executionContextId,
          serializationOptions: {
            serialization: "deep",
            maxDepth:
              ((i = s(this, Bs).serializationOptions) == null
                ? void 0
                : i.maxObjectDepth) ?? void 0,
          },
        });
        if (o.exceptionDetails)
          throw new Error("Runtime.callFunctionOn in ChannelProxy", {
            cause: o.exceptionDetails,
          });
        for (const c of e.associatedBrowsingContexts)
          r.registerEvent(
            {
              type: "event",
              method: Pw.ChromiumBidi.Script.EventNames.Message,
              params: {
                channel: s(this, Bs).channel,
                data: e.cdpToBidiValue(o, s(this, Bs).ownership ?? "none"),
                source: e.source,
              },
            },
            c.id
          );
      } catch (o) {
        (a = s(this, nn)) == null || a.call(this, yl.LogType.debugError, o);
        break;
      }
  }),
  (zh = async function (e) {
    const t = await e.cdpClient.sendCommand("Runtime.callFunctionOn", {
      functionDeclaration: String((r) => {
        const i = window;
        if (i[r] === void 0) return new Promise((o) => (i[r] = o));
        const a = i[r];
        return delete i[r], a;
      }),
      arguments: [{ value: s(this, rn) }],
      executionContextId: e.executionContextId,
      awaitPromise: !0,
      serializationOptions: { serialization: "idOnly" },
    });
    if (t.exceptionDetails !== void 0 || t.result.objectId === void 0)
      throw new Error(`ChannelHandle not found in window["${s(this, rn)}"]`);
    return t.result.objectId;
  }),
  u(Br, Vt);
let Fu = Br;
to.ChannelProxy = Fu;
Object.defineProperty(Uc, "__esModule", { value: !0 });
Uc.PreloadScript = void 0;
const kw = xr,
  Iw = to;
var Zo, Ls, Oi, an, ji, Mi, Fi, ec, Wh;
class Tw {
  constructor(e, t) {
    u(this, ec);
    u(this, Zo, (0, kw.uuidv4)());
    u(this, Ls, []);
    u(this, Oi);
    u(this, an, new Set());
    u(this, ji);
    u(this, Mi);
    u(this, Fi);
    var r;
    f(
      this,
      ji,
      ((r = e.arguments) == null
        ? void 0
        : r.map((i) => new Iw.ChannelProxy(i.value, t))) ?? []
    ),
      f(this, Oi, e.functionDeclaration),
      f(this, Mi, e.sandbox),
      f(this, Fi, e.contexts);
  }
  get id() {
    return s(this, Zo);
  }
  get targetIds() {
    return s(this, an);
  }
  get channels() {
    return s(this, ji);
  }
  get contexts() {
    return s(this, Fi);
  }
  async initInTargets(e, t) {
    await Promise.all(Array.from(e).map((r) => this.initInTarget(r, t)));
  }
  async initInTarget(e, t) {
    const r = await e.cdpClient.sendCommand(
      "Page.addScriptToEvaluateOnNewDocument",
      {
        source: m(this, ec, Wh).call(this),
        worldName: s(this, Mi),
        runImmediately: t,
      }
    );
    s(this, Ls).push({ target: e, preloadScriptId: r.identifier }),
      s(this, an).add(e.id);
  }
  async remove() {
    await Promise.all([
      s(this, Ls).map(async (e) => {
        const t = e.target,
          r = e.preloadScriptId;
        return await t.cdpClient.sendCommand(
          "Page.removeScriptToEvaluateOnNewDocument",
          { identifier: r }
        );
      }),
    ]);
  }
  dispose(e) {
    f(
      this,
      Ls,
      s(this, Ls).filter((t) => {
        var r;
        return ((r = t.target) == null ? void 0 : r.id) !== e;
      })
    ),
      s(this, an).delete(e);
  }
}
(Zo = new WeakMap()),
  (Ls = new WeakMap()),
  (Oi = new WeakMap()),
  (an = new WeakMap()),
  (ji = new WeakMap()),
  (Mi = new WeakMap()),
  (Fi = new WeakMap()),
  (ec = new WeakSet()),
  (Wh = function () {
    const e = `[${this.channels
      .map((t) => t.getEvalInWindowStr())
      .join(", ")}]`;
    return `(()=>{(${s(this, Oi)})(...${e})})()`;
  });
Uc.PreloadScript = Tw;
Object.defineProperty(Lc, "__esModule", { value: !0 });
Lc.ScriptProcessor = void 0;
const fu = Z,
  Rw = Uc;
var on, ht, Us, qs, Ai, Cs, Vh, So;
class Dw {
  constructor(e, t, r, i, a) {
    u(this, Cs);
    u(this, on);
    u(this, ht);
    u(this, Us);
    u(this, qs);
    u(this, Ai);
    f(this, ht, t),
      f(this, Us, r),
      f(this, qs, i),
      f(this, Ai, a),
      f(this, on, e),
      s(this, on).addSubscribeHook(
        fu.ChromiumBidi.Script.EventNames.RealmCreated,
        m(this, Cs, Vh).bind(this)
      );
  }
  async addPreloadScript(e) {
    const t = s(this, ht).verifyTopLevelContextsList(e.contexts),
      r = new Rw.PreloadScript(e, s(this, Ai));
    s(this, qs).add(r);
    const i =
      t.size === 0
        ? new Set(
            s(this, ht)
              .getTopLevelContexts()
              .map((a) => a.cdpTarget)
          )
        : new Set([...t.values()].map((a) => a.cdpTarget));
    return await r.initInTargets(i, !1), { script: r.id };
  }
  async removePreloadScript(e) {
    const { script: t } = e,
      r = s(this, qs).find({ id: t });
    if (r.length === 0)
      throw new fu.NoSuchScriptException(`No preload script with id '${t}'`);
    return (
      await Promise.all(r.map((i) => i.remove())),
      s(this, qs).remove({ id: t }),
      {}
    );
  }
  async callFunction(e) {
    return await (
      await m(this, Cs, So).call(this, e.target)
    ).callFunction(
      e.functionDeclaration,
      e.awaitPromise,
      e.this,
      e.arguments,
      e.resultOwnership,
      e.serializationOptions,
      e.userActivation
    );
  }
  async evaluate(e) {
    return await (
      await m(this, Cs, So).call(this, e.target)
    ).evaluate(
      e.expression,
      e.awaitPromise,
      e.resultOwnership,
      e.serializationOptions,
      e.userActivation
    );
  }
  async disown(e) {
    const t = await m(this, Cs, So).call(this, e.target);
    return await Promise.all(e.handles.map(async (r) => await t.disown(r))), {};
  }
  getRealms(e) {
    return (
      e.context !== void 0 && s(this, ht).getContext(e.context),
      {
        realms: s(this, Us)
          .findRealms({ browsingContextId: e.context, type: e.type })
          .map((r) => r.realmInfo),
      }
    );
  }
}
(on = new WeakMap()),
  (ht = new WeakMap()),
  (Us = new WeakMap()),
  (qs = new WeakMap()),
  (Ai = new WeakMap()),
  (Cs = new WeakSet()),
  (Vh = function (e) {
    const t = s(this, ht).getContext(e),
      r = [t, ...s(this, ht).getContext(e).allChildren],
      i = new Set();
    for (const a of r) {
      const o = s(this, Us).findRealms({ browsingContextId: a.id });
      for (const c of o) i.add(c);
    }
    for (const a of i)
      s(this, on).registerEvent(
        {
          type: "event",
          method: fu.ChromiumBidi.Script.EventNames.RealmCreated,
          params: a.realmInfo,
        },
        t.id
      );
    return Promise.resolve();
  }),
  (So = async function (e) {
    return "context" in e
      ? await s(this, ht).getContext(e.context).getOrCreateSandbox(e.sandbox)
      : s(this, Us).getRealm({ realmId: e.realm });
  });
Lc.ScriptProcessor = Dw;
var qc = {};
Object.defineProperty(qc, "__esModule", { value: !0 });
qc.SessionProcessor = void 0;
const mu = Z;
var cn, $i, Bi, Li, Vn, Gh, Xh;
class Nw {
  constructor(e, t, r) {
    u(this, Vn);
    u(this, cn);
    u(this, $i);
    u(this, Bi);
    u(this, Li, !1);
    f(this, cn, e), f(this, $i, t), f(this, Bi, r);
  }
  status() {
    return { ready: !1, message: "already connected" };
  }
  async new(e) {
    if (s(this, Li)) throw new Error("Session has been already created.");
    f(this, Li, !0);
    const t = m(this, Vn, Gh).call(this, e.capabilities);
    await s(this, Bi).call(this, t);
    const r = await s(this, $i).sendCommand("Browser.getVersion");
    return {
      sessionId: "unknown",
      capabilities: {
        ...t,
        acceptInsecureCerts: t.acceptInsecureCerts ?? !1,
        browserName: r.product,
        browserVersion: r.revision,
        platformName: "",
        setWindowRect: !1,
        webSocketUrl: "",
        userAgent: r.userAgent,
      },
    };
  }
  async subscribe(e, t = null) {
    return await s(this, cn).subscribe(e.events, e.contexts ?? [null], t), {};
  }
  async unsubscribe(e, t = null) {
    return await s(this, cn).unsubscribe(e.events, e.contexts ?? [null], t), {};
  }
}
(cn = new WeakMap()),
  ($i = new WeakMap()),
  (Bi = new WeakMap()),
  (Li = new WeakMap()),
  (Vn = new WeakSet()),
  (Gh = function (e) {
    const t = [];
    for (const i of e.firstMatch ?? [{}]) {
      const a = { ...e.alwaysMatch };
      for (const o of Object.keys(i)) {
        if (a[o] !== void 0)
          throw new mu.InvalidArgumentException(
            `Capability ${o} in firstMatch is already defined in alwaysMatch`
          );
        a[o] = i[o];
      }
      t.push(a);
    }
    const r = t.find((i) => i.browserName === "chrome") ?? t[0] ?? {};
    return (
      (r.unhandledPromptBehavior = m(this, Vn, Xh).call(
        this,
        r.unhandledPromptBehavior
      )),
      r
    );
  }),
  (Xh = function (e) {
    if (e !== void 0) {
      if (typeof e == "object") return e;
      if (typeof e != "string")
        throw new mu.InvalidArgumentException(
          `Unexpected 'unhandledPromptBehavior' type: ${typeof e}`
        );
      switch (e) {
        case "accept":
        case "accept and notify":
          return { default: "accept" };
        case "dismiss":
        case "dismiss and notify":
          return { default: "dismiss" };
        case "ignore":
          return { default: "ignore" };
        default:
          throw new mu.InvalidArgumentException(
            `Unexpected 'unhandledPromptBehavior' value: ${e}`
          );
      }
    }
  });
qc.SessionProcessor = Nw;
var Hc = {},
  he = {},
  Ad = {};
Object.defineProperty(Ad, "__esModule", { value: !0 });
Ad.base64ToString = Ow;
function Ow(n) {
  return "atob" in globalThis
    ? globalThis.atob(n)
    : Buffer.from(n, "base64").toString("ascii");
}
Object.defineProperty(he, "__esModule", { value: !0 });
he.computeHeadersSize = Fw;
he.bidiNetworkHeadersFromCdpNetworkHeaders = Aw;
he.bidiNetworkHeadersFromCdpNetworkHeadersEntries = $w;
he.cdpNetworkHeadersFromBidiNetworkHeaders = Bw;
he.bidiNetworkHeadersFromCdpFetchHeaders = Lw;
he.cdpFetchHeadersFromBidiNetworkHeaders = Uw;
he.networkHeaderFromCookieHeaders = qw;
he.cdpAuthChallengeResponseFromBidiAuthContinueWithAuthAction = Hw;
he.cdpToBiDiCookie = Kw;
he.deserializeByteValue = Jh;
he.bidiToCdpCookie = zw;
he.sameSiteBiDiToCdp = Yh;
he.isSpecialScheme = Vw;
he.matchUrlPattern = Gw;
he.bidiBodySizeFromCdpPostDataEntries = Xw;
he.getTiming = Jw;
const jw = B,
  Mw = Ad,
  gu = Yn;
function Fw(n) {
  const e = n.reduce(
    (t, r) => `${t}${r.name}: ${r.value.value}\r
`,
    ""
  );
  return new TextEncoder().encode(e).length;
}
function Aw(n) {
  return n
    ? Object.entries(n).map(([e, t]) => ({
        name: e,
        value: { type: "string", value: t },
      }))
    : [];
}
function $w(n) {
  return n
    ? n.map(({ name: e, value: t }) => ({
        name: e,
        value: { type: "string", value: t },
      }))
    : [];
}
function Bw(n) {
  if (n !== void 0)
    return n.reduce((e, t) => ((e[t.name] = t.value.value), e), {});
}
function Lw(n) {
  return n
    ? n.map(({ name: e, value: t }) => ({
        name: e,
        value: { type: "string", value: t },
      }))
    : [];
}
function Uw(n) {
  if (n !== void 0)
    return n.map(({ name: e, value: t }) => ({ name: e, value: t.value }));
}
function qw(n) {
  return n === void 0
    ? void 0
    : {
        name: "Cookie",
        value: {
          type: "string",
          value: n.reduce((t, r, i) => {
            i > 0 && (t += ";");
            const a =
              r.value.type === "base64" ? btoa(r.value.value) : r.value.value;
            return (t += `${r.name}=${a}`), t;
          }, ""),
        },
      };
}
function Hw(n) {
  switch (n) {
    case "default":
      return "Default";
    case "cancel":
      return "CancelAuth";
    case "provideCredentials":
      return "ProvideCredentials";
  }
}
function Kw(n) {
  const e = {
    name: n.name,
    value: { type: "string", value: n.value },
    domain: n.domain,
    path: n.path,
    size: n.size,
    httpOnly: n.httpOnly,
    secure: n.secure,
    sameSite: n.sameSite === void 0 ? "none" : Ww(n.sameSite),
    ...(n.expires >= 0 ? { expiry: n.expires } : void 0),
  };
  return (
    (e["goog:session"] = n.session),
    (e["goog:priority"] = n.priority),
    (e["goog:sameParty"] = n.sameParty),
    (e["goog:sourceScheme"] = n.sourceScheme),
    (e["goog:sourcePort"] = n.sourcePort),
    n.partitionKey !== void 0 && (e["goog:partitionKey"] = n.partitionKey),
    n.partitionKeyOpaque !== void 0 &&
      (e["goog:partitionKeyOpaque"] = n.partitionKeyOpaque),
    e
  );
}
function Jh(n) {
  return n.type === "base64" ? (0, Mw.base64ToString)(n.value) : n.value;
}
function zw(n, e) {
  const t = Jh(n.cookie.value),
    r = {
      name: n.cookie.name,
      value: t,
      domain: n.cookie.domain,
      path: n.cookie.path ?? "/",
      secure: n.cookie.secure ?? !1,
      httpOnly: n.cookie.httpOnly ?? !1,
      ...(e.sourceOrigin !== void 0 && {
        partitionKey: {
          hasCrossSiteAncestor: !1,
          topLevelSite: e.sourceOrigin,
        },
      }),
      ...(n.cookie.expiry !== void 0 && { expires: n.cookie.expiry }),
      ...(n.cookie.sameSite !== void 0 && { sameSite: Yh(n.cookie.sameSite) }),
    };
  return (
    n.cookie["goog:url"] !== void 0 && (r.url = n.cookie["goog:url"]),
    n.cookie["goog:priority"] !== void 0 &&
      (r.priority = n.cookie["goog:priority"]),
    n.cookie["goog:sameParty"] !== void 0 &&
      (r.sameParty = n.cookie["goog:sameParty"]),
    n.cookie["goog:sourceScheme"] !== void 0 &&
      (r.sourceScheme = n.cookie["goog:sourceScheme"]),
    n.cookie["goog:sourcePort"] !== void 0 &&
      (r.sourcePort = n.cookie["goog:sourcePort"]),
    r
  );
}
function Ww(n) {
  switch (n) {
    case "Strict":
      return "strict";
    case "None":
      return "none";
    case "Lax":
      return "lax";
    default:
      return "lax";
  }
}
function Yh(n) {
  switch (n) {
    case "strict":
      return "Strict";
    case "lax":
      return "Lax";
    case "none":
      return "None";
  }
  throw new jw.InvalidArgumentException(`Unknown 'sameSite' value ${n}`);
}
function Vw(n) {
  return ["ftp", "file", "http", "https", "ws", "wss"].includes(
    n.replace(/:$/, "")
  );
}
function Gw(n, e) {
  switch (n.type) {
    case "string": {
      const t = new gu.URLPattern(n.pattern);
      return new gu.URLPattern({
        protocol: t.protocol,
        hostname: t.hostname,
        port: t.port,
        pathname: t.pathname,
        search: t.search,
      }).test(e);
    }
    case "pattern":
      return new gu.URLPattern(n).test(e);
  }
}
function Xw(n) {
  let e = 0;
  for (const t of n) e += atob(t.bytes ?? "").length;
  return e;
}
function Jw(n) {
  return !n || n < 0 ? 0 : n;
}
Object.defineProperty(Hc, "__esModule", { value: !0 });
Hc.StorageProcessor = void 0;
const po = Z,
  Yw = Gt,
  vl = je,
  Qw = eo,
  oi = he;
var rs, Ui, un, ce, Po, gi, Qh, Zh, _o, Bu;
class Zw {
  constructor(e, t, r) {
    u(this, ce);
    u(this, rs);
    u(this, Ui);
    u(this, un);
    f(this, Ui, t), f(this, rs, e), f(this, un, r);
  }
  async deleteCookies(e) {
    const t = m(this, ce, _o).call(this, e.partition);
    let r;
    try {
      r = await s(this, rs).sendCommand("Storage.getCookies", {
        browserContextId: m(this, ce, gi).call(this, t),
      });
    } catch (a) {
      throw m(this, ce, Po).call(this, a)
        ? new po.NoSuchUserContextException(a.message)
        : a;
    }
    const i = r.cookies
      .filter((a) => {
        var o;
        return (
          t.sourceOrigin === void 0 ||
          ((o = a.partitionKey) == null ? void 0 : o.topLevelSite) ===
            t.sourceOrigin
        );
      })
      .filter((a) => {
        const o = (0, oi.cdpToBiDiCookie)(a);
        return m(this, ce, Bu).call(this, o, e.filter);
      })
      .map((a) => ({ ...a, expires: 1 }));
    return (
      await s(this, rs).sendCommand("Storage.setCookies", {
        cookies: i,
        browserContextId: m(this, ce, gi).call(this, t),
      }),
      { partitionKey: t }
    );
  }
  async getCookies(e) {
    const t = m(this, ce, _o).call(this, e.partition);
    let r;
    try {
      r = await s(this, rs).sendCommand("Storage.getCookies", {
        browserContextId: m(this, ce, gi).call(this, t),
      });
    } catch (a) {
      throw m(this, ce, Po).call(this, a)
        ? new po.NoSuchUserContextException(a.message)
        : a;
    }
    return {
      cookies: r.cookies
        .filter((a) => {
          var o;
          return (
            t.sourceOrigin === void 0 ||
            ((o = a.partitionKey) == null ? void 0 : o.topLevelSite) ===
              t.sourceOrigin
          );
        })
        .map((a) => (0, oi.cdpToBiDiCookie)(a))
        .filter((a) => m(this, ce, Bu).call(this, a, e.filter)),
      partitionKey: t,
    };
  }
  async setCookie(e) {
    var i;
    const t = m(this, ce, _o).call(this, e.partition),
      r = (0, oi.bidiToCdpCookie)(e, t);
    try {
      await s(this, rs).sendCommand("Storage.setCookies", {
        cookies: [r],
        browserContextId: m(this, ce, gi).call(this, t),
      });
    } catch (a) {
      throw m(this, ce, Po).call(this, a)
        ? new po.NoSuchUserContextException(a.message)
        : ((i = s(this, un)) == null || i.call(this, vl.LogType.debugError, a),
          new po.UnableToSetCookieException(a.toString()));
    }
    return { partitionKey: t };
  }
}
(rs = new WeakMap()),
  (Ui = new WeakMap()),
  (un = new WeakMap()),
  (ce = new WeakSet()),
  (Po = function (e) {
    var t;
    return (t = e.message) == null
      ? void 0
      : t.startsWith("Failed to find browser context for id");
  }),
  (gi = function (e) {
    return e.userContext === "default" ? void 0 : e.userContext;
  }),
  (Qh = function (e) {
    const t = e.context;
    return { userContext: s(this, Ui).getContext(t).userContext };
  }),
  (Zh = function (e) {
    var a;
    const t = new Map();
    let r = e.sourceOrigin;
    if (r !== void 0) {
      const o = Qw.NetworkProcessor.parseUrlString(r);
      o.origin === "null"
        ? (r = o.origin)
        : (r = `${o.protocol}//${o.hostname}`);
    }
    for (const [o, c] of Object.entries(e))
      o !== void 0 &&
        c !== void 0 &&
        !["type", "sourceOrigin", "userContext"].includes(o) &&
        t.set(o, c);
    return (
      t.size > 0 &&
        ((a = s(this, un)) == null ||
          a.call(
            this,
            vl.LogType.debugInfo,
            `Unsupported partition keys: ${JSON.stringify(
              Object.fromEntries(t)
            )}`
          )),
      {
        userContext: e.userContext ?? "default",
        ...(r === void 0 ? {} : { sourceOrigin: r }),
      }
    );
  }),
  (_o = function (e) {
    return e === void 0
      ? { userContext: "default" }
      : e.type === "context"
      ? m(this, ce, Qh).call(this, e)
      : ((0, Yw.assert)(e.type === "storageKey", "Unknown partition type"),
        m(this, ce, Zh).call(this, e));
  }),
  (Bu = function (e, t) {
    return t === void 0
      ? !0
      : (t.domain === void 0 || t.domain === e.domain) &&
          (t.name === void 0 || t.name === e.name) &&
          (t.value === void 0 ||
            (0, oi.deserializeByteValue)(t.value) ===
              (0, oi.deserializeByteValue)(e.value)) &&
          (t.path === void 0 || t.path === e.path) &&
          (t.size === void 0 || t.size === e.size) &&
          (t.httpOnly === void 0 || t.httpOnly === e.httpOnly) &&
          (t.secure === void 0 || t.secure === e.secure) &&
          (t.sameSite === void 0 || t.sameSite === e.sameSite) &&
          (t.expiry === void 0 || t.expiry === e.expiry);
  });
Hc.StorageProcessor = Zw;
var Qn = {};
Object.defineProperty(Qn, "__esModule", { value: !0 });
Qn.OutgoingMessage = void 0;
var qi, Hi;
const tc = class tc {
  constructor(e, t = null) {
    u(this, qi);
    u(this, Hi);
    f(this, qi, e), f(this, Hi, t);
  }
  static createFromPromise(e, t) {
    return e.then((r) =>
      r.kind === "success" ? { kind: "success", value: new tc(r.value, t) } : r
    );
  }
  static createResolved(e, t) {
    return Promise.resolve({ kind: "success", value: new tc(e, t) });
  }
  get message() {
    return s(this, qi);
  }
  get channel() {
    return s(this, Hi);
  }
};
(qi = new WeakMap()), (Hi = new WeakMap());
let Lu = tc;
Qn.OutgoingMessage = Lu;
Object.defineProperty(kc, "__esModule", { value: !0 });
kc.CommandProcessor = void 0;
const ci = Z,
  ey = Cr,
  ty = je,
  sy = Ic,
  ry = Tc,
  ny = Rc,
  iy = Dc,
  ay = Nc,
  oy = eo,
  cy = Bc,
  uy = Lc,
  dy = qc,
  ly = Hc,
  wu = Qn;
var Ki, ns, _e, Hs, Ks, Ke, zi, pt, is, zs, U, Wi, xs, ep, ko;
class hy extends ey.EventEmitter {
  constructor(t, r, i, a, o, c, l, d, p = new sy.BidiNoOpParser(), h, w) {
    super();
    u(this, xs);
    u(this, Ki);
    u(this, ns);
    u(this, _e);
    u(this, Hs);
    u(this, Ks);
    u(this, Ke);
    u(this, zi);
    u(this, pt);
    u(this, is);
    u(this, zs);
    u(this, U);
    u(this, Wi);
    f(this, U, p),
      f(this, Wi, w),
      f(this, Ki, d),
      f(this, ns, new ry.BrowserProcessor(r)),
      f(this, _e, new iy.BrowsingContextProcessor(r, a, i)),
      f(this, Hs, new ny.CdpProcessor(a, o, t, r)),
      f(this, Ks, new ay.InputProcessor(a)),
      f(this, Ke, new oy.NetworkProcessor(a, l)),
      f(this, zi, new cy.PermissionsProcessor(r)),
      f(this, pt, new uy.ScriptProcessor(i, a, o, c, w)),
      f(this, is, new dy.SessionProcessor(i, r, h)),
      f(this, zs, new ly.StorageProcessor(r, a, w));
  }
  async processCommand(t) {
    var r;
    try {
      const i = await m(this, xs, ep).call(this, t),
        a = { type: "success", id: t.id, result: i };
      this.emit("response", {
        message: wu.OutgoingMessage.createResolved(a, t.channel),
        event: t.method,
      });
    } catch (i) {
      if (i instanceof ci.Exception)
        this.emit("response", {
          message: wu.OutgoingMessage.createResolved(
            i.toErrorResponse(t.id),
            t.channel
          ),
          event: t.method,
        });
      else {
        const a = i;
        (r = s(this, Wi)) == null || r.call(this, ty.LogType.bidi, a),
          this.emit("response", {
            message: wu.OutgoingMessage.createResolved(
              new ci.UnknownErrorException(a.message, a.stack).toErrorResponse(
                t.id
              ),
              t.channel
            ),
            event: t.method,
          });
      }
    }
  }
}
(Ki = new WeakMap()),
  (ns = new WeakMap()),
  (_e = new WeakMap()),
  (Hs = new WeakMap()),
  (Ks = new WeakMap()),
  (Ke = new WeakMap()),
  (zi = new WeakMap()),
  (pt = new WeakMap()),
  (is = new WeakMap()),
  (zs = new WeakMap()),
  (U = new WeakMap()),
  (Wi = new WeakMap()),
  (xs = new WeakSet()),
  (ep = async function (t) {
    switch (t.method) {
      case "session.end":
        break;
      case "bluetooth.handleRequestDevicePrompt":
        return await s(this, Ki).handleRequestDevicePrompt(
          s(this, U).parseHandleRequestDevicePromptParams(t.params)
        );
      case "browser.close":
        return s(this, ns).close();
      case "browser.createUserContext":
        return await s(this, ns).createUserContext(t.params);
      case "browser.getClientWindows":
        throw new ci.UnknownErrorException(
          `Method ${t.method} is not implemented.`
        );
      case "browser.getUserContexts":
        return await s(this, ns).getUserContexts();
      case "browser.removeUserContext":
        return await s(this, ns).removeUserContext(
          s(this, U).parseRemoveUserContextParams(t.params)
        );
      case "browser.setClientWindowState":
        throw new ci.UnknownErrorException(
          `Method ${t.method} is not implemented.`
        );
      case "browsingContext.activate":
        return await s(this, _e).activate(
          s(this, U).parseActivateParams(t.params)
        );
      case "browsingContext.captureScreenshot":
        return await s(this, _e).captureScreenshot(
          s(this, U).parseCaptureScreenshotParams(t.params)
        );
      case "browsingContext.close":
        return await s(this, _e).close(s(this, U).parseCloseParams(t.params));
      case "browsingContext.create":
        return await s(this, _e).create(s(this, U).parseCreateParams(t.params));
      case "browsingContext.getTree":
        return s(this, _e).getTree(s(this, U).parseGetTreeParams(t.params));
      case "browsingContext.handleUserPrompt":
        return await s(this, _e).handleUserPrompt(
          s(this, U).parseHandleUserPromptParams(t.params)
        );
      case "browsingContext.locateNodes":
        return await s(this, _e).locateNodes(
          s(this, U).parseLocateNodesParams(t.params)
        );
      case "browsingContext.navigate":
        return await s(this, _e).navigate(
          s(this, U).parseNavigateParams(t.params)
        );
      case "browsingContext.print":
        return await s(this, _e).print(s(this, U).parsePrintParams(t.params));
      case "browsingContext.reload":
        return await s(this, _e).reload(s(this, U).parseReloadParams(t.params));
      case "browsingContext.setViewport":
        return await s(this, _e).setViewport(
          s(this, U).parseSetViewportParams(t.params)
        );
      case "browsingContext.traverseHistory":
        return await s(this, _e).traverseHistory(
          s(this, U).parseTraverseHistoryParams(t.params)
        );
      case "cdp.getSession":
        return s(this, Hs).getSession(
          s(this, U).parseGetSessionParams(t.params)
        );
      case "cdp.resolveRealm":
        return s(this, Hs).resolveRealm(
          s(this, U).parseResolveRealmParams(t.params)
        );
      case "cdp.sendCommand":
        return await s(this, Hs).sendCommand(
          s(this, U).parseSendCommandParams(t.params)
        );
      case "input.performActions":
        return await s(this, Ks).performActions(
          s(this, U).parsePerformActionsParams(t.params)
        );
      case "input.releaseActions":
        return await s(this, Ks).releaseActions(
          s(this, U).parseReleaseActionsParams(t.params)
        );
      case "input.setFiles":
        return await s(this, Ks).setFiles(
          s(this, U).parseSetFilesParams(t.params)
        );
      case "network.addIntercept":
        return await s(this, Ke).addIntercept(
          s(this, U).parseAddInterceptParams(t.params)
        );
      case "network.continueRequest":
        return await s(this, Ke).continueRequest(
          s(this, U).parseContinueRequestParams(t.params)
        );
      case "network.continueResponse":
        return await s(this, Ke).continueResponse(
          s(this, U).parseContinueResponseParams(t.params)
        );
      case "network.continueWithAuth":
        return await s(this, Ke).continueWithAuth(
          s(this, U).parseContinueWithAuthParams(t.params)
        );
      case "network.failRequest":
        return await s(this, Ke).failRequest(
          s(this, U).parseFailRequestParams(t.params)
        );
      case "network.provideResponse":
        return await s(this, Ke).provideResponse(
          s(this, U).parseProvideResponseParams(t.params)
        );
      case "network.removeIntercept":
        return await s(this, Ke).removeIntercept(
          s(this, U).parseRemoveInterceptParams(t.params)
        );
      case "network.setCacheBehavior":
        return await s(this, Ke).setCacheBehavior(
          s(this, U).parseSetCacheBehavior(t.params)
        );
      case "permissions.setPermission":
        return await s(this, zi).setPermissions(
          s(this, U).parseSetPermissionsParams(t.params)
        );
      case "script.addPreloadScript":
        return await s(this, pt).addPreloadScript(
          s(this, U).parseAddPreloadScriptParams(t.params)
        );
      case "script.callFunction":
        return await s(this, pt).callFunction(
          s(this, U).parseCallFunctionParams(
            m(this, xs, ko).call(this, t.params)
          )
        );
      case "script.disown":
        return await s(this, pt).disown(
          s(this, U).parseDisownParams(m(this, xs, ko).call(this, t.params))
        );
      case "script.evaluate":
        return await s(this, pt).evaluate(
          s(this, U).parseEvaluateParams(m(this, xs, ko).call(this, t.params))
        );
      case "script.getRealms":
        return s(this, pt).getRealms(s(this, U).parseGetRealmsParams(t.params));
      case "script.removePreloadScript":
        return await s(this, pt).removePreloadScript(
          s(this, U).parseRemovePreloadScriptParams(t.params)
        );
      case "session.new":
        return await s(this, is).new(t.params);
      case "session.status":
        return s(this, is).status();
      case "session.subscribe":
        return await s(this, is).subscribe(
          s(this, U).parseSubscribeParams(t.params),
          t.channel
        );
      case "session.unsubscribe":
        return await s(this, is).unsubscribe(
          s(this, U).parseSubscribeParams(t.params),
          t.channel
        );
      case "storage.deleteCookies":
        return await s(this, zs).deleteCookies(
          s(this, U).parseDeleteCookiesParams(t.params)
        );
      case "storage.getCookies":
        return await s(this, zs).getCookies(
          s(this, U).parseGetCookiesParams(t.params)
        );
      case "storage.setCookie":
        return await s(this, zs).setCookie(
          s(this, U).parseSetCookieParams(t.params)
        );
    }
    throw new ci.UnknownCommandException(`Unknown command '${t.method}'.`);
  }),
  (ko = function (t) {
    return (
      typeof t == "object" &&
        t &&
        "target" in t &&
        typeof t.target == "object" &&
        t.target &&
        "context" in t.target &&
        delete t.target.realm,
      t
    );
  });
kc.CommandProcessor = hy;
var Kc = {};
Object.defineProperty(Kc, "__esModule", { value: !0 });
Kc.BluetoothProcessor = void 0;
var Vi, Gi;
class py {
  constructor(e, t) {
    u(this, Vi);
    u(this, Gi);
    f(this, Vi, e), f(this, Gi, t);
  }
  onCdpTargetCreated(e) {
    e.cdpClient.on("DeviceAccess.deviceRequestPrompted", (t) => {
      s(this, Vi).registerEvent(
        {
          type: "event",
          method: "bluetooth.requestDevicePromptUpdated",
          params: { context: e.id, prompt: t.id, devices: t.devices },
        },
        e.id
      );
    });
  }
  async handleRequestDevicePrompt(e) {
    const t = s(this, Gi).getContext(e.context);
    return (
      e.accept
        ? await t.cdpTarget.cdpClient.sendCommand("DeviceAccess.selectPrompt", {
            id: e.prompt,
            deviceId: e.device,
          })
        : await t.cdpTarget.cdpClient.sendCommand("DeviceAccess.cancelPrompt", {
            id: e.prompt,
          }),
      {}
    );
  }
}
(Vi = new WeakMap()), (Gi = new WeakMap());
Kc.BluetoothProcessor = py;
var zc = {},
  Zn = {},
  ei = {};
Object.defineProperty(ei, "__esModule", { value: !0 });
ei.Deferred = void 0;
var Gl, Mt, as, Xi, Ji, Yi;
Gl = Symbol.toStringTag;
class fy {
  constructor() {
    u(this, Mt, !1);
    u(this, as);
    u(this, Xi);
    u(this, Ji);
    u(this, Yi);
    F(this, Gl, "Promise");
    f(
      this,
      as,
      new Promise((e, t) => {
        f(this, Ji, e), f(this, Yi, t);
      })
    ),
      s(this, as).catch((e) => {});
  }
  get isFinished() {
    return s(this, Mt);
  }
  get result() {
    if (!s(this, Mt)) throw new Error("Deferred is not finished yet");
    return s(this, Xi);
  }
  then(e, t) {
    return s(this, as).then(e, t);
  }
  catch(e) {
    return s(this, as).catch(e);
  }
  resolve(e) {
    f(this, Xi, e), s(this, Mt) || (f(this, Mt, !0), s(this, Ji).call(this, e));
  }
  reject(e) {
    s(this, Mt) || (f(this, Mt, !0), s(this, Yi).call(this, e));
  }
  finally(e) {
    return s(this, as).finally(e);
  }
}
(Mt = new WeakMap()),
  (as = new WeakMap()),
  (Xi = new WeakMap()),
  (Ji = new WeakMap()),
  (Yi = new WeakMap());
ei.Deferred = fy;
var $d = {};
Object.defineProperty($d, "__esModule", { value: !0 });
$d.inchesFromCm = my;
function my(n) {
  return n / 2.54;
}
var so = {},
  ro = {};
Object.defineProperty(ro, "__esModule", { value: !0 });
ro.Realm = void 0;
const fo = Z,
  gy = je,
  wy = xr,
  yy = to;
var Qi,
  Ws,
  Zi,
  dn,
  ea,
  ta,
  os,
  ye,
  Uu,
  rt,
  tt,
  tp,
  qu,
  Hu,
  sp,
  Ku,
  zu,
  rp,
  np,
  Wu;
let vy =
  ((tt = class {
    constructor(e, t, r, i, a, o, c) {
      u(this, ye);
      u(this, Qi);
      u(this, Ws);
      u(this, Zi);
      u(this, dn);
      u(this, ea);
      u(this, ta);
      u(this, os);
      f(this, Qi, e),
        f(this, Ws, t),
        f(this, Zi, r),
        f(this, dn, i),
        f(this, ea, a),
        f(this, ta, o),
        f(this, os, c),
        s(this, os).addRealm(this);
    }
    cdpToBidiValue(e, t) {
      const r = this.serializeForBiDi(e.result.deepSerializedValue, new Map());
      if (e.result.objectId) {
        const i = e.result.objectId;
        t === "root"
          ? ((r.handle = i),
            s(this, os).knownHandlesToRealmMap.set(i, this.realmId))
          : m(this, ye, Wu)
              .call(this, i)
              .catch((a) => {
                var o;
                return (o = s(this, dn)) == null
                  ? void 0
                  : o.call(this, gy.LogType.debugError, a);
              });
      }
      return r;
    }
    serializeForBiDi(e, t) {
      if (Object.hasOwn(e, "weakLocalObjectReference")) {
        const i = e.weakLocalObjectReference;
        t.has(i) || t.set(i, (0, wy.uuidv4)()),
          (e.internalId = t.get(i)),
          delete e.weakLocalObjectReference;
      }
      if (
        (e.type === "node" &&
          Object.hasOwn(e == null ? void 0 : e.value, "frameId") &&
          delete e.value.frameId,
        e.type === "platformobject")
      )
        return { type: "object" };
      const r = e.value;
      if (r === void 0) return e;
      if (["array", "set", "htmlcollection", "nodelist"].includes(e.type))
        for (const i in r) r[i] = this.serializeForBiDi(r[i], t);
      if (["object", "map"].includes(e.type))
        for (const i in r)
          r[i] = [
            this.serializeForBiDi(r[i][0], t),
            this.serializeForBiDi(r[i][1], t),
          ];
      return e;
    }
    get realmId() {
      return s(this, ta);
    }
    get executionContextId() {
      return s(this, Zi);
    }
    get origin() {
      return s(this, ea);
    }
    get source() {
      return { realm: this.realmId };
    }
    get cdpClient() {
      return s(this, Qi);
    }
    get baseInfo() {
      return { realm: this.realmId, origin: this.origin };
    }
    async evaluate(e, t, r = "none", i = {}, a = !1, o = !1) {
      var l;
      const c = await this.cdpClient.sendCommand("Runtime.evaluate", {
        contextId: this.executionContextId,
        expression: e,
        awaitPromise: t,
        serializationOptions: m((l = tt), rt, zu).call(l, "deep", i),
        userGesture: a,
        includeCommandLineAPI: o,
      });
      return c.exceptionDetails
        ? await m(this, ye, Ku).call(this, c.exceptionDetails, 0, r)
        : {
            realm: this.realmId,
            result: this.cdpToBidiValue(c, r),
            type: "success",
          };
    }
    initialize() {
      m(this, ye, Uu).call(this, {
        type: "event",
        method: fo.ChromiumBidi.Script.EventNames.RealmCreated,
        params: this.realmInfo,
      });
    }
    async serializeCdpObject(e, t) {
      var a;
      const r = m((a = tt), rt, tp).call(a, e),
        i = await this.cdpClient.sendCommand("Runtime.callFunctionOn", {
          functionDeclaration: String((o) => o),
          awaitPromise: !1,
          arguments: [r],
          serializationOptions: { serialization: "deep" },
          executionContextId: this.executionContextId,
        });
      return this.cdpToBidiValue(i, t);
    }
    async stringifyObject(e) {
      const { result: t } = await this.cdpClient.sendCommand(
        "Runtime.callFunctionOn",
        {
          functionDeclaration: String((r) => String(r)),
          awaitPromise: !1,
          arguments: [e],
          returnByValue: !0,
          executionContextId: this.executionContextId,
        }
      );
      return t.value;
    }
    async callFunction(
      e,
      t,
      r = { type: "undefined" },
      i = [],
      a = "none",
      o = {},
      c = !1
    ) {
      var h;
      const l = `(...args) => {
      function callFunction(f, args) {
        const deserializedThis = args.shift();
        const deserializedArgs = args;
        return f.apply(deserializedThis, deserializedArgs);
      }
      return callFunction((
        ${e}
      ), args);
    }`,
        d = [
          await this.deserializeForCdp(r),
          ...(await Promise.all(
            i.map(async (w) => await this.deserializeForCdp(w))
          )),
        ];
      let p;
      try {
        p = await this.cdpClient.sendCommand("Runtime.callFunctionOn", {
          functionDeclaration: l,
          awaitPromise: t,
          arguments: d,
          serializationOptions: m((h = tt), rt, zu).call(h, "deep", o),
          executionContextId: this.executionContextId,
          userGesture: c,
        });
      } catch (w) {
        throw w.code === -32e3 &&
          [
            "Could not find object with given id",
            "Argument should belong to the same JavaScript world as target object",
            "Invalid remote object id",
          ].includes(w.message)
          ? new fo.NoSuchHandleException("Handle was not found.")
          : w;
      }
      return p.exceptionDetails
        ? await m(this, ye, Ku).call(this, p.exceptionDetails, 1, a)
        : {
            type: "success",
            result: this.cdpToBidiValue(p, a),
            realm: this.realmId,
          };
    }
    async deserializeForCdp(e) {
      if ("handle" in e && e.handle) return { objectId: e.handle };
      if ("handle" in e || "sharedId" in e)
        throw new fo.NoSuchHandleException("Handle was not found.");
      switch (e.type) {
        case "undefined":
          return { unserializableValue: "undefined" };
        case "null":
          return { unserializableValue: "null" };
        case "string":
          return { value: e.value };
        case "number":
          return e.value === "NaN"
            ? { unserializableValue: "NaN" }
            : e.value === "-0"
            ? { unserializableValue: "-0" }
            : e.value === "Infinity"
            ? { unserializableValue: "Infinity" }
            : e.value === "-Infinity"
            ? { unserializableValue: "-Infinity" }
            : { value: e.value };
        case "boolean":
          return { value: !!e.value };
        case "bigint":
          return { unserializableValue: `BigInt(${JSON.stringify(e.value)})` };
        case "date":
          return {
            unserializableValue: `new Date(Date.parse(${JSON.stringify(
              e.value
            )}))`,
          };
        case "regexp":
          return {
            unserializableValue: `new RegExp(${JSON.stringify(
              e.value.pattern
            )}, ${JSON.stringify(e.value.flags)})`,
          };
        case "map": {
          const t = await m(this, ye, qu).call(this, e.value),
            { result: r } = await this.cdpClient.sendCommand(
              "Runtime.callFunctionOn",
              {
                functionDeclaration: String((...i) => {
                  const a = new Map();
                  for (let o = 0; o < i.length; o += 2) a.set(i[o], i[o + 1]);
                  return a;
                }),
                awaitPromise: !1,
                arguments: t,
                returnByValue: !1,
                executionContextId: this.executionContextId,
              }
            );
          return { objectId: r.objectId };
        }
        case "object": {
          const t = await m(this, ye, qu).call(this, e.value),
            { result: r } = await this.cdpClient.sendCommand(
              "Runtime.callFunctionOn",
              {
                functionDeclaration: String((...i) => {
                  const a = {};
                  for (let o = 0; o < i.length; o += 2) {
                    const c = i[o];
                    a[c] = i[o + 1];
                  }
                  return a;
                }),
                awaitPromise: !1,
                arguments: t,
                returnByValue: !1,
                executionContextId: this.executionContextId,
              }
            );
          return { objectId: r.objectId };
        }
        case "array": {
          const t = await m(this, ye, Hu).call(this, e.value),
            { result: r } = await this.cdpClient.sendCommand(
              "Runtime.callFunctionOn",
              {
                functionDeclaration: String((...i) => i),
                awaitPromise: !1,
                arguments: t,
                returnByValue: !1,
                executionContextId: this.executionContextId,
              }
            );
          return { objectId: r.objectId };
        }
        case "set": {
          const t = await m(this, ye, Hu).call(this, e.value),
            { result: r } = await this.cdpClient.sendCommand(
              "Runtime.callFunctionOn",
              {
                functionDeclaration: String((...i) => new Set(i)),
                awaitPromise: !1,
                arguments: t,
                returnByValue: !1,
                executionContextId: this.executionContextId,
              }
            );
          return { objectId: r.objectId };
        }
        case "channel":
          return {
            objectId: await new yy.ChannelProxy(e.value, s(this, dn)).init(
              this,
              s(this, Ws)
            ),
          };
      }
      throw new Error(`Value ${JSON.stringify(e)} is not deserializable.`);
    }
    async disown(e) {
      s(this, os).knownHandlesToRealmMap.get(e) === this.realmId &&
        (await m(this, ye, Wu).call(this, e),
        s(this, os).knownHandlesToRealmMap.delete(e));
    }
    dispose() {
      m(this, ye, Uu).call(this, {
        type: "event",
        method: fo.ChromiumBidi.Script.EventNames.RealmDestroyed,
        params: { realm: this.realmId },
      });
    }
  }),
  (Qi = new WeakMap()),
  (Ws = new WeakMap()),
  (Zi = new WeakMap()),
  (dn = new WeakMap()),
  (ea = new WeakMap()),
  (ta = new WeakMap()),
  (os = new WeakMap()),
  (ye = new WeakSet()),
  (Uu = function (e) {
    if (this.associatedBrowsingContexts.length === 0)
      s(this, Ws).registerEvent(e, null);
    else
      for (const t of this.associatedBrowsingContexts)
        s(this, Ws).registerEvent(e, t.id);
  }),
  (rt = new WeakSet()),
  (tp = function (e) {
    return e.objectId !== void 0
      ? { objectId: e.objectId }
      : e.unserializableValue !== void 0
      ? { unserializableValue: e.unserializableValue }
      : { value: e.value };
  }),
  (qu = async function (e) {
    return (
      await Promise.all(
        e.map(async ([r, i]) => {
          let a;
          typeof r == "string"
            ? (a = { value: r })
            : (a = await this.deserializeForCdp(r));
          const o = await this.deserializeForCdp(i);
          return [a, o];
        })
      )
    ).flat();
  }),
  (Hu = async function (e) {
    return await Promise.all(e.map((t) => this.deserializeForCdp(t)));
  }),
  (sp = async function (e, t, r) {
    var o;
    const i =
        ((o = e.stackTrace) == null
          ? void 0
          : o.callFrames.map((c) => ({
              url: c.url,
              functionName: c.functionName,
              lineNumber: c.lineNumber - t,
              columnNumber: c.columnNumber,
            }))) ?? [],
      a = e.exception;
    return {
      exception: await this.serializeCdpObject(a, r),
      columnNumber: e.columnNumber,
      lineNumber: e.lineNumber - t,
      stackTrace: { callFrames: i },
      text: (await this.stringifyObject(a)) || e.text,
    };
  }),
  (Ku = async function (e, t, r) {
    return {
      exceptionDetails: await m(this, ye, sp).call(this, e, t, r),
      realm: this.realmId,
      type: "exception",
    };
  }),
  (zu = function (e, t) {
    var r, i;
    return {
      serialization: e,
      additionalParameters: m((r = tt), rt, rp).call(r, t),
      ...m((i = tt), rt, np).call(i, t),
    };
  }),
  (rp = function (e) {
    const t = {};
    return (
      e.maxDomDepth !== void 0 &&
        (t.maxNodeDepth = e.maxDomDepth === null ? 1e3 : e.maxDomDepth),
      e.includeShadowTree !== void 0 &&
        (t.includeShadowTree = e.includeShadowTree),
      t
    );
  }),
  (np = function (e) {
    return e.maxObjectDepth === void 0 || e.maxObjectDepth === null
      ? {}
      : { maxDepth: e.maxObjectDepth };
  }),
  (Wu = async function (e) {
    try {
      await this.cdpClient.sendCommand("Runtime.releaseObject", {
        objectId: e,
      });
    } catch (t) {
      if (!(t.code === -32e3 && t.message === "Invalid remote object id"))
        throw t;
    }
  }),
  u(tt, rt),
  tt);
ro.Realm = vy;
var Wc = {};
Object.defineProperty(Wc, "__esModule", { value: !0 });
Wc.getSharedId = Cy;
Wc.parseSharedId = Ey;
const by = "_element_";
function Cy(n, e, t) {
  return `f.${n}.d.${e}.e.${t}`;
}
function xy(n) {
  const e = n.match(new RegExp(`(.*)${by}(.*)`));
  if (!e) return null;
  const t = e[1],
    r = e[2];
  if (t === void 0 || r === void 0) return null;
  const i = parseInt(r ?? "");
  return isNaN(i) ? null : { documentId: t, backendNodeId: i };
}
function Ey(n) {
  const e = xy(n);
  if (e !== null) return { ...e, frameId: void 0 };
  const t = n.match(/f\.(.*)\.d\.(.*)\.e\.([0-9]*)/);
  if (!t) return null;
  const r = t[1],
    i = t[2],
    a = t[3];
  if (r === void 0 || i === void 0 || a === void 0) return null;
  const o = parseInt(a ?? "");
  return isNaN(o) ? null : { frameId: r, documentId: i, backendNodeId: o };
}
Object.defineProperty(so, "__esModule", { value: !0 });
so.WindowRealm = void 0;
const mo = Z,
  Sy = ro,
  bl = Wc;
var cs, us, sc, ip, Xl;
let Py =
  ((Xl = class extends Sy.Realm {
    constructor(t, r, i, a, o, c, l, d, p, h) {
      super(i, a, o, c, l, d, p);
      u(this, sc);
      u(this, cs);
      u(this, us);
      F(this, "sandbox");
      f(this, cs, t), f(this, us, r), (this.sandbox = h), this.initialize();
    }
    get browsingContext() {
      return s(this, us).getContext(s(this, cs));
    }
    get associatedBrowsingContexts() {
      return [this.browsingContext];
    }
    get realmType() {
      return "window";
    }
    get realmInfo() {
      return {
        ...this.baseInfo,
        type: this.realmType,
        context: s(this, cs),
        sandbox: this.sandbox,
      };
    }
    get source() {
      return { realm: this.realmId, context: this.browsingContext.id };
    }
    serializeForBiDi(t, r) {
      const i = t.value;
      if (t.type === "node" && i !== void 0) {
        if (Object.hasOwn(i, "backendNodeId")) {
          let a = this.browsingContext.navigableId ?? "UNKNOWN";
          Object.hasOwn(i, "loaderId") && ((a = i.loaderId), delete i.loaderId),
            (t.sharedId = (0, bl.getSharedId)(
              m(this, sc, ip).call(this, a),
              a,
              i.backendNodeId
            )),
            delete i.backendNodeId;
        }
        if (Object.hasOwn(i, "children"))
          for (const a in i.children)
            i.children[a] = this.serializeForBiDi(i.children[a], r);
        Object.hasOwn(i, "shadowRoot") &&
          i.shadowRoot !== null &&
          (i.shadowRoot = this.serializeForBiDi(i.shadowRoot, r)),
          i.namespaceURI === "" && (i.namespaceURI = null);
      }
      return super.serializeForBiDi(t, r);
    }
    async deserializeForCdp(t) {
      if ("sharedId" in t && t.sharedId) {
        const r = (0, bl.parseSharedId)(t.sharedId);
        if (r === null)
          throw new mo.NoSuchNodeException(
            `SharedId "${t.sharedId}" was not found.`
          );
        const { documentId: i, backendNodeId: a } = r;
        if (this.browsingContext.navigableId !== i)
          throw new mo.NoSuchNodeException(
            `SharedId "${t.sharedId}" belongs to different document. Current document is ${this.browsingContext.navigableId}.`
          );
        try {
          const { object: o } = await this.cdpClient.sendCommand(
            "DOM.resolveNode",
            { backendNodeId: a, executionContextId: this.executionContextId }
          );
          return { objectId: o.objectId };
        } catch (o) {
          throw o.code === -32e3 && o.message === "No node with given id found"
            ? new mo.NoSuchNodeException(
                `SharedId "${t.sharedId}" was not found.`
              )
            : new mo.UnknownErrorException(o.message, o.stack);
        }
      }
      return await super.deserializeForCdp(t);
    }
    async evaluate(t, r, i, a, o, c) {
      return (
        await s(this, us).getContext(s(this, cs)).targetUnblockedOrThrow(),
        await super.evaluate(t, r, i, a, o, c)
      );
    }
    async callFunction(t, r, i, a, o, c, l) {
      return (
        await s(this, us).getContext(s(this, cs)).targetUnblockedOrThrow(),
        await super.callFunction(t, r, i, a, o, c, l)
      );
    }
  }),
  (cs = new WeakMap()),
  (us = new WeakMap()),
  (sc = new WeakSet()),
  (ip = function (t) {
    const r = s(this, us)
      .getAllContexts()
      .find((i) => i.navigableId === t);
    return (r == null ? void 0 : r.id) ?? "UNKNOWN";
  }),
  Xl);
so.WindowRealm = Py;
var Qe;
Object.defineProperty(Zn, "__esModule", { value: !0 });
Zn.BrowsingContextImpl = void 0;
Zn.serializeOrigin = pp;
const z = Z,
  ui = Gt,
  at = ei,
  go = je,
  _r = $d,
  yu = xr,
  _y = so;
var ln,
  Ft,
  hn,
  ds,
  Ce,
  Vs,
  ze,
  Ie,
  ft,
  mt,
  K,
  Te,
  We,
  Gs,
  gt,
  wt,
  pn,
  Ve,
  sa,
  Xs,
  Ge,
  Y,
  Io,
  Vu,
  rc,
  ap,
  op,
  Gu,
  Xu,
  cp,
  up,
  dp,
  lp,
  hp;
class qo {
  constructor(e, t, r, i, a, o, c, l, d, p, h) {
    u(this, Y);
    u(this, ln);
    F(this, "userContext");
    u(this, Ft, null);
    u(this, hn, new Set());
    u(this, ds);
    u(this, Ce, {
      DOMContentLoaded: new at.Deferred(),
      load: new at.Deferred(),
    });
    u(this, Vs, { withinDocument: new at.Deferred() });
    u(this, ze);
    u(this, Ie);
    u(this, ft);
    u(this, mt);
    u(this, K);
    u(this, Te, new at.Deferred());
    u(this, We);
    u(this, Gs, { width: 0, height: 0 });
    u(this, gt);
    u(this, wt, (0, yu.uuidv4)());
    u(this, pn);
    u(this, Ve);
    u(this, sa);
    u(this, Xs);
    u(this, Ge);
    f(this, K, i),
      f(this, ln, e),
      f(this, Ft, t),
      (this.userContext = r),
      f(this, Ie, a),
      f(this, ds, o),
      f(this, ft, c),
      f(this, Ge, p),
      f(this, We, h),
      f(this, ze, l),
      f(this, sa, d);
  }
  static create(e, t, r, i, a, o, c, l, d, p, h) {
    var b;
    const w = new Qe(e, t, r, i, a, o, c, l, d, p, h);
    return (
      m((b = w), Y, Vu).call(b),
      o.addContext(w),
      w.isTopLevelContext() || w.parent.addChild(w.id),
      a.registerPromiseEvent(
        w.targetUnblockedOrThrow().then(
          () => ({
            kind: "success",
            value: {
              type: "event",
              method: z.ChromiumBidi.BrowsingContext.EventNames.ContextCreated,
              params: w.serializeToBidiValue(),
            },
          }),
          (x) => ({ kind: "error", error: x })
        ),
        w.id,
        z.ChromiumBidi.BrowsingContext.EventNames.ContextCreated
      ),
      w
    );
  }
  static getTimestamp() {
    return new Date().getTime();
  }
  get navigableId() {
    return s(this, mt);
  }
  get navigationId() {
    return s(this, wt);
  }
  dispose(e) {
    var t;
    (t = s(this, Ve)) == null ||
      t.reject(
        new z.UnknownErrorException("navigation canceled by context disposal")
      ),
      m(this, Y, Io).call(this),
      s(this, ft).deleteRealms({ browsingContextId: this.id }),
      this.isTopLevelContext() || s(this.parent, hn).delete(this.id),
      m(this, Y, cp).call(this),
      e &&
        s(this, Ie).registerEvent(
          {
            type: "event",
            method: z.ChromiumBidi.BrowsingContext.EventNames.ContextDestroyed,
            params: this.serializeToBidiValue(),
          },
          this.id
        ),
      s(this, Ie).clearBufferedEvents(this.id),
      s(this, ds).deleteContextById(this.id);
  }
  get id() {
    return s(this, ln);
  }
  get parentId() {
    return s(this, Ft);
  }
  set parentId(e) {
    var t;
    if (s(this, Ft) !== null) {
      (t = s(this, We)) == null ||
        t.call(this, go.LogType.debugError, "Parent context already set");
      return;
    }
    f(this, Ft, e), this.isTopLevelContext() || this.parent.addChild(this.id);
  }
  get parent() {
    return this.parentId === null
      ? null
      : s(this, ds).getContext(this.parentId);
  }
  get directChildren() {
    return [...s(this, hn)].map((e) => s(this, ds).getContext(e));
  }
  get allChildren() {
    const e = this.directChildren;
    return e.concat(...e.map((t) => t.allChildren));
  }
  isTopLevelContext() {
    return s(this, Ft) === null;
  }
  get top() {
    let e = this,
      t = e.parent;
    for (; t; ) (e = t), (t = e.parent);
    return e;
  }
  addChild(e) {
    s(this, hn).add(e);
  }
  get cdpTarget() {
    return s(this, K);
  }
  updateCdpTarget(e) {
    f(this, K, e), m(this, Y, Vu).call(this);
  }
  get url() {
    return s(this, ze);
  }
  async lifecycleLoaded() {
    await s(this, Ce).load;
  }
  async targetUnblockedOrThrow() {
    const e = await s(this, K).unblocked;
    if (e.kind === "error") throw e.error;
  }
  async getOrCreateSandbox(e) {
    if (e === void 0 || e === "") return await s(this, Te);
    let t = s(this, ft).findRealms({ browsingContextId: this.id, sandbox: e });
    return (
      t.length === 0 &&
        (await s(this, K).cdpClient.sendCommand("Page.createIsolatedWorld", {
          frameId: this.id,
          worldName: e,
        }),
        (t = s(this, ft).findRealms({
          browsingContextId: this.id,
          sandbox: e,
        })),
        (0, ui.assert)(t.length !== 0)),
      t[0]
    );
  }
  serializeToBidiValue(e = 0, t = !0) {
    return {
      context: s(this, ln),
      url: this.url,
      userContext: this.userContext,
      originalOpener: s(this, sa) ?? null,
      clientWindow: "",
      children:
        e > 0
          ? this.directChildren.map((r) => r.serializeToBidiValue(e - 1, !1))
          : null,
      ...(t ? { parent: s(this, Ft) } : {}),
    };
  }
  onTargetInfoChanged(e) {
    f(this, ze, e.targetInfo.url);
  }
  async navigate(e, t) {
    var o;
    try {
      new URL(e);
    } catch {
      throw new z.InvalidArgumentException(`Invalid URL: ${e}`);
    }
    (o = s(this, Ve)) == null ||
      o.reject(
        new z.UnknownErrorException(
          "navigation canceled by concurrent navigation"
        )
      ),
      await this.targetUnblockedOrThrow(),
      f(this, gt, e);
    const r = (0, yu.uuidv4)();
    f(this, pn, r), f(this, Ve, new at.Deferred());
    const i = (async () => {
      const c = await s(this, K).cdpClient.sendCommand("Page.navigate", {
        url: e,
        frameId: this.id,
      });
      if (c.errorText)
        throw (
          (f(this, gt, void 0),
          s(this, Ie).registerEvent(
            {
              type: "event",
              method:
                z.ChromiumBidi.BrowsingContext.EventNames.NavigationFailed,
              params: {
                context: this.id,
                navigation: r,
                timestamp: Qe.getTimestamp(),
                url: e,
              },
            },
            this.id
          ),
          new z.UnknownErrorException(c.errorText))
        );
      return m(this, Y, Gu).call(this, c.loaderId), c;
    })();
    if (t === "none")
      return (
        s(this, Ve).resolve(), f(this, Ve, void 0), { navigation: r, url: e }
      );
    const a = await i;
    return (
      await Promise.race([
        m(this, Y, up).call(this, t, a.loaderId === void 0),
        s(this, Ve),
      ]),
      s(this, Ve).resolve(),
      f(this, Ve, void 0),
      { navigation: r, url: s(this, ze) }
    );
  }
  async reload(e, t) {
    switch (
      (await this.targetUnblockedOrThrow(),
      m(this, Y, Xu).call(this),
      await s(this, K).cdpClient.sendCommand("Page.reload", { ignoreCache: e }),
      t)
    ) {
      case "none":
        break;
      case "interactive":
        await s(this, Ce).DOMContentLoaded;
        break;
      case "complete":
        await s(this, Ce).load;
        break;
    }
    return { navigation: s(this, wt), url: this.url };
  }
  async setViewport(e, t) {
    if (e === null && t === null)
      await s(this, K).cdpClient.sendCommand(
        "Emulation.clearDeviceMetricsOverride"
      );
    else
      try {
        let r;
        e === void 0
          ? (r = s(this, Gs))
          : e === null
          ? (r = { width: 0, height: 0 })
          : (r = e),
          f(this, Gs, r),
          await s(this, K).cdpClient.sendCommand(
            "Emulation.setDeviceMetricsOverride",
            {
              width: s(this, Gs).width,
              height: s(this, Gs).height,
              deviceScaleFactor: t || 0,
              mobile: !1,
              dontSetVisibleSize: !0,
            }
          );
      } catch (r) {
        throw r.message.startsWith("Width and height values must be positive")
          ? new z.UnsupportedOperationException(
              "Provided viewport dimensions are not supported"
            )
          : r;
      }
  }
  async handleUserPrompt(e, t) {
    await s(this, K).cdpClient.sendCommand("Page.handleJavaScriptDialog", {
      accept: e ?? !0,
      promptText: t,
    });
  }
  async activate() {
    await s(this, K).cdpClient.sendCommand("Page.bringToFront");
  }
  async captureScreenshot(e) {
    if (!this.isTopLevelContext())
      throw new z.UnsupportedOperationException(
        `Non-top-level 'context' (${e.context}) is currently not supported`
      );
    const t = ky(e);
    await s(this, K).cdpClient.sendCommand("Page.bringToFront");
    let r = !1,
      i;
    switch ((e.origin ?? (e.origin = "viewport"), e.origin)) {
      case "document": {
        (i = String(() => {
          const d = document.documentElement;
          return { x: 0, y: 0, width: d.scrollWidth, height: d.scrollHeight };
        })),
          (r = !0);
        break;
      }
      case "viewport": {
        i = String(() => {
          const d = window.visualViewport;
          return {
            x: d.pageLeft,
            y: d.pageTop,
            width: d.width,
            height: d.height,
          };
        });
        break;
      }
    }
    const o = await (await this.getOrCreateSandbox(void 0)).callFunction(i, !1);
    (0, ui.assert)(o.type === "success");
    const c = Cl(o.result);
    (0, ui.assert)(c);
    let l = c;
    if (e.clip) {
      const d = e.clip;
      e.origin === "viewport" &&
        d.type === "box" &&
        ((d.x += c.x), (d.y += c.y)),
        (l = Iy(await m(this, Y, dp).call(this, d), c));
    }
    if (l.width === 0 || l.height === 0)
      throw new z.UnableToCaptureScreenException(
        `Unable to capture screenshot with zero dimensions: width=${l.width}, height=${l.height}`
      );
    return await s(this, K).cdpClient.sendCommand("Page.captureScreenshot", {
      clip: { ...l, scale: 1 },
      ...t,
      captureBeyondViewport: r,
    });
  }
  async print(e) {
    var r, i, a, o, c, l;
    const t = {};
    if (
      (e.background !== void 0 && (t.printBackground = e.background),
      ((r = e.margin) == null ? void 0 : r.bottom) !== void 0 &&
        (t.marginBottom = (0, _r.inchesFromCm)(e.margin.bottom)),
      ((i = e.margin) == null ? void 0 : i.left) !== void 0 &&
        (t.marginLeft = (0, _r.inchesFromCm)(e.margin.left)),
      ((a = e.margin) == null ? void 0 : a.right) !== void 0 &&
        (t.marginRight = (0, _r.inchesFromCm)(e.margin.right)),
      ((o = e.margin) == null ? void 0 : o.top) !== void 0 &&
        (t.marginTop = (0, _r.inchesFromCm)(e.margin.top)),
      e.orientation !== void 0 && (t.landscape = e.orientation === "landscape"),
      ((c = e.page) == null ? void 0 : c.height) !== void 0 &&
        (t.paperHeight = (0, _r.inchesFromCm)(e.page.height)),
      ((l = e.page) == null ? void 0 : l.width) !== void 0 &&
        (t.paperWidth = (0, _r.inchesFromCm)(e.page.width)),
      e.pageRanges !== void 0)
    ) {
      for (const d of e.pageRanges) {
        if (typeof d == "number") continue;
        const p = d.split("-");
        if (p.length < 1 || p.length > 2)
          throw new z.InvalidArgumentException(
            `Invalid page range: ${d} is not a valid integer range.`
          );
        if (p.length === 1) {
          vu(p[0] ?? "");
          continue;
        }
        let h, w;
        const [b = "", x = ""] = p;
        if (
          (b === "" ? (h = 1) : (h = vu(b)),
          x === "" ? (w = Number.MAX_SAFE_INTEGER) : (w = vu(x)),
          h > w)
        )
          throw new z.InvalidArgumentException(
            `Invalid page range: ${b} > ${x}`
          );
      }
      t.pageRanges = e.pageRanges.join(",");
    }
    e.scale !== void 0 && (t.scale = e.scale),
      e.shrinkToFit !== void 0 && (t.preferCSSPageSize = !e.shrinkToFit);
    try {
      return {
        data: (await s(this, K).cdpClient.sendCommand("Page.printToPDF", t))
          .data,
      };
    } catch (d) {
      throw d.message === "invalid print parameters: content area is empty"
        ? new z.UnsupportedOperationException(d.message)
        : d;
    }
  }
  async close() {
    await s(this, K).cdpClient.sendCommand("Page.close");
  }
  async traverseHistory(e) {
    if (e === 0) return;
    const t = await s(this, K).cdpClient.sendCommand(
        "Page.getNavigationHistory"
      ),
      r = t.entries[t.currentIndex + e];
    if (!r)
      throw new z.NoSuchHistoryEntryException(`No history entry at delta ${e}`);
    await s(this, K).cdpClient.sendCommand("Page.navigateToHistoryEntry", {
      entryId: r.id,
    });
  }
  async toggleModulesIfNeeded() {
    await Promise.all([
      s(this, K).toggleNetworkIfNeeded(),
      s(this, K).toggleDeviceAccessIfNeeded(),
    ]);
  }
  async locateNodes(e) {
    return await m(this, Y, hp).call(
      this,
      await s(this, Te),
      e.locator,
      e.startNodes ?? [],
      e.maxNodeCount,
      e.serializationOptions
    );
  }
}
(ln = new WeakMap()),
  (Ft = new WeakMap()),
  (hn = new WeakMap()),
  (ds = new WeakMap()),
  (Ce = new WeakMap()),
  (Vs = new WeakMap()),
  (ze = new WeakMap()),
  (Ie = new WeakMap()),
  (ft = new WeakMap()),
  (mt = new WeakMap()),
  (K = new WeakMap()),
  (Te = new WeakMap()),
  (We = new WeakMap()),
  (Gs = new WeakMap()),
  (gt = new WeakMap()),
  (wt = new WeakMap()),
  (pn = new WeakMap()),
  (Ve = new WeakMap()),
  (sa = new WeakMap()),
  (Xs = new WeakMap()),
  (Ge = new WeakMap()),
  (Y = new WeakSet()),
  (Io = function (e = !1) {
    this.directChildren.map((t) => t.dispose(e));
  }),
  (Vu = function () {
    s(this, K).cdpClient.on("Page.frameNavigated", (e) => {
      this.id === e.frame.id &&
        (f(this, ze, e.frame.url + (e.frame.urlFragment ?? "")),
        f(this, gt, void 0),
        m(this, Y, Io).call(this));
    }),
      s(this, K).cdpClient.on("Page.navigatedWithinDocument", (e) => {
        if (this.id !== e.frameId) return;
        f(this, gt, void 0);
        const t = Qe.getTimestamp();
        f(this, ze, e.url),
          s(this, Vs).withinDocument.resolve(),
          s(this, Ie).registerEvent(
            {
              type: "event",
              method:
                z.ChromiumBidi.BrowsingContext.EventNames.FragmentNavigated,
              params: {
                context: this.id,
                navigation: s(this, wt),
                timestamp: t,
                url: s(this, ze),
              },
            },
            this.id
          );
      }),
      s(this, K).cdpClient.on("Page.frameStartedLoading", (e) => {
        this.id === e.frameId &&
          (f(this, wt, s(this, pn) ?? (0, yu.uuidv4)()),
          f(this, pn, void 0),
          s(this, Ie).registerEvent(
            {
              type: "event",
              method:
                z.ChromiumBidi.BrowsingContext.EventNames.NavigationStarted,
              params: {
                context: this.id,
                navigation: s(this, wt),
                timestamp: Qe.getTimestamp(),
                url: s(this, gt) ?? "UNKNOWN",
              },
            },
            this.id
          ));
      }),
      s(this, K).cdpClient.on("Page.frameScheduledNavigation", (e) => {
        this.id === e.frameId && f(this, gt, e.url);
      }),
      s(this, K).cdpClient.on("Page.frameRequestedNavigation", (e) => {
        var t;
        this.id === e.frameId &&
          ((t = s(this, Ve)) == null ||
            t.reject(
              new z.UnknownErrorException(
                `navigation canceled, as new navigation is requested by ${e.reason}`
              )
            ),
          f(this, gt, e.url));
      }),
      s(this, K).cdpClient.on("Page.lifecycleEvent", (e) => {
        if (this.id !== e.frameId) return;
        if (e.name === "init") {
          m(this, Y, Gu).call(this, e.loaderId);
          return;
        }
        if (e.name === "commit") {
          f(this, mt, e.loaderId);
          return;
        }
        if (
          (s(this, mt) || f(this, mt, e.loaderId), e.loaderId !== s(this, mt))
        )
          return;
        const t = Qe.getTimestamp();
        switch (e.name) {
          case "DOMContentLoaded":
            s(this, Ie).registerEvent(
              {
                type: "event",
                method:
                  z.ChromiumBidi.BrowsingContext.EventNames.DomContentLoaded,
                params: {
                  context: this.id,
                  navigation: s(this, wt),
                  timestamp: t,
                  url: s(this, ze),
                },
              },
              this.id
            ),
              s(this, Ce).DOMContentLoaded.resolve();
            break;
          case "load":
            s(this, Ie).registerEvent(
              {
                type: "event",
                method: z.ChromiumBidi.BrowsingContext.EventNames.Load,
                params: {
                  context: this.id,
                  navigation: s(this, wt),
                  timestamp: t,
                  url: s(this, ze),
                },
              },
              this.id
            ),
              s(this, Ce).load.resolve();
            break;
        }
      }),
      s(this, K).cdpClient.on("Runtime.executionContextCreated", (e) => {
        var d;
        const { auxData: t, name: r, uniqueId: i, id: a } = e.context;
        if (!t || t.frameId !== this.id) return;
        let o, c;
        switch (t.type) {
          case "isolated":
            (c = r),
              s(this, Te).isFinished ||
                (d = s(this, We)) == null ||
                d.call(
                  this,
                  go.LogType.debugError,
                  "Unexpectedly, isolated realm created before the default one"
                ),
              (o = s(this, Te).isFinished ? s(this, Te).result.origin : "");
            break;
          case "default":
            o = pp(e.context.origin);
            break;
          default:
            return;
        }
        const l = new _y.WindowRealm(
          this.id,
          s(this, ds),
          s(this, K).cdpClient,
          s(this, Ie),
          a,
          s(this, We),
          o,
          i,
          s(this, ft),
          c
        );
        t.isDefault &&
          (s(this, Te).resolve(l),
          Promise.all(
            s(this, K)
              .getChannels()
              .map((p) => p.startListenerFromWindow(l, s(this, Ie)))
          ));
      }),
      s(this, K).cdpClient.on("Runtime.executionContextDestroyed", (e) => {
        s(this, Te).isFinished &&
          s(this, Te).result.executionContextId === e.executionContextId &&
          f(this, Te, new at.Deferred()),
          s(this, ft).deleteRealms({
            cdpSessionId: s(this, K).cdpSessionId,
            executionContextId: e.executionContextId,
          });
      }),
      s(this, K).cdpClient.on("Runtime.executionContextsCleared", () => {
        s(this, Te).isFinished ||
          s(this, Te).reject(
            new z.UnknownErrorException("execution contexts cleared")
          ),
          f(this, Te, new at.Deferred()),
          s(this, ft).deleteRealms({ cdpSessionId: s(this, K).cdpSessionId });
      }),
      s(this, K).cdpClient.on("Page.javascriptDialogClosed", (e) => {
        var r;
        const t = e.result;
        s(this, Xs) === void 0 &&
          ((r = s(this, We)) == null ||
            r.call(
              this,
              go.LogType.debugError,
              "Unexpectedly no opening prompt event before closing one"
            )),
          s(this, Ie).registerEvent(
            {
              type: "event",
              method:
                z.ChromiumBidi.BrowsingContext.EventNames.UserPromptClosed,
              params: {
                context: this.id,
                accepted: t,
                type: s(this, Xs) ?? "UNKNOWN",
                userText: t && e.userInput ? e.userInput : void 0,
              },
            },
            this.id
          ),
          f(this, Xs, void 0);
      }),
      s(this, K).cdpClient.on("Page.javascriptDialogOpening", (e) => {
        var i;
        const t = m((i = Qe), rc, ap).call(i, e.type);
        f(this, Xs, t);
        const r = m(this, Y, op).call(this, t);
        switch (
          (s(this, Ie).registerEvent(
            {
              type: "event",
              method:
                z.ChromiumBidi.BrowsingContext.EventNames.UserPromptOpened,
              params: {
                context: this.id,
                handler: r,
                type: t,
                message: e.message,
                ...(e.type === "prompt"
                  ? { defaultValue: e.defaultPrompt }
                  : {}),
              },
            },
            this.id
          ),
          r)
        ) {
          case "accept":
            this.handleUserPrompt(!0);
            break;
          case "dismiss":
            this.handleUserPrompt(!1);
            break;
        }
      });
  }),
  (rc = new WeakSet()),
  (ap = function (e) {
    switch (e) {
      case "alert":
        return "alert";
      case "beforeunload":
        return "beforeunload";
      case "confirm":
        return "confirm";
      case "prompt":
        return "prompt";
    }
  }),
  (op = function (e) {
    var r, i, a, o, c, l, d, p;
    const t = "dismiss";
    switch (e) {
      case "alert":
        return (
          ((r = s(this, Ge)) == null ? void 0 : r.alert) ??
          ((i = s(this, Ge)) == null ? void 0 : i.default) ??
          t
        );
      case "beforeunload":
        return (
          ((a = s(this, Ge)) == null ? void 0 : a.beforeUnload) ??
          ((o = s(this, Ge)) == null ? void 0 : o.default) ??
          "accept"
        );
      case "confirm":
        return (
          ((c = s(this, Ge)) == null ? void 0 : c.confirm) ??
          ((l = s(this, Ge)) == null ? void 0 : l.default) ??
          t
        );
      case "prompt":
        return (
          ((d = s(this, Ge)) == null ? void 0 : d.prompt) ??
          ((p = s(this, Ge)) == null ? void 0 : p.default) ??
          t
        );
    }
  }),
  (Gu = function (e) {
    var t;
    if (e === void 0 || s(this, mt) === e) {
      s(this, Vs).withinDocument.isFinished
        ? (s(this, Vs).withinDocument = new at.Deferred())
        : (t = s(this, We)) == null ||
          t.call(
            this,
            Qe.LOGGER_PREFIX,
            "Document changed (navigatedWithinDocument)"
          );
      return;
    }
    m(this, Y, Xu).call(this), f(this, mt, e), m(this, Y, Io).call(this, !0);
  }),
  (Xu = function () {
    var e, t;
    s(this, Ce).DOMContentLoaded.isFinished
      ? (s(this, Ce).DOMContentLoaded = new at.Deferred())
      : (e = s(this, We)) == null ||
        e.call(this, Qe.LOGGER_PREFIX, "Document changed (DOMContentLoaded)"),
      s(this, Ce).load.isFinished
        ? (s(this, Ce).load = new at.Deferred())
        : (t = s(this, We)) == null ||
          t.call(this, Qe.LOGGER_PREFIX, "Document changed (load)");
  }),
  (cp = function () {
    s(this, Ce).DOMContentLoaded.isFinished ||
      s(this, Ce).DOMContentLoaded.reject(
        new z.UnknownErrorException("navigation canceled")
      ),
      s(this, Ce).load.isFinished ||
        s(this, Ce).load.reject(
          new z.UnknownErrorException("navigation canceled")
        );
  }),
  (up = async function (e, t) {
    if (t) {
      await s(this, Vs).withinDocument;
      return;
    }
    switch (e) {
      case "none":
        return;
      case "interactive":
        await s(this, Ce).DOMContentLoaded;
        return;
      case "complete":
        await s(this, Ce).load;
        return;
    }
  }),
  (dp = async function (e) {
    switch (e.type) {
      case "box":
        return { x: e.x, y: e.y, width: e.width, height: e.height };
      case "element": {
        const t = await this.getOrCreateSandbox(void 0),
          r = await t.callFunction(
            String((i) => i instanceof Element),
            !1,
            { type: "undefined" },
            [e.element]
          );
        if (r.type === "exception")
          throw new z.NoSuchElementException(
            `Element '${e.element.sharedId}' was not found`
          );
        if (((0, ui.assert)(r.result.type === "boolean"), !r.result.value))
          throw new z.NoSuchElementException(
            `Node '${e.element.sharedId}' is not an Element`
          );
        {
          const i = await t.callFunction(
            String((o) => {
              const c = o.getBoundingClientRect();
              return { x: c.x, y: c.y, height: c.height, width: c.width };
            }),
            !1,
            { type: "undefined" },
            [e.element]
          );
          (0, ui.assert)(i.type === "success");
          const a = Cl(i.result);
          if (!a)
            throw new z.UnableToCaptureScreenException(
              `Could not get bounding box for Element '${e.element.sharedId}'`
            );
          return a;
        }
      }
    }
  }),
  (lp = async function (e, t, r, i) {
    switch (t.type) {
      case "css":
        return {
          functionDeclaration: String((a, o, ...c) => {
            const l = (p) => {
              if (
                !(
                  p instanceof HTMLElement ||
                  p instanceof Document ||
                  p instanceof DocumentFragment
                )
              )
                throw new Error(
                  "startNodes in css selector should be HTMLElement, Document or DocumentFragment"
                );
              return [...p.querySelectorAll(a)];
            };
            c = c.length > 0 ? c : [document];
            const d = c.map((p) => l(p)).flat(1);
            return o === 0 ? d : d.slice(0, o);
          }),
          argumentsLocalValues: [
            { type: "string", value: t.value },
            { type: "number", value: r ?? 0 },
            ...i,
          ],
        };
      case "xpath":
        return {
          functionDeclaration: String((a, o, ...c) => {
            const d = new XPathEvaluator().createExpression(a),
              p = (w) => {
                const b = d.evaluate(w, XPathResult.ORDERED_NODE_SNAPSHOT_TYPE),
                  x = [];
                for (let C = 0; C < b.snapshotLength; C++)
                  x.push(b.snapshotItem(C));
                return x;
              };
            c = c.length > 0 ? c : [document];
            const h = c.map((w) => p(w)).flat(1);
            return o === 0 ? h : h.slice(0, o);
          }),
          argumentsLocalValues: [
            { type: "string", value: t.value },
            { type: "number", value: r ?? 0 },
            ...i,
          ],
        };
      case "innerText":
        if (t.value === "")
          throw new z.InvalidSelectorException(
            "innerText locator cannot be empty"
          );
        return {
          functionDeclaration: String((a, o, c, l, d, ...p) => {
            const h = c ? a.toUpperCase() : a,
              w = (x, C) => {
                var T;
                const y = [];
                if (x instanceof DocumentFragment || x instanceof Document)
                  return [...x.children].forEach((N) => y.push(...w(N, C))), y;
                if (!(x instanceof HTMLElement)) return [];
                const v = x,
                  k = c
                    ? (T = v.innerText) == null
                      ? void 0
                      : T.toUpperCase()
                    : v.innerText;
                if (!k.includes(h)) return [];
                const P = [];
                for (const D of v.children)
                  D instanceof HTMLElement && P.push(D);
                if (P.length === 0) o && k === h ? y.push(v) : o || y.push(v);
                else {
                  const D = C <= 0 ? [] : P.map((N) => w(N, C - 1)).flat(1);
                  D.length === 0 ? (!o || k === h) && y.push(v) : y.push(...D);
                }
                return y;
              };
            p = p.length > 0 ? p : [document];
            const b = p.map((x) => w(x, d)).flat(1);
            return l === 0 ? b : b.slice(0, l);
          }),
          argumentsLocalValues: [
            { type: "string", value: t.value },
            { type: "boolean", value: t.matchType !== "partial" },
            { type: "boolean", value: t.ignoreCase === !0 },
            { type: "number", value: r ?? 0 },
            { type: "number", value: t.maxDepth ?? 1e3 },
            ...i,
          ],
        };
      case "accessibility": {
        if (!t.value.name && !t.value.role)
          throw new z.InvalidSelectorException(
            "Either name or role has to be specified"
          );
        await Promise.all([
          s(this, K).cdpClient.sendCommand("Accessibility.enable"),
          s(this, K).cdpClient.sendCommand("Accessibility.getRootAXNode"),
        ]);
        const a = await e.evaluate(
          "({getAccessibleName, getAccessibleRole})",
          !1,
          "root",
          void 0,
          !1,
          !0
        );
        if (a.type !== "success") throw new Error("Could not get bindings");
        if (a.result.type !== "object")
          throw new Error("Could not get bindings");
        return {
          functionDeclaration: String((o, c, l, d, ...p) => {
            const h = [];
            let w = !1;
            function b(x, C) {
              if (!w)
                for (const y of x) {
                  let v = !0;
                  if (C.role) {
                    const P = l.getAccessibleRole(y);
                    C.role !== P && (v = !1);
                  }
                  if (C.name) {
                    const P = l.getAccessibleName(y);
                    C.name !== P && (v = !1);
                  }
                  if (v) {
                    if (d !== 0 && h.length === d) {
                      w = !0;
                      break;
                    }
                    h.push(y);
                  }
                  const k = [];
                  for (const P of y.children)
                    P instanceof HTMLElement && k.push(P);
                  b(k, C);
                }
            }
            return (
              (p =
                p.length > 0
                  ? p
                  : Array.from(document.documentElement.children).filter(
                      (x) => x instanceof HTMLElement
                    )),
              b(p, { role: c, name: o }),
              h
            );
          }),
          argumentsLocalValues: [
            { type: "string", value: t.value.name || "" },
            { type: "string", value: t.value.role || "" },
            { handle: a.result.handle },
            { type: "number", value: r ?? 0 },
            ...i,
          ],
        };
      }
    }
  }),
  (hp = async function (e, t, r, i, a) {
    var d, p, h;
    const o = await m(this, Y, lp).call(this, e, t, i, r);
    a = { ...a, maxObjectDepth: 1 };
    const c = await e.callFunction(
      o.functionDeclaration,
      !1,
      { type: "undefined" },
      o.argumentsLocalValues,
      "none",
      a
    );
    if (c.type !== "success")
      throw (
        ((d = s(this, We)) == null ||
          d.call(this, Qe.LOGGER_PREFIX, "Failed locateNodesByLocator", c),
        ((p = c.exceptionDetails.text) != null &&
          p.endsWith("is not a valid selector.")) ||
        ((h = c.exceptionDetails.text) != null &&
          h.endsWith("is not a valid XPath expression."))
          ? new z.InvalidSelectorException(
              `Not valid selector ${
                typeof t.value == "string" ? t.value : JSON.stringify(t.value)
              }`
            )
          : c.exceptionDetails.text ===
            "Error: startNodes in css selector should be HTMLElement, Document or DocumentFragment"
          ? new z.InvalidArgumentException(
              "startNodes in css selector should be HTMLElement, Document or DocumentFragment"
            )
          : new z.UnknownErrorException(
              `Unexpected error in selector script: ${c.exceptionDetails.text}`
            ))
      );
    if (c.result.type !== "array")
      throw new z.UnknownErrorException(
        `Unexpected selector script result type: ${c.result.type}`
      );
    return {
      nodes: c.result.value.map((w) => {
        if (w.type !== "node")
          throw new z.UnknownErrorException(
            `Unexpected selector script result element: ${w.type}`
          );
        return w;
      }),
    };
  }),
  u(qo, rc),
  F(qo, "LOGGER_PREFIX", `${go.LogType.debug}:browsingContext`);
Zn.BrowsingContextImpl = qo;
Qe = qo;
function pp(n) {
  return ["://", ""].includes(n) && (n = "null"), n;
}
function ky(n) {
  const { quality: e, type: t } = n.format ?? { type: "image/png" };
  switch (t) {
    case "image/png":
      return { format: "png" };
    case "image/jpeg":
      return {
        format: "jpeg",
        ...(e === void 0 ? {} : { quality: Math.round(e * 100) }),
      };
    case "image/webp":
      return {
        format: "webp",
        ...(e === void 0 ? {} : { quality: Math.round(e * 100) }),
      };
  }
  throw new z.InvalidArgumentException(
    `Image format '${t}' is not a supported format`
  );
}
function Cl(n) {
  var a, o, c, l;
  if (n.type !== "object" || n.value === void 0) return;
  const e = (a = n.value.find(([d]) => d === "x")) == null ? void 0 : a[1],
    t = (o = n.value.find(([d]) => d === "y")) == null ? void 0 : o[1],
    r = (c = n.value.find(([d]) => d === "height")) == null ? void 0 : c[1],
    i = (l = n.value.find(([d]) => d === "width")) == null ? void 0 : l[1];
  if (
    !(
      (e == null ? void 0 : e.type) !== "number" ||
      (t == null ? void 0 : t.type) !== "number" ||
      (r == null ? void 0 : r.type) !== "number" ||
      (i == null ? void 0 : i.type) !== "number"
    )
  )
    return { x: e.value, y: t.value, width: i.value, height: r.value };
}
function xl(n) {
  return {
    ...(n.width < 0
      ? { x: n.x + n.width, width: -n.width }
      : { x: n.x, width: n.width }),
    ...(n.height < 0
      ? { y: n.y + n.height, height: -n.height }
      : { y: n.y, height: n.height }),
  };
}
function Iy(n, e) {
  (n = xl(n)), (e = xl(e));
  const t = Math.max(n.x, e.x),
    r = Math.max(n.y, e.y);
  return {
    x: t,
    y: r,
    width: Math.max(Math.min(n.x + n.width, e.x + e.width) - t, 0),
    height: Math.max(Math.min(n.y + n.height, e.y + e.height) - r, 0),
  };
}
function vu(n) {
  if (((n = n.trim()), !/^[0-9]+$/.test(n)))
    throw new z.InvalidArgumentException(`Invalid integer: ${n}`);
  return parseInt(n);
}
var Vc = {};
Object.defineProperty(Vc, "__esModule", { value: !0 });
Vc.WorkerRealm = void 0;
const Ty = ro;
var ra, fn;
class Ry extends Ty.Realm {
  constructor(t, r, i, a, o, c, l, d, p) {
    super(t, r, i, a, o, l, d);
    u(this, ra);
    u(this, fn);
    f(this, fn, c), f(this, ra, p), this.initialize();
  }
  get associatedBrowsingContexts() {
    return s(this, fn).flatMap((t) => t.associatedBrowsingContexts);
  }
  get realmType() {
    return s(this, ra);
  }
  get source() {
    var t;
    return {
      realm: this.realmId,
      context: (t = this.associatedBrowsingContexts[0]) == null ? void 0 : t.id,
    };
  }
  get realmInfo() {
    const t = s(this, fn).map((i) => i.realmId),
      { realmType: r } = this;
    switch (r) {
      case "dedicated-worker": {
        const i = t[0];
        if (i === void 0 || t.length !== 1)
          throw new Error("Dedicated worker must have exactly one owner");
        return { ...this.baseInfo, type: r, owners: [i] };
      }
      case "service-worker":
      case "shared-worker":
        return { ...this.baseInfo, type: r };
    }
  }
}
(ra = new WeakMap()), (fn = new WeakMap());
Vc.WorkerRealm = Ry;
var Gc = {},
  Xc = {},
  Jc = {};
Object.defineProperty(Jc, "__esModule", { value: !0 });
Jc.logMessageFormatter = gp;
Jc.getRemoteValuesText = Yu;
const Dy = Gt,
  fp = ["%s", "%d", "%i", "%f", "%o", "%O", "%c"];
function mp(n) {
  return fp.some((e) => n.includes(e));
}
function gp(n) {
  let e = "";
  const t = n[0].value.toString(),
    r = n.slice(1, void 0),
    i = t.split(new RegExp(fp.map((a) => `(${a})`).join("|"), "g"));
  for (const a of i)
    if (!(a === void 0 || a === ""))
      if (mp(a)) {
        const o = r.shift();
        (0, Dy.assert)(o, `Less value is provided: "${Yu(n, !1)}"`),
          a === "%s"
            ? (e += Bd(o))
            : a === "%d" || a === "%i"
            ? o.type === "bigint" || o.type === "number" || o.type === "string"
              ? (e += parseInt(o.value.toString(), 10))
              : (e += "NaN")
            : a === "%f"
            ? o.type === "bigint" || o.type === "number" || o.type === "string"
              ? (e += parseFloat(o.value.toString()))
              : (e += "NaN")
            : (e += Ju(o));
      } else e += a;
  if (r.length > 0) throw new Error(`More value is provided: "${Yu(n, !1)}"`);
  return e;
}
function Ju(n) {
  var e;
  if (
    n.type !== "array" &&
    n.type !== "bigint" &&
    n.type !== "date" &&
    n.type !== "number" &&
    n.type !== "object" &&
    n.type !== "string"
  )
    return Bd(n);
  if (n.type === "bigint") return `${n.value.toString()}n`;
  if (n.type === "number") return n.value.toString();
  if (["date", "string"].includes(n.type)) return JSON.stringify(n.value);
  if (n.type === "object")
    return `{${n.value
      .map((t) => `${JSON.stringify(t[0])}:${Ju(t[1])}`)
      .join(",")}}`;
  if (n.type === "array")
    return `[${
      ((e = n.value) == null ? void 0 : e.map((t) => Ju(t)).join(",")) ?? ""
    }]`;
  throw Error(`Invalid value type: ${n}`);
}
function Bd(n) {
  var e, t, r, i;
  if (!Object.hasOwn(n, "value")) return n.type;
  switch (n.type) {
    case "string":
    case "number":
    case "boolean":
    case "bigint":
      return String(n.value);
    case "regexp":
      return `/${n.value.pattern}/${n.value.flags ?? ""}`;
    case "date":
      return new Date(n.value).toString();
    case "object":
      return `Object(${((e = n.value) == null ? void 0 : e.length) ?? ""})`;
    case "array":
      return `Array(${((t = n.value) == null ? void 0 : t.length) ?? ""})`;
    case "map":
      return `Map(${(r = n.value) == null ? void 0 : r.length})`;
    case "set":
      return `Set(${(i = n.value) == null ? void 0 : i.length})`;
    default:
      return n.type;
  }
}
function Yu(n, e) {
  const t = n[0];
  return t
    ? t.type === "string" && mp(t.value.toString()) && e
      ? gp(n)
      : n.map((r) => Bd(r)).join(" ")
    : "";
}
var Qu;
Object.defineProperty(Xc, "__esModule", { value: !0 });
Xc.LogManager = void 0;
const wo = Z,
  El = je,
  Ny = Jc;
function Sl(n) {
  const e =
    n == null
      ? void 0
      : n.callFrames.map((t) => ({
          columnNumber: t.columnNumber,
          functionName: t.functionName,
          lineNumber: t.lineNumber,
          url: t.url,
        }));
  return e ? { callFrames: e } : void 0;
}
function Oy(n) {
  return ["error", "assert"].includes(n)
    ? "error"
    : ["debug", "trace"].includes(n)
    ? "debug"
    : ["warn", "warning"].includes(n)
    ? "warn"
    : "info";
}
function jy(n) {
  switch (n) {
    case "warning":
      return "warn";
    case "startGroup":
      return "group";
    case "startGroupCollapsed":
      return "groupCollapsed";
    case "endGroup":
      return "groupEnd";
  }
  return n;
}
var mn, gn, ls, wn, Gn, wp, yp, nc, vp;
class Ld {
  constructor(e, t, r, i) {
    u(this, Gn);
    u(this, mn);
    u(this, gn);
    u(this, ls);
    u(this, wn);
    f(this, ls, e), f(this, gn, t), f(this, mn, r), f(this, wn, i);
  }
  static create(e, t, r, i) {
    var o;
    const a = new Qu(e, t, r, i);
    return m((o = a), Gn, yp).call(o), a;
  }
}
(mn = new WeakMap()),
  (gn = new WeakMap()),
  (ls = new WeakMap()),
  (wn = new WeakMap()),
  (Gn = new WeakSet()),
  (wp = async function (e, t) {
    switch (e.type) {
      case "undefined":
        return { type: "undefined" };
      case "boolean":
        return { type: "boolean", value: e.value };
      case "string":
        return { type: "string", value: e.value };
      case "number":
        return { type: "number", value: e.unserializableValue ?? e.value };
      case "bigint":
        if (
          e.unserializableValue !== void 0 &&
          e.unserializableValue[e.unserializableValue.length - 1] === "n"
        )
          return { type: e.type, value: e.unserializableValue.slice(0, -1) };
        break;
      case "object":
        if (e.subtype === "null") return { type: "null" };
        break;
    }
    return await t.serializeCdpObject(e, "none");
  }),
  (yp = function () {
    s(this, ls).cdpClient.on("Runtime.consoleAPICalled", (e) => {
      var i;
      const t = s(this, gn).findRealm({
        cdpSessionId: s(this, ls).cdpSessionId,
        executionContextId: e.executionContextId,
      });
      if (t === void 0) {
        (i = s(this, wn)) == null || i.call(this, El.LogType.cdp, e);
        return;
      }
      const r = Promise.all(
        e.args.map((a) => m(this, Gn, wp).call(this, a, t))
      );
      for (const a of t.associatedBrowsingContexts)
        s(this, mn).registerPromiseEvent(
          r.then(
            (o) => ({
              kind: "success",
              value: {
                type: "event",
                method: wo.ChromiumBidi.Log.EventNames.LogEntryAdded,
                params: {
                  level: Oy(e.type),
                  source: t.source,
                  text: (0, Ny.getRemoteValuesText)(o, !0),
                  timestamp: Math.round(e.timestamp),
                  stackTrace: Sl(e.stackTrace),
                  type: "console",
                  method: jy(e.type),
                  args: o,
                },
              },
            }),
            (o) => ({ kind: "error", error: o })
          ),
          a.id,
          wo.ChromiumBidi.Log.EventNames.LogEntryAdded
        );
    }),
      s(this, ls).cdpClient.on("Runtime.exceptionThrown", (e) => {
        var r, i;
        const t = s(this, gn).findRealm({
          cdpSessionId: s(this, ls).cdpSessionId,
          executionContextId: e.exceptionDetails.executionContextId,
        });
        if (t === void 0) {
          (r = s(this, wn)) == null || r.call(this, El.LogType.cdp, e);
          return;
        }
        for (const a of t.associatedBrowsingContexts)
          s(this, mn).registerPromiseEvent(
            m((i = Qu), nc, vp)
              .call(i, e, t)
              .then(
                (o) => ({
                  kind: "success",
                  value: {
                    type: "event",
                    method: wo.ChromiumBidi.Log.EventNames.LogEntryAdded,
                    params: {
                      level: "error",
                      source: t.source,
                      text: o,
                      timestamp: Math.round(e.timestamp),
                      stackTrace: Sl(e.exceptionDetails.stackTrace),
                      type: "javascript",
                    },
                  },
                }),
                (o) => ({ kind: "error", error: o })
              ),
            a.id,
            wo.ChromiumBidi.Log.EventNames.LogEntryAdded
          );
      });
  }),
  (nc = new WeakSet()),
  (vp = async function (e, t) {
    return e.exceptionDetails.exception
      ? t === void 0
        ? JSON.stringify(e.exceptionDetails.exception)
        : await t.stringifyObject(e.exceptionDetails.exception)
      : e.exceptionDetails.text;
  }),
  u(Ld, nc);
Xc.LogManager = Ld;
Qu = Ld;
Object.defineProperty(Gc, "__esModule", { value: !0 });
Gc.CdpTarget = void 0;
const Pl = Se,
  My = ei,
  yo = je,
  Fy = Zn,
  Ay = Xc;
var na,
  me,
  ia,
  aa,
  Js,
  yn,
  hs,
  vn,
  bn,
  oa,
  At,
  Cn,
  xn,
  ps,
  Ys,
  De,
  bp,
  ed,
  To,
  Cp,
  xp;
const Kd = class Kd {
  constructor(e, t, r, i, a, o, c, l, d, p) {
    u(this, De);
    u(this, na);
    u(this, me);
    u(this, ia);
    u(this, aa);
    u(this, Js);
    u(this, yn);
    u(this, hs);
    u(this, vn);
    u(this, bn, new My.Deferred());
    u(this, oa);
    u(this, At);
    u(this, Cn, !1);
    u(this, xn, !1);
    u(this, ps, !1);
    u(this, Ys, { request: !1, response: !1, auth: !1 });
    f(this, na, e),
      f(this, me, t),
      f(this, ia, r),
      f(this, Js, i),
      f(this, aa, a),
      f(this, yn, o),
      f(this, vn, l),
      f(this, hs, c),
      f(this, oa, d),
      f(this, At, p);
  }
  static create(e, t, r, i, a, o, c, l, d, p) {
    var w, b;
    const h = new Kd(e, t, r, a, i, o, c, l, d, p);
    return (
      Ay.LogManager.create(h, i, a, p),
      m((w = h), De, Cp).call(w),
      m((b = h), De, bp).call(b),
      h
    );
  }
  get unblocked() {
    return s(this, bn);
  }
  get id() {
    return s(this, na);
  }
  get cdpClient() {
    return s(this, me);
  }
  get browserCdpClient() {
    return s(this, ia);
  }
  get cdpSessionId() {
    return s(this, me).sessionId;
  }
  async toggleFetchIfNeeded() {
    const e = s(this, vn).getInterceptionStages(this.topLevelId);
    if (
      !s(this, ps) ||
      (s(this, Ys).request === e.request &&
        s(this, Ys).response === e.response &&
        s(this, Ys).auth === e.auth)
    )
      return;
    const t = [];
    f(this, Ys, e),
      (e.request || e.auth) &&
        t.push({ urlPattern: "*", requestStage: "Request" }),
      e.response && t.push({ urlPattern: "*", requestStage: "Response" }),
      t.length
        ? await s(this, me).sendCommand("Fetch.enable", {
            patterns: t,
            handleAuthRequests: e.auth,
          })
        : await s(this, me).sendCommand("Fetch.disable");
  }
  async toggleNetworkIfNeeded() {
    var t;
    const e = this.isSubscribedTo(Pl.BiDiModule.Network);
    if (e !== s(this, ps)) {
      f(this, ps, e);
      try {
        await Promise.all([
          s(this, me)
            .sendCommand(e ? "Network.enable" : "Network.disable")
            .then(async () => await this.toggleSetCacheDisabled()),
          this.toggleFetchIfNeeded(),
        ]);
      } catch (r) {
        if (
          ((t = s(this, At)) == null || t.call(this, yo.LogType.debugError, r),
          f(this, ps, !e),
          !m(this, De, To).call(this, r))
        )
          throw r;
      }
    }
  }
  async toggleSetCacheDisabled(e) {
    var i;
    const t = s(this, vn).defaultCacheBehavior === "bypass",
      r = e ?? t;
    if (!(!s(this, ps) || s(this, xn) === r)) {
      f(this, xn, r);
      try {
        await s(this, me).sendCommand("Network.setCacheDisabled", {
          cacheDisabled: r,
        });
      } catch (a) {
        if (
          ((i = s(this, At)) == null || i.call(this, yo.LogType.debugError, a),
          f(this, xn, !r),
          !m(this, De, To).call(this, a))
        )
          throw a;
      }
    }
  }
  async toggleDeviceAccessIfNeeded() {
    var t;
    const e = this.isSubscribedTo(Pl.BiDiModule.Bluetooth);
    if (s(this, Cn) !== e) {
      f(this, Cn, e);
      try {
        await s(this, me).sendCommand(
          e ? "DeviceAccess.enable" : "DeviceAccess.disable"
        );
      } catch (r) {
        if (
          ((t = s(this, At)) == null || t.call(this, yo.LogType.debugError, r),
          f(this, Cn, !e),
          !m(this, De, To).call(this, r))
        )
          throw r;
      }
    }
  }
  getChannels() {
    return s(this, yn)
      .find()
      .flatMap((e) => e.channels);
  }
  get topLevelId() {
    return s(this, hs).findTopLevelContextId(this.id) ?? this.id;
  }
  isSubscribedTo(e) {
    return s(this, Js).subscriptionManager.isSubscribedTo(e, this.topLevelId);
  }
};
(na = new WeakMap()),
  (me = new WeakMap()),
  (ia = new WeakMap()),
  (aa = new WeakMap()),
  (Js = new WeakMap()),
  (yn = new WeakMap()),
  (hs = new WeakMap()),
  (vn = new WeakMap()),
  (bn = new WeakMap()),
  (oa = new WeakMap()),
  (At = new WeakMap()),
  (Cn = new WeakMap()),
  (xn = new WeakMap()),
  (ps = new WeakMap()),
  (Ys = new WeakMap()),
  (De = new WeakSet()),
  (bp = async function () {
    var e;
    try {
      await Promise.all([
        s(this, me).sendCommand("Page.enable"),
        s(this, me)
          .sendCommand("Page.getFrameTree")
          .then((t) => m(this, De, ed).call(this, t.frameTree)),
        s(this, me).sendCommand("Runtime.enable"),
        s(this, me).sendCommand("Page.setLifecycleEventsEnabled", {
          enabled: !0,
        }),
        this.toggleNetworkIfNeeded(),
        s(this, me).sendCommand("Target.setAutoAttach", {
          autoAttach: !0,
          waitForDebuggerOnStart: !0,
          flatten: !0,
        }),
        m(this, De, xp).call(this),
        s(this, me).sendCommand("Runtime.runIfWaitingForDebugger"),
        this.toggleDeviceAccessIfNeeded(),
      ]);
    } catch (t) {
      if (
        ((e = s(this, At)) == null ||
          e.call(this, yo.LogType.debugError, "Failed to unblock target", t),
        !s(this, me).isCloseError(t))
      ) {
        s(this, bn).resolve({ kind: "error", error: t });
        return;
      }
    }
    s(this, bn).resolve({ kind: "success", value: void 0 });
  }),
  (ed = function (e) {
    var i;
    const t = e.frame,
      r = s(this, hs).findContext(t.id);
    if (
      (r !== void 0 &&
        r.parentId === null &&
        t.parentId !== null &&
        t.parentId !== void 0 &&
        (r.parentId = t.parentId),
      r === void 0 && t.parentId !== void 0)
    ) {
      const a = s(this, hs).getContext(t.parentId);
      Fy.BrowsingContextImpl.create(
        t.id,
        t.parentId,
        a.userContext,
        a.cdpTarget,
        s(this, Js),
        s(this, hs),
        s(this, aa),
        t.url,
        void 0,
        s(this, oa),
        s(this, At)
      );
    }
    (i = e.childFrames) == null || i.map((a) => m(this, De, ed).call(this, a));
  }),
  (To = function (e) {
    const t = e;
    return (
      t.code === -32001 && t.message === "Session with given id not found."
    );
  }),
  (Cp = function () {
    s(this, me).on("*", (e, t) => {
      typeof e == "string" &&
        s(this, Js).registerEvent(
          {
            type: "event",
            method: `cdp.${e}`,
            params: { event: e, params: t, session: this.cdpSessionId },
          },
          this.id
        );
    });
  }),
  (xp = async function () {
    await Promise.all(
      s(this, yn)
        .find({ targetId: this.topLevelId, global: !0 })
        .map((e) => e.initInTarget(this, !0))
    );
  });
let Zu = Kd;
Gc.CdpTarget = Zu;
Object.defineProperty(zc, "__esModule", { value: !0 });
zc.CdpTargetManager = void 0;
const $y = je,
  bu = Zn,
  By = Vc,
  Ly = Gc,
  _l = {
    service_worker: "service-worker",
    shared_worker: "shared-worker",
    worker: "dedicated-worker",
  };
var ca,
  ua,
  En,
  Sn,
  fs,
  Ae,
  Pn,
  da,
  _n,
  et,
  la,
  $t,
  Qs,
  Q,
  td,
  Ep,
  Sp,
  Pp,
  _p,
  Ro,
  ha,
  sd,
  kp,
  Ip,
  Tp;
class Uy {
  constructor(e, t, r, i, a, o, c, l, d, p, h, w) {
    u(this, Q);
    u(this, ca);
    u(this, ua);
    u(this, En, new Set());
    u(this, Sn);
    u(this, fs);
    u(this, Ae);
    u(this, Pn);
    u(this, da);
    u(this, _n);
    u(this, et);
    u(this, la);
    u(this, $t);
    u(this, Qs);
    u(this, ha, new Map());
    f(this, ua, e),
      f(this, ca, t),
      s(this, En).add(r),
      f(this, Sn, r),
      f(this, fs, i),
      f(this, Ae, a),
      f(this, _n, d),
      f(this, Pn, c),
      f(this, da, l),
      f(this, et, o),
      f(this, la, p),
      f(this, Qs, h),
      f(this, $t, w),
      m(this, Q, td).call(this, t);
  }
}
(ca = new WeakMap()),
  (ua = new WeakMap()),
  (En = new WeakMap()),
  (Sn = new WeakMap()),
  (fs = new WeakMap()),
  (Ae = new WeakMap()),
  (Pn = new WeakMap()),
  (da = new WeakMap()),
  (_n = new WeakMap()),
  (et = new WeakMap()),
  (la = new WeakMap()),
  ($t = new WeakMap()),
  (Qs = new WeakMap()),
  (Q = new WeakSet()),
  (td = function (e) {
    e.on("Target.attachedToTarget", (t) => {
      m(this, Q, _p).call(this, t, e);
    }),
      e.on("Target.detachedFromTarget", m(this, Q, kp).bind(this)),
      e.on("Target.targetInfoChanged", m(this, Q, Ip).bind(this)),
      e.on("Inspector.targetCrashed", () => {
        m(this, Q, Tp).call(this, e);
      }),
      e.on("Page.frameAttached", m(this, Q, Ep).bind(this)),
      e.on("Page.frameDetached", m(this, Q, Sp).bind(this)),
      e.on("Page.frameSubtreeWillBeDetached", m(this, Q, Pp).bind(this));
  }),
  (Ep = function (e) {
    const t = s(this, Ae).findContext(e.parentFrameId);
    t !== void 0 &&
      bu.BrowsingContextImpl.create(
        e.frameId,
        e.parentFrameId,
        t.userContext,
        t.cdpTarget,
        s(this, fs),
        s(this, Ae),
        s(this, et),
        "about:blank",
        void 0,
        s(this, Qs),
        s(this, $t)
      );
  }),
  (Sp = function (e) {
    var t;
    e.reason !== "swap" &&
      ((t = s(this, Ae).findContext(e.frameId)) == null || t.dispose(!0));
  }),
  (Pp = function (e) {
    var t;
    (t = s(this, Ae).findContext(e.frameId)) == null || t.dispose(!0);
  }),
  (_p = function (e, t) {
    const { sessionId: r, targetInfo: i } = e,
      a = s(this, ua).getCdpClient(r),
      o = async () => {
        await a
          .sendCommand("Runtime.runIfWaitingForDebugger")
          .then(() => t.sendCommand("Target.detachFromTarget", e))
          .catch((c) => {
            var l;
            return (l = s(this, $t)) == null
              ? void 0
              : l.call(this, $y.LogType.debugError, c);
          });
      };
    if (s(this, Sn) !== i.targetId) {
      const c =
        i.type === "service_worker"
          ? `${t.sessionId}_${i.targetId}`
          : i.targetId;
      if (s(this, En).has(c)) return;
      s(this, En).add(c);
    }
    switch (i.type) {
      case "page":
      case "iframe": {
        if (s(this, Sn) === i.targetId) {
          o();
          return;
        }
        const c = m(this, Q, Ro).call(this, a, i),
          l = s(this, Ae).findContext(i.targetId);
        if (l && i.type === "iframe") l.updateCdpTarget(c);
        else {
          const d =
            i.browserContextId && i.browserContextId !== s(this, la)
              ? i.browserContextId
              : "default";
          bu.BrowsingContextImpl.create(
            i.targetId,
            null,
            d,
            c,
            s(this, fs),
            s(this, Ae),
            s(this, et),
            i.url === "" ? "about:blank" : i.url,
            i.openerFrameId ?? i.openerId,
            s(this, Qs),
            s(this, $t)
          );
        }
        return;
      }
      case "service_worker":
      case "worker": {
        const c = s(this, et).findRealm({ cdpSessionId: t.sessionId });
        if (!c) {
          o();
          return;
        }
        const l = m(this, Q, Ro).call(this, a, i);
        m(this, Q, sd).call(this, _l[i.type], l, c);
        return;
      }
      case "shared_worker": {
        const c = m(this, Q, Ro).call(this, a, i);
        m(this, Q, sd).call(this, _l[i.type], c);
        return;
      }
    }
    o();
  }),
  (Ro = function (e, t) {
    m(this, Q, td).call(this, e);
    const r = Ly.CdpTarget.create(
      t.targetId,
      e,
      s(this, ca),
      s(this, et),
      s(this, fs),
      s(this, _n),
      s(this, Ae),
      s(this, Pn),
      s(this, Qs),
      s(this, $t)
    );
    return (
      s(this, Pn).onCdpTargetCreated(r), s(this, da).onCdpTargetCreated(r), r
    );
  }),
  (ha = new WeakMap()),
  (sd = function (e, t, r) {
    t.cdpClient.on("Runtime.executionContextCreated", (i) => {
      const { uniqueId: a, id: o, origin: c } = i.context,
        l = new By.WorkerRealm(
          t.cdpClient,
          s(this, fs),
          o,
          s(this, $t),
          (0, bu.serializeOrigin)(c),
          r ? [r] : [],
          a,
          s(this, et),
          e
        );
      s(this, ha).set(t.cdpSessionId, l);
    });
  }),
  (kp = function ({ sessionId: e, targetId: t }) {
    t &&
      s(this, _n)
        .find({ targetId: t })
        .map((a) => {
          a.dispose(t);
        });
    const r = s(this, Ae).findContextBySession(e);
    if (r) {
      r.dispose(!0);
      return;
    }
    const i = s(this, ha).get(e);
    i && s(this, et).deleteRealms({ cdpSessionId: i.cdpClient.sessionId });
  }),
  (Ip = function (e) {
    const t = s(this, Ae).findContext(e.targetInfo.targetId);
    t && t.onTargetInfoChanged(e);
  }),
  (Tp = function (e) {
    const t = s(this, et).findRealms({ cdpSessionId: e.sessionId });
    for (const r of t) r.dispose();
  });
zc.CdpTargetManager = Uy;
var Yc = {};
Object.defineProperty(Yc, "__esModule", { value: !0 });
Yc.BrowsingContextStorage = void 0;
const kl = Z;
var yt;
class qy {
  constructor() {
    u(this, yt, new Map());
  }
  getTopLevelContexts() {
    return this.getAllContexts().filter((e) => e.isTopLevelContext());
  }
  getAllContexts() {
    return Array.from(s(this, yt).values());
  }
  deleteContextById(e) {
    s(this, yt).delete(e);
  }
  deleteContext(e) {
    s(this, yt).delete(e.id);
  }
  addContext(e) {
    s(this, yt).set(e.id, e);
  }
  hasContext(e) {
    return s(this, yt).has(e);
  }
  findContext(e) {
    return s(this, yt).get(e);
  }
  findTopLevelContextId(e) {
    if (e === null) return null;
    const t = this.findContext(e),
      r = (t == null ? void 0 : t.parentId) ?? null;
    return r === null ? e : this.findTopLevelContextId(r);
  }
  findContextBySession(e) {
    for (const t of s(this, yt).values())
      if (t.cdpTarget.cdpSessionId === e) return t;
  }
  getContext(e) {
    const t = this.findContext(e);
    if (t === void 0)
      throw new kl.NoSuchFrameException(`Context ${e} not found`);
    return t;
  }
  verifyTopLevelContextsList(e) {
    const t = new Set();
    if (!e) return t;
    for (const r of e) {
      const i = this.getContext(r);
      if (i.isTopLevelContext()) t.add(i);
      else
        throw new kl.InvalidArgumentException(
          `Non top-level context '${r}' given.`
        );
    }
    return t;
  }
}
yt = new WeakMap();
Yc.BrowsingContextStorage = qy;
var Qc = {},
  Zc = {},
  Do;
Object.defineProperty(Zc, "__esModule", { value: !0 });
Zc.NetworkRequest = void 0;
const Me = Z,
  kr = Gt,
  Il = ei,
  Hy = je,
  ee = he,
  Ky = new RegExp('(?<=realm=").*(?=")');
var kn,
  ge,
  $e,
  ms,
  In,
  L,
  vt,
  Tn,
  $,
  pa,
  Zs,
  er,
  fa,
  tr,
  j,
  rd,
  Rp,
  Dp,
  Np,
  Op,
  No,
  Or,
  nd,
  jp,
  Mp,
  Fp,
  id,
  jr,
  Dt,
  Oo,
  ad,
  Mr,
  Fr,
  Ar,
  jo,
  Ap,
  $p,
  Bp,
  Lp,
  Up,
  Mo,
  ic,
  qp;
class Ho {
  constructor(e, t, r, i, a = 0, o) {
    u(this, j);
    u(this, kn);
    u(this, ge);
    u(this, $e);
    u(this, ms, !1);
    u(this, In);
    u(this, L, {});
    u(this, vt);
    u(this, Tn);
    u(this, $, {});
    u(this, pa);
    u(this, Zs);
    u(this, er);
    u(this, fa);
    u(this, tr, {
      [Me.ChromiumBidi.Network.EventNames.AuthRequired]: !1,
      [Me.ChromiumBidi.Network.EventNames.BeforeRequestSent]: !1,
      [Me.ChromiumBidi.Network.EventNames.FetchError]: !1,
      [Me.ChromiumBidi.Network.EventNames.ResponseCompleted]: !1,
      [Me.ChromiumBidi.Network.EventNames.ResponseStarted]: !1,
    });
    F(this, "waitNextPhase", new Il.Deferred());
    f(this, kn, e),
      f(this, pa, t),
      f(this, Zs, r),
      f(this, er, i),
      f(this, In, a),
      f(this, fa, o);
  }
  get id() {
    return s(this, kn);
  }
  get fetchId() {
    return s(this, ge);
  }
  get interceptPhase() {
    return s(this, $e);
  }
  get url() {
    var r, i, a, o, c, l, d, p;
    const e =
      ((r = s(this, L).info) == null ? void 0 : r.request.urlFragment) ??
      ((i = s(this, L).paused) == null ? void 0 : i.request.urlFragment) ??
      "";
    return `${
      ((a = s(this, $).info) == null ? void 0 : a.url) ??
      ((o = s(this, $).paused) == null ? void 0 : o.request.url) ??
      ((c = s(this, vt)) == null ? void 0 : c.url) ??
      ((l = s(this, L).auth) == null ? void 0 : l.request.url) ??
      ((d = s(this, L).info) == null ? void 0 : d.request.url) ??
      ((p = s(this, L).paused) == null ? void 0 : p.request.url) ??
      Do.unknownParameter
    }${e}`;
  }
  get redirectCount() {
    return s(this, In);
  }
  get cdpTarget() {
    return s(this, er);
  }
  get cdpClient() {
    return s(this, er).cdpClient;
  }
  isRedirecting() {
    return !!s(this, L).info;
  }
  handleRedirect(e) {
    (s(this, $).hasExtraInfo = !1),
      (s(this, $).info = e.redirectResponse),
      m(this, j, Dt).call(this, { wasRedirected: !0 });
  }
  onRequestWillBeSentEvent(e) {
    (s(this, L).info = e), m(this, j, Dt).call(this);
  }
  onRequestWillBeSentExtraInfoEvent(e) {
    (s(this, L).extraInfo = e), m(this, j, Dt).call(this);
  }
  onResponseReceivedExtraInfoEvent(e) {
    (e.statusCode >= 300 &&
      e.statusCode <= 399 &&
      s(this, L).info &&
      e.headers.location === s(this, L).info.request.url) ||
      ((s(this, $).extraInfo = e), m(this, j, Dt).call(this));
  }
  onResponseReceivedEvent(e) {
    (s(this, $).hasExtraInfo = e.hasExtraInfo),
      (s(this, $).info = e.response),
      m(this, j, Dt).call(this);
  }
  onServedFromCache() {
    f(this, ms, !0), m(this, j, Dt).call(this);
  }
  onLoadingFailedEvent(e) {
    m(this, j, Dt).call(this, { hasFailed: !0 }),
      m(this, j, Fr).call(this, () => ({
        method: Me.ChromiumBidi.Network.EventNames.FetchError,
        params: { ...m(this, j, Ar).call(this), errorText: e.errorText },
      }));
  }
  async failRequest(e) {
    (0, kr.assert)(s(this, ge), "Network Interception not set-up."),
      await this.cdpClient.sendCommand("Fetch.failRequest", {
        requestId: s(this, ge),
        errorReason: e,
      }),
      f(this, $e, void 0);
  }
  onRequestPaused(e) {
    f(this, ge, e.requestId),
      e.responseStatusCode || e.responseErrorReason
        ? ((s(this, $).paused = e),
          m(this, j, jr).call(this, "responseStarted") &&
          !s(this, tr)[Me.ChromiumBidi.Network.EventNames.ResponseStarted] &&
          s(this, ge) !== this.id
            ? f(this, $e, "responseStarted")
            : m(this, j, ad).call(this))
        : ((s(this, L).paused = e),
          m(this, j, jr).call(this, "beforeRequestSent") &&
          !s(this, tr)[Me.ChromiumBidi.Network.EventNames.BeforeRequestSent] &&
          s(this, ge) !== this.id
            ? f(this, $e, "beforeRequestSent")
            : m(this, j, Oo).call(this)),
      m(this, j, Dt).call(this);
  }
  onAuthRequired(e) {
    f(this, ge, e.requestId),
      (s(this, L).auth = e),
      m(this, j, jr).call(this, "authRequired") && s(this, ge) !== this.id
        ? f(this, $e, "authRequired")
        : m(this, j, Mr).call(this, { response: "Default" }),
      m(this, j, Fr).call(this, () => ({
        method: Me.ChromiumBidi.Network.EventNames.AuthRequired,
        params: {
          ...m(this, j, Ar).call(this, "authRequired"),
          response: m(this, j, jo).call(this),
        },
      }));
  }
  async continueRequest(e = {}) {
    const t = m(this, j, Mo).call(this, e.headers, e.cookies),
      r = (0, ee.cdpFetchHeadersFromBidiNetworkHeaders)(t),
      i = Tl(e.body);
    await m(this, j, Oo).call(this, {
      url: e.url,
      method: e.method,
      headers: r,
      postData: i,
    }),
      f(this, vt, {
        url: e.url,
        method: e.method,
        headers: e.headers,
        cookies: e.cookies,
        bodySize: zy(e.body),
      });
  }
  async continueResponse(e = {}) {
    var t, r, i;
    if (this.interceptPhase === "authRequired")
      if (e.credentials)
        await Promise.all([
          this.waitNextPhase,
          await m(this, j, Mr).call(this, {
            response: "ProvideCredentials",
            username: e.credentials.username,
            password: e.credentials.password,
          }),
        ]);
      else
        return await m(this, j, Mr).call(this, {
          response: "ProvideCredentials",
        });
    if (s(this, $e) === "responseStarted") {
      const a = m(this, j, Mo).call(this, e.headers, e.cookies),
        o = (0, ee.cdpFetchHeadersFromBidiNetworkHeaders)(a);
      await m(this, j, ad).call(this, {
        responseCode:
          e.statusCode ??
          ((t = s(this, $).paused) == null ? void 0 : t.responseStatusCode),
        responsePhrase:
          e.reasonPhrase ??
          ((r = s(this, $).paused) == null ? void 0 : r.responseStatusText),
        responseHeaders:
          o ?? ((i = s(this, $).paused) == null ? void 0 : i.responseHeaders),
      }),
        f(this, Tn, { statusCode: e.statusCode, headers: a });
    }
  }
  async continueWithAuth(e) {
    let t, r;
    if (e.action === "provideCredentials") {
      const { credentials: a } = e;
      (t = a.username), (r = a.password);
    }
    const i = (0,
    ee.cdpAuthChallengeResponseFromBidiAuthContinueWithAuthAction)(e.action);
    await m(this, j, Mr).call(this, { response: i, username: t, password: r });
  }
  async provideResponse(e) {
    if (
      ((0, kr.assert)(s(this, ge), "Network Interception not set-up."),
      this.interceptPhase === "authRequired")
    )
      return await m(this, j, Mr).call(this, {
        response: "ProvideCredentials",
      });
    if (!e.body && !e.headers) return await m(this, j, Oo).call(this);
    const t = m(this, j, Mo).call(this, e.headers, e.cookies),
      r = (0, ee.cdpFetchHeadersFromBidiNetworkHeaders)(t),
      i = e.statusCode ?? s(this, j, Or) ?? 200;
    await this.cdpClient.sendCommand("Fetch.fulfillRequest", {
      requestId: s(this, ge),
      responseCode: i,
      responsePhrase: e.reasonPhrase,
      responseHeaders: r,
      body: Tl(e.body),
    }),
      f(this, $e, void 0);
  }
}
(kn = new WeakMap()),
  (ge = new WeakMap()),
  ($e = new WeakMap()),
  (ms = new WeakMap()),
  (In = new WeakMap()),
  (L = new WeakMap()),
  (vt = new WeakMap()),
  (Tn = new WeakMap()),
  ($ = new WeakMap()),
  (pa = new WeakMap()),
  (Zs = new WeakMap()),
  (er = new WeakMap()),
  (fa = new WeakMap()),
  (tr = new WeakMap()),
  (j = new WeakSet()),
  (rd = function () {
    return this.url.startsWith("data:");
  }),
  (Rp = function () {
    var e, t, r, i, a;
    return (
      ((e = s(this, vt)) == null ? void 0 : e.method) ??
      ((t = s(this, L).info) == null ? void 0 : t.request.method) ??
      ((r = s(this, L).paused) == null ? void 0 : r.request.method) ??
      ((i = s(this, L).auth) == null ? void 0 : i.request.method) ??
      ((a = s(this, $).paused) == null ? void 0 : a.request.method)
    );
  }),
  (Dp = function () {
    return !s(this, L).info ||
      !s(this, L).info.loaderId ||
      s(this, L).info.loaderId !== s(this, L).info.requestId
      ? null
      : s(this, Zs).getNavigationId(s(this, j, No) ?? void 0);
  }),
  (Np = function () {
    let e = [];
    return (
      s(this, L).extraInfo &&
        (e = s(this, L)
          .extraInfo.associatedCookies.filter(
            ({ blockedReasons: t }) => !Array.isArray(t) || t.length === 0
          )
          .map(({ cookie: t }) => (0, ee.cdpToBiDiCookie)(t))),
      e
    );
  }),
  (Op = function () {
    var t, r;
    let e = 0;
    return (
      typeof ((t = s(this, vt)) == null ? void 0 : t.bodySize) == "number"
        ? (e = s(this, vt).bodySize)
        : (e = (0, ee.bidiBodySizeFromCdpPostDataEntries)(
            ((r = s(this, L).info) == null
              ? void 0
              : r.request.postDataEntries) ?? []
          )),
      e
    );
  }),
  (No = function () {
    var e, t, r, i;
    return (
      ((e = s(this, $).paused) == null ? void 0 : e.frameId) ??
      ((t = s(this, L).info) == null ? void 0 : t.frameId) ??
      ((r = s(this, L).paused) == null ? void 0 : r.frameId) ??
      ((i = s(this, L).auth) == null ? void 0 : i.frameId) ??
      null
    );
  }),
  (Or = function () {
    var e, t, r, i;
    return (
      ((e = s(this, Tn)) == null ? void 0 : e.statusCode) ??
      ((t = s(this, $).paused) == null ? void 0 : t.responseStatusCode) ??
      ((r = s(this, $).extraInfo) == null ? void 0 : r.statusCode) ??
      ((i = s(this, $).info) == null ? void 0 : i.status)
    );
  }),
  (nd = function () {
    var t, r, i;
    let e = [];
    return (
      (t = s(this, vt)) != null && t.headers
        ? (e = s(this, vt).headers)
        : (e = [
            ...(0, ee.bidiNetworkHeadersFromCdpNetworkHeaders)(
              (r = s(this, L).info) == null ? void 0 : r.request.headers
            ),
            ...(0, ee.bidiNetworkHeadersFromCdpNetworkHeaders)(
              (i = s(this, L).extraInfo) == null ? void 0 : i.headers
            ),
          ]),
      e
    );
  }),
  (jp = function () {
    var r;
    if (!s(this, $).info || !(s(this, j, Or) === 401 || s(this, j, Or) === 407))
      return;
    const e =
        s(this, j, Or) === 401 ? "WWW-Authenticate" : "Proxy-Authenticate",
      t = [];
    for (const [i, a] of Object.entries(s(this, $).info.headers))
      i.localeCompare(e, void 0, { sensitivity: "base" }) === 0 &&
        t.push({
          scheme: a.split(" ").at(0) ?? "",
          realm: ((r = a.match(Ky)) == null ? void 0 : r.at(0)) ?? "",
        });
    return t;
  }),
  (Mp = function () {
    var e, t, r, i, a, o, c, l, d, p, h, w, b, x, C, y, v, k, P, T, D, N;
    return {
      timeOrigin: (0, ee.getTiming)(
        (t = (e = s(this, $).info) == null ? void 0 : e.timing) == null
          ? void 0
          : t.requestTime
      ),
      requestTime: (0, ee.getTiming)(
        (i = (r = s(this, $).info) == null ? void 0 : r.timing) == null
          ? void 0
          : i.requestTime
      ),
      redirectStart: 0,
      redirectEnd: 0,
      fetchStart: (0, ee.getTiming)(
        (o = (a = s(this, $).info) == null ? void 0 : a.timing) == null
          ? void 0
          : o.requestTime
      ),
      dnsStart: (0, ee.getTiming)(
        (l = (c = s(this, $).info) == null ? void 0 : c.timing) == null
          ? void 0
          : l.dnsStart
      ),
      dnsEnd: (0, ee.getTiming)(
        (p = (d = s(this, $).info) == null ? void 0 : d.timing) == null
          ? void 0
          : p.dnsEnd
      ),
      connectStart: (0, ee.getTiming)(
        (w = (h = s(this, $).info) == null ? void 0 : h.timing) == null
          ? void 0
          : w.connectStart
      ),
      connectEnd: (0, ee.getTiming)(
        (x = (b = s(this, $).info) == null ? void 0 : b.timing) == null
          ? void 0
          : x.connectEnd
      ),
      tlsStart: (0, ee.getTiming)(
        (y = (C = s(this, $).info) == null ? void 0 : C.timing) == null
          ? void 0
          : y.sslStart
      ),
      requestStart: (0, ee.getTiming)(
        (k = (v = s(this, $).info) == null ? void 0 : v.timing) == null
          ? void 0
          : k.sendStart
      ),
      responseStart: (0, ee.getTiming)(
        (T = (P = s(this, $).info) == null ? void 0 : P.timing) == null
          ? void 0
          : T.receiveHeadersStart
      ),
      responseEnd: (0, ee.getTiming)(
        (N = (D = s(this, $).info) == null ? void 0 : D.timing) == null
          ? void 0
          : N.receiveHeadersEnd
      ),
    };
  }),
  (Fp = function () {
    this.waitNextPhase.resolve(), (this.waitNextPhase = new Il.Deferred());
  }),
  (id = function (e) {
    return s(this, er).isSubscribedTo(`network.${e}`)
      ? s(this, Zs).getInterceptsForPhase(this, e)
      : new Set();
  }),
  (jr = function (e) {
    return m(this, j, id).call(this, e).size > 0;
  }),
  (Dt = function (e = {}) {
    const t =
        e.wasRedirected ||
        e.hasFailed ||
        m(this, j, rd).call(this) ||
        !!s(this, L).extraInfo ||
        s(this, ms) ||
        !!(s(this, $).info && !s(this, $).hasExtraInfo),
      r = m(this, j, rd).call(this) || s(this, ms),
      i = !r && m(this, j, jr).call(this, "beforeRequestSent"),
      a = !i || (i && !!s(this, L).paused);
    s(this, L).info &&
      (i ? a : t) &&
      m(this, j, Fr).call(this, m(this, j, $p).bind(this));
    const o =
        !!s(this, $).extraInfo ||
        s(this, ms) ||
        !!(s(this, $).info && !s(this, $).hasExtraInfo),
      c = !r && m(this, j, jr).call(this, "responseStarted");
    (s(this, $).info || (c && s(this, $).paused)) &&
      m(this, j, Fr).call(this, m(this, j, Bp).bind(this));
    const l = !c || (c && !!s(this, $).paused);
    s(this, $).info &&
      o &&
      l &&
      (m(this, j, Fr).call(this, m(this, j, Lp).bind(this)),
      s(this, Zs).deleteRequest(this.id));
  }),
  (Oo = async function (e = {}) {
    (0, kr.assert)(s(this, ge), "Network Interception not set-up."),
      await this.cdpClient.sendCommand("Fetch.continueRequest", {
        requestId: s(this, ge),
        url: e.url,
        method: e.method,
        headers: e.headers,
        postData: e.postData,
      }),
      f(this, $e, void 0);
  }),
  (ad = async function ({
    responseCode: e,
    responsePhrase: t,
    responseHeaders: r,
  } = {}) {
    (0, kr.assert)(s(this, ge), "Network Interception not set-up."),
      await this.cdpClient.sendCommand("Fetch.continueResponse", {
        requestId: s(this, ge),
        responseCode: e,
        responsePhrase: t,
        responseHeaders: r,
      }),
      f(this, $e, void 0);
  }),
  (Mr = async function (e) {
    (0, kr.assert)(s(this, ge), "Network Interception not set-up."),
      await this.cdpClient.sendCommand("Fetch.continueWithAuth", {
        requestId: s(this, ge),
        authChallengeResponse: e,
      }),
      f(this, $e, void 0);
  }),
  (Fr = function (e) {
    var r;
    let t;
    try {
      t = e();
    } catch (i) {
      (r = s(this, fa)) == null || r.call(this, Hy.LogType.debugError, i);
      return;
    }
    m(this, j, Up).call(this) ||
      (s(this, tr)[t.method] &&
        t.method !== Me.ChromiumBidi.Network.EventNames.AuthRequired) ||
      (m(this, j, Fp).call(this),
      (s(this, tr)[t.method] = !0),
      s(this, pa).registerEvent(
        Object.assign(t, { type: "event" }),
        s(this, j, No)
      ));
  }),
  (Ar = function (e) {
    var r;
    const t = { isBlocked: !1 };
    if (e) {
      const i = m(this, j, id).call(this, e);
      (t.isBlocked = i.size > 0), t.isBlocked && (t.intercepts = [...i]);
    }
    return {
      context: s(this, j, No),
      navigation: s(this, j, Dp),
      redirectCount: s(this, In),
      request: m(this, j, Ap).call(this),
      timestamp: Math.round(
        (0, ee.getTiming)((r = s(this, L).info) == null ? void 0 : r.wallTime) *
          1e3
      ),
      ...t,
    };
  }),
  (jo = function () {
    var r, i, a, o, c, l, d, p, h, w, b, x;
    (r = s(this, $).info) != null &&
      r.fromDiskCache &&
      (s(this, $).extraInfo = void 0);
    const e = [
        ...(0, ee.bidiNetworkHeadersFromCdpNetworkHeaders)(
          (i = s(this, $).info) == null ? void 0 : i.headers
        ),
        ...(0, ee.bidiNetworkHeadersFromCdpNetworkHeaders)(
          (a = s(this, $).extraInfo) == null ? void 0 : a.headers
        ),
      ],
      t = s(this, j, jp);
    return {
      url: this.url,
      protocol: ((o = s(this, $).info) == null ? void 0 : o.protocol) ?? "",
      status: s(this, j, Or) ?? -1,
      statusText:
        ((c = s(this, $).info) == null ? void 0 : c.statusText) ||
        ((l = s(this, $).paused) == null ? void 0 : l.responseStatusText) ||
        "",
      fromCache:
        ((d = s(this, $).info) == null ? void 0 : d.fromDiskCache) ||
        ((p = s(this, $).info) == null ? void 0 : p.fromPrefetchCache) ||
        s(this, ms),
      headers: ((h = s(this, Tn)) == null ? void 0 : h.headers) ?? e,
      mimeType: ((w = s(this, $).info) == null ? void 0 : w.mimeType) || "",
      bytesReceived:
        ((b = s(this, $).info) == null ? void 0 : b.encodedDataLength) || 0,
      headersSize: (0, ee.computeHeadersSize)(e),
      bodySize: 0,
      content: { size: 0 },
      ...(t ? { authChallenges: t } : {}),
      "goog:securityDetails":
        (x = s(this, $).info) == null ? void 0 : x.securityDetails,
    };
  }),
  (Ap = function () {
    var t, r, i, a, o;
    const e = s(this, j, nd);
    return {
      request: s(this, kn),
      url: this.url,
      method: s(this, j, Rp) ?? Do.unknownParameter,
      headers: e,
      cookies: s(this, j, Np),
      headersSize: (0, ee.computeHeadersSize)(e),
      bodySize: s(this, j, Op),
      timings: s(this, j, Mp),
      "goog:postData":
        (r = (t = s(this, L).info) == null ? void 0 : t.request) == null
          ? void 0
          : r.postData,
      "goog:hasPostData":
        (a = (i = s(this, L).info) == null ? void 0 : i.request) == null
          ? void 0
          : a.hasPostData,
      "goog:resourceType": (o = s(this, L).info) == null ? void 0 : o.type,
    };
  }),
  ($p = function () {
    var e;
    return (
      (0, kr.assert)(s(this, L).info, "RequestWillBeSentEvent is not set"),
      {
        method: Me.ChromiumBidi.Network.EventNames.BeforeRequestSent,
        params: {
          ...m(this, j, Ar).call(this, "beforeRequestSent"),
          initiator: {
            type: m((e = Do), ic, qp).call(e, s(this, L).info.initiator.type),
            columnNumber: s(this, L).info.initiator.columnNumber,
            lineNumber: s(this, L).info.initiator.lineNumber,
            stackTrace: s(this, L).info.initiator.stack,
            request: s(this, L).info.initiator.requestId,
          },
        },
      }
    );
  }),
  (Bp = function () {
    return {
      method: Me.ChromiumBidi.Network.EventNames.ResponseStarted,
      params: {
        ...m(this, j, Ar).call(this, "responseStarted"),
        response: m(this, j, jo).call(this),
      },
    };
  }),
  (Lp = function () {
    return {
      method: Me.ChromiumBidi.Network.EventNames.ResponseCompleted,
      params: {
        ...m(this, j, Ar).call(this),
        response: m(this, j, jo).call(this),
      },
    };
  }),
  (Up = function () {
    var t, r;
    const e = "/favicon.ico";
    return (
      ((t = s(this, L).paused) == null ? void 0 : t.request.url.endsWith(e)) ??
      ((r = s(this, L).info) == null ? void 0 : r.request.url.endsWith(e)) ??
      !1
    );
  }),
  (Mo = function (e, t) {
    if (!e && !t) return;
    let r = e;
    const i = (0, ee.networkHeaderFromCookieHeaders)(t);
    return (
      i && !r && (r = s(this, j, nd)),
      i &&
        r &&
        (r.filter(
          (a) =>
            a.name.localeCompare("cookie", void 0, { sensitivity: "base" }) !==
            0
        ),
        r.push(i)),
      r
    );
  }),
  (ic = new WeakSet()),
  (qp = function (e) {
    switch (e) {
      case "parser":
      case "script":
      case "preflight":
        return e;
      default:
        return "other";
    }
  }),
  u(Ho, ic),
  F(Ho, "unknownParameter", "UNKNOWN");
Zc.NetworkRequest = Ho;
Do = Ho;
function Tl(n) {
  let e;
  return (
    (n == null ? void 0 : n.type) === "string"
      ? (e = btoa(n.value))
      : (n == null ? void 0 : n.type) === "base64" && (e = n.value),
    e
  );
}
function zy(n) {
  return (n == null ? void 0 : n.type) === "string"
    ? n.value.length
    : (n == null ? void 0 : n.type) === "base64"
    ? atob(n.value).length
    : 0;
}
Object.defineProperty(Qc, "__esModule", { value: !0 });
Qc.NetworkStorage = void 0;
const Wy = Z,
  Vy = xr,
  Rl = Zc,
  Gy = he;
var ma, ga, wa, Bt, gs, ya, Xe, ct;
class Xy {
  constructor(e, t, r, i) {
    u(this, Xe);
    u(this, ma);
    u(this, ga);
    u(this, wa);
    u(this, Bt, new Map());
    u(this, gs, new Map());
    u(this, ya, "default");
    f(this, ma, t),
      f(this, ga, e),
      r.on("Target.detachedFromTarget", ({ sessionId: a }) => {
        this.disposeRequestMap(a);
      }),
      f(this, wa, i);
  }
  onCdpTargetCreated(e) {
    const t = e.cdpClient,
      r = [
        [
          "Network.requestWillBeSent",
          (i) => {
            const a = this.getRequestById(i.requestId);
            a && a.isRedirecting()
              ? (a.handleRedirect(i),
                this.deleteRequest(i.requestId),
                m(this, Xe, ct)
                  .call(this, i.requestId, e, a.redirectCount + 1)
                  .onRequestWillBeSentEvent(i))
              : m(this, Xe, ct)
                  .call(this, i.requestId, e)
                  .onRequestWillBeSentEvent(i);
          },
        ],
        [
          "Network.requestWillBeSentExtraInfo",
          (i) => {
            m(this, Xe, ct)
              .call(this, i.requestId, e)
              .onRequestWillBeSentExtraInfoEvent(i);
          },
        ],
        [
          "Network.responseReceived",
          (i) => {
            m(this, Xe, ct)
              .call(this, i.requestId, e)
              .onResponseReceivedEvent(i);
          },
        ],
        [
          "Network.responseReceivedExtraInfo",
          (i) => {
            m(this, Xe, ct)
              .call(this, i.requestId, e)
              .onResponseReceivedExtraInfoEvent(i);
          },
        ],
        [
          "Network.requestServedFromCache",
          (i) => {
            m(this, Xe, ct).call(this, i.requestId, e).onServedFromCache();
          },
        ],
        [
          "Network.loadingFailed",
          (i) => {
            m(this, Xe, ct).call(this, i.requestId, e).onLoadingFailedEvent(i);
          },
        ],
        [
          "Fetch.requestPaused",
          (i) => {
            m(this, Xe, ct)
              .call(this, i.networkId ?? i.requestId, e)
              .onRequestPaused(i);
          },
        ],
        [
          "Fetch.authRequired",
          (i) => {
            let a = this.getRequestByFetchId(i.requestId);
            a || (a = m(this, Xe, ct).call(this, i.requestId, e)),
              a.onAuthRequired(i);
          },
        ],
      ];
    for (const [i, a] of r) t.on(i, a);
  }
  getInterceptionStages(e) {
    const t = { request: !1, response: !1, auth: !1 };
    for (const r of s(this, gs).values())
      (r.contexts && !r.contexts.includes(e)) ||
        (t.request || (t.request = r.phases.includes("beforeRequestSent")),
        t.response || (t.response = r.phases.includes("responseStarted")),
        t.auth || (t.auth = r.phases.includes("authRequired")));
    return t;
  }
  getInterceptsForPhase(e, t) {
    if (e.url === Rl.NetworkRequest.unknownParameter) return new Set();
    const r = new Set();
    for (const [i, a] of s(this, gs).entries())
      if (
        !(
          !a.phases.includes(t) ||
          (a.contexts && !a.contexts.includes(e.cdpTarget.topLevelId))
        )
      ) {
        if (a.urlPatterns.length === 0) {
          r.add(i);
          continue;
        }
        for (const o of a.urlPatterns)
          if ((0, Gy.matchUrlPattern)(o, e.url)) {
            r.add(i);
            break;
          }
      }
    return r;
  }
  disposeRequestMap(e) {
    for (const t of s(this, Bt).values())
      t.cdpClient.sessionId === e && s(this, Bt).delete(t.id);
  }
  addIntercept(e) {
    const t = (0, Vy.uuidv4)();
    return s(this, gs).set(t, e), t;
  }
  removeIntercept(e) {
    if (!s(this, gs).has(e))
      throw new Wy.NoSuchInterceptException(`Intercept '${e}' does not exist.`);
    s(this, gs).delete(e);
  }
  getRequestById(e) {
    return s(this, Bt).get(e);
  }
  getRequestByFetchId(e) {
    for (const t of s(this, Bt).values()) if (t.fetchId === e) return t;
  }
  addRequest(e) {
    s(this, Bt).set(e.id, e);
  }
  deleteRequest(e) {
    s(this, Bt).delete(e);
  }
  getNavigationId(e) {
    var t;
    return e === void 0
      ? null
      : ((t = s(this, ma).findContext(e)) == null ? void 0 : t.navigationId) ??
          null;
  }
  set defaultCacheBehavior(e) {
    f(this, ya, e);
  }
  get defaultCacheBehavior() {
    return s(this, ya);
  }
}
(ma = new WeakMap()),
  (ga = new WeakMap()),
  (wa = new WeakMap()),
  (Bt = new WeakMap()),
  (gs = new WeakMap()),
  (ya = new WeakMap()),
  (Xe = new WeakSet()),
  (ct = function (e, t, r) {
    let i = this.getRequestById(e);
    return (
      i ||
      ((i = new Rl.NetworkRequest(e, s(this, ga), this, t, r, s(this, wa))),
      this.addRequest(i),
      i)
    );
  });
Qc.NetworkStorage = Xy;
var eu = {};
Object.defineProperty(eu, "__esModule", { value: !0 });
eu.PreloadScriptStorage = void 0;
var sr;
class Jy {
  constructor() {
    u(this, sr, new Set());
  }
  find(e) {
    return e
      ? [...s(this, sr)].filter(
          (t) =>
            !!(
              (e.id !== void 0 && e.id === t.id) ||
              (e.targetId !== void 0 && t.targetIds.has(e.targetId)) ||
              (e.global !== void 0 &&
                ((e.global && t.contexts === void 0) ||
                  (!e.global && t.contexts !== void 0)))
            )
        )
      : [...s(this, sr)];
  }
  add(e) {
    s(this, sr).add(e);
  }
  remove(e) {
    for (const t of this.find(e)) s(this, sr).delete(t);
  }
}
sr = new WeakMap();
eu.PreloadScriptStorage = Jy;
var tu = {};
Object.defineProperty(tu, "__esModule", { value: !0 });
tu.RealmStorage = void 0;
const Yy = Z,
  Qy = so;
var ac, Rn;
class Zy {
  constructor() {
    u(this, ac, new Map());
    u(this, Rn, new Map());
  }
  get knownHandlesToRealmMap() {
    return s(this, ac);
  }
  addRealm(e) {
    s(this, Rn).set(e.realmId, e);
  }
  findRealms(e) {
    return Array.from(s(this, Rn).values()).filter(
      (t) =>
        !(
          (e.realmId !== void 0 && e.realmId !== t.realmId) ||
          (e.browsingContextId !== void 0 &&
            !t.associatedBrowsingContexts
              .map((r) => r.id)
              .includes(e.browsingContextId)) ||
          (e.sandbox !== void 0 &&
            (!(t instanceof Qy.WindowRealm) || e.sandbox !== t.sandbox)) ||
          (e.executionContextId !== void 0 &&
            e.executionContextId !== t.executionContextId) ||
          (e.origin !== void 0 && e.origin !== t.origin) ||
          (e.type !== void 0 && e.type !== t.realmType) ||
          (e.cdpSessionId !== void 0 &&
            e.cdpSessionId !== t.cdpClient.sessionId)
        )
    );
  }
  findRealm(e) {
    const t = this.findRealms(e);
    if (t.length === 1) return t[0];
  }
  getRealm(e) {
    const t = this.findRealm(e);
    if (t === void 0)
      throw new Yy.NoSuchFrameException(`Realm ${JSON.stringify(e)} not found`);
    return t;
  }
  deleteRealms(e) {
    this.findRealms(e).map((t) => {
      t.dispose(),
        s(this, Rn).delete(t.realmId),
        Array.from(this.knownHandlesToRealmMap.entries())
          .filter(([, r]) => r === t.realmId)
          .map(([r]) => this.knownHandlesToRealmMap.delete(r));
    });
  }
}
(ac = new WeakMap()), (Rn = new WeakMap());
tu.RealmStorage = Zy;
var su = {},
  ru = {};
Object.defineProperty(ru, "__esModule", { value: !0 });
ru.Buffer = void 0;
var va, rr, ba, Jl;
let ev =
  ((Jl = class {
    constructor(e, t) {
      u(this, va);
      u(this, rr, []);
      u(this, ba);
      f(this, va, e), f(this, ba, t);
    }
    get() {
      return s(this, rr);
    }
    add(e) {
      var t;
      for (s(this, rr).push(e); s(this, rr).length > s(this, va); ) {
        const r = s(this, rr).shift();
        r !== void 0 && ((t = s(this, ba)) == null || t.call(this, r));
      }
    }
  }),
  (va = new WeakMap()),
  (rr = new WeakMap()),
  (ba = new WeakMap()),
  Jl);
ru.Buffer = ev;
var nu = {};
Object.defineProperty(nu, "__esModule", { value: !0 });
nu.DefaultMap = void 0;
var Ca;
class tv extends Map {
  constructor(t, r) {
    super(r);
    u(this, Ca);
    f(this, Ca, t);
  }
  get(t) {
    return this.has(t) || this.set(t, s(this, Ca).call(this, t)), super.get(t);
  }
}
Ca = new WeakMap();
nu.DefaultMap = tv;
var iu = {};
Object.defineProperty(iu, "__esModule", { value: !0 });
iu.distinctValues = sv;
iu.deterministicJSONStringify = Hp;
function sv(n) {
  const e = new Map();
  for (const t of n) e.set(Hp(t), t);
  return Array.from(e.values());
}
function Hp(n) {
  return JSON.stringify(Kp(n));
}
function Kp(n) {
  if (n == null || Array.isArray(n) || typeof n != "object") return n;
  const e = {};
  for (const t of Object.keys(n).sort()) {
    const r = n[t];
    e[t] = Kp(r);
  }
  return e;
}
var au = {};
Object.defineProperty(au, "__esModule", { value: !0 });
au.IdWrapper = void 0;
var oc, xa;
const cc = class cc {
  constructor() {
    u(this, xa);
    f(this, xa, ++uu(cc, oc)._);
  }
  get id() {
    return s(this, xa);
  }
};
(oc = new WeakMap()), (xa = new WeakMap()), u(cc, oc, 0);
let od = cc;
au.IdWrapper = od;
var no = {};
Object.defineProperty(no, "__esModule", { value: !0 });
no.isCdpEvent = zp;
no.assertSupportedEvent = rv;
const cd = Z;
function zp(n) {
  var e;
  return (
    ((e = n.split(".").at(0)) == null
      ? void 0
      : e.startsWith(cd.ChromiumBidi.BiDiModule.Cdp)) ?? !1
  );
}
function rv(n) {
  if (!cd.ChromiumBidi.EVENT_NAMES.has(n) && !zp(n))
    throw new cd.InvalidArgumentException(`Unknown event: ${n}`);
}
var ti = {};
Object.defineProperty(ti, "__esModule", { value: !0 });
ti.SubscriptionManager = void 0;
ti.cartesianProduct = Wp;
ti.unrollEvents = Vp;
const ae = Z,
  nv = no;
function Wp(...n) {
  return n.reduce((e, t) => e.flatMap((r) => t.map((i) => [r, i].flat())));
}
function Vp(n) {
  const e = new Set();
  function t(r) {
    for (const i of r) e.add(i);
  }
  for (const r of n)
    switch (r) {
      case ae.ChromiumBidi.BiDiModule.Bluetooth:
        t(Object.values(ae.ChromiumBidi.Bluetooth.EventNames));
        break;
      case ae.ChromiumBidi.BiDiModule.BrowsingContext:
        t(Object.values(ae.ChromiumBidi.BrowsingContext.EventNames));
        break;
      case ae.ChromiumBidi.BiDiModule.Log:
        t(Object.values(ae.ChromiumBidi.Log.EventNames));
        break;
      case ae.ChromiumBidi.BiDiModule.Network:
        t(Object.values(ae.ChromiumBidi.Network.EventNames));
        break;
      case ae.ChromiumBidi.BiDiModule.Script:
        t(Object.values(ae.ChromiumBidi.Script.EventNames));
        break;
      default:
        e.add(r);
    }
  return [...e.values()];
}
var uc, Je, bt, Xn, Gp, Xp;
class iv {
  constructor(e) {
    u(this, Xn);
    u(this, uc, 0);
    u(this, Je, new Map());
    u(this, bt);
    f(this, bt, e);
  }
  getChannelsSubscribedToEvent(e, t) {
    return Array.from(s(this, Je).keys())
      .map((i) => ({
        priority: m(this, Xn, Gp).call(this, e, t, i),
        channel: i,
      }))
      .filter(({ priority: i }) => i !== null)
      .sort((i, a) => i.priority - a.priority)
      .map(({ channel: i }) => i);
  }
  isSubscribedTo(e, t = null) {
    const r = s(this, bt).findTopLevelContextId(t);
    for (const i of s(this, Je).values())
      for (const [a, o] of i.entries())
        if (!(r !== a && a !== null)) {
          for (const c of o.keys())
            if (c === e || c === e.split(".").at(0) || c.split(".").at(0) === e)
              return !0;
        }
    return !1;
  }
  subscribe(e, t, r) {
    switch (((t = s(this, bt).findTopLevelContextId(t)), e)) {
      case ae.ChromiumBidi.BiDiModule.BrowsingContext:
        return Object.values(ae.ChromiumBidi.BrowsingContext.EventNames)
          .map((c) => this.subscribe(c, t, r))
          .flat();
      case ae.ChromiumBidi.BiDiModule.Log:
        return Object.values(ae.ChromiumBidi.Log.EventNames)
          .map((c) => this.subscribe(c, t, r))
          .flat();
      case ae.ChromiumBidi.BiDiModule.Network:
        return Object.values(ae.ChromiumBidi.Network.EventNames)
          .map((c) => this.subscribe(c, t, r))
          .flat();
      case ae.ChromiumBidi.BiDiModule.Script:
        return Object.values(ae.ChromiumBidi.Script.EventNames)
          .map((c) => this.subscribe(c, t, r))
          .flat();
      case ae.ChromiumBidi.BiDiModule.Bluetooth:
        return Object.values(ae.ChromiumBidi.Bluetooth.EventNames)
          .map((c) => this.subscribe(c, t, r))
          .flat();
    }
    s(this, Je).has(r) || s(this, Je).set(r, new Map());
    const i = s(this, Je).get(r);
    i.has(t) || i.set(t, new Map());
    const a = i.get(t),
      o = (
        t === null
          ? s(this, bt)
              .getTopLevelContexts()
              .map((c) => c.id)
          : [t]
      ).filter((c) => !this.isSubscribedTo(e, c));
    return (
      a.has(e) || a.set(e, uu(this, uc)._++),
      o.map((c) => ({ event: e, contextId: c }))
    );
  }
  unsubscribeAll(e, t, r) {
    for (const a of t) a !== null && s(this, bt).getContext(a);
    Wp(Vp(e), t)
      .map(([a, o]) => m(this, Xn, Xp).call(this, a, o, r))
      .forEach((a) => a());
  }
  unsubscribe(e, t, r) {
    this.unsubscribeAll([e], [t], r);
  }
}
(uc = new WeakMap()),
  (Je = new WeakMap()),
  (bt = new WeakMap()),
  (Xn = new WeakSet()),
  (Gp = function (e, t, r) {
    const i = s(this, Je).get(r);
    if (i === void 0) return null;
    const a = s(this, bt).findTopLevelContextId(t),
      c = [...new Set([null, a])]
        .map((l) => {
          var p, h;
          const d = (p = i.get(l)) == null ? void 0 : p.get(e);
          if ((0, nv.isCdpEvent)(e)) {
            const w =
              (h = i.get(l)) == null
                ? void 0
                : h.get(ae.ChromiumBidi.BiDiModule.Cdp);
            return d && w ? Math.min(d, w) : d ?? w;
          }
          return d;
        })
        .filter((l) => l !== void 0);
    return c.length === 0 ? null : Math.min(...c);
  }),
  (Xp = function (e, t, r) {
    if (((t = s(this, bt).findTopLevelContextId(t)), !s(this, Je).has(r)))
      throw new ae.InvalidArgumentException(
        `Cannot unsubscribe from ${e}, ${
          t === null ? "null" : t
        }. No subscription found.`
      );
    const i = s(this, Je).get(r);
    if (!i.has(t))
      throw new ae.InvalidArgumentException(
        `Cannot unsubscribe from ${e}, ${
          t === null ? "null" : t
        }. No subscription found.`
      );
    const a = i.get(t);
    if (!a.has(e))
      throw new ae.InvalidArgumentException(
        `Cannot unsubscribe from ${e}, ${
          t === null ? "null" : t
        }. No subscription found.`
      );
    return () => {
      a.delete(e),
        a.size === 0 && i.delete(e),
        i.size === 0 && s(this, Je).delete(r);
    };
  });
ti.SubscriptionManager = iv;
var wi;
Object.defineProperty(su, "__esModule", { value: !0 });
su.EventManager = void 0;
const av = Z,
  ov = ru,
  Dl = nu,
  cv = iu,
  uv = Cr,
  dv = au,
  Nl = Qn,
  Ol = no,
  lv = ti;
var dc, Ea, Sa;
class hv {
  constructor(e, t) {
    u(this, dc, new dv.IdWrapper());
    u(this, Ea);
    u(this, Sa);
    f(this, Sa, e), f(this, Ea, t);
  }
  get id() {
    return s(this, dc).id;
  }
  get contextId() {
    return s(this, Ea);
  }
  get event() {
    return s(this, Sa);
  }
}
(dc = new WeakMap()), (Ea = new WeakMap()), (Sa = new WeakMap());
const vo = new Map([[av.ChromiumBidi.Log.EventNames.LogEntryAdded, 100]]);
var Pa, ws, nr, ys, ir, Dn, ar, yi, kt, Jp, ud, dd;
class Ud extends uv.EventEmitter {
  constructor(t) {
    super();
    u(this, kt);
    u(this, Pa, new Dl.DefaultMap(() => new Set()));
    u(this, ws, new Map());
    u(this, nr, new Map());
    u(this, ys);
    u(this, ir);
    u(this, Dn);
    f(this, ir, t),
      f(this, ys, new lv.SubscriptionManager(t)),
      f(this, Dn, new Dl.DefaultMap(() => []));
  }
  get subscriptionManager() {
    return s(this, ys);
  }
  addSubscribeHook(t, r) {
    s(this, Dn).get(t).push(r);
  }
  registerEvent(t, r) {
    this.registerPromiseEvent(
      Promise.resolve({ kind: "success", value: t }),
      r,
      t.method
    );
  }
  registerPromiseEvent(t, r, i) {
    const a = new hv(t, r),
      o = s(this, ys).getChannelsSubscribedToEvent(i, r);
    m(this, kt, Jp).call(this, a, i);
    for (const c of o)
      this.emit("event", {
        message: Nl.OutgoingMessage.createFromPromise(t, c),
        event: i,
      }),
        m(this, kt, ud).call(this, a, c, i);
  }
  async subscribe(t, r, i) {
    for (const o of t) (0, Ol.assertSupportedEvent)(o);
    for (const o of r) o !== null && s(this, ir).getContext(o);
    const a = [];
    for (const o of t)
      for (const c of r) {
        a.push(...s(this, ys).subscribe(o, c, i));
        for (const l of m(this, kt, dd).call(this, o, c, i))
          this.emit("event", {
            message: Nl.OutgoingMessage.createFromPromise(l.event, i),
            event: o,
          }),
            m(this, kt, ud).call(this, l, i, o);
      }
    (0, cv.distinctValues)(a).forEach(({ contextId: o, event: c }) => {
      s(this, Dn)
        .get(c)
        .forEach((l) => l(o));
    }),
      await this.toggleModulesIfNeeded();
  }
  async unsubscribe(t, r, i) {
    for (const a of t) (0, Ol.assertSupportedEvent)(a);
    s(this, ys).unsubscribeAll(t, r, i), await this.toggleModulesIfNeeded();
  }
  async toggleModulesIfNeeded() {
    await Promise.all(
      s(this, ir)
        .getAllContexts()
        .map(async (t) => await t.toggleModulesIfNeeded())
    );
  }
  clearBufferedEvents(t) {
    var r;
    for (const i of vo.keys()) {
      const a = m((r = wi), ar, yi).call(r, i, t);
      s(this, ws).delete(a);
    }
  }
}
(Pa = new WeakMap()),
  (ws = new WeakMap()),
  (nr = new WeakMap()),
  (ys = new WeakMap()),
  (ir = new WeakMap()),
  (Dn = new WeakMap()),
  (ar = new WeakSet()),
  (yi = function (t, r) {
    return JSON.stringify({ eventName: t, browsingContext: r });
  }),
  (kt = new WeakSet()),
  (Jp = function (t, r) {
    var a;
    if (!vo.has(r)) return;
    const i = m((a = wi), ar, yi).call(a, r, t.contextId);
    s(this, ws).has(i) || s(this, ws).set(i, new ov.Buffer(vo.get(r))),
      s(this, ws).get(i).add(t),
      s(this, Pa).get(r).add(t.contextId);
  }),
  (ud = function (t, r, i) {
    var l, d;
    if (!vo.has(i)) return;
    const a = m((l = wi), ar, yi).call(l, i, t.contextId),
      o = Math.max(
        ((d = s(this, nr).get(a)) == null ? void 0 : d.get(r)) ?? 0,
        t.id
      ),
      c = s(this, nr).get(a);
    c ? c.set(r, o) : s(this, nr).set(a, new Map([[r, o]]));
  }),
  (dd = function (t, r, i) {
    var l, d, p;
    const a = m((l = wi), ar, yi).call(l, t, r),
      o = ((d = s(this, nr).get(a)) == null ? void 0 : d.get(i)) ?? -1 / 0,
      c =
        ((p = s(this, ws).get(a)) == null
          ? void 0
          : p.get().filter((h) => h.id > o)) ?? [];
    return (
      r === null &&
        Array.from(s(this, Pa).get(t).keys())
          .filter((h) => h !== null && s(this, ir).hasContext(h))
          .map((h) => m(this, kt, dd).call(this, t, h, i))
          .forEach((h) => c.push(...h)),
      c.sort((h, w) => h.id - w.id)
    );
  }),
  u(Ud, ar);
su.EventManager = Ud;
wi = Ud;
Object.defineProperty(Pc, "__esModule", { value: !0 });
Pc.BidiServer = void 0;
const pv = Cr,
  fv = je,
  mv = _c,
  gv = kc,
  wv = Kc,
  yv = zc,
  vv = Yc,
  bv = Qc,
  Cv = eu,
  xv = tu,
  Ev = su;
var _a, or, Nn, Lt, Ut, ka, Ia, On, cr, lc, hc, pc, Yp;
const zd = class zd extends pv.EventEmitter {
  constructor(t, r, i, a, o, c, l) {
    super();
    u(this, pc);
    u(this, _a);
    u(this, or);
    u(this, Nn);
    u(this, Lt);
    u(this, Ut, new vv.BrowsingContextStorage());
    u(this, ka, new xv.RealmStorage());
    u(this, Ia, new Cv.PreloadScriptStorage());
    u(this, On);
    u(this, cr);
    u(this, lc, (t) => {
      s(this, Nn)
        .processCommand(t)
        .catch((r) => {
          var i;
          (i = s(this, cr)) == null || i.call(this, fv.LogType.debugError, r);
        });
    });
    u(this, hc, async (t) => {
      const r = t.message;
      t.channel !== null && (r.channel = t.channel),
        await s(this, or).sendMessage(r);
    });
    f(this, cr, l),
      f(this, _a, new mv.ProcessingQueue(s(this, hc), s(this, cr))),
      f(this, or, t),
      s(this, or).setOnMessage(s(this, lc)),
      f(this, Lt, new Ev.EventManager(s(this, Ut)));
    const d = new bv.NetworkStorage(s(this, Lt), s(this, Ut), i, l);
    f(this, On, new wv.BluetoothProcessor(s(this, Lt), s(this, Ut))),
      f(
        this,
        Nn,
        new gv.CommandProcessor(
          r,
          i,
          s(this, Lt),
          s(this, Ut),
          s(this, ka),
          s(this, Ia),
          d,
          s(this, On),
          c,
          async (p) => {
            await i.sendCommand("Security.setIgnoreCertificateErrors", {
              ignore: p.acceptInsecureCerts ?? !1,
            }),
              new yv.CdpTargetManager(
                r,
                i,
                a,
                s(this, Lt),
                s(this, Ut),
                s(this, ka),
                d,
                s(this, On),
                s(this, Ia),
                o,
                p == null ? void 0 : p.unhandledPromptBehavior,
                l
              ),
              await i.sendCommand("Target.setDiscoverTargets", {
                discover: !0,
              }),
              await i.sendCommand("Target.setAutoAttach", {
                autoAttach: !0,
                waitForDebuggerOnStart: !0,
                flatten: !0,
              }),
              await m(this, pc, Yp).call(this);
          },
          s(this, cr)
        )
      ),
      s(this, Lt).on("event", ({ message: p, event: h }) => {
        this.emitOutgoingMessage(p, h);
      }),
      s(this, Nn).on("response", ({ message: p, event: h }) => {
        this.emitOutgoingMessage(p, h);
      });
  }
  static async createAndStart(t, r, i, a, o, c) {
    const [{ browserContextIds: l }, { targetInfos: d }] = await Promise.all([
      i.sendCommand("Target.getBrowserContexts"),
      i.sendCommand("Target.getTargets"),
    ]);
    let p = "default";
    for (const w of d)
      if (w.browserContextId && !l.includes(w.browserContextId)) {
        p = w.browserContextId;
        break;
      }
    return new zd(t, r, i, a, p, o, c);
  }
  emitOutgoingMessage(t, r) {
    s(this, _a).add(t, r);
  }
  close() {
    s(this, or).close();
  }
};
(_a = new WeakMap()),
  (or = new WeakMap()),
  (Nn = new WeakMap()),
  (Lt = new WeakMap()),
  (Ut = new WeakMap()),
  (ka = new WeakMap()),
  (Ia = new WeakMap()),
  (On = new WeakMap()),
  (cr = new WeakMap()),
  (lc = new WeakMap()),
  (hc = new WeakMap()),
  (pc = new WeakSet()),
  (Yp = async function () {
    await Promise.all(
      s(this, Ut)
        .getTopLevelContexts()
        .map((t) => t.lifecycleLoaded())
    );
  });
let ld = zd;
Pc.BidiServer = ld;
(function (n) {
  Object.defineProperty(n, "__esModule", { value: !0 }),
    (n.OutgoingMessage = n.EventEmitter = n.BidiServer = void 0);
  var e = Pc;
  Object.defineProperty(n, "BidiServer", {
    enumerable: !0,
    get: function () {
      return e.BidiServer;
    },
  });
  var t = Cr;
  Object.defineProperty(n, "EventEmitter", {
    enumerable: !0,
    get: function () {
      return t.EventEmitter;
    },
  });
  var r = Qn;
  Object.defineProperty(n, "OutgoingMessage", {
    enumerable: !0,
    get: function () {
      return r.OutgoingMessage;
    },
  });
})(Sc);
var jn, vs, qt;
const Ns = class Ns extends zf {
  constructor(t, r) {
    super();
    u(this, jn, !1);
    u(this, vs);
    u(this, qt, Wf.create());
    F(this, "frame");
    F(this, "onClose", () => {
      Ns.sessions.delete(this.id()), f(this, jn, !0);
    });
    if (((this.frame = t), !this.frame.page().browser().cdpSupported)) return;
    const i = this.frame.page().browser().connection;
    f(this, vs, i),
      r
        ? (s(this, qt).resolve(r), Ns.sessions.set(r, this))
        : (async () => {
            try {
              const { result: a } = await i.send("cdp.getSession", {
                context: t._id,
              });
              s(this, qt).resolve(a.session), Ns.sessions.set(a.session, this);
            } catch (a) {
              s(this, qt).reject(a);
            }
          })(),
      Ns.sessions.set(s(this, qt).value(), this);
  }
  connection() {}
  async send(t, r, i) {
    if (s(this, vs) === void 0)
      throw new H(
        "CDP support is required for this feature. The current browser does not support CDP."
      );
    if (s(this, jn))
      throw new Nd(
        `Protocol error (${t}): Session closed. Most likely the page has been closed.`
      );
    const a = await s(this, qt).valueOrThrow(),
      { result: o } = await s(this, vs).send(
        "cdp.sendCommand",
        { method: t, params: r, session: a },
        i == null ? void 0 : i.timeout
      );
    return o.result;
  }
  async detach() {
    if (!(s(this, vs) === void 0 || s(this, vs).closed || s(this, jn)))
      try {
        await this.frame.client.send("Target.detachFromTarget", {
          sessionId: this.id(),
        });
      } finally {
        this.onClose();
      }
  }
  id() {
    const t = s(this, qt).value();
    return typeof t == "string" ? t : "";
  }
};
(jn = new WeakMap()),
  (vs = new WeakMap()),
  (qt = new WeakMap()),
  F(Ns, "sessions", new Map());
let xi = Ns;
/**
 * @license
 * Copyright 2017 Google Inc.
 * SPDX-License-Identifier: Apache-2.0
 */ const Sv = Od("puppeteer:webDriverBiDi:SEND ►"),
  Pv = Od("puppeteer:webDriverBiDi:RECV ◀");
var Ta, Ct, Mn, Ra, ur, Ht, Da;
class _v extends W {
  constructor(t, r, i = 0, a) {
    super();
    u(this, Ta);
    u(this, Ct);
    u(this, Mn);
    u(this, Ra, 0);
    u(this, ur, !1);
    u(this, Ht, new Vf());
    u(this, Da, []);
    f(this, Ta, t),
      f(this, Mn, i),
      f(this, Ra, a ?? 18e4),
      f(this, Ct, r),
      (s(this, Ct).onmessage = this.onMessage.bind(this)),
      (s(this, Ct).onclose = this.unbind.bind(this));
  }
  get closed() {
    return s(this, ur);
  }
  get url() {
    return s(this, Ta);
  }
  pipeTo(t) {
    s(this, Da).push(t);
  }
  emit(t, r) {
    for (const i of s(this, Da)) i.emit(t, r);
    return super.emit(t, r);
  }
  send(t, r, i) {
    return (
      Ne(!s(this, ur), "Protocol error: Connection closed."),
      s(this, Ht).create(t, i ?? s(this, Ra), (a) => {
        const o = JSON.stringify({ id: a, method: t, params: r });
        Sv(o), s(this, Ct).send(o);
      })
    );
  }
  async onMessage(t) {
    var i;
    s(this, Mn) && (await new Promise((a) => setTimeout(a, s(this, Mn)))),
      Pv(t);
    const r = JSON.parse(t);
    if ("type" in r)
      switch (r.type) {
        case "success":
          s(this, Ht).resolve(r.id, r);
          return;
        case "error":
          if (r.id === null) break;
          s(this, Ht).reject(r.id, kv(r), `${r.error}: ${r.message}`);
          return;
        case "event":
          if (Iv(r)) {
            (i = xi.sessions.get(r.params.session)) == null ||
              i.emit(r.params.event, r.params.params);
            return;
          }
          this.emit(r.method, r.params);
          return;
      }
    "id" in r &&
      s(this, Ht).reject(
        r.id,
        `Protocol Error. Message is not in BiDi protocol format: '${t}'`,
        r.message
      ),
      Re(r);
  }
  unbind() {
    s(this, ur) ||
      (f(this, ur, !0),
      (s(this, Ct).onmessage = () => {}),
      (s(this, Ct).onclose = () => {}),
      s(this, Ht).clear());
  }
  dispose() {
    this.unbind(), s(this, Ct).close();
  }
  getPendingProtocolErrors() {
    return s(this, Ht).getPendingProtocolErrors();
  }
}
(Ta = new WeakMap()),
  (Ct = new WeakMap()),
  (Mn = new WeakMap()),
  (Ra = new WeakMap()),
  (ur = new WeakMap()),
  (Ht = new WeakMap()),
  (Da = new WeakMap());
function kv(n) {
  let e = `${n.error} ${n.message}`;
  return n.stacktrace && (e += ` ${n.stacktrace}`), e;
}
function Iv(n) {
  return n.method.startsWith("cdp.");
}
/**
 * @license
 * Copyright 2023 Google Inc.
 * SPDX-License-Identifier: Apache-2.0
 */ const Tv = (n, ...e) => {
  Od(`bidi:${n}`)(e);
};
async function $b(n) {
  const e = new Dv(),
    t = new Rv(n),
    r = {
      send(o) {
        e.emitMessage(JSON.parse(o));
      },
      close() {
        a.close(), t.close(), n.dispose();
      },
      onmessage(o) {},
    };
  e.on("bidiResponse", (o) => {
    r.onmessage(JSON.stringify(o));
  });
  const i = new _v(n.url(), r, n.delay, n.timeout),
    a = await Sc.BidiServer.createAndStart(
      e,
      t,
      t.browserClient(),
      "",
      void 0,
      Tv
    );
  return i;
}
var Na, dr, lr;
class Rv {
  constructor(e) {
    u(this, Na);
    u(this, dr, new Map());
    u(this, lr);
    f(this, Na, e), f(this, lr, new jl(e));
  }
  browserClient() {
    return s(this, lr);
  }
  getCdpClient(e) {
    const t = s(this, Na).session(e);
    if (!t) throw new Error(`Unknown CDP session with id ${e}`);
    if (!s(this, dr).has(t)) {
      const r = new jl(t, e, s(this, lr));
      return s(this, dr).set(t, r), r;
    }
    return s(this, dr).get(t);
  }
  close() {
    s(this, lr).close();
    for (const e of s(this, dr).values()) e.close();
  }
}
(Na = new WeakMap()), (dr = new WeakMap()), (lr = new WeakMap());
var Fn, hr, Oa, ja;
class jl extends Sc.EventEmitter {
  constructor(t, r, i) {
    super();
    u(this, Fn, !1);
    u(this, hr);
    F(this, "sessionId");
    u(this, Oa);
    u(this, ja, (t, r) => {
      this.emit(t, r);
    });
    f(this, hr, t),
      (this.sessionId = r),
      f(this, Oa, i),
      s(this, hr).on("*", s(this, ja));
  }
  browserClient() {
    return s(this, Oa);
  }
  async sendCommand(t, ...r) {
    if (!s(this, Fn))
      try {
        return await s(this, hr).send(t, ...r);
      } catch (i) {
        if (s(this, Fn)) return;
        throw i;
      }
  }
  close() {
    s(this, hr).off("*", s(this, ja)), f(this, Fn, !0);
  }
  isCloseError(t) {
    return t instanceof Nd;
  }
}
(Fn = new WeakMap()),
  (hr = new WeakMap()),
  (Oa = new WeakMap()),
  (ja = new WeakMap());
var An;
class Dv extends Sc.EventEmitter {
  constructor() {
    super(...arguments);
    u(this, An, async (t) => {});
  }
  emitMessage(t) {
    s(this, An).call(this, t);
  }
  setOnMessage(t) {
    f(this, An, t);
  }
  async sendMessage(t) {
    this.emit("bidiResponse", t);
  }
  close() {
    f(this, An, async (t) => {});
  }
}
An = new WeakMap();
/**
 * @license
 * Copyright 2024 Google Inc.
 * SPDX-License-Identifier: Apache-2.0
 */ var Nv = function (n, e, t) {
    for (var r = arguments.length > 2, i = 0; i < e.length; i++)
      t = r ? e[i].call(n, t) : e[i].call(n);
    return r ? t : void 0;
  },
  Ov = function (n, e, t, r, i, a) {
    function o(v) {
      if (v !== void 0 && typeof v != "function")
        throw new TypeError("Function expected");
      return v;
    }
    for (
      var c = r.kind,
        l = c === "getter" ? "get" : c === "setter" ? "set" : "value",
        d = !e && n ? (r.static ? n : n.prototype) : null,
        p = e || (d ? Object.getOwnPropertyDescriptor(d, r.name) : {}),
        h,
        w = !1,
        b = t.length - 1;
      b >= 0;
      b--
    ) {
      var x = {};
      for (var C in r) x[C] = C === "access" ? {} : r[C];
      for (var C in r.access) x.access[C] = r.access[C];
      x.addInitializer = function (v) {
        if (w)
          throw new TypeError(
            "Cannot add initializers after decoration has completed"
          );
        a.push(o(v || null));
      };
      var y = (0, t[b])(
        c === "accessor" ? { get: p.get, set: p.set } : p[l],
        x
      );
      if (c === "accessor") {
        if (y === void 0) continue;
        if (y === null || typeof y != "object")
          throw new TypeError("Object expected");
        (h = o(y.get)) && (p.get = h),
          (h = o(y.set)) && (p.set = h),
          (h = o(y.init)) && i.unshift(h);
      } else (h = o(y)) && (c === "field" ? i.unshift(h) : (p[l] = h));
    }
    d && Object.defineProperty(d, r.name, p), (w = !0);
  };
let jv = (() => {
  var r, i, a, o, c, l, Qp, Fo, Zp, w;
  let n = W,
    e = [],
    t;
  return (
    (w = class extends n {
      constructor(C) {
        super();
        u(this, l);
        u(this, r, Nv(this, e));
        u(this, i);
        u(this, a);
        u(this, o, new _t());
        u(this, c);
        f(this, a, C);
      }
      static from(C) {
        var v;
        const y = new w(C);
        return m((v = y), l, Qp).call(v), y;
      }
      get disposed() {
        return s(this, o).disposed;
      }
      get request() {
        return s(this, r);
      }
      get navigation() {
        return s(this, i);
      }
      dispose() {
        this[re]();
      }
      [((t = [Es]), re)]() {
        s(this, o).dispose(), super[re]();
      }
    }),
    (r = new WeakMap()),
    (i = new WeakMap()),
    (a = new WeakMap()),
    (o = new WeakMap()),
    (c = new WeakMap()),
    (l = new WeakSet()),
    (Qp = function () {
      const C = s(this, o).use(new W(s(this, a)));
      C.once("closed", () => {
        this.emit("failed", { url: s(this, a).url, timestamp: new Date() }),
          this.dispose();
      }),
        C.on("request", ({ request: v }) => {
          if (
            v.navigation === void 0 ||
            !m(this, l, Fo).call(this, v.navigation)
          )
            return;
          f(this, r, v),
            this.emit("request", v),
            s(this, o)
              .use(new W(s(this, r)))
              .on("redirect", (P) => {
                f(this, r, P);
              });
        });
      const y = s(this, o).use(new W(s(this, l, Zp)));
      y.on("browsingContext.navigationStarted", (v) => {
        v.context !== s(this, a).id ||
          s(this, i) !== void 0 ||
          f(this, i, w.from(s(this, a)));
      });
      for (const v of [
        "browsingContext.domContentLoaded",
        "browsingContext.load",
      ])
        y.on(v, (k) => {
          k.context !== s(this, a).id ||
            k.navigation === null ||
            !m(this, l, Fo).call(this, k.navigation) ||
            this.dispose();
        });
      for (const [v, k] of [
        ["browsingContext.fragmentNavigated", "fragment"],
        ["browsingContext.navigationFailed", "failed"],
        ["browsingContext.navigationAborted", "aborted"],
      ])
        y.on(v, (P) => {
          P.context !== s(this, a).id ||
            !m(this, l, Fo).call(this, P.navigation) ||
            (this.emit(k, { url: P.url, timestamp: new Date(P.timestamp) }),
            this.dispose());
        });
    }),
    (Fo = function (C) {
      return s(this, i) !== void 0 && !s(this, i).disposed
        ? !1
        : s(this, c) === void 0
        ? (f(this, c, C), !0)
        : s(this, c) === C;
    }),
    (Zp = function () {
      return s(this, a).userContext.browser.session;
    }),
    (() => {
      const C =
        typeof Symbol == "function" && Symbol.metadata
          ? Object.create(n[Symbol.metadata] ?? null)
          : void 0;
      Ov(
        w,
        null,
        t,
        {
          kind: "method",
          name: "dispose",
          static: !1,
          private: !1,
          access: { has: (y) => "dispose" in y, get: (y) => y.dispose },
          metadata: C,
        },
        null,
        e
      ),
        C &&
          Object.defineProperty(w, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: C,
          });
    })(),
    w
  );
})();
/**
 * @license
 * Copyright 2024 Google Inc.
 * SPDX-License-Identifier: Apache-2.0
 */ var Mv = function (n, e, t) {
    for (var r = arguments.length > 2, i = 0; i < e.length; i++)
      t = r ? e[i].call(n, t) : e[i].call(n);
    return r ? t : void 0;
  },
  di = function (n, e, t, r, i, a) {
    function o(v) {
      if (v !== void 0 && typeof v != "function")
        throw new TypeError("Function expected");
      return v;
    }
    for (
      var c = r.kind,
        l = c === "getter" ? "get" : c === "setter" ? "set" : "value",
        d = !e && n ? (r.static ? n : n.prototype) : null,
        p = e || (d ? Object.getOwnPropertyDescriptor(d, r.name) : {}),
        h,
        w = !1,
        b = t.length - 1;
      b >= 0;
      b--
    ) {
      var x = {};
      for (var C in r) x[C] = C === "access" ? {} : r[C];
      for (var C in r.access) x.access[C] = r.access[C];
      x.addInitializer = function (v) {
        if (w)
          throw new TypeError(
            "Cannot add initializers after decoration has completed"
          );
        a.push(o(v || null));
      };
      var y = (0, t[b])(
        c === "accessor" ? { get: p.get, set: p.set } : p[l],
        x
      );
      if (c === "accessor") {
        if (y === void 0) continue;
        if (y === null || typeof y != "object")
          throw new TypeError("Object expected");
        (h = o(y.get)) && (p.get = h),
          (h = o(y.set)) && (p.set = h),
          (h = o(y.init)) && i.unshift(h);
      } else (h = o(y)) && (c === "field" ? i.unshift(h) : (p[l] = h));
    }
    d && Object.defineProperty(d, r.name, p), (w = !0);
  },
  hd;
let qd = (() => {
  var c, l;
  let n = W,
    e = [],
    t,
    r,
    i,
    a,
    o;
  return (
    (l = class extends n {
      constructor(h, w) {
        super();
        u(this, c, Mv(this, e));
        F(this, "disposables", new _t());
        F(this, "id");
        F(this, "origin");
        F(this, "executionContextId");
        (this.id = h), (this.origin = w);
      }
      get disposed() {
        return s(this, c) !== void 0;
      }
      get target() {
        return { realm: this.id };
      }
      dispose(h) {
        f(this, c, h), this[re]();
      }
      async disown(h) {
        await this.session.send("script.disown", {
          target: this.target,
          handles: h,
        });
      }
      async callFunction(h, w, b = {}) {
        const { result: x } = await this.session.send("script.callFunction", {
          functionDeclaration: h,
          awaitPromise: w,
          target: this.target,
          ...b,
        });
        return x;
      }
      async evaluate(h, w, b = {}) {
        const { result: x } = await this.session.send("script.evaluate", {
          expression: h,
          awaitPromise: w,
          target: this.target,
          ...b,
        });
        return x;
      }
      async resolveExecutionContextId() {
        if (!this.executionContextId) {
          const { result: h } = await this.session.connection.send(
            "cdp.resolveRealm",
            { realm: this.id }
          );
          this.executionContextId = h.executionContextId;
        }
        return this.executionContextId;
      }
      [((t = [Es]),
      (r = [q((h) => s(h, c))]),
      (i = [q((h) => s(h, c))]),
      (a = [q((h) => s(h, c))]),
      (o = [q((h) => s(h, c))]),
      re)]() {
        s(this, c) ??
          f(
            this,
            c,
            "Realm already destroyed, probably because all associated browsing contexts closed."
          ),
          this.emit("destroyed", { reason: s(this, c) }),
          this.disposables.dispose(),
          super[re]();
      }
    }),
    (c = new WeakMap()),
    (() => {
      const h =
        typeof Symbol == "function" && Symbol.metadata
          ? Object.create(n[Symbol.metadata] ?? null)
          : void 0;
      di(
        l,
        null,
        t,
        {
          kind: "method",
          name: "dispose",
          static: !1,
          private: !1,
          access: { has: (w) => "dispose" in w, get: (w) => w.dispose },
          metadata: h,
        },
        null,
        e
      ),
        di(
          l,
          null,
          r,
          {
            kind: "method",
            name: "disown",
            static: !1,
            private: !1,
            access: { has: (w) => "disown" in w, get: (w) => w.disown },
            metadata: h,
          },
          null,
          e
        ),
        di(
          l,
          null,
          i,
          {
            kind: "method",
            name: "callFunction",
            static: !1,
            private: !1,
            access: {
              has: (w) => "callFunction" in w,
              get: (w) => w.callFunction,
            },
            metadata: h,
          },
          null,
          e
        ),
        di(
          l,
          null,
          a,
          {
            kind: "method",
            name: "evaluate",
            static: !1,
            private: !1,
            access: { has: (w) => "evaluate" in w, get: (w) => w.evaluate },
            metadata: h,
          },
          null,
          e
        ),
        di(
          l,
          null,
          o,
          {
            kind: "method",
            name: "resolveExecutionContextId",
            static: !1,
            private: !1,
            access: {
              has: (w) => "resolveExecutionContextId" in w,
              get: (w) => w.resolveExecutionContextId,
            },
            metadata: h,
          },
          null,
          e
        ),
        h &&
          Object.defineProperty(l, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: h,
          });
    })(),
    l
  );
})();
var Ma, fc, ef;
const Wd = class Wd extends qd {
  constructor(t, r) {
    super("", "");
    u(this, fc);
    F(this, "browsingContext");
    F(this, "sandbox");
    u(this, Ma, new Map());
    (this.browsingContext = t), (this.sandbox = r);
  }
  static from(t, r) {
    var a;
    const i = new Wd(t, r);
    return m((a = i), fc, ef).call(a), i;
  }
  get session() {
    return this.browsingContext.userContext.browser.session;
  }
  get target() {
    return { context: this.browsingContext.id, sandbox: this.sandbox };
  }
};
(Ma = new WeakMap()),
  (fc = new WeakSet()),
  (ef = function () {
    this.disposables
      .use(new W(this.browsingContext))
      .on("closed", ({ reason: i }) => {
        this.dispose(i);
      });
    const r = this.disposables.use(new W(this.session));
    r.on("script.realmCreated", (i) => {
      i.type !== "window" ||
        i.context !== this.browsingContext.id ||
        i.sandbox !== this.sandbox ||
        ((this.id = i.realm),
        (this.origin = i.origin),
        (this.executionContextId = void 0),
        this.emit("updated", this));
    }),
      r.on("script.realmCreated", (i) => {
        if (i.type !== "dedicated-worker" || !i.owners.includes(this.id))
          return;
        const a = Hd.from(this, i.realm, i.origin);
        s(this, Ma).set(a.id, a);
        const o = this.disposables.use(new W(a));
        o.once("destroyed", () => {
          o.removeAllListeners(), s(this, Ma).delete(a.id);
        }),
          this.emit("worker", a);
      });
  });
let pd = Wd;
var Fa, mc, tf;
class Hd extends qd {
  constructor(t, r, i) {
    super(r, i);
    u(this, mc);
    u(this, Fa, new Map());
    F(this, "owners");
    this.owners = new Set([t]);
  }
  static from(t, r, i) {
    var o;
    const a = new hd(t, r, i);
    return m((o = a), mc, tf).call(o), a;
  }
  get session() {
    return this.owners.values().next().value.session;
  }
}
(Fa = new WeakMap()),
  (mc = new WeakSet()),
  (tf = function () {
    const t = this.disposables.use(new W(this.session));
    t.on("script.realmDestroyed", (r) => {
      r.realm === this.id && this.dispose("Realm already destroyed.");
    }),
      t.on("script.realmCreated", (r) => {
        if (r.type !== "dedicated-worker" || !r.owners.includes(this.id))
          return;
        const i = hd.from(this, r.realm, r.origin);
        s(this, Fa).set(i.id, i),
          this.disposables.use(new W(i)).once("destroyed", () => {
            s(this, Fa).delete(i.id);
          }),
          this.emit("worker", i);
      });
  });
hd = Hd;
var Aa, gc, sf;
const Vd = class Vd extends qd {
  constructor(t, r, i) {
    super(r, i);
    u(this, gc);
    u(this, Aa, new Map());
    F(this, "browser");
    this.browser = t;
  }
  static from(t, r, i) {
    var o;
    const a = new Vd(t, r, i);
    return m((o = a), gc, sf).call(o), a;
  }
  get session() {
    return this.browser.session;
  }
};
(Aa = new WeakMap()),
  (gc = new WeakSet()),
  (sf = function () {
    const t = this.disposables.use(new W(this.session));
    t.on("script.realmDestroyed", (r) => {
      r.realm === this.id && this.dispose("Realm already destroyed.");
    }),
      t.on("script.realmCreated", (r) => {
        if (r.type !== "dedicated-worker" || !r.owners.includes(this.id))
          return;
        const i = Hd.from(this, r.realm, r.origin);
        s(this, Aa).set(i.id, i),
          this.disposables.use(new W(i)).once("destroyed", () => {
            s(this, Aa).delete(i.id);
          }),
          this.emit("worker", i);
      });
  });
let fd = Vd;
/**
 * @license
 * Copyright 2024 Google Inc.
 * SPDX-License-Identifier: Apache-2.0
 */ var Fv = function (n, e, t) {
    for (var r = arguments.length > 2, i = 0; i < e.length; i++)
      t = r ? e[i].call(n, t) : e[i].call(n);
    return r ? t : void 0;
  },
  Av = function (n, e, t, r, i, a) {
    function o(v) {
      if (v !== void 0 && typeof v != "function")
        throw new TypeError("Function expected");
      return v;
    }
    for (
      var c = r.kind,
        l = c === "getter" ? "get" : c === "setter" ? "set" : "value",
        d = !e && n ? (r.static ? n : n.prototype) : null,
        p = e || (d ? Object.getOwnPropertyDescriptor(d, r.name) : {}),
        h,
        w = !1,
        b = t.length - 1;
      b >= 0;
      b--
    ) {
      var x = {};
      for (var C in r) x[C] = C === "access" ? {} : r[C];
      for (var C in r.access) x.access[C] = r.access[C];
      x.addInitializer = function (v) {
        if (w)
          throw new TypeError(
            "Cannot add initializers after decoration has completed"
          );
        a.push(o(v || null));
      };
      var y = (0, t[b])(
        c === "accessor" ? { get: p.get, set: p.set } : p[l],
        x
      );
      if (c === "accessor") {
        if (y === void 0) continue;
        if (y === null || typeof y != "object")
          throw new TypeError("Object expected");
        (h = o(y.get)) && (p.get = h),
          (h = o(y.set)) && (p.set = h),
          (h = o(y.init)) && i.unshift(h);
      } else (h = o(y)) && (c === "field" ? i.unshift(h) : (p[l] = h));
    }
    d && Object.defineProperty(d, r.name, p), (w = !0);
  };
let $v = (() => {
  var r, i, a, o, c, l, d, rf, Is, w;
  let n = W,
    e = [],
    t;
  return (
    (w = class extends n {
      constructor(C, y) {
        super();
        u(this, d);
        u(this, r, Fv(this, e));
        u(this, i);
        u(this, a);
        u(this, o);
        u(this, c, new _t());
        u(this, l);
        f(this, o, C), f(this, l, y);
      }
      static from(C, y) {
        var k;
        const v = new w(C, y);
        return m((k = v), d, rf).call(k), v;
      }
      get disposed() {
        return s(this, c).disposed;
      }
      get error() {
        return s(this, r);
      }
      get headers() {
        return s(this, l).request.headers;
      }
      get id() {
        return s(this, l).request.request;
      }
      get initiator() {
        return s(this, l).initiator;
      }
      get method() {
        return s(this, l).request.method;
      }
      get navigation() {
        return s(this, l).navigation ?? void 0;
      }
      get redirect() {
        return s(this, i);
      }
      get lastRedirect() {
        let C = s(this, i);
        for (; C; ) {
          if (C && !s(C, i)) return C;
          C = s(C, i);
        }
        return C;
      }
      get response() {
        return s(this, a);
      }
      get url() {
        return s(this, l).request.url;
      }
      get isBlocked() {
        return s(this, l).isBlocked;
      }
      get resourceType() {
        return s(this, l).request["goog:resourceType"] ?? void 0;
      }
      get postData() {
        return s(this, l).request["goog:postData"] ?? void 0;
      }
      get hasPostData() {
        return s(this, l).request["goog:hasPostData"] ?? !1;
      }
      async continueRequest({
        url: C,
        method: y,
        headers: v,
        cookies: k,
        body: P,
      }) {
        await s(this, d, Is).send("network.continueRequest", {
          request: this.id,
          url: C,
          method: y,
          headers: v,
          body: P,
          cookies: k,
        });
      }
      async failRequest() {
        await s(this, d, Is).send("network.failRequest", { request: this.id });
      }
      async provideResponse({
        statusCode: C,
        reasonPhrase: y,
        headers: v,
        body: k,
      }) {
        await s(this, d, Is).send("network.provideResponse", {
          request: this.id,
          statusCode: C,
          reasonPhrase: y,
          headers: v,
          body: k,
        });
      }
      async continueWithAuth(C) {
        C.action === "provideCredentials"
          ? await s(this, d, Is).send("network.continueWithAuth", {
              request: this.id,
              action: C.action,
              credentials: C.credentials,
            })
          : await s(this, d, Is).send("network.continueWithAuth", {
              request: this.id,
              action: C.action,
            });
      }
      dispose() {
        this[re]();
      }
      [((t = [Es]), re)]() {
        s(this, c).dispose(), super[re]();
      }
      timing() {
        return s(this, l).request.timings;
      }
    }),
    (r = new WeakMap()),
    (i = new WeakMap()),
    (a = new WeakMap()),
    (o = new WeakMap()),
    (c = new WeakMap()),
    (l = new WeakMap()),
    (d = new WeakSet()),
    (rf = function () {
      s(this, c)
        .use(new W(s(this, o)))
        .once("closed", ({ reason: v }) => {
          f(this, r, v), this.emit("error", s(this, r)), this.dispose();
        });
      const y = s(this, c).use(new W(s(this, d, Is)));
      y.on("network.beforeRequestSent", (v) => {
        v.context !== s(this, o).id ||
          v.request.request !== this.id ||
          v.redirectCount !== s(this, l).redirectCount + 1 ||
          (f(this, i, w.from(s(this, o), v)),
          this.emit("redirect", s(this, i)),
          this.dispose());
      }),
        y.on("network.authRequired", (v) => {
          v.context !== s(this, o).id ||
            v.request.request !== this.id ||
            !v.isBlocked ||
            this.emit("authenticate", void 0);
        }),
        y.on("network.fetchError", (v) => {
          v.context !== s(this, o).id ||
            v.request.request !== this.id ||
            s(this, l).redirectCount !== v.redirectCount ||
            (f(this, r, v.errorText),
            this.emit("error", s(this, r)),
            this.dispose());
        }),
        y.on("network.responseCompleted", (v) => {
          v.context !== s(this, o).id ||
            v.request.request !== this.id ||
            s(this, l).redirectCount !== v.redirectCount ||
            (f(this, a, v.response),
            (s(this, l).request.timings = v.request.timings),
            this.emit("success", s(this, a)),
            !(s(this, a).status >= 300 && s(this, a).status < 400) &&
              this.dispose());
        });
    }),
    (Is = function () {
      return s(this, o).userContext.browser.session;
    }),
    (() => {
      const C =
        typeof Symbol == "function" && Symbol.metadata
          ? Object.create(n[Symbol.metadata] ?? null)
          : void 0;
      Av(
        w,
        null,
        t,
        {
          kind: "method",
          name: "dispose",
          static: !1,
          private: !1,
          access: { has: (y) => "dispose" in y, get: (y) => y.dispose },
          metadata: C,
        },
        null,
        e
      ),
        C &&
          Object.defineProperty(w, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: C,
          });
    })(),
    w
  );
})();
/**
 * @license
 * Copyright 2024 Google Inc.
 * SPDX-License-Identifier: Apache-2.0
 */ var Bv = function (n, e, t) {
    for (var r = arguments.length > 2, i = 0; i < e.length; i++)
      t = r ? e[i].call(n, t) : e[i].call(n);
    return r ? t : void 0;
  },
  Ml = function (n, e, t, r, i, a) {
    function o(v) {
      if (v !== void 0 && typeof v != "function")
        throw new TypeError("Function expected");
      return v;
    }
    for (
      var c = r.kind,
        l = c === "getter" ? "get" : c === "setter" ? "set" : "value",
        d = !e && n ? (r.static ? n : n.prototype) : null,
        p = e || (d ? Object.getOwnPropertyDescriptor(d, r.name) : {}),
        h,
        w = !1,
        b = t.length - 1;
      b >= 0;
      b--
    ) {
      var x = {};
      for (var C in r) x[C] = C === "access" ? {} : r[C];
      for (var C in r.access) x.access[C] = r.access[C];
      x.addInitializer = function (v) {
        if (w)
          throw new TypeError(
            "Cannot add initializers after decoration has completed"
          );
        a.push(o(v || null));
      };
      var y = (0, t[b])(
        c === "accessor" ? { get: p.get, set: p.set } : p[l],
        x
      );
      if (c === "accessor") {
        if (y === void 0) continue;
        if (y === null || typeof y != "object")
          throw new TypeError("Object expected");
        (h = o(y.get)) && (p.get = h),
          (h = o(y.set)) && (p.set = h),
          (h = o(y.init)) && i.unshift(h);
      } else (h = o(y)) && (c === "field" ? i.unshift(h) : (p[l] = h));
    }
    d && Object.defineProperty(d, r.name, p), (w = !0);
  };
let Lv = (() => {
  var i, a, o, c, nf, md, p;
  let n = W,
    e = [],
    t,
    r;
  return (
    (p = class extends n {
      constructor(b, x) {
        super();
        u(this, c);
        u(this, i, Bv(this, e));
        u(this, a);
        u(this, o, new _t());
        F(this, "browsingContext");
        F(this, "info");
        (this.browsingContext = b), (this.info = x);
      }
      static from(b, x) {
        var y;
        const C = new p(b, x);
        return m((y = C), c, nf).call(y), C;
      }
      get closed() {
        return s(this, i) !== void 0;
      }
      get disposed() {
        return this.closed;
      }
      get handled() {
        return this.info.handler === "accept" || this.info.handler === "dismiss"
          ? !0
          : s(this, a) !== void 0;
      }
      get result() {
        return s(this, a);
      }
      dispose(b) {
        f(this, i, b), this[re]();
      }
      async handle(b = {}) {
        return (
          await s(this, c, md).send("browsingContext.handleUserPrompt", {
            ...b,
            context: this.info.context,
          }),
          s(this, a)
        );
      }
      [((t = [Es]), (r = [q((b) => s(b, i))]), re)]() {
        s(this, i) ??
          f(
            this,
            i,
            "User prompt already closed, probably because the associated browsing context was destroyed."
          ),
          this.emit("closed", { reason: s(this, i) }),
          s(this, o).dispose(),
          super[re]();
      }
    }),
    (i = new WeakMap()),
    (a = new WeakMap()),
    (o = new WeakMap()),
    (c = new WeakSet()),
    (nf = function () {
      s(this, o)
        .use(new W(this.browsingContext))
        .once("closed", ({ reason: C }) => {
          this.dispose(`User prompt already closed: ${C}`);
        }),
        s(this, o)
          .use(new W(s(this, c, md)))
          .on("browsingContext.userPromptClosed", (C) => {
            C.context === this.browsingContext.id &&
              (f(this, a, C),
              this.emit("handled", C),
              this.dispose("User prompt already handled."));
          });
    }),
    (md = function () {
      return this.browsingContext.userContext.browser.session;
    }),
    (() => {
      const b =
        typeof Symbol == "function" && Symbol.metadata
          ? Object.create(n[Symbol.metadata] ?? null)
          : void 0;
      Ml(
        p,
        null,
        t,
        {
          kind: "method",
          name: "dispose",
          static: !1,
          private: !1,
          access: { has: (x) => "dispose" in x, get: (x) => x.dispose },
          metadata: b,
        },
        null,
        e
      ),
        Ml(
          p,
          null,
          r,
          {
            kind: "method",
            name: "handle",
            static: !1,
            private: !1,
            access: { has: (x) => "handle" in x, get: (x) => x.handle },
            metadata: b,
          },
          null,
          e
        ),
        b &&
          Object.defineProperty(p, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: b,
          });
    })(),
    p
  );
})();
/**
 * @license
 * Copyright 2024 Google Inc.
 * SPDX-License-Identifier: Apache-2.0
 */ var Uv = function (n, e, t) {
    for (var r = arguments.length > 2, i = 0; i < e.length; i++)
      t = r ? e[i].call(n, t) : e[i].call(n);
    return r ? t : void 0;
  },
  ie = function (n, e, t, r, i, a) {
    function o(v) {
      if (v !== void 0 && typeof v != "function")
        throw new TypeError("Function expected");
      return v;
    }
    for (
      var c = r.kind,
        l = c === "getter" ? "get" : c === "setter" ? "set" : "value",
        d = !e && n ? (r.static ? n : n.prototype) : null,
        p = e || (d ? Object.getOwnPropertyDescriptor(d, r.name) : {}),
        h,
        w = !1,
        b = t.length - 1;
      b >= 0;
      b--
    ) {
      var x = {};
      for (var C in r) x[C] = C === "access" ? {} : r[C];
      for (var C in r.access) x.access[C] = r.access[C];
      x.addInitializer = function (v) {
        if (w)
          throw new TypeError(
            "Cannot add initializers after decoration has completed"
          );
        a.push(o(v || null));
      };
      var y = (0, t[b])(
        c === "accessor" ? { get: p.get, set: p.set } : p[l],
        x
      );
      if (c === "accessor") {
        if (y === void 0) continue;
        if (y === null || typeof y != "object")
          throw new TypeError("Object expected");
        (h = o(y.get)) && (p.get = h),
          (h = o(y.set)) && (p.set = h),
          (h = o(y.init)) && i.unshift(h);
      } else (h = o(y)) && (c === "field" ? i.unshift(h) : (p[l] = h));
    }
    d && Object.defineProperty(d, r.name, p), (w = !0);
  };
let qv = (() => {
  var M, R, A, V, ue, Ye, Le, J, af, de, gd, G;
  let n = W,
    e = [],
    t,
    r,
    i,
    a,
    o,
    c,
    l,
    d,
    p,
    h,
    w,
    b,
    x,
    C,
    y,
    v,
    k,
    P,
    T,
    D,
    N,
    E,
    g,
    I;
  return (
    (G = class extends n {
      constructor(_, S, X, Ee, nt) {
        super();
        u(this, J);
        u(this, M, Uv(this, e));
        u(this, R);
        u(this, A);
        u(this, V, new Map());
        u(this, ue, new _t());
        u(this, Ye, new Map());
        u(this, Le, new Map());
        F(this, "defaultRealm");
        F(this, "id");
        F(this, "parent");
        F(this, "userContext");
        F(this, "originalOpener");
        f(this, A, Ee),
          (this.id = X),
          (this.parent = S),
          (this.userContext = _),
          (this.originalOpener = nt),
          (this.defaultRealm = m(this, J, gd).call(this));
      }
      static from(_, S, X, Ee, nt) {
        var Zd;
        const Er = new G(_, S, X, Ee, nt);
        return m((Zd = Er), J, af).call(Zd), Er;
      }
      get children() {
        return s(this, V).values();
      }
      get closed() {
        return s(this, R) !== void 0;
      }
      get disposed() {
        return this.closed;
      }
      get realms() {
        const _ = this;
        return (function* () {
          yield _.defaultRealm, yield* s(_, Ye).values();
        })();
      }
      get top() {
        let _ = this;
        for (let { parent: S } = _; S; { parent: S } = _) _ = S;
        return _;
      }
      get url() {
        return s(this, A);
      }
      dispose(_) {
        f(this, R, _);
        for (const S of s(this, V).values())
          S.dispose("Parent browsing context was disposed");
        this[re]();
      }
      async activate() {
        await s(this, J, de).send("browsingContext.activate", {
          context: this.id,
        });
      }
      async captureScreenshot(_ = {}) {
        const {
          result: { data: S },
        } = await s(this, J, de).send("browsingContext.captureScreenshot", {
          context: this.id,
          ..._,
        });
        return S;
      }
      async close(_) {
        await Promise.all(
          [...s(this, V).values()].map(async (S) => {
            await S.close(_);
          })
        ),
          await s(this, J, de).send("browsingContext.close", {
            context: this.id,
            promptUnload: _,
          });
      }
      async traverseHistory(_) {
        await s(this, J, de).send("browsingContext.traverseHistory", {
          context: this.id,
          delta: _,
        });
      }
      async navigate(_, S) {
        await s(this, J, de).send("browsingContext.navigate", {
          context: this.id,
          url: _,
          wait: S,
        });
      }
      async reload(_ = {}) {
        await s(this, J, de).send("browsingContext.reload", {
          context: this.id,
          ..._,
        });
      }
      async setCacheBehavior(_) {
        await s(this, J, de).send("network.setCacheBehavior", {
          contexts: [this.id],
          cacheBehavior: _,
        });
      }
      async print(_ = {}) {
        const {
          result: { data: S },
        } = await s(this, J, de).send("browsingContext.print", {
          context: this.id,
          ..._,
        });
        return S;
      }
      async handleUserPrompt(_ = {}) {
        await s(this, J, de).send("browsingContext.handleUserPrompt", {
          context: this.id,
          ..._,
        });
      }
      async setViewport(_ = {}) {
        await s(this, J, de).send("browsingContext.setViewport", {
          context: this.id,
          ..._,
        });
      }
      async performActions(_) {
        await s(this, J, de).send("input.performActions", {
          context: this.id,
          actions: _,
        });
      }
      async releaseActions() {
        await s(this, J, de).send("input.releaseActions", { context: this.id });
      }
      createWindowRealm(_) {
        return m(this, J, gd).call(this, _);
      }
      async addPreloadScript(_, S = {}) {
        return await this.userContext.browser.addPreloadScript(_, {
          ...S,
          contexts: [this],
        });
      }
      async addIntercept(_) {
        const {
          result: { intercept: S },
        } = await this.userContext.browser.session.send(
          "network.addIntercept",
          { ..._, contexts: [this.id] }
        );
        return S;
      }
      async removePreloadScript(_) {
        await this.userContext.browser.removePreloadScript(_);
      }
      async getCookies(_ = {}) {
        const {
          result: { cookies: S },
        } = await s(this, J, de).send("storage.getCookies", {
          ..._,
          partition: { type: "context", context: this.id },
        });
        return S;
      }
      async setCookie(_) {
        await s(this, J, de).send("storage.setCookie", {
          cookie: _,
          partition: { type: "context", context: this.id },
        });
      }
      async setFiles(_, S) {
        await s(this, J, de).send("input.setFiles", {
          context: this.id,
          element: _,
          files: S,
        });
      }
      async subscribe(_) {
        await s(this, J, de).subscribe(_, [this.id]);
      }
      async addInterception(_) {
        await s(this, J, de).subscribe(_, [this.id]);
      }
      [((t = [Es]),
      (r = [q((_) => s(_, R))]),
      (i = [q((_) => s(_, R))]),
      (a = [q((_) => s(_, R))]),
      (o = [q((_) => s(_, R))]),
      (c = [q((_) => s(_, R))]),
      (l = [q((_) => s(_, R))]),
      (d = [q((_) => s(_, R))]),
      (p = [q((_) => s(_, R))]),
      (h = [q((_) => s(_, R))]),
      (w = [q((_) => s(_, R))]),
      (b = [q((_) => s(_, R))]),
      (x = [q((_) => s(_, R))]),
      (C = [q((_) => s(_, R))]),
      (y = [q((_) => s(_, R))]),
      (v = [q((_) => s(_, R))]),
      (k = [q((_) => s(_, R))]),
      (P = [q((_) => s(_, R))]),
      (T = [q((_) => s(_, R))]),
      (D = [q((_) => s(_, R))]),
      (N = [q((_) => s(_, R))]),
      (E = [q((_) => s(_, R))]),
      re)]() {
        s(this, R) ??
          f(
            this,
            R,
            "Browsing context already closed, probably because the user context closed."
          ),
          this.emit("closed", { reason: s(this, R) }),
          s(this, ue).dispose(),
          super[re]();
      }
      async deleteCookie(..._) {
        await Promise.all(
          _.map(async (S) => {
            await s(this, J, de).send("storage.deleteCookies", {
              filter: S,
              partition: { type: "context", context: this.id },
            });
          })
        );
      }
      async locateNodes(_, S) {
        return (
          await s(this, J, de).send("browsingContext.locateNodes", {
            context: this.id,
            locator: _,
            startNodes: S.length ? S : void 0,
          })
        ).result.nodes;
      }
    }),
    (M = new WeakMap()),
    (R = new WeakMap()),
    (A = new WeakMap()),
    (V = new WeakMap()),
    (ue = new WeakMap()),
    (Ye = new WeakMap()),
    (Le = new WeakMap()),
    (J = new WeakSet()),
    (af = function () {
      s(this, ue)
        .use(new W(this.userContext))
        .once("closed", ({ reason: X }) => {
          this.dispose(`Browsing context already closed: ${X}`);
        });
      const S = s(this, ue).use(new W(s(this, J, de)));
      S.on("browsingContext.contextCreated", (X) => {
        if (X.parent !== this.id) return;
        const Ee = G.from(
          this.userContext,
          this,
          X.context,
          X.url,
          X.originalOpener
        );
        s(this, V).set(X.context, Ee);
        const nt = s(this, ue).use(new W(Ee));
        nt.once("closed", () => {
          nt.removeAllListeners(), s(this, V).delete(Ee.id);
        }),
          this.emit("browsingcontext", { browsingContext: Ee });
      }),
        S.on("browsingContext.contextDestroyed", (X) => {
          X.context === this.id &&
            this.dispose("Browsing context already closed.");
        }),
        S.on("browsingContext.domContentLoaded", (X) => {
          X.context === this.id &&
            (f(this, A, X.url), this.emit("DOMContentLoaded", void 0));
        }),
        S.on("browsingContext.load", (X) => {
          X.context === this.id &&
            (f(this, A, X.url), this.emit("load", void 0));
        }),
        S.on("browsingContext.navigationStarted", (X) => {
          if (X.context !== this.id) return;
          for (const [nt, Er] of s(this, Le))
            Er.disposed && s(this, Le).delete(nt);
          if (s(this, M) !== void 0 && !s(this, M).disposed) return;
          f(this, M, jv.from(this));
          const Ee = s(this, ue).use(new W(s(this, M)));
          for (const nt of ["fragment", "failed", "aborted"])
            Ee.once(nt, ({ url: Er }) => {
              Ee[re](), f(this, A, Er);
            });
          this.emit("navigation", { navigation: s(this, M) });
        }),
        S.on("network.beforeRequestSent", (X) => {
          if (X.context !== this.id || s(this, Le).has(X.request.request))
            return;
          const Ee = $v.from(this, X);
          s(this, Le).set(Ee.id, Ee), this.emit("request", { request: Ee });
        }),
        S.on("log.entryAdded", (X) => {
          X.source.context === this.id && this.emit("log", { entry: X });
        }),
        S.on("browsingContext.userPromptOpened", (X) => {
          if (X.context !== this.id) return;
          const Ee = Lv.from(this, X);
          this.emit("userprompt", { userPrompt: Ee });
        });
    }),
    (de = function () {
      return this.userContext.browser.session;
    }),
    (gd = function (_) {
      const S = pd.from(this, _);
      return (
        S.on("worker", (X) => {
          this.emit("worker", { realm: X });
        }),
        S
      );
    }),
    (() => {
      const _ =
        typeof Symbol == "function" && Symbol.metadata
          ? Object.create(n[Symbol.metadata] ?? null)
          : void 0;
      (g = [q((S) => s(S, R))]),
        (I = [q((S) => s(S, R))]),
        ie(
          G,
          null,
          t,
          {
            kind: "method",
            name: "dispose",
            static: !1,
            private: !1,
            access: { has: (S) => "dispose" in S, get: (S) => S.dispose },
            metadata: _,
          },
          null,
          e
        ),
        ie(
          G,
          null,
          r,
          {
            kind: "method",
            name: "activate",
            static: !1,
            private: !1,
            access: { has: (S) => "activate" in S, get: (S) => S.activate },
            metadata: _,
          },
          null,
          e
        ),
        ie(
          G,
          null,
          i,
          {
            kind: "method",
            name: "captureScreenshot",
            static: !1,
            private: !1,
            access: {
              has: (S) => "captureScreenshot" in S,
              get: (S) => S.captureScreenshot,
            },
            metadata: _,
          },
          null,
          e
        ),
        ie(
          G,
          null,
          a,
          {
            kind: "method",
            name: "close",
            static: !1,
            private: !1,
            access: { has: (S) => "close" in S, get: (S) => S.close },
            metadata: _,
          },
          null,
          e
        ),
        ie(
          G,
          null,
          o,
          {
            kind: "method",
            name: "traverseHistory",
            static: !1,
            private: !1,
            access: {
              has: (S) => "traverseHistory" in S,
              get: (S) => S.traverseHistory,
            },
            metadata: _,
          },
          null,
          e
        ),
        ie(
          G,
          null,
          c,
          {
            kind: "method",
            name: "navigate",
            static: !1,
            private: !1,
            access: { has: (S) => "navigate" in S, get: (S) => S.navigate },
            metadata: _,
          },
          null,
          e
        ),
        ie(
          G,
          null,
          l,
          {
            kind: "method",
            name: "reload",
            static: !1,
            private: !1,
            access: { has: (S) => "reload" in S, get: (S) => S.reload },
            metadata: _,
          },
          null,
          e
        ),
        ie(
          G,
          null,
          d,
          {
            kind: "method",
            name: "setCacheBehavior",
            static: !1,
            private: !1,
            access: {
              has: (S) => "setCacheBehavior" in S,
              get: (S) => S.setCacheBehavior,
            },
            metadata: _,
          },
          null,
          e
        ),
        ie(
          G,
          null,
          p,
          {
            kind: "method",
            name: "print",
            static: !1,
            private: !1,
            access: { has: (S) => "print" in S, get: (S) => S.print },
            metadata: _,
          },
          null,
          e
        ),
        ie(
          G,
          null,
          h,
          {
            kind: "method",
            name: "handleUserPrompt",
            static: !1,
            private: !1,
            access: {
              has: (S) => "handleUserPrompt" in S,
              get: (S) => S.handleUserPrompt,
            },
            metadata: _,
          },
          null,
          e
        ),
        ie(
          G,
          null,
          w,
          {
            kind: "method",
            name: "setViewport",
            static: !1,
            private: !1,
            access: {
              has: (S) => "setViewport" in S,
              get: (S) => S.setViewport,
            },
            metadata: _,
          },
          null,
          e
        ),
        ie(
          G,
          null,
          b,
          {
            kind: "method",
            name: "performActions",
            static: !1,
            private: !1,
            access: {
              has: (S) => "performActions" in S,
              get: (S) => S.performActions,
            },
            metadata: _,
          },
          null,
          e
        ),
        ie(
          G,
          null,
          x,
          {
            kind: "method",
            name: "releaseActions",
            static: !1,
            private: !1,
            access: {
              has: (S) => "releaseActions" in S,
              get: (S) => S.releaseActions,
            },
            metadata: _,
          },
          null,
          e
        ),
        ie(
          G,
          null,
          C,
          {
            kind: "method",
            name: "createWindowRealm",
            static: !1,
            private: !1,
            access: {
              has: (S) => "createWindowRealm" in S,
              get: (S) => S.createWindowRealm,
            },
            metadata: _,
          },
          null,
          e
        ),
        ie(
          G,
          null,
          y,
          {
            kind: "method",
            name: "addPreloadScript",
            static: !1,
            private: !1,
            access: {
              has: (S) => "addPreloadScript" in S,
              get: (S) => S.addPreloadScript,
            },
            metadata: _,
          },
          null,
          e
        ),
        ie(
          G,
          null,
          v,
          {
            kind: "method",
            name: "addIntercept",
            static: !1,
            private: !1,
            access: {
              has: (S) => "addIntercept" in S,
              get: (S) => S.addIntercept,
            },
            metadata: _,
          },
          null,
          e
        ),
        ie(
          G,
          null,
          k,
          {
            kind: "method",
            name: "removePreloadScript",
            static: !1,
            private: !1,
            access: {
              has: (S) => "removePreloadScript" in S,
              get: (S) => S.removePreloadScript,
            },
            metadata: _,
          },
          null,
          e
        ),
        ie(
          G,
          null,
          P,
          {
            kind: "method",
            name: "getCookies",
            static: !1,
            private: !1,
            access: { has: (S) => "getCookies" in S, get: (S) => S.getCookies },
            metadata: _,
          },
          null,
          e
        ),
        ie(
          G,
          null,
          T,
          {
            kind: "method",
            name: "setCookie",
            static: !1,
            private: !1,
            access: { has: (S) => "setCookie" in S, get: (S) => S.setCookie },
            metadata: _,
          },
          null,
          e
        ),
        ie(
          G,
          null,
          D,
          {
            kind: "method",
            name: "setFiles",
            static: !1,
            private: !1,
            access: { has: (S) => "setFiles" in S, get: (S) => S.setFiles },
            metadata: _,
          },
          null,
          e
        ),
        ie(
          G,
          null,
          N,
          {
            kind: "method",
            name: "subscribe",
            static: !1,
            private: !1,
            access: { has: (S) => "subscribe" in S, get: (S) => S.subscribe },
            metadata: _,
          },
          null,
          e
        ),
        ie(
          G,
          null,
          E,
          {
            kind: "method",
            name: "addInterception",
            static: !1,
            private: !1,
            access: {
              has: (S) => "addInterception" in S,
              get: (S) => S.addInterception,
            },
            metadata: _,
          },
          null,
          e
        ),
        ie(
          G,
          null,
          g,
          {
            kind: "method",
            name: "deleteCookie",
            static: !1,
            private: !1,
            access: {
              has: (S) => "deleteCookie" in S,
              get: (S) => S.deleteCookie,
            },
            metadata: _,
          },
          null,
          e
        ),
        ie(
          G,
          null,
          I,
          {
            kind: "method",
            name: "locateNodes",
            static: !1,
            private: !1,
            access: {
              has: (S) => "locateNodes" in S,
              get: (S) => S.locateNodes,
            },
            metadata: _,
          },
          null,
          e
        ),
        _ &&
          Object.defineProperty(G, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: _,
          });
    })(),
    G
  );
})();
/**
 * @license
 * Copyright 2024 Google Inc.
 * SPDX-License-Identifier: Apache-2.0
 */ var Hv = function (n, e, t) {
    for (var r = arguments.length > 2, i = 0; i < e.length; i++)
      t = r ? e[i].call(n, t) : e[i].call(n);
    return r ? t : void 0;
  },
  Ir = function (n, e, t, r, i, a) {
    function o(v) {
      if (v !== void 0 && typeof v != "function")
        throw new TypeError("Function expected");
      return v;
    }
    for (
      var c = r.kind,
        l = c === "getter" ? "get" : c === "setter" ? "set" : "value",
        d = !e && n ? (r.static ? n : n.prototype) : null,
        p = e || (d ? Object.getOwnPropertyDescriptor(d, r.name) : {}),
        h,
        w = !1,
        b = t.length - 1;
      b >= 0;
      b--
    ) {
      var x = {};
      for (var C in r) x[C] = C === "access" ? {} : r[C];
      for (var C in r.access) x.access[C] = r.access[C];
      x.addInitializer = function (v) {
        if (w)
          throw new TypeError(
            "Cannot add initializers after decoration has completed"
          );
        a.push(o(v || null));
      };
      var y = (0, t[b])(
        c === "accessor" ? { get: p.get, set: p.set } : p[l],
        x
      );
      if (c === "accessor") {
        if (y === void 0) continue;
        if (y === null || typeof y != "object")
          throw new TypeError("Object expected");
        (h = o(y.get)) && (p.get = h),
          (h = o(y.set)) && (p.set = h),
          (h = o(y.init)) && i.unshift(h);
      } else (h = o(y)) && (c === "field" ? i.unshift(h) : (p[l] = h));
    }
    d && Object.defineProperty(d, r.name, p), (w = !0);
  };
let Ko = (() => {
  var l, d, p, h, w, b, of, Ts;
  let n = W,
    e = [],
    t,
    r,
    i,
    a,
    o,
    c;
  return (
    (l = class extends n {
      constructor(k, P) {
        super();
        u(this, b);
        u(this, d, Hv(this, e));
        u(this, p, new Map());
        u(this, h, new _t());
        u(this, w);
        F(this, "browser");
        f(this, w, P), (this.browser = k);
      }
      static create(k, P) {
        var D;
        const T = new l(k, P);
        return m((D = T), b, of).call(D), T;
      }
      get browsingContexts() {
        return s(this, p).values();
      }
      get closed() {
        return s(this, d) !== void 0;
      }
      get disposed() {
        return this.closed;
      }
      get id() {
        return s(this, w);
      }
      dispose(k) {
        f(this, d, k), this[re]();
      }
      async createBrowsingContext(k, P = {}) {
        var N;
        const {
            result: { context: T },
          } = await s(this, b, Ts).send("browsingContext.create", {
            type: k,
            ...P,
            referenceContext: (N = P.referenceContext) == null ? void 0 : N.id,
            userContext: s(this, w),
          }),
          D = s(this, p).get(T);
        return (
          Ne(
            D,
            "The WebDriver BiDi implementation is failing to create a browsing context correctly."
          ),
          D
        );
      }
      async remove() {
        try {
          await s(this, b, Ts).send("browser.removeUserContext", {
            userContext: s(this, w),
          });
        } finally {
          this.dispose("User context already closed.");
        }
      }
      async getCookies(k = {}, P = void 0) {
        const {
          result: { cookies: T },
        } = await s(this, b, Ts).send("storage.getCookies", {
          ...k,
          partition: {
            type: "storageKey",
            userContext: s(this, w),
            sourceOrigin: P,
          },
        });
        return T;
      }
      async setCookie(k, P) {
        await s(this, b, Ts).send("storage.setCookie", {
          cookie: k,
          partition: {
            type: "storageKey",
            sourceOrigin: P,
            userContext: this.id,
          },
        });
      }
      async setPermissions(k, P, T) {
        await s(this, b, Ts).send("permissions.setPermission", {
          origin: k,
          descriptor: P,
          state: T,
          userContext: s(this, w),
        });
      }
      [((t = [Es]),
      (r = [q((k) => s(k, d))]),
      (i = [q((k) => s(k, d))]),
      (a = [q((k) => s(k, d))]),
      (o = [q((k) => s(k, d))]),
      (c = [q((k) => s(k, d))]),
      re)]() {
        s(this, d) ??
          f(
            this,
            d,
            "User context already closed, probably because the browser disconnected/closed."
          ),
          this.emit("closed", { reason: s(this, d) }),
          s(this, h).dispose(),
          super[re]();
      }
    }),
    (d = new WeakMap()),
    (p = new WeakMap()),
    (h = new WeakMap()),
    (w = new WeakMap()),
    (b = new WeakSet()),
    (of = function () {
      const k = s(this, h).use(new W(this.browser));
      k.once("closed", ({ reason: T }) => {
        this.dispose(`User context was closed: ${T}`);
      }),
        k.once("disconnected", ({ reason: T }) => {
          this.dispose(`User context was closed: ${T}`);
        }),
        s(this, h)
          .use(new W(s(this, b, Ts)))
          .on("browsingContext.contextCreated", (T) => {
            if (T.parent || T.userContext !== s(this, w)) return;
            const D = qv.from(this, void 0, T.context, T.url, T.originalOpener);
            s(this, p).set(D.id, D);
            const N = s(this, h).use(new W(D));
            N.on("closed", () => {
              N.removeAllListeners(), s(this, p).delete(D.id);
            }),
              this.emit("browsingcontext", { browsingContext: D });
          });
    }),
    (Ts = function () {
      return this.browser.session;
    }),
    (() => {
      const k =
        typeof Symbol == "function" && Symbol.metadata
          ? Object.create(n[Symbol.metadata] ?? null)
          : void 0;
      Ir(
        l,
        null,
        t,
        {
          kind: "method",
          name: "dispose",
          static: !1,
          private: !1,
          access: { has: (P) => "dispose" in P, get: (P) => P.dispose },
          metadata: k,
        },
        null,
        e
      ),
        Ir(
          l,
          null,
          r,
          {
            kind: "method",
            name: "createBrowsingContext",
            static: !1,
            private: !1,
            access: {
              has: (P) => "createBrowsingContext" in P,
              get: (P) => P.createBrowsingContext,
            },
            metadata: k,
          },
          null,
          e
        ),
        Ir(
          l,
          null,
          i,
          {
            kind: "method",
            name: "remove",
            static: !1,
            private: !1,
            access: { has: (P) => "remove" in P, get: (P) => P.remove },
            metadata: k,
          },
          null,
          e
        ),
        Ir(
          l,
          null,
          a,
          {
            kind: "method",
            name: "getCookies",
            static: !1,
            private: !1,
            access: { has: (P) => "getCookies" in P, get: (P) => P.getCookies },
            metadata: k,
          },
          null,
          e
        ),
        Ir(
          l,
          null,
          o,
          {
            kind: "method",
            name: "setCookie",
            static: !1,
            private: !1,
            access: { has: (P) => "setCookie" in P, get: (P) => P.setCookie },
            metadata: k,
          },
          null,
          e
        ),
        Ir(
          l,
          null,
          c,
          {
            kind: "method",
            name: "setPermissions",
            static: !1,
            private: !1,
            access: {
              has: (P) => "setPermissions" in P,
              get: (P) => P.setPermissions,
            },
            metadata: k,
          },
          null,
          e
        ),
        k &&
          Object.defineProperty(l, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: k,
          });
    })(),
    F(l, "DEFAULT", "default"),
    l
  );
})();
/**
 * @license
 * Copyright 2023 Google Inc.
 * SPDX-License-Identifier: Apache-2.0
 */ var br, cf, wd;
class io {
  static deserialize(e) {
    var t, r, i, a;
    if (!e) {
      Re("Service did not produce a result.");
      return;
    }
    switch (e.type) {
      case "array":
        return (t = e.value) == null
          ? void 0
          : t.map((o) => this.deserialize(o));
      case "set":
        return (r = e.value) == null
          ? void 0
          : r.reduce((o, c) => o.add(this.deserialize(c)), new Set());
      case "object":
        return (i = e.value) == null
          ? void 0
          : i.reduce((o, c) => {
              const { key: l, value: d } = m(this, br, wd).call(this, c);
              return (o[l] = d), o;
            }, {});
      case "map":
        return (a = e.value) == null
          ? void 0
          : a.reduce((o, c) => {
              const { key: l, value: d } = m(this, br, wd).call(this, c);
              return o.set(l, d);
            }, new Map());
      case "promise":
        return {};
      case "regexp":
        return new RegExp(e.value.pattern, e.value.flags);
      case "date":
        return new Date(e.value);
      case "undefined":
        return;
      case "null":
        return null;
      case "number":
        return m(this, br, cf).call(this, e.value);
      case "bigint":
        return BigInt(e.value);
      case "boolean":
        return !!e.value;
      case "string":
        return e.value;
    }
    Re(`Deserialization of type ${e.type} not supported.`);
  }
}
(br = new WeakSet()),
  (cf = function (e) {
    switch (e) {
      case "-0":
        return -0;
      case "NaN":
        return NaN;
      case "Infinity":
        return 1 / 0;
      case "-Infinity":
        return -1 / 0;
      default:
        return e;
    }
  }),
  (wd = function ([e, t]) {
    const r = typeof e == "string" ? e : this.deserialize(e),
      i = this.deserialize(t);
    return { key: r, value: i };
  }),
  u(io, br);
/**
 * @license
 * Copyright 2017 Google Inc.
 * SPDX-License-Identifier: Apache-2.0
 */ var $a;
const Gd = class Gd extends Gf {
  constructor(t) {
    super(t.info.type, t.info.message, t.info.defaultValue);
    u(this, $a);
    f(this, $a, t), (this.handled = t.handled);
  }
  static from(t) {
    return new Gd(t);
  }
  async handle(t) {
    await s(this, $a).handle({ accept: t.accept, userText: t.text });
  }
};
$a = new WeakMap();
let yd = Gd;
/**
 * @license
 * Copyright 2023 Google Inc.
 * SPDX-License-Identifier: Apache-2.0
 */ var xt, $n;
const Xd = class Xd extends Xf {
  constructor(t, r) {
    super();
    u(this, xt);
    F(this, "realm");
    u(this, $n, !1);
    f(this, xt, t), (this.realm = r);
  }
  static from(t, r) {
    return new Xd(t, r);
  }
  get disposed() {
    return s(this, $n);
  }
  async jsonValue() {
    return await this.evaluate((t) => t);
  }
  asElement() {
    return null;
  }
  async dispose() {
    s(this, $n) || (f(this, $n, !0), await this.realm.destroyHandles([this]));
  }
  get isPrimitiveValue() {
    switch (s(this, xt).type) {
      case "string":
      case "number":
      case "bigint":
      case "boolean":
      case "undefined":
      case "null":
        return !0;
      default:
        return !1;
    }
  }
  toString() {
    return this.isPrimitiveValue
      ? "JSHandle:" + io.deserialize(s(this, xt))
      : "JSHandle@" + s(this, xt).type;
  }
  get id() {
    return "handle" in s(this, xt) ? s(this, xt).handle : void 0;
  }
  remoteValue() {
    return s(this, xt);
  }
  remoteObject() {
    throw new H("Not available in WebDriver BiDi");
  }
};
(xt = new WeakMap()), ($n = new WeakMap());
let yr = Xd;
/**
 * @license
 * Copyright 2023 Google Inc.
 * SPDX-License-Identifier: Apache-2.0
 */ var Kv = function (n, e, t) {
    for (var r = arguments.length > 2, i = 0; i < e.length; i++)
      t = r ? e[i].call(n, t) : e[i].call(n);
    return r ? t : void 0;
  },
  Fl = function (n, e, t, r, i, a) {
    function o(v) {
      if (v !== void 0 && typeof v != "function")
        throw new TypeError("Function expected");
      return v;
    }
    for (
      var c = r.kind,
        l = c === "getter" ? "get" : c === "setter" ? "set" : "value",
        d = !e && n ? (r.static ? n : n.prototype) : null,
        p = e || (d ? Object.getOwnPropertyDescriptor(d, r.name) : {}),
        h,
        w = !1,
        b = t.length - 1;
      b >= 0;
      b--
    ) {
      var x = {};
      for (var C in r) x[C] = C === "access" ? {} : r[C];
      for (var C in r.access) x.access[C] = r.access[C];
      x.addInitializer = function (v) {
        if (w)
          throw new TypeError(
            "Cannot add initializers after decoration has completed"
          );
        a.push(o(v || null));
      };
      var y = (0, t[b])(
        c === "accessor" ? { get: p.get, set: p.set } : p[l],
        x
      );
      if (c === "accessor") {
        if (y === void 0) continue;
        if (y === null || typeof y != "object")
          throw new TypeError("Object expected");
        (h = o(y.get)) && (p.get = h),
          (h = o(y.set)) && (p.set = h),
          (h = o(y.init)) && i.unshift(h);
      } else (h = o(y)) && (c === "field" ? i.unshift(h) : (p[l] = h));
    }
    d && Object.defineProperty(d, r.name, p), (w = !0);
  },
  zv = function (n, e, t) {
    if (e != null) {
      if (typeof e != "object" && typeof e != "function")
        throw new TypeError("Object expected.");
      var r, i;
      if (t) {
        if (!Symbol.asyncDispose)
          throw new TypeError("Symbol.asyncDispose is not defined.");
        r = e[Symbol.asyncDispose];
      }
      if (r === void 0) {
        if (!Symbol.dispose)
          throw new TypeError("Symbol.dispose is not defined.");
        (r = e[Symbol.dispose]), t && (i = r);
      }
      if (typeof r != "function") throw new TypeError("Object not disposable.");
      i &&
        (r = function () {
          try {
            i.call(this);
          } catch (a) {
            return Promise.reject(a);
          }
        }),
        n.stack.push({ value: e, dispose: r, async: t });
    } else t && n.stack.push({ async: !0 });
    return e;
  },
  Wv = (function (n) {
    return function (e) {
      function t(o) {
        (e.error = e.hasError
          ? new n(o, e.error, "An error was suppressed during disposal.")
          : o),
          (e.hasError = !0);
      }
      var r,
        i = 0;
      function a() {
        for (; (r = e.stack.pop()); )
          try {
            if (!r.async && i === 1)
              return (i = 0), e.stack.push(r), Promise.resolve().then(a);
            if (r.dispose) {
              var o = r.dispose.call(r.value);
              if (r.async)
                return (
                  (i |= 2),
                  Promise.resolve(o).then(a, function (c) {
                    return t(c), a();
                  })
                );
            } else i |= 1;
          } catch (c) {
            t(c);
          }
        if (i === 1)
          return e.hasError ? Promise.reject(e.error) : Promise.resolve();
        if (e.hasError) throw e.error;
      }
      return a();
    };
  })(
    typeof SuppressedError == "function"
      ? SuppressedError
      : function (n, e, t) {
          var r = new Error(t);
          return (
            (r.name = "SuppressedError"), (r.error = n), (r.suppressed = e), r
          );
        }
  );
let zo = (() => {
  var i, a;
  let n = Jf,
    e = [],
    t,
    r;
  return (
    (a = class extends n {
      constructor(l, d) {
        super(yr.from(l, d));
        u(this, i, Kv(this, e));
      }
      static from(l, d) {
        return new a(l, d);
      }
      get realm() {
        return this.handle.realm;
      }
      get frame() {
        return this.realm.environment;
      }
      remoteValue() {
        return this.handle.remoteValue();
      }
      async autofill(l) {
        const d = this.frame.client,
          h = (await d.send("DOM.describeNode", { objectId: this.handle.id }))
            .node.backendNodeId,
          w = this.frame._id;
        await d.send("Autofill.trigger", {
          fieldId: h,
          frameId: w,
          card: l.creditCard,
        });
      }
      async contentFrame() {
        const l = { stack: [], error: void 0, hasError: !1 };
        try {
          const p = zv(
            l,
            await this.evaluateHandle((h) => {
              if (
                h instanceof HTMLIFrameElement ||
                h instanceof HTMLFrameElement
              )
                return h.contentWindow;
            }),
            !1
          ).remoteValue();
          return p.type === "window"
            ? this.frame
                .page()
                .frames()
                .find((h) => h._id === p.value.context) ?? null
            : null;
        } catch (d) {
          (l.error = d), (l.hasError = !0);
        } finally {
          Wv(l);
        }
      }
      async uploadFile(...l) {
        const d = Qf.value.path;
        d &&
          (l = l.map((p) =>
            d.win32.isAbsolute(p) || d.posix.isAbsolute(p) ? p : d.resolve(p)
          )),
          await this.frame.setFiles(this, l);
      }
      async *queryAXTree(l, d) {
        const p = await this.frame.locateNodes(this, {
          type: "accessibility",
          value: { role: d, name: l },
        });
        return yield* Ql.map(p, (h) => Promise.resolve(a.from(h, this.realm)));
      }
      async backendNodeId() {
        if (!this.frame.page().browser().cdpSupported) throw new H();
        if (s(this, i)) return s(this, i);
        const { node: l } = await this.frame.client.send("DOM.describeNode", {
          objectId: this.handle.id,
        });
        return f(this, i, l.backendNodeId), s(this, i);
      }
    }),
    (i = new WeakMap()),
    (() => {
      const l =
        typeof Symbol == "function" && Symbol.metadata
          ? Object.create(n[Symbol.metadata] ?? null)
          : void 0;
      (t = [q()]),
        (r = [q(), Yf]),
        Fl(
          a,
          null,
          t,
          {
            kind: "method",
            name: "autofill",
            static: !1,
            private: !1,
            access: { has: (d) => "autofill" in d, get: (d) => d.autofill },
            metadata: l,
          },
          null,
          e
        ),
        Fl(
          a,
          null,
          r,
          {
            kind: "method",
            name: "contentFrame",
            static: !1,
            private: !1,
            access: {
              has: (d) => "contentFrame" in d,
              get: (d) => d.contentFrame,
            },
            metadata: l,
          },
          null,
          e
        ),
        l &&
          Object.defineProperty(a, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: l,
          });
    })(),
    a
  );
})();
/**
 * @license
 * Copyright 2023 Google Inc.
 * SPDX-License-Identifier: Apache-2.0
 */ var Cu = function (n, e, t) {
    if (e != null) {
      if (typeof e != "object" && typeof e != "function")
        throw new TypeError("Object expected.");
      var r, i;
      if (t) {
        if (!Symbol.asyncDispose)
          throw new TypeError("Symbol.asyncDispose is not defined.");
        r = e[Symbol.asyncDispose];
      }
      if (r === void 0) {
        if (!Symbol.dispose)
          throw new TypeError("Symbol.dispose is not defined.");
        (r = e[Symbol.dispose]), t && (i = r);
      }
      if (typeof r != "function") throw new TypeError("Object not disposable.");
      i &&
        (r = function () {
          try {
            i.call(this);
          } catch (a) {
            return Promise.reject(a);
          }
        }),
        n.stack.push({ value: e, dispose: r, async: t });
    } else t && n.stack.push({ async: !0 });
    return e;
  },
  Vv = (function (n) {
    return function (e) {
      function t(o) {
        (e.error = e.hasError
          ? new n(o, e.error, "An error was suppressed during disposal.")
          : o),
          (e.hasError = !0);
      }
      var r,
        i = 0;
      function a() {
        for (; (r = e.stack.pop()); )
          try {
            if (!r.async && i === 1)
              return (i = 0), e.stack.push(r), Promise.resolve().then(a);
            if (r.dispose) {
              var o = r.dispose.call(r.value);
              if (r.async)
                return (
                  (i |= 2),
                  Promise.resolve(o).then(a, function (c) {
                    return t(c), a();
                  })
                );
            } else i |= 1;
          } catch (c) {
            t(c);
          }
        if (i === 1)
          return e.hasError ? Promise.reject(e.error) : Promise.resolve();
        if (e.hasError) throw e.error;
      }
      return a();
    };
  })(
    typeof SuppressedError == "function"
      ? SuppressedError
      : function (n, e, t) {
          var r = new Error(t);
          return (
            (r.name = "SuppressedError"), (r.error = n), (r.suppressed = e), r
          );
        }
  ),
  bs,
  Ba,
  Bn,
  Ln,
  La,
  Ua,
  It,
  uf,
  df,
  wc,
  lf,
  hf;
const Jd = class Jd {
  constructor(e, t, r, i = !1) {
    u(this, It);
    u(this, bs);
    F(this, "name");
    u(this, Ba);
    u(this, Bn);
    u(this, Ln);
    u(this, La, []);
    u(this, Ua, new _t());
    u(this, wc, async (e) => {
      const t = { stack: [], error: void 0, hasError: !1 };
      try {
        if (e.channel !== s(this, Ln)) return;
        const r = m(this, It, lf).call(this, e.source);
        if (!r) return;
        const i = Cu(t, yr.from(e.data, r), !1),
          a = Cu(t, await i.evaluateHandle(([, , d]) => d), !1),
          o = Cu(t, new _t(), !1),
          c = [];
        for (const [d, p] of await a.getProperties()) {
          if ((o.use(p), p instanceof zo)) {
            (c[+d] = p), o.use(p);
            continue;
          }
          c[+d] = p.jsonValue();
        }
        let l;
        try {
          l = await s(this, Ba).call(this, ...(await Promise.all(c)));
        } catch (d) {
          try {
            d instanceof Error
              ? await i.evaluate(
                  ([, p], h, w, b) => {
                    const x = new Error(w);
                    (x.name = h), b && (x.stack = b), p(x);
                  },
                  d.name,
                  d.message,
                  d.stack
                )
              : await i.evaluate(([, p], h) => {
                  p(h);
                }, d);
          } catch (p) {
            Re(p);
          }
          return;
        }
        try {
          await i.evaluate(([d], p) => {
            d(p);
          }, l);
        } catch (d) {
          Re(d);
        }
      } catch (r) {
        (t.error = r), (t.hasError = !0);
      } finally {
        Vv(t);
      }
    });
    f(this, bs, e),
      (this.name = t),
      f(this, Ba, r),
      f(this, Bn, i),
      f(
        this,
        Ln,
        `__puppeteer__${s(this, bs)._id}_page_exposeFunction_${this.name}`
      );
  }
  static async from(e, t, r, i = !1) {
    var o;
    const a = new Jd(e, t, r, i);
    return await m((o = a), It, uf).call(o), a;
  }
  [Symbol.dispose]() {
    this[Symbol.asyncDispose]().catch(Re);
  }
  async [Symbol.asyncDispose]() {
    s(this, Ua).dispose(),
      await Promise.all(
        s(this, La).map(async ([e, t]) => {
          const r = s(this, Bn) ? e.isolatedRealm() : e.mainRealm();
          try {
            await Promise.all([
              r.evaluate((i) => {
                delete globalThis[i];
              }, this.name),
              ...e.childFrames().map((i) =>
                i.evaluate((a) => {
                  delete globalThis[a];
                }, this.name)
              ),
              e.browsingContext.removePreloadScript(t),
            ]);
          } catch (i) {
            Re(i);
          }
        })
      );
  }
};
(bs = new WeakMap()),
  (Ba = new WeakMap()),
  (Bn = new WeakMap()),
  (Ln = new WeakMap()),
  (La = new WeakMap()),
  (Ua = new WeakMap()),
  (It = new WeakSet()),
  (uf = async function () {
    const e = s(this, It, df),
      t = {
        type: "channel",
        value: { channel: s(this, Ln), ownership: "root" },
      };
    s(this, Ua)
      .use(new W(e))
      .on(Z.ChromiumBidi.Script.EventNames.Message, s(this, wc));
    const i = Zl(
        Zf(
          (o) => {
            Object.assign(globalThis, {
              [PLACEHOLDER("name")]: function (...c) {
                return new Promise((l, d) => {
                  o([l, d, c]);
                });
              },
            });
          },
          { name: JSON.stringify(this.name) }
        )
      ),
      a = [s(this, bs)];
    for (const o of a) a.push(...o.childFrames());
    await Promise.all(
      a.map(async (o) => {
        const c = s(this, Bn) ? o.isolatedRealm() : o.mainRealm();
        try {
          const [l] = await Promise.all([
            o.browsingContext.addPreloadScript(i, {
              arguments: [t],
              sandbox: c.sandbox,
            }),
            c.realm.callFunction(i, !1, { arguments: [t] }),
          ]);
          s(this, La).push([o, l]);
        } catch (l) {
          Re(l);
        }
      })
    );
  }),
  (df = function () {
    return s(this, bs).page().browser().connection;
  }),
  (wc = new WeakMap()),
  (lf = function (e) {
    const t = m(this, It, hf).call(this, e.context);
    if (t) return t.realm(e.realm);
  }),
  (hf = function (e) {
    const t = [s(this, bs)];
    for (const r of t) {
      if (r._id === e) return r;
      t.push(...r.childFrames());
    }
  });
let Ei = Jd;
var Gv = function (n, e, t) {
    for (var r = arguments.length > 2, i = 0; i < e.length; i++)
      t = r ? e[i].call(n, t) : e[i].call(n);
    return r ? t : void 0;
  },
  Xv = function (n, e, t, r, i, a) {
    function o(v) {
      if (v !== void 0 && typeof v != "function")
        throw new TypeError("Function expected");
      return v;
    }
    for (
      var c = r.kind,
        l = c === "getter" ? "get" : c === "setter" ? "set" : "value",
        d = !e && n ? (r.static ? n : n.prototype) : null,
        p = e || (d ? Object.getOwnPropertyDescriptor(d, r.name) : {}),
        h,
        w = !1,
        b = t.length - 1;
      b >= 0;
      b--
    ) {
      var x = {};
      for (var C in r) x[C] = C === "access" ? {} : r[C];
      for (var C in r.access) x.access[C] = r.access[C];
      x.addInitializer = function (v) {
        if (w)
          throw new TypeError(
            "Cannot add initializers after decoration has completed"
          );
        a.push(o(v || null));
      };
      var y = (0, t[b])(
        c === "accessor" ? { get: p.get, set: p.set } : p[l],
        x
      );
      if (c === "accessor") {
        if (y === void 0) continue;
        if (y === null || typeof y != "object")
          throw new TypeError("Object expected");
        (h = o(y.get)) && (p.get = h),
          (h = o(y.set)) && (p.set = h),
          (h = o(y.init)) && i.unshift(h);
      } else (h = o(y)) && (c === "field" ? i.unshift(h) : (p[l] = h));
    }
    d && Object.defineProperty(d, r.name, p), (w = !0);
  };
let Jv = (() => {
  var r, i, a, o, c, pf, d;
  let n = tm,
    e = [],
    t;
  return (
    (d = class extends n {
      constructor(w, b, x) {
        super();
        u(this, c);
        u(this, r, Gv(this, e));
        u(this, i);
        u(this, a);
        u(this, o, !1);
        f(this, r, w), f(this, i, b), f(this, o, x);
        const C = w["goog:securityDetails"];
        x && C && f(this, a, new em(C));
      }
      static from(w, b, x) {
        var y;
        const C = new d(w, b, x);
        return m((y = C), c, pf).call(y), C;
      }
      remoteAddress() {
        return { ip: "", port: -1 };
      }
      url() {
        return s(this, r).url;
      }
      status() {
        return s(this, r).status;
      }
      statusText() {
        return s(this, r).statusText;
      }
      headers() {
        const w = {};
        for (const b of s(this, r).headers)
          b.value.type === "string" &&
            (w[b.name.toLowerCase()] = b.value.value);
        return w;
      }
      request() {
        return s(this, i);
      }
      fromCache() {
        return s(this, r).fromCache;
      }
      timing() {
        const w = s(this, i).timing();
        return {
          requestTime: w.requestTime,
          proxyStart: -1,
          proxyEnd: -1,
          dnsStart: w.dnsStart,
          dnsEnd: w.dnsEnd,
          connectStart: w.connectStart,
          connectEnd: w.connectEnd,
          sslStart: w.tlsStart,
          sslEnd: -1,
          workerStart: -1,
          workerReady: -1,
          workerFetchStart: -1,
          workerRespondWithSettled: -1,
          workerRouterEvaluationStart: -1,
          workerCacheLookupStart: -1,
          sendStart: w.requestStart,
          sendEnd: -1,
          pushStart: -1,
          pushEnd: -1,
          receiveHeadersStart: w.responseStart,
          receiveHeadersEnd: w.responseEnd,
        };
      }
      frame() {
        return s(this, i).frame();
      }
      fromServiceWorker() {
        return !1;
      }
      securityDetails() {
        if (!s(this, o)) throw new H();
        return s(this, a) ?? null;
      }
      content() {
        throw new H();
      }
    }),
    (r = new WeakMap()),
    (i = new WeakMap()),
    (a = new WeakMap()),
    (o = new WeakMap()),
    (c = new WeakSet()),
    (pf = function () {
      var w, b;
      s(this, r).fromCache &&
        ((s(this, i)._fromMemoryCache = !0),
        (w = s(this, i).frame()) == null ||
          w.page().trustedEmitter.emit("requestservedfromcache", s(this, i))),
        (b = s(this, i).frame()) == null ||
          b.page().trustedEmitter.emit("response", this);
    }),
    (() => {
      const w =
        typeof Symbol == "function" && Symbol.metadata
          ? Object.create(n[Symbol.metadata] ?? null)
          : void 0;
      (t = [sm]),
        Xv(
          d,
          null,
          t,
          {
            kind: "method",
            name: "remoteAddress",
            static: !1,
            private: !1,
            access: {
              has: (b) => "remoteAddress" in b,
              get: (b) => b.remoteAddress,
            },
            metadata: w,
          },
          null,
          e
        ),
        w &&
          Object.defineProperty(d, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: w,
          });
    })(),
    d
  );
})();
var vd;
const ff = new WeakMap();
var pr, qa, xe, oe, Be, gf, bd, Cd, xd, Ha, yc;
class mf extends tl {
  constructor(t, r, i) {
    super();
    u(this, Be);
    u(this, pr);
    u(this, qa, null);
    F(this, "id");
    u(this, xe);
    u(this, oe);
    u(this, Ha, !1);
    u(this, yc, async () => {
      if (!s(this, xe)) return;
      const t = s(this, xe).page()._credentials;
      t && !s(this, Ha)
        ? (f(this, Ha, !0),
          s(this, oe).continueWithAuth({
            action: "provideCredentials",
            credentials: {
              type: "password",
              username: t.username,
              password: t.password,
            },
          }))
        : s(this, oe).continueWithAuth({ action: "cancel" });
    });
    ff.set(t, this),
      (this.interception.enabled = t.isBlocked),
      f(this, oe, t),
      f(this, xe, r),
      f(this, pr, i ? s(i, pr) : []),
      (this.id = t.id);
  }
  static from(t, r, i) {
    var o;
    const a = new vd(t, r, i);
    return m((o = a), Be, gf).call(o), a;
  }
  get client() {
    return s(this, xe).client;
  }
  url() {
    return s(this, oe).url;
  }
  resourceType() {
    if (!s(this, xe).page().browser().cdpSupported) throw new H();
    return (s(this, oe).resourceType || "other").toLowerCase();
  }
  method() {
    return s(this, oe).method;
  }
  postData() {
    if (!s(this, xe).page().browser().cdpSupported) throw new H();
    return s(this, oe).postData;
  }
  hasPostData() {
    if (!s(this, xe).page().browser().cdpSupported) throw new H();
    return s(this, oe).hasPostData;
  }
  async fetchPostData() {
    throw new H();
  }
  headers() {
    const t = {};
    for (const r of s(this, oe).headers)
      t[r.name.toLowerCase()] = r.value.value;
    return { ...t, ...s(this, Be, Cd), ...s(this, Be, xd) };
  }
  response() {
    return s(this, qa);
  }
  failure() {
    return s(this, oe).error === void 0
      ? null
      : { errorText: s(this, oe).error };
  }
  isNavigationRequest() {
    return s(this, oe).navigation !== void 0;
  }
  initiator() {
    return s(this, oe).initiator;
  }
  redirectChain() {
    return s(this, pr).slice();
  }
  frame() {
    return s(this, xe);
  }
  async continue(t, r) {
    return await super.continue(
      { headers: s(this, Be, bd) ? this.headers() : void 0, ...t },
      r
    );
  }
  async _continue(t = {}) {
    const r = Al(t.headers);
    return (
      (this.interception.handled = !0),
      await s(this, oe)
        .continueRequest({
          url: t.url,
          method: t.method,
          body: t.postData ? { type: "base64", value: rm(t.postData) } : void 0,
          headers: r.length > 0 ? r : void 0,
        })
        .catch((i) => ((this.interception.handled = !1), nm(i)))
    );
  }
  async _abort() {
    return (
      (this.interception.handled = !0),
      await s(this, oe)
        .failRequest()
        .catch((t) => {
          throw ((this.interception.handled = !1), t);
        })
    );
  }
  async _respond(t, r) {
    this.interception.handled = !0;
    let i;
    t.body && (i = tl.getResponse(t.body));
    const a = Al(t.headers),
      o = a.some((l) => l.name === "content-length");
    t.contentType &&
      a.push({
        name: "content-type",
        value: { type: "string", value: t.contentType },
      }),
      i != null &&
        i.contentLength &&
        !o &&
        a.push({
          name: "content-length",
          value: { type: "string", value: String(i.contentLength) },
        });
    const c = t.status || 200;
    return await s(this, oe)
      .provideResponse({
        statusCode: c,
        headers: a.length > 0 ? a : void 0,
        reasonPhrase: im[c],
        body:
          i != null && i.base64
            ? { type: "base64", value: i == null ? void 0 : i.base64 }
            : void 0,
      })
      .catch((l) => {
        throw ((this.interception.handled = !1), l);
      });
  }
  timing() {
    return s(this, oe).timing();
  }
}
(pr = new WeakMap()),
  (qa = new WeakMap()),
  (xe = new WeakMap()),
  (oe = new WeakMap()),
  (Be = new WeakSet()),
  (gf = function () {
    s(this, oe).on("redirect", (t) => {
      const r = vd.from(t, s(this, xe), this);
      s(this, pr).push(this),
        t.once("success", () => {
          s(this, xe).page().trustedEmitter.emit("requestfinished", r);
        }),
        t.once("error", () => {
          s(this, xe).page().trustedEmitter.emit("requestfailed", r);
        }),
        r.finalizeInterceptions();
    }),
      s(this, oe).once("success", (t) => {
        f(
          this,
          qa,
          Jv.from(t, this, s(this, xe).page().browser().cdpSupported)
        );
      }),
      s(this, oe).on("authenticate", s(this, yc)),
      s(this, xe).page().trustedEmitter.emit("request", this),
      s(this, Be, bd) &&
        this.interception.handlers.push(async () => {
          await this.continue({ headers: this.headers() }, 0);
        });
  }),
  (bd = function () {
    return !!(
      Object.keys(s(this, Be, Cd)).length || Object.keys(s(this, Be, xd)).length
    );
  }),
  (Cd = function () {
    var t;
    return (
      ((t = s(this, xe)) == null ? void 0 : t.page()._extraHTTPHeaders) ?? {}
    );
  }),
  (xd = function () {
    var t;
    return (
      ((t = s(this, xe)) == null ? void 0 : t.page()._userAgentHeaders) ?? {}
    );
  }),
  (Ha = new WeakMap()),
  (yc = new WeakMap());
vd = mf;
function Al(n) {
  const e = [];
  for (const [t, r] of Object.entries(n ?? []))
    if (!Object.is(r, void 0)) {
      const i = Array.isArray(r) ? r : [r];
      for (const a of i)
        e.push({
          name: t.toLowerCase(),
          value: { type: "string", value: String(a) },
        });
    }
  return e;
}
/**
 * @license
 * Copyright 2023 Google Inc.
 * SPDX-License-Identifier: Apache-2.0
 */ class $l extends Error {}
var Jn, yf, vf;
class wf {
  static serialize(e) {
    switch (typeof e) {
      case "symbol":
      case "function":
        throw new $l(`Unable to serializable ${typeof e}`);
      case "object":
        return m(this, Jn, vf).call(this, e);
      case "undefined":
        return { type: "undefined" };
      case "number":
        return m(this, Jn, yf).call(this, e);
      case "bigint":
        return { type: "bigint", value: e.toString() };
      case "string":
        return { type: "string", value: e };
      case "boolean":
        return { type: "boolean", value: e };
    }
  }
}
(Jn = new WeakSet()),
  (yf = function (e) {
    let t;
    return (
      Object.is(e, -0)
        ? (t = "-0")
        : Object.is(e, 1 / 0)
        ? (t = "Infinity")
        : Object.is(e, -1 / 0)
        ? (t = "-Infinity")
        : Object.is(e, NaN)
        ? (t = "NaN")
        : (t = e),
      { type: "number", value: t }
    );
  }),
  (vf = function (e) {
    if (e === null) return { type: "null" };
    if (Array.isArray(e))
      return { type: "array", value: e.map((r) => this.serialize(r)) };
    if (am(e)) {
      try {
        JSON.stringify(e);
      } catch (r) {
        throw (
          (r instanceof TypeError &&
            r.message.startsWith("Converting circular structure to JSON") &&
            (r.message += " Recursive objects are not allowed."),
          r)
        );
      }
      const t = [];
      for (const r in e) t.push([this.serialize(r), this.serialize(e[r])]);
      return { type: "object", value: t };
    } else {
      if (om(e))
        return { type: "regexp", value: { pattern: e.source, flags: e.flags } };
      if (cm(e)) return { type: "date", value: e.toISOString() };
    }
    throw new $l(
      "Custom object serialization not possible. Use plain objects instead."
    );
  }),
  u(wf, Jn);
/**
 * @license
 * Copyright 2023 Google Inc.
 * SPDX-License-Identifier: Apache-2.0
 */ function Yv(n) {
  if (n.exception.type !== "error") return io.deserialize(n.exception);
  const [e = "", ...t] = n.text.split(": "),
    r = t.join(": "),
    i = new Error(r);
  i.name = e;
  const a = [];
  if (n.stackTrace && a.length < Error.stackTraceLimit)
    for (const o of n.stackTrace.callFrames.reverse()) {
      if (bo.isPuppeteerURL(o.url) && o.url !== bo.INTERNAL_URL) {
        const c = bo.parse(o.url);
        a.unshift(
          `    at ${o.functionName || c.functionName} (${c.functionName} at ${
            c.siteString
          }, <anonymous>:${o.lineNumber}:${o.columnNumber})`
        );
      } else
        a.push(
          `    at ${o.functionName || "<anonymous>"} (${o.url}:${
            o.lineNumber
          }:${o.columnNumber})`
        );
      if (a.length >= Error.stackTraceLimit) break;
    }
  return (
    (i.stack = [n.text, ...a].join(`
`)),
    i
  );
}
function bf(n, e) {
  return (t) => {
    throw (
      (t instanceof um
        ? (t.message += ` at ${n}`)
        : t instanceof dm &&
          (t.message = `Navigation timeout of ${e} ms exceeded`),
      t)
    );
  };
}
var Qv = function (n, e, t) {
    if (e != null) {
      if (typeof e != "object" && typeof e != "function")
        throw new TypeError("Object expected.");
      var r, i;
      if (t) {
        if (!Symbol.asyncDispose)
          throw new TypeError("Symbol.asyncDispose is not defined.");
        r = e[Symbol.asyncDispose];
      }
      if (r === void 0) {
        if (!Symbol.dispose)
          throw new TypeError("Symbol.dispose is not defined.");
        (r = e[Symbol.dispose]), t && (i = r);
      }
      if (typeof r != "function") throw new TypeError("Object not disposable.");
      i &&
        (r = function () {
          try {
            i.call(this);
          } catch (a) {
            return Promise.reject(a);
          }
        }),
        n.stack.push({ value: e, dispose: r, async: t });
    } else t && n.stack.push({ async: !0 });
    return e;
  },
  Zv = (function (n) {
    return function (e) {
      function t(o) {
        (e.error = e.hasError
          ? new n(o, e.error, "An error was suppressed during disposal.")
          : o),
          (e.hasError = !0);
      }
      var r,
        i = 0;
      function a() {
        for (; (r = e.stack.pop()); )
          try {
            if (!r.async && i === 1)
              return (i = 0), e.stack.push(r), Promise.resolve().then(a);
            if (r.dispose) {
              var o = r.dispose.call(r.value);
              if (r.async)
                return (
                  (i |= 2),
                  Promise.resolve(o).then(a, function (c) {
                    return t(c), a();
                  })
                );
            } else i |= 1;
          } catch (c) {
            t(c);
          }
        if (i === 1)
          return e.hasError ? Promise.reject(e.error) : Promise.resolve();
        if (e.hasError) throw e.error;
      }
      return a();
    };
  })(
    typeof SuppressedError == "function"
      ? SuppressedError
      : function (n, e, t) {
          var r = new Error(t);
          return (
            (r.name = "SuppressedError"), (r.error = n), (r.suppressed = e), r
          );
        }
  ),
  Ka,
  Ed;
class Cf extends lm {
  constructor(t, r) {
    super(r);
    u(this, Ka);
    F(this, "realm");
    F(this, "internalPuppeteerUtil");
    this.realm = t;
  }
  initialize() {
    this.realm.on("destroyed", ({ reason: t }) => {
      this.taskManager.terminateAll(new Error(t)), this.dispose();
    }),
      this.realm.on("updated", () => {
        (this.internalPuppeteerUtil = void 0), this.taskManager.rerunAll();
      });
  }
  get puppeteerUtil() {
    const t = Promise.resolve();
    return (
      hm.inject((r) => {
        this.internalPuppeteerUtil &&
          this.internalPuppeteerUtil.then((i) => {
            i.dispose();
          }),
          (this.internalPuppeteerUtil = t.then(() => this.evaluateHandle(r)));
      }, !this.internalPuppeteerUtil),
      this.internalPuppeteerUtil
    );
  }
  async evaluateHandle(t, ...r) {
    return await m(this, Ka, Ed).call(this, !1, t, ...r);
  }
  async evaluate(t, ...r) {
    return await m(this, Ka, Ed).call(this, !0, t, ...r);
  }
  createHandle(t) {
    return (t.type === "node" || t.type === "window") && this instanceof wr
      ? zo.from(t, this)
      : yr.from(t, this);
  }
  async serializeAsync(t) {
    return t instanceof sl && (t = await t.get(this)), this.serialize(t);
  }
  serialize(t) {
    if (t instanceof yr || t instanceof zo) {
      if (t.realm !== this) {
        if (!(t.realm instanceof wr) || !(this instanceof wr))
          throw new Error(
            "Trying to evaluate JSHandle from different global types. Usually this means you're using a handle from a worker in a page or vice versa."
          );
        if (t.realm.environment !== this.environment)
          throw new Error(
            "Trying to evaluate JSHandle from different frames. Usually this means you're using a handle from a page on a different page."
          );
      }
      if (t.disposed) throw new Error("JSHandle is disposed!");
      return t.remoteValue();
    }
    return wf.serialize(t);
  }
  async destroyHandles(t) {
    if (this.disposed) return;
    const r = t.map(({ id: i }) => i).filter((i) => i !== void 0);
    r.length !== 0 &&
      (await this.realm.disown(r).catch((i) => {
        Re(i);
      }));
  }
  async adoptHandle(t) {
    return await this.evaluateHandle((r) => r, t);
  }
  async transferHandle(t) {
    if (t.realm === this) return t;
    const r = this.adoptHandle(t);
    return await t.dispose(), await r;
  }
}
(Ka = new WeakSet()),
  (Ed = async function (t, r, ...i) {
    var p;
    const a = pm(
      ((p = fm(r)) == null ? void 0 : p.toString()) ?? bo.INTERNAL_URL
    );
    let o;
    const c = t ? "none" : "root",
      l = t ? {} : { maxObjectDepth: 0, maxDomDepth: 0 };
    if (eh(r)) {
      const h = nl.test(r)
        ? r
        : `${r}
${a}
`;
      o = this.realm.evaluate(h, !0, {
        resultOwnership: c,
        userActivation: !0,
        serializationOptions: l,
      });
    } else {
      let h = Zl(r);
      (h = nl.test(h)
        ? h
        : `${h}
${a}
`),
        (o = this.realm.callFunction(h, !0, {
          arguments: i.some((w) => w instanceof sl)
            ? await Promise.all(i.map((w) => this.serializeAsync(w)))
            : i.map((w) => this.serialize(w)),
          resultOwnership: c,
          userActivation: !0,
          serializationOptions: l,
        }));
    }
    const d = await o;
    if ("type" in d && d.type === "exception") throw Yv(d.exceptionDetails);
    return t ? io.deserialize(d.result) : this.createHandle(d.result);
  });
var Un, vc, xf, qn;
const bc = class bc extends Cf {
  constructor(t, r) {
    super(t, r.timeoutSettings);
    u(this, vc);
    u(this, Un);
    u(this, qn, !1);
    f(this, Un, r);
  }
  static from(t, r) {
    var a;
    const i = new bc(t, r);
    return m((a = i), vc, xf).call(a), i;
  }
  get puppeteerUtil() {
    let t = Promise.resolve();
    return (
      s(this, qn) ||
        ((t = Promise.all([
          Ei.from(
            this.environment,
            "__ariaQuerySelector",
            rl.queryOne,
            !!this.sandbox
          ),
          Ei.from(
            this.environment,
            "__ariaQuerySelectorAll",
            async (r, i) => {
              const a = rl.queryAll(r, i);
              return await r.realm.evaluateHandle(
                (...o) => o,
                ...(await Ql.collect(a))
              );
            },
            !!this.sandbox
          ),
        ])),
        f(this, qn, !0)),
      t.then(() => super.puppeteerUtil)
    );
  }
  get sandbox() {
    return this.realm.sandbox;
  }
  get environment() {
    return s(this, Un);
  }
  async adoptBackendNode(t) {
    const r = { stack: [], error: void 0, hasError: !1 };
    try {
      const { object: i } = await s(this, Un).client.send("DOM.resolveNode", {
        backendNodeId: t,
        executionContextId: await this.realm.resolveExecutionContextId(),
      });
      return await Qv(
        r,
        zo.from({ handle: i.objectId, type: "node" }, this),
        !1
      ).evaluateHandle((o) => o);
    } catch (i) {
      (r.error = i), (r.hasError = !0);
    } finally {
      Zv(r);
    }
  }
};
(Un = new WeakMap()),
  (vc = new WeakSet()),
  (xf = function () {
    el(bc.prototype, this, "initialize").call(this),
      this.realm.on("updated", () => {
        this.environment.clearDocumentHandle(), f(this, qn, !1);
      });
  }),
  (qn = new WeakMap());
let wr = bc;
var za;
const Yd = class Yd extends Cf {
  constructor(t, r) {
    super(t, r.timeoutSettings);
    u(this, za);
    f(this, za, r);
  }
  static from(t, r) {
    const i = new Yd(t, r);
    return i.initialize(), i;
  }
  get environment() {
    return s(this, za);
  }
  async adoptBackendNode() {
    throw new Error("Cannot adopt DOM nodes into a worker.");
  }
};
za = new WeakMap();
let Sd = Yd;
/**
 * @license
 * Copyright 2024 Google Inc.
 * SPDX-License-Identifier: Apache-2.0
 */ var Wa, Va;
const Qd = class Qd extends mm {
  constructor(t, r) {
    super(r.origin);
    u(this, Wa);
    u(this, Va);
    f(this, Wa, t), f(this, Va, Sd.from(r, this));
  }
  static from(t, r) {
    return new Qd(t, r);
  }
  get frame() {
    return s(this, Wa);
  }
  mainRealm() {
    return s(this, Va);
  }
  get client() {
    throw new H();
  }
};
(Wa = new WeakMap()), (Va = new WeakMap());
let Pd = Qd;
/**
 * @license
 * Copyright 2023 Google Inc.
 * SPDX-License-Identifier: Apache-2.0
 */ var eb = function (n, e, t) {
    for (var r = arguments.length > 2, i = 0; i < e.length; i++)
      t = r ? e[i].call(n, t) : e[i].call(n);
    return r ? t : void 0;
  },
  _s = function (n, e, t, r, i, a) {
    function o(v) {
      if (v !== void 0 && typeof v != "function")
        throw new TypeError("Function expected");
      return v;
    }
    for (
      var c = r.kind,
        l = c === "getter" ? "get" : c === "setter" ? "set" : "value",
        d = !e && n ? (r.static ? n : n.prototype) : null,
        p = e || (d ? Object.getOwnPropertyDescriptor(d, r.name) : {}),
        h,
        w = !1,
        b = t.length - 1;
      b >= 0;
      b--
    ) {
      var x = {};
      for (var C in r) x[C] = C === "access" ? {} : r[C];
      for (var C in r.access) x.access[C] = r.access[C];
      x.addInitializer = function (v) {
        if (w)
          throw new TypeError(
            "Cannot add initializers after decoration has completed"
          );
        a.push(o(v || null));
      };
      var y = (0, t[b])(
        c === "accessor" ? { get: p.get, set: p.set } : p[l],
        x
      );
      if (c === "accessor") {
        if (y === void 0) continue;
        if (y === null || typeof y != "object")
          throw new TypeError("Object expected");
        (h = o(y.get)) && (p.get = h),
          (h = o(y.set)) && (p.set = h),
          (h = o(y.init)) && i.unshift(h);
      } else (h = o(y)) && (c === "field" ? i.unshift(h) : (p[l] = h));
    }
    d && Object.defineProperty(d, r.name, p), (w = !0);
  },
  Bl = function (n, e, t) {
    return (
      typeof e == "symbol" &&
        (e = e.description ? "[".concat(e.description, "]") : ""),
      Object.defineProperty(n, "name", {
        configurable: !0,
        value: t ? "".concat(t, " ", e) : e,
      })
    );
  };
function tb(n) {
  switch (n) {
    case "group":
      return "startGroup";
    case "groupCollapsed":
      return "startGroupCollapsed";
    case "groupEnd":
      return "endGroup";
    default:
      return n;
  }
}
let sb = (() => {
  var h, w, b, Ef, _d, Ao, v, $o, Bo, T;
  let n = xm,
    e = [],
    t,
    r,
    i,
    a,
    o,
    c,
    l,
    d,
    p;
  return (
    (T = class extends n {
      constructor(E, g) {
        super();
        u(this, b);
        u(this, h, eb(this, e));
        F(this, "browsingContext");
        u(this, w, new WeakMap());
        F(this, "realms");
        F(this, "_id");
        F(this, "client");
        F(this, "accessibility");
        u(this, v, new Map());
        f(this, h, E),
          (this.browsingContext = g),
          (this._id = g.id),
          (this.client = new xi(this)),
          (this.realms = {
            default: wr.from(this.browsingContext.defaultRealm, this),
            internal: wr.from(
              this.browsingContext.createWindowRealm(
                `__puppeteer_internal_${Math.ceil(Math.random() * 1e4)}`
              ),
              this
            ),
          }),
          (this.accessibility = new gm(this.realms.default));
      }
      static from(E, g) {
        var M;
        const I = new T(E, g);
        return m((M = I), b, Ef).call(M), I;
      }
      get timeoutSettings() {
        return this.page()._timeoutSettings;
      }
      mainRealm() {
        return this.realms.default;
      }
      isolatedRealm() {
        return this.realms.internal;
      }
      realm(E) {
        for (const g of Object.values(this.realms))
          if (g.realm.id === E) return g;
      }
      page() {
        let E = s(this, h);
        for (; E instanceof T; ) E = s(E, h);
        return E;
      }
      url() {
        return this.browsingContext.url;
      }
      parentFrame() {
        return s(this, h) instanceof T ? s(this, h) : null;
      }
      childFrames() {
        return [...this.browsingContext.children].map((E) => s(this, w).get(E));
      }
      async goto(E, g = {}) {
        const [I] = await Promise.all([
          this.waitForNavigation(g),
          this.browsingContext.navigate(E, "interactive").catch((M) => {
            if (
              !(
                th(M) &&
                M.message.includes("net::ERR_HTTP_RESPONSE_CODE_FAILURE")
              ) &&
              !M.message.includes("navigation canceled")
            )
              throw M;
          }),
        ]).catch(bf(E, g.timeout ?? this.timeoutSettings.navigationTimeout()));
        return I;
      }
      async setContent(E, g = {}) {
        await Promise.all([
          this.setFrameContent(E),
          Uo(oo([s(this, b, $o).call(this, g), s(this, b, Bo).call(this, g)])),
        ]);
      }
      async waitForNavigation(E = {}) {
        const {
            timeout: g = this.timeoutSettings.navigationTimeout(),
            signal: I,
          } = E,
          M = this.childFrames().map((R) => {
            var A;
            return m((A = R), b, Ao).call(A);
          });
        return await Uo(
          oo([
            Tt(this.browsingContext, "navigation")
              .pipe(il())
              .pipe(
                du(({ navigation: R }) =>
                  s(this, b, $o)
                    .call(this, E)
                    .pipe(
                      bm(() => (M.length === 0 ? Sr(void 0) : oo(M))),
                      Ds(
                        Tt(R, "fragment"),
                        Tt(R, "failed"),
                        Tt(R, "aborted").pipe(
                          si(({ url: A }) => {
                            throw new Error(`Navigation aborted: ${A}`);
                          })
                        )
                      ),
                      du(() => {
                        if (R.request) {
                          let A = function (V) {
                            return V.response || V.error
                              ? Sr(R)
                              : V.redirect
                              ? A(V.redirect)
                              : Tt(V, "success")
                                  .pipe(
                                    Ds(Tt(V, "error")),
                                    Ds(Tt(V, "redirect"))
                                  )
                                  .pipe(du(() => A(V)));
                          };
                          return A(R.request);
                        }
                        return Sr(R);
                      })
                    )
                )
              ),
            s(this, b, Bo).call(this, E),
          ]).pipe(
            si(([R]) => {
              const A = R.request;
              if (!A) return null;
              const V = A.lastRedirect ?? A;
              return ff.get(V).response();
            }),
            Ds(
              Lo(g),
              Cm(I),
              m(this, b, Ao)
                .call(this)
                .pipe(
                  si(() => {
                    throw new Nd("Frame detached.");
                  })
                )
            )
          )
        );
      }
      waitForDevicePrompt() {
        throw new H();
      }
      get detached() {
        return this.browsingContext.closed;
      }
      async exposeFunction(E, g) {
        if (s(this, v).has(E))
          throw new Error(
            `Failed to add page binding with name ${E}: globalThis['${E}'] already exists!`
          );
        const I = await Ei.from(this, E, g);
        s(this, v).set(E, I);
      }
      async removeExposedFunction(E) {
        const g = s(this, v).get(E);
        if (!g)
          throw new Error(
            `Failed to remove page binding with name ${E}: window['${E}'] does not exists!`
          );
        s(this, v).delete(E), await g[Symbol.asyncDispose]();
      }
      async createCDPSession() {
        if (!this.page().browser().cdpSupported) throw new H();
        return await this.page()
          .browser()
          .cdpConnection._createSession({ targetId: this._id });
      }
      async setFiles(E, g) {
        await this.browsingContext.setFiles(E.remoteValue(), g);
      }
      async locateNodes(E, g) {
        return await this.browsingContext.locateNodes(g, [E.remoteValue()]);
      }
    }),
    (h = new WeakMap()),
    (w = new WeakMap()),
    (b = new WeakSet()),
    (Ef = function () {
      for (const E of this.browsingContext.children)
        m(this, b, _d).call(this, E);
      this.browsingContext.on("browsingcontext", ({ browsingContext: E }) => {
        m(this, b, _d).call(this, E);
      }),
        this.browsingContext.on("closed", () => {
          for (const E of xi.sessions.values()) E.frame === this && E.onClose();
          this.page().trustedEmitter.emit("framedetached", this);
        }),
        this.browsingContext.on("request", ({ request: E }) => {
          const g = mf.from(E, this);
          E.once("success", () => {
            this.page().trustedEmitter.emit("requestfinished", g);
          }),
            E.once("error", () => {
              this.page().trustedEmitter.emit("requestfailed", g);
            }),
            g.finalizeInterceptions();
        }),
        this.browsingContext.on("navigation", ({ navigation: E }) => {
          E.once("fragment", () => {
            this.page().trustedEmitter.emit("framenavigated", this);
          });
        }),
        this.browsingContext.on("load", () => {
          this.page().trustedEmitter.emit("load", void 0);
        }),
        this.browsingContext.on("DOMContentLoaded", () => {
          (this._hasStartedLoading = !0),
            this.page().trustedEmitter.emit("domcontentloaded", void 0),
            this.page().trustedEmitter.emit("framenavigated", this);
        }),
        this.browsingContext.on("userprompt", ({ userPrompt: E }) => {
          this.page().trustedEmitter.emit("dialog", yd.from(E));
        }),
        this.browsingContext.on("log", ({ entry: E }) => {
          if (this._id === E.source.context)
            if (rb(E)) {
              const g = E.args.map((M) => this.mainRealm().createHandle(M)),
                I = g
                  .reduce((M, R) => {
                    const A =
                      R instanceof yr && R.isPrimitiveValue
                        ? io.deserialize(R.remoteValue())
                        : R.toString();
                    return `${M} ${A}`;
                  }, "")
                  .slice(1);
              this.page().trustedEmitter.emit(
                "console",
                new wm(tb(E.method), I, g, ib(E.stackTrace), this)
              );
            } else if (nb(E)) {
              const g = new Error(E.text ?? ""),
                I = g.message.split(`
`).length,
                M = g.stack
                  .split(
                    `
`
                  )
                  .splice(0, I),
                R = [];
              if (E.stackTrace) {
                for (const A of E.stackTrace.callFrames)
                  if (
                    (R.push(
                      `    at ${A.functionName || "<anonymous>"} (${A.url}:${
                        A.lineNumber + 1
                      }:${A.columnNumber + 1})`
                    ),
                    R.length >= Error.stackTraceLimit)
                  )
                    break;
              }
              (g.stack = [...M, ...R].join(`
`)),
                this.page().trustedEmitter.emit("pageerror", g);
            } else
              Re(
                `Unhandled LogEntry with type "${E.type}", text "${E.text}" and level "${E.level}"`
              );
        }),
        this.browsingContext.on("worker", ({ realm: E }) => {
          const g = Pd.from(this, E);
          E.on("destroyed", () => {
            this.page().trustedEmitter.emit("workerdestroyed", g);
          }),
            this.page().trustedEmitter.emit("workercreated", g);
        });
    }),
    (_d = function (E) {
      const g = T.from(this, E);
      return (
        s(this, w).set(E, g),
        this.page().trustedEmitter.emit("frameattached", g),
        E.on("closed", () => {
          s(this, w).delete(E);
        }),
        g
      );
    }),
    (Ao = function () {
      return ym(() =>
        this.detached
          ? Sr(this)
          : Tt(this.page().trustedEmitter, "framedetached").pipe(
              vm((E) => E === this)
            )
      );
    }),
    (v = new WeakMap()),
    ($o = function () {
      return o.value;
    }),
    (Bo = function () {
      return l.value;
    }),
    (() => {
      const E =
        typeof Symbol == "function" && Symbol.metadata
          ? Object.create(n[Symbol.metadata] ?? null)
          : void 0;
      (t = [Ss]),
        (r = [Ss]),
        (i = [Ss]),
        (a = [Ss]),
        (c = [Ss]),
        (d = [Ss]),
        (p = [Ss]),
        _s(
          T,
          null,
          t,
          {
            kind: "method",
            name: "goto",
            static: !1,
            private: !1,
            access: { has: (g) => "goto" in g, get: (g) => g.goto },
            metadata: E,
          },
          null,
          e
        ),
        _s(
          T,
          null,
          r,
          {
            kind: "method",
            name: "setContent",
            static: !1,
            private: !1,
            access: { has: (g) => "setContent" in g, get: (g) => g.setContent },
            metadata: E,
          },
          null,
          e
        ),
        _s(
          T,
          null,
          i,
          {
            kind: "method",
            name: "waitForNavigation",
            static: !1,
            private: !1,
            access: {
              has: (g) => "waitForNavigation" in g,
              get: (g) => g.waitForNavigation,
            },
            metadata: E,
          },
          null,
          e
        ),
        _s(
          T,
          (o = {
            value: Bl(function (g = {}) {
              let { waitUntil: I = "load" } = g;
              const { timeout: M = this.timeoutSettings.navigationTimeout() } =
                g;
              Array.isArray(I) || (I = [I]);
              const R = new Set();
              for (const A of I)
                switch (A) {
                  case "load": {
                    R.add("load");
                    break;
                  }
                  case "domcontentloaded": {
                    R.add("DOMContentLoaded");
                    break;
                  }
                }
              return R.size === 0
                ? Sr(void 0)
                : oo([...R].map((A) => Tt(this.browsingContext, A))).pipe(
                    si(() => {}),
                    il(),
                    Ds(
                      Lo(M),
                      m(this, b, Ao)
                        .call(this)
                        .pipe(
                          si(() => {
                            throw new Error("Frame detached.");
                          })
                        )
                    )
                  );
            }, "#waitForLoad$"),
          }),
          a,
          {
            kind: "method",
            name: "#waitForLoad$",
            static: !1,
            private: !0,
            access: { has: (g) => ao(b, g), get: (g) => s(g, b, $o) },
            metadata: E,
          },
          null,
          e
        ),
        _s(
          T,
          (l = {
            value: Bl(function (g = {}) {
              let { waitUntil: I = "load" } = g;
              Array.isArray(I) || (I = [I]);
              let M = 1 / 0;
              for (const R of I)
                switch (R) {
                  case "networkidle0": {
                    M = Math.min(0, M);
                    break;
                  }
                  case "networkidle2": {
                    M = Math.min(2, M);
                    break;
                  }
                }
              return M === 1 / 0
                ? Sr(void 0)
                : this.page().waitForNetworkIdle$({
                    idleTime: 500,
                    timeout: g.timeout ?? this.timeoutSettings.timeout(),
                    concurrency: M,
                  });
            }, "#waitForNetworkIdle$"),
          }),
          c,
          {
            kind: "method",
            name: "#waitForNetworkIdle$",
            static: !1,
            private: !0,
            access: { has: (g) => ao(b, g), get: (g) => s(g, b, Bo) },
            metadata: E,
          },
          null,
          e
        ),
        _s(
          T,
          null,
          d,
          {
            kind: "method",
            name: "setFiles",
            static: !1,
            private: !1,
            access: { has: (g) => "setFiles" in g, get: (g) => g.setFiles },
            metadata: E,
          },
          null,
          e
        ),
        _s(
          T,
          null,
          p,
          {
            kind: "method",
            name: "locateNodes",
            static: !1,
            private: !1,
            access: {
              has: (g) => "locateNodes" in g,
              get: (g) => g.locateNodes,
            },
            metadata: E,
          },
          null,
          e
        ),
        E &&
          Object.defineProperty(T, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: E,
          });
    })(),
    T
  );
})();
function rb(n) {
  return n.type === "console";
}
function nb(n) {
  return n.type === "javascript";
}
function ib(n) {
  const e = [];
  if (n)
    for (const t of n.callFrames)
      e.push({
        url: t.url,
        lineNumber: t.lineNumber,
        columnNumber: t.columnNumber,
      });
  return e;
}
/**
 * @license
 * Copyright 2017 Google Inc.
 * SPDX-License-Identifier: Apache-2.0
 */ var Oe;
(function (n) {
  (n.None = "none"),
    (n.Key = "key"),
    (n.Pointer = "pointer"),
    (n.Wheel = "wheel");
})(Oe || (Oe = {}));
var se;
(function (n) {
  (n.Pause = "pause"),
    (n.KeyDown = "keyDown"),
    (n.KeyUp = "keyUp"),
    (n.PointerUp = "pointerUp"),
    (n.PointerDown = "pointerDown"),
    (n.PointerMove = "pointerMove"),
    (n.Scroll = "scroll");
})(se || (se = {}));
const li = (n) => {
  switch (n) {
    case "\r":
    case `
`:
      n = "Enter";
      break;
  }
  if ([...n].length === 1) return n;
  switch (n) {
    case "Cancel":
      return "";
    case "Help":
      return "";
    case "Backspace":
      return "";
    case "Tab":
      return "";
    case "Clear":
      return "";
    case "Enter":
      return "";
    case "Shift":
    case "ShiftLeft":
      return "";
    case "Control":
    case "ControlLeft":
      return "";
    case "Alt":
    case "AltLeft":
      return "";
    case "Pause":
      return "";
    case "Escape":
      return "";
    case "PageUp":
      return "";
    case "PageDown":
      return "";
    case "End":
      return "";
    case "Home":
      return "";
    case "ArrowLeft":
      return "";
    case "ArrowUp":
      return "";
    case "ArrowRight":
      return "";
    case "ArrowDown":
      return "";
    case "Insert":
      return "";
    case "Delete":
      return "";
    case "NumpadEqual":
      return "";
    case "Numpad0":
      return "";
    case "Numpad1":
      return "";
    case "Numpad2":
      return "";
    case "Numpad3":
      return "";
    case "Numpad4":
      return "";
    case "Numpad5":
      return "";
    case "Numpad6":
      return "";
    case "Numpad7":
      return "";
    case "Numpad8":
      return "";
    case "Numpad9":
      return "";
    case "NumpadMultiply":
      return "";
    case "NumpadAdd":
      return "";
    case "NumpadSubtract":
      return "";
    case "NumpadDecimal":
      return "";
    case "NumpadDivide":
      return "";
    case "F1":
      return "";
    case "F2":
      return "";
    case "F3":
      return "";
    case "F4":
      return "";
    case "F5":
      return "";
    case "F6":
      return "";
    case "F7":
      return "";
    case "F8":
      return "";
    case "F9":
      return "";
    case "F10":
      return "";
    case "F11":
      return "";
    case "F12":
      return "";
    case "Meta":
    case "MetaLeft":
      return "";
    case "ShiftRight":
      return "";
    case "ControlRight":
      return "";
    case "AltRight":
      return "";
    case "MetaRight":
      return "";
    case "Digit0":
      return "0";
    case "Digit1":
      return "1";
    case "Digit2":
      return "2";
    case "Digit3":
      return "3";
    case "Digit4":
      return "4";
    case "Digit5":
      return "5";
    case "Digit6":
      return "6";
    case "Digit7":
      return "7";
    case "Digit8":
      return "8";
    case "Digit9":
      return "9";
    case "KeyA":
      return "a";
    case "KeyB":
      return "b";
    case "KeyC":
      return "c";
    case "KeyD":
      return "d";
    case "KeyE":
      return "e";
    case "KeyF":
      return "f";
    case "KeyG":
      return "g";
    case "KeyH":
      return "h";
    case "KeyI":
      return "i";
    case "KeyJ":
      return "j";
    case "KeyK":
      return "k";
    case "KeyL":
      return "l";
    case "KeyM":
      return "m";
    case "KeyN":
      return "n";
    case "KeyO":
      return "o";
    case "KeyP":
      return "p";
    case "KeyQ":
      return "q";
    case "KeyR":
      return "r";
    case "KeyS":
      return "s";
    case "KeyT":
      return "t";
    case "KeyU":
      return "u";
    case "KeyV":
      return "v";
    case "KeyW":
      return "w";
    case "KeyX":
      return "x";
    case "KeyY":
      return "y";
    case "KeyZ":
      return "z";
    case "Semicolon":
      return ";";
    case "Equal":
      return "=";
    case "Comma":
      return ",";
    case "Minus":
      return "-";
    case "Period":
      return ".";
    case "Slash":
      return "/";
    case "Backquote":
      return "`";
    case "BracketLeft":
      return "[";
    case "Backslash":
      return "\\";
    case "BracketRight":
      return "]";
    case "Quote":
      return '"';
    default:
      throw new Error(`Unknown key: "${n}"`);
  }
};
var Kt;
class ab extends Em {
  constructor(t) {
    super();
    u(this, Kt);
    f(this, Kt, t);
  }
  async down(t, r) {
    await s(this, Kt)
      .mainFrame()
      .browsingContext.performActions([
        {
          type: Oe.Key,
          id: "__puppeteer_keyboard",
          actions: [{ type: se.KeyDown, value: li(t) }],
        },
      ]);
  }
  async up(t) {
    await s(this, Kt)
      .mainFrame()
      .browsingContext.performActions([
        {
          type: Oe.Key,
          id: "__puppeteer_keyboard",
          actions: [{ type: se.KeyUp, value: li(t) }],
        },
      ]);
  }
  async press(t, r = {}) {
    const { delay: i = 0 } = r,
      a = [{ type: se.KeyDown, value: li(t) }];
    i > 0 && a.push({ type: se.Pause, duration: i }),
      a.push({ type: se.KeyUp, value: li(t) }),
      await s(this, Kt)
        .mainFrame()
        .browsingContext.performActions([
          { type: Oe.Key, id: "__puppeteer_keyboard", actions: a },
        ]);
  }
  async type(t, r = {}) {
    const { delay: i = 0 } = r,
      a = [...t].map(li),
      o = [];
    if (i <= 0)
      for (const c of a)
        o.push({ type: se.KeyDown, value: c }, { type: se.KeyUp, value: c });
    else
      for (const c of a)
        o.push(
          { type: se.KeyDown, value: c },
          { type: se.Pause, duration: i },
          { type: se.KeyUp, value: c }
        );
    await s(this, Kt)
      .mainFrame()
      .browsingContext.performActions([
        { type: Oe.Key, id: "__puppeteer_keyboard", actions: o },
      ]);
  }
  async sendCharacter(t) {
    if ([...t].length > 1)
      throw new Error("Cannot send more than 1 character.");
    await (await s(this, Kt).focusedFrame())
      .isolatedRealm()
      .evaluate(async (i) => {
        document.execCommand("insertText", !1, i);
      }, t);
  }
}
Kt = new WeakMap();
const xu = (n) => {
  switch (n) {
    case Yt.Left:
      return 0;
    case Yt.Middle:
      return 1;
    case Yt.Right:
      return 2;
    case Yt.Back:
      return 3;
    case Yt.Forward:
      return 4;
  }
};
var Et, fr;
class ob extends Sm {
  constructor(t) {
    super();
    u(this, Et);
    u(this, fr, { x: 0, y: 0 });
    f(this, Et, t);
  }
  async reset() {
    f(this, fr, { x: 0, y: 0 }),
      await s(this, Et).mainFrame().browsingContext.releaseActions();
  }
  async move(t, r, i = {}) {
    const a = s(this, fr),
      o = { x: Math.round(t), y: Math.round(r) },
      c = [],
      l = i.steps ?? 0;
    for (let d = 0; d < l; ++d)
      c.push({
        type: se.PointerMove,
        x: a.x + (o.x - a.x) * (d / l),
        y: a.y + (o.y - a.y) * (d / l),
        origin: i.origin,
      });
    c.push({ type: se.PointerMove, ...o, origin: i.origin }),
      f(this, fr, o),
      await s(this, Et)
        .mainFrame()
        .browsingContext.performActions([
          { type: Oe.Pointer, id: "__puppeteer_mouse", actions: c },
        ]);
  }
  async down(t = {}) {
    await s(this, Et)
      .mainFrame()
      .browsingContext.performActions([
        {
          type: Oe.Pointer,
          id: "__puppeteer_mouse",
          actions: [{ type: se.PointerDown, button: xu(t.button ?? Yt.Left) }],
        },
      ]);
  }
  async up(t = {}) {
    await s(this, Et)
      .mainFrame()
      .browsingContext.performActions([
        {
          type: Oe.Pointer,
          id: "__puppeteer_mouse",
          actions: [{ type: se.PointerUp, button: xu(t.button ?? Yt.Left) }],
        },
      ]);
  }
  async click(t, r, i = {}) {
    const a = [
        {
          type: se.PointerMove,
          x: Math.round(t),
          y: Math.round(r),
          origin: i.origin,
        },
      ],
      o = { type: se.PointerDown, button: xu(i.button ?? Yt.Left) },
      c = { type: se.PointerUp, button: o.button };
    for (let l = 1; l < (i.count ?? 1); ++l) a.push(o, c);
    a.push(o),
      i.delay && a.push({ type: se.Pause, duration: i.delay }),
      a.push(c),
      await s(this, Et)
        .mainFrame()
        .browsingContext.performActions([
          { type: Oe.Pointer, id: "__puppeteer_mouse", actions: a },
        ]);
  }
  async wheel(t = {}) {
    await s(this, Et)
      .mainFrame()
      .browsingContext.performActions([
        {
          type: Oe.Wheel,
          id: "__puppeteer_wheel",
          actions: [
            {
              type: se.Scroll,
              ...(s(this, fr) ?? { x: 0, y: 0 }),
              deltaX: t.deltaX ?? 0,
              deltaY: t.deltaY ?? 0,
            },
          ],
        },
      ]);
  }
  drag() {
    throw new H();
  }
  dragOver() {
    throw new H();
  }
  dragEnter() {
    throw new H();
  }
  drop() {
    throw new H();
  }
  dragAndDrop() {
    throw new H();
  }
}
(Et = new WeakMap()), (fr = new WeakMap());
var Ga, Xa, Ja, mr, gr, Ya, Hn;
class cb {
  constructor(e, t, r, i, a, o) {
    u(this, Ga, !1);
    u(this, Xa);
    u(this, Ja);
    u(this, mr);
    u(this, gr);
    u(this, Ya);
    u(this, Hn);
    f(this, gr, e),
      f(this, Ya, t),
      f(this, Xa, Math.round(i)),
      f(this, Ja, Math.round(a)),
      f(this, Hn, o),
      f(this, mr, `__puppeteer_finger_${r}`);
  }
  async start(e = {}) {
    if (s(this, Ga)) throw new _m("Touch has already started");
    await s(this, gr)
      .mainFrame()
      .browsingContext.performActions([
        {
          type: Oe.Pointer,
          id: s(this, mr),
          parameters: { pointerType: "touch" },
          actions: [
            {
              type: se.PointerMove,
              x: s(this, Xa),
              y: s(this, Ja),
              origin: e.origin,
            },
            { ...s(this, Hn), type: se.PointerDown, button: 0 },
          ],
        },
      ]),
      f(this, Ga, !0);
  }
  move(e, t) {
    const r = Math.round(e),
      i = Math.round(t);
    return s(this, gr)
      .mainFrame()
      .browsingContext.performActions([
        {
          type: Oe.Pointer,
          id: s(this, mr),
          parameters: { pointerType: "touch" },
          actions: [{ ...s(this, Hn), type: se.PointerMove, x: r, y: i }],
        },
      ]);
  }
  async end() {
    await s(this, gr)
      .mainFrame()
      .browsingContext.performActions([
        {
          type: Oe.Pointer,
          id: s(this, mr),
          parameters: { pointerType: "touch" },
          actions: [{ type: se.PointerUp, button: 0 }],
        },
      ]),
      s(this, Ya).removeHandle(this);
  }
}
(Ga = new WeakMap()),
  (Xa = new WeakMap()),
  (Ja = new WeakMap()),
  (mr = new WeakMap()),
  (gr = new WeakMap()),
  (Ya = new WeakMap()),
  (Hn = new WeakMap());
var Qa;
class ub extends Pm {
  constructor(t) {
    super();
    u(this, Qa);
    f(this, Qa, t);
  }
  async touchStart(t, r, i = {}) {
    const a = this.idGenerator(),
      o = {
        width: 0.5 * 2,
        height: 0.5 * 2,
        pressure: 0.5,
        altitudeAngle: Math.PI / 2,
      },
      c = new cb(s(this, Qa), this, a, t, r, o);
    return await c.start(i), this.touches.push(c), c;
  }
}
Qa = new WeakMap();
/**
 * @license
 * Copyright 2022 Google Inc.
 * SPDX-License-Identifier: Apache-2.0
 */ var db = function (n, e, t, r, i, a) {
    function o(v) {
      if (v !== void 0 && typeof v != "function")
        throw new TypeError("Function expected");
      return v;
    }
    for (
      var c = r.kind,
        l = c === "getter" ? "get" : c === "setter" ? "set" : "value",
        d = !e && n ? (r.static ? n : n.prototype) : null,
        p = e || (d ? Object.getOwnPropertyDescriptor(d, r.name) : {}),
        h,
        w = !1,
        b = t.length - 1;
      b >= 0;
      b--
    ) {
      var x = {};
      for (var C in r) x[C] = C === "access" ? {} : r[C];
      for (var C in r.access) x.access[C] = r.access[C];
      x.addInitializer = function (v) {
        if (w)
          throw new TypeError(
            "Cannot add initializers after decoration has completed"
          );
        a.push(o(v || null));
      };
      var y = (0, t[b])(
        c === "accessor" ? { get: p.get, set: p.set } : p[l],
        x
      );
      if (c === "accessor") {
        if (y === void 0) continue;
        if (y === null || typeof y != "object")
          throw new TypeError("Object expected");
        (h = o(y.get)) && (p.get = h),
          (h = o(y.set)) && (p.set = h),
          (h = o(y.init)) && i.unshift(h);
      } else (h = o(y)) && (c === "field" ? i.unshift(h) : (p[l] = h));
    }
    d && Object.defineProperty(d, r.name, p), (w = !0);
  },
  Ll = function (n, e, t) {
    for (var r = arguments.length > 2, i = 0; i < e.length; i++)
      t = r ? e[i].call(n, t) : e[i].call(n);
    return r ? t : void 0;
  },
  Ul = function (n, e, t) {
    if (e != null) {
      if (typeof e != "object" && typeof e != "function")
        throw new TypeError("Object expected.");
      var r, i;
      if (t) {
        if (!Symbol.asyncDispose)
          throw new TypeError("Symbol.asyncDispose is not defined.");
        r = e[Symbol.asyncDispose];
      }
      if (r === void 0) {
        if (!Symbol.dispose)
          throw new TypeError("Symbol.dispose is not defined.");
        (r = e[Symbol.dispose]), t && (i = r);
      }
      if (typeof r != "function") throw new TypeError("Object not disposable.");
      i &&
        (r = function () {
          try {
            i.call(this);
          } catch (a) {
            return Promise.reject(a);
          }
        }),
        n.stack.push({ value: e, dispose: r, async: t });
    } else t && n.stack.push({ async: !0 });
    return e;
  },
  ql = (function (n) {
    return function (e) {
      function t(o) {
        (e.error = e.hasError
          ? new n(o, e.error, "An error was suppressed during disposal.")
          : o),
          (e.hasError = !0);
      }
      var r,
        i = 0;
      function a() {
        for (; (r = e.stack.pop()); )
          try {
            if (!r.async && i === 1)
              return (i = 0), e.stack.push(r), Promise.resolve().then(a);
            if (r.dispose) {
              var o = r.dispose.call(r.value);
              if (r.async)
                return (
                  (i |= 2),
                  Promise.resolve(o).then(a, function (c) {
                    return t(c), a();
                  })
                );
            } else i |= 1;
          } catch (c) {
            t(c);
          }
        if (i === 1)
          return e.hasError ? Promise.reject(e.error) : Promise.resolve();
        if (e.hasError) throw e.error;
      }
      return a();
    };
  })(
    typeof SuppressedError == "function"
      ? SuppressedError
      : function (n, e, t) {
          var r = new Error(t);
          return (
            (r.name = "SuppressedError"), (r.error = n), (r.suppressed = e), r
          );
        }
  );
let Wo = (() => {
  var i, a, o, c, l, d, p, h, Sf, b, x, C, y, v, vi, kd, Id, D;
  let n = Om,
    e,
    t = [],
    r = [];
  return (
    (D = class extends n {
      constructor(g, I) {
        super();
        u(this, h);
        u(this, i, Ll(this, t, new W()));
        u(this, a, Ll(this, r));
        u(this, o);
        u(this, c, null);
        u(this, l, new Set());
        F(this, "keyboard");
        F(this, "mouse");
        F(this, "touchscreen");
        F(this, "tracing");
        F(this, "coverage");
        u(this, d);
        u(this, p);
        F(this, "_userAgentHeaders", {});
        u(this, b);
        u(this, x);
        u(this, C);
        F(this, "_extraHTTPHeaders", {});
        u(this, y);
        F(this, "_credentials", null);
        u(this, v);
        f(this, a, g),
          f(this, o, sb.from(this, I)),
          f(this, d, new km(s(this, o).client)),
          (this.tracing = new Im(s(this, o).client)),
          (this.coverage = new Tm(s(this, o).client)),
          (this.keyboard = new ab(this)),
          (this.mouse = new ob(this)),
          (this.touchscreen = new ub(this));
      }
      static from(g, I) {
        var R;
        const M = new D(g, I);
        return m((R = M), h, Sf).call(R), M;
      }
      get trustedEmitter() {
        return s(this, i);
      }
      set trustedEmitter(g) {
        f(this, i, g);
      }
      _client() {
        return s(this, o).client;
      }
      async setUserAgent(g, I) {
        if (!s(this, a).browser().cdpSupported && I)
          throw new H("Current Browser does not support `userAgentMetadata`");
        if (s(this, a).browser().cdpSupported && I)
          return await this._client().send("Network.setUserAgentOverride", {
            userAgent: g,
            userAgentMetadata: I,
          });
        const M = g !== "";
        (g = g ?? (await s(this, a).browser().userAgent())),
          (this._userAgentHeaders = M ? { "User-Agent": g } : {}),
          f(
            this,
            b,
            await m(this, h, vi).call(
              this,
              ["beforeRequestSent"],
              s(this, b),
              M
            )
          );
        const R = (ue) => {
            Object.defineProperty(navigator, "userAgent", { value: ue });
          },
          A = [s(this, o)];
        for (const ue of A) A.push(...ue.childFrames());
        s(this, x) &&
          (await this.removeScriptToEvaluateOnNewDocument(s(this, x)));
        const [V] = await Promise.all([
          M ? this.evaluateOnNewDocument(R, g) : void 0,
          A.map((ue) => ue.evaluate(R, g)),
        ]);
        f(this, x, V == null ? void 0 : V.identifier);
      }
      async setBypassCSP(g) {
        await this._client().send("Page.setBypassCSP", { enabled: g });
      }
      async queryObjects(g) {
        Ne(!g.disposed, "Prototype JSHandle is disposed!"),
          Ne(
            g.id,
            "Prototype JSHandle must not be referencing primitive value"
          );
        const I = await s(this, o).client.send("Runtime.queryObjects", {
          prototypeObjectId: g.id,
        });
        return s(this, o)
          .mainRealm()
          .createHandle({ type: "array", handle: I.objects.objectId });
      }
      browser() {
        return this.browserContext().browser();
      }
      browserContext() {
        return s(this, a);
      }
      mainFrame() {
        return s(this, o);
      }
      async focusedFrame() {
        const g = { stack: [], error: void 0, hasError: !1 };
        try {
          const M = Ul(
            g,
            await this.mainFrame()
              .isolatedRealm()
              .evaluateHandle(() => {
                let A = window;
                for (
                  ;
                  (A.document.activeElement instanceof A.HTMLIFrameElement ||
                    A.document.activeElement instanceof A.HTMLFrameElement) &&
                  A.document.activeElement.contentWindow !== null;

                )
                  A = A.document.activeElement.contentWindow;
                return A;
              }),
            !1
          ).remoteValue();
          Ne(M.type === "window");
          const R = this.frames().find((A) => A._id === M.value.context);
          return Ne(R), R;
        } catch (I) {
          (g.error = I), (g.hasError = !0);
        } finally {
          ql(g);
        }
      }
      frames() {
        const g = [s(this, o)];
        for (const I of g) g.push(...I.childFrames());
        return g;
      }
      isClosed() {
        return s(this, o).detached;
      }
      async close(g) {
        const I = { stack: [], error: void 0, hasError: !1 };
        try {
          const M = Ul(I, await s(this, a).waitForScreenshotOperations(), !1);
          try {
            await s(this, o).browsingContext.close(
              g == null ? void 0 : g.runBeforeUnload
            );
          } catch {
            return;
          }
        } catch (M) {
          (I.error = M), (I.hasError = !0);
        } finally {
          ql(I);
        }
      }
      async reload(g = {}) {
        const [I] = await Promise.all([
          s(this, o).waitForNavigation(g),
          s(this, o).browsingContext.reload(),
        ]).catch(
          bf(this.url(), g.timeout ?? this._timeoutSettings.navigationTimeout())
        );
        return I;
      }
      setDefaultNavigationTimeout(g) {
        this._timeoutSettings.setDefaultNavigationTimeout(g);
      }
      setDefaultTimeout(g) {
        this._timeoutSettings.setDefaultTimeout(g);
      }
      getDefaultTimeout() {
        return this._timeoutSettings.timeout();
      }
      getDefaultNavigationTimeout() {
        return this._timeoutSettings.navigationTimeout();
      }
      isJavaScriptEnabled() {
        return s(this, d).javascriptEnabled;
      }
      async setGeolocation(g) {
        return await s(this, d).setGeolocation(g);
      }
      async setJavaScriptEnabled(g) {
        return await s(this, d).setJavaScriptEnabled(g);
      }
      async emulateMediaType(g) {
        return await s(this, d).emulateMediaType(g);
      }
      async emulateCPUThrottling(g) {
        return await s(this, d).emulateCPUThrottling(g);
      }
      async emulateMediaFeatures(g) {
        return await s(this, d).emulateMediaFeatures(g);
      }
      async emulateTimezone(g) {
        return await s(this, d).emulateTimezone(g);
      }
      async emulateIdleState(g) {
        return await s(this, d).emulateIdleState(g);
      }
      async emulateVisionDeficiency(g) {
        return await s(this, d).emulateVisionDeficiency(g);
      }
      async setViewport(g) {
        if (!this.browser().cdpSupported) {
          await s(this, o).browsingContext.setViewport({
            viewport:
              g != null && g.width && g != null && g.height
                ? { width: g.width, height: g.height }
                : null,
            devicePixelRatio:
              g != null && g.deviceScaleFactor ? g.deviceScaleFactor : null,
          }),
            f(this, c, g);
          return;
        }
        const I = await s(this, d).emulateViewport(g);
        f(this, c, g), I && (await this.reload());
      }
      viewport() {
        return s(this, c);
      }
      async pdf(g = {}) {
        const {
            timeout: I = this._timeoutSettings.timeout(),
            path: M = void 0,
          } = g,
          {
            printBackground: R,
            margin: A,
            landscape: V,
            width: ue,
            height: Ye,
            pageRanges: Le,
            scale: J,
            preferCSSPageSize: $f,
          } = Rm(g, "cm"),
          Bf = Le ? Le.split(", ") : [];
        await Uo(
          al(
            this.mainFrame()
              .isolatedRealm()
              .evaluate(() => document.fonts.ready)
          ).pipe(Ds(Lo(I)))
        );
        const Lf = await Uo(
            al(
              s(this, o).browsingContext.print({
                background: R,
                margin: A,
                orientation: V ? "landscape" : "portrait",
                page: { width: ue, height: Ye },
                pageRanges: Bf,
                scale: J,
                shrinkToFit: !$f,
              })
            ).pipe(Ds(Lo(I)))
          ),
          G = Dm(Lf, !0);
        return await this._maybeWriteTypedArrayToFile(M, G), G;
      }
      async createPDFStream(g) {
        const I = await this.pdf(g);
        return new ReadableStream({
          start(M) {
            M.enqueue(I), M.close();
          },
        });
      }
      async _screenshot(g) {
        const { clip: I, type: M, captureBeyondViewport: R, quality: A } = g;
        if (g.omitBackground !== void 0 && g.omitBackground)
          throw new H("BiDi does not support 'omitBackground'.");
        if (g.optimizeForSpeed !== void 0 && g.optimizeForSpeed)
          throw new H("BiDi does not support 'optimizeForSpeed'.");
        if (g.fromSurface !== void 0 && !g.fromSurface)
          throw new H("BiDi does not support 'fromSurface'.");
        if (I !== void 0 && I.scale !== void 0 && I.scale !== 1)
          throw new H("BiDi does not support 'scale' in 'clip'.");
        let V;
        if (I)
          if (R) V = I;
          else {
            const [Ye, Le] = await this.evaluate(() => {
              if (!window.visualViewport)
                throw new Error("window.visualViewport is not supported.");
              return [
                window.visualViewport.pageLeft,
                window.visualViewport.pageTop,
              ];
            });
            V = { ...I, x: I.x - Ye, y: I.y - Le };
          }
        return await s(this, o).browsingContext.captureScreenshot({
          origin: R ? "document" : "viewport",
          format: {
            type: `image/${M}`,
            ...(A !== void 0 ? { quality: A / 100 } : {}),
          },
          ...(V ? { clip: { type: "box", ...V } } : {}),
        });
      }
      async createCDPSession() {
        return await s(this, o).createCDPSession();
      }
      async bringToFront() {
        await s(this, o).browsingContext.activate();
      }
      async evaluateOnNewDocument(g, ...I) {
        const M = lb(g, ...I);
        return {
          identifier: await s(this, o).browsingContext.addPreloadScript(M),
        };
      }
      async removeScriptToEvaluateOnNewDocument(g) {
        await s(this, o).browsingContext.removePreloadScript(g);
      }
      async exposeFunction(g, I) {
        return await this.mainFrame().exposeFunction(
          g,
          "default" in I ? I.default : I
        );
      }
      isDragInterceptionEnabled() {
        return !1;
      }
      async setCacheEnabled(g) {
        if (!s(this, a).browser().cdpSupported) {
          await s(this, o).browsingContext.setCacheBehavior(
            g ? "default" : "bypass"
          );
          return;
        }
        await this._client().send("Network.setCacheDisabled", {
          cacheDisabled: !g,
        });
      }
      async cookies(...g) {
        const I = (g.length ? g : [this.url()]).map((R) => new URL(R));
        return (await s(this, o).browsingContext.getCookies())
          .map((R) => Pf(R))
          .filter((R) => I.some((A) => fb(R, A)));
      }
      isServiceWorkerBypassed() {
        throw new H();
      }
      target() {
        throw new H();
      }
      waitForFileChooser() {
        throw new H();
      }
      workers() {
        return [...s(this, l)];
      }
      async setRequestInterception(g) {
        f(
          this,
          C,
          await m(this, h, vi).call(this, ["beforeRequestSent"], s(this, C), g)
        );
      }
      async setExtraHTTPHeaders(g) {
        const I = {};
        for (const [M, R] of Object.entries(g))
          Ne(
            eh(R),
            `Expected value of header "${M}" to be String, but "${typeof R}" is found.`
          ),
            (I[M.toLowerCase()] = R);
        (this._extraHTTPHeaders = I),
          f(
            this,
            y,
            await m(this, h, vi).call(
              this,
              ["beforeRequestSent"],
              s(this, y),
              !!Object.keys(this._extraHTTPHeaders).length
            )
          );
      }
      async authenticate(g) {
        f(
          this,
          v,
          await m(this, h, vi).call(this, ["authRequired"], s(this, v), !!g)
        ),
          (this._credentials = g);
      }
      setDragInterception() {
        throw new H();
      }
      setBypassServiceWorker() {
        throw new H();
      }
      async setOfflineMode(g) {
        if (!s(this, a).browser().cdpSupported) throw new H();
        return (
          s(this, p) ||
            f(this, p, { offline: !1, upload: -1, download: -1, latency: 0 }),
          (s(this, p).offline = g),
          await m(this, h, kd).call(this)
        );
      }
      async emulateNetworkConditions(g) {
        if (!s(this, a).browser().cdpSupported) throw new H();
        return (
          s(this, p) ||
            f(this, p, { offline: !1, upload: -1, download: -1, latency: 0 }),
          (s(this, p).upload = g ? g.upload : -1),
          (s(this, p).download = g ? g.download : -1),
          (s(this, p).latency = g ? g.latency : 0),
          await m(this, h, kd).call(this)
        );
      }
      async setCookie(...g) {
        const I = this.url(),
          M = I.startsWith("http");
        for (const R of g) {
          let A = R.url || "";
          !A && M && (A = I),
            Ne(
              A !== "about:blank",
              `Blank page can not have cookie "${R.name}"`
            ),
            Ne(
              !String.prototype.startsWith.call(A || "", "data:"),
              `Data URL page can not have cookie "${R.name}"`
            ),
            Ne(
              R.partitionKey === void 0 || typeof R.partitionKey == "string",
              "BiDi only allows domain partition keys"
            );
          const V = URL.canParse(A) ? new URL(A) : void 0,
            ue = R.domain ?? (V == null ? void 0 : V.hostname);
          Ne(
            ue !== void 0,
            "At least one of the url and domain needs to be specified"
          );
          const Ye = {
            domain: ue,
            name: R.name,
            value: { type: "string", value: R.value },
            ...(R.path !== void 0 ? { path: R.path } : {}),
            ...(R.httpOnly !== void 0 ? { httpOnly: R.httpOnly } : {}),
            ...(R.secure !== void 0 ? { secure: R.secure } : {}),
            ...(R.sameSite !== void 0 ? { sameSite: kf(R.sameSite) } : {}),
            expiry: If(R.expires),
            ..._f(R, "sameParty", "sourceScheme", "priority", "url"),
          };
          R.partitionKey !== void 0
            ? await this.browserContext().userContext.setCookie(
                Ye,
                R.partitionKey
              )
            : await s(this, o).browsingContext.setCookie(Ye);
        }
      }
      async deleteCookie(...g) {
        await Promise.all(
          g.map(async (I) => {
            const M = I.url ?? this.url(),
              R = URL.canParse(M) ? new URL(M) : void 0,
              A = I.domain ?? (R == null ? void 0 : R.hostname);
            Ne(
              A !== void 0,
              "At least one of the url and domain needs to be specified"
            );
            const V = {
              domain: A,
              name: I.name,
              ...(I.path !== void 0 ? { path: I.path } : {}),
            };
            await s(this, o).browsingContext.deleteCookie(V);
          })
        );
      }
      async removeExposedFunction(g) {
        await s(this, o).removeExposedFunction(g);
      }
      metrics() {
        throw new H();
      }
      async goBack(g = {}) {
        return await m(this, h, Id).call(this, -1, g);
      }
      async goForward(g = {}) {
        return await m(this, h, Id).call(this, 1, g);
      }
      waitForDevicePrompt() {
        throw new H();
      }
    }),
    (i = new WeakMap()),
    (a = new WeakMap()),
    (o = new WeakMap()),
    (c = new WeakMap()),
    (l = new WeakMap()),
    (d = new WeakMap()),
    (p = new WeakMap()),
    (h = new WeakSet()),
    (Sf = function () {
      s(this, o).browsingContext.on("closed", () => {
        this.trustedEmitter.emit("close", void 0),
          this.trustedEmitter.removeAllListeners();
      }),
        this.trustedEmitter.on("workercreated", (g) => {
          s(this, l).add(g);
        }),
        this.trustedEmitter.on("workerdestroyed", (g) => {
          s(this, l).delete(g);
        });
    }),
    (b = new WeakMap()),
    (x = new WeakMap()),
    (C = new WeakMap()),
    (y = new WeakMap()),
    (v = new WeakMap()),
    (vi = async function (g, I, M) {
      if (M && !I)
        return await s(this, o).browsingContext.addIntercept({ phases: g });
      if (!M && I) {
        await s(this, o).browsingContext.userContext.browser.removeIntercept(I);
        return;
      }
      return I;
    }),
    (kd = async function () {
      s(this, p) &&
        (await this._client().send("Network.emulateNetworkConditions", {
          offline: s(this, p).offline,
          latency: s(this, p).latency,
          uploadThroughput: s(this, p).upload,
          downloadThroughput: s(this, p).download,
        }));
    }),
    (Id = async function (g, I) {
      const M = new AbortController();
      try {
        const [R] = await Promise.all([
          this.waitForNavigation({ ...I, signal: M.signal }),
          s(this, o).browsingContext.traverseHistory(g),
        ]);
        return R;
      } catch (R) {
        if ((M.abort(), th(R) && R.message.includes("no such history entry")))
          return null;
        throw R;
      }
    }),
    (() => {
      const g =
        typeof Symbol == "function" && Symbol.metadata
          ? Object.create(n[Symbol.metadata] ?? null)
          : void 0;
      (e = [Cc()]),
        db(
          D,
          null,
          e,
          {
            kind: "accessor",
            name: "trustedEmitter",
            static: !1,
            private: !1,
            access: {
              has: (I) => "trustedEmitter" in I,
              get: (I) => I.trustedEmitter,
              set: (I, M) => {
                I.trustedEmitter = M;
              },
            },
            metadata: g,
          },
          t,
          r
        ),
        g &&
          Object.defineProperty(D, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: g,
          });
    })(),
    D
  );
})();
function lb(n, ...e) {
  return `() => {${Nm(n, ...e)}}`;
}
function hb(n, e) {
  const t = n.domain.toLowerCase(),
    r = e.hostname.toLowerCase();
  return t === r ? !0 : t.startsWith(".") && r.endsWith(t);
}
function pb(n, e) {
  const t = e.pathname,
    r = n.path;
  return !!(
    t === r ||
    (t.startsWith(r) && (r.endsWith("/") || t[r.length] === "/"))
  );
}
function fb(n, e) {
  const t = new URL(e);
  return Ne(n !== void 0), hb(n, t) ? pb(n, t) : !1;
}
function Pf(n, e = !1) {
  const t = n[Vo + "partitionKey"];
  function r() {
    return typeof t == "string"
      ? { partitionKey: t }
      : typeof t == "object" && t !== null
      ? e
        ? {
            partitionKey: {
              sourceOrigin: t.topLevelSite,
              hasCrossSiteAncestor: t.hasCrossSiteAncestor ?? !1,
            },
          }
        : { partitionKey: t.topLevelSite }
      : {};
  }
  return {
    name: n.name,
    value: n.value.value,
    domain: n.domain,
    path: n.path,
    size: n.size,
    httpOnly: n.httpOnly,
    secure: n.secure,
    sameSite: gb(n.sameSite),
    expires: n.expiry ?? -1,
    session: n.expiry === void 0 || n.expiry <= 0,
    ...mb(n, "sameParty", "sourceScheme", "partitionKeyOpaque", "priority"),
    ...r(),
  };
}
const Vo = "goog:";
function mb(n, ...e) {
  const t = {};
  for (const r of e) n[Vo + r] !== void 0 && (t[r] = n[Vo + r]);
  return t;
}
function _f(n, ...e) {
  const t = {};
  for (const r of e) n[r] !== void 0 && (t[Vo + r] = n[r]);
  return t;
}
function gb(n) {
  return n === "strict" ? "Strict" : n === "lax" ? "Lax" : "None";
}
function kf(n) {
  return n === "Strict" ? "strict" : n === "Lax" ? "lax" : "none";
}
function If(n) {
  return [void 0, -1].includes(n) ? void 0 : n;
}
function wb(n) {
  if (n === void 0 || typeof n == "string") return n;
  if (n.hasCrossSiteAncestor)
    throw new H("WebDriver BiDi does not support `hasCrossSiteAncestor` yet.");
  return n.sourceOrigin;
}
/**
 * @license
 * Copyright 2023 Google Inc.
 * SPDX-License-Identifier: Apache-2.0
 */ var Kn;
class yb extends xc {
  constructor(t) {
    super();
    u(this, Kn);
    f(this, Kn, t);
  }
  asPage() {
    throw new H();
  }
  url() {
    return "";
  }
  createCDPSession() {
    throw new H();
  }
  type() {
    return Ec.BROWSER;
  }
  browser() {
    return s(this, Kn);
  }
  browserContext() {
    return s(this, Kn).defaultBrowserContext();
  }
  opener() {
    throw new H();
  }
}
Kn = new WeakMap();
var zt;
class vb extends xc {
  constructor(t) {
    super();
    u(this, zt);
    f(this, zt, t);
  }
  async page() {
    return s(this, zt);
  }
  async asPage() {
    return Wo.from(
      this.browserContext(),
      s(this, zt).mainFrame().browsingContext
    );
  }
  url() {
    return s(this, zt).url();
  }
  createCDPSession() {
    return s(this, zt).createCDPSession();
  }
  type() {
    return Ec.PAGE;
  }
  browser() {
    return this.browserContext().browser();
  }
  browserContext() {
    return s(this, zt).browserContext();
  }
  opener() {
    throw new H();
  }
}
zt = new WeakMap();
var Wt, zn;
class bb extends xc {
  constructor(t) {
    super();
    u(this, Wt);
    u(this, zn);
    f(this, Wt, t);
  }
  async page() {
    return (
      s(this, zn) === void 0 &&
        f(
          this,
          zn,
          Wo.from(this.browserContext(), s(this, Wt).browsingContext)
        ),
      s(this, zn)
    );
  }
  async asPage() {
    return Wo.from(this.browserContext(), s(this, Wt).browsingContext);
  }
  url() {
    return s(this, Wt).url();
  }
  createCDPSession() {
    return s(this, Wt).createCDPSession();
  }
  type() {
    return Ec.PAGE;
  }
  browser() {
    return this.browserContext().browser();
  }
  browserContext() {
    return s(this, Wt).page().browserContext();
  }
  opener() {
    throw new H();
  }
}
(Wt = new WeakMap()), (zn = new WeakMap());
var Wn;
class Cb extends xc {
  constructor(t) {
    super();
    u(this, Wn);
    f(this, Wn, t);
  }
  async page() {
    throw new H();
  }
  async asPage() {
    throw new H();
  }
  url() {
    return s(this, Wn).url();
  }
  createCDPSession() {
    throw new H();
  }
  type() {
    return Ec.OTHER;
  }
  browser() {
    return this.browserContext().browser();
  }
  browserContext() {
    return s(this, Wn).frame.page().browserContext();
  }
  opener() {
    throw new H();
  }
}
Wn = new WeakMap();
/**
 * @license
 * Copyright 2022 Google Inc.
 * SPDX-License-Identifier: Apache-2.0
 */ var xb = function (n, e, t, r, i, a) {
    function o(v) {
      if (v !== void 0 && typeof v != "function")
        throw new TypeError("Function expected");
      return v;
    }
    for (
      var c = r.kind,
        l = c === "getter" ? "get" : c === "setter" ? "set" : "value",
        d = !e && n ? (r.static ? n : n.prototype) : null,
        p = e || (d ? Object.getOwnPropertyDescriptor(d, r.name) : {}),
        h,
        w = !1,
        b = t.length - 1;
      b >= 0;
      b--
    ) {
      var x = {};
      for (var C in r) x[C] = C === "access" ? {} : r[C];
      for (var C in r.access) x.access[C] = r.access[C];
      x.addInitializer = function (v) {
        if (w)
          throw new TypeError(
            "Cannot add initializers after decoration has completed"
          );
        a.push(o(v || null));
      };
      var y = (0, t[b])(
        c === "accessor" ? { get: p.get, set: p.set } : p[l],
        x
      );
      if (c === "accessor") {
        if (y === void 0) continue;
        if (y === null || typeof y != "object")
          throw new TypeError("Object expected");
        (h = o(y.get)) && (p.get = h),
          (h = o(y.set)) && (p.set = h),
          (h = o(y.init)) && i.unshift(h);
      } else (h = o(y)) && (c === "field" ? i.unshift(h) : (p[l] = h));
    }
    d && Object.defineProperty(d, r.name, p), (w = !0);
  },
  Hl = function (n, e, t) {
    for (var r = arguments.length > 2, i = 0; i < e.length; i++)
      t = r ? e[i].call(n, t) : e[i].call(n);
    return r ? t : void 0;
  },
  Eb = function (n, e, t) {
    if (e != null) {
      if (typeof e != "object" && typeof e != "function")
        throw new TypeError("Object expected.");
      var r, i;
      if (t) {
        if (!Symbol.asyncDispose)
          throw new TypeError("Symbol.asyncDispose is not defined.");
        r = e[Symbol.asyncDispose];
      }
      if (r === void 0) {
        if (!Symbol.dispose)
          throw new TypeError("Symbol.dispose is not defined.");
        (r = e[Symbol.dispose]), t && (i = r);
      }
      if (typeof r != "function") throw new TypeError("Object not disposable.");
      i &&
        (r = function () {
          try {
            i.call(this);
          } catch (a) {
            return Promise.reject(a);
          }
        }),
        n.stack.push({ value: e, dispose: r, async: t });
    } else t && n.stack.push({ async: !0 });
    return e;
  },
  Sb = (function (n) {
    return function (e) {
      function t(o) {
        (e.error = e.hasError
          ? new n(o, e.error, "An error was suppressed during disposal.")
          : o),
          (e.hasError = !0);
      }
      var r,
        i = 0;
      function a() {
        for (; (r = e.stack.pop()); )
          try {
            if (!r.async && i === 1)
              return (i = 0), e.stack.push(r), Promise.resolve().then(a);
            if (r.dispose) {
              var o = r.dispose.call(r.value);
              if (r.async)
                return (
                  (i |= 2),
                  Promise.resolve(o).then(a, function (c) {
                    return t(c), a();
                  })
                );
            } else i |= 1;
          } catch (c) {
            t(c);
          }
        if (i === 1)
          return e.hasError ? Promise.reject(e.error) : Promise.resolve();
        if (e.hasError) throw e.error;
      }
      return a();
    };
  })(
    typeof SuppressedError == "function"
      ? SuppressedError
      : function (n, e, t) {
          var r = new Error(t);
          return (
            (r.name = "SuppressedError"), (r.error = n), (r.suppressed = e), r
          );
        }
  );
let Pb = (() => {
  var i, a, o, c, l, d, p, Tf, Td, b;
  let n = jm,
    e,
    t = [],
    r = [];
  return (
    (b = class extends n {
      constructor(y, v, k) {
        super();
        u(this, p);
        u(this, i, Hl(this, t, new W()));
        u(this, a, Hl(this, r));
        u(this, o);
        F(this, "userContext");
        u(this, c, new WeakMap());
        u(this, l, new Map());
        u(this, d, []);
        f(this, a, y), (this.userContext = v), f(this, o, k.defaultViewport);
      }
      static from(y, v, k) {
        var T;
        const P = new b(y, v, k);
        return m((T = P), p, Tf).call(T), P;
      }
      get trustedEmitter() {
        return s(this, i);
      }
      set trustedEmitter(y) {
        f(this, i, y);
      }
      targets() {
        return [...s(this, l).values()].flatMap(([y, v]) => [y, ...v.values()]);
      }
      async newPage() {
        const y = { stack: [], error: void 0, hasError: !1 };
        try {
          const v = Eb(y, await this.waitForScreenshotOperations(), !1),
            k = await this.userContext.createBrowsingContext("tab"),
            P = s(this, c).get(k);
          if (!P) throw new Error("Page is not found");
          if (s(this, o))
            try {
              await P.setViewport(s(this, o));
            } catch {}
          return P;
        } catch (v) {
          (y.error = v), (y.hasError = !0);
        } finally {
          Sb(y);
        }
      }
      async close() {
        Ne(
          this.userContext.id !== Ko.DEFAULT,
          "Default BrowserContext cannot be closed!"
        );
        try {
          await this.userContext.remove();
        } catch (y) {
          Re(y);
        }
        s(this, l).clear();
      }
      browser() {
        return s(this, a);
      }
      async pages() {
        return [...this.userContext.browsingContexts].map((y) =>
          s(this, c).get(y)
        );
      }
      async overridePermissions(y, v) {
        const k = new Set(
          v.map((P) => {
            if (!ol.get(P)) throw new Error("Unknown permission: " + P);
            return P;
          })
        );
        await Promise.all(
          Array.from(ol.keys()).map((P) => {
            const T = this.userContext.setPermissions(
              y,
              { name: P },
              k.has(P) ? "granted" : "denied"
            );
            return (
              s(this, d).push({ origin: y, permission: P }),
              k.has(P) ? T : T.catch(Re)
            );
          })
        );
      }
      async clearPermissionOverrides() {
        const y = s(this, d).map(({ permission: v, origin: k }) =>
          this.userContext.setPermissions(k, { name: v }, "prompt").catch(Re)
        );
        f(this, d, []), await Promise.all(y);
      }
      get id() {
        if (this.userContext.id !== Ko.DEFAULT) return this.userContext.id;
      }
      async cookies() {
        return (await this.userContext.getCookies()).map((v) => Pf(v, !0));
      }
      async setCookie(...y) {
        await Promise.all(
          y.map(async (v) => {
            const k = {
              domain: v.domain,
              name: v.name,
              value: { type: "string", value: v.value },
              ...(v.path !== void 0 ? { path: v.path } : {}),
              ...(v.httpOnly !== void 0 ? { httpOnly: v.httpOnly } : {}),
              ...(v.secure !== void 0 ? { secure: v.secure } : {}),
              ...(v.sameSite !== void 0 ? { sameSite: kf(v.sameSite) } : {}),
              expiry: If(v.expires),
              ..._f(v, "sameParty", "sourceScheme", "priority", "url"),
            };
            return await this.userContext.setCookie(k, wb(v.partitionKey));
          })
        );
      }
    }),
    (i = new WeakMap()),
    (a = new WeakMap()),
    (o = new WeakMap()),
    (c = new WeakMap()),
    (l = new WeakMap()),
    (d = new WeakMap()),
    (p = new WeakSet()),
    (Tf = function () {
      for (const y of this.userContext.browsingContexts)
        m(this, p, Td).call(this, y);
      this.userContext.on("browsingcontext", ({ browsingContext: y }) => {
        const v = m(this, p, Td).call(this, y);
        y.once("DOMContentLoaded", () => {
          if (y.originalOpener)
            for (const k of this.userContext.browsingContexts)
              k.id === y.originalOpener &&
                s(this, c).get(k).trustedEmitter.emit("popup", v);
        });
      }),
        this.userContext.on("closed", () => {
          this.trustedEmitter.removeAllListeners();
        });
    }),
    (Td = function (y) {
      const v = Wo.from(this, y);
      s(this, c).set(y, v),
        v.trustedEmitter.on("close", () => {
          s(this, c).delete(y);
        });
      const k = new vb(v),
        P = new Map();
      return (
        s(this, l).set(v, [k, P]),
        v.trustedEmitter.on("frameattached", (T) => {
          const D = T,
            N = new bb(D);
          P.set(D, N), this.trustedEmitter.emit("targetcreated", N);
        }),
        v.trustedEmitter.on("framenavigated", (T) => {
          const D = T,
            N = P.get(D);
          N === void 0
            ? this.trustedEmitter.emit("targetchanged", k)
            : this.trustedEmitter.emit("targetchanged", N);
        }),
        v.trustedEmitter.on("framedetached", (T) => {
          const D = T,
            N = P.get(D);
          N !== void 0 &&
            (P.delete(D), this.trustedEmitter.emit("targetdestroyed", N));
        }),
        v.trustedEmitter.on("workercreated", (T) => {
          const D = T,
            N = new Cb(D);
          P.set(D, N), this.trustedEmitter.emit("targetcreated", N);
        }),
        v.trustedEmitter.on("workerdestroyed", (T) => {
          const D = T,
            N = P.get(D);
          N !== void 0 &&
            (P.delete(T), this.trustedEmitter.emit("targetdestroyed", N));
        }),
        v.trustedEmitter.on("close", () => {
          s(this, l).delete(v), this.trustedEmitter.emit("targetdestroyed", k);
        }),
        this.trustedEmitter.emit("targetcreated", k),
        v
      );
    }),
    (() => {
      const y =
        typeof Symbol == "function" && Symbol.metadata
          ? Object.create(n[Symbol.metadata] ?? null)
          : void 0;
      (e = [Cc()]),
        xb(
          b,
          null,
          e,
          {
            kind: "accessor",
            name: "trustedEmitter",
            static: !1,
            private: !1,
            access: {
              has: (v) => "trustedEmitter" in v,
              get: (v) => v.trustedEmitter,
              set: (v, k) => {
                v.trustedEmitter = k;
              },
            },
            metadata: y,
          },
          t,
          r
        ),
        y &&
          Object.defineProperty(b, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: y,
          });
    })(),
    b
  );
})();
/**
 * @license
 * Copyright 2024 Google Inc.
 * SPDX-License-Identifier: Apache-2.0
 */ var _b = function (n, e, t) {
    for (var r = arguments.length > 2, i = 0; i < e.length; i++)
      t = r ? e[i].call(n, t) : e[i].call(n);
    return r ? t : void 0;
  },
  Tr = function (n, e, t, r, i, a) {
    function o(v) {
      if (v !== void 0 && typeof v != "function")
        throw new TypeError("Function expected");
      return v;
    }
    for (
      var c = r.kind,
        l = c === "getter" ? "get" : c === "setter" ? "set" : "value",
        d = !e && n ? (r.static ? n : n.prototype) : null,
        p = e || (d ? Object.getOwnPropertyDescriptor(d, r.name) : {}),
        h,
        w = !1,
        b = t.length - 1;
      b >= 0;
      b--
    ) {
      var x = {};
      for (var C in r) x[C] = C === "access" ? {} : r[C];
      for (var C in r.access) x.access[C] = r.access[C];
      x.addInitializer = function (v) {
        if (w)
          throw new TypeError(
            "Cannot add initializers after decoration has completed"
          );
        a.push(o(v || null));
      };
      var y = (0, t[b])(
        c === "accessor" ? { get: p.get, set: p.set } : p[l],
        x
      );
      if (c === "accessor") {
        if (y === void 0) continue;
        if (y === null || typeof y != "object")
          throw new TypeError("Object expected");
        (h = o(y.get)) && (p.get = h),
          (h = o(y.set)) && (p.set = h),
          (h = o(y.init)) && i.unshift(h);
      } else (h = o(y)) && (c === "field" ? i.unshift(h) : (p[l] = h));
    }
    d && Object.defineProperty(d, r.name, p), (w = !0);
  },
  kb = function (n, e, t) {
    if (e != null) {
      if (typeof e != "object" && typeof e != "function")
        throw new TypeError("Object expected.");
      var r, i;
      if (t) {
        if (!Symbol.asyncDispose)
          throw new TypeError("Symbol.asyncDispose is not defined.");
        r = e[Symbol.asyncDispose];
      }
      if (r === void 0) {
        if (!Symbol.dispose)
          throw new TypeError("Symbol.dispose is not defined.");
        (r = e[Symbol.dispose]), t && (i = r);
      }
      if (typeof r != "function") throw new TypeError("Object not disposable.");
      i &&
        (r = function () {
          try {
            i.call(this);
          } catch (a) {
            return Promise.reject(a);
          }
        }),
        n.stack.push({ value: e, dispose: r, async: t });
    } else t && n.stack.push({ async: !0 });
    return e;
  },
  Ib = (function (n) {
    return function (e) {
      function t(o) {
        (e.error = e.hasError
          ? new n(o, e.error, "An error was suppressed during disposal.")
          : o),
          (e.hasError = !0);
      }
      var r,
        i = 0;
      function a() {
        for (; (r = e.stack.pop()); )
          try {
            if (!r.async && i === 1)
              return (i = 0), e.stack.push(r), Promise.resolve().then(a);
            if (r.dispose) {
              var o = r.dispose.call(r.value);
              if (r.async)
                return (
                  (i |= 2),
                  Promise.resolve(o).then(a, function (c) {
                    return t(c), a();
                  })
                );
            } else i |= 1;
          } catch (c) {
            t(c);
          }
        if (i === 1)
          return e.hasError ? Promise.reject(e.error) : Promise.resolve();
        if (e.hasError) throw e.error;
      }
      return a();
    };
  })(
    typeof SuppressedError == "function"
      ? SuppressedError
      : function (n, e, t) {
          var r = new Error(t);
          return (
            (r.name = "SuppressedError"), (r.error = n), (r.suppressed = e), r
          );
        }
  );
let Tb = (() => {
  var l, d, p, h, w, b, Rf, Df, Nf, Rd, k;
  let n = W,
    e = [],
    t,
    r,
    i,
    a,
    o,
    c;
  return (
    (k = class extends n {
      constructor(D) {
        super();
        u(this, b);
        u(this, l, (_b(this, e), !1));
        u(this, d);
        u(this, p, new _t());
        u(this, h, new Map());
        F(this, "session");
        u(this, w, new Map());
        this.session = D;
      }
      static async from(D) {
        var E;
        const N = new k(D);
        return await m((E = N), b, Rf).call(E), N;
      }
      get closed() {
        return s(this, l);
      }
      get defaultUserContext() {
        return s(this, h).get(Ko.DEFAULT);
      }
      get disconnected() {
        return s(this, d) !== void 0;
      }
      get disposed() {
        return this.disconnected;
      }
      get userContexts() {
        return s(this, h).values();
      }
      dispose(D, N = !1) {
        f(this, l, N), f(this, d, D), this[re]();
      }
      async close() {
        try {
          await this.session.send("browser.close", {});
        } finally {
          this.dispose("Browser already closed.", !0);
        }
      }
      async addPreloadScript(D, N = {}) {
        var g;
        const {
          result: { script: E },
        } = await this.session.send("script.addPreloadScript", {
          functionDeclaration: D,
          ...N,
          contexts: (g = N.contexts) == null ? void 0 : g.map((I) => I.id),
        });
        return E;
      }
      async removeIntercept(D) {
        await this.session.send("network.removeIntercept", { intercept: D });
      }
      async removePreloadScript(D) {
        await this.session.send("script.removePreloadScript", { script: D });
      }
      async createUserContext() {
        const {
          result: { userContext: D },
        } = await this.session.send("browser.createUserContext", {});
        return m(this, b, Rd).call(this, D);
      }
      [((t = [Es]),
      (r = [q((D) => s(D, d))]),
      (i = [q((D) => s(D, d))]),
      (a = [q((D) => s(D, d))]),
      (o = [q((D) => s(D, d))]),
      (c = [q((D) => s(D, d))]),
      re)]() {
        s(this, d) ??
          f(
            this,
            d,
            "Browser was disconnected, probably because the session ended."
          ),
          this.closed && this.emit("closed", { reason: s(this, d) }),
          this.emit("disconnected", { reason: s(this, d) }),
          s(this, p).dispose(),
          super[re]();
      }
    }),
    (l = new WeakMap()),
    (d = new WeakMap()),
    (p = new WeakMap()),
    (h = new WeakMap()),
    (w = new WeakMap()),
    (b = new WeakSet()),
    (Rf = async function () {
      const D = s(this, p).use(new W(this.session));
      D.once("ended", ({ reason: N }) => {
        this.dispose(N);
      }),
        D.on("script.realmCreated", (N) => {
          N.type === "shared-worker" &&
            s(this, w).set(N.realm, fd.from(this, N.realm, N.origin));
        }),
        await m(this, b, Df).call(this),
        await m(this, b, Nf).call(this);
    }),
    (Df = async function () {
      const {
        result: { userContexts: D },
      } = await this.session.send("browser.getUserContexts", {});
      for (const N of D) m(this, b, Rd).call(this, N.userContext);
    }),
    (Nf = async function () {
      const D = new Set();
      let N;
      {
        const E = { stack: [], error: void 0, hasError: !1 };
        try {
          kb(E, new W(this.session), !1).on(
            "browsingContext.contextCreated",
            (M) => {
              D.add(M.context);
            }
          );
          const { result: I } = await this.session.send(
            "browsingContext.getTree",
            {}
          );
          N = I.contexts;
        } catch (g) {
          (E.error = g), (E.hasError = !0);
        } finally {
          Ib(E);
        }
      }
      for (const E of N)
        D.has(E.context) ||
          this.session.emit("browsingContext.contextCreated", E),
          E.children && N.push(...E.children);
    }),
    (Rd = function (D) {
      const N = Ko.create(this, D);
      s(this, h).set(N.id, N);
      const E = s(this, p).use(new W(N));
      return (
        E.once("closed", () => {
          E.removeAllListeners(), s(this, h).delete(N.id);
        }),
        N
      );
    }),
    (() => {
      const D =
        typeof Symbol == "function" && Symbol.metadata
          ? Object.create(n[Symbol.metadata] ?? null)
          : void 0;
      Tr(
        k,
        null,
        t,
        {
          kind: "method",
          name: "dispose",
          static: !1,
          private: !1,
          access: { has: (N) => "dispose" in N, get: (N) => N.dispose },
          metadata: D,
        },
        null,
        e
      ),
        Tr(
          k,
          null,
          r,
          {
            kind: "method",
            name: "close",
            static: !1,
            private: !1,
            access: { has: (N) => "close" in N, get: (N) => N.close },
            metadata: D,
          },
          null,
          e
        ),
        Tr(
          k,
          null,
          i,
          {
            kind: "method",
            name: "addPreloadScript",
            static: !1,
            private: !1,
            access: {
              has: (N) => "addPreloadScript" in N,
              get: (N) => N.addPreloadScript,
            },
            metadata: D,
          },
          null,
          e
        ),
        Tr(
          k,
          null,
          a,
          {
            kind: "method",
            name: "removeIntercept",
            static: !1,
            private: !1,
            access: {
              has: (N) => "removeIntercept" in N,
              get: (N) => N.removeIntercept,
            },
            metadata: D,
          },
          null,
          e
        ),
        Tr(
          k,
          null,
          o,
          {
            kind: "method",
            name: "removePreloadScript",
            static: !1,
            private: !1,
            access: {
              has: (N) => "removePreloadScript" in N,
              get: (N) => N.removePreloadScript,
            },
            metadata: D,
          },
          null,
          e
        ),
        Tr(
          k,
          null,
          c,
          {
            kind: "method",
            name: "createUserContext",
            static: !1,
            private: !1,
            access: {
              has: (N) => "createUserContext" in N,
              get: (N) => N.createUserContext,
            },
            metadata: D,
          },
          null,
          e
        ),
        D &&
          Object.defineProperty(k, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: D,
          });
    })(),
    k
  );
})();
/**
 * @license
 * Copyright 2024 Google Inc.
 * SPDX-License-Identifier: Apache-2.0
 */ var Eu = function (n, e, t) {
    for (var r = arguments.length > 2, i = 0; i < e.length; i++)
      t = r ? e[i].call(n, t) : e[i].call(n);
    return r ? t : void 0;
  },
  Rr = function (n, e, t, r, i, a) {
    function o(v) {
      if (v !== void 0 && typeof v != "function")
        throw new TypeError("Function expected");
      return v;
    }
    for (
      var c = r.kind,
        l = c === "getter" ? "get" : c === "setter" ? "set" : "value",
        d = !e && n ? (r.static ? n : n.prototype) : null,
        p = e || (d ? Object.getOwnPropertyDescriptor(d, r.name) : {}),
        h,
        w = !1,
        b = t.length - 1;
      b >= 0;
      b--
    ) {
      var x = {};
      for (var C in r) x[C] = C === "access" ? {} : r[C];
      for (var C in r.access) x.access[C] = r.access[C];
      x.addInitializer = function (v) {
        if (w)
          throw new TypeError(
            "Cannot add initializers after decoration has completed"
          );
        a.push(o(v || null));
      };
      var y = (0, t[b])(
        c === "accessor" ? { get: p.get, set: p.set } : p[l],
        x
      );
      if (c === "accessor") {
        if (y === void 0) continue;
        if (y === null || typeof y != "object")
          throw new TypeError("Object expected");
        (h = o(y.get)) && (p.get = h),
          (h = o(y.set)) && (p.set = h),
          (h = o(y.init)) && i.unshift(h);
      } else (h = o(y)) && (c === "field" ? i.unshift(h) : (p[l] = h));
    }
    d && Object.defineProperty(d, r.name, p), (w = !0);
  };
let Rb = (() => {
  var p, h, w, b, x, Of, y;
  let n = W,
    e = [],
    t,
    r = [],
    i = [],
    a,
    o,
    c,
    l,
    d;
  return (
    (y = class extends n {
      constructor(P, T) {
        super();
        u(this, x);
        u(this, p, Eu(this, e));
        u(this, h, new _t());
        u(this, w);
        F(this, "browser");
        u(this, b, Eu(this, r, void 0));
        Eu(this, i), f(this, w, T), (this.connection = P);
      }
      static async from(P, T) {
        var E;
        const { result: D } = await P.send("session.new", { capabilities: T }),
          N = new y(P, D);
        return await m((E = N), x, Of).call(E), N;
      }
      get connection() {
        return s(this, b);
      }
      set connection(P) {
        f(this, b, P);
      }
      get capabilities() {
        return s(this, w).capabilities;
      }
      get disposed() {
        return this.ended;
      }
      get ended() {
        return s(this, p) !== void 0;
      }
      get id() {
        return s(this, w).sessionId;
      }
      dispose(P) {
        f(this, p, P), this[re]();
      }
      async send(P, T) {
        return await this.connection.send(P, T);
      }
      async subscribe(P, T) {
        await this.send("session.subscribe", { events: P, contexts: T });
      }
      async addIntercepts(P, T) {
        await this.send("session.subscribe", { events: P, contexts: T });
      }
      async end() {
        try {
          await this.send("session.end", {});
        } finally {
          this.dispose("Session already ended.");
        }
      }
      [((t = [Cc()]),
      (a = [Es]),
      (o = [q((P) => s(P, p))]),
      (c = [q((P) => s(P, p))]),
      (l = [q((P) => s(P, p))]),
      (d = [q((P) => s(P, p))]),
      re)]() {
        s(this, p) ??
          f(
            this,
            p,
            "Session already destroyed, probably because the connection broke."
          ),
          this.emit("ended", { reason: s(this, p) }),
          s(this, h).dispose(),
          super[re]();
      }
    }),
    (p = new WeakMap()),
    (h = new WeakMap()),
    (w = new WeakMap()),
    (b = new WeakMap()),
    (x = new WeakSet()),
    (Of = async function () {
      (this.browser = await Tb.from(this)),
        s(this, h)
          .use(this.browser)
          .once("closed", ({ reason: D }) => {
            this.dispose(D);
          });
      const T = new WeakSet();
      this.on("browsingContext.fragmentNavigated", (D) => {
        T.has(D) ||
          (T.add(D),
          this.emit("browsingContext.navigationStarted", D),
          this.emit("browsingContext.fragmentNavigated", D));
      });
    }),
    (() => {
      const P =
        typeof Symbol == "function" && Symbol.metadata
          ? Object.create(n[Symbol.metadata] ?? null)
          : void 0;
      Rr(
        y,
        null,
        t,
        {
          kind: "accessor",
          name: "connection",
          static: !1,
          private: !1,
          access: {
            has: (T) => "connection" in T,
            get: (T) => T.connection,
            set: (T, D) => {
              T.connection = D;
            },
          },
          metadata: P,
        },
        r,
        i
      ),
        Rr(
          y,
          null,
          a,
          {
            kind: "method",
            name: "dispose",
            static: !1,
            private: !1,
            access: { has: (T) => "dispose" in T, get: (T) => T.dispose },
            metadata: P,
          },
          null,
          e
        ),
        Rr(
          y,
          null,
          o,
          {
            kind: "method",
            name: "send",
            static: !1,
            private: !1,
            access: { has: (T) => "send" in T, get: (T) => T.send },
            metadata: P,
          },
          null,
          e
        ),
        Rr(
          y,
          null,
          c,
          {
            kind: "method",
            name: "subscribe",
            static: !1,
            private: !1,
            access: { has: (T) => "subscribe" in T, get: (T) => T.subscribe },
            metadata: P,
          },
          null,
          e
        ),
        Rr(
          y,
          null,
          l,
          {
            kind: "method",
            name: "addIntercepts",
            static: !1,
            private: !1,
            access: {
              has: (T) => "addIntercepts" in T,
              get: (T) => T.addIntercepts,
            },
            metadata: P,
          },
          null,
          e
        ),
        Rr(
          y,
          null,
          d,
          {
            kind: "method",
            name: "end",
            static: !1,
            private: !1,
            access: { has: (T) => "end" in T, get: (T) => T.end },
            metadata: P,
          },
          null,
          e
        ),
        P &&
          Object.defineProperty(y, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: P,
          });
    })(),
    y
  );
})();
/**
 * @license
 * Copyright 2022 Google Inc.
 * SPDX-License-Identifier: Apache-2.0
 */ var Db = function (n, e, t, r, i, a) {
    function o(v) {
      if (v !== void 0 && typeof v != "function")
        throw new TypeError("Function expected");
      return v;
    }
    for (
      var c = r.kind,
        l = c === "getter" ? "get" : c === "setter" ? "set" : "value",
        d = !e && n ? (r.static ? n : n.prototype) : null,
        p = e || (d ? Object.getOwnPropertyDescriptor(d, r.name) : {}),
        h,
        w = !1,
        b = t.length - 1;
      b >= 0;
      b--
    ) {
      var x = {};
      for (var C in r) x[C] = C === "access" ? {} : r[C];
      for (var C in r.access) x.access[C] = r.access[C];
      x.addInitializer = function (v) {
        if (w)
          throw new TypeError(
            "Cannot add initializers after decoration has completed"
          );
        a.push(o(v || null));
      };
      var y = (0, t[b])(
        c === "accessor" ? { get: p.get, set: p.set } : p[l],
        x
      );
      if (c === "accessor") {
        if (y === void 0) continue;
        if (y === null || typeof y != "object")
          throw new TypeError("Object expected");
        (h = o(y.get)) && (p.get = h),
          (h = o(y.set)) && (p.set = h),
          (h = o(y.init)) && i.unshift(h);
      } else (h = o(y)) && (c === "field" ? i.unshift(h) : (p[l] = h));
    }
    d && Object.defineProperty(d, r.name, p), (w = !0);
  },
  Kl = function (n, e, t) {
    for (var r = arguments.length > 2, i = 0; i < e.length; i++)
      t = r ? e[i].call(n, t) : e[i].call(n);
    return r ? t : void 0;
  },
  zl = function (n, e, t) {
    return (
      typeof e == "symbol" &&
        (e = e.description ? "[".concat(e.description, "]") : ""),
      Object.defineProperty(n, "name", {
        configurable: !0,
        value: t ? "".concat(t, " ", e) : e,
      })
    );
  };
let Bb = (() => {
  var a, o, c, Rs, jf, p, h, w, b, x, C, y, Mf, Ff, Af, Dd;
  let n = Mm,
    e,
    t = [],
    r = [],
    i;
  return (
    (a = class extends n {
      constructor(E, g) {
        super();
        u(this, c);
        F(this, "protocol", "webDriverBiDi");
        u(this, o, Kl(this, t, new W()));
        u(this, p, Kl(this, r));
        u(this, h);
        u(this, w);
        u(this, b);
        u(this, x, new WeakMap());
        u(this, C, new yb(this));
        u(this, y);
        f(this, p, g.process),
          f(this, h, g.closeCallback),
          f(this, w, E),
          f(this, b, g.defaultViewport),
          f(this, y, g.cdpConnection);
      }
      static async create(E) {
        var M, R, A;
        const g = await Rb.from(E.connection, {
          firstMatch: (M = E.capabilities) == null ? void 0 : M.firstMatch,
          alwaysMatch: {
            ...((R = E.capabilities) == null ? void 0 : R.alwaysMatch),
            acceptInsecureCerts: E.acceptInsecureCerts,
            unhandledPromptBehavior: { default: "ignore" },
            webSocketUrl: !0,
            "goog:prerenderingDisabled": !0,
          },
        });
        await g.subscribe(
          g.capabilities.browserName.toLocaleLowerCase().includes("firefox")
            ? a.subscribeModules
            : [...a.subscribeModules, ...a.subscribeCdpEvents]
        );
        const I = new a(g.browser, E);
        return m((A = I), c, Mf).call(A), I;
      }
      get cdpSupported() {
        return s(this, y) !== void 0;
      }
      get cdpConnection() {
        return s(this, y);
      }
      async userAgent() {
        return s(this, w).session.capabilities.userAgent;
      }
      get connection() {
        return s(this, w).session.connection;
      }
      wsEndpoint() {
        return this.connection.url;
      }
      async close() {
        var E;
        if (!this.connection.closed)
          try {
            await s(this, w).close(),
              await ((E = s(this, h)) == null ? void 0 : E.call(null));
          } catch (g) {
            Re(g);
          } finally {
            this.connection.dispose();
          }
      }
      get connected() {
        return !s(this, w).disconnected;
      }
      process() {
        return s(this, p) ?? null;
      }
      async createBrowserContext(E) {
        const g = await s(this, w).createUserContext();
        return m(this, c, Dd).call(this, g);
      }
      async version() {
        return `${s(this, c, Ff)}/${s(this, c, Af)}`;
      }
      browserContexts() {
        return [...s(this, w).userContexts].map((E) => s(this, x).get(E));
      }
      defaultBrowserContext() {
        return s(this, x).get(s(this, w).defaultUserContext);
      }
      newPage() {
        return this.defaultBrowserContext().newPage();
      }
      targets() {
        return [
          s(this, C),
          ...this.browserContexts().flatMap((E) => E.targets()),
        ];
      }
      target() {
        return s(this, C);
      }
      async disconnect() {
        try {
          await s(this, w).session.end();
        } catch (E) {
          Re(E);
        } finally {
          this.connection.dispose();
        }
      }
      get debugInfo() {
        return {
          pendingProtocolErrors: this.connection.getPendingProtocolErrors(),
        };
      }
    }),
    (o = new WeakMap()),
    (c = new WeakSet()),
    (Rs = function () {
      return i.get.call(this);
    }),
    (jf = function (E) {
      return i.set.call(this, E);
    }),
    (p = new WeakMap()),
    (h = new WeakMap()),
    (w = new WeakMap()),
    (b = new WeakMap()),
    (x = new WeakMap()),
    (C = new WeakMap()),
    (y = new WeakMap()),
    (Mf = function () {
      var E;
      for (const g of s(this, w).userContexts) m(this, c, Dd).call(this, g);
      s(this, w).once("disconnected", () => {
        s(this, c, Rs).emit("disconnected", void 0),
          s(this, c, Rs).removeAllListeners();
      }),
        (E = s(this, p)) == null ||
          E.once("close", () => {
            s(this, w).dispose("Browser process exited.", !0),
              this.connection.dispose();
          });
    }),
    (Ff = function () {
      return s(this, w).session.capabilities.browserName;
    }),
    (Af = function () {
      return s(this, w).session.capabilities.browserVersion;
    }),
    (Dd = function (E) {
      const g = Pb.from(this, E, { defaultViewport: s(this, b) });
      return (
        s(this, x).set(E, g),
        g.trustedEmitter.on("targetcreated", (I) => {
          s(this, c, Rs).emit("targetcreated", I);
        }),
        g.trustedEmitter.on("targetchanged", (I) => {
          s(this, c, Rs).emit("targetchanged", I);
        }),
        g.trustedEmitter.on("targetdestroyed", (I) => {
          s(this, c, Rs).emit("targetdestroyed", I);
        }),
        g
      );
    }),
    (() => {
      const E =
        typeof Symbol == "function" && Symbol.metadata
          ? Object.create(n[Symbol.metadata] ?? null)
          : void 0;
      (e = [Cc()]),
        Db(
          a,
          (i = {
            get: zl(
              function () {
                return s(this, o);
              },
              "#trustedEmitter",
              "get"
            ),
            set: zl(
              function (g) {
                f(this, o, g);
              },
              "#trustedEmitter",
              "set"
            ),
          }),
          e,
          {
            kind: "accessor",
            name: "#trustedEmitter",
            static: !1,
            private: !0,
            access: {
              has: (g) => ao(c, g),
              get: (g) => s(g, c, Rs),
              set: (g, I) => {
                f(g, c, I, jf);
              },
            },
            metadata: E,
          },
          t,
          r
        ),
        E &&
          Object.defineProperty(a, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: E,
          });
    })(),
    F(a, "subscribeModules", ["browsingContext", "network", "log", "script"]),
    F(a, "subscribeCdpEvents", [
      "cdp.Debugger.scriptParsed",
      "cdp.CSS.styleSheetAdded",
      "cdp.Runtime.executionContextsCleared",
      "cdp.Tracing.tracingComplete",
      "cdp.Network.requestWillBeSent",
      "cdp.Debugger.scriptParsed",
      "cdp.Page.screencastFrame",
    ]),
    a
  );
})();
export {
  Bb as BidiBrowser,
  Pb as BidiBrowserContext,
  _v as BidiConnection,
  zo as BidiElementHandle,
  sb as BidiFrame,
  wr as BidiFrameRealm,
  mf as BidiHTTPRequest,
  Jv as BidiHTTPResponse,
  yr as BidiJSHandle,
  ab as BidiKeyboard,
  ob as BidiMouse,
  Wo as BidiPage,
  Cf as BidiRealm,
  ub as BidiTouchscreen,
  Sd as BidiWorkerRealm,
  Pf as bidiToPuppeteerCookie,
  _f as cdpSpecificCookiePropertiesFromPuppeteerToBidi,
  $b as connectBidiOverCdp,
  If as convertCookiesExpiryCdpToBiDi,
  wb as convertCookiesPartitionKeyFromPuppeteerToBiDi,
  kf as convertCookiesSameSiteCdpToBiDi,
  ff as requests,
};
//# sourceMappingURL=bidi-ClIoXZGu.js.map

//# debugId=87d93a2f-1d34-5533-b629-b54e56e10bcb
