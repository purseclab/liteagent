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
      (e._sentryDebugIds[n] = "2aa195ba-05d8-5473-964e-393251257db9"));
  } catch (e) {}
})();
var background = (function () {
  "use strict";
  var l, b;
  function p(n) {
    return n == null || typeof n == "function" ? { main: n } : n;
  }
  const w = p(() => {
    let n = !1,
      o = null,
      d = [];
    function m(e) {
      o ? o.postMessage(e) : d.push(e);
    }
    chrome.runtime.onConnect.addListener((e) => {
      if (((o = e), e.name === "sidebar")) {
        for (const t of d) m(t);
        (d = []),
          (n = !0),
          e.onDisconnect.addListener(async () => {
            (o = null), (n = !1);
            const t = await chrome.tabs.query({});
            for (const i of t)
              try {
                try {
                  await chrome.debugger.detach({ tabId: i.id });
                } catch {}
                await chrome.tabs.sendMessage(i.id, {
                  action: "simulateClick",
                  box: null,
                });
              } catch (r) {
                console.error("Error sending simulateClick:", r);
              }
          });
      }
    }),
      chrome.runtime.onMessage.addListener((e, t, i) => {
        var r, s;
        return (
          e.action === "getCurrentTabId"
            ? i({ tabId: (r = t.tab) == null ? void 0 : r.id })
            : e.type === "open_side_panel" &&
              chrome.sidePanel.open({
                tabId: (s = t.tab) == null ? void 0 : s.id,
              }),
          !0
        );
      }),
      chrome.commands.onCommand.addListener(function (e, t) {
        e === "toggle-sidebar" &&
          (n
            ? o == null || o.postMessage({ action: "close" })
            : chrome.sidePanel.open({ tabId: t.id }));
      }),
      chrome.action.onClicked.addListener(async (e) => {
        await chrome.sidePanel.open({ tabId: e.id });
      });
    let u;
    chrome.omnibox.onInputStarted.addListener(async () => {
      var t, i, r, s, h, f, g;
      const e = await chrome.tabs.query({ active: !0, currentWindow: !0 });
      (u = (t = e[0]) == null ? void 0 : t.id),
        (((r = (i = e[0]) == null ? void 0 : i.url) != null &&
          r.startsWith("chrome")) ||
          ((h = (s = e[0]) == null ? void 0 : s.url) != null &&
            h.includes("chromewebstore.google.com")) ||
          ((g = (f = e[0]) == null ? void 0 : f.url) != null &&
            g.startsWith("edge://"))) &&
          (await chrome.tabs.update(u, { url: "about:blank" }));
    }),
      chrome.omnibox.onInputEntered.addListener((e) => {
        chrome.sidePanel.open({ tabId: u }), m({ action: "request", msg: e });
      });
  });
  function I() {}
  ((b = (l = globalThis.browser) == null ? void 0 : l.runtime) == null
    ? void 0
    : b.id) == null
    ? globalThis.chrome
    : globalThis.browser;
  function a(n, ...o) {}
  const y = {
    debug: (...n) => a(console.debug, ...n),
    log: (...n) => a(console.log, ...n),
    warn: (...n) => a(console.warn, ...n),
    error: (...n) => a(console.error, ...n),
  };
  let c;
  try {
    (c = w.main()),
      c instanceof Promise &&
        console.warn(
          "The background's main() function return a promise, but it must be synchronous"
        );
  } catch (n) {
    throw (y.error("The background crashed on startup!"), n);
  }
  return c;
})();
background;
//# sourceMappingURL=background.js.map

//# debugId=2aa195ba-05d8-5473-964e-393251257db9
