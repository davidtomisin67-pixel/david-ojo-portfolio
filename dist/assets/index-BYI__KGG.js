(function () {
  const j = document.createElement("link").relList;
  if (j && j.supports && j.supports("modulepreload")) return;
  for (const D of document.querySelectorAll('link[rel="modulepreload"]')) oe(D);
  new MutationObserver((D) => {
    for (const V of D)
      if (V.type === "childList")
        for (const ue of V.addedNodes)
          ue.tagName === "LINK" && ue.rel === "modulepreload" && oe(ue);
  }).observe(document, { childList: !0, subtree: !0 });
  function h(D) {
    const V = {};
    return (
      D.integrity && (V.integrity = D.integrity),
      D.referrerPolicy && (V.referrerPolicy = D.referrerPolicy),
      D.crossOrigin === "use-credentials"
        ? (V.credentials = "include")
        : D.crossOrigin === "anonymous"
          ? (V.credentials = "omit")
          : (V.credentials = "same-origin"),
      V
    );
  }
  function oe(D) {
    if (D.ep) return;
    D.ep = !0;
    const V = h(D);
    fetch(D.href, V);
  }
})();
function Of(P) {
  return P && P.__esModule && Object.prototype.hasOwnProperty.call(P, "default")
    ? P.default
    : P;
}
var xo = { exports: {} },
  F = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var _s;
function jf() {
  if (_s) return F;
  _s = 1;
  var P = Symbol.for("react.element"),
    j = Symbol.for("react.portal"),
    h = Symbol.for("react.fragment"),
    oe = Symbol.for("react.strict_mode"),
    D = Symbol.for("react.profiler"),
    V = Symbol.for("react.provider"),
    ue = Symbol.for("react.context"),
    de = Symbol.for("react.forward_ref"),
    ae = Symbol.for("react.suspense"),
    Ee = Symbol.for("react.memo"),
    Ke = Symbol.for("react.lazy"),
    ne = Symbol.iterator;
  function K(f) {
    return f === null || typeof f != "object"
      ? null
      : ((f = (ne && f[ne]) || f["@@iterator"]),
        typeof f == "function" ? f : null);
  }
  var tt = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    Te = Object.assign,
    G = {};
  function M(f, y, O) {
    ((this.props = f),
      (this.context = y),
      (this.refs = G),
      (this.updater = O || tt));
  }
  ((M.prototype.isReactComponent = {}),
    (M.prototype.setState = function (f, y) {
      if (typeof f != "object" && typeof f != "function" && f != null)
        throw Error(
          "setState(...): takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, f, y, "setState");
    }),
    (M.prototype.forceUpdate = function (f) {
      this.updater.enqueueForceUpdate(this, f, "forceUpdate");
    }));
  function re() {}
  re.prototype = M.prototype;
  function Ge(f, y, O) {
    ((this.props = f),
      (this.context = y),
      (this.refs = G),
      (this.updater = O || tt));
  }
  var Ae = (Ge.prototype = new re());
  ((Ae.constructor = Ge), Te(Ae, M.prototype), (Ae.isPureReactComponent = !0));
  var Se = Array.isArray,
    nt = Object.prototype.hasOwnProperty,
    ze = { current: null },
    Me = { key: !0, ref: !0, __self: !0, __source: !0 };
  function Xe(f, y, O) {
    var U,
      H = {},
      B = null,
      X = null;
    if (y != null)
      for (U in (y.ref !== void 0 && (X = y.ref),
      y.key !== void 0 && (B = "" + y.key),
      y))
        nt.call(y, U) && !Me.hasOwnProperty(U) && (H[U] = y[U]);
    var $ = arguments.length - 2;
    if ($ === 1) H.children = O;
    else if (1 < $) {
      for (var J = Array($), He = 0; He < $; He++) J[He] = arguments[He + 2];
      H.children = J;
    }
    if (f && f.defaultProps)
      for (U in (($ = f.defaultProps), $)) H[U] === void 0 && (H[U] = $[U]);
    return {
      $$typeof: P,
      type: f,
      key: B,
      ref: X,
      props: H,
      _owner: ze.current,
    };
  }
  function Pt(f, y) {
    return {
      $$typeof: P,
      type: f.type,
      key: y,
      ref: f.ref,
      props: f.props,
      _owner: f._owner,
    };
  }
  function Et(f) {
    return typeof f == "object" && f !== null && f.$$typeof === P;
  }
  function Yt(f) {
    var y = { "=": "=0", ":": "=2" };
    return (
      "$" +
      f.replace(/[=:]/g, function (O) {
        return y[O];
      })
    );
  }
  var dt = /\/+/g;
  function Ve(f, y) {
    return typeof f == "object" && f !== null && f.key != null
      ? Yt("" + f.key)
      : y.toString(36);
  }
  function rt(f, y, O, U, H) {
    var B = typeof f;
    (B === "undefined" || B === "boolean") && (f = null);
    var X = !1;
    if (f === null) X = !0;
    else
      switch (B) {
        case "string":
        case "number":
          X = !0;
          break;
        case "object":
          switch (f.$$typeof) {
            case P:
            case j:
              X = !0;
          }
      }
    if (X)
      return (
        (X = f),
        (H = H(X)),
        (f = U === "" ? "." + Ve(X, 0) : U),
        Se(H)
          ? ((O = ""),
            f != null && (O = f.replace(dt, "$&/") + "/"),
            rt(H, y, O, "", function (He) {
              return He;
            }))
          : H != null &&
            (Et(H) &&
              (H = Pt(
                H,
                O +
                  (!H.key || (X && X.key === H.key)
                    ? ""
                    : ("" + H.key).replace(dt, "$&/") + "/") +
                  f,
              )),
            y.push(H)),
        1
      );
    if (((X = 0), (U = U === "" ? "." : U + ":"), Se(f)))
      for (var $ = 0; $ < f.length; $++) {
        B = f[$];
        var J = U + Ve(B, $);
        X += rt(B, y, O, J, H);
      }
    else if (((J = K(f)), typeof J == "function"))
      for (f = J.call(f), $ = 0; !(B = f.next()).done; )
        ((B = B.value), (J = U + Ve(B, $++)), (X += rt(B, y, O, J, H)));
    else if (B === "object")
      throw (
        (y = String(f)),
        Error(
          "Objects are not valid as a React child (found: " +
            (y === "[object Object]"
              ? "object with keys {" + Object.keys(f).join(", ") + "}"
              : y) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    return X;
  }
  function pt(f, y, O) {
    if (f == null) return f;
    var U = [],
      H = 0;
    return (
      rt(f, U, "", "", function (B) {
        return y.call(O, B, H++);
      }),
      U
    );
  }
  function Re(f) {
    if (f._status === -1) {
      var y = f._result;
      ((y = y()),
        y.then(
          function (O) {
            (f._status === 0 || f._status === -1) &&
              ((f._status = 1), (f._result = O));
          },
          function (O) {
            (f._status === 0 || f._status === -1) &&
              ((f._status = 2), (f._result = O));
          },
        ),
        f._status === -1 && ((f._status = 0), (f._result = y)));
    }
    if (f._status === 1) return f._result.default;
    throw f._result;
  }
  var le = { current: null },
    w = { transition: null },
    R = {
      ReactCurrentDispatcher: le,
      ReactCurrentBatchConfig: w,
      ReactCurrentOwner: ze,
    };
  function C() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return (
    (F.Children = {
      map: pt,
      forEach: function (f, y, O) {
        pt(
          f,
          function () {
            y.apply(this, arguments);
          },
          O,
        );
      },
      count: function (f) {
        var y = 0;
        return (
          pt(f, function () {
            y++;
          }),
          y
        );
      },
      toArray: function (f) {
        return (
          pt(f, function (y) {
            return y;
          }) || []
        );
      },
      only: function (f) {
        if (!Et(f))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return f;
      },
    }),
    (F.Component = M),
    (F.Fragment = h),
    (F.Profiler = D),
    (F.PureComponent = Ge),
    (F.StrictMode = oe),
    (F.Suspense = ae),
    (F.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = R),
    (F.act = C),
    (F.cloneElement = function (f, y, O) {
      if (f == null)
        throw Error(
          "React.cloneElement(...): The argument must be a React element, but you passed " +
            f +
            ".",
        );
      var U = Te({}, f.props),
        H = f.key,
        B = f.ref,
        X = f._owner;
      if (y != null) {
        if (
          (y.ref !== void 0 && ((B = y.ref), (X = ze.current)),
          y.key !== void 0 && (H = "" + y.key),
          f.type && f.type.defaultProps)
        )
          var $ = f.type.defaultProps;
        for (J in y)
          nt.call(y, J) &&
            !Me.hasOwnProperty(J) &&
            (U[J] = y[J] === void 0 && $ !== void 0 ? $[J] : y[J]);
      }
      var J = arguments.length - 2;
      if (J === 1) U.children = O;
      else if (1 < J) {
        $ = Array(J);
        for (var He = 0; He < J; He++) $[He] = arguments[He + 2];
        U.children = $;
      }
      return { $$typeof: P, type: f.type, key: H, ref: B, props: U, _owner: X };
    }),
    (F.createContext = function (f) {
      return (
        (f = {
          $$typeof: ue,
          _currentValue: f,
          _currentValue2: f,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
          _defaultValue: null,
          _globalName: null,
        }),
        (f.Provider = { $$typeof: V, _context: f }),
        (f.Consumer = f)
      );
    }),
    (F.createElement = Xe),
    (F.createFactory = function (f) {
      var y = Xe.bind(null, f);
      return ((y.type = f), y);
    }),
    (F.createRef = function () {
      return { current: null };
    }),
    (F.forwardRef = function (f) {
      return { $$typeof: de, render: f };
    }),
    (F.isValidElement = Et),
    (F.lazy = function (f) {
      return { $$typeof: Ke, _payload: { _status: -1, _result: f }, _init: Re };
    }),
    (F.memo = function (f, y) {
      return { $$typeof: Ee, type: f, compare: y === void 0 ? null : y };
    }),
    (F.startTransition = function (f) {
      var y = w.transition;
      w.transition = {};
      try {
        f();
      } finally {
        w.transition = y;
      }
    }),
    (F.unstable_act = C),
    (F.useCallback = function (f, y) {
      return le.current.useCallback(f, y);
    }),
    (F.useContext = function (f) {
      return le.current.useContext(f);
    }),
    (F.useDebugValue = function () {}),
    (F.useDeferredValue = function (f) {
      return le.current.useDeferredValue(f);
    }),
    (F.useEffect = function (f, y) {
      return le.current.useEffect(f, y);
    }),
    (F.useId = function () {
      return le.current.useId();
    }),
    (F.useImperativeHandle = function (f, y, O) {
      return le.current.useImperativeHandle(f, y, O);
    }),
    (F.useInsertionEffect = function (f, y) {
      return le.current.useInsertionEffect(f, y);
    }),
    (F.useLayoutEffect = function (f, y) {
      return le.current.useLayoutEffect(f, y);
    }),
    (F.useMemo = function (f, y) {
      return le.current.useMemo(f, y);
    }),
    (F.useReducer = function (f, y, O) {
      return le.current.useReducer(f, y, O);
    }),
    (F.useRef = function (f) {
      return le.current.useRef(f);
    }),
    (F.useState = function (f) {
      return le.current.useState(f);
    }),
    (F.useSyncExternalStore = function (f, y, O) {
      return le.current.useSyncExternalStore(f, y, O);
    }),
    (F.useTransition = function () {
      return le.current.useTransition();
    }),
    (F.version = "18.3.1"),
    F
  );
}
var zs;
function Os() {
  return (zs || ((zs = 1), (xo.exports = jf())), xo.exports);
}
var ft = Os();
const a = Of(ft);
var Tl = {},
  _o = { exports: {} },
  Ue = {},
  zo = { exports: {} },
  Po = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Ps;
function Ff() {
  return (
    Ps ||
      ((Ps = 1),
      (function (P) {
        function j(w, R) {
          var C = w.length;
          w.push(R);
          e: for (; 0 < C; ) {
            var f = (C - 1) >>> 1,
              y = w[f];
            if (0 < D(y, R)) ((w[f] = R), (w[C] = y), (C = f));
            else break e;
          }
        }
        function h(w) {
          return w.length === 0 ? null : w[0];
        }
        function oe(w) {
          if (w.length === 0) return null;
          var R = w[0],
            C = w.pop();
          if (C !== R) {
            w[0] = C;
            e: for (var f = 0, y = w.length, O = y >>> 1; f < O; ) {
              var U = 2 * (f + 1) - 1,
                H = w[U],
                B = U + 1,
                X = w[B];
              if (0 > D(H, C))
                B < y && 0 > D(X, H)
                  ? ((w[f] = X), (w[B] = C), (f = B))
                  : ((w[f] = H), (w[U] = C), (f = U));
              else if (B < y && 0 > D(X, C)) ((w[f] = X), (w[B] = C), (f = B));
              else break e;
            }
          }
          return R;
        }
        function D(w, R) {
          var C = w.sortIndex - R.sortIndex;
          return C !== 0 ? C : w.id - R.id;
        }
        if (
          typeof performance == "object" &&
          typeof performance.now == "function"
        ) {
          var V = performance;
          P.unstable_now = function () {
            return V.now();
          };
        } else {
          var ue = Date,
            de = ue.now();
          P.unstable_now = function () {
            return ue.now() - de;
          };
        }
        var ae = [],
          Ee = [],
          Ke = 1,
          ne = null,
          K = 3,
          tt = !1,
          Te = !1,
          G = !1,
          M = typeof setTimeout == "function" ? setTimeout : null,
          re = typeof clearTimeout == "function" ? clearTimeout : null,
          Ge = typeof setImmediate < "u" ? setImmediate : null;
        typeof navigator < "u" &&
          navigator.scheduling !== void 0 &&
          navigator.scheduling.isInputPending !== void 0 &&
          navigator.scheduling.isInputPending.bind(navigator.scheduling);
        function Ae(w) {
          for (var R = h(Ee); R !== null; ) {
            if (R.callback === null) oe(Ee);
            else if (R.startTime <= w)
              (oe(Ee), (R.sortIndex = R.expirationTime), j(ae, R));
            else break;
            R = h(Ee);
          }
        }
        function Se(w) {
          if (((G = !1), Ae(w), !Te))
            if (h(ae) !== null) ((Te = !0), Re(nt));
            else {
              var R = h(Ee);
              R !== null && le(Se, R.startTime - w);
            }
        }
        function nt(w, R) {
          ((Te = !1), G && ((G = !1), re(Xe), (Xe = -1)), (tt = !0));
          var C = K;
          try {
            for (
              Ae(R), ne = h(ae);
              ne !== null && (!(ne.expirationTime > R) || (w && !Yt()));
            ) {
              var f = ne.callback;
              if (typeof f == "function") {
                ((ne.callback = null), (K = ne.priorityLevel));
                var y = f(ne.expirationTime <= R);
                ((R = P.unstable_now()),
                  typeof y == "function"
                    ? (ne.callback = y)
                    : ne === h(ae) && oe(ae),
                  Ae(R));
              } else oe(ae);
              ne = h(ae);
            }
            if (ne !== null) var O = !0;
            else {
              var U = h(Ee);
              (U !== null && le(Se, U.startTime - R), (O = !1));
            }
            return O;
          } finally {
            ((ne = null), (K = C), (tt = !1));
          }
        }
        var ze = !1,
          Me = null,
          Xe = -1,
          Pt = 5,
          Et = -1;
        function Yt() {
          return !(P.unstable_now() - Et < Pt);
        }
        function dt() {
          if (Me !== null) {
            var w = P.unstable_now();
            Et = w;
            var R = !0;
            try {
              R = Me(!0, w);
            } finally {
              R ? Ve() : ((ze = !1), (Me = null));
            }
          } else ze = !1;
        }
        var Ve;
        if (typeof Ge == "function")
          Ve = function () {
            Ge(dt);
          };
        else if (typeof MessageChannel < "u") {
          var rt = new MessageChannel(),
            pt = rt.port2;
          ((rt.port1.onmessage = dt),
            (Ve = function () {
              pt.postMessage(null);
            }));
        } else
          Ve = function () {
            M(dt, 0);
          };
        function Re(w) {
          ((Me = w), ze || ((ze = !0), Ve()));
        }
        function le(w, R) {
          Xe = M(function () {
            w(P.unstable_now());
          }, R);
        }
        ((P.unstable_IdlePriority = 5),
          (P.unstable_ImmediatePriority = 1),
          (P.unstable_LowPriority = 4),
          (P.unstable_NormalPriority = 3),
          (P.unstable_Profiling = null),
          (P.unstable_UserBlockingPriority = 2),
          (P.unstable_cancelCallback = function (w) {
            w.callback = null;
          }),
          (P.unstable_continueExecution = function () {
            Te || tt || ((Te = !0), Re(nt));
          }),
          (P.unstable_forceFrameRate = function (w) {
            0 > w || 125 < w
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (Pt = 0 < w ? Math.floor(1e3 / w) : 5);
          }),
          (P.unstable_getCurrentPriorityLevel = function () {
            return K;
          }),
          (P.unstable_getFirstCallbackNode = function () {
            return h(ae);
          }),
          (P.unstable_next = function (w) {
            switch (K) {
              case 1:
              case 2:
              case 3:
                var R = 3;
                break;
              default:
                R = K;
            }
            var C = K;
            K = R;
            try {
              return w();
            } finally {
              K = C;
            }
          }),
          (P.unstable_pauseExecution = function () {}),
          (P.unstable_requestPaint = function () {}),
          (P.unstable_runWithPriority = function (w, R) {
            switch (w) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                w = 3;
            }
            var C = K;
            K = w;
            try {
              return R();
            } finally {
              K = C;
            }
          }),
          (P.unstable_scheduleCallback = function (w, R, C) {
            var f = P.unstable_now();
            switch (
              (typeof C == "object" && C !== null
                ? ((C = C.delay),
                  (C = typeof C == "number" && 0 < C ? f + C : f))
                : (C = f),
              w)
            ) {
              case 1:
                var y = -1;
                break;
              case 2:
                y = 250;
                break;
              case 5:
                y = 1073741823;
                break;
              case 4:
                y = 1e4;
                break;
              default:
                y = 5e3;
            }
            return (
              (y = C + y),
              (w = {
                id: Ke++,
                callback: R,
                priorityLevel: w,
                startTime: C,
                expirationTime: y,
                sortIndex: -1,
              }),
              C > f
                ? ((w.sortIndex = C),
                  j(Ee, w),
                  h(ae) === null &&
                    w === h(Ee) &&
                    (G ? (re(Xe), (Xe = -1)) : (G = !0), le(Se, C - f)))
                : ((w.sortIndex = y),
                  j(ae, w),
                  Te || tt || ((Te = !0), Re(nt))),
              w
            );
          }),
          (P.unstable_shouldYield = Yt),
          (P.unstable_wrapCallback = function (w) {
            var R = K;
            return function () {
              var C = K;
              K = R;
              try {
                return w.apply(this, arguments);
              } finally {
                K = C;
              }
            };
          }));
      })(Po)),
    Po
  );
}
var Ls;
function Uf() {
  return (Ls || ((Ls = 1), (zo.exports = Ff())), zo.exports);
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Ts;
function Af() {
  if (Ts) return Ue;
  Ts = 1;
  var P = Os(),
    j = Uf();
  function h(e) {
    for (
      var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e,
        n = 1;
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
  var oe = new Set(),
    D = {};
  function V(e, t) {
    (ue(e, t), ue(e + "Capture", t));
  }
  function ue(e, t) {
    for (D[e] = t, e = 0; e < t.length; e++) oe.add(t[e]);
  }
  var de = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    ae = Object.prototype.hasOwnProperty,
    Ee =
      /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
    Ke = {},
    ne = {};
  function K(e) {
    return ae.call(ne, e)
      ? !0
      : ae.call(Ke, e)
        ? !1
        : Ee.test(e)
          ? (ne[e] = !0)
          : ((Ke[e] = !0), !1);
  }
  function tt(e, t, n, r) {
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
            : ((e = e.toLowerCase().slice(0, 5)),
              e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function Te(e, t, n, r) {
    if (t === null || typeof t > "u" || tt(e, t, n, r)) return !0;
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
  function G(e, t, n, r, l, i, o) {
    ((this.acceptsBooleans = t === 2 || t === 3 || t === 4),
      (this.attributeName = r),
      (this.attributeNamespace = l),
      (this.mustUseProperty = n),
      (this.propertyName = e),
      (this.type = t),
      (this.sanitizeURL = i),
      (this.removeEmptyString = o));
  }
  var M = {};
  ("children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
    .split(" ")
    .forEach(function (e) {
      M[e] = new G(e, 0, !1, e, null, !1, !1);
    }),
    [
      ["acceptCharset", "accept-charset"],
      ["className", "class"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
    ].forEach(function (e) {
      var t = e[0];
      M[t] = new G(t, 1, !1, e[1], null, !1, !1);
    }),
    ["contentEditable", "draggable", "spellCheck", "value"].forEach(
      function (e) {
        M[e] = new G(e, 2, !1, e.toLowerCase(), null, !1, !1);
      },
    ),
    [
      "autoReverse",
      "externalResourcesRequired",
      "focusable",
      "preserveAlpha",
    ].forEach(function (e) {
      M[e] = new G(e, 2, !1, e, null, !1, !1);
    }),
    "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
      .split(" ")
      .forEach(function (e) {
        M[e] = new G(e, 3, !1, e.toLowerCase(), null, !1, !1);
      }),
    ["checked", "multiple", "muted", "selected"].forEach(function (e) {
      M[e] = new G(e, 3, !0, e, null, !1, !1);
    }),
    ["capture", "download"].forEach(function (e) {
      M[e] = new G(e, 4, !1, e, null, !1, !1);
    }),
    ["cols", "rows", "size", "span"].forEach(function (e) {
      M[e] = new G(e, 6, !1, e, null, !1, !1);
    }),
    ["rowSpan", "start"].forEach(function (e) {
      M[e] = new G(e, 5, !1, e.toLowerCase(), null, !1, !1);
    }));
  var re = /[\-:]([a-z])/g;
  function Ge(e) {
    return e[1].toUpperCase();
  }
  ("accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
    .split(" ")
    .forEach(function (e) {
      var t = e.replace(re, Ge);
      M[t] = new G(t, 1, !1, e, null, !1, !1);
    }),
    "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
      .split(" ")
      .forEach(function (e) {
        var t = e.replace(re, Ge);
        M[t] = new G(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
      }),
    ["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
      var t = e.replace(re, Ge);
      M[t] = new G(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
    }),
    ["tabIndex", "crossOrigin"].forEach(function (e) {
      M[e] = new G(e, 1, !1, e.toLowerCase(), null, !1, !1);
    }),
    (M.xlinkHref = new G(
      "xlinkHref",
      1,
      !1,
      "xlink:href",
      "http://www.w3.org/1999/xlink",
      !0,
      !1,
    )),
    ["src", "href", "action", "formAction"].forEach(function (e) {
      M[e] = new G(e, 1, !1, e.toLowerCase(), null, !0, !0);
    }));
  function Ae(e, t, n, r) {
    var l = M.hasOwnProperty(t) ? M[t] : null;
    (l !== null
      ? l.type !== 0
      : r ||
        !(2 < t.length) ||
        (t[0] !== "o" && t[0] !== "O") ||
        (t[1] !== "n" && t[1] !== "N")) &&
      (Te(t, n, l, r) && (n = null),
      r || l === null
        ? K(t) &&
          (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n))
        : l.mustUseProperty
          ? (e[l.propertyName] = n === null ? (l.type === 3 ? !1 : "") : n)
          : ((t = l.attributeName),
            (r = l.attributeNamespace),
            n === null
              ? e.removeAttribute(t)
              : ((l = l.type),
                (n = l === 3 || (l === 4 && n === !0) ? "" : "" + n),
                r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var Se = P.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
    nt = Symbol.for("react.element"),
    ze = Symbol.for("react.portal"),
    Me = Symbol.for("react.fragment"),
    Xe = Symbol.for("react.strict_mode"),
    Pt = Symbol.for("react.profiler"),
    Et = Symbol.for("react.provider"),
    Yt = Symbol.for("react.context"),
    dt = Symbol.for("react.forward_ref"),
    Ve = Symbol.for("react.suspense"),
    rt = Symbol.for("react.suspense_list"),
    pt = Symbol.for("react.memo"),
    Re = Symbol.for("react.lazy"),
    le = Symbol.for("react.offscreen"),
    w = Symbol.iterator;
  function R(e) {
    return e === null || typeof e != "object"
      ? null
      : ((e = (w && e[w]) || e["@@iterator"]),
        typeof e == "function" ? e : null);
  }
  var C = Object.assign,
    f;
  function y(e) {
    if (f === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        f = (t && t[1]) || "";
      }
    return (
      `
` +
      f +
      e
    );
  }
  var O = !1;
  function U(e, t) {
    if (!e || O) return "";
    O = !0;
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
          } catch (m) {
            var r = m;
          }
          Reflect.construct(e, [], t);
        } else {
          try {
            t.call();
          } catch (m) {
            r = m;
          }
          e.call(t.prototype);
        }
      else {
        try {
          throw Error();
        } catch (m) {
          r = m;
        }
        e();
      }
    } catch (m) {
      if (m && r && typeof m.stack == "string") {
        for (
          var l = m.stack.split(`
`),
            i = r.stack.split(`
`),
            o = l.length - 1,
            u = i.length - 1;
          1 <= o && 0 <= u && l[o] !== i[u];
        )
          u--;
        for (; 1 <= o && 0 <= u; o--, u--)
          if (l[o] !== i[u]) {
            if (o !== 1 || u !== 1)
              do
                if ((o--, u--, 0 > u || l[o] !== i[u])) {
                  var s =
                    `
` + l[o].replace(" at new ", " at ");
                  return (
                    e.displayName &&
                      s.includes("<anonymous>") &&
                      (s = s.replace("<anonymous>", e.displayName)),
                    s
                  );
                }
              while (1 <= o && 0 <= u);
            break;
          }
      }
    } finally {
      ((O = !1), (Error.prepareStackTrace = n));
    }
    return (e = e ? e.displayName || e.name : "") ? y(e) : "";
  }
  function H(e) {
    switch (e.tag) {
      case 5:
        return y(e.type);
      case 16:
        return y("Lazy");
      case 13:
        return y("Suspense");
      case 19:
        return y("SuspenseList");
      case 0:
      case 2:
      case 15:
        return ((e = U(e.type, !1)), e);
      case 11:
        return ((e = U(e.type.render, !1)), e);
      case 1:
        return ((e = U(e.type, !0)), e);
      default:
        return "";
    }
  }
  function B(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case Me:
        return "Fragment";
      case ze:
        return "Portal";
      case Pt:
        return "Profiler";
      case Xe:
        return "StrictMode";
      case Ve:
        return "Suspense";
      case rt:
        return "SuspenseList";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case Yt:
          return (e.displayName || "Context") + ".Consumer";
        case Et:
          return (e._context.displayName || "Context") + ".Provider";
        case dt:
          var t = e.render;
          return (
            (e = e.displayName),
            e ||
              ((e = t.displayName || t.name || ""),
              (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
            e
          );
        case pt:
          return (
            (t = e.displayName || null),
            t !== null ? t : B(e.type) || "Memo"
          );
        case Re:
          ((t = e._payload), (e = e._init));
          try {
            return B(e(t));
          } catch {}
      }
    return null;
  }
  function X(e) {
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
        return B(t);
      case 8:
        return t === Xe ? "StrictMode" : "Mode";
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
  function $(e) {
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
  function J(e) {
    var t = e.type;
    return (
      (e = e.nodeName) &&
      e.toLowerCase() === "input" &&
      (t === "checkbox" || t === "radio")
    );
  }
  function He(e) {
    var t = J(e) ? "checked" : "value",
      n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
      r = "" + e[t];
    if (
      !e.hasOwnProperty(t) &&
      typeof n < "u" &&
      typeof n.get == "function" &&
      typeof n.set == "function"
    ) {
      var l = n.get,
        i = n.set;
      return (
        Object.defineProperty(e, t, {
          configurable: !0,
          get: function () {
            return l.call(this);
          },
          set: function (o) {
            ((r = "" + o), i.call(this, o));
          },
        }),
        Object.defineProperty(e, t, { enumerable: n.enumerable }),
        {
          getValue: function () {
            return r;
          },
          setValue: function (o) {
            r = "" + o;
          },
          stopTracking: function () {
            ((e._valueTracker = null), delete e[t]);
          },
        }
      );
    }
  }
  function kr(e) {
    e._valueTracker || (e._valueTracker = He(e));
  }
  function Ro(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(),
      r = "";
    return (
      e && (r = J(e) ? (e.checked ? "true" : "false") : e.value),
      (e = r),
      e !== n ? (t.setValue(e), !0) : !1
    );
  }
  function wr(e) {
    if (
      ((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u")
    )
      return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Ml(e, t) {
    var n = t.checked;
    return C({}, t, {
      defaultChecked: void 0,
      defaultValue: void 0,
      value: void 0,
      checked: n ?? e._wrapperState.initialChecked,
    });
  }
  function Io(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue,
      r = t.checked != null ? t.checked : t.defaultChecked;
    ((n = $(t.value != null ? t.value : n)),
      (e._wrapperState = {
        initialChecked: r,
        initialValue: n,
        controlled:
          t.type === "checkbox" || t.type === "radio"
            ? t.checked != null
            : t.value != null,
      }));
  }
  function Do(e, t) {
    ((t = t.checked), t != null && Ae(e, "checked", t, !1));
  }
  function Rl(e, t) {
    Do(e, t);
    var n = $(t.value),
      r = t.type;
    if (n != null)
      r === "number"
        ? ((n === 0 && e.value === "") || e.value != n) && (e.value = "" + n)
        : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    (t.hasOwnProperty("value")
      ? Il(e, t.type, n)
      : t.hasOwnProperty("defaultValue") && Il(e, t.type, $(t.defaultValue)),
      t.checked == null &&
        t.defaultChecked != null &&
        (e.defaultChecked = !!t.defaultChecked));
  }
  function Oo(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (
        !(
          (r !== "submit" && r !== "reset") ||
          (t.value !== void 0 && t.value !== null)
        )
      )
        return;
      ((t = "" + e._wrapperState.initialValue),
        n || t === e.value || (e.value = t),
        (e.defaultValue = t));
    }
    ((n = e.name),
      n !== "" && (e.name = ""),
      (e.defaultChecked = !!e._wrapperState.initialChecked),
      n !== "" && (e.name = n));
  }
  function Il(e, t, n) {
    (t !== "number" || wr(e.ownerDocument) !== e) &&
      (n == null
        ? (e.defaultValue = "" + e._wrapperState.initialValue)
        : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var On = Array.isArray;
  function cn(e, t, n, r) {
    if (((e = e.options), t)) {
      t = {};
      for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++)
        ((l = t.hasOwnProperty("$" + e[n].value)),
          e[n].selected !== l && (e[n].selected = l),
          l && r && (e[n].defaultSelected = !0));
    } else {
      for (n = "" + $(n), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === n) {
          ((e[l].selected = !0), r && (e[l].defaultSelected = !0));
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Dl(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(h(91));
    return C({}, t, {
      value: void 0,
      defaultValue: void 0,
      children: "" + e._wrapperState.initialValue,
    });
  }
  function jo(e, t) {
    var n = t.value;
    if (n == null) {
      if (((n = t.children), (t = t.defaultValue), n != null)) {
        if (t != null) throw Error(h(92));
        if (On(n)) {
          if (1 < n.length) throw Error(h(93));
          n = n[0];
        }
        t = n;
      }
      (t == null && (t = ""), (n = t));
    }
    e._wrapperState = { initialValue: $(n) };
  }
  function Fo(e, t) {
    var n = $(t.value),
      r = $(t.defaultValue);
    (n != null &&
      ((n = "" + n),
      n !== e.value && (e.value = n),
      t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
      r != null && (e.defaultValue = "" + r));
  }
  function Uo(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue &&
      t !== "" &&
      t !== null &&
      (e.value = t);
  }
  function Ao(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function Ol(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml"
      ? Ao(t)
      : e === "http://www.w3.org/2000/svg" && t === "foreignObject"
        ? "http://www.w3.org/1999/xhtml"
        : e;
  }
  var Sr,
    Vo = (function (e) {
      return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
        ? function (t, n, r, l) {
            MSApp.execUnsafeLocalFunction(function () {
              return e(t, n, r, l);
            });
          }
        : e;
    })(function (e, t) {
      if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
        e.innerHTML = t;
      else {
        for (
          Sr = Sr || document.createElement("div"),
            Sr.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
            t = Sr.firstChild;
          e.firstChild;
        )
          e.removeChild(e.firstChild);
        for (; t.firstChild; ) e.appendChild(t.firstChild);
      }
    });
  function jn(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Fn = {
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
    Us = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Fn).forEach(function (e) {
    Us.forEach(function (t) {
      ((t = t + e.charAt(0).toUpperCase() + e.substring(1)), (Fn[t] = Fn[e]));
    });
  });
  function Ho(e, t, n) {
    return t == null || typeof t == "boolean" || t === ""
      ? ""
      : n || typeof t != "number" || t === 0 || (Fn.hasOwnProperty(e) && Fn[e])
        ? ("" + t).trim()
        : t + "px";
  }
  function Bo(e, t) {
    e = e.style;
    for (var n in t)
      if (t.hasOwnProperty(n)) {
        var r = n.indexOf("--") === 0,
          l = Ho(n, t[n], r);
        (n === "float" && (n = "cssFloat"),
          r ? e.setProperty(n, l) : (e[n] = l));
      }
  }
  var As = C(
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
  function jl(e, t) {
    if (t) {
      if (As[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
        throw Error(h(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(h(60));
        if (
          typeof t.dangerouslySetInnerHTML != "object" ||
          !("__html" in t.dangerouslySetInnerHTML)
        )
          throw Error(h(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(h(62));
    }
  }
  function Fl(e, t) {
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
  var Ul = null;
  function Al(e) {
    return (
      (e = e.target || e.srcElement || window),
      e.correspondingUseElement && (e = e.correspondingUseElement),
      e.nodeType === 3 ? e.parentNode : e
    );
  }
  var Vl = null,
    fn = null,
    dn = null;
  function Wo(e) {
    if ((e = ir(e))) {
      if (typeof Vl != "function") throw Error(h(280));
      var t = e.stateNode;
      t && ((t = Qr(t)), Vl(e.stateNode, e.type, t));
    }
  }
  function $o(e) {
    fn ? (dn ? dn.push(e) : (dn = [e])) : (fn = e);
  }
  function Qo() {
    if (fn) {
      var e = fn,
        t = dn;
      if (((dn = fn = null), Wo(e), t)) for (e = 0; e < t.length; e++) Wo(t[e]);
    }
  }
  function Ko(e, t) {
    return e(t);
  }
  function Go() {}
  var Hl = !1;
  function Xo(e, t, n) {
    if (Hl) return e(t, n);
    Hl = !0;
    try {
      return Ko(e, t, n);
    } finally {
      ((Hl = !1), (fn !== null || dn !== null) && (Go(), Qo()));
    }
  }
  function Un(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = Qr(n);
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
        ((r = !r.disabled) ||
          ((e = e.type),
          (r = !(
            e === "button" ||
            e === "input" ||
            e === "select" ||
            e === "textarea"
          ))),
          (e = !r));
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function") throw Error(h(231, t, typeof n));
    return n;
  }
  var Bl = !1;
  if (de)
    try {
      var An = {};
      (Object.defineProperty(An, "passive", {
        get: function () {
          Bl = !0;
        },
      }),
        window.addEventListener("test", An, An),
        window.removeEventListener("test", An, An));
    } catch {
      Bl = !1;
    }
  function Vs(e, t, n, r, l, i, o, u, s) {
    var m = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, m);
    } catch (g) {
      this.onError(g);
    }
  }
  var Vn = !1,
    Nr = null,
    Cr = !1,
    Wl = null,
    Hs = {
      onError: function (e) {
        ((Vn = !0), (Nr = e));
      },
    };
  function Bs(e, t, n, r, l, i, o, u, s) {
    ((Vn = !1), (Nr = null), Vs.apply(Hs, arguments));
  }
  function Ws(e, t, n, r, l, i, o, u, s) {
    if ((Bs.apply(this, arguments), Vn)) {
      if (Vn) {
        var m = Nr;
        ((Vn = !1), (Nr = null));
      } else throw Error(h(198));
      Cr || ((Cr = !0), (Wl = m));
    }
  }
  function Zt(e) {
    var t = e,
      n = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do ((t = e), (t.flags & 4098) !== 0 && (n = t.return), (e = t.return));
      while (e);
    }
    return t.tag === 3 ? n : null;
  }
  function Yo(e) {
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
  function Zo(e) {
    if (Zt(e) !== e) throw Error(h(188));
  }
  function $s(e) {
    var t = e.alternate;
    if (!t) {
      if (((t = Zt(e)), t === null)) throw Error(h(188));
      return t !== e ? null : e;
    }
    for (var n = e, r = t; ; ) {
      var l = n.return;
      if (l === null) break;
      var i = l.alternate;
      if (i === null) {
        if (((r = l.return), r !== null)) {
          n = r;
          continue;
        }
        break;
      }
      if (l.child === i.child) {
        for (i = l.child; i; ) {
          if (i === n) return (Zo(l), e);
          if (i === r) return (Zo(l), t);
          i = i.sibling;
        }
        throw Error(h(188));
      }
      if (n.return !== r.return) ((n = l), (r = i));
      else {
        for (var o = !1, u = l.child; u; ) {
          if (u === n) {
            ((o = !0), (n = l), (r = i));
            break;
          }
          if (u === r) {
            ((o = !0), (r = l), (n = i));
            break;
          }
          u = u.sibling;
        }
        if (!o) {
          for (u = i.child; u; ) {
            if (u === n) {
              ((o = !0), (n = i), (r = l));
              break;
            }
            if (u === r) {
              ((o = !0), (r = i), (n = l));
              break;
            }
            u = u.sibling;
          }
          if (!o) throw Error(h(189));
        }
      }
      if (n.alternate !== r) throw Error(h(190));
    }
    if (n.tag !== 3) throw Error(h(188));
    return n.stateNode.current === n ? e : t;
  }
  function qo(e) {
    return ((e = $s(e)), e !== null ? Jo(e) : null);
  }
  function Jo(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = Jo(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var bo = j.unstable_scheduleCallback,
    eu = j.unstable_cancelCallback,
    Qs = j.unstable_shouldYield,
    Ks = j.unstable_requestPaint,
    se = j.unstable_now,
    Gs = j.unstable_getCurrentPriorityLevel,
    $l = j.unstable_ImmediatePriority,
    tu = j.unstable_UserBlockingPriority,
    xr = j.unstable_NormalPriority,
    Xs = j.unstable_LowPriority,
    nu = j.unstable_IdlePriority,
    _r = null,
    mt = null;
  function Ys(e) {
    if (mt && typeof mt.onCommitFiberRoot == "function")
      try {
        mt.onCommitFiberRoot(_r, e, void 0, (e.current.flags & 128) === 128);
      } catch {}
  }
  var lt = Math.clz32 ? Math.clz32 : Js,
    Zs = Math.log,
    qs = Math.LN2;
  function Js(e) {
    return ((e >>>= 0), e === 0 ? 32 : (31 - ((Zs(e) / qs) | 0)) | 0);
  }
  var zr = 64,
    Pr = 4194304;
  function Hn(e) {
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
  function Lr(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0,
      l = e.suspendedLanes,
      i = e.pingedLanes,
      o = n & 268435455;
    if (o !== 0) {
      var u = o & ~l;
      u !== 0 ? (r = Hn(u)) : ((i &= o), i !== 0 && (r = Hn(i)));
    } else ((o = n & ~l), o !== 0 ? (r = Hn(o)) : i !== 0 && (r = Hn(i)));
    if (r === 0) return 0;
    if (
      t !== 0 &&
      t !== r &&
      (t & l) === 0 &&
      ((l = r & -r), (i = t & -t), l >= i || (l === 16 && (i & 4194240) !== 0))
    )
      return t;
    if (((r & 4) !== 0 && (r |= n & 16), (t = e.entangledLanes), t !== 0))
      for (e = e.entanglements, t &= r; 0 < t; )
        ((n = 31 - lt(t)), (l = 1 << n), (r |= e[n]), (t &= ~l));
    return r;
  }
  function bs(e, t) {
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
  function ec(e, t) {
    for (
      var n = e.suspendedLanes,
        r = e.pingedLanes,
        l = e.expirationTimes,
        i = e.pendingLanes;
      0 < i;
    ) {
      var o = 31 - lt(i),
        u = 1 << o,
        s = l[o];
      (s === -1
        ? ((u & n) === 0 || (u & r) !== 0) && (l[o] = bs(u, t))
        : s <= t && (e.expiredLanes |= u),
        (i &= ~u));
    }
  }
  function Ql(e) {
    return (
      (e = e.pendingLanes & -1073741825),
      e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
    );
  }
  function ru() {
    var e = zr;
    return ((zr <<= 1), (zr & 4194240) === 0 && (zr = 64), e);
  }
  function Kl(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Bn(e, t, n) {
    ((e.pendingLanes |= t),
      t !== 536870912 && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
      (e = e.eventTimes),
      (t = 31 - lt(t)),
      (e[t] = n));
  }
  function tc(e, t) {
    var n = e.pendingLanes & ~t;
    ((e.pendingLanes = t),
      (e.suspendedLanes = 0),
      (e.pingedLanes = 0),
      (e.expiredLanes &= t),
      (e.mutableReadLanes &= t),
      (e.entangledLanes &= t),
      (t = e.entanglements));
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - lt(n),
        i = 1 << l;
      ((t[l] = 0), (r[l] = -1), (e[l] = -1), (n &= ~i));
    }
  }
  function Gl(e, t) {
    var n = (e.entangledLanes |= t);
    for (e = e.entanglements; n; ) {
      var r = 31 - lt(n),
        l = 1 << r;
      ((l & t) | (e[r] & t) && (e[r] |= t), (n &= ~l));
    }
  }
  var Q = 0;
  function lu(e) {
    return (
      (e &= -e),
      1 < e ? (4 < e ? ((e & 268435455) !== 0 ? 16 : 536870912) : 4) : 1
    );
  }
  var iu,
    Xl,
    ou,
    uu,
    au,
    Yl = !1,
    Tr = [],
    Lt = null,
    Tt = null,
    Mt = null,
    Wn = new Map(),
    $n = new Map(),
    Rt = [],
    nc =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
        " ",
      );
  function su(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Lt = null;
        break;
      case "dragenter":
      case "dragleave":
        Tt = null;
        break;
      case "mouseover":
      case "mouseout":
        Mt = null;
        break;
      case "pointerover":
      case "pointerout":
        Wn.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        $n.delete(t.pointerId);
    }
  }
  function Qn(e, t, n, r, l, i) {
    return e === null || e.nativeEvent !== i
      ? ((e = {
          blockedOn: t,
          domEventName: n,
          eventSystemFlags: r,
          nativeEvent: i,
          targetContainers: [l],
        }),
        t !== null && ((t = ir(t)), t !== null && Xl(t)),
        e)
      : ((e.eventSystemFlags |= r),
        (t = e.targetContainers),
        l !== null && t.indexOf(l) === -1 && t.push(l),
        e);
  }
  function rc(e, t, n, r, l) {
    switch (t) {
      case "focusin":
        return ((Lt = Qn(Lt, e, t, n, r, l)), !0);
      case "dragenter":
        return ((Tt = Qn(Tt, e, t, n, r, l)), !0);
      case "mouseover":
        return ((Mt = Qn(Mt, e, t, n, r, l)), !0);
      case "pointerover":
        var i = l.pointerId;
        return (Wn.set(i, Qn(Wn.get(i) || null, e, t, n, r, l)), !0);
      case "gotpointercapture":
        return (
          (i = l.pointerId),
          $n.set(i, Qn($n.get(i) || null, e, t, n, r, l)),
          !0
        );
    }
    return !1;
  }
  function cu(e) {
    var t = qt(e.target);
    if (t !== null) {
      var n = Zt(t);
      if (n !== null) {
        if (((t = n.tag), t === 13)) {
          if (((t = Yo(n)), t !== null)) {
            ((e.blockedOn = t),
              au(e.priority, function () {
                ou(n);
              }));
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
  function Mr(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = ql(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        ((Ul = r), n.target.dispatchEvent(r), (Ul = null));
      } else return ((t = ir(n)), t !== null && Xl(t), (e.blockedOn = n), !1);
      t.shift();
    }
    return !0;
  }
  function fu(e, t, n) {
    Mr(e) && n.delete(t);
  }
  function lc() {
    ((Yl = !1),
      Lt !== null && Mr(Lt) && (Lt = null),
      Tt !== null && Mr(Tt) && (Tt = null),
      Mt !== null && Mr(Mt) && (Mt = null),
      Wn.forEach(fu),
      $n.forEach(fu));
  }
  function Kn(e, t) {
    e.blockedOn === t &&
      ((e.blockedOn = null),
      Yl ||
        ((Yl = !0),
        j.unstable_scheduleCallback(j.unstable_NormalPriority, lc)));
  }
  function Gn(e) {
    function t(l) {
      return Kn(l, e);
    }
    if (0 < Tr.length) {
      Kn(Tr[0], e);
      for (var n = 1; n < Tr.length; n++) {
        var r = Tr[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (
      Lt !== null && Kn(Lt, e),
        Tt !== null && Kn(Tt, e),
        Mt !== null && Kn(Mt, e),
        Wn.forEach(t),
        $n.forEach(t),
        n = 0;
      n < Rt.length;
      n++
    )
      ((r = Rt[n]), r.blockedOn === e && (r.blockedOn = null));
    for (; 0 < Rt.length && ((n = Rt[0]), n.blockedOn === null); )
      (cu(n), n.blockedOn === null && Rt.shift());
  }
  var pn = Se.ReactCurrentBatchConfig,
    Rr = !0;
  function ic(e, t, n, r) {
    var l = Q,
      i = pn.transition;
    pn.transition = null;
    try {
      ((Q = 1), Zl(e, t, n, r));
    } finally {
      ((Q = l), (pn.transition = i));
    }
  }
  function oc(e, t, n, r) {
    var l = Q,
      i = pn.transition;
    pn.transition = null;
    try {
      ((Q = 4), Zl(e, t, n, r));
    } finally {
      ((Q = l), (pn.transition = i));
    }
  }
  function Zl(e, t, n, r) {
    if (Rr) {
      var l = ql(e, t, n, r);
      if (l === null) (mi(e, t, r, Ir, n), su(e, r));
      else if (rc(l, e, t, n, r)) r.stopPropagation();
      else if ((su(e, r), t & 4 && -1 < nc.indexOf(e))) {
        for (; l !== null; ) {
          var i = ir(l);
          if (
            (i !== null && iu(i),
            (i = ql(e, t, n, r)),
            i === null && mi(e, t, r, Ir, n),
            i === l)
          )
            break;
          l = i;
        }
        l !== null && r.stopPropagation();
      } else mi(e, t, r, null, n);
    }
  }
  var Ir = null;
  function ql(e, t, n, r) {
    if (((Ir = null), (e = Al(r)), (e = qt(e)), e !== null))
      if (((t = Zt(e)), t === null)) e = null;
      else if (((n = t.tag), n === 13)) {
        if (((e = Yo(t)), e !== null)) return e;
        e = null;
      } else if (n === 3) {
        if (t.stateNode.current.memoizedState.isDehydrated)
          return t.tag === 3 ? t.stateNode.containerInfo : null;
        e = null;
      } else t !== e && (e = null);
    return ((Ir = e), null);
  }
  function du(e) {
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
        switch (Gs()) {
          case $l:
            return 1;
          case tu:
            return 4;
          case xr:
          case Xs:
            return 16;
          case nu:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var It = null,
    Jl = null,
    Dr = null;
  function pu() {
    if (Dr) return Dr;
    var e,
      t = Jl,
      n = t.length,
      r,
      l = "value" in It ? It.value : It.textContent,
      i = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++);
    var o = n - e;
    for (r = 1; r <= o && t[n - r] === l[i - r]; r++);
    return (Dr = l.slice(e, 1 < r ? 1 - r : void 0));
  }
  function Or(e) {
    var t = e.keyCode;
    return (
      "charCode" in e
        ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
        : (e = t),
      e === 10 && (e = 13),
      32 <= e || e === 13 ? e : 0
    );
  }
  function jr() {
    return !0;
  }
  function mu() {
    return !1;
  }
  function Be(e) {
    function t(n, r, l, i, o) {
      ((this._reactName = n),
        (this._targetInst = l),
        (this.type = r),
        (this.nativeEvent = i),
        (this.target = o),
        (this.currentTarget = null));
      for (var u in e)
        e.hasOwnProperty(u) && ((n = e[u]), (this[u] = n ? n(i) : i[u]));
      return (
        (this.isDefaultPrevented = (
          i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1
        )
          ? jr
          : mu),
        (this.isPropagationStopped = mu),
        this
      );
    }
    return (
      C(t.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var n = this.nativeEvent;
          n &&
            (n.preventDefault
              ? n.preventDefault()
              : typeof n.returnValue != "unknown" && (n.returnValue = !1),
            (this.isDefaultPrevented = jr));
        },
        stopPropagation: function () {
          var n = this.nativeEvent;
          n &&
            (n.stopPropagation
              ? n.stopPropagation()
              : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
            (this.isPropagationStopped = jr));
        },
        persist: function () {},
        isPersistent: jr,
      }),
      t
    );
  }
  var mn = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    bl = Be(mn),
    Xn = C({}, mn, { view: 0, detail: 0 }),
    uc = Be(Xn),
    ei,
    ti,
    Yn,
    Fr = C({}, Xn, {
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
      getModifierState: ri,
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
          : (e !== Yn &&
              (Yn && e.type === "mousemove"
                ? ((ei = e.screenX - Yn.screenX), (ti = e.screenY - Yn.screenY))
                : (ti = ei = 0),
              (Yn = e)),
            ei);
      },
      movementY: function (e) {
        return "movementY" in e ? e.movementY : ti;
      },
    }),
    hu = Be(Fr),
    ac = C({}, Fr, { dataTransfer: 0 }),
    sc = Be(ac),
    cc = C({}, Xn, { relatedTarget: 0 }),
    ni = Be(cc),
    fc = C({}, mn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    dc = Be(fc),
    pc = C({}, mn, {
      clipboardData: function (e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      },
    }),
    mc = Be(pc),
    hc = C({}, mn, { data: 0 }),
    vu = Be(hc),
    vc = {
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
    yc = {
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
    gc = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function Ec(e) {
    var t = this.nativeEvent;
    return t.getModifierState
      ? t.getModifierState(e)
      : (e = gc[e])
        ? !!t[e]
        : !1;
  }
  function ri() {
    return Ec;
  }
  var kc = C({}, Xn, {
      key: function (e) {
        if (e.key) {
          var t = vc[e.key] || e.key;
          if (t !== "Unidentified") return t;
        }
        return e.type === "keypress"
          ? ((e = Or(e)), e === 13 ? "Enter" : String.fromCharCode(e))
          : e.type === "keydown" || e.type === "keyup"
            ? yc[e.keyCode] || "Unidentified"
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
      getModifierState: ri,
      charCode: function (e) {
        return e.type === "keypress" ? Or(e) : 0;
      },
      keyCode: function (e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function (e) {
        return e.type === "keypress"
          ? Or(e)
          : e.type === "keydown" || e.type === "keyup"
            ? e.keyCode
            : 0;
      },
    }),
    wc = Be(kc),
    Sc = C({}, Fr, {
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
    yu = Be(Sc),
    Nc = C({}, Xn, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: ri,
    }),
    Cc = Be(Nc),
    xc = C({}, mn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    _c = Be(xc),
    zc = C({}, Fr, {
      deltaX: function (e) {
        return "deltaX" in e
          ? e.deltaX
          : "wheelDeltaX" in e
            ? -e.wheelDeltaX
            : 0;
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
    Pc = Be(zc),
    Lc = [9, 13, 27, 32],
    li = de && "CompositionEvent" in window,
    Zn = null;
  de && "documentMode" in document && (Zn = document.documentMode);
  var Tc = de && "TextEvent" in window && !Zn,
    gu = de && (!li || (Zn && 8 < Zn && 11 >= Zn)),
    Eu = " ",
    ku = !1;
  function wu(e, t) {
    switch (e) {
      case "keyup":
        return Lc.indexOf(t.keyCode) !== -1;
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
  function Su(e) {
    return (
      (e = e.detail),
      typeof e == "object" && "data" in e ? e.data : null
    );
  }
  var hn = !1;
  function Mc(e, t) {
    switch (e) {
      case "compositionend":
        return Su(t);
      case "keypress":
        return t.which !== 32 ? null : ((ku = !0), Eu);
      case "textInput":
        return ((e = t.data), e === Eu && ku ? null : e);
      default:
        return null;
    }
  }
  function Rc(e, t) {
    if (hn)
      return e === "compositionend" || (!li && wu(e, t))
        ? ((e = pu()), (Dr = Jl = It = null), (hn = !1), e)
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
        return gu && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Ic = {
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
  function Nu(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Ic[e.type] : t === "textarea";
  }
  function Cu(e, t, n, r) {
    ($o(r),
      (t = Br(t, "onChange")),
      0 < t.length &&
        ((n = new bl("onChange", "change", null, n, r)),
        e.push({ event: n, listeners: t })));
  }
  var qn = null,
    Jn = null;
  function Dc(e) {
    Bu(e, 0);
  }
  function Ur(e) {
    var t = kn(e);
    if (Ro(t)) return e;
  }
  function Oc(e, t) {
    if (e === "change") return t;
  }
  var xu = !1;
  if (de) {
    var ii;
    if (de) {
      var oi = "oninput" in document;
      if (!oi) {
        var _u = document.createElement("div");
        (_u.setAttribute("oninput", "return;"),
          (oi = typeof _u.oninput == "function"));
      }
      ii = oi;
    } else ii = !1;
    xu = ii && (!document.documentMode || 9 < document.documentMode);
  }
  function zu() {
    qn && (qn.detachEvent("onpropertychange", Pu), (Jn = qn = null));
  }
  function Pu(e) {
    if (e.propertyName === "value" && Ur(Jn)) {
      var t = [];
      (Cu(t, Jn, e, Al(e)), Xo(Dc, t));
    }
  }
  function jc(e, t, n) {
    e === "focusin"
      ? (zu(), (qn = t), (Jn = n), qn.attachEvent("onpropertychange", Pu))
      : e === "focusout" && zu();
  }
  function Fc(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Ur(Jn);
  }
  function Uc(e, t) {
    if (e === "click") return Ur(t);
  }
  function Ac(e, t) {
    if (e === "input" || e === "change") return Ur(t);
  }
  function Vc(e, t) {
    return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
  }
  var it = typeof Object.is == "function" ? Object.is : Vc;
  function bn(e, t) {
    if (it(e, t)) return !0;
    if (
      typeof e != "object" ||
      e === null ||
      typeof t != "object" ||
      t === null
    )
      return !1;
    var n = Object.keys(e),
      r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var l = n[r];
      if (!ae.call(t, l) || !it(e[l], t[l])) return !1;
    }
    return !0;
  }
  function Lu(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Tu(e, t) {
    var n = Lu(e);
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
      n = Lu(n);
    }
  }
  function Mu(e, t) {
    return e && t
      ? e === t
        ? !0
        : e && e.nodeType === 3
          ? !1
          : t && t.nodeType === 3
            ? Mu(e, t.parentNode)
            : "contains" in e
              ? e.contains(t)
              : e.compareDocumentPosition
                ? !!(e.compareDocumentPosition(t) & 16)
                : !1
      : !1;
  }
  function Ru() {
    for (var e = window, t = wr(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = wr(e.document);
    }
    return t;
  }
  function ui(e) {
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
  function Hc(e) {
    var t = Ru(),
      n = e.focusedElem,
      r = e.selectionRange;
    if (
      t !== n &&
      n &&
      n.ownerDocument &&
      Mu(n.ownerDocument.documentElement, n)
    ) {
      if (r !== null && ui(n)) {
        if (
          ((t = r.start),
          (e = r.end),
          e === void 0 && (e = t),
          "selectionStart" in n)
        )
          ((n.selectionStart = t),
            (n.selectionEnd = Math.min(e, n.value.length)));
        else if (
          ((e = ((t = n.ownerDocument || document) && t.defaultView) || window),
          e.getSelection)
        ) {
          e = e.getSelection();
          var l = n.textContent.length,
            i = Math.min(r.start, l);
          ((r = r.end === void 0 ? i : Math.min(r.end, l)),
            !e.extend && i > r && ((l = r), (r = i), (i = l)),
            (l = Tu(n, i)));
          var o = Tu(n, r);
          l &&
            o &&
            (e.rangeCount !== 1 ||
              e.anchorNode !== l.node ||
              e.anchorOffset !== l.offset ||
              e.focusNode !== o.node ||
              e.focusOffset !== o.offset) &&
            ((t = t.createRange()),
            t.setStart(l.node, l.offset),
            e.removeAllRanges(),
            i > r
              ? (e.addRange(t), e.extend(o.node, o.offset))
              : (t.setEnd(o.node, o.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; (e = e.parentNode); )
        e.nodeType === 1 &&
          t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++)
        ((e = t[n]),
          (e.element.scrollLeft = e.left),
          (e.element.scrollTop = e.top));
    }
  }
  var Bc = de && "documentMode" in document && 11 >= document.documentMode,
    vn = null,
    ai = null,
    er = null,
    si = !1;
  function Iu(e, t, n) {
    var r =
      n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    si ||
      vn == null ||
      vn !== wr(r) ||
      ((r = vn),
      "selectionStart" in r && ui(r)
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
      (er && bn(er, r)) ||
        ((er = r),
        (r = Br(ai, "onSelect")),
        0 < r.length &&
          ((t = new bl("onSelect", "select", null, t, n)),
          e.push({ event: t, listeners: r }),
          (t.target = vn))));
  }
  function Ar(e, t) {
    var n = {};
    return (
      (n[e.toLowerCase()] = t.toLowerCase()),
      (n["Webkit" + e] = "webkit" + t),
      (n["Moz" + e] = "moz" + t),
      n
    );
  }
  var yn = {
      animationend: Ar("Animation", "AnimationEnd"),
      animationiteration: Ar("Animation", "AnimationIteration"),
      animationstart: Ar("Animation", "AnimationStart"),
      transitionend: Ar("Transition", "TransitionEnd"),
    },
    ci = {},
    Du = {};
  de &&
    ((Du = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete yn.animationend.animation,
      delete yn.animationiteration.animation,
      delete yn.animationstart.animation),
    "TransitionEvent" in window || delete yn.transitionend.transition);
  function Vr(e) {
    if (ci[e]) return ci[e];
    if (!yn[e]) return e;
    var t = yn[e],
      n;
    for (n in t) if (t.hasOwnProperty(n) && n in Du) return (ci[e] = t[n]);
    return e;
  }
  var Ou = Vr("animationend"),
    ju = Vr("animationiteration"),
    Fu = Vr("animationstart"),
    Uu = Vr("transitionend"),
    Au = new Map(),
    Vu =
      "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  function Dt(e, t) {
    (Au.set(e, t), V(t, [e]));
  }
  for (var fi = 0; fi < Vu.length; fi++) {
    var di = Vu[fi],
      Wc = di.toLowerCase(),
      $c = di[0].toUpperCase() + di.slice(1);
    Dt(Wc, "on" + $c);
  }
  (Dt(Ou, "onAnimationEnd"),
    Dt(ju, "onAnimationIteration"),
    Dt(Fu, "onAnimationStart"),
    Dt("dblclick", "onDoubleClick"),
    Dt("focusin", "onFocus"),
    Dt("focusout", "onBlur"),
    Dt(Uu, "onTransitionEnd"),
    ue("onMouseEnter", ["mouseout", "mouseover"]),
    ue("onMouseLeave", ["mouseout", "mouseover"]),
    ue("onPointerEnter", ["pointerout", "pointerover"]),
    ue("onPointerLeave", ["pointerout", "pointerover"]),
    V(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    ),
    V(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    ),
    V("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    V(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    ),
    V(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    ),
    V(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    ));
  var tr =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    Qc = new Set(
      "cancel close invalid load scroll toggle".split(" ").concat(tr),
    );
  function Hu(e, t, n) {
    var r = e.type || "unknown-event";
    ((e.currentTarget = n), Ws(r, t, void 0, e), (e.currentTarget = null));
  }
  function Bu(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n],
        l = r.event;
      r = r.listeners;
      e: {
        var i = void 0;
        if (t)
          for (var o = r.length - 1; 0 <= o; o--) {
            var u = r[o],
              s = u.instance,
              m = u.currentTarget;
            if (((u = u.listener), s !== i && l.isPropagationStopped()))
              break e;
            (Hu(l, u, m), (i = s));
          }
        else
          for (o = 0; o < r.length; o++) {
            if (
              ((u = r[o]),
              (s = u.instance),
              (m = u.currentTarget),
              (u = u.listener),
              s !== i && l.isPropagationStopped())
            )
              break e;
            (Hu(l, u, m), (i = s));
          }
      }
    }
    if (Cr) throw ((e = Wl), (Cr = !1), (Wl = null), e);
  }
  function Z(e, t) {
    var n = t[ki];
    n === void 0 && (n = t[ki] = new Set());
    var r = e + "__bubble";
    n.has(r) || (Wu(t, e, 2, !1), n.add(r));
  }
  function pi(e, t, n) {
    var r = 0;
    (t && (r |= 4), Wu(n, e, r, t));
  }
  var Hr = "_reactListening" + Math.random().toString(36).slice(2);
  function nr(e) {
    if (!e[Hr]) {
      ((e[Hr] = !0),
        oe.forEach(function (n) {
          n !== "selectionchange" && (Qc.has(n) || pi(n, !1, e), pi(n, !0, e));
        }));
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Hr] || ((t[Hr] = !0), pi("selectionchange", !1, t));
    }
  }
  function Wu(e, t, n, r) {
    switch (du(t)) {
      case 1:
        var l = ic;
        break;
      case 4:
        l = oc;
        break;
      default:
        l = Zl;
    }
    ((n = l.bind(null, t, n, e)),
      (l = void 0),
      !Bl ||
        (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
        (l = !0),
      r
        ? l !== void 0
          ? e.addEventListener(t, n, { capture: !0, passive: l })
          : e.addEventListener(t, n, !0)
        : l !== void 0
          ? e.addEventListener(t, n, { passive: l })
          : e.addEventListener(t, n, !1));
  }
  function mi(e, t, n, r, l) {
    var i = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null)
      e: for (;;) {
        if (r === null) return;
        var o = r.tag;
        if (o === 3 || o === 4) {
          var u = r.stateNode.containerInfo;
          if (u === l || (u.nodeType === 8 && u.parentNode === l)) break;
          if (o === 4)
            for (o = r.return; o !== null; ) {
              var s = o.tag;
              if (
                (s === 3 || s === 4) &&
                ((s = o.stateNode.containerInfo),
                s === l || (s.nodeType === 8 && s.parentNode === l))
              )
                return;
              o = o.return;
            }
          for (; u !== null; ) {
            if (((o = qt(u)), o === null)) return;
            if (((s = o.tag), s === 5 || s === 6)) {
              r = i = o;
              continue e;
            }
            u = u.parentNode;
          }
        }
        r = r.return;
      }
    Xo(function () {
      var m = i,
        g = Al(n),
        E = [];
      e: {
        var v = Au.get(e);
        if (v !== void 0) {
          var S = bl,
            x = e;
          switch (e) {
            case "keypress":
              if (Or(n) === 0) break e;
            case "keydown":
            case "keyup":
              S = wc;
              break;
            case "focusin":
              ((x = "focus"), (S = ni));
              break;
            case "focusout":
              ((x = "blur"), (S = ni));
              break;
            case "beforeblur":
            case "afterblur":
              S = ni;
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
              S = hu;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              S = sc;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              S = Cc;
              break;
            case Ou:
            case ju:
            case Fu:
              S = dc;
              break;
            case Uu:
              S = _c;
              break;
            case "scroll":
              S = uc;
              break;
            case "wheel":
              S = Pc;
              break;
            case "copy":
            case "cut":
            case "paste":
              S = mc;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              S = yu;
          }
          var _ = (t & 4) !== 0,
            ce = !_ && e === "scroll",
            d = _ ? (v !== null ? v + "Capture" : null) : v;
          _ = [];
          for (var c = m, p; c !== null; ) {
            p = c;
            var k = p.stateNode;
            if (
              (p.tag === 5 &&
                k !== null &&
                ((p = k),
                d !== null &&
                  ((k = Un(c, d)), k != null && _.push(rr(c, k, p)))),
              ce)
            )
              break;
            c = c.return;
          }
          0 < _.length &&
            ((v = new S(v, x, null, n, g)), E.push({ event: v, listeners: _ }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (
            ((v = e === "mouseover" || e === "pointerover"),
            (S = e === "mouseout" || e === "pointerout"),
            v &&
              n !== Ul &&
              (x = n.relatedTarget || n.fromElement) &&
              (qt(x) || x[kt]))
          )
            break e;
          if (
            (S || v) &&
            ((v =
              g.window === g
                ? g
                : (v = g.ownerDocument)
                  ? v.defaultView || v.parentWindow
                  : window),
            S
              ? ((x = n.relatedTarget || n.toElement),
                (S = m),
                (x = x ? qt(x) : null),
                x !== null &&
                  ((ce = Zt(x)), x !== ce || (x.tag !== 5 && x.tag !== 6)) &&
                  (x = null))
              : ((S = null), (x = m)),
            S !== x)
          ) {
            if (
              ((_ = hu),
              (k = "onMouseLeave"),
              (d = "onMouseEnter"),
              (c = "mouse"),
              (e === "pointerout" || e === "pointerover") &&
                ((_ = yu),
                (k = "onPointerLeave"),
                (d = "onPointerEnter"),
                (c = "pointer")),
              (ce = S == null ? v : kn(S)),
              (p = x == null ? v : kn(x)),
              (v = new _(k, c + "leave", S, n, g)),
              (v.target = ce),
              (v.relatedTarget = p),
              (k = null),
              qt(g) === m &&
                ((_ = new _(d, c + "enter", x, n, g)),
                (_.target = p),
                (_.relatedTarget = ce),
                (k = _)),
              (ce = k),
              S && x)
            )
              t: {
                for (_ = S, d = x, c = 0, p = _; p; p = gn(p)) c++;
                for (p = 0, k = d; k; k = gn(k)) p++;
                for (; 0 < c - p; ) ((_ = gn(_)), c--);
                for (; 0 < p - c; ) ((d = gn(d)), p--);
                for (; c--; ) {
                  if (_ === d || (d !== null && _ === d.alternate)) break t;
                  ((_ = gn(_)), (d = gn(d)));
                }
                _ = null;
              }
            else _ = null;
            (S !== null && $u(E, v, S, _, !1),
              x !== null && ce !== null && $u(E, ce, x, _, !0));
          }
        }
        e: {
          if (
            ((v = m ? kn(m) : window),
            (S = v.nodeName && v.nodeName.toLowerCase()),
            S === "select" || (S === "input" && v.type === "file"))
          )
            var z = Oc;
          else if (Nu(v))
            if (xu) z = Ac;
            else {
              z = Fc;
              var L = jc;
            }
          else
            (S = v.nodeName) &&
              S.toLowerCase() === "input" &&
              (v.type === "checkbox" || v.type === "radio") &&
              (z = Uc);
          if (z && (z = z(e, m))) {
            Cu(E, z, n, g);
            break e;
          }
          (L && L(e, v, m),
            e === "focusout" &&
              (L = v._wrapperState) &&
              L.controlled &&
              v.type === "number" &&
              Il(v, "number", v.value));
        }
        switch (((L = m ? kn(m) : window), e)) {
          case "focusin":
            (Nu(L) || L.contentEditable === "true") &&
              ((vn = L), (ai = m), (er = null));
            break;
          case "focusout":
            er = ai = vn = null;
            break;
          case "mousedown":
            si = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((si = !1), Iu(E, n, g));
            break;
          case "selectionchange":
            if (Bc) break;
          case "keydown":
          case "keyup":
            Iu(E, n, g);
        }
        var T;
        if (li)
          e: {
            switch (e) {
              case "compositionstart":
                var I = "onCompositionStart";
                break e;
              case "compositionend":
                I = "onCompositionEnd";
                break e;
              case "compositionupdate":
                I = "onCompositionUpdate";
                break e;
            }
            I = void 0;
          }
        else
          hn
            ? wu(e, n) && (I = "onCompositionEnd")
            : e === "keydown" &&
              n.keyCode === 229 &&
              (I = "onCompositionStart");
        (I &&
          (gu &&
            n.locale !== "ko" &&
            (hn || I !== "onCompositionStart"
              ? I === "onCompositionEnd" && hn && (T = pu())
              : ((It = g),
                (Jl = "value" in It ? It.value : It.textContent),
                (hn = !0))),
          (L = Br(m, I)),
          0 < L.length &&
            ((I = new vu(I, e, null, n, g)),
            E.push({ event: I, listeners: L }),
            T ? (I.data = T) : ((T = Su(n)), T !== null && (I.data = T)))),
          (T = Tc ? Mc(e, n) : Rc(e, n)) &&
            ((m = Br(m, "onBeforeInput")),
            0 < m.length &&
              ((g = new vu("onBeforeInput", "beforeinput", null, n, g)),
              E.push({ event: g, listeners: m }),
              (g.data = T))));
      }
      Bu(E, t);
    });
  }
  function rr(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function Br(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var l = e,
        i = l.stateNode;
      (l.tag === 5 &&
        i !== null &&
        ((l = i),
        (i = Un(e, n)),
        i != null && r.unshift(rr(e, i, l)),
        (i = Un(e, t)),
        i != null && r.push(rr(e, i, l))),
        (e = e.return));
    }
    return r;
  }
  function gn(e) {
    if (e === null) return null;
    do e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function $u(e, t, n, r, l) {
    for (var i = t._reactName, o = []; n !== null && n !== r; ) {
      var u = n,
        s = u.alternate,
        m = u.stateNode;
      if (s !== null && s === r) break;
      (u.tag === 5 &&
        m !== null &&
        ((u = m),
        l
          ? ((s = Un(n, i)), s != null && o.unshift(rr(n, s, u)))
          : l || ((s = Un(n, i)), s != null && o.push(rr(n, s, u)))),
        (n = n.return));
    }
    o.length !== 0 && e.push({ event: t, listeners: o });
  }
  var Kc = /\r\n?/g,
    Gc = /\u0000|\uFFFD/g;
  function Qu(e) {
    return (typeof e == "string" ? e : "" + e)
      .replace(
        Kc,
        `
`,
      )
      .replace(Gc, "");
  }
  function Wr(e, t, n) {
    if (((t = Qu(t)), Qu(e) !== t && n)) throw Error(h(425));
  }
  function $r() {}
  var hi = null,
    vi = null;
  function yi(e, t) {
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
  var gi = typeof setTimeout == "function" ? setTimeout : void 0,
    Xc = typeof clearTimeout == "function" ? clearTimeout : void 0,
    Ku = typeof Promise == "function" ? Promise : void 0,
    Yc =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof Ku < "u"
          ? function (e) {
              return Ku.resolve(null).then(e).catch(Zc);
            }
          : gi;
  function Zc(e) {
    setTimeout(function () {
      throw e;
    });
  }
  function Ei(e, t) {
    var n = t,
      r = 0;
    do {
      var l = n.nextSibling;
      if ((e.removeChild(n), l && l.nodeType === 8))
        if (((n = l.data), n === "/$")) {
          if (r === 0) {
            (e.removeChild(l), Gn(t));
            return;
          }
          r--;
        } else (n !== "$" && n !== "$?" && n !== "$!") || r++;
      n = l;
    } while (n);
    Gn(t);
  }
  function Ot(e) {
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
  function Gu(e) {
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
  var En = Math.random().toString(36).slice(2),
    ht = "__reactFiber$" + En,
    lr = "__reactProps$" + En,
    kt = "__reactContainer$" + En,
    ki = "__reactEvents$" + En,
    qc = "__reactListeners$" + En,
    Jc = "__reactHandles$" + En;
  function qt(e) {
    var t = e[ht];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if ((t = n[kt] || n[ht])) {
        if (
          ((n = t.alternate),
          t.child !== null || (n !== null && n.child !== null))
        )
          for (e = Gu(e); e !== null; ) {
            if ((n = e[ht])) return n;
            e = Gu(e);
          }
        return t;
      }
      ((e = n), (n = e.parentNode));
    }
    return null;
  }
  function ir(e) {
    return (
      (e = e[ht] || e[kt]),
      !e || (e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3)
        ? null
        : e
    );
  }
  function kn(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(h(33));
  }
  function Qr(e) {
    return e[lr] || null;
  }
  var wi = [],
    wn = -1;
  function jt(e) {
    return { current: e };
  }
  function q(e) {
    0 > wn || ((e.current = wi[wn]), (wi[wn] = null), wn--);
  }
  function Y(e, t) {
    (wn++, (wi[wn] = e.current), (e.current = t));
  }
  var Ft = {},
    Ne = jt(Ft),
    Ie = jt(!1),
    Jt = Ft;
  function Sn(e, t) {
    var n = e.type.contextTypes;
    if (!n) return Ft;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
      return r.__reactInternalMemoizedMaskedChildContext;
    var l = {},
      i;
    for (i in n) l[i] = t[i];
    return (
      r &&
        ((e = e.stateNode),
        (e.__reactInternalMemoizedUnmaskedChildContext = t),
        (e.__reactInternalMemoizedMaskedChildContext = l)),
      l
    );
  }
  function De(e) {
    return ((e = e.childContextTypes), e != null);
  }
  function Kr() {
    (q(Ie), q(Ne));
  }
  function Xu(e, t, n) {
    if (Ne.current !== Ft) throw Error(h(168));
    (Y(Ne, t), Y(Ie, n));
  }
  function Yu(e, t, n) {
    var r = e.stateNode;
    if (((t = t.childContextTypes), typeof r.getChildContext != "function"))
      return n;
    r = r.getChildContext();
    for (var l in r) if (!(l in t)) throw Error(h(108, X(e) || "Unknown", l));
    return C({}, n, r);
  }
  function Gr(e) {
    return (
      (e =
        ((e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext) ||
        Ft),
      (Jt = Ne.current),
      Y(Ne, e),
      Y(Ie, Ie.current),
      !0
    );
  }
  function Zu(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(h(169));
    (n
      ? ((e = Yu(e, t, Jt)),
        (r.__reactInternalMemoizedMergedChildContext = e),
        q(Ie),
        q(Ne),
        Y(Ne, e))
      : q(Ie),
      Y(Ie, n));
  }
  var wt = null,
    Xr = !1,
    Si = !1;
  function qu(e) {
    wt === null ? (wt = [e]) : wt.push(e);
  }
  function bc(e) {
    ((Xr = !0), qu(e));
  }
  function Ut() {
    if (!Si && wt !== null) {
      Si = !0;
      var e = 0,
        t = Q;
      try {
        var n = wt;
        for (Q = 1; e < n.length; e++) {
          var r = n[e];
          do r = r(!0);
          while (r !== null);
        }
        ((wt = null), (Xr = !1));
      } catch (l) {
        throw (wt !== null && (wt = wt.slice(e + 1)), bo($l, Ut), l);
      } finally {
        ((Q = t), (Si = !1));
      }
    }
    return null;
  }
  var Nn = [],
    Cn = 0,
    Yr = null,
    Zr = 0,
    Ye = [],
    Ze = 0,
    bt = null,
    St = 1,
    Nt = "";
  function en(e, t) {
    ((Nn[Cn++] = Zr), (Nn[Cn++] = Yr), (Yr = e), (Zr = t));
  }
  function Ju(e, t, n) {
    ((Ye[Ze++] = St), (Ye[Ze++] = Nt), (Ye[Ze++] = bt), (bt = e));
    var r = St;
    e = Nt;
    var l = 32 - lt(r) - 1;
    ((r &= ~(1 << l)), (n += 1));
    var i = 32 - lt(t) + l;
    if (30 < i) {
      var o = l - (l % 5);
      ((i = (r & ((1 << o) - 1)).toString(32)),
        (r >>= o),
        (l -= o),
        (St = (1 << (32 - lt(t) + l)) | (n << l) | r),
        (Nt = i + e));
    } else ((St = (1 << i) | (n << l) | r), (Nt = e));
  }
  function Ni(e) {
    e.return !== null && (en(e, 1), Ju(e, 1, 0));
  }
  function Ci(e) {
    for (; e === Yr; )
      ((Yr = Nn[--Cn]), (Nn[Cn] = null), (Zr = Nn[--Cn]), (Nn[Cn] = null));
    for (; e === bt; )
      ((bt = Ye[--Ze]),
        (Ye[Ze] = null),
        (Nt = Ye[--Ze]),
        (Ye[Ze] = null),
        (St = Ye[--Ze]),
        (Ye[Ze] = null));
  }
  var We = null,
    $e = null,
    b = !1,
    ot = null;
  function bu(e, t) {
    var n = et(5, null, null, 0);
    ((n.elementType = "DELETED"),
      (n.stateNode = t),
      (n.return = e),
      (t = e.deletions),
      t === null ? ((e.deletions = [n]), (e.flags |= 16)) : t.push(n));
  }
  function ea(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return (
          (t =
            t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase()
              ? null
              : t),
          t !== null
            ? ((e.stateNode = t), (We = e), ($e = Ot(t.firstChild)), !0)
            : !1
        );
      case 6:
        return (
          (t = e.pendingProps === "" || t.nodeType !== 3 ? null : t),
          t !== null ? ((e.stateNode = t), (We = e), ($e = null), !0) : !1
        );
      case 13:
        return (
          (t = t.nodeType !== 8 ? null : t),
          t !== null
            ? ((n = bt !== null ? { id: St, overflow: Nt } : null),
              (e.memoizedState = {
                dehydrated: t,
                treeContext: n,
                retryLane: 1073741824,
              }),
              (n = et(18, null, null, 0)),
              (n.stateNode = t),
              (n.return = e),
              (e.child = n),
              (We = e),
              ($e = null),
              !0)
            : !1
        );
      default:
        return !1;
    }
  }
  function xi(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function _i(e) {
    if (b) {
      var t = $e;
      if (t) {
        var n = t;
        if (!ea(e, t)) {
          if (xi(e)) throw Error(h(418));
          t = Ot(n.nextSibling);
          var r = We;
          t && ea(e, t)
            ? bu(r, n)
            : ((e.flags = (e.flags & -4097) | 2), (b = !1), (We = e));
        }
      } else {
        if (xi(e)) throw Error(h(418));
        ((e.flags = (e.flags & -4097) | 2), (b = !1), (We = e));
      }
    }
  }
  function ta(e) {
    for (
      e = e.return;
      e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;
    )
      e = e.return;
    We = e;
  }
  function qr(e) {
    if (e !== We) return !1;
    if (!b) return (ta(e), (b = !0), !1);
    var t;
    if (
      ((t = e.tag !== 3) &&
        !(t = e.tag !== 5) &&
        ((t = e.type),
        (t = t !== "head" && t !== "body" && !yi(e.type, e.memoizedProps))),
      t && (t = $e))
    ) {
      if (xi(e)) throw (na(), Error(h(418)));
      for (; t; ) (bu(e, t), (t = Ot(t.nextSibling)));
    }
    if ((ta(e), e.tag === 13)) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(h(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                $e = Ot(e.nextSibling);
                break e;
              }
              t--;
            } else (n !== "$" && n !== "$!" && n !== "$?") || t++;
          }
          e = e.nextSibling;
        }
        $e = null;
      }
    } else $e = We ? Ot(e.stateNode.nextSibling) : null;
    return !0;
  }
  function na() {
    for (var e = $e; e; ) e = Ot(e.nextSibling);
  }
  function xn() {
    (($e = We = null), (b = !1));
  }
  function zi(e) {
    ot === null ? (ot = [e]) : ot.push(e);
  }
  var ef = Se.ReactCurrentBatchConfig;
  function or(e, t, n) {
    if (
      ((e = n.ref),
      e !== null && typeof e != "function" && typeof e != "object")
    ) {
      if (n._owner) {
        if (((n = n._owner), n)) {
          if (n.tag !== 1) throw Error(h(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(h(147, e));
        var l = r,
          i = "" + e;
        return t !== null &&
          t.ref !== null &&
          typeof t.ref == "function" &&
          t.ref._stringRef === i
          ? t.ref
          : ((t = function (o) {
              var u = l.refs;
              o === null ? delete u[i] : (u[i] = o);
            }),
            (t._stringRef = i),
            t);
      }
      if (typeof e != "string") throw Error(h(284));
      if (!n._owner) throw Error(h(290, e));
    }
    return e;
  }
  function Jr(e, t) {
    throw (
      (e = Object.prototype.toString.call(t)),
      Error(
        h(
          31,
          e === "[object Object]"
            ? "object with keys {" + Object.keys(t).join(", ") + "}"
            : e,
        ),
      )
    );
  }
  function ra(e) {
    var t = e._init;
    return t(e._payload);
  }
  function la(e) {
    function t(d, c) {
      if (e) {
        var p = d.deletions;
        p === null ? ((d.deletions = [c]), (d.flags |= 16)) : p.push(c);
      }
    }
    function n(d, c) {
      if (!e) return null;
      for (; c !== null; ) (t(d, c), (c = c.sibling));
      return null;
    }
    function r(d, c) {
      for (d = new Map(); c !== null; )
        (c.key !== null ? d.set(c.key, c) : d.set(c.index, c), (c = c.sibling));
      return d;
    }
    function l(d, c) {
      return ((d = Kt(d, c)), (d.index = 0), (d.sibling = null), d);
    }
    function i(d, c, p) {
      return (
        (d.index = p),
        e
          ? ((p = d.alternate),
            p !== null
              ? ((p = p.index), p < c ? ((d.flags |= 2), c) : p)
              : ((d.flags |= 2), c))
          : ((d.flags |= 1048576), c)
      );
    }
    function o(d) {
      return (e && d.alternate === null && (d.flags |= 2), d);
    }
    function u(d, c, p, k) {
      return c === null || c.tag !== 6
        ? ((c = Eo(p, d.mode, k)), (c.return = d), c)
        : ((c = l(c, p)), (c.return = d), c);
    }
    function s(d, c, p, k) {
      var z = p.type;
      return z === Me
        ? g(d, c, p.props.children, k, p.key)
        : c !== null &&
            (c.elementType === z ||
              (typeof z == "object" &&
                z !== null &&
                z.$$typeof === Re &&
                ra(z) === c.type))
          ? ((k = l(c, p.props)), (k.ref = or(d, c, p)), (k.return = d), k)
          : ((k = Sl(p.type, p.key, p.props, null, d.mode, k)),
            (k.ref = or(d, c, p)),
            (k.return = d),
            k);
    }
    function m(d, c, p, k) {
      return c === null ||
        c.tag !== 4 ||
        c.stateNode.containerInfo !== p.containerInfo ||
        c.stateNode.implementation !== p.implementation
        ? ((c = ko(p, d.mode, k)), (c.return = d), c)
        : ((c = l(c, p.children || [])), (c.return = d), c);
    }
    function g(d, c, p, k, z) {
      return c === null || c.tag !== 7
        ? ((c = sn(p, d.mode, k, z)), (c.return = d), c)
        : ((c = l(c, p)), (c.return = d), c);
    }
    function E(d, c, p) {
      if ((typeof c == "string" && c !== "") || typeof c == "number")
        return ((c = Eo("" + c, d.mode, p)), (c.return = d), c);
      if (typeof c == "object" && c !== null) {
        switch (c.$$typeof) {
          case nt:
            return (
              (p = Sl(c.type, c.key, c.props, null, d.mode, p)),
              (p.ref = or(d, null, c)),
              (p.return = d),
              p
            );
          case ze:
            return ((c = ko(c, d.mode, p)), (c.return = d), c);
          case Re:
            var k = c._init;
            return E(d, k(c._payload), p);
        }
        if (On(c) || R(c))
          return ((c = sn(c, d.mode, p, null)), (c.return = d), c);
        Jr(d, c);
      }
      return null;
    }
    function v(d, c, p, k) {
      var z = c !== null ? c.key : null;
      if ((typeof p == "string" && p !== "") || typeof p == "number")
        return z !== null ? null : u(d, c, "" + p, k);
      if (typeof p == "object" && p !== null) {
        switch (p.$$typeof) {
          case nt:
            return p.key === z ? s(d, c, p, k) : null;
          case ze:
            return p.key === z ? m(d, c, p, k) : null;
          case Re:
            return ((z = p._init), v(d, c, z(p._payload), k));
        }
        if (On(p) || R(p)) return z !== null ? null : g(d, c, p, k, null);
        Jr(d, p);
      }
      return null;
    }
    function S(d, c, p, k, z) {
      if ((typeof k == "string" && k !== "") || typeof k == "number")
        return ((d = d.get(p) || null), u(c, d, "" + k, z));
      if (typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case nt:
            return (
              (d = d.get(k.key === null ? p : k.key) || null),
              s(c, d, k, z)
            );
          case ze:
            return (
              (d = d.get(k.key === null ? p : k.key) || null),
              m(c, d, k, z)
            );
          case Re:
            var L = k._init;
            return S(d, c, p, L(k._payload), z);
        }
        if (On(k) || R(k)) return ((d = d.get(p) || null), g(c, d, k, z, null));
        Jr(c, k);
      }
      return null;
    }
    function x(d, c, p, k) {
      for (
        var z = null, L = null, T = c, I = (c = 0), ge = null;
        T !== null && I < p.length;
        I++
      ) {
        T.index > I ? ((ge = T), (T = null)) : (ge = T.sibling);
        var W = v(d, T, p[I], k);
        if (W === null) {
          T === null && (T = ge);
          break;
        }
        (e && T && W.alternate === null && t(d, T),
          (c = i(W, c, I)),
          L === null ? (z = W) : (L.sibling = W),
          (L = W),
          (T = ge));
      }
      if (I === p.length) return (n(d, T), b && en(d, I), z);
      if (T === null) {
        for (; I < p.length; I++)
          ((T = E(d, p[I], k)),
            T !== null &&
              ((c = i(T, c, I)),
              L === null ? (z = T) : (L.sibling = T),
              (L = T)));
        return (b && en(d, I), z);
      }
      for (T = r(d, T); I < p.length; I++)
        ((ge = S(T, d, I, p[I], k)),
          ge !== null &&
            (e &&
              ge.alternate !== null &&
              T.delete(ge.key === null ? I : ge.key),
            (c = i(ge, c, I)),
            L === null ? (z = ge) : (L.sibling = ge),
            (L = ge)));
      return (
        e &&
          T.forEach(function (Gt) {
            return t(d, Gt);
          }),
        b && en(d, I),
        z
      );
    }
    function _(d, c, p, k) {
      var z = R(p);
      if (typeof z != "function") throw Error(h(150));
      if (((p = z.call(p)), p == null)) throw Error(h(151));
      for (
        var L = (z = null), T = c, I = (c = 0), ge = null, W = p.next();
        T !== null && !W.done;
        I++, W = p.next()
      ) {
        T.index > I ? ((ge = T), (T = null)) : (ge = T.sibling);
        var Gt = v(d, T, W.value, k);
        if (Gt === null) {
          T === null && (T = ge);
          break;
        }
        (e && T && Gt.alternate === null && t(d, T),
          (c = i(Gt, c, I)),
          L === null ? (z = Gt) : (L.sibling = Gt),
          (L = Gt),
          (T = ge));
      }
      if (W.done) return (n(d, T), b && en(d, I), z);
      if (T === null) {
        for (; !W.done; I++, W = p.next())
          ((W = E(d, W.value, k)),
            W !== null &&
              ((c = i(W, c, I)),
              L === null ? (z = W) : (L.sibling = W),
              (L = W)));
        return (b && en(d, I), z);
      }
      for (T = r(d, T); !W.done; I++, W = p.next())
        ((W = S(T, d, I, W.value, k)),
          W !== null &&
            (e && W.alternate !== null && T.delete(W.key === null ? I : W.key),
            (c = i(W, c, I)),
            L === null ? (z = W) : (L.sibling = W),
            (L = W)));
      return (
        e &&
          T.forEach(function (Df) {
            return t(d, Df);
          }),
        b && en(d, I),
        z
      );
    }
    function ce(d, c, p, k) {
      if (
        (typeof p == "object" &&
          p !== null &&
          p.type === Me &&
          p.key === null &&
          (p = p.props.children),
        typeof p == "object" && p !== null)
      ) {
        switch (p.$$typeof) {
          case nt:
            e: {
              for (var z = p.key, L = c; L !== null; ) {
                if (L.key === z) {
                  if (((z = p.type), z === Me)) {
                    if (L.tag === 7) {
                      (n(d, L.sibling),
                        (c = l(L, p.props.children)),
                        (c.return = d),
                        (d = c));
                      break e;
                    }
                  } else if (
                    L.elementType === z ||
                    (typeof z == "object" &&
                      z !== null &&
                      z.$$typeof === Re &&
                      ra(z) === L.type)
                  ) {
                    (n(d, L.sibling),
                      (c = l(L, p.props)),
                      (c.ref = or(d, L, p)),
                      (c.return = d),
                      (d = c));
                    break e;
                  }
                  n(d, L);
                  break;
                } else t(d, L);
                L = L.sibling;
              }
              p.type === Me
                ? ((c = sn(p.props.children, d.mode, k, p.key)),
                  (c.return = d),
                  (d = c))
                : ((k = Sl(p.type, p.key, p.props, null, d.mode, k)),
                  (k.ref = or(d, c, p)),
                  (k.return = d),
                  (d = k));
            }
            return o(d);
          case ze:
            e: {
              for (L = p.key; c !== null; ) {
                if (c.key === L)
                  if (
                    c.tag === 4 &&
                    c.stateNode.containerInfo === p.containerInfo &&
                    c.stateNode.implementation === p.implementation
                  ) {
                    (n(d, c.sibling),
                      (c = l(c, p.children || [])),
                      (c.return = d),
                      (d = c));
                    break e;
                  } else {
                    n(d, c);
                    break;
                  }
                else t(d, c);
                c = c.sibling;
              }
              ((c = ko(p, d.mode, k)), (c.return = d), (d = c));
            }
            return o(d);
          case Re:
            return ((L = p._init), ce(d, c, L(p._payload), k));
        }
        if (On(p)) return x(d, c, p, k);
        if (R(p)) return _(d, c, p, k);
        Jr(d, p);
      }
      return (typeof p == "string" && p !== "") || typeof p == "number"
        ? ((p = "" + p),
          c !== null && c.tag === 6
            ? (n(d, c.sibling), (c = l(c, p)), (c.return = d), (d = c))
            : (n(d, c), (c = Eo(p, d.mode, k)), (c.return = d), (d = c)),
          o(d))
        : n(d, c);
    }
    return ce;
  }
  var _n = la(!0),
    ia = la(!1),
    br = jt(null),
    el = null,
    zn = null,
    Pi = null;
  function Li() {
    Pi = zn = el = null;
  }
  function Ti(e) {
    var t = br.current;
    (q(br), (e._currentValue = t));
  }
  function Mi(e, t, n) {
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
  function Pn(e, t) {
    ((el = e),
      (Pi = zn = null),
      (e = e.dependencies),
      e !== null &&
        e.firstContext !== null &&
        ((e.lanes & t) !== 0 && (Oe = !0), (e.firstContext = null)));
  }
  function qe(e) {
    var t = e._currentValue;
    if (Pi !== e)
      if (((e = { context: e, memoizedValue: t, next: null }), zn === null)) {
        if (el === null) throw Error(h(308));
        ((zn = e), (el.dependencies = { lanes: 0, firstContext: e }));
      } else zn = zn.next = e;
    return t;
  }
  var tn = null;
  function Ri(e) {
    tn === null ? (tn = [e]) : tn.push(e);
  }
  function oa(e, t, n, r) {
    var l = t.interleaved;
    return (
      l === null ? ((n.next = n), Ri(t)) : ((n.next = l.next), (l.next = n)),
      (t.interleaved = n),
      Ct(e, r)
    );
  }
  function Ct(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; )
      ((e.childLanes |= t),
        (n = e.alternate),
        n !== null && (n.childLanes |= t),
        (n = e),
        (e = e.return));
    return n.tag === 3 ? n.stateNode : null;
  }
  var At = !1;
  function Ii(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, interleaved: null, lanes: 0 },
      effects: null,
    };
  }
  function ua(e, t) {
    ((e = e.updateQueue),
      t.updateQueue === e &&
        (t.updateQueue = {
          baseState: e.baseState,
          firstBaseUpdate: e.firstBaseUpdate,
          lastBaseUpdate: e.lastBaseUpdate,
          shared: e.shared,
          effects: e.effects,
        }));
  }
  function xt(e, t) {
    return {
      eventTime: e,
      lane: t,
      tag: 0,
      payload: null,
      callback: null,
      next: null,
    };
  }
  function Vt(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (((r = r.shared), (A & 2) !== 0)) {
      var l = r.pending;
      return (
        l === null ? (t.next = t) : ((t.next = l.next), (l.next = t)),
        (r.pending = t),
        Ct(e, n)
      );
    }
    return (
      (l = r.interleaved),
      l === null ? ((t.next = t), Ri(r)) : ((t.next = l.next), (l.next = t)),
      (r.interleaved = t),
      Ct(e, n)
    );
  }
  function tl(e, t, n) {
    if (
      ((t = t.updateQueue), t !== null && ((t = t.shared), (n & 4194240) !== 0))
    ) {
      var r = t.lanes;
      ((r &= e.pendingLanes), (n |= r), (t.lanes = n), Gl(e, n));
    }
  }
  function aa(e, t) {
    var n = e.updateQueue,
      r = e.alternate;
    if (r !== null && ((r = r.updateQueue), n === r)) {
      var l = null,
        i = null;
      if (((n = n.firstBaseUpdate), n !== null)) {
        do {
          var o = {
            eventTime: n.eventTime,
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: n.callback,
            next: null,
          };
          (i === null ? (l = i = o) : (i = i.next = o), (n = n.next));
        } while (n !== null);
        i === null ? (l = i = t) : (i = i.next = t);
      } else l = i = t;
      ((n = {
        baseState: r.baseState,
        firstBaseUpdate: l,
        lastBaseUpdate: i,
        shared: r.shared,
        effects: r.effects,
      }),
        (e.updateQueue = n));
      return;
    }
    ((e = n.lastBaseUpdate),
      e === null ? (n.firstBaseUpdate = t) : (e.next = t),
      (n.lastBaseUpdate = t));
  }
  function nl(e, t, n, r) {
    var l = e.updateQueue;
    At = !1;
    var i = l.firstBaseUpdate,
      o = l.lastBaseUpdate,
      u = l.shared.pending;
    if (u !== null) {
      l.shared.pending = null;
      var s = u,
        m = s.next;
      ((s.next = null), o === null ? (i = m) : (o.next = m), (o = s));
      var g = e.alternate;
      g !== null &&
        ((g = g.updateQueue),
        (u = g.lastBaseUpdate),
        u !== o &&
          (u === null ? (g.firstBaseUpdate = m) : (u.next = m),
          (g.lastBaseUpdate = s)));
    }
    if (i !== null) {
      var E = l.baseState;
      ((o = 0), (g = m = s = null), (u = i));
      do {
        var v = u.lane,
          S = u.eventTime;
        if ((r & v) === v) {
          g !== null &&
            (g = g.next =
              {
                eventTime: S,
                lane: 0,
                tag: u.tag,
                payload: u.payload,
                callback: u.callback,
                next: null,
              });
          e: {
            var x = e,
              _ = u;
            switch (((v = t), (S = n), _.tag)) {
              case 1:
                if (((x = _.payload), typeof x == "function")) {
                  E = x.call(S, E, v);
                  break e;
                }
                E = x;
                break e;
              case 3:
                x.flags = (x.flags & -65537) | 128;
              case 0:
                if (
                  ((x = _.payload),
                  (v = typeof x == "function" ? x.call(S, E, v) : x),
                  v == null)
                )
                  break e;
                E = C({}, E, v);
                break e;
              case 2:
                At = !0;
            }
          }
          u.callback !== null &&
            u.lane !== 0 &&
            ((e.flags |= 64),
            (v = l.effects),
            v === null ? (l.effects = [u]) : v.push(u));
        } else
          ((S = {
            eventTime: S,
            lane: v,
            tag: u.tag,
            payload: u.payload,
            callback: u.callback,
            next: null,
          }),
            g === null ? ((m = g = S), (s = E)) : (g = g.next = S),
            (o |= v));
        if (((u = u.next), u === null)) {
          if (((u = l.shared.pending), u === null)) break;
          ((v = u),
            (u = v.next),
            (v.next = null),
            (l.lastBaseUpdate = v),
            (l.shared.pending = null));
        }
      } while (!0);
      if (
        (g === null && (s = E),
        (l.baseState = s),
        (l.firstBaseUpdate = m),
        (l.lastBaseUpdate = g),
        (t = l.shared.interleaved),
        t !== null)
      ) {
        l = t;
        do ((o |= l.lane), (l = l.next));
        while (l !== t);
      } else i === null && (l.shared.lanes = 0);
      ((ln |= o), (e.lanes = o), (e.memoizedState = E));
    }
  }
  function sa(e, t, n) {
    if (((e = t.effects), (t.effects = null), e !== null))
      for (t = 0; t < e.length; t++) {
        var r = e[t],
          l = r.callback;
        if (l !== null) {
          if (((r.callback = null), (r = n), typeof l != "function"))
            throw Error(h(191, l));
          l.call(r);
        }
      }
  }
  var ur = {},
    vt = jt(ur),
    ar = jt(ur),
    sr = jt(ur);
  function nn(e) {
    if (e === ur) throw Error(h(174));
    return e;
  }
  function Di(e, t) {
    switch ((Y(sr, t), Y(ar, e), Y(vt, ur), (e = t.nodeType), e)) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Ol(null, "");
        break;
      default:
        ((e = e === 8 ? t.parentNode : t),
          (t = e.namespaceURI || null),
          (e = e.tagName),
          (t = Ol(t, e)));
    }
    (q(vt), Y(vt, t));
  }
  function Ln() {
    (q(vt), q(ar), q(sr));
  }
  function ca(e) {
    nn(sr.current);
    var t = nn(vt.current),
      n = Ol(t, e.type);
    t !== n && (Y(ar, e), Y(vt, n));
  }
  function Oi(e) {
    ar.current === e && (q(vt), q(ar));
  }
  var ee = jt(0);
  function rl(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (
          n !== null &&
          ((n = n.dehydrated), n === null || n.data === "$?" || n.data === "$!")
        )
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        ((t.child.return = t), (t = t.child));
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      ((t.sibling.return = t.return), (t = t.sibling));
    }
    return null;
  }
  var ji = [];
  function Fi() {
    for (var e = 0; e < ji.length; e++)
      ji[e]._workInProgressVersionPrimary = null;
    ji.length = 0;
  }
  var ll = Se.ReactCurrentDispatcher,
    Ui = Se.ReactCurrentBatchConfig,
    rn = 0,
    te = null,
    pe = null,
    ve = null,
    il = !1,
    cr = !1,
    fr = 0,
    tf = 0;
  function Ce() {
    throw Error(h(321));
  }
  function Ai(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!it(e[n], t[n])) return !1;
    return !0;
  }
  function Vi(e, t, n, r, l, i) {
    if (
      ((rn = i),
      (te = t),
      (t.memoizedState = null),
      (t.updateQueue = null),
      (t.lanes = 0),
      (ll.current = e === null || e.memoizedState === null ? of : uf),
      (e = n(r, l)),
      cr)
    ) {
      i = 0;
      do {
        if (((cr = !1), (fr = 0), 25 <= i)) throw Error(h(301));
        ((i += 1),
          (ve = pe = null),
          (t.updateQueue = null),
          (ll.current = af),
          (e = n(r, l)));
      } while (cr);
    }
    if (
      ((ll.current = al),
      (t = pe !== null && pe.next !== null),
      (rn = 0),
      (ve = pe = te = null),
      (il = !1),
      t)
    )
      throw Error(h(300));
    return e;
  }
  function Hi() {
    var e = fr !== 0;
    return ((fr = 0), e);
  }
  function yt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return (ve === null ? (te.memoizedState = ve = e) : (ve = ve.next = e), ve);
  }
  function Je() {
    if (pe === null) {
      var e = te.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = pe.next;
    var t = ve === null ? te.memoizedState : ve.next;
    if (t !== null) ((ve = t), (pe = e));
    else {
      if (e === null) throw Error(h(310));
      ((pe = e),
        (e = {
          memoizedState: pe.memoizedState,
          baseState: pe.baseState,
          baseQueue: pe.baseQueue,
          queue: pe.queue,
          next: null,
        }),
        ve === null ? (te.memoizedState = ve = e) : (ve = ve.next = e));
    }
    return ve;
  }
  function dr(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Bi(e) {
    var t = Je(),
      n = t.queue;
    if (n === null) throw Error(h(311));
    n.lastRenderedReducer = e;
    var r = pe,
      l = r.baseQueue,
      i = n.pending;
    if (i !== null) {
      if (l !== null) {
        var o = l.next;
        ((l.next = i.next), (i.next = o));
      }
      ((r.baseQueue = l = i), (n.pending = null));
    }
    if (l !== null) {
      ((i = l.next), (r = r.baseState));
      var u = (o = null),
        s = null,
        m = i;
      do {
        var g = m.lane;
        if ((rn & g) === g)
          (s !== null &&
            (s = s.next =
              {
                lane: 0,
                action: m.action,
                hasEagerState: m.hasEagerState,
                eagerState: m.eagerState,
                next: null,
              }),
            (r = m.hasEagerState ? m.eagerState : e(r, m.action)));
        else {
          var E = {
            lane: g,
            action: m.action,
            hasEagerState: m.hasEagerState,
            eagerState: m.eagerState,
            next: null,
          };
          (s === null ? ((u = s = E), (o = r)) : (s = s.next = E),
            (te.lanes |= g),
            (ln |= g));
        }
        m = m.next;
      } while (m !== null && m !== i);
      (s === null ? (o = r) : (s.next = u),
        it(r, t.memoizedState) || (Oe = !0),
        (t.memoizedState = r),
        (t.baseState = o),
        (t.baseQueue = s),
        (n.lastRenderedState = r));
    }
    if (((e = n.interleaved), e !== null)) {
      l = e;
      do ((i = l.lane), (te.lanes |= i), (ln |= i), (l = l.next));
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function Wi(e) {
    var t = Je(),
      n = t.queue;
    if (n === null) throw Error(h(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch,
      l = n.pending,
      i = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var o = (l = l.next);
      do ((i = e(i, o.action)), (o = o.next));
      while (o !== l);
      (it(i, t.memoizedState) || (Oe = !0),
        (t.memoizedState = i),
        t.baseQueue === null && (t.baseState = i),
        (n.lastRenderedState = i));
    }
    return [i, r];
  }
  function fa() {}
  function da(e, t) {
    var n = te,
      r = Je(),
      l = t(),
      i = !it(r.memoizedState, l);
    if (
      (i && ((r.memoizedState = l), (Oe = !0)),
      (r = r.queue),
      $i(ha.bind(null, n, r, e), [e]),
      r.getSnapshot !== t || i || (ve !== null && ve.memoizedState.tag & 1))
    ) {
      if (
        ((n.flags |= 2048),
        pr(9, ma.bind(null, n, r, l, t), void 0, null),
        ye === null)
      )
        throw Error(h(349));
      (rn & 30) !== 0 || pa(n, t, l);
    }
    return l;
  }
  function pa(e, t, n) {
    ((e.flags |= 16384),
      (e = { getSnapshot: t, value: n }),
      (t = te.updateQueue),
      t === null
        ? ((t = { lastEffect: null, stores: null }),
          (te.updateQueue = t),
          (t.stores = [e]))
        : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e)));
  }
  function ma(e, t, n, r) {
    ((t.value = n), (t.getSnapshot = r), va(t) && ya(e));
  }
  function ha(e, t, n) {
    return n(function () {
      va(t) && ya(e);
    });
  }
  function va(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !it(e, n);
    } catch {
      return !0;
    }
  }
  function ya(e) {
    var t = Ct(e, 1);
    t !== null && ct(t, e, 1, -1);
  }
  function ga(e) {
    var t = yt();
    return (
      typeof e == "function" && (e = e()),
      (t.memoizedState = t.baseState = e),
      (e = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: dr,
        lastRenderedState: e,
      }),
      (t.queue = e),
      (e = e.dispatch = lf.bind(null, te, e)),
      [t.memoizedState, e]
    );
  }
  function pr(e, t, n, r) {
    return (
      (e = { tag: e, create: t, destroy: n, deps: r, next: null }),
      (t = te.updateQueue),
      t === null
        ? ((t = { lastEffect: null, stores: null }),
          (te.updateQueue = t),
          (t.lastEffect = e.next = e))
        : ((n = t.lastEffect),
          n === null
            ? (t.lastEffect = e.next = e)
            : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e))),
      e
    );
  }
  function Ea() {
    return Je().memoizedState;
  }
  function ol(e, t, n, r) {
    var l = yt();
    ((te.flags |= e),
      (l.memoizedState = pr(1 | t, n, void 0, r === void 0 ? null : r)));
  }
  function ul(e, t, n, r) {
    var l = Je();
    r = r === void 0 ? null : r;
    var i = void 0;
    if (pe !== null) {
      var o = pe.memoizedState;
      if (((i = o.destroy), r !== null && Ai(r, o.deps))) {
        l.memoizedState = pr(t, n, i, r);
        return;
      }
    }
    ((te.flags |= e), (l.memoizedState = pr(1 | t, n, i, r)));
  }
  function ka(e, t) {
    return ol(8390656, 8, e, t);
  }
  function $i(e, t) {
    return ul(2048, 8, e, t);
  }
  function wa(e, t) {
    return ul(4, 2, e, t);
  }
  function Sa(e, t) {
    return ul(4, 4, e, t);
  }
  function Na(e, t) {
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
  function Ca(e, t, n) {
    return (
      (n = n != null ? n.concat([e]) : null),
      ul(4, 4, Na.bind(null, t, e), n)
    );
  }
  function Qi() {}
  function xa(e, t) {
    var n = Je();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Ai(t, r[1])
      ? r[0]
      : ((n.memoizedState = [e, t]), e);
  }
  function _a(e, t) {
    var n = Je();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Ai(t, r[1])
      ? r[0]
      : ((e = e()), (n.memoizedState = [e, t]), e);
  }
  function za(e, t, n) {
    return (rn & 21) === 0
      ? (e.baseState && ((e.baseState = !1), (Oe = !0)), (e.memoizedState = n))
      : (it(n, t) ||
          ((n = ru()), (te.lanes |= n), (ln |= n), (e.baseState = !0)),
        t);
  }
  function nf(e, t) {
    var n = Q;
    ((Q = n !== 0 && 4 > n ? n : 4), e(!0));
    var r = Ui.transition;
    Ui.transition = {};
    try {
      (e(!1), t());
    } finally {
      ((Q = n), (Ui.transition = r));
    }
  }
  function Pa() {
    return Je().memoizedState;
  }
  function rf(e, t, n) {
    var r = $t(e);
    if (
      ((n = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      La(e))
    )
      Ta(t, n);
    else if (((n = oa(e, t, n, r)), n !== null)) {
      var l = Le();
      (ct(n, e, r, l), Ma(n, t, r));
    }
  }
  function lf(e, t, n) {
    var r = $t(e),
      l = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
    if (La(e)) Ta(t, l);
    else {
      var i = e.alternate;
      if (
        e.lanes === 0 &&
        (i === null || i.lanes === 0) &&
        ((i = t.lastRenderedReducer), i !== null)
      )
        try {
          var o = t.lastRenderedState,
            u = i(o, n);
          if (((l.hasEagerState = !0), (l.eagerState = u), it(u, o))) {
            var s = t.interleaved;
            (s === null
              ? ((l.next = l), Ri(t))
              : ((l.next = s.next), (s.next = l)),
              (t.interleaved = l));
            return;
          }
        } catch {
        } finally {
        }
      ((n = oa(e, t, l, r)),
        n !== null && ((l = Le()), ct(n, e, r, l), Ma(n, t, r)));
    }
  }
  function La(e) {
    var t = e.alternate;
    return e === te || (t !== null && t === te);
  }
  function Ta(e, t) {
    cr = il = !0;
    var n = e.pending;
    (n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
      (e.pending = t));
  }
  function Ma(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      ((r &= e.pendingLanes), (n |= r), (t.lanes = n), Gl(e, n));
    }
  }
  var al = {
      readContext: qe,
      useCallback: Ce,
      useContext: Ce,
      useEffect: Ce,
      useImperativeHandle: Ce,
      useInsertionEffect: Ce,
      useLayoutEffect: Ce,
      useMemo: Ce,
      useReducer: Ce,
      useRef: Ce,
      useState: Ce,
      useDebugValue: Ce,
      useDeferredValue: Ce,
      useTransition: Ce,
      useMutableSource: Ce,
      useSyncExternalStore: Ce,
      useId: Ce,
      unstable_isNewReconciler: !1,
    },
    of = {
      readContext: qe,
      useCallback: function (e, t) {
        return ((yt().memoizedState = [e, t === void 0 ? null : t]), e);
      },
      useContext: qe,
      useEffect: ka,
      useImperativeHandle: function (e, t, n) {
        return (
          (n = n != null ? n.concat([e]) : null),
          ol(4194308, 4, Na.bind(null, t, e), n)
        );
      },
      useLayoutEffect: function (e, t) {
        return ol(4194308, 4, e, t);
      },
      useInsertionEffect: function (e, t) {
        return ol(4, 2, e, t);
      },
      useMemo: function (e, t) {
        var n = yt();
        return (
          (t = t === void 0 ? null : t),
          (e = e()),
          (n.memoizedState = [e, t]),
          e
        );
      },
      useReducer: function (e, t, n) {
        var r = yt();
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
          (e = e.dispatch = rf.bind(null, te, e)),
          [r.memoizedState, e]
        );
      },
      useRef: function (e) {
        var t = yt();
        return ((e = { current: e }), (t.memoizedState = e));
      },
      useState: ga,
      useDebugValue: Qi,
      useDeferredValue: function (e) {
        return (yt().memoizedState = e);
      },
      useTransition: function () {
        var e = ga(!1),
          t = e[0];
        return ((e = nf.bind(null, e[1])), (yt().memoizedState = e), [t, e]);
      },
      useMutableSource: function () {},
      useSyncExternalStore: function (e, t, n) {
        var r = te,
          l = yt();
        if (b) {
          if (n === void 0) throw Error(h(407));
          n = n();
        } else {
          if (((n = t()), ye === null)) throw Error(h(349));
          (rn & 30) !== 0 || pa(r, t, n);
        }
        l.memoizedState = n;
        var i = { value: n, getSnapshot: t };
        return (
          (l.queue = i),
          ka(ha.bind(null, r, i, e), [e]),
          (r.flags |= 2048),
          pr(9, ma.bind(null, r, i, n, t), void 0, null),
          n
        );
      },
      useId: function () {
        var e = yt(),
          t = ye.identifierPrefix;
        if (b) {
          var n = Nt,
            r = St;
          ((n = (r & ~(1 << (32 - lt(r) - 1))).toString(32) + n),
            (t = ":" + t + "R" + n),
            (n = fr++),
            0 < n && (t += "H" + n.toString(32)),
            (t += ":"));
        } else ((n = tf++), (t = ":" + t + "r" + n.toString(32) + ":"));
        return (e.memoizedState = t);
      },
      unstable_isNewReconciler: !1,
    },
    uf = {
      readContext: qe,
      useCallback: xa,
      useContext: qe,
      useEffect: $i,
      useImperativeHandle: Ca,
      useInsertionEffect: wa,
      useLayoutEffect: Sa,
      useMemo: _a,
      useReducer: Bi,
      useRef: Ea,
      useState: function () {
        return Bi(dr);
      },
      useDebugValue: Qi,
      useDeferredValue: function (e) {
        var t = Je();
        return za(t, pe.memoizedState, e);
      },
      useTransition: function () {
        var e = Bi(dr)[0],
          t = Je().memoizedState;
        return [e, t];
      },
      useMutableSource: fa,
      useSyncExternalStore: da,
      useId: Pa,
      unstable_isNewReconciler: !1,
    },
    af = {
      readContext: qe,
      useCallback: xa,
      useContext: qe,
      useEffect: $i,
      useImperativeHandle: Ca,
      useInsertionEffect: wa,
      useLayoutEffect: Sa,
      useMemo: _a,
      useReducer: Wi,
      useRef: Ea,
      useState: function () {
        return Wi(dr);
      },
      useDebugValue: Qi,
      useDeferredValue: function (e) {
        var t = Je();
        return pe === null ? (t.memoizedState = e) : za(t, pe.memoizedState, e);
      },
      useTransition: function () {
        var e = Wi(dr)[0],
          t = Je().memoizedState;
        return [e, t];
      },
      useMutableSource: fa,
      useSyncExternalStore: da,
      useId: Pa,
      unstable_isNewReconciler: !1,
    };
  function ut(e, t) {
    if (e && e.defaultProps) {
      ((t = C({}, t)), (e = e.defaultProps));
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Ki(e, t, n, r) {
    ((t = e.memoizedState),
      (n = n(r, t)),
      (n = n == null ? t : C({}, t, n)),
      (e.memoizedState = n),
      e.lanes === 0 && (e.updateQueue.baseState = n));
  }
  var sl = {
    isMounted: function (e) {
      return (e = e._reactInternals) ? Zt(e) === e : !1;
    },
    enqueueSetState: function (e, t, n) {
      e = e._reactInternals;
      var r = Le(),
        l = $t(e),
        i = xt(r, l);
      ((i.payload = t),
        n != null && (i.callback = n),
        (t = Vt(e, i, l)),
        t !== null && (ct(t, e, l, r), tl(t, e, l)));
    },
    enqueueReplaceState: function (e, t, n) {
      e = e._reactInternals;
      var r = Le(),
        l = $t(e),
        i = xt(r, l);
      ((i.tag = 1),
        (i.payload = t),
        n != null && (i.callback = n),
        (t = Vt(e, i, l)),
        t !== null && (ct(t, e, l, r), tl(t, e, l)));
    },
    enqueueForceUpdate: function (e, t) {
      e = e._reactInternals;
      var n = Le(),
        r = $t(e),
        l = xt(n, r);
      ((l.tag = 2),
        t != null && (l.callback = t),
        (t = Vt(e, l, r)),
        t !== null && (ct(t, e, r, n), tl(t, e, r)));
    },
  };
  function Ra(e, t, n, r, l, i, o) {
    return (
      (e = e.stateNode),
      typeof e.shouldComponentUpdate == "function"
        ? e.shouldComponentUpdate(r, i, o)
        : t.prototype && t.prototype.isPureReactComponent
          ? !bn(n, r) || !bn(l, i)
          : !0
    );
  }
  function Ia(e, t, n) {
    var r = !1,
      l = Ft,
      i = t.contextType;
    return (
      typeof i == "object" && i !== null
        ? (i = qe(i))
        : ((l = De(t) ? Jt : Ne.current),
          (r = t.contextTypes),
          (i = (r = r != null) ? Sn(e, l) : Ft)),
      (t = new t(n, i)),
      (e.memoizedState =
        t.state !== null && t.state !== void 0 ? t.state : null),
      (t.updater = sl),
      (e.stateNode = t),
      (t._reactInternals = e),
      r &&
        ((e = e.stateNode),
        (e.__reactInternalMemoizedUnmaskedChildContext = l),
        (e.__reactInternalMemoizedMaskedChildContext = i)),
      t
    );
  }
  function Da(e, t, n, r) {
    ((e = t.state),
      typeof t.componentWillReceiveProps == "function" &&
        t.componentWillReceiveProps(n, r),
      typeof t.UNSAFE_componentWillReceiveProps == "function" &&
        t.UNSAFE_componentWillReceiveProps(n, r),
      t.state !== e && sl.enqueueReplaceState(t, t.state, null));
  }
  function Gi(e, t, n, r) {
    var l = e.stateNode;
    ((l.props = n), (l.state = e.memoizedState), (l.refs = {}), Ii(e));
    var i = t.contextType;
    (typeof i == "object" && i !== null
      ? (l.context = qe(i))
      : ((i = De(t) ? Jt : Ne.current), (l.context = Sn(e, i))),
      (l.state = e.memoizedState),
      (i = t.getDerivedStateFromProps),
      typeof i == "function" && (Ki(e, t, i, n), (l.state = e.memoizedState)),
      typeof t.getDerivedStateFromProps == "function" ||
        typeof l.getSnapshotBeforeUpdate == "function" ||
        (typeof l.UNSAFE_componentWillMount != "function" &&
          typeof l.componentWillMount != "function") ||
        ((t = l.state),
        typeof l.componentWillMount == "function" && l.componentWillMount(),
        typeof l.UNSAFE_componentWillMount == "function" &&
          l.UNSAFE_componentWillMount(),
        t !== l.state && sl.enqueueReplaceState(l, l.state, null),
        nl(e, n, l, r),
        (l.state = e.memoizedState)),
      typeof l.componentDidMount == "function" && (e.flags |= 4194308));
  }
  function Tn(e, t) {
    try {
      var n = "",
        r = t;
      do ((n += H(r)), (r = r.return));
      while (r);
      var l = n;
    } catch (i) {
      l =
        `
Error generating stack: ` +
        i.message +
        `
` +
        i.stack;
    }
    return { value: e, source: t, stack: l, digest: null };
  }
  function Xi(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function Yi(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function () {
        throw n;
      });
    }
  }
  var sf = typeof WeakMap == "function" ? WeakMap : Map;
  function Oa(e, t, n) {
    ((n = xt(-1, n)), (n.tag = 3), (n.payload = { element: null }));
    var r = t.value;
    return (
      (n.callback = function () {
        (vl || ((vl = !0), (co = r)), Yi(e, t));
      }),
      n
    );
  }
  function ja(e, t, n) {
    ((n = xt(-1, n)), (n.tag = 3));
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var l = t.value;
      ((n.payload = function () {
        return r(l);
      }),
        (n.callback = function () {
          Yi(e, t);
        }));
    }
    var i = e.stateNode;
    return (
      i !== null &&
        typeof i.componentDidCatch == "function" &&
        (n.callback = function () {
          (Yi(e, t),
            typeof r != "function" &&
              (Bt === null ? (Bt = new Set([this])) : Bt.add(this)));
          var o = t.stack;
          this.componentDidCatch(t.value, {
            componentStack: o !== null ? o : "",
          });
        }),
      n
    );
  }
  function Fa(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new sf();
      var l = new Set();
      r.set(t, l);
    } else ((l = r.get(t)), l === void 0 && ((l = new Set()), r.set(t, l)));
    l.has(n) || (l.add(n), (e = Nf.bind(null, e, t, n)), t.then(e, e));
  }
  function Ua(e) {
    do {
      var t;
      if (
        ((t = e.tag === 13) &&
          ((t = e.memoizedState),
          (t = t !== null ? t.dehydrated !== null : !0)),
        t)
      )
        return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Aa(e, t, n, r, l) {
    return (e.mode & 1) === 0
      ? (e === t
          ? (e.flags |= 65536)
          : ((e.flags |= 128),
            (n.flags |= 131072),
            (n.flags &= -52805),
            n.tag === 1 &&
              (n.alternate === null
                ? (n.tag = 17)
                : ((t = xt(-1, 1)), (t.tag = 2), Vt(n, t, 1))),
            (n.lanes |= 1)),
        e)
      : ((e.flags |= 65536), (e.lanes = l), e);
  }
  var cf = Se.ReactCurrentOwner,
    Oe = !1;
  function Pe(e, t, n, r) {
    t.child = e === null ? ia(t, null, n, r) : _n(t, e.child, n, r);
  }
  function Va(e, t, n, r, l) {
    n = n.render;
    var i = t.ref;
    return (
      Pn(t, l),
      (r = Vi(e, t, n, r, i, l)),
      (n = Hi()),
      e !== null && !Oe
        ? ((t.updateQueue = e.updateQueue),
          (t.flags &= -2053),
          (e.lanes &= ~l),
          _t(e, t, l))
        : (b && n && Ni(t), (t.flags |= 1), Pe(e, t, r, l), t.child)
    );
  }
  function Ha(e, t, n, r, l) {
    if (e === null) {
      var i = n.type;
      return typeof i == "function" &&
        !go(i) &&
        i.defaultProps === void 0 &&
        n.compare === null &&
        n.defaultProps === void 0
        ? ((t.tag = 15), (t.type = i), Ba(e, t, i, r, l))
        : ((e = Sl(n.type, null, r, t, t.mode, l)),
          (e.ref = t.ref),
          (e.return = t),
          (t.child = e));
    }
    if (((i = e.child), (e.lanes & l) === 0)) {
      var o = i.memoizedProps;
      if (
        ((n = n.compare), (n = n !== null ? n : bn), n(o, r) && e.ref === t.ref)
      )
        return _t(e, t, l);
    }
    return (
      (t.flags |= 1),
      (e = Kt(i, r)),
      (e.ref = t.ref),
      (e.return = t),
      (t.child = e)
    );
  }
  function Ba(e, t, n, r, l) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (bn(i, r) && e.ref === t.ref)
        if (((Oe = !1), (t.pendingProps = r = i), (e.lanes & l) !== 0))
          (e.flags & 131072) !== 0 && (Oe = !0);
        else return ((t.lanes = e.lanes), _t(e, t, l));
    }
    return Zi(e, t, n, r, l);
  }
  function Wa(e, t, n) {
    var r = t.pendingProps,
      l = r.children,
      i = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden")
      if ((t.mode & 1) === 0)
        ((t.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null,
        }),
          Y(Rn, Qe),
          (Qe |= n));
      else {
        if ((n & 1073741824) === 0)
          return (
            (e = i !== null ? i.baseLanes | n : n),
            (t.lanes = t.childLanes = 1073741824),
            (t.memoizedState = {
              baseLanes: e,
              cachePool: null,
              transitions: null,
            }),
            (t.updateQueue = null),
            Y(Rn, Qe),
            (Qe |= e),
            null
          );
        ((t.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null,
        }),
          (r = i !== null ? i.baseLanes : n),
          Y(Rn, Qe),
          (Qe |= r));
      }
    else
      (i !== null ? ((r = i.baseLanes | n), (t.memoizedState = null)) : (r = n),
        Y(Rn, Qe),
        (Qe |= r));
    return (Pe(e, t, l, n), t.child);
  }
  function $a(e, t) {
    var n = t.ref;
    ((e === null && n !== null) || (e !== null && e.ref !== n)) &&
      ((t.flags |= 512), (t.flags |= 2097152));
  }
  function Zi(e, t, n, r, l) {
    var i = De(n) ? Jt : Ne.current;
    return (
      (i = Sn(t, i)),
      Pn(t, l),
      (n = Vi(e, t, n, r, i, l)),
      (r = Hi()),
      e !== null && !Oe
        ? ((t.updateQueue = e.updateQueue),
          (t.flags &= -2053),
          (e.lanes &= ~l),
          _t(e, t, l))
        : (b && r && Ni(t), (t.flags |= 1), Pe(e, t, n, l), t.child)
    );
  }
  function Qa(e, t, n, r, l) {
    if (De(n)) {
      var i = !0;
      Gr(t);
    } else i = !1;
    if ((Pn(t, l), t.stateNode === null))
      (fl(e, t), Ia(t, n, r), Gi(t, n, r, l), (r = !0));
    else if (e === null) {
      var o = t.stateNode,
        u = t.memoizedProps;
      o.props = u;
      var s = o.context,
        m = n.contextType;
      typeof m == "object" && m !== null
        ? (m = qe(m))
        : ((m = De(n) ? Jt : Ne.current), (m = Sn(t, m)));
      var g = n.getDerivedStateFromProps,
        E =
          typeof g == "function" ||
          typeof o.getSnapshotBeforeUpdate == "function";
      (E ||
        (typeof o.UNSAFE_componentWillReceiveProps != "function" &&
          typeof o.componentWillReceiveProps != "function") ||
        ((u !== r || s !== m) && Da(t, o, r, m)),
        (At = !1));
      var v = t.memoizedState;
      ((o.state = v),
        nl(t, r, o, l),
        (s = t.memoizedState),
        u !== r || v !== s || Ie.current || At
          ? (typeof g == "function" && (Ki(t, n, g, r), (s = t.memoizedState)),
            (u = At || Ra(t, n, u, r, v, s, m))
              ? (E ||
                  (typeof o.UNSAFE_componentWillMount != "function" &&
                    typeof o.componentWillMount != "function") ||
                  (typeof o.componentWillMount == "function" &&
                    o.componentWillMount(),
                  typeof o.UNSAFE_componentWillMount == "function" &&
                    o.UNSAFE_componentWillMount()),
                typeof o.componentDidMount == "function" &&
                  (t.flags |= 4194308))
              : (typeof o.componentDidMount == "function" &&
                  (t.flags |= 4194308),
                (t.memoizedProps = r),
                (t.memoizedState = s)),
            (o.props = r),
            (o.state = s),
            (o.context = m),
            (r = u))
          : (typeof o.componentDidMount == "function" && (t.flags |= 4194308),
            (r = !1)));
    } else {
      ((o = t.stateNode),
        ua(e, t),
        (u = t.memoizedProps),
        (m = t.type === t.elementType ? u : ut(t.type, u)),
        (o.props = m),
        (E = t.pendingProps),
        (v = o.context),
        (s = n.contextType),
        typeof s == "object" && s !== null
          ? (s = qe(s))
          : ((s = De(n) ? Jt : Ne.current), (s = Sn(t, s))));
      var S = n.getDerivedStateFromProps;
      ((g =
        typeof S == "function" ||
        typeof o.getSnapshotBeforeUpdate == "function") ||
        (typeof o.UNSAFE_componentWillReceiveProps != "function" &&
          typeof o.componentWillReceiveProps != "function") ||
        ((u !== E || v !== s) && Da(t, o, r, s)),
        (At = !1),
        (v = t.memoizedState),
        (o.state = v),
        nl(t, r, o, l));
      var x = t.memoizedState;
      u !== E || v !== x || Ie.current || At
        ? (typeof S == "function" && (Ki(t, n, S, r), (x = t.memoizedState)),
          (m = At || Ra(t, n, m, r, v, x, s) || !1)
            ? (g ||
                (typeof o.UNSAFE_componentWillUpdate != "function" &&
                  typeof o.componentWillUpdate != "function") ||
                (typeof o.componentWillUpdate == "function" &&
                  o.componentWillUpdate(r, x, s),
                typeof o.UNSAFE_componentWillUpdate == "function" &&
                  o.UNSAFE_componentWillUpdate(r, x, s)),
              typeof o.componentDidUpdate == "function" && (t.flags |= 4),
              typeof o.getSnapshotBeforeUpdate == "function" &&
                (t.flags |= 1024))
            : (typeof o.componentDidUpdate != "function" ||
                (u === e.memoizedProps && v === e.memoizedState) ||
                (t.flags |= 4),
              typeof o.getSnapshotBeforeUpdate != "function" ||
                (u === e.memoizedProps && v === e.memoizedState) ||
                (t.flags |= 1024),
              (t.memoizedProps = r),
              (t.memoizedState = x)),
          (o.props = r),
          (o.state = x),
          (o.context = s),
          (r = m))
        : (typeof o.componentDidUpdate != "function" ||
            (u === e.memoizedProps && v === e.memoizedState) ||
            (t.flags |= 4),
          typeof o.getSnapshotBeforeUpdate != "function" ||
            (u === e.memoizedProps && v === e.memoizedState) ||
            (t.flags |= 1024),
          (r = !1));
    }
    return qi(e, t, n, r, i, l);
  }
  function qi(e, t, n, r, l, i) {
    $a(e, t);
    var o = (t.flags & 128) !== 0;
    if (!r && !o) return (l && Zu(t, n, !1), _t(e, t, i));
    ((r = t.stateNode), (cf.current = t));
    var u =
      o && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return (
      (t.flags |= 1),
      e !== null && o
        ? ((t.child = _n(t, e.child, null, i)), (t.child = _n(t, null, u, i)))
        : Pe(e, t, u, i),
      (t.memoizedState = r.state),
      l && Zu(t, n, !0),
      t.child
    );
  }
  function Ka(e) {
    var t = e.stateNode;
    (t.pendingContext
      ? Xu(e, t.pendingContext, t.pendingContext !== t.context)
      : t.context && Xu(e, t.context, !1),
      Di(e, t.containerInfo));
  }
  function Ga(e, t, n, r, l) {
    return (xn(), zi(l), (t.flags |= 256), Pe(e, t, n, r), t.child);
  }
  var Ji = { dehydrated: null, treeContext: null, retryLane: 0 };
  function bi(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Xa(e, t, n) {
    var r = t.pendingProps,
      l = ee.current,
      i = !1,
      o = (t.flags & 128) !== 0,
      u;
    if (
      ((u = o) ||
        (u = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0),
      u
        ? ((i = !0), (t.flags &= -129))
        : (e === null || e.memoizedState !== null) && (l |= 1),
      Y(ee, l & 1),
      e === null)
    )
      return (
        _i(t),
        (e = t.memoizedState),
        e !== null && ((e = e.dehydrated), e !== null)
          ? ((t.mode & 1) === 0
              ? (t.lanes = 1)
              : e.data === "$!"
                ? (t.lanes = 8)
                : (t.lanes = 1073741824),
            null)
          : ((o = r.children),
            (e = r.fallback),
            i
              ? ((r = t.mode),
                (i = t.child),
                (o = { mode: "hidden", children: o }),
                (r & 1) === 0 && i !== null
                  ? ((i.childLanes = 0), (i.pendingProps = o))
                  : (i = Nl(o, r, 0, null)),
                (e = sn(e, r, n, null)),
                (i.return = t),
                (e.return = t),
                (i.sibling = e),
                (t.child = i),
                (t.child.memoizedState = bi(n)),
                (t.memoizedState = Ji),
                e)
              : eo(t, o))
      );
    if (((l = e.memoizedState), l !== null && ((u = l.dehydrated), u !== null)))
      return ff(e, t, o, r, u, l, n);
    if (i) {
      ((i = r.fallback), (o = t.mode), (l = e.child), (u = l.sibling));
      var s = { mode: "hidden", children: r.children };
      return (
        (o & 1) === 0 && t.child !== l
          ? ((r = t.child),
            (r.childLanes = 0),
            (r.pendingProps = s),
            (t.deletions = null))
          : ((r = Kt(l, s)), (r.subtreeFlags = l.subtreeFlags & 14680064)),
        u !== null ? (i = Kt(u, i)) : ((i = sn(i, o, n, null)), (i.flags |= 2)),
        (i.return = t),
        (r.return = t),
        (r.sibling = i),
        (t.child = r),
        (r = i),
        (i = t.child),
        (o = e.child.memoizedState),
        (o =
          o === null
            ? bi(n)
            : {
                baseLanes: o.baseLanes | n,
                cachePool: null,
                transitions: o.transitions,
              }),
        (i.memoizedState = o),
        (i.childLanes = e.childLanes & ~n),
        (t.memoizedState = Ji),
        r
      );
    }
    return (
      (i = e.child),
      (e = i.sibling),
      (r = Kt(i, { mode: "visible", children: r.children })),
      (t.mode & 1) === 0 && (r.lanes = n),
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
  function eo(e, t) {
    return (
      (t = Nl({ mode: "visible", children: t }, e.mode, 0, null)),
      (t.return = e),
      (e.child = t)
    );
  }
  function cl(e, t, n, r) {
    return (
      r !== null && zi(r),
      _n(t, e.child, null, n),
      (e = eo(t, t.pendingProps.children)),
      (e.flags |= 2),
      (t.memoizedState = null),
      e
    );
  }
  function ff(e, t, n, r, l, i, o) {
    if (n)
      return t.flags & 256
        ? ((t.flags &= -257), (r = Xi(Error(h(422)))), cl(e, t, o, r))
        : t.memoizedState !== null
          ? ((t.child = e.child), (t.flags |= 128), null)
          : ((i = r.fallback),
            (l = t.mode),
            (r = Nl({ mode: "visible", children: r.children }, l, 0, null)),
            (i = sn(i, l, o, null)),
            (i.flags |= 2),
            (r.return = t),
            (i.return = t),
            (r.sibling = i),
            (t.child = r),
            (t.mode & 1) !== 0 && _n(t, e.child, null, o),
            (t.child.memoizedState = bi(o)),
            (t.memoizedState = Ji),
            i);
    if ((t.mode & 1) === 0) return cl(e, t, o, null);
    if (l.data === "$!") {
      if (((r = l.nextSibling && l.nextSibling.dataset), r)) var u = r.dgst;
      return (
        (r = u),
        (i = Error(h(419))),
        (r = Xi(i, r, void 0)),
        cl(e, t, o, r)
      );
    }
    if (((u = (o & e.childLanes) !== 0), Oe || u)) {
      if (((r = ye), r !== null)) {
        switch (o & -o) {
          case 4:
            l = 2;
            break;
          case 16:
            l = 8;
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
            l = 32;
            break;
          case 536870912:
            l = 268435456;
            break;
          default:
            l = 0;
        }
        ((l = (l & (r.suspendedLanes | o)) !== 0 ? 0 : l),
          l !== 0 &&
            l !== i.retryLane &&
            ((i.retryLane = l), Ct(e, l), ct(r, e, l, -1)));
      }
      return (yo(), (r = Xi(Error(h(421)))), cl(e, t, o, r));
    }
    return l.data === "$?"
      ? ((t.flags |= 128),
        (t.child = e.child),
        (t = Cf.bind(null, e)),
        (l._reactRetry = t),
        null)
      : ((e = i.treeContext),
        ($e = Ot(l.nextSibling)),
        (We = t),
        (b = !0),
        (ot = null),
        e !== null &&
          ((Ye[Ze++] = St),
          (Ye[Ze++] = Nt),
          (Ye[Ze++] = bt),
          (St = e.id),
          (Nt = e.overflow),
          (bt = t)),
        (t = eo(t, r.children)),
        (t.flags |= 4096),
        t);
  }
  function Ya(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    (r !== null && (r.lanes |= t), Mi(e.return, t, n));
  }
  function to(e, t, n, r, l) {
    var i = e.memoizedState;
    i === null
      ? (e.memoizedState = {
          isBackwards: t,
          rendering: null,
          renderingStartTime: 0,
          last: r,
          tail: n,
          tailMode: l,
        })
      : ((i.isBackwards = t),
        (i.rendering = null),
        (i.renderingStartTime = 0),
        (i.last = r),
        (i.tail = n),
        (i.tailMode = l));
  }
  function Za(e, t, n) {
    var r = t.pendingProps,
      l = r.revealOrder,
      i = r.tail;
    if ((Pe(e, t, r.children, n), (r = ee.current), (r & 2) !== 0))
      ((r = (r & 1) | 2), (t.flags |= 128));
    else {
      if (e !== null && (e.flags & 128) !== 0)
        e: for (e = t.child; e !== null; ) {
          if (e.tag === 13) e.memoizedState !== null && Ya(e, n, t);
          else if (e.tag === 19) Ya(e, n, t);
          else if (e.child !== null) {
            ((e.child.return = e), (e = e.child));
            continue;
          }
          if (e === t) break e;
          for (; e.sibling === null; ) {
            if (e.return === null || e.return === t) break e;
            e = e.return;
          }
          ((e.sibling.return = e.return), (e = e.sibling));
        }
      r &= 1;
    }
    if ((Y(ee, r), (t.mode & 1) === 0)) t.memoizedState = null;
    else
      switch (l) {
        case "forwards":
          for (n = t.child, l = null; n !== null; )
            ((e = n.alternate),
              e !== null && rl(e) === null && (l = n),
              (n = n.sibling));
          ((n = l),
            n === null
              ? ((l = t.child), (t.child = null))
              : ((l = n.sibling), (n.sibling = null)),
            to(t, !1, l, n, i));
          break;
        case "backwards":
          for (n = null, l = t.child, t.child = null; l !== null; ) {
            if (((e = l.alternate), e !== null && rl(e) === null)) {
              t.child = l;
              break;
            }
            ((e = l.sibling), (l.sibling = n), (n = l), (l = e));
          }
          to(t, !0, n, null, i);
          break;
        case "together":
          to(t, !1, null, null, void 0);
          break;
        default:
          t.memoizedState = null;
      }
    return t.child;
  }
  function fl(e, t) {
    (t.mode & 1) === 0 &&
      e !== null &&
      ((e.alternate = null), (t.alternate = null), (t.flags |= 2));
  }
  function _t(e, t, n) {
    if (
      (e !== null && (t.dependencies = e.dependencies),
      (ln |= t.lanes),
      (n & t.childLanes) === 0)
    )
      return null;
    if (e !== null && t.child !== e.child) throw Error(h(153));
    if (t.child !== null) {
      for (
        e = t.child, n = Kt(e, e.pendingProps), t.child = n, n.return = t;
        e.sibling !== null;
      )
        ((e = e.sibling),
          (n = n.sibling = Kt(e, e.pendingProps)),
          (n.return = t));
      n.sibling = null;
    }
    return t.child;
  }
  function df(e, t, n) {
    switch (t.tag) {
      case 3:
        (Ka(t), xn());
        break;
      case 5:
        ca(t);
        break;
      case 1:
        De(t.type) && Gr(t);
        break;
      case 4:
        Di(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context,
          l = t.memoizedProps.value;
        (Y(br, r._currentValue), (r._currentValue = l));
        break;
      case 13:
        if (((r = t.memoizedState), r !== null))
          return r.dehydrated !== null
            ? (Y(ee, ee.current & 1), (t.flags |= 128), null)
            : (n & t.child.childLanes) !== 0
              ? Xa(e, t, n)
              : (Y(ee, ee.current & 1),
                (e = _t(e, t, n)),
                e !== null ? e.sibling : null);
        Y(ee, ee.current & 1);
        break;
      case 19:
        if (((r = (n & t.childLanes) !== 0), (e.flags & 128) !== 0)) {
          if (r) return Za(e, t, n);
          t.flags |= 128;
        }
        if (
          ((l = t.memoizedState),
          l !== null &&
            ((l.rendering = null), (l.tail = null), (l.lastEffect = null)),
          Y(ee, ee.current),
          r)
        )
          break;
        return null;
      case 22:
      case 23:
        return ((t.lanes = 0), Wa(e, t, n));
    }
    return _t(e, t, n);
  }
  var qa, no, Ja, ba;
  ((qa = function (e, t) {
    for (var n = t.child; n !== null; ) {
      if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
      else if (n.tag !== 4 && n.child !== null) {
        ((n.child.return = n), (n = n.child));
        continue;
      }
      if (n === t) break;
      for (; n.sibling === null; ) {
        if (n.return === null || n.return === t) return;
        n = n.return;
      }
      ((n.sibling.return = n.return), (n = n.sibling));
    }
  }),
    (no = function () {}),
    (Ja = function (e, t, n, r) {
      var l = e.memoizedProps;
      if (l !== r) {
        ((e = t.stateNode), nn(vt.current));
        var i = null;
        switch (n) {
          case "input":
            ((l = Ml(e, l)), (r = Ml(e, r)), (i = []));
            break;
          case "select":
            ((l = C({}, l, { value: void 0 })),
              (r = C({}, r, { value: void 0 })),
              (i = []));
            break;
          case "textarea":
            ((l = Dl(e, l)), (r = Dl(e, r)), (i = []));
            break;
          default:
            typeof l.onClick != "function" &&
              typeof r.onClick == "function" &&
              (e.onclick = $r);
        }
        jl(n, r);
        var o;
        n = null;
        for (m in l)
          if (!r.hasOwnProperty(m) && l.hasOwnProperty(m) && l[m] != null)
            if (m === "style") {
              var u = l[m];
              for (o in u) u.hasOwnProperty(o) && (n || (n = {}), (n[o] = ""));
            } else
              m !== "dangerouslySetInnerHTML" &&
                m !== "children" &&
                m !== "suppressContentEditableWarning" &&
                m !== "suppressHydrationWarning" &&
                m !== "autoFocus" &&
                (D.hasOwnProperty(m)
                  ? i || (i = [])
                  : (i = i || []).push(m, null));
        for (m in r) {
          var s = r[m];
          if (
            ((u = l != null ? l[m] : void 0),
            r.hasOwnProperty(m) && s !== u && (s != null || u != null))
          )
            if (m === "style")
              if (u) {
                for (o in u)
                  !u.hasOwnProperty(o) ||
                    (s && s.hasOwnProperty(o)) ||
                    (n || (n = {}), (n[o] = ""));
                for (o in s)
                  s.hasOwnProperty(o) &&
                    u[o] !== s[o] &&
                    (n || (n = {}), (n[o] = s[o]));
              } else (n || (i || (i = []), i.push(m, n)), (n = s));
            else
              m === "dangerouslySetInnerHTML"
                ? ((s = s ? s.__html : void 0),
                  (u = u ? u.__html : void 0),
                  s != null && u !== s && (i = i || []).push(m, s))
                : m === "children"
                  ? (typeof s != "string" && typeof s != "number") ||
                    (i = i || []).push(m, "" + s)
                  : m !== "suppressContentEditableWarning" &&
                    m !== "suppressHydrationWarning" &&
                    (D.hasOwnProperty(m)
                      ? (s != null && m === "onScroll" && Z("scroll", e),
                        i || u === s || (i = []))
                      : (i = i || []).push(m, s));
        }
        n && (i = i || []).push("style", n);
        var m = i;
        (t.updateQueue = m) && (t.flags |= 4);
      }
    }),
    (ba = function (e, t, n, r) {
      n !== r && (t.flags |= 4);
    }));
  function mr(e, t) {
    if (!b)
      switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var n = null; t !== null; )
            (t.alternate !== null && (n = t), (t = t.sibling));
          n === null ? (e.tail = null) : (n.sibling = null);
          break;
        case "collapsed":
          n = e.tail;
          for (var r = null; n !== null; )
            (n.alternate !== null && (r = n), (n = n.sibling));
          r === null
            ? t || e.tail === null
              ? (e.tail = null)
              : (e.tail.sibling = null)
            : (r.sibling = null);
      }
  }
  function xe(e) {
    var t = e.alternate !== null && e.alternate.child === e.child,
      n = 0,
      r = 0;
    if (t)
      for (var l = e.child; l !== null; )
        ((n |= l.lanes | l.childLanes),
          (r |= l.subtreeFlags & 14680064),
          (r |= l.flags & 14680064),
          (l.return = e),
          (l = l.sibling));
    else
      for (l = e.child; l !== null; )
        ((n |= l.lanes | l.childLanes),
          (r |= l.subtreeFlags),
          (r |= l.flags),
          (l.return = e),
          (l = l.sibling));
    return ((e.subtreeFlags |= r), (e.childLanes = n), t);
  }
  function pf(e, t, n) {
    var r = t.pendingProps;
    switch ((Ci(t), t.tag)) {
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
        return (xe(t), null);
      case 1:
        return (De(t.type) && Kr(), xe(t), null);
      case 3:
        return (
          (r = t.stateNode),
          Ln(),
          q(Ie),
          q(Ne),
          Fi(),
          r.pendingContext &&
            ((r.context = r.pendingContext), (r.pendingContext = null)),
          (e === null || e.child === null) &&
            (qr(t)
              ? (t.flags |= 4)
              : e === null ||
                (e.memoizedState.isDehydrated && (t.flags & 256) === 0) ||
                ((t.flags |= 1024), ot !== null && (mo(ot), (ot = null)))),
          no(e, t),
          xe(t),
          null
        );
      case 5:
        Oi(t);
        var l = nn(sr.current);
        if (((n = t.type), e !== null && t.stateNode != null))
          (Ja(e, t, n, r, l),
            e.ref !== t.ref && ((t.flags |= 512), (t.flags |= 2097152)));
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(h(166));
            return (xe(t), null);
          }
          if (((e = nn(vt.current)), qr(t))) {
            ((r = t.stateNode), (n = t.type));
            var i = t.memoizedProps;
            switch (((r[ht] = t), (r[lr] = i), (e = (t.mode & 1) !== 0), n)) {
              case "dialog":
                (Z("cancel", r), Z("close", r));
                break;
              case "iframe":
              case "object":
              case "embed":
                Z("load", r);
                break;
              case "video":
              case "audio":
                for (l = 0; l < tr.length; l++) Z(tr[l], r);
                break;
              case "source":
                Z("error", r);
                break;
              case "img":
              case "image":
              case "link":
                (Z("error", r), Z("load", r));
                break;
              case "details":
                Z("toggle", r);
                break;
              case "input":
                (Io(r, i), Z("invalid", r));
                break;
              case "select":
                ((r._wrapperState = { wasMultiple: !!i.multiple }),
                  Z("invalid", r));
                break;
              case "textarea":
                (jo(r, i), Z("invalid", r));
            }
            (jl(n, i), (l = null));
            for (var o in i)
              if (i.hasOwnProperty(o)) {
                var u = i[o];
                o === "children"
                  ? typeof u == "string"
                    ? r.textContent !== u &&
                      (i.suppressHydrationWarning !== !0 &&
                        Wr(r.textContent, u, e),
                      (l = ["children", u]))
                    : typeof u == "number" &&
                      r.textContent !== "" + u &&
                      (i.suppressHydrationWarning !== !0 &&
                        Wr(r.textContent, u, e),
                      (l = ["children", "" + u]))
                  : D.hasOwnProperty(o) &&
                    u != null &&
                    o === "onScroll" &&
                    Z("scroll", r);
              }
            switch (n) {
              case "input":
                (kr(r), Oo(r, i, !0));
                break;
              case "textarea":
                (kr(r), Uo(r));
                break;
              case "select":
              case "option":
                break;
              default:
                typeof i.onClick == "function" && (r.onclick = $r);
            }
            ((r = l), (t.updateQueue = r), r !== null && (t.flags |= 4));
          } else {
            ((o = l.nodeType === 9 ? l : l.ownerDocument),
              e === "http://www.w3.org/1999/xhtml" && (e = Ao(n)),
              e === "http://www.w3.org/1999/xhtml"
                ? n === "script"
                  ? ((e = o.createElement("div")),
                    (e.innerHTML = "<script><\/script>"),
                    (e = e.removeChild(e.firstChild)))
                  : typeof r.is == "string"
                    ? (e = o.createElement(n, { is: r.is }))
                    : ((e = o.createElement(n)),
                      n === "select" &&
                        ((o = e),
                        r.multiple
                          ? (o.multiple = !0)
                          : r.size && (o.size = r.size)))
                : (e = o.createElementNS(e, n)),
              (e[ht] = t),
              (e[lr] = r),
              qa(e, t, !1, !1),
              (t.stateNode = e));
            e: {
              switch (((o = Fl(n, r)), n)) {
                case "dialog":
                  (Z("cancel", e), Z("close", e), (l = r));
                  break;
                case "iframe":
                case "object":
                case "embed":
                  (Z("load", e), (l = r));
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < tr.length; l++) Z(tr[l], e);
                  l = r;
                  break;
                case "source":
                  (Z("error", e), (l = r));
                  break;
                case "img":
                case "image":
                case "link":
                  (Z("error", e), Z("load", e), (l = r));
                  break;
                case "details":
                  (Z("toggle", e), (l = r));
                  break;
                case "input":
                  (Io(e, r), (l = Ml(e, r)), Z("invalid", e));
                  break;
                case "option":
                  l = r;
                  break;
                case "select":
                  ((e._wrapperState = { wasMultiple: !!r.multiple }),
                    (l = C({}, r, { value: void 0 })),
                    Z("invalid", e));
                  break;
                case "textarea":
                  (jo(e, r), (l = Dl(e, r)), Z("invalid", e));
                  break;
                default:
                  l = r;
              }
              (jl(n, l), (u = l));
              for (i in u)
                if (u.hasOwnProperty(i)) {
                  var s = u[i];
                  i === "style"
                    ? Bo(e, s)
                    : i === "dangerouslySetInnerHTML"
                      ? ((s = s ? s.__html : void 0), s != null && Vo(e, s))
                      : i === "children"
                        ? typeof s == "string"
                          ? (n !== "textarea" || s !== "") && jn(e, s)
                          : typeof s == "number" && jn(e, "" + s)
                        : i !== "suppressContentEditableWarning" &&
                          i !== "suppressHydrationWarning" &&
                          i !== "autoFocus" &&
                          (D.hasOwnProperty(i)
                            ? s != null && i === "onScroll" && Z("scroll", e)
                            : s != null && Ae(e, i, s, o));
                }
              switch (n) {
                case "input":
                  (kr(e), Oo(e, r, !1));
                  break;
                case "textarea":
                  (kr(e), Uo(e));
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + $(r.value));
                  break;
                case "select":
                  ((e.multiple = !!r.multiple),
                    (i = r.value),
                    i != null
                      ? cn(e, !!r.multiple, i, !1)
                      : r.defaultValue != null &&
                        cn(e, !!r.multiple, r.defaultValue, !0));
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = $r);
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
        return (xe(t), null);
      case 6:
        if (e && t.stateNode != null) ba(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(h(166));
          if (((n = nn(sr.current)), nn(vt.current), qr(t))) {
            if (
              ((r = t.stateNode),
              (n = t.memoizedProps),
              (r[ht] = t),
              (i = r.nodeValue !== n) && ((e = We), e !== null))
            )
              switch (e.tag) {
                case 3:
                  Wr(r.nodeValue, n, (e.mode & 1) !== 0);
                  break;
                case 5:
                  e.memoizedProps.suppressHydrationWarning !== !0 &&
                    Wr(r.nodeValue, n, (e.mode & 1) !== 0);
              }
            i && (t.flags |= 4);
          } else
            ((r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r)),
              (r[ht] = t),
              (t.stateNode = r));
        }
        return (xe(t), null);
      case 13:
        if (
          (q(ee),
          (r = t.memoizedState),
          e === null ||
            (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
        ) {
          if (b && $e !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0)
            (na(), xn(), (t.flags |= 98560), (i = !1));
          else if (((i = qr(t)), r !== null && r.dehydrated !== null)) {
            if (e === null) {
              if (!i) throw Error(h(318));
              if (
                ((i = t.memoizedState),
                (i = i !== null ? i.dehydrated : null),
                !i)
              )
                throw Error(h(317));
              i[ht] = t;
            } else
              (xn(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4));
            (xe(t), (i = !1));
          } else (ot !== null && (mo(ot), (ot = null)), (i = !0));
          if (!i) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0
          ? ((t.lanes = n), t)
          : ((r = r !== null),
            r !== (e !== null && e.memoizedState !== null) &&
              r &&
              ((t.child.flags |= 8192),
              (t.mode & 1) !== 0 &&
                (e === null || (ee.current & 1) !== 0
                  ? me === 0 && (me = 3)
                  : yo())),
            t.updateQueue !== null && (t.flags |= 4),
            xe(t),
            null);
      case 4:
        return (
          Ln(),
          no(e, t),
          e === null && nr(t.stateNode.containerInfo),
          xe(t),
          null
        );
      case 10:
        return (Ti(t.type._context), xe(t), null);
      case 17:
        return (De(t.type) && Kr(), xe(t), null);
      case 19:
        if ((q(ee), (i = t.memoizedState), i === null)) return (xe(t), null);
        if (((r = (t.flags & 128) !== 0), (o = i.rendering), o === null))
          if (r) mr(i, !1);
          else {
            if (me !== 0 || (e !== null && (e.flags & 128) !== 0))
              for (e = t.child; e !== null; ) {
                if (((o = rl(e)), o !== null)) {
                  for (
                    t.flags |= 128,
                      mr(i, !1),
                      r = o.updateQueue,
                      r !== null && ((t.updateQueue = r), (t.flags |= 4)),
                      t.subtreeFlags = 0,
                      r = n,
                      n = t.child;
                    n !== null;
                  )
                    ((i = n),
                      (e = r),
                      (i.flags &= 14680066),
                      (o = i.alternate),
                      o === null
                        ? ((i.childLanes = 0),
                          (i.lanes = e),
                          (i.child = null),
                          (i.subtreeFlags = 0),
                          (i.memoizedProps = null),
                          (i.memoizedState = null),
                          (i.updateQueue = null),
                          (i.dependencies = null),
                          (i.stateNode = null))
                        : ((i.childLanes = o.childLanes),
                          (i.lanes = o.lanes),
                          (i.child = o.child),
                          (i.subtreeFlags = 0),
                          (i.deletions = null),
                          (i.memoizedProps = o.memoizedProps),
                          (i.memoizedState = o.memoizedState),
                          (i.updateQueue = o.updateQueue),
                          (i.type = o.type),
                          (e = o.dependencies),
                          (i.dependencies =
                            e === null
                              ? null
                              : {
                                  lanes: e.lanes,
                                  firstContext: e.firstContext,
                                })),
                      (n = n.sibling));
                  return (Y(ee, (ee.current & 1) | 2), t.child);
                }
                e = e.sibling;
              }
            i.tail !== null &&
              se() > In &&
              ((t.flags |= 128), (r = !0), mr(i, !1), (t.lanes = 4194304));
          }
        else {
          if (!r)
            if (((e = rl(o)), e !== null)) {
              if (
                ((t.flags |= 128),
                (r = !0),
                (n = e.updateQueue),
                n !== null && ((t.updateQueue = n), (t.flags |= 4)),
                mr(i, !0),
                i.tail === null &&
                  i.tailMode === "hidden" &&
                  !o.alternate &&
                  !b)
              )
                return (xe(t), null);
            } else
              2 * se() - i.renderingStartTime > In &&
                n !== 1073741824 &&
                ((t.flags |= 128), (r = !0), mr(i, !1), (t.lanes = 4194304));
          i.isBackwards
            ? ((o.sibling = t.child), (t.child = o))
            : ((n = i.last),
              n !== null ? (n.sibling = o) : (t.child = o),
              (i.last = o));
        }
        return i.tail !== null
          ? ((t = i.tail),
            (i.rendering = t),
            (i.tail = t.sibling),
            (i.renderingStartTime = se()),
            (t.sibling = null),
            (n = ee.current),
            Y(ee, r ? (n & 1) | 2 : n & 1),
            t)
          : (xe(t), null);
      case 22:
      case 23:
        return (
          vo(),
          (r = t.memoizedState !== null),
          e !== null && (e.memoizedState !== null) !== r && (t.flags |= 8192),
          r && (t.mode & 1) !== 0
            ? (Qe & 1073741824) !== 0 &&
              (xe(t), t.subtreeFlags & 6 && (t.flags |= 8192))
            : xe(t),
          null
        );
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(h(156, t.tag));
  }
  function mf(e, t) {
    switch ((Ci(t), t.tag)) {
      case 1:
        return (
          De(t.type) && Kr(),
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 3:
        return (
          Ln(),
          q(Ie),
          q(Ne),
          Fi(),
          (e = t.flags),
          (e & 65536) !== 0 && (e & 128) === 0
            ? ((t.flags = (e & -65537) | 128), t)
            : null
        );
      case 5:
        return (Oi(t), null);
      case 13:
        if (
          (q(ee), (e = t.memoizedState), e !== null && e.dehydrated !== null)
        ) {
          if (t.alternate === null) throw Error(h(340));
          xn();
        }
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 19:
        return (q(ee), null);
      case 4:
        return (Ln(), null);
      case 10:
        return (Ti(t.type._context), null);
      case 22:
      case 23:
        return (vo(), null);
      case 24:
        return null;
      default:
        return null;
    }
  }
  var dl = !1,
    _e = !1,
    hf = typeof WeakSet == "function" ? WeakSet : Set,
    N = null;
  function Mn(e, t) {
    var n = e.ref;
    if (n !== null)
      if (typeof n == "function")
        try {
          n(null);
        } catch (r) {
          ie(e, t, r);
        }
      else n.current = null;
  }
  function ro(e, t, n) {
    try {
      n();
    } catch (r) {
      ie(e, t, r);
    }
  }
  var es = !1;
  function vf(e, t) {
    if (((hi = Rr), (e = Ru()), ui(e))) {
      if ("selectionStart" in e)
        var n = { start: e.selectionStart, end: e.selectionEnd };
      else
        e: {
          n = ((n = e.ownerDocument) && n.defaultView) || window;
          var r = n.getSelection && n.getSelection();
          if (r && r.rangeCount !== 0) {
            n = r.anchorNode;
            var l = r.anchorOffset,
              i = r.focusNode;
            r = r.focusOffset;
            try {
              (n.nodeType, i.nodeType);
            } catch {
              n = null;
              break e;
            }
            var o = 0,
              u = -1,
              s = -1,
              m = 0,
              g = 0,
              E = e,
              v = null;
            t: for (;;) {
              for (
                var S;
                E !== n || (l !== 0 && E.nodeType !== 3) || (u = o + l),
                  E !== i || (r !== 0 && E.nodeType !== 3) || (s = o + r),
                  E.nodeType === 3 && (o += E.nodeValue.length),
                  (S = E.firstChild) !== null;
              )
                ((v = E), (E = S));
              for (;;) {
                if (E === e) break t;
                if (
                  (v === n && ++m === l && (u = o),
                  v === i && ++g === r && (s = o),
                  (S = E.nextSibling) !== null)
                )
                  break;
                ((E = v), (v = E.parentNode));
              }
              E = S;
            }
            n = u === -1 || s === -1 ? null : { start: u, end: s };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (
      vi = { focusedElem: e, selectionRange: n }, Rr = !1, N = t;
      N !== null;
    )
      if (((t = N), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null))
        ((e.return = t), (N = e));
      else
        for (; N !== null; ) {
          t = N;
          try {
            var x = t.alternate;
            if ((t.flags & 1024) !== 0)
              switch (t.tag) {
                case 0:
                case 11:
                case 15:
                  break;
                case 1:
                  if (x !== null) {
                    var _ = x.memoizedProps,
                      ce = x.memoizedState,
                      d = t.stateNode,
                      c = d.getSnapshotBeforeUpdate(
                        t.elementType === t.type ? _ : ut(t.type, _),
                        ce,
                      );
                    d.__reactInternalSnapshotBeforeUpdate = c;
                  }
                  break;
                case 3:
                  var p = t.stateNode.containerInfo;
                  p.nodeType === 1
                    ? (p.textContent = "")
                    : p.nodeType === 9 &&
                      p.documentElement &&
                      p.removeChild(p.documentElement);
                  break;
                case 5:
                case 6:
                case 4:
                case 17:
                  break;
                default:
                  throw Error(h(163));
              }
          } catch (k) {
            ie(t, t.return, k);
          }
          if (((e = t.sibling), e !== null)) {
            ((e.return = t.return), (N = e));
            break;
          }
          N = t.return;
        }
    return ((x = es), (es = !1), x);
  }
  function hr(e, t, n) {
    var r = t.updateQueue;
    if (((r = r !== null ? r.lastEffect : null), r !== null)) {
      var l = (r = r.next);
      do {
        if ((l.tag & e) === e) {
          var i = l.destroy;
          ((l.destroy = void 0), i !== void 0 && ro(t, n, i));
        }
        l = l.next;
      } while (l !== r);
    }
  }
  function pl(e, t) {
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
  function lo(e) {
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
  function ts(e) {
    var t = e.alternate;
    (t !== null && ((e.alternate = null), ts(t)),
      (e.child = null),
      (e.deletions = null),
      (e.sibling = null),
      e.tag === 5 &&
        ((t = e.stateNode),
        t !== null &&
          (delete t[ht],
          delete t[lr],
          delete t[ki],
          delete t[qc],
          delete t[Jc])),
      (e.stateNode = null),
      (e.return = null),
      (e.dependencies = null),
      (e.memoizedProps = null),
      (e.memoizedState = null),
      (e.pendingProps = null),
      (e.stateNode = null),
      (e.updateQueue = null));
  }
  function ns(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function rs(e) {
    e: for (;;) {
      for (; e.sibling === null; ) {
        if (e.return === null || ns(e.return)) return null;
        e = e.return;
      }
      for (
        e.sibling.return = e.return, e = e.sibling;
        e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
      ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        ((e.child.return = e), (e = e.child));
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function io(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
      ((e = e.stateNode),
        t
          ? n.nodeType === 8
            ? n.parentNode.insertBefore(e, t)
            : n.insertBefore(e, t)
          : (n.nodeType === 8
              ? ((t = n.parentNode), t.insertBefore(e, n))
              : ((t = n), t.appendChild(e)),
            (n = n._reactRootContainer),
            n != null || t.onclick !== null || (t.onclick = $r)));
    else if (r !== 4 && ((e = e.child), e !== null))
      for (io(e, t, n), e = e.sibling; e !== null; )
        (io(e, t, n), (e = e.sibling));
  }
  function oo(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
      ((e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e));
    else if (r !== 4 && ((e = e.child), e !== null))
      for (oo(e, t, n), e = e.sibling; e !== null; )
        (oo(e, t, n), (e = e.sibling));
  }
  var ke = null,
    at = !1;
  function Ht(e, t, n) {
    for (n = n.child; n !== null; ) (ls(e, t, n), (n = n.sibling));
  }
  function ls(e, t, n) {
    if (mt && typeof mt.onCommitFiberUnmount == "function")
      try {
        mt.onCommitFiberUnmount(_r, n);
      } catch {}
    switch (n.tag) {
      case 5:
        _e || Mn(n, t);
      case 6:
        var r = ke,
          l = at;
        ((ke = null),
          Ht(e, t, n),
          (ke = r),
          (at = l),
          ke !== null &&
            (at
              ? ((e = ke),
                (n = n.stateNode),
                e.nodeType === 8
                  ? e.parentNode.removeChild(n)
                  : e.removeChild(n))
              : ke.removeChild(n.stateNode)));
        break;
      case 18:
        ke !== null &&
          (at
            ? ((e = ke),
              (n = n.stateNode),
              e.nodeType === 8
                ? Ei(e.parentNode, n)
                : e.nodeType === 1 && Ei(e, n),
              Gn(e))
            : Ei(ke, n.stateNode));
        break;
      case 4:
        ((r = ke),
          (l = at),
          (ke = n.stateNode.containerInfo),
          (at = !0),
          Ht(e, t, n),
          (ke = r),
          (at = l));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (
          !_e &&
          ((r = n.updateQueue), r !== null && ((r = r.lastEffect), r !== null))
        ) {
          l = r = r.next;
          do {
            var i = l,
              o = i.destroy;
            ((i = i.tag),
              o !== void 0 && ((i & 2) !== 0 || (i & 4) !== 0) && ro(n, t, o),
              (l = l.next));
          } while (l !== r);
        }
        Ht(e, t, n);
        break;
      case 1:
        if (
          !_e &&
          (Mn(n, t),
          (r = n.stateNode),
          typeof r.componentWillUnmount == "function")
        )
          try {
            ((r.props = n.memoizedProps),
              (r.state = n.memoizedState),
              r.componentWillUnmount());
          } catch (u) {
            ie(n, t, u);
          }
        Ht(e, t, n);
        break;
      case 21:
        Ht(e, t, n);
        break;
      case 22:
        n.mode & 1
          ? ((_e = (r = _e) || n.memoizedState !== null), Ht(e, t, n), (_e = r))
          : Ht(e, t, n);
        break;
      default:
        Ht(e, t, n);
    }
  }
  function is(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      (n === null && (n = e.stateNode = new hf()),
        t.forEach(function (r) {
          var l = xf.bind(null, e, r);
          n.has(r) || (n.add(r), r.then(l, l));
        }));
    }
  }
  function st(e, t) {
    var n = t.deletions;
    if (n !== null)
      for (var r = 0; r < n.length; r++) {
        var l = n[r];
        try {
          var i = e,
            o = t,
            u = o;
          e: for (; u !== null; ) {
            switch (u.tag) {
              case 5:
                ((ke = u.stateNode), (at = !1));
                break e;
              case 3:
                ((ke = u.stateNode.containerInfo), (at = !0));
                break e;
              case 4:
                ((ke = u.stateNode.containerInfo), (at = !0));
                break e;
            }
            u = u.return;
          }
          if (ke === null) throw Error(h(160));
          (ls(i, o, l), (ke = null), (at = !1));
          var s = l.alternate;
          (s !== null && (s.return = null), (l.return = null));
        } catch (m) {
          ie(l, t, m);
        }
      }
    if (t.subtreeFlags & 12854)
      for (t = t.child; t !== null; ) (os(t, e), (t = t.sibling));
  }
  function os(e, t) {
    var n = e.alternate,
      r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if ((st(t, e), gt(e), r & 4)) {
          try {
            (hr(3, e, e.return), pl(3, e));
          } catch (_) {
            ie(e, e.return, _);
          }
          try {
            hr(5, e, e.return);
          } catch (_) {
            ie(e, e.return, _);
          }
        }
        break;
      case 1:
        (st(t, e), gt(e), r & 512 && n !== null && Mn(n, n.return));
        break;
      case 5:
        if (
          (st(t, e),
          gt(e),
          r & 512 && n !== null && Mn(n, n.return),
          e.flags & 32)
        ) {
          var l = e.stateNode;
          try {
            jn(l, "");
          } catch (_) {
            ie(e, e.return, _);
          }
        }
        if (r & 4 && ((l = e.stateNode), l != null)) {
          var i = e.memoizedProps,
            o = n !== null ? n.memoizedProps : i,
            u = e.type,
            s = e.updateQueue;
          if (((e.updateQueue = null), s !== null))
            try {
              (u === "input" &&
                i.type === "radio" &&
                i.name != null &&
                Do(l, i),
                Fl(u, o));
              var m = Fl(u, i);
              for (o = 0; o < s.length; o += 2) {
                var g = s[o],
                  E = s[o + 1];
                g === "style"
                  ? Bo(l, E)
                  : g === "dangerouslySetInnerHTML"
                    ? Vo(l, E)
                    : g === "children"
                      ? jn(l, E)
                      : Ae(l, g, E, m);
              }
              switch (u) {
                case "input":
                  Rl(l, i);
                  break;
                case "textarea":
                  Fo(l, i);
                  break;
                case "select":
                  var v = l._wrapperState.wasMultiple;
                  l._wrapperState.wasMultiple = !!i.multiple;
                  var S = i.value;
                  S != null
                    ? cn(l, !!i.multiple, S, !1)
                    : v !== !!i.multiple &&
                      (i.defaultValue != null
                        ? cn(l, !!i.multiple, i.defaultValue, !0)
                        : cn(l, !!i.multiple, i.multiple ? [] : "", !1));
              }
              l[lr] = i;
            } catch (_) {
              ie(e, e.return, _);
            }
        }
        break;
      case 6:
        if ((st(t, e), gt(e), r & 4)) {
          if (e.stateNode === null) throw Error(h(162));
          ((l = e.stateNode), (i = e.memoizedProps));
          try {
            l.nodeValue = i;
          } catch (_) {
            ie(e, e.return, _);
          }
        }
        break;
      case 3:
        if (
          (st(t, e), gt(e), r & 4 && n !== null && n.memoizedState.isDehydrated)
        )
          try {
            Gn(t.containerInfo);
          } catch (_) {
            ie(e, e.return, _);
          }
        break;
      case 4:
        (st(t, e), gt(e));
        break;
      case 13:
        (st(t, e),
          gt(e),
          (l = e.child),
          l.flags & 8192 &&
            ((i = l.memoizedState !== null),
            (l.stateNode.isHidden = i),
            !i ||
              (l.alternate !== null && l.alternate.memoizedState !== null) ||
              (so = se())),
          r & 4 && is(e));
        break;
      case 22:
        if (
          ((g = n !== null && n.memoizedState !== null),
          e.mode & 1 ? ((_e = (m = _e) || g), st(t, e), (_e = m)) : st(t, e),
          gt(e),
          r & 8192)
        ) {
          if (
            ((m = e.memoizedState !== null),
            (e.stateNode.isHidden = m) && !g && (e.mode & 1) !== 0)
          )
            for (N = e, g = e.child; g !== null; ) {
              for (E = N = g; N !== null; ) {
                switch (((v = N), (S = v.child), v.tag)) {
                  case 0:
                  case 11:
                  case 14:
                  case 15:
                    hr(4, v, v.return);
                    break;
                  case 1:
                    Mn(v, v.return);
                    var x = v.stateNode;
                    if (typeof x.componentWillUnmount == "function") {
                      ((r = v), (n = v.return));
                      try {
                        ((t = r),
                          (x.props = t.memoizedProps),
                          (x.state = t.memoizedState),
                          x.componentWillUnmount());
                      } catch (_) {
                        ie(r, n, _);
                      }
                    }
                    break;
                  case 5:
                    Mn(v, v.return);
                    break;
                  case 22:
                    if (v.memoizedState !== null) {
                      ss(E);
                      continue;
                    }
                }
                S !== null ? ((S.return = v), (N = S)) : ss(E);
              }
              g = g.sibling;
            }
          e: for (g = null, E = e; ; ) {
            if (E.tag === 5) {
              if (g === null) {
                g = E;
                try {
                  ((l = E.stateNode),
                    m
                      ? ((i = l.style),
                        typeof i.setProperty == "function"
                          ? i.setProperty("display", "none", "important")
                          : (i.display = "none"))
                      : ((u = E.stateNode),
                        (s = E.memoizedProps.style),
                        (o =
                          s != null && s.hasOwnProperty("display")
                            ? s.display
                            : null),
                        (u.style.display = Ho("display", o))));
                } catch (_) {
                  ie(e, e.return, _);
                }
              }
            } else if (E.tag === 6) {
              if (g === null)
                try {
                  E.stateNode.nodeValue = m ? "" : E.memoizedProps;
                } catch (_) {
                  ie(e, e.return, _);
                }
            } else if (
              ((E.tag !== 22 && E.tag !== 23) ||
                E.memoizedState === null ||
                E === e) &&
              E.child !== null
            ) {
              ((E.child.return = E), (E = E.child));
              continue;
            }
            if (E === e) break e;
            for (; E.sibling === null; ) {
              if (E.return === null || E.return === e) break e;
              (g === E && (g = null), (E = E.return));
            }
            (g === E && (g = null),
              (E.sibling.return = E.return),
              (E = E.sibling));
          }
        }
        break;
      case 19:
        (st(t, e), gt(e), r & 4 && is(e));
        break;
      case 21:
        break;
      default:
        (st(t, e), gt(e));
    }
  }
  function gt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (ns(n)) {
              var r = n;
              break e;
            }
            n = n.return;
          }
          throw Error(h(160));
        }
        switch (r.tag) {
          case 5:
            var l = r.stateNode;
            r.flags & 32 && (jn(l, ""), (r.flags &= -33));
            var i = rs(e);
            oo(e, i, l);
            break;
          case 3:
          case 4:
            var o = r.stateNode.containerInfo,
              u = rs(e);
            io(e, u, o);
            break;
          default:
            throw Error(h(161));
        }
      } catch (s) {
        ie(e, e.return, s);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function yf(e, t, n) {
    ((N = e), us(e));
  }
  function us(e, t, n) {
    for (var r = (e.mode & 1) !== 0; N !== null; ) {
      var l = N,
        i = l.child;
      if (l.tag === 22 && r) {
        var o = l.memoizedState !== null || dl;
        if (!o) {
          var u = l.alternate,
            s = (u !== null && u.memoizedState !== null) || _e;
          u = dl;
          var m = _e;
          if (((dl = o), (_e = s) && !m))
            for (N = l; N !== null; )
              ((o = N),
                (s = o.child),
                o.tag === 22 && o.memoizedState !== null
                  ? cs(l)
                  : s !== null
                    ? ((s.return = o), (N = s))
                    : cs(l));
          for (; i !== null; ) ((N = i), us(i), (i = i.sibling));
          ((N = l), (dl = u), (_e = m));
        }
        as(e);
      } else
        (l.subtreeFlags & 8772) !== 0 && i !== null
          ? ((i.return = l), (N = i))
          : as(e);
    }
  }
  function as(e) {
    for (; N !== null; ) {
      var t = N;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0)
            switch (t.tag) {
              case 0:
              case 11:
              case 15:
                _e || pl(5, t);
                break;
              case 1:
                var r = t.stateNode;
                if (t.flags & 4 && !_e)
                  if (n === null) r.componentDidMount();
                  else {
                    var l =
                      t.elementType === t.type
                        ? n.memoizedProps
                        : ut(t.type, n.memoizedProps);
                    r.componentDidUpdate(
                      l,
                      n.memoizedState,
                      r.__reactInternalSnapshotBeforeUpdate,
                    );
                  }
                var i = t.updateQueue;
                i !== null && sa(t, i, r);
                break;
              case 3:
                var o = t.updateQueue;
                if (o !== null) {
                  if (((n = null), t.child !== null))
                    switch (t.child.tag) {
                      case 5:
                        n = t.child.stateNode;
                        break;
                      case 1:
                        n = t.child.stateNode;
                    }
                  sa(t, o, n);
                }
                break;
              case 5:
                var u = t.stateNode;
                if (n === null && t.flags & 4) {
                  n = u;
                  var s = t.memoizedProps;
                  switch (t.type) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                      s.autoFocus && n.focus();
                      break;
                    case "img":
                      s.src && (n.src = s.src);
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
                  var m = t.alternate;
                  if (m !== null) {
                    var g = m.memoizedState;
                    if (g !== null) {
                      var E = g.dehydrated;
                      E !== null && Gn(E);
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
                throw Error(h(163));
            }
          _e || (t.flags & 512 && lo(t));
        } catch (v) {
          ie(t, t.return, v);
        }
      }
      if (t === e) {
        N = null;
        break;
      }
      if (((n = t.sibling), n !== null)) {
        ((n.return = t.return), (N = n));
        break;
      }
      N = t.return;
    }
  }
  function ss(e) {
    for (; N !== null; ) {
      var t = N;
      if (t === e) {
        N = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        ((n.return = t.return), (N = n));
        break;
      }
      N = t.return;
    }
  }
  function cs(e) {
    for (; N !== null; ) {
      var t = N;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              pl(4, t);
            } catch (s) {
              ie(t, n, s);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var l = t.return;
              try {
                r.componentDidMount();
              } catch (s) {
                ie(t, l, s);
              }
            }
            var i = t.return;
            try {
              lo(t);
            } catch (s) {
              ie(t, i, s);
            }
            break;
          case 5:
            var o = t.return;
            try {
              lo(t);
            } catch (s) {
              ie(t, o, s);
            }
        }
      } catch (s) {
        ie(t, t.return, s);
      }
      if (t === e) {
        N = null;
        break;
      }
      var u = t.sibling;
      if (u !== null) {
        ((u.return = t.return), (N = u));
        break;
      }
      N = t.return;
    }
  }
  var gf = Math.ceil,
    ml = Se.ReactCurrentDispatcher,
    uo = Se.ReactCurrentOwner,
    be = Se.ReactCurrentBatchConfig,
    A = 0,
    ye = null,
    fe = null,
    we = 0,
    Qe = 0,
    Rn = jt(0),
    me = 0,
    vr = null,
    ln = 0,
    hl = 0,
    ao = 0,
    yr = null,
    je = null,
    so = 0,
    In = 1 / 0,
    zt = null,
    vl = !1,
    co = null,
    Bt = null,
    yl = !1,
    Wt = null,
    gl = 0,
    gr = 0,
    fo = null,
    El = -1,
    kl = 0;
  function Le() {
    return (A & 6) !== 0 ? se() : El !== -1 ? El : (El = se());
  }
  function $t(e) {
    return (e.mode & 1) === 0
      ? 1
      : (A & 2) !== 0 && we !== 0
        ? we & -we
        : ef.transition !== null
          ? (kl === 0 && (kl = ru()), kl)
          : ((e = Q),
            e !== 0 ||
              ((e = window.event), (e = e === void 0 ? 16 : du(e.type))),
            e);
  }
  function ct(e, t, n, r) {
    if (50 < gr) throw ((gr = 0), (fo = null), Error(h(185)));
    (Bn(e, n, r),
      ((A & 2) === 0 || e !== ye) &&
        (e === ye && ((A & 2) === 0 && (hl |= n), me === 4 && Qt(e, we)),
        Fe(e, r),
        n === 1 &&
          A === 0 &&
          (t.mode & 1) === 0 &&
          ((In = se() + 500), Xr && Ut())));
  }
  function Fe(e, t) {
    var n = e.callbackNode;
    ec(e, t);
    var r = Lr(e, e === ye ? we : 0);
    if (r === 0)
      (n !== null && eu(n), (e.callbackNode = null), (e.callbackPriority = 0));
    else if (((t = r & -r), e.callbackPriority !== t)) {
      if ((n != null && eu(n), t === 1))
        (e.tag === 0 ? bc(ds.bind(null, e)) : qu(ds.bind(null, e)),
          Yc(function () {
            (A & 6) === 0 && Ut();
          }),
          (n = null));
      else {
        switch (lu(r)) {
          case 1:
            n = $l;
            break;
          case 4:
            n = tu;
            break;
          case 16:
            n = xr;
            break;
          case 536870912:
            n = nu;
            break;
          default:
            n = xr;
        }
        n = ks(n, fs.bind(null, e));
      }
      ((e.callbackPriority = t), (e.callbackNode = n));
    }
  }
  function fs(e, t) {
    if (((El = -1), (kl = 0), (A & 6) !== 0)) throw Error(h(327));
    var n = e.callbackNode;
    if (Dn() && e.callbackNode !== n) return null;
    var r = Lr(e, e === ye ? we : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = wl(e, r);
    else {
      t = r;
      var l = A;
      A |= 2;
      var i = ms();
      (ye !== e || we !== t) && ((zt = null), (In = se() + 500), un(e, t));
      do
        try {
          wf();
          break;
        } catch (u) {
          ps(e, u);
        }
      while (!0);
      (Li(),
        (ml.current = i),
        (A = l),
        fe !== null ? (t = 0) : ((ye = null), (we = 0), (t = me)));
    }
    if (t !== 0) {
      if (
        (t === 2 && ((l = Ql(e)), l !== 0 && ((r = l), (t = po(e, l)))),
        t === 1)
      )
        throw ((n = vr), un(e, 0), Qt(e, r), Fe(e, se()), n);
      if (t === 6) Qt(e, r);
      else {
        if (
          ((l = e.current.alternate),
          (r & 30) === 0 &&
            !Ef(l) &&
            ((t = wl(e, r)),
            t === 2 && ((i = Ql(e)), i !== 0 && ((r = i), (t = po(e, i)))),
            t === 1))
        )
          throw ((n = vr), un(e, 0), Qt(e, r), Fe(e, se()), n);
        switch (((e.finishedWork = l), (e.finishedLanes = r), t)) {
          case 0:
          case 1:
            throw Error(h(345));
          case 2:
            an(e, je, zt);
            break;
          case 3:
            if (
              (Qt(e, r),
              (r & 130023424) === r && ((t = so + 500 - se()), 10 < t))
            ) {
              if (Lr(e, 0) !== 0) break;
              if (((l = e.suspendedLanes), (l & r) !== r)) {
                (Le(), (e.pingedLanes |= e.suspendedLanes & l));
                break;
              }
              e.timeoutHandle = gi(an.bind(null, e, je, zt), t);
              break;
            }
            an(e, je, zt);
            break;
          case 4:
            if ((Qt(e, r), (r & 4194240) === r)) break;
            for (t = e.eventTimes, l = -1; 0 < r; ) {
              var o = 31 - lt(r);
              ((i = 1 << o), (o = t[o]), o > l && (l = o), (r &= ~i));
            }
            if (
              ((r = l),
              (r = se() - r),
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
                            : 1960 * gf(r / 1960)) - r),
              10 < r)
            ) {
              e.timeoutHandle = gi(an.bind(null, e, je, zt), r);
              break;
            }
            an(e, je, zt);
            break;
          case 5:
            an(e, je, zt);
            break;
          default:
            throw Error(h(329));
        }
      }
    }
    return (Fe(e, se()), e.callbackNode === n ? fs.bind(null, e) : null);
  }
  function po(e, t) {
    var n = yr;
    return (
      e.current.memoizedState.isDehydrated && (un(e, t).flags |= 256),
      (e = wl(e, t)),
      e !== 2 && ((t = je), (je = n), t !== null && mo(t)),
      e
    );
  }
  function mo(e) {
    je === null ? (je = e) : je.push.apply(je, e);
  }
  function Ef(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && ((n = n.stores), n !== null))
          for (var r = 0; r < n.length; r++) {
            var l = n[r],
              i = l.getSnapshot;
            l = l.value;
            try {
              if (!it(i(), l)) return !1;
            } catch {
              return !1;
            }
          }
      }
      if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
        ((n.return = t), (t = n));
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
    }
    return !0;
  }
  function Qt(e, t) {
    for (
      t &= ~ao,
        t &= ~hl,
        e.suspendedLanes |= t,
        e.pingedLanes &= ~t,
        e = e.expirationTimes;
      0 < t;
    ) {
      var n = 31 - lt(t),
        r = 1 << n;
      ((e[n] = -1), (t &= ~r));
    }
  }
  function ds(e) {
    if ((A & 6) !== 0) throw Error(h(327));
    Dn();
    var t = Lr(e, 0);
    if ((t & 1) === 0) return (Fe(e, se()), null);
    var n = wl(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = Ql(e);
      r !== 0 && ((t = r), (n = po(e, r)));
    }
    if (n === 1) throw ((n = vr), un(e, 0), Qt(e, t), Fe(e, se()), n);
    if (n === 6) throw Error(h(345));
    return (
      (e.finishedWork = e.current.alternate),
      (e.finishedLanes = t),
      an(e, je, zt),
      Fe(e, se()),
      null
    );
  }
  function ho(e, t) {
    var n = A;
    A |= 1;
    try {
      return e(t);
    } finally {
      ((A = n), A === 0 && ((In = se() + 500), Xr && Ut()));
    }
  }
  function on(e) {
    Wt !== null && Wt.tag === 0 && (A & 6) === 0 && Dn();
    var t = A;
    A |= 1;
    var n = be.transition,
      r = Q;
    try {
      if (((be.transition = null), (Q = 1), e)) return e();
    } finally {
      ((Q = r), (be.transition = n), (A = t), (A & 6) === 0 && Ut());
    }
  }
  function vo() {
    ((Qe = Rn.current), q(Rn));
  }
  function un(e, t) {
    ((e.finishedWork = null), (e.finishedLanes = 0));
    var n = e.timeoutHandle;
    if ((n !== -1 && ((e.timeoutHandle = -1), Xc(n)), fe !== null))
      for (n = fe.return; n !== null; ) {
        var r = n;
        switch ((Ci(r), r.tag)) {
          case 1:
            ((r = r.type.childContextTypes), r != null && Kr());
            break;
          case 3:
            (Ln(), q(Ie), q(Ne), Fi());
            break;
          case 5:
            Oi(r);
            break;
          case 4:
            Ln();
            break;
          case 13:
            q(ee);
            break;
          case 19:
            q(ee);
            break;
          case 10:
            Ti(r.type._context);
            break;
          case 22:
          case 23:
            vo();
        }
        n = n.return;
      }
    if (
      ((ye = e),
      (fe = e = Kt(e.current, null)),
      (we = Qe = t),
      (me = 0),
      (vr = null),
      (ao = hl = ln = 0),
      (je = yr = null),
      tn !== null)
    ) {
      for (t = 0; t < tn.length; t++)
        if (((n = tn[t]), (r = n.interleaved), r !== null)) {
          n.interleaved = null;
          var l = r.next,
            i = n.pending;
          if (i !== null) {
            var o = i.next;
            ((i.next = l), (r.next = o));
          }
          n.pending = r;
        }
      tn = null;
    }
    return e;
  }
  function ps(e, t) {
    do {
      var n = fe;
      try {
        if ((Li(), (ll.current = al), il)) {
          for (var r = te.memoizedState; r !== null; ) {
            var l = r.queue;
            (l !== null && (l.pending = null), (r = r.next));
          }
          il = !1;
        }
        if (
          ((rn = 0),
          (ve = pe = te = null),
          (cr = !1),
          (fr = 0),
          (uo.current = null),
          n === null || n.return === null)
        ) {
          ((me = 1), (vr = t), (fe = null));
          break;
        }
        e: {
          var i = e,
            o = n.return,
            u = n,
            s = t;
          if (
            ((t = we),
            (u.flags |= 32768),
            s !== null && typeof s == "object" && typeof s.then == "function")
          ) {
            var m = s,
              g = u,
              E = g.tag;
            if ((g.mode & 1) === 0 && (E === 0 || E === 11 || E === 15)) {
              var v = g.alternate;
              v
                ? ((g.updateQueue = v.updateQueue),
                  (g.memoizedState = v.memoizedState),
                  (g.lanes = v.lanes))
                : ((g.updateQueue = null), (g.memoizedState = null));
            }
            var S = Ua(o);
            if (S !== null) {
              ((S.flags &= -257),
                Aa(S, o, u, i, t),
                S.mode & 1 && Fa(i, m, t),
                (t = S),
                (s = m));
              var x = t.updateQueue;
              if (x === null) {
                var _ = new Set();
                (_.add(s), (t.updateQueue = _));
              } else x.add(s);
              break e;
            } else {
              if ((t & 1) === 0) {
                (Fa(i, m, t), yo());
                break e;
              }
              s = Error(h(426));
            }
          } else if (b && u.mode & 1) {
            var ce = Ua(o);
            if (ce !== null) {
              ((ce.flags & 65536) === 0 && (ce.flags |= 256),
                Aa(ce, o, u, i, t),
                zi(Tn(s, u)));
              break e;
            }
          }
          ((i = s = Tn(s, u)),
            me !== 4 && (me = 2),
            yr === null ? (yr = [i]) : yr.push(i),
            (i = o));
          do {
            switch (i.tag) {
              case 3:
                ((i.flags |= 65536), (t &= -t), (i.lanes |= t));
                var d = Oa(i, s, t);
                aa(i, d);
                break e;
              case 1:
                u = s;
                var c = i.type,
                  p = i.stateNode;
                if (
                  (i.flags & 128) === 0 &&
                  (typeof c.getDerivedStateFromError == "function" ||
                    (p !== null &&
                      typeof p.componentDidCatch == "function" &&
                      (Bt === null || !Bt.has(p))))
                ) {
                  ((i.flags |= 65536), (t &= -t), (i.lanes |= t));
                  var k = ja(i, u, t);
                  aa(i, k);
                  break e;
                }
            }
            i = i.return;
          } while (i !== null);
        }
        vs(n);
      } catch (z) {
        ((t = z), fe === n && n !== null && (fe = n = n.return));
        continue;
      }
      break;
    } while (!0);
  }
  function ms() {
    var e = ml.current;
    return ((ml.current = al), e === null ? al : e);
  }
  function yo() {
    ((me === 0 || me === 3 || me === 2) && (me = 4),
      ye === null ||
        ((ln & 268435455) === 0 && (hl & 268435455) === 0) ||
        Qt(ye, we));
  }
  function wl(e, t) {
    var n = A;
    A |= 2;
    var r = ms();
    (ye !== e || we !== t) && ((zt = null), un(e, t));
    do
      try {
        kf();
        break;
      } catch (l) {
        ps(e, l);
      }
    while (!0);
    if ((Li(), (A = n), (ml.current = r), fe !== null)) throw Error(h(261));
    return ((ye = null), (we = 0), me);
  }
  function kf() {
    for (; fe !== null; ) hs(fe);
  }
  function wf() {
    for (; fe !== null && !Qs(); ) hs(fe);
  }
  function hs(e) {
    var t = Es(e.alternate, e, Qe);
    ((e.memoizedProps = e.pendingProps),
      t === null ? vs(e) : (fe = t),
      (uo.current = null));
  }
  function vs(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (((e = t.return), (t.flags & 32768) === 0)) {
        if (((n = pf(n, t, Qe)), n !== null)) {
          fe = n;
          return;
        }
      } else {
        if (((n = mf(n, t)), n !== null)) {
          ((n.flags &= 32767), (fe = n));
          return;
        }
        if (e !== null)
          ((e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null));
        else {
          ((me = 6), (fe = null));
          return;
        }
      }
      if (((t = t.sibling), t !== null)) {
        fe = t;
        return;
      }
      fe = t = e;
    } while (t !== null);
    me === 0 && (me = 5);
  }
  function an(e, t, n) {
    var r = Q,
      l = be.transition;
    try {
      ((be.transition = null), (Q = 1), Sf(e, t, n, r));
    } finally {
      ((be.transition = l), (Q = r));
    }
    return null;
  }
  function Sf(e, t, n, r) {
    do Dn();
    while (Wt !== null);
    if ((A & 6) !== 0) throw Error(h(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (((e.finishedWork = null), (e.finishedLanes = 0), n === e.current))
      throw Error(h(177));
    ((e.callbackNode = null), (e.callbackPriority = 0));
    var i = n.lanes | n.childLanes;
    if (
      (tc(e, i),
      e === ye && ((fe = ye = null), (we = 0)),
      ((n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0) ||
        yl ||
        ((yl = !0),
        ks(xr, function () {
          return (Dn(), null);
        })),
      (i = (n.flags & 15990) !== 0),
      (n.subtreeFlags & 15990) !== 0 || i)
    ) {
      ((i = be.transition), (be.transition = null));
      var o = Q;
      Q = 1;
      var u = A;
      ((A |= 4),
        (uo.current = null),
        vf(e, n),
        os(n, e),
        Hc(vi),
        (Rr = !!hi),
        (vi = hi = null),
        (e.current = n),
        yf(n),
        Ks(),
        (A = u),
        (Q = o),
        (be.transition = i));
    } else e.current = n;
    if (
      (yl && ((yl = !1), (Wt = e), (gl = l)),
      (i = e.pendingLanes),
      i === 0 && (Bt = null),
      Ys(n.stateNode),
      Fe(e, se()),
      t !== null)
    )
      for (r = e.onRecoverableError, n = 0; n < t.length; n++)
        ((l = t[n]), r(l.value, { componentStack: l.stack, digest: l.digest }));
    if (vl) throw ((vl = !1), (e = co), (co = null), e);
    return (
      (gl & 1) !== 0 && e.tag !== 0 && Dn(),
      (i = e.pendingLanes),
      (i & 1) !== 0 ? (e === fo ? gr++ : ((gr = 0), (fo = e))) : (gr = 0),
      Ut(),
      null
    );
  }
  function Dn() {
    if (Wt !== null) {
      var e = lu(gl),
        t = be.transition,
        n = Q;
      try {
        if (((be.transition = null), (Q = 16 > e ? 16 : e), Wt === null))
          var r = !1;
        else {
          if (((e = Wt), (Wt = null), (gl = 0), (A & 6) !== 0))
            throw Error(h(331));
          var l = A;
          for (A |= 4, N = e.current; N !== null; ) {
            var i = N,
              o = i.child;
            if ((N.flags & 16) !== 0) {
              var u = i.deletions;
              if (u !== null) {
                for (var s = 0; s < u.length; s++) {
                  var m = u[s];
                  for (N = m; N !== null; ) {
                    var g = N;
                    switch (g.tag) {
                      case 0:
                      case 11:
                      case 15:
                        hr(8, g, i);
                    }
                    var E = g.child;
                    if (E !== null) ((E.return = g), (N = E));
                    else
                      for (; N !== null; ) {
                        g = N;
                        var v = g.sibling,
                          S = g.return;
                        if ((ts(g), g === m)) {
                          N = null;
                          break;
                        }
                        if (v !== null) {
                          ((v.return = S), (N = v));
                          break;
                        }
                        N = S;
                      }
                  }
                }
                var x = i.alternate;
                if (x !== null) {
                  var _ = x.child;
                  if (_ !== null) {
                    x.child = null;
                    do {
                      var ce = _.sibling;
                      ((_.sibling = null), (_ = ce));
                    } while (_ !== null);
                  }
                }
                N = i;
              }
            }
            if ((i.subtreeFlags & 2064) !== 0 && o !== null)
              ((o.return = i), (N = o));
            else
              e: for (; N !== null; ) {
                if (((i = N), (i.flags & 2048) !== 0))
                  switch (i.tag) {
                    case 0:
                    case 11:
                    case 15:
                      hr(9, i, i.return);
                  }
                var d = i.sibling;
                if (d !== null) {
                  ((d.return = i.return), (N = d));
                  break e;
                }
                N = i.return;
              }
          }
          var c = e.current;
          for (N = c; N !== null; ) {
            o = N;
            var p = o.child;
            if ((o.subtreeFlags & 2064) !== 0 && p !== null)
              ((p.return = o), (N = p));
            else
              e: for (o = c; N !== null; ) {
                if (((u = N), (u.flags & 2048) !== 0))
                  try {
                    switch (u.tag) {
                      case 0:
                      case 11:
                      case 15:
                        pl(9, u);
                    }
                  } catch (z) {
                    ie(u, u.return, z);
                  }
                if (u === o) {
                  N = null;
                  break e;
                }
                var k = u.sibling;
                if (k !== null) {
                  ((k.return = u.return), (N = k));
                  break e;
                }
                N = u.return;
              }
          }
          if (
            ((A = l), Ut(), mt && typeof mt.onPostCommitFiberRoot == "function")
          )
            try {
              mt.onPostCommitFiberRoot(_r, e);
            } catch {}
          r = !0;
        }
        return r;
      } finally {
        ((Q = n), (be.transition = t));
      }
    }
    return !1;
  }
  function ys(e, t, n) {
    ((t = Tn(n, t)),
      (t = Oa(e, t, 1)),
      (e = Vt(e, t, 1)),
      (t = Le()),
      e !== null && (Bn(e, 1, t), Fe(e, t)));
  }
  function ie(e, t, n) {
    if (e.tag === 3) ys(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          ys(t, e, n);
          break;
        } else if (t.tag === 1) {
          var r = t.stateNode;
          if (
            typeof t.type.getDerivedStateFromError == "function" ||
            (typeof r.componentDidCatch == "function" &&
              (Bt === null || !Bt.has(r)))
          ) {
            ((e = Tn(n, e)),
              (e = ja(t, e, 1)),
              (t = Vt(t, e, 1)),
              (e = Le()),
              t !== null && (Bn(t, 1, e), Fe(t, e)));
            break;
          }
        }
        t = t.return;
      }
  }
  function Nf(e, t, n) {
    var r = e.pingCache;
    (r !== null && r.delete(t),
      (t = Le()),
      (e.pingedLanes |= e.suspendedLanes & n),
      ye === e &&
        (we & n) === n &&
        (me === 4 || (me === 3 && (we & 130023424) === we && 500 > se() - so)
          ? un(e, 0)
          : (ao |= n)),
      Fe(e, t));
  }
  function gs(e, t) {
    t === 0 &&
      ((e.mode & 1) === 0
        ? (t = 1)
        : ((t = Pr), (Pr <<= 1), (Pr & 130023424) === 0 && (Pr = 4194304)));
    var n = Le();
    ((e = Ct(e, t)), e !== null && (Bn(e, t, n), Fe(e, n)));
  }
  function Cf(e) {
    var t = e.memoizedState,
      n = 0;
    (t !== null && (n = t.retryLane), gs(e, n));
  }
  function xf(e, t) {
    var n = 0;
    switch (e.tag) {
      case 13:
        var r = e.stateNode,
          l = e.memoizedState;
        l !== null && (n = l.retryLane);
        break;
      case 19:
        r = e.stateNode;
        break;
      default:
        throw Error(h(314));
    }
    (r !== null && r.delete(t), gs(e, n));
  }
  var Es;
  Es = function (e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps || Ie.current) Oe = !0;
      else {
        if ((e.lanes & n) === 0 && (t.flags & 128) === 0)
          return ((Oe = !1), df(e, t, n));
        Oe = (e.flags & 131072) !== 0;
      }
    else ((Oe = !1), b && (t.flags & 1048576) !== 0 && Ju(t, Zr, t.index));
    switch (((t.lanes = 0), t.tag)) {
      case 2:
        var r = t.type;
        (fl(e, t), (e = t.pendingProps));
        var l = Sn(t, Ne.current);
        (Pn(t, n), (l = Vi(null, t, r, e, l, n)));
        var i = Hi();
        return (
          (t.flags |= 1),
          typeof l == "object" &&
          l !== null &&
          typeof l.render == "function" &&
          l.$$typeof === void 0
            ? ((t.tag = 1),
              (t.memoizedState = null),
              (t.updateQueue = null),
              De(r) ? ((i = !0), Gr(t)) : (i = !1),
              (t.memoizedState =
                l.state !== null && l.state !== void 0 ? l.state : null),
              Ii(t),
              (l.updater = sl),
              (t.stateNode = l),
              (l._reactInternals = t),
              Gi(t, r, e, n),
              (t = qi(null, t, r, !0, i, n)))
            : ((t.tag = 0), b && i && Ni(t), Pe(null, t, l, n), (t = t.child)),
          t
        );
      case 16:
        r = t.elementType;
        e: {
          switch (
            (fl(e, t),
            (e = t.pendingProps),
            (l = r._init),
            (r = l(r._payload)),
            (t.type = r),
            (l = t.tag = zf(r)),
            (e = ut(r, e)),
            l)
          ) {
            case 0:
              t = Zi(null, t, r, e, n);
              break e;
            case 1:
              t = Qa(null, t, r, e, n);
              break e;
            case 11:
              t = Va(null, t, r, e, n);
              break e;
            case 14:
              t = Ha(null, t, r, ut(r.type, e), n);
              break e;
          }
          throw Error(h(306, r, ""));
        }
        return t;
      case 0:
        return (
          (r = t.type),
          (l = t.pendingProps),
          (l = t.elementType === r ? l : ut(r, l)),
          Zi(e, t, r, l, n)
        );
      case 1:
        return (
          (r = t.type),
          (l = t.pendingProps),
          (l = t.elementType === r ? l : ut(r, l)),
          Qa(e, t, r, l, n)
        );
      case 3:
        e: {
          if ((Ka(t), e === null)) throw Error(h(387));
          ((r = t.pendingProps),
            (i = t.memoizedState),
            (l = i.element),
            ua(e, t),
            nl(t, r, null, n));
          var o = t.memoizedState;
          if (((r = o.element), i.isDehydrated))
            if (
              ((i = {
                element: r,
                isDehydrated: !1,
                cache: o.cache,
                pendingSuspenseBoundaries: o.pendingSuspenseBoundaries,
                transitions: o.transitions,
              }),
              (t.updateQueue.baseState = i),
              (t.memoizedState = i),
              t.flags & 256)
            ) {
              ((l = Tn(Error(h(423)), t)), (t = Ga(e, t, r, n, l)));
              break e;
            } else if (r !== l) {
              ((l = Tn(Error(h(424)), t)), (t = Ga(e, t, r, n, l)));
              break e;
            } else
              for (
                $e = Ot(t.stateNode.containerInfo.firstChild),
                  We = t,
                  b = !0,
                  ot = null,
                  n = ia(t, null, r, n),
                  t.child = n;
                n;
              )
                ((n.flags = (n.flags & -3) | 4096), (n = n.sibling));
          else {
            if ((xn(), r === l)) {
              t = _t(e, t, n);
              break e;
            }
            Pe(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return (
          ca(t),
          e === null && _i(t),
          (r = t.type),
          (l = t.pendingProps),
          (i = e !== null ? e.memoizedProps : null),
          (o = l.children),
          yi(r, l) ? (o = null) : i !== null && yi(r, i) && (t.flags |= 32),
          $a(e, t),
          Pe(e, t, o, n),
          t.child
        );
      case 6:
        return (e === null && _i(t), null);
      case 13:
        return Xa(e, t, n);
      case 4:
        return (
          Di(t, t.stateNode.containerInfo),
          (r = t.pendingProps),
          e === null ? (t.child = _n(t, null, r, n)) : Pe(e, t, r, n),
          t.child
        );
      case 11:
        return (
          (r = t.type),
          (l = t.pendingProps),
          (l = t.elementType === r ? l : ut(r, l)),
          Va(e, t, r, l, n)
        );
      case 7:
        return (Pe(e, t, t.pendingProps, n), t.child);
      case 8:
        return (Pe(e, t, t.pendingProps.children, n), t.child);
      case 12:
        return (Pe(e, t, t.pendingProps.children, n), t.child);
      case 10:
        e: {
          if (
            ((r = t.type._context),
            (l = t.pendingProps),
            (i = t.memoizedProps),
            (o = l.value),
            Y(br, r._currentValue),
            (r._currentValue = o),
            i !== null)
          )
            if (it(i.value, o)) {
              if (i.children === l.children && !Ie.current) {
                t = _t(e, t, n);
                break e;
              }
            } else
              for (i = t.child, i !== null && (i.return = t); i !== null; ) {
                var u = i.dependencies;
                if (u !== null) {
                  o = i.child;
                  for (var s = u.firstContext; s !== null; ) {
                    if (s.context === r) {
                      if (i.tag === 1) {
                        ((s = xt(-1, n & -n)), (s.tag = 2));
                        var m = i.updateQueue;
                        if (m !== null) {
                          m = m.shared;
                          var g = m.pending;
                          (g === null
                            ? (s.next = s)
                            : ((s.next = g.next), (g.next = s)),
                            (m.pending = s));
                        }
                      }
                      ((i.lanes |= n),
                        (s = i.alternate),
                        s !== null && (s.lanes |= n),
                        Mi(i.return, n, t),
                        (u.lanes |= n));
                      break;
                    }
                    s = s.next;
                  }
                } else if (i.tag === 10) o = i.type === t.type ? null : i.child;
                else if (i.tag === 18) {
                  if (((o = i.return), o === null)) throw Error(h(341));
                  ((o.lanes |= n),
                    (u = o.alternate),
                    u !== null && (u.lanes |= n),
                    Mi(o, n, t),
                    (o = i.sibling));
                } else o = i.child;
                if (o !== null) o.return = i;
                else
                  for (o = i; o !== null; ) {
                    if (o === t) {
                      o = null;
                      break;
                    }
                    if (((i = o.sibling), i !== null)) {
                      ((i.return = o.return), (o = i));
                      break;
                    }
                    o = o.return;
                  }
                i = o;
              }
          (Pe(e, t, l.children, n), (t = t.child));
        }
        return t;
      case 9:
        return (
          (l = t.type),
          (r = t.pendingProps.children),
          Pn(t, n),
          (l = qe(l)),
          (r = r(l)),
          (t.flags |= 1),
          Pe(e, t, r, n),
          t.child
        );
      case 14:
        return (
          (r = t.type),
          (l = ut(r, t.pendingProps)),
          (l = ut(r.type, l)),
          Ha(e, t, r, l, n)
        );
      case 15:
        return Ba(e, t, t.type, t.pendingProps, n);
      case 17:
        return (
          (r = t.type),
          (l = t.pendingProps),
          (l = t.elementType === r ? l : ut(r, l)),
          fl(e, t),
          (t.tag = 1),
          De(r) ? ((e = !0), Gr(t)) : (e = !1),
          Pn(t, n),
          Ia(t, r, l),
          Gi(t, r, l, n),
          qi(null, t, r, !0, e, n)
        );
      case 19:
        return Za(e, t, n);
      case 22:
        return Wa(e, t, n);
    }
    throw Error(h(156, t.tag));
  };
  function ks(e, t) {
    return bo(e, t);
  }
  function _f(e, t, n, r) {
    ((this.tag = e),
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
      (this.alternate = null));
  }
  function et(e, t, n, r) {
    return new _f(e, t, n, r);
  }
  function go(e) {
    return ((e = e.prototype), !(!e || !e.isReactComponent));
  }
  function zf(e) {
    if (typeof e == "function") return go(e) ? 1 : 0;
    if (e != null) {
      if (((e = e.$$typeof), e === dt)) return 11;
      if (e === pt) return 14;
    }
    return 2;
  }
  function Kt(e, t) {
    var n = e.alternate;
    return (
      n === null
        ? ((n = et(e.tag, t, e.key, e.mode)),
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
  function Sl(e, t, n, r, l, i) {
    var o = 2;
    if (((r = e), typeof e == "function")) go(e) && (o = 1);
    else if (typeof e == "string") o = 5;
    else
      e: switch (e) {
        case Me:
          return sn(n.children, l, i, t);
        case Xe:
          ((o = 8), (l |= 8));
          break;
        case Pt:
          return (
            (e = et(12, n, t, l | 2)),
            (e.elementType = Pt),
            (e.lanes = i),
            e
          );
        case Ve:
          return (
            (e = et(13, n, t, l)),
            (e.elementType = Ve),
            (e.lanes = i),
            e
          );
        case rt:
          return (
            (e = et(19, n, t, l)),
            (e.elementType = rt),
            (e.lanes = i),
            e
          );
        case le:
          return Nl(n, l, i, t);
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case Et:
                o = 10;
                break e;
              case Yt:
                o = 9;
                break e;
              case dt:
                o = 11;
                break e;
              case pt:
                o = 14;
                break e;
              case Re:
                ((o = 16), (r = null));
                break e;
            }
          throw Error(h(130, e == null ? e : typeof e, ""));
      }
    return (
      (t = et(o, n, t, l)),
      (t.elementType = e),
      (t.type = r),
      (t.lanes = i),
      t
    );
  }
  function sn(e, t, n, r) {
    return ((e = et(7, e, r, t)), (e.lanes = n), e);
  }
  function Nl(e, t, n, r) {
    return (
      (e = et(22, e, r, t)),
      (e.elementType = le),
      (e.lanes = n),
      (e.stateNode = { isHidden: !1 }),
      e
    );
  }
  function Eo(e, t, n) {
    return ((e = et(6, e, null, t)), (e.lanes = n), e);
  }
  function ko(e, t, n) {
    return (
      (t = et(4, e.children !== null ? e.children : [], e.key, t)),
      (t.lanes = n),
      (t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation,
      }),
      t
    );
  }
  function Pf(e, t, n, r, l) {
    ((this.tag = t),
      (this.containerInfo = e),
      (this.finishedWork =
        this.pingCache =
        this.current =
        this.pendingChildren =
          null),
      (this.timeoutHandle = -1),
      (this.callbackNode = this.pendingContext = this.context = null),
      (this.callbackPriority = 0),
      (this.eventTimes = Kl(0)),
      (this.expirationTimes = Kl(-1)),
      (this.entangledLanes =
        this.finishedLanes =
        this.mutableReadLanes =
        this.expiredLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = Kl(0)),
      (this.identifierPrefix = r),
      (this.onRecoverableError = l),
      (this.mutableSourceEagerHydrationData = null));
  }
  function wo(e, t, n, r, l, i, o, u, s) {
    return (
      (e = new Pf(e, t, n, u, s)),
      t === 1 ? ((t = 1), i === !0 && (t |= 8)) : (t = 0),
      (i = et(3, null, null, t)),
      (e.current = i),
      (i.stateNode = e),
      (i.memoizedState = {
        element: r,
        isDehydrated: n,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null,
      }),
      Ii(i),
      e
    );
  }
  function Lf(e, t, n) {
    var r =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: ze,
      key: r == null ? null : "" + r,
      children: e,
      containerInfo: t,
      implementation: n,
    };
  }
  function ws(e) {
    if (!e) return Ft;
    e = e._reactInternals;
    e: {
      if (Zt(e) !== e || e.tag !== 1) throw Error(h(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (De(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(h(171));
    }
    if (e.tag === 1) {
      var n = e.type;
      if (De(n)) return Yu(e, n, t);
    }
    return t;
  }
  function Ss(e, t, n, r, l, i, o, u, s) {
    return (
      (e = wo(n, r, !0, e, l, i, o, u, s)),
      (e.context = ws(null)),
      (n = e.current),
      (r = Le()),
      (l = $t(n)),
      (i = xt(r, l)),
      (i.callback = t ?? null),
      Vt(n, i, l),
      (e.current.lanes = l),
      Bn(e, l, r),
      Fe(e, r),
      e
    );
  }
  function Cl(e, t, n, r) {
    var l = t.current,
      i = Le(),
      o = $t(l);
    return (
      (n = ws(n)),
      t.context === null ? (t.context = n) : (t.pendingContext = n),
      (t = xt(i, o)),
      (t.payload = { element: e }),
      (r = r === void 0 ? null : r),
      r !== null && (t.callback = r),
      (e = Vt(l, t, o)),
      e !== null && (ct(e, l, o, i), tl(e, l, o)),
      o
    );
  }
  function xl(e) {
    if (((e = e.current), !e.child)) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function Ns(e, t) {
    if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function So(e, t) {
    (Ns(e, t), (e = e.alternate) && Ns(e, t));
  }
  function Tf() {
    return null;
  }
  var Cs =
    typeof reportError == "function"
      ? reportError
      : function (e) {
          console.error(e);
        };
  function No(e) {
    this._internalRoot = e;
  }
  ((_l.prototype.render = No.prototype.render =
    function (e) {
      var t = this._internalRoot;
      if (t === null) throw Error(h(409));
      Cl(e, t, null, null);
    }),
    (_l.prototype.unmount = No.prototype.unmount =
      function () {
        var e = this._internalRoot;
        if (e !== null) {
          this._internalRoot = null;
          var t = e.containerInfo;
          (on(function () {
            Cl(null, e, null, null);
          }),
            (t[kt] = null));
        }
      }));
  function _l(e) {
    this._internalRoot = e;
  }
  _l.prototype.unstable_scheduleHydration = function (e) {
    if (e) {
      var t = uu();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Rt.length && t !== 0 && t < Rt[n].priority; n++);
      (Rt.splice(n, 0, e), n === 0 && cu(e));
    }
  };
  function Co(e) {
    return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
  }
  function zl(e) {
    return !(
      !e ||
      (e.nodeType !== 1 &&
        e.nodeType !== 9 &&
        e.nodeType !== 11 &&
        (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
    );
  }
  function xs() {}
  function Mf(e, t, n, r, l) {
    if (l) {
      if (typeof r == "function") {
        var i = r;
        r = function () {
          var m = xl(o);
          i.call(m);
        };
      }
      var o = Ss(t, r, e, 0, null, !1, !1, "", xs);
      return (
        (e._reactRootContainer = o),
        (e[kt] = o.current),
        nr(e.nodeType === 8 ? e.parentNode : e),
        on(),
        o
      );
    }
    for (; (l = e.lastChild); ) e.removeChild(l);
    if (typeof r == "function") {
      var u = r;
      r = function () {
        var m = xl(s);
        u.call(m);
      };
    }
    var s = wo(e, 0, !1, null, null, !1, !1, "", xs);
    return (
      (e._reactRootContainer = s),
      (e[kt] = s.current),
      nr(e.nodeType === 8 ? e.parentNode : e),
      on(function () {
        Cl(t, s, n, r);
      }),
      s
    );
  }
  function Pl(e, t, n, r, l) {
    var i = n._reactRootContainer;
    if (i) {
      var o = i;
      if (typeof l == "function") {
        var u = l;
        l = function () {
          var s = xl(o);
          u.call(s);
        };
      }
      Cl(t, o, e, l);
    } else o = Mf(n, t, e, l, r);
    return xl(o);
  }
  ((iu = function (e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = Hn(t.pendingLanes);
          n !== 0 &&
            (Gl(t, n | 1),
            Fe(t, se()),
            (A & 6) === 0 && ((In = se() + 500), Ut()));
        }
        break;
      case 13:
        (on(function () {
          var r = Ct(e, 1);
          if (r !== null) {
            var l = Le();
            ct(r, e, 1, l);
          }
        }),
          So(e, 1));
    }
  }),
    (Xl = function (e) {
      if (e.tag === 13) {
        var t = Ct(e, 134217728);
        if (t !== null) {
          var n = Le();
          ct(t, e, 134217728, n);
        }
        So(e, 134217728);
      }
    }),
    (ou = function (e) {
      if (e.tag === 13) {
        var t = $t(e),
          n = Ct(e, t);
        if (n !== null) {
          var r = Le();
          ct(n, e, t, r);
        }
        So(e, t);
      }
    }),
    (uu = function () {
      return Q;
    }),
    (au = function (e, t) {
      var n = Q;
      try {
        return ((Q = e), t());
      } finally {
        Q = n;
      }
    }),
    (Vl = function (e, t, n) {
      switch (t) {
        case "input":
          if ((Rl(e, n), (t = n.name), n.type === "radio" && t != null)) {
            for (n = e; n.parentNode; ) n = n.parentNode;
            for (
              n = n.querySelectorAll(
                "input[name=" + JSON.stringify("" + t) + '][type="radio"]',
              ),
                t = 0;
              t < n.length;
              t++
            ) {
              var r = n[t];
              if (r !== e && r.form === e.form) {
                var l = Qr(r);
                if (!l) throw Error(h(90));
                (Ro(r), Rl(r, l));
              }
            }
          }
          break;
        case "textarea":
          Fo(e, n);
          break;
        case "select":
          ((t = n.value), t != null && cn(e, !!n.multiple, t, !1));
      }
    }),
    (Ko = ho),
    (Go = on));
  var Rf = { usingClientEntryPoint: !1, Events: [ir, kn, Qr, $o, Qo, ho] },
    Er = {
      findFiberByHostInstance: qt,
      bundleType: 0,
      version: "18.3.1",
      rendererPackageName: "react-dom",
    },
    If = {
      bundleType: Er.bundleType,
      version: Er.version,
      rendererPackageName: Er.rendererPackageName,
      rendererConfig: Er.rendererConfig,
      overrideHookState: null,
      overrideHookStateDeletePath: null,
      overrideHookStateRenamePath: null,
      overrideProps: null,
      overridePropsDeletePath: null,
      overridePropsRenamePath: null,
      setErrorHandler: null,
      setSuspenseHandler: null,
      scheduleUpdate: null,
      currentDispatcherRef: Se.ReactCurrentDispatcher,
      findHostInstanceByFiber: function (e) {
        return ((e = qo(e)), e === null ? null : e.stateNode);
      },
      findFiberByHostInstance: Er.findFiberByHostInstance || Tf,
      findHostInstancesForRefresh: null,
      scheduleRefresh: null,
      scheduleRoot: null,
      setRefreshHandler: null,
      getCurrentFiber: null,
      reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
    };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Ll = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Ll.isDisabled && Ll.supportsFiber)
      try {
        ((_r = Ll.inject(If)), (mt = Ll));
      } catch {}
  }
  return (
    (Ue.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Rf),
    (Ue.createPortal = function (e, t) {
      var n =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!Co(t)) throw Error(h(200));
      return Lf(e, t, null, n);
    }),
    (Ue.createRoot = function (e, t) {
      if (!Co(e)) throw Error(h(299));
      var n = !1,
        r = "",
        l = Cs;
      return (
        t != null &&
          (t.unstable_strictMode === !0 && (n = !0),
          t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
          t.onRecoverableError !== void 0 && (l = t.onRecoverableError)),
        (t = wo(e, 1, !1, null, null, n, !1, r, l)),
        (e[kt] = t.current),
        nr(e.nodeType === 8 ? e.parentNode : e),
        new No(t)
      );
    }),
    (Ue.findDOMNode = function (e) {
      if (e == null) return null;
      if (e.nodeType === 1) return e;
      var t = e._reactInternals;
      if (t === void 0)
        throw typeof e.render == "function"
          ? Error(h(188))
          : ((e = Object.keys(e).join(",")), Error(h(268, e)));
      return ((e = qo(t)), (e = e === null ? null : e.stateNode), e);
    }),
    (Ue.flushSync = function (e) {
      return on(e);
    }),
    (Ue.hydrate = function (e, t, n) {
      if (!zl(t)) throw Error(h(200));
      return Pl(null, e, t, !0, n);
    }),
    (Ue.hydrateRoot = function (e, t, n) {
      if (!Co(e)) throw Error(h(405));
      var r = (n != null && n.hydratedSources) || null,
        l = !1,
        i = "",
        o = Cs;
      if (
        (n != null &&
          (n.unstable_strictMode === !0 && (l = !0),
          n.identifierPrefix !== void 0 && (i = n.identifierPrefix),
          n.onRecoverableError !== void 0 && (o = n.onRecoverableError)),
        (t = Ss(t, null, e, 1, n ?? null, l, !1, i, o)),
        (e[kt] = t.current),
        nr(e),
        r)
      )
        for (e = 0; e < r.length; e++)
          ((n = r[e]),
            (l = n._getVersion),
            (l = l(n._source)),
            t.mutableSourceEagerHydrationData == null
              ? (t.mutableSourceEagerHydrationData = [n, l])
              : t.mutableSourceEagerHydrationData.push(n, l));
      return new _l(t);
    }),
    (Ue.render = function (e, t, n) {
      if (!zl(t)) throw Error(h(200));
      return Pl(null, e, t, !1, n);
    }),
    (Ue.unmountComponentAtNode = function (e) {
      if (!zl(e)) throw Error(h(40));
      return e._reactRootContainer
        ? (on(function () {
            Pl(null, null, e, !1, function () {
              ((e._reactRootContainer = null), (e[kt] = null));
            });
          }),
          !0)
        : !1;
    }),
    (Ue.unstable_batchedUpdates = ho),
    (Ue.unstable_renderSubtreeIntoContainer = function (e, t, n, r) {
      if (!zl(n)) throw Error(h(200));
      if (e == null || e._reactInternals === void 0) throw Error(h(38));
      return Pl(e, t, n, !1, r);
    }),
    (Ue.version = "18.3.1-next-f1338f8080-20240426"),
    Ue
  );
}
var Ms;
function Vf() {
  if (Ms) return _o.exports;
  Ms = 1;
  function P() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(P);
      } catch (j) {
        console.error(j);
      }
  }
  return (P(), (_o.exports = Af()), _o.exports);
}
var Rs;
function Hf() {
  if (Rs) return Tl;
  Rs = 1;
  var P = Vf();
  return ((Tl.createRoot = P.createRoot), (Tl.hydrateRoot = P.hydrateRoot), Tl);
}
var Bf = Hf();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Wf = (P) => P.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
  js = (...P) =>
    P.filter((j, h, oe) => !!j && j.trim() !== "" && oe.indexOf(j) === h)
      .join(" ")
      .trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var $f = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Qf = ft.forwardRef(
  (
    {
      color: P = "currentColor",
      size: j = 24,
      strokeWidth: h = 2,
      absoluteStrokeWidth: oe,
      className: D = "",
      children: V,
      iconNode: ue,
      ...de
    },
    ae,
  ) =>
    ft.createElement(
      "svg",
      {
        ref: ae,
        ...$f,
        width: j,
        height: j,
        stroke: P,
        strokeWidth: oe ? (Number(h) * 24) / Number(j) : h,
        className: js("lucide", D),
        ...de,
      },
      [
        ...ue.map(([Ee, Ke]) => ft.createElement(Ee, Ke)),
        ...(Array.isArray(V) ? V : [V]),
      ],
    ),
);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const he = (P, j) => {
  const h = ft.forwardRef(({ className: oe, ...D }, V) =>
    ft.createElement(Qf, {
      ref: V,
      iconNode: j,
      className: js(`lucide-${Wf(P)}`, oe),
      ...D,
    }),
  );
  return ((h.displayName = `${P}`), h);
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Kf = he("ArrowDown", [
  ["path", { d: "M12 5v14", key: "s699le" }],
  ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Xt = he("ArrowUpRight", [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Gf = he("BriefcaseBusiness", [
  ["path", { d: "M12 12h.01", key: "1mp3jc" }],
  ["path", { d: "M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2", key: "1ksdt3" }],
  ["path", { d: "M22 13a18.15 18.15 0 0 1-20 0", key: "12hx5q" }],
  [
    "rect",
    { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" },
  ],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Xf = he("ChevronUp", [
  ["path", { d: "m18 15-6-6-6 6", key: "153udz" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Lo = he("CodeXml", [
  ["path", { d: "m18 16 4-4-4-4", key: "1inbqp" }],
  ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }],
  ["path", { d: "m14.5 4-5 16", key: "e7oirm" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Yf = he("Database", [
  ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
  ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
  ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Zf = he("Download", [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "7 10 12 15 17 10", key: "2ggqvy" }],
  ["line", { x1: "12", x2: "12", y1: "15", y2: "3", key: "1vk2je" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const qf = he("Earth", [
  ["path", { d: "M21.54 15H17a2 2 0 0 0-2 2v4.54", key: "1djwo0" }],
  [
    "path",
    {
      d: "M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17",
      key: "1tzkfa",
    },
  ],
  [
    "path",
    {
      d: "M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05",
      key: "14pb5j",
    },
  ],
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Jf = he("ExternalLink", [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  [
    "path",
    {
      d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
      key: "a6xqqp",
    },
  ],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const To = he("Github", [
  [
    "path",
    {
      d: "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",
      key: "tonef",
    },
  ],
  ["path", { d: "M9 18c-4.51 2-5-2-7-2", key: "9comsn" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const bf = he("GraduationCap", [
  [
    "path",
    {
      d: "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",
      key: "j76jl0",
    },
  ],
  ["path", { d: "M22 10v6", key: "1lu8f3" }],
  ["path", { d: "M6 12.5V16a6 3 0 0 0 12 0v-3.5", key: "1r8lef" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Fs = he("Layers", [
  [
    "path",
    {
      d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
      key: "zw3jo",
    },
  ],
  [
    "path",
    {
      d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
      key: "1wduqc",
    },
  ],
  [
    "path",
    {
      d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
      key: "kqbvx6",
    },
  ],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const ed = he("Linkedin", [
  [
    "path",
    {
      d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",
      key: "c2jq9f",
    },
  ],
  ["rect", { width: "4", height: "12", x: "2", y: "9", key: "mk3on5" }],
  ["circle", { cx: "4", cy: "4", r: "2", key: "bt5ra8" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Is = he("Mail", [
  [
    "rect",
    { width: "20", height: "16", x: "2", y: "4", rx: "2", key: "18n3k1" },
  ],
  ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7", key: "1ocrg3" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const td = he("Menu", [
  ["line", { x1: "4", x2: "20", y1: "12", y2: "12", key: "1e0a9i" }],
  ["line", { x1: "4", x2: "20", y1: "6", y2: "6", key: "1owob3" }],
  ["line", { x1: "4", x2: "20", y1: "18", y2: "18", key: "yk5zj1" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const nd = he("MonitorSmartphone", [
  [
    "path",
    {
      d: "M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8",
      key: "10dyio",
    },
  ],
  ["path", { d: "M10 19v-3.96 3.15", key: "1irgej" }],
  ["path", { d: "M7 19h5", key: "qswx4l" }],
  [
    "rect",
    { width: "6", height: "10", x: "16", y: "12", rx: "2", key: "1egngj" },
  ],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ds = he("Send", [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3",
    },
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Mo = he("Sparkles", [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx",
    },
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const rd = he("X", [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
  ]),
  ld = [
    { name: "HTML", detail: "Semantic structure", icon: Lo },
    { name: "CSS", detail: "Responsive interfaces", icon: Fs },
    { name: "JavaScript", detail: "Interactive experiences", icon: Mo },
    { name: "SQL", detail: "Relational data", icon: Yf },
    { name: "Git & GitHub", detail: "Version control", icon: To },
    { name: "Vercel", detail: "Web deployment", icon: qf },
  ],
  id = [
    {
      number: "01",
      name: "VisionStock",
      type: "Stock-media website",
      description:
        "A stock-media platform concept focused on helping people discover and explore visual content through a clean, engaging interface.",
      stack: ["HTML", "CSS", "JavaScript"],
      accent: "violet",
      url: "https://visionstock.vercel.app",
      label: "Explore project",
    },
    {
      number: "02",
      name: "AttendPro",
      type: "Attendance management",
      description:
        "An attendance management application concept for organizing people, recording attendance and presenting useful records in one place.",
      stack: ["HTML", "CSS", "JavaScript", "SQL"],
      accent: "blue",
      url: "https://github.com/davidtomisin67-pixel",
      label: "View GitHub",
    },
  ];
function od() {
  const [P, j] = ft.useState(!1),
    [h, oe] = ft.useState(!1),
    [D, V] = ft.useState({
      name: "",
      email: "",
      subject: "",
      message: "",
      website: "",
    }),
    [ue, de] = ft.useState({ type: "", message: "" }),
    [ae, Ee] = ft.useState(!1),
    Ke = "davidtomisin67@gmail.com",
    ne = () => j(!1),
    K = (M) => V((re) => ({ ...re, [M.target.name]: M.target.value })),
    tt = async (M) => {
      if ((M.preventDefault(), !D.website)) {
        (Ee(!0), de({ type: "", message: "" }));
        try {
          if (
            !(
              await fetch("https://formspree.io/f/xzeggjgk", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  Accept: "application/json",
                },
                body: JSON.stringify({
                  name: D.name,
                  email: D.email,
                  subject: D.subject,
                  message: D.message,
                }),
              })
            ).ok
          )
            throw new Error("Message could not be sent. Please try again.");
          (de({
            type: "success",
            message: "Your message has been sent. Thanks for reaching out!",
          }),
            V({ name: "", email: "", subject: "", message: "", website: "" }));
        } catch {
          de({
            type: "error",
            message:
              "Something went wrong. Please try again or email me directly.",
          });
        } finally {
          Ee(!1);
        }
      }
    },
    Te = async () => {
      try {
        (await navigator.clipboard.writeText(Ke),
          oe(!0),
          setTimeout(() => oe(!1), 1800));
      } catch {
        window.location.href = `mailto:${Ke}`;
      }
    },
    G = [
      ["About", "#about"],
      ["Skills", "#skills"],
      ["Projects", "#projects"],
      ["Behind the build", "#behind"],
      ["Experience", "#experience"],
    ];
  return a.createElement(
    a.Fragment,
    null,
    a.createElement("div", { className: "ambient ambient-one" }),
    a.createElement("div", { className: "ambient ambient-two" }),
    a.createElement("div", { className: "ambient ambient-three" }),
    a.createElement(
      "header",
      { className: "site-header" },
      a.createElement(
        "a",
        { className: "brand", href: "#home", onClick: ne },
        "DAVID",
        a.createElement("span", null, "."),
      ),
      a.createElement(
        "nav",
        { className: P ? "nav-links open" : "nav-links" },
        G.map(([M, re]) =>
          a.createElement("a", { key: re, href: re, onClick: ne }, M),
        ),
        a.createElement(
          "a",
          { className: "nav-contact", href: "#contact", onClick: ne },
          "Let's talk ",
          a.createElement(Xt, { size: 15 }),
        ),
      ),
      a.createElement(
        "button",
        {
          className: "menu-toggle glass",
          onClick: () => j(!P),
          "aria-label": "Toggle navigation",
        },
        P
          ? a.createElement(rd, { size: 20 })
          : a.createElement(td, { size: 20 }),
      ),
    ),
    a.createElement(
      "main",
      null,
      a.createElement(
        "section",
        { className: "hero section-wrap", id: "home" },
        a.createElement(
          "div",
          { className: "hero-copy" },
          a.createElement(
            "div",
            { className: "eyebrow" },
            a.createElement("span", { className: "status-dot" }),
            " SOFTWARE DEVELOPER ",
            a.createElement("span", { className: "eyebrow-line" }),
          ),
          a.createElement(
            "h1",
            null,
            "Meet your next",
            a.createElement("br", null),
            a.createElement(
              "span",
              { className: "gradient-text" },
              "creative developer.",
            ),
          ),
          a.createElement(
            "p",
            { className: "hero-intro" },
            "Hello, I'm David. I enjoy turning ideas into thoughtful digital experiences through creativity, curiosity and code.",
          ),
          a.createElement(
            "div",
            { className: "hero-actions" },
            a.createElement(
              "a",
              { className: "button button-primary", href: "#projects" },
              "Explore my work ",
              a.createElement(Xt, { size: 17 }),
            ),
            a.createElement(
              "a",
              {
                className: "button button-quiet",
                href: "/David-Ojo-CV.pdf",
                download: !0,
              },
              "Download CV ",
              a.createElement(Zf, { size: 16 }),
            ),
          ),
          a.createElement(
            "div",
            { className: "hero-meta" },
            a.createElement(
              "span",
              null,
              a.createElement("span", { className: "tiny-dot" }),
              " Based in Nigeria",
            ),
            a.createElement(
              "span",
              null,
              "Computer Science · Elizade University",
            ),
          ),
        ),
        a.createElement(
          "div",
          {
            className: "hero-art",
            "aria-label": "Decorative liquid glass artwork",
          },
          a.createElement("div", { className: "orbit orbit-a" }),
          a.createElement("div", { className: "orbit orbit-b" }),
          a.createElement(
            "div",
            { className: "glass-orb" },
            a.createElement("div", { className: "orb-shine" }),
            a.createElement(
              "div",
              { className: "orb-core" },
              a.createElement("span", null, "D"),
              a.createElement("i", null, "✦"),
            ),
          ),
          a.createElement(
            "div",
            { className: "float-chip chip-top" },
            a.createElement(Mo, { size: 15 }),
            " Ideas into interfaces",
          ),
          a.createElement(
            "div",
            { className: "float-chip chip-bottom" },
            a.createElement(Lo, { size: 15 }),
            " Design · Develop · Refine",
          ),
          a.createElement(
            "div",
            { className: "art-caption" },
            "CREATIVE THINKING",
            a.createElement("br", null),
            a.createElement("b", null, "MEETS CLEAN CODE"),
          ),
        ),
        a.createElement(
          "a",
          { className: "scroll-cue", href: "#about" },
          a.createElement("span", null, "SCROLL TO EXPLORE"),
          a.createElement(Kf, { size: 15 }),
        ),
      ),
      a.createElement(
        "section",
        { className: "section-wrap section", id: "about" },
        a.createElement(
          "div",
          { className: "section-kicker" },
          "01 / A LITTLE ABOUT ME",
        ),
        a.createElement(
          "div",
          { className: "about-grid" },
          a.createElement(
            "div",
            null,
            a.createElement(
              "h2",
              null,
              "Curious by nature.",
              a.createElement("br", null),
              a.createElement(
                "span",
                { className: "muted-gradient" },
                "Developer by choice.",
              ),
            ),
          ),
          a.createElement(
            "div",
            { className: "about-copy" },
            a.createElement(
              "p",
              { className: "lead" },
              "I'm a Computer Science student at Elizade University with hands-on experience in front-end web development.",
            ),
            a.createElement(
              "p",
              null,
              "I enjoy learning how digital products work, bringing interfaces to life and improving the small details that make an experience feel clear and intuitive. I'm continuing to grow my skills while building practical projects.",
            ),
            a.createElement(
              "a",
              {
                className: "text-link",
                href: "https://github.com/davidtomisin67-pixel",
                target: "_blank",
                rel: "noreferrer",
              },
              "More about my work ",
              a.createElement(Xt, { size: 16 }),
            ),
          ),
        ),
        a.createElement(
          "div",
          { className: "stat-row" },
          a.createElement(
            "div",
            { className: "glass stat-card" },
            a.createElement(
              "span",
              { className: "stat-icon" },
              a.createElement(bf, null),
            ),
            a.createElement("b", null, "Computer Science"),
            a.createElement("small", null, "B.Sc. · 2024–2028"),
          ),
          a.createElement(
            "div",
            { className: "glass stat-card" },
            a.createElement(
              "span",
              { className: "stat-icon" },
              a.createElement(Gf, null),
            ),
            a.createElement("b", null, "SIWES Experience"),
            a.createElement("small", null, "Kinplus Technologies · 2026"),
          ),
          a.createElement(
            "div",
            { className: "glass stat-card" },
            a.createElement(
              "span",
              { className: "stat-icon" },
              a.createElement(nd, null),
            ),
            a.createElement("b", null, "Web Development"),
            a.createElement("small", null, "Front-end focused"),
          ),
        ),
      ),
      a.createElement(
        "section",
        { className: "section-wrap section", id: "skills" },
        a.createElement(
          "div",
          { className: "section-heading" },
          a.createElement(
            "div",
            null,
            a.createElement(
              "div",
              { className: "section-kicker" },
              "02 / WHAT I WORK WITH",
            ),
            a.createElement(
              "h2",
              null,
              "Tools of my trade",
              a.createElement("span", { className: "blue-period" }, "."),
            ),
          ),
          a.createElement(
            "p",
            null,
            "A growing toolkit for building useful, accessible and engaging web experiences.",
          ),
        ),
        a.createElement(
          "div",
          { className: "skill-grid" },
          ld.map(({ name: M, detail: re, icon: Ge }, Ae) =>
            a.createElement(
              "div",
              { className: "glass skill-card", key: M },
              a.createElement(
                "div",
                { className: "skill-top" },
                a.createElement(
                  "span",
                  { className: "skill-icon" },
                  a.createElement(Ge, { size: 21 }),
                ),
                a.createElement(
                  "span",
                  { className: "skill-number" },
                  "0",
                  Ae + 1,
                ),
              ),
              a.createElement("h3", null, M),
              a.createElement("p", null, re),
            ),
          ),
        ),
        a.createElement(
          "p",
          { className: "honest-note" },
          "My toolkit is always evolving. I aim to keep learning and apply each technology where it makes sense.",
        ),
      ),
      a.createElement(
        "section",
        { className: "section-wrap section", id: "projects" },
        a.createElement(
          "div",
          { className: "section-heading" },
          a.createElement(
            "div",
            null,
            a.createElement(
              "div",
              { className: "section-kicker" },
              "03 / SELECTED WORK",
            ),
            a.createElement(
              "h2",
              null,
              "Things I've built",
              a.createElement("span", { className: "blue-period" }, "."),
            ),
          ),
          a.createElement(
            "p",
            null,
            "A selection of practical projects that reflect my learning and interest in solving everyday problems.",
          ),
        ),
        a.createElement(
          "div",
          { className: "project-grid" },
          id.map((M) =>
            a.createElement(
              "article",
              { className: `glass project-card ${M.accent}`, key: M.name },
              a.createElement(
                "div",
                { className: "project-visual" },
                a.createElement(
                  "div",
                  { className: "visual-window" },
                  a.createElement(
                    "div",
                    { className: "window-bar" },
                    a.createElement("i", null),
                    a.createElement("i", null),
                    a.createElement("i", null),
                    a.createElement("span", null, M.name.toLowerCase(), ".app"),
                  ),
                  a.createElement(
                    "div",
                    { className: "window-content" },
                    a.createElement("div", { className: "mock-line long" }),
                    a.createElement("div", { className: "mock-line medium" }),
                    a.createElement(
                      "div",
                      { className: "mock-panels" },
                      a.createElement("i", null),
                      a.createElement("i", null),
                      a.createElement("i", null),
                    ),
                    a.createElement("div", { className: "mock-line short" }),
                  ),
                ),
                a.createElement(
                  "span",
                  { className: "project-index" },
                  M.number,
                ),
              ),
              a.createElement(
                "div",
                { className: "project-info" },
                a.createElement("div", { className: "project-type" }, M.type),
                a.createElement("h3", null, M.name),
                a.createElement("p", null, M.description),
                a.createElement(
                  "div",
                  { className: "tag-row" },
                  M.stack.map((re) =>
                    a.createElement("span", { className: "tag", key: re }, re),
                  ),
                ),
                a.createElement(
                  "a",
                  {
                    className: "project-link",
                    href: M.url,
                    target: "_blank",
                    rel: "noreferrer",
                  },
                  M.label,
                  " ",
                  a.createElement(Xt, { size: 16 }),
                ),
              ),
            ),
          ),
        ),
        a.createElement(
          "div",
          { className: "github-callout glass" },
          a.createElement(
            "div",
            null,
            a.createElement(
              "span",
              { className: "section-kicker" },
              "MORE EXPERIMENTS & CODE",
            ),
            a.createElement("h3", null, "There's more on GitHub."),
            a.createElement(
              "p",
              null,
              "Explore my repositories and follow what I'm learning next.",
            ),
          ),
          a.createElement(
            "a",
            {
              className: "button button-secondary",
              href: "https://github.com/davidtomisin67-pixel",
              target: "_blank",
              rel: "noreferrer",
            },
            a.createElement(To, { size: 17 }),
            " Visit GitHub ",
            a.createElement(Jf, { size: 14 }),
          ),
        ),
      ),
      a.createElement(
        "section",
        { className: "section-wrap section behind-section", id: "behind" },
        a.createElement(
          "div",
          { className: "section-kicker" },
          "04 / THE PROCESS",
        ),
        a.createElement(
          "div",
          { className: "behind-intro" },
          a.createElement(
            "h2",
            null,
            "Behind the",
            a.createElement("br", null),
            a.createElement("span", { className: "gradient-text" }, "build."),
          ),
          a.createElement(
            "p",
            null,
            "This portfolio is a small reflection of how I like to work: start with a clear idea, choose the right tools, then refine the details until everything feels connected.",
          ),
        ),
        a.createElement(
          "div",
          { className: "behind-grid" },
          a.createElement(
            "div",
            { className: "glass behind-card" },
            a.createElement(
              "span",
              { className: "behind-icon" },
              a.createElement(Mo, null),
            ),
            a.createElement("h3", null, "The idea"),
            a.createElement(
              "p",
              null,
              "Create a personal space that feels welcoming, tells my story and makes it easy to explore my work.",
            ),
          ),
          a.createElement(
            "div",
            { className: "glass behind-card" },
            a.createElement(
              "span",
              { className: "behind-icon" },
              a.createElement(Fs, null),
            ),
            a.createElement("h3", null, "The design"),
            a.createElement(
              "p",
              null,
              "A liquid-glass inspired visual language with layered transparency, soft light, gradients and clear typography.",
            ),
          ),
          a.createElement(
            "div",
            { className: "glass behind-card" },
            a.createElement(
              "span",
              { className: "behind-icon" },
              a.createElement(Lo, null),
            ),
            a.createElement("h3", null, "The development"),
            a.createElement(
              "p",
              null,
              "Reusable React components, responsive layouts and lightweight interactions, with accessibility and readability in mind.",
            ),
          ),
        ),
        a.createElement(
          "div",
          { className: "stack-panel glass" },
          a.createElement(
            "div",
            { className: "stack-heading" },
            a.createElement(
              "div",
              null,
              a.createElement(
                "div",
                { className: "section-kicker" },
                "THE TOOLKIT",
              ),
              a.createElement("h3", null, "Built with these technologies"),
            ),
            a.createElement("span", { className: "stack-spark" }, "✳"),
          ),
          a.createElement(
            "div",
            { className: "stack-list" },
            [
              "React",
              "Vite",
              "JavaScript",
              "CSS",
              "Lucide Icons",
              "Git & GitHub",
              "Vercel",
            ].map((M, re) =>
              a.createElement(
                "span",
                { className: "stack-pill", key: M },
                a.createElement("i", null, String(re + 1).padStart(2, "0")),
                M,
              ),
            ),
          ),
          a.createElement(
            "p",
            { className: "stack-footnote" },
            "This portfolio uses React and Vite, with custom CSS for the liquid-glass visual design. GitHub and Vercel are part of the intended version-control and deployment workflow.",
          ),
        ),
      ),
      a.createElement(
        "section",
        { className: "section-wrap section", id: "experience" },
        a.createElement(
          "div",
          { className: "section-kicker" },
          "05 / EXPERIENCE & EDUCATION",
        ),
        a.createElement(
          "h2",
          null,
          "Where I'm learning",
          a.createElement("br", null),
          a.createElement(
            "span",
            { className: "muted-gradient" },
            "and growing.",
          ),
        ),
        a.createElement(
          "div",
          { className: "timeline" },
          a.createElement(
            "div",
            { className: "timeline-item" },
            a.createElement("span", { className: "timeline-dot" }),
            a.createElement(
              "div",
              { className: "timeline-date" },
              "AUG — OCT 2026",
            ),
            a.createElement(
              "div",
              { className: "glass timeline-card" },
              a.createElement(
                "span",
                { className: "timeline-label" },
                "INDUSTRIAL EXPERIENCE",
              ),
              a.createElement(
                "h3",
                null,
                "SIWES Intern · Front-End Web Development",
              ),
              a.createElement("h4", null, "Kinplus Technologies · Ado Ekiti"),
              a.createElement(
                "p",
                null,
                "Developed front-end web pages using HTML, CSS and JavaScript, and worked on VisionStock, a stock-media website.",
              ),
            ),
          ),
          a.createElement(
            "div",
            { className: "timeline-item" },
            a.createElement("span", { className: "timeline-dot" }),
            a.createElement(
              "div",
              { className: "timeline-date" },
              "2024 — 2028",
            ),
            a.createElement(
              "div",
              { className: "glass timeline-card" },
              a.createElement(
                "span",
                { className: "timeline-label" },
                "EDUCATION",
              ),
              a.createElement("h3", null, "B.Sc. Computer Science"),
              a.createElement(
                "h4",
                null,
                "Elizade University · Ilara-Mokin, Ondo State",
              ),
              a.createElement(
                "p",
                null,
                "Building a foundation in computing, programming and problem-solving.",
              ),
            ),
          ),
          a.createElement(
            "div",
            { className: "timeline-item" },
            a.createElement("span", { className: "timeline-dot" }),
            a.createElement("div", { className: "timeline-date" }, "AUG 2024"),
            a.createElement(
              "div",
              { className: "glass timeline-card" },
              a.createElement(
                "span",
                { className: "timeline-label" },
                "CERTIFICATION",
              ),
              a.createElement("h3", null, "UI/UX for Beginners"),
              a.createElement("h4", null, "Great Learning Academy"),
              a.createElement("p", null, "Certificate of completion."),
            ),
          ),
        ),
      ),
      a.createElement(
        "section",
        { className: "section-wrap contact-section", id: "contact" },
        a.createElement(
          "div",
          { className: "contact-card glass" },
          a.createElement(
            "div",
            { className: "section-kicker" },
            "06 / LET'S CONNECT",
          ),
          a.createElement(
            "h2",
            null,
            "Have an idea?",
            a.createElement("br", null),
            a.createElement(
              "span",
              { className: "gradient-text" },
              "Let's make it real.",
            ),
          ),
          a.createElement(
            "p",
            null,
            "I'm always glad to connect, learn about interesting ideas and hear about opportunities to grow.",
          ),
          a.createElement(
            "form",
            { className: "contact-form", onSubmit: tt },
            a.createElement(
              "div",
              { className: "contact-form-grid" },
              a.createElement(
                "label",
                null,
                "Your name",
                a.createElement("input", {
                  name: "name",
                  value: D.name,
                  onChange: K,
                  placeholder: "Jane Smith",
                  required: !0,
                  maxLength: 80,
                }),
              ),
              a.createElement(
                "label",
                null,
                "Your email",
                a.createElement("input", {
                  name: "email",
                  type: "email",
                  value: D.email,
                  onChange: K,
                  placeholder: "jane@example.com",
                  required: !0,
                  maxLength: 120,
                }),
              ),
            ),
            a.createElement(
              "label",
              null,
              "Subject",
              a.createElement("input", {
                name: "subject",
                value: D.subject,
                onChange: K,
                placeholder: "What would you like to discuss?",
                required: !0,
                maxLength: 120,
              }),
            ),
            a.createElement(
              "label",
              null,
              "Message",
              a.createElement("textarea", {
                name: "message",
                value: D.message,
                onChange: K,
                placeholder: "Write your message here...",
                rows: "5",
                required: !0,
                maxLength: 4e3,
              }),
            ),
            a.createElement(
              "label",
              { className: "contact-honeypot", "aria-hidden": "true" },
              "Leave this field empty",
              a.createElement("input", {
                name: "website",
                value: D.website,
                onChange: K,
                tabIndex: "-1",
                autoComplete: "off",
              }),
            ),
            a.createElement(
              "button",
              {
                className: "button button-primary contact-submit",
                type: "submit",
                disabled: ae,
              },
              ae ? "Sending..." : "Send message",
              " ",
              a.createElement(Ds, { size: 16 }),
            ),
            ue.message &&
              a.createElement(
                "p",
                { className: `form-feedback ${ue.type}`, role: "status" },
                ue.message,
              ),
          ),
          a.createElement(
            "div",
            { className: "contact-actions" },
            a.createElement(
              "a",
              { className: "button button-secondary", href: `mailto:${Ke}` },
              a.createElement(Is, { size: 17 }),
              " Email me directly ",
              a.createElement(Xt, { size: 16 }),
            ),
            a.createElement(
              "button",
              { className: "button button-quiet", onClick: Te },
              a.createElement("span", null, h ? "Email copied!" : "Copy email"),
              a.createElement(Ds, { size: 16 }),
            ),
          ),
          a.createElement(
            "div",
            { className: "social-row" },
            a.createElement(
              "a",
              {
                href: "https://github.com/davidtomisin67-pixel",
                target: "_blank",
                rel: "noreferrer",
              },
              a.createElement(To, { size: 18 }),
              " GitHub ",
              a.createElement(Xt, { size: 14 }),
            ),
            a.createElement(
              "a",
              {
                href: "https://www.linkedin.com/in/david-ojo-b306763b7",
                target: "_blank",
                rel: "noreferrer",
              },
              a.createElement(ed, { size: 18 }),
              " LinkedIn ",
              a.createElement(Xt, { size: 14 }),
            ),
            a.createElement(
              "a",
              { href: "mailto:davidtomisin67@gmail.com" },
              a.createElement(Is, { size: 18 }),
              " Email ",
              a.createElement(Xt, { size: 14 }),
            ),
          ),
        ),
      ),
    ),
    a.createElement(
      "footer",
      { className: "footer section-wrap" },
      a.createElement(
        "a",
        { className: "brand", href: "#home" },
        "DAVID",
        a.createElement("span", null, "."),
      ),
      a.createElement(
        "span",
        null,
        "Designed with curiosity. Built with code.",
      ),
      a.createElement(
        "a",
        { href: "#home", className: "back-top" },
        "Back to top ",
        a.createElement(Xf, { size: 15 }),
      ),
    ),
  );
}
Bf.createRoot(document.getElementById("root")).render(
  a.createElement(a.StrictMode, null, a.createElement(od, null)),
);
