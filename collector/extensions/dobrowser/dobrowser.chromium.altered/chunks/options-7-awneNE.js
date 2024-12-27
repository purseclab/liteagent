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
      (e._sentryDebugIds[n] = "bb521350-8af0-5d09-bab0-90e6bd3df6ef"));
  } catch (e) {}
})();
import {
  o as C,
  r as a,
  v as l,
  S as E,
  y as d,
  d as z,
  a as N,
  u as w,
  e as R,
  t as H,
  c as M,
  j as s,
  P as b,
  R as P,
  p as S,
  b as W,
  f as h,
  g as o,
  h as k,
} from "./Providers-BVoxUT8U.js";
const q = ["1", "2", "3", "4"],
  O = ["none", "initial"],
  D = ["left", "center", "right"],
  I = {
    ...C,
    size: {
      type: "enum",
      className: "rt-r-size",
      values: q,
      default: "4",
      responsive: !0,
    },
    display: {
      type: "enum",
      className: "rt-r-display",
      values: O,
      parseValue: L,
      responsive: !0,
    },
    align: {
      type: "enum",
      className: "rt-r-ai",
      values: D,
      parseValue: V,
      responsive: !0,
    },
  };
function L(e) {
  return e === "initial" ? "flex" : e;
}
function V(e) {
  return e === "left" ? "start" : e === "right" ? "end" : e;
}
const m = a.forwardRef(
  (
    {
      width: e,
      minWidth: t,
      maxWidth: n,
      height: i,
      minHeight: r,
      maxHeight: p,
      ...u
    },
    g
  ) => {
    const { asChild: c, children: x, className: f, ...y } = l(u, I, w, N),
      { className: v, style: j } = l(
        {
          width: e,
          minWidth: t,
          maxWidth: n,
          height: i,
          minHeight: r,
          maxHeight: p,
        },
        H,
        R
      );
    return a.createElement(
      c ? E : "div",
      { ...y, ref: g, className: d("rt-Container", f) },
      z({ asChild: c, children: x }, ($) =>
        a.createElement(
          "div",
          { className: d("rt-ContainerInner", v), style: j },
          $
        )
      )
    );
  }
);
m.displayName = "Container";
function A() {
  const [e, t] = P.useState({ message: "", type: null });
  function n() {
    navigator.mediaDevices
      .getUserMedia({ audio: !0 })
      .then(function (i) {
        t({ message: "Microphone permission granted!", type: "success" }),
          i.getTracks().forEach((r) => r.stop());
      })
      .catch(function (i) {
        t({ message: `Error: ${i.message}`, type: "error" });
      });
  }
  return s.jsx(S, {
    style: { minHeight: "100vh" },
    p: "6",
    children: s.jsx(m, {
      size: "1",
      children: s.jsx(W, {
        size: "2",
        children: s.jsxs(h, {
          direction: "column",
          gap: "5",
          children: [
            s.jsx(o, {
              size: "8",
              weight: "bold",
              as: "div",
              children: "Extension Options",
            }),
            s.jsx(o, {
              as: "p",
              size: "3",
              color: "gray",
              children:
                "Click the button below to request microphone permissions:",
            }),
            s.jsxs(h, {
              direction: "column",
              gap: "3",
              children: [
                s.jsx(k, {
                  size: "3",
                  variant: "soft",
                  onClick: n,
                  children: "Request Microphone Permission",
                }),
                e.message &&
                  s.jsx(o, {
                    size: "2",
                    color: e.type === "success" ? "green" : "red",
                    weight: "medium",
                    children: e.message,
                  }),
              ],
            }),
          ],
        }),
      }),
    }),
  });
}
document.addEventListener("DOMContentLoaded", function () {
  const e = document.getElementById("root");
  e && M(e).render(s.jsx(b, { children: s.jsx(A, {}) }));
});
//# sourceMappingURL=options-7-awneNE.js.map

//# debugId=bb521350-8af0-5d09-bab0-90e6bd3df6ef
