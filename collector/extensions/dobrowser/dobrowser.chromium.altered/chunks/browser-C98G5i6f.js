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
      (e._sentryDebugIds[n] = "427f06b6-01d8-5001-bf0b-51bf3b32f4b1"));
  } catch (e) {}
})();
import { a7 as e } from "./Providers-BVoxUT8U.js";
var o = function () {
  throw new Error(
    "ws does not work in the browser. Browser clients must use the native WebSocket object"
  );
};
const t = e(o),
  s = Object.freeze(
    Object.defineProperty({ __proto__: null, default: t }, Symbol.toStringTag, {
      value: "Module",
    })
  );
export { t as N, s as b };
//# sourceMappingURL=browser-C98G5i6f.js.map

//# debugId=427f06b6-01d8-5001-bf0b-51bf3b32f4b1
