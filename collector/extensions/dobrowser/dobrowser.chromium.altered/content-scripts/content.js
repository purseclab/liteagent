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
      (e._sentryDebugIds[n] = "b6fef16f-0c79-5249-a47e-456295a72171"));
  } catch (e) {}
})();
var content = (function () {
  "use strict";
  var z = Object.defineProperty;
  var B = (l, i, a) =>
    i in l
      ? z(l, i, { enumerable: !0, configurable: !0, writable: !0, value: a })
      : (l[i] = a);
  var c = (l, i, a) => B(l, typeof i != "symbol" ? i + "" : i, a);
  var R, F;
  function l(t) {
    return t;
  }
  function i(t) {
    return !!t.shadowRoot;
  }
  function a(t, e = !1) {
    const n = [];
    if (
      (t
        .querySelectorAll(
          'iframe[src^="chrome-extension://"], [data-lastpass-root]'
        )
        .forEach((s) => n.push(s)),
      !e)
    )
      return n;
    const r = document.createTreeWalker(
      t instanceof ShadowRoot ? t : t.documentElement,
      NodeFilter.SHOW_ELEMENT,
      {
        acceptNode: (s) =>
          i(s) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP,
      }
    );
    let o;
    for (; (o = r.nextNode()); ) {
      const s = o.shadowRoot;
      s && n.push(...a(s, !0));
    }
    return n;
  }
  function v(t = !1) {
    return a(document, t);
  }
  function O(t) {
    return (
      t.forEach((e) => e.remove()),
      t.map((e) => e.getAttribute("src")).filter(Boolean)
    );
  }
  function T(t = !1) {
    const e = v(t);
    return O(e);
  }
  let u = null;
  const C = 300;
  async function w() {
    return new Promise((t) => {
      chrome.runtime.sendMessage({ action: "getCurrentTabId" }, (e) => {
        t(e.tabId);
      });
    });
  }
  const b = {
    async get() {
      const t = await w();
      return (await chrome.storage.session.get([`cursor-position-${t}`]))[
        `cursor-position-${t}`
      ];
    },
    async set(t, e) {
      const n = await w();
      await chrome.storage.session.set({
        [`cursor-position-${n}`]: { x: t, y: e },
      });
    },
    async clear() {
      const t = await w();
      await chrome.storage.session.remove(`cursor-position-${t}`);
    },
  };
  function g() {
    if (u) return u;
    const t = document.createElement("div");
    (t.style.position = "absolute"),
      (t.style.top = "0"),
      (t.style.left = "0"),
      (t.style.pointerEvents = "none"),
      (t.style.zIndex = "10000000"),
      (t.style.willChange = "transform"),
      (t.style.transform = "translate(0, 0)"),
      (t.style.transition = `transform ${(C / 1e3).toFixed(
        2
      )}s cubic-bezier(0.25, 0.1, 0.25, 1)`);
    const e = t.attachShadow({ mode: "closed" }),
      n = document.createElement("style");
    (n.textContent = `
    .cursor {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background-color: plum;
      border: 2px solid #553355;
      position: relative;
      z-index: 2;
    }
    .name-label {
      position: absolute;
      top: 14px;
      left: 14px;
      white-space: nowrap;
      width: fit-content;
      color: white;
      font-size: 11px;
      font-family: Inter, sans-serif;
      font-weight: bold;
      padding: 2px 6px;
      background: #553355;
      border-radius: 4px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
    }
    .ripple {
      position: absolute;
      top: 2px;
      left: 2px;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background-color: rgba(221, 160, 221, 0.8);
      transform-origin: center;
      z-index: 1;
    }
  `),
      e.appendChild(n);
    const r = document.createElement("div");
    r.classList.add("cursor"), e.appendChild(r);
    const o = document.createElement("div");
    o.classList.add("ripple"), e.appendChild(o);
    const s = document.createElement("div");
    return (
      s.classList.add("name-label"),
      (s.textContent = "Do Browser"),
      e.appendChild(s),
      document.body.appendChild(t),
      (u = { rootElt: t, cursorElt: r, nameLabelElt: s, rippleElt: o }),
      u
    );
  }
  let I = null;
  function A() {
    I && clearTimeout(I),
      (I = window.setTimeout(() => {
        x();
      }, 2e4));
  }
  A();
  async function N(t, e) {
    A();
    const n = g();
    return (
      (n.rootElt.style.transform = `translate(${t}px, ${e}px)`),
      b.set(t, e),
      new Promise((r) => setTimeout(r, C))
    );
  }
  async function M() {
    const t = g(),
      e = t.cursorElt,
      n = t.rippleElt;
    return (
      e &&
        n &&
        ((n.style.transform = "scale(0)"),
        (n.style.opacity = "1"),
        e.animate(
          [
            { transform: "scale(1)" },
            { transform: "scale(0.8)", offset: 0.3 },
            { transform: "scale(1.1)", offset: 0.6 },
            { transform: "scale(1)" },
          ],
          { duration: 300, easing: "ease-in-out" }
        ),
        (n.animate(
          [
            { transform: "scale(0)", opacity: 1 },
            { transform: "scale(4)", opacity: 0 },
          ],
          { duration: 600, easing: "ease-out" }
        ).onfinish = () => {
          (n.style.transform = "scale(0)"), (n.style.opacity = "1");
        })),
      new Promise((r) => setTimeout(r, 600))
    );
  }
  async function L() {
    const t = await b.get();
    t && (await N(t.x, t.y), T());
  }
  async function x() {
    await b.clear(), g().rootElt.remove(), (u = null);
  }
  const P = {
      matches: ["<all_urls>"],
      runAt: "document_end",
      matchAboutBlank: !0,
      allFrames: !1,
      matchOriginAsFallback: !0,
      main: () => {
        setTimeout(function () {
          getComputedStyle(document.documentElement).getPropertyValue(
            "--arc-palette-background"
          ) !== "" && chrome.runtime.sendMessage({ action: "browserIsArc" });
        }, 1e3),
          chrome.runtime.onMessage.addListener((e, n, r) => {
            if (e.action === "simulateClick") {
              const { box: o } = e;
              return o === null
                ? (x(), r({ success: !0 }), !1)
                : ((async () => {
                    try {
                      let s = o.x + o.width / 2,
                        E = o.y + o.height / 2;
                      o.width > 30 && (s = o.x + 30),
                        await N(s, E),
                        await M(),
                        r({ success: !0 });
                    } catch (s) {
                      r({ success: !1, error: String(s) });
                    }
                  })(),
                  !0);
            }
            if (e.action === "getExtensionIframes") {
              const o = v(!0);
              return r({ urls: o }), !1;
            }
            if (e.action === "removeExtensionIframes") {
              const o = T();
              return r({ foundIframes: o.length > 0, urls: o }), !1;
            }
            return !1;
          }),
          L();
        function t() {
          const e = new DOMParser().parseFromString(
            '<button id="openSidePanel" style="display: none;">Click to open side panel</button>',
            "text/html"
          ).body.firstElementChild;
          (e == null ? void 0 : e.tagName) === "BUTTON" &&
            (e.addEventListener("click", function () {
              chrome.runtime.sendMessage({ type: "open_side_panel" }),
                (e.style.display = "none");
            }),
            document.body.append(e));
        }
        t();
      },
    },
    m =
      ((F = (R = globalThis.browser) == null ? void 0 : R.runtime) == null
        ? void 0
        : F.id) == null
        ? globalThis.chrome
        : globalThis.browser;
  function f(t, ...e) {}
  const k = {
      debug: (...t) => f(console.debug, ...t),
      log: (...t) => f(console.log, ...t),
      warn: (...t) => f(console.warn, ...t),
      error: (...t) => f(console.error, ...t),
    },
    U = {
      BASE_URL: "/",
      BROWSER: "chrome",
      CHROME: !0,
      COMMAND: "build",
      DEV: !1,
      EDGE: !1,
      ENTRYPOINT: "content",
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
    p = class p extends Event {
      constructor(e, n) {
        super(p.EVENT_NAME, {}), (this.newUrl = e), (this.oldUrl = n);
      }
    };
  c(p, "EVENT_NAME", _("wxt:locationchange"));
  let y = p;
  function _(t) {
    var n;
    const e = typeof U > "u" ? "build" : "content";
    return `${
      (n = m == null ? void 0 : m.runtime) == null ? void 0 : n.id
    }:${e}:${t}`;
  }
  function V(t) {
    let e, n;
    return {
      run() {
        e == null &&
          ((n = new URL(location.href)),
          (e = t.setInterval(() => {
            let r = new URL(location.href);
            r.href !== n.href && (window.dispatchEvent(new y(r, n)), (n = r));
          }, 1e3)));
      },
    };
  }
  const d = class d {
    constructor(e, n) {
      c(this, "isTopFrame", window.self === window.top);
      c(this, "abortController");
      c(this, "locationWatcher", V(this));
      (this.contentScriptName = e),
        (this.options = n),
        (this.abortController = new AbortController()),
        this.isTopFrame
          ? (this.listenForNewerScripts({ ignoreFirstEvent: !0 }),
            this.stopOldScripts())
          : this.listenForNewerScripts();
    }
    get signal() {
      return this.abortController.signal;
    }
    abort(e) {
      return this.abortController.abort(e);
    }
    get isInvalid() {
      return (
        m.runtime.id == null && this.notifyInvalidated(), this.signal.aborted
      );
    }
    get isValid() {
      return !this.isInvalid;
    }
    onInvalidated(e) {
      return (
        this.signal.addEventListener("abort", e),
        () => this.signal.removeEventListener("abort", e)
      );
    }
    block() {
      return new Promise(() => {});
    }
    setInterval(e, n) {
      const r = setInterval(() => {
        this.isValid && e();
      }, n);
      return this.onInvalidated(() => clearInterval(r)), r;
    }
    setTimeout(e, n) {
      const r = setTimeout(() => {
        this.isValid && e();
      }, n);
      return this.onInvalidated(() => clearTimeout(r)), r;
    }
    requestAnimationFrame(e) {
      const n = requestAnimationFrame((...r) => {
        this.isValid && e(...r);
      });
      return this.onInvalidated(() => cancelAnimationFrame(n)), n;
    }
    requestIdleCallback(e, n) {
      const r = requestIdleCallback((...o) => {
        this.signal.aborted || e(...o);
      }, n);
      return this.onInvalidated(() => cancelIdleCallback(r)), r;
    }
    addEventListener(e, n, r, o) {
      var s;
      n === "wxt:locationchange" && this.isValid && this.locationWatcher.run(),
        (s = e.addEventListener) == null ||
          s.call(e, n.startsWith("wxt:") ? _(n) : n, r, {
            ...o,
            signal: this.signal,
          });
    }
    notifyInvalidated() {
      this.abort("Content script context invalidated"),
        k.debug(
          `Content script "${this.contentScriptName}" context invalidated`
        );
    }
    stopOldScripts() {
      window.postMessage(
        {
          type: d.SCRIPT_STARTED_MESSAGE_TYPE,
          contentScriptName: this.contentScriptName,
        },
        "*"
      );
    }
    listenForNewerScripts(e) {
      let n = !0;
      const r = (o) => {
        var s, E;
        if (
          ((s = o.data) == null ? void 0 : s.type) ===
            d.SCRIPT_STARTED_MESSAGE_TYPE &&
          ((E = o.data) == null ? void 0 : E.contentScriptName) ===
            this.contentScriptName
        ) {
          const $ = n;
          if (((n = !1), $ && e != null && e.ignoreFirstEvent)) return;
          this.notifyInvalidated();
        }
      };
      addEventListener("message", r),
        this.onInvalidated(() => removeEventListener("message", r));
    }
  };
  c(d, "SCRIPT_STARTED_MESSAGE_TYPE", "wxt:content-script-started");
  let S = d;
  function G() {}
  function h(t, ...e) {}
  const D = {
    debug: (...t) => h(console.debug, ...t),
    log: (...t) => h(console.log, ...t),
    warn: (...t) => h(console.warn, ...t),
    error: (...t) => h(console.error, ...t),
  };
  return (async () => {
    try {
      const { main: t, ...e } = P,
        n = new S("content", e);
      return await t(n);
    } catch (t) {
      throw (D.error('The content script "content" crashed on startup!', t), t);
    }
  })();
})();
content;
//# sourceMappingURL=content.js.map

//# debugId=b6fef16f-0c79-5249-a47e-456295a72171
