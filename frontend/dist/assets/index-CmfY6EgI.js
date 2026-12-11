var Dg = Object.defineProperty;
var Rg = (s, e, n) =>
  e in s
    ? Dg(s, e, { enumerable: !0, configurable: !0, writable: !0, value: n })
    : (s[e] = n);
var oe = (s, e, n) => Rg(s, typeof e != "symbol" ? e + "" : e, n);
(function () {
  const e = document.createElement("link").relList;
  if (e && e.supports && e.supports("modulepreload")) return;
  for (const o of document.querySelectorAll('link[rel="modulepreload"]')) r(o);
  new MutationObserver((o) => {
    for (const a of o)
      if (a.type === "childList")
        for (const c of a.addedNodes)
          c.tagName === "LINK" && c.rel === "modulepreload" && r(c);
  }).observe(document, { childList: !0, subtree: !0 });
  function n(o) {
    const a = {};
    return (
      o.integrity && (a.integrity = o.integrity),
      o.referrerPolicy && (a.referrerPolicy = o.referrerPolicy),
      o.crossOrigin === "use-credentials"
        ? (a.credentials = "include")
        : o.crossOrigin === "anonymous"
          ? (a.credentials = "omit")
          : (a.credentials = "same-origin"),
      a
    );
  }
  function r(o) {
    if (o.ep) return;
    o.ep = !0;
    const a = n(o);
    fetch(o.href, a);
  }
})();
function Lg(s) {
  return s && s.__esModule && Object.prototype.hasOwnProperty.call(s, "default")
    ? s.default
    : s;
}
var Ba = { exports: {} },
  Fs = {},
  Ha = { exports: {} },
  ye = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var gh;
function Ig() {
  if (gh) return ye;
  gh = 1;
  var s = Symbol.for("react.element"),
    e = Symbol.for("react.portal"),
    n = Symbol.for("react.fragment"),
    r = Symbol.for("react.strict_mode"),
    o = Symbol.for("react.profiler"),
    a = Symbol.for("react.provider"),
    c = Symbol.for("react.context"),
    d = Symbol.for("react.forward_ref"),
    h = Symbol.for("react.suspense"),
    m = Symbol.for("react.memo"),
    y = Symbol.for("react.lazy"),
    x = Symbol.iterator;
  function _(E) {
    return E === null || typeof E != "object"
      ? null
      : ((E = (x && E[x]) || E["@@iterator"]),
        typeof E == "function" ? E : null);
  }
  var k = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    S = Object.assign,
    b = {};
  function j(E, L, re) {
    ((this.props = E),
      (this.context = L),
      (this.refs = b),
      (this.updater = re || k));
  }
  ((j.prototype.isReactComponent = {}),
    (j.prototype.setState = function (E, L) {
      if (typeof E != "object" && typeof E != "function" && E != null)
        throw Error(
          "setState(...): takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, E, L, "setState");
    }),
    (j.prototype.forceUpdate = function (E) {
      this.updater.enqueueForceUpdate(this, E, "forceUpdate");
    }));
  function T() {}
  T.prototype = j.prototype;
  function I(E, L, re) {
    ((this.props = E),
      (this.context = L),
      (this.refs = b),
      (this.updater = re || k));
  }
  var A = (I.prototype = new T());
  ((A.constructor = I), S(A, j.prototype), (A.isPureReactComponent = !0));
  var W = Array.isArray,
    z = Object.prototype.hasOwnProperty,
    U = { current: null },
    R = { key: !0, ref: !0, __self: !0, __source: !0 };
  function F(E, L, re) {
    var Q,
      de = {},
      he = null,
      be = null;
    if (L != null)
      for (Q in (L.ref !== void 0 && (be = L.ref),
      L.key !== void 0 && (he = "" + L.key),
      L))
        z.call(L, Q) && !R.hasOwnProperty(Q) && (de[Q] = L[Q]);
    var xe = arguments.length - 2;
    if (xe === 1) de.children = re;
    else if (1 < xe) {
      for (var je = Array(xe), Je = 0; Je < xe; Je++)
        je[Je] = arguments[Je + 2];
      de.children = je;
    }
    if (E && E.defaultProps)
      for (Q in ((xe = E.defaultProps), xe))
        de[Q] === void 0 && (de[Q] = xe[Q]);
    return {
      $$typeof: s,
      type: E,
      key: he,
      ref: be,
      props: de,
      _owner: U.current,
    };
  }
  function te(E, L) {
    return {
      $$typeof: s,
      type: E.type,
      key: L,
      ref: E.ref,
      props: E.props,
      _owner: E._owner,
    };
  }
  function le(E) {
    return typeof E == "object" && E !== null && E.$$typeof === s;
  }
  function ie(E) {
    var L = { "=": "=0", ":": "=2" };
    return (
      "$" +
      E.replace(/[=:]/g, function (re) {
        return L[re];
      })
    );
  }
  var ue = /\/+/g;
  function _e(E, L) {
    return typeof E == "object" && E !== null && E.key != null
      ? ie("" + E.key)
      : L.toString(36);
  }
  function we(E, L, re, Q, de) {
    var he = typeof E;
    (he === "undefined" || he === "boolean") && (E = null);
    var be = !1;
    if (E === null) be = !0;
    else
      switch (he) {
        case "string":
        case "number":
          be = !0;
          break;
        case "object":
          switch (E.$$typeof) {
            case s:
            case e:
              be = !0;
          }
      }
    if (be)
      return (
        (be = E),
        (de = de(be)),
        (E = Q === "" ? "." + _e(be, 0) : Q),
        W(de)
          ? ((re = ""),
            E != null && (re = E.replace(ue, "$&/") + "/"),
            we(de, L, re, "", function (Je) {
              return Je;
            }))
          : de != null &&
            (le(de) &&
              (de = te(
                de,
                re +
                  (!de.key || (be && be.key === de.key)
                    ? ""
                    : ("" + de.key).replace(ue, "$&/") + "/") +
                  E,
              )),
            L.push(de)),
        1
      );
    if (((be = 0), (Q = Q === "" ? "." : Q + ":"), W(E)))
      for (var xe = 0; xe < E.length; xe++) {
        he = E[xe];
        var je = Q + _e(he, xe);
        be += we(he, L, re, je, de);
      }
    else if (((je = _(E)), typeof je == "function"))
      for (E = je.call(E), xe = 0; !(he = E.next()).done; )
        ((he = he.value),
          (je = Q + _e(he, xe++)),
          (be += we(he, L, re, je, de)));
    else if (he === "object")
      throw (
        (L = String(E)),
        Error(
          "Objects are not valid as a React child (found: " +
            (L === "[object Object]"
              ? "object with keys {" + Object.keys(E).join(", ") + "}"
              : L) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    return be;
  }
  function pe(E, L, re) {
    if (E == null) return E;
    var Q = [],
      de = 0;
    return (
      we(E, Q, "", "", function (he) {
        return L.call(re, he, de++);
      }),
      Q
    );
  }
  function ge(E) {
    if (E._status === -1) {
      var L = E._result;
      ((L = L()),
        L.then(
          function (re) {
            (E._status === 0 || E._status === -1) &&
              ((E._status = 1), (E._result = re));
          },
          function (re) {
            (E._status === 0 || E._status === -1) &&
              ((E._status = 2), (E._result = re));
          },
        ),
        E._status === -1 && ((E._status = 0), (E._result = L)));
    }
    if (E._status === 1) return E._result.default;
    throw E._result;
  }
  var me = { current: null },
    Y = { transition: null },
    ee = {
      ReactCurrentDispatcher: me,
      ReactCurrentBatchConfig: Y,
      ReactCurrentOwner: U,
    };
  function K() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return (
    (ye.Children = {
      map: pe,
      forEach: function (E, L, re) {
        pe(
          E,
          function () {
            L.apply(this, arguments);
          },
          re,
        );
      },
      count: function (E) {
        var L = 0;
        return (
          pe(E, function () {
            L++;
          }),
          L
        );
      },
      toArray: function (E) {
        return (
          pe(E, function (L) {
            return L;
          }) || []
        );
      },
      only: function (E) {
        if (!le(E))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return E;
      },
    }),
    (ye.Component = j),
    (ye.Fragment = n),
    (ye.Profiler = o),
    (ye.PureComponent = I),
    (ye.StrictMode = r),
    (ye.Suspense = h),
    (ye.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ee),
    (ye.act = K),
    (ye.cloneElement = function (E, L, re) {
      if (E == null)
        throw Error(
          "React.cloneElement(...): The argument must be a React element, but you passed " +
            E +
            ".",
        );
      var Q = S({}, E.props),
        de = E.key,
        he = E.ref,
        be = E._owner;
      if (L != null) {
        if (
          (L.ref !== void 0 && ((he = L.ref), (be = U.current)),
          L.key !== void 0 && (de = "" + L.key),
          E.type && E.type.defaultProps)
        )
          var xe = E.type.defaultProps;
        for (je in L)
          z.call(L, je) &&
            !R.hasOwnProperty(je) &&
            (Q[je] = L[je] === void 0 && xe !== void 0 ? xe[je] : L[je]);
      }
      var je = arguments.length - 2;
      if (je === 1) Q.children = re;
      else if (1 < je) {
        xe = Array(je);
        for (var Je = 0; Je < je; Je++) xe[Je] = arguments[Je + 2];
        Q.children = xe;
      }
      return {
        $$typeof: s,
        type: E.type,
        key: de,
        ref: he,
        props: Q,
        _owner: be,
      };
    }),
    (ye.createContext = function (E) {
      return (
        (E = {
          $$typeof: c,
          _currentValue: E,
          _currentValue2: E,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
          _defaultValue: null,
          _globalName: null,
        }),
        (E.Provider = { $$typeof: a, _context: E }),
        (E.Consumer = E)
      );
    }),
    (ye.createElement = F),
    (ye.createFactory = function (E) {
      var L = F.bind(null, E);
      return ((L.type = E), L);
    }),
    (ye.createRef = function () {
      return { current: null };
    }),
    (ye.forwardRef = function (E) {
      return { $$typeof: d, render: E };
    }),
    (ye.isValidElement = le),
    (ye.lazy = function (E) {
      return { $$typeof: y, _payload: { _status: -1, _result: E }, _init: ge };
    }),
    (ye.memo = function (E, L) {
      return { $$typeof: m, type: E, compare: L === void 0 ? null : L };
    }),
    (ye.startTransition = function (E) {
      var L = Y.transition;
      Y.transition = {};
      try {
        E();
      } finally {
        Y.transition = L;
      }
    }),
    (ye.unstable_act = K),
    (ye.useCallback = function (E, L) {
      return me.current.useCallback(E, L);
    }),
    (ye.useContext = function (E) {
      return me.current.useContext(E);
    }),
    (ye.useDebugValue = function () {}),
    (ye.useDeferredValue = function (E) {
      return me.current.useDeferredValue(E);
    }),
    (ye.useEffect = function (E, L) {
      return me.current.useEffect(E, L);
    }),
    (ye.useId = function () {
      return me.current.useId();
    }),
    (ye.useImperativeHandle = function (E, L, re) {
      return me.current.useImperativeHandle(E, L, re);
    }),
    (ye.useInsertionEffect = function (E, L) {
      return me.current.useInsertionEffect(E, L);
    }),
    (ye.useLayoutEffect = function (E, L) {
      return me.current.useLayoutEffect(E, L);
    }),
    (ye.useMemo = function (E, L) {
      return me.current.useMemo(E, L);
    }),
    (ye.useReducer = function (E, L, re) {
      return me.current.useReducer(E, L, re);
    }),
    (ye.useRef = function (E) {
      return me.current.useRef(E);
    }),
    (ye.useState = function (E) {
      return me.current.useState(E);
    }),
    (ye.useSyncExternalStore = function (E, L, re) {
      return me.current.useSyncExternalStore(E, L, re);
    }),
    (ye.useTransition = function () {
      return me.current.useTransition();
    }),
    (ye.version = "18.3.1"),
    ye
  );
}
var yh;
function gc() {
  return (yh || ((yh = 1), (Ha.exports = Ig())), Ha.exports);
}
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var vh;
function Ag() {
  if (vh) return Fs;
  vh = 1;
  var s = gc(),
    e = Symbol.for("react.element"),
    n = Symbol.for("react.fragment"),
    r = Object.prototype.hasOwnProperty,
    o = s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
    a = { key: !0, ref: !0, __self: !0, __source: !0 };
  function c(d, h, m) {
    var y,
      x = {},
      _ = null,
      k = null;
    (m !== void 0 && (_ = "" + m),
      h.key !== void 0 && (_ = "" + h.key),
      h.ref !== void 0 && (k = h.ref));
    for (y in h) r.call(h, y) && !a.hasOwnProperty(y) && (x[y] = h[y]);
    if (d && d.defaultProps)
      for (y in ((h = d.defaultProps), h)) x[y] === void 0 && (x[y] = h[y]);
    return {
      $$typeof: e,
      type: d,
      key: _,
      ref: k,
      props: x,
      _owner: o.current,
    };
  }
  return ((Fs.Fragment = n), (Fs.jsx = c), (Fs.jsxs = c), Fs);
}
var xh;
function zg() {
  return (xh || ((xh = 1), (Ba.exports = Ag())), Ba.exports);
}
var p = zg(),
  q = gc();
const Vf = Lg(q);
var xo = {},
  Wa = { exports: {} },
  xt = {},
  Va = { exports: {} },
  Ua = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var _h;
function Fg() {
  return (
    _h ||
      ((_h = 1),
      (function (s) {
        function e(Y, ee) {
          var K = Y.length;
          Y.push(ee);
          e: for (; 0 < K; ) {
            var E = (K - 1) >>> 1,
              L = Y[E];
            if (0 < o(L, ee)) ((Y[E] = ee), (Y[K] = L), (K = E));
            else break e;
          }
        }
        function n(Y) {
          return Y.length === 0 ? null : Y[0];
        }
        function r(Y) {
          if (Y.length === 0) return null;
          var ee = Y[0],
            K = Y.pop();
          if (K !== ee) {
            Y[0] = K;
            e: for (var E = 0, L = Y.length, re = L >>> 1; E < re; ) {
              var Q = 2 * (E + 1) - 1,
                de = Y[Q],
                he = Q + 1,
                be = Y[he];
              if (0 > o(de, K))
                he < L && 0 > o(be, de)
                  ? ((Y[E] = be), (Y[he] = K), (E = he))
                  : ((Y[E] = de), (Y[Q] = K), (E = Q));
              else if (he < L && 0 > o(be, K))
                ((Y[E] = be), (Y[he] = K), (E = he));
              else break e;
            }
          }
          return ee;
        }
        function o(Y, ee) {
          var K = Y.sortIndex - ee.sortIndex;
          return K !== 0 ? K : Y.id - ee.id;
        }
        if (
          typeof performance == "object" &&
          typeof performance.now == "function"
        ) {
          var a = performance;
          s.unstable_now = function () {
            return a.now();
          };
        } else {
          var c = Date,
            d = c.now();
          s.unstable_now = function () {
            return c.now() - d;
          };
        }
        var h = [],
          m = [],
          y = 1,
          x = null,
          _ = 3,
          k = !1,
          S = !1,
          b = !1,
          j = typeof setTimeout == "function" ? setTimeout : null,
          T = typeof clearTimeout == "function" ? clearTimeout : null,
          I = typeof setImmediate < "u" ? setImmediate : null;
        typeof navigator < "u" &&
          navigator.scheduling !== void 0 &&
          navigator.scheduling.isInputPending !== void 0 &&
          navigator.scheduling.isInputPending.bind(navigator.scheduling);
        function A(Y) {
          for (var ee = n(m); ee !== null; ) {
            if (ee.callback === null) r(m);
            else if (ee.startTime <= Y)
              (r(m), (ee.sortIndex = ee.expirationTime), e(h, ee));
            else break;
            ee = n(m);
          }
        }
        function W(Y) {
          if (((b = !1), A(Y), !S))
            if (n(h) !== null) ((S = !0), ge(z));
            else {
              var ee = n(m);
              ee !== null && me(W, ee.startTime - Y);
            }
        }
        function z(Y, ee) {
          ((S = !1), b && ((b = !1), T(F), (F = -1)), (k = !0));
          var K = _;
          try {
            for (
              A(ee), x = n(h);
              x !== null && (!(x.expirationTime > ee) || (Y && !ie()));
            ) {
              var E = x.callback;
              if (typeof E == "function") {
                ((x.callback = null), (_ = x.priorityLevel));
                var L = E(x.expirationTime <= ee);
                ((ee = s.unstable_now()),
                  typeof L == "function"
                    ? (x.callback = L)
                    : x === n(h) && r(h),
                  A(ee));
              } else r(h);
              x = n(h);
            }
            if (x !== null) var re = !0;
            else {
              var Q = n(m);
              (Q !== null && me(W, Q.startTime - ee), (re = !1));
            }
            return re;
          } finally {
            ((x = null), (_ = K), (k = !1));
          }
        }
        var U = !1,
          R = null,
          F = -1,
          te = 5,
          le = -1;
        function ie() {
          return !(s.unstable_now() - le < te);
        }
        function ue() {
          if (R !== null) {
            var Y = s.unstable_now();
            le = Y;
            var ee = !0;
            try {
              ee = R(!0, Y);
            } finally {
              ee ? _e() : ((U = !1), (R = null));
            }
          } else U = !1;
        }
        var _e;
        if (typeof I == "function")
          _e = function () {
            I(ue);
          };
        else if (typeof MessageChannel < "u") {
          var we = new MessageChannel(),
            pe = we.port2;
          ((we.port1.onmessage = ue),
            (_e = function () {
              pe.postMessage(null);
            }));
        } else
          _e = function () {
            j(ue, 0);
          };
        function ge(Y) {
          ((R = Y), U || ((U = !0), _e()));
        }
        function me(Y, ee) {
          F = j(function () {
            Y(s.unstable_now());
          }, ee);
        }
        ((s.unstable_IdlePriority = 5),
          (s.unstable_ImmediatePriority = 1),
          (s.unstable_LowPriority = 4),
          (s.unstable_NormalPriority = 3),
          (s.unstable_Profiling = null),
          (s.unstable_UserBlockingPriority = 2),
          (s.unstable_cancelCallback = function (Y) {
            Y.callback = null;
          }),
          (s.unstable_continueExecution = function () {
            S || k || ((S = !0), ge(z));
          }),
          (s.unstable_forceFrameRate = function (Y) {
            0 > Y || 125 < Y
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (te = 0 < Y ? Math.floor(1e3 / Y) : 5);
          }),
          (s.unstable_getCurrentPriorityLevel = function () {
            return _;
          }),
          (s.unstable_getFirstCallbackNode = function () {
            return n(h);
          }),
          (s.unstable_next = function (Y) {
            switch (_) {
              case 1:
              case 2:
              case 3:
                var ee = 3;
                break;
              default:
                ee = _;
            }
            var K = _;
            _ = ee;
            try {
              return Y();
            } finally {
              _ = K;
            }
          }),
          (s.unstable_pauseExecution = function () {}),
          (s.unstable_requestPaint = function () {}),
          (s.unstable_runWithPriority = function (Y, ee) {
            switch (Y) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                Y = 3;
            }
            var K = _;
            _ = Y;
            try {
              return ee();
            } finally {
              _ = K;
            }
          }),
          (s.unstable_scheduleCallback = function (Y, ee, K) {
            var E = s.unstable_now();
            switch (
              (typeof K == "object" && K !== null
                ? ((K = K.delay),
                  (K = typeof K == "number" && 0 < K ? E + K : E))
                : (K = E),
              Y)
            ) {
              case 1:
                var L = -1;
                break;
              case 2:
                L = 250;
                break;
              case 5:
                L = 1073741823;
                break;
              case 4:
                L = 1e4;
                break;
              default:
                L = 5e3;
            }
            return (
              (L = K + L),
              (Y = {
                id: y++,
                callback: ee,
                priorityLevel: Y,
                startTime: K,
                expirationTime: L,
                sortIndex: -1,
              }),
              K > E
                ? ((Y.sortIndex = K),
                  e(m, Y),
                  n(h) === null &&
                    Y === n(m) &&
                    (b ? (T(F), (F = -1)) : (b = !0), me(W, K - E)))
                : ((Y.sortIndex = L), e(h, Y), S || k || ((S = !0), ge(z))),
              Y
            );
          }),
          (s.unstable_shouldYield = ie),
          (s.unstable_wrapCallback = function (Y) {
            var ee = _;
            return function () {
              var K = _;
              _ = ee;
              try {
                return Y.apply(this, arguments);
              } finally {
                _ = K;
              }
            };
          }));
      })(Ua)),
    Ua
  );
}
var kh;
function Bg() {
  return (kh || ((kh = 1), (Va.exports = Fg())), Va.exports);
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Sh;
function Hg() {
  if (Sh) return xt;
  Sh = 1;
  var s = gc(),
    e = Bg();
  function n(t) {
    for (
      var i = "https://reactjs.org/docs/error-decoder.html?invariant=" + t,
        l = 1;
      l < arguments.length;
      l++
    )
      i += "&args[]=" + encodeURIComponent(arguments[l]);
    return (
      "Minified React error #" +
      t +
      "; visit " +
      i +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  var r = new Set(),
    o = {};
  function a(t, i) {
    (c(t, i), c(t + "Capture", i));
  }
  function c(t, i) {
    for (o[t] = i, t = 0; t < i.length; t++) r.add(i[t]);
  }
  var d = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    h = Object.prototype.hasOwnProperty,
    m =
      /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
    y = {},
    x = {};
  function _(t) {
    return h.call(x, t)
      ? !0
      : h.call(y, t)
        ? !1
        : m.test(t)
          ? (x[t] = !0)
          : ((y[t] = !0), !1);
  }
  function k(t, i, l, u) {
    if (l !== null && l.type === 0) return !1;
    switch (typeof i) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return u
          ? !1
          : l !== null
            ? !l.acceptsBooleans
            : ((t = t.toLowerCase().slice(0, 5)),
              t !== "data-" && t !== "aria-");
      default:
        return !1;
    }
  }
  function S(t, i, l, u) {
    if (i === null || typeof i > "u" || k(t, i, l, u)) return !0;
    if (u) return !1;
    if (l !== null)
      switch (l.type) {
        case 3:
          return !i;
        case 4:
          return i === !1;
        case 5:
          return isNaN(i);
        case 6:
          return isNaN(i) || 1 > i;
      }
    return !1;
  }
  function b(t, i, l, u, f, g, v) {
    ((this.acceptsBooleans = i === 2 || i === 3 || i === 4),
      (this.attributeName = u),
      (this.attributeNamespace = f),
      (this.mustUseProperty = l),
      (this.propertyName = t),
      (this.type = i),
      (this.sanitizeURL = g),
      (this.removeEmptyString = v));
  }
  var j = {};
  ("children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
    .split(" ")
    .forEach(function (t) {
      j[t] = new b(t, 0, !1, t, null, !1, !1);
    }),
    [
      ["acceptCharset", "accept-charset"],
      ["className", "class"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
    ].forEach(function (t) {
      var i = t[0];
      j[i] = new b(i, 1, !1, t[1], null, !1, !1);
    }),
    ["contentEditable", "draggable", "spellCheck", "value"].forEach(
      function (t) {
        j[t] = new b(t, 2, !1, t.toLowerCase(), null, !1, !1);
      },
    ),
    [
      "autoReverse",
      "externalResourcesRequired",
      "focusable",
      "preserveAlpha",
    ].forEach(function (t) {
      j[t] = new b(t, 2, !1, t, null, !1, !1);
    }),
    "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
      .split(" ")
      .forEach(function (t) {
        j[t] = new b(t, 3, !1, t.toLowerCase(), null, !1, !1);
      }),
    ["checked", "multiple", "muted", "selected"].forEach(function (t) {
      j[t] = new b(t, 3, !0, t, null, !1, !1);
    }),
    ["capture", "download"].forEach(function (t) {
      j[t] = new b(t, 4, !1, t, null, !1, !1);
    }),
    ["cols", "rows", "size", "span"].forEach(function (t) {
      j[t] = new b(t, 6, !1, t, null, !1, !1);
    }),
    ["rowSpan", "start"].forEach(function (t) {
      j[t] = new b(t, 5, !1, t.toLowerCase(), null, !1, !1);
    }));
  var T = /[\-:]([a-z])/g;
  function I(t) {
    return t[1].toUpperCase();
  }
  ("accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
    .split(" ")
    .forEach(function (t) {
      var i = t.replace(T, I);
      j[i] = new b(i, 1, !1, t, null, !1, !1);
    }),
    "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
      .split(" ")
      .forEach(function (t) {
        var i = t.replace(T, I);
        j[i] = new b(i, 1, !1, t, "http://www.w3.org/1999/xlink", !1, !1);
      }),
    ["xml:base", "xml:lang", "xml:space"].forEach(function (t) {
      var i = t.replace(T, I);
      j[i] = new b(i, 1, !1, t, "http://www.w3.org/XML/1998/namespace", !1, !1);
    }),
    ["tabIndex", "crossOrigin"].forEach(function (t) {
      j[t] = new b(t, 1, !1, t.toLowerCase(), null, !1, !1);
    }),
    (j.xlinkHref = new b(
      "xlinkHref",
      1,
      !1,
      "xlink:href",
      "http://www.w3.org/1999/xlink",
      !0,
      !1,
    )),
    ["src", "href", "action", "formAction"].forEach(function (t) {
      j[t] = new b(t, 1, !1, t.toLowerCase(), null, !0, !0);
    }));
  function A(t, i, l, u) {
    var f = j.hasOwnProperty(i) ? j[i] : null;
    (f !== null
      ? f.type !== 0
      : u ||
        !(2 < i.length) ||
        (i[0] !== "o" && i[0] !== "O") ||
        (i[1] !== "n" && i[1] !== "N")) &&
      (S(i, l, f, u) && (l = null),
      u || f === null
        ? _(i) &&
          (l === null ? t.removeAttribute(i) : t.setAttribute(i, "" + l))
        : f.mustUseProperty
          ? (t[f.propertyName] = l === null ? (f.type === 3 ? !1 : "") : l)
          : ((i = f.attributeName),
            (u = f.attributeNamespace),
            l === null
              ? t.removeAttribute(i)
              : ((f = f.type),
                (l = f === 3 || (f === 4 && l === !0) ? "" : "" + l),
                u ? t.setAttributeNS(u, i, l) : t.setAttribute(i, l))));
  }
  var W = s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
    z = Symbol.for("react.element"),
    U = Symbol.for("react.portal"),
    R = Symbol.for("react.fragment"),
    F = Symbol.for("react.strict_mode"),
    te = Symbol.for("react.profiler"),
    le = Symbol.for("react.provider"),
    ie = Symbol.for("react.context"),
    ue = Symbol.for("react.forward_ref"),
    _e = Symbol.for("react.suspense"),
    we = Symbol.for("react.suspense_list"),
    pe = Symbol.for("react.memo"),
    ge = Symbol.for("react.lazy"),
    me = Symbol.for("react.offscreen"),
    Y = Symbol.iterator;
  function ee(t) {
    return t === null || typeof t != "object"
      ? null
      : ((t = (Y && t[Y]) || t["@@iterator"]),
        typeof t == "function" ? t : null);
  }
  var K = Object.assign,
    E;
  function L(t) {
    if (E === void 0)
      try {
        throw Error();
      } catch (l) {
        var i = l.stack.trim().match(/\n( *(at )?)/);
        E = (i && i[1]) || "";
      }
    return (
      `
` +
      E +
      t
    );
  }
  var re = !1;
  function Q(t, i) {
    if (!t || re) return "";
    re = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (i)
        if (
          ((i = function () {
            throw Error();
          }),
          Object.defineProperty(i.prototype, "props", {
            set: function () {
              throw Error();
            },
          }),
          typeof Reflect == "object" && Reflect.construct)
        ) {
          try {
            Reflect.construct(i, []);
          } catch (D) {
            var u = D;
          }
          Reflect.construct(t, [], i);
        } else {
          try {
            i.call();
          } catch (D) {
            u = D;
          }
          t.call(i.prototype);
        }
      else {
        try {
          throw Error();
        } catch (D) {
          u = D;
        }
        t();
      }
    } catch (D) {
      if (D && u && typeof D.stack == "string") {
        for (
          var f = D.stack.split(`
`),
            g = u.stack.split(`
`),
            v = f.length - 1,
            w = g.length - 1;
          1 <= v && 0 <= w && f[v] !== g[w];
        )
          w--;
        for (; 1 <= v && 0 <= w; v--, w--)
          if (f[v] !== g[w]) {
            if (v !== 1 || w !== 1)
              do
                if ((v--, w--, 0 > w || f[v] !== g[w])) {
                  var N =
                    `
` + f[v].replace(" at new ", " at ");
                  return (
                    t.displayName &&
                      N.includes("<anonymous>") &&
                      (N = N.replace("<anonymous>", t.displayName)),
                    N
                  );
                }
              while (1 <= v && 0 <= w);
            break;
          }
      }
    } finally {
      ((re = !1), (Error.prepareStackTrace = l));
    }
    return (t = t ? t.displayName || t.name : "") ? L(t) : "";
  }
  function de(t) {
    switch (t.tag) {
      case 5:
        return L(t.type);
      case 16:
        return L("Lazy");
      case 13:
        return L("Suspense");
      case 19:
        return L("SuspenseList");
      case 0:
      case 2:
      case 15:
        return ((t = Q(t.type, !1)), t);
      case 11:
        return ((t = Q(t.type.render, !1)), t);
      case 1:
        return ((t = Q(t.type, !0)), t);
      default:
        return "";
    }
  }
  function he(t) {
    if (t == null) return null;
    if (typeof t == "function") return t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case R:
        return "Fragment";
      case U:
        return "Portal";
      case te:
        return "Profiler";
      case F:
        return "StrictMode";
      case _e:
        return "Suspense";
      case we:
        return "SuspenseList";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case ie:
          return (t.displayName || "Context") + ".Consumer";
        case le:
          return (t._context.displayName || "Context") + ".Provider";
        case ue:
          var i = t.render;
          return (
            (t = t.displayName),
            t ||
              ((t = i.displayName || i.name || ""),
              (t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")),
            t
          );
        case pe:
          return (
            (i = t.displayName || null),
            i !== null ? i : he(t.type) || "Memo"
          );
        case ge:
          ((i = t._payload), (t = t._init));
          try {
            return he(t(i));
          } catch {}
      }
    return null;
  }
  function be(t) {
    var i = t.type;
    switch (t.tag) {
      case 24:
        return "Cache";
      case 9:
        return (i.displayName || "Context") + ".Consumer";
      case 10:
        return (i._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return (
          (t = i.render),
          (t = t.displayName || t.name || ""),
          i.displayName || (t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")
        );
      case 7:
        return "Fragment";
      case 5:
        return i;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return he(i);
      case 8:
        return i === F ? "StrictMode" : "Mode";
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
        if (typeof i == "function") return i.displayName || i.name || null;
        if (typeof i == "string") return i;
    }
    return null;
  }
  function xe(t) {
    switch (typeof t) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function je(t) {
    var i = t.type;
    return (
      (t = t.nodeName) &&
      t.toLowerCase() === "input" &&
      (i === "checkbox" || i === "radio")
    );
  }
  function Je(t) {
    var i = je(t) ? "checked" : "value",
      l = Object.getOwnPropertyDescriptor(t.constructor.prototype, i),
      u = "" + t[i];
    if (
      !t.hasOwnProperty(i) &&
      typeof l < "u" &&
      typeof l.get == "function" &&
      typeof l.set == "function"
    ) {
      var f = l.get,
        g = l.set;
      return (
        Object.defineProperty(t, i, {
          configurable: !0,
          get: function () {
            return f.call(this);
          },
          set: function (v) {
            ((u = "" + v), g.call(this, v));
          },
        }),
        Object.defineProperty(t, i, { enumerable: l.enumerable }),
        {
          getValue: function () {
            return u;
          },
          setValue: function (v) {
            u = "" + v;
          },
          stopTracking: function () {
            ((t._valueTracker = null), delete t[i]);
          },
        }
      );
    }
  }
  function Yn(t) {
    t._valueTracker || (t._valueTracker = Je(t));
  }
  function ut(t) {
    if (!t) return !1;
    var i = t._valueTracker;
    if (!i) return !0;
    var l = i.getValue(),
      u = "";
    return (
      t && (u = je(t) ? (t.checked ? "true" : "false") : t.value),
      (t = u),
      t !== l ? (i.setValue(t), !0) : !1
    );
  }
  function yi(t) {
    if (
      ((t = t || (typeof document < "u" ? document : void 0)), typeof t > "u")
    )
      return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function vi(t, i) {
    var l = i.checked;
    return K({}, i, {
      defaultChecked: void 0,
      defaultValue: void 0,
      value: void 0,
      checked: l ?? t._wrapperState.initialChecked,
    });
  }
  function $t(t, i) {
    var l = i.defaultValue == null ? "" : i.defaultValue,
      u = i.checked != null ? i.checked : i.defaultChecked;
    ((l = xe(i.value != null ? i.value : l)),
      (t._wrapperState = {
        initialChecked: u,
        initialValue: l,
        controlled:
          i.type === "checkbox" || i.type === "radio"
            ? i.checked != null
            : i.value != null,
      }));
  }
  function Yt(t, i) {
    ((i = i.checked), i != null && A(t, "checked", i, !1));
  }
  function xi(t, i) {
    Yt(t, i);
    var l = xe(i.value),
      u = i.type;
    if (l != null)
      u === "number"
        ? ((l === 0 && t.value === "") || t.value != l) && (t.value = "" + l)
        : t.value !== "" + l && (t.value = "" + l);
    else if (u === "submit" || u === "reset") {
      t.removeAttribute("value");
      return;
    }
    (i.hasOwnProperty("value")
      ? ke(t, i.type, l)
      : i.hasOwnProperty("defaultValue") && ke(t, i.type, xe(i.defaultValue)),
      i.checked == null &&
        i.defaultChecked != null &&
        (t.defaultChecked = !!i.defaultChecked));
  }
  function Kn(t, i, l) {
    if (i.hasOwnProperty("value") || i.hasOwnProperty("defaultValue")) {
      var u = i.type;
      if (
        !(
          (u !== "submit" && u !== "reset") ||
          (i.value !== void 0 && i.value !== null)
        )
      )
        return;
      ((i = "" + t._wrapperState.initialValue),
        l || i === t.value || (t.value = i),
        (t.defaultValue = i));
    }
    ((l = t.name),
      l !== "" && (t.name = ""),
      (t.defaultChecked = !!t._wrapperState.initialChecked),
      l !== "" && (t.name = l));
  }
  function ke(t, i, l) {
    (i !== "number" || yi(t.ownerDocument) !== t) &&
      (l == null
        ? (t.defaultValue = "" + t._wrapperState.initialValue)
        : t.defaultValue !== "" + l && (t.defaultValue = "" + l));
  }
  var nn = Array.isArray;
  function xn(t, i, l, u) {
    if (((t = t.options), i)) {
      i = {};
      for (var f = 0; f < l.length; f++) i["$" + l[f]] = !0;
      for (l = 0; l < t.length; l++)
        ((f = i.hasOwnProperty("$" + t[l].value)),
          t[l].selected !== f && (t[l].selected = f),
          f && u && (t[l].defaultSelected = !0));
    } else {
      for (l = "" + xe(l), i = null, f = 0; f < t.length; f++) {
        if (t[f].value === l) {
          ((t[f].selected = !0), u && (t[f].defaultSelected = !0));
          return;
        }
        i !== null || t[f].disabled || (i = t[f]);
      }
      i !== null && (i.selected = !0);
    }
  }
  function Zi(t, i) {
    if (i.dangerouslySetInnerHTML != null) throw Error(n(91));
    return K({}, i, {
      value: void 0,
      defaultValue: void 0,
      children: "" + t._wrapperState.initialValue,
    });
  }
  function es(t, i) {
    var l = i.value;
    if (l == null) {
      if (((l = i.children), (i = i.defaultValue), l != null)) {
        if (i != null) throw Error(n(92));
        if (nn(l)) {
          if (1 < l.length) throw Error(n(93));
          l = l[0];
        }
        i = l;
      }
      (i == null && (i = ""), (l = i));
    }
    t._wrapperState = { initialValue: xe(l) };
  }
  function ts(t, i) {
    var l = xe(i.value),
      u = xe(i.defaultValue);
    (l != null &&
      ((l = "" + l),
      l !== t.value && (t.value = l),
      i.defaultValue == null && t.defaultValue !== l && (t.defaultValue = l)),
      u != null && (t.defaultValue = "" + u));
  }
  function ns(t) {
    var i = t.textContent;
    i === t._wrapperState.initialValue &&
      i !== "" &&
      i !== null &&
      (t.value = i);
  }
  function C(t) {
    switch (t) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function se(t, i) {
    return t == null || t === "http://www.w3.org/1999/xhtml"
      ? C(i)
      : t === "http://www.w3.org/2000/svg" && i === "foreignObject"
        ? "http://www.w3.org/1999/xhtml"
        : t;
  }
  var Ee,
    Ue = (function (t) {
      return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
        ? function (i, l, u, f) {
            MSApp.execUnsafeLocalFunction(function () {
              return t(i, l, u, f);
            });
          }
        : t;
    })(function (t, i) {
      if (t.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in t)
        t.innerHTML = i;
      else {
        for (
          Ee = Ee || document.createElement("div"),
            Ee.innerHTML = "<svg>" + i.valueOf().toString() + "</svg>",
            i = Ee.firstChild;
          t.firstChild;
        )
          t.removeChild(t.firstChild);
        for (; i.firstChild; ) t.appendChild(i.firstChild);
      }
    });
  function Pe(t, i) {
    if (i) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = i;
        return;
      }
    }
    t.textContent = i;
  }
  var Et = {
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
    Ap = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Et).forEach(function (t) {
    Ap.forEach(function (i) {
      ((i = i + t.charAt(0).toUpperCase() + t.substring(1)), (Et[i] = Et[t]));
    });
  });
  function Tc(t, i, l) {
    return i == null || typeof i == "boolean" || i === ""
      ? ""
      : l || typeof i != "number" || i === 0 || (Et.hasOwnProperty(t) && Et[t])
        ? ("" + i).trim()
        : i + "px";
  }
  function Oc(t, i) {
    t = t.style;
    for (var l in i)
      if (i.hasOwnProperty(l)) {
        var u = l.indexOf("--") === 0,
          f = Tc(l, i[l], u);
        (l === "float" && (l = "cssFloat"),
          u ? t.setProperty(l, f) : (t[l] = f));
      }
  }
  var zp = K(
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
    },
  );
  function Jo(t, i) {
    if (i) {
      if (zp[t] && (i.children != null || i.dangerouslySetInnerHTML != null))
        throw Error(n(137, t));
      if (i.dangerouslySetInnerHTML != null) {
        if (i.children != null) throw Error(n(60));
        if (
          typeof i.dangerouslySetInnerHTML != "object" ||
          !("__html" in i.dangerouslySetInnerHTML)
        )
          throw Error(n(61));
      }
      if (i.style != null && typeof i.style != "object") throw Error(n(62));
    }
  }
  function Zo(t, i) {
    if (t.indexOf("-") === -1) return typeof i.is == "string";
    switch (t) {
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
  var el = null;
  function tl(t) {
    return (
      (t = t.target || t.srcElement || window),
      t.correspondingUseElement && (t = t.correspondingUseElement),
      t.nodeType === 3 ? t.parentNode : t
    );
  }
  var nl = null,
    _i = null,
    ki = null;
  function Dc(t) {
    if ((t = bs(t))) {
      if (typeof nl != "function") throw Error(n(280));
      var i = t.stateNode;
      i && ((i = Dr(i)), nl(t.stateNode, t.type, i));
    }
  }
  function Rc(t) {
    _i ? (ki ? ki.push(t) : (ki = [t])) : (_i = t);
  }
  function Lc() {
    if (_i) {
      var t = _i,
        i = ki;
      if (((ki = _i = null), Dc(t), i)) for (t = 0; t < i.length; t++) Dc(i[t]);
    }
  }
  function Ic(t, i) {
    return t(i);
  }
  function Ac() {}
  var il = !1;
  function zc(t, i, l) {
    if (il) return t(i, l);
    il = !0;
    try {
      return Ic(t, i, l);
    } finally {
      ((il = !1), (_i !== null || ki !== null) && (Ac(), Lc()));
    }
  }
  function is(t, i) {
    var l = t.stateNode;
    if (l === null) return null;
    var u = Dr(l);
    if (u === null) return null;
    l = u[i];
    e: switch (i) {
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
        ((u = !u.disabled) ||
          ((t = t.type),
          (u = !(
            t === "button" ||
            t === "input" ||
            t === "select" ||
            t === "textarea"
          ))),
          (t = !u));
        break e;
      default:
        t = !1;
    }
    if (t) return null;
    if (l && typeof l != "function") throw Error(n(231, i, typeof l));
    return l;
  }
  var sl = !1;
  if (d)
    try {
      var ss = {};
      (Object.defineProperty(ss, "passive", {
        get: function () {
          sl = !0;
        },
      }),
        window.addEventListener("test", ss, ss),
        window.removeEventListener("test", ss, ss));
    } catch {
      sl = !1;
    }
  function Fp(t, i, l, u, f, g, v, w, N) {
    var D = Array.prototype.slice.call(arguments, 3);
    try {
      i.apply(l, D);
    } catch (H) {
      this.onError(H);
    }
  }
  var rs = !1,
    dr = null,
    hr = !1,
    rl = null,
    Bp = {
      onError: function (t) {
        ((rs = !0), (dr = t));
      },
    };
  function Hp(t, i, l, u, f, g, v, w, N) {
    ((rs = !1), (dr = null), Fp.apply(Bp, arguments));
  }
  function Wp(t, i, l, u, f, g, v, w, N) {
    if ((Hp.apply(this, arguments), rs)) {
      if (rs) {
        var D = dr;
        ((rs = !1), (dr = null));
      } else throw Error(n(198));
      hr || ((hr = !0), (rl = D));
    }
  }
  function Xn(t) {
    var i = t,
      l = t;
    if (t.alternate) for (; i.return; ) i = i.return;
    else {
      t = i;
      do ((i = t), (i.flags & 4098) !== 0 && (l = i.return), (t = i.return));
      while (t);
    }
    return i.tag === 3 ? l : null;
  }
  function Fc(t) {
    if (t.tag === 13) {
      var i = t.memoizedState;
      if (
        (i === null && ((t = t.alternate), t !== null && (i = t.memoizedState)),
        i !== null)
      )
        return i.dehydrated;
    }
    return null;
  }
  function Bc(t) {
    if (Xn(t) !== t) throw Error(n(188));
  }
  function Vp(t) {
    var i = t.alternate;
    if (!i) {
      if (((i = Xn(t)), i === null)) throw Error(n(188));
      return i !== t ? null : t;
    }
    for (var l = t, u = i; ; ) {
      var f = l.return;
      if (f === null) break;
      var g = f.alternate;
      if (g === null) {
        if (((u = f.return), u !== null)) {
          l = u;
          continue;
        }
        break;
      }
      if (f.child === g.child) {
        for (g = f.child; g; ) {
          if (g === l) return (Bc(f), t);
          if (g === u) return (Bc(f), i);
          g = g.sibling;
        }
        throw Error(n(188));
      }
      if (l.return !== u.return) ((l = f), (u = g));
      else {
        for (var v = !1, w = f.child; w; ) {
          if (w === l) {
            ((v = !0), (l = f), (u = g));
            break;
          }
          if (w === u) {
            ((v = !0), (u = f), (l = g));
            break;
          }
          w = w.sibling;
        }
        if (!v) {
          for (w = g.child; w; ) {
            if (w === l) {
              ((v = !0), (l = g), (u = f));
              break;
            }
            if (w === u) {
              ((v = !0), (u = g), (l = f));
              break;
            }
            w = w.sibling;
          }
          if (!v) throw Error(n(189));
        }
      }
      if (l.alternate !== u) throw Error(n(190));
    }
    if (l.tag !== 3) throw Error(n(188));
    return l.stateNode.current === l ? t : i;
  }
  function Hc(t) {
    return ((t = Vp(t)), t !== null ? Wc(t) : null);
  }
  function Wc(t) {
    if (t.tag === 5 || t.tag === 6) return t;
    for (t = t.child; t !== null; ) {
      var i = Wc(t);
      if (i !== null) return i;
      t = t.sibling;
    }
    return null;
  }
  var Vc = e.unstable_scheduleCallback,
    Uc = e.unstable_cancelCallback,
    Up = e.unstable_shouldYield,
    $p = e.unstable_requestPaint,
    $e = e.unstable_now,
    Yp = e.unstable_getCurrentPriorityLevel,
    ol = e.unstable_ImmediatePriority,
    $c = e.unstable_UserBlockingPriority,
    fr = e.unstable_NormalPriority,
    Kp = e.unstable_LowPriority,
    Yc = e.unstable_IdlePriority,
    pr = null,
    Kt = null;
  function Xp(t) {
    if (Kt && typeof Kt.onCommitFiberRoot == "function")
      try {
        Kt.onCommitFiberRoot(pr, t, void 0, (t.current.flags & 128) === 128);
      } catch {}
  }
  var At = Math.clz32 ? Math.clz32 : qp,
    Qp = Math.log,
    Gp = Math.LN2;
  function qp(t) {
    return ((t >>>= 0), t === 0 ? 32 : (31 - ((Qp(t) / Gp) | 0)) | 0);
  }
  var mr = 64,
    gr = 4194304;
  function os(t) {
    switch (t & -t) {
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
        return t & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return t & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return t;
    }
  }
  function yr(t, i) {
    var l = t.pendingLanes;
    if (l === 0) return 0;
    var u = 0,
      f = t.suspendedLanes,
      g = t.pingedLanes,
      v = l & 268435455;
    if (v !== 0) {
      var w = v & ~f;
      w !== 0 ? (u = os(w)) : ((g &= v), g !== 0 && (u = os(g)));
    } else ((v = l & ~f), v !== 0 ? (u = os(v)) : g !== 0 && (u = os(g)));
    if (u === 0) return 0;
    if (
      i !== 0 &&
      i !== u &&
      (i & f) === 0 &&
      ((f = u & -u), (g = i & -i), f >= g || (f === 16 && (g & 4194240) !== 0))
    )
      return i;
    if (((u & 4) !== 0 && (u |= l & 16), (i = t.entangledLanes), i !== 0))
      for (t = t.entanglements, i &= u; 0 < i; )
        ((l = 31 - At(i)), (f = 1 << l), (u |= t[l]), (i &= ~f));
    return u;
  }
  function Jp(t, i) {
    switch (t) {
      case 1:
      case 2:
      case 4:
        return i + 250;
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
        return i + 5e3;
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
  function Zp(t, i) {
    for (
      var l = t.suspendedLanes,
        u = t.pingedLanes,
        f = t.expirationTimes,
        g = t.pendingLanes;
      0 < g;
    ) {
      var v = 31 - At(g),
        w = 1 << v,
        N = f[v];
      (N === -1
        ? ((w & l) === 0 || (w & u) !== 0) && (f[v] = Jp(w, i))
        : N <= i && (t.expiredLanes |= w),
        (g &= ~w));
    }
  }
  function ll(t) {
    return (
      (t = t.pendingLanes & -1073741825),
      t !== 0 ? t : t & 1073741824 ? 1073741824 : 0
    );
  }
  function Kc() {
    var t = mr;
    return ((mr <<= 1), (mr & 4194240) === 0 && (mr = 64), t);
  }
  function al(t) {
    for (var i = [], l = 0; 31 > l; l++) i.push(t);
    return i;
  }
  function ls(t, i, l) {
    ((t.pendingLanes |= i),
      i !== 536870912 && ((t.suspendedLanes = 0), (t.pingedLanes = 0)),
      (t = t.eventTimes),
      (i = 31 - At(i)),
      (t[i] = l));
  }
  function em(t, i) {
    var l = t.pendingLanes & ~i;
    ((t.pendingLanes = i),
      (t.suspendedLanes = 0),
      (t.pingedLanes = 0),
      (t.expiredLanes &= i),
      (t.mutableReadLanes &= i),
      (t.entangledLanes &= i),
      (i = t.entanglements));
    var u = t.eventTimes;
    for (t = t.expirationTimes; 0 < l; ) {
      var f = 31 - At(l),
        g = 1 << f;
      ((i[f] = 0), (u[f] = -1), (t[f] = -1), (l &= ~g));
    }
  }
  function cl(t, i) {
    var l = (t.entangledLanes |= i);
    for (t = t.entanglements; l; ) {
      var u = 31 - At(l),
        f = 1 << u;
      ((f & i) | (t[u] & i) && (t[u] |= i), (l &= ~f));
    }
  }
  var Te = 0;
  function Xc(t) {
    return (
      (t &= -t),
      1 < t ? (4 < t ? ((t & 268435455) !== 0 ? 16 : 536870912) : 4) : 1
    );
  }
  var Qc,
    ul,
    Gc,
    qc,
    Jc,
    dl = !1,
    vr = [],
    _n = null,
    kn = null,
    Sn = null,
    as = new Map(),
    cs = new Map(),
    wn = [],
    tm =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
        " ",
      );
  function Zc(t, i) {
    switch (t) {
      case "focusin":
      case "focusout":
        _n = null;
        break;
      case "dragenter":
      case "dragleave":
        kn = null;
        break;
      case "mouseover":
      case "mouseout":
        Sn = null;
        break;
      case "pointerover":
      case "pointerout":
        as.delete(i.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        cs.delete(i.pointerId);
    }
  }
  function us(t, i, l, u, f, g) {
    return t === null || t.nativeEvent !== g
      ? ((t = {
          blockedOn: i,
          domEventName: l,
          eventSystemFlags: u,
          nativeEvent: g,
          targetContainers: [f],
        }),
        i !== null && ((i = bs(i)), i !== null && ul(i)),
        t)
      : ((t.eventSystemFlags |= u),
        (i = t.targetContainers),
        f !== null && i.indexOf(f) === -1 && i.push(f),
        t);
  }
  function nm(t, i, l, u, f) {
    switch (i) {
      case "focusin":
        return ((_n = us(_n, t, i, l, u, f)), !0);
      case "dragenter":
        return ((kn = us(kn, t, i, l, u, f)), !0);
      case "mouseover":
        return ((Sn = us(Sn, t, i, l, u, f)), !0);
      case "pointerover":
        var g = f.pointerId;
        return (as.set(g, us(as.get(g) || null, t, i, l, u, f)), !0);
      case "gotpointercapture":
        return (
          (g = f.pointerId),
          cs.set(g, us(cs.get(g) || null, t, i, l, u, f)),
          !0
        );
    }
    return !1;
  }
  function eu(t) {
    var i = Qn(t.target);
    if (i !== null) {
      var l = Xn(i);
      if (l !== null) {
        if (((i = l.tag), i === 13)) {
          if (((i = Fc(l)), i !== null)) {
            ((t.blockedOn = i),
              Jc(t.priority, function () {
                Gc(l);
              }));
            return;
          }
        } else if (i === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function xr(t) {
    if (t.blockedOn !== null) return !1;
    for (var i = t.targetContainers; 0 < i.length; ) {
      var l = fl(t.domEventName, t.eventSystemFlags, i[0], t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var u = new l.constructor(l.type, l);
        ((el = u), l.target.dispatchEvent(u), (el = null));
      } else return ((i = bs(l)), i !== null && ul(i), (t.blockedOn = l), !1);
      i.shift();
    }
    return !0;
  }
  function tu(t, i, l) {
    xr(t) && l.delete(i);
  }
  function im() {
    ((dl = !1),
      _n !== null && xr(_n) && (_n = null),
      kn !== null && xr(kn) && (kn = null),
      Sn !== null && xr(Sn) && (Sn = null),
      as.forEach(tu),
      cs.forEach(tu));
  }
  function ds(t, i) {
    t.blockedOn === i &&
      ((t.blockedOn = null),
      dl ||
        ((dl = !0),
        e.unstable_scheduleCallback(e.unstable_NormalPriority, im)));
  }
  function hs(t) {
    function i(f) {
      return ds(f, t);
    }
    if (0 < vr.length) {
      ds(vr[0], t);
      for (var l = 1; l < vr.length; l++) {
        var u = vr[l];
        u.blockedOn === t && (u.blockedOn = null);
      }
    }
    for (
      _n !== null && ds(_n, t),
        kn !== null && ds(kn, t),
        Sn !== null && ds(Sn, t),
        as.forEach(i),
        cs.forEach(i),
        l = 0;
      l < wn.length;
      l++
    )
      ((u = wn[l]), u.blockedOn === t && (u.blockedOn = null));
    for (; 0 < wn.length && ((l = wn[0]), l.blockedOn === null); )
      (eu(l), l.blockedOn === null && wn.shift());
  }
  var Si = W.ReactCurrentBatchConfig,
    _r = !0;
  function sm(t, i, l, u) {
    var f = Te,
      g = Si.transition;
    Si.transition = null;
    try {
      ((Te = 1), hl(t, i, l, u));
    } finally {
      ((Te = f), (Si.transition = g));
    }
  }
  function rm(t, i, l, u) {
    var f = Te,
      g = Si.transition;
    Si.transition = null;
    try {
      ((Te = 4), hl(t, i, l, u));
    } finally {
      ((Te = f), (Si.transition = g));
    }
  }
  function hl(t, i, l, u) {
    if (_r) {
      var f = fl(t, i, l, u);
      if (f === null) (Pl(t, i, u, kr, l), Zc(t, u));
      else if (nm(f, t, i, l, u)) u.stopPropagation();
      else if ((Zc(t, u), i & 4 && -1 < tm.indexOf(t))) {
        for (; f !== null; ) {
          var g = bs(f);
          if (
            (g !== null && Qc(g),
            (g = fl(t, i, l, u)),
            g === null && Pl(t, i, u, kr, l),
            g === f)
          )
            break;
          f = g;
        }
        f !== null && u.stopPropagation();
      } else Pl(t, i, u, null, l);
    }
  }
  var kr = null;
  function fl(t, i, l, u) {
    if (((kr = null), (t = tl(u)), (t = Qn(t)), t !== null))
      if (((i = Xn(t)), i === null)) t = null;
      else if (((l = i.tag), l === 13)) {
        if (((t = Fc(i)), t !== null)) return t;
        t = null;
      } else if (l === 3) {
        if (i.stateNode.current.memoizedState.isDehydrated)
          return i.tag === 3 ? i.stateNode.containerInfo : null;
        t = null;
      } else i !== t && (t = null);
    return ((kr = t), null);
  }
  function nu(t) {
    switch (t) {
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
        switch (Yp()) {
          case ol:
            return 1;
          case $c:
            return 4;
          case fr:
          case Kp:
            return 16;
          case Yc:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var bn = null,
    pl = null,
    Sr = null;
  function iu() {
    if (Sr) return Sr;
    var t,
      i = pl,
      l = i.length,
      u,
      f = "value" in bn ? bn.value : bn.textContent,
      g = f.length;
    for (t = 0; t < l && i[t] === f[t]; t++);
    var v = l - t;
    for (u = 1; u <= v && i[l - u] === f[g - u]; u++);
    return (Sr = f.slice(t, 1 < u ? 1 - u : void 0));
  }
  function wr(t) {
    var i = t.keyCode;
    return (
      "charCode" in t
        ? ((t = t.charCode), t === 0 && i === 13 && (t = 13))
        : (t = i),
      t === 10 && (t = 13),
      32 <= t || t === 13 ? t : 0
    );
  }
  function br() {
    return !0;
  }
  function su() {
    return !1;
  }
  function wt(t) {
    function i(l, u, f, g, v) {
      ((this._reactName = l),
        (this._targetInst = f),
        (this.type = u),
        (this.nativeEvent = g),
        (this.target = v),
        (this.currentTarget = null));
      for (var w in t)
        t.hasOwnProperty(w) && ((l = t[w]), (this[w] = l ? l(g) : g[w]));
      return (
        (this.isDefaultPrevented = (
          g.defaultPrevented != null ? g.defaultPrevented : g.returnValue === !1
        )
          ? br
          : su),
        (this.isPropagationStopped = su),
        this
      );
    }
    return (
      K(i.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var l = this.nativeEvent;
          l &&
            (l.preventDefault
              ? l.preventDefault()
              : typeof l.returnValue != "unknown" && (l.returnValue = !1),
            (this.isDefaultPrevented = br));
        },
        stopPropagation: function () {
          var l = this.nativeEvent;
          l &&
            (l.stopPropagation
              ? l.stopPropagation()
              : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0),
            (this.isPropagationStopped = br));
        },
        persist: function () {},
        isPersistent: br,
      }),
      i
    );
  }
  var wi = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (t) {
        return t.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    ml = wt(wi),
    fs = K({}, wi, { view: 0, detail: 0 }),
    om = wt(fs),
    gl,
    yl,
    ps,
    jr = K({}, fs, {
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
      getModifierState: xl,
      button: 0,
      buttons: 0,
      relatedTarget: function (t) {
        return t.relatedTarget === void 0
          ? t.fromElement === t.srcElement
            ? t.toElement
            : t.fromElement
          : t.relatedTarget;
      },
      movementX: function (t) {
        return "movementX" in t
          ? t.movementX
          : (t !== ps &&
              (ps && t.type === "mousemove"
                ? ((gl = t.screenX - ps.screenX), (yl = t.screenY - ps.screenY))
                : (yl = gl = 0),
              (ps = t)),
            gl);
      },
      movementY: function (t) {
        return "movementY" in t ? t.movementY : yl;
      },
    }),
    ru = wt(jr),
    lm = K({}, jr, { dataTransfer: 0 }),
    am = wt(lm),
    cm = K({}, fs, { relatedTarget: 0 }),
    vl = wt(cm),
    um = K({}, wi, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    dm = wt(um),
    hm = K({}, wi, {
      clipboardData: function (t) {
        return "clipboardData" in t ? t.clipboardData : window.clipboardData;
      },
    }),
    fm = wt(hm),
    pm = K({}, wi, { data: 0 }),
    ou = wt(pm),
    mm = {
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
    gm = {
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
    ym = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function vm(t) {
    var i = this.nativeEvent;
    return i.getModifierState
      ? i.getModifierState(t)
      : (t = ym[t])
        ? !!i[t]
        : !1;
  }
  function xl() {
    return vm;
  }
  var xm = K({}, fs, {
      key: function (t) {
        if (t.key) {
          var i = mm[t.key] || t.key;
          if (i !== "Unidentified") return i;
        }
        return t.type === "keypress"
          ? ((t = wr(t)), t === 13 ? "Enter" : String.fromCharCode(t))
          : t.type === "keydown" || t.type === "keyup"
            ? gm[t.keyCode] || "Unidentified"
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
      getModifierState: xl,
      charCode: function (t) {
        return t.type === "keypress" ? wr(t) : 0;
      },
      keyCode: function (t) {
        return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
      },
      which: function (t) {
        return t.type === "keypress"
          ? wr(t)
          : t.type === "keydown" || t.type === "keyup"
            ? t.keyCode
            : 0;
      },
    }),
    _m = wt(xm),
    km = K({}, jr, {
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
    lu = wt(km),
    Sm = K({}, fs, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: xl,
    }),
    wm = wt(Sm),
    bm = K({}, wi, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    jm = wt(bm),
    Nm = K({}, jr, {
      deltaX: function (t) {
        return "deltaX" in t
          ? t.deltaX
          : "wheelDeltaX" in t
            ? -t.wheelDeltaX
            : 0;
      },
      deltaY: function (t) {
        return "deltaY" in t
          ? t.deltaY
          : "wheelDeltaY" in t
            ? -t.wheelDeltaY
            : "wheelDelta" in t
              ? -t.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    Cm = wt(Nm),
    Mm = [9, 13, 27, 32],
    _l = d && "CompositionEvent" in window,
    ms = null;
  d && "documentMode" in document && (ms = document.documentMode);
  var Em = d && "TextEvent" in window && !ms,
    au = d && (!_l || (ms && 8 < ms && 11 >= ms)),
    cu = " ",
    uu = !1;
  function du(t, i) {
    switch (t) {
      case "keyup":
        return Mm.indexOf(i.keyCode) !== -1;
      case "keydown":
        return i.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function hu(t) {
    return (
      (t = t.detail),
      typeof t == "object" && "data" in t ? t.data : null
    );
  }
  var bi = !1;
  function Pm(t, i) {
    switch (t) {
      case "compositionend":
        return hu(i);
      case "keypress":
        return i.which !== 32 ? null : ((uu = !0), cu);
      case "textInput":
        return ((t = i.data), t === cu && uu ? null : t);
      default:
        return null;
    }
  }
  function Tm(t, i) {
    if (bi)
      return t === "compositionend" || (!_l && du(t, i))
        ? ((t = iu()), (Sr = pl = bn = null), (bi = !1), t)
        : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(i.ctrlKey || i.altKey || i.metaKey) || (i.ctrlKey && i.altKey)) {
          if (i.char && 1 < i.char.length) return i.char;
          if (i.which) return String.fromCharCode(i.which);
        }
        return null;
      case "compositionend":
        return au && i.locale !== "ko" ? null : i.data;
      default:
        return null;
    }
  }
  var Om = {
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
  function fu(t) {
    var i = t && t.nodeName && t.nodeName.toLowerCase();
    return i === "input" ? !!Om[t.type] : i === "textarea";
  }
  function pu(t, i, l, u) {
    (Rc(u),
      (i = Pr(i, "onChange")),
      0 < i.length &&
        ((l = new ml("onChange", "change", null, l, u)),
        t.push({ event: l, listeners: i })));
  }
  var gs = null,
    ys = null;
  function Dm(t) {
    Ou(t, 0);
  }
  function Nr(t) {
    var i = Ei(t);
    if (ut(i)) return t;
  }
  function Rm(t, i) {
    if (t === "change") return i;
  }
  var mu = !1;
  if (d) {
    var kl;
    if (d) {
      var Sl = "oninput" in document;
      if (!Sl) {
        var gu = document.createElement("div");
        (gu.setAttribute("oninput", "return;"),
          (Sl = typeof gu.oninput == "function"));
      }
      kl = Sl;
    } else kl = !1;
    mu = kl && (!document.documentMode || 9 < document.documentMode);
  }
  function yu() {
    gs && (gs.detachEvent("onpropertychange", vu), (ys = gs = null));
  }
  function vu(t) {
    if (t.propertyName === "value" && Nr(ys)) {
      var i = [];
      (pu(i, ys, t, tl(t)), zc(Dm, i));
    }
  }
  function Lm(t, i, l) {
    t === "focusin"
      ? (yu(), (gs = i), (ys = l), gs.attachEvent("onpropertychange", vu))
      : t === "focusout" && yu();
  }
  function Im(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Nr(ys);
  }
  function Am(t, i) {
    if (t === "click") return Nr(i);
  }
  function zm(t, i) {
    if (t === "input" || t === "change") return Nr(i);
  }
  function Fm(t, i) {
    return (t === i && (t !== 0 || 1 / t === 1 / i)) || (t !== t && i !== i);
  }
  var zt = typeof Object.is == "function" ? Object.is : Fm;
  function vs(t, i) {
    if (zt(t, i)) return !0;
    if (
      typeof t != "object" ||
      t === null ||
      typeof i != "object" ||
      i === null
    )
      return !1;
    var l = Object.keys(t),
      u = Object.keys(i);
    if (l.length !== u.length) return !1;
    for (u = 0; u < l.length; u++) {
      var f = l[u];
      if (!h.call(i, f) || !zt(t[f], i[f])) return !1;
    }
    return !0;
  }
  function xu(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function _u(t, i) {
    var l = xu(t);
    t = 0;
    for (var u; l; ) {
      if (l.nodeType === 3) {
        if (((u = t + l.textContent.length), t <= i && u >= i))
          return { node: l, offset: i - t };
        t = u;
      }
      e: {
        for (; l; ) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break e;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = xu(l);
    }
  }
  function ku(t, i) {
    return t && i
      ? t === i
        ? !0
        : t && t.nodeType === 3
          ? !1
          : i && i.nodeType === 3
            ? ku(t, i.parentNode)
            : "contains" in t
              ? t.contains(i)
              : t.compareDocumentPosition
                ? !!(t.compareDocumentPosition(i) & 16)
                : !1
      : !1;
  }
  function Su() {
    for (var t = window, i = yi(); i instanceof t.HTMLIFrameElement; ) {
      try {
        var l = typeof i.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) t = i.contentWindow;
      else break;
      i = yi(t.document);
    }
    return i;
  }
  function wl(t) {
    var i = t && t.nodeName && t.nodeName.toLowerCase();
    return (
      i &&
      ((i === "input" &&
        (t.type === "text" ||
          t.type === "search" ||
          t.type === "tel" ||
          t.type === "url" ||
          t.type === "password")) ||
        i === "textarea" ||
        t.contentEditable === "true")
    );
  }
  function Bm(t) {
    var i = Su(),
      l = t.focusedElem,
      u = t.selectionRange;
    if (
      i !== l &&
      l &&
      l.ownerDocument &&
      ku(l.ownerDocument.documentElement, l)
    ) {
      if (u !== null && wl(l)) {
        if (
          ((i = u.start),
          (t = u.end),
          t === void 0 && (t = i),
          "selectionStart" in l)
        )
          ((l.selectionStart = i),
            (l.selectionEnd = Math.min(t, l.value.length)));
        else if (
          ((t = ((i = l.ownerDocument || document) && i.defaultView) || window),
          t.getSelection)
        ) {
          t = t.getSelection();
          var f = l.textContent.length,
            g = Math.min(u.start, f);
          ((u = u.end === void 0 ? g : Math.min(u.end, f)),
            !t.extend && g > u && ((f = u), (u = g), (g = f)),
            (f = _u(l, g)));
          var v = _u(l, u);
          f &&
            v &&
            (t.rangeCount !== 1 ||
              t.anchorNode !== f.node ||
              t.anchorOffset !== f.offset ||
              t.focusNode !== v.node ||
              t.focusOffset !== v.offset) &&
            ((i = i.createRange()),
            i.setStart(f.node, f.offset),
            t.removeAllRanges(),
            g > u
              ? (t.addRange(i), t.extend(v.node, v.offset))
              : (i.setEnd(v.node, v.offset), t.addRange(i)));
        }
      }
      for (i = [], t = l; (t = t.parentNode); )
        t.nodeType === 1 &&
          i.push({ element: t, left: t.scrollLeft, top: t.scrollTop });
      for (typeof l.focus == "function" && l.focus(), l = 0; l < i.length; l++)
        ((t = i[l]),
          (t.element.scrollLeft = t.left),
          (t.element.scrollTop = t.top));
    }
  }
  var Hm = d && "documentMode" in document && 11 >= document.documentMode,
    ji = null,
    bl = null,
    xs = null,
    jl = !1;
  function wu(t, i, l) {
    var u =
      l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    jl ||
      ji == null ||
      ji !== yi(u) ||
      ((u = ji),
      "selectionStart" in u && wl(u)
        ? (u = { start: u.selectionStart, end: u.selectionEnd })
        : ((u = (
            (u.ownerDocument && u.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (u = {
            anchorNode: u.anchorNode,
            anchorOffset: u.anchorOffset,
            focusNode: u.focusNode,
            focusOffset: u.focusOffset,
          })),
      (xs && vs(xs, u)) ||
        ((xs = u),
        (u = Pr(bl, "onSelect")),
        0 < u.length &&
          ((i = new ml("onSelect", "select", null, i, l)),
          t.push({ event: i, listeners: u }),
          (i.target = ji))));
  }
  function Cr(t, i) {
    var l = {};
    return (
      (l[t.toLowerCase()] = i.toLowerCase()),
      (l["Webkit" + t] = "webkit" + i),
      (l["Moz" + t] = "moz" + i),
      l
    );
  }
  var Ni = {
      animationend: Cr("Animation", "AnimationEnd"),
      animationiteration: Cr("Animation", "AnimationIteration"),
      animationstart: Cr("Animation", "AnimationStart"),
      transitionend: Cr("Transition", "TransitionEnd"),
    },
    Nl = {},
    bu = {};
  d &&
    ((bu = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete Ni.animationend.animation,
      delete Ni.animationiteration.animation,
      delete Ni.animationstart.animation),
    "TransitionEvent" in window || delete Ni.transitionend.transition);
  function Mr(t) {
    if (Nl[t]) return Nl[t];
    if (!Ni[t]) return t;
    var i = Ni[t],
      l;
    for (l in i) if (i.hasOwnProperty(l) && l in bu) return (Nl[t] = i[l]);
    return t;
  }
  var ju = Mr("animationend"),
    Nu = Mr("animationiteration"),
    Cu = Mr("animationstart"),
    Mu = Mr("transitionend"),
    Eu = new Map(),
    Pu =
      "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  function jn(t, i) {
    (Eu.set(t, i), a(i, [t]));
  }
  for (var Cl = 0; Cl < Pu.length; Cl++) {
    var Ml = Pu[Cl],
      Wm = Ml.toLowerCase(),
      Vm = Ml[0].toUpperCase() + Ml.slice(1);
    jn(Wm, "on" + Vm);
  }
  (jn(ju, "onAnimationEnd"),
    jn(Nu, "onAnimationIteration"),
    jn(Cu, "onAnimationStart"),
    jn("dblclick", "onDoubleClick"),
    jn("focusin", "onFocus"),
    jn("focusout", "onBlur"),
    jn(Mu, "onTransitionEnd"),
    c("onMouseEnter", ["mouseout", "mouseover"]),
    c("onMouseLeave", ["mouseout", "mouseover"]),
    c("onPointerEnter", ["pointerout", "pointerover"]),
    c("onPointerLeave", ["pointerout", "pointerover"]),
    a(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    ),
    a(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    ),
    a("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    a(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    ),
    a(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    ),
    a(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    ));
  var _s =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    Um = new Set(
      "cancel close invalid load scroll toggle".split(" ").concat(_s),
    );
  function Tu(t, i, l) {
    var u = t.type || "unknown-event";
    ((t.currentTarget = l), Wp(u, i, void 0, t), (t.currentTarget = null));
  }
  function Ou(t, i) {
    i = (i & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var u = t[l],
        f = u.event;
      u = u.listeners;
      e: {
        var g = void 0;
        if (i)
          for (var v = u.length - 1; 0 <= v; v--) {
            var w = u[v],
              N = w.instance,
              D = w.currentTarget;
            if (((w = w.listener), N !== g && f.isPropagationStopped()))
              break e;
            (Tu(f, w, D), (g = N));
          }
        else
          for (v = 0; v < u.length; v++) {
            if (
              ((w = u[v]),
              (N = w.instance),
              (D = w.currentTarget),
              (w = w.listener),
              N !== g && f.isPropagationStopped())
            )
              break e;
            (Tu(f, w, D), (g = N));
          }
      }
    }
    if (hr) throw ((t = rl), (hr = !1), (rl = null), t);
  }
  function Ae(t, i) {
    var l = i[Il];
    l === void 0 && (l = i[Il] = new Set());
    var u = t + "__bubble";
    l.has(u) || (Du(i, t, 2, !1), l.add(u));
  }
  function El(t, i, l) {
    var u = 0;
    (i && (u |= 4), Du(l, t, u, i));
  }
  var Er = "_reactListening" + Math.random().toString(36).slice(2);
  function ks(t) {
    if (!t[Er]) {
      ((t[Er] = !0),
        r.forEach(function (l) {
          l !== "selectionchange" && (Um.has(l) || El(l, !1, t), El(l, !0, t));
        }));
      var i = t.nodeType === 9 ? t : t.ownerDocument;
      i === null || i[Er] || ((i[Er] = !0), El("selectionchange", !1, i));
    }
  }
  function Du(t, i, l, u) {
    switch (nu(i)) {
      case 1:
        var f = sm;
        break;
      case 4:
        f = rm;
        break;
      default:
        f = hl;
    }
    ((l = f.bind(null, i, l, t)),
      (f = void 0),
      !sl ||
        (i !== "touchstart" && i !== "touchmove" && i !== "wheel") ||
        (f = !0),
      u
        ? f !== void 0
          ? t.addEventListener(i, l, { capture: !0, passive: f })
          : t.addEventListener(i, l, !0)
        : f !== void 0
          ? t.addEventListener(i, l, { passive: f })
          : t.addEventListener(i, l, !1));
  }
  function Pl(t, i, l, u, f) {
    var g = u;
    if ((i & 1) === 0 && (i & 2) === 0 && u !== null)
      e: for (;;) {
        if (u === null) return;
        var v = u.tag;
        if (v === 3 || v === 4) {
          var w = u.stateNode.containerInfo;
          if (w === f || (w.nodeType === 8 && w.parentNode === f)) break;
          if (v === 4)
            for (v = u.return; v !== null; ) {
              var N = v.tag;
              if (
                (N === 3 || N === 4) &&
                ((N = v.stateNode.containerInfo),
                N === f || (N.nodeType === 8 && N.parentNode === f))
              )
                return;
              v = v.return;
            }
          for (; w !== null; ) {
            if (((v = Qn(w)), v === null)) return;
            if (((N = v.tag), N === 5 || N === 6)) {
              u = g = v;
              continue e;
            }
            w = w.parentNode;
          }
        }
        u = u.return;
      }
    zc(function () {
      var D = g,
        H = tl(l),
        V = [];
      e: {
        var B = Eu.get(t);
        if (B !== void 0) {
          var X = ml,
            J = t;
          switch (t) {
            case "keypress":
              if (wr(l) === 0) break e;
            case "keydown":
            case "keyup":
              X = _m;
              break;
            case "focusin":
              ((J = "focus"), (X = vl));
              break;
            case "focusout":
              ((J = "blur"), (X = vl));
              break;
            case "beforeblur":
            case "afterblur":
              X = vl;
              break;
            case "click":
              if (l.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              X = ru;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              X = am;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              X = wm;
              break;
            case ju:
            case Nu:
            case Cu:
              X = dm;
              break;
            case Mu:
              X = jm;
              break;
            case "scroll":
              X = om;
              break;
            case "wheel":
              X = Cm;
              break;
            case "copy":
            case "cut":
            case "paste":
              X = fm;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              X = lu;
          }
          var Z = (i & 4) !== 0,
            Ye = !Z && t === "scroll",
            P = Z ? (B !== null ? B + "Capture" : null) : B;
          Z = [];
          for (var M = D, O; M !== null; ) {
            O = M;
            var $ = O.stateNode;
            if (
              (O.tag === 5 &&
                $ !== null &&
                ((O = $),
                P !== null &&
                  (($ = is(M, P)), $ != null && Z.push(Ss(M, $, O)))),
              Ye)
            )
              break;
            M = M.return;
          }
          0 < Z.length &&
            ((B = new X(B, J, null, l, H)), V.push({ event: B, listeners: Z }));
        }
      }
      if ((i & 7) === 0) {
        e: {
          if (
            ((B = t === "mouseover" || t === "pointerover"),
            (X = t === "mouseout" || t === "pointerout"),
            B &&
              l !== el &&
              (J = l.relatedTarget || l.fromElement) &&
              (Qn(J) || J[sn]))
          )
            break e;
          if (
            (X || B) &&
            ((B =
              H.window === H
                ? H
                : (B = H.ownerDocument)
                  ? B.defaultView || B.parentWindow
                  : window),
            X
              ? ((J = l.relatedTarget || l.toElement),
                (X = D),
                (J = J ? Qn(J) : null),
                J !== null &&
                  ((Ye = Xn(J)), J !== Ye || (J.tag !== 5 && J.tag !== 6)) &&
                  (J = null))
              : ((X = null), (J = D)),
            X !== J)
          ) {
            if (
              ((Z = ru),
              ($ = "onMouseLeave"),
              (P = "onMouseEnter"),
              (M = "mouse"),
              (t === "pointerout" || t === "pointerover") &&
                ((Z = lu),
                ($ = "onPointerLeave"),
                (P = "onPointerEnter"),
                (M = "pointer")),
              (Ye = X == null ? B : Ei(X)),
              (O = J == null ? B : Ei(J)),
              (B = new Z($, M + "leave", X, l, H)),
              (B.target = Ye),
              (B.relatedTarget = O),
              ($ = null),
              Qn(H) === D &&
                ((Z = new Z(P, M + "enter", J, l, H)),
                (Z.target = O),
                (Z.relatedTarget = Ye),
                ($ = Z)),
              (Ye = $),
              X && J)
            )
              t: {
                for (Z = X, P = J, M = 0, O = Z; O; O = Ci(O)) M++;
                for (O = 0, $ = P; $; $ = Ci($)) O++;
                for (; 0 < M - O; ) ((Z = Ci(Z)), M--);
                for (; 0 < O - M; ) ((P = Ci(P)), O--);
                for (; M--; ) {
                  if (Z === P || (P !== null && Z === P.alternate)) break t;
                  ((Z = Ci(Z)), (P = Ci(P)));
                }
                Z = null;
              }
            else Z = null;
            (X !== null && Ru(V, B, X, Z, !1),
              J !== null && Ye !== null && Ru(V, Ye, J, Z, !0));
          }
        }
        e: {
          if (
            ((B = D ? Ei(D) : window),
            (X = B.nodeName && B.nodeName.toLowerCase()),
            X === "select" || (X === "input" && B.type === "file"))
          )
            var ne = Rm;
          else if (fu(B))
            if (mu) ne = zm;
            else {
              ne = Im;
              var ae = Lm;
            }
          else
            (X = B.nodeName) &&
              X.toLowerCase() === "input" &&
              (B.type === "checkbox" || B.type === "radio") &&
              (ne = Am);
          if (ne && (ne = ne(t, D))) {
            pu(V, ne, l, H);
            break e;
          }
          (ae && ae(t, B, D),
            t === "focusout" &&
              (ae = B._wrapperState) &&
              ae.controlled &&
              B.type === "number" &&
              ke(B, "number", B.value));
        }
        switch (((ae = D ? Ei(D) : window), t)) {
          case "focusin":
            (fu(ae) || ae.contentEditable === "true") &&
              ((ji = ae), (bl = D), (xs = null));
            break;
          case "focusout":
            xs = bl = ji = null;
            break;
          case "mousedown":
            jl = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((jl = !1), wu(V, l, H));
            break;
          case "selectionchange":
            if (Hm) break;
          case "keydown":
          case "keyup":
            wu(V, l, H);
        }
        var ce;
        if (_l)
          e: {
            switch (t) {
              case "compositionstart":
                var fe = "onCompositionStart";
                break e;
              case "compositionend":
                fe = "onCompositionEnd";
                break e;
              case "compositionupdate":
                fe = "onCompositionUpdate";
                break e;
            }
            fe = void 0;
          }
        else
          bi
            ? du(t, l) && (fe = "onCompositionEnd")
            : t === "keydown" &&
              l.keyCode === 229 &&
              (fe = "onCompositionStart");
        (fe &&
          (au &&
            l.locale !== "ko" &&
            (bi || fe !== "onCompositionStart"
              ? fe === "onCompositionEnd" && bi && (ce = iu())
              : ((bn = H),
                (pl = "value" in bn ? bn.value : bn.textContent),
                (bi = !0))),
          (ae = Pr(D, fe)),
          0 < ae.length &&
            ((fe = new ou(fe, t, null, l, H)),
            V.push({ event: fe, listeners: ae }),
            ce
              ? (fe.data = ce)
              : ((ce = hu(l)), ce !== null && (fe.data = ce)))),
          (ce = Em ? Pm(t, l) : Tm(t, l)) &&
            ((D = Pr(D, "onBeforeInput")),
            0 < D.length &&
              ((H = new ou("onBeforeInput", "beforeinput", null, l, H)),
              V.push({ event: H, listeners: D }),
              (H.data = ce))));
      }
      Ou(V, i);
    });
  }
  function Ss(t, i, l) {
    return { instance: t, listener: i, currentTarget: l };
  }
  function Pr(t, i) {
    for (var l = i + "Capture", u = []; t !== null; ) {
      var f = t,
        g = f.stateNode;
      (f.tag === 5 &&
        g !== null &&
        ((f = g),
        (g = is(t, l)),
        g != null && u.unshift(Ss(t, g, f)),
        (g = is(t, i)),
        g != null && u.push(Ss(t, g, f))),
        (t = t.return));
    }
    return u;
  }
  function Ci(t) {
    if (t === null) return null;
    do t = t.return;
    while (t && t.tag !== 5);
    return t || null;
  }
  function Ru(t, i, l, u, f) {
    for (var g = i._reactName, v = []; l !== null && l !== u; ) {
      var w = l,
        N = w.alternate,
        D = w.stateNode;
      if (N !== null && N === u) break;
      (w.tag === 5 &&
        D !== null &&
        ((w = D),
        f
          ? ((N = is(l, g)), N != null && v.unshift(Ss(l, N, w)))
          : f || ((N = is(l, g)), N != null && v.push(Ss(l, N, w)))),
        (l = l.return));
    }
    v.length !== 0 && t.push({ event: i, listeners: v });
  }
  var $m = /\r\n?/g,
    Ym = /\u0000|\uFFFD/g;
  function Lu(t) {
    return (typeof t == "string" ? t : "" + t)
      .replace(
        $m,
        `
`,
      )
      .replace(Ym, "");
  }
  function Tr(t, i, l) {
    if (((i = Lu(i)), Lu(t) !== i && l)) throw Error(n(425));
  }
  function Or() {}
  var Tl = null,
    Ol = null;
  function Dl(t, i) {
    return (
      t === "textarea" ||
      t === "noscript" ||
      typeof i.children == "string" ||
      typeof i.children == "number" ||
      (typeof i.dangerouslySetInnerHTML == "object" &&
        i.dangerouslySetInnerHTML !== null &&
        i.dangerouslySetInnerHTML.__html != null)
    );
  }
  var Rl = typeof setTimeout == "function" ? setTimeout : void 0,
    Km = typeof clearTimeout == "function" ? clearTimeout : void 0,
    Iu = typeof Promise == "function" ? Promise : void 0,
    Xm =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof Iu < "u"
          ? function (t) {
              return Iu.resolve(null).then(t).catch(Qm);
            }
          : Rl;
  function Qm(t) {
    setTimeout(function () {
      throw t;
    });
  }
  function Ll(t, i) {
    var l = i,
      u = 0;
    do {
      var f = l.nextSibling;
      if ((t.removeChild(l), f && f.nodeType === 8))
        if (((l = f.data), l === "/$")) {
          if (u === 0) {
            (t.removeChild(f), hs(i));
            return;
          }
          u--;
        } else (l !== "$" && l !== "$?" && l !== "$!") || u++;
      l = f;
    } while (l);
    hs(i);
  }
  function Nn(t) {
    for (; t != null; t = t.nextSibling) {
      var i = t.nodeType;
      if (i === 1 || i === 3) break;
      if (i === 8) {
        if (((i = t.data), i === "$" || i === "$!" || i === "$?")) break;
        if (i === "/$") return null;
      }
    }
    return t;
  }
  function Au(t) {
    t = t.previousSibling;
    for (var i = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "$" || l === "$!" || l === "$?") {
          if (i === 0) return t;
          i--;
        } else l === "/$" && i++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  var Mi = Math.random().toString(36).slice(2),
    Xt = "__reactFiber$" + Mi,
    ws = "__reactProps$" + Mi,
    sn = "__reactContainer$" + Mi,
    Il = "__reactEvents$" + Mi,
    Gm = "__reactListeners$" + Mi,
    qm = "__reactHandles$" + Mi;
  function Qn(t) {
    var i = t[Xt];
    if (i) return i;
    for (var l = t.parentNode; l; ) {
      if ((i = l[sn] || l[Xt])) {
        if (
          ((l = i.alternate),
          i.child !== null || (l !== null && l.child !== null))
        )
          for (t = Au(t); t !== null; ) {
            if ((l = t[Xt])) return l;
            t = Au(t);
          }
        return i;
      }
      ((t = l), (l = t.parentNode));
    }
    return null;
  }
  function bs(t) {
    return (
      (t = t[Xt] || t[sn]),
      !t || (t.tag !== 5 && t.tag !== 6 && t.tag !== 13 && t.tag !== 3)
        ? null
        : t
    );
  }
  function Ei(t) {
    if (t.tag === 5 || t.tag === 6) return t.stateNode;
    throw Error(n(33));
  }
  function Dr(t) {
    return t[ws] || null;
  }
  var Al = [],
    Pi = -1;
  function Cn(t) {
    return { current: t };
  }
  function ze(t) {
    0 > Pi || ((t.current = Al[Pi]), (Al[Pi] = null), Pi--);
  }
  function Le(t, i) {
    (Pi++, (Al[Pi] = t.current), (t.current = i));
  }
  var Mn = {},
    rt = Cn(Mn),
    pt = Cn(!1),
    Gn = Mn;
  function Ti(t, i) {
    var l = t.type.contextTypes;
    if (!l) return Mn;
    var u = t.stateNode;
    if (u && u.__reactInternalMemoizedUnmaskedChildContext === i)
      return u.__reactInternalMemoizedMaskedChildContext;
    var f = {},
      g;
    for (g in l) f[g] = i[g];
    return (
      u &&
        ((t = t.stateNode),
        (t.__reactInternalMemoizedUnmaskedChildContext = i),
        (t.__reactInternalMemoizedMaskedChildContext = f)),
      f
    );
  }
  function mt(t) {
    return ((t = t.childContextTypes), t != null);
  }
  function Rr() {
    (ze(pt), ze(rt));
  }
  function zu(t, i, l) {
    if (rt.current !== Mn) throw Error(n(168));
    (Le(rt, i), Le(pt, l));
  }
  function Fu(t, i, l) {
    var u = t.stateNode;
    if (((i = i.childContextTypes), typeof u.getChildContext != "function"))
      return l;
    u = u.getChildContext();
    for (var f in u) if (!(f in i)) throw Error(n(108, be(t) || "Unknown", f));
    return K({}, l, u);
  }
  function Lr(t) {
    return (
      (t =
        ((t = t.stateNode) && t.__reactInternalMemoizedMergedChildContext) ||
        Mn),
      (Gn = rt.current),
      Le(rt, t),
      Le(pt, pt.current),
      !0
    );
  }
  function Bu(t, i, l) {
    var u = t.stateNode;
    if (!u) throw Error(n(169));
    (l
      ? ((t = Fu(t, i, Gn)),
        (u.__reactInternalMemoizedMergedChildContext = t),
        ze(pt),
        ze(rt),
        Le(rt, t))
      : ze(pt),
      Le(pt, l));
  }
  var rn = null,
    Ir = !1,
    zl = !1;
  function Hu(t) {
    rn === null ? (rn = [t]) : rn.push(t);
  }
  function Jm(t) {
    ((Ir = !0), Hu(t));
  }
  function En() {
    if (!zl && rn !== null) {
      zl = !0;
      var t = 0,
        i = Te;
      try {
        var l = rn;
        for (Te = 1; t < l.length; t++) {
          var u = l[t];
          do u = u(!0);
          while (u !== null);
        }
        ((rn = null), (Ir = !1));
      } catch (f) {
        throw (rn !== null && (rn = rn.slice(t + 1)), Vc(ol, En), f);
      } finally {
        ((Te = i), (zl = !1));
      }
    }
    return null;
  }
  var Oi = [],
    Di = 0,
    Ar = null,
    zr = 0,
    Pt = [],
    Tt = 0,
    qn = null,
    on = 1,
    ln = "";
  function Jn(t, i) {
    ((Oi[Di++] = zr), (Oi[Di++] = Ar), (Ar = t), (zr = i));
  }
  function Wu(t, i, l) {
    ((Pt[Tt++] = on), (Pt[Tt++] = ln), (Pt[Tt++] = qn), (qn = t));
    var u = on;
    t = ln;
    var f = 32 - At(u) - 1;
    ((u &= ~(1 << f)), (l += 1));
    var g = 32 - At(i) + f;
    if (30 < g) {
      var v = f - (f % 5);
      ((g = (u & ((1 << v) - 1)).toString(32)),
        (u >>= v),
        (f -= v),
        (on = (1 << (32 - At(i) + f)) | (l << f) | u),
        (ln = g + t));
    } else ((on = (1 << g) | (l << f) | u), (ln = t));
  }
  function Fl(t) {
    t.return !== null && (Jn(t, 1), Wu(t, 1, 0));
  }
  function Bl(t) {
    for (; t === Ar; )
      ((Ar = Oi[--Di]), (Oi[Di] = null), (zr = Oi[--Di]), (Oi[Di] = null));
    for (; t === qn; )
      ((qn = Pt[--Tt]),
        (Pt[Tt] = null),
        (ln = Pt[--Tt]),
        (Pt[Tt] = null),
        (on = Pt[--Tt]),
        (Pt[Tt] = null));
  }
  var bt = null,
    jt = null,
    Be = !1,
    Ft = null;
  function Vu(t, i) {
    var l = Lt(5, null, null, 0);
    ((l.elementType = "DELETED"),
      (l.stateNode = i),
      (l.return = t),
      (i = t.deletions),
      i === null ? ((t.deletions = [l]), (t.flags |= 16)) : i.push(l));
  }
  function Uu(t, i) {
    switch (t.tag) {
      case 5:
        var l = t.type;
        return (
          (i =
            i.nodeType !== 1 || l.toLowerCase() !== i.nodeName.toLowerCase()
              ? null
              : i),
          i !== null
            ? ((t.stateNode = i), (bt = t), (jt = Nn(i.firstChild)), !0)
            : !1
        );
      case 6:
        return (
          (i = t.pendingProps === "" || i.nodeType !== 3 ? null : i),
          i !== null ? ((t.stateNode = i), (bt = t), (jt = null), !0) : !1
        );
      case 13:
        return (
          (i = i.nodeType !== 8 ? null : i),
          i !== null
            ? ((l = qn !== null ? { id: on, overflow: ln } : null),
              (t.memoizedState = {
                dehydrated: i,
                treeContext: l,
                retryLane: 1073741824,
              }),
              (l = Lt(18, null, null, 0)),
              (l.stateNode = i),
              (l.return = t),
              (t.child = l),
              (bt = t),
              (jt = null),
              !0)
            : !1
        );
      default:
        return !1;
    }
  }
  function Hl(t) {
    return (t.mode & 1) !== 0 && (t.flags & 128) === 0;
  }
  function Wl(t) {
    if (Be) {
      var i = jt;
      if (i) {
        var l = i;
        if (!Uu(t, i)) {
          if (Hl(t)) throw Error(n(418));
          i = Nn(l.nextSibling);
          var u = bt;
          i && Uu(t, i)
            ? Vu(u, l)
            : ((t.flags = (t.flags & -4097) | 2), (Be = !1), (bt = t));
        }
      } else {
        if (Hl(t)) throw Error(n(418));
        ((t.flags = (t.flags & -4097) | 2), (Be = !1), (bt = t));
      }
    }
  }
  function $u(t) {
    for (
      t = t.return;
      t !== null && t.tag !== 5 && t.tag !== 3 && t.tag !== 13;
    )
      t = t.return;
    bt = t;
  }
  function Fr(t) {
    if (t !== bt) return !1;
    if (!Be) return ($u(t), (Be = !0), !1);
    var i;
    if (
      ((i = t.tag !== 3) &&
        !(i = t.tag !== 5) &&
        ((i = t.type),
        (i = i !== "head" && i !== "body" && !Dl(t.type, t.memoizedProps))),
      i && (i = jt))
    ) {
      if (Hl(t)) throw (Yu(), Error(n(418)));
      for (; i; ) (Vu(t, i), (i = Nn(i.nextSibling)));
    }
    if (($u(t), t.tag === 13)) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(n(317));
      e: {
        for (t = t.nextSibling, i = 0; t; ) {
          if (t.nodeType === 8) {
            var l = t.data;
            if (l === "/$") {
              if (i === 0) {
                jt = Nn(t.nextSibling);
                break e;
              }
              i--;
            } else (l !== "$" && l !== "$!" && l !== "$?") || i++;
          }
          t = t.nextSibling;
        }
        jt = null;
      }
    } else jt = bt ? Nn(t.stateNode.nextSibling) : null;
    return !0;
  }
  function Yu() {
    for (var t = jt; t; ) t = Nn(t.nextSibling);
  }
  function Ri() {
    ((jt = bt = null), (Be = !1));
  }
  function Vl(t) {
    Ft === null ? (Ft = [t]) : Ft.push(t);
  }
  var Zm = W.ReactCurrentBatchConfig;
  function js(t, i, l) {
    if (
      ((t = l.ref),
      t !== null && typeof t != "function" && typeof t != "object")
    ) {
      if (l._owner) {
        if (((l = l._owner), l)) {
          if (l.tag !== 1) throw Error(n(309));
          var u = l.stateNode;
        }
        if (!u) throw Error(n(147, t));
        var f = u,
          g = "" + t;
        return i !== null &&
          i.ref !== null &&
          typeof i.ref == "function" &&
          i.ref._stringRef === g
          ? i.ref
          : ((i = function (v) {
              var w = f.refs;
              v === null ? delete w[g] : (w[g] = v);
            }),
            (i._stringRef = g),
            i);
      }
      if (typeof t != "string") throw Error(n(284));
      if (!l._owner) throw Error(n(290, t));
    }
    return t;
  }
  function Br(t, i) {
    throw (
      (t = Object.prototype.toString.call(i)),
      Error(
        n(
          31,
          t === "[object Object]"
            ? "object with keys {" + Object.keys(i).join(", ") + "}"
            : t,
        ),
      )
    );
  }
  function Ku(t) {
    var i = t._init;
    return i(t._payload);
  }
  function Xu(t) {
    function i(P, M) {
      if (t) {
        var O = P.deletions;
        O === null ? ((P.deletions = [M]), (P.flags |= 16)) : O.push(M);
      }
    }
    function l(P, M) {
      if (!t) return null;
      for (; M !== null; ) (i(P, M), (M = M.sibling));
      return null;
    }
    function u(P, M) {
      for (P = new Map(); M !== null; )
        (M.key !== null ? P.set(M.key, M) : P.set(M.index, M), (M = M.sibling));
      return P;
    }
    function f(P, M) {
      return ((P = An(P, M)), (P.index = 0), (P.sibling = null), P);
    }
    function g(P, M, O) {
      return (
        (P.index = O),
        t
          ? ((O = P.alternate),
            O !== null
              ? ((O = O.index), O < M ? ((P.flags |= 2), M) : O)
              : ((P.flags |= 2), M))
          : ((P.flags |= 1048576), M)
      );
    }
    function v(P) {
      return (t && P.alternate === null && (P.flags |= 2), P);
    }
    function w(P, M, O, $) {
      return M === null || M.tag !== 6
        ? ((M = Ra(O, P.mode, $)), (M.return = P), M)
        : ((M = f(M, O)), (M.return = P), M);
    }
    function N(P, M, O, $) {
      var ne = O.type;
      return ne === R
        ? H(P, M, O.props.children, $, O.key)
        : M !== null &&
            (M.elementType === ne ||
              (typeof ne == "object" &&
                ne !== null &&
                ne.$$typeof === ge &&
                Ku(ne) === M.type))
          ? (($ = f(M, O.props)), ($.ref = js(P, M, O)), ($.return = P), $)
          : (($ = uo(O.type, O.key, O.props, null, P.mode, $)),
            ($.ref = js(P, M, O)),
            ($.return = P),
            $);
    }
    function D(P, M, O, $) {
      return M === null ||
        M.tag !== 4 ||
        M.stateNode.containerInfo !== O.containerInfo ||
        M.stateNode.implementation !== O.implementation
        ? ((M = La(O, P.mode, $)), (M.return = P), M)
        : ((M = f(M, O.children || [])), (M.return = P), M);
    }
    function H(P, M, O, $, ne) {
      return M === null || M.tag !== 7
        ? ((M = oi(O, P.mode, $, ne)), (M.return = P), M)
        : ((M = f(M, O)), (M.return = P), M);
    }
    function V(P, M, O) {
      if ((typeof M == "string" && M !== "") || typeof M == "number")
        return ((M = Ra("" + M, P.mode, O)), (M.return = P), M);
      if (typeof M == "object" && M !== null) {
        switch (M.$$typeof) {
          case z:
            return (
              (O = uo(M.type, M.key, M.props, null, P.mode, O)),
              (O.ref = js(P, null, M)),
              (O.return = P),
              O
            );
          case U:
            return ((M = La(M, P.mode, O)), (M.return = P), M);
          case ge:
            var $ = M._init;
            return V(P, $(M._payload), O);
        }
        if (nn(M) || ee(M))
          return ((M = oi(M, P.mode, O, null)), (M.return = P), M);
        Br(P, M);
      }
      return null;
    }
    function B(P, M, O, $) {
      var ne = M !== null ? M.key : null;
      if ((typeof O == "string" && O !== "") || typeof O == "number")
        return ne !== null ? null : w(P, M, "" + O, $);
      if (typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case z:
            return O.key === ne ? N(P, M, O, $) : null;
          case U:
            return O.key === ne ? D(P, M, O, $) : null;
          case ge:
            return ((ne = O._init), B(P, M, ne(O._payload), $));
        }
        if (nn(O) || ee(O)) return ne !== null ? null : H(P, M, O, $, null);
        Br(P, O);
      }
      return null;
    }
    function X(P, M, O, $, ne) {
      if ((typeof $ == "string" && $ !== "") || typeof $ == "number")
        return ((P = P.get(O) || null), w(M, P, "" + $, ne));
      if (typeof $ == "object" && $ !== null) {
        switch ($.$$typeof) {
          case z:
            return (
              (P = P.get($.key === null ? O : $.key) || null),
              N(M, P, $, ne)
            );
          case U:
            return (
              (P = P.get($.key === null ? O : $.key) || null),
              D(M, P, $, ne)
            );
          case ge:
            var ae = $._init;
            return X(P, M, O, ae($._payload), ne);
        }
        if (nn($) || ee($))
          return ((P = P.get(O) || null), H(M, P, $, ne, null));
        Br(M, $);
      }
      return null;
    }
    function J(P, M, O, $) {
      for (
        var ne = null, ae = null, ce = M, fe = (M = 0), tt = null;
        ce !== null && fe < O.length;
        fe++
      ) {
        ce.index > fe ? ((tt = ce), (ce = null)) : (tt = ce.sibling);
        var Ce = B(P, ce, O[fe], $);
        if (Ce === null) {
          ce === null && (ce = tt);
          break;
        }
        (t && ce && Ce.alternate === null && i(P, ce),
          (M = g(Ce, M, fe)),
          ae === null ? (ne = Ce) : (ae.sibling = Ce),
          (ae = Ce),
          (ce = tt));
      }
      if (fe === O.length) return (l(P, ce), Be && Jn(P, fe), ne);
      if (ce === null) {
        for (; fe < O.length; fe++)
          ((ce = V(P, O[fe], $)),
            ce !== null &&
              ((M = g(ce, M, fe)),
              ae === null ? (ne = ce) : (ae.sibling = ce),
              (ae = ce)));
        return (Be && Jn(P, fe), ne);
      }
      for (ce = u(P, ce); fe < O.length; fe++)
        ((tt = X(ce, P, fe, O[fe], $)),
          tt !== null &&
            (t &&
              tt.alternate !== null &&
              ce.delete(tt.key === null ? fe : tt.key),
            (M = g(tt, M, fe)),
            ae === null ? (ne = tt) : (ae.sibling = tt),
            (ae = tt)));
      return (
        t &&
          ce.forEach(function (zn) {
            return i(P, zn);
          }),
        Be && Jn(P, fe),
        ne
      );
    }
    function Z(P, M, O, $) {
      var ne = ee(O);
      if (typeof ne != "function") throw Error(n(150));
      if (((O = ne.call(O)), O == null)) throw Error(n(151));
      for (
        var ae = (ne = null), ce = M, fe = (M = 0), tt = null, Ce = O.next();
        ce !== null && !Ce.done;
        fe++, Ce = O.next()
      ) {
        ce.index > fe ? ((tt = ce), (ce = null)) : (tt = ce.sibling);
        var zn = B(P, ce, Ce.value, $);
        if (zn === null) {
          ce === null && (ce = tt);
          break;
        }
        (t && ce && zn.alternate === null && i(P, ce),
          (M = g(zn, M, fe)),
          ae === null ? (ne = zn) : (ae.sibling = zn),
          (ae = zn),
          (ce = tt));
      }
      if (Ce.done) return (l(P, ce), Be && Jn(P, fe), ne);
      if (ce === null) {
        for (; !Ce.done; fe++, Ce = O.next())
          ((Ce = V(P, Ce.value, $)),
            Ce !== null &&
              ((M = g(Ce, M, fe)),
              ae === null ? (ne = Ce) : (ae.sibling = Ce),
              (ae = Ce)));
        return (Be && Jn(P, fe), ne);
      }
      for (ce = u(P, ce); !Ce.done; fe++, Ce = O.next())
        ((Ce = X(ce, P, fe, Ce.value, $)),
          Ce !== null &&
            (t &&
              Ce.alternate !== null &&
              ce.delete(Ce.key === null ? fe : Ce.key),
            (M = g(Ce, M, fe)),
            ae === null ? (ne = Ce) : (ae.sibling = Ce),
            (ae = Ce)));
      return (
        t &&
          ce.forEach(function (Og) {
            return i(P, Og);
          }),
        Be && Jn(P, fe),
        ne
      );
    }
    function Ye(P, M, O, $) {
      if (
        (typeof O == "object" &&
          O !== null &&
          O.type === R &&
          O.key === null &&
          (O = O.props.children),
        typeof O == "object" && O !== null)
      ) {
        switch (O.$$typeof) {
          case z:
            e: {
              for (var ne = O.key, ae = M; ae !== null; ) {
                if (ae.key === ne) {
                  if (((ne = O.type), ne === R)) {
                    if (ae.tag === 7) {
                      (l(P, ae.sibling),
                        (M = f(ae, O.props.children)),
                        (M.return = P),
                        (P = M));
                      break e;
                    }
                  } else if (
                    ae.elementType === ne ||
                    (typeof ne == "object" &&
                      ne !== null &&
                      ne.$$typeof === ge &&
                      Ku(ne) === ae.type)
                  ) {
                    (l(P, ae.sibling),
                      (M = f(ae, O.props)),
                      (M.ref = js(P, ae, O)),
                      (M.return = P),
                      (P = M));
                    break e;
                  }
                  l(P, ae);
                  break;
                } else i(P, ae);
                ae = ae.sibling;
              }
              O.type === R
                ? ((M = oi(O.props.children, P.mode, $, O.key)),
                  (M.return = P),
                  (P = M))
                : (($ = uo(O.type, O.key, O.props, null, P.mode, $)),
                  ($.ref = js(P, M, O)),
                  ($.return = P),
                  (P = $));
            }
            return v(P);
          case U:
            e: {
              for (ae = O.key; M !== null; ) {
                if (M.key === ae)
                  if (
                    M.tag === 4 &&
                    M.stateNode.containerInfo === O.containerInfo &&
                    M.stateNode.implementation === O.implementation
                  ) {
                    (l(P, M.sibling),
                      (M = f(M, O.children || [])),
                      (M.return = P),
                      (P = M));
                    break e;
                  } else {
                    l(P, M);
                    break;
                  }
                else i(P, M);
                M = M.sibling;
              }
              ((M = La(O, P.mode, $)), (M.return = P), (P = M));
            }
            return v(P);
          case ge:
            return ((ae = O._init), Ye(P, M, ae(O._payload), $));
        }
        if (nn(O)) return J(P, M, O, $);
        if (ee(O)) return Z(P, M, O, $);
        Br(P, O);
      }
      return (typeof O == "string" && O !== "") || typeof O == "number"
        ? ((O = "" + O),
          M !== null && M.tag === 6
            ? (l(P, M.sibling), (M = f(M, O)), (M.return = P), (P = M))
            : (l(P, M), (M = Ra(O, P.mode, $)), (M.return = P), (P = M)),
          v(P))
        : l(P, M);
    }
    return Ye;
  }
  var Li = Xu(!0),
    Qu = Xu(!1),
    Hr = Cn(null),
    Wr = null,
    Ii = null,
    Ul = null;
  function $l() {
    Ul = Ii = Wr = null;
  }
  function Yl(t) {
    var i = Hr.current;
    (ze(Hr), (t._currentValue = i));
  }
  function Kl(t, i, l) {
    for (; t !== null; ) {
      var u = t.alternate;
      if (
        ((t.childLanes & i) !== i
          ? ((t.childLanes |= i), u !== null && (u.childLanes |= i))
          : u !== null && (u.childLanes & i) !== i && (u.childLanes |= i),
        t === l)
      )
        break;
      t = t.return;
    }
  }
  function Ai(t, i) {
    ((Wr = t),
      (Ul = Ii = null),
      (t = t.dependencies),
      t !== null &&
        t.firstContext !== null &&
        ((t.lanes & i) !== 0 && (gt = !0), (t.firstContext = null)));
  }
  function Ot(t) {
    var i = t._currentValue;
    if (Ul !== t)
      if (((t = { context: t, memoizedValue: i, next: null }), Ii === null)) {
        if (Wr === null) throw Error(n(308));
        ((Ii = t), (Wr.dependencies = { lanes: 0, firstContext: t }));
      } else Ii = Ii.next = t;
    return i;
  }
  var Zn = null;
  function Xl(t) {
    Zn === null ? (Zn = [t]) : Zn.push(t);
  }
  function Gu(t, i, l, u) {
    var f = i.interleaved;
    return (
      f === null ? ((l.next = l), Xl(i)) : ((l.next = f.next), (f.next = l)),
      (i.interleaved = l),
      an(t, u)
    );
  }
  function an(t, i) {
    t.lanes |= i;
    var l = t.alternate;
    for (l !== null && (l.lanes |= i), l = t, t = t.return; t !== null; )
      ((t.childLanes |= i),
        (l = t.alternate),
        l !== null && (l.childLanes |= i),
        (l = t),
        (t = t.return));
    return l.tag === 3 ? l.stateNode : null;
  }
  var Pn = !1;
  function Ql(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, interleaved: null, lanes: 0 },
      effects: null,
    };
  }
  function qu(t, i) {
    ((t = t.updateQueue),
      i.updateQueue === t &&
        (i.updateQueue = {
          baseState: t.baseState,
          firstBaseUpdate: t.firstBaseUpdate,
          lastBaseUpdate: t.lastBaseUpdate,
          shared: t.shared,
          effects: t.effects,
        }));
  }
  function cn(t, i) {
    return {
      eventTime: t,
      lane: i,
      tag: 0,
      payload: null,
      callback: null,
      next: null,
    };
  }
  function Tn(t, i, l) {
    var u = t.updateQueue;
    if (u === null) return null;
    if (((u = u.shared), (Ne & 2) !== 0)) {
      var f = u.pending;
      return (
        f === null ? (i.next = i) : ((i.next = f.next), (f.next = i)),
        (u.pending = i),
        an(t, l)
      );
    }
    return (
      (f = u.interleaved),
      f === null ? ((i.next = i), Xl(u)) : ((i.next = f.next), (f.next = i)),
      (u.interleaved = i),
      an(t, l)
    );
  }
  function Vr(t, i, l) {
    if (
      ((i = i.updateQueue), i !== null && ((i = i.shared), (l & 4194240) !== 0))
    ) {
      var u = i.lanes;
      ((u &= t.pendingLanes), (l |= u), (i.lanes = l), cl(t, l));
    }
  }
  function Ju(t, i) {
    var l = t.updateQueue,
      u = t.alternate;
    if (u !== null && ((u = u.updateQueue), l === u)) {
      var f = null,
        g = null;
      if (((l = l.firstBaseUpdate), l !== null)) {
        do {
          var v = {
            eventTime: l.eventTime,
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: l.callback,
            next: null,
          };
          (g === null ? (f = g = v) : (g = g.next = v), (l = l.next));
        } while (l !== null);
        g === null ? (f = g = i) : (g = g.next = i);
      } else f = g = i;
      ((l = {
        baseState: u.baseState,
        firstBaseUpdate: f,
        lastBaseUpdate: g,
        shared: u.shared,
        effects: u.effects,
      }),
        (t.updateQueue = l));
      return;
    }
    ((t = l.lastBaseUpdate),
      t === null ? (l.firstBaseUpdate = i) : (t.next = i),
      (l.lastBaseUpdate = i));
  }
  function Ur(t, i, l, u) {
    var f = t.updateQueue;
    Pn = !1;
    var g = f.firstBaseUpdate,
      v = f.lastBaseUpdate,
      w = f.shared.pending;
    if (w !== null) {
      f.shared.pending = null;
      var N = w,
        D = N.next;
      ((N.next = null), v === null ? (g = D) : (v.next = D), (v = N));
      var H = t.alternate;
      H !== null &&
        ((H = H.updateQueue),
        (w = H.lastBaseUpdate),
        w !== v &&
          (w === null ? (H.firstBaseUpdate = D) : (w.next = D),
          (H.lastBaseUpdate = N)));
    }
    if (g !== null) {
      var V = f.baseState;
      ((v = 0), (H = D = N = null), (w = g));
      do {
        var B = w.lane,
          X = w.eventTime;
        if ((u & B) === B) {
          H !== null &&
            (H = H.next =
              {
                eventTime: X,
                lane: 0,
                tag: w.tag,
                payload: w.payload,
                callback: w.callback,
                next: null,
              });
          e: {
            var J = t,
              Z = w;
            switch (((B = i), (X = l), Z.tag)) {
              case 1:
                if (((J = Z.payload), typeof J == "function")) {
                  V = J.call(X, V, B);
                  break e;
                }
                V = J;
                break e;
              case 3:
                J.flags = (J.flags & -65537) | 128;
              case 0:
                if (
                  ((J = Z.payload),
                  (B = typeof J == "function" ? J.call(X, V, B) : J),
                  B == null)
                )
                  break e;
                V = K({}, V, B);
                break e;
              case 2:
                Pn = !0;
            }
          }
          w.callback !== null &&
            w.lane !== 0 &&
            ((t.flags |= 64),
            (B = f.effects),
            B === null ? (f.effects = [w]) : B.push(w));
        } else
          ((X = {
            eventTime: X,
            lane: B,
            tag: w.tag,
            payload: w.payload,
            callback: w.callback,
            next: null,
          }),
            H === null ? ((D = H = X), (N = V)) : (H = H.next = X),
            (v |= B));
        if (((w = w.next), w === null)) {
          if (((w = f.shared.pending), w === null)) break;
          ((B = w),
            (w = B.next),
            (B.next = null),
            (f.lastBaseUpdate = B),
            (f.shared.pending = null));
        }
      } while (!0);
      if (
        (H === null && (N = V),
        (f.baseState = N),
        (f.firstBaseUpdate = D),
        (f.lastBaseUpdate = H),
        (i = f.shared.interleaved),
        i !== null)
      ) {
        f = i;
        do ((v |= f.lane), (f = f.next));
        while (f !== i);
      } else g === null && (f.shared.lanes = 0);
      ((ni |= v), (t.lanes = v), (t.memoizedState = V));
    }
  }
  function Zu(t, i, l) {
    if (((t = i.effects), (i.effects = null), t !== null))
      for (i = 0; i < t.length; i++) {
        var u = t[i],
          f = u.callback;
        if (f !== null) {
          if (((u.callback = null), (u = l), typeof f != "function"))
            throw Error(n(191, f));
          f.call(u);
        }
      }
  }
  var Ns = {},
    Qt = Cn(Ns),
    Cs = Cn(Ns),
    Ms = Cn(Ns);
  function ei(t) {
    if (t === Ns) throw Error(n(174));
    return t;
  }
  function Gl(t, i) {
    switch ((Le(Ms, i), Le(Cs, t), Le(Qt, Ns), (t = i.nodeType), t)) {
      case 9:
      case 11:
        i = (i = i.documentElement) ? i.namespaceURI : se(null, "");
        break;
      default:
        ((t = t === 8 ? i.parentNode : i),
          (i = t.namespaceURI || null),
          (t = t.tagName),
          (i = se(i, t)));
    }
    (ze(Qt), Le(Qt, i));
  }
  function zi() {
    (ze(Qt), ze(Cs), ze(Ms));
  }
  function ed(t) {
    ei(Ms.current);
    var i = ei(Qt.current),
      l = se(i, t.type);
    i !== l && (Le(Cs, t), Le(Qt, l));
  }
  function ql(t) {
    Cs.current === t && (ze(Qt), ze(Cs));
  }
  var He = Cn(0);
  function $r(t) {
    for (var i = t; i !== null; ) {
      if (i.tag === 13) {
        var l = i.memoizedState;
        if (
          l !== null &&
          ((l = l.dehydrated), l === null || l.data === "$?" || l.data === "$!")
        )
          return i;
      } else if (i.tag === 19 && i.memoizedProps.revealOrder !== void 0) {
        if ((i.flags & 128) !== 0) return i;
      } else if (i.child !== null) {
        ((i.child.return = i), (i = i.child));
        continue;
      }
      if (i === t) break;
      for (; i.sibling === null; ) {
        if (i.return === null || i.return === t) return null;
        i = i.return;
      }
      ((i.sibling.return = i.return), (i = i.sibling));
    }
    return null;
  }
  var Jl = [];
  function Zl() {
    for (var t = 0; t < Jl.length; t++)
      Jl[t]._workInProgressVersionPrimary = null;
    Jl.length = 0;
  }
  var Yr = W.ReactCurrentDispatcher,
    ea = W.ReactCurrentBatchConfig,
    ti = 0,
    We = null,
    Qe = null,
    Ze = null,
    Kr = !1,
    Es = !1,
    Ps = 0,
    eg = 0;
  function ot() {
    throw Error(n(321));
  }
  function ta(t, i) {
    if (i === null) return !1;
    for (var l = 0; l < i.length && l < t.length; l++)
      if (!zt(t[l], i[l])) return !1;
    return !0;
  }
  function na(t, i, l, u, f, g) {
    if (
      ((ti = g),
      (We = i),
      (i.memoizedState = null),
      (i.updateQueue = null),
      (i.lanes = 0),
      (Yr.current = t === null || t.memoizedState === null ? sg : rg),
      (t = l(u, f)),
      Es)
    ) {
      g = 0;
      do {
        if (((Es = !1), (Ps = 0), 25 <= g)) throw Error(n(301));
        ((g += 1),
          (Ze = Qe = null),
          (i.updateQueue = null),
          (Yr.current = og),
          (t = l(u, f)));
      } while (Es);
    }
    if (
      ((Yr.current = Gr),
      (i = Qe !== null && Qe.next !== null),
      (ti = 0),
      (Ze = Qe = We = null),
      (Kr = !1),
      i)
    )
      throw Error(n(300));
    return t;
  }
  function ia() {
    var t = Ps !== 0;
    return ((Ps = 0), t);
  }
  function Gt() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return (Ze === null ? (We.memoizedState = Ze = t) : (Ze = Ze.next = t), Ze);
  }
  function Dt() {
    if (Qe === null) {
      var t = We.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Qe.next;
    var i = Ze === null ? We.memoizedState : Ze.next;
    if (i !== null) ((Ze = i), (Qe = t));
    else {
      if (t === null) throw Error(n(310));
      ((Qe = t),
        (t = {
          memoizedState: Qe.memoizedState,
          baseState: Qe.baseState,
          baseQueue: Qe.baseQueue,
          queue: Qe.queue,
          next: null,
        }),
        Ze === null ? (We.memoizedState = Ze = t) : (Ze = Ze.next = t));
    }
    return Ze;
  }
  function Ts(t, i) {
    return typeof i == "function" ? i(t) : i;
  }
  function sa(t) {
    var i = Dt(),
      l = i.queue;
    if (l === null) throw Error(n(311));
    l.lastRenderedReducer = t;
    var u = Qe,
      f = u.baseQueue,
      g = l.pending;
    if (g !== null) {
      if (f !== null) {
        var v = f.next;
        ((f.next = g.next), (g.next = v));
      }
      ((u.baseQueue = f = g), (l.pending = null));
    }
    if (f !== null) {
      ((g = f.next), (u = u.baseState));
      var w = (v = null),
        N = null,
        D = g;
      do {
        var H = D.lane;
        if ((ti & H) === H)
          (N !== null &&
            (N = N.next =
              {
                lane: 0,
                action: D.action,
                hasEagerState: D.hasEagerState,
                eagerState: D.eagerState,
                next: null,
              }),
            (u = D.hasEagerState ? D.eagerState : t(u, D.action)));
        else {
          var V = {
            lane: H,
            action: D.action,
            hasEagerState: D.hasEagerState,
            eagerState: D.eagerState,
            next: null,
          };
          (N === null ? ((w = N = V), (v = u)) : (N = N.next = V),
            (We.lanes |= H),
            (ni |= H));
        }
        D = D.next;
      } while (D !== null && D !== g);
      (N === null ? (v = u) : (N.next = w),
        zt(u, i.memoizedState) || (gt = !0),
        (i.memoizedState = u),
        (i.baseState = v),
        (i.baseQueue = N),
        (l.lastRenderedState = u));
    }
    if (((t = l.interleaved), t !== null)) {
      f = t;
      do ((g = f.lane), (We.lanes |= g), (ni |= g), (f = f.next));
      while (f !== t);
    } else f === null && (l.lanes = 0);
    return [i.memoizedState, l.dispatch];
  }
  function ra(t) {
    var i = Dt(),
      l = i.queue;
    if (l === null) throw Error(n(311));
    l.lastRenderedReducer = t;
    var u = l.dispatch,
      f = l.pending,
      g = i.memoizedState;
    if (f !== null) {
      l.pending = null;
      var v = (f = f.next);
      do ((g = t(g, v.action)), (v = v.next));
      while (v !== f);
      (zt(g, i.memoizedState) || (gt = !0),
        (i.memoizedState = g),
        i.baseQueue === null && (i.baseState = g),
        (l.lastRenderedState = g));
    }
    return [g, u];
  }
  function td() {}
  function nd(t, i) {
    var l = We,
      u = Dt(),
      f = i(),
      g = !zt(u.memoizedState, f);
    if (
      (g && ((u.memoizedState = f), (gt = !0)),
      (u = u.queue),
      oa(rd.bind(null, l, u, t), [t]),
      u.getSnapshot !== i || g || (Ze !== null && Ze.memoizedState.tag & 1))
    ) {
      if (
        ((l.flags |= 2048),
        Os(9, sd.bind(null, l, u, f, i), void 0, null),
        et === null)
      )
        throw Error(n(349));
      (ti & 30) !== 0 || id(l, i, f);
    }
    return f;
  }
  function id(t, i, l) {
    ((t.flags |= 16384),
      (t = { getSnapshot: i, value: l }),
      (i = We.updateQueue),
      i === null
        ? ((i = { lastEffect: null, stores: null }),
          (We.updateQueue = i),
          (i.stores = [t]))
        : ((l = i.stores), l === null ? (i.stores = [t]) : l.push(t)));
  }
  function sd(t, i, l, u) {
    ((i.value = l), (i.getSnapshot = u), od(i) && ld(t));
  }
  function rd(t, i, l) {
    return l(function () {
      od(i) && ld(t);
    });
  }
  function od(t) {
    var i = t.getSnapshot;
    t = t.value;
    try {
      var l = i();
      return !zt(t, l);
    } catch {
      return !0;
    }
  }
  function ld(t) {
    var i = an(t, 1);
    i !== null && Vt(i, t, 1, -1);
  }
  function ad(t) {
    var i = Gt();
    return (
      typeof t == "function" && (t = t()),
      (i.memoizedState = i.baseState = t),
      (t = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ts,
        lastRenderedState: t,
      }),
      (i.queue = t),
      (t = t.dispatch = ig.bind(null, We, t)),
      [i.memoizedState, t]
    );
  }
  function Os(t, i, l, u) {
    return (
      (t = { tag: t, create: i, destroy: l, deps: u, next: null }),
      (i = We.updateQueue),
      i === null
        ? ((i = { lastEffect: null, stores: null }),
          (We.updateQueue = i),
          (i.lastEffect = t.next = t))
        : ((l = i.lastEffect),
          l === null
            ? (i.lastEffect = t.next = t)
            : ((u = l.next), (l.next = t), (t.next = u), (i.lastEffect = t))),
      t
    );
  }
  function cd() {
    return Dt().memoizedState;
  }
  function Xr(t, i, l, u) {
    var f = Gt();
    ((We.flags |= t),
      (f.memoizedState = Os(1 | i, l, void 0, u === void 0 ? null : u)));
  }
  function Qr(t, i, l, u) {
    var f = Dt();
    u = u === void 0 ? null : u;
    var g = void 0;
    if (Qe !== null) {
      var v = Qe.memoizedState;
      if (((g = v.destroy), u !== null && ta(u, v.deps))) {
        f.memoizedState = Os(i, l, g, u);
        return;
      }
    }
    ((We.flags |= t), (f.memoizedState = Os(1 | i, l, g, u)));
  }
  function ud(t, i) {
    return Xr(8390656, 8, t, i);
  }
  function oa(t, i) {
    return Qr(2048, 8, t, i);
  }
  function dd(t, i) {
    return Qr(4, 2, t, i);
  }
  function hd(t, i) {
    return Qr(4, 4, t, i);
  }
  function fd(t, i) {
    if (typeof i == "function")
      return (
        (t = t()),
        i(t),
        function () {
          i(null);
        }
      );
    if (i != null)
      return (
        (t = t()),
        (i.current = t),
        function () {
          i.current = null;
        }
      );
  }
  function pd(t, i, l) {
    return (
      (l = l != null ? l.concat([t]) : null),
      Qr(4, 4, fd.bind(null, i, t), l)
    );
  }
  function la() {}
  function md(t, i) {
    var l = Dt();
    i = i === void 0 ? null : i;
    var u = l.memoizedState;
    return u !== null && i !== null && ta(i, u[1])
      ? u[0]
      : ((l.memoizedState = [t, i]), t);
  }
  function gd(t, i) {
    var l = Dt();
    i = i === void 0 ? null : i;
    var u = l.memoizedState;
    return u !== null && i !== null && ta(i, u[1])
      ? u[0]
      : ((t = t()), (l.memoizedState = [t, i]), t);
  }
  function yd(t, i, l) {
    return (ti & 21) === 0
      ? (t.baseState && ((t.baseState = !1), (gt = !0)), (t.memoizedState = l))
      : (zt(l, i) ||
          ((l = Kc()), (We.lanes |= l), (ni |= l), (t.baseState = !0)),
        i);
  }
  function tg(t, i) {
    var l = Te;
    ((Te = l !== 0 && 4 > l ? l : 4), t(!0));
    var u = ea.transition;
    ea.transition = {};
    try {
      (t(!1), i());
    } finally {
      ((Te = l), (ea.transition = u));
    }
  }
  function vd() {
    return Dt().memoizedState;
  }
  function ng(t, i, l) {
    var u = Ln(t);
    if (
      ((l = {
        lane: u,
        action: l,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      xd(t))
    )
      _d(i, l);
    else if (((l = Gu(t, i, l, u)), l !== null)) {
      var f = ht();
      (Vt(l, t, u, f), kd(l, i, u));
    }
  }
  function ig(t, i, l) {
    var u = Ln(t),
      f = {
        lane: u,
        action: l,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
    if (xd(t)) _d(i, f);
    else {
      var g = t.alternate;
      if (
        t.lanes === 0 &&
        (g === null || g.lanes === 0) &&
        ((g = i.lastRenderedReducer), g !== null)
      )
        try {
          var v = i.lastRenderedState,
            w = g(v, l);
          if (((f.hasEagerState = !0), (f.eagerState = w), zt(w, v))) {
            var N = i.interleaved;
            (N === null
              ? ((f.next = f), Xl(i))
              : ((f.next = N.next), (N.next = f)),
              (i.interleaved = f));
            return;
          }
        } catch {
        } finally {
        }
      ((l = Gu(t, i, f, u)),
        l !== null && ((f = ht()), Vt(l, t, u, f), kd(l, i, u)));
    }
  }
  function xd(t) {
    var i = t.alternate;
    return t === We || (i !== null && i === We);
  }
  function _d(t, i) {
    Es = Kr = !0;
    var l = t.pending;
    (l === null ? (i.next = i) : ((i.next = l.next), (l.next = i)),
      (t.pending = i));
  }
  function kd(t, i, l) {
    if ((l & 4194240) !== 0) {
      var u = i.lanes;
      ((u &= t.pendingLanes), (l |= u), (i.lanes = l), cl(t, l));
    }
  }
  var Gr = {
      readContext: Ot,
      useCallback: ot,
      useContext: ot,
      useEffect: ot,
      useImperativeHandle: ot,
      useInsertionEffect: ot,
      useLayoutEffect: ot,
      useMemo: ot,
      useReducer: ot,
      useRef: ot,
      useState: ot,
      useDebugValue: ot,
      useDeferredValue: ot,
      useTransition: ot,
      useMutableSource: ot,
      useSyncExternalStore: ot,
      useId: ot,
      unstable_isNewReconciler: !1,
    },
    sg = {
      readContext: Ot,
      useCallback: function (t, i) {
        return ((Gt().memoizedState = [t, i === void 0 ? null : i]), t);
      },
      useContext: Ot,
      useEffect: ud,
      useImperativeHandle: function (t, i, l) {
        return (
          (l = l != null ? l.concat([t]) : null),
          Xr(4194308, 4, fd.bind(null, i, t), l)
        );
      },
      useLayoutEffect: function (t, i) {
        return Xr(4194308, 4, t, i);
      },
      useInsertionEffect: function (t, i) {
        return Xr(4, 2, t, i);
      },
      useMemo: function (t, i) {
        var l = Gt();
        return (
          (i = i === void 0 ? null : i),
          (t = t()),
          (l.memoizedState = [t, i]),
          t
        );
      },
      useReducer: function (t, i, l) {
        var u = Gt();
        return (
          (i = l !== void 0 ? l(i) : i),
          (u.memoizedState = u.baseState = i),
          (t = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: t,
            lastRenderedState: i,
          }),
          (u.queue = t),
          (t = t.dispatch = ng.bind(null, We, t)),
          [u.memoizedState, t]
        );
      },
      useRef: function (t) {
        var i = Gt();
        return ((t = { current: t }), (i.memoizedState = t));
      },
      useState: ad,
      useDebugValue: la,
      useDeferredValue: function (t) {
        return (Gt().memoizedState = t);
      },
      useTransition: function () {
        var t = ad(!1),
          i = t[0];
        return ((t = tg.bind(null, t[1])), (Gt().memoizedState = t), [i, t]);
      },
      useMutableSource: function () {},
      useSyncExternalStore: function (t, i, l) {
        var u = We,
          f = Gt();
        if (Be) {
          if (l === void 0) throw Error(n(407));
          l = l();
        } else {
          if (((l = i()), et === null)) throw Error(n(349));
          (ti & 30) !== 0 || id(u, i, l);
        }
        f.memoizedState = l;
        var g = { value: l, getSnapshot: i };
        return (
          (f.queue = g),
          ud(rd.bind(null, u, g, t), [t]),
          (u.flags |= 2048),
          Os(9, sd.bind(null, u, g, l, i), void 0, null),
          l
        );
      },
      useId: function () {
        var t = Gt(),
          i = et.identifierPrefix;
        if (Be) {
          var l = ln,
            u = on;
          ((l = (u & ~(1 << (32 - At(u) - 1))).toString(32) + l),
            (i = ":" + i + "R" + l),
            (l = Ps++),
            0 < l && (i += "H" + l.toString(32)),
            (i += ":"));
        } else ((l = eg++), (i = ":" + i + "r" + l.toString(32) + ":"));
        return (t.memoizedState = i);
      },
      unstable_isNewReconciler: !1,
    },
    rg = {
      readContext: Ot,
      useCallback: md,
      useContext: Ot,
      useEffect: oa,
      useImperativeHandle: pd,
      useInsertionEffect: dd,
      useLayoutEffect: hd,
      useMemo: gd,
      useReducer: sa,
      useRef: cd,
      useState: function () {
        return sa(Ts);
      },
      useDebugValue: la,
      useDeferredValue: function (t) {
        var i = Dt();
        return yd(i, Qe.memoizedState, t);
      },
      useTransition: function () {
        var t = sa(Ts)[0],
          i = Dt().memoizedState;
        return [t, i];
      },
      useMutableSource: td,
      useSyncExternalStore: nd,
      useId: vd,
      unstable_isNewReconciler: !1,
    },
    og = {
      readContext: Ot,
      useCallback: md,
      useContext: Ot,
      useEffect: oa,
      useImperativeHandle: pd,
      useInsertionEffect: dd,
      useLayoutEffect: hd,
      useMemo: gd,
      useReducer: ra,
      useRef: cd,
      useState: function () {
        return ra(Ts);
      },
      useDebugValue: la,
      useDeferredValue: function (t) {
        var i = Dt();
        return Qe === null ? (i.memoizedState = t) : yd(i, Qe.memoizedState, t);
      },
      useTransition: function () {
        var t = ra(Ts)[0],
          i = Dt().memoizedState;
        return [t, i];
      },
      useMutableSource: td,
      useSyncExternalStore: nd,
      useId: vd,
      unstable_isNewReconciler: !1,
    };
  function Bt(t, i) {
    if (t && t.defaultProps) {
      ((i = K({}, i)), (t = t.defaultProps));
      for (var l in t) i[l] === void 0 && (i[l] = t[l]);
      return i;
    }
    return i;
  }
  function aa(t, i, l, u) {
    ((i = t.memoizedState),
      (l = l(u, i)),
      (l = l == null ? i : K({}, i, l)),
      (t.memoizedState = l),
      t.lanes === 0 && (t.updateQueue.baseState = l));
  }
  var qr = {
    isMounted: function (t) {
      return (t = t._reactInternals) ? Xn(t) === t : !1;
    },
    enqueueSetState: function (t, i, l) {
      t = t._reactInternals;
      var u = ht(),
        f = Ln(t),
        g = cn(u, f);
      ((g.payload = i),
        l != null && (g.callback = l),
        (i = Tn(t, g, f)),
        i !== null && (Vt(i, t, f, u), Vr(i, t, f)));
    },
    enqueueReplaceState: function (t, i, l) {
      t = t._reactInternals;
      var u = ht(),
        f = Ln(t),
        g = cn(u, f);
      ((g.tag = 1),
        (g.payload = i),
        l != null && (g.callback = l),
        (i = Tn(t, g, f)),
        i !== null && (Vt(i, t, f, u), Vr(i, t, f)));
    },
    enqueueForceUpdate: function (t, i) {
      t = t._reactInternals;
      var l = ht(),
        u = Ln(t),
        f = cn(l, u);
      ((f.tag = 2),
        i != null && (f.callback = i),
        (i = Tn(t, f, u)),
        i !== null && (Vt(i, t, u, l), Vr(i, t, u)));
    },
  };
  function Sd(t, i, l, u, f, g, v) {
    return (
      (t = t.stateNode),
      typeof t.shouldComponentUpdate == "function"
        ? t.shouldComponentUpdate(u, g, v)
        : i.prototype && i.prototype.isPureReactComponent
          ? !vs(l, u) || !vs(f, g)
          : !0
    );
  }
  function wd(t, i, l) {
    var u = !1,
      f = Mn,
      g = i.contextType;
    return (
      typeof g == "object" && g !== null
        ? (g = Ot(g))
        : ((f = mt(i) ? Gn : rt.current),
          (u = i.contextTypes),
          (g = (u = u != null) ? Ti(t, f) : Mn)),
      (i = new i(l, g)),
      (t.memoizedState =
        i.state !== null && i.state !== void 0 ? i.state : null),
      (i.updater = qr),
      (t.stateNode = i),
      (i._reactInternals = t),
      u &&
        ((t = t.stateNode),
        (t.__reactInternalMemoizedUnmaskedChildContext = f),
        (t.__reactInternalMemoizedMaskedChildContext = g)),
      i
    );
  }
  function bd(t, i, l, u) {
    ((t = i.state),
      typeof i.componentWillReceiveProps == "function" &&
        i.componentWillReceiveProps(l, u),
      typeof i.UNSAFE_componentWillReceiveProps == "function" &&
        i.UNSAFE_componentWillReceiveProps(l, u),
      i.state !== t && qr.enqueueReplaceState(i, i.state, null));
  }
  function ca(t, i, l, u) {
    var f = t.stateNode;
    ((f.props = l), (f.state = t.memoizedState), (f.refs = {}), Ql(t));
    var g = i.contextType;
    (typeof g == "object" && g !== null
      ? (f.context = Ot(g))
      : ((g = mt(i) ? Gn : rt.current), (f.context = Ti(t, g))),
      (f.state = t.memoizedState),
      (g = i.getDerivedStateFromProps),
      typeof g == "function" && (aa(t, i, g, l), (f.state = t.memoizedState)),
      typeof i.getDerivedStateFromProps == "function" ||
        typeof f.getSnapshotBeforeUpdate == "function" ||
        (typeof f.UNSAFE_componentWillMount != "function" &&
          typeof f.componentWillMount != "function") ||
        ((i = f.state),
        typeof f.componentWillMount == "function" && f.componentWillMount(),
        typeof f.UNSAFE_componentWillMount == "function" &&
          f.UNSAFE_componentWillMount(),
        i !== f.state && qr.enqueueReplaceState(f, f.state, null),
        Ur(t, l, f, u),
        (f.state = t.memoizedState)),
      typeof f.componentDidMount == "function" && (t.flags |= 4194308));
  }
  function Fi(t, i) {
    try {
      var l = "",
        u = i;
      do ((l += de(u)), (u = u.return));
      while (u);
      var f = l;
    } catch (g) {
      f =
        `
Error generating stack: ` +
        g.message +
        `
` +
        g.stack;
    }
    return { value: t, source: i, stack: f, digest: null };
  }
  function ua(t, i, l) {
    return { value: t, source: null, stack: l ?? null, digest: i ?? null };
  }
  function da(t, i) {
    try {
      console.error(i.value);
    } catch (l) {
      setTimeout(function () {
        throw l;
      });
    }
  }
  var lg = typeof WeakMap == "function" ? WeakMap : Map;
  function jd(t, i, l) {
    ((l = cn(-1, l)), (l.tag = 3), (l.payload = { element: null }));
    var u = i.value;
    return (
      (l.callback = function () {
        (so || ((so = !0), (Na = u)), da(t, i));
      }),
      l
    );
  }
  function Nd(t, i, l) {
    ((l = cn(-1, l)), (l.tag = 3));
    var u = t.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var f = i.value;
      ((l.payload = function () {
        return u(f);
      }),
        (l.callback = function () {
          da(t, i);
        }));
    }
    var g = t.stateNode;
    return (
      g !== null &&
        typeof g.componentDidCatch == "function" &&
        (l.callback = function () {
          (da(t, i),
            typeof u != "function" &&
              (Dn === null ? (Dn = new Set([this])) : Dn.add(this)));
          var v = i.stack;
          this.componentDidCatch(i.value, {
            componentStack: v !== null ? v : "",
          });
        }),
      l
    );
  }
  function Cd(t, i, l) {
    var u = t.pingCache;
    if (u === null) {
      u = t.pingCache = new lg();
      var f = new Set();
      u.set(i, f);
    } else ((f = u.get(i)), f === void 0 && ((f = new Set()), u.set(i, f)));
    f.has(l) || (f.add(l), (t = kg.bind(null, t, i, l)), i.then(t, t));
  }
  function Md(t) {
    do {
      var i;
      if (
        ((i = t.tag === 13) &&
          ((i = t.memoizedState),
          (i = i !== null ? i.dehydrated !== null : !0)),
        i)
      )
        return t;
      t = t.return;
    } while (t !== null);
    return null;
  }
  function Ed(t, i, l, u, f) {
    return (t.mode & 1) === 0
      ? (t === i
          ? (t.flags |= 65536)
          : ((t.flags |= 128),
            (l.flags |= 131072),
            (l.flags &= -52805),
            l.tag === 1 &&
              (l.alternate === null
                ? (l.tag = 17)
                : ((i = cn(-1, 1)), (i.tag = 2), Tn(l, i, 1))),
            (l.lanes |= 1)),
        t)
      : ((t.flags |= 65536), (t.lanes = f), t);
  }
  var ag = W.ReactCurrentOwner,
    gt = !1;
  function dt(t, i, l, u) {
    i.child = t === null ? Qu(i, null, l, u) : Li(i, t.child, l, u);
  }
  function Pd(t, i, l, u, f) {
    l = l.render;
    var g = i.ref;
    return (
      Ai(i, f),
      (u = na(t, i, l, u, g, f)),
      (l = ia()),
      t !== null && !gt
        ? ((i.updateQueue = t.updateQueue),
          (i.flags &= -2053),
          (t.lanes &= ~f),
          un(t, i, f))
        : (Be && l && Fl(i), (i.flags |= 1), dt(t, i, u, f), i.child)
    );
  }
  function Td(t, i, l, u, f) {
    if (t === null) {
      var g = l.type;
      return typeof g == "function" &&
        !Da(g) &&
        g.defaultProps === void 0 &&
        l.compare === null &&
        l.defaultProps === void 0
        ? ((i.tag = 15), (i.type = g), Od(t, i, g, u, f))
        : ((t = uo(l.type, null, u, i, i.mode, f)),
          (t.ref = i.ref),
          (t.return = i),
          (i.child = t));
    }
    if (((g = t.child), (t.lanes & f) === 0)) {
      var v = g.memoizedProps;
      if (
        ((l = l.compare), (l = l !== null ? l : vs), l(v, u) && t.ref === i.ref)
      )
        return un(t, i, f);
    }
    return (
      (i.flags |= 1),
      (t = An(g, u)),
      (t.ref = i.ref),
      (t.return = i),
      (i.child = t)
    );
  }
  function Od(t, i, l, u, f) {
    if (t !== null) {
      var g = t.memoizedProps;
      if (vs(g, u) && t.ref === i.ref)
        if (((gt = !1), (i.pendingProps = u = g), (t.lanes & f) !== 0))
          (t.flags & 131072) !== 0 && (gt = !0);
        else return ((i.lanes = t.lanes), un(t, i, f));
    }
    return ha(t, i, l, u, f);
  }
  function Dd(t, i, l) {
    var u = i.pendingProps,
      f = u.children,
      g = t !== null ? t.memoizedState : null;
    if (u.mode === "hidden")
      if ((i.mode & 1) === 0)
        ((i.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null,
        }),
          Le(Hi, Nt),
          (Nt |= l));
      else {
        if ((l & 1073741824) === 0)
          return (
            (t = g !== null ? g.baseLanes | l : l),
            (i.lanes = i.childLanes = 1073741824),
            (i.memoizedState = {
              baseLanes: t,
              cachePool: null,
              transitions: null,
            }),
            (i.updateQueue = null),
            Le(Hi, Nt),
            (Nt |= t),
            null
          );
        ((i.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null,
        }),
          (u = g !== null ? g.baseLanes : l),
          Le(Hi, Nt),
          (Nt |= u));
      }
    else
      (g !== null ? ((u = g.baseLanes | l), (i.memoizedState = null)) : (u = l),
        Le(Hi, Nt),
        (Nt |= u));
    return (dt(t, i, f, l), i.child);
  }
  function Rd(t, i) {
    var l = i.ref;
    ((t === null && l !== null) || (t !== null && t.ref !== l)) &&
      ((i.flags |= 512), (i.flags |= 2097152));
  }
  function ha(t, i, l, u, f) {
    var g = mt(l) ? Gn : rt.current;
    return (
      (g = Ti(i, g)),
      Ai(i, f),
      (l = na(t, i, l, u, g, f)),
      (u = ia()),
      t !== null && !gt
        ? ((i.updateQueue = t.updateQueue),
          (i.flags &= -2053),
          (t.lanes &= ~f),
          un(t, i, f))
        : (Be && u && Fl(i), (i.flags |= 1), dt(t, i, l, f), i.child)
    );
  }
  function Ld(t, i, l, u, f) {
    if (mt(l)) {
      var g = !0;
      Lr(i);
    } else g = !1;
    if ((Ai(i, f), i.stateNode === null))
      (Zr(t, i), wd(i, l, u), ca(i, l, u, f), (u = !0));
    else if (t === null) {
      var v = i.stateNode,
        w = i.memoizedProps;
      v.props = w;
      var N = v.context,
        D = l.contextType;
      typeof D == "object" && D !== null
        ? (D = Ot(D))
        : ((D = mt(l) ? Gn : rt.current), (D = Ti(i, D)));
      var H = l.getDerivedStateFromProps,
        V =
          typeof H == "function" ||
          typeof v.getSnapshotBeforeUpdate == "function";
      (V ||
        (typeof v.UNSAFE_componentWillReceiveProps != "function" &&
          typeof v.componentWillReceiveProps != "function") ||
        ((w !== u || N !== D) && bd(i, v, u, D)),
        (Pn = !1));
      var B = i.memoizedState;
      ((v.state = B),
        Ur(i, u, v, f),
        (N = i.memoizedState),
        w !== u || B !== N || pt.current || Pn
          ? (typeof H == "function" && (aa(i, l, H, u), (N = i.memoizedState)),
            (w = Pn || Sd(i, l, w, u, B, N, D))
              ? (V ||
                  (typeof v.UNSAFE_componentWillMount != "function" &&
                    typeof v.componentWillMount != "function") ||
                  (typeof v.componentWillMount == "function" &&
                    v.componentWillMount(),
                  typeof v.UNSAFE_componentWillMount == "function" &&
                    v.UNSAFE_componentWillMount()),
                typeof v.componentDidMount == "function" &&
                  (i.flags |= 4194308))
              : (typeof v.componentDidMount == "function" &&
                  (i.flags |= 4194308),
                (i.memoizedProps = u),
                (i.memoizedState = N)),
            (v.props = u),
            (v.state = N),
            (v.context = D),
            (u = w))
          : (typeof v.componentDidMount == "function" && (i.flags |= 4194308),
            (u = !1)));
    } else {
      ((v = i.stateNode),
        qu(t, i),
        (w = i.memoizedProps),
        (D = i.type === i.elementType ? w : Bt(i.type, w)),
        (v.props = D),
        (V = i.pendingProps),
        (B = v.context),
        (N = l.contextType),
        typeof N == "object" && N !== null
          ? (N = Ot(N))
          : ((N = mt(l) ? Gn : rt.current), (N = Ti(i, N))));
      var X = l.getDerivedStateFromProps;
      ((H =
        typeof X == "function" ||
        typeof v.getSnapshotBeforeUpdate == "function") ||
        (typeof v.UNSAFE_componentWillReceiveProps != "function" &&
          typeof v.componentWillReceiveProps != "function") ||
        ((w !== V || B !== N) && bd(i, v, u, N)),
        (Pn = !1),
        (B = i.memoizedState),
        (v.state = B),
        Ur(i, u, v, f));
      var J = i.memoizedState;
      w !== V || B !== J || pt.current || Pn
        ? (typeof X == "function" && (aa(i, l, X, u), (J = i.memoizedState)),
          (D = Pn || Sd(i, l, D, u, B, J, N) || !1)
            ? (H ||
                (typeof v.UNSAFE_componentWillUpdate != "function" &&
                  typeof v.componentWillUpdate != "function") ||
                (typeof v.componentWillUpdate == "function" &&
                  v.componentWillUpdate(u, J, N),
                typeof v.UNSAFE_componentWillUpdate == "function" &&
                  v.UNSAFE_componentWillUpdate(u, J, N)),
              typeof v.componentDidUpdate == "function" && (i.flags |= 4),
              typeof v.getSnapshotBeforeUpdate == "function" &&
                (i.flags |= 1024))
            : (typeof v.componentDidUpdate != "function" ||
                (w === t.memoizedProps && B === t.memoizedState) ||
                (i.flags |= 4),
              typeof v.getSnapshotBeforeUpdate != "function" ||
                (w === t.memoizedProps && B === t.memoizedState) ||
                (i.flags |= 1024),
              (i.memoizedProps = u),
              (i.memoizedState = J)),
          (v.props = u),
          (v.state = J),
          (v.context = N),
          (u = D))
        : (typeof v.componentDidUpdate != "function" ||
            (w === t.memoizedProps && B === t.memoizedState) ||
            (i.flags |= 4),
          typeof v.getSnapshotBeforeUpdate != "function" ||
            (w === t.memoizedProps && B === t.memoizedState) ||
            (i.flags |= 1024),
          (u = !1));
    }
    return fa(t, i, l, u, g, f);
  }
  function fa(t, i, l, u, f, g) {
    Rd(t, i);
    var v = (i.flags & 128) !== 0;
    if (!u && !v) return (f && Bu(i, l, !1), un(t, i, g));
    ((u = i.stateNode), (ag.current = i));
    var w =
      v && typeof l.getDerivedStateFromError != "function" ? null : u.render();
    return (
      (i.flags |= 1),
      t !== null && v
        ? ((i.child = Li(i, t.child, null, g)), (i.child = Li(i, null, w, g)))
        : dt(t, i, w, g),
      (i.memoizedState = u.state),
      f && Bu(i, l, !0),
      i.child
    );
  }
  function Id(t) {
    var i = t.stateNode;
    (i.pendingContext
      ? zu(t, i.pendingContext, i.pendingContext !== i.context)
      : i.context && zu(t, i.context, !1),
      Gl(t, i.containerInfo));
  }
  function Ad(t, i, l, u, f) {
    return (Ri(), Vl(f), (i.flags |= 256), dt(t, i, l, u), i.child);
  }
  var pa = { dehydrated: null, treeContext: null, retryLane: 0 };
  function ma(t) {
    return { baseLanes: t, cachePool: null, transitions: null };
  }
  function zd(t, i, l) {
    var u = i.pendingProps,
      f = He.current,
      g = !1,
      v = (i.flags & 128) !== 0,
      w;
    if (
      ((w = v) ||
        (w = t !== null && t.memoizedState === null ? !1 : (f & 2) !== 0),
      w
        ? ((g = !0), (i.flags &= -129))
        : (t === null || t.memoizedState !== null) && (f |= 1),
      Le(He, f & 1),
      t === null)
    )
      return (
        Wl(i),
        (t = i.memoizedState),
        t !== null && ((t = t.dehydrated), t !== null)
          ? ((i.mode & 1) === 0
              ? (i.lanes = 1)
              : t.data === "$!"
                ? (i.lanes = 8)
                : (i.lanes = 1073741824),
            null)
          : ((v = u.children),
            (t = u.fallback),
            g
              ? ((u = i.mode),
                (g = i.child),
                (v = { mode: "hidden", children: v }),
                (u & 1) === 0 && g !== null
                  ? ((g.childLanes = 0), (g.pendingProps = v))
                  : (g = ho(v, u, 0, null)),
                (t = oi(t, u, l, null)),
                (g.return = i),
                (t.return = i),
                (g.sibling = t),
                (i.child = g),
                (i.child.memoizedState = ma(l)),
                (i.memoizedState = pa),
                t)
              : ga(i, v))
      );
    if (((f = t.memoizedState), f !== null && ((w = f.dehydrated), w !== null)))
      return cg(t, i, v, u, w, f, l);
    if (g) {
      ((g = u.fallback), (v = i.mode), (f = t.child), (w = f.sibling));
      var N = { mode: "hidden", children: u.children };
      return (
        (v & 1) === 0 && i.child !== f
          ? ((u = i.child),
            (u.childLanes = 0),
            (u.pendingProps = N),
            (i.deletions = null))
          : ((u = An(f, N)), (u.subtreeFlags = f.subtreeFlags & 14680064)),
        w !== null ? (g = An(w, g)) : ((g = oi(g, v, l, null)), (g.flags |= 2)),
        (g.return = i),
        (u.return = i),
        (u.sibling = g),
        (i.child = u),
        (u = g),
        (g = i.child),
        (v = t.child.memoizedState),
        (v =
          v === null
            ? ma(l)
            : {
                baseLanes: v.baseLanes | l,
                cachePool: null,
                transitions: v.transitions,
              }),
        (g.memoizedState = v),
        (g.childLanes = t.childLanes & ~l),
        (i.memoizedState = pa),
        u
      );
    }
    return (
      (g = t.child),
      (t = g.sibling),
      (u = An(g, { mode: "visible", children: u.children })),
      (i.mode & 1) === 0 && (u.lanes = l),
      (u.return = i),
      (u.sibling = null),
      t !== null &&
        ((l = i.deletions),
        l === null ? ((i.deletions = [t]), (i.flags |= 16)) : l.push(t)),
      (i.child = u),
      (i.memoizedState = null),
      u
    );
  }
  function ga(t, i) {
    return (
      (i = ho({ mode: "visible", children: i }, t.mode, 0, null)),
      (i.return = t),
      (t.child = i)
    );
  }
  function Jr(t, i, l, u) {
    return (
      u !== null && Vl(u),
      Li(i, t.child, null, l),
      (t = ga(i, i.pendingProps.children)),
      (t.flags |= 2),
      (i.memoizedState = null),
      t
    );
  }
  function cg(t, i, l, u, f, g, v) {
    if (l)
      return i.flags & 256
        ? ((i.flags &= -257), (u = ua(Error(n(422)))), Jr(t, i, v, u))
        : i.memoizedState !== null
          ? ((i.child = t.child), (i.flags |= 128), null)
          : ((g = u.fallback),
            (f = i.mode),
            (u = ho({ mode: "visible", children: u.children }, f, 0, null)),
            (g = oi(g, f, v, null)),
            (g.flags |= 2),
            (u.return = i),
            (g.return = i),
            (u.sibling = g),
            (i.child = u),
            (i.mode & 1) !== 0 && Li(i, t.child, null, v),
            (i.child.memoizedState = ma(v)),
            (i.memoizedState = pa),
            g);
    if ((i.mode & 1) === 0) return Jr(t, i, v, null);
    if (f.data === "$!") {
      if (((u = f.nextSibling && f.nextSibling.dataset), u)) var w = u.dgst;
      return (
        (u = w),
        (g = Error(n(419))),
        (u = ua(g, u, void 0)),
        Jr(t, i, v, u)
      );
    }
    if (((w = (v & t.childLanes) !== 0), gt || w)) {
      if (((u = et), u !== null)) {
        switch (v & -v) {
          case 4:
            f = 2;
            break;
          case 16:
            f = 8;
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
            f = 32;
            break;
          case 536870912:
            f = 268435456;
            break;
          default:
            f = 0;
        }
        ((f = (f & (u.suspendedLanes | v)) !== 0 ? 0 : f),
          f !== 0 &&
            f !== g.retryLane &&
            ((g.retryLane = f), an(t, f), Vt(u, t, f, -1)));
      }
      return (Oa(), (u = ua(Error(n(421)))), Jr(t, i, v, u));
    }
    return f.data === "$?"
      ? ((i.flags |= 128),
        (i.child = t.child),
        (i = Sg.bind(null, t)),
        (f._reactRetry = i),
        null)
      : ((t = g.treeContext),
        (jt = Nn(f.nextSibling)),
        (bt = i),
        (Be = !0),
        (Ft = null),
        t !== null &&
          ((Pt[Tt++] = on),
          (Pt[Tt++] = ln),
          (Pt[Tt++] = qn),
          (on = t.id),
          (ln = t.overflow),
          (qn = i)),
        (i = ga(i, u.children)),
        (i.flags |= 4096),
        i);
  }
  function Fd(t, i, l) {
    t.lanes |= i;
    var u = t.alternate;
    (u !== null && (u.lanes |= i), Kl(t.return, i, l));
  }
  function ya(t, i, l, u, f) {
    var g = t.memoizedState;
    g === null
      ? (t.memoizedState = {
          isBackwards: i,
          rendering: null,
          renderingStartTime: 0,
          last: u,
          tail: l,
          tailMode: f,
        })
      : ((g.isBackwards = i),
        (g.rendering = null),
        (g.renderingStartTime = 0),
        (g.last = u),
        (g.tail = l),
        (g.tailMode = f));
  }
  function Bd(t, i, l) {
    var u = i.pendingProps,
      f = u.revealOrder,
      g = u.tail;
    if ((dt(t, i, u.children, l), (u = He.current), (u & 2) !== 0))
      ((u = (u & 1) | 2), (i.flags |= 128));
    else {
      if (t !== null && (t.flags & 128) !== 0)
        e: for (t = i.child; t !== null; ) {
          if (t.tag === 13) t.memoizedState !== null && Fd(t, l, i);
          else if (t.tag === 19) Fd(t, l, i);
          else if (t.child !== null) {
            ((t.child.return = t), (t = t.child));
            continue;
          }
          if (t === i) break e;
          for (; t.sibling === null; ) {
            if (t.return === null || t.return === i) break e;
            t = t.return;
          }
          ((t.sibling.return = t.return), (t = t.sibling));
        }
      u &= 1;
    }
    if ((Le(He, u), (i.mode & 1) === 0)) i.memoizedState = null;
    else
      switch (f) {
        case "forwards":
          for (l = i.child, f = null; l !== null; )
            ((t = l.alternate),
              t !== null && $r(t) === null && (f = l),
              (l = l.sibling));
          ((l = f),
            l === null
              ? ((f = i.child), (i.child = null))
              : ((f = l.sibling), (l.sibling = null)),
            ya(i, !1, f, l, g));
          break;
        case "backwards":
          for (l = null, f = i.child, i.child = null; f !== null; ) {
            if (((t = f.alternate), t !== null && $r(t) === null)) {
              i.child = f;
              break;
            }
            ((t = f.sibling), (f.sibling = l), (l = f), (f = t));
          }
          ya(i, !0, l, null, g);
          break;
        case "together":
          ya(i, !1, null, null, void 0);
          break;
        default:
          i.memoizedState = null;
      }
    return i.child;
  }
  function Zr(t, i) {
    (i.mode & 1) === 0 &&
      t !== null &&
      ((t.alternate = null), (i.alternate = null), (i.flags |= 2));
  }
  function un(t, i, l) {
    if (
      (t !== null && (i.dependencies = t.dependencies),
      (ni |= i.lanes),
      (l & i.childLanes) === 0)
    )
      return null;
    if (t !== null && i.child !== t.child) throw Error(n(153));
    if (i.child !== null) {
      for (
        t = i.child, l = An(t, t.pendingProps), i.child = l, l.return = i;
        t.sibling !== null;
      )
        ((t = t.sibling),
          (l = l.sibling = An(t, t.pendingProps)),
          (l.return = i));
      l.sibling = null;
    }
    return i.child;
  }
  function ug(t, i, l) {
    switch (i.tag) {
      case 3:
        (Id(i), Ri());
        break;
      case 5:
        ed(i);
        break;
      case 1:
        mt(i.type) && Lr(i);
        break;
      case 4:
        Gl(i, i.stateNode.containerInfo);
        break;
      case 10:
        var u = i.type._context,
          f = i.memoizedProps.value;
        (Le(Hr, u._currentValue), (u._currentValue = f));
        break;
      case 13:
        if (((u = i.memoizedState), u !== null))
          return u.dehydrated !== null
            ? (Le(He, He.current & 1), (i.flags |= 128), null)
            : (l & i.child.childLanes) !== 0
              ? zd(t, i, l)
              : (Le(He, He.current & 1),
                (t = un(t, i, l)),
                t !== null ? t.sibling : null);
        Le(He, He.current & 1);
        break;
      case 19:
        if (((u = (l & i.childLanes) !== 0), (t.flags & 128) !== 0)) {
          if (u) return Bd(t, i, l);
          i.flags |= 128;
        }
        if (
          ((f = i.memoizedState),
          f !== null &&
            ((f.rendering = null), (f.tail = null), (f.lastEffect = null)),
          Le(He, He.current),
          u)
        )
          break;
        return null;
      case 22:
      case 23:
        return ((i.lanes = 0), Dd(t, i, l));
    }
    return un(t, i, l);
  }
  var Hd, va, Wd, Vd;
  ((Hd = function (t, i) {
    for (var l = i.child; l !== null; ) {
      if (l.tag === 5 || l.tag === 6) t.appendChild(l.stateNode);
      else if (l.tag !== 4 && l.child !== null) {
        ((l.child.return = l), (l = l.child));
        continue;
      }
      if (l === i) break;
      for (; l.sibling === null; ) {
        if (l.return === null || l.return === i) return;
        l = l.return;
      }
      ((l.sibling.return = l.return), (l = l.sibling));
    }
  }),
    (va = function () {}),
    (Wd = function (t, i, l, u) {
      var f = t.memoizedProps;
      if (f !== u) {
        ((t = i.stateNode), ei(Qt.current));
        var g = null;
        switch (l) {
          case "input":
            ((f = vi(t, f)), (u = vi(t, u)), (g = []));
            break;
          case "select":
            ((f = K({}, f, { value: void 0 })),
              (u = K({}, u, { value: void 0 })),
              (g = []));
            break;
          case "textarea":
            ((f = Zi(t, f)), (u = Zi(t, u)), (g = []));
            break;
          default:
            typeof f.onClick != "function" &&
              typeof u.onClick == "function" &&
              (t.onclick = Or);
        }
        Jo(l, u);
        var v;
        l = null;
        for (D in f)
          if (!u.hasOwnProperty(D) && f.hasOwnProperty(D) && f[D] != null)
            if (D === "style") {
              var w = f[D];
              for (v in w) w.hasOwnProperty(v) && (l || (l = {}), (l[v] = ""));
            } else
              D !== "dangerouslySetInnerHTML" &&
                D !== "children" &&
                D !== "suppressContentEditableWarning" &&
                D !== "suppressHydrationWarning" &&
                D !== "autoFocus" &&
                (o.hasOwnProperty(D)
                  ? g || (g = [])
                  : (g = g || []).push(D, null));
        for (D in u) {
          var N = u[D];
          if (
            ((w = f != null ? f[D] : void 0),
            u.hasOwnProperty(D) && N !== w && (N != null || w != null))
          )
            if (D === "style")
              if (w) {
                for (v in w)
                  !w.hasOwnProperty(v) ||
                    (N && N.hasOwnProperty(v)) ||
                    (l || (l = {}), (l[v] = ""));
                for (v in N)
                  N.hasOwnProperty(v) &&
                    w[v] !== N[v] &&
                    (l || (l = {}), (l[v] = N[v]));
              } else (l || (g || (g = []), g.push(D, l)), (l = N));
            else
              D === "dangerouslySetInnerHTML"
                ? ((N = N ? N.__html : void 0),
                  (w = w ? w.__html : void 0),
                  N != null && w !== N && (g = g || []).push(D, N))
                : D === "children"
                  ? (typeof N != "string" && typeof N != "number") ||
                    (g = g || []).push(D, "" + N)
                  : D !== "suppressContentEditableWarning" &&
                    D !== "suppressHydrationWarning" &&
                    (o.hasOwnProperty(D)
                      ? (N != null && D === "onScroll" && Ae("scroll", t),
                        g || w === N || (g = []))
                      : (g = g || []).push(D, N));
        }
        l && (g = g || []).push("style", l);
        var D = g;
        (i.updateQueue = D) && (i.flags |= 4);
      }
    }),
    (Vd = function (t, i, l, u) {
      l !== u && (i.flags |= 4);
    }));
  function Ds(t, i) {
    if (!Be)
      switch (t.tailMode) {
        case "hidden":
          i = t.tail;
          for (var l = null; i !== null; )
            (i.alternate !== null && (l = i), (i = i.sibling));
          l === null ? (t.tail = null) : (l.sibling = null);
          break;
        case "collapsed":
          l = t.tail;
          for (var u = null; l !== null; )
            (l.alternate !== null && (u = l), (l = l.sibling));
          u === null
            ? i || t.tail === null
              ? (t.tail = null)
              : (t.tail.sibling = null)
            : (u.sibling = null);
      }
  }
  function lt(t) {
    var i = t.alternate !== null && t.alternate.child === t.child,
      l = 0,
      u = 0;
    if (i)
      for (var f = t.child; f !== null; )
        ((l |= f.lanes | f.childLanes),
          (u |= f.subtreeFlags & 14680064),
          (u |= f.flags & 14680064),
          (f.return = t),
          (f = f.sibling));
    else
      for (f = t.child; f !== null; )
        ((l |= f.lanes | f.childLanes),
          (u |= f.subtreeFlags),
          (u |= f.flags),
          (f.return = t),
          (f = f.sibling));
    return ((t.subtreeFlags |= u), (t.childLanes = l), i);
  }
  function dg(t, i, l) {
    var u = i.pendingProps;
    switch ((Bl(i), i.tag)) {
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
        return (lt(i), null);
      case 1:
        return (mt(i.type) && Rr(), lt(i), null);
      case 3:
        return (
          (u = i.stateNode),
          zi(),
          ze(pt),
          ze(rt),
          Zl(),
          u.pendingContext &&
            ((u.context = u.pendingContext), (u.pendingContext = null)),
          (t === null || t.child === null) &&
            (Fr(i)
              ? (i.flags |= 4)
              : t === null ||
                (t.memoizedState.isDehydrated && (i.flags & 256) === 0) ||
                ((i.flags |= 1024), Ft !== null && (Ea(Ft), (Ft = null)))),
          va(t, i),
          lt(i),
          null
        );
      case 5:
        ql(i);
        var f = ei(Ms.current);
        if (((l = i.type), t !== null && i.stateNode != null))
          (Wd(t, i, l, u, f),
            t.ref !== i.ref && ((i.flags |= 512), (i.flags |= 2097152)));
        else {
          if (!u) {
            if (i.stateNode === null) throw Error(n(166));
            return (lt(i), null);
          }
          if (((t = ei(Qt.current)), Fr(i))) {
            ((u = i.stateNode), (l = i.type));
            var g = i.memoizedProps;
            switch (((u[Xt] = i), (u[ws] = g), (t = (i.mode & 1) !== 0), l)) {
              case "dialog":
                (Ae("cancel", u), Ae("close", u));
                break;
              case "iframe":
              case "object":
              case "embed":
                Ae("load", u);
                break;
              case "video":
              case "audio":
                for (f = 0; f < _s.length; f++) Ae(_s[f], u);
                break;
              case "source":
                Ae("error", u);
                break;
              case "img":
              case "image":
              case "link":
                (Ae("error", u), Ae("load", u));
                break;
              case "details":
                Ae("toggle", u);
                break;
              case "input":
                ($t(u, g), Ae("invalid", u));
                break;
              case "select":
                ((u._wrapperState = { wasMultiple: !!g.multiple }),
                  Ae("invalid", u));
                break;
              case "textarea":
                (es(u, g), Ae("invalid", u));
            }
            (Jo(l, g), (f = null));
            for (var v in g)
              if (g.hasOwnProperty(v)) {
                var w = g[v];
                v === "children"
                  ? typeof w == "string"
                    ? u.textContent !== w &&
                      (g.suppressHydrationWarning !== !0 &&
                        Tr(u.textContent, w, t),
                      (f = ["children", w]))
                    : typeof w == "number" &&
                      u.textContent !== "" + w &&
                      (g.suppressHydrationWarning !== !0 &&
                        Tr(u.textContent, w, t),
                      (f = ["children", "" + w]))
                  : o.hasOwnProperty(v) &&
                    w != null &&
                    v === "onScroll" &&
                    Ae("scroll", u);
              }
            switch (l) {
              case "input":
                (Yn(u), Kn(u, g, !0));
                break;
              case "textarea":
                (Yn(u), ns(u));
                break;
              case "select":
              case "option":
                break;
              default:
                typeof g.onClick == "function" && (u.onclick = Or);
            }
            ((u = f), (i.updateQueue = u), u !== null && (i.flags |= 4));
          } else {
            ((v = f.nodeType === 9 ? f : f.ownerDocument),
              t === "http://www.w3.org/1999/xhtml" && (t = C(l)),
              t === "http://www.w3.org/1999/xhtml"
                ? l === "script"
                  ? ((t = v.createElement("div")),
                    (t.innerHTML = "<script><\/script>"),
                    (t = t.removeChild(t.firstChild)))
                  : typeof u.is == "string"
                    ? (t = v.createElement(l, { is: u.is }))
                    : ((t = v.createElement(l)),
                      l === "select" &&
                        ((v = t),
                        u.multiple
                          ? (v.multiple = !0)
                          : u.size && (v.size = u.size)))
                : (t = v.createElementNS(t, l)),
              (t[Xt] = i),
              (t[ws] = u),
              Hd(t, i, !1, !1),
              (i.stateNode = t));
            e: {
              switch (((v = Zo(l, u)), l)) {
                case "dialog":
                  (Ae("cancel", t), Ae("close", t), (f = u));
                  break;
                case "iframe":
                case "object":
                case "embed":
                  (Ae("load", t), (f = u));
                  break;
                case "video":
                case "audio":
                  for (f = 0; f < _s.length; f++) Ae(_s[f], t);
                  f = u;
                  break;
                case "source":
                  (Ae("error", t), (f = u));
                  break;
                case "img":
                case "image":
                case "link":
                  (Ae("error", t), Ae("load", t), (f = u));
                  break;
                case "details":
                  (Ae("toggle", t), (f = u));
                  break;
                case "input":
                  ($t(t, u), (f = vi(t, u)), Ae("invalid", t));
                  break;
                case "option":
                  f = u;
                  break;
                case "select":
                  ((t._wrapperState = { wasMultiple: !!u.multiple }),
                    (f = K({}, u, { value: void 0 })),
                    Ae("invalid", t));
                  break;
                case "textarea":
                  (es(t, u), (f = Zi(t, u)), Ae("invalid", t));
                  break;
                default:
                  f = u;
              }
              (Jo(l, f), (w = f));
              for (g in w)
                if (w.hasOwnProperty(g)) {
                  var N = w[g];
                  g === "style"
                    ? Oc(t, N)
                    : g === "dangerouslySetInnerHTML"
                      ? ((N = N ? N.__html : void 0), N != null && Ue(t, N))
                      : g === "children"
                        ? typeof N == "string"
                          ? (l !== "textarea" || N !== "") && Pe(t, N)
                          : typeof N == "number" && Pe(t, "" + N)
                        : g !== "suppressContentEditableWarning" &&
                          g !== "suppressHydrationWarning" &&
                          g !== "autoFocus" &&
                          (o.hasOwnProperty(g)
                            ? N != null && g === "onScroll" && Ae("scroll", t)
                            : N != null && A(t, g, N, v));
                }
              switch (l) {
                case "input":
                  (Yn(t), Kn(t, u, !1));
                  break;
                case "textarea":
                  (Yn(t), ns(t));
                  break;
                case "option":
                  u.value != null && t.setAttribute("value", "" + xe(u.value));
                  break;
                case "select":
                  ((t.multiple = !!u.multiple),
                    (g = u.value),
                    g != null
                      ? xn(t, !!u.multiple, g, !1)
                      : u.defaultValue != null &&
                        xn(t, !!u.multiple, u.defaultValue, !0));
                  break;
                default:
                  typeof f.onClick == "function" && (t.onclick = Or);
              }
              switch (l) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  u = !!u.autoFocus;
                  break e;
                case "img":
                  u = !0;
                  break e;
                default:
                  u = !1;
              }
            }
            u && (i.flags |= 4);
          }
          i.ref !== null && ((i.flags |= 512), (i.flags |= 2097152));
        }
        return (lt(i), null);
      case 6:
        if (t && i.stateNode != null) Vd(t, i, t.memoizedProps, u);
        else {
          if (typeof u != "string" && i.stateNode === null) throw Error(n(166));
          if (((l = ei(Ms.current)), ei(Qt.current), Fr(i))) {
            if (
              ((u = i.stateNode),
              (l = i.memoizedProps),
              (u[Xt] = i),
              (g = u.nodeValue !== l) && ((t = bt), t !== null))
            )
              switch (t.tag) {
                case 3:
                  Tr(u.nodeValue, l, (t.mode & 1) !== 0);
                  break;
                case 5:
                  t.memoizedProps.suppressHydrationWarning !== !0 &&
                    Tr(u.nodeValue, l, (t.mode & 1) !== 0);
              }
            g && (i.flags |= 4);
          } else
            ((u = (l.nodeType === 9 ? l : l.ownerDocument).createTextNode(u)),
              (u[Xt] = i),
              (i.stateNode = u));
        }
        return (lt(i), null);
      case 13:
        if (
          (ze(He),
          (u = i.memoizedState),
          t === null ||
            (t.memoizedState !== null && t.memoizedState.dehydrated !== null))
        ) {
          if (Be && jt !== null && (i.mode & 1) !== 0 && (i.flags & 128) === 0)
            (Yu(), Ri(), (i.flags |= 98560), (g = !1));
          else if (((g = Fr(i)), u !== null && u.dehydrated !== null)) {
            if (t === null) {
              if (!g) throw Error(n(318));
              if (
                ((g = i.memoizedState),
                (g = g !== null ? g.dehydrated : null),
                !g)
              )
                throw Error(n(317));
              g[Xt] = i;
            } else
              (Ri(),
                (i.flags & 128) === 0 && (i.memoizedState = null),
                (i.flags |= 4));
            (lt(i), (g = !1));
          } else (Ft !== null && (Ea(Ft), (Ft = null)), (g = !0));
          if (!g) return i.flags & 65536 ? i : null;
        }
        return (i.flags & 128) !== 0
          ? ((i.lanes = l), i)
          : ((u = u !== null),
            u !== (t !== null && t.memoizedState !== null) &&
              u &&
              ((i.child.flags |= 8192),
              (i.mode & 1) !== 0 &&
                (t === null || (He.current & 1) !== 0
                  ? Ge === 0 && (Ge = 3)
                  : Oa())),
            i.updateQueue !== null && (i.flags |= 4),
            lt(i),
            null);
      case 4:
        return (
          zi(),
          va(t, i),
          t === null && ks(i.stateNode.containerInfo),
          lt(i),
          null
        );
      case 10:
        return (Yl(i.type._context), lt(i), null);
      case 17:
        return (mt(i.type) && Rr(), lt(i), null);
      case 19:
        if ((ze(He), (g = i.memoizedState), g === null)) return (lt(i), null);
        if (((u = (i.flags & 128) !== 0), (v = g.rendering), v === null))
          if (u) Ds(g, !1);
          else {
            if (Ge !== 0 || (t !== null && (t.flags & 128) !== 0))
              for (t = i.child; t !== null; ) {
                if (((v = $r(t)), v !== null)) {
                  for (
                    i.flags |= 128,
                      Ds(g, !1),
                      u = v.updateQueue,
                      u !== null && ((i.updateQueue = u), (i.flags |= 4)),
                      i.subtreeFlags = 0,
                      u = l,
                      l = i.child;
                    l !== null;
                  )
                    ((g = l),
                      (t = u),
                      (g.flags &= 14680066),
                      (v = g.alternate),
                      v === null
                        ? ((g.childLanes = 0),
                          (g.lanes = t),
                          (g.child = null),
                          (g.subtreeFlags = 0),
                          (g.memoizedProps = null),
                          (g.memoizedState = null),
                          (g.updateQueue = null),
                          (g.dependencies = null),
                          (g.stateNode = null))
                        : ((g.childLanes = v.childLanes),
                          (g.lanes = v.lanes),
                          (g.child = v.child),
                          (g.subtreeFlags = 0),
                          (g.deletions = null),
                          (g.memoizedProps = v.memoizedProps),
                          (g.memoizedState = v.memoizedState),
                          (g.updateQueue = v.updateQueue),
                          (g.type = v.type),
                          (t = v.dependencies),
                          (g.dependencies =
                            t === null
                              ? null
                              : {
                                  lanes: t.lanes,
                                  firstContext: t.firstContext,
                                })),
                      (l = l.sibling));
                  return (Le(He, (He.current & 1) | 2), i.child);
                }
                t = t.sibling;
              }
            g.tail !== null &&
              $e() > Wi &&
              ((i.flags |= 128), (u = !0), Ds(g, !1), (i.lanes = 4194304));
          }
        else {
          if (!u)
            if (((t = $r(v)), t !== null)) {
              if (
                ((i.flags |= 128),
                (u = !0),
                (l = t.updateQueue),
                l !== null && ((i.updateQueue = l), (i.flags |= 4)),
                Ds(g, !0),
                g.tail === null &&
                  g.tailMode === "hidden" &&
                  !v.alternate &&
                  !Be)
              )
                return (lt(i), null);
            } else
              2 * $e() - g.renderingStartTime > Wi &&
                l !== 1073741824 &&
                ((i.flags |= 128), (u = !0), Ds(g, !1), (i.lanes = 4194304));
          g.isBackwards
            ? ((v.sibling = i.child), (i.child = v))
            : ((l = g.last),
              l !== null ? (l.sibling = v) : (i.child = v),
              (g.last = v));
        }
        return g.tail !== null
          ? ((i = g.tail),
            (g.rendering = i),
            (g.tail = i.sibling),
            (g.renderingStartTime = $e()),
            (i.sibling = null),
            (l = He.current),
            Le(He, u ? (l & 1) | 2 : l & 1),
            i)
          : (lt(i), null);
      case 22:
      case 23:
        return (
          Ta(),
          (u = i.memoizedState !== null),
          t !== null && (t.memoizedState !== null) !== u && (i.flags |= 8192),
          u && (i.mode & 1) !== 0
            ? (Nt & 1073741824) !== 0 &&
              (lt(i), i.subtreeFlags & 6 && (i.flags |= 8192))
            : lt(i),
          null
        );
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(n(156, i.tag));
  }
  function hg(t, i) {
    switch ((Bl(i), i.tag)) {
      case 1:
        return (
          mt(i.type) && Rr(),
          (t = i.flags),
          t & 65536 ? ((i.flags = (t & -65537) | 128), i) : null
        );
      case 3:
        return (
          zi(),
          ze(pt),
          ze(rt),
          Zl(),
          (t = i.flags),
          (t & 65536) !== 0 && (t & 128) === 0
            ? ((i.flags = (t & -65537) | 128), i)
            : null
        );
      case 5:
        return (ql(i), null);
      case 13:
        if (
          (ze(He), (t = i.memoizedState), t !== null && t.dehydrated !== null)
        ) {
          if (i.alternate === null) throw Error(n(340));
          Ri();
        }
        return (
          (t = i.flags),
          t & 65536 ? ((i.flags = (t & -65537) | 128), i) : null
        );
      case 19:
        return (ze(He), null);
      case 4:
        return (zi(), null);
      case 10:
        return (Yl(i.type._context), null);
      case 22:
      case 23:
        return (Ta(), null);
      case 24:
        return null;
      default:
        return null;
    }
  }
  var eo = !1,
    at = !1,
    fg = typeof WeakSet == "function" ? WeakSet : Set,
    G = null;
  function Bi(t, i) {
    var l = t.ref;
    if (l !== null)
      if (typeof l == "function")
        try {
          l(null);
        } catch (u) {
          Ve(t, i, u);
        }
      else l.current = null;
  }
  function xa(t, i, l) {
    try {
      l();
    } catch (u) {
      Ve(t, i, u);
    }
  }
  var Ud = !1;
  function pg(t, i) {
    if (((Tl = _r), (t = Su()), wl(t))) {
      if ("selectionStart" in t)
        var l = { start: t.selectionStart, end: t.selectionEnd };
      else
        e: {
          l = ((l = t.ownerDocument) && l.defaultView) || window;
          var u = l.getSelection && l.getSelection();
          if (u && u.rangeCount !== 0) {
            l = u.anchorNode;
            var f = u.anchorOffset,
              g = u.focusNode;
            u = u.focusOffset;
            try {
              (l.nodeType, g.nodeType);
            } catch {
              l = null;
              break e;
            }
            var v = 0,
              w = -1,
              N = -1,
              D = 0,
              H = 0,
              V = t,
              B = null;
            t: for (;;) {
              for (
                var X;
                V !== l || (f !== 0 && V.nodeType !== 3) || (w = v + f),
                  V !== g || (u !== 0 && V.nodeType !== 3) || (N = v + u),
                  V.nodeType === 3 && (v += V.nodeValue.length),
                  (X = V.firstChild) !== null;
              )
                ((B = V), (V = X));
              for (;;) {
                if (V === t) break t;
                if (
                  (B === l && ++D === f && (w = v),
                  B === g && ++H === u && (N = v),
                  (X = V.nextSibling) !== null)
                )
                  break;
                ((V = B), (B = V.parentNode));
              }
              V = X;
            }
            l = w === -1 || N === -1 ? null : { start: w, end: N };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (
      Ol = { focusedElem: t, selectionRange: l }, _r = !1, G = i;
      G !== null;
    )
      if (((i = G), (t = i.child), (i.subtreeFlags & 1028) !== 0 && t !== null))
        ((t.return = i), (G = t));
      else
        for (; G !== null; ) {
          i = G;
          try {
            var J = i.alternate;
            if ((i.flags & 1024) !== 0)
              switch (i.tag) {
                case 0:
                case 11:
                case 15:
                  break;
                case 1:
                  if (J !== null) {
                    var Z = J.memoizedProps,
                      Ye = J.memoizedState,
                      P = i.stateNode,
                      M = P.getSnapshotBeforeUpdate(
                        i.elementType === i.type ? Z : Bt(i.type, Z),
                        Ye,
                      );
                    P.__reactInternalSnapshotBeforeUpdate = M;
                  }
                  break;
                case 3:
                  var O = i.stateNode.containerInfo;
                  O.nodeType === 1
                    ? (O.textContent = "")
                    : O.nodeType === 9 &&
                      O.documentElement &&
                      O.removeChild(O.documentElement);
                  break;
                case 5:
                case 6:
                case 4:
                case 17:
                  break;
                default:
                  throw Error(n(163));
              }
          } catch ($) {
            Ve(i, i.return, $);
          }
          if (((t = i.sibling), t !== null)) {
            ((t.return = i.return), (G = t));
            break;
          }
          G = i.return;
        }
    return ((J = Ud), (Ud = !1), J);
  }
  function Rs(t, i, l) {
    var u = i.updateQueue;
    if (((u = u !== null ? u.lastEffect : null), u !== null)) {
      var f = (u = u.next);
      do {
        if ((f.tag & t) === t) {
          var g = f.destroy;
          ((f.destroy = void 0), g !== void 0 && xa(i, l, g));
        }
        f = f.next;
      } while (f !== u);
    }
  }
  function to(t, i) {
    if (
      ((i = i.updateQueue), (i = i !== null ? i.lastEffect : null), i !== null)
    ) {
      var l = (i = i.next);
      do {
        if ((l.tag & t) === t) {
          var u = l.create;
          l.destroy = u();
        }
        l = l.next;
      } while (l !== i);
    }
  }
  function _a(t) {
    var i = t.ref;
    if (i !== null) {
      var l = t.stateNode;
      switch (t.tag) {
        case 5:
          t = l;
          break;
        default:
          t = l;
      }
      typeof i == "function" ? i(t) : (i.current = t);
    }
  }
  function $d(t) {
    var i = t.alternate;
    (i !== null && ((t.alternate = null), $d(i)),
      (t.child = null),
      (t.deletions = null),
      (t.sibling = null),
      t.tag === 5 &&
        ((i = t.stateNode),
        i !== null &&
          (delete i[Xt],
          delete i[ws],
          delete i[Il],
          delete i[Gm],
          delete i[qm])),
      (t.stateNode = null),
      (t.return = null),
      (t.dependencies = null),
      (t.memoizedProps = null),
      (t.memoizedState = null),
      (t.pendingProps = null),
      (t.stateNode = null),
      (t.updateQueue = null));
  }
  function Yd(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 4;
  }
  function Kd(t) {
    e: for (;;) {
      for (; t.sibling === null; ) {
        if (t.return === null || Yd(t.return)) return null;
        t = t.return;
      }
      for (
        t.sibling.return = t.return, t = t.sibling;
        t.tag !== 5 && t.tag !== 6 && t.tag !== 18;
      ) {
        if (t.flags & 2 || t.child === null || t.tag === 4) continue e;
        ((t.child.return = t), (t = t.child));
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function ka(t, i, l) {
    var u = t.tag;
    if (u === 5 || u === 6)
      ((t = t.stateNode),
        i
          ? l.nodeType === 8
            ? l.parentNode.insertBefore(t, i)
            : l.insertBefore(t, i)
          : (l.nodeType === 8
              ? ((i = l.parentNode), i.insertBefore(t, l))
              : ((i = l), i.appendChild(t)),
            (l = l._reactRootContainer),
            l != null || i.onclick !== null || (i.onclick = Or)));
    else if (u !== 4 && ((t = t.child), t !== null))
      for (ka(t, i, l), t = t.sibling; t !== null; )
        (ka(t, i, l), (t = t.sibling));
  }
  function Sa(t, i, l) {
    var u = t.tag;
    if (u === 5 || u === 6)
      ((t = t.stateNode), i ? l.insertBefore(t, i) : l.appendChild(t));
    else if (u !== 4 && ((t = t.child), t !== null))
      for (Sa(t, i, l), t = t.sibling; t !== null; )
        (Sa(t, i, l), (t = t.sibling));
  }
  var it = null,
    Ht = !1;
  function On(t, i, l) {
    for (l = l.child; l !== null; ) (Xd(t, i, l), (l = l.sibling));
  }
  function Xd(t, i, l) {
    if (Kt && typeof Kt.onCommitFiberUnmount == "function")
      try {
        Kt.onCommitFiberUnmount(pr, l);
      } catch {}
    switch (l.tag) {
      case 5:
        at || Bi(l, i);
      case 6:
        var u = it,
          f = Ht;
        ((it = null),
          On(t, i, l),
          (it = u),
          (Ht = f),
          it !== null &&
            (Ht
              ? ((t = it),
                (l = l.stateNode),
                t.nodeType === 8
                  ? t.parentNode.removeChild(l)
                  : t.removeChild(l))
              : it.removeChild(l.stateNode)));
        break;
      case 18:
        it !== null &&
          (Ht
            ? ((t = it),
              (l = l.stateNode),
              t.nodeType === 8
                ? Ll(t.parentNode, l)
                : t.nodeType === 1 && Ll(t, l),
              hs(t))
            : Ll(it, l.stateNode));
        break;
      case 4:
        ((u = it),
          (f = Ht),
          (it = l.stateNode.containerInfo),
          (Ht = !0),
          On(t, i, l),
          (it = u),
          (Ht = f));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (
          !at &&
          ((u = l.updateQueue), u !== null && ((u = u.lastEffect), u !== null))
        ) {
          f = u = u.next;
          do {
            var g = f,
              v = g.destroy;
            ((g = g.tag),
              v !== void 0 && ((g & 2) !== 0 || (g & 4) !== 0) && xa(l, i, v),
              (f = f.next));
          } while (f !== u);
        }
        On(t, i, l);
        break;
      case 1:
        if (
          !at &&
          (Bi(l, i),
          (u = l.stateNode),
          typeof u.componentWillUnmount == "function")
        )
          try {
            ((u.props = l.memoizedProps),
              (u.state = l.memoizedState),
              u.componentWillUnmount());
          } catch (w) {
            Ve(l, i, w);
          }
        On(t, i, l);
        break;
      case 21:
        On(t, i, l);
        break;
      case 22:
        l.mode & 1
          ? ((at = (u = at) || l.memoizedState !== null), On(t, i, l), (at = u))
          : On(t, i, l);
        break;
      default:
        On(t, i, l);
    }
  }
  function Qd(t) {
    var i = t.updateQueue;
    if (i !== null) {
      t.updateQueue = null;
      var l = t.stateNode;
      (l === null && (l = t.stateNode = new fg()),
        i.forEach(function (u) {
          var f = wg.bind(null, t, u);
          l.has(u) || (l.add(u), u.then(f, f));
        }));
    }
  }
  function Wt(t, i) {
    var l = i.deletions;
    if (l !== null)
      for (var u = 0; u < l.length; u++) {
        var f = l[u];
        try {
          var g = t,
            v = i,
            w = v;
          e: for (; w !== null; ) {
            switch (w.tag) {
              case 5:
                ((it = w.stateNode), (Ht = !1));
                break e;
              case 3:
                ((it = w.stateNode.containerInfo), (Ht = !0));
                break e;
              case 4:
                ((it = w.stateNode.containerInfo), (Ht = !0));
                break e;
            }
            w = w.return;
          }
          if (it === null) throw Error(n(160));
          (Xd(g, v, f), (it = null), (Ht = !1));
          var N = f.alternate;
          (N !== null && (N.return = null), (f.return = null));
        } catch (D) {
          Ve(f, i, D);
        }
      }
    if (i.subtreeFlags & 12854)
      for (i = i.child; i !== null; ) (Gd(i, t), (i = i.sibling));
  }
  function Gd(t, i) {
    var l = t.alternate,
      u = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if ((Wt(i, t), qt(t), u & 4)) {
          try {
            (Rs(3, t, t.return), to(3, t));
          } catch (Z) {
            Ve(t, t.return, Z);
          }
          try {
            Rs(5, t, t.return);
          } catch (Z) {
            Ve(t, t.return, Z);
          }
        }
        break;
      case 1:
        (Wt(i, t), qt(t), u & 512 && l !== null && Bi(l, l.return));
        break;
      case 5:
        if (
          (Wt(i, t),
          qt(t),
          u & 512 && l !== null && Bi(l, l.return),
          t.flags & 32)
        ) {
          var f = t.stateNode;
          try {
            Pe(f, "");
          } catch (Z) {
            Ve(t, t.return, Z);
          }
        }
        if (u & 4 && ((f = t.stateNode), f != null)) {
          var g = t.memoizedProps,
            v = l !== null ? l.memoizedProps : g,
            w = t.type,
            N = t.updateQueue;
          if (((t.updateQueue = null), N !== null))
            try {
              (w === "input" &&
                g.type === "radio" &&
                g.name != null &&
                Yt(f, g),
                Zo(w, v));
              var D = Zo(w, g);
              for (v = 0; v < N.length; v += 2) {
                var H = N[v],
                  V = N[v + 1];
                H === "style"
                  ? Oc(f, V)
                  : H === "dangerouslySetInnerHTML"
                    ? Ue(f, V)
                    : H === "children"
                      ? Pe(f, V)
                      : A(f, H, V, D);
              }
              switch (w) {
                case "input":
                  xi(f, g);
                  break;
                case "textarea":
                  ts(f, g);
                  break;
                case "select":
                  var B = f._wrapperState.wasMultiple;
                  f._wrapperState.wasMultiple = !!g.multiple;
                  var X = g.value;
                  X != null
                    ? xn(f, !!g.multiple, X, !1)
                    : B !== !!g.multiple &&
                      (g.defaultValue != null
                        ? xn(f, !!g.multiple, g.defaultValue, !0)
                        : xn(f, !!g.multiple, g.multiple ? [] : "", !1));
              }
              f[ws] = g;
            } catch (Z) {
              Ve(t, t.return, Z);
            }
        }
        break;
      case 6:
        if ((Wt(i, t), qt(t), u & 4)) {
          if (t.stateNode === null) throw Error(n(162));
          ((f = t.stateNode), (g = t.memoizedProps));
          try {
            f.nodeValue = g;
          } catch (Z) {
            Ve(t, t.return, Z);
          }
        }
        break;
      case 3:
        if (
          (Wt(i, t), qt(t), u & 4 && l !== null && l.memoizedState.isDehydrated)
        )
          try {
            hs(i.containerInfo);
          } catch (Z) {
            Ve(t, t.return, Z);
          }
        break;
      case 4:
        (Wt(i, t), qt(t));
        break;
      case 13:
        (Wt(i, t),
          qt(t),
          (f = t.child),
          f.flags & 8192 &&
            ((g = f.memoizedState !== null),
            (f.stateNode.isHidden = g),
            !g ||
              (f.alternate !== null && f.alternate.memoizedState !== null) ||
              (ja = $e())),
          u & 4 && Qd(t));
        break;
      case 22:
        if (
          ((H = l !== null && l.memoizedState !== null),
          t.mode & 1 ? ((at = (D = at) || H), Wt(i, t), (at = D)) : Wt(i, t),
          qt(t),
          u & 8192)
        ) {
          if (
            ((D = t.memoizedState !== null),
            (t.stateNode.isHidden = D) && !H && (t.mode & 1) !== 0)
          )
            for (G = t, H = t.child; H !== null; ) {
              for (V = G = H; G !== null; ) {
                switch (((B = G), (X = B.child), B.tag)) {
                  case 0:
                  case 11:
                  case 14:
                  case 15:
                    Rs(4, B, B.return);
                    break;
                  case 1:
                    Bi(B, B.return);
                    var J = B.stateNode;
                    if (typeof J.componentWillUnmount == "function") {
                      ((u = B), (l = B.return));
                      try {
                        ((i = u),
                          (J.props = i.memoizedProps),
                          (J.state = i.memoizedState),
                          J.componentWillUnmount());
                      } catch (Z) {
                        Ve(u, l, Z);
                      }
                    }
                    break;
                  case 5:
                    Bi(B, B.return);
                    break;
                  case 22:
                    if (B.memoizedState !== null) {
                      Zd(V);
                      continue;
                    }
                }
                X !== null ? ((X.return = B), (G = X)) : Zd(V);
              }
              H = H.sibling;
            }
          e: for (H = null, V = t; ; ) {
            if (V.tag === 5) {
              if (H === null) {
                H = V;
                try {
                  ((f = V.stateNode),
                    D
                      ? ((g = f.style),
                        typeof g.setProperty == "function"
                          ? g.setProperty("display", "none", "important")
                          : (g.display = "none"))
                      : ((w = V.stateNode),
                        (N = V.memoizedProps.style),
                        (v =
                          N != null && N.hasOwnProperty("display")
                            ? N.display
                            : null),
                        (w.style.display = Tc("display", v))));
                } catch (Z) {
                  Ve(t, t.return, Z);
                }
              }
            } else if (V.tag === 6) {
              if (H === null)
                try {
                  V.stateNode.nodeValue = D ? "" : V.memoizedProps;
                } catch (Z) {
                  Ve(t, t.return, Z);
                }
            } else if (
              ((V.tag !== 22 && V.tag !== 23) ||
                V.memoizedState === null ||
                V === t) &&
              V.child !== null
            ) {
              ((V.child.return = V), (V = V.child));
              continue;
            }
            if (V === t) break e;
            for (; V.sibling === null; ) {
              if (V.return === null || V.return === t) break e;
              (H === V && (H = null), (V = V.return));
            }
            (H === V && (H = null),
              (V.sibling.return = V.return),
              (V = V.sibling));
          }
        }
        break;
      case 19:
        (Wt(i, t), qt(t), u & 4 && Qd(t));
        break;
      case 21:
        break;
      default:
        (Wt(i, t), qt(t));
    }
  }
  function qt(t) {
    var i = t.flags;
    if (i & 2) {
      try {
        e: {
          for (var l = t.return; l !== null; ) {
            if (Yd(l)) {
              var u = l;
              break e;
            }
            l = l.return;
          }
          throw Error(n(160));
        }
        switch (u.tag) {
          case 5:
            var f = u.stateNode;
            u.flags & 32 && (Pe(f, ""), (u.flags &= -33));
            var g = Kd(t);
            Sa(t, g, f);
            break;
          case 3:
          case 4:
            var v = u.stateNode.containerInfo,
              w = Kd(t);
            ka(t, w, v);
            break;
          default:
            throw Error(n(161));
        }
      } catch (N) {
        Ve(t, t.return, N);
      }
      t.flags &= -3;
    }
    i & 4096 && (t.flags &= -4097);
  }
  function mg(t, i, l) {
    ((G = t), qd(t));
  }
  function qd(t, i, l) {
    for (var u = (t.mode & 1) !== 0; G !== null; ) {
      var f = G,
        g = f.child;
      if (f.tag === 22 && u) {
        var v = f.memoizedState !== null || eo;
        if (!v) {
          var w = f.alternate,
            N = (w !== null && w.memoizedState !== null) || at;
          w = eo;
          var D = at;
          if (((eo = v), (at = N) && !D))
            for (G = f; G !== null; )
              ((v = G),
                (N = v.child),
                v.tag === 22 && v.memoizedState !== null
                  ? eh(f)
                  : N !== null
                    ? ((N.return = v), (G = N))
                    : eh(f));
          for (; g !== null; ) ((G = g), qd(g), (g = g.sibling));
          ((G = f), (eo = w), (at = D));
        }
        Jd(t);
      } else
        (f.subtreeFlags & 8772) !== 0 && g !== null
          ? ((g.return = f), (G = g))
          : Jd(t);
    }
  }
  function Jd(t) {
    for (; G !== null; ) {
      var i = G;
      if ((i.flags & 8772) !== 0) {
        var l = i.alternate;
        try {
          if ((i.flags & 8772) !== 0)
            switch (i.tag) {
              case 0:
              case 11:
              case 15:
                at || to(5, i);
                break;
              case 1:
                var u = i.stateNode;
                if (i.flags & 4 && !at)
                  if (l === null) u.componentDidMount();
                  else {
                    var f =
                      i.elementType === i.type
                        ? l.memoizedProps
                        : Bt(i.type, l.memoizedProps);
                    u.componentDidUpdate(
                      f,
                      l.memoizedState,
                      u.__reactInternalSnapshotBeforeUpdate,
                    );
                  }
                var g = i.updateQueue;
                g !== null && Zu(i, g, u);
                break;
              case 3:
                var v = i.updateQueue;
                if (v !== null) {
                  if (((l = null), i.child !== null))
                    switch (i.child.tag) {
                      case 5:
                        l = i.child.stateNode;
                        break;
                      case 1:
                        l = i.child.stateNode;
                    }
                  Zu(i, v, l);
                }
                break;
              case 5:
                var w = i.stateNode;
                if (l === null && i.flags & 4) {
                  l = w;
                  var N = i.memoizedProps;
                  switch (i.type) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                      N.autoFocus && l.focus();
                      break;
                    case "img":
                      N.src && (l.src = N.src);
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
                if (i.memoizedState === null) {
                  var D = i.alternate;
                  if (D !== null) {
                    var H = D.memoizedState;
                    if (H !== null) {
                      var V = H.dehydrated;
                      V !== null && hs(V);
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
                throw Error(n(163));
            }
          at || (i.flags & 512 && _a(i));
        } catch (B) {
          Ve(i, i.return, B);
        }
      }
      if (i === t) {
        G = null;
        break;
      }
      if (((l = i.sibling), l !== null)) {
        ((l.return = i.return), (G = l));
        break;
      }
      G = i.return;
    }
  }
  function Zd(t) {
    for (; G !== null; ) {
      var i = G;
      if (i === t) {
        G = null;
        break;
      }
      var l = i.sibling;
      if (l !== null) {
        ((l.return = i.return), (G = l));
        break;
      }
      G = i.return;
    }
  }
  function eh(t) {
    for (; G !== null; ) {
      var i = G;
      try {
        switch (i.tag) {
          case 0:
          case 11:
          case 15:
            var l = i.return;
            try {
              to(4, i);
            } catch (N) {
              Ve(i, l, N);
            }
            break;
          case 1:
            var u = i.stateNode;
            if (typeof u.componentDidMount == "function") {
              var f = i.return;
              try {
                u.componentDidMount();
              } catch (N) {
                Ve(i, f, N);
              }
            }
            var g = i.return;
            try {
              _a(i);
            } catch (N) {
              Ve(i, g, N);
            }
            break;
          case 5:
            var v = i.return;
            try {
              _a(i);
            } catch (N) {
              Ve(i, v, N);
            }
        }
      } catch (N) {
        Ve(i, i.return, N);
      }
      if (i === t) {
        G = null;
        break;
      }
      var w = i.sibling;
      if (w !== null) {
        ((w.return = i.return), (G = w));
        break;
      }
      G = i.return;
    }
  }
  var gg = Math.ceil,
    no = W.ReactCurrentDispatcher,
    wa = W.ReactCurrentOwner,
    Rt = W.ReactCurrentBatchConfig,
    Ne = 0,
    et = null,
    Xe = null,
    st = 0,
    Nt = 0,
    Hi = Cn(0),
    Ge = 0,
    Ls = null,
    ni = 0,
    io = 0,
    ba = 0,
    Is = null,
    yt = null,
    ja = 0,
    Wi = 1 / 0,
    dn = null,
    so = !1,
    Na = null,
    Dn = null,
    ro = !1,
    Rn = null,
    oo = 0,
    As = 0,
    Ca = null,
    lo = -1,
    ao = 0;
  function ht() {
    return (Ne & 6) !== 0 ? $e() : lo !== -1 ? lo : (lo = $e());
  }
  function Ln(t) {
    return (t.mode & 1) === 0
      ? 1
      : (Ne & 2) !== 0 && st !== 0
        ? st & -st
        : Zm.transition !== null
          ? (ao === 0 && (ao = Kc()), ao)
          : ((t = Te),
            t !== 0 ||
              ((t = window.event), (t = t === void 0 ? 16 : nu(t.type))),
            t);
  }
  function Vt(t, i, l, u) {
    if (50 < As) throw ((As = 0), (Ca = null), Error(n(185)));
    (ls(t, l, u),
      ((Ne & 2) === 0 || t !== et) &&
        (t === et && ((Ne & 2) === 0 && (io |= l), Ge === 4 && In(t, st)),
        vt(t, u),
        l === 1 &&
          Ne === 0 &&
          (i.mode & 1) === 0 &&
          ((Wi = $e() + 500), Ir && En())));
  }
  function vt(t, i) {
    var l = t.callbackNode;
    Zp(t, i);
    var u = yr(t, t === et ? st : 0);
    if (u === 0)
      (l !== null && Uc(l), (t.callbackNode = null), (t.callbackPriority = 0));
    else if (((i = u & -u), t.callbackPriority !== i)) {
      if ((l != null && Uc(l), i === 1))
        (t.tag === 0 ? Jm(nh.bind(null, t)) : Hu(nh.bind(null, t)),
          Xm(function () {
            (Ne & 6) === 0 && En();
          }),
          (l = null));
      else {
        switch (Xc(u)) {
          case 1:
            l = ol;
            break;
          case 4:
            l = $c;
            break;
          case 16:
            l = fr;
            break;
          case 536870912:
            l = Yc;
            break;
          default:
            l = fr;
        }
        l = uh(l, th.bind(null, t));
      }
      ((t.callbackPriority = i), (t.callbackNode = l));
    }
  }
  function th(t, i) {
    if (((lo = -1), (ao = 0), (Ne & 6) !== 0)) throw Error(n(327));
    var l = t.callbackNode;
    if (Vi() && t.callbackNode !== l) return null;
    var u = yr(t, t === et ? st : 0);
    if (u === 0) return null;
    if ((u & 30) !== 0 || (u & t.expiredLanes) !== 0 || i) i = co(t, u);
    else {
      i = u;
      var f = Ne;
      Ne |= 2;
      var g = sh();
      (et !== t || st !== i) && ((dn = null), (Wi = $e() + 500), si(t, i));
      do
        try {
          xg();
          break;
        } catch (w) {
          ih(t, w);
        }
      while (!0);
      ($l(),
        (no.current = g),
        (Ne = f),
        Xe !== null ? (i = 0) : ((et = null), (st = 0), (i = Ge)));
    }
    if (i !== 0) {
      if (
        (i === 2 && ((f = ll(t)), f !== 0 && ((u = f), (i = Ma(t, f)))),
        i === 1)
      )
        throw ((l = Ls), si(t, 0), In(t, u), vt(t, $e()), l);
      if (i === 6) In(t, u);
      else {
        if (
          ((f = t.current.alternate),
          (u & 30) === 0 &&
            !yg(f) &&
            ((i = co(t, u)),
            i === 2 && ((g = ll(t)), g !== 0 && ((u = g), (i = Ma(t, g)))),
            i === 1))
        )
          throw ((l = Ls), si(t, 0), In(t, u), vt(t, $e()), l);
        switch (((t.finishedWork = f), (t.finishedLanes = u), i)) {
          case 0:
          case 1:
            throw Error(n(345));
          case 2:
            ri(t, yt, dn);
            break;
          case 3:
            if (
              (In(t, u),
              (u & 130023424) === u && ((i = ja + 500 - $e()), 10 < i))
            ) {
              if (yr(t, 0) !== 0) break;
              if (((f = t.suspendedLanes), (f & u) !== u)) {
                (ht(), (t.pingedLanes |= t.suspendedLanes & f));
                break;
              }
              t.timeoutHandle = Rl(ri.bind(null, t, yt, dn), i);
              break;
            }
            ri(t, yt, dn);
            break;
          case 4:
            if ((In(t, u), (u & 4194240) === u)) break;
            for (i = t.eventTimes, f = -1; 0 < u; ) {
              var v = 31 - At(u);
              ((g = 1 << v), (v = i[v]), v > f && (f = v), (u &= ~g));
            }
            if (
              ((u = f),
              (u = $e() - u),
              (u =
                (120 > u
                  ? 120
                  : 480 > u
                    ? 480
                    : 1080 > u
                      ? 1080
                      : 1920 > u
                        ? 1920
                        : 3e3 > u
                          ? 3e3
                          : 4320 > u
                            ? 4320
                            : 1960 * gg(u / 1960)) - u),
              10 < u)
            ) {
              t.timeoutHandle = Rl(ri.bind(null, t, yt, dn), u);
              break;
            }
            ri(t, yt, dn);
            break;
          case 5:
            ri(t, yt, dn);
            break;
          default:
            throw Error(n(329));
        }
      }
    }
    return (vt(t, $e()), t.callbackNode === l ? th.bind(null, t) : null);
  }
  function Ma(t, i) {
    var l = Is;
    return (
      t.current.memoizedState.isDehydrated && (si(t, i).flags |= 256),
      (t = co(t, i)),
      t !== 2 && ((i = yt), (yt = l), i !== null && Ea(i)),
      t
    );
  }
  function Ea(t) {
    yt === null ? (yt = t) : yt.push.apply(yt, t);
  }
  function yg(t) {
    for (var i = t; ; ) {
      if (i.flags & 16384) {
        var l = i.updateQueue;
        if (l !== null && ((l = l.stores), l !== null))
          for (var u = 0; u < l.length; u++) {
            var f = l[u],
              g = f.getSnapshot;
            f = f.value;
            try {
              if (!zt(g(), f)) return !1;
            } catch {
              return !1;
            }
          }
      }
      if (((l = i.child), i.subtreeFlags & 16384 && l !== null))
        ((l.return = i), (i = l));
      else {
        if (i === t) break;
        for (; i.sibling === null; ) {
          if (i.return === null || i.return === t) return !0;
          i = i.return;
        }
        ((i.sibling.return = i.return), (i = i.sibling));
      }
    }
    return !0;
  }
  function In(t, i) {
    for (
      i &= ~ba,
        i &= ~io,
        t.suspendedLanes |= i,
        t.pingedLanes &= ~i,
        t = t.expirationTimes;
      0 < i;
    ) {
      var l = 31 - At(i),
        u = 1 << l;
      ((t[l] = -1), (i &= ~u));
    }
  }
  function nh(t) {
    if ((Ne & 6) !== 0) throw Error(n(327));
    Vi();
    var i = yr(t, 0);
    if ((i & 1) === 0) return (vt(t, $e()), null);
    var l = co(t, i);
    if (t.tag !== 0 && l === 2) {
      var u = ll(t);
      u !== 0 && ((i = u), (l = Ma(t, u)));
    }
    if (l === 1) throw ((l = Ls), si(t, 0), In(t, i), vt(t, $e()), l);
    if (l === 6) throw Error(n(345));
    return (
      (t.finishedWork = t.current.alternate),
      (t.finishedLanes = i),
      ri(t, yt, dn),
      vt(t, $e()),
      null
    );
  }
  function Pa(t, i) {
    var l = Ne;
    Ne |= 1;
    try {
      return t(i);
    } finally {
      ((Ne = l), Ne === 0 && ((Wi = $e() + 500), Ir && En()));
    }
  }
  function ii(t) {
    Rn !== null && Rn.tag === 0 && (Ne & 6) === 0 && Vi();
    var i = Ne;
    Ne |= 1;
    var l = Rt.transition,
      u = Te;
    try {
      if (((Rt.transition = null), (Te = 1), t)) return t();
    } finally {
      ((Te = u), (Rt.transition = l), (Ne = i), (Ne & 6) === 0 && En());
    }
  }
  function Ta() {
    ((Nt = Hi.current), ze(Hi));
  }
  function si(t, i) {
    ((t.finishedWork = null), (t.finishedLanes = 0));
    var l = t.timeoutHandle;
    if ((l !== -1 && ((t.timeoutHandle = -1), Km(l)), Xe !== null))
      for (l = Xe.return; l !== null; ) {
        var u = l;
        switch ((Bl(u), u.tag)) {
          case 1:
            ((u = u.type.childContextTypes), u != null && Rr());
            break;
          case 3:
            (zi(), ze(pt), ze(rt), Zl());
            break;
          case 5:
            ql(u);
            break;
          case 4:
            zi();
            break;
          case 13:
            ze(He);
            break;
          case 19:
            ze(He);
            break;
          case 10:
            Yl(u.type._context);
            break;
          case 22:
          case 23:
            Ta();
        }
        l = l.return;
      }
    if (
      ((et = t),
      (Xe = t = An(t.current, null)),
      (st = Nt = i),
      (Ge = 0),
      (Ls = null),
      (ba = io = ni = 0),
      (yt = Is = null),
      Zn !== null)
    ) {
      for (i = 0; i < Zn.length; i++)
        if (((l = Zn[i]), (u = l.interleaved), u !== null)) {
          l.interleaved = null;
          var f = u.next,
            g = l.pending;
          if (g !== null) {
            var v = g.next;
            ((g.next = f), (u.next = v));
          }
          l.pending = u;
        }
      Zn = null;
    }
    return t;
  }
  function ih(t, i) {
    do {
      var l = Xe;
      try {
        if (($l(), (Yr.current = Gr), Kr)) {
          for (var u = We.memoizedState; u !== null; ) {
            var f = u.queue;
            (f !== null && (f.pending = null), (u = u.next));
          }
          Kr = !1;
        }
        if (
          ((ti = 0),
          (Ze = Qe = We = null),
          (Es = !1),
          (Ps = 0),
          (wa.current = null),
          l === null || l.return === null)
        ) {
          ((Ge = 1), (Ls = i), (Xe = null));
          break;
        }
        e: {
          var g = t,
            v = l.return,
            w = l,
            N = i;
          if (
            ((i = st),
            (w.flags |= 32768),
            N !== null && typeof N == "object" && typeof N.then == "function")
          ) {
            var D = N,
              H = w,
              V = H.tag;
            if ((H.mode & 1) === 0 && (V === 0 || V === 11 || V === 15)) {
              var B = H.alternate;
              B
                ? ((H.updateQueue = B.updateQueue),
                  (H.memoizedState = B.memoizedState),
                  (H.lanes = B.lanes))
                : ((H.updateQueue = null), (H.memoizedState = null));
            }
            var X = Md(v);
            if (X !== null) {
              ((X.flags &= -257),
                Ed(X, v, w, g, i),
                X.mode & 1 && Cd(g, D, i),
                (i = X),
                (N = D));
              var J = i.updateQueue;
              if (J === null) {
                var Z = new Set();
                (Z.add(N), (i.updateQueue = Z));
              } else J.add(N);
              break e;
            } else {
              if ((i & 1) === 0) {
                (Cd(g, D, i), Oa());
                break e;
              }
              N = Error(n(426));
            }
          } else if (Be && w.mode & 1) {
            var Ye = Md(v);
            if (Ye !== null) {
              ((Ye.flags & 65536) === 0 && (Ye.flags |= 256),
                Ed(Ye, v, w, g, i),
                Vl(Fi(N, w)));
              break e;
            }
          }
          ((g = N = Fi(N, w)),
            Ge !== 4 && (Ge = 2),
            Is === null ? (Is = [g]) : Is.push(g),
            (g = v));
          do {
            switch (g.tag) {
              case 3:
                ((g.flags |= 65536), (i &= -i), (g.lanes |= i));
                var P = jd(g, N, i);
                Ju(g, P);
                break e;
              case 1:
                w = N;
                var M = g.type,
                  O = g.stateNode;
                if (
                  (g.flags & 128) === 0 &&
                  (typeof M.getDerivedStateFromError == "function" ||
                    (O !== null &&
                      typeof O.componentDidCatch == "function" &&
                      (Dn === null || !Dn.has(O))))
                ) {
                  ((g.flags |= 65536), (i &= -i), (g.lanes |= i));
                  var $ = Nd(g, w, i);
                  Ju(g, $);
                  break e;
                }
            }
            g = g.return;
          } while (g !== null);
        }
        oh(l);
      } catch (ne) {
        ((i = ne), Xe === l && l !== null && (Xe = l = l.return));
        continue;
      }
      break;
    } while (!0);
  }
  function sh() {
    var t = no.current;
    return ((no.current = Gr), t === null ? Gr : t);
  }
  function Oa() {
    ((Ge === 0 || Ge === 3 || Ge === 2) && (Ge = 4),
      et === null ||
        ((ni & 268435455) === 0 && (io & 268435455) === 0) ||
        In(et, st));
  }
  function co(t, i) {
    var l = Ne;
    Ne |= 2;
    var u = sh();
    (et !== t || st !== i) && ((dn = null), si(t, i));
    do
      try {
        vg();
        break;
      } catch (f) {
        ih(t, f);
      }
    while (!0);
    if (($l(), (Ne = l), (no.current = u), Xe !== null)) throw Error(n(261));
    return ((et = null), (st = 0), Ge);
  }
  function vg() {
    for (; Xe !== null; ) rh(Xe);
  }
  function xg() {
    for (; Xe !== null && !Up(); ) rh(Xe);
  }
  function rh(t) {
    var i = ch(t.alternate, t, Nt);
    ((t.memoizedProps = t.pendingProps),
      i === null ? oh(t) : (Xe = i),
      (wa.current = null));
  }
  function oh(t) {
    var i = t;
    do {
      var l = i.alternate;
      if (((t = i.return), (i.flags & 32768) === 0)) {
        if (((l = dg(l, i, Nt)), l !== null)) {
          Xe = l;
          return;
        }
      } else {
        if (((l = hg(l, i)), l !== null)) {
          ((l.flags &= 32767), (Xe = l));
          return;
        }
        if (t !== null)
          ((t.flags |= 32768), (t.subtreeFlags = 0), (t.deletions = null));
        else {
          ((Ge = 6), (Xe = null));
          return;
        }
      }
      if (((i = i.sibling), i !== null)) {
        Xe = i;
        return;
      }
      Xe = i = t;
    } while (i !== null);
    Ge === 0 && (Ge = 5);
  }
  function ri(t, i, l) {
    var u = Te,
      f = Rt.transition;
    try {
      ((Rt.transition = null), (Te = 1), _g(t, i, l, u));
    } finally {
      ((Rt.transition = f), (Te = u));
    }
    return null;
  }
  function _g(t, i, l, u) {
    do Vi();
    while (Rn !== null);
    if ((Ne & 6) !== 0) throw Error(n(327));
    l = t.finishedWork;
    var f = t.finishedLanes;
    if (l === null) return null;
    if (((t.finishedWork = null), (t.finishedLanes = 0), l === t.current))
      throw Error(n(177));
    ((t.callbackNode = null), (t.callbackPriority = 0));
    var g = l.lanes | l.childLanes;
    if (
      (em(t, g),
      t === et && ((Xe = et = null), (st = 0)),
      ((l.subtreeFlags & 2064) === 0 && (l.flags & 2064) === 0) ||
        ro ||
        ((ro = !0),
        uh(fr, function () {
          return (Vi(), null);
        })),
      (g = (l.flags & 15990) !== 0),
      (l.subtreeFlags & 15990) !== 0 || g)
    ) {
      ((g = Rt.transition), (Rt.transition = null));
      var v = Te;
      Te = 1;
      var w = Ne;
      ((Ne |= 4),
        (wa.current = null),
        pg(t, l),
        Gd(l, t),
        Bm(Ol),
        (_r = !!Tl),
        (Ol = Tl = null),
        (t.current = l),
        mg(l),
        $p(),
        (Ne = w),
        (Te = v),
        (Rt.transition = g));
    } else t.current = l;
    if (
      (ro && ((ro = !1), (Rn = t), (oo = f)),
      (g = t.pendingLanes),
      g === 0 && (Dn = null),
      Xp(l.stateNode),
      vt(t, $e()),
      i !== null)
    )
      for (u = t.onRecoverableError, l = 0; l < i.length; l++)
        ((f = i[l]), u(f.value, { componentStack: f.stack, digest: f.digest }));
    if (so) throw ((so = !1), (t = Na), (Na = null), t);
    return (
      (oo & 1) !== 0 && t.tag !== 0 && Vi(),
      (g = t.pendingLanes),
      (g & 1) !== 0 ? (t === Ca ? As++ : ((As = 0), (Ca = t))) : (As = 0),
      En(),
      null
    );
  }
  function Vi() {
    if (Rn !== null) {
      var t = Xc(oo),
        i = Rt.transition,
        l = Te;
      try {
        if (((Rt.transition = null), (Te = 16 > t ? 16 : t), Rn === null))
          var u = !1;
        else {
          if (((t = Rn), (Rn = null), (oo = 0), (Ne & 6) !== 0))
            throw Error(n(331));
          var f = Ne;
          for (Ne |= 4, G = t.current; G !== null; ) {
            var g = G,
              v = g.child;
            if ((G.flags & 16) !== 0) {
              var w = g.deletions;
              if (w !== null) {
                for (var N = 0; N < w.length; N++) {
                  var D = w[N];
                  for (G = D; G !== null; ) {
                    var H = G;
                    switch (H.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Rs(8, H, g);
                    }
                    var V = H.child;
                    if (V !== null) ((V.return = H), (G = V));
                    else
                      for (; G !== null; ) {
                        H = G;
                        var B = H.sibling,
                          X = H.return;
                        if (($d(H), H === D)) {
                          G = null;
                          break;
                        }
                        if (B !== null) {
                          ((B.return = X), (G = B));
                          break;
                        }
                        G = X;
                      }
                  }
                }
                var J = g.alternate;
                if (J !== null) {
                  var Z = J.child;
                  if (Z !== null) {
                    J.child = null;
                    do {
                      var Ye = Z.sibling;
                      ((Z.sibling = null), (Z = Ye));
                    } while (Z !== null);
                  }
                }
                G = g;
              }
            }
            if ((g.subtreeFlags & 2064) !== 0 && v !== null)
              ((v.return = g), (G = v));
            else
              e: for (; G !== null; ) {
                if (((g = G), (g.flags & 2048) !== 0))
                  switch (g.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Rs(9, g, g.return);
                  }
                var P = g.sibling;
                if (P !== null) {
                  ((P.return = g.return), (G = P));
                  break e;
                }
                G = g.return;
              }
          }
          var M = t.current;
          for (G = M; G !== null; ) {
            v = G;
            var O = v.child;
            if ((v.subtreeFlags & 2064) !== 0 && O !== null)
              ((O.return = v), (G = O));
            else
              e: for (v = M; G !== null; ) {
                if (((w = G), (w.flags & 2048) !== 0))
                  try {
                    switch (w.tag) {
                      case 0:
                      case 11:
                      case 15:
                        to(9, w);
                    }
                  } catch (ne) {
                    Ve(w, w.return, ne);
                  }
                if (w === v) {
                  G = null;
                  break e;
                }
                var $ = w.sibling;
                if ($ !== null) {
                  (($.return = w.return), (G = $));
                  break e;
                }
                G = w.return;
              }
          }
          if (
            ((Ne = f),
            En(),
            Kt && typeof Kt.onPostCommitFiberRoot == "function")
          )
            try {
              Kt.onPostCommitFiberRoot(pr, t);
            } catch {}
          u = !0;
        }
        return u;
      } finally {
        ((Te = l), (Rt.transition = i));
      }
    }
    return !1;
  }
  function lh(t, i, l) {
    ((i = Fi(l, i)),
      (i = jd(t, i, 1)),
      (t = Tn(t, i, 1)),
      (i = ht()),
      t !== null && (ls(t, 1, i), vt(t, i)));
  }
  function Ve(t, i, l) {
    if (t.tag === 3) lh(t, t, l);
    else
      for (; i !== null; ) {
        if (i.tag === 3) {
          lh(i, t, l);
          break;
        } else if (i.tag === 1) {
          var u = i.stateNode;
          if (
            typeof i.type.getDerivedStateFromError == "function" ||
            (typeof u.componentDidCatch == "function" &&
              (Dn === null || !Dn.has(u)))
          ) {
            ((t = Fi(l, t)),
              (t = Nd(i, t, 1)),
              (i = Tn(i, t, 1)),
              (t = ht()),
              i !== null && (ls(i, 1, t), vt(i, t)));
            break;
          }
        }
        i = i.return;
      }
  }
  function kg(t, i, l) {
    var u = t.pingCache;
    (u !== null && u.delete(i),
      (i = ht()),
      (t.pingedLanes |= t.suspendedLanes & l),
      et === t &&
        (st & l) === l &&
        (Ge === 4 || (Ge === 3 && (st & 130023424) === st && 500 > $e() - ja)
          ? si(t, 0)
          : (ba |= l)),
      vt(t, i));
  }
  function ah(t, i) {
    i === 0 &&
      ((t.mode & 1) === 0
        ? (i = 1)
        : ((i = gr), (gr <<= 1), (gr & 130023424) === 0 && (gr = 4194304)));
    var l = ht();
    ((t = an(t, i)), t !== null && (ls(t, i, l), vt(t, l)));
  }
  function Sg(t) {
    var i = t.memoizedState,
      l = 0;
    (i !== null && (l = i.retryLane), ah(t, l));
  }
  function wg(t, i) {
    var l = 0;
    switch (t.tag) {
      case 13:
        var u = t.stateNode,
          f = t.memoizedState;
        f !== null && (l = f.retryLane);
        break;
      case 19:
        u = t.stateNode;
        break;
      default:
        throw Error(n(314));
    }
    (u !== null && u.delete(i), ah(t, l));
  }
  var ch;
  ch = function (t, i, l) {
    if (t !== null)
      if (t.memoizedProps !== i.pendingProps || pt.current) gt = !0;
      else {
        if ((t.lanes & l) === 0 && (i.flags & 128) === 0)
          return ((gt = !1), ug(t, i, l));
        gt = (t.flags & 131072) !== 0;
      }
    else ((gt = !1), Be && (i.flags & 1048576) !== 0 && Wu(i, zr, i.index));
    switch (((i.lanes = 0), i.tag)) {
      case 2:
        var u = i.type;
        (Zr(t, i), (t = i.pendingProps));
        var f = Ti(i, rt.current);
        (Ai(i, l), (f = na(null, i, u, t, f, l)));
        var g = ia();
        return (
          (i.flags |= 1),
          typeof f == "object" &&
          f !== null &&
          typeof f.render == "function" &&
          f.$$typeof === void 0
            ? ((i.tag = 1),
              (i.memoizedState = null),
              (i.updateQueue = null),
              mt(u) ? ((g = !0), Lr(i)) : (g = !1),
              (i.memoizedState =
                f.state !== null && f.state !== void 0 ? f.state : null),
              Ql(i),
              (f.updater = qr),
              (i.stateNode = f),
              (f._reactInternals = i),
              ca(i, u, t, l),
              (i = fa(null, i, u, !0, g, l)))
            : ((i.tag = 0), Be && g && Fl(i), dt(null, i, f, l), (i = i.child)),
          i
        );
      case 16:
        u = i.elementType;
        e: {
          switch (
            (Zr(t, i),
            (t = i.pendingProps),
            (f = u._init),
            (u = f(u._payload)),
            (i.type = u),
            (f = i.tag = jg(u)),
            (t = Bt(u, t)),
            f)
          ) {
            case 0:
              i = ha(null, i, u, t, l);
              break e;
            case 1:
              i = Ld(null, i, u, t, l);
              break e;
            case 11:
              i = Pd(null, i, u, t, l);
              break e;
            case 14:
              i = Td(null, i, u, Bt(u.type, t), l);
              break e;
          }
          throw Error(n(306, u, ""));
        }
        return i;
      case 0:
        return (
          (u = i.type),
          (f = i.pendingProps),
          (f = i.elementType === u ? f : Bt(u, f)),
          ha(t, i, u, f, l)
        );
      case 1:
        return (
          (u = i.type),
          (f = i.pendingProps),
          (f = i.elementType === u ? f : Bt(u, f)),
          Ld(t, i, u, f, l)
        );
      case 3:
        e: {
          if ((Id(i), t === null)) throw Error(n(387));
          ((u = i.pendingProps),
            (g = i.memoizedState),
            (f = g.element),
            qu(t, i),
            Ur(i, u, null, l));
          var v = i.memoizedState;
          if (((u = v.element), g.isDehydrated))
            if (
              ((g = {
                element: u,
                isDehydrated: !1,
                cache: v.cache,
                pendingSuspenseBoundaries: v.pendingSuspenseBoundaries,
                transitions: v.transitions,
              }),
              (i.updateQueue.baseState = g),
              (i.memoizedState = g),
              i.flags & 256)
            ) {
              ((f = Fi(Error(n(423)), i)), (i = Ad(t, i, u, l, f)));
              break e;
            } else if (u !== f) {
              ((f = Fi(Error(n(424)), i)), (i = Ad(t, i, u, l, f)));
              break e;
            } else
              for (
                jt = Nn(i.stateNode.containerInfo.firstChild),
                  bt = i,
                  Be = !0,
                  Ft = null,
                  l = Qu(i, null, u, l),
                  i.child = l;
                l;
              )
                ((l.flags = (l.flags & -3) | 4096), (l = l.sibling));
          else {
            if ((Ri(), u === f)) {
              i = un(t, i, l);
              break e;
            }
            dt(t, i, u, l);
          }
          i = i.child;
        }
        return i;
      case 5:
        return (
          ed(i),
          t === null && Wl(i),
          (u = i.type),
          (f = i.pendingProps),
          (g = t !== null ? t.memoizedProps : null),
          (v = f.children),
          Dl(u, f) ? (v = null) : g !== null && Dl(u, g) && (i.flags |= 32),
          Rd(t, i),
          dt(t, i, v, l),
          i.child
        );
      case 6:
        return (t === null && Wl(i), null);
      case 13:
        return zd(t, i, l);
      case 4:
        return (
          Gl(i, i.stateNode.containerInfo),
          (u = i.pendingProps),
          t === null ? (i.child = Li(i, null, u, l)) : dt(t, i, u, l),
          i.child
        );
      case 11:
        return (
          (u = i.type),
          (f = i.pendingProps),
          (f = i.elementType === u ? f : Bt(u, f)),
          Pd(t, i, u, f, l)
        );
      case 7:
        return (dt(t, i, i.pendingProps, l), i.child);
      case 8:
        return (dt(t, i, i.pendingProps.children, l), i.child);
      case 12:
        return (dt(t, i, i.pendingProps.children, l), i.child);
      case 10:
        e: {
          if (
            ((u = i.type._context),
            (f = i.pendingProps),
            (g = i.memoizedProps),
            (v = f.value),
            Le(Hr, u._currentValue),
            (u._currentValue = v),
            g !== null)
          )
            if (zt(g.value, v)) {
              if (g.children === f.children && !pt.current) {
                i = un(t, i, l);
                break e;
              }
            } else
              for (g = i.child, g !== null && (g.return = i); g !== null; ) {
                var w = g.dependencies;
                if (w !== null) {
                  v = g.child;
                  for (var N = w.firstContext; N !== null; ) {
                    if (N.context === u) {
                      if (g.tag === 1) {
                        ((N = cn(-1, l & -l)), (N.tag = 2));
                        var D = g.updateQueue;
                        if (D !== null) {
                          D = D.shared;
                          var H = D.pending;
                          (H === null
                            ? (N.next = N)
                            : ((N.next = H.next), (H.next = N)),
                            (D.pending = N));
                        }
                      }
                      ((g.lanes |= l),
                        (N = g.alternate),
                        N !== null && (N.lanes |= l),
                        Kl(g.return, l, i),
                        (w.lanes |= l));
                      break;
                    }
                    N = N.next;
                  }
                } else if (g.tag === 10) v = g.type === i.type ? null : g.child;
                else if (g.tag === 18) {
                  if (((v = g.return), v === null)) throw Error(n(341));
                  ((v.lanes |= l),
                    (w = v.alternate),
                    w !== null && (w.lanes |= l),
                    Kl(v, l, i),
                    (v = g.sibling));
                } else v = g.child;
                if (v !== null) v.return = g;
                else
                  for (v = g; v !== null; ) {
                    if (v === i) {
                      v = null;
                      break;
                    }
                    if (((g = v.sibling), g !== null)) {
                      ((g.return = v.return), (v = g));
                      break;
                    }
                    v = v.return;
                  }
                g = v;
              }
          (dt(t, i, f.children, l), (i = i.child));
        }
        return i;
      case 9:
        return (
          (f = i.type),
          (u = i.pendingProps.children),
          Ai(i, l),
          (f = Ot(f)),
          (u = u(f)),
          (i.flags |= 1),
          dt(t, i, u, l),
          i.child
        );
      case 14:
        return (
          (u = i.type),
          (f = Bt(u, i.pendingProps)),
          (f = Bt(u.type, f)),
          Td(t, i, u, f, l)
        );
      case 15:
        return Od(t, i, i.type, i.pendingProps, l);
      case 17:
        return (
          (u = i.type),
          (f = i.pendingProps),
          (f = i.elementType === u ? f : Bt(u, f)),
          Zr(t, i),
          (i.tag = 1),
          mt(u) ? ((t = !0), Lr(i)) : (t = !1),
          Ai(i, l),
          wd(i, u, f),
          ca(i, u, f, l),
          fa(null, i, u, !0, t, l)
        );
      case 19:
        return Bd(t, i, l);
      case 22:
        return Dd(t, i, l);
    }
    throw Error(n(156, i.tag));
  };
  function uh(t, i) {
    return Vc(t, i);
  }
  function bg(t, i, l, u) {
    ((this.tag = t),
      (this.key = l),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.ref = null),
      (this.pendingProps = i),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = u),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function Lt(t, i, l, u) {
    return new bg(t, i, l, u);
  }
  function Da(t) {
    return ((t = t.prototype), !(!t || !t.isReactComponent));
  }
  function jg(t) {
    if (typeof t == "function") return Da(t) ? 1 : 0;
    if (t != null) {
      if (((t = t.$$typeof), t === ue)) return 11;
      if (t === pe) return 14;
    }
    return 2;
  }
  function An(t, i) {
    var l = t.alternate;
    return (
      l === null
        ? ((l = Lt(t.tag, i, t.key, t.mode)),
          (l.elementType = t.elementType),
          (l.type = t.type),
          (l.stateNode = t.stateNode),
          (l.alternate = t),
          (t.alternate = l))
        : ((l.pendingProps = i),
          (l.type = t.type),
          (l.flags = 0),
          (l.subtreeFlags = 0),
          (l.deletions = null)),
      (l.flags = t.flags & 14680064),
      (l.childLanes = t.childLanes),
      (l.lanes = t.lanes),
      (l.child = t.child),
      (l.memoizedProps = t.memoizedProps),
      (l.memoizedState = t.memoizedState),
      (l.updateQueue = t.updateQueue),
      (i = t.dependencies),
      (l.dependencies =
        i === null ? null : { lanes: i.lanes, firstContext: i.firstContext }),
      (l.sibling = t.sibling),
      (l.index = t.index),
      (l.ref = t.ref),
      l
    );
  }
  function uo(t, i, l, u, f, g) {
    var v = 2;
    if (((u = t), typeof t == "function")) Da(t) && (v = 1);
    else if (typeof t == "string") v = 5;
    else
      e: switch (t) {
        case R:
          return oi(l.children, f, g, i);
        case F:
          ((v = 8), (f |= 8));
          break;
        case te:
          return (
            (t = Lt(12, l, i, f | 2)),
            (t.elementType = te),
            (t.lanes = g),
            t
          );
        case _e:
          return (
            (t = Lt(13, l, i, f)),
            (t.elementType = _e),
            (t.lanes = g),
            t
          );
        case we:
          return (
            (t = Lt(19, l, i, f)),
            (t.elementType = we),
            (t.lanes = g),
            t
          );
        case me:
          return ho(l, f, g, i);
        default:
          if (typeof t == "object" && t !== null)
            switch (t.$$typeof) {
              case le:
                v = 10;
                break e;
              case ie:
                v = 9;
                break e;
              case ue:
                v = 11;
                break e;
              case pe:
                v = 14;
                break e;
              case ge:
                ((v = 16), (u = null));
                break e;
            }
          throw Error(n(130, t == null ? t : typeof t, ""));
      }
    return (
      (i = Lt(v, l, i, f)),
      (i.elementType = t),
      (i.type = u),
      (i.lanes = g),
      i
    );
  }
  function oi(t, i, l, u) {
    return ((t = Lt(7, t, u, i)), (t.lanes = l), t);
  }
  function ho(t, i, l, u) {
    return (
      (t = Lt(22, t, u, i)),
      (t.elementType = me),
      (t.lanes = l),
      (t.stateNode = { isHidden: !1 }),
      t
    );
  }
  function Ra(t, i, l) {
    return ((t = Lt(6, t, null, i)), (t.lanes = l), t);
  }
  function La(t, i, l) {
    return (
      (i = Lt(4, t.children !== null ? t.children : [], t.key, i)),
      (i.lanes = l),
      (i.stateNode = {
        containerInfo: t.containerInfo,
        pendingChildren: null,
        implementation: t.implementation,
      }),
      i
    );
  }
  function Ng(t, i, l, u, f) {
    ((this.tag = i),
      (this.containerInfo = t),
      (this.finishedWork =
        this.pingCache =
        this.current =
        this.pendingChildren =
          null),
      (this.timeoutHandle = -1),
      (this.callbackNode = this.pendingContext = this.context = null),
      (this.callbackPriority = 0),
      (this.eventTimes = al(0)),
      (this.expirationTimes = al(-1)),
      (this.entangledLanes =
        this.finishedLanes =
        this.mutableReadLanes =
        this.expiredLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = al(0)),
      (this.identifierPrefix = u),
      (this.onRecoverableError = f),
      (this.mutableSourceEagerHydrationData = null));
  }
  function Ia(t, i, l, u, f, g, v, w, N) {
    return (
      (t = new Ng(t, i, l, w, N)),
      i === 1 ? ((i = 1), g === !0 && (i |= 8)) : (i = 0),
      (g = Lt(3, null, null, i)),
      (t.current = g),
      (g.stateNode = t),
      (g.memoizedState = {
        element: u,
        isDehydrated: l,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null,
      }),
      Ql(g),
      t
    );
  }
  function Cg(t, i, l) {
    var u =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: U,
      key: u == null ? null : "" + u,
      children: t,
      containerInfo: i,
      implementation: l,
    };
  }
  function dh(t) {
    if (!t) return Mn;
    t = t._reactInternals;
    e: {
      if (Xn(t) !== t || t.tag !== 1) throw Error(n(170));
      var i = t;
      do {
        switch (i.tag) {
          case 3:
            i = i.stateNode.context;
            break e;
          case 1:
            if (mt(i.type)) {
              i = i.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        i = i.return;
      } while (i !== null);
      throw Error(n(171));
    }
    if (t.tag === 1) {
      var l = t.type;
      if (mt(l)) return Fu(t, l, i);
    }
    return i;
  }
  function hh(t, i, l, u, f, g, v, w, N) {
    return (
      (t = Ia(l, u, !0, t, f, g, v, w, N)),
      (t.context = dh(null)),
      (l = t.current),
      (u = ht()),
      (f = Ln(l)),
      (g = cn(u, f)),
      (g.callback = i ?? null),
      Tn(l, g, f),
      (t.current.lanes = f),
      ls(t, f, u),
      vt(t, u),
      t
    );
  }
  function fo(t, i, l, u) {
    var f = i.current,
      g = ht(),
      v = Ln(f);
    return (
      (l = dh(l)),
      i.context === null ? (i.context = l) : (i.pendingContext = l),
      (i = cn(g, v)),
      (i.payload = { element: t }),
      (u = u === void 0 ? null : u),
      u !== null && (i.callback = u),
      (t = Tn(f, i, v)),
      t !== null && (Vt(t, f, v, g), Vr(t, f, v)),
      v
    );
  }
  function po(t) {
    if (((t = t.current), !t.child)) return null;
    switch (t.child.tag) {
      case 5:
        return t.child.stateNode;
      default:
        return t.child.stateNode;
    }
  }
  function fh(t, i) {
    if (((t = t.memoizedState), t !== null && t.dehydrated !== null)) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < i ? l : i;
    }
  }
  function Aa(t, i) {
    (fh(t, i), (t = t.alternate) && fh(t, i));
  }
  function Mg() {
    return null;
  }
  var ph =
    typeof reportError == "function"
      ? reportError
      : function (t) {
          console.error(t);
        };
  function za(t) {
    this._internalRoot = t;
  }
  ((mo.prototype.render = za.prototype.render =
    function (t) {
      var i = this._internalRoot;
      if (i === null) throw Error(n(409));
      fo(t, i, null, null);
    }),
    (mo.prototype.unmount = za.prototype.unmount =
      function () {
        var t = this._internalRoot;
        if (t !== null) {
          this._internalRoot = null;
          var i = t.containerInfo;
          (ii(function () {
            fo(null, t, null, null);
          }),
            (i[sn] = null));
        }
      }));
  function mo(t) {
    this._internalRoot = t;
  }
  mo.prototype.unstable_scheduleHydration = function (t) {
    if (t) {
      var i = qc();
      t = { blockedOn: null, target: t, priority: i };
      for (var l = 0; l < wn.length && i !== 0 && i < wn[l].priority; l++);
      (wn.splice(l, 0, t), l === 0 && eu(t));
    }
  };
  function Fa(t) {
    return !(!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11));
  }
  function go(t) {
    return !(
      !t ||
      (t.nodeType !== 1 &&
        t.nodeType !== 9 &&
        t.nodeType !== 11 &&
        (t.nodeType !== 8 || t.nodeValue !== " react-mount-point-unstable "))
    );
  }
  function mh() {}
  function Eg(t, i, l, u, f) {
    if (f) {
      if (typeof u == "function") {
        var g = u;
        u = function () {
          var D = po(v);
          g.call(D);
        };
      }
      var v = hh(i, u, t, 0, null, !1, !1, "", mh);
      return (
        (t._reactRootContainer = v),
        (t[sn] = v.current),
        ks(t.nodeType === 8 ? t.parentNode : t),
        ii(),
        v
      );
    }
    for (; (f = t.lastChild); ) t.removeChild(f);
    if (typeof u == "function") {
      var w = u;
      u = function () {
        var D = po(N);
        w.call(D);
      };
    }
    var N = Ia(t, 0, !1, null, null, !1, !1, "", mh);
    return (
      (t._reactRootContainer = N),
      (t[sn] = N.current),
      ks(t.nodeType === 8 ? t.parentNode : t),
      ii(function () {
        fo(i, N, l, u);
      }),
      N
    );
  }
  function yo(t, i, l, u, f) {
    var g = l._reactRootContainer;
    if (g) {
      var v = g;
      if (typeof f == "function") {
        var w = f;
        f = function () {
          var N = po(v);
          w.call(N);
        };
      }
      fo(i, v, t, f);
    } else v = Eg(l, i, t, f, u);
    return po(v);
  }
  ((Qc = function (t) {
    switch (t.tag) {
      case 3:
        var i = t.stateNode;
        if (i.current.memoizedState.isDehydrated) {
          var l = os(i.pendingLanes);
          l !== 0 &&
            (cl(i, l | 1),
            vt(i, $e()),
            (Ne & 6) === 0 && ((Wi = $e() + 500), En()));
        }
        break;
      case 13:
        (ii(function () {
          var u = an(t, 1);
          if (u !== null) {
            var f = ht();
            Vt(u, t, 1, f);
          }
        }),
          Aa(t, 1));
    }
  }),
    (ul = function (t) {
      if (t.tag === 13) {
        var i = an(t, 134217728);
        if (i !== null) {
          var l = ht();
          Vt(i, t, 134217728, l);
        }
        Aa(t, 134217728);
      }
    }),
    (Gc = function (t) {
      if (t.tag === 13) {
        var i = Ln(t),
          l = an(t, i);
        if (l !== null) {
          var u = ht();
          Vt(l, t, i, u);
        }
        Aa(t, i);
      }
    }),
    (qc = function () {
      return Te;
    }),
    (Jc = function (t, i) {
      var l = Te;
      try {
        return ((Te = t), i());
      } finally {
        Te = l;
      }
    }),
    (nl = function (t, i, l) {
      switch (i) {
        case "input":
          if ((xi(t, l), (i = l.name), l.type === "radio" && i != null)) {
            for (l = t; l.parentNode; ) l = l.parentNode;
            for (
              l = l.querySelectorAll(
                "input[name=" + JSON.stringify("" + i) + '][type="radio"]',
              ),
                i = 0;
              i < l.length;
              i++
            ) {
              var u = l[i];
              if (u !== t && u.form === t.form) {
                var f = Dr(u);
                if (!f) throw Error(n(90));
                (ut(u), xi(u, f));
              }
            }
          }
          break;
        case "textarea":
          ts(t, l);
          break;
        case "select":
          ((i = l.value), i != null && xn(t, !!l.multiple, i, !1));
      }
    }),
    (Ic = Pa),
    (Ac = ii));
  var Pg = { usingClientEntryPoint: !1, Events: [bs, Ei, Dr, Rc, Lc, Pa] },
    zs = {
      findFiberByHostInstance: Qn,
      bundleType: 0,
      version: "18.3.1",
      rendererPackageName: "react-dom",
    },
    Tg = {
      bundleType: zs.bundleType,
      version: zs.version,
      rendererPackageName: zs.rendererPackageName,
      rendererConfig: zs.rendererConfig,
      overrideHookState: null,
      overrideHookStateDeletePath: null,
      overrideHookStateRenamePath: null,
      overrideProps: null,
      overridePropsDeletePath: null,
      overridePropsRenamePath: null,
      setErrorHandler: null,
      setSuspenseHandler: null,
      scheduleUpdate: null,
      currentDispatcherRef: W.ReactCurrentDispatcher,
      findHostInstanceByFiber: function (t) {
        return ((t = Hc(t)), t === null ? null : t.stateNode);
      },
      findFiberByHostInstance: zs.findFiberByHostInstance || Mg,
      findHostInstancesForRefresh: null,
      scheduleRefresh: null,
      scheduleRoot: null,
      setRefreshHandler: null,
      getCurrentFiber: null,
      reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
    };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var vo = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!vo.isDisabled && vo.supportsFiber)
      try {
        ((pr = vo.inject(Tg)), (Kt = vo));
      } catch {}
  }
  return (
    (xt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Pg),
    (xt.createPortal = function (t, i) {
      var l =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!Fa(i)) throw Error(n(200));
      return Cg(t, i, null, l);
    }),
    (xt.createRoot = function (t, i) {
      if (!Fa(t)) throw Error(n(299));
      var l = !1,
        u = "",
        f = ph;
      return (
        i != null &&
          (i.unstable_strictMode === !0 && (l = !0),
          i.identifierPrefix !== void 0 && (u = i.identifierPrefix),
          i.onRecoverableError !== void 0 && (f = i.onRecoverableError)),
        (i = Ia(t, 1, !1, null, null, l, !1, u, f)),
        (t[sn] = i.current),
        ks(t.nodeType === 8 ? t.parentNode : t),
        new za(i)
      );
    }),
    (xt.findDOMNode = function (t) {
      if (t == null) return null;
      if (t.nodeType === 1) return t;
      var i = t._reactInternals;
      if (i === void 0)
        throw typeof t.render == "function"
          ? Error(n(188))
          : ((t = Object.keys(t).join(",")), Error(n(268, t)));
      return ((t = Hc(i)), (t = t === null ? null : t.stateNode), t);
    }),
    (xt.flushSync = function (t) {
      return ii(t);
    }),
    (xt.hydrate = function (t, i, l) {
      if (!go(i)) throw Error(n(200));
      return yo(null, t, i, !0, l);
    }),
    (xt.hydrateRoot = function (t, i, l) {
      if (!Fa(t)) throw Error(n(405));
      var u = (l != null && l.hydratedSources) || null,
        f = !1,
        g = "",
        v = ph;
      if (
        (l != null &&
          (l.unstable_strictMode === !0 && (f = !0),
          l.identifierPrefix !== void 0 && (g = l.identifierPrefix),
          l.onRecoverableError !== void 0 && (v = l.onRecoverableError)),
        (i = hh(i, null, t, 1, l ?? null, f, !1, g, v)),
        (t[sn] = i.current),
        ks(t),
        u)
      )
        for (t = 0; t < u.length; t++)
          ((l = u[t]),
            (f = l._getVersion),
            (f = f(l._source)),
            i.mutableSourceEagerHydrationData == null
              ? (i.mutableSourceEagerHydrationData = [l, f])
              : i.mutableSourceEagerHydrationData.push(l, f));
      return new mo(i);
    }),
    (xt.render = function (t, i, l) {
      if (!go(i)) throw Error(n(200));
      return yo(null, t, i, !1, l);
    }),
    (xt.unmountComponentAtNode = function (t) {
      if (!go(t)) throw Error(n(40));
      return t._reactRootContainer
        ? (ii(function () {
            yo(null, null, t, !1, function () {
              ((t._reactRootContainer = null), (t[sn] = null));
            });
          }),
          !0)
        : !1;
    }),
    (xt.unstable_batchedUpdates = Pa),
    (xt.unstable_renderSubtreeIntoContainer = function (t, i, l, u) {
      if (!go(l)) throw Error(n(200));
      if (t == null || t._reactInternals === void 0) throw Error(n(38));
      return yo(t, i, l, !1, u);
    }),
    (xt.version = "18.3.1-next-f1338f8080-20240426"),
    xt
  );
}
var wh;
function Wg() {
  if (wh) return Wa.exports;
  wh = 1;
  function s() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (e) {
        console.error(e);
      }
  }
  return (s(), (Wa.exports = Hg()), Wa.exports);
}
var bh;
function Vg() {
  if (bh) return xo;
  bh = 1;
  var s = Wg();
  return ((xo.createRoot = s.createRoot), (xo.hydrateRoot = s.hydrateRoot), xo);
}
var Ug = Vg();
/*!
 * @kurkle/color v0.3.4
 * https://github.com/kurkle/color#readme
 * (c) 2024 Jukka Kurkela
 * Released under the MIT License
 */ function cr(s) {
  return (s + 0.5) | 0;
}
const Bn = (s, e, n) => Math.max(Math.min(s, n), e);
function $s(s) {
  return Bn(cr(s * 2.55), 0, 255);
}
function Un(s) {
  return Bn(cr(s * 255), 0, 255);
}
function mn(s) {
  return Bn(cr(s / 2.55) / 100, 0, 1);
}
function jh(s) {
  return Bn(cr(s * 100), 0, 100);
}
const It = {
    0: 0,
    1: 1,
    2: 2,
    3: 3,
    4: 4,
    5: 5,
    6: 6,
    7: 7,
    8: 8,
    9: 9,
    A: 10,
    B: 11,
    C: 12,
    D: 13,
    E: 14,
    F: 15,
    a: 10,
    b: 11,
    c: 12,
    d: 13,
    e: 14,
    f: 15,
  },
  sc = [..."0123456789ABCDEF"],
  $g = (s) => sc[s & 15],
  Yg = (s) => sc[(s & 240) >> 4] + sc[s & 15],
  _o = (s) => (s & 240) >> 4 === (s & 15),
  Kg = (s) => _o(s.r) && _o(s.g) && _o(s.b) && _o(s.a);
function Xg(s) {
  var e = s.length,
    n;
  return (
    s[0] === "#" &&
      (e === 4 || e === 5
        ? (n = {
            r: 255 & (It[s[1]] * 17),
            g: 255 & (It[s[2]] * 17),
            b: 255 & (It[s[3]] * 17),
            a: e === 5 ? It[s[4]] * 17 : 255,
          })
        : (e === 7 || e === 9) &&
          (n = {
            r: (It[s[1]] << 4) | It[s[2]],
            g: (It[s[3]] << 4) | It[s[4]],
            b: (It[s[5]] << 4) | It[s[6]],
            a: e === 9 ? (It[s[7]] << 4) | It[s[8]] : 255,
          })),
    n
  );
}
const Qg = (s, e) => (s < 255 ? e(s) : "");
function Gg(s) {
  var e = Kg(s) ? $g : Yg;
  return s ? "#" + e(s.r) + e(s.g) + e(s.b) + Qg(s.a, e) : void 0;
}
const qg =
  /^(hsla?|hwb|hsv)\(\s*([-+.e\d]+)(?:deg)?[\s,]+([-+.e\d]+)%[\s,]+([-+.e\d]+)%(?:[\s,]+([-+.e\d]+)(%)?)?\s*\)$/;
function Uf(s, e, n) {
  const r = e * Math.min(n, 1 - n),
    o = (a, c = (a + s / 30) % 12) =>
      n - r * Math.max(Math.min(c - 3, 9 - c, 1), -1);
  return [o(0), o(8), o(4)];
}
function Jg(s, e, n) {
  const r = (o, a = (o + s / 60) % 6) =>
    n - n * e * Math.max(Math.min(a, 4 - a, 1), 0);
  return [r(5), r(3), r(1)];
}
function Zg(s, e, n) {
  const r = Uf(s, 1, 0.5);
  let o;
  for (e + n > 1 && ((o = 1 / (e + n)), (e *= o), (n *= o)), o = 0; o < 3; o++)
    ((r[o] *= 1 - e - n), (r[o] += e));
  return r;
}
function ey(s, e, n, r, o) {
  return s === o
    ? (e - n) / r + (e < n ? 6 : 0)
    : e === o
      ? (n - s) / r + 2
      : (s - e) / r + 4;
}
function yc(s) {
  const n = s.r / 255,
    r = s.g / 255,
    o = s.b / 255,
    a = Math.max(n, r, o),
    c = Math.min(n, r, o),
    d = (a + c) / 2;
  let h, m, y;
  return (
    a !== c &&
      ((y = a - c),
      (m = d > 0.5 ? y / (2 - a - c) : y / (a + c)),
      (h = ey(n, r, o, y, a)),
      (h = h * 60 + 0.5)),
    [h | 0, m || 0, d]
  );
}
function vc(s, e, n, r) {
  return (Array.isArray(e) ? s(e[0], e[1], e[2]) : s(e, n, r)).map(Un);
}
function xc(s, e, n) {
  return vc(Uf, s, e, n);
}
function ty(s, e, n) {
  return vc(Zg, s, e, n);
}
function ny(s, e, n) {
  return vc(Jg, s, e, n);
}
function $f(s) {
  return ((s % 360) + 360) % 360;
}
function iy(s) {
  const e = qg.exec(s);
  let n = 255,
    r;
  if (!e) return;
  e[5] !== r && (n = e[6] ? $s(+e[5]) : Un(+e[5]));
  const o = $f(+e[2]),
    a = +e[3] / 100,
    c = +e[4] / 100;
  return (
    e[1] === "hwb"
      ? (r = ty(o, a, c))
      : e[1] === "hsv"
        ? (r = ny(o, a, c))
        : (r = xc(o, a, c)),
    { r: r[0], g: r[1], b: r[2], a: n }
  );
}
function sy(s, e) {
  var n = yc(s);
  ((n[0] = $f(n[0] + e)),
    (n = xc(n)),
    (s.r = n[0]),
    (s.g = n[1]),
    (s.b = n[2]));
}
function ry(s) {
  if (!s) return;
  const e = yc(s),
    n = e[0],
    r = jh(e[1]),
    o = jh(e[2]);
  return s.a < 255
    ? `hsla(${n}, ${r}%, ${o}%, ${mn(s.a)})`
    : `hsl(${n}, ${r}%, ${o}%)`;
}
const Nh = {
    x: "dark",
    Z: "light",
    Y: "re",
    X: "blu",
    W: "gr",
    V: "medium",
    U: "slate",
    A: "ee",
    T: "ol",
    S: "or",
    B: "ra",
    C: "lateg",
    D: "ights",
    R: "in",
    Q: "turquois",
    E: "hi",
    P: "ro",
    O: "al",
    N: "le",
    M: "de",
    L: "yello",
    F: "en",
    K: "ch",
    G: "arks",
    H: "ea",
    I: "ightg",
    J: "wh",
  },
  Ch = {
    OiceXe: "f0f8ff",
    antiquewEte: "faebd7",
    aqua: "ffff",
    aquamarRe: "7fffd4",
    azuY: "f0ffff",
    beige: "f5f5dc",
    bisque: "ffe4c4",
    black: "0",
    blanKedOmond: "ffebcd",
    Xe: "ff",
    XeviTet: "8a2be2",
    bPwn: "a52a2a",
    burlywood: "deb887",
    caMtXe: "5f9ea0",
    KartYuse: "7fff00",
    KocTate: "d2691e",
    cSO: "ff7f50",
    cSnflowerXe: "6495ed",
    cSnsilk: "fff8dc",
    crimson: "dc143c",
    cyan: "ffff",
    xXe: "8b",
    xcyan: "8b8b",
    xgTMnPd: "b8860b",
    xWay: "a9a9a9",
    xgYF: "6400",
    xgYy: "a9a9a9",
    xkhaki: "bdb76b",
    xmagFta: "8b008b",
    xTivegYF: "556b2f",
    xSange: "ff8c00",
    xScEd: "9932cc",
    xYd: "8b0000",
    xsOmon: "e9967a",
    xsHgYF: "8fbc8f",
    xUXe: "483d8b",
    xUWay: "2f4f4f",
    xUgYy: "2f4f4f",
    xQe: "ced1",
    xviTet: "9400d3",
    dAppRk: "ff1493",
    dApskyXe: "bfff",
    dimWay: "696969",
    dimgYy: "696969",
    dodgerXe: "1e90ff",
    fiYbrick: "b22222",
    flSOwEte: "fffaf0",
    foYstWAn: "228b22",
    fuKsia: "ff00ff",
    gaRsbSo: "dcdcdc",
    ghostwEte: "f8f8ff",
    gTd: "ffd700",
    gTMnPd: "daa520",
    Way: "808080",
    gYF: "8000",
    gYFLw: "adff2f",
    gYy: "808080",
    honeyMw: "f0fff0",
    hotpRk: "ff69b4",
    RdianYd: "cd5c5c",
    Rdigo: "4b0082",
    ivSy: "fffff0",
    khaki: "f0e68c",
    lavFMr: "e6e6fa",
    lavFMrXsh: "fff0f5",
    lawngYF: "7cfc00",
    NmoncEffon: "fffacd",
    ZXe: "add8e6",
    ZcSO: "f08080",
    Zcyan: "e0ffff",
    ZgTMnPdLw: "fafad2",
    ZWay: "d3d3d3",
    ZgYF: "90ee90",
    ZgYy: "d3d3d3",
    ZpRk: "ffb6c1",
    ZsOmon: "ffa07a",
    ZsHgYF: "20b2aa",
    ZskyXe: "87cefa",
    ZUWay: "778899",
    ZUgYy: "778899",
    ZstAlXe: "b0c4de",
    ZLw: "ffffe0",
    lime: "ff00",
    limegYF: "32cd32",
    lRF: "faf0e6",
    magFta: "ff00ff",
    maPon: "800000",
    VaquamarRe: "66cdaa",
    VXe: "cd",
    VScEd: "ba55d3",
    VpurpN: "9370db",
    VsHgYF: "3cb371",
    VUXe: "7b68ee",
    VsprRggYF: "fa9a",
    VQe: "48d1cc",
    VviTetYd: "c71585",
    midnightXe: "191970",
    mRtcYam: "f5fffa",
    mistyPse: "ffe4e1",
    moccasR: "ffe4b5",
    navajowEte: "ffdead",
    navy: "80",
    Tdlace: "fdf5e6",
    Tive: "808000",
    TivedBb: "6b8e23",
    Sange: "ffa500",
    SangeYd: "ff4500",
    ScEd: "da70d6",
    pOegTMnPd: "eee8aa",
    pOegYF: "98fb98",
    pOeQe: "afeeee",
    pOeviTetYd: "db7093",
    papayawEp: "ffefd5",
    pHKpuff: "ffdab9",
    peru: "cd853f",
    pRk: "ffc0cb",
    plum: "dda0dd",
    powMrXe: "b0e0e6",
    purpN: "800080",
    YbeccapurpN: "663399",
    Yd: "ff0000",
    Psybrown: "bc8f8f",
    PyOXe: "4169e1",
    saddNbPwn: "8b4513",
    sOmon: "fa8072",
    sandybPwn: "f4a460",
    sHgYF: "2e8b57",
    sHshell: "fff5ee",
    siFna: "a0522d",
    silver: "c0c0c0",
    skyXe: "87ceeb",
    UXe: "6a5acd",
    UWay: "708090",
    UgYy: "708090",
    snow: "fffafa",
    sprRggYF: "ff7f",
    stAlXe: "4682b4",
    tan: "d2b48c",
    teO: "8080",
    tEstN: "d8bfd8",
    tomato: "ff6347",
    Qe: "40e0d0",
    viTet: "ee82ee",
    JHt: "f5deb3",
    wEte: "ffffff",
    wEtesmoke: "f5f5f5",
    Lw: "ffff00",
    LwgYF: "9acd32",
  };
function oy() {
  const s = {},
    e = Object.keys(Ch),
    n = Object.keys(Nh);
  let r, o, a, c, d;
  for (r = 0; r < e.length; r++) {
    for (c = d = e[r], o = 0; o < n.length; o++)
      ((a = n[o]), (d = d.replace(a, Nh[a])));
    ((a = parseInt(Ch[c], 16)),
      (s[d] = [(a >> 16) & 255, (a >> 8) & 255, a & 255]));
  }
  return s;
}
let ko;
function ly(s) {
  ko || ((ko = oy()), (ko.transparent = [0, 0, 0, 0]));
  const e = ko[s.toLowerCase()];
  return e && { r: e[0], g: e[1], b: e[2], a: e.length === 4 ? e[3] : 255 };
}
const ay =
  /^rgba?\(\s*([-+.\d]+)(%)?[\s,]+([-+.e\d]+)(%)?[\s,]+([-+.e\d]+)(%)?(?:[\s,/]+([-+.e\d]+)(%)?)?\s*\)$/;
function cy(s) {
  const e = ay.exec(s);
  let n = 255,
    r,
    o,
    a;
  if (e) {
    if (e[7] !== r) {
      const c = +e[7];
      n = e[8] ? $s(c) : Bn(c * 255, 0, 255);
    }
    return (
      (r = +e[1]),
      (o = +e[3]),
      (a = +e[5]),
      (r = 255 & (e[2] ? $s(r) : Bn(r, 0, 255))),
      (o = 255 & (e[4] ? $s(o) : Bn(o, 0, 255))),
      (a = 255 & (e[6] ? $s(a) : Bn(a, 0, 255))),
      { r, g: o, b: a, a: n }
    );
  }
}
function uy(s) {
  return (
    s &&
    (s.a < 255
      ? `rgba(${s.r}, ${s.g}, ${s.b}, ${mn(s.a)})`
      : `rgb(${s.r}, ${s.g}, ${s.b})`)
  );
}
const $a = (s) =>
    s <= 0.0031308 ? s * 12.92 : Math.pow(s, 1 / 2.4) * 1.055 - 0.055,
  Ui = (s) => (s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4));
function dy(s, e, n) {
  const r = Ui(mn(s.r)),
    o = Ui(mn(s.g)),
    a = Ui(mn(s.b));
  return {
    r: Un($a(r + n * (Ui(mn(e.r)) - r))),
    g: Un($a(o + n * (Ui(mn(e.g)) - o))),
    b: Un($a(a + n * (Ui(mn(e.b)) - a))),
    a: s.a + n * (e.a - s.a),
  };
}
function So(s, e, n) {
  if (s) {
    let r = yc(s);
    ((r[e] = Math.max(0, Math.min(r[e] + r[e] * n, e === 0 ? 360 : 1))),
      (r = xc(r)),
      (s.r = r[0]),
      (s.g = r[1]),
      (s.b = r[2]));
  }
}
function Yf(s, e) {
  return s && Object.assign(e || {}, s);
}
function Mh(s) {
  var e = { r: 0, g: 0, b: 0, a: 255 };
  return (
    Array.isArray(s)
      ? s.length >= 3 &&
        ((e = { r: s[0], g: s[1], b: s[2], a: 255 }),
        s.length > 3 && (e.a = Un(s[3])))
      : ((e = Yf(s, { r: 0, g: 0, b: 0, a: 1 })), (e.a = Un(e.a))),
    e
  );
}
function hy(s) {
  return s.charAt(0) === "r" ? cy(s) : iy(s);
}
class nr {
  constructor(e) {
    if (e instanceof nr) return e;
    const n = typeof e;
    let r;
    (n === "object"
      ? (r = Mh(e))
      : n === "string" && (r = Xg(e) || ly(e) || hy(e)),
      (this._rgb = r),
      (this._valid = !!r));
  }
  get valid() {
    return this._valid;
  }
  get rgb() {
    var e = Yf(this._rgb);
    return (e && (e.a = mn(e.a)), e);
  }
  set rgb(e) {
    this._rgb = Mh(e);
  }
  rgbString() {
    return this._valid ? uy(this._rgb) : void 0;
  }
  hexString() {
    return this._valid ? Gg(this._rgb) : void 0;
  }
  hslString() {
    return this._valid ? ry(this._rgb) : void 0;
  }
  mix(e, n) {
    if (e) {
      const r = this.rgb,
        o = e.rgb;
      let a;
      const c = n === a ? 0.5 : n,
        d = 2 * c - 1,
        h = r.a - o.a,
        m = ((d * h === -1 ? d : (d + h) / (1 + d * h)) + 1) / 2;
      ((a = 1 - m),
        (r.r = 255 & (m * r.r + a * o.r + 0.5)),
        (r.g = 255 & (m * r.g + a * o.g + 0.5)),
        (r.b = 255 & (m * r.b + a * o.b + 0.5)),
        (r.a = c * r.a + (1 - c) * o.a),
        (this.rgb = r));
    }
    return this;
  }
  interpolate(e, n) {
    return (e && (this._rgb = dy(this._rgb, e._rgb, n)), this);
  }
  clone() {
    return new nr(this.rgb);
  }
  alpha(e) {
    return ((this._rgb.a = Un(e)), this);
  }
  clearer(e) {
    const n = this._rgb;
    return ((n.a *= 1 - e), this);
  }
  greyscale() {
    const e = this._rgb,
      n = cr(e.r * 0.3 + e.g * 0.59 + e.b * 0.11);
    return ((e.r = e.g = e.b = n), this);
  }
  opaquer(e) {
    const n = this._rgb;
    return ((n.a *= 1 + e), this);
  }
  negate() {
    const e = this._rgb;
    return ((e.r = 255 - e.r), (e.g = 255 - e.g), (e.b = 255 - e.b), this);
  }
  lighten(e) {
    return (So(this._rgb, 2, e), this);
  }
  darken(e) {
    return (So(this._rgb, 2, -e), this);
  }
  saturate(e) {
    return (So(this._rgb, 1, e), this);
  }
  desaturate(e) {
    return (So(this._rgb, 1, -e), this);
  }
  rotate(e) {
    return (sy(this._rgb, e), this);
  }
}
/*!
 * Chart.js v4.6.1
 * https://www.chartjs.org
 * (c) 2026 Chart.js Contributors
 * Released under the MIT License
 */ function hn() {}
const fy = (() => {
  let s = 0;
  return () => s++;
})();
function Ie(s) {
  return s == null;
}
function nt(s) {
  if (Array.isArray && Array.isArray(s)) return !0;
  const e = Object.prototype.toString.call(s);
  return e.slice(0, 7) === "[object" && e.slice(-6) === "Array]";
}
function Se(s) {
  return s !== null && Object.prototype.toString.call(s) === "[object Object]";
}
function ct(s) {
  return (typeof s == "number" || s instanceof Number) && isFinite(+s);
}
function Jt(s, e) {
  return ct(s) ? s : e;
}
function ve(s, e) {
  return typeof s > "u" ? e : s;
}
const py = (s, e) =>
    typeof s == "string" && s.endsWith("%") ? parseFloat(s) / 100 : +s / e,
  Kf = (s, e) =>
    typeof s == "string" && s.endsWith("%") ? (parseFloat(s) / 100) * e : +s;
function Fe(s, e, n) {
  if (s && typeof s.call == "function") return s.apply(n, e);
}
function Oe(s, e, n, r) {
  let o, a, c;
  if (nt(s)) for (a = s.length, o = 0; o < a; o++) e.call(n, s[o], o);
  else if (Se(s))
    for (c = Object.keys(s), a = c.length, o = 0; o < a; o++)
      e.call(n, s[c[o]], c[o]);
}
function Ao(s, e) {
  let n, r, o, a;
  if (!s || !e || s.length !== e.length) return !1;
  for (n = 0, r = s.length; n < r; ++n)
    if (
      ((o = s[n]),
      (a = e[n]),
      o.datasetIndex !== a.datasetIndex || o.index !== a.index)
    )
      return !1;
  return !0;
}
function zo(s) {
  if (nt(s)) return s.map(zo);
  if (Se(s)) {
    const e = Object.create(null),
      n = Object.keys(s),
      r = n.length;
    let o = 0;
    for (; o < r; ++o) e[n[o]] = zo(s[n[o]]);
    return e;
  }
  return s;
}
function Xf(s) {
  return ["__proto__", "prototype", "constructor"].indexOf(s) === -1;
}
function my(s, e, n, r) {
  if (!Xf(s)) return;
  const o = e[s],
    a = n[s];
  Se(o) && Se(a) ? ir(o, a, r) : (e[s] = zo(a));
}
function ir(s, e, n) {
  const r = nt(e) ? e : [e],
    o = r.length;
  if (!Se(s)) return s;
  n = n || {};
  const a = n.merger || my;
  let c;
  for (let d = 0; d < o; ++d) {
    if (((c = r[d]), !Se(c))) continue;
    const h = Object.keys(c);
    for (let m = 0, y = h.length; m < y; ++m) a(h[m], s, c, n);
  }
  return s;
}
function Gs(s, e) {
  return ir(s, e, { merger: gy });
}
function gy(s, e, n) {
  if (!Xf(s)) return;
  const r = e[s],
    o = n[s];
  Se(r) && Se(o)
    ? Gs(r, o)
    : Object.prototype.hasOwnProperty.call(e, s) || (e[s] = zo(o));
}
const Eh = { "": (s) => s, x: (s) => s.x, y: (s) => s.y };
function yy(s) {
  const e = s.split("."),
    n = [];
  let r = "";
  for (const o of e)
    ((r += o),
      r.endsWith("\\") ? (r = r.slice(0, -1) + ".") : (n.push(r), (r = "")));
  return n;
}
function vy(s) {
  const e = yy(s);
  return (n) => {
    for (const r of e) {
      if (r === "") break;
      n = n && n[r];
    }
    return n;
  };
}
function sr(s, e) {
  return (Eh[e] || (Eh[e] = vy(e)))(s);
}
function _c(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
const Fo = (s) => typeof s < "u",
  $n = (s) => typeof s == "function",
  Ph = (s, e) => {
    if (s.size !== e.size) return !1;
    for (const n of s) if (!e.has(n)) return !1;
    return !0;
  };
function xy(s) {
  return s.type === "mouseup" || s.type === "click" || s.type === "contextmenu";
}
const De = Math.PI,
  Re = 2 * De,
  _y = Re + De,
  Bo = Number.POSITIVE_INFINITY,
  ky = De / 180,
  qe = De / 2,
  li = De / 4,
  Th = (De * 2) / 3,
  Qf = Math.log10,
  Qi = Math.sign;
function qs(s, e, n) {
  return Math.abs(s - e) < n;
}
function Oh(s) {
  const e = Math.round(s);
  s = qs(s, e, s / 1e3) ? e : s;
  const n = Math.pow(10, Math.floor(Qf(s))),
    r = s / n;
  return (r <= 1 ? 1 : r <= 2 ? 2 : r <= 5 ? 5 : 10) * n;
}
function Sy(s) {
  const e = [],
    n = Math.sqrt(s);
  let r;
  for (r = 1; r < n; r++) s % r === 0 && (e.push(r), e.push(s / r));
  return (n === (n | 0) && e.push(n), e.sort((o, a) => o - a).pop(), e);
}
function wy(s) {
  return (
    typeof s == "symbol" ||
    (typeof s == "object" &&
      s !== null &&
      !(Symbol.toPrimitive in s || "toString" in s || "valueOf" in s))
  );
}
function rr(s) {
  return !wy(s) && !isNaN(parseFloat(s)) && isFinite(s);
}
function by(s, e) {
  const n = Math.round(s);
  return n - e <= s && n + e >= s;
}
function jy(s, e, n) {
  let r, o, a;
  for (r = 0, o = s.length; r < o; r++)
    ((a = s[r][n]),
      isNaN(a) || ((e.min = Math.min(e.min, a)), (e.max = Math.max(e.max, a))));
}
function yn(s) {
  return s * (De / 180);
}
function Ny(s) {
  return s * (180 / De);
}
function Dh(s) {
  if (!ct(s)) return;
  let e = 1,
    n = 0;
  for (; Math.round(s * e) / e !== s; ) ((e *= 10), n++);
  return n;
}
function Gf(s, e) {
  const n = e.x - s.x,
    r = e.y - s.y,
    o = Math.sqrt(n * n + r * r);
  let a = Math.atan2(r, n);
  return (a < -0.5 * De && (a += Re), { angle: a, distance: o });
}
function rc(s, e) {
  return Math.sqrt(Math.pow(e.x - s.x, 2) + Math.pow(e.y - s.y, 2));
}
function Cy(s, e) {
  return ((s - e + _y) % Re) - De;
}
function Mt(s) {
  return ((s % Re) + Re) % Re;
}
function or(s, e, n, r) {
  const o = Mt(s),
    a = Mt(e),
    c = Mt(n),
    d = Mt(a - o),
    h = Mt(c - o),
    m = Mt(o - a),
    y = Mt(o - c);
  return o === a || o === c || (r && a === c) || (d > h && m < y);
}
function ft(s, e, n) {
  return Math.max(e, Math.min(n, s));
}
function My(s) {
  return ft(s, -32768, 32767);
}
function hi(s, e, n, r = 1e-6) {
  return s >= Math.min(e, n) - r && s <= Math.max(e, n) + r;
}
function kc(s, e, n) {
  n = n || ((c) => s[c] < e);
  let r = s.length - 1,
    o = 0,
    a;
  for (; r - o > 1; ) ((a = (o + r) >> 1), n(a) ? (o = a) : (r = a));
  return { lo: o, hi: r };
}
const fi = (s, e, n, r) =>
    kc(
      s,
      n,
      r
        ? (o) => {
            const a = s[o][e];
            return a < n || (a === n && s[o + 1][e] === n);
          }
        : (o) => s[o][e] < n,
    ),
  Ey = (s, e, n) => kc(s, n, (r) => s[r][e] >= n);
function Py(s, e, n) {
  let r = 0,
    o = s.length;
  for (; r < o && s[r] < e; ) r++;
  for (; o > r && s[o - 1] > n; ) o--;
  return r > 0 || o < s.length ? s.slice(r, o) : s;
}
const qf = ["push", "pop", "shift", "splice", "unshift"];
function Ty(s, e) {
  if (s._chartjs) {
    s._chartjs.listeners.push(e);
    return;
  }
  (Object.defineProperty(s, "_chartjs", {
    configurable: !0,
    enumerable: !1,
    value: { listeners: [e] },
  }),
    qf.forEach((n) => {
      const r = "_onData" + _c(n),
        o = s[n];
      Object.defineProperty(s, n, {
        configurable: !0,
        enumerable: !1,
        value(...a) {
          const c = o.apply(this, a);
          return (
            s._chartjs.listeners.forEach((d) => {
              typeof d[r] == "function" && d[r](...a);
            }),
            c
          );
        },
      });
    }));
}
function Rh(s, e) {
  const n = s._chartjs;
  if (!n) return;
  const r = n.listeners,
    o = r.indexOf(e);
  (o !== -1 && r.splice(o, 1),
    !(r.length > 0) &&
      (qf.forEach((a) => {
        delete s[a];
      }),
      delete s._chartjs));
}
function Oy(s) {
  const e = new Set(s);
  return e.size === s.length ? s : Array.from(e);
}
const Jf = (function () {
  return typeof window > "u"
    ? function (s) {
        return s();
      }
    : window.requestAnimationFrame;
})();
function Zf(s, e) {
  let n = [],
    r = !1;
  return function (...o) {
    ((n = o),
      r ||
        ((r = !0),
        Jf.call(window, () => {
          ((r = !1), s.apply(e, n));
        })));
  };
}
function Dy(s, e) {
  let n;
  return function (...r) {
    return (
      e ? (clearTimeout(n), (n = setTimeout(s, e, r))) : s.apply(this, r),
      e
    );
  };
}
const ep = (s) => (s === "start" ? "left" : s === "end" ? "right" : "center"),
  Ct = (s, e, n) => (s === "start" ? e : s === "end" ? n : (e + n) / 2),
  Ry = (s, e, n, r) =>
    s === (r ? "left" : "right") ? n : s === "center" ? (e + n) / 2 : e;
function Ly(s, e, n) {
  const r = e.length;
  let o = 0,
    a = r;
  if (s._sorted) {
    const { iScale: c, vScale: d, _parsed: h } = s,
      m = s.dataset && s.dataset.options ? s.dataset.options.spanGaps : null,
      y = c.axis,
      { min: x, max: _, minDefined: k, maxDefined: S } = c.getUserBounds();
    if (k) {
      if (
        ((o = Math.min(
          fi(h, y, x).lo,
          n ? r : fi(e, y, c.getPixelForValue(x)).lo,
        )),
        m)
      ) {
        const b = h
          .slice(0, o + 1)
          .reverse()
          .findIndex((j) => !Ie(j[d.axis]));
        o -= Math.max(0, b);
      }
      o = ft(o, 0, r - 1);
    }
    if (S) {
      let b = Math.max(
        fi(h, c.axis, _, !0).hi + 1,
        n ? 0 : fi(e, y, c.getPixelForValue(_), !0).hi + 1,
      );
      if (m) {
        const j = h.slice(b - 1).findIndex((T) => !Ie(T[d.axis]));
        b += Math.max(0, j);
      }
      a = ft(b, o, r) - o;
    } else a = r - o;
  }
  return { start: o, count: a };
}
function Iy(s) {
  const { xScale: e, yScale: n, _scaleRanges: r } = s,
    o = { xmin: e.min, xmax: e.max, ymin: n.min, ymax: n.max };
  if (!r) return ((s._scaleRanges = o), !0);
  const a =
    r.xmin !== e.min ||
    r.xmax !== e.max ||
    r.ymin !== n.min ||
    r.ymax !== n.max;
  return (Object.assign(r, o), a);
}
const wo = (s) => s === 0 || s === 1,
  Lh = (s, e, n) =>
    -(Math.pow(2, 10 * (s -= 1)) * Math.sin(((s - e) * Re) / n)),
  Ih = (s, e, n) => Math.pow(2, -10 * s) * Math.sin(((s - e) * Re) / n) + 1,
  Js = {
    linear: (s) => s,
    easeInQuad: (s) => s * s,
    easeOutQuad: (s) => -s * (s - 2),
    easeInOutQuad: (s) =>
      (s /= 0.5) < 1 ? 0.5 * s * s : -0.5 * (--s * (s - 2) - 1),
    easeInCubic: (s) => s * s * s,
    easeOutCubic: (s) => (s -= 1) * s * s + 1,
    easeInOutCubic: (s) =>
      (s /= 0.5) < 1 ? 0.5 * s * s * s : 0.5 * ((s -= 2) * s * s + 2),
    easeInQuart: (s) => s * s * s * s,
    easeOutQuart: (s) => -((s -= 1) * s * s * s - 1),
    easeInOutQuart: (s) =>
      (s /= 0.5) < 1 ? 0.5 * s * s * s * s : -0.5 * ((s -= 2) * s * s * s - 2),
    easeInQuint: (s) => s * s * s * s * s,
    easeOutQuint: (s) => (s -= 1) * s * s * s * s + 1,
    easeInOutQuint: (s) =>
      (s /= 0.5) < 1
        ? 0.5 * s * s * s * s * s
        : 0.5 * ((s -= 2) * s * s * s * s + 2),
    easeInSine: (s) => -Math.cos(s * qe) + 1,
    easeOutSine: (s) => Math.sin(s * qe),
    easeInOutSine: (s) => -0.5 * (Math.cos(De * s) - 1),
    easeInExpo: (s) => (s === 0 ? 0 : Math.pow(2, 10 * (s - 1))),
    easeOutExpo: (s) => (s === 1 ? 1 : -Math.pow(2, -10 * s) + 1),
    easeInOutExpo: (s) =>
      wo(s)
        ? s
        : s < 0.5
          ? 0.5 * Math.pow(2, 10 * (s * 2 - 1))
          : 0.5 * (-Math.pow(2, -10 * (s * 2 - 1)) + 2),
    easeInCirc: (s) => (s >= 1 ? s : -(Math.sqrt(1 - s * s) - 1)),
    easeOutCirc: (s) => Math.sqrt(1 - (s -= 1) * s),
    easeInOutCirc: (s) =>
      (s /= 0.5) < 1
        ? -0.5 * (Math.sqrt(1 - s * s) - 1)
        : 0.5 * (Math.sqrt(1 - (s -= 2) * s) + 1),
    easeInElastic: (s) => (wo(s) ? s : Lh(s, 0.075, 0.3)),
    easeOutElastic: (s) => (wo(s) ? s : Ih(s, 0.075, 0.3)),
    easeInOutElastic(s) {
      return wo(s)
        ? s
        : s < 0.5
          ? 0.5 * Lh(s * 2, 0.1125, 0.45)
          : 0.5 + 0.5 * Ih(s * 2 - 1, 0.1125, 0.45);
    },
    easeInBack(s) {
      return s * s * ((1.70158 + 1) * s - 1.70158);
    },
    easeOutBack(s) {
      return (s -= 1) * s * ((1.70158 + 1) * s + 1.70158) + 1;
    },
    easeInOutBack(s) {
      let e = 1.70158;
      return (s /= 0.5) < 1
        ? 0.5 * (s * s * (((e *= 1.525) + 1) * s - e))
        : 0.5 * ((s -= 2) * s * (((e *= 1.525) + 1) * s + e) + 2);
    },
    easeInBounce: (s) => 1 - Js.easeOutBounce(1 - s),
    easeOutBounce(s) {
      return s < 1 / 2.75
        ? 7.5625 * s * s
        : s < 2 / 2.75
          ? 7.5625 * (s -= 1.5 / 2.75) * s + 0.75
          : s < 2.5 / 2.75
            ? 7.5625 * (s -= 2.25 / 2.75) * s + 0.9375
            : 7.5625 * (s -= 2.625 / 2.75) * s + 0.984375;
    },
    easeInOutBounce: (s) =>
      s < 0.5
        ? Js.easeInBounce(s * 2) * 0.5
        : Js.easeOutBounce(s * 2 - 1) * 0.5 + 0.5,
  };
function Sc(s) {
  if (s && typeof s == "object") {
    const e = s.toString();
    return e === "[object CanvasPattern]" || e === "[object CanvasGradient]";
  }
  return !1;
}
function Ah(s) {
  return Sc(s) ? s : new nr(s);
}
function Ya(s) {
  return Sc(s) ? s : new nr(s).saturate(0.5).darken(0.1).hexString();
}
const Ay = ["x", "y", "borderWidth", "radius", "tension"],
  zy = ["color", "borderColor", "backgroundColor"];
function Fy(s) {
  (s.set("animation", {
    delay: void 0,
    duration: 1e3,
    easing: "easeOutQuart",
    fn: void 0,
    from: void 0,
    loop: void 0,
    to: void 0,
    type: void 0,
  }),
    s.describe("animation", {
      _fallback: !1,
      _indexable: !1,
      _scriptable: (e) =>
        e !== "onProgress" && e !== "onComplete" && e !== "fn",
    }),
    s.set("animations", {
      colors: { type: "color", properties: zy },
      numbers: { type: "number", properties: Ay },
    }),
    s.describe("animations", { _fallback: "animation" }),
    s.set("transitions", {
      active: { animation: { duration: 400 } },
      resize: { animation: { duration: 0 } },
      show: {
        animations: {
          colors: { from: "transparent" },
          visible: { type: "boolean", duration: 0 },
        },
      },
      hide: {
        animations: {
          colors: { to: "transparent" },
          visible: { type: "boolean", easing: "linear", fn: (e) => e | 0 },
        },
      },
    }));
}
function By(s) {
  s.set("layout", {
    autoPadding: !0,
    padding: { top: 0, right: 0, bottom: 0, left: 0 },
  });
}
const zh = new Map();
function Hy(s, e) {
  e = e || {};
  const n = s + JSON.stringify(e);
  let r = zh.get(n);
  return (r || ((r = new Intl.NumberFormat(s, e)), zh.set(n, r)), r);
}
function wc(s, e, n) {
  return Hy(e, n).format(s);
}
const Wy = {
  values(s) {
    return nt(s) ? s : "" + s;
  },
  numeric(s, e, n) {
    if (s === 0) return "0";
    const r = this.chart.options.locale;
    let o,
      a = s;
    if (n.length > 1) {
      const m = Math.max(Math.abs(n[0].value), Math.abs(n[n.length - 1].value));
      ((m < 1e-4 || m > 1e15) && (o = "scientific"), (a = Vy(s, n)));
    }
    const c = Qf(Math.abs(a)),
      d = isNaN(c) ? 1 : Math.max(Math.min(-1 * Math.floor(c), 20), 0),
      h = { notation: o, minimumFractionDigits: d, maximumFractionDigits: d };
    return (Object.assign(h, this.options.ticks.format), wc(s, r, h));
  },
};
function Vy(s, e) {
  let n = e.length > 3 ? e[2].value - e[1].value : e[1].value - e[0].value;
  return (
    Math.abs(n) >= 1 && s !== Math.floor(s) && (n = s - Math.floor(s)),
    n
  );
}
var tp = { formatters: Wy };
function Uy(s) {
  (s.set("scale", {
    display: !0,
    offset: !1,
    reverse: !1,
    beginAtZero: !1,
    bounds: "ticks",
    clip: !0,
    grace: 0,
    grid: {
      display: !0,
      lineWidth: 1,
      drawOnChartArea: !0,
      drawTicks: !0,
      tickLength: 8,
      tickWidth: (e, n) => n.lineWidth,
      tickColor: (e, n) => n.color,
      offset: !1,
    },
    border: { display: !0, dash: [], dashOffset: 0, width: 1 },
    title: { display: !1, text: "", padding: { top: 4, bottom: 4 } },
    ticks: {
      minRotation: 0,
      maxRotation: 50,
      mirror: !1,
      textStrokeWidth: 0,
      textStrokeColor: "",
      padding: 3,
      display: !0,
      autoSkip: !0,
      autoSkipPadding: 3,
      labelOffset: 0,
      callback: tp.formatters.values,
      minor: {},
      major: {},
      align: "center",
      crossAlign: "near",
      showLabelBackdrop: !1,
      backdropColor: "rgba(255, 255, 255, 0.75)",
      backdropPadding: 2,
    },
  }),
    s.route("scale.ticks", "color", "", "color"),
    s.route("scale.grid", "color", "", "borderColor"),
    s.route("scale.border", "color", "", "borderColor"),
    s.route("scale.title", "color", "", "color"),
    s.describe("scale", {
      _fallback: !1,
      _scriptable: (e) =>
        !e.startsWith("before") &&
        !e.startsWith("after") &&
        e !== "callback" &&
        e !== "parser",
      _indexable: (e) =>
        e !== "borderDash" && e !== "tickBorderDash" && e !== "dash",
    }),
    s.describe("scales", { _fallback: "scale" }),
    s.describe("scale.ticks", {
      _scriptable: (e) => e !== "backdropPadding" && e !== "callback",
      _indexable: (e) => e !== "backdropPadding",
    }));
}
const mi = Object.create(null),
  oc = Object.create(null);
function Zs(s, e) {
  if (!e) return s;
  const n = e.split(".");
  for (let r = 0, o = n.length; r < o; ++r) {
    const a = n[r];
    s = s[a] || (s[a] = Object.create(null));
  }
  return s;
}
function Ka(s, e, n) {
  return typeof e == "string" ? ir(Zs(s, e), n) : ir(Zs(s, ""), e);
}
class $y {
  constructor(e, n) {
    ((this.animation = void 0),
      (this.backgroundColor = "rgba(0,0,0,0.1)"),
      (this.borderColor = "rgba(0,0,0,0.1)"),
      (this.color = "#666"),
      (this.datasets = {}),
      (this.devicePixelRatio = (r) => r.chart.platform.getDevicePixelRatio()),
      (this.elements = {}),
      (this.events = [
        "mousemove",
        "mouseout",
        "click",
        "touchstart",
        "touchmove",
      ]),
      (this.font = {
        family: "'Helvetica Neue', 'Helvetica', 'Arial', sans-serif",
        size: 12,
        style: "normal",
        lineHeight: 1.2,
        weight: null,
      }),
      (this.hover = {}),
      (this.hoverBackgroundColor = (r, o) => Ya(o.backgroundColor)),
      (this.hoverBorderColor = (r, o) => Ya(o.borderColor)),
      (this.hoverColor = (r, o) => Ya(o.color)),
      (this.indexAxis = "x"),
      (this.interaction = {
        mode: "nearest",
        intersect: !0,
        includeInvisible: !1,
      }),
      (this.maintainAspectRatio = !0),
      (this.onHover = null),
      (this.onClick = null),
      (this.parsing = !0),
      (this.plugins = {}),
      (this.responsive = !0),
      (this.scale = void 0),
      (this.scales = {}),
      (this.showLine = !0),
      (this.drawActiveElementsOnTop = !0),
      this.describe(e),
      this.apply(n));
  }
  set(e, n) {
    return Ka(this, e, n);
  }
  get(e) {
    return Zs(this, e);
  }
  describe(e, n) {
    return Ka(oc, e, n);
  }
  override(e, n) {
    return Ka(mi, e, n);
  }
  route(e, n, r, o) {
    const a = Zs(this, e),
      c = Zs(this, r),
      d = "_" + n;
    Object.defineProperties(a, {
      [d]: { value: a[n], writable: !0 },
      [n]: {
        enumerable: !0,
        get() {
          const h = this[d],
            m = c[o];
          return Se(h) ? Object.assign({}, m, h) : ve(h, m);
        },
        set(h) {
          this[d] = h;
        },
      },
    });
  }
  apply(e) {
    e.forEach((n) => n(this));
  }
}
var Ke = new $y(
  {
    _scriptable: (s) => !s.startsWith("on"),
    _indexable: (s) => s !== "events",
    hover: { _fallback: "interaction" },
    interaction: { _scriptable: !1, _indexable: !1 },
  },
  [Fy, By, Uy],
);
function Yy(s) {
  return !s || Ie(s.size) || Ie(s.family)
    ? null
    : (s.style ? s.style + " " : "") +
        (s.weight ? s.weight + " " : "") +
        s.size +
        "px " +
        s.family;
}
function Fh(s, e, n, r, o) {
  let a = e[o];
  return (
    a || ((a = e[o] = s.measureText(o).width), n.push(o)),
    a > r && (r = a),
    r
  );
}
function ai(s, e, n) {
  const r = s.currentDevicePixelRatio,
    o = n !== 0 ? Math.max(n / 2, 0.5) : 0;
  return Math.round((e - o) * r) / r + o;
}
function Bh(s, e) {
  (!e && !s) ||
    ((e = e || s.getContext("2d")),
    e.save(),
    e.resetTransform(),
    e.clearRect(0, 0, s.width, s.height),
    e.restore());
}
function lc(s, e, n, r) {
  np(s, e, n, r, null);
}
function np(s, e, n, r, o) {
  let a, c, d, h, m, y, x, _;
  const k = e.pointStyle,
    S = e.rotation,
    b = e.radius;
  let j = (S || 0) * ky;
  if (
    k &&
    typeof k == "object" &&
    ((a = k.toString()),
    a === "[object HTMLImageElement]" || a === "[object HTMLCanvasElement]")
  ) {
    (s.save(),
      s.translate(n, r),
      s.rotate(j),
      s.drawImage(k, -k.width / 2, -k.height / 2, k.width, k.height),
      s.restore());
    return;
  }
  if (!(isNaN(b) || b <= 0)) {
    switch ((s.beginPath(), k)) {
      default:
        (o ? s.ellipse(n, r, o / 2, b, 0, 0, Re) : s.arc(n, r, b, 0, Re),
          s.closePath());
        break;
      case "triangle":
        ((y = o ? o / 2 : b),
          s.moveTo(n + Math.sin(j) * y, r - Math.cos(j) * b),
          (j += Th),
          s.lineTo(n + Math.sin(j) * y, r - Math.cos(j) * b),
          (j += Th),
          s.lineTo(n + Math.sin(j) * y, r - Math.cos(j) * b),
          s.closePath());
        break;
      case "rectRounded":
        ((m = b * 0.516),
          (h = b - m),
          (c = Math.cos(j + li) * h),
          (x = Math.cos(j + li) * (o ? o / 2 - m : h)),
          (d = Math.sin(j + li) * h),
          (_ = Math.sin(j + li) * (o ? o / 2 - m : h)),
          s.arc(n - x, r - d, m, j - De, j - qe),
          s.arc(n + _, r - c, m, j - qe, j),
          s.arc(n + x, r + d, m, j, j + qe),
          s.arc(n - _, r + c, m, j + qe, j + De),
          s.closePath());
        break;
      case "rect":
        if (!S) {
          ((h = Math.SQRT1_2 * b),
            (y = o ? o / 2 : h),
            s.rect(n - y, r - h, 2 * y, 2 * h));
          break;
        }
        j += li;
      case "rectRot":
        ((x = Math.cos(j) * (o ? o / 2 : b)),
          (c = Math.cos(j) * b),
          (d = Math.sin(j) * b),
          (_ = Math.sin(j) * (o ? o / 2 : b)),
          s.moveTo(n - x, r - d),
          s.lineTo(n + _, r - c),
          s.lineTo(n + x, r + d),
          s.lineTo(n - _, r + c),
          s.closePath());
        break;
      case "crossRot":
        j += li;
      case "cross":
        ((x = Math.cos(j) * (o ? o / 2 : b)),
          (c = Math.cos(j) * b),
          (d = Math.sin(j) * b),
          (_ = Math.sin(j) * (o ? o / 2 : b)),
          s.moveTo(n - x, r - d),
          s.lineTo(n + x, r + d),
          s.moveTo(n + _, r - c),
          s.lineTo(n - _, r + c));
        break;
      case "star":
        ((x = Math.cos(j) * (o ? o / 2 : b)),
          (c = Math.cos(j) * b),
          (d = Math.sin(j) * b),
          (_ = Math.sin(j) * (o ? o / 2 : b)),
          s.moveTo(n - x, r - d),
          s.lineTo(n + x, r + d),
          s.moveTo(n + _, r - c),
          s.lineTo(n - _, r + c),
          (j += li),
          (x = Math.cos(j) * (o ? o / 2 : b)),
          (c = Math.cos(j) * b),
          (d = Math.sin(j) * b),
          (_ = Math.sin(j) * (o ? o / 2 : b)),
          s.moveTo(n - x, r - d),
          s.lineTo(n + x, r + d),
          s.moveTo(n + _, r - c),
          s.lineTo(n - _, r + c));
        break;
      case "line":
        ((c = o ? o / 2 : Math.cos(j) * b),
          (d = Math.sin(j) * b),
          s.moveTo(n - c, r - d),
          s.lineTo(n + c, r + d));
        break;
      case "dash":
        (s.moveTo(n, r),
          s.lineTo(n + Math.cos(j) * (o ? o / 2 : b), r + Math.sin(j) * b));
        break;
      case !1:
        s.closePath();
        break;
    }
    (s.fill(), e.borderWidth > 0 && s.stroke());
  }
}
function lr(s, e, n) {
  return (
    (n = n || 0.5),
    !e ||
      (s &&
        s.x > e.left - n &&
        s.x < e.right + n &&
        s.y > e.top - n &&
        s.y < e.bottom + n)
  );
}
function Yo(s, e) {
  (s.save(),
    s.beginPath(),
    s.rect(e.left, e.top, e.right - e.left, e.bottom - e.top),
    s.clip());
}
function Ko(s) {
  s.restore();
}
function Ky(s, e, n, r, o) {
  if (!e) return s.lineTo(n.x, n.y);
  if (o === "middle") {
    const a = (e.x + n.x) / 2;
    (s.lineTo(a, e.y), s.lineTo(a, n.y));
  } else (o === "after") != !!r ? s.lineTo(e.x, n.y) : s.lineTo(n.x, e.y);
  s.lineTo(n.x, n.y);
}
function Xy(s, e, n, r) {
  if (!e) return s.lineTo(n.x, n.y);
  s.bezierCurveTo(
    r ? e.cp1x : e.cp2x,
    r ? e.cp1y : e.cp2y,
    r ? n.cp2x : n.cp1x,
    r ? n.cp2y : n.cp1y,
    n.x,
    n.y,
  );
}
function Qy(s, e) {
  (e.translation && s.translate(e.translation[0], e.translation[1]),
    Ie(e.rotation) || s.rotate(e.rotation),
    e.color && (s.fillStyle = e.color),
    e.textAlign && (s.textAlign = e.textAlign),
    e.textBaseline && (s.textBaseline = e.textBaseline));
}
function Gy(s, e, n, r, o) {
  if (o.strikethrough || o.underline) {
    const a = s.measureText(r),
      c = e - a.actualBoundingBoxLeft,
      d = e + a.actualBoundingBoxRight,
      h = n - a.actualBoundingBoxAscent,
      m = n + a.actualBoundingBoxDescent,
      y = o.strikethrough ? (h + m) / 2 : m;
    ((s.strokeStyle = s.fillStyle),
      s.beginPath(),
      (s.lineWidth = o.decorationWidth || 2),
      s.moveTo(c, y),
      s.lineTo(d, y),
      s.stroke());
  }
}
function qy(s, e) {
  const n = s.fillStyle;
  ((s.fillStyle = e.color),
    s.fillRect(e.left, e.top, e.width, e.height),
    (s.fillStyle = n));
}
function Ho(s, e, n, r, o, a = {}) {
  const c = nt(e) ? e : [e],
    d = a.strokeWidth > 0 && a.strokeColor !== "";
  let h, m;
  for (s.save(), s.font = o.string, Qy(s, a), h = 0; h < c.length; ++h)
    ((m = c[h]),
      a.backdrop && qy(s, a.backdrop),
      d &&
        (a.strokeColor && (s.strokeStyle = a.strokeColor),
        Ie(a.strokeWidth) || (s.lineWidth = a.strokeWidth),
        s.strokeText(m, n, r, a.maxWidth)),
      s.fillText(m, n, r, a.maxWidth),
      Gy(s, n, r, m, a),
      (r += Number(o.lineHeight)));
  s.restore();
}
function ac(s, e) {
  const { x: n, y: r, w: o, h: a, radius: c } = e;
  (s.arc(n + c.topLeft, r + c.topLeft, c.topLeft, 1.5 * De, De, !0),
    s.lineTo(n, r + a - c.bottomLeft),
    s.arc(n + c.bottomLeft, r + a - c.bottomLeft, c.bottomLeft, De, qe, !0),
    s.lineTo(n + o - c.bottomRight, r + a),
    s.arc(
      n + o - c.bottomRight,
      r + a - c.bottomRight,
      c.bottomRight,
      qe,
      0,
      !0,
    ),
    s.lineTo(n + o, r + c.topRight),
    s.arc(n + o - c.topRight, r + c.topRight, c.topRight, 0, -qe, !0),
    s.lineTo(n + c.topLeft, r));
}
const Jy = /^(normal|(\d+(?:\.\d+)?)(px|em|%)?)$/,
  Zy = /^(normal|italic|initial|inherit|unset|(oblique( -?[0-9]?[0-9]deg)?))$/;
function ev(s, e) {
  const n = ("" + s).match(Jy);
  if (!n || n[1] === "normal") return e * 1.2;
  switch (((s = +n[2]), n[3])) {
    case "px":
      return s;
    case "%":
      s /= 100;
      break;
  }
  return e * s;
}
const tv = (s) => +s || 0;
function bc(s, e) {
  const n = {},
    r = Se(e),
    o = r ? Object.keys(e) : e,
    a = Se(s) ? (r ? (c) => ve(s[c], s[e[c]]) : (c) => s[c]) : () => s;
  for (const c of o) n[c] = tv(a(c));
  return n;
}
function nv(s) {
  return bc(s, { top: "y", right: "x", bottom: "y", left: "x" });
}
function er(s) {
  return bc(s, ["topLeft", "topRight", "bottomLeft", "bottomRight"]);
}
function Ut(s) {
  const e = nv(s);
  return ((e.width = e.left + e.right), (e.height = e.top + e.bottom), e);
}
function St(s, e) {
  ((s = s || {}), (e = e || Ke.font));
  let n = ve(s.size, e.size);
  typeof n == "string" && (n = parseInt(n, 10));
  let r = ve(s.style, e.style);
  r &&
    !("" + r).match(Zy) &&
    (console.warn('Invalid font style specified: "' + r + '"'), (r = void 0));
  const o = {
    family: ve(s.family, e.family),
    lineHeight: ev(ve(s.lineHeight, e.lineHeight), n),
    size: n,
    style: r,
    weight: ve(s.weight, e.weight),
    string: "",
  };
  return ((o.string = Yy(o)), o);
}
function bo(s, e, n, r) {
  let o, a, c;
  for (o = 0, a = s.length; o < a; ++o)
    if (((c = s[o]), c !== void 0 && c !== void 0)) return c;
}
function iv(s, e, n) {
  const { min: r, max: o } = s,
    a = Kf(e, (o - r) / 2),
    c = (d, h) => (n && d === 0 ? 0 : d + h);
  return { min: c(r, -Math.abs(a)), max: c(o, a) };
}
function gi(s, e) {
  return Object.assign(Object.create(s), e);
}
function jc(s, e = [""], n, r, o = () => s[0]) {
  const a = n || s;
  typeof r > "u" && (r = op("_fallback", s));
  const c = {
    [Symbol.toStringTag]: "Object",
    _cacheable: !0,
    _scopes: s,
    _rootScopes: a,
    _fallback: r,
    _getTarget: o,
    override: (d) => jc([d, ...s], e, a, r),
  };
  return new Proxy(c, {
    deleteProperty(d, h) {
      return (delete d[h], delete d._keys, delete s[0][h], !0);
    },
    get(d, h) {
      return sp(d, h, () => dv(h, e, s, d));
    },
    getOwnPropertyDescriptor(d, h) {
      return Reflect.getOwnPropertyDescriptor(d._scopes[0], h);
    },
    getPrototypeOf() {
      return Reflect.getPrototypeOf(s[0]);
    },
    has(d, h) {
      return Wh(d).includes(h);
    },
    ownKeys(d) {
      return Wh(d);
    },
    set(d, h, m) {
      const y = d._storage || (d._storage = o());
      return ((d[h] = y[h] = m), delete d._keys, !0);
    },
  });
}
function Gi(s, e, n, r) {
  const o = {
    _cacheable: !1,
    _proxy: s,
    _context: e,
    _subProxy: n,
    _stack: new Set(),
    _descriptors: ip(s, r),
    setContext: (a) => Gi(s, a, n, r),
    override: (a) => Gi(s.override(a), e, n, r),
  };
  return new Proxy(o, {
    deleteProperty(a, c) {
      return (delete a[c], delete s[c], !0);
    },
    get(a, c, d) {
      return sp(a, c, () => rv(a, c, d));
    },
    getOwnPropertyDescriptor(a, c) {
      return a._descriptors.allKeys
        ? Reflect.has(s, c)
          ? { enumerable: !0, configurable: !0 }
          : void 0
        : Reflect.getOwnPropertyDescriptor(s, c);
    },
    getPrototypeOf() {
      return Reflect.getPrototypeOf(s);
    },
    has(a, c) {
      return Reflect.has(s, c);
    },
    ownKeys() {
      return Reflect.ownKeys(s);
    },
    set(a, c, d) {
      return ((s[c] = d), delete a[c], !0);
    },
  });
}
function ip(s, e = { scriptable: !0, indexable: !0 }) {
  const {
    _scriptable: n = e.scriptable,
    _indexable: r = e.indexable,
    _allKeys: o = e.allKeys,
  } = s;
  return {
    allKeys: o,
    scriptable: n,
    indexable: r,
    isScriptable: $n(n) ? n : () => n,
    isIndexable: $n(r) ? r : () => r,
  };
}
const sv = (s, e) => (s ? s + _c(e) : e),
  Nc = (s, e) =>
    Se(e) &&
    s !== "adapters" &&
    (Object.getPrototypeOf(e) === null || e.constructor === Object);
function sp(s, e, n) {
  if (Object.prototype.hasOwnProperty.call(s, e) || e === "constructor")
    return s[e];
  const r = n();
  return ((s[e] = r), r);
}
function rv(s, e, n) {
  const { _proxy: r, _context: o, _subProxy: a, _descriptors: c } = s;
  let d = r[e];
  return (
    $n(d) && c.isScriptable(e) && (d = ov(e, d, s, n)),
    nt(d) && d.length && (d = lv(e, d, s, c.isIndexable)),
    Nc(e, d) && (d = Gi(d, o, a && a[e], c)),
    d
  );
}
function ov(s, e, n, r) {
  const { _proxy: o, _context: a, _subProxy: c, _stack: d } = n;
  if (d.has(s))
    throw new Error(
      "Recursion detected: " + Array.from(d).join("->") + "->" + s,
    );
  d.add(s);
  let h = e(a, c || r);
  return (d.delete(s), Nc(s, h) && (h = Cc(o._scopes, o, s, h)), h);
}
function lv(s, e, n, r) {
  const { _proxy: o, _context: a, _subProxy: c, _descriptors: d } = n;
  if (typeof a.index < "u" && r(s)) return e[a.index % e.length];
  if (Se(e[0])) {
    const h = e,
      m = o._scopes.filter((y) => y !== h);
    e = [];
    for (const y of h) {
      const x = Cc(m, o, s, y);
      e.push(Gi(x, a, c && c[s], d));
    }
  }
  return e;
}
function rp(s, e, n) {
  return $n(s) ? s(e, n) : s;
}
const av = (s, e) => (s === !0 ? e : typeof s == "string" ? sr(e, s) : void 0);
function cv(s, e, n, r, o) {
  for (const a of e) {
    const c = av(n, a);
    if (c) {
      s.add(c);
      const d = rp(c._fallback, n, o);
      if (typeof d < "u" && d !== n && d !== r) return d;
    } else if (c === !1 && typeof r < "u" && n !== r) return null;
  }
  return !1;
}
function Cc(s, e, n, r) {
  const o = e._rootScopes,
    a = rp(e._fallback, n, r),
    c = [...s, ...o],
    d = new Set();
  d.add(r);
  let h = Hh(d, c, n, a || n, r);
  return h === null ||
    (typeof a < "u" && a !== n && ((h = Hh(d, c, a, h, r)), h === null))
    ? !1
    : jc(Array.from(d), [""], o, a, () => uv(e, n, r));
}
function Hh(s, e, n, r, o) {
  for (; n; ) n = cv(s, e, n, r, o);
  return n;
}
function uv(s, e, n) {
  const r = s._getTarget();
  e in r || (r[e] = {});
  const o = r[e];
  return nt(o) && Se(n) ? n : o || {};
}
function dv(s, e, n, r) {
  let o;
  for (const a of e)
    if (((o = op(sv(a, s), n)), typeof o < "u"))
      return Nc(s, o) ? Cc(n, r, s, o) : o;
}
function op(s, e) {
  for (const n of e) {
    if (!n) continue;
    const r = n[s];
    if (typeof r < "u") return r;
  }
}
function Wh(s) {
  let e = s._keys;
  return (e || (e = s._keys = hv(s._scopes)), e);
}
function hv(s) {
  const e = new Set();
  for (const n of s)
    for (const r of Object.keys(n).filter((o) => !o.startsWith("_"))) e.add(r);
  return Array.from(e);
}
const fv = Number.EPSILON || 1e-14,
  qi = (s, e) => e < s.length && !s[e].skip && s[e],
  lp = (s) => (s === "x" ? "y" : "x");
function pv(s, e, n, r) {
  const o = s.skip ? e : s,
    a = e,
    c = n.skip ? e : n,
    d = rc(a, o),
    h = rc(c, a);
  let m = d / (d + h),
    y = h / (d + h);
  ((m = isNaN(m) ? 0 : m), (y = isNaN(y) ? 0 : y));
  const x = r * m,
    _ = r * y;
  return {
    previous: { x: a.x - x * (c.x - o.x), y: a.y - x * (c.y - o.y) },
    next: { x: a.x + _ * (c.x - o.x), y: a.y + _ * (c.y - o.y) },
  };
}
function mv(s, e, n) {
  const r = s.length;
  let o,
    a,
    c,
    d,
    h,
    m = qi(s, 0);
  for (let y = 0; y < r - 1; ++y)
    if (((h = m), (m = qi(s, y + 1)), !(!h || !m))) {
      if (qs(e[y], 0, fv)) {
        n[y] = n[y + 1] = 0;
        continue;
      }
      ((o = n[y] / e[y]),
        (a = n[y + 1] / e[y]),
        (d = Math.pow(o, 2) + Math.pow(a, 2)),
        !(d <= 9) &&
          ((c = 3 / Math.sqrt(d)),
          (n[y] = o * c * e[y]),
          (n[y + 1] = a * c * e[y])));
    }
}
function gv(s, e, n = "x") {
  const r = lp(n),
    o = s.length;
  let a,
    c,
    d,
    h = qi(s, 0);
  for (let m = 0; m < o; ++m) {
    if (((c = d), (d = h), (h = qi(s, m + 1)), !d)) continue;
    const y = d[n],
      x = d[r];
    (c &&
      ((a = (y - c[n]) / 3),
      (d[`cp1${n}`] = y - a),
      (d[`cp1${r}`] = x - a * e[m])),
      h &&
        ((a = (h[n] - y) / 3),
        (d[`cp2${n}`] = y + a),
        (d[`cp2${r}`] = x + a * e[m])));
  }
}
function yv(s, e = "x") {
  const n = lp(e),
    r = s.length,
    o = Array(r).fill(0),
    a = Array(r);
  let c,
    d,
    h,
    m = qi(s, 0);
  for (c = 0; c < r; ++c)
    if (((d = h), (h = m), (m = qi(s, c + 1)), !!h)) {
      if (m) {
        const y = m[e] - h[e];
        o[c] = y !== 0 ? (m[n] - h[n]) / y : 0;
      }
      a[c] = d
        ? m
          ? Qi(o[c - 1]) !== Qi(o[c])
            ? 0
            : (o[c - 1] + o[c]) / 2
          : o[c - 1]
        : o[c];
    }
  (mv(s, o, a), gv(s, a, e));
}
function jo(s, e, n) {
  return Math.max(Math.min(s, n), e);
}
function vv(s, e) {
  let n,
    r,
    o,
    a,
    c,
    d = lr(s[0], e);
  for (n = 0, r = s.length; n < r; ++n)
    ((c = a),
      (a = d),
      (d = n < r - 1 && lr(s[n + 1], e)),
      a &&
        ((o = s[n]),
        c &&
          ((o.cp1x = jo(o.cp1x, e.left, e.right)),
          (o.cp1y = jo(o.cp1y, e.top, e.bottom))),
        d &&
          ((o.cp2x = jo(o.cp2x, e.left, e.right)),
          (o.cp2y = jo(o.cp2y, e.top, e.bottom)))));
}
function xv(s, e, n, r, o) {
  let a, c, d, h;
  if (
    (e.spanGaps && (s = s.filter((m) => !m.skip)),
    e.cubicInterpolationMode === "monotone")
  )
    yv(s, o);
  else {
    let m = r ? s[s.length - 1] : s[0];
    for (a = 0, c = s.length; a < c; ++a)
      ((d = s[a]),
        (h = pv(m, d, s[Math.min(a + 1, c - (r ? 0 : 1)) % c], e.tension)),
        (d.cp1x = h.previous.x),
        (d.cp1y = h.previous.y),
        (d.cp2x = h.next.x),
        (d.cp2y = h.next.y),
        (m = d));
  }
  e.capBezierPoints && vv(s, n);
}
function Mc() {
  return typeof window < "u" && typeof document < "u";
}
function Ec(s) {
  let e = s.parentNode;
  return (e && e.toString() === "[object ShadowRoot]" && (e = e.host), e);
}
function Wo(s, e, n) {
  let r;
  return (
    typeof s == "string"
      ? ((r = parseInt(s, 10)),
        s.indexOf("%") !== -1 && (r = (r / 100) * e.parentNode[n]))
      : (r = s),
    r
  );
}
const Xo = (s) => s.ownerDocument.defaultView.getComputedStyle(s, null);
function _v(s, e) {
  return Xo(s).getPropertyValue(e);
}
const kv = ["top", "right", "bottom", "left"];
function pi(s, e, n) {
  const r = {};
  n = n ? "-" + n : "";
  for (let o = 0; o < 4; o++) {
    const a = kv[o];
    r[a] = parseFloat(s[e + "-" + a + n]) || 0;
  }
  return ((r.width = r.left + r.right), (r.height = r.top + r.bottom), r);
}
const Sv = (s, e, n) => (s > 0 || e > 0) && (!n || !n.shadowRoot);
function wv(s, e) {
  const n = s.touches,
    r = n && n.length ? n[0] : s,
    { offsetX: o, offsetY: a } = r;
  let c = !1,
    d,
    h;
  if (Sv(o, a, s.target)) ((d = o), (h = a));
  else {
    const m = e.getBoundingClientRect();
    ((d = r.clientX - m.left), (h = r.clientY - m.top), (c = !0));
  }
  return { x: d, y: h, box: c };
}
function ui(s, e) {
  if ("native" in s) return s;
  const { canvas: n, currentDevicePixelRatio: r } = e,
    o = Xo(n),
    a = o.boxSizing === "border-box",
    c = pi(o, "padding"),
    d = pi(o, "border", "width"),
    { x: h, y: m, box: y } = wv(s, n),
    x = c.left + (y && d.left),
    _ = c.top + (y && d.top);
  let { width: k, height: S } = e;
  return (
    a && ((k -= c.width + d.width), (S -= c.height + d.height)),
    {
      x: Math.round((((h - x) / k) * n.width) / r),
      y: Math.round((((m - _) / S) * n.height) / r),
    }
  );
}
function bv(s, e, n) {
  let r, o;
  if (e === void 0 || n === void 0) {
    const a = s && Ec(s);
    if (!a) ((e = s.clientWidth), (n = s.clientHeight));
    else {
      const c = a.getBoundingClientRect(),
        d = Xo(a),
        h = pi(d, "border", "width"),
        m = pi(d, "padding");
      ((e = c.width - m.width - h.width),
        (n = c.height - m.height - h.height),
        (r = Wo(d.maxWidth, a, "clientWidth")),
        (o = Wo(d.maxHeight, a, "clientHeight")));
    }
  }
  return { width: e, height: n, maxWidth: r || Bo, maxHeight: o || Bo };
}
const Hn = (s) => Math.round(s * 10) / 10;
function jv(s, e, n, r) {
  const o = Xo(s),
    a = pi(o, "margin"),
    c = Wo(o.maxWidth, s, "clientWidth") || Bo,
    d = Wo(o.maxHeight, s, "clientHeight") || Bo,
    h = bv(s, e, n);
  let { width: m, height: y } = h;
  if (o.boxSizing === "content-box") {
    const _ = pi(o, "border", "width"),
      k = pi(o, "padding");
    ((m -= k.width + _.width), (y -= k.height + _.height));
  }
  return (
    (m = Math.max(0, m - a.width)),
    (y = Math.max(0, r ? m / r : y - a.height)),
    (m = Hn(Math.min(m, c, h.maxWidth))),
    (y = Hn(Math.min(y, d, h.maxHeight))),
    m && !y && (y = Hn(m / 2)),
    (e !== void 0 || n !== void 0) &&
      r &&
      h.height &&
      y > h.height &&
      ((y = h.height), (m = Hn(Math.floor(y * r)))),
    { width: m, height: y }
  );
}
function Vh(s, e, n) {
  const r = e || 1,
    o = Hn(s.height * r),
    a = Hn(s.width * r);
  ((s.height = Hn(s.height)), (s.width = Hn(s.width)));
  const c = s.canvas;
  c.style &&
    (n || (!c.style.height && !c.style.width)) &&
    ((c.style.height = `${s.height}px`), (c.style.width = `${s.width}px`));
  const d = Math.floor(o),
    h = Math.floor(a);
  return s.currentDevicePixelRatio !== r || c.height !== d || c.width !== h
    ? ((s.currentDevicePixelRatio = r),
      (c.height = d),
      (c.width = h),
      s.ctx.setTransform(r, 0, 0, r, 0, 0),
      !0)
    : !1;
}
const Nv = (function () {
  let s = !1;
  try {
    const e = {
      get passive() {
        return ((s = !0), !1);
      },
    };
    Mc() &&
      (window.addEventListener("test", null, e),
      window.removeEventListener("test", null, e));
  } catch {}
  return s;
})();
function Uh(s, e) {
  const n = _v(s, e),
    r = n && n.match(/^(\d+)(\.\d+)?px$/);
  return r ? +r[1] : void 0;
}
function di(s, e, n, r) {
  return { x: s.x + n * (e.x - s.x), y: s.y + n * (e.y - s.y) };
}
function Cv(s, e, n, r) {
  return {
    x: s.x + n * (e.x - s.x),
    y:
      r === "middle"
        ? n < 0.5
          ? s.y
          : e.y
        : r === "after"
          ? n < 1
            ? s.y
            : e.y
          : n > 0
            ? e.y
            : s.y,
  };
}
function Mv(s, e, n, r) {
  const o = { x: s.cp2x, y: s.cp2y },
    a = { x: e.cp1x, y: e.cp1y },
    c = di(s, o, n),
    d = di(o, a, n),
    h = di(a, e, n),
    m = di(c, d, n),
    y = di(d, h, n);
  return di(m, y, n);
}
const Ev = function (s, e) {
    return {
      x(n) {
        return s + s + e - n;
      },
      setWidth(n) {
        e = n;
      },
      textAlign(n) {
        return n === "center" ? n : n === "right" ? "left" : "right";
      },
      xPlus(n, r) {
        return n - r;
      },
      leftForLtr(n, r) {
        return n - r;
      },
    };
  },
  Pv = function () {
    return {
      x(s) {
        return s;
      },
      setWidth(s) {},
      textAlign(s) {
        return s;
      },
      xPlus(s, e) {
        return s + e;
      },
      leftForLtr(s, e) {
        return s;
      },
    };
  };
function Ki(s, e, n) {
  return s ? Ev(e, n) : Pv();
}
function ap(s, e) {
  let n, r;
  (e === "ltr" || e === "rtl") &&
    ((n = s.canvas.style),
    (r = [n.getPropertyValue("direction"), n.getPropertyPriority("direction")]),
    n.setProperty("direction", e, "important"),
    (s.prevTextDirection = r));
}
function cp(s, e) {
  e !== void 0 &&
    (delete s.prevTextDirection,
    s.canvas.style.setProperty("direction", e[0], e[1]));
}
function up(s) {
  return s === "angle"
    ? { between: or, compare: Cy, normalize: Mt }
    : { between: hi, compare: (e, n) => e - n, normalize: (e) => e };
}
function $h({ start: s, end: e, count: n, loop: r, style: o }) {
  return {
    start: s % n,
    end: e % n,
    loop: r && (e - s + 1) % n === 0,
    style: o,
  };
}
function Tv(s, e, n) {
  const { property: r, start: o, end: a } = n,
    { between: c, normalize: d } = up(r),
    h = e.length;
  let { start: m, end: y, loop: x } = s,
    _,
    k;
  if (x) {
    for (m += h, y += h, _ = 0, k = h; _ < k && c(d(e[m % h][r]), o, a); ++_)
      (m--, y--);
    ((m %= h), (y %= h));
  }
  return (y < m && (y += h), { start: m, end: y, loop: x, style: s.style });
}
function dp(s, e, n) {
  if (!n) return [s];
  const { property: r, start: o, end: a } = n,
    c = e.length,
    { compare: d, between: h, normalize: m } = up(r),
    { start: y, end: x, loop: _, style: k } = Tv(s, e, n),
    S = [];
  let b = !1,
    j = null,
    T,
    I,
    A;
  const W = () => h(o, A, T) && d(o, A) !== 0,
    z = () => d(a, T) === 0 || h(a, A, T),
    U = () => b || W(),
    R = () => !b || z();
  for (let F = y, te = y; F <= x; ++F)
    ((I = e[F % c]),
      !I.skip &&
        ((T = m(I[r])),
        T !== A &&
          ((b = h(T, o, a)),
          j === null && U() && (j = d(T, o) === 0 ? F : te),
          j !== null &&
            R() &&
            (S.push($h({ start: j, end: F, loop: _, count: c, style: k })),
            (j = null)),
          (te = F),
          (A = T))));
  return (
    j !== null && S.push($h({ start: j, end: x, loop: _, count: c, style: k })),
    S
  );
}
function hp(s, e) {
  const n = [],
    r = s.segments;
  for (let o = 0; o < r.length; o++) {
    const a = dp(r[o], s.points, e);
    a.length && n.push(...a);
  }
  return n;
}
function Ov(s, e, n, r) {
  let o = 0,
    a = e - 1;
  if (n && !r) for (; o < e && !s[o].skip; ) o++;
  for (; o < e && s[o].skip; ) o++;
  for (o %= e, n && (a += o); a > o && s[a % e].skip; ) a--;
  return ((a %= e), { start: o, end: a });
}
function Dv(s, e, n, r) {
  const o = s.length,
    a = [];
  let c = e,
    d = s[e],
    h;
  for (h = e + 1; h <= n; ++h) {
    const m = s[h % o];
    (m.skip || m.stop
      ? d.skip ||
        ((r = !1),
        a.push({ start: e % o, end: (h - 1) % o, loop: r }),
        (e = c = m.stop ? h : null))
      : ((c = h), d.skip && (e = h)),
      (d = m));
  }
  return (c !== null && a.push({ start: e % o, end: c % o, loop: r }), a);
}
function Rv(s, e) {
  const n = s.points,
    r = s.options.spanGaps,
    o = n.length;
  if (!o) return [];
  const a = !!s._loop,
    { start: c, end: d } = Ov(n, o, a, r);
  if (r === !0) return Yh(s, [{ start: c, end: d, loop: a }], n, e);
  const h = d < c ? d + o : d,
    m = !!s._fullLoop && c === 0 && d === o - 1;
  return Yh(s, Dv(n, c, h, m), n, e);
}
function Yh(s, e, n, r) {
  return !r || !r.setContext || !n ? e : Lv(s, e, n, r);
}
function Lv(s, e, n, r) {
  const o = s._chart.getContext(),
    a = Kh(s.options),
    {
      _datasetIndex: c,
      options: { spanGaps: d },
    } = s,
    h = n.length,
    m = [];
  let y = a,
    x = e[0].start,
    _ = x;
  function k(S, b, j, T) {
    const I = d ? -1 : 1;
    if (S !== b) {
      for (S += h; n[S % h].skip; ) S -= I;
      for (; n[b % h].skip; ) b += I;
      S % h !== b % h &&
        (m.push({ start: S % h, end: b % h, loop: j, style: T }),
        (y = T),
        (x = b % h));
    }
  }
  for (const S of e) {
    x = d ? x : S.start;
    let b = n[x % h],
      j;
    for (_ = x + 1; _ <= S.end; _++) {
      const T = n[_ % h];
      ((j = Kh(
        r.setContext(
          gi(o, {
            type: "segment",
            p0: b,
            p1: T,
            p0DataIndex: (_ - 1) % h,
            p1DataIndex: _ % h,
            datasetIndex: c,
          }),
        ),
      )),
        Iv(j, y) && k(x, _ - 1, S.loop, y),
        (b = T),
        (y = j));
    }
    x < _ - 1 && k(x, _ - 1, S.loop, y);
  }
  return m;
}
function Kh(s) {
  return {
    backgroundColor: s.backgroundColor,
    borderCapStyle: s.borderCapStyle,
    borderDash: s.borderDash,
    borderDashOffset: s.borderDashOffset,
    borderJoinStyle: s.borderJoinStyle,
    borderWidth: s.borderWidth,
    borderColor: s.borderColor,
  };
}
function Iv(s, e) {
  if (!e) return !1;
  const n = [],
    r = function (o, a) {
      return Sc(a) ? (n.includes(a) || n.push(a), n.indexOf(a)) : a;
    };
  return JSON.stringify(s, r) !== JSON.stringify(e, r);
}
function No(s, e, n) {
  return s.options.clip ? s[n] : e[n];
}
function Av(s, e) {
  const { xScale: n, yScale: r } = s;
  return n && r
    ? {
        left: No(n, e, "left"),
        right: No(n, e, "right"),
        top: No(r, e, "top"),
        bottom: No(r, e, "bottom"),
      }
    : e;
}
function fp(s, e) {
  const n = e._clip;
  if (n.disabled) return !1;
  const r = Av(e, s.chartArea);
  return {
    left: n.left === !1 ? 0 : r.left - (n.left === !0 ? 0 : n.left),
    right: n.right === !1 ? s.width : r.right + (n.right === !0 ? 0 : n.right),
    top: n.top === !1 ? 0 : r.top - (n.top === !0 ? 0 : n.top),
    bottom:
      n.bottom === !1 ? s.height : r.bottom + (n.bottom === !0 ? 0 : n.bottom),
  };
}
/*!
 * Chart.js v4.6.1
 * https://www.chartjs.org
 * (c) 2026 Chart.js Contributors
 * Released under the MIT License
 */ class zv {
  constructor() {
    ((this._request = null),
      (this._charts = new Map()),
      (this._running = !1),
      (this._lastDate = void 0));
  }
  _notify(e, n, r, o) {
    const a = n.listeners[o],
      c = n.duration;
    a.forEach((d) =>
      d({
        chart: e,
        initial: n.initial,
        numSteps: c,
        currentStep: Math.min(r - n.start, c),
      }),
    );
  }
  _refresh() {
    this._request ||
      ((this._running = !0),
      (this._request = Jf.call(window, () => {
        (this._update(),
          (this._request = null),
          this._running && this._refresh());
      })));
  }
  _update(e = Date.now()) {
    let n = 0;
    (this._charts.forEach((r, o) => {
      if (!r.running || !r.items.length) return;
      const a = r.items;
      let c = a.length - 1,
        d = !1,
        h;
      for (; c >= 0; --c)
        ((h = a[c]),
          h._active
            ? (h._total > r.duration && (r.duration = h._total),
              h.tick(e),
              (d = !0))
            : ((a[c] = a[a.length - 1]), a.pop()));
      (d && (o.draw(), this._notify(o, r, e, "progress")),
        a.length ||
          ((r.running = !1),
          this._notify(o, r, e, "complete"),
          (r.initial = !1)),
        (n += a.length));
    }),
      (this._lastDate = e),
      n === 0 && (this._running = !1));
  }
  _getAnims(e) {
    const n = this._charts;
    let r = n.get(e);
    return (
      r ||
        ((r = {
          running: !1,
          initial: !0,
          items: [],
          listeners: { complete: [], progress: [] },
        }),
        n.set(e, r)),
      r
    );
  }
  listen(e, n, r) {
    this._getAnims(e).listeners[n].push(r);
  }
  add(e, n) {
    !n || !n.length || this._getAnims(e).items.push(...n);
  }
  has(e) {
    return this._getAnims(e).items.length > 0;
  }
  start(e) {
    const n = this._charts.get(e);
    n &&
      ((n.running = !0),
      (n.start = Date.now()),
      (n.duration = n.items.reduce((r, o) => Math.max(r, o._duration), 0)),
      this._refresh());
  }
  running(e) {
    if (!this._running) return !1;
    const n = this._charts.get(e);
    return !(!n || !n.running || !n.items.length);
  }
  stop(e) {
    const n = this._charts.get(e);
    if (!n || !n.items.length) return;
    const r = n.items;
    let o = r.length - 1;
    for (; o >= 0; --o) r[o].cancel();
    ((n.items = []), this._notify(e, n, Date.now(), "complete"));
  }
  remove(e) {
    return this._charts.delete(e);
  }
}
var fn = new zv();
const Xh = "transparent",
  Fv = {
    boolean(s, e, n) {
      return n > 0.5 ? e : s;
    },
    color(s, e, n) {
      const r = Ah(s || Xh),
        o = r.valid && Ah(e || Xh);
      return o && o.valid ? o.mix(r, n).hexString() : e;
    },
    number(s, e, n) {
      return s + (e - s) * n;
    },
  };
class Bv {
  constructor(e, n, r, o) {
    const a = n[r];
    o = bo([e.to, o, a, e.from]);
    const c = bo([e.from, a, o]);
    ((this._active = !0),
      (this._fn = e.fn || Fv[e.type || typeof c]),
      (this._easing = Js[e.easing] || Js.linear),
      (this._start = Math.floor(Date.now() + (e.delay || 0))),
      (this._duration = this._total = Math.floor(e.duration)),
      (this._loop = !!e.loop),
      (this._target = n),
      (this._prop = r),
      (this._from = c),
      (this._to = o),
      (this._promises = void 0));
  }
  active() {
    return this._active;
  }
  update(e, n, r) {
    if (this._active) {
      this._notify(!1);
      const o = this._target[this._prop],
        a = r - this._start,
        c = this._duration - a;
      ((this._start = r),
        (this._duration = Math.floor(Math.max(c, e.duration))),
        (this._total += a),
        (this._loop = !!e.loop),
        (this._to = bo([e.to, n, o, e.from])),
        (this._from = bo([e.from, o, n])));
    }
  }
  cancel() {
    this._active &&
      (this.tick(Date.now()), (this._active = !1), this._notify(!1));
  }
  tick(e) {
    const n = e - this._start,
      r = this._duration,
      o = this._prop,
      a = this._from,
      c = this._loop,
      d = this._to;
    let h;
    if (((this._active = a !== d && (c || n < r)), !this._active)) {
      ((this._target[o] = d), this._notify(!0));
      return;
    }
    if (n < 0) {
      this._target[o] = a;
      return;
    }
    ((h = (n / r) % 2),
      (h = c && h > 1 ? 2 - h : h),
      (h = this._easing(Math.min(1, Math.max(0, h)))),
      (this._target[o] = this._fn(a, d, h)));
  }
  wait() {
    const e = this._promises || (this._promises = []);
    return new Promise((n, r) => {
      e.push({ res: n, rej: r });
    });
  }
  _notify(e) {
    const n = e ? "res" : "rej",
      r = this._promises || [];
    for (let o = 0; o < r.length; o++) r[o][n]();
  }
}
class pp {
  constructor(e, n) {
    ((this._chart = e), (this._properties = new Map()), this.configure(n));
  }
  configure(e) {
    if (!Se(e)) return;
    const n = Object.keys(Ke.animation),
      r = this._properties;
    Object.getOwnPropertyNames(e).forEach((o) => {
      const a = e[o];
      if (!Se(a)) return;
      const c = {};
      for (const d of n) c[d] = a[d];
      ((nt(a.properties) && a.properties) || [o]).forEach((d) => {
        (d === o || !r.has(d)) && r.set(d, c);
      });
    });
  }
  _animateOptions(e, n) {
    const r = n.options,
      o = Wv(e, r);
    if (!o) return [];
    const a = this._createAnimations(o, r);
    return (
      r.$shared &&
        Hv(e.options.$animations, r).then(
          () => {
            e.options = r;
          },
          () => {},
        ),
      a
    );
  }
  _createAnimations(e, n) {
    const r = this._properties,
      o = [],
      a = e.$animations || (e.$animations = {}),
      c = Object.keys(n),
      d = Date.now();
    let h;
    for (h = c.length - 1; h >= 0; --h) {
      const m = c[h];
      if (m.charAt(0) === "$") continue;
      if (m === "options") {
        o.push(...this._animateOptions(e, n));
        continue;
      }
      const y = n[m];
      let x = a[m];
      const _ = r.get(m);
      if (x)
        if (_ && x.active()) {
          x.update(_, y, d);
          continue;
        } else x.cancel();
      if (!_ || !_.duration) {
        e[m] = y;
        continue;
      }
      ((a[m] = x = new Bv(_, e, m, y)), o.push(x));
    }
    return o;
  }
  update(e, n) {
    if (this._properties.size === 0) {
      Object.assign(e, n);
      return;
    }
    const r = this._createAnimations(e, n);
    if (r.length) return (fn.add(this._chart, r), !0);
  }
}
function Hv(s, e) {
  const n = [],
    r = Object.keys(e);
  for (let o = 0; o < r.length; o++) {
    const a = s[r[o]];
    a && a.active() && n.push(a.wait());
  }
  return Promise.all(n);
}
function Wv(s, e) {
  if (!e) return;
  let n = s.options;
  if (!n) {
    s.options = e;
    return;
  }
  return (
    n.$shared &&
      (s.options = n = Object.assign({}, n, { $shared: !1, $animations: {} })),
    n
  );
}
function Qh(s, e) {
  const n = (s && s.options) || {},
    r = n.reverse,
    o = n.min === void 0 ? e : 0,
    a = n.max === void 0 ? e : 0;
  return { start: r ? a : o, end: r ? o : a };
}
function Vv(s, e, n) {
  if (n === !1) return !1;
  const r = Qh(s, n),
    o = Qh(e, n);
  return { top: o.end, right: r.end, bottom: o.start, left: r.start };
}
function Uv(s) {
  let e, n, r, o;
  return (
    Se(s)
      ? ((e = s.top), (n = s.right), (r = s.bottom), (o = s.left))
      : (e = n = r = o = s),
    { top: e, right: n, bottom: r, left: o, disabled: s === !1 }
  );
}
function mp(s, e) {
  const n = [],
    r = s._getSortedDatasetMetas(e);
  let o, a;
  for (o = 0, a = r.length; o < a; ++o) n.push(r[o].index);
  return n;
}
function Gh(s, e, n, r = {}) {
  const o = s.keys,
    a = r.mode === "single";
  let c, d, h, m;
  if (e === null) return;
  let y = !1;
  for (c = 0, d = o.length; c < d; ++c) {
    if (((h = +o[c]), h === n)) {
      if (((y = !0), r.all)) continue;
      break;
    }
    ((m = s.values[h]), ct(m) && (a || e === 0 || Qi(e) === Qi(m)) && (e += m));
  }
  return !y && !r.all ? 0 : e;
}
function $v(s, e) {
  const { iScale: n, vScale: r } = e,
    o = n.axis === "x" ? "x" : "y",
    a = r.axis === "x" ? "x" : "y",
    c = Object.keys(s),
    d = new Array(c.length);
  let h, m, y;
  for (h = 0, m = c.length; h < m; ++h)
    ((y = c[h]), (d[h] = { [o]: y, [a]: s[y] }));
  return d;
}
function Xa(s, e) {
  const n = s && s.options.stacked;
  return n || (n === void 0 && e.stack !== void 0);
}
function Yv(s, e, n) {
  return `${s.id}.${e.id}.${n.stack || n.type}`;
}
function Kv(s) {
  const { min: e, max: n, minDefined: r, maxDefined: o } = s.getUserBounds();
  return {
    min: r ? e : Number.NEGATIVE_INFINITY,
    max: o ? n : Number.POSITIVE_INFINITY,
  };
}
function Xv(s, e, n) {
  const r = s[e] || (s[e] = {});
  return r[n] || (r[n] = {});
}
function qh(s, e, n, r) {
  for (const o of e.getMatchingVisibleMetas(r).reverse()) {
    const a = s[o.index];
    if ((n && a > 0) || (!n && a < 0)) return o.index;
  }
  return null;
}
function Jh(s, e) {
  const { chart: n, _cachedMeta: r } = s,
    o = n._stacks || (n._stacks = {}),
    { iScale: a, vScale: c, index: d } = r,
    h = a.axis,
    m = c.axis,
    y = Yv(a, c, r),
    x = e.length;
  let _;
  for (let k = 0; k < x; ++k) {
    const S = e[k],
      { [h]: b, [m]: j } = S,
      T = S._stacks || (S._stacks = {});
    ((_ = T[m] = Xv(o, y, b)),
      (_[d] = j),
      (_._top = qh(_, c, !0, r.type)),
      (_._bottom = qh(_, c, !1, r.type)));
    const I = _._visualValues || (_._visualValues = {});
    I[d] = j;
  }
}
function Qa(s, e) {
  const n = s.scales;
  return Object.keys(n)
    .filter((r) => n[r].axis === e)
    .shift();
}
function Qv(s, e) {
  return gi(s, {
    active: !1,
    dataset: void 0,
    datasetIndex: e,
    index: e,
    mode: "default",
    type: "dataset",
  });
}
function Gv(s, e, n) {
  return gi(s, {
    active: !1,
    dataIndex: e,
    parsed: void 0,
    raw: void 0,
    element: n,
    index: e,
    mode: "default",
    type: "data",
  });
}
function Bs(s, e) {
  const n = s.controller.index,
    r = s.vScale && s.vScale.axis;
  if (r) {
    e = e || s._parsed;
    for (const o of e) {
      const a = o._stacks;
      !a ||
        a[r] === void 0 ||
        a[r][n] === void 0 ||
        (delete a[r][n],
        a[r]._visualValues !== void 0 &&
          a[r]._visualValues[n] !== void 0 &&
          delete a[r]._visualValues[n]);
    }
  }
}
const Ga = (s) => s === "reset" || s === "none",
  Zh = (s, e) => (e ? s : Object.assign({}, s)),
  qv = (s, e, n) =>
    s && !e.hidden && e._stacked && { keys: mp(n, !0), values: null };
class Xi {
  constructor(e, n) {
    ((this.chart = e),
      (this._ctx = e.ctx),
      (this.index = n),
      (this._cachedDataOpts = {}),
      (this._cachedMeta = this.getMeta()),
      (this._type = this._cachedMeta.type),
      (this.options = void 0),
      (this._parsing = !1),
      (this._data = void 0),
      (this._objectData = void 0),
      (this._sharedOptions = void 0),
      (this._drawStart = void 0),
      (this._drawCount = void 0),
      (this.enableOptionSharing = !1),
      (this.supportsDecimation = !1),
      (this.$context = void 0),
      (this._syncList = []),
      (this.datasetElementType = new.target.datasetElementType),
      (this.dataElementType = new.target.dataElementType),
      this.initialize());
  }
  initialize() {
    const e = this._cachedMeta;
    (this.configure(),
      this.linkScales(),
      (e._stacked = Xa(e.vScale, e)),
      this.addElements(),
      this.options.fill &&
        !this.chart.isPluginEnabled("filler") &&
        console.warn(
          "Tried to use the 'fill' option without the 'Filler' plugin enabled. Please import and register the 'Filler' plugin and make sure it is not disabled in the options",
        ));
  }
  updateIndex(e) {
    (this.index !== e && Bs(this._cachedMeta), (this.index = e));
  }
  linkScales() {
    const e = this.chart,
      n = this._cachedMeta,
      r = this.getDataset(),
      o = (x, _, k, S) => (x === "x" ? _ : x === "r" ? S : k),
      a = (n.xAxisID = ve(r.xAxisID, Qa(e, "x"))),
      c = (n.yAxisID = ve(r.yAxisID, Qa(e, "y"))),
      d = (n.rAxisID = ve(r.rAxisID, Qa(e, "r"))),
      h = n.indexAxis,
      m = (n.iAxisID = o(h, a, c, d)),
      y = (n.vAxisID = o(h, c, a, d));
    ((n.xScale = this.getScaleForId(a)),
      (n.yScale = this.getScaleForId(c)),
      (n.rScale = this.getScaleForId(d)),
      (n.iScale = this.getScaleForId(m)),
      (n.vScale = this.getScaleForId(y)));
  }
  getDataset() {
    return this.chart.data.datasets[this.index];
  }
  getMeta() {
    return this.chart.getDatasetMeta(this.index);
  }
  getScaleForId(e) {
    return this.chart.scales[e];
  }
  _getOtherScale(e) {
    const n = this._cachedMeta;
    return e === n.iScale ? n.vScale : n.iScale;
  }
  reset() {
    this._update("reset");
  }
  _destroy() {
    const e = this._cachedMeta;
    (this._data && Rh(this._data, this), e._stacked && Bs(e));
  }
  _dataCheck() {
    const e = this.getDataset(),
      n = e.data || (e.data = []),
      r = this._data;
    if (Se(n)) {
      const o = this._cachedMeta;
      this._data = $v(n, o);
    } else if (r !== n) {
      if (r) {
        Rh(r, this);
        const o = this._cachedMeta;
        (Bs(o), (o._parsed = []));
      }
      (n && Object.isExtensible(n) && Ty(n, this),
        (this._syncList = []),
        (this._data = n));
    }
  }
  addElements() {
    const e = this._cachedMeta;
    (this._dataCheck(),
      this.datasetElementType && (e.dataset = new this.datasetElementType()));
  }
  buildOrUpdateElements(e) {
    const n = this._cachedMeta,
      r = this.getDataset();
    let o = !1;
    this._dataCheck();
    const a = n._stacked;
    ((n._stacked = Xa(n.vScale, n)),
      n.stack !== r.stack && ((o = !0), Bs(n), (n.stack = r.stack)),
      this._resyncElements(e),
      (o || a !== n._stacked) &&
        (Jh(this, n._parsed), (n._stacked = Xa(n.vScale, n))));
  }
  configure() {
    const e = this.chart.config,
      n = e.datasetScopeKeys(this._type),
      r = e.getOptionScopes(this.getDataset(), n, !0);
    ((this.options = e.createResolver(r, this.getContext())),
      (this._parsing = this.options.parsing),
      (this._cachedDataOpts = {}));
  }
  parse(e, n) {
    const { _cachedMeta: r, _data: o } = this,
      { iScale: a, _stacked: c } = r,
      d = a.axis;
    let h = e === 0 && n === o.length ? !0 : r._sorted,
      m = e > 0 && r._parsed[e - 1],
      y,
      x,
      _;
    if (this._parsing === !1) ((r._parsed = o), (r._sorted = !0), (_ = o));
    else {
      nt(o[e])
        ? (_ = this.parseArrayData(r, o, e, n))
        : Se(o[e])
          ? (_ = this.parseObjectData(r, o, e, n))
          : (_ = this.parsePrimitiveData(r, o, e, n));
      const k = () => x[d] === null || (m && x[d] < m[d]);
      for (y = 0; y < n; ++y)
        ((r._parsed[y + e] = x = _[y]), h && (k() && (h = !1), (m = x)));
      r._sorted = h;
    }
    c && Jh(this, _);
  }
  parsePrimitiveData(e, n, r, o) {
    const { iScale: a, vScale: c } = e,
      d = a.axis,
      h = c.axis,
      m = a.getLabels(),
      y = a === c,
      x = new Array(o);
    let _, k, S;
    for (_ = 0, k = o; _ < k; ++_)
      ((S = _ + r),
        (x[_] = { [d]: y || a.parse(m[S], S), [h]: c.parse(n[S], S) }));
    return x;
  }
  parseArrayData(e, n, r, o) {
    const { xScale: a, yScale: c } = e,
      d = new Array(o);
    let h, m, y, x;
    for (h = 0, m = o; h < m; ++h)
      ((y = h + r),
        (x = n[y]),
        (d[h] = { x: a.parse(x[0], y), y: c.parse(x[1], y) }));
    return d;
  }
  parseObjectData(e, n, r, o) {
    const { xScale: a, yScale: c } = e,
      { xAxisKey: d = "x", yAxisKey: h = "y" } = this._parsing,
      m = new Array(o);
    let y, x, _, k;
    for (y = 0, x = o; y < x; ++y)
      ((_ = y + r),
        (k = n[_]),
        (m[y] = { x: a.parse(sr(k, d), _), y: c.parse(sr(k, h), _) }));
    return m;
  }
  getParsed(e) {
    return this._cachedMeta._parsed[e];
  }
  getDataElement(e) {
    return this._cachedMeta.data[e];
  }
  applyStack(e, n, r) {
    const o = this.chart,
      a = this._cachedMeta,
      c = n[e.axis],
      d = { keys: mp(o, !0), values: n._stacks[e.axis]._visualValues };
    return Gh(d, c, a.index, { mode: r });
  }
  updateRangeFromParsed(e, n, r, o) {
    const a = r[n.axis];
    let c = a === null ? NaN : a;
    const d = o && r._stacks[n.axis];
    (o && d && ((o.values = d), (c = Gh(o, a, this._cachedMeta.index))),
      (e.min = Math.min(e.min, c)),
      (e.max = Math.max(e.max, c)));
  }
  getMinMax(e, n) {
    const r = this._cachedMeta,
      o = r._parsed,
      a = r._sorted && e === r.iScale,
      c = o.length,
      d = this._getOtherScale(e),
      h = qv(n, r, this.chart),
      m = { min: Number.POSITIVE_INFINITY, max: Number.NEGATIVE_INFINITY },
      { min: y, max: x } = Kv(d);
    let _, k;
    function S() {
      k = o[_];
      const b = k[d.axis];
      return !ct(k[e.axis]) || y > b || x < b;
    }
    for (
      _ = 0;
      _ < c && !(!S() && (this.updateRangeFromParsed(m, e, k, h), a));
      ++_
    );
    if (a) {
      for (_ = c - 1; _ >= 0; --_)
        if (!S()) {
          this.updateRangeFromParsed(m, e, k, h);
          break;
        }
    }
    return m;
  }
  getAllParsedValues(e) {
    const n = this._cachedMeta._parsed,
      r = [];
    let o, a, c;
    for (o = 0, a = n.length; o < a; ++o)
      ((c = n[o][e.axis]), ct(c) && r.push(c));
    return r;
  }
  getMaxOverflow() {
    return !1;
  }
  getLabelAndValue(e) {
    const n = this._cachedMeta,
      r = n.iScale,
      o = n.vScale,
      a = this.getParsed(e);
    return {
      label: r ? "" + r.getLabelForValue(a[r.axis]) : "",
      value: o ? "" + o.getLabelForValue(a[o.axis]) : "",
    };
  }
  _update(e) {
    const n = this._cachedMeta;
    (this.update(e || "default"),
      (n._clip = Uv(
        ve(this.options.clip, Vv(n.xScale, n.yScale, this.getMaxOverflow())),
      )));
  }
  update(e) {}
  draw() {
    const e = this._ctx,
      n = this.chart,
      r = this._cachedMeta,
      o = r.data || [],
      a = n.chartArea,
      c = [],
      d = this._drawStart || 0,
      h = this._drawCount || o.length - d,
      m = this.options.drawActiveElementsOnTop;
    let y;
    for (r.dataset && r.dataset.draw(e, a, d, h), y = d; y < d + h; ++y) {
      const x = o[y];
      x.hidden || (x.active && m ? c.push(x) : x.draw(e, a));
    }
    for (y = 0; y < c.length; ++y) c[y].draw(e, a);
  }
  getStyle(e, n) {
    const r = n ? "active" : "default";
    return e === void 0 && this._cachedMeta.dataset
      ? this.resolveDatasetElementOptions(r)
      : this.resolveDataElementOptions(e || 0, r);
  }
  getContext(e, n, r) {
    const o = this.getDataset();
    let a;
    if (e >= 0 && e < this._cachedMeta.data.length) {
      const c = this._cachedMeta.data[e];
      ((a = c.$context || (c.$context = Gv(this.getContext(), e, c))),
        (a.parsed = this.getParsed(e)),
        (a.raw = o.data[e]),
        (a.index = a.dataIndex = e));
    } else
      ((a =
        this.$context ||
        (this.$context = Qv(this.chart.getContext(), this.index))),
        (a.dataset = o),
        (a.index = a.datasetIndex = this.index));
    return ((a.active = !!n), (a.mode = r), a);
  }
  resolveDatasetElementOptions(e) {
    return this._resolveElementOptions(this.datasetElementType.id, e);
  }
  resolveDataElementOptions(e, n) {
    return this._resolveElementOptions(this.dataElementType.id, n, e);
  }
  _resolveElementOptions(e, n = "default", r) {
    const o = n === "active",
      a = this._cachedDataOpts,
      c = e + "-" + n,
      d = a[c],
      h = this.enableOptionSharing && Fo(r);
    if (d) return Zh(d, h);
    const m = this.chart.config,
      y = m.datasetElementScopeKeys(this._type, e),
      x = o ? [`${e}Hover`, "hover", e, ""] : [e, ""],
      _ = m.getOptionScopes(this.getDataset(), y),
      k = Object.keys(Ke.elements[e]),
      S = () => this.getContext(r, o, n),
      b = m.resolveNamedOptions(_, k, S, x);
    return (
      b.$shared && ((b.$shared = h), (a[c] = Object.freeze(Zh(b, h)))),
      b
    );
  }
  _resolveAnimations(e, n, r) {
    const o = this.chart,
      a = this._cachedDataOpts,
      c = `animation-${n}`,
      d = a[c];
    if (d) return d;
    let h;
    if (o.options.animation !== !1) {
      const y = this.chart.config,
        x = y.datasetAnimationScopeKeys(this._type, n),
        _ = y.getOptionScopes(this.getDataset(), x);
      h = y.createResolver(_, this.getContext(e, r, n));
    }
    const m = new pp(o, h && h.animations);
    return (h && h._cacheable && (a[c] = Object.freeze(m)), m);
  }
  getSharedOptions(e) {
    if (e.$shared)
      return (
        this._sharedOptions || (this._sharedOptions = Object.assign({}, e))
      );
  }
  includeOptions(e, n) {
    return !n || Ga(e) || this.chart._animationsDisabled;
  }
  _getSharedOptions(e, n) {
    const r = this.resolveDataElementOptions(e, n),
      o = this._sharedOptions,
      a = this.getSharedOptions(r),
      c = this.includeOptions(n, a) || a !== o;
    return (
      this.updateSharedOptions(a, n, r),
      { sharedOptions: a, includeOptions: c }
    );
  }
  updateElement(e, n, r, o) {
    Ga(o) ? Object.assign(e, r) : this._resolveAnimations(n, o).update(e, r);
  }
  updateSharedOptions(e, n, r) {
    e && !Ga(n) && this._resolveAnimations(void 0, n).update(e, r);
  }
  _setStyle(e, n, r, o) {
    e.active = o;
    const a = this.getStyle(n, o);
    this._resolveAnimations(n, r, o).update(e, {
      options: (!o && this.getSharedOptions(a)) || a,
    });
  }
  removeHoverStyle(e, n, r) {
    this._setStyle(e, r, "active", !1);
  }
  setHoverStyle(e, n, r) {
    this._setStyle(e, r, "active", !0);
  }
  _removeDatasetHoverStyle() {
    const e = this._cachedMeta.dataset;
    e && this._setStyle(e, void 0, "active", !1);
  }
  _setDatasetHoverStyle() {
    const e = this._cachedMeta.dataset;
    e && this._setStyle(e, void 0, "active", !0);
  }
  _resyncElements(e) {
    const n = this._data,
      r = this._cachedMeta.data;
    for (const [d, h, m] of this._syncList) this[d](h, m);
    this._syncList = [];
    const o = r.length,
      a = n.length,
      c = Math.min(a, o);
    (c && this.parse(0, c),
      a > o
        ? this._insertElements(o, a - o, e)
        : a < o && this._removeElements(a, o - a));
  }
  _insertElements(e, n, r = !0) {
    const o = this._cachedMeta,
      a = o.data,
      c = e + n;
    let d;
    const h = (m) => {
      for (m.length += n, d = m.length - 1; d >= c; d--) m[d] = m[d - n];
    };
    for (h(a), d = e; d < c; ++d) a[d] = new this.dataElementType();
    (this._parsing && h(o._parsed),
      this.parse(e, n),
      r && this.updateElements(a, e, n, "reset"));
  }
  updateElements(e, n, r, o) {}
  _removeElements(e, n) {
    const r = this._cachedMeta;
    if (this._parsing) {
      const o = r._parsed.splice(e, n);
      r._stacked && Bs(r, o);
    }
    r.data.splice(e, n);
  }
  _sync(e) {
    if (this._parsing) this._syncList.push(e);
    else {
      const [n, r, o] = e;
      this[n](r, o);
    }
    this.chart._dataChanges.push([this.index, ...e]);
  }
  _onDataPush() {
    const e = arguments.length;
    this._sync(["_insertElements", this.getDataset().data.length - e, e]);
  }
  _onDataPop() {
    this._sync(["_removeElements", this._cachedMeta.data.length - 1, 1]);
  }
  _onDataShift() {
    this._sync(["_removeElements", 0, 1]);
  }
  _onDataSplice(e, n) {
    n && this._sync(["_removeElements", e, n]);
    const r = arguments.length - 2;
    r && this._sync(["_insertElements", e, r]);
  }
  _onDataUnshift() {
    this._sync(["_insertElements", 0, arguments.length]);
  }
}
(oe(Xi, "defaults", {}),
  oe(Xi, "datasetElementType", null),
  oe(Xi, "dataElementType", null));
function Jv(s, e, n) {
  let r = 1,
    o = 1,
    a = 0,
    c = 0;
  if (e < Re) {
    const d = s,
      h = d + e,
      m = Math.cos(d),
      y = Math.sin(d),
      x = Math.cos(h),
      _ = Math.sin(h),
      k = (A, W, z) => (or(A, d, h, !0) ? 1 : Math.max(W, W * n, z, z * n)),
      S = (A, W, z) => (or(A, d, h, !0) ? -1 : Math.min(W, W * n, z, z * n)),
      b = k(0, m, x),
      j = k(qe, y, _),
      T = S(De, m, x),
      I = S(De + qe, y, _);
    ((r = (b - T) / 2),
      (o = (j - I) / 2),
      (a = -(b + T) / 2),
      (c = -(j + I) / 2));
  }
  return { ratioX: r, ratioY: o, offsetX: a, offsetY: c };
}
class Ys extends Xi {
  constructor(e, n) {
    (super(e, n),
      (this.enableOptionSharing = !0),
      (this.innerRadius = void 0),
      (this.outerRadius = void 0),
      (this.offsetX = void 0),
      (this.offsetY = void 0));
  }
  linkScales() {}
  parse(e, n) {
    const r = this.getDataset().data,
      o = this._cachedMeta;
    if (this._parsing === !1) o._parsed = r;
    else {
      let a = (h) => +r[h];
      if (Se(r[e])) {
        const { key: h = "value" } = this._parsing;
        a = (m) => +sr(r[m], h);
      }
      let c, d;
      for (c = e, d = e + n; c < d; ++c) o._parsed[c] = a(c);
    }
  }
  _getRotation() {
    return yn(this.options.rotation - 90);
  }
  _getCircumference() {
    return yn(this.options.circumference);
  }
  _getRotationExtents() {
    let e = Re,
      n = -Re;
    for (let r = 0; r < this.chart.data.datasets.length; ++r)
      if (
        this.chart.isDatasetVisible(r) &&
        this.chart.getDatasetMeta(r).type === this._type
      ) {
        const o = this.chart.getDatasetMeta(r).controller,
          a = o._getRotation(),
          c = o._getCircumference();
        ((e = Math.min(e, a)), (n = Math.max(n, a + c)));
      }
    return { rotation: e, circumference: n - e };
  }
  update(e) {
    const n = this.chart,
      { chartArea: r } = n,
      o = this._cachedMeta,
      a = o.data,
      c =
        this.getMaxBorderWidth() + this.getMaxOffset(a) + this.options.spacing,
      d = Math.max((Math.min(r.width, r.height) - c) / 2, 0),
      h = Math.min(py(this.options.cutout, d), 1),
      m = this._getRingWeight(this.index),
      { circumference: y, rotation: x } = this._getRotationExtents(),
      { ratioX: _, ratioY: k, offsetX: S, offsetY: b } = Jv(x, y, h),
      j = (r.width - c) / _,
      T = (r.height - c) / k,
      I = Math.max(Math.min(j, T) / 2, 0),
      A = Kf(this.options.radius, I),
      W = Math.max(A * h, 0),
      z = (A - W) / this._getVisibleDatasetWeightTotal();
    ((this.offsetX = S * A),
      (this.offsetY = b * A),
      (o.total = this.calculateTotal()),
      (this.outerRadius = A - z * this._getRingWeightOffset(this.index)),
      (this.innerRadius = Math.max(this.outerRadius - z * m, 0)),
      this.updateElements(a, 0, a.length, e));
  }
  _circumference(e, n) {
    const r = this.options,
      o = this._cachedMeta,
      a = this._getCircumference();
    return (n && r.animation.animateRotate) ||
      !this.chart.getDataVisibility(e) ||
      o._parsed[e] === null ||
      o.data[e].hidden
      ? 0
      : this.calculateCircumference((o._parsed[e] * a) / Re);
  }
  updateElements(e, n, r, o) {
    const a = o === "reset",
      c = this.chart,
      d = c.chartArea,
      m = c.options.animation,
      y = (d.left + d.right) / 2,
      x = (d.top + d.bottom) / 2,
      _ = a && m.animateScale,
      k = _ ? 0 : this.innerRadius,
      S = _ ? 0 : this.outerRadius,
      { sharedOptions: b, includeOptions: j } = this._getSharedOptions(n, o);
    let T = this._getRotation(),
      I;
    for (I = 0; I < n; ++I) T += this._circumference(I, a);
    for (I = n; I < n + r; ++I) {
      const A = this._circumference(I, a),
        W = e[I],
        z = {
          x: y + this.offsetX,
          y: x + this.offsetY,
          startAngle: T,
          endAngle: T + A,
          circumference: A,
          outerRadius: S,
          innerRadius: k,
        };
      (j &&
        (z.options =
          b || this.resolveDataElementOptions(I, W.active ? "active" : o)),
        (T += A),
        this.updateElement(W, I, z, o));
    }
  }
  calculateTotal() {
    const e = this._cachedMeta,
      n = e.data;
    let r = 0,
      o;
    for (o = 0; o < n.length; o++) {
      const a = e._parsed[o];
      a !== null &&
        !isNaN(a) &&
        this.chart.getDataVisibility(o) &&
        !n[o].hidden &&
        (r += Math.abs(a));
    }
    return r;
  }
  calculateCircumference(e) {
    const n = this._cachedMeta.total;
    return n > 0 && !isNaN(e) ? Re * (Math.abs(e) / n) : 0;
  }
  getLabelAndValue(e) {
    const n = this._cachedMeta,
      r = this.chart,
      o = r.data.labels || [],
      a = wc(n._parsed[e], r.options.locale);
    return { label: o[e] || "", value: a };
  }
  getMaxBorderWidth(e) {
    let n = 0;
    const r = this.chart;
    let o, a, c, d, h;
    if (!e) {
      for (o = 0, a = r.data.datasets.length; o < a; ++o)
        if (r.isDatasetVisible(o)) {
          ((c = r.getDatasetMeta(o)), (e = c.data), (d = c.controller));
          break;
        }
    }
    if (!e) return 0;
    for (o = 0, a = e.length; o < a; ++o)
      ((h = d.resolveDataElementOptions(o)),
        h.borderAlign !== "inner" &&
          (n = Math.max(n, h.borderWidth || 0, h.hoverBorderWidth || 0)));
    return n;
  }
  getMaxOffset(e) {
    let n = 0;
    for (let r = 0, o = e.length; r < o; ++r) {
      const a = this.resolveDataElementOptions(r);
      n = Math.max(n, a.offset || 0, a.hoverOffset || 0);
    }
    return n;
  }
  _getRingWeightOffset(e) {
    let n = 0;
    for (let r = 0; r < e; ++r)
      this.chart.isDatasetVisible(r) && (n += this._getRingWeight(r));
    return n;
  }
  _getRingWeight(e) {
    return Math.max(ve(this.chart.data.datasets[e].weight, 1), 0);
  }
  _getVisibleDatasetWeightTotal() {
    return this._getRingWeightOffset(this.chart.data.datasets.length) || 1;
  }
}
(oe(Ys, "id", "doughnut"),
  oe(Ys, "defaults", {
    datasetElementType: !1,
    dataElementType: "arc",
    animation: { animateRotate: !0, animateScale: !1 },
    animations: {
      numbers: {
        type: "number",
        properties: [
          "circumference",
          "endAngle",
          "innerRadius",
          "outerRadius",
          "startAngle",
          "x",
          "y",
          "offset",
          "borderWidth",
          "spacing",
        ],
      },
    },
    cutout: "50%",
    rotation: 0,
    circumference: 360,
    radius: "100%",
    spacing: 0,
    spacingMode: "angular",
    indexAxis: "r",
  }),
  oe(Ys, "descriptors", {
    _scriptable: (e) => e !== "spacing" && e !== "spacingMode",
    _indexable: (e) =>
      e !== "spacing" &&
      e !== "spacingMode" &&
      !e.startsWith("borderDash") &&
      !e.startsWith("hoverBorderDash"),
  }),
  oe(Ys, "overrides", {
    aspectRatio: 1,
    plugins: {
      legend: {
        labels: {
          generateLabels(e) {
            const n = e.data,
              {
                labels: {
                  pointStyle: r,
                  textAlign: o,
                  color: a,
                  useBorderRadius: c,
                  borderRadius: d,
                },
              } = e.legend.options;
            return n.labels.length && n.datasets.length
              ? n.labels.map((h, m) => {
                  const x = e.getDatasetMeta(0).controller.getStyle(m);
                  return {
                    text: h,
                    fillStyle: x.backgroundColor,
                    fontColor: a,
                    hidden: !e.getDataVisibility(m),
                    lineDash: x.borderDash,
                    lineDashOffset: x.borderDashOffset,
                    lineJoin: x.borderJoinStyle,
                    lineWidth: x.borderWidth,
                    strokeStyle: x.borderColor,
                    textAlign: o,
                    pointStyle: r,
                    borderRadius: c && (d || x.borderRadius),
                    index: m,
                  };
                })
              : [];
          },
        },
        onClick(e, n, r) {
          (r.chart.toggleDataVisibility(n.index), r.chart.update());
        },
      },
    },
  }));
class Do extends Xi {
  initialize() {
    ((this.enableOptionSharing = !0),
      (this.supportsDecimation = !0),
      super.initialize());
  }
  update(e) {
    const n = this._cachedMeta,
      { dataset: r, data: o = [], _dataset: a } = n,
      c = this.chart._animationsDisabled;
    let { start: d, count: h } = Ly(n, o, c);
    ((this._drawStart = d),
      (this._drawCount = h),
      Iy(n) && ((d = 0), (h = o.length)),
      (r._chart = this.chart),
      (r._datasetIndex = this.index),
      (r._decimated = !!a._decimated),
      (r.points = o));
    const m = this.resolveDatasetElementOptions(e);
    (this.options.showLine || (m.borderWidth = 0),
      (m.segment = this.options.segment),
      this.updateElement(r, void 0, { animated: !c, options: m }, e),
      this.updateElements(o, d, h, e));
  }
  updateElements(e, n, r, o) {
    const a = o === "reset",
      { iScale: c, vScale: d, _stacked: h, _dataset: m } = this._cachedMeta,
      { sharedOptions: y, includeOptions: x } = this._getSharedOptions(n, o),
      _ = c.axis,
      k = d.axis,
      { spanGaps: S, segment: b } = this.options,
      j = rr(S) ? S : Number.POSITIVE_INFINITY,
      T = this.chart._animationsDisabled || a || o === "none",
      I = n + r,
      A = e.length;
    let W = n > 0 && this.getParsed(n - 1);
    for (let z = 0; z < A; ++z) {
      const U = e[z],
        R = T ? U : {};
      if (z < n || z >= I) {
        R.skip = !0;
        continue;
      }
      const F = this.getParsed(z),
        te = Ie(F[k]),
        le = (R[_] = c.getPixelForValue(F[_], z)),
        ie = (R[k] =
          a || te
            ? d.getBasePixel()
            : d.getPixelForValue(h ? this.applyStack(d, F, h) : F[k], z));
      ((R.skip = isNaN(le) || isNaN(ie) || te),
        (R.stop = z > 0 && Math.abs(F[_] - W[_]) > j),
        b && ((R.parsed = F), (R.raw = m.data[z])),
        x &&
          (R.options =
            y || this.resolveDataElementOptions(z, U.active ? "active" : o)),
        T || this.updateElement(U, z, R, o),
        (W = F));
    }
  }
  getMaxOverflow() {
    const e = this._cachedMeta,
      n = e.dataset,
      r = (n.options && n.options.borderWidth) || 0,
      o = e.data || [];
    if (!o.length) return r;
    const a = o[0].size(this.resolveDataElementOptions(0)),
      c = o[o.length - 1].size(this.resolveDataElementOptions(o.length - 1));
    return Math.max(r, a, c) / 2;
  }
  draw() {
    const e = this._cachedMeta;
    (e.dataset.updateControlPoints(this.chart.chartArea, e.iScale.axis),
      super.draw());
  }
}
(oe(Do, "id", "line"),
  oe(Do, "defaults", {
    datasetElementType: "line",
    dataElementType: "point",
    showLine: !0,
    spanGaps: !1,
  }),
  oe(Do, "overrides", {
    scales: { _index_: { type: "category" }, _value_: { type: "linear" } },
  }));
function ci() {
  throw new Error(
    "This method is not implemented: Check that a complete date adapter is provided.",
  );
}
class Pc {
  constructor(e) {
    oe(this, "options");
    this.options = e || {};
  }
  static override(e) {
    Object.assign(Pc.prototype, e);
  }
  init() {}
  formats() {
    return ci();
  }
  parse() {
    return ci();
  }
  format() {
    return ci();
  }
  add() {
    return ci();
  }
  diff() {
    return ci();
  }
  startOf() {
    return ci();
  }
  endOf() {
    return ci();
  }
}
var Zv = { _date: Pc };
function ex(s, e, n, r) {
  const { controller: o, data: a, _sorted: c } = s,
    d = o._cachedMeta.iScale,
    h = s.dataset && s.dataset.options ? s.dataset.options.spanGaps : null;
  if (d && e === d.axis && e !== "r" && c && a.length) {
    const m = d._reversePixels ? Ey : fi;
    if (r) {
      if (o._sharedOptions) {
        const y = a[0],
          x = typeof y.getRange == "function" && y.getRange(e);
        if (x) {
          const _ = m(a, e, n - x),
            k = m(a, e, n + x);
          return { lo: _.lo, hi: k.hi };
        }
      }
    } else {
      const y = m(a, e, n);
      if (h) {
        const { vScale: x } = o._cachedMeta,
          { _parsed: _ } = s,
          k = _.slice(0, y.lo + 1)
            .reverse()
            .findIndex((b) => !Ie(b[x.axis]));
        y.lo -= Math.max(0, k);
        const S = _.slice(y.hi).findIndex((b) => !Ie(b[x.axis]));
        y.hi += Math.max(0, S);
      }
      return y;
    }
  }
  return { lo: 0, hi: a.length - 1 };
}
function Qo(s, e, n, r, o) {
  const a = s.getSortedVisibleDatasetMetas(),
    c = n[e];
  for (let d = 0, h = a.length; d < h; ++d) {
    const { index: m, data: y } = a[d],
      { lo: x, hi: _ } = ex(a[d], e, c, o);
    for (let k = x; k <= _; ++k) {
      const S = y[k];
      S.skip || r(S, m, k);
    }
  }
}
function tx(s) {
  const e = s.indexOf("x") !== -1,
    n = s.indexOf("y") !== -1;
  return function (r, o) {
    const a = e ? Math.abs(r.x - o.x) : 0,
      c = n ? Math.abs(r.y - o.y) : 0;
    return Math.sqrt(Math.pow(a, 2) + Math.pow(c, 2));
  };
}
function qa(s, e, n, r, o) {
  const a = [];
  return (
    (!o && !s.isPointInArea(e)) ||
      Qo(
        s,
        n,
        e,
        function (d, h, m) {
          (!o && !lr(d, s.chartArea, 0)) ||
            (d.inRange(e.x, e.y, r) &&
              a.push({ element: d, datasetIndex: h, index: m }));
        },
        !0,
      ),
    a
  );
}
function nx(s, e, n, r) {
  let o = [];
  function a(c, d, h) {
    const { startAngle: m, endAngle: y } = c.getProps(
        ["startAngle", "endAngle"],
        r,
      ),
      { angle: x } = Gf(c, { x: e.x, y: e.y });
    or(x, m, y) && o.push({ element: c, datasetIndex: d, index: h });
  }
  return (Qo(s, n, e, a), o);
}
function ix(s, e, n, r, o, a) {
  let c = [];
  const d = tx(n);
  let h = Number.POSITIVE_INFINITY;
  function m(y, x, _) {
    const k = y.inRange(e.x, e.y, o);
    if (r && !k) return;
    const S = y.getCenterPoint(o);
    if (!(!!a || s.isPointInArea(S)) && !k) return;
    const j = d(e, S);
    j < h
      ? ((c = [{ element: y, datasetIndex: x, index: _ }]), (h = j))
      : j === h && c.push({ element: y, datasetIndex: x, index: _ });
  }
  return (Qo(s, n, e, m), c);
}
function Ja(s, e, n, r, o, a) {
  return !a && !s.isPointInArea(e)
    ? []
    : n === "r" && !r
      ? nx(s, e, n, o)
      : ix(s, e, n, r, o, a);
}
function ef(s, e, n, r, o) {
  const a = [],
    c = n === "x" ? "inXRange" : "inYRange";
  let d = !1;
  return (
    Qo(s, n, e, (h, m, y) => {
      h[c] &&
        h[c](e[n], o) &&
        (a.push({ element: h, datasetIndex: m, index: y }),
        (d = d || h.inRange(e.x, e.y, o)));
    }),
    r && !d ? [] : a
  );
}
var sx = {
  modes: {
    index(s, e, n, r) {
      const o = ui(e, s),
        a = n.axis || "x",
        c = n.includeInvisible || !1,
        d = n.intersect ? qa(s, o, a, r, c) : Ja(s, o, a, !1, r, c),
        h = [];
      return d.length
        ? (s.getSortedVisibleDatasetMetas().forEach((m) => {
            const y = d[0].index,
              x = m.data[y];
            x &&
              !x.skip &&
              h.push({ element: x, datasetIndex: m.index, index: y });
          }),
          h)
        : [];
    },
    dataset(s, e, n, r) {
      const o = ui(e, s),
        a = n.axis || "xy",
        c = n.includeInvisible || !1;
      let d = n.intersect ? qa(s, o, a, r, c) : Ja(s, o, a, !1, r, c);
      if (d.length > 0) {
        const h = d[0].datasetIndex,
          m = s.getDatasetMeta(h).data;
        d = [];
        for (let y = 0; y < m.length; ++y)
          d.push({ element: m[y], datasetIndex: h, index: y });
      }
      return d;
    },
    point(s, e, n, r) {
      const o = ui(e, s),
        a = n.axis || "xy",
        c = n.includeInvisible || !1;
      return qa(s, o, a, r, c);
    },
    nearest(s, e, n, r) {
      const o = ui(e, s),
        a = n.axis || "xy",
        c = n.includeInvisible || !1;
      return Ja(s, o, a, n.intersect, r, c);
    },
    x(s, e, n, r) {
      const o = ui(e, s);
      return ef(s, o, "x", n.intersect, r);
    },
    y(s, e, n, r) {
      const o = ui(e, s);
      return ef(s, o, "y", n.intersect, r);
    },
  },
};
const gp = ["left", "top", "right", "bottom"];
function Hs(s, e) {
  return s.filter((n) => n.pos === e);
}
function tf(s, e) {
  return s.filter((n) => gp.indexOf(n.pos) === -1 && n.box.axis === e);
}
function Ws(s, e) {
  return s.sort((n, r) => {
    const o = e ? r : n,
      a = e ? n : r;
    return o.weight === a.weight ? o.index - a.index : o.weight - a.weight;
  });
}
function rx(s) {
  const e = [];
  let n, r, o, a, c, d;
  for (n = 0, r = (s || []).length; n < r; ++n)
    ((o = s[n]),
      ({
        position: a,
        options: { stack: c, stackWeight: d = 1 },
      } = o),
      e.push({
        index: n,
        box: o,
        pos: a,
        horizontal: o.isHorizontal(),
        weight: o.weight,
        stack: c && a + c,
        stackWeight: d,
      }));
  return e;
}
function ox(s) {
  const e = {};
  for (const n of s) {
    const { stack: r, pos: o, stackWeight: a } = n;
    if (!r || !gp.includes(o)) continue;
    const c = e[r] || (e[r] = { count: 0, placed: 0, weight: 0, size: 0 });
    (c.count++, (c.weight += a));
  }
  return e;
}
function lx(s, e) {
  const n = ox(s),
    { vBoxMaxWidth: r, hBoxMaxHeight: o } = e;
  let a, c, d;
  for (a = 0, c = s.length; a < c; ++a) {
    d = s[a];
    const { fullSize: h } = d.box,
      m = n[d.stack],
      y = m && d.stackWeight / m.weight;
    d.horizontal
      ? ((d.width = y ? y * r : h && e.availableWidth), (d.height = o))
      : ((d.width = r), (d.height = y ? y * o : h && e.availableHeight));
  }
  return n;
}
function ax(s) {
  const e = rx(s),
    n = Ws(
      e.filter((m) => m.box.fullSize),
      !0,
    ),
    r = Ws(Hs(e, "left"), !0),
    o = Ws(Hs(e, "right")),
    a = Ws(Hs(e, "top"), !0),
    c = Ws(Hs(e, "bottom")),
    d = tf(e, "x"),
    h = tf(e, "y");
  return {
    fullSize: n,
    leftAndTop: r.concat(a),
    rightAndBottom: o.concat(h).concat(c).concat(d),
    chartArea: Hs(e, "chartArea"),
    vertical: r.concat(o).concat(h),
    horizontal: a.concat(c).concat(d),
  };
}
function nf(s, e, n, r) {
  return Math.max(s[n], e[n]) + Math.max(s[r], e[r]);
}
function yp(s, e) {
  ((s.top = Math.max(s.top, e.top)),
    (s.left = Math.max(s.left, e.left)),
    (s.bottom = Math.max(s.bottom, e.bottom)),
    (s.right = Math.max(s.right, e.right)));
}
function cx(s, e, n, r) {
  const { pos: o, box: a } = n,
    c = s.maxPadding;
  if (!Se(o)) {
    n.size && (s[o] -= n.size);
    const x = r[n.stack] || { size: 0, count: 1 };
    ((x.size = Math.max(x.size, n.horizontal ? a.height : a.width)),
      (n.size = x.size / x.count),
      (s[o] += n.size));
  }
  a.getPadding && yp(c, a.getPadding());
  const d = Math.max(0, e.outerWidth - nf(c, s, "left", "right")),
    h = Math.max(0, e.outerHeight - nf(c, s, "top", "bottom")),
    m = d !== s.w,
    y = h !== s.h;
  return (
    (s.w = d),
    (s.h = h),
    n.horizontal ? { same: m, other: y } : { same: y, other: m }
  );
}
function ux(s) {
  const e = s.maxPadding;
  function n(r) {
    const o = Math.max(e[r] - s[r], 0);
    return ((s[r] += o), o);
  }
  ((s.y += n("top")), (s.x += n("left")), n("right"), n("bottom"));
}
function dx(s, e) {
  const n = e.maxPadding;
  function r(o) {
    const a = { left: 0, top: 0, right: 0, bottom: 0 };
    return (
      o.forEach((c) => {
        a[c] = Math.max(e[c], n[c]);
      }),
      a
    );
  }
  return r(s ? ["left", "right"] : ["top", "bottom"]);
}
function Ks(s, e, n, r) {
  const o = [];
  let a, c, d, h, m, y;
  for (a = 0, c = s.length, m = 0; a < c; ++a) {
    ((d = s[a]),
      (h = d.box),
      h.update(d.width || e.w, d.height || e.h, dx(d.horizontal, e)));
    const { same: x, other: _ } = cx(e, n, d, r);
    ((m |= x && o.length), (y = y || _), h.fullSize || o.push(d));
  }
  return (m && Ks(o, e, n, r)) || y;
}
function Co(s, e, n, r, o) {
  ((s.top = n),
    (s.left = e),
    (s.right = e + r),
    (s.bottom = n + o),
    (s.width = r),
    (s.height = o));
}
function sf(s, e, n, r) {
  const o = n.padding;
  let { x: a, y: c } = e;
  for (const d of s) {
    const h = d.box,
      m = r[d.stack] || { placed: 0, weight: 1 },
      y = d.stackWeight / m.weight || 1;
    if (d.horizontal) {
      const x = e.w * y,
        _ = m.size || h.height;
      (Fo(m.start) && (c = m.start),
        h.fullSize
          ? Co(h, o.left, c, n.outerWidth - o.right - o.left, _)
          : Co(h, e.left + m.placed, c, x, _),
        (m.start = c),
        (m.placed += x),
        (c = h.bottom));
    } else {
      const x = e.h * y,
        _ = m.size || h.width;
      (Fo(m.start) && (a = m.start),
        h.fullSize
          ? Co(h, a, o.top, _, n.outerHeight - o.bottom - o.top)
          : Co(h, a, e.top + m.placed, _, x),
        (m.start = a),
        (m.placed += x),
        (a = h.right));
    }
  }
  ((e.x = a), (e.y = c));
}
var Wn = {
  addBox(s, e) {
    (s.boxes || (s.boxes = []),
      (e.fullSize = e.fullSize || !1),
      (e.position = e.position || "top"),
      (e.weight = e.weight || 0),
      (e._layers =
        e._layers ||
        function () {
          return [
            {
              z: 0,
              draw(n) {
                e.draw(n);
              },
            },
          ];
        }),
      s.boxes.push(e));
  },
  removeBox(s, e) {
    const n = s.boxes ? s.boxes.indexOf(e) : -1;
    n !== -1 && s.boxes.splice(n, 1);
  },
  configure(s, e, n) {
    ((e.fullSize = n.fullSize),
      (e.position = n.position),
      (e.weight = n.weight));
  },
  update(s, e, n, r) {
    if (!s) return;
    const o = Ut(s.options.layout.padding),
      a = Math.max(e - o.width, 0),
      c = Math.max(n - o.height, 0),
      d = ax(s.boxes),
      h = d.vertical,
      m = d.horizontal;
    Oe(s.boxes, (b) => {
      typeof b.beforeLayout == "function" && b.beforeLayout();
    });
    const y =
        h.reduce(
          (b, j) => (j.box.options && j.box.options.display === !1 ? b : b + 1),
          0,
        ) || 1,
      x = Object.freeze({
        outerWidth: e,
        outerHeight: n,
        padding: o,
        availableWidth: a,
        availableHeight: c,
        vBoxMaxWidth: a / 2 / y,
        hBoxMaxHeight: c / 2,
      }),
      _ = Object.assign({}, o);
    yp(_, Ut(r));
    const k = Object.assign(
        { maxPadding: _, w: a, h: c, x: o.left, y: o.top },
        o,
      ),
      S = lx(h.concat(m), x);
    (Ks(d.fullSize, k, x, S),
      Ks(h, k, x, S),
      Ks(m, k, x, S) && Ks(h, k, x, S),
      ux(k),
      sf(d.leftAndTop, k, x, S),
      (k.x += k.w),
      (k.y += k.h),
      sf(d.rightAndBottom, k, x, S),
      (s.chartArea = {
        left: k.left,
        top: k.top,
        right: k.left + k.w,
        bottom: k.top + k.h,
        height: k.h,
        width: k.w,
      }),
      Oe(d.chartArea, (b) => {
        const j = b.box;
        (Object.assign(j, s.chartArea),
          j.update(k.w, k.h, { left: 0, top: 0, right: 0, bottom: 0 }));
      }));
  },
};
class vp {
  acquireContext(e, n) {}
  releaseContext(e) {
    return !1;
  }
  addEventListener(e, n, r) {}
  removeEventListener(e, n, r) {}
  getDevicePixelRatio() {
    return 1;
  }
  getMaximumSize(e, n, r, o) {
    return (
      (n = Math.max(0, n || e.width)),
      (r = r || e.height),
      { width: n, height: Math.max(0, o ? Math.floor(n / o) : r) }
    );
  }
  isAttached(e) {
    return !0;
  }
  updateConfig(e) {}
}
class hx extends vp {
  acquireContext(e) {
    return (e && e.getContext && e.getContext("2d")) || null;
  }
  updateConfig(e) {
    e.options.animation = !1;
  }
}
const Ro = "$chartjs",
  fx = {
    touchstart: "mousedown",
    touchmove: "mousemove",
    touchend: "mouseup",
    pointerenter: "mouseenter",
    pointerdown: "mousedown",
    pointermove: "mousemove",
    pointerup: "mouseup",
    pointerleave: "mouseout",
    pointerout: "mouseout",
  },
  rf = (s) => s === null || s === "";
function px(s, e) {
  const n = s.style,
    r = s.getAttribute("height"),
    o = s.getAttribute("width");
  if (
    ((s[Ro] = {
      initial: {
        height: r,
        width: o,
        style: { display: n.display, height: n.height, width: n.width },
      },
    }),
    (n.display = n.display || "block"),
    (n.boxSizing = n.boxSizing || "border-box"),
    rf(o))
  ) {
    const a = Uh(s, "width");
    a !== void 0 && (s.width = a);
  }
  if (rf(r))
    if (s.style.height === "") s.height = s.width / (e || 2);
    else {
      const a = Uh(s, "height");
      a !== void 0 && (s.height = a);
    }
  return s;
}
const xp = Nv ? { passive: !0 } : !1;
function mx(s, e, n) {
  s && s.addEventListener(e, n, xp);
}
function gx(s, e, n) {
  s && s.canvas && s.canvas.removeEventListener(e, n, xp);
}
function yx(s, e) {
  const n = fx[s.type] || s.type,
    { x: r, y: o } = ui(s, e);
  return {
    type: n,
    chart: e,
    native: s,
    x: r !== void 0 ? r : null,
    y: o !== void 0 ? o : null,
  };
}
function Vo(s, e) {
  for (const n of s) if (n === e || n.contains(e)) return !0;
}
function vx(s, e, n) {
  const r = s.canvas,
    o = new MutationObserver((a) => {
      let c = !1;
      for (const d of a)
        ((c = c || Vo(d.addedNodes, r)), (c = c && !Vo(d.removedNodes, r)));
      c && n();
    });
  return (o.observe(document, { childList: !0, subtree: !0 }), o);
}
function xx(s, e, n) {
  const r = s.canvas,
    o = new MutationObserver((a) => {
      let c = !1;
      for (const d of a)
        ((c = c || Vo(d.removedNodes, r)), (c = c && !Vo(d.addedNodes, r)));
      c && n();
    });
  return (o.observe(document, { childList: !0, subtree: !0 }), o);
}
const ar = new Map();
let of = 0;
function _p() {
  const s = window.devicePixelRatio;
  s !== of &&
    ((of = s),
    ar.forEach((e, n) => {
      n.currentDevicePixelRatio !== s && e();
    }));
}
function _x(s, e) {
  (ar.size || window.addEventListener("resize", _p), ar.set(s, e));
}
function kx(s) {
  (ar.delete(s), ar.size || window.removeEventListener("resize", _p));
}
function Sx(s, e, n) {
  const r = s.canvas,
    o = r && Ec(r);
  if (!o) return;
  const a = Zf((d, h) => {
      const m = o.clientWidth;
      (n(d, h), m < o.clientWidth && n());
    }, window),
    c = new ResizeObserver((d) => {
      const h = d[0],
        m = h.contentRect.width,
        y = h.contentRect.height;
      (m === 0 && y === 0) || a(m, y);
    });
  return (c.observe(o), _x(s, a), c);
}
function Za(s, e, n) {
  (n && n.disconnect(), e === "resize" && kx(s));
}
function wx(s, e, n) {
  const r = s.canvas,
    o = Zf((a) => {
      s.ctx !== null && n(yx(a, s));
    }, s);
  return (mx(r, e, o), o);
}
class bx extends vp {
  acquireContext(e, n) {
    const r = e && e.getContext && e.getContext("2d");
    return r && r.canvas === e ? (px(e, n), r) : null;
  }
  releaseContext(e) {
    const n = e.canvas;
    if (!n[Ro]) return !1;
    const r = n[Ro].initial;
    ["height", "width"].forEach((a) => {
      const c = r[a];
      Ie(c) ? n.removeAttribute(a) : n.setAttribute(a, c);
    });
    const o = r.style || {};
    return (
      Object.keys(o).forEach((a) => {
        n.style[a] = o[a];
      }),
      (n.width = n.width),
      delete n[Ro],
      !0
    );
  }
  addEventListener(e, n, r) {
    this.removeEventListener(e, n);
    const o = e.$proxies || (e.$proxies = {}),
      c = { attach: vx, detach: xx, resize: Sx }[n] || wx;
    o[n] = c(e, n, r);
  }
  removeEventListener(e, n) {
    const r = e.$proxies || (e.$proxies = {}),
      o = r[n];
    if (!o) return;
    ((({ attach: Za, detach: Za, resize: Za })[n] || gx)(e, n, o),
      (r[n] = void 0));
  }
  getDevicePixelRatio() {
    return window.devicePixelRatio;
  }
  getMaximumSize(e, n, r, o) {
    return jv(e, n, r, o);
  }
  isAttached(e) {
    const n = e && Ec(e);
    return !!(n && n.isConnected);
  }
}
function jx(s) {
  return !Mc() || (typeof OffscreenCanvas < "u" && s instanceof OffscreenCanvas)
    ? hx
    : bx;
}
class vn {
  constructor() {
    oe(this, "x");
    oe(this, "y");
    oe(this, "active", !1);
    oe(this, "options");
    oe(this, "$animations");
  }
  tooltipPosition(e) {
    const { x: n, y: r } = this.getProps(["x", "y"], e);
    return { x: n, y: r };
  }
  hasValue() {
    return rr(this.x) && rr(this.y);
  }
  getProps(e, n) {
    const r = this.$animations;
    if (!n || !r) return this;
    const o = {};
    return (
      e.forEach((a) => {
        o[a] = r[a] && r[a].active() ? r[a]._to : this[a];
      }),
      o
    );
  }
}
(oe(vn, "defaults", {}), oe(vn, "defaultRoutes"));
function Nx(s, e) {
  const n = s.options.ticks,
    r = Cx(s),
    o = Math.min(n.maxTicksLimit || r, r),
    a = n.major.enabled ? Ex(e) : [],
    c = a.length,
    d = a[0],
    h = a[c - 1],
    m = [];
  if (c > o) return (Px(e, m, a, c / o), m);
  const y = Mx(a, e, o);
  if (c > 0) {
    let x, _;
    const k = c > 1 ? Math.round((h - d) / (c - 1)) : null;
    for (Mo(e, m, y, Ie(k) ? 0 : d - k, d), x = 0, _ = c - 1; x < _; x++)
      Mo(e, m, y, a[x], a[x + 1]);
    return (Mo(e, m, y, h, Ie(k) ? e.length : h + k), m);
  }
  return (Mo(e, m, y), m);
}
function Cx(s) {
  const e = s.options.offset,
    n = s._tickSize(),
    r = s._length / n + (e ? 0 : 1),
    o = s._maxLength / n;
  return Math.floor(Math.min(r, o));
}
function Mx(s, e, n) {
  const r = Tx(s),
    o = e.length / n;
  if (!r) return Math.max(o, 1);
  const a = Sy(r);
  for (let c = 0, d = a.length - 1; c < d; c++) {
    const h = a[c];
    if (h > o) return h;
  }
  return Math.max(o, 1);
}
function Ex(s) {
  const e = [];
  let n, r;
  for (n = 0, r = s.length; n < r; n++) s[n].major && e.push(n);
  return e;
}
function Px(s, e, n, r) {
  let o = 0,
    a = n[0],
    c;
  for (r = Math.ceil(r), c = 0; c < s.length; c++)
    c === a && (e.push(s[c]), o++, (a = n[o * r]));
}
function Mo(s, e, n, r, o) {
  const a = ve(r, 0),
    c = Math.min(ve(o, s.length), s.length);
  let d = 0,
    h,
    m,
    y;
  for (
    n = Math.ceil(n), o && ((h = o - r), (n = h / Math.floor(h / n))), y = a;
    y < 0;
  )
    (d++, (y = Math.round(a + d * n)));
  for (m = Math.max(a, 0); m < c; m++)
    m === y && (e.push(s[m]), d++, (y = Math.round(a + d * n)));
}
function Tx(s) {
  const e = s.length;
  let n, r;
  if (e < 2) return !1;
  for (r = s[0], n = 1; n < e; ++n) if (s[n] - s[n - 1] !== r) return !1;
  return r;
}
const Ox = (s) => (s === "left" ? "right" : s === "right" ? "left" : s),
  lf = (s, e, n) => (e === "top" || e === "left" ? s[e] + n : s[e] - n),
  af = (s, e) => Math.min(e || s, s);
function cf(s, e) {
  const n = [],
    r = s.length / e,
    o = s.length;
  let a = 0;
  for (; a < o; a += r) n.push(s[Math.floor(a)]);
  return n;
}
function Dx(s, e, n) {
  const r = s.ticks.length,
    o = Math.min(e, r - 1),
    a = s._startPixel,
    c = s._endPixel,
    d = 1e-6;
  let h = s.getPixelForTick(o),
    m;
  if (
    !(
      n &&
      (r === 1
        ? (m = Math.max(h - a, c - h))
        : e === 0
          ? (m = (s.getPixelForTick(1) - h) / 2)
          : (m = (h - s.getPixelForTick(o - 1)) / 2),
      (h += o < e ? m : -m),
      h < a - d || h > c + d)
    )
  )
    return h;
}
function Rx(s, e) {
  Oe(s, (n) => {
    const r = n.gc,
      o = r.length / 2;
    let a;
    if (o > e) {
      for (a = 0; a < o; ++a) delete n.data[r[a]];
      r.splice(0, o);
    }
  });
}
function Vs(s) {
  return s.drawTicks ? s.tickLength : 0;
}
function uf(s, e) {
  if (!s.display) return 0;
  const n = St(s.font, e),
    r = Ut(s.padding);
  return (nt(s.text) ? s.text.length : 1) * n.lineHeight + r.height;
}
function Lx(s, e) {
  return gi(s, { scale: e, type: "scale" });
}
function Ix(s, e, n) {
  return gi(s, { tick: n, index: e, type: "tick" });
}
function Ax(s, e, n) {
  let r = ep(s);
  return (((n && e !== "right") || (!n && e === "right")) && (r = Ox(r)), r);
}
function zx(s, e, n, r) {
  const { top: o, left: a, bottom: c, right: d, chart: h } = s,
    { chartArea: m, scales: y } = h;
  let x = 0,
    _,
    k,
    S;
  const b = c - o,
    j = d - a;
  if (s.isHorizontal()) {
    if (((k = Ct(r, a, d)), Se(n))) {
      const T = Object.keys(n)[0],
        I = n[T];
      S = y[T].getPixelForValue(I) + b - e;
    } else
      n === "center" ? (S = (m.bottom + m.top) / 2 + b - e) : (S = lf(s, n, e));
    _ = d - a;
  } else {
    if (Se(n)) {
      const T = Object.keys(n)[0],
        I = n[T];
      k = y[T].getPixelForValue(I) - j + e;
    } else
      n === "center" ? (k = (m.left + m.right) / 2 - j + e) : (k = lf(s, n, e));
    ((S = Ct(r, c, o)), (x = n === "left" ? -qe : qe));
  }
  return { titleX: k, titleY: S, maxWidth: _, rotation: x };
}
class Ji extends vn {
  constructor(e) {
    (super(),
      (this.id = e.id),
      (this.type = e.type),
      (this.options = void 0),
      (this.ctx = e.ctx),
      (this.chart = e.chart),
      (this.top = void 0),
      (this.bottom = void 0),
      (this.left = void 0),
      (this.right = void 0),
      (this.width = void 0),
      (this.height = void 0),
      (this._margins = { left: 0, right: 0, top: 0, bottom: 0 }),
      (this.maxWidth = void 0),
      (this.maxHeight = void 0),
      (this.paddingTop = void 0),
      (this.paddingBottom = void 0),
      (this.paddingLeft = void 0),
      (this.paddingRight = void 0),
      (this.axis = void 0),
      (this.labelRotation = void 0),
      (this.min = void 0),
      (this.max = void 0),
      (this._range = void 0),
      (this.ticks = []),
      (this._gridLineItems = null),
      (this._labelItems = null),
      (this._labelSizes = null),
      (this._length = 0),
      (this._maxLength = 0),
      (this._longestTextCache = {}),
      (this._startPixel = void 0),
      (this._endPixel = void 0),
      (this._reversePixels = !1),
      (this._userMax = void 0),
      (this._userMin = void 0),
      (this._suggestedMax = void 0),
      (this._suggestedMin = void 0),
      (this._ticksLength = 0),
      (this._borderValue = 0),
      (this._cache = {}),
      (this._dataLimitsCached = !1),
      (this.$context = void 0));
  }
  init(e) {
    ((this.options = e.setContext(this.getContext())),
      (this.axis = e.axis),
      (this._userMin = this.parse(e.min)),
      (this._userMax = this.parse(e.max)),
      (this._suggestedMin = this.parse(e.suggestedMin)),
      (this._suggestedMax = this.parse(e.suggestedMax)));
  }
  parse(e, n) {
    return e;
  }
  getUserBounds() {
    let { _userMin: e, _userMax: n, _suggestedMin: r, _suggestedMax: o } = this;
    return (
      (e = Jt(e, Number.POSITIVE_INFINITY)),
      (n = Jt(n, Number.NEGATIVE_INFINITY)),
      (r = Jt(r, Number.POSITIVE_INFINITY)),
      (o = Jt(o, Number.NEGATIVE_INFINITY)),
      { min: Jt(e, r), max: Jt(n, o), minDefined: ct(e), maxDefined: ct(n) }
    );
  }
  getMinMax(e) {
    let { min: n, max: r, minDefined: o, maxDefined: a } = this.getUserBounds(),
      c;
    if (o && a) return { min: n, max: r };
    const d = this.getMatchingVisibleMetas();
    for (let h = 0, m = d.length; h < m; ++h)
      ((c = d[h].controller.getMinMax(this, e)),
        o || (n = Math.min(n, c.min)),
        a || (r = Math.max(r, c.max)));
    return (
      (n = a && n > r ? r : n),
      (r = o && n > r ? n : r),
      { min: Jt(n, Jt(r, n)), max: Jt(r, Jt(n, r)) }
    );
  }
  getPadding() {
    return {
      left: this.paddingLeft || 0,
      top: this.paddingTop || 0,
      right: this.paddingRight || 0,
      bottom: this.paddingBottom || 0,
    };
  }
  getTicks() {
    return this.ticks;
  }
  getLabels() {
    const e = this.chart.data;
    return (
      this.options.labels ||
      (this.isHorizontal() ? e.xLabels : e.yLabels) ||
      e.labels ||
      []
    );
  }
  getLabelItems(e = this.chart.chartArea) {
    return this._labelItems || (this._labelItems = this._computeLabelItems(e));
  }
  beforeLayout() {
    ((this._cache = {}), (this._dataLimitsCached = !1));
  }
  beforeUpdate() {
    Fe(this.options.beforeUpdate, [this]);
  }
  update(e, n, r) {
    const { beginAtZero: o, grace: a, ticks: c } = this.options,
      d = c.sampleSize;
    (this.beforeUpdate(),
      (this.maxWidth = e),
      (this.maxHeight = n),
      (this._margins = r =
        Object.assign({ left: 0, right: 0, top: 0, bottom: 0 }, r)),
      (this.ticks = null),
      (this._labelSizes = null),
      (this._gridLineItems = null),
      (this._labelItems = null),
      this.beforeSetDimensions(),
      this.setDimensions(),
      this.afterSetDimensions(),
      (this._maxLength = this.isHorizontal()
        ? this.width + r.left + r.right
        : this.height + r.top + r.bottom),
      this._dataLimitsCached ||
        (this.beforeDataLimits(),
        this.determineDataLimits(),
        this.afterDataLimits(),
        (this._range = iv(this, a, o)),
        (this._dataLimitsCached = !0)),
      this.beforeBuildTicks(),
      (this.ticks = this.buildTicks() || []),
      this.afterBuildTicks());
    const h = d < this.ticks.length;
    (this._convertTicksToLabels(h ? cf(this.ticks, d) : this.ticks),
      this.configure(),
      this.beforeCalculateLabelRotation(),
      this.calculateLabelRotation(),
      this.afterCalculateLabelRotation(),
      c.display &&
        (c.autoSkip || c.source === "auto") &&
        ((this.ticks = Nx(this, this.ticks)),
        (this._labelSizes = null),
        this.afterAutoSkip()),
      h && this._convertTicksToLabels(this.ticks),
      this.beforeFit(),
      this.fit(),
      this.afterFit(),
      this.afterUpdate());
  }
  configure() {
    let e = this.options.reverse,
      n,
      r;
    (this.isHorizontal()
      ? ((n = this.left), (r = this.right))
      : ((n = this.top), (r = this.bottom), (e = !e)),
      (this._startPixel = n),
      (this._endPixel = r),
      (this._reversePixels = e),
      (this._length = r - n),
      (this._alignToPixels = this.options.alignToPixels));
  }
  afterUpdate() {
    Fe(this.options.afterUpdate, [this]);
  }
  beforeSetDimensions() {
    Fe(this.options.beforeSetDimensions, [this]);
  }
  setDimensions() {
    (this.isHorizontal()
      ? ((this.width = this.maxWidth),
        (this.left = 0),
        (this.right = this.width))
      : ((this.height = this.maxHeight),
        (this.top = 0),
        (this.bottom = this.height)),
      (this.paddingLeft = 0),
      (this.paddingTop = 0),
      (this.paddingRight = 0),
      (this.paddingBottom = 0));
  }
  afterSetDimensions() {
    Fe(this.options.afterSetDimensions, [this]);
  }
  _callHooks(e) {
    (this.chart.notifyPlugins(e, this.getContext()),
      Fe(this.options[e], [this]));
  }
  beforeDataLimits() {
    this._callHooks("beforeDataLimits");
  }
  determineDataLimits() {}
  afterDataLimits() {
    this._callHooks("afterDataLimits");
  }
  beforeBuildTicks() {
    this._callHooks("beforeBuildTicks");
  }
  buildTicks() {
    return [];
  }
  afterBuildTicks() {
    this._callHooks("afterBuildTicks");
  }
  beforeTickToLabelConversion() {
    Fe(this.options.beforeTickToLabelConversion, [this]);
  }
  generateTickLabels(e) {
    const n = this.options.ticks;
    let r, o, a;
    for (r = 0, o = e.length; r < o; r++)
      ((a = e[r]), (a.label = Fe(n.callback, [a.value, r, e], this)));
  }
  afterTickToLabelConversion() {
    Fe(this.options.afterTickToLabelConversion, [this]);
  }
  beforeCalculateLabelRotation() {
    Fe(this.options.beforeCalculateLabelRotation, [this]);
  }
  calculateLabelRotation() {
    const e = this.options,
      n = e.ticks,
      r = af(this.ticks.length, e.ticks.maxTicksLimit),
      o = n.minRotation || 0,
      a = n.maxRotation;
    let c = o,
      d,
      h,
      m;
    if (
      !this._isVisible() ||
      !n.display ||
      o >= a ||
      r <= 1 ||
      !this.isHorizontal()
    ) {
      this.labelRotation = o;
      return;
    }
    const y = this._getLabelSizes(),
      x = y.widest.width,
      _ = y.highest.height,
      k = ft(this.chart.width - x, 0, this.maxWidth);
    ((d = e.offset ? this.maxWidth / r : k / (r - 1)),
      x + 6 > d &&
        ((d = k / (r - (e.offset ? 0.5 : 1))),
        (h =
          this.maxHeight -
          Vs(e.grid) -
          n.padding -
          uf(e.title, this.chart.options.font)),
        (m = Math.sqrt(x * x + _ * _)),
        (c = Ny(
          Math.min(
            Math.asin(ft((y.highest.height + 6) / d, -1, 1)),
            Math.asin(ft(h / m, -1, 1)) - Math.asin(ft(_ / m, -1, 1)),
          ),
        )),
        (c = Math.max(o, Math.min(a, c)))),
      (this.labelRotation = c));
  }
  afterCalculateLabelRotation() {
    Fe(this.options.afterCalculateLabelRotation, [this]);
  }
  afterAutoSkip() {}
  beforeFit() {
    Fe(this.options.beforeFit, [this]);
  }
  fit() {
    const e = { width: 0, height: 0 },
      {
        chart: n,
        options: { ticks: r, title: o, grid: a },
      } = this,
      c = this._isVisible(),
      d = this.isHorizontal();
    if (c) {
      const h = uf(o, n.options.font);
      if (
        (d
          ? ((e.width = this.maxWidth), (e.height = Vs(a) + h))
          : ((e.height = this.maxHeight), (e.width = Vs(a) + h)),
        r.display && this.ticks.length)
      ) {
        const {
            first: m,
            last: y,
            widest: x,
            highest: _,
          } = this._getLabelSizes(),
          k = r.padding * 2,
          S = yn(this.labelRotation),
          b = Math.cos(S),
          j = Math.sin(S);
        if (d) {
          const T = r.mirror ? 0 : j * x.width + b * _.height;
          e.height = Math.min(this.maxHeight, e.height + T + k);
        } else {
          const T = r.mirror ? 0 : b * x.width + j * _.height;
          e.width = Math.min(this.maxWidth, e.width + T + k);
        }
        this._calculatePadding(m, y, j, b);
      }
    }
    (this._handleMargins(),
      d
        ? ((this.width = this._length =
            n.width - this._margins.left - this._margins.right),
          (this.height = e.height))
        : ((this.width = e.width),
          (this.height = this._length =
            n.height - this._margins.top - this._margins.bottom)));
  }
  _calculatePadding(e, n, r, o) {
    const {
        ticks: { align: a, padding: c },
        position: d,
      } = this.options,
      h = this.labelRotation !== 0,
      m = d !== "top" && this.axis === "x";
    if (this.isHorizontal()) {
      const y = this.getPixelForTick(0) - this.left,
        x = this.right - this.getPixelForTick(this.ticks.length - 1);
      let _ = 0,
        k = 0;
      (h
        ? m
          ? ((_ = o * e.width), (k = r * n.height))
          : ((_ = r * e.height), (k = o * n.width))
        : a === "start"
          ? (k = n.width)
          : a === "end"
            ? (_ = e.width)
            : a !== "inner" && ((_ = e.width / 2), (k = n.width / 2)),
        (this.paddingLeft = Math.max(
          ((_ - y + c) * this.width) / (this.width - y),
          0,
        )),
        (this.paddingRight = Math.max(
          ((k - x + c) * this.width) / (this.width - x),
          0,
        )));
    } else {
      let y = n.height / 2,
        x = e.height / 2;
      (a === "start"
        ? ((y = 0), (x = e.height))
        : a === "end" && ((y = n.height), (x = 0)),
        (this.paddingTop = y + c),
        (this.paddingBottom = x + c));
    }
  }
  _handleMargins() {
    this._margins &&
      ((this._margins.left = Math.max(this.paddingLeft, this._margins.left)),
      (this._margins.top = Math.max(this.paddingTop, this._margins.top)),
      (this._margins.right = Math.max(this.paddingRight, this._margins.right)),
      (this._margins.bottom = Math.max(
        this.paddingBottom,
        this._margins.bottom,
      )));
  }
  afterFit() {
    Fe(this.options.afterFit, [this]);
  }
  isHorizontal() {
    const { axis: e, position: n } = this.options;
    return n === "top" || n === "bottom" || e === "x";
  }
  isFullSize() {
    return this.options.fullSize;
  }
  _convertTicksToLabels(e) {
    (this.beforeTickToLabelConversion(), this.generateTickLabels(e));
    let n, r;
    for (n = 0, r = e.length; n < r; n++)
      Ie(e[n].label) && (e.splice(n, 1), r--, n--);
    this.afterTickToLabelConversion();
  }
  _getLabelSizes() {
    let e = this._labelSizes;
    if (!e) {
      const n = this.options.ticks.sampleSize;
      let r = this.ticks;
      (n < r.length && (r = cf(r, n)),
        (this._labelSizes = e =
          this._computeLabelSizes(
            r,
            r.length,
            this.options.ticks.maxTicksLimit,
          )));
    }
    return e;
  }
  _computeLabelSizes(e, n, r) {
    const { ctx: o, _longestTextCache: a } = this,
      c = [],
      d = [],
      h = Math.floor(n / af(n, r));
    let m = 0,
      y = 0,
      x,
      _,
      k,
      S,
      b,
      j,
      T,
      I,
      A,
      W,
      z;
    for (x = 0; x < n; x += h) {
      if (
        ((S = e[x].label),
        (b = this._resolveTickFontOptions(x)),
        (o.font = j = b.string),
        (T = a[j] = a[j] || { data: {}, gc: [] }),
        (I = b.lineHeight),
        (A = W = 0),
        !Ie(S) && !nt(S))
      )
        ((A = Fh(o, T.data, T.gc, A, S)), (W = I));
      else if (nt(S))
        for (_ = 0, k = S.length; _ < k; ++_)
          ((z = S[_]),
            !Ie(z) && !nt(z) && ((A = Fh(o, T.data, T.gc, A, z)), (W += I)));
      (c.push(A), d.push(W), (m = Math.max(A, m)), (y = Math.max(W, y)));
    }
    Rx(a, n);
    const U = c.indexOf(m),
      R = d.indexOf(y),
      F = (te) => ({ width: c[te] || 0, height: d[te] || 0 });
    return {
      first: F(0),
      last: F(n - 1),
      widest: F(U),
      highest: F(R),
      widths: c,
      heights: d,
    };
  }
  getLabelForValue(e) {
    return e;
  }
  getPixelForValue(e, n) {
    return NaN;
  }
  getValueForPixel(e) {}
  getPixelForTick(e) {
    const n = this.ticks;
    return e < 0 || e > n.length - 1 ? null : this.getPixelForValue(n[e].value);
  }
  getPixelForDecimal(e) {
    this._reversePixels && (e = 1 - e);
    const n = this._startPixel + e * this._length;
    return My(this._alignToPixels ? ai(this.chart, n, 0) : n);
  }
  getDecimalForPixel(e) {
    const n = (e - this._startPixel) / this._length;
    return this._reversePixels ? 1 - n : n;
  }
  getBasePixel() {
    return this.getPixelForValue(this.getBaseValue());
  }
  getBaseValue() {
    const { min: e, max: n } = this;
    return e < 0 && n < 0 ? n : e > 0 && n > 0 ? e : 0;
  }
  getContext(e) {
    const n = this.ticks || [];
    if (e >= 0 && e < n.length) {
      const r = n[e];
      return r.$context || (r.$context = Ix(this.getContext(), e, r));
    }
    return this.$context || (this.$context = Lx(this.chart.getContext(), this));
  }
  _tickSize() {
    const e = this.options.ticks,
      n = yn(this.labelRotation),
      r = Math.abs(Math.cos(n)),
      o = Math.abs(Math.sin(n)),
      a = this._getLabelSizes(),
      c = e.autoSkipPadding || 0,
      d = a ? a.widest.width + c : 0,
      h = a ? a.highest.height + c : 0;
    return this.isHorizontal()
      ? h * r > d * o
        ? d / r
        : h / o
      : h * o < d * r
        ? h / r
        : d / o;
  }
  _isVisible() {
    const e = this.options.display;
    return e !== "auto" ? !!e : this.getMatchingVisibleMetas().length > 0;
  }
  _computeGridLineItems(e) {
    const n = this.axis,
      r = this.chart,
      o = this.options,
      { grid: a, position: c, border: d } = o,
      h = a.offset,
      m = this.isHorizontal(),
      x = this.ticks.length + (h ? 1 : 0),
      _ = Vs(a),
      k = [],
      S = d.setContext(this.getContext()),
      b = S.display ? S.width : 0,
      j = b / 2,
      T = function (ge) {
        return ai(r, ge, b);
      };
    let I, A, W, z, U, R, F, te, le, ie, ue, _e;
    if (c === "top")
      ((I = T(this.bottom)),
        (R = this.bottom - _),
        (te = I - j),
        (ie = T(e.top) + j),
        (_e = e.bottom));
    else if (c === "bottom")
      ((I = T(this.top)),
        (ie = e.top),
        (_e = T(e.bottom) - j),
        (R = I + j),
        (te = this.top + _));
    else if (c === "left")
      ((I = T(this.right)),
        (U = this.right - _),
        (F = I - j),
        (le = T(e.left) + j),
        (ue = e.right));
    else if (c === "right")
      ((I = T(this.left)),
        (le = e.left),
        (ue = T(e.right) - j),
        (U = I + j),
        (F = this.left + _));
    else if (n === "x") {
      if (c === "center") I = T((e.top + e.bottom) / 2 + 0.5);
      else if (Se(c)) {
        const ge = Object.keys(c)[0],
          me = c[ge];
        I = T(this.chart.scales[ge].getPixelForValue(me));
      }
      ((ie = e.top), (_e = e.bottom), (R = I + j), (te = R + _));
    } else if (n === "y") {
      if (c === "center") I = T((e.left + e.right) / 2);
      else if (Se(c)) {
        const ge = Object.keys(c)[0],
          me = c[ge];
        I = T(this.chart.scales[ge].getPixelForValue(me));
      }
      ((U = I - j), (F = U - _), (le = e.left), (ue = e.right));
    }
    const we = ve(o.ticks.maxTicksLimit, x),
      pe = Math.max(1, Math.ceil(x / we));
    for (A = 0; A < x; A += pe) {
      const ge = this.getContext(A),
        me = a.setContext(ge),
        Y = d.setContext(ge),
        ee = me.lineWidth,
        K = me.color,
        E = Y.dash || [],
        L = Y.dashOffset,
        re = me.tickWidth,
        Q = me.tickColor,
        de = me.tickBorderDash || [],
        he = me.tickBorderDashOffset;
      ((W = Dx(this, A, h)),
        W !== void 0 &&
          ((z = ai(r, W, ee)),
          m ? (U = F = le = ue = z) : (R = te = ie = _e = z),
          k.push({
            tx1: U,
            ty1: R,
            tx2: F,
            ty2: te,
            x1: le,
            y1: ie,
            x2: ue,
            y2: _e,
            width: ee,
            color: K,
            borderDash: E,
            borderDashOffset: L,
            tickWidth: re,
            tickColor: Q,
            tickBorderDash: de,
            tickBorderDashOffset: he,
          })));
    }
    return ((this._ticksLength = x), (this._borderValue = I), k);
  }
  _computeLabelItems(e) {
    const n = this.axis,
      r = this.options,
      { position: o, ticks: a } = r,
      c = this.isHorizontal(),
      d = this.ticks,
      { align: h, crossAlign: m, padding: y, mirror: x } = a,
      _ = Vs(r.grid),
      k = _ + y,
      S = x ? -y : k,
      b = -yn(this.labelRotation),
      j = [];
    let T,
      I,
      A,
      W,
      z,
      U,
      R,
      F,
      te,
      le,
      ie,
      ue,
      _e = "middle";
    if (o === "top")
      ((U = this.bottom - S), (R = this._getXAxisLabelAlignment()));
    else if (o === "bottom")
      ((U = this.top + S), (R = this._getXAxisLabelAlignment()));
    else if (o === "left") {
      const pe = this._getYAxisLabelAlignment(_);
      ((R = pe.textAlign), (z = pe.x));
    } else if (o === "right") {
      const pe = this._getYAxisLabelAlignment(_);
      ((R = pe.textAlign), (z = pe.x));
    } else if (n === "x") {
      if (o === "center") U = (e.top + e.bottom) / 2 + k;
      else if (Se(o)) {
        const pe = Object.keys(o)[0],
          ge = o[pe];
        U = this.chart.scales[pe].getPixelForValue(ge) + k;
      }
      R = this._getXAxisLabelAlignment();
    } else if (n === "y") {
      if (o === "center") z = (e.left + e.right) / 2 - k;
      else if (Se(o)) {
        const pe = Object.keys(o)[0],
          ge = o[pe];
        z = this.chart.scales[pe].getPixelForValue(ge);
      }
      R = this._getYAxisLabelAlignment(_).textAlign;
    }
    n === "y" &&
      (h === "start" ? (_e = "top") : h === "end" && (_e = "bottom"));
    const we = this._getLabelSizes();
    for (T = 0, I = d.length; T < I; ++T) {
      ((A = d[T]), (W = A.label));
      const pe = a.setContext(this.getContext(T));
      ((F = this.getPixelForTick(T) + a.labelOffset),
        (te = this._resolveTickFontOptions(T)),
        (le = te.lineHeight),
        (ie = nt(W) ? W.length : 1));
      const ge = ie / 2,
        me = pe.color,
        Y = pe.textStrokeColor,
        ee = pe.textStrokeWidth;
      let K = R;
      c
        ? ((z = F),
          R === "inner" &&
            (T === I - 1
              ? (K = this.options.reverse ? "left" : "right")
              : T === 0
                ? (K = this.options.reverse ? "right" : "left")
                : (K = "center")),
          o === "top"
            ? m === "near" || b !== 0
              ? (ue = -ie * le + le / 2)
              : m === "center"
                ? (ue = -we.highest.height / 2 - ge * le + le)
                : (ue = -we.highest.height + le / 2)
            : m === "near" || b !== 0
              ? (ue = le / 2)
              : m === "center"
                ? (ue = we.highest.height / 2 - ge * le)
                : (ue = we.highest.height - ie * le),
          x && (ue *= -1),
          b !== 0 && !pe.showLabelBackdrop && (z += (le / 2) * Math.sin(b)))
        : ((U = F), (ue = ((1 - ie) * le) / 2));
      let E;
      if (pe.showLabelBackdrop) {
        const L = Ut(pe.backdropPadding),
          re = we.heights[T],
          Q = we.widths[T];
        let de = ue - L.top,
          he = 0 - L.left;
        switch (_e) {
          case "middle":
            de -= re / 2;
            break;
          case "bottom":
            de -= re;
            break;
        }
        switch (R) {
          case "center":
            he -= Q / 2;
            break;
          case "right":
            he -= Q;
            break;
          case "inner":
            T === I - 1 ? (he -= Q) : T > 0 && (he -= Q / 2);
            break;
        }
        E = {
          left: he,
          top: de,
          width: Q + L.width,
          height: re + L.height,
          color: pe.backdropColor,
        };
      }
      j.push({
        label: W,
        font: te,
        textOffset: ue,
        options: {
          rotation: b,
          color: me,
          strokeColor: Y,
          strokeWidth: ee,
          textAlign: K,
          textBaseline: _e,
          translation: [z, U],
          backdrop: E,
        },
      });
    }
    return j;
  }
  _getXAxisLabelAlignment() {
    const { position: e, ticks: n } = this.options;
    if (-yn(this.labelRotation)) return e === "top" ? "left" : "right";
    let o = "center";
    return (
      n.align === "start"
        ? (o = "left")
        : n.align === "end"
          ? (o = "right")
          : n.align === "inner" && (o = "inner"),
      o
    );
  }
  _getYAxisLabelAlignment(e) {
    const {
        position: n,
        ticks: { crossAlign: r, mirror: o, padding: a },
      } = this.options,
      c = this._getLabelSizes(),
      d = e + a,
      h = c.widest.width;
    let m, y;
    return (
      n === "left"
        ? o
          ? ((y = this.right + a),
            r === "near"
              ? (m = "left")
              : r === "center"
                ? ((m = "center"), (y += h / 2))
                : ((m = "right"), (y += h)))
          : ((y = this.right - d),
            r === "near"
              ? (m = "right")
              : r === "center"
                ? ((m = "center"), (y -= h / 2))
                : ((m = "left"), (y = this.left)))
        : n === "right"
          ? o
            ? ((y = this.left + a),
              r === "near"
                ? (m = "right")
                : r === "center"
                  ? ((m = "center"), (y -= h / 2))
                  : ((m = "left"), (y -= h)))
            : ((y = this.left + d),
              r === "near"
                ? (m = "left")
                : r === "center"
                  ? ((m = "center"), (y += h / 2))
                  : ((m = "right"), (y = this.right)))
          : (m = "right"),
      { textAlign: m, x: y }
    );
  }
  _computeLabelArea() {
    if (this.options.ticks.mirror) return;
    const e = this.chart,
      n = this.options.position;
    if (n === "left" || n === "right")
      return { top: 0, left: this.left, bottom: e.height, right: this.right };
    if (n === "top" || n === "bottom")
      return { top: this.top, left: 0, bottom: this.bottom, right: e.width };
  }
  drawBackground() {
    const {
      ctx: e,
      options: { backgroundColor: n },
      left: r,
      top: o,
      width: a,
      height: c,
    } = this;
    n && (e.save(), (e.fillStyle = n), e.fillRect(r, o, a, c), e.restore());
  }
  getLineWidthForValue(e) {
    const n = this.options.grid;
    if (!this._isVisible() || !n.display) return 0;
    const o = this.ticks.findIndex((a) => a.value === e);
    return o >= 0 ? n.setContext(this.getContext(o)).lineWidth : 0;
  }
  drawGrid(e) {
    const n = this.options.grid,
      r = this.ctx,
      o =
        this._gridLineItems ||
        (this._gridLineItems = this._computeGridLineItems(e));
    let a, c;
    const d = (h, m, y) => {
      !y.width ||
        !y.color ||
        (r.save(),
        (r.lineWidth = y.width),
        (r.strokeStyle = y.color),
        r.setLineDash(y.borderDash || []),
        (r.lineDashOffset = y.borderDashOffset),
        r.beginPath(),
        r.moveTo(h.x, h.y),
        r.lineTo(m.x, m.y),
        r.stroke(),
        r.restore());
    };
    if (n.display)
      for (a = 0, c = o.length; a < c; ++a) {
        const h = o[a];
        (n.drawOnChartArea && d({ x: h.x1, y: h.y1 }, { x: h.x2, y: h.y2 }, h),
          n.drawTicks &&
            d(
              { x: h.tx1, y: h.ty1 },
              { x: h.tx2, y: h.ty2 },
              {
                color: h.tickColor,
                width: h.tickWidth,
                borderDash: h.tickBorderDash,
                borderDashOffset: h.tickBorderDashOffset,
              },
            ));
      }
  }
  drawBorder() {
    const {
        chart: e,
        ctx: n,
        options: { border: r, grid: o },
      } = this,
      a = r.setContext(this.getContext()),
      c = r.display ? a.width : 0;
    if (!c) return;
    const d = o.setContext(this.getContext(0)).lineWidth,
      h = this._borderValue;
    let m, y, x, _;
    (this.isHorizontal()
      ? ((m = ai(e, this.left, c) - c / 2),
        (y = ai(e, this.right, d) + d / 2),
        (x = _ = h))
      : ((x = ai(e, this.top, c) - c / 2),
        (_ = ai(e, this.bottom, d) + d / 2),
        (m = y = h)),
      n.save(),
      (n.lineWidth = a.width),
      (n.strokeStyle = a.color),
      n.beginPath(),
      n.moveTo(m, x),
      n.lineTo(y, _),
      n.stroke(),
      n.restore());
  }
  drawLabels(e) {
    if (!this.options.ticks.display) return;
    const r = this.ctx,
      o = this._computeLabelArea();
    o && Yo(r, o);
    const a = this.getLabelItems(e);
    for (const c of a) {
      const d = c.options,
        h = c.font,
        m = c.label,
        y = c.textOffset;
      Ho(r, m, 0, y, h, d);
    }
    o && Ko(r);
  }
  drawTitle() {
    const {
      ctx: e,
      options: { position: n, title: r, reverse: o },
    } = this;
    if (!r.display) return;
    const a = St(r.font),
      c = Ut(r.padding),
      d = r.align;
    let h = a.lineHeight / 2;
    n === "bottom" || n === "center" || Se(n)
      ? ((h += c.bottom),
        nt(r.text) && (h += a.lineHeight * (r.text.length - 1)))
      : (h += c.top);
    const {
      titleX: m,
      titleY: y,
      maxWidth: x,
      rotation: _,
    } = zx(this, h, n, d);
    Ho(e, r.text, 0, 0, a, {
      color: r.color,
      maxWidth: x,
      rotation: _,
      textAlign: Ax(d, n, o),
      textBaseline: "middle",
      translation: [m, y],
      strokeColor: r.strokeColor,
      strokeWidth: r.strokeWidth,
    });
  }
  draw(e) {
    this._isVisible() &&
      (this.drawBackground(),
      this.drawGrid(e),
      this.drawBorder(),
      this.drawTitle(),
      this.drawLabels(e));
  }
  _layers() {
    const e = this.options,
      n = (e.ticks && e.ticks.z) || 0,
      r = ve(e.grid && e.grid.z, -1),
      o = ve(e.border && e.border.z, 0);
    return !this._isVisible() || this.draw !== Ji.prototype.draw
      ? [
          {
            z: n,
            draw: (a) => {
              this.draw(a);
            },
          },
        ]
      : [
          {
            z: r,
            draw: (a) => {
              (this.drawBackground(), this.drawGrid(a), this.drawTitle());
            },
          },
          {
            z: o,
            draw: () => {
              this.drawBorder();
            },
          },
          {
            z: n,
            draw: (a) => {
              this.drawLabels(a);
            },
          },
        ];
  }
  getMatchingVisibleMetas(e) {
    const n = this.chart.getSortedVisibleDatasetMetas(),
      r = this.axis + "AxisID",
      o = [];
    let a, c;
    for (a = 0, c = n.length; a < c; ++a) {
      const d = n[a];
      d[r] === this.id && (!e || d.type === e) && o.push(d);
    }
    return o;
  }
  _resolveTickFontOptions(e) {
    const n = this.options.ticks.setContext(this.getContext(e));
    return St(n.font);
  }
  _maxDigits() {
    const e = this._resolveTickFontOptions(0).lineHeight;
    return (this.isHorizontal() ? this.width : this.height) / e;
  }
}
class Eo {
  constructor(e, n, r) {
    ((this.type = e),
      (this.scope = n),
      (this.override = r),
      (this.items = Object.create(null)));
  }
  isForType(e) {
    return Object.prototype.isPrototypeOf.call(
      this.type.prototype,
      e.prototype,
    );
  }
  register(e) {
    const n = Object.getPrototypeOf(e);
    let r;
    Hx(n) && (r = this.register(n));
    const o = this.items,
      a = e.id,
      c = this.scope + "." + a;
    if (!a) throw new Error("class does not have id: " + e);
    return (
      a in o ||
        ((o[a] = e),
        Fx(e, c, r),
        this.override && Ke.override(e.id, e.overrides)),
      c
    );
  }
  get(e) {
    return this.items[e];
  }
  unregister(e) {
    const n = this.items,
      r = e.id,
      o = this.scope;
    (r in n && delete n[r],
      o && r in Ke[o] && (delete Ke[o][r], this.override && delete mi[r]));
  }
}
function Fx(s, e, n) {
  const r = ir(Object.create(null), [
    n ? Ke.get(n) : {},
    Ke.get(e),
    s.defaults,
  ]);
  (Ke.set(e, r),
    s.defaultRoutes && Bx(e, s.defaultRoutes),
    s.descriptors && Ke.describe(e, s.descriptors));
}
function Bx(s, e) {
  Object.keys(e).forEach((n) => {
    const r = n.split("."),
      o = r.pop(),
      a = [s].concat(r).join("."),
      c = e[n].split("."),
      d = c.pop(),
      h = c.join(".");
    Ke.route(a, o, h, d);
  });
}
function Hx(s) {
  return "id" in s && "defaults" in s;
}
class Wx {
  constructor() {
    ((this.controllers = new Eo(Xi, "datasets", !0)),
      (this.elements = new Eo(vn, "elements")),
      (this.plugins = new Eo(Object, "plugins")),
      (this.scales = new Eo(Ji, "scales")),
      (this._typedRegistries = [this.controllers, this.scales, this.elements]));
  }
  add(...e) {
    this._each("register", e);
  }
  remove(...e) {
    this._each("unregister", e);
  }
  addControllers(...e) {
    this._each("register", e, this.controllers);
  }
  addElements(...e) {
    this._each("register", e, this.elements);
  }
  addPlugins(...e) {
    this._each("register", e, this.plugins);
  }
  addScales(...e) {
    this._each("register", e, this.scales);
  }
  getController(e) {
    return this._get(e, this.controllers, "controller");
  }
  getElement(e) {
    return this._get(e, this.elements, "element");
  }
  getPlugin(e) {
    return this._get(e, this.plugins, "plugin");
  }
  getScale(e) {
    return this._get(e, this.scales, "scale");
  }
  removeControllers(...e) {
    this._each("unregister", e, this.controllers);
  }
  removeElements(...e) {
    this._each("unregister", e, this.elements);
  }
  removePlugins(...e) {
    this._each("unregister", e, this.plugins);
  }
  removeScales(...e) {
    this._each("unregister", e, this.scales);
  }
  _each(e, n, r) {
    [...n].forEach((o) => {
      const a = r || this._getRegistryForType(o);
      r || a.isForType(o) || (a === this.plugins && o.id)
        ? this._exec(e, a, o)
        : Oe(o, (c) => {
            const d = r || this._getRegistryForType(c);
            this._exec(e, d, c);
          });
    });
  }
  _exec(e, n, r) {
    const o = _c(e);
    (Fe(r["before" + o], [], r), n[e](r), Fe(r["after" + o], [], r));
  }
  _getRegistryForType(e) {
    for (let n = 0; n < this._typedRegistries.length; n++) {
      const r = this._typedRegistries[n];
      if (r.isForType(e)) return r;
    }
    return this.plugins;
  }
  _get(e, n, r) {
    const o = n.get(e);
    if (o === void 0)
      throw new Error('"' + e + '" is not a registered ' + r + ".");
    return o;
  }
}
var en = new Wx();
class Vx {
  constructor() {
    this._init = void 0;
  }
  notify(e, n, r, o) {
    if (
      (n === "beforeInit" &&
        ((this._init = this._createDescriptors(e, !0)),
        this._notify(this._init, e, "install")),
      this._init === void 0)
    )
      return;
    const a = o ? this._descriptors(e).filter(o) : this._descriptors(e),
      c = this._notify(a, e, n, r);
    return (
      n === "afterDestroy" &&
        (this._notify(a, e, "stop"),
        this._notify(this._init, e, "uninstall"),
        (this._init = void 0)),
      c
    );
  }
  _notify(e, n, r, o) {
    o = o || {};
    for (const a of e) {
      const c = a.plugin,
        d = c[r],
        h = [n, o, a.options];
      if (Fe(d, h, c) === !1 && o.cancelable) return !1;
    }
    return !0;
  }
  invalidate() {
    Ie(this._cache) || ((this._oldCache = this._cache), (this._cache = void 0));
  }
  _descriptors(e) {
    if (this._cache) return this._cache;
    const n = (this._cache = this._createDescriptors(e));
    return (this._notifyStateChanges(e), n);
  }
  _createDescriptors(e, n) {
    const r = e && e.config,
      o = ve(r.options && r.options.plugins, {}),
      a = Ux(r);
    return o === !1 && !n ? [] : Yx(e, a, o, n);
  }
  _notifyStateChanges(e) {
    const n = this._oldCache || [],
      r = this._cache,
      o = (a, c) =>
        a.filter((d) => !c.some((h) => d.plugin.id === h.plugin.id));
    (this._notify(o(n, r), e, "stop"), this._notify(o(r, n), e, "start"));
  }
}
function Ux(s) {
  const e = {},
    n = [],
    r = Object.keys(en.plugins.items);
  for (let a = 0; a < r.length; a++) n.push(en.getPlugin(r[a]));
  const o = s.plugins || [];
  for (let a = 0; a < o.length; a++) {
    const c = o[a];
    n.indexOf(c) === -1 && (n.push(c), (e[c.id] = !0));
  }
  return { plugins: n, localIds: e };
}
function $x(s, e) {
  return !e && s === !1 ? null : s === !0 ? {} : s;
}
function Yx(s, { plugins: e, localIds: n }, r, o) {
  const a = [],
    c = s.getContext();
  for (const d of e) {
    const h = d.id,
      m = $x(r[h], o);
    m !== null &&
      a.push({
        plugin: d,
        options: Kx(s.config, { plugin: d, local: n[h] }, m, c),
      });
  }
  return a;
}
function Kx(s, { plugin: e, local: n }, r, o) {
  const a = s.pluginScopeKeys(e),
    c = s.getOptionScopes(r, a);
  return (
    n && e.defaults && c.push(e.defaults),
    s.createResolver(c, o, [""], { scriptable: !1, indexable: !1, allKeys: !0 })
  );
}
function cc(s, e) {
  const n = Ke.datasets[s] || {};
  return (
    ((e.datasets || {})[s] || {}).indexAxis || e.indexAxis || n.indexAxis || "x"
  );
}
function Xx(s, e) {
  let n = s;
  return (
    s === "_index_" ? (n = e) : s === "_value_" && (n = e === "x" ? "y" : "x"),
    n
  );
}
function Qx(s, e) {
  return s === e ? "_index_" : "_value_";
}
function df(s) {
  if (s === "x" || s === "y" || s === "r") return s;
}
function Gx(s) {
  if (s === "top" || s === "bottom") return "x";
  if (s === "left" || s === "right") return "y";
}
function uc(s, ...e) {
  if (df(s)) return s;
  for (const n of e) {
    const r =
      n.axis || Gx(n.position) || (s.length > 1 && df(s[0].toLowerCase()));
    if (r) return r;
  }
  throw new Error(
    `Cannot determine type of '${s}' axis. Please provide 'axis' or 'position' option.`,
  );
}
function hf(s, e, n) {
  if (n[e + "AxisID"] === s) return { axis: e };
}
function qx(s, e) {
  if (e.data && e.data.datasets) {
    const n = e.data.datasets.filter((r) => r.xAxisID === s || r.yAxisID === s);
    if (n.length) return hf(s, "x", n[0]) || hf(s, "y", n[0]);
  }
  return {};
}
function Jx(s, e) {
  const n = mi[s.type] || { scales: {} },
    r = e.scales || {},
    o = cc(s.type, e),
    a = Object.create(null);
  return (
    Object.keys(r).forEach((c) => {
      const d = r[c];
      if (!Se(d))
        return console.error(`Invalid scale configuration for scale: ${c}`);
      if (d._proxy)
        return console.warn(
          `Ignoring resolver passed as options for scale: ${c}`,
        );
      const h = uc(c, d, qx(c, s), Ke.scales[d.type]),
        m = Qx(h, o),
        y = n.scales || {};
      a[c] = Gs(Object.create(null), [{ axis: h }, d, y[h], y[m]]);
    }),
    s.data.datasets.forEach((c) => {
      const d = c.type || s.type,
        h = c.indexAxis || cc(d, e),
        y = (mi[d] || {}).scales || {};
      Object.keys(y).forEach((x) => {
        const _ = Xx(x, h),
          k = c[_ + "AxisID"] || _;
        ((a[k] = a[k] || Object.create(null)),
          Gs(a[k], [{ axis: _ }, r[k], y[x]]));
      });
    }),
    Object.keys(a).forEach((c) => {
      const d = a[c];
      Gs(d, [Ke.scales[d.type], Ke.scale]);
    }),
    a
  );
}
function kp(s) {
  const e = s.options || (s.options = {});
  ((e.plugins = ve(e.plugins, {})), (e.scales = Jx(s, e)));
}
function Sp(s) {
  return (
    (s = s || {}),
    (s.datasets = s.datasets || []),
    (s.labels = s.labels || []),
    s
  );
}
function Zx(s) {
  return ((s = s || {}), (s.data = Sp(s.data)), kp(s), s);
}
const ff = new Map(),
  wp = new Set();
function Po(s, e) {
  let n = ff.get(s);
  return (n || ((n = e()), ff.set(s, n), wp.add(n)), n);
}
const Us = (s, e, n) => {
  const r = sr(e, n);
  r !== void 0 && s.add(r);
};
class e0 {
  constructor(e) {
    ((this._config = Zx(e)),
      (this._scopeCache = new Map()),
      (this._resolverCache = new Map()));
  }
  get platform() {
    return this._config.platform;
  }
  get type() {
    return this._config.type;
  }
  set type(e) {
    this._config.type = e;
  }
  get data() {
    return this._config.data;
  }
  set data(e) {
    this._config.data = Sp(e);
  }
  get options() {
    return this._config.options;
  }
  set options(e) {
    this._config.options = e;
  }
  get plugins() {
    return this._config.plugins;
  }
  update() {
    const e = this._config;
    (this.clearCache(), kp(e));
  }
  clearCache() {
    (this._scopeCache.clear(), this._resolverCache.clear());
  }
  datasetScopeKeys(e) {
    return Po(e, () => [[`datasets.${e}`, ""]]);
  }
  datasetAnimationScopeKeys(e, n) {
    return Po(`${e}.transition.${n}`, () => [
      [`datasets.${e}.transitions.${n}`, `transitions.${n}`],
      [`datasets.${e}`, ""],
    ]);
  }
  datasetElementScopeKeys(e, n) {
    return Po(`${e}-${n}`, () => [
      [`datasets.${e}.elements.${n}`, `datasets.${e}`, `elements.${n}`, ""],
    ]);
  }
  pluginScopeKeys(e) {
    const n = e.id,
      r = this.type;
    return Po(`${r}-plugin-${n}`, () => [
      [`plugins.${n}`, ...(e.additionalOptionScopes || [])],
    ]);
  }
  _cachedScopes(e, n) {
    const r = this._scopeCache;
    let o = r.get(e);
    return ((!o || n) && ((o = new Map()), r.set(e, o)), o);
  }
  getOptionScopes(e, n, r) {
    const { options: o, type: a } = this,
      c = this._cachedScopes(e, r),
      d = c.get(n);
    if (d) return d;
    const h = new Set();
    n.forEach((y) => {
      (e && (h.add(e), y.forEach((x) => Us(h, e, x))),
        y.forEach((x) => Us(h, o, x)),
        y.forEach((x) => Us(h, mi[a] || {}, x)),
        y.forEach((x) => Us(h, Ke, x)),
        y.forEach((x) => Us(h, oc, x)));
    });
    const m = Array.from(h);
    return (
      m.length === 0 && m.push(Object.create(null)),
      wp.has(n) && c.set(n, m),
      m
    );
  }
  chartOptionScopes() {
    const { options: e, type: n } = this;
    return [e, mi[n] || {}, Ke.datasets[n] || {}, { type: n }, Ke, oc];
  }
  resolveNamedOptions(e, n, r, o = [""]) {
    const a = { $shared: !0 },
      { resolver: c, subPrefixes: d } = pf(this._resolverCache, e, o);
    let h = c;
    if (n0(c, n)) {
      ((a.$shared = !1), (r = $n(r) ? r() : r));
      const m = this.createResolver(e, r, d);
      h = Gi(c, r, m);
    }
    for (const m of n) a[m] = h[m];
    return a;
  }
  createResolver(e, n, r = [""], o) {
    const { resolver: a } = pf(this._resolverCache, e, r);
    return Se(n) ? Gi(a, n, void 0, o) : a;
  }
}
function pf(s, e, n) {
  let r = s.get(e);
  r || ((r = new Map()), s.set(e, r));
  const o = n.join();
  let a = r.get(o);
  return (
    a ||
      ((a = {
        resolver: jc(e, n),
        subPrefixes: n.filter((d) => !d.toLowerCase().includes("hover")),
      }),
      r.set(o, a)),
    a
  );
}
const t0 = (s) => Se(s) && Object.getOwnPropertyNames(s).some((e) => $n(s[e]));
function n0(s, e) {
  const { isScriptable: n, isIndexable: r } = ip(s);
  for (const o of e) {
    const a = n(o),
      c = r(o),
      d = (c || a) && s[o];
    if ((a && ($n(d) || t0(d))) || (c && nt(d))) return !0;
  }
  return !1;
}
var i0 = "4.6.1";
const s0 = ["top", "bottom", "left", "right", "chartArea"];
function mf(s, e) {
  return s === "top" || s === "bottom" || (s0.indexOf(s) === -1 && e === "x");
}
function gf(s, e) {
  return function (n, r) {
    return n[s] === r[s] ? n[e] - r[e] : n[s] - r[s];
  };
}
function yf(s) {
  const e = s.chart,
    n = e.options.animation;
  (e.notifyPlugins("afterRender"), Fe(n && n.onComplete, [s], e));
}
function r0(s) {
  const e = s.chart,
    n = e.options.animation;
  Fe(n && n.onProgress, [s], e);
}
function bp(s) {
  return (
    Mc() && typeof s == "string"
      ? (s = document.getElementById(s))
      : s && s.length && (s = s[0]),
    s && s.canvas && (s = s.canvas),
    s
  );
}
const Lo = {},
  vf = (s) => {
    const e = bp(s);
    return Object.values(Lo)
      .filter((n) => n.canvas === e)
      .pop();
  };
function o0(s, e, n) {
  const r = Object.keys(s);
  for (const o of r) {
    const a = +o;
    if (a >= e) {
      const c = s[o];
      (delete s[o], (n > 0 || a > e) && (s[a + n] = c));
    }
  }
}
function l0(s, e, n, r) {
  return !n || s.type === "mouseout" ? null : r ? e : s;
}
var Fn;
let ur =
  ((Fn = class {
    static register(...e) {
      (en.add(...e), xf());
    }
    static unregister(...e) {
      (en.remove(...e), xf());
    }
    constructor(e, n) {
      const r = (this.config = new e0(n)),
        o = bp(e),
        a = vf(o);
      if (a)
        throw new Error(
          "Canvas is already in use. Chart with ID '" +
            a.id +
            "' must be destroyed before the canvas with ID '" +
            a.canvas.id +
            "' can be reused.",
        );
      const c = r.createResolver(r.chartOptionScopes(), this.getContext());
      ((this.platform = new (r.platform || jx(o))()),
        this.platform.updateConfig(r));
      const d = this.platform.acquireContext(o, c.aspectRatio),
        h = d && d.canvas,
        m = h && h.height,
        y = h && h.width;
      if (
        ((this.id = fy()),
        (this.ctx = d),
        (this.canvas = h),
        (this.width = y),
        (this.height = m),
        (this._options = c),
        (this._aspectRatio = this.aspectRatio),
        (this._layers = []),
        (this._metasets = []),
        (this._stacks = void 0),
        (this.boxes = []),
        (this.currentDevicePixelRatio = void 0),
        (this.chartArea = void 0),
        (this._active = []),
        (this._lastEvent = void 0),
        (this._listeners = {}),
        (this._responsiveListeners = void 0),
        (this._sortedMetasets = []),
        (this.scales = {}),
        (this._plugins = new Vx()),
        (this.$proxies = {}),
        (this._hiddenIndices = {}),
        (this.attached = !1),
        (this._animationsDisabled = void 0),
        (this.$context = void 0),
        (this._doResize = Dy((x) => this.update(x), c.resizeDelay || 0)),
        (this._dataChanges = []),
        (Lo[this.id] = this),
        !d || !h)
      ) {
        console.error(
          "Failed to create chart: can't acquire context from the given item",
        );
        return;
      }
      (fn.listen(this, "complete", yf),
        fn.listen(this, "progress", r0),
        this._initialize(),
        this.attached && this.update());
    }
    get aspectRatio() {
      const {
        options: { aspectRatio: e, maintainAspectRatio: n },
        width: r,
        height: o,
        _aspectRatio: a,
      } = this;
      return Ie(e) ? (n && a ? a : o ? r / o : null) : e;
    }
    get data() {
      return this.config.data;
    }
    set data(e) {
      this.config.data = e;
    }
    get options() {
      return this._options;
    }
    set options(e) {
      this.config.options = e;
    }
    get registry() {
      return en;
    }
    _initialize() {
      return (
        this.notifyPlugins("beforeInit"),
        this.options.responsive
          ? this.resize()
          : Vh(this, this.options.devicePixelRatio),
        this.bindEvents(),
        this.notifyPlugins("afterInit"),
        this
      );
    }
    clear() {
      return (Bh(this.canvas, this.ctx), this);
    }
    stop() {
      return (fn.stop(this), this);
    }
    resize(e, n) {
      fn.running(this)
        ? (this._resizeBeforeDraw = { width: e, height: n })
        : this._resize(e, n);
    }
    _resize(e, n) {
      const r = this.options,
        o = this.canvas,
        a = r.maintainAspectRatio && this.aspectRatio,
        c = this.platform.getMaximumSize(o, e, n, a),
        d = r.devicePixelRatio || this.platform.getDevicePixelRatio(),
        h = this.width ? "resize" : "attach";
      ((this.width = c.width),
        (this.height = c.height),
        (this._aspectRatio = this.aspectRatio),
        Vh(this, d, !0) &&
          (this.notifyPlugins("resize", { size: c }),
          Fe(r.onResize, [this, c], this),
          this.attached && this._doResize(h) && this.render()));
    }
    ensureScalesHaveIDs() {
      const n = this.options.scales || {};
      Oe(n, (r, o) => {
        r.id = o;
      });
    }
    buildOrUpdateScales() {
      const e = this.options,
        n = e.scales,
        r = this.scales,
        o = Object.keys(r).reduce((c, d) => ((c[d] = !1), c), {});
      let a = [];
      (n &&
        (a = a.concat(
          Object.keys(n).map((c) => {
            const d = n[c],
              h = uc(c, d),
              m = h === "r",
              y = h === "x";
            return {
              options: d,
              dposition: m ? "chartArea" : y ? "bottom" : "left",
              dtype: m ? "radialLinear" : y ? "category" : "linear",
            };
          }),
        )),
        Oe(a, (c) => {
          const d = c.options,
            h = d.id,
            m = uc(h, d),
            y = ve(d.type, c.dtype);
          ((d.position === void 0 || mf(d.position, m) !== mf(c.dposition)) &&
            (d.position = c.dposition),
            (o[h] = !0));
          let x = null;
          if (h in r && r[h].type === y) x = r[h];
          else {
            const _ = en.getScale(y);
            ((x = new _({ id: h, type: y, ctx: this.ctx, chart: this })),
              (r[x.id] = x));
          }
          x.init(d, e);
        }),
        Oe(o, (c, d) => {
          c || delete r[d];
        }),
        Oe(r, (c) => {
          (Wn.configure(this, c, c.options), Wn.addBox(this, c));
        }));
    }
    _updateMetasets() {
      const e = this._metasets,
        n = this.data.datasets.length,
        r = e.length;
      if ((e.sort((o, a) => o.index - a.index), r > n)) {
        for (let o = n; o < r; ++o) this._destroyDatasetMeta(o);
        e.splice(n, r - n);
      }
      this._sortedMetasets = e.slice(0).sort(gf("order", "index"));
    }
    _removeUnreferencedMetasets() {
      const {
        _metasets: e,
        data: { datasets: n },
      } = this;
      (e.length > n.length && delete this._stacks,
        e.forEach((r, o) => {
          n.filter((a) => a === r._dataset).length === 0 &&
            this._destroyDatasetMeta(o);
        }));
    }
    buildOrUpdateControllers() {
      const e = [],
        n = this.data.datasets;
      let r, o;
      for (
        this._removeUnreferencedMetasets(), r = 0, o = n.length;
        r < o;
        r++
      ) {
        const a = n[r];
        let c = this.getDatasetMeta(r);
        const d = a.type || this.config.type;
        if (
          (c.type &&
            c.type !== d &&
            (this._destroyDatasetMeta(r), (c = this.getDatasetMeta(r))),
          (c.type = d),
          (c.indexAxis = a.indexAxis || cc(d, this.options)),
          (c.order = a.order || 0),
          (c.index = r),
          (c.label = "" + a.label),
          (c.visible = this.isDatasetVisible(r)),
          c.controller)
        )
          (c.controller.updateIndex(r), c.controller.linkScales());
        else {
          const h = en.getController(d),
            { datasetElementType: m, dataElementType: y } = Ke.datasets[d];
          (Object.assign(h, {
            dataElementType: en.getElement(y),
            datasetElementType: m && en.getElement(m),
          }),
            (c.controller = new h(this, r)),
            e.push(c.controller));
        }
      }
      return (this._updateMetasets(), e);
    }
    _resetElements() {
      Oe(
        this.data.datasets,
        (e, n) => {
          this.getDatasetMeta(n).controller.reset();
        },
        this,
      );
    }
    reset() {
      (this._resetElements(), this.notifyPlugins("reset"));
    }
    update(e) {
      const n = this.config;
      n.update();
      const r = (this._options = n.createResolver(
          n.chartOptionScopes(),
          this.getContext(),
        )),
        o = (this._animationsDisabled = !r.animation);
      if (
        (this._updateScales(),
        this._checkEventBindings(),
        this._updateHiddenIndices(),
        this._plugins.invalidate(),
        this.notifyPlugins("beforeUpdate", { mode: e, cancelable: !0 }) === !1)
      )
        return;
      const a = this.buildOrUpdateControllers();
      this.notifyPlugins("beforeElementsUpdate");
      let c = 0;
      for (let m = 0, y = this.data.datasets.length; m < y; m++) {
        const { controller: x } = this.getDatasetMeta(m),
          _ = !o && a.indexOf(x) === -1;
        (x.buildOrUpdateElements(_), (c = Math.max(+x.getMaxOverflow(), c)));
      }
      ((c = this._minPadding = r.layout.autoPadding ? c : 0),
        this._updateLayout(c),
        o ||
          Oe(a, (m) => {
            m.reset();
          }),
        this._updateDatasets(e),
        this.notifyPlugins("afterUpdate", { mode: e }),
        this._layers.sort(gf("z", "_idx")));
      const { _active: d, _lastEvent: h } = this;
      (h
        ? this._eventHandler(h, !0)
        : d.length && this._updateHoverStyles(d, d, !0),
        this.render());
    }
    _updateScales() {
      (Oe(this.scales, (e) => {
        Wn.removeBox(this, e);
      }),
        this.ensureScalesHaveIDs(),
        this.buildOrUpdateScales());
    }
    _checkEventBindings() {
      const e = this.options,
        n = new Set(Object.keys(this._listeners)),
        r = new Set(e.events);
      (!Ph(n, r) || !!this._responsiveListeners !== e.responsive) &&
        (this.unbindEvents(), this.bindEvents());
    }
    _updateHiddenIndices() {
      const { _hiddenIndices: e } = this,
        n = this._getUniformDataChanges() || [];
      for (const { method: r, start: o, count: a } of n) {
        const c = r === "_removeElements" ? -a : a;
        o0(e, o, c);
      }
    }
    _getUniformDataChanges() {
      const e = this._dataChanges;
      if (!e || !e.length) return;
      this._dataChanges = [];
      const n = this.data.datasets.length,
        r = (a) =>
          new Set(
            e
              .filter((c) => c[0] === a)
              .map((c, d) => d + "," + c.splice(1).join(",")),
          ),
        o = r(0);
      for (let a = 1; a < n; a++) if (!Ph(o, r(a))) return;
      return Array.from(o)
        .map((a) => a.split(","))
        .map((a) => ({ method: a[1], start: +a[2], count: +a[3] }));
    }
    _updateLayout(e) {
      if (this.notifyPlugins("beforeLayout", { cancelable: !0 }) === !1) return;
      Wn.update(this, this.width, this.height, e);
      const n = this.chartArea,
        r = n.width <= 0 || n.height <= 0;
      ((this._layers = []),
        Oe(
          this.boxes,
          (o) => {
            (r && o.position === "chartArea") ||
              (o.configure && o.configure(), this._layers.push(...o._layers()));
          },
          this,
        ),
        this._layers.forEach((o, a) => {
          o._idx = a;
        }),
        this.notifyPlugins("afterLayout"));
    }
    _updateDatasets(e) {
      if (
        this.notifyPlugins("beforeDatasetsUpdate", {
          mode: e,
          cancelable: !0,
        }) !== !1
      ) {
        for (let n = 0, r = this.data.datasets.length; n < r; ++n)
          this.getDatasetMeta(n).controller.configure();
        for (let n = 0, r = this.data.datasets.length; n < r; ++n)
          this._updateDataset(n, $n(e) ? e({ datasetIndex: n }) : e);
        this.notifyPlugins("afterDatasetsUpdate", { mode: e });
      }
    }
    _updateDataset(e, n) {
      const r = this.getDatasetMeta(e),
        o = { meta: r, index: e, mode: n, cancelable: !0 };
      this.notifyPlugins("beforeDatasetUpdate", o) !== !1 &&
        (r.controller._update(n),
        (o.cancelable = !1),
        this.notifyPlugins("afterDatasetUpdate", o));
    }
    render() {
      this.notifyPlugins("beforeRender", { cancelable: !0 }) !== !1 &&
        (fn.has(this)
          ? this.attached && !fn.running(this) && fn.start(this)
          : (this.draw(), yf({ chart: this })));
    }
    draw() {
      let e;
      if (this._resizeBeforeDraw) {
        const { width: r, height: o } = this._resizeBeforeDraw;
        ((this._resizeBeforeDraw = null), this._resize(r, o));
      }
      if (
        (this.clear(),
        this.width <= 0 ||
          this.height <= 0 ||
          this.notifyPlugins("beforeDraw", { cancelable: !0 }) === !1)
      )
        return;
      const n = this._layers;
      for (e = 0; e < n.length && n[e].z <= 0; ++e) n[e].draw(this.chartArea);
      for (this._drawDatasets(); e < n.length; ++e) n[e].draw(this.chartArea);
      this.notifyPlugins("afterDraw");
    }
    _getSortedDatasetMetas(e) {
      const n = this._sortedMetasets,
        r = [];
      let o, a;
      for (o = 0, a = n.length; o < a; ++o) {
        const c = n[o];
        (!e || c.visible) && r.push(c);
      }
      return r;
    }
    getSortedVisibleDatasetMetas() {
      return this._getSortedDatasetMetas(!0);
    }
    _drawDatasets() {
      if (this.notifyPlugins("beforeDatasetsDraw", { cancelable: !0 }) === !1)
        return;
      const e = this.getSortedVisibleDatasetMetas();
      for (let n = e.length - 1; n >= 0; --n) this._drawDataset(e[n]);
      this.notifyPlugins("afterDatasetsDraw");
    }
    _drawDataset(e) {
      const n = this.ctx,
        r = { meta: e, index: e.index, cancelable: !0 },
        o = fp(this, e);
      this.notifyPlugins("beforeDatasetDraw", r) !== !1 &&
        (o && Yo(n, o),
        e.controller.draw(),
        o && Ko(n),
        (r.cancelable = !1),
        this.notifyPlugins("afterDatasetDraw", r));
    }
    isPointInArea(e) {
      return lr(e, this.chartArea, this._minPadding);
    }
    getElementsAtEventForMode(e, n, r, o) {
      const a = sx.modes[n];
      return typeof a == "function" ? a(this, e, r, o) : [];
    }
    getDatasetMeta(e) {
      const n = this.data.datasets[e],
        r = this._metasets;
      let o = r.filter((a) => a && a._dataset === n).pop();
      return (
        o ||
          ((o = {
            type: null,
            data: [],
            dataset: null,
            controller: null,
            hidden: null,
            xAxisID: null,
            yAxisID: null,
            order: (n && n.order) || 0,
            index: e,
            _dataset: n,
            _parsed: [],
            _sorted: !1,
          }),
          r.push(o)),
        o
      );
    }
    getContext() {
      return (
        this.$context ||
        (this.$context = gi(null, { chart: this, type: "chart" }))
      );
    }
    getVisibleDatasetCount() {
      return this.getSortedVisibleDatasetMetas().length;
    }
    isDatasetVisible(e) {
      const n = this.data.datasets[e];
      if (!n) return !1;
      const r = this.getDatasetMeta(e);
      return typeof r.hidden == "boolean" ? !r.hidden : !n.hidden;
    }
    setDatasetVisibility(e, n) {
      const r = this.getDatasetMeta(e);
      r.hidden = !n;
    }
    toggleDataVisibility(e) {
      this._hiddenIndices[e] = !this._hiddenIndices[e];
    }
    getDataVisibility(e) {
      return !this._hiddenIndices[e];
    }
    _updateVisibility(e, n, r) {
      const o = r ? "show" : "hide",
        a = this.getDatasetMeta(e),
        c = a.controller._resolveAnimations(void 0, o);
      Fo(n)
        ? ((a.data[n].hidden = !r), this.update())
        : (this.setDatasetVisibility(e, r),
          c.update(a, { visible: r }),
          this.update((d) => (d.datasetIndex === e ? o : void 0)));
    }
    hide(e, n) {
      this._updateVisibility(e, n, !1);
    }
    show(e, n) {
      this._updateVisibility(e, n, !0);
    }
    _destroyDatasetMeta(e) {
      const n = this._metasets[e];
      (n && n.controller && n.controller._destroy(), delete this._metasets[e]);
    }
    _stop() {
      let e, n;
      for (
        this.stop(), fn.remove(this), e = 0, n = this.data.datasets.length;
        e < n;
        ++e
      )
        this._destroyDatasetMeta(e);
    }
    destroy() {
      this.notifyPlugins("beforeDestroy");
      const { canvas: e, ctx: n } = this;
      (this._stop(),
        this.config.clearCache(),
        e &&
          (this.unbindEvents(),
          Bh(e, n),
          this.platform.releaseContext(n),
          (this.canvas = null),
          (this.ctx = null)),
        delete Lo[this.id],
        this.notifyPlugins("afterDestroy"));
    }
    toBase64Image(...e) {
      return this.canvas.toDataURL(...e);
    }
    bindEvents() {
      (this.bindUserEvents(),
        this.options.responsive
          ? this.bindResponsiveEvents()
          : (this.attached = !0));
    }
    bindUserEvents() {
      const e = this._listeners,
        n = this.platform,
        r = (a, c) => {
          (n.addEventListener(this, a, c), (e[a] = c));
        },
        o = (a, c, d) => {
          ((a.offsetX = c), (a.offsetY = d), this._eventHandler(a));
        };
      Oe(this.options.events, (a) => r(a, o));
    }
    bindResponsiveEvents() {
      this._responsiveListeners || (this._responsiveListeners = {});
      const e = this._responsiveListeners,
        n = this.platform,
        r = (h, m) => {
          (n.addEventListener(this, h, m), (e[h] = m));
        },
        o = (h, m) => {
          e[h] && (n.removeEventListener(this, h, m), delete e[h]);
        },
        a = (h, m) => {
          this.canvas && this.resize(h, m);
        };
      let c;
      const d = () => {
        (o("attach", d),
          (this.attached = !0),
          this.resize(),
          r("resize", a),
          r("detach", c));
      };
      ((c = () => {
        ((this.attached = !1),
          o("resize", a),
          this._stop(),
          this._resize(0, 0),
          r("attach", d));
      }),
        n.isAttached(this.canvas) ? d() : c());
    }
    unbindEvents() {
      (Oe(this._listeners, (e, n) => {
        this.platform.removeEventListener(this, n, e);
      }),
        (this._listeners = {}),
        Oe(this._responsiveListeners, (e, n) => {
          this.platform.removeEventListener(this, n, e);
        }),
        (this._responsiveListeners = void 0));
    }
    updateHoverStyle(e, n, r) {
      const o = r ? "set" : "remove";
      let a, c, d, h;
      for (
        n === "dataset" &&
          ((a = this.getDatasetMeta(e[0].datasetIndex)),
          a.controller["_" + o + "DatasetHoverStyle"]()),
          d = 0,
          h = e.length;
        d < h;
        ++d
      ) {
        c = e[d];
        const m = c && this.getDatasetMeta(c.datasetIndex).controller;
        m && m[o + "HoverStyle"](c.element, c.datasetIndex, c.index);
      }
    }
    getActiveElements() {
      return this._active || [];
    }
    setActiveElements(e) {
      const n = this._active || [],
        r = e.map(({ datasetIndex: a, index: c }) => {
          const d = this.getDatasetMeta(a);
          if (!d) throw new Error("No dataset found at index " + a);
          return { datasetIndex: a, element: d.data[c], index: c };
        });
      !Ao(r, n) &&
        ((this._active = r),
        (this._lastEvent = null),
        this._updateHoverStyles(r, n));
    }
    notifyPlugins(e, n, r) {
      return this._plugins.notify(this, e, n, r);
    }
    isPluginEnabled(e) {
      return this._plugins._cache.filter((n) => n.plugin.id === e).length === 1;
    }
    _updateHoverStyles(e, n, r) {
      const o = this.options.hover,
        a = (h, m) =>
          h.filter(
            (y) =>
              !m.some(
                (x) => y.datasetIndex === x.datasetIndex && y.index === x.index,
              ),
          ),
        c = a(n, e),
        d = r ? e : a(e, n);
      (c.length && this.updateHoverStyle(c, o.mode, !1),
        d.length && o.mode && this.updateHoverStyle(d, o.mode, !0));
    }
    _eventHandler(e, n) {
      const r = {
          event: e,
          replay: n,
          cancelable: !0,
          inChartArea: this.isPointInArea(e),
        },
        o = (c) =>
          (c.options.events || this.options.events).includes(e.native.type);
      if (this.notifyPlugins("beforeEvent", r, o) === !1) return;
      const a = this._handleEvent(e, n, r.inChartArea);
      return (
        (r.cancelable = !1),
        this.notifyPlugins("afterEvent", r, o),
        (a || r.changed) && this.render(),
        this
      );
    }
    _handleEvent(e, n, r) {
      const { _active: o = [], options: a } = this,
        c = n,
        d = this._getActiveElements(e, o, r, c),
        h = xy(e),
        m = l0(e, this._lastEvent, r, h);
      r &&
        ((this._lastEvent = null),
        Fe(a.onHover, [e, d, this], this),
        h && Fe(a.onClick, [e, d, this], this));
      const y = !Ao(d, o);
      return (
        (y || n) && ((this._active = d), this._updateHoverStyles(d, o, n)),
        (this._lastEvent = m),
        y
      );
    }
    _getActiveElements(e, n, r, o) {
      if (e.type === "mouseout") return [];
      if (!r) return n;
      const a = this.options.hover;
      return this.getElementsAtEventForMode(e, a.mode, a, o);
    }
  }),
  oe(Fn, "defaults", Ke),
  oe(Fn, "instances", Lo),
  oe(Fn, "overrides", mi),
  oe(Fn, "registry", en),
  oe(Fn, "version", i0),
  oe(Fn, "getChart", vf),
  Fn);
function xf() {
  return Oe(ur.instances, (s) => s._plugins.invalidate());
}
function a0(s, e, n) {
  const {
      startAngle: r,
      x: o,
      y: a,
      outerRadius: c,
      innerRadius: d,
      options: h,
    } = e,
    { borderWidth: m, borderJoinStyle: y } = h,
    x = Math.min(m / c, Mt(r - n));
  if ((s.beginPath(), s.arc(o, a, c - m / 2, r + x / 2, n - x / 2), d > 0)) {
    const _ = Math.min(m / d, Mt(r - n));
    s.arc(o, a, d + m / 2, n - _ / 2, r + _ / 2, !0);
  } else {
    const _ = Math.min(m / 2, c * Mt(r - n));
    if (y === "round") s.arc(o, a, _, n - De / 2, r + De / 2, !0);
    else if (y === "bevel") {
      const k = 2 * _ * _,
        S = -k * Math.cos(n + De / 2) + o,
        b = -k * Math.sin(n + De / 2) + a,
        j = k * Math.cos(r + De / 2) + o,
        T = k * Math.sin(r + De / 2) + a;
      (s.lineTo(S, b), s.lineTo(j, T));
    }
  }
  (s.closePath(),
    s.moveTo(0, 0),
    s.rect(0, 0, s.canvas.width, s.canvas.height),
    s.clip("evenodd"));
}
function c0(s, e, n) {
  const {
    startAngle: r,
    pixelMargin: o,
    x: a,
    y: c,
    outerRadius: d,
    innerRadius: h,
  } = e;
  let m = o / d;
  (s.beginPath(),
    s.arc(a, c, d, r - m, n + m),
    h > o
      ? ((m = o / h), s.arc(a, c, h, n + m, r - m, !0))
      : s.arc(a, c, o, n + qe, r - qe),
    s.closePath(),
    s.clip());
}
function u0(s) {
  return bc(s, ["outerStart", "outerEnd", "innerStart", "innerEnd"]);
}
function d0(s, e, n, r) {
  const o = u0(s.options.borderRadius),
    a = (n - e) / 2,
    c = Math.min(a, (r * e) / 2),
    d = (h) => {
      const m = ((n - Math.min(a, h)) * r) / 2;
      return ft(h, 0, Math.min(a, m));
    };
  return {
    outerStart: d(o.outerStart),
    outerEnd: d(o.outerEnd),
    innerStart: ft(o.innerStart, 0, c),
    innerEnd: ft(o.innerEnd, 0, c),
  };
}
function $i(s, e, n, r) {
  return { x: n + s * Math.cos(e), y: r + s * Math.sin(e) };
}
function h0(s, e, n, r) {
  const { x: o, y: a, startAngle: c, pixelMargin: d, innerRadius: h } = e,
    m = Math.max(e.outerRadius + r + n - d, 0),
    y = h > 0 ? h + r + n + d : 0;
  (s.beginPath(),
    s.arc(o, a, m, c, c + Re),
    y > 0 &&
      (s.moveTo(o + Math.cos(c) * y, a + Math.sin(c) * y),
      s.arc(o, a, y, c + Re, c, !0)),
    s.closePath());
}
function Uo(s, e, n, r, o, a) {
  const { x: c, y: d, startAngle: h, pixelMargin: m, innerRadius: y } = e,
    { spacingMode: x = "angular" } = e.options,
    _ = o - h;
  if (a && e.options.selfJoin && Math.abs(_) >= Re - 1e-4) {
    h0(s, e, n, r);
    return;
  }
  const k = Math.max(e.outerRadius + r + n - m, 0);
  let S = y > 0 ? y + r + n + m : 0,
    b = 0,
    j = 0;
  const T = k > 0 ? Math.max(0.001, _ * k - n / De) / k : 0.001,
    I = (_ - T) / 2;
  if (r) {
    const K = y > 0 ? y - r : 0,
      E = k > 0 ? k - r : 0,
      L = (K + E) / 2,
      re = (() => {
        const be = L !== 0 ? (_ * L) / (L + r) : _;
        return (_ - be) / 2;
      })(),
      Q = L > 0 ? Math.asin(Math.min(1, r / L)) : 0,
      de = Math.max(0, T / 2 - 0.001),
      he = Math.sin(de);
    if (x === "parallel") {
      if (S === 0 && he > 0) {
        const je = r / he,
          Je = Math.max(0, k - 0.001);
        S = Math.min(je, Je);
      }
      const be = Math.min(
          k > 0 ? k * he : Number.POSITIVE_INFINITY,
          S > 0 ? S * he : Number.POSITIVE_INFINITY,
        ),
        xe = Math.min(r, be);
      ((b = k > 0 ? Math.asin(Math.min(1, xe / k)) : Math.min(de, Q)),
        (j = S > 0 ? Math.asin(Math.min(1, xe / S)) : b));
    } else
      x === "proportional"
        ? ((b = Math.min(de, re)), (j = Math.min(de, re)))
        : ((b = Math.min(de, Q)), (j = Math.min(de, Q)));
  }
  const A = h + I + b,
    W = o - I - b,
    z = h + I + j,
    U = o - I - j,
    R = Math.min(W - A, U - z),
    {
      outerStart: F,
      outerEnd: te,
      innerStart: le,
      innerEnd: ie,
    } = d0(e, S, k, R),
    ue = k - F,
    _e = k - te,
    we = A + F / ue,
    pe = W - te / _e,
    ge = S + le,
    me = S + ie,
    Y = z + le / ge,
    ee = U - ie / me;
  if ((s.beginPath(), a)) {
    const K = (we + pe) / 2;
    if ((s.arc(c, d, k, we, K), s.arc(c, d, k, K, pe), te > 0)) {
      const Q = $i(_e, pe, c, d);
      s.arc(Q.x, Q.y, te, pe, W + qe);
    }
    const E = $i(me, U, c, d);
    if ((s.lineTo(E.x, E.y), ie > 0)) {
      const Q = $i(me, ee, c, d);
      s.arc(Q.x, Q.y, ie, U + qe, ee + Math.PI);
    }
    const L = (U - ie / S + (z + le / S)) / 2;
    if (
      (s.arc(c, d, S, U - ie / S, L, !0),
      s.arc(c, d, S, L, z + le / S, !0),
      le > 0)
    ) {
      const Q = $i(ge, Y, c, d);
      s.arc(Q.x, Q.y, le, Y + Math.PI, z - qe);
    }
    const re = $i(ue, A, c, d);
    if ((s.lineTo(re.x, re.y), F > 0)) {
      const Q = $i(ue, we, c, d);
      s.arc(Q.x, Q.y, F, A - qe, we);
    }
  } else {
    s.moveTo(c, d);
    const K = Math.cos(we) * k + c,
      E = Math.sin(we) * k + d;
    s.lineTo(K, E);
    const L = Math.cos(pe) * k + c,
      re = Math.sin(pe) * k + d;
    s.lineTo(L, re);
  }
  s.closePath();
}
function f0(s, e, n, r, o) {
  const { fullCircles: a, startAngle: c, circumference: d } = e;
  let h = e.endAngle;
  if (a) {
    Uo(s, e, n, r, h, o);
    for (let m = 0; m < a; ++m) s.fill();
    isNaN(d) || (h = c + (d % Re || Re));
  }
  return (Uo(s, e, n, r, h, o), s.fill(), h);
}
function p0(s, e, n, r, o) {
  const { fullCircles: a, startAngle: c, circumference: d, options: h } = e,
    {
      borderWidth: m,
      borderJoinStyle: y,
      borderDash: x,
      borderDashOffset: _,
      borderRadius: k,
    } = h,
    S = h.borderAlign === "inner";
  if (!m) return;
  (s.setLineDash(x || []),
    (s.lineDashOffset = _),
    S
      ? ((s.lineWidth = m * 2), (s.lineJoin = y || "round"))
      : ((s.lineWidth = m), (s.lineJoin = y || "bevel")));
  let b = e.endAngle;
  const j = Math.abs(b - c) >= Re - 1e-4;
  if (a) {
    Uo(s, e, n, r, b, o);
    for (let I = 0; I < a; ++I) s.stroke();
    isNaN(d) || (b = c + (d % Re || Re));
  }
  (S && c0(s, e, b),
    !(j && e.innerRadius > 0) &&
      h.selfJoin &&
      b - c >= De &&
      k === 0 &&
      y !== "miter" &&
      a0(s, e, b),
    a || (Uo(s, e, n, r, b, o), s.stroke()));
}
class Xs extends vn {
  constructor(n) {
    super();
    oe(this, "circumference");
    oe(this, "endAngle");
    oe(this, "fullCircles");
    oe(this, "innerRadius");
    oe(this, "outerRadius");
    oe(this, "pixelMargin");
    oe(this, "startAngle");
    oe(this, "circular");
    ((this.options = void 0),
      (this.circumference = void 0),
      (this.startAngle = void 0),
      (this.endAngle = void 0),
      (this.innerRadius = void 0),
      (this.outerRadius = void 0),
      (this.pixelMargin = 0),
      (this.fullCircles = 0),
      (this.circular = !1),
      n && Object.assign(this, n));
  }
  inRange(n, r, o) {
    const a = this.getProps(["x", "y"], o),
      { angle: c, distance: d } = Gf(a, { x: n, y: r }),
      {
        startAngle: h,
        endAngle: m,
        innerRadius: y,
        outerRadius: x,
        circumference: _,
      } = this.getProps(
        [
          "startAngle",
          "endAngle",
          "innerRadius",
          "outerRadius",
          "circumference",
        ],
        o,
      ),
      k = (this.options.spacing + this.options.borderWidth) / 2,
      S = ve(_, m - h),
      b = or(c, h, m) && h !== m,
      j = S >= Re || b,
      T = hi(d, y + k, x + k);
    return j && T;
  }
  getCenterPoint(n) {
    const {
        x: r,
        y: o,
        startAngle: a,
        endAngle: c,
        innerRadius: d,
        outerRadius: h,
      } = this.getProps(
        ["x", "y", "startAngle", "endAngle", "innerRadius", "outerRadius"],
        n,
      ),
      { offset: m, spacing: y } = this.options,
      x = (a + c) / 2,
      _ = (d + h + y + m) / 2;
    return { x: r + Math.cos(x) * _, y: o + Math.sin(x) * _ };
  }
  tooltipPosition(n) {
    return this.getCenterPoint(n);
  }
  draw(n) {
    const { options: r, circumference: o } = this,
      a = (r.offset || 0) / 4,
      c = (r.spacing || 0) / 2,
      d = r.circular;
    if (
      ((this.pixelMargin = r.borderAlign === "inner" ? 0.33 : 0),
      (this.fullCircles = o > Re ? Math.floor(o / Re) : 0),
      o === 0 || this.innerRadius < 0 || this.outerRadius < 0)
    )
      return;
    n.save();
    const h = (this.startAngle + this.endAngle) / 2;
    n.translate(Math.cos(h) * a, Math.sin(h) * a);
    const m = 1 - Math.sin(Math.min(De, o || 0)),
      y = a * m;
    ((n.fillStyle = r.backgroundColor),
      (n.strokeStyle = r.borderColor),
      f0(n, this, y, c, d),
      p0(n, this, y, c, d),
      n.restore());
  }
}
(oe(Xs, "id", "arc"),
  oe(Xs, "defaults", {
    borderAlign: "center",
    borderColor: "#fff",
    borderDash: [],
    borderDashOffset: 0,
    borderJoinStyle: void 0,
    borderRadius: 0,
    borderWidth: 2,
    offset: 0,
    spacing: 0,
    spacingMode: "angular",
    angle: void 0,
    circular: !0,
    selfJoin: !1,
  }),
  oe(Xs, "defaultRoutes", { backgroundColor: "backgroundColor" }),
  oe(Xs, "descriptors", {
    _scriptable: !0,
    _indexable: (n) => n !== "borderDash",
  }));
function jp(s, e, n = e) {
  ((s.lineCap = ve(n.borderCapStyle, e.borderCapStyle)),
    s.setLineDash(ve(n.borderDash, e.borderDash)),
    (s.lineDashOffset = ve(n.borderDashOffset, e.borderDashOffset)),
    (s.lineJoin = ve(n.borderJoinStyle, e.borderJoinStyle)),
    (s.lineWidth = ve(n.borderWidth, e.borderWidth)),
    (s.strokeStyle = ve(n.borderColor, e.borderColor)));
}
function m0(s, e, n) {
  s.lineTo(n.x, n.y);
}
function g0(s) {
  return s.stepped
    ? Ky
    : s.tension || s.cubicInterpolationMode === "monotone"
      ? Xy
      : m0;
}
function Np(s, e, n = {}) {
  const r = s.length,
    { start: o = 0, end: a = r - 1 } = n,
    { start: c, end: d } = e,
    h = Math.max(o, c),
    m = Math.min(a, d),
    y = (o < c && a < c) || (o > d && a > d);
  return {
    count: r,
    start: h,
    loop: e.loop,
    ilen: m < h && !y ? r + m - h : m - h,
  };
}
function y0(s, e, n, r) {
  const { points: o, options: a } = e,
    { count: c, start: d, loop: h, ilen: m } = Np(o, n, r),
    y = g0(a);
  let { move: x = !0, reverse: _ } = r || {},
    k,
    S,
    b;
  for (k = 0; k <= m; ++k)
    ((S = o[(d + (_ ? m - k : k)) % c]),
      !S.skip &&
        (x ? (s.moveTo(S.x, S.y), (x = !1)) : y(s, b, S, _, a.stepped),
        (b = S)));
  return (h && ((S = o[(d + (_ ? m : 0)) % c]), y(s, b, S, _, a.stepped)), !!h);
}
function v0(s, e, n, r) {
  const o = e.points,
    { count: a, start: c, ilen: d } = Np(o, n, r),
    { move: h = !0, reverse: m } = r || {};
  let y = 0,
    x = 0,
    _,
    k,
    S,
    b,
    j,
    T;
  const I = (W) => (c + (m ? d - W : W)) % a,
    A = () => {
      b !== j && (s.lineTo(y, j), s.lineTo(y, b), s.lineTo(y, T));
    };
  for (h && ((k = o[I(0)]), s.moveTo(k.x, k.y)), _ = 0; _ <= d; ++_) {
    if (((k = o[I(_)]), k.skip)) continue;
    const W = k.x,
      z = k.y,
      U = W | 0;
    (U === S
      ? (z < b ? (b = z) : z > j && (j = z), (y = (x * y + W) / ++x))
      : (A(), s.lineTo(W, z), (S = U), (x = 0), (b = j = z)),
      (T = z));
  }
  A();
}
function dc(s) {
  const e = s.options,
    n = e.borderDash && e.borderDash.length;
  return !s._decimated &&
    !s._loop &&
    !e.tension &&
    e.cubicInterpolationMode !== "monotone" &&
    !e.stepped &&
    !n
    ? v0
    : y0;
}
function x0(s) {
  return s.stepped
    ? Cv
    : s.tension || s.cubicInterpolationMode === "monotone"
      ? Mv
      : di;
}
function _0(s, e, n, r) {
  let o = e._path;
  (o || ((o = e._path = new Path2D()), e.path(o, n, r) && o.closePath()),
    jp(s, e.options),
    s.stroke(o));
}
function k0(s, e, n, r) {
  const { segments: o, options: a } = e,
    c = dc(e);
  for (const d of o)
    (jp(s, a, d.style),
      s.beginPath(),
      c(s, e, d, { start: n, end: n + r - 1 }) && s.closePath(),
      s.stroke());
}
const S0 = typeof Path2D == "function";
function w0(s, e, n, r) {
  S0 && !e.options.segment ? _0(s, e, n, r) : k0(s, e, n, r);
}
class Vn extends vn {
  constructor(e) {
    (super(),
      (this.animated = !0),
      (this.options = void 0),
      (this._chart = void 0),
      (this._loop = void 0),
      (this._fullLoop = void 0),
      (this._path = void 0),
      (this._points = void 0),
      (this._segments = void 0),
      (this._decimated = !1),
      (this._pointsUpdated = !1),
      (this._datasetIndex = void 0),
      e && Object.assign(this, e));
  }
  updateControlPoints(e, n) {
    const r = this.options;
    if (
      (r.tension || r.cubicInterpolationMode === "monotone") &&
      !r.stepped &&
      !this._pointsUpdated
    ) {
      const o = r.spanGaps ? this._loop : this._fullLoop;
      (xv(this._points, r, e, o, n), (this._pointsUpdated = !0));
    }
  }
  set points(e) {
    ((this._points = e),
      delete this._segments,
      delete this._path,
      (this._pointsUpdated = !1));
  }
  get points() {
    return this._points;
  }
  get segments() {
    return this._segments || (this._segments = Rv(this, this.options.segment));
  }
  first() {
    const e = this.segments,
      n = this.points;
    return e.length && n[e[0].start];
  }
  last() {
    const e = this.segments,
      n = this.points,
      r = e.length;
    return r && n[e[r - 1].end];
  }
  interpolate(e, n) {
    const r = this.options,
      o = e[n],
      a = this.points,
      c = hp(this, { property: n, start: o, end: o });
    if (!c.length) return;
    const d = [],
      h = x0(r);
    let m, y;
    for (m = 0, y = c.length; m < y; ++m) {
      const { start: x, end: _ } = c[m],
        k = a[x],
        S = a[_];
      if (k === S) {
        d.push(k);
        continue;
      }
      const b = Math.abs((o - k[n]) / (S[n] - k[n])),
        j = h(k, S, b, r.stepped);
      ((j[n] = e[n]), d.push(j));
    }
    return d.length === 1 ? d[0] : d;
  }
  pathSegment(e, n, r) {
    return dc(this)(e, this, n, r);
  }
  path(e, n, r) {
    const o = this.segments,
      a = dc(this);
    let c = this._loop;
    ((n = n || 0), (r = r || this.points.length - n));
    for (const d of o) c &= a(e, this, d, { start: n, end: n + r - 1 });
    return !!c;
  }
  draw(e, n, r, o) {
    const a = this.options || {};
    ((this.points || []).length &&
      a.borderWidth &&
      (e.save(), w0(e, this, r, o), e.restore()),
      this.animated && ((this._pointsUpdated = !1), (this._path = void 0)));
  }
}
(oe(Vn, "id", "line"),
  oe(Vn, "defaults", {
    borderCapStyle: "butt",
    borderDash: [],
    borderDashOffset: 0,
    borderJoinStyle: "miter",
    borderWidth: 3,
    capBezierPoints: !0,
    cubicInterpolationMode: "default",
    fill: !1,
    spanGaps: !1,
    stepped: !1,
    tension: 0,
  }),
  oe(Vn, "defaultRoutes", {
    backgroundColor: "backgroundColor",
    borderColor: "borderColor",
  }),
  oe(Vn, "descriptors", {
    _scriptable: !0,
    _indexable: (e) => e !== "borderDash" && e !== "fill",
  }));
function _f(s, e, n, r) {
  const o = s.options,
    { [n]: a } = s.getProps([n], r);
  return Math.abs(e - a) < o.radius + o.hitRadius;
}
class Io extends vn {
  constructor(n) {
    super();
    oe(this, "parsed");
    oe(this, "skip");
    oe(this, "stop");
    ((this.options = void 0),
      (this.parsed = void 0),
      (this.skip = void 0),
      (this.stop = void 0),
      n && Object.assign(this, n));
  }
  inRange(n, r, o) {
    const a = this.options,
      { x: c, y: d } = this.getProps(["x", "y"], o);
    return (
      Math.pow(n - c, 2) + Math.pow(r - d, 2) <
      Math.pow(a.hitRadius + a.radius, 2)
    );
  }
  inXRange(n, r) {
    return _f(this, n, "x", r);
  }
  inYRange(n, r) {
    return _f(this, n, "y", r);
  }
  getCenterPoint(n) {
    const { x: r, y: o } = this.getProps(["x", "y"], n);
    return { x: r, y: o };
  }
  size(n) {
    n = n || this.options || {};
    let r = n.radius || 0;
    r = Math.max(r, (r && n.hoverRadius) || 0);
    const o = (r && n.borderWidth) || 0;
    return (r + o) * 2;
  }
  draw(n, r) {
    const o = this.options;
    this.skip ||
      o.radius < 0.1 ||
      !lr(this, r, this.size(o) / 2) ||
      ((n.strokeStyle = o.borderColor),
      (n.lineWidth = o.borderWidth),
      (n.fillStyle = o.backgroundColor),
      lc(n, o, this.x, this.y));
  }
  getRange() {
    const n = this.options || {};
    return n.radius + n.hitRadius;
  }
}
(oe(Io, "id", "point"),
  oe(Io, "defaults", {
    borderWidth: 1,
    hitRadius: 1,
    hoverBorderWidth: 1,
    hoverRadius: 4,
    pointStyle: "circle",
    radius: 3,
    rotation: 0,
  }),
  oe(Io, "defaultRoutes", {
    backgroundColor: "backgroundColor",
    borderColor: "borderColor",
  }));
function b0(s, e, n) {
  const r = s.segments,
    o = s.points,
    a = e.points,
    c = [];
  for (const d of r) {
    let { start: h, end: m } = d;
    m = Go(h, m, o);
    const y = hc(n, o[h], o[m], d.loop);
    if (!e.segments) {
      c.push({ source: d, target: y, start: o[h], end: o[m] });
      continue;
    }
    const x = hp(e, y);
    for (const _ of x) {
      const k = hc(n, a[_.start], a[_.end], _.loop),
        S = dp(d, o, k);
      for (const b of S)
        c.push({
          source: b,
          target: _,
          start: { [n]: kf(y, k, "start", Math.max) },
          end: { [n]: kf(y, k, "end", Math.min) },
        });
    }
  }
  return c;
}
function hc(s, e, n, r) {
  if (r) return;
  let o = e[s],
    a = n[s];
  return (
    s === "angle" && ((o = Mt(o)), (a = Mt(a))),
    { property: s, start: o, end: a }
  );
}
function j0(s, e) {
  const { x: n = null, y: r = null } = s || {},
    o = e.points,
    a = [];
  return (
    e.segments.forEach(({ start: c, end: d }) => {
      d = Go(c, d, o);
      const h = o[c],
        m = o[d];
      r !== null
        ? (a.push({ x: h.x, y: r }), a.push({ x: m.x, y: r }))
        : n !== null && (a.push({ x: n, y: h.y }), a.push({ x: n, y: m.y }));
    }),
    a
  );
}
function Go(s, e, n) {
  for (; e > s; e--) {
    const r = n[e];
    if (!isNaN(r.x) && !isNaN(r.y)) break;
  }
  return e;
}
function kf(s, e, n, r) {
  return s && e ? r(s[n], e[n]) : s ? s[n] : e ? e[n] : 0;
}
function Cp(s, e) {
  let n = [],
    r = !1;
  return (
    nt(s) ? ((r = !0), (n = s)) : (n = j0(s, e)),
    n.length
      ? new Vn({ points: n, options: { tension: 0 }, _loop: r, _fullLoop: r })
      : null
  );
}
function Sf(s) {
  return s && s.fill !== !1;
}
function N0(s, e, n) {
  let o = s[e].fill;
  const a = [e];
  let c;
  if (!n) return o;
  for (; o !== !1 && a.indexOf(o) === -1; ) {
    if (!ct(o)) return o;
    if (((c = s[o]), !c)) return !1;
    if (c.visible) return o;
    (a.push(o), (o = c.fill));
  }
  return !1;
}
function C0(s, e, n) {
  const r = T0(s);
  if (Se(r)) return isNaN(r.value) ? !1 : r;
  let o = parseFloat(r);
  return ct(o) && Math.floor(o) === o
    ? M0(r[0], e, o, n)
    : ["origin", "start", "end", "stack", "shape"].indexOf(r) >= 0 && r;
}
function M0(s, e, n, r) {
  return (
    (s === "-" || s === "+") && (n = e + n),
    n === e || n < 0 || n >= r ? !1 : n
  );
}
function E0(s, e) {
  let n = null;
  return (
    s === "start"
      ? (n = e.bottom)
      : s === "end"
        ? (n = e.top)
        : Se(s)
          ? (n = e.getPixelForValue(s.value))
          : e.getBasePixel && (n = e.getBasePixel()),
    n
  );
}
function P0(s, e, n) {
  let r;
  return (
    s === "start"
      ? (r = n)
      : s === "end"
        ? (r = e.options.reverse ? e.min : e.max)
        : Se(s)
          ? (r = s.value)
          : (r = e.getBaseValue()),
    r
  );
}
function T0(s) {
  const e = s.options,
    n = e.fill;
  let r = ve(n && n.target, n);
  return (
    r === void 0 && (r = !!e.backgroundColor),
    r === !1 || r === null ? !1 : r === !0 ? "origin" : r
  );
}
function O0(s) {
  const { scale: e, index: n, line: r } = s,
    o = [],
    a = r.segments,
    c = r.points,
    d = D0(e, n);
  d.push(Cp({ x: null, y: e.bottom }, r));
  for (let h = 0; h < a.length; h++) {
    const m = a[h];
    for (let y = m.start; y <= m.end; y++) R0(o, c[y], d);
  }
  return new Vn({ points: o, options: {} });
}
function D0(s, e) {
  const n = [],
    r = s.getMatchingVisibleMetas("line");
  for (let o = 0; o < r.length; o++) {
    const a = r[o];
    if (a.index === e) break;
    a.hidden || n.unshift(a.dataset);
  }
  return n;
}
function R0(s, e, n) {
  const r = [];
  for (let o = 0; o < n.length; o++) {
    const a = n[o],
      { first: c, last: d, point: h } = L0(a, e, "x");
    if (!(!h || (c && d))) {
      if (c) r.unshift(h);
      else if ((s.push(h), !d)) break;
    }
  }
  s.push(...r);
}
function L0(s, e, n) {
  const r = s.interpolate(e, n);
  if (!r) return {};
  const o = r[n],
    a = s.segments,
    c = s.points;
  let d = !1,
    h = !1;
  for (let m = 0; m < a.length; m++) {
    const y = a[m],
      x = c[y.start][n],
      _ = c[y.end][n];
    if (hi(o, x, _)) {
      ((d = o === x), (h = o === _));
      break;
    }
  }
  return { first: d, last: h, point: r };
}
class Mp {
  constructor(e) {
    ((this.x = e.x), (this.y = e.y), (this.radius = e.radius));
  }
  pathSegment(e, n, r) {
    const { x: o, y: a, radius: c } = this;
    return (
      (n = n || { start: 0, end: Re }),
      e.arc(o, a, c, n.end, n.start, !0),
      !r.bounds
    );
  }
  interpolate(e) {
    const { x: n, y: r, radius: o } = this,
      a = e.angle;
    return { x: n + Math.cos(a) * o, y: r + Math.sin(a) * o, angle: a };
  }
}
function I0(s) {
  const { chart: e, fill: n, line: r } = s;
  if (ct(n)) return A0(e, n);
  if (n === "stack") return O0(s);
  if (n === "shape") return !0;
  const o = z0(s);
  return o instanceof Mp ? o : Cp(o, r);
}
function A0(s, e) {
  const n = s.getDatasetMeta(e);
  return n && s.isDatasetVisible(e) ? n.dataset : null;
}
function z0(s) {
  return (s.scale || {}).getPointPositionForValue ? B0(s) : F0(s);
}
function F0(s) {
  const { scale: e = {}, fill: n } = s,
    r = E0(n, e);
  if (ct(r)) {
    const o = e.isHorizontal();
    return { x: o ? r : null, y: o ? null : r };
  }
  return null;
}
function B0(s) {
  const { scale: e, fill: n } = s,
    r = e.options,
    o = e.getLabels().length,
    a = r.reverse ? e.max : e.min,
    c = P0(n, e, a),
    d = [];
  if (r.grid.circular) {
    const h = e.getPointPositionForValue(0, a);
    return new Mp({
      x: h.x,
      y: h.y,
      radius: e.getDistanceFromCenterForValue(c),
    });
  }
  for (let h = 0; h < o; ++h) d.push(e.getPointPositionForValue(h, c));
  return d;
}
function ec(s, e, n) {
  const r = I0(e),
    { chart: o, index: a, line: c, scale: d, axis: h } = e,
    m = c.options,
    y = m.fill,
    x = m.backgroundColor,
    { above: _ = x, below: k = x } = y || {},
    S = o.getDatasetMeta(a),
    b = fp(o, S);
  r &&
    c.points.length &&
    (Yo(s, H0(n, S.iScale)),
    W0(s, {
      line: c,
      target: r,
      above: _,
      below: k,
      area: n,
      scale: d,
      axis: h,
      clip: b,
    }),
    Ko(s));
}
function H0(s, e) {
  if (!e || e.getPointPositionForValue) return s;
  const n = e.getPixelForValue(e.min),
    r = e.getPixelForValue(e.max),
    o = Math.min(n, r),
    a = Math.max(n, r);
  return e.isHorizontal()
    ? { ...s, left: Math.max(s.left, o), right: Math.min(s.right, a) }
    : { ...s, top: Math.max(s.top, o), bottom: Math.min(s.bottom, a) };
}
function W0(s, e) {
  const {
      line: n,
      target: r,
      above: o,
      below: a,
      area: c,
      scale: d,
      clip: h,
    } = e,
    m = n._loop ? "angle" : e.axis;
  s.save();
  let y = a;
  (a !== o &&
    (m === "x"
      ? (wf(s, r, c.top),
        tc(s, { line: n, target: r, color: o, scale: d, property: m, clip: h }),
        s.restore(),
        s.save(),
        wf(s, r, c.bottom))
      : m === "y" &&
        (bf(s, r, c.left),
        tc(s, { line: n, target: r, color: a, scale: d, property: m, clip: h }),
        s.restore(),
        s.save(),
        bf(s, r, c.right),
        (y = o))),
    tc(s, { line: n, target: r, color: y, scale: d, property: m, clip: h }),
    s.restore());
}
function wf(s, e, n) {
  const { segments: r, points: o } = e;
  let a = !0,
    c = !1;
  s.beginPath();
  for (const d of r) {
    const { start: h, end: m } = d,
      y = o[h],
      x = o[Go(h, m, o)];
    (a
      ? (s.moveTo(y.x, y.y), (a = !1))
      : (s.lineTo(y.x, n), s.lineTo(y.x, y.y)),
      (c = !!e.pathSegment(s, d, { move: c })),
      c ? s.closePath() : s.lineTo(x.x, n));
  }
  (s.lineTo(e.first().x, n), s.closePath(), s.clip());
}
function bf(s, e, n) {
  const { segments: r, points: o } = e;
  let a = !0,
    c = !1;
  s.beginPath();
  for (const d of r) {
    const { start: h, end: m } = d,
      y = o[h],
      x = o[Go(h, m, o)];
    (a
      ? (s.moveTo(y.x, y.y), (a = !1))
      : (s.lineTo(n, y.y), s.lineTo(y.x, y.y)),
      (c = !!e.pathSegment(s, d, { move: c })),
      c ? s.closePath() : s.lineTo(n, x.y));
  }
  (s.lineTo(n, e.first().y), s.closePath(), s.clip());
}
function tc(s, e) {
  const { line: n, target: r, property: o, color: a, scale: c, clip: d } = e,
    h = b0(n, r, o);
  for (const { source: m, target: y, start: x, end: _ } of h) {
    const { style: { backgroundColor: k = a } = {} } = m,
      S = r !== !0;
    (s.save(), (s.fillStyle = k), V0(s, c, d, S && hc(o, x, _)), s.beginPath());
    const b = !!n.pathSegment(s, m);
    let j;
    if (S) {
      b ? s.closePath() : jf(s, r, _, o);
      const T = !!r.pathSegment(s, y, { move: b, reverse: !0 });
      ((j = b && T), j || jf(s, r, x, o));
    }
    (s.closePath(), s.fill(j ? "evenodd" : "nonzero"), s.restore());
  }
}
function V0(s, e, n, r) {
  const o = e.chart.chartArea,
    { property: a, start: c, end: d } = r || {};
  if (a === "x" || a === "y") {
    let h, m, y, x;
    (a === "x"
      ? ((h = c), (m = o.top), (y = d), (x = o.bottom))
      : ((h = o.left), (m = c), (y = o.right), (x = d)),
      s.beginPath(),
      n &&
        ((h = Math.max(h, n.left)),
        (y = Math.min(y, n.right)),
        (m = Math.max(m, n.top)),
        (x = Math.min(x, n.bottom))),
      s.rect(h, m, y - h, x - m),
      s.clip());
  }
}
function jf(s, e, n, r) {
  const o = e.interpolate(n, r);
  o && s.lineTo(o.x, o.y);
}
var U0 = {
  id: "filler",
  afterDatasetsUpdate(s, e, n) {
    const r = (s.data.datasets || []).length,
      o = [];
    let a, c, d, h;
    for (c = 0; c < r; ++c)
      ((a = s.getDatasetMeta(c)),
        (d = a.dataset),
        (h = null),
        d &&
          d.options &&
          d instanceof Vn &&
          (h = {
            visible: s.isDatasetVisible(c),
            index: c,
            fill: C0(d, c, r),
            chart: s,
            axis: a.controller.options.indexAxis,
            scale: a.vScale,
            line: d,
          }),
        (a.$filler = h),
        o.push(h));
    for (c = 0; c < r; ++c)
      ((h = o[c]), !(!h || h.fill === !1) && (h.fill = N0(o, c, n.propagate)));
  },
  beforeDraw(s, e, n) {
    const r = n.drawTime === "beforeDraw",
      o = s.getSortedVisibleDatasetMetas(),
      a = s.chartArea;
    for (let c = o.length - 1; c >= 0; --c) {
      const d = o[c].$filler;
      d &&
        (d.line.updateControlPoints(a, d.axis), r && d.fill && ec(s.ctx, d, a));
    }
  },
  beforeDatasetsDraw(s, e, n) {
    if (n.drawTime !== "beforeDatasetsDraw") return;
    const r = s.getSortedVisibleDatasetMetas();
    for (let o = r.length - 1; o >= 0; --o) {
      const a = r[o].$filler;
      Sf(a) && ec(s.ctx, a, s.chartArea);
    }
  },
  beforeDatasetDraw(s, e, n) {
    const r = e.meta.$filler;
    !Sf(r) || n.drawTime !== "beforeDatasetDraw" || ec(s.ctx, r, s.chartArea);
  },
  defaults: { propagate: !0, drawTime: "beforeDatasetDraw" },
};
const Nf = (s, e) => {
    let { boxHeight: n = e, boxWidth: r = e } = s;
    return (
      s.usePointStyle &&
        ((n = Math.min(n, e)), (r = s.pointStyleWidth || Math.min(r, e))),
      { boxWidth: r, boxHeight: n, itemHeight: Math.max(e, n) }
    );
  },
  $0 = (s, e) =>
    s !== null &&
    e !== null &&
    s.datasetIndex === e.datasetIndex &&
    s.index === e.index;
class Cf extends vn {
  constructor(e) {
    (super(),
      (this._added = !1),
      (this.legendHitBoxes = []),
      (this._hoveredItem = null),
      (this.doughnutMode = !1),
      (this.chart = e.chart),
      (this.options = e.options),
      (this.ctx = e.ctx),
      (this.legendItems = void 0),
      (this.columnSizes = void 0),
      (this.lineWidths = void 0),
      (this.maxHeight = void 0),
      (this.maxWidth = void 0),
      (this.top = void 0),
      (this.bottom = void 0),
      (this.left = void 0),
      (this.right = void 0),
      (this.height = void 0),
      (this.width = void 0),
      (this._margins = void 0),
      (this.position = void 0),
      (this.weight = void 0),
      (this.fullSize = void 0));
  }
  update(e, n, r) {
    ((this.maxWidth = e),
      (this.maxHeight = n),
      (this._margins = r),
      this.setDimensions(),
      this.buildLabels(),
      this.fit());
  }
  setDimensions() {
    this.isHorizontal()
      ? ((this.width = this.maxWidth),
        (this.left = this._margins.left),
        (this.right = this.width))
      : ((this.height = this.maxHeight),
        (this.top = this._margins.top),
        (this.bottom = this.height));
  }
  buildLabels() {
    const e = this.options.labels || {};
    let n = Fe(e.generateLabels, [this.chart], this) || [];
    (e.filter && (n = n.filter((r) => e.filter(r, this.chart.data))),
      e.sort && (n = n.sort((r, o) => e.sort(r, o, this.chart.data))),
      this.options.reverse && n.reverse(),
      (this.legendItems = n));
  }
  fit() {
    const { options: e, ctx: n } = this;
    if (!e.display) {
      this.width = this.height = 0;
      return;
    }
    const r = e.labels,
      o = St(r.font),
      a = o.size,
      c = this._computeTitleHeight(),
      { boxWidth: d, itemHeight: h } = Nf(r, a);
    let m, y;
    ((n.font = o.string),
      this.isHorizontal()
        ? ((m = this.maxWidth), (y = this._fitRows(c, a, d, h) + 10))
        : ((y = this.maxHeight), (m = this._fitCols(c, o, d, h) + 10)),
      (this.width = Math.min(m, e.maxWidth || this.maxWidth)),
      (this.height = Math.min(y, e.maxHeight || this.maxHeight)));
  }
  _fitRows(e, n, r, o) {
    const {
        ctx: a,
        maxWidth: c,
        options: {
          labels: { padding: d },
        },
      } = this,
      h = (this.legendHitBoxes = []),
      m = (this.lineWidths = [0]),
      y = o + d;
    let x = e;
    ((a.textAlign = "left"), (a.textBaseline = "middle"));
    let _ = -1,
      k = -y;
    return (
      this.legendItems.forEach((S, b) => {
        const j = r + n / 2 + a.measureText(S.text).width;
        ((b === 0 || m[m.length - 1] + j + 2 * d > c) &&
          ((x += y), (m[m.length - (b > 0 ? 0 : 1)] = 0), (k += y), _++),
          (h[b] = { left: 0, top: k, row: _, width: j, height: o }),
          (m[m.length - 1] += j + d));
      }),
      x
    );
  }
  _fitCols(e, n, r, o) {
    const {
        ctx: a,
        maxHeight: c,
        options: {
          labels: { padding: d },
        },
      } = this,
      h = (this.legendHitBoxes = []),
      m = (this.columnSizes = []),
      y = c - e;
    let x = d,
      _ = 0,
      k = 0,
      S = 0,
      b = 0;
    return (
      this.legendItems.forEach((j, T) => {
        const { itemWidth: I, itemHeight: A } = Y0(r, n, a, j, o);
        (T > 0 &&
          k + A + 2 * d > y &&
          ((x += _ + d),
          m.push({ width: _, height: k }),
          (S += _ + d),
          b++,
          (_ = k = 0)),
          (h[T] = { left: S, top: k, col: b, width: I, height: A }),
          (_ = Math.max(_, I)),
          (k += A + d));
      }),
      (x += _),
      m.push({ width: _, height: k }),
      x
    );
  }
  adjustHitBoxes() {
    if (!this.options.display) return;
    const e = this._computeTitleHeight(),
      {
        legendHitBoxes: n,
        options: {
          align: r,
          labels: { padding: o },
          rtl: a,
        },
      } = this,
      c = Ki(a, this.left, this.width);
    if (this.isHorizontal()) {
      let d = 0,
        h = Ct(r, this.left + o, this.right - this.lineWidths[d]);
      for (const m of n)
        (d !== m.row &&
          ((d = m.row),
          (h = Ct(r, this.left + o, this.right - this.lineWidths[d]))),
          (m.top += this.top + e + o),
          (m.left = c.leftForLtr(c.x(h), m.width)),
          (h += m.width + o));
    } else {
      let d = 0,
        h = Ct(r, this.top + e + o, this.bottom - this.columnSizes[d].height);
      for (const m of n)
        (m.col !== d &&
          ((d = m.col),
          (h = Ct(
            r,
            this.top + e + o,
            this.bottom - this.columnSizes[d].height,
          ))),
          (m.top = h),
          (m.left += this.left + o),
          (m.left = c.leftForLtr(c.x(m.left), m.width)),
          (h += m.height + o));
    }
  }
  isHorizontal() {
    return (
      this.options.position === "top" || this.options.position === "bottom"
    );
  }
  draw() {
    if (this.options.display) {
      const e = this.ctx;
      (Yo(e, this), this._draw(), Ko(e));
    }
  }
  _draw() {
    const { options: e, columnSizes: n, lineWidths: r, ctx: o } = this,
      { align: a, labels: c } = e,
      d = Ke.color,
      h = Ki(e.rtl, this.left, this.width),
      m = St(c.font),
      { padding: y } = c,
      x = m.size,
      _ = x / 2;
    let k;
    (this.drawTitle(),
      (o.textAlign = h.textAlign("left")),
      (o.textBaseline = "middle"),
      (o.lineWidth = 0.5),
      (o.font = m.string));
    const { boxWidth: S, boxHeight: b, itemHeight: j } = Nf(c, x),
      T = function (U, R, F) {
        if (isNaN(S) || S <= 0 || isNaN(b) || b < 0) return;
        o.save();
        const te = ve(F.lineWidth, 1);
        if (
          ((o.fillStyle = ve(F.fillStyle, d)),
          (o.lineCap = ve(F.lineCap, "butt")),
          (o.lineDashOffset = ve(F.lineDashOffset, 0)),
          (o.lineJoin = ve(F.lineJoin, "miter")),
          (o.lineWidth = te),
          (o.strokeStyle = ve(F.strokeStyle, d)),
          o.setLineDash(ve(F.lineDash, [])),
          c.usePointStyle)
        ) {
          const le = {
              radius: (b * Math.SQRT2) / 2,
              pointStyle: F.pointStyle,
              rotation: F.rotation,
              borderWidth: te,
            },
            ie = h.xPlus(U, S / 2),
            ue = R + _;
          np(o, le, ie, ue, c.pointStyleWidth && S);
        } else {
          const le = R + Math.max((x - b) / 2, 0),
            ie = h.leftForLtr(U, S),
            ue = er(F.borderRadius);
          (o.beginPath(),
            Object.values(ue).some((_e) => _e !== 0)
              ? ac(o, { x: ie, y: le, w: S, h: b, radius: ue })
              : o.rect(ie, le, S, b),
            o.fill(),
            te !== 0 && o.stroke());
        }
        o.restore();
      },
      I = function (U, R, F) {
        Ho(o, F.text, U, R + j / 2, m, {
          strikethrough: F.hidden,
          textAlign: h.textAlign(F.textAlign),
        });
      },
      A = this.isHorizontal(),
      W = this._computeTitleHeight();
    (A
      ? (k = {
          x: Ct(a, this.left + y, this.right - r[0]),
          y: this.top + y + W,
          line: 0,
        })
      : (k = {
          x: this.left + y,
          y: Ct(a, this.top + W + y, this.bottom - n[0].height),
          line: 0,
        }),
      ap(this.ctx, e.textDirection));
    const z = j + y;
    (this.legendItems.forEach((U, R) => {
      ((o.strokeStyle = U.fontColor), (o.fillStyle = U.fontColor));
      const F = o.measureText(U.text).width,
        te = h.textAlign(U.textAlign || (U.textAlign = c.textAlign)),
        le = S + _ + F;
      let ie = k.x,
        ue = k.y;
      (h.setWidth(this.width),
        A
          ? R > 0 &&
            ie + le + y > this.right &&
            ((ue = k.y += z),
            k.line++,
            (ie = k.x = Ct(a, this.left + y, this.right - r[k.line])))
          : R > 0 &&
            ue + z > this.bottom &&
            ((ie = k.x = ie + n[k.line].width + y),
            k.line++,
            (ue = k.y =
              Ct(a, this.top + W + y, this.bottom - n[k.line].height))));
      const _e = h.x(ie);
      if (
        (T(_e, ue, U),
        (ie = Ry(te, ie + S + _, A ? ie + le : this.right, e.rtl)),
        I(h.x(ie), ue, U),
        A)
      )
        k.x += le + y;
      else if (typeof U.text != "string") {
        const we = m.lineHeight;
        k.y += Ep(U, we) + y;
      } else k.y += z;
    }),
      cp(this.ctx, e.textDirection));
  }
  drawTitle() {
    const e = this.options,
      n = e.title,
      r = St(n.font),
      o = Ut(n.padding);
    if (!n.display) return;
    const a = Ki(e.rtl, this.left, this.width),
      c = this.ctx,
      d = n.position,
      h = r.size / 2,
      m = o.top + h;
    let y,
      x = this.left,
      _ = this.width;
    if (this.isHorizontal())
      ((_ = Math.max(...this.lineWidths)),
        (y = this.top + m),
        (x = Ct(e.align, x, this.right - _)));
    else {
      const S = this.columnSizes.reduce((b, j) => Math.max(b, j.height), 0);
      y =
        m +
        Ct(
          e.align,
          this.top,
          this.bottom - S - e.labels.padding - this._computeTitleHeight(),
        );
    }
    const k = Ct(d, x, x + _);
    ((c.textAlign = a.textAlign(ep(d))),
      (c.textBaseline = "middle"),
      (c.strokeStyle = n.color),
      (c.fillStyle = n.color),
      (c.font = r.string),
      Ho(c, n.text, k, y, r));
  }
  _computeTitleHeight() {
    const e = this.options.title,
      n = St(e.font),
      r = Ut(e.padding);
    return e.display ? n.lineHeight + r.height : 0;
  }
  _getLegendItemAt(e, n) {
    let r, o, a;
    if (hi(e, this.left, this.right) && hi(n, this.top, this.bottom)) {
      for (a = this.legendHitBoxes, r = 0; r < a.length; ++r)
        if (
          ((o = a[r]),
          hi(e, o.left, o.left + o.width) && hi(n, o.top, o.top + o.height))
        )
          return this.legendItems[r];
    }
    return null;
  }
  handleEvent(e) {
    const n = this.options;
    if (!Q0(e.type, n)) return;
    const r = this._getLegendItemAt(e.x, e.y);
    if (e.type === "mousemove" || e.type === "mouseout") {
      const o = this._hoveredItem,
        a = $0(o, r);
      (o && !a && Fe(n.onLeave, [e, o, this], this),
        (this._hoveredItem = r),
        r && !a && Fe(n.onHover, [e, r, this], this));
    } else r && Fe(n.onClick, [e, r, this], this);
  }
}
function Y0(s, e, n, r, o) {
  const a = K0(r, s, e, n),
    c = X0(o, r, e.lineHeight);
  return { itemWidth: a, itemHeight: c };
}
function K0(s, e, n, r) {
  let o = s.text;
  return (
    o &&
      typeof o != "string" &&
      (o = o.reduce((a, c) => (a.length > c.length ? a : c))),
    e + n.size / 2 + r.measureText(o).width
  );
}
function X0(s, e, n) {
  let r = s;
  return (typeof e.text != "string" && (r = Ep(e, n)), r);
}
function Ep(s, e) {
  const n = s.text ? s.text.length : 0;
  return e * n;
}
function Q0(s, e) {
  return !!(
    ((s === "mousemove" || s === "mouseout") && (e.onHover || e.onLeave)) ||
    (e.onClick && (s === "click" || s === "mouseup"))
  );
}
var Pp = {
  id: "legend",
  _element: Cf,
  start(s, e, n) {
    const r = (s.legend = new Cf({ ctx: s.ctx, options: n, chart: s }));
    (Wn.configure(s, r, n), Wn.addBox(s, r));
  },
  stop(s) {
    (Wn.removeBox(s, s.legend), delete s.legend);
  },
  beforeUpdate(s, e, n) {
    const r = s.legend;
    (Wn.configure(s, r, n), (r.options = n));
  },
  afterUpdate(s) {
    const e = s.legend;
    (e.buildLabels(), e.adjustHitBoxes());
  },
  afterEvent(s, e) {
    e.replay || s.legend.handleEvent(e.event);
  },
  defaults: {
    display: !0,
    position: "top",
    align: "center",
    fullSize: !0,
    reverse: !1,
    weight: 1e3,
    onClick(s, e, n) {
      const r = e.datasetIndex,
        o = n.chart;
      o.isDatasetVisible(r)
        ? (o.hide(r), (e.hidden = !0))
        : (o.show(r), (e.hidden = !1));
    },
    onHover: null,
    onLeave: null,
    labels: {
      color: (s) => s.chart.options.color,
      boxWidth: 40,
      padding: 10,
      generateLabels(s) {
        const e = s.data.datasets,
          {
            labels: {
              usePointStyle: n,
              pointStyle: r,
              textAlign: o,
              color: a,
              useBorderRadius: c,
              borderRadius: d,
            },
          } = s.legend.options;
        return s._getSortedDatasetMetas().map((h) => {
          const m = h.controller.getStyle(n ? 0 : void 0),
            y = Ut(m.borderWidth);
          return {
            text: e[h.index].label,
            fillStyle: m.backgroundColor,
            fontColor: a,
            hidden: !h.visible,
            lineCap: m.borderCapStyle,
            lineDash: m.borderDash,
            lineDashOffset: m.borderDashOffset,
            lineJoin: m.borderJoinStyle,
            lineWidth: (y.width + y.height) / 4,
            strokeStyle: m.borderColor,
            pointStyle: r || m.pointStyle,
            rotation: m.rotation,
            textAlign: o || m.textAlign,
            borderRadius: c && (d || m.borderRadius),
            datasetIndex: h.index,
          };
        }, this);
      },
    },
    title: {
      color: (s) => s.chart.options.color,
      display: !1,
      position: "center",
      text: "",
    },
  },
  descriptors: {
    _scriptable: (s) => !s.startsWith("on"),
    labels: {
      _scriptable: (s) => !["generateLabels", "filter", "sort"].includes(s),
    },
  },
};
const Qs = {
  average(s) {
    if (!s.length) return !1;
    let e,
      n,
      r = new Set(),
      o = 0,
      a = 0;
    for (e = 0, n = s.length; e < n; ++e) {
      const d = s[e].element;
      if (d && d.hasValue()) {
        const h = d.tooltipPosition();
        (r.add(h.x), (o += h.y), ++a);
      }
    }
    return a === 0 || r.size === 0
      ? !1
      : { x: [...r].reduce((d, h) => d + h) / r.size, y: o / a };
  },
  nearest(s, e) {
    if (!s.length) return !1;
    let n = e.x,
      r = e.y,
      o = Number.POSITIVE_INFINITY,
      a,
      c,
      d;
    for (a = 0, c = s.length; a < c; ++a) {
      const h = s[a].element;
      if (h && h.hasValue()) {
        const m = h.getCenterPoint(),
          y = rc(e, m);
        y < o && ((o = y), (d = h));
      }
    }
    if (d) {
      const h = d.tooltipPosition();
      ((n = h.x), (r = h.y));
    }
    return { x: n, y: r };
  },
};
function Zt(s, e) {
  return (e && (nt(e) ? Array.prototype.push.apply(s, e) : s.push(e)), s);
}
function pn(s) {
  return (typeof s == "string" || s instanceof String) &&
    s.indexOf(`
`) > -1
    ? s.split(`
`)
    : s;
}
function G0(s, e) {
  const { element: n, datasetIndex: r, index: o } = e,
    a = s.getDatasetMeta(r).controller,
    { label: c, value: d } = a.getLabelAndValue(o);
  return {
    chart: s,
    label: c,
    parsed: a.getParsed(o),
    raw: s.data.datasets[r].data[o],
    formattedValue: d,
    dataset: a.getDataset(),
    dataIndex: o,
    datasetIndex: r,
    element: n,
  };
}
function Mf(s, e) {
  const n = s.chart.ctx,
    { body: r, footer: o, title: a } = s,
    { boxWidth: c, boxHeight: d } = e,
    h = St(e.bodyFont),
    m = St(e.titleFont),
    y = St(e.footerFont),
    x = a.length,
    _ = o.length,
    k = r.length,
    S = Ut(e.padding);
  let b = S.height,
    j = 0,
    T = r.reduce(
      (W, z) => W + z.before.length + z.lines.length + z.after.length,
      0,
    );
  if (
    ((T += s.beforeBody.length + s.afterBody.length),
    x &&
      (b += x * m.lineHeight + (x - 1) * e.titleSpacing + e.titleMarginBottom),
    T)
  ) {
    const W = e.displayColors ? Math.max(d, h.lineHeight) : h.lineHeight;
    b += k * W + (T - k) * h.lineHeight + (T - 1) * e.bodySpacing;
  }
  _ && (b += e.footerMarginTop + _ * y.lineHeight + (_ - 1) * e.footerSpacing);
  let I = 0;
  const A = function (W) {
    j = Math.max(j, n.measureText(W).width + I);
  };
  return (
    n.save(),
    (n.font = m.string),
    Oe(s.title, A),
    (n.font = h.string),
    Oe(s.beforeBody.concat(s.afterBody), A),
    (I = e.displayColors ? c + 2 + e.boxPadding : 0),
    Oe(r, (W) => {
      (Oe(W.before, A), Oe(W.lines, A), Oe(W.after, A));
    }),
    (I = 0),
    (n.font = y.string),
    Oe(s.footer, A),
    n.restore(),
    (j += S.width),
    { width: j, height: b }
  );
}
function q0(s, e) {
  const { y: n, height: r } = e;
  return n < r / 2 ? "top" : n > s.height - r / 2 ? "bottom" : "center";
}
function J0(s, e, n, r) {
  const { x: o, width: a } = r,
    c = n.caretSize + n.caretPadding;
  if ((s === "left" && o + a + c > e.width) || (s === "right" && o - a - c < 0))
    return !0;
}
function Z0(s, e, n, r) {
  const { x: o, width: a } = n,
    {
      width: c,
      chartArea: { left: d, right: h },
    } = s;
  let m = "center";
  return (
    r === "center"
      ? (m = o <= (d + h) / 2 ? "left" : "right")
      : o <= a / 2
        ? (m = "left")
        : o >= c - a / 2 && (m = "right"),
    J0(m, s, e, n) && (m = "center"),
    m
  );
}
function Ef(s, e, n) {
  const r = n.yAlign || e.yAlign || q0(s, n);
  return { xAlign: n.xAlign || e.xAlign || Z0(s, e, n, r), yAlign: r };
}
function e_(s, e) {
  let { x: n, width: r } = s;
  return (e === "right" ? (n -= r) : e === "center" && (n -= r / 2), n);
}
function t_(s, e, n) {
  let { y: r, height: o } = s;
  return (
    e === "top" ? (r += n) : e === "bottom" ? (r -= o + n) : (r -= o / 2),
    r
  );
}
function Pf(s, e, n, r) {
  const { caretSize: o, caretPadding: a, cornerRadius: c } = s,
    { xAlign: d, yAlign: h } = n,
    m = o + a,
    { topLeft: y, topRight: x, bottomLeft: _, bottomRight: k } = er(c);
  let S = e_(e, d);
  const b = t_(e, h, m);
  return (
    h === "center"
      ? d === "left"
        ? (S += m)
        : d === "right" && (S -= m)
      : d === "left"
        ? (S -= Math.max(y, _) + o)
        : d === "right" && (S += Math.max(x, k) + o),
    { x: ft(S, 0, r.width - e.width), y: ft(b, 0, r.height - e.height) }
  );
}
function To(s, e, n) {
  const r = Ut(n.padding);
  return e === "center"
    ? s.x + s.width / 2
    : e === "right"
      ? s.x + s.width - r.right
      : s.x + r.left;
}
function Tf(s) {
  return Zt([], pn(s));
}
function n_(s, e, n) {
  return gi(s, { tooltip: e, tooltipItems: n, type: "tooltip" });
}
function Of(s, e) {
  const n = e && e.dataset && e.dataset.tooltip && e.dataset.tooltip.callbacks;
  return n ? s.override(n) : s;
}
const Tp = {
  beforeTitle: hn,
  title(s) {
    if (s.length > 0) {
      const e = s[0],
        n = e.chart.data.labels,
        r = n ? n.length : 0;
      if (this && this.options && this.options.mode === "dataset")
        return e.dataset.label || "";
      if (e.label) return e.label;
      if (r > 0 && e.dataIndex < r) return n[e.dataIndex];
    }
    return "";
  },
  afterTitle: hn,
  beforeBody: hn,
  beforeLabel: hn,
  label(s) {
    if (this && this.options && this.options.mode === "dataset")
      return s.label + ": " + s.formattedValue || s.formattedValue;
    let e = s.dataset.label || "";
    e && (e += ": ");
    const n = s.formattedValue;
    return (Ie(n) || (e += n), e);
  },
  labelColor(s) {
    const n = s.chart
      .getDatasetMeta(s.datasetIndex)
      .controller.getStyle(s.dataIndex);
    return {
      borderColor: n.borderColor,
      backgroundColor: n.backgroundColor,
      borderWidth: n.borderWidth,
      borderDash: n.borderDash,
      borderDashOffset: n.borderDashOffset,
      borderRadius: 0,
    };
  },
  labelTextColor() {
    return this.options.bodyColor;
  },
  labelPointStyle(s) {
    const n = s.chart
      .getDatasetMeta(s.datasetIndex)
      .controller.getStyle(s.dataIndex);
    return { pointStyle: n.pointStyle, rotation: n.rotation };
  },
  afterLabel: hn,
  afterBody: hn,
  beforeFooter: hn,
  footer: hn,
  afterFooter: hn,
};
function _t(s, e, n, r) {
  const o = s[e].call(n, r);
  return typeof o > "u" ? Tp[e].call(n, r) : o;
}
class fc extends vn {
  constructor(e) {
    (super(),
      (this.opacity = 0),
      (this._active = []),
      (this._eventPosition = void 0),
      (this._size = void 0),
      (this._cachedAnimations = void 0),
      (this._tooltipItems = []),
      (this.$animations = void 0),
      (this.$context = void 0),
      (this.chart = e.chart),
      (this.options = e.options),
      (this.dataPoints = void 0),
      (this.title = void 0),
      (this.beforeBody = void 0),
      (this.body = void 0),
      (this.afterBody = void 0),
      (this.footer = void 0),
      (this.xAlign = void 0),
      (this.yAlign = void 0),
      (this.x = void 0),
      (this.y = void 0),
      (this.height = void 0),
      (this.width = void 0),
      (this.caretX = void 0),
      (this.caretY = void 0),
      (this.labelColors = void 0),
      (this.labelPointStyles = void 0),
      (this.labelTextColors = void 0));
  }
  initialize(e) {
    ((this.options = e),
      (this._cachedAnimations = void 0),
      (this.$context = void 0));
  }
  _resolveAnimations() {
    const e = this._cachedAnimations;
    if (e) return e;
    const n = this.chart,
      r = this.options.setContext(this.getContext()),
      o = r.enabled && n.options.animation && r.animations,
      a = new pp(this.chart, o);
    return (o._cacheable && (this._cachedAnimations = Object.freeze(a)), a);
  }
  getContext() {
    return (
      this.$context ||
      (this.$context = n_(this.chart.getContext(), this, this._tooltipItems))
    );
  }
  getTitle(e, n) {
    const { callbacks: r } = n,
      o = _t(r, "beforeTitle", this, e),
      a = _t(r, "title", this, e),
      c = _t(r, "afterTitle", this, e);
    let d = [];
    return ((d = Zt(d, pn(o))), (d = Zt(d, pn(a))), (d = Zt(d, pn(c))), d);
  }
  getBeforeBody(e, n) {
    return Tf(_t(n.callbacks, "beforeBody", this, e));
  }
  getBody(e, n) {
    const { callbacks: r } = n,
      o = [];
    return (
      Oe(e, (a) => {
        const c = { before: [], lines: [], after: [] },
          d = Of(r, a);
        (Zt(c.before, pn(_t(d, "beforeLabel", this, a))),
          Zt(c.lines, _t(d, "label", this, a)),
          Zt(c.after, pn(_t(d, "afterLabel", this, a))),
          o.push(c));
      }),
      o
    );
  }
  getAfterBody(e, n) {
    return Tf(_t(n.callbacks, "afterBody", this, e));
  }
  getFooter(e, n) {
    const { callbacks: r } = n,
      o = _t(r, "beforeFooter", this, e),
      a = _t(r, "footer", this, e),
      c = _t(r, "afterFooter", this, e);
    let d = [];
    return ((d = Zt(d, pn(o))), (d = Zt(d, pn(a))), (d = Zt(d, pn(c))), d);
  }
  _createItems(e) {
    const n = this._active,
      r = this.chart.data,
      o = [],
      a = [],
      c = [];
    let d = [],
      h,
      m;
    for (h = 0, m = n.length; h < m; ++h) d.push(G0(this.chart, n[h]));
    return (
      e.filter && (d = d.filter((y, x, _) => e.filter(y, x, _, r))),
      e.itemSort && (d = d.sort((y, x) => e.itemSort(y, x, r))),
      Oe(d, (y) => {
        const x = Of(e.callbacks, y);
        (o.push(_t(x, "labelColor", this, y)),
          a.push(_t(x, "labelPointStyle", this, y)),
          c.push(_t(x, "labelTextColor", this, y)));
      }),
      (this.labelColors = o),
      (this.labelPointStyles = a),
      (this.labelTextColors = c),
      (this.dataPoints = d),
      d
    );
  }
  update(e, n) {
    const r = this.options.setContext(this.getContext()),
      o = this._active;
    let a,
      c = [];
    if (!o.length) this.opacity !== 0 && (a = { opacity: 0 });
    else {
      const d = Qs[r.position].call(this, o, this._eventPosition);
      ((c = this._createItems(r)),
        (this.title = this.getTitle(c, r)),
        (this.beforeBody = this.getBeforeBody(c, r)),
        (this.body = this.getBody(c, r)),
        (this.afterBody = this.getAfterBody(c, r)),
        (this.footer = this.getFooter(c, r)));
      const h = (this._size = Mf(this, r)),
        m = Object.assign({}, d, h),
        y = Ef(this.chart, r, m),
        x = Pf(r, m, y, this.chart);
      ((this.xAlign = y.xAlign),
        (this.yAlign = y.yAlign),
        (a = {
          opacity: 1,
          x: x.x,
          y: x.y,
          width: h.width,
          height: h.height,
          caretX: d.x,
          caretY: d.y,
        }));
    }
    ((this._tooltipItems = c),
      (this.$context = void 0),
      a && this._resolveAnimations().update(this, a),
      e &&
        r.external &&
        r.external.call(this, { chart: this.chart, tooltip: this, replay: n }));
  }
  drawCaret(e, n, r, o) {
    const a = this.getCaretPosition(e, r, o);
    (n.lineTo(a.x1, a.y1), n.lineTo(a.x2, a.y2), n.lineTo(a.x3, a.y3));
  }
  getCaretPosition(e, n, r) {
    const { xAlign: o, yAlign: a } = this,
      { caretSize: c, cornerRadius: d } = r,
      { topLeft: h, topRight: m, bottomLeft: y, bottomRight: x } = er(d),
      { x: _, y: k } = e,
      { width: S, height: b } = n;
    let j, T, I, A, W, z;
    return (
      a === "center"
        ? ((W = k + b / 2),
          o === "left"
            ? ((j = _), (T = j - c), (A = W + c), (z = W - c))
            : ((j = _ + S), (T = j + c), (A = W - c), (z = W + c)),
          (I = j))
        : (o === "left"
            ? (T = _ + Math.max(h, y) + c)
            : o === "right"
              ? (T = _ + S - Math.max(m, x) - c)
              : (T = this.caretX),
          a === "top"
            ? ((A = k), (W = A - c), (j = T - c), (I = T + c))
            : ((A = k + b), (W = A + c), (j = T + c), (I = T - c)),
          (z = A)),
      { x1: j, x2: T, x3: I, y1: A, y2: W, y3: z }
    );
  }
  drawTitle(e, n, r) {
    const o = this.title,
      a = o.length;
    let c, d, h;
    if (a) {
      const m = Ki(r.rtl, this.x, this.width);
      for (
        e.x = To(this, r.titleAlign, r),
          n.textAlign = m.textAlign(r.titleAlign),
          n.textBaseline = "middle",
          c = St(r.titleFont),
          d = r.titleSpacing,
          n.fillStyle = r.titleColor,
          n.font = c.string,
          h = 0;
        h < a;
        ++h
      )
        (n.fillText(o[h], m.x(e.x), e.y + c.lineHeight / 2),
          (e.y += c.lineHeight + d),
          h + 1 === a && (e.y += r.titleMarginBottom - d));
    }
  }
  _drawColorBox(e, n, r, o, a) {
    const c = this.labelColors[r],
      d = this.labelPointStyles[r],
      { boxHeight: h, boxWidth: m } = a,
      y = St(a.bodyFont),
      x = To(this, "left", a),
      _ = o.x(x),
      k = h < y.lineHeight ? (y.lineHeight - h) / 2 : 0,
      S = n.y + k;
    if (a.usePointStyle) {
      const b = {
          radius: Math.min(m, h) / 2,
          pointStyle: d.pointStyle,
          rotation: d.rotation,
          borderWidth: 1,
        },
        j = o.leftForLtr(_, m) + m / 2,
        T = S + h / 2;
      ((e.strokeStyle = a.multiKeyBackground),
        (e.fillStyle = a.multiKeyBackground),
        lc(e, b, j, T),
        (e.strokeStyle = c.borderColor),
        (e.fillStyle = c.backgroundColor),
        lc(e, b, j, T));
    } else {
      ((e.lineWidth = Se(c.borderWidth)
        ? Math.max(...Object.values(c.borderWidth))
        : c.borderWidth || 1),
        (e.strokeStyle = c.borderColor),
        e.setLineDash(c.borderDash || []),
        (e.lineDashOffset = c.borderDashOffset || 0));
      const b = o.leftForLtr(_, m),
        j = o.leftForLtr(o.xPlus(_, 1), m - 2),
        T = er(c.borderRadius);
      Object.values(T).some((I) => I !== 0)
        ? (e.beginPath(),
          (e.fillStyle = a.multiKeyBackground),
          ac(e, { x: b, y: S, w: m, h, radius: T }),
          e.fill(),
          e.stroke(),
          (e.fillStyle = c.backgroundColor),
          e.beginPath(),
          ac(e, { x: j, y: S + 1, w: m - 2, h: h - 2, radius: T }),
          e.fill())
        : ((e.fillStyle = a.multiKeyBackground),
          e.fillRect(b, S, m, h),
          e.strokeRect(b, S, m, h),
          (e.fillStyle = c.backgroundColor),
          e.fillRect(j, S + 1, m - 2, h - 2));
    }
    e.fillStyle = this.labelTextColors[r];
  }
  drawBody(e, n, r) {
    const { body: o } = this,
      {
        bodySpacing: a,
        bodyAlign: c,
        displayColors: d,
        boxHeight: h,
        boxWidth: m,
        boxPadding: y,
      } = r,
      x = St(r.bodyFont);
    let _ = x.lineHeight,
      k = 0;
    const S = Ki(r.rtl, this.x, this.width),
      b = function (F) {
        (n.fillText(F, S.x(e.x + k), e.y + _ / 2), (e.y += _ + a));
      },
      j = S.textAlign(c);
    let T, I, A, W, z, U, R;
    for (
      n.textAlign = c,
        n.textBaseline = "middle",
        n.font = x.string,
        e.x = To(this, j, r),
        n.fillStyle = r.bodyColor,
        Oe(this.beforeBody, b),
        k = d && j !== "right" ? (c === "center" ? m / 2 + y : m + 2 + y) : 0,
        W = 0,
        U = o.length;
      W < U;
      ++W
    ) {
      for (
        T = o[W],
          I = this.labelTextColors[W],
          n.fillStyle = I,
          Oe(T.before, b),
          A = T.lines,
          d &&
            A.length &&
            (this._drawColorBox(n, e, W, S, r),
            (_ = Math.max(x.lineHeight, h))),
          z = 0,
          R = A.length;
        z < R;
        ++z
      )
        (b(A[z]), (_ = x.lineHeight));
      Oe(T.after, b);
    }
    ((k = 0), (_ = x.lineHeight), Oe(this.afterBody, b), (e.y -= a));
  }
  drawFooter(e, n, r) {
    const o = this.footer,
      a = o.length;
    let c, d;
    if (a) {
      const h = Ki(r.rtl, this.x, this.width);
      for (
        e.x = To(this, r.footerAlign, r),
          e.y += r.footerMarginTop,
          n.textAlign = h.textAlign(r.footerAlign),
          n.textBaseline = "middle",
          c = St(r.footerFont),
          n.fillStyle = r.footerColor,
          n.font = c.string,
          d = 0;
        d < a;
        ++d
      )
        (n.fillText(o[d], h.x(e.x), e.y + c.lineHeight / 2),
          (e.y += c.lineHeight + r.footerSpacing));
    }
  }
  drawBackground(e, n, r, o) {
    const { xAlign: a, yAlign: c } = this,
      { x: d, y: h } = e,
      { width: m, height: y } = r,
      {
        topLeft: x,
        topRight: _,
        bottomLeft: k,
        bottomRight: S,
      } = er(o.cornerRadius);
    ((n.fillStyle = o.backgroundColor),
      (n.strokeStyle = o.borderColor),
      (n.lineWidth = o.borderWidth),
      n.beginPath(),
      n.moveTo(d + x, h),
      c === "top" && this.drawCaret(e, n, r, o),
      n.lineTo(d + m - _, h),
      n.quadraticCurveTo(d + m, h, d + m, h + _),
      c === "center" && a === "right" && this.drawCaret(e, n, r, o),
      n.lineTo(d + m, h + y - S),
      n.quadraticCurveTo(d + m, h + y, d + m - S, h + y),
      c === "bottom" && this.drawCaret(e, n, r, o),
      n.lineTo(d + k, h + y),
      n.quadraticCurveTo(d, h + y, d, h + y - k),
      c === "center" && a === "left" && this.drawCaret(e, n, r, o),
      n.lineTo(d, h + x),
      n.quadraticCurveTo(d, h, d + x, h),
      n.closePath(),
      n.fill(),
      o.borderWidth > 0 && n.stroke());
  }
  _updateAnimationTarget(e) {
    const n = this.chart,
      r = this.$animations,
      o = r && r.x,
      a = r && r.y;
    if (o || a) {
      const c = Qs[e.position].call(this, this._active, this._eventPosition);
      if (!c) return;
      const d = (this._size = Mf(this, e)),
        h = Object.assign({}, c, this._size),
        m = Ef(n, e, h),
        y = Pf(e, h, m, n);
      (o._to !== y.x || a._to !== y.y) &&
        ((this.xAlign = m.xAlign),
        (this.yAlign = m.yAlign),
        (this.width = d.width),
        (this.height = d.height),
        (this.caretX = c.x),
        (this.caretY = c.y),
        this._resolveAnimations().update(this, y));
    }
  }
  _willRender() {
    return !!this.opacity;
  }
  draw(e) {
    const n = this.options.setContext(this.getContext());
    let r = this.opacity;
    if (!r) return;
    this._updateAnimationTarget(n);
    const o = { width: this.width, height: this.height },
      a = { x: this.x, y: this.y };
    r = Math.abs(r) < 0.001 ? 0 : r;
    const c = Ut(n.padding),
      d =
        this.title.length ||
        this.beforeBody.length ||
        this.body.length ||
        this.afterBody.length ||
        this.footer.length;
    n.enabled &&
      d &&
      (e.save(),
      (e.globalAlpha = r),
      this.drawBackground(a, e, o, n),
      ap(e, n.textDirection),
      (a.y += c.top),
      this.drawTitle(a, e, n),
      this.drawBody(a, e, n),
      this.drawFooter(a, e, n),
      cp(e, n.textDirection),
      e.restore());
  }
  getActiveElements() {
    return this._active || [];
  }
  setActiveElements(e, n) {
    const r = this._active,
      o = e.map(({ datasetIndex: d, index: h }) => {
        const m = this.chart.getDatasetMeta(d);
        if (!m) throw new Error("Cannot find a dataset at index " + d);
        return { datasetIndex: d, element: m.data[h], index: h };
      }),
      a = !Ao(r, o),
      c = this._positionChanged(o, n);
    (a || c) &&
      ((this._active = o),
      (this._eventPosition = n),
      (this._ignoreReplayEvents = !0),
      this.update(!0));
  }
  handleEvent(e, n, r = !0) {
    if (n && this._ignoreReplayEvents) return !1;
    this._ignoreReplayEvents = !1;
    const o = this.options,
      a = this._active || [],
      c = this._getActiveElements(e, a, n, r),
      d = this._positionChanged(c, e),
      h = n || !Ao(c, a) || d;
    return (
      h &&
        ((this._active = c),
        (o.enabled || o.external) &&
          ((this._eventPosition = { x: e.x, y: e.y }), this.update(!0, n))),
      h
    );
  }
  _getActiveElements(e, n, r, o) {
    const a = this.options;
    if (e.type === "mouseout") return [];
    if (!o)
      return n.filter(
        (d) =>
          this.chart.data.datasets[d.datasetIndex] &&
          this.chart
            .getDatasetMeta(d.datasetIndex)
            .controller.getParsed(d.index) !== void 0,
      );
    const c = this.chart.getElementsAtEventForMode(e, a.mode, a, r);
    return (a.reverse && c.reverse(), c);
  }
  _positionChanged(e, n) {
    const { caretX: r, caretY: o, options: a } = this,
      c = Qs[a.position].call(this, e, n);
    return c !== !1 && (r !== c.x || o !== c.y);
  }
}
oe(fc, "positioners", Qs);
var Op = {
  id: "tooltip",
  _element: fc,
  positioners: Qs,
  afterInit(s, e, n) {
    n && (s.tooltip = new fc({ chart: s, options: n }));
  },
  beforeUpdate(s, e, n) {
    s.tooltip && s.tooltip.initialize(n);
  },
  reset(s, e, n) {
    s.tooltip && s.tooltip.initialize(n);
  },
  afterDraw(s) {
    const e = s.tooltip;
    if (e && e._willRender()) {
      const n = { tooltip: e };
      if (s.notifyPlugins("beforeTooltipDraw", { ...n, cancelable: !0 }) === !1)
        return;
      (e.draw(s.ctx), s.notifyPlugins("afterTooltipDraw", n));
    }
  },
  afterEvent(s, e) {
    if (s.tooltip) {
      const n = e.replay;
      s.tooltip.handleEvent(e.event, n, e.inChartArea) && (e.changed = !0);
    }
  },
  defaults: {
    enabled: !0,
    external: null,
    position: "average",
    backgroundColor: "rgba(0,0,0,0.8)",
    titleColor: "#fff",
    titleFont: { weight: "bold" },
    titleSpacing: 2,
    titleMarginBottom: 6,
    titleAlign: "left",
    bodyColor: "#fff",
    bodySpacing: 2,
    bodyFont: {},
    bodyAlign: "left",
    footerColor: "#fff",
    footerSpacing: 2,
    footerMarginTop: 6,
    footerFont: { weight: "bold" },
    footerAlign: "left",
    padding: 6,
    caretPadding: 2,
    caretSize: 5,
    cornerRadius: 6,
    boxHeight: (s, e) => e.bodyFont.size,
    boxWidth: (s, e) => e.bodyFont.size,
    multiKeyBackground: "#fff",
    displayColors: !0,
    boxPadding: 0,
    borderColor: "rgba(0,0,0,0)",
    borderWidth: 0,
    animation: { duration: 400, easing: "easeOutQuart" },
    animations: {
      numbers: {
        type: "number",
        properties: ["x", "y", "width", "height", "caretX", "caretY"],
      },
      opacity: { easing: "linear", duration: 200 },
    },
    callbacks: Tp,
  },
  defaultRoutes: { bodyFont: "font", footerFont: "font", titleFont: "font" },
  descriptors: {
    _scriptable: (s) => s !== "filter" && s !== "itemSort" && s !== "external",
    _indexable: !1,
    callbacks: { _scriptable: !1, _indexable: !1 },
    animation: { _fallback: !1 },
    animations: { _fallback: "animation" },
  },
  additionalOptionScopes: ["interaction"],
};
const i_ = (s, e, n, r) => (
  typeof e == "string"
    ? ((n = s.push(e) - 1), r.unshift({ index: n, label: e }))
    : isNaN(e) && (n = null),
  n
);
function s_(s, e, n, r) {
  const o = s.indexOf(e);
  if (o === -1) return i_(s, e, n, r);
  const a = s.lastIndexOf(e);
  return o !== a ? n : o;
}
const r_ = (s, e) => (s === null ? null : ft(Math.round(s), 0, e));
function Df(s) {
  const e = this.getLabels();
  return s >= 0 && s < e.length ? e[s] : s;
}
class pc extends Ji {
  constructor(e) {
    (super(e),
      (this._startValue = void 0),
      (this._valueRange = 0),
      (this._addedLabels = []));
  }
  init(e) {
    const n = this._addedLabels;
    if (n.length) {
      const r = this.getLabels();
      for (const { index: o, label: a } of n) r[o] === a && r.splice(o, 1);
      this._addedLabels = [];
    }
    super.init(e);
  }
  parse(e, n) {
    if (Ie(e)) return null;
    const r = this.getLabels();
    return (
      (n =
        isFinite(n) && r[n] === e ? n : s_(r, e, ve(n, e), this._addedLabels)),
      r_(n, r.length - 1)
    );
  }
  determineDataLimits() {
    const { minDefined: e, maxDefined: n } = this.getUserBounds();
    let { min: r, max: o } = this.getMinMax(!0);
    (this.options.bounds === "ticks" &&
      (e || (r = 0), n || (o = this.getLabels().length - 1)),
      (this.min = r),
      (this.max = o));
  }
  buildTicks() {
    const e = this.min,
      n = this.max,
      r = this.options.offset,
      o = [];
    let a = this.getLabels();
    ((a = e === 0 && n === a.length - 1 ? a : a.slice(e, n + 1)),
      (this._valueRange = Math.max(a.length - (r ? 0 : 1), 1)),
      (this._startValue = this.min - (r ? 0.5 : 0)));
    for (let c = e; c <= n; c++) o.push({ value: c });
    return o;
  }
  getLabelForValue(e) {
    return Df.call(this, e);
  }
  configure() {
    (super.configure(),
      this.isHorizontal() || (this._reversePixels = !this._reversePixels));
  }
  getPixelForValue(e) {
    return (
      typeof e != "number" && (e = this.parse(e)),
      e === null
        ? NaN
        : this.getPixelForDecimal((e - this._startValue) / this._valueRange)
    );
  }
  getPixelForTick(e) {
    const n = this.ticks;
    return e < 0 || e > n.length - 1 ? null : this.getPixelForValue(n[e].value);
  }
  getValueForPixel(e) {
    return Math.round(
      this._startValue + this.getDecimalForPixel(e) * this._valueRange,
    );
  }
  getBasePixel() {
    return this.bottom;
  }
}
(oe(pc, "id", "category"), oe(pc, "defaults", { ticks: { callback: Df } }));
function o_(s, e) {
  const n = [],
    {
      bounds: o,
      step: a,
      min: c,
      max: d,
      precision: h,
      count: m,
      maxTicks: y,
      maxDigits: x,
      includeBounds: _,
    } = s,
    k = a || 1,
    S = y - 1,
    { min: b, max: j } = e,
    T = !Ie(c),
    I = !Ie(d),
    A = !Ie(m),
    W = (j - b) / (x + 1);
  let z = Oh((j - b) / S / k) * k,
    U,
    R,
    F,
    te;
  if (z < 1e-14 && !T && !I) return [{ value: b }, { value: j }];
  ((te = Math.ceil(j / z) - Math.floor(b / z)),
    te > S && (z = Oh((te * z) / S / k) * k),
    Ie(h) || ((U = Math.pow(10, h)), (z = Math.ceil(z * U) / U)),
    o === "ticks"
      ? ((R = Math.floor(b / z) * z), (F = Math.ceil(j / z) * z))
      : ((R = b), (F = j)),
    T && I && a && by((d - c) / a, z / 1e3)
      ? ((te = Math.round(Math.min((d - c) / z, y))),
        (z = (d - c) / te),
        (R = c),
        (F = d))
      : A
        ? ((R = T ? c : R), (F = I ? d : F), (te = m - 1), (z = (F - R) / te))
        : ((te = (F - R) / z),
          qs(te, Math.round(te), z / 1e3)
            ? (te = Math.round(te))
            : (te = Math.ceil(te))));
  const le = Math.max(Dh(z), Dh(R));
  ((U = Math.pow(10, Ie(h) ? le : h)),
    (R = Math.round(R * U) / U),
    (F = Math.round(F * U) / U));
  let ie = 0;
  for (
    T &&
    (_ && R !== c
      ? (n.push({ value: c }),
        R < c && ie++,
        qs(Math.round((R + ie * z) * U) / U, c, Rf(c, W, s)) && ie++)
      : R < c && ie++);
    ie < te;
    ++ie
  ) {
    const ue = Math.round((R + ie * z) * U) / U;
    if (I && ue > d) break;
    n.push({ value: ue });
  }
  return (
    I && _ && F !== d
      ? n.length && qs(n[n.length - 1].value, d, Rf(d, W, s))
        ? (n[n.length - 1].value = d)
        : n.push({ value: d })
      : (!I || F === d) && n.push({ value: F }),
    n
  );
}
function Rf(s, e, { horizontal: n, minRotation: r }) {
  const o = yn(r),
    a = (n ? Math.sin(o) : Math.cos(o)) || 0.001,
    c = 0.75 * e * ("" + s).length;
  return Math.min(e / a, c);
}
class l_ extends Ji {
  constructor(e) {
    (super(e),
      (this.start = void 0),
      (this.end = void 0),
      (this._startValue = void 0),
      (this._endValue = void 0),
      (this._valueRange = 0));
  }
  parse(e, n) {
    return Ie(e) ||
      ((typeof e == "number" || e instanceof Number) && !isFinite(+e))
      ? null
      : +e;
  }
  handleTickRangeOptions() {
    const { beginAtZero: e } = this.options,
      { minDefined: n, maxDefined: r } = this.getUserBounds();
    let { min: o, max: a } = this;
    const c = (h) => (o = n ? o : h),
      d = (h) => (a = r ? a : h);
    if (e) {
      const h = Qi(o),
        m = Qi(a);
      h < 0 && m < 0 ? d(0) : h > 0 && m > 0 && c(0);
    }
    if (o === a) {
      let h = a === 0 ? 1 : Math.abs(a * 0.05);
      (d(a + h), e || c(o - h));
    }
    ((this.min = o), (this.max = a));
  }
  getTickLimit() {
    const e = this.options.ticks;
    let { maxTicksLimit: n, stepSize: r } = e,
      o;
    return (
      r
        ? ((o = Math.ceil(this.max / r) - Math.floor(this.min / r) + 1),
          o > 1e3 &&
            (console.warn(
              `scales.${this.id}.ticks.stepSize: ${r} would result generating up to ${o} ticks. Limiting to 1000.`,
            ),
            (o = 1e3)))
        : ((o = this.computeTickLimit()), (n = n || 11)),
      n && (o = Math.min(n, o)),
      o
    );
  }
  computeTickLimit() {
    return Number.POSITIVE_INFINITY;
  }
  buildTicks() {
    const e = this.options,
      n = e.ticks;
    let r = this.getTickLimit();
    r = Math.max(2, r);
    const o = {
        maxTicks: r,
        bounds: e.bounds,
        min: e.min,
        max: e.max,
        precision: n.precision,
        step: n.stepSize,
        count: n.count,
        maxDigits: this._maxDigits(),
        horizontal: this.isHorizontal(),
        minRotation: n.minRotation || 0,
        includeBounds: n.includeBounds !== !1,
      },
      a = this._range || this,
      c = o_(o, a);
    return (
      e.bounds === "ticks" && jy(c, this, "value"),
      e.reverse
        ? (c.reverse(), (this.start = this.max), (this.end = this.min))
        : ((this.start = this.min), (this.end = this.max)),
      c
    );
  }
  configure() {
    const e = this.ticks;
    let n = this.min,
      r = this.max;
    if ((super.configure(), this.options.offset && e.length)) {
      const o = (r - n) / Math.max(e.length - 1, 1) / 2;
      ((n -= o), (r += o));
    }
    ((this._startValue = n), (this._endValue = r), (this._valueRange = r - n));
  }
  getLabelForValue(e) {
    return wc(e, this.chart.options.locale, this.options.ticks.format);
  }
}
class mc extends l_ {
  determineDataLimits() {
    const { min: e, max: n } = this.getMinMax(!0);
    ((this.min = ct(e) ? e : 0),
      (this.max = ct(n) ? n : 1),
      this.handleTickRangeOptions());
  }
  computeTickLimit() {
    const e = this.isHorizontal(),
      n = e ? this.width : this.height,
      r = yn(this.options.ticks.minRotation),
      o = (e ? Math.sin(r) : Math.cos(r)) || 0.001,
      a = this._resolveTickFontOptions(0);
    return Math.ceil(n / Math.min(40, a.lineHeight / o));
  }
  getPixelForValue(e) {
    return e === null
      ? NaN
      : this.getPixelForDecimal((e - this._startValue) / this._valueRange);
  }
  getValueForPixel(e) {
    return this._startValue + this.getDecimalForPixel(e) * this._valueRange;
  }
}
(oe(mc, "id", "linear"),
  oe(mc, "defaults", { ticks: { callback: tp.formatters.numeric } }));
const qo = {
    millisecond: { common: !0, size: 1, steps: 1e3 },
    second: { common: !0, size: 1e3, steps: 60 },
    minute: { common: !0, size: 6e4, steps: 60 },
    hour: { common: !0, size: 36e5, steps: 24 },
    day: { common: !0, size: 864e5, steps: 30 },
    week: { common: !1, size: 6048e5, steps: 4 },
    month: { common: !0, size: 2628e6, steps: 12 },
    quarter: { common: !1, size: 7884e6, steps: 4 },
    year: { common: !0, size: 3154e7 },
  },
  kt = Object.keys(qo);
function Lf(s, e) {
  return s - e;
}
function If(s, e) {
  if (Ie(e)) return null;
  const n = s._adapter,
    { parser: r, round: o, isoWeekday: a } = s._parseOpts;
  let c = e;
  return (
    typeof r == "function" && (c = r(c)),
    ct(c) || (c = typeof r == "string" ? n.parse(c, r) : n.parse(c)),
    c === null
      ? null
      : (o &&
          (c =
            o === "week" && (rr(a) || a === !0)
              ? n.startOf(c, "isoWeek", a)
              : n.startOf(c, o)),
        +c)
  );
}
function Af(s, e, n, r) {
  const o = kt.length;
  for (let a = kt.indexOf(s); a < o - 1; ++a) {
    const c = qo[kt[a]],
      d = c.steps ? c.steps : Number.MAX_SAFE_INTEGER;
    if (c.common && Math.ceil((n - e) / (d * c.size)) <= r) return kt[a];
  }
  return kt[o - 1];
}
function a_(s, e, n, r, o) {
  for (let a = kt.length - 1; a >= kt.indexOf(n); a--) {
    const c = kt[a];
    if (qo[c].common && s._adapter.diff(o, r, c) >= e - 1) return c;
  }
  return kt[n ? kt.indexOf(n) : 0];
}
function c_(s) {
  for (let e = kt.indexOf(s) + 1, n = kt.length; e < n; ++e)
    if (qo[kt[e]].common) return kt[e];
}
function zf(s, e, n) {
  if (!n) s[e] = !0;
  else if (n.length) {
    const { lo: r, hi: o } = kc(n, e),
      a = n[r] >= e ? n[r] : n[o];
    s[a] = !0;
  }
}
function u_(s, e, n, r) {
  const o = s._adapter,
    a = +o.startOf(e[0].value, r),
    c = e[e.length - 1].value;
  let d, h;
  for (d = a; d <= c; d = +o.add(d, 1, r))
    ((h = n[d]), h >= 0 && (e[h].major = !0));
  return e;
}
function Ff(s, e, n) {
  const r = [],
    o = {},
    a = e.length;
  let c, d;
  for (c = 0; c < a; ++c)
    ((d = e[c]), (o[d] = c), r.push({ value: d, major: !1 }));
  return a === 0 || !n ? r : u_(s, r, o, n);
}
class $o extends Ji {
  constructor(e) {
    (super(e),
      (this._cache = { data: [], labels: [], all: [] }),
      (this._unit = "day"),
      (this._majorUnit = void 0),
      (this._offsets = {}),
      (this._normalized = !1),
      (this._parseOpts = void 0));
  }
  init(e, n = {}) {
    const r = e.time || (e.time = {}),
      o = (this._adapter = new Zv._date(e.adapters.date));
    (o.init(n),
      Gs(r.displayFormats, o.formats()),
      (this._parseOpts = {
        parser: r.parser,
        round: r.round,
        isoWeekday: r.isoWeekday,
      }),
      super.init(e),
      (this._normalized = n.normalized));
  }
  parse(e, n) {
    return e === void 0 ? null : If(this, e);
  }
  beforeLayout() {
    (super.beforeLayout(), (this._cache = { data: [], labels: [], all: [] }));
  }
  determineDataLimits() {
    const e = this.options,
      n = this._adapter,
      r = e.time.unit || "day";
    let { min: o, max: a, minDefined: c, maxDefined: d } = this.getUserBounds();
    function h(m) {
      (!c && !isNaN(m.min) && (o = Math.min(o, m.min)),
        !d && !isNaN(m.max) && (a = Math.max(a, m.max)));
    }
    ((!c || !d) &&
      (h(this._getLabelBounds()),
      (e.bounds !== "ticks" || e.ticks.source !== "labels") &&
        h(this.getMinMax(!1))),
      (o = ct(o) && !isNaN(o) ? o : +n.startOf(Date.now(), r)),
      (a = ct(a) && !isNaN(a) ? a : +n.endOf(Date.now(), r) + 1),
      (this.min = Math.min(o, a - 1)),
      (this.max = Math.max(o + 1, a)));
  }
  _getLabelBounds() {
    const e = this.getLabelTimestamps();
    let n = Number.POSITIVE_INFINITY,
      r = Number.NEGATIVE_INFINITY;
    return (
      e.length && ((n = e[0]), (r = e[e.length - 1])),
      { min: n, max: r }
    );
  }
  buildTicks() {
    const e = this.options,
      n = e.time,
      r = e.ticks,
      o = r.source === "labels" ? this.getLabelTimestamps() : this._generate();
    e.bounds === "ticks" &&
      o.length &&
      ((this.min = this._userMin || o[0]),
      (this.max = this._userMax || o[o.length - 1]));
    const a = this.min,
      c = this.max,
      d = Py(o, a, c);
    return (
      (this._unit =
        n.unit ||
        (r.autoSkip
          ? Af(n.minUnit, this.min, this.max, this._getLabelCapacity(a))
          : a_(this, d.length, n.minUnit, this.min, this.max))),
      (this._majorUnit =
        !r.major.enabled || this._unit === "year" ? void 0 : c_(this._unit)),
      this.initOffsets(o),
      e.reverse && d.reverse(),
      Ff(this, d, this._majorUnit)
    );
  }
  afterAutoSkip() {
    this.options.offsetAfterAutoskip &&
      this.initOffsets(this.ticks.map((e) => +e.value));
  }
  initOffsets(e = []) {
    let n = 0,
      r = 0,
      o,
      a;
    this.options.offset &&
      e.length &&
      ((o = this.getDecimalForValue(e[0])),
      e.length === 1
        ? (n = 1 - o)
        : (n = (this.getDecimalForValue(e[1]) - o) / 2),
      (a = this.getDecimalForValue(e[e.length - 1])),
      e.length === 1
        ? (r = a)
        : (r = (a - this.getDecimalForValue(e[e.length - 2])) / 2));
    const c = e.length < 3 ? 0.5 : 0.25;
    ((n = ft(n, 0, c)),
      (r = ft(r, 0, c)),
      (this._offsets = { start: n, end: r, factor: 1 / (n + 1 + r) }));
  }
  _generate() {
    const e = this._adapter,
      n = this.min,
      r = this.max,
      o = this.options,
      a = o.time,
      c = a.unit || Af(a.minUnit, n, r, this._getLabelCapacity(n)),
      d = ve(o.ticks.stepSize, 1),
      h = c === "week" ? a.isoWeekday : !1,
      m = rr(h) || h === !0,
      y = {};
    let x = n,
      _,
      k;
    if (
      (m && (x = +e.startOf(x, "isoWeek", h)),
      (x = +e.startOf(x, m ? "day" : c)),
      e.diff(r, n, c) > 1e5 * d)
    )
      throw new Error(
        n + " and " + r + " are too far apart with stepSize of " + d + " " + c,
      );
    const S = o.ticks.source === "data" && this.getDataTimestamps();
    for (_ = x, k = 0; _ < r; _ = +e.add(_, d, c), k++) zf(y, _, S);
    return (
      (_ === r || o.bounds === "ticks" || k === 1) && zf(y, _, S),
      Object.keys(y)
        .sort(Lf)
        .map((b) => +b)
    );
  }
  getLabelForValue(e) {
    const n = this._adapter,
      r = this.options.time;
    return r.tooltipFormat
      ? n.format(e, r.tooltipFormat)
      : n.format(e, r.displayFormats.datetime);
  }
  format(e, n) {
    const o = this.options.time.displayFormats,
      a = this._unit,
      c = n || o[a];
    return this._adapter.format(e, c);
  }
  _tickFormatFunction(e, n, r, o) {
    const a = this.options,
      c = a.ticks.callback;
    if (c) return Fe(c, [e, n, r], this);
    const d = a.time.displayFormats,
      h = this._unit,
      m = this._majorUnit,
      y = h && d[h],
      x = m && d[m],
      _ = r[n],
      k = m && x && _ && _.major;
    return this._adapter.format(e, o || (k ? x : y));
  }
  generateTickLabels(e) {
    let n, r, o;
    for (n = 0, r = e.length; n < r; ++n)
      ((o = e[n]), (o.label = this._tickFormatFunction(o.value, n, e)));
  }
  getDecimalForValue(e) {
    return e === null ? NaN : (e - this.min) / (this.max - this.min);
  }
  getPixelForValue(e) {
    const n = this._offsets,
      r = this.getDecimalForValue(e);
    return this.getPixelForDecimal((n.start + r) * n.factor);
  }
  getValueForPixel(e) {
    const n = this._offsets,
      r = this.getDecimalForPixel(e) / n.factor - n.end;
    return this.min + r * (this.max - this.min);
  }
  _getLabelSize(e) {
    const n = this.options.ticks,
      r = this.ctx.measureText(e).width,
      o = yn(this.isHorizontal() ? n.maxRotation : n.minRotation),
      a = Math.cos(o),
      c = Math.sin(o),
      d = this._resolveTickFontOptions(0).size;
    return { w: r * a + d * c, h: r * c + d * a };
  }
  _getLabelCapacity(e) {
    const n = this.options.time,
      r = n.displayFormats,
      o = r[n.unit] || r.millisecond,
      a = this._tickFormatFunction(e, 0, Ff(this, [e], this._majorUnit), o),
      c = this._getLabelSize(a),
      d =
        Math.floor(this.isHorizontal() ? this.width / c.w : this.height / c.h) -
        1;
    return d > 0 ? d : 1;
  }
  getDataTimestamps() {
    let e = this._cache.data || [],
      n,
      r;
    if (e.length) return e;
    const o = this.getMatchingVisibleMetas();
    if (this._normalized && o.length)
      return (this._cache.data = o[0].controller.getAllParsedValues(this));
    for (n = 0, r = o.length; n < r; ++n)
      e = e.concat(o[n].controller.getAllParsedValues(this));
    return (this._cache.data = this.normalize(e));
  }
  getLabelTimestamps() {
    const e = this._cache.labels || [];
    let n, r;
    if (e.length) return e;
    const o = this.getLabels();
    for (n = 0, r = o.length; n < r; ++n) e.push(If(this, o[n]));
    return (this._cache.labels = this._normalized ? e : this.normalize(e));
  }
  normalize(e) {
    return Oy(e.sort(Lf));
  }
}
(oe($o, "id", "time"),
  oe($o, "defaults", {
    bounds: "data",
    adapters: {},
    time: {
      parser: !1,
      unit: !1,
      round: !1,
      isoWeekday: !1,
      minUnit: "millisecond",
      displayFormats: {},
    },
    ticks: { source: "auto", callback: !1, major: { enabled: !1 } },
  }));
function Oo(s, e, n) {
  let r = 0,
    o = s.length - 1,
    a,
    c,
    d,
    h;
  n
    ? (e >= s[r].pos && e <= s[o].pos && ({ lo: r, hi: o } = fi(s, "pos", e)),
      ({ pos: a, time: d } = s[r]),
      ({ pos: c, time: h } = s[o]))
    : (e >= s[r].time &&
        e <= s[o].time &&
        ({ lo: r, hi: o } = fi(s, "time", e)),
      ({ time: a, pos: d } = s[r]),
      ({ time: c, pos: h } = s[o]));
  const m = c - a;
  return m ? d + ((h - d) * (e - a)) / m : d;
}
class Bf extends $o {
  constructor(e) {
    (super(e),
      (this._table = []),
      (this._minPos = void 0),
      (this._tableRange = void 0));
  }
  initOffsets() {
    const e = this._getTimestampsForTable(),
      n = (this._table = this.buildLookupTable(e));
    ((this._minPos = Oo(n, this.min)),
      (this._tableRange = Oo(n, this.max) - this._minPos),
      super.initOffsets(e));
  }
  buildLookupTable(e) {
    const { min: n, max: r } = this,
      o = [],
      a = [];
    let c, d, h, m, y;
    for (c = 0, d = e.length; c < d; ++c)
      ((m = e[c]), m >= n && m <= r && o.push(m));
    if (o.length < 2)
      return [
        { time: n, pos: 0 },
        { time: r, pos: 1 },
      ];
    for (c = 0, d = o.length; c < d; ++c)
      ((y = o[c + 1]),
        (h = o[c - 1]),
        (m = o[c]),
        Math.round((y + h) / 2) !== m && a.push({ time: m, pos: c / (d - 1) }));
    return a;
  }
  _generate() {
    const e = this.min,
      n = this.max;
    let r = super.getDataTimestamps();
    return (
      (!r.includes(e) || !r.length) && r.splice(0, 0, e),
      (!r.includes(n) || r.length === 1) && r.push(n),
      r.sort((o, a) => o - a)
    );
  }
  _getTimestampsForTable() {
    let e = this._cache.all || [];
    if (e.length) return e;
    const n = this.getDataTimestamps(),
      r = this.getLabelTimestamps();
    return (
      n.length && r.length
        ? (e = this.normalize(n.concat(r)))
        : (e = n.length ? n : r),
      (e = this._cache.all = e),
      e
    );
  }
  getDecimalForValue(e) {
    return (Oo(this._table, e) - this._minPos) / this._tableRange;
  }
  getValueForPixel(e) {
    const n = this._offsets,
      r = this.getDecimalForPixel(e) / n.factor - n.end;
    return Oo(this._table, r * this._tableRange + this._minPos, !0);
  }
}
(oe(Bf, "id", "timeseries"), oe(Bf, "defaults", $o.defaults));
const Dp = "label";
function Hf(s, e) {
  typeof s == "function" ? s(e) : s && (s.current = e);
}
function d_(s, e) {
  const n = s.options;
  n && e && Object.assign(n, e);
}
function Rp(s, e) {
  s.labels = e;
}
function Lp(s, e, n = Dp) {
  const r = [];
  s.datasets = e.map((o) => {
    const a = s.datasets.find((c) => c[n] === o[n]);
    return !a || !o.data || r.includes(a)
      ? { ...o }
      : (r.push(a), Object.assign(a, o), a);
  });
}
function h_(s, e = Dp) {
  const n = { labels: [], datasets: [] };
  return (Rp(n, s.labels), Lp(n, s.datasets, e), n);
}
function f_(s, e) {
  const {
      height: n = 150,
      width: r = 300,
      redraw: o = !1,
      datasetIdKey: a,
      type: c,
      data: d,
      options: h,
      plugins: m = [],
      fallbackContent: y,
      updateMode: x,
      ..._
    } = s,
    k = q.useRef(null),
    S = q.useRef(null),
    b = () => {
      k.current &&
        ((S.current = new ur(k.current, {
          type: c,
          data: h_(d, a),
          options: h && { ...h },
          plugins: m,
        })),
        Hf(e, S.current));
    },
    j = () => {
      (Hf(e, null), S.current && (S.current.destroy(), (S.current = null)));
    };
  return (
    q.useEffect(() => {
      !o && S.current && h && d_(S.current, h);
    }, [o, h]),
    q.useEffect(() => {
      !o && S.current && Rp(S.current.config.data, d.labels);
    }, [o, d.labels]),
    q.useEffect(() => {
      !o && S.current && d.datasets && Lp(S.current.config.data, d.datasets, a);
    }, [o, d.datasets]),
    q.useEffect(() => {
      S.current && (o ? (j(), setTimeout(b)) : S.current.update(x));
    }, [o, h, d.labels, d.datasets, x]),
    q.useEffect(() => {
      S.current && (j(), setTimeout(b));
    }, [c]),
    q.useEffect(() => (b(), () => j()), []),
    p.jsx("canvas", {
      ref: k,
      role: "img",
      height: n,
      width: r,
      ..._,
      children: y,
    })
  );
}
const p_ = q.forwardRef(f_);
function Ip(s, e) {
  return (
    ur.register(e),
    q.forwardRef((n, r) => p.jsx(p_, { ...n, ref: r, type: s }))
  );
}
const m_ = Ip("line", Do),
  g_ = Ip("doughnut", Ys);
ur.register(pc, mc, Io, Vn, U0, Op, Pp);
const Me = (s, e = 2) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: e,
    maximumFractionDigits: e,
  }).format(Number(s) || 0);
function nc({ values: s = [], positive: e = !0 }) {
  if (!s.length) return null;
  const n = Math.min(...s),
    o = Math.max(...s) - n || 1,
    a = 78,
    c = 24,
    d = s
      .map((h, m) => {
        const y = (m / Math.max(1, s.length - 1)) * a,
          x = c - 3 - ((h - n) / o) * (c - 6);
        return `${y.toFixed(1)},${x.toFixed(1)}`;
      })
      .join(" ");
  return p.jsx("svg", {
    className: "sparkline",
    width: a,
    height: c,
    viewBox: `0 0 ${a} ${c}`,
    "aria-hidden": "true",
    children: p.jsx("polyline", {
      fill: "none",
      stroke: e ? "#295b4a" : "#b45b43",
      strokeWidth: "1.75",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      points: d,
    }),
  });
}
function Yi({ change: s, pct: e, prefix: n = "" }) {
  const r = Number(s) >= 0;
  return p.jsxs("span", {
    className: `delta-pill ${r ? "up" : "down"}`,
    children: [
      r ? "▲" : "▼",
      " ",
      n,
      r ? "+" : "",
      Number(s).toFixed(2),
      " (",
      r ? "+" : "",
      Number(e).toFixed(2),
      "%)",
    ],
  });
}
function y_({ text: s }) {
  const e = String(s || "").split(`
`);
  return p.jsx("div", {
    className: "chat-rich",
    children: e.map((n, r) => {
      if (!n.trim()) return p.jsx("div", { className: "chat-gap" }, r);
      const o = n.split(/(\*\*[^*]+\*\*)/g);
      return p.jsx(
        "p",
        {
          children: o.map((a, c) =>
            a.startsWith("**") && a.endsWith("**")
              ? p.jsx("strong", { children: a.slice(2, -2) }, c)
              : p.jsx(Vf.Fragment, { children: a }, c),
          ),
        },
        r,
      );
    }),
  });
}
function v_({ api: s, plan: e }) {
  var es, ts, ns;
  const [n, r] = q.useState(null),
    [o, a] = q.useState({
      summary: {
        total_invested: 0,
        current_value: 0,
        total_pnl: 0,
        total_pnl_pct: 0,
        holdings_count: 0,
      },
      holdings: [],
      orders: [],
    }),
    [c, d] = q.useState(null),
    [h, m] = q.useState(!0),
    [y, x] = q.useState("all"),
    [_, k] = q.useState(""),
    [S, b] = q.useState("all"),
    [j, T] = q.useState("picks"),
    [I, A] = q.useState(""),
    [W, z] = q.useState(""),
    [U, R] = q.useState(null),
    [F, te] = q.useState("quantity"),
    [le, ie] = q.useState("1"),
    [ue, _e] = q.useState("5000"),
    [we, pe] = q.useState("LUMP_SUM"),
    [ge, me] = q.useState(!1),
    [Y, ee] = q.useState(""),
    [K, E] = q.useState([
      {
        role: "assistant",
        text: "Hello! I am your profile-aware AI Investment Agent. Ask me for **stock**, **gold fund**, **mutual fund**, or **bonds/FD** recommendations tailored to your plan.",
        picks: [],
        prompts: [
          "Recommend stocks for my profile",
          "Best gold & gold funds right now",
          "Mutual funds for my goal",
          "Split my monthly budget",
        ],
      },
    ]),
    [L, re] = q.useState(""),
    [Q, de] = q.useState(!1),
    he = q.useRef(null);
  async function be() {
    try {
      const [C, se, Ee] = await Promise.all([
        s("/markets/snapshot"),
        s("/markets/portfolio"),
        s("/markets/recommendations"),
      ]);
      (r(C), a(se), d(Ee), z(""));
    } catch (C) {
      z(C.message);
    }
  }
  (q.useEffect(() => {
    be();
  }, [
    e == null ? void 0 : e.id,
    (es = e == null ? void 0 : e.risk) == null ? void 0 : es.score,
  ]),
    q.useEffect(() => {
      if (!h) return;
      const C = setInterval(async () => {
        try {
          const [se, Ee] = await Promise.all([
            s("/markets/snapshot"),
            s("/markets/portfolio"),
          ]);
          (r(se), a(Ee));
        } catch {}
      }, 2500);
      return () => clearInterval(C);
    }, [h]),
    q.useEffect(() => {
      var C;
      (C = he.current) == null ||
        C.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, [K]));
  const xe = q.useMemo(() => {
      const C = new Set();
      if (!c) return C;
      for (const se of c.stocks || []) C.add(se.symbol);
      for (const se of c.gold || []) C.add(se.symbol);
      for (const se of c.mutual_funds || []) C.add(se.symbol);
      return C;
    }, [c]),
    je = q.useMemo(() => {
      const C = {};
      if (!n) return C;
      for (const se of n.stocks) C[`stock:${se.symbol}`] = se;
      for (const se of n.gold) C[`gold:${se.symbol}`] = se;
      for (const se of n.mutual_funds) C[`mutual_fund:${se.symbol}`] = se;
      return C;
    }, [n]),
    Je = q.useMemo(() => {
      if (!n) return [];
      const C = _.trim().toLowerCase();
      return n.stocks.filter((se) =>
        S !== "all" && se.risk !== S
          ? !1
          : C
            ? se.symbol.toLowerCase().includes(C) ||
              se.name.toLowerCase().includes(C) ||
              se.sector.toLowerCase().includes(C)
            : !0,
      );
    }, [n, _, S]),
    Yn = q.useMemo(() => {
      if (!(n != null && n.nifty)) return null;
      const C = n.nifty,
        se = C.change >= 0,
        Ee = se ? "#295b4a" : "#b45b43",
        Ue = se ? "rgba(41, 91, 74, 0.12)" : "rgba(180, 91, 67, 0.12)";
      return {
        labels: C.history.map((Pe) => Pe.time),
        datasets: [
          {
            label: "NIFTY 50",
            data: C.history.map((Pe) => Pe.value),
            borderColor: Ee,
            backgroundColor: Ue,
            borderWidth: 2,
            pointRadius: 0,
            pointHoverRadius: 4,
            tension: 0.25,
            fill: !0,
          },
        ],
      };
    }, [n]);
  function ut(C, se = "BUY", Ee = null, Ue = null) {
    const Pe = je[`${C.asset_type}:${C.symbol}`] || C;
    if (
      (R({ ...Pe, side: se, maxSellQty: Ue }),
      ee(""),
      pe(Pe.asset_type === "mutual_fund" ? "SIP" : "LUMP_SUM"),
      se === "SELL")
    )
      (te("quantity"), ie(String(Ue || 1)));
    else if (Pe.asset_type === "stock") {
      te("quantity");
      const Et = Ee && Pe.price ? Math.max(1, Math.round(Ee / Pe.price)) : 1;
      ie(String(Et));
    } else {
      te("amount");
      const Et = Ee
        ? Math.max(500, Math.round(Ee))
        : Pe.asset_type === "mutual_fund"
          ? Pe.min_sip || 1e3
          : 2500;
      (_e(String(Et)), ie("1"));
    }
  }
  async function yi(C) {
    if ((C.preventDefault(), !!U)) {
      (me(!0), ee(""));
      try {
        const se = {
          asset_type: U.asset_type,
          symbol: U.symbol,
          side: U.side || "BUY",
          order_mode: we,
        };
        F === "amount" ? (se.amount = Number(ue)) : (se.quantity = Number(le));
        const Ee = await s("/markets/orders", {
          method: "POST",
          body: JSON.stringify(se),
        });
        a(Ee.portfolio);
        const Ue = Ee.order;
        (A(
          `${Ue.side === "SELL" ? "Sold" : "Purchased"} ${Ue.quantity} ${Ue.asset_type === "stock" ? "shares of" : "units of"} ${Ue.name} at ${Me(Ue.price)} (Total ${Me(Ue.total_amount)}).`,
        ),
          setTimeout(() => A(""), 6e3),
          R(null));
      } catch (se) {
        ee(se.message);
      } finally {
        me(!1);
      }
    }
  }
  async function vi(C = null) {
    const se = (C ?? L).trim();
    if (!(!se || Q)) {
      (re(""), E((Ee) => [...Ee, { role: "user", text: se }]), de(!0));
      try {
        const Ee = await s("/markets/chat", {
          method: "POST",
          body: JSON.stringify({ message: se }),
        });
        E((Ue) => [
          ...Ue,
          {
            role: "assistant",
            text: Ee.reply,
            picks: Ee.suggested_picks || [],
            prompts: Ee.quick_prompts || [],
          },
        ]);
      } catch (Ee) {
        E((Ue) => [
          ...Ue,
          {
            role: "assistant",
            text: `Sorry, I couldn't process that right now: ${Ee.message}`,
            picks: [],
            prompts: [],
          },
        ]);
      } finally {
        de(!1);
      }
    }
  }
  if (!n)
    return p.jsxs("div", {
      className: "loading-panel",
      children: [
        p.jsx("div", { className: "spinner" }),
        p.jsx("h2", { children: "Connecting live market workspace…" }),
        p.jsx("p", {
          children:
            W ||
            "Loading NIFTY 50, stocks, gold rates, mutual funds, and AI recommendations.",
        }),
        W &&
          p.jsx("button", {
            className: "button primary",
            onClick: be,
            children: "Retry",
          }),
      ],
    });
  const $t = n.nifty,
    Yt = n.gold.find((C) => C.symbol === "GOLD_24K") || n.gold[0],
    xi = n.gold.find((C) => C.symbol === "GOLD_22K"),
    Kn = n.gold.find((C) => C.symbol === "GOLDBEES"),
    ke = U ? je[`${U.asset_type}:${U.symbol}`] || U : null,
    nn = ke
      ? F === "amount"
        ? Number(ue) || 0
        : (Number(le) || 0) * ke.price
      : 0,
    xn = ke
      ? F === "amount"
        ? (Number(ue) || 0) / ke.price
        : Number(le) || 0
      : 0,
    Zi =
      ((ts = e == null ? void 0 : e.risk) == null ? void 0 : ts.category) ||
      ((ns = c == null ? void 0 : c.profile_summary) == null
        ? void 0
        : ns.risk_category) ||
      "moderate";
  return p.jsxs("div", {
    className: "market-hub",
    children: [
      I && p.jsxs("div", { className: "notice success", children: ["✓ ", I] }),
      W && p.jsx("div", { className: "notice error", children: W }),
      p.jsxs("div", {
        className: "market-hero-grid",
        children: [
          p.jsxs("section", {
            className: "panel nifty-panel",
            children: [
              p.jsxs("div", {
                className: "panel-heading",
                children: [
                  p.jsxs("div", {
                    children: [
                      p.jsxs("span", {
                        className: "section-kicker",
                        children: [
                          "BENCHMARK INDEX · LIVE FEED (",
                          n.updated_at,
                          ")",
                        ],
                      }),
                      p.jsxs("div", {
                        className: "nifty-title-row",
                        children: [
                          p.jsx("h2", { children: "NIFTY 50" }),
                          p.jsx("strong", {
                            className: "nifty-price",
                            children: $t.price.toLocaleString("en-IN", {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            }),
                          }),
                          p.jsx(Yi, { change: $t.change, pct: $t.change_pct }),
                        ],
                      }),
                    ],
                  }),
                  p.jsxs("div", {
                    className: "live-controls",
                    children: [
                      p.jsxs("span", {
                        className: `live-badge ${h ? "on" : ""}`,
                        children: [p.jsx("i", {}), " ", h ? "LIVE" : "PAUSED"],
                      }),
                      p.jsx("button", {
                        type: "button",
                        className: "button outline compact-btn",
                        onClick: () => m((C) => !C),
                        children: h ? "Pause ticks" : "Resume ticks",
                      }),
                    ],
                  }),
                ],
              }),
              p.jsxs("div", {
                className: "nifty-meta-strip",
                children: [
                  p.jsxs("span", {
                    children: [
                      "Open ",
                      p.jsx("b", { children: $t.open.toLocaleString("en-IN") }),
                    ],
                  }),
                  p.jsxs("span", {
                    children: [
                      "Prev Close ",
                      p.jsx("b", {
                        children: $t.prev_close.toLocaleString("en-IN"),
                      }),
                    ],
                  }),
                  p.jsxs("span", {
                    children: [
                      "Day High ",
                      p.jsx("b", {
                        children: $t.day_high.toLocaleString("en-IN"),
                      }),
                    ],
                  }),
                  p.jsxs("span", {
                    children: [
                      "Day Low ",
                      p.jsx("b", {
                        children: $t.day_low.toLocaleString("en-IN"),
                      }),
                    ],
                  }),
                ],
              }),
              p.jsx("div", {
                className: "nifty-chart-box",
                children:
                  Yn &&
                  p.jsx(m_, {
                    data: Yn,
                    options: {
                      responsive: !0,
                      maintainAspectRatio: !1,
                      animation: { duration: 250 },
                      plugins: {
                        legend: { display: !1 },
                        tooltip: {
                          callbacks: {
                            label: (C) =>
                              ` NIFTY 50: ${Number(C.raw).toLocaleString("en-IN", { minimumFractionDigits: 2 })}`,
                          },
                        },
                      },
                      scales: {
                        x: {
                          grid: { display: !1 },
                          ticks: {
                            maxTicksLimit: 6,
                            color: "#8a9188",
                            font: { size: 10, family: "DM Mono" },
                          },
                        },
                        y: {
                          grid: { color: "#eff1ec" },
                          ticks: {
                            color: "#788078",
                            font: { size: 10, family: "DM Mono" },
                            callback: (C) => Number(C).toLocaleString("en-IN"),
                          },
                        },
                      },
                    },
                  }),
              }),
              p.jsx("div", {
                className: "ticker-strip",
                "aria-label": "Live stock ticker",
                children: n.stocks.map((C) =>
                  p.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ticker-chip",
                      onClick: () => ut(C, "BUY"),
                      title: `Click to buy ${C.name}`,
                      children: [
                        p.jsx("span", {
                          className: "ticker-sym",
                          children: C.symbol,
                        }),
                        p.jsx("span", {
                          className: "ticker-px",
                          children: Me(C.price),
                        }),
                        p.jsxs("span", {
                          className: `ticker-chg ${C.change >= 0 ? "up" : "down"}`,
                          children: [
                            C.change >= 0 ? "▲" : "▼",
                            " ",
                            C.change_pct >= 0 ? "+" : "",
                            C.change_pct.toFixed(2),
                            "%",
                          ],
                        }),
                      ],
                    },
                    C.symbol,
                  ),
                ),
              }),
            ],
          }),
          p.jsxs("aside", {
            className: "market-side-cards",
            children: [
              p.jsxs("section", {
                className: "panel gold-spot-panel",
                children: [
                  p.jsxs("div", {
                    className: "panel-heading",
                    children: [
                      p.jsxs("div", {
                        children: [
                          p.jsx("span", {
                            className: "section-kicker",
                            children: "BULLION & GOLD FUNDS · LIVE",
                          }),
                          p.jsx("h3", { children: "Gold Today" }),
                        ],
                      }),
                      p.jsx(nc, {
                        values: Yt.sparkline,
                        positive: Yt.change >= 0,
                      }),
                    ],
                  }),
                  p.jsxs("div", {
                    className: "gold-spot-main",
                    children: [
                      p.jsxs("div", {
                        children: [
                          p.jsx("small", { children: "24K GOLD (10g)" }),
                          p.jsx("b", { children: Me(Yt.price_10g, 0) }),
                          p.jsxs("span", {
                            className: "gold-gram-sub",
                            children: [Me(Yt.price), " / gram"],
                          }),
                        ],
                      }),
                      p.jsx(Yi, {
                        change: Yt.change,
                        pct: Yt.change_pct,
                        prefix: "₹",
                      }),
                    ],
                  }),
                  p.jsxs("div", {
                    className: "gold-mini-grid",
                    children: [
                      xi &&
                        p.jsxs("div", {
                          children: [
                            p.jsx("small", { children: "22K (10g)" }),
                            p.jsx("b", { children: Me(xi.price_10g, 0) }),
                          ],
                        }),
                      Kn &&
                        p.jsxs("div", {
                          children: [
                            p.jsx("small", { children: "Gold BeES ETF" }),
                            p.jsx("b", { children: Me(Kn.price) }),
                          ],
                        }),
                    ],
                  }),
                  p.jsxs("div", {
                    className: "gold-spot-actions",
                    children: [
                      p.jsx("button", {
                        type: "button",
                        className: "button primary compact-btn",
                        onClick: () => ut(Yt, "BUY"),
                        children: "Buy 24K Gold",
                      }),
                      Kn &&
                        p.jsx("button", {
                          type: "button",
                          className: "button outline compact-btn",
                          onClick: () => ut(Kn, "BUY"),
                          children: "Buy Gold ETF",
                        }),
                    ],
                  }),
                ],
              }),
              p.jsxs("section", {
                className: "panel portfolio-mini-panel",
                children: [
                  p.jsxs("div", {
                    className: "panel-heading",
                    children: [
                      p.jsxs("div", {
                        children: [
                          p.jsx("span", {
                            className: "section-kicker",
                            children: "YOUR MARKET HOLDINGS",
                          }),
                          p.jsx("h3", {
                            children: Me(o.summary.current_value),
                          }),
                        ],
                      }),
                      p.jsxs("span", {
                        className: "sample-pill",
                        children: [
                          p.jsx("i", {}),
                          " ",
                          o.summary.holdings_count,
                          " POSITIONS",
                        ],
                      }),
                    ],
                  }),
                  p.jsxs("div", {
                    className: "portfolio-mini-meta",
                    children: [
                      p.jsxs("div", {
                        children: [
                          p.jsx("small", { children: "Invested" }),
                          p.jsx("b", {
                            children: Me(o.summary.total_invested),
                          }),
                        ],
                      }),
                      p.jsxs("div", {
                        children: [
                          p.jsx("small", { children: "Unrealized P&L" }),
                          p.jsxs("b", {
                            className:
                              o.summary.total_pnl >= 0
                                ? "up-text"
                                : "down-text",
                            children: [
                              o.summary.total_pnl >= 0 ? "+" : "",
                              Me(o.summary.total_pnl),
                              " (",
                              o.summary.total_pnl_pct >= 0 ? "+" : "",
                              o.summary.total_pnl_pct.toFixed(2),
                              "%)",
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  p.jsx("button", {
                    type: "button",
                    className: "text-button",
                    onClick: () => x("holdings"),
                    children: "View holdings & order history →",
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      p.jsx("div", {
        className: "market-filter-bar",
        children: [
          ["all", "All markets"],
          ["stocks", `Stocks (${n.stocks.length})`],
          ["gold", `Gold & funds (${n.gold.length})`],
          ["mutual_funds", `Mutual funds (${n.mutual_funds.length})`],
          ["holdings", `My holdings (${o.summary.holdings_count})`],
        ].map(([C, se]) =>
          p.jsx(
            "button",
            {
              type: "button",
              className: `choice-chip ${y === C ? "selected" : ""}`,
              onClick: () => x(C),
              children: se,
            },
            C,
          ),
        ),
      }),
      p.jsxs("div", {
        className: "market-workspace",
        children: [
          p.jsxs("div", {
            className: "market-catalog-col",
            children: [
              (y === "all" || y === "stocks") &&
                p.jsxs("section", {
                  className: "panel market-section",
                  children: [
                    p.jsxs("div", {
                      className: "panel-heading market-section-head",
                      children: [
                        p.jsxs("div", {
                          children: [
                            p.jsx("span", {
                              className: "section-kicker",
                              children:
                                "LISTED EQUITIES · REAL-TIME UPS & DOWNS",
                            }),
                            p.jsx("h2", { children: "Available Stocks" }),
                          ],
                        }),
                        p.jsxs("div", {
                          className: "market-tools",
                          children: [
                            p.jsx("input", {
                              type: "search",
                              className: "market-search",
                              placeholder: "Search symbol, company, sector…",
                              value: _,
                              onChange: (C) => k(C.target.value),
                              "aria-label": "Search listed stocks",
                            }),
                            p.jsxs("select", {
                              className: "market-select",
                              value: S,
                              onChange: (C) => b(C.target.value),
                              "aria-label": "Filter stocks by risk",
                              children: [
                                p.jsx("option", {
                                  value: "all",
                                  children: "All risk levels",
                                }),
                                p.jsx("option", {
                                  value: "low",
                                  children: "Low risk",
                                }),
                                p.jsx("option", {
                                  value: "moderate",
                                  children: "Moderate risk",
                                }),
                                p.jsx("option", {
                                  value: "high",
                                  children: "High risk",
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    p.jsx("div", {
                      className: "allocation-table-wrap",
                      children: p.jsxs("table", {
                        className: "market-table",
                        children: [
                          p.jsx("thead", {
                            children: p.jsxs("tr", {
                              children: [
                                p.jsx("th", { children: "Company" }),
                                p.jsx("th", { children: "Intraday trend" }),
                                p.jsx("th", { children: "Live price" }),
                                p.jsx("th", { children: "Change" }),
                                p.jsx("th", { children: "Day range" }),
                                p.jsx("th", { children: "Action" }),
                              ],
                            }),
                          }),
                          p.jsxs("tbody", {
                            children: [
                              Je.map((C) =>
                                p.jsxs(
                                  "tr",
                                  {
                                    children: [
                                      p.jsx("td", {
                                        children: p.jsxs("div", {
                                          className: "asset-cell",
                                          children: [
                                            p.jsxs("div", {
                                              className: "asset-title-line",
                                              children: [
                                                p.jsx("b", {
                                                  children: C.symbol,
                                                }),
                                                p.jsx("span", {
                                                  className: `risk-tag ${C.risk}`,
                                                  children: C.risk,
                                                }),
                                                xe.has(C.symbol) &&
                                                  p.jsx("span", {
                                                    className: "ai-tag",
                                                    children: "AI Fit",
                                                  }),
                                              ],
                                            }),
                                            p.jsxs("small", {
                                              children: [
                                                C.name,
                                                " · ",
                                                C.sector,
                                                " · P/E ",
                                                C.pe,
                                              ],
                                            }),
                                          ],
                                        }),
                                      }),
                                      p.jsx("td", {
                                        children: p.jsx(nc, {
                                          values: C.sparkline,
                                          positive: C.change >= 0,
                                        }),
                                      }),
                                      p.jsx("td", {
                                        className: "mono-num",
                                        children: p.jsx("b", {
                                          children: Me(C.price),
                                        }),
                                      }),
                                      p.jsx("td", {
                                        children: p.jsx(Yi, {
                                          change: C.change,
                                          pct: C.change_pct,
                                        }),
                                      }),
                                      p.jsxs("td", {
                                        className: "mono-muted",
                                        children: [
                                          Me(C.day_low, 0),
                                          " – ",
                                          Me(C.day_high, 0),
                                        ],
                                      }),
                                      p.jsx("td", {
                                        children: p.jsx("button", {
                                          type: "button",
                                          className:
                                            "button primary table-buy-btn",
                                          onClick: () => ut(C, "BUY"),
                                          children: "Buy",
                                        }),
                                      }),
                                    ],
                                  },
                                  C.symbol,
                                ),
                              ),
                              !Je.length &&
                                p.jsx("tr", {
                                  children: p.jsx("td", {
                                    colSpan: "6",
                                    className: "empty-row",
                                    children:
                                      "No listed stocks match your filter.",
                                  }),
                                }),
                            ],
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
              (y === "all" || y === "gold") &&
                p.jsxs("section", {
                  className: "panel market-section",
                  children: [
                    p.jsxs("div", {
                      className: "panel-heading",
                      children: [
                        p.jsxs("div", {
                          children: [
                            p.jsx("span", {
                              className: "section-kicker",
                              children: "PRECIOUS METALS & GOLD INSTRUMENTS",
                            }),
                            p.jsx("h2", {
                              children: "Real-Time Gold & Gold Funds",
                            }),
                          ],
                        }),
                        p.jsxs("span", {
                          className: "sample-pill",
                          children: [p.jsx("i", {}), " LIVE BULLION"],
                        }),
                      ],
                    }),
                    p.jsx("p", {
                      className: "panel-intro",
                      children:
                        "Track live 24K/22K bullion benchmarks alongside exchange-traded Gold BeES, Gold Mutual Funds, and Sovereign Gold Bonds.",
                    }),
                    p.jsx("div", {
                      className: "asset-card-grid",
                      children: n.gold.map((C) =>
                        p.jsxs(
                          "article",
                          {
                            className: "asset-card",
                            children: [
                              p.jsxs("div", {
                                className: "asset-card-top",
                                children: [
                                  p.jsxs("div", {
                                    children: [
                                      p.jsx("span", {
                                        className: "asset-kind",
                                        children: C.kind,
                                      }),
                                      p.jsx("h3", { children: C.name }),
                                    ],
                                  }),
                                  p.jsx(nc, {
                                    values: C.sparkline,
                                    positive: C.change >= 0,
                                  }),
                                ],
                              }),
                              p.jsxs("div", {
                                className: "asset-card-price",
                                children: [
                                  p.jsxs("strong", {
                                    children: [
                                      Me(C.price),
                                      " ",
                                      p.jsxs("small", {
                                        children: ["/ ", C.unit],
                                      }),
                                    ],
                                  }),
                                  C.price_10g &&
                                    p.jsxs("span", {
                                      className: "sub-quote",
                                      children: ["10g: ", Me(C.price_10g, 0)],
                                    }),
                                ],
                              }),
                              p.jsxs("div", {
                                className: "asset-card-badges",
                                children: [
                                  p.jsx(Yi, {
                                    change: C.change,
                                    pct: C.change_pct,
                                  }),
                                  xe.has(C.symbol) &&
                                    p.jsx("span", {
                                      className: "ai-tag",
                                      children: "AI Fit",
                                    }),
                                ],
                              }),
                              p.jsx("p", {
                                className: "asset-card-note",
                                children: C.note,
                              }),
                              p.jsxs("button", {
                                type: "button",
                                className: "button primary full compact-btn",
                                onClick: () => ut(C, "BUY"),
                                children: [
                                  "Buy ",
                                  C.symbol === "GOLD_24K"
                                    ? "24K Gold"
                                    : C.symbol === "GOLD_22K"
                                      ? "22K Gold"
                                      : "Now",
                                ],
                              }),
                            ],
                          },
                          C.symbol,
                        ),
                      ),
                    }),
                  ],
                }),
              (y === "all" || y === "mutual_funds") &&
                p.jsxs("section", {
                  className: "panel market-section",
                  children: [
                    p.jsxs("div", {
                      className: "panel-heading",
                      children: [
                        p.jsxs("div", {
                          children: [
                            p.jsx("span", {
                              className: "section-kicker",
                              children: "CURATED SCHEMES · DIRECT GROWTH NAV",
                            }),
                            p.jsx("h2", { children: "Mutual Funds" }),
                          ],
                        }),
                        p.jsxs("span", {
                          className: "sample-pill",
                          children: [p.jsx("i", {}), " SIP & LUMP SUM"],
                        }),
                      ],
                    }),
                    p.jsx("p", {
                      className: "panel-intro",
                      children:
                        "Explore index, flexi-cap, mid-cap, hybrid, and debt mutual funds aligned with different risk levels and horizons.",
                    }),
                    p.jsx("div", {
                      className: "asset-card-grid",
                      children: n.mutual_funds.map((C) =>
                        p.jsxs(
                          "article",
                          {
                            className: "asset-card",
                            children: [
                              p.jsxs("div", {
                                className: "asset-card-top",
                                children: [
                                  p.jsxs("div", {
                                    children: [
                                      p.jsx("span", {
                                        className: "asset-kind",
                                        children: C.category,
                                      }),
                                      p.jsx("h3", { children: C.name }),
                                    ],
                                  }),
                                  p.jsx("span", {
                                    className: `risk-tag ${C.risk}`,
                                    children: C.risk,
                                  }),
                                ],
                              }),
                              p.jsxs("div", {
                                className: "asset-card-price",
                                children: [
                                  p.jsxs("strong", {
                                    children: [
                                      Me(C.price),
                                      " ",
                                      p.jsx("small", { children: "NAV" }),
                                    ],
                                  }),
                                  p.jsx(Yi, {
                                    change: C.change,
                                    pct: C.change_pct,
                                  }),
                                ],
                              }),
                              p.jsxs("div", {
                                className: "mf-stats",
                                children: [
                                  p.jsxs("span", {
                                    children: [
                                      "1Y Ref: ",
                                      p.jsxs("b", {
                                        children: [C.ret_1y, "%"],
                                      }),
                                    ],
                                  }),
                                  p.jsxs("span", {
                                    children: [
                                      "3Y Ref: ",
                                      p.jsxs("b", {
                                        children: [C.ret_3y, "%"],
                                      }),
                                    ],
                                  }),
                                  p.jsxs("span", {
                                    children: [
                                      "TER: ",
                                      p.jsxs("b", {
                                        children: [C.expense_ratio, "%"],
                                      }),
                                    ],
                                  }),
                                  p.jsxs("span", {
                                    children: [
                                      "Min SIP: ",
                                      p.jsx("b", {
                                        children: Me(C.min_sip, 0),
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              p.jsx("div", {
                                className: "asset-card-badges",
                                children:
                                  xe.has(C.symbol) &&
                                  p.jsx("span", {
                                    className: "ai-tag",
                                    children: "AI Recommended",
                                  }),
                              }),
                              p.jsx("p", {
                                className: "asset-card-note",
                                children: C.description,
                              }),
                              p.jsx("button", {
                                type: "button",
                                className: "button primary full compact-btn",
                                onClick: () => ut(C, "BUY"),
                                children: "Invest / Start SIP",
                              }),
                            ],
                          },
                          C.symbol,
                        ),
                      ),
                    }),
                  ],
                }),
              (y === "all" || y === "holdings") &&
                p.jsxs("section", {
                  className: "panel market-section",
                  children: [
                    p.jsxs("div", {
                      className: "panel-heading",
                      children: [
                        p.jsxs("div", {
                          children: [
                            p.jsx("span", {
                              className: "section-kicker",
                              children: "EXECUTED PURCHASES · LIVE VALUATION",
                            }),
                            p.jsx("h2", { children: "Your Holdings & Orders" }),
                          ],
                        }),
                        p.jsxs("span", {
                          className: "sample-pill",
                          children: [
                            p.jsx("i", {}),
                            " ",
                            o.holdings.length,
                            " ACTIVE",
                          ],
                        }),
                      ],
                    }),
                    o.holdings.length
                      ? p.jsx("div", {
                          className: "allocation-table-wrap",
                          children: p.jsxs("table", {
                            className: "market-table",
                            children: [
                              p.jsx("thead", {
                                children: p.jsxs("tr", {
                                  children: [
                                    p.jsx("th", { children: "Asset" }),
                                    p.jsx("th", { children: "Qty" }),
                                    p.jsx("th", { children: "Avg cost" }),
                                    p.jsx("th", { children: "Live price" }),
                                    p.jsx("th", { children: "Current value" }),
                                    p.jsx("th", { children: "P&L" }),
                                    p.jsx("th", { children: "Actions" }),
                                  ],
                                }),
                              }),
                              p.jsx("tbody", {
                                children: o.holdings.map((C) =>
                                  p.jsxs(
                                    "tr",
                                    {
                                      children: [
                                        p.jsx("td", {
                                          children: p.jsxs("div", {
                                            className: "asset-cell",
                                            children: [
                                              p.jsx("b", {
                                                children: C.symbol,
                                              }),
                                              p.jsx("small", {
                                                children: C.name,
                                              }),
                                            ],
                                          }),
                                        }),
                                        p.jsxs("td", {
                                          className: "mono-num",
                                          children: [
                                            C.quantity,
                                            " ",
                                            p.jsx("small", {
                                              children: C.unit,
                                            }),
                                          ],
                                        }),
                                        p.jsx("td", {
                                          className: "mono-num",
                                          children: Me(C.avg_price),
                                        }),
                                        p.jsx("td", {
                                          className: "mono-num",
                                          children: Me(C.live_price),
                                        }),
                                        p.jsx("td", {
                                          className: "mono-num",
                                          children: p.jsx("b", {
                                            children: Me(C.current_value),
                                          }),
                                        }),
                                        p.jsxs("td", {
                                          className: `mono-num ${C.pnl >= 0 ? "up-text" : "down-text"}`,
                                          children: [
                                            C.pnl >= 0 ? "+" : "",
                                            Me(C.pnl),
                                            " (",
                                            C.pnl_pct >= 0 ? "+" : "",
                                            C.pnl_pct.toFixed(2),
                                            "%)",
                                          ],
                                        }),
                                        p.jsx("td", {
                                          children: p.jsxs("div", {
                                            className: "row-actions",
                                            children: [
                                              p.jsx("button", {
                                                type: "button",
                                                className:
                                                  "button outline table-buy-btn",
                                                onClick: () =>
                                                  ut(
                                                    {
                                                      asset_type: C.asset_type,
                                                      symbol: C.symbol,
                                                      name: C.name,
                                                      price: C.live_price,
                                                    },
                                                    "BUY",
                                                  ),
                                                children: "+Buy",
                                              }),
                                              p.jsx("button", {
                                                type: "button",
                                                className:
                                                  "button outline table-sell-btn",
                                                onClick: () =>
                                                  ut(
                                                    {
                                                      asset_type: C.asset_type,
                                                      symbol: C.symbol,
                                                      name: C.name,
                                                      price: C.live_price,
                                                    },
                                                    "SELL",
                                                    null,
                                                    C.quantity,
                                                  ),
                                                children: "Sell",
                                              }),
                                            ],
                                          }),
                                        }),
                                      ],
                                    },
                                    `${C.asset_type}:${C.symbol}`,
                                  ),
                                ),
                              }),
                            ],
                          }),
                        })
                      : p.jsxs("div", {
                          className: "empty-holdings",
                          children: [
                            p.jsx("b", {
                              children: "No holdings purchased yet.",
                            }),
                            p.jsx("p", {
                              children:
                                "Use the Buy buttons on Stocks, Gold, Mutual Funds, or click any AI recommendation to place your first order.",
                            }),
                          ],
                        }),
                    o.orders.length > 0 &&
                      p.jsxs("div", {
                        className: "recent-orders",
                        children: [
                          p.jsx("span", {
                            className: "section-kicker",
                            children: "RECENT ORDER LEDGER",
                          }),
                          p.jsx("ul", {
                            className: "order-ledger",
                            children: o.orders
                              .slice(0, 6)
                              .map((C) =>
                                p.jsxs(
                                  "li",
                                  {
                                    children: [
                                      p.jsxs("span", {
                                        children: [
                                          p.jsx("b", {
                                            className:
                                              C.side === "BUY"
                                                ? "up-text"
                                                : "down-text",
                                            children: C.side,
                                          }),
                                          " ",
                                          C.symbol,
                                          " (",
                                          C.quantity,
                                          " @ ",
                                          Me(C.price),
                                          ")",
                                          C.order_mode === "SIP" &&
                                            p.jsx("em", {
                                              className: "sip-pill",
                                              children: "SIP",
                                            }),
                                        ],
                                      }),
                                      p.jsx("span", {
                                        className: "mono-num",
                                        children: Me(C.total_amount),
                                      }),
                                    ],
                                  },
                                  C.id,
                                ),
                              ),
                          }),
                        ],
                      }),
                  ],
                }),
            ],
          }),
          p.jsx("aside", {
            className: "ai-agent-col",
            children: p.jsxs("section", {
              className: "panel ai-agent-panel",
              children: [
                p.jsxs("div", {
                  className: "ai-agent-header",
                  children: [
                    p.jsxs("div", {
                      children: [
                        p.jsx("span", {
                          className: "section-kicker",
                          children: "AI INVESTMENT AGENT",
                        }),
                        p.jsx("h3", { children: "Tailored to your profile" }),
                      ],
                    }),
                    (c == null ? void 0 : c.profile_summary) &&
                      p.jsxs("span", {
                        className: "ai-profile-badge capitalize",
                        children: [
                          c.profile_summary.risk_category,
                          " · ",
                          c.profile_summary.risk_score,
                          "/100",
                        ],
                      }),
                  ],
                }),
                p.jsxs("div", {
                  className: "agent-tabs",
                  role: "tablist",
                  children: [
                    p.jsx("button", {
                      type: "button",
                      role: "tab",
                      "aria-selected": j === "picks",
                      className: j === "picks" ? "active" : "",
                      onClick: () => T("picks"),
                      children: "AI Picks",
                    }),
                    p.jsx("button", {
                      type: "button",
                      role: "tab",
                      "aria-selected": j === "chat",
                      className: j === "chat" ? "active" : "",
                      onClick: () => T("chat"),
                      children: "AI Chatbot",
                    }),
                  ],
                }),
                j === "picks" &&
                  c &&
                  p.jsxs("div", {
                    className: "ai-picks-body",
                    children: [
                      p.jsx("p", {
                        className: "ai-headline",
                        children: c.headline,
                      }),
                      p.jsxs("div", {
                        className: "ai-group",
                        children: [
                          p.jsx("span", {
                            className: "section-kicker",
                            children: "RECOMMENDED STOCKS",
                          }),
                          c.stocks.map((C) => {
                            const se = je[`stock:${C.symbol}`] || C;
                            return p.jsxs(
                              "div",
                              {
                                className: "ai-pick-row",
                                children: [
                                  p.jsxs("div", {
                                    children: [
                                      p.jsxs("b", {
                                        children: [
                                          C.symbol,
                                          " ",
                                          p.jsx("small", {
                                            children: Me(se.price),
                                          }),
                                        ],
                                      }),
                                      p.jsx("p", { children: C.reason }),
                                    ],
                                  }),
                                  p.jsx("button", {
                                    type: "button",
                                    className: "button primary compact-btn",
                                    onClick: () =>
                                      ut(se, "BUY", C.suggested_amount),
                                    children: "Buy",
                                  }),
                                ],
                              },
                              C.symbol,
                            );
                          }),
                        ],
                      }),
                      p.jsxs("div", {
                        className: "ai-group",
                        children: [
                          p.jsx("span", {
                            className: "section-kicker",
                            children: "RECOMMENDED GOLD & GOLD FUNDS",
                          }),
                          c.gold.map((C) => {
                            const se = je[`gold:${C.symbol}`] || C;
                            return p.jsxs(
                              "div",
                              {
                                className: "ai-pick-row",
                                children: [
                                  p.jsxs("div", {
                                    children: [
                                      p.jsxs("b", {
                                        children: [
                                          C.name,
                                          " ",
                                          p.jsx("small", {
                                            children: Me(se.price),
                                          }),
                                        ],
                                      }),
                                      p.jsx("p", { children: C.reason }),
                                    ],
                                  }),
                                  p.jsx("button", {
                                    type: "button",
                                    className: "button primary compact-btn",
                                    onClick: () =>
                                      ut(se, "BUY", C.suggested_amount),
                                    children: "Buy",
                                  }),
                                ],
                              },
                              C.symbol,
                            );
                          }),
                        ],
                      }),
                      p.jsxs("div", {
                        className: "ai-group",
                        children: [
                          p.jsx("span", {
                            className: "section-kicker",
                            children: "RECOMMENDED MUTUAL FUNDS",
                          }),
                          c.mutual_funds.map((C) => {
                            const se = je[`mutual_fund:${C.symbol}`] || C;
                            return p.jsxs(
                              "div",
                              {
                                className: "ai-pick-row",
                                children: [
                                  p.jsxs("div", {
                                    children: [
                                      p.jsxs("b", {
                                        children: [
                                          C.name,
                                          " ",
                                          p.jsxs("small", {
                                            children: ["NAV ", Me(se.price)],
                                          }),
                                        ],
                                      }),
                                      p.jsx("p", { children: C.reason }),
                                    ],
                                  }),
                                  p.jsx("button", {
                                    type: "button",
                                    className: "button primary compact-btn",
                                    onClick: () =>
                                      ut(se, "BUY", C.suggested_amount),
                                    children: "Invest",
                                  }),
                                ],
                              },
                              C.symbol,
                            );
                          }),
                        ],
                      }),
                      p.jsxs("div", {
                        className: "ai-group",
                        children: [
                          p.jsx("span", {
                            className: "section-kicker",
                            children: "OTHER RECOMMENDED ASSETS",
                          }),
                          c.others.map((C) =>
                            p.jsx(
                              "div",
                              {
                                className: "ai-other-row",
                                children: p.jsxs("div", {
                                  children: [
                                    p.jsxs("b", {
                                      children: [C.name, " · ", C.percent, "%"],
                                    }),
                                    p.jsx("p", { children: C.guidance }),
                                  ],
                                }),
                              },
                              C.id,
                            ),
                          ),
                        ],
                      }),
                      p.jsx("button", {
                        type: "button",
                        className: "button outline full compact-btn",
                        onClick: () => T("chat"),
                        children: "Ask AI Chatbot about these picks →",
                      }),
                    ],
                  }),
                j === "chat" &&
                  p.jsxs("div", {
                    className: "ai-chat-body",
                    children: [
                      p.jsxs("div", {
                        className: "chat-messages",
                        "aria-live": "polite",
                        children: [
                          K.map((C, se) => {
                            var Ee, Ue;
                            return p.jsxs(
                              "div",
                              {
                                className: `chat-bubble ${C.role}`,
                                children: [
                                  p.jsx(y_, { text: C.text }),
                                  ((Ee = C.picks) == null
                                    ? void 0
                                    : Ee.length) > 0 &&
                                    p.jsx("div", {
                                      className: "chat-picks",
                                      children: C.picks.map((Pe) => {
                                        const Et =
                                          je[`${Pe.asset_type}:${Pe.symbol}`] ||
                                          Pe;
                                        return p.jsxs(
                                          "button",
                                          {
                                            type: "button",
                                            className: "chat-pick-btn",
                                            onClick: () =>
                                              ut(
                                                Et,
                                                "BUY",
                                                Pe.suggested_amount,
                                              ),
                                            children: [
                                              p.jsxs("span", {
                                                children: [
                                                  "Buy ",
                                                  Pe.symbol,
                                                  " · ",
                                                  Me(Et.price),
                                                ],
                                              }),
                                              p.jsx("b", { children: "↗" }),
                                            ],
                                          },
                                          `${Pe.asset_type}:${Pe.symbol}`,
                                        );
                                      }),
                                    }),
                                  ((Ue = C.prompts) == null
                                    ? void 0
                                    : Ue.length) > 0 &&
                                    se === K.length - 1 &&
                                    p.jsx("div", {
                                      className: "chat-quick-prompts",
                                      children: C.prompts.map((Pe) =>
                                        p.jsx(
                                          "button",
                                          {
                                            type: "button",
                                            className: "prompt-chip",
                                            onClick: () => vi(Pe),
                                            children: Pe,
                                          },
                                          Pe,
                                        ),
                                      ),
                                    }),
                                ],
                              },
                              se,
                            );
                          }),
                          Q &&
                            p.jsx("div", {
                              className: "chat-bubble assistant",
                              children:
                                "Thinking with your profile & live market data…",
                            }),
                          p.jsx("div", { ref: he }),
                        ],
                      }),
                      p.jsxs("form", {
                        className: "chat-input-row",
                        onSubmit: (C) => {
                          (C.preventDefault(), vi());
                        },
                        children: [
                          p.jsx("input", {
                            type: "text",
                            placeholder:
                              "Ask about stocks, gold, mutual funds, NIFTY…",
                            value: L,
                            onChange: (C) => re(C.target.value),
                            disabled: Q,
                            "aria-label": "Message AI investment chatbot",
                          }),
                          p.jsx("button", {
                            type: "submit",
                            className: "button primary compact-btn",
                            disabled: Q || !L.trim(),
                            children: "Send",
                          }),
                        ],
                      }),
                    ],
                  }),
              ],
            }),
          }),
        ],
      }),
      ke &&
        p.jsx("div", {
          className: "modal-backdrop",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "order-modal-title",
          onClick: (C) => {
            C.target === C.currentTarget && R(null);
          },
          children: p.jsxs("div", {
            className: "modal-card",
            children: [
              p.jsxs("div", {
                className: "modal-head",
                children: [
                  p.jsxs("div", {
                    children: [
                      p.jsxs("span", {
                        className: "section-kicker",
                        children: [
                          ke.side === "SELL"
                            ? "REDEEM / SELL ORDER"
                            : "PLACE PURCHASE ORDER",
                          " · ",
                          ke.asset_type.replace("_", " ").toUpperCase(),
                        ],
                      }),
                      p.jsxs("h3", {
                        id: "order-modal-title",
                        children: [ke.name, " (", ke.symbol, ")"],
                      }),
                    ],
                  }),
                  p.jsx("button", {
                    type: "button",
                    className: "text-button",
                    onClick: () => R(null),
                    "aria-label": "Close order dialog",
                    children: "✕",
                  }),
                ],
              }),
              p.jsxs("div", {
                className: "modal-price-banner",
                children: [
                  p.jsxs("div", {
                    children: [
                      p.jsx("small", {
                        children:
                          ke.asset_type === "mutual_fund"
                            ? "LIVE NAV"
                            : "LIVE PRICE",
                      }),
                      p.jsx("b", { children: Me(ke.price) }),
                    ],
                  }),
                  ke.change != null &&
                    p.jsx(Yi, { change: ke.change, pct: ke.change_pct }),
                ],
              }),
              ke.risk === "high" &&
                Zi === "conservative" &&
                ke.side === "BUY" &&
                p.jsxs("div", {
                  className: "notice error",
                  children: [
                    "Heads up: this is a ",
                    p.jsx("strong", { children: "high-risk" }),
                    " instrument, while your plan profile is ",
                    p.jsx("strong", { children: "conservative" }),
                    ". Keep position size small.",
                  ],
                }),
              p.jsxs("form", {
                onSubmit: yi,
                className: "modal-form",
                children: [
                  ke.side === "BUY" &&
                    ke.asset_type !== "stock" &&
                    p.jsxs("div", {
                      className: "buy-mode-toggle",
                      children: [
                        p.jsx("button", {
                          type: "button",
                          className: F === "amount" ? "active" : "",
                          onClick: () => te("amount"),
                          children: "Buy by Amount (₹)",
                        }),
                        p.jsx("button", {
                          type: "button",
                          className: F === "quantity" ? "active" : "",
                          onClick: () => te("quantity"),
                          children: "Buy by Units / Grams",
                        }),
                      ],
                    }),
                  F === "amount"
                    ? p.jsxs("label", {
                        children: [
                          "Investment amount (INR)",
                          p.jsxs("div", {
                            className: "input-unit",
                            children: [
                              p.jsx("span", { children: "₹" }),
                              p.jsx("input", {
                                type: "number",
                                min: "1",
                                step: "1",
                                required: !0,
                                value: ue,
                                onChange: (C) => _e(C.target.value),
                              }),
                            ],
                          }),
                          p.jsx("div", {
                            className: "preset-row",
                            children: [1e3, 2500, 5e3, 1e4].map((C) =>
                              p.jsx(
                                "button",
                                {
                                  type: "button",
                                  className: "prompt-chip",
                                  onClick: () => _e(String(C)),
                                  children: Me(C, 0),
                                },
                                C,
                              ),
                            ),
                          }),
                        ],
                      })
                    : p.jsxs("label", {
                        children: [
                          ke.asset_type === "stock"
                            ? "Number of shares"
                            : ke.unit === "gram"
                              ? "Quantity (grams)"
                              : "Number of units",
                          p.jsx("input", {
                            type: "number",
                            min: ke.asset_type === "stock" ? "1" : "0.01",
                            step: ke.asset_type === "stock" ? "1" : "0.01",
                            max:
                              ke.side === "SELL" && ke.maxSellQty
                                ? ke.maxSellQty
                                : void 0,
                            required: !0,
                            value: le,
                            onChange: (C) => ie(C.target.value),
                          }),
                          ke.side === "BUY" &&
                            ke.asset_type === "stock" &&
                            p.jsx("div", {
                              className: "preset-row",
                              children: [1, 2, 5, 10].map((C) =>
                                p.jsxs(
                                  "button",
                                  {
                                    type: "button",
                                    className: "prompt-chip",
                                    onClick: () => ie(String(C)),
                                    children: [
                                      C,
                                      " ",
                                      C === 1 ? "share" : "shares",
                                    ],
                                  },
                                  C,
                                ),
                              ),
                            }),
                        ],
                      }),
                  ke.side === "BUY" &&
                    ke.asset_type !== "stock" &&
                    p.jsxs("div", {
                      className: "buy-mode-toggle",
                      children: [
                        p.jsx("button", {
                          type: "button",
                          className: we === "LUMP_SUM" ? "active" : "",
                          onClick: () => pe("LUMP_SUM"),
                          children: "One-time Purchase",
                        }),
                        p.jsx("button", {
                          type: "button",
                          className: we === "SIP" ? "active" : "",
                          onClick: () => pe("SIP"),
                          children: "Monthly SIP Plan",
                        }),
                      ],
                    }),
                  p.jsxs("div", {
                    className: "modal-summary",
                    children: [
                      p.jsxs("div", {
                        children: [
                          p.jsx("span", { children: "Estimated units" }),
                          p.jsx("b", {
                            children: xn.toFixed(
                              ke.asset_type === "stock" ? 0 : 4,
                            ),
                          }),
                        ],
                      }),
                      p.jsxs("div", {
                        children: [
                          p.jsx("span", { children: "Estimated order value" }),
                          p.jsx("b", { children: Me(nn) }),
                        ],
                      }),
                    ],
                  }),
                  Y && p.jsx("div", { className: "notice error", children: Y }),
                  p.jsxs("div", {
                    className: "modal-actions",
                    children: [
                      p.jsx("button", {
                        type: "button",
                        className: "button outline",
                        onClick: () => R(null),
                        children: "Cancel",
                      }),
                      p.jsx("button", {
                        type: "submit",
                        className: "button primary",
                        disabled: ge,
                        children: ge
                          ? "Executing…"
                          : ke.side === "SELL"
                            ? `Confirm Sell (${Me(nn)})`
                            : `Confirm Purchase (${Me(nn)})`,
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        }),
    ],
  });
}
ur.register(Xs, Op, Pp);
const ic = ["#295b4a", "#83a88e", "#dbac5e", "#6883a1", "#c47a5a", "#bdc8bb"],
  Wf = {
    age: "",
    income: "",
    monthly_investment: "",
    goal: "retirement",
    horizon: 10,
    risk_preference: "balanced",
    preferences: ["mutual_funds", "bonds"],
  },
  gn = (s) =>
    new Intl.NumberFormat(void 0, {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(s || 0);
async function tn(s, e = {}) {
  const n = await fetch(`/api${s}`, {
      credentials: "include",
      headers: { "Content-Type": "application/json", ...(e.headers || {}) },
      ...e,
    }),
    r = await n.json().catch(() => ({}));
  if (!n.ok) {
    const o = new Error(r.error || "Something went wrong. Please try again.");
    throw ((o.fields = r.fields), o);
  }
  return r;
}
function tr({ compact: s = !1 }) {
  return p.jsxs("div", {
    className: "brand",
    children: [
      p.jsx("span", { className: "brand-mark", children: "AI" }),
      !s && p.jsx("span", { children: "AI Investment Planner" }),
    ],
  });
}
function x_({ onAuth: s }) {
  const [e, n] = q.useState("login"),
    [r, o] = q.useState(""),
    [a, c] = q.useState(""),
    [d, h] = q.useState(!1),
    [m, y] = q.useState("");
  async function x(_) {
    (_.preventDefault(), h(!0), y(""));
    try {
      const k = await tn(`/${e}`, {
        method: "POST",
        body: JSON.stringify({ email: r, password: a }),
      });
      s(k.user);
    } catch (k) {
      y(k.message);
    } finally {
      h(!1);
    }
  }
  return p.jsxs("div", {
    className: "auth-page",
    children: [
      p.jsxs("div", {
        className: "auth-visual",
        children: [
          p.jsxs("div", {
            className: "auth-top",
            children: [
              p.jsx(tr, {}),
              p.jsx("span", {
                className: "micro-label",
                children: "YOUR MONEY, WITH A PLAN",
              }),
            ],
          }),
          p.jsxs("div", {
            className: "auth-copy",
            children: [
              p.jsxs("div", {
                className: "eyebrow",
                children: [
                  p.jsx("span", { className: "eyebrow-line" }),
                  " CLARITY FOR WHAT’S NEXT",
                ],
              }),
              p.jsxs("h1", {
                children: [
                  "Make room for",
                  p.jsx("br", {}),
                  p.jsx("em", { children: "your future." }),
                ],
              }),
              p.jsx("p", {
                children:
                  "A thoughtful place to shape your goals, understand your comfort with risk, and explore a plan that feels like yours.",
              }),
              p.jsxs("div", {
                className: "auth-orbit",
                children: [
                  p.jsx("div", { className: "orbit-ring ring-one" }),
                  p.jsx("div", { className: "orbit-ring ring-two" }),
                  p.jsxs("div", {
                    className: "orbit-center",
                    children: [
                      p.jsx("span", { children: "✳" }),
                      p.jsxs("small", {
                        children: ["YOUR", p.jsx("br", {}), "NEXT CHAPTER"],
                      }),
                    ],
                  }),
                  p.jsx("span", {
                    className: "orbit-node node-a",
                    children: "↗",
                  }),
                  p.jsx("span", {
                    className: "orbit-node node-b",
                    children: "◎",
                  }),
                  p.jsx("span", {
                    className: "orbit-node node-c",
                    children: "✦",
                  }),
                ],
              }),
            ],
          }),
          p.jsxs("div", {
            className: "auth-foot",
            children: [
              p.jsx("span", { children: "PLAN WITH PURPOSE" }),
              p.jsx("span", { children: "01 — 03" }),
            ],
          }),
        ],
      }),
      p.jsxs("main", {
        className: "auth-main",
        children: [
          p.jsxs("div", {
            className: "auth-form-wrap",
            children: [
              p.jsx("div", {
                className: "auth-kicker",
                children: "WELCOME TO AI INVESTMENT PLANNER",
              }),
              p.jsx("h2", {
                children:
                  e === "login"
                    ? "Good to have you."
                    : "Start with a clear view.",
              }),
              p.jsx("p", {
                className: "muted",
                children:
                  e === "login"
                    ? "Sign in to pick up where you left off."
                    : "Create your private planning workspace.",
              }),
              p.jsxs("div", {
                className: "auth-tabs",
                children: [
                  p.jsx("button", {
                    className: e === "login" ? "active" : "",
                    onClick: () => {
                      (n("login"), y(""));
                    },
                    children: "Sign in",
                  }),
                  p.jsx("button", {
                    className: e === "register" ? "active" : "",
                    onClick: () => {
                      (n("register"), y(""));
                    },
                    children: "Create account",
                  }),
                ],
              }),
              p.jsxs("form", {
                onSubmit: x,
                children: [
                  p.jsxs("label", {
                    children: [
                      "Email address",
                      p.jsx("input", {
                        type: "email",
                        autoComplete: "email",
                        required: !0,
                        value: r,
                        onChange: (_) => o(_.target.value),
                        placeholder: "you@example.com",
                      }),
                    ],
                  }),
                  p.jsxs("label", {
                    children: [
                      "Password",
                      p.jsx("input", {
                        type: "password",
                        autoComplete:
                          e === "login" ? "current-password" : "new-password",
                        required: !0,
                        minLength: e === "register" ? 10 : 1,
                        value: a,
                        onChange: (_) => c(_.target.value),
                        placeholder:
                          e === "register"
                            ? "At least 10 characters"
                            : "Your password",
                      }),
                    ],
                  }),
                  m &&
                    p.jsx("div", {
                      className: "notice error",
                      role: "alert",
                      children: m,
                    }),
                  p.jsxs("button", {
                    className: "button primary full",
                    disabled: d,
                    children: [
                      d
                        ? "Please wait…"
                        : e === "login"
                          ? "Sign in securely"
                          : "Create your account",
                      " ",
                      p.jsx("span", { children: "↗" }),
                    ],
                  }),
                ],
              }),
              p.jsxs("div", {
                className: "privacy-note",
                children: [
                  p.jsx("span", { children: "◇" }),
                  p.jsx("span", {
                    children:
                      "Your financial details stay private to your account.",
                  }),
                ],
              }),
              p.jsx("p", {
                className: "fine-print",
                children:
                  "Educational decision support only. No guaranteed returns. Not a substitute for a qualified financial adviser.",
              }),
            ],
          }),
          p.jsxs("div", {
            className: "auth-bottom",
            children: [
              p.jsx("span", { children: "DESIGNED FOR STEADY PROGRESS" }),
              p.jsx("span", { children: "© 2026 AI INVESTMENT PLANNER" }),
            ],
          }),
        ],
      }),
    ],
  });
}
function __({ profile: s, onSaved: e, onCancel: n }) {
  const [r, o] = q.useState(s || Wf),
    [a, c] = q.useState(!1),
    [d, h] = q.useState(""),
    [m, y] = q.useState({});
  q.useEffect(() => {
    o(s || Wf);
  }, [s]);
  const x = (S, b) => o((j) => ({ ...j, [S]: b })),
    _ = (S) =>
      x(
        "preferences",
        r.preferences.includes(S)
          ? r.preferences.filter((b) => b !== S)
          : [...r.preferences, S],
      );
  async function k(S) {
    (S.preventDefault(), c(!0), h(""), y({}));
    try {
      const b = await tn("/profile", {
        method: "PUT",
        body: JSON.stringify(r),
      });
      e(b.profile);
    } catch (b) {
      (h(b.message), y(b.fields || {}));
    } finally {
      c(!1);
    }
  }
  return p.jsxs("form", {
    className: "profile-form",
    onSubmit: k,
    children: [
      p.jsxs("div", {
        className: "form-heading",
        children: [
          p.jsxs("div", {
            children: [
              p.jsx("span", {
                className: "section-kicker",
                children: "YOUR STARTING POINT",
              }),
              p.jsx("h2", { children: "Let’s shape your plan." }),
              p.jsx("p", {
                className: "muted",
                children:
                  "A few details help make this plan relevant to your goals.",
              }),
            ],
          }),
          s &&
            p.jsx("button", {
              type: "button",
              className: "text-button",
              onClick: n,
              children: "Cancel",
            }),
        ],
      }),
      d &&
        p.jsx("div", { className: "notice error", role: "alert", children: d }),
      p.jsxs("div", {
        className: "form-grid",
        children: [
          p.jsxs("label", {
            children: [
              "Age ",
              p.jsx("span", { className: "required", children: "*" }),
              p.jsx("input", {
                type: "number",
                min: "18",
                max: "100",
                required: !0,
                value: r.age,
                onChange: (S) => x("age", S.target.value),
                placeholder: "e.g. 34",
              }),
              m.age &&
                p.jsx("small", { className: "field-error", children: m.age }),
            ],
          }),
          p.jsxs("label", {
            children: [
              "Annual income ",
              p.jsx("span", { className: "required", children: "*" }),
              p.jsxs("div", {
                className: "input-unit",
                children: [
                  p.jsx("span", { children: "$" }),
                  p.jsx("input", {
                    type: "number",
                    min: "0",
                    step: "100",
                    required: !0,
                    value: r.income,
                    onChange: (S) => x("income", S.target.value),
                    placeholder: "e.g. 85000",
                  }),
                ],
              }),
              m.income &&
                p.jsx("small", {
                  className: "field-error",
                  children: m.income,
                }),
              p.jsx("small", {
                children: "Before tax, in your local currency.",
              }),
            ],
          }),
          p.jsxs("label", {
            children: [
              "Monthly amount to invest ",
              p.jsx("span", { className: "required", children: "*" }),
              p.jsxs("div", {
                className: "input-unit",
                children: [
                  p.jsx("span", { children: "$" }),
                  p.jsx("input", {
                    type: "number",
                    min: "0",
                    step: "10",
                    required: !0,
                    value: r.monthly_investment,
                    onChange: (S) => x("monthly_investment", S.target.value),
                    placeholder: "e.g. 500",
                  }),
                ],
              }),
              m.monthly_investment &&
                p.jsx("small", {
                  className: "field-error",
                  children: m.monthly_investment,
                }),
              p.jsx("small", {
                children: "Only include an amount that feels affordable.",
              }),
            ],
          }),
          p.jsxs("label", {
            children: [
              "Time horizon ",
              p.jsx("span", { className: "required", children: "*" }),
              p.jsxs("div", {
                className: "input-unit suffix",
                children: [
                  p.jsx("input", {
                    type: "number",
                    min: "1",
                    max: "70",
                    required: !0,
                    value: r.horizon,
                    onChange: (S) => x("horizon", S.target.value),
                  }),
                  p.jsx("span", { children: "years" }),
                ],
              }),
              m.horizon &&
                p.jsx("small", {
                  className: "field-error",
                  children: m.horizon,
                }),
              p.jsx("small", {
                children: "When you expect to need this money.",
              }),
            ],
          }),
        ],
      }),
      p.jsx("div", { className: "form-divider" }),
      p.jsxs("div", {
        className: "field-block",
        children: [
          p.jsxs("label", {
            className: "field-title",
            htmlFor: "goal",
            children: [
              "What are you planning for? ",
              p.jsx("span", { className: "required", children: "*" }),
            ],
          }),
          p.jsx("p", {
            className: "field-help",
            children:
              "Your goal helps frame the time and flexibility of your plan.",
          }),
          p.jsx("div", {
            className: "goal-options",
            children: [
              ["retirement", "◷", "Retirement"],
              ["education", "⌂", "Education"],
              ["home", "⌑", "A home"],
              ["other", "✳", "Something else"],
            ].map(([S, b, j]) =>
              p.jsxs(
                "button",
                {
                  type: "button",
                  className: `goal-option ${r.goal === S ? "selected" : ""}`,
                  onClick: () => x("goal", S),
                  children: [
                    p.jsx("span", { className: "goal-icon", children: b }),
                    p.jsx("span", { children: j }),
                    p.jsx("span", { className: "radio-dot" }),
                  ],
                },
                S,
              ),
            ),
          }),
          m.goal &&
            p.jsx("small", { className: "field-error", children: m.goal }),
        ],
      }),
      p.jsxs("div", {
        className: "field-block",
        children: [
          p.jsxs("span", {
            className: "field-title",
            children: [
              "How do you feel about investment ups and downs? ",
              p.jsx("span", { className: "required", children: "*" }),
            ],
          }),
          p.jsx("p", {
            className: "field-help",
            children:
              "There’s no wrong answer. This is a starting point, not a prediction.",
          }),
          p.jsx("div", {
            className: "risk-options",
            children: [
              [
                "low",
                "Prefer steadier",
                "I’d rather limit swings, even if growth is slower.",
              ],
              [
                "balanced",
                "A balance",
                "I can accept some ups and downs for potential growth.",
              ],
              [
                "high",
                "Comfortable with swings",
                "I can tolerate larger changes over time.",
              ],
            ].map(([S, b, j]) =>
              p.jsxs(
                "button",
                {
                  type: "button",
                  className: `risk-option ${r.risk_preference === S ? "selected" : ""}`,
                  onClick: () => x("risk_preference", S),
                  children: [
                    p.jsx("span", { className: "radio-dot" }),
                    p.jsxs("span", {
                      children: [
                        p.jsx("b", { children: b }),
                        p.jsx("small", { children: j }),
                      ],
                    }),
                  ],
                },
                S,
              ),
            ),
          }),
        ],
      }),
      p.jsxs("div", {
        className: "field-block",
        children: [
          p.jsx("span", {
            className: "field-title",
            children: "Any categories you’d like to explore?",
          }),
          p.jsx("p", {
            className: "field-help",
            children:
              "Optional. Your selections are considered in the suggested mix.",
          }),
          p.jsx("div", {
            className: "chip-options",
            children: [
              ["stocks", "Stocks"],
              ["mutual_funds", "Mutual funds"],
              ["bonds", "Bonds"],
              ["gold", "Gold"],
              ["fixed_deposits", "Fixed deposits"],
              ["cash", "Cash / savings"],
            ].map(([S, b]) =>
              p.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => _(S),
                  className: `choice-chip ${r.preferences.includes(S) ? "selected" : ""}`,
                  children: [r.preferences.includes(S) ? "✓ " : "+ ", b],
                },
                S,
              ),
            ),
          }),
        ],
      }),
      p.jsxs("div", {
        className: "form-actions",
        children: [
          p.jsxs("span", {
            children: [
              p.jsx("span", { className: "required", children: "*" }),
              " Required fields",
            ],
          }),
          p.jsxs("button", {
            className: "button primary",
            disabled: a,
            children: [
              a
                ? "Preparing your plan…"
                : s
                  ? "Save changes & update plan"
                  : "Review & build my plan",
              " ",
              p.jsx("span", { children: "↗" }),
            ],
          }),
        ],
      }),
    ],
  });
}
function k_({
  user: s,
  initialPlan: e,
  savedPlans: n = [],
  onPlanSaved: r,
  onEdit: o,
  onLogout: a,
}) {
  const [c, d] = q.useState(e),
    [h, m] = q.useState("overview"),
    [y, x] = q.useState(!1),
    [_, k] = q.useState(""),
    [S, b] = q.useState(""),
    j = q.useRef(!1);
  async function T() {
    (x(!0), k(""));
    try {
      const R = await tn("/plans", { method: "POST" }),
        F = { id: R.id, plan: R.plan, created_at: R.created_at };
      (d(F),
        r == null ||
          r({ id: R.id, created_at: R.created_at, goal: R.plan.goal_label }),
        m("overview"));
    } catch (R) {
      k(R.message);
    } finally {
      x(!1);
    }
  }
  q.useEffect(() => {
    !c &&
      !j.current &&
      ((j.current = !0),
      n.length
        ? tn(`/plans/${n[0].id}`)
            .then(d)
            .catch(() => T())
        : T());
  }, []);
  async function I(R) {
    (x(!0), k(""));
    try {
      const F = await tn(`/plans/${R}`);
      (d(F), b(F.feedback || ""), m("overview"));
    } catch (F) {
      k(F.message);
    } finally {
      x(!1);
    }
  }
  const A = c == null ? void 0 : c.plan,
    W = q.useMemo(
      () =>
        A
          ? {
              labels: A.allocation.map((R) => R.name),
              datasets: [
                {
                  data: A.allocation.map((R) => R.percent),
                  backgroundColor: ic,
                  borderWidth: 0,
                  hoverOffset: 5,
                },
              ],
            }
          : null,
      [A],
    );
  async function z(R) {
    try {
      (await tn(`/plans/${c.id}/feedback`, {
        method: "POST",
        body: JSON.stringify({ feedback: R }),
      }),
        b(R));
    } catch (F) {
      k(F.message);
    }
  }
  if (!A)
    return p.jsxs("div", {
      className: "loading-panel",
      children: [
        p.jsx("div", { className: "spinner" }),
        p.jsx("h2", {
          children: y ? "Building your plan…" : "Your plan is getting ready",
        }),
        p.jsx("p", {
          children:
            _ ||
            "We’re organizing your goals and preferences into a clear starting point.",
        }),
        !y &&
          p.jsx("button", {
            className: "button primary",
            onClick: T,
            children: "Try again",
          }),
      ],
    });
  const U = c.created_at
    ? new Date(c.created_at).toLocaleDateString(void 0, {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : "Just now";
  return p.jsxs(p.Fragment, {
    children: [
      p.jsxs("div", {
        className: "dash-welcome",
        children: [
          p.jsxs("div", {
            children: [
              p.jsxs("span", {
                className: "section-kicker",
                children: ["YOUR PLAN · ", U.toUpperCase()],
              }),
              p.jsxs("h1", {
                children: [
                  "A little more clarity,",
                  p.jsx("br", { className: "mobile-break" }),
                  " ",
                  p.jsxs("em", { children: [s.email.split("@")[0], "."] }),
                ],
              }),
              p.jsxs("p", {
                children: [
                  "A considered starting point for your ",
                  A.goal_label.toLowerCase(),
                  " goal.",
                ],
              }),
            ],
          }),
          p.jsxs("div", {
            className: "welcome-actions",
            children: [
              n.length > 1 &&
                p.jsxs("label", {
                  className: "history-select",
                  children: [
                    "Saved plans",
                    p.jsx("select", {
                      "aria-label": "Open a saved plan",
                      value: c.id,
                      onChange: (R) => I(R.target.value),
                      children: n.map((R) =>
                        p.jsxs(
                          "option",
                          {
                            value: R.id,
                            children: [
                              new Date(R.created_at).toLocaleDateString(),
                              " · ",
                              R.goal || "Plan",
                            ],
                          },
                          R.id,
                        ),
                      ),
                    }),
                  ],
                }),
              p.jsxs("button", {
                className: "button outline",
                onClick: o,
                children: ["✎ ", p.jsx("span", { children: "Edit profile" })],
              }),
            ],
          }),
        ],
      }),
      _ &&
        p.jsx("div", { className: "notice error", role: "alert", children: _ }),
      p.jsxs("div", {
        className: "tab-row",
        role: "tablist",
        children: [
          p.jsx("button", {
            role: "tab",
            "aria-selected": h === "overview",
            className: h === "overview" ? "active" : "",
            onClick: () => m("overview"),
            children: "Overview",
          }),
          p.jsx("button", {
            role: "tab",
            "aria-selected": h === "markets",
            className: h === "markets" ? "active" : "",
            onClick: () => m("markets"),
            children: "Market & Invest",
          }),
          p.jsx("button", {
            role: "tab",
            "aria-selected": h === "report",
            className: h === "report" ? "active" : "",
            onClick: () => m("report"),
            children: "Plan report",
          }),
        ],
      }),
      h === "overview"
        ? p.jsxs(p.Fragment, {
            children: [
              p.jsxs("div", {
                className: "summary-grid",
                children: [
                  p.jsxs("div", {
                    className: "summary-card goal-card",
                    children: [
                      p.jsxs("div", {
                        className: "card-top",
                        children: [
                          p.jsx("span", { children: "YOUR FOCUS" }),
                          p.jsx("span", {
                            className: "round-icon",
                            children: "↗",
                          }),
                        ],
                      }),
                      p.jsx("div", {
                        className: "summary-value",
                        children: A.goal_label,
                      }),
                      p.jsxs("div", {
                        className: "summary-sub",
                        children: ["A ", A.horizon, "-year time horizon"],
                      }),
                      p.jsx("div", { className: "card-rule" }),
                      p.jsxs("div", {
                        className: "summary-meta",
                        children: [
                          p.jsx("span", { children: "Monthly contribution" }),
                          p.jsx("b", { children: gn(A.monthly_investment) }),
                        ],
                      }),
                    ],
                  }),
                  p.jsxs("div", {
                    className: "summary-card risk-card",
                    children: [
                      p.jsxs("div", {
                        className: "card-top",
                        children: [
                          p.jsx("span", { children: "RISK PROFILE" }),
                          p.jsx("span", { className: "risk-pip" }),
                        ],
                      }),
                      p.jsx("div", {
                        className: "summary-value capitalize",
                        children: A.risk.category,
                      }),
                      p.jsx("div", {
                        className: "risk-meter",
                        children: p.jsx("span", {
                          style: { width: `${A.risk.score}%` },
                        }),
                      }),
                      p.jsxs("div", {
                        className: "meter-labels",
                        children: [
                          p.jsx("span", { children: "Steadier" }),
                          p.jsx("span", { children: "More fluctuation" }),
                        ],
                      }),
                      p.jsxs("div", {
                        className: "summary-sub score-note",
                        children: [
                          "Baseline score ",
                          A.risk.score,
                          " / 100 · a guide, not a forecast",
                        ],
                      }),
                    ],
                  }),
                  p.jsxs("div", {
                    className: "summary-card estimate-card",
                    children: [
                      p.jsxs("div", {
                        className: "card-top",
                        children: [
                          p.jsx("span", { children: "RETURN OUTLOOK" }),
                          p.jsx("span", {
                            className: "round-icon soft",
                            children: "?",
                          }),
                        ],
                      }),
                      p.jsx("div", {
                        className: "summary-value unavailable",
                        children: "Not estimated",
                      }),
                      p.jsx("div", {
                        className: "summary-sub",
                        children: A.return_note,
                      }),
                      p.jsx("div", {
                        className: "estimate-label",
                        children: "NO MARKET DATA CONNECTED",
                      }),
                    ],
                  }),
                ],
              }),
              p.jsxs("div", {
                className: "dashboard-columns",
                children: [
                  p.jsxs("section", {
                    className: "panel allocation-panel",
                    children: [
                      p.jsxs("div", {
                        className: "panel-heading",
                        children: [
                          p.jsxs("div", {
                            children: [
                              p.jsx("span", {
                                className: "section-kicker",
                                children: "A SUGGESTED STARTING MIX",
                              }),
                              p.jsx("h2", {
                                children: "Where your money could go",
                              }),
                            ],
                          }),
                          p.jsxs("span", {
                            className: "sample-pill",
                            children: [p.jsx("i", {}), " EDUCATIONAL"],
                          }),
                        ],
                      }),
                      p.jsx("p", {
                        className: "panel-intro",
                        children:
                          "A diversified example shaped by your time horizon and risk comfort.",
                      }),
                      p.jsxs("div", {
                        className: "allocation-body",
                        children: [
                          p.jsxs("div", {
                            className: "chart-wrap",
                            children: [
                              p.jsx(g_, {
                                data: W,
                                options: {
                                  cutout: "74%",
                                  plugins: {
                                    legend: { display: !1 },
                                    tooltip: {
                                      callbacks: {
                                        label: (R) => ` ${R.label}: ${R.raw}%`,
                                      },
                                    },
                                  },
                                },
                              }),
                              p.jsxs("div", {
                                className: "chart-center",
                                children: [
                                  p.jsx("span", { children: "MONTHLY" }),
                                  p.jsx("b", {
                                    children: gn(A.monthly_investment),
                                  }),
                                  p.jsx("small", { children: "contribution" }),
                                ],
                              }),
                            ],
                          }),
                          p.jsx("div", {
                            className: "allocation-list",
                            children: A.allocation.map((R, F) =>
                              p.jsxs(
                                "div",
                                {
                                  className: "allocation-item",
                                  children: [
                                    p.jsx("span", {
                                      className: "alloc-dot",
                                      style: { background: ic[F % ic.length] },
                                    }),
                                    p.jsxs("span", {
                                      className: "alloc-name",
                                      children: [
                                        R.name,
                                        p.jsxs("small", {
                                          children: [R.risk, " volatility"],
                                        }),
                                      ],
                                    }),
                                    p.jsxs("span", {
                                      className: "alloc-percent",
                                      children: [R.percent, "%"],
                                    }),
                                  ],
                                },
                                R.id,
                              ),
                            ),
                          }),
                        ],
                      }),
                      p.jsx("div", {
                        className: "allocation-table-wrap",
                        children: p.jsxs("table", {
                          className: "allocation-table",
                          children: [
                            p.jsx("thead", {
                              children: p.jsxs("tr", {
                                children: [
                                  p.jsx("th", { children: "Category" }),
                                  p.jsx("th", { children: "Suggested share" }),
                                  p.jsx("th", { children: "Monthly example" }),
                                ],
                              }),
                            }),
                            p.jsx("tbody", {
                              children: A.allocation.map((R) =>
                                p.jsxs(
                                  "tr",
                                  {
                                    children: [
                                      p.jsx("td", { children: R.name }),
                                      p.jsxs("td", {
                                        children: [R.percent, "%"],
                                      }),
                                      p.jsx("td", {
                                        children: gn(R.monthly_amount),
                                      }),
                                    ],
                                  },
                                  R.id,
                                ),
                              ),
                            }),
                            p.jsx("tfoot", {
                              children: p.jsxs("tr", {
                                children: [
                                  p.jsx("td", { children: "Total" }),
                                  p.jsxs("td", {
                                    children: [
                                      A.allocation
                                        .reduce((R, F) => R + F.percent, 0)
                                        .toFixed(2)
                                        .replace(/0+$/, "")
                                        .replace(/\.$/, ""),
                                      "%",
                                    ],
                                  }),
                                  p.jsx("td", {
                                    children: gn(A.monthly_investment),
                                  }),
                                ],
                              }),
                            }),
                          ],
                        }),
                      }),
                      p.jsx("p", {
                        className: "caption",
                        children:
                          "Dollar amounts use the currency symbol as a formatting example. Enter your local currency values when using the planner.",
                      }),
                    ],
                  }),
                  p.jsxs("aside", {
                    className: "side-stack",
                    children: [
                      p.jsxs("section", {
                        className: "panel risk-explain",
                        children: [
                          p.jsx("span", {
                            className: "section-kicker",
                            children: "UNDERSTANDING YOUR RISK",
                          }),
                          p.jsx("h3", { children: "Why this profile?" }),
                          p.jsx("p", {
                            className: "panel-intro",
                            children:
                              "Your category reflects a simple, transparent scoring guide.",
                          }),
                          p.jsx("ul", {
                            className: "factor-list",
                            children: A.risk.factors.map((R, F) =>
                              p.jsxs(
                                "li",
                                {
                                  children: [
                                    p.jsx("span", {
                                      children: String(F + 1).padStart(2, "0"),
                                    }),
                                    R,
                                  ],
                                },
                                F,
                              ),
                            ),
                          }),
                          p.jsxs("div", {
                            className: "info-note",
                            children: [
                              p.jsx("b", { children: "Remember" }),
                              p.jsx("p", {
                                children:
                                  "Risk describes how much an investment may fluctuate. It does not predict a result or mean a loss cannot happen.",
                              }),
                            ],
                          }),
                        ],
                      }),
                      p.jsxs("section", {
                        className: "panel why-panel",
                        children: [
                          p.jsx("span", {
                            className: "section-kicker",
                            children: "THE REASONING",
                          }),
                          p.jsx("h3", { children: "How we built this mix" }),
                          p.jsx("ul", {
                            className: "plain-list",
                            children: A.reasons.map((R, F) =>
                              p.jsxs(
                                "li",
                                {
                                  children: [
                                    p.jsx("span", { children: "↗" }),
                                    R,
                                  ],
                                },
                                F,
                              ),
                            ),
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              p.jsxs("div", {
                className: "feedback-bar",
                children: [
                  p.jsxs("div", {
                    children: [
                      p.jsx("b", { children: "Does this plan feel useful?" }),
                      p.jsx("span", {
                        children:
                          "Your circumstances and available data can change recommendations over time.",
                      }),
                    ],
                  }),
                  p.jsxs("div", {
                    className: "feedback-actions",
                    children: [
                      p.jsx("button", {
                        className: `feedback-btn ${S === "helpful" ? "chosen" : ""}`,
                        onClick: () => z("helpful"),
                        children: "👍 Helpful",
                      }),
                     
                      p.jsxs("button", {
                        className: "button primary",
                        onClick: T,
                        disabled: y,
                        children: [y ? "Updating…" : "Regenerate plan", " ↗"],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          })
        : h === "markets"
          ? p.jsx(v_, { api: tn, plan: c ? { id: c.id, ...A } : null })
          : p.jsx(S_, { plan: A, date: U }),
    ],
  });
}
function S_({ plan: s, date: e }) {
  const n = s.profile || {};
  return p.jsxs("div", {
    className: "report-wrap",
    children: [
      p.jsxs("div", {
        className: "report-actions",
        children: [
          p.jsxs("span", { children: ["Saved report · ", e] }),
          p.jsxs("button", {
            className: "button primary",
            onClick: () => window.print(),
            children: ["↓ ", p.jsx("span", { children: "Print / save PDF" })],
          }),
        ],
      }),
      p.jsxs("article", {
        className: "report-sheet",
        children: [
          p.jsxs("header", {
            className: "report-head",
            children: [
              p.jsx(tr, {}),
              p.jsx("span", { children: "PERSONAL INVESTMENT PLAN" }),
            ],
          }),
          p.jsxs("div", {
            className: "report-title",
            children: [
              p.jsx("span", {
                className: "section-kicker",
                children: "A CLEARER VIEW OF WHAT’S NEXT",
              }),
              p.jsxs("h1", {
                children: [
                  "Your planning",
                  p.jsx("br", {}),
                  p.jsx("em", { children: "snapshot." }),
                ],
              }),
              p.jsxs("p", {
                children: ["Prepared ", e, " · Educational decision support"],
              }),
            ],
          }),
          p.jsxs("div", {
            className: "report-highlight",
            children: [
              p.jsxs("div", {
                children: [
                  p.jsx("small", { children: "YOUR GOAL" }),
                  p.jsx("b", { children: s.goal_label }),
                ],
              }),
              p.jsxs("div", {
                children: [
                  p.jsx("small", { children: "TIME HORIZON" }),
                  p.jsxs("b", { children: [s.horizon, " years"] }),
                ],
              }),
              p.jsxs("div", {
                children: [
                  p.jsx("small", { children: "RISK PROFILE" }),
                  p.jsx("b", {
                    className: "capitalize",
                    children: s.risk.category,
                  }),
                ],
              }),
              p.jsxs("div", {
                children: [
                  p.jsx("small", { children: "MONTHLY INVESTMENT" }),
                  p.jsx("b", { children: gn(s.monthly_investment) }),
                ],
              }),
            ],
          }),
          p.jsxs("section", {
            className: "report-section",
            children: [
              p.jsx("span", {
                className: "section-kicker",
                children: "YOUR FINANCIAL PROFILE",
              }),
              p.jsx("h2", { children: "The information behind this plan" }),
              p.jsxs("div", {
                className: "profile-summary",
                children: [
                  p.jsxs("div", {
                    children: [
                      p.jsx("small", { children: "Age" }),
                      p.jsx("b", { children: n.age ?? "—" }),
                    ],
                  }),
                  p.jsxs("div", {
                    children: [
                      p.jsx("small", { children: "Annual income" }),
                      p.jsx("b", {
                        children: n.income != null ? gn(n.income) : "—",
                      }),
                    ],
                  }),
                  p.jsxs("div", {
                    children: [
                      p.jsx("small", { children: "Stated risk preference" }),
                      p.jsx("b", {
                        className: "capitalize",
                        children: n.risk_preference || "—",
                      }),
                    ],
                  }),
                  p.jsxs("div", {
                    children: [
                      p.jsx("small", { children: "Categories to explore" }),
                      p.jsx("b", {
                        children:
                          (n.preferences || [])
                            .map(
                              (r) =>
                                ({
                                  stocks: "Stocks",
                                  mutual_funds: "Mutual funds",
                                  bonds: "Bonds",
                                  gold: "Gold",
                                  fixed_deposits: "Fixed deposits",
                                  cash: "Cash / savings",
                                })[r] || r,
                            )
                            .join(", ") || "No preference selected",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          p.jsxs("section", {
            className: "report-section",
            children: [
              p.jsx("span", {
                className: "section-kicker",
                children: "01 — SUGGESTED ALLOCATION",
              }),
              p.jsx("h2", { children: "A diversified example mix" }),
              p.jsxs("table", {
                className: "allocation-table report-table",
                children: [
                  p.jsx("thead", {
                    children: p.jsxs("tr", {
                      children: [
                        p.jsx("th", { children: "Investment category" }),
                        p.jsx("th", { children: "Allocation" }),
                        p.jsx("th", { children: "Monthly example" }),
                      ],
                    }),
                  }),
                  p.jsx("tbody", {
                    children: s.allocation.map((r) =>
                      p.jsxs(
                        "tr",
                        {
                          children: [
                            p.jsxs("td", {
                              children: [
                                p.jsx("b", { children: r.name }),
                                p.jsx("small", { children: r.description }),
                              ],
                            }),
                            p.jsxs("td", { children: [r.percent, "%"] }),
                            p.jsx("td", { children: gn(r.monthly_amount) }),
                          ],
                        },
                        r.id,
                      ),
                    ),
                  }),
                  p.jsx("tfoot", {
                    children: p.jsxs("tr", {
                      children: [
                        p.jsx("td", {
                          children: "Total suggested contribution",
                        }),
                        p.jsx("td", { children: "100%" }),
                        p.jsx("td", { children: gn(s.monthly_investment) }),
                      ],
                    }),
                  }),
                ],
              }),
            ],
          }),
          p.jsxs("section", {
            className: "report-section report-two",
            children: [
              p.jsxs("div", {
                children: [
                  p.jsx("span", {
                    className: "section-kicker",
                    children: "02 — RISK CONTEXT",
                  }),
                  p.jsxs("h2", {
                    children: [
                      s.risk.category,
                      " · score ",
                      s.risk.score,
                      "/100",
                    ],
                  }),
                  p.jsx("ul", {
                    className: "plain-list",
                    children: s.risk.factors.map((r, o) =>
                      p.jsxs(
                        "li",
                        { children: [p.jsx("span", { children: "↗" }), r] },
                        o,
                      ),
                    ),
                  }),
                ],
              }),
              p.jsxs("div", {
                children: [
                  p.jsx("span", {
                    className: "section-kicker",
                    children: "03 — RETURN INFORMATION",
                  }),
                  p.jsx("h2", { children: "No projection included" }),
                  p.jsx("p", { children: s.return_note }),
                  p.jsx("p", {
                    children:
                      "Investment values can rise or fall. Past performance, where known, does not guarantee future results.",
                  }),
                ],
              }),
            ],
          }),
          p.jsxs("section", {
            className: "report-section",
            children: [
              p.jsx("span", {
                className: "section-kicker",
                children: "04 — PLAN SUMMARY",
              }),
              p.jsx("h2", { children: "A starting point, made for review" }),
              p.jsxs("p", {
                children: [
                  "This plan organizes a ",
                  s.monthly_investment ? gn(s.monthly_investment) : "monthly",
                  " contribution around your ",
                  s.goal_label.toLowerCase(),
                  " goal over ",
                  s.horizon,
                  " years. The suggested allocation is a transparent, rule-based educational example that considers the stated risk preference, age, income, time horizon, and selected categories.",
                ],
              }),
              p.jsx("p", {
                children:
                  "Review affordability, emergency savings, debt, taxes, fees, local regulations, and product details before making decisions. Consider speaking with a qualified financial adviser.",
              }),
            ],
          }),
          p.jsxs("footer", {
            className: "report-disclaimer",
            children: [
              p.jsx("b", { children: "Important information" }),
              p.jsx("p", {
                children:
                  "This tool provides educational decision support only. It does not provide guaranteed returns, personalized regulated financial advice, or a recommendation to buy or sell a specific product. The allocation is not based on live or historical market data. Your circumstances and investment risks may change.",
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function w_() {
  const [s, e] = q.useState(null),
    [n, r] = q.useState(null),
    [o, a] = q.useState([]),
    [c, d] = q.useState(null),
    [h, m] = q.useState("dashboard"),
    [y, x] = q.useState(!0),
    [_, k] = q.useState("");
  q.useEffect(() => {
    tn("/me")
      .then((T) => {
        T.user &&
          (e(T.user),
          r(T.profile),
          a(T.plans || []),
          m(T.profile ? "dashboard" : "profile"));
      })
      .catch(() => {})
      .finally(() => x(!1));
  }, []);
  function S(T) {
    (e(T), m("profile"));
  }
  async function b() {
    (await tn("/logout", { method: "POST" }).catch(() => {}),
      e(null),
      r(null),
      d(null),
      m("dashboard"));
  }
  async function j(T) {
    (r(T),
      k("Your profile is saved. We’re preparing an updated plan."),
      setTimeout(() => k(""), 4500));
    try {
      const I = await tn("/plans", { method: "POST" });
      (d({ id: I.id, plan: I.plan, created_at: I.created_at }),
        a((A) => [
          { id: I.id, created_at: I.created_at, goal: I.plan.goal_label },
          ...A,
        ]));
    } catch {
      d(null);
    } finally {
      m("dashboard");
    }
  }
  return y
    ? p.jsxs("div", {
        className: "app-loading",
        children: [p.jsx(tr, {}), p.jsx("div", { className: "spinner" })],
      })
    : s
      ? p.jsxs("div", {
          className: "app-shell",
          children: [
            p.jsxs("header", {
              className: "topbar",
              children: [
                p.jsx(tr, {}),
                p.jsxs("nav", {
                  className: "top-nav",
                  children: [
                    p.jsx("button", {
                      className: h === "dashboard" ? "active" : "",
                      onClick: () => m("dashboard"),
                      children: "My plan",
                    }),
                    p.jsx("button", {
                      className: h === "profile" ? "active" : "",
                      onClick: () => m("profile"),
                      children: "My profile",
                    }),
                  ],
                }),
                p.jsxs("div", {
                  className: "top-account",
                  children: [
                    p.jsx("span", {
                      className: "avatar",
                      children: s.email[0].toUpperCase(),
                    }),
                    p.jsx("span", {
                      className: "account-email",
                      children: s.email,
                    }),
                    p.jsxs("button", {
                      className: "logout",
                      onClick: b,
                      children: ["Sign out ", p.jsx("span", { children: "↗" })],
                    }),
                  ],
                }),
              ],
            }),
            p.jsxs("main", {
              className: "main-content",
              children: [
                _ &&
                  p.jsxs("div", {
                    className: "notice success",
                    children: ["✓ ", _],
                  }),
                h === "profile"
                  ? p.jsx(__, {
                      profile: n,
                      onSaved: j,
                      onCancel: () => m("dashboard"),
                    })
                  : p.jsx(
                      k_,
                      {
                        user: s,
                        initialPlan: c,
                        savedPlans: o,
                        onPlanSaved: (T) => a((I) => [T, ...I]),
                        onEdit: () => m("profile"),
                        onLogout: b,
                      },
                      n ? JSON.stringify(n) : "empty",
                    ),
              ],
            }),
            p.jsxs("footer", {
              className: "site-footer",
              children: [
                p.jsxs("div", {
                  children: [
                    p.jsx(tr, { compact: !0 }),
                    p.jsx("span", {
                      children: "Plan thoughtfully. Move at your pace.",
                    }),
                  ],
                }),
                p.jsx("span", {
                  children:
                    "Educational decision support only · No guaranteed returns",
                }),
              ],
            }),
          ],
        })
      : p.jsx(x_, { onAuth: S });
}
Ug.createRoot(document.getElementById("root")).render(
  p.jsx(Vf.StrictMode, { children: p.jsx(w_, {}) }),
);
