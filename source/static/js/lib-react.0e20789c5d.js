"use strict";
/*! LICENSE: lib-react.0e20789c5d.js.LICENSE.txt */
(globalThis.rspackChunk_aiostreams_web || (globalThis.rspackChunk_aiostreams_web = [])).push([["re"], { L(e, t, n) {
  var r, l = n("q"), a = n("D"), o = n("S6");
  function i(e10) {
    var t10 = "https://react.dev/errors/" + e10;
    if (1 < arguments.length) {
      t10 += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var n10 = 2; n10 < arguments.length; n10++)
        t10 += "&args[]=" + encodeURIComponent(arguments[n10]);
    }
    return "Minified React error #" + e10 + "; visit " + t10 + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function u(e10) {
    for (var t10 = e10, n10 = t10; n10 && !n10.alternate; )
      0 != (4098 & (t10 = n10).flags) && (e10 = t10.return), n10 = t10.return;
    for (; t10.return; )
      t10 = t10.return;
    return 3 === t10.tag ? e10 : null;
  }
  function s(e10) {
    if (13 === e10.tag) {
      var t10 = e10.memoizedState;
      if (null === t10 && null !== (e10 = e10.alternate) && (t10 = e10.memoizedState), null !== t10)
        return t10.dehydrated;
    }
    return null;
  }
  function c(e10) {
    if (31 === e10.tag) {
      var t10 = e10.memoizedState;
      if (null === t10 && null !== (e10 = e10.alternate) && (t10 = e10.memoizedState), null !== t10)
        return t10.dehydrated;
    }
    return null;
  }
  function f(e10) {
    if (u(e10) !== e10)
      throw Error(i(188));
  }
  function d(e10, t10, n10, r10, l10, a10) {
    for (; null !== e10; ) {
      if ((5 === e10.tag || 27 === e10.tag || 6 === e10.tag) && n10(e10, r10, l10, a10) || (22 !== e10.tag || null === e10.memoizedState) && (t10 || 5 !== e10.tag && 27 !== e10.tag) && d(e10.child, t10, n10, r10, l10, a10))
        return true;
      e10 = e10.sibling;
    }
    return false;
  }
  function p(e10) {
    for (e10 = e10.return; null !== e10; ) {
      if (3 === e10.tag || 5 === e10.tag || 27 === e10.tag)
        return e10;
      e10 = e10.return;
    }
    return null;
  }
  function m(e10) {
    var t10 = false;
    for (e10 = e10.return; null !== e10 && (4 === e10.tag && (t10 = true), 3 !== e10.tag && 5 !== e10.tag && 27 !== e10.tag); )
      e10 = e10.return;
    return t10;
  }
  function h(e10) {
    var t10 = [null, null], n10 = p(e10);
    return null === n10 || function e11(t11, n11, r10, l10) {
      for (; null !== r10; ) {
        if (r10 === n11)
          l10.foundSelf = true;
        else if (5 === r10.tag || 27 === r10.tag || 6 === r10.tag) {
          if (l10.foundSelf)
            return t11[1] = r10, true;
          t11[0] = r10;
        } else if ((22 !== r10.tag || null === r10.memoizedState) && e11(t11, n11, r10.child, l10))
          return true;
        r10 = r10.sibling;
      }
      return false;
    }(t10, e10, n10.child, { foundSelf: false }), t10;
  }
  function g(e10) {
    switch (e10.tag) {
      case 5:
      case 27:
      case 6:
        return e10.stateNode;
      case 3:
        return e10.stateNode.containerInfo;
      default:
        throw Error(i(559));
    }
  }
  var v = null, y = null;
  function b(e10, t10, n10) {
    return e10 === n10 || e10 === t10 && (v = e10, true);
  }
  function k(e10, t10, n10) {
    return e10 === n10 ? (y = e10, false) : e10 === t10 && (null !== y && (v = e10), true);
  }
  function w(e10) {
    if (null === e10)
      return null;
    do
      e10 = null === e10 ? null : e10.return;
    while (e10 && 5 !== e10.tag && 27 !== e10.tag && 3 !== e10.tag);
    return e10 || null;
  }
  function S(e10, t10, n10) {
    for (var r10 = 0, l10 = e10; l10; l10 = n10(l10))
      r10++;
    l10 = 0;
    for (var a10 = t10; a10; a10 = n10(a10))
      l10++;
    for (; 0 < r10 - l10; )
      e10 = n10(e10), r10--;
    for (; 0 < l10 - r10; )
      t10 = n10(t10), l10--;
    for (; r10--; ) {
      if (e10 === t10 || null !== t10 && e10 === t10.alternate)
        return e10;
      e10 = n10(e10), t10 = n10(t10);
    }
    return null;
  }
  var E = Object.assign, x = Symbol.for("react.element"), N = Symbol.for("react.transitional.element"), _ = Symbol.for("react.portal"), C = Symbol.for("react.fragment"), T = Symbol.for("react.strict_mode"), P = Symbol.for("react.profiler"), z = Symbol.for("react.consumer"), O = Symbol.for("react.context"), L = Symbol.for("react.forward_ref"), D = Symbol.for("react.suspense"), F = Symbol.for("react.suspense_list"), I = Symbol.for("react.memo"), M = Symbol.for("react.lazy");
  Symbol.for("react.scope");
  var R = Symbol.for("react.activity"), A = Symbol.for("react.legacy_hidden");
  Symbol.for("react.tracing_marker");
  var U = Symbol.for("react.memo_cache_sentinel"), $ = Symbol.for("react.view_transition"), H = Symbol.for("react.recoverable"), j = Symbol.iterator;
  function V(e10) {
    return null === e10 || "object" != typeof e10 ? null : "function" == typeof (e10 = j && e10[j] || e10["@@iterator"]) ? e10 : null;
  }
  var B = Symbol.for("react.client.reference"), W = Array.isArray, Q = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, q = o.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, K = { pending: false, data: null, method: null, action: null }, Y = [], G = -1;
  function X(e10) {
    return { current: e10 };
  }
  function Z(e10) {
    0 > G || (e10.current = Y[G], Y[G] = null, G--);
  }
  function J(e10, t10) {
    Y[++G] = e10.current, e10.current = t10;
  }
  var ee = X(null), et = X(null), en = X(null), er = X(null);
  function el(e10, t10) {
    switch (J(en, t10), J(et, e10), J(ee, null), t10.nodeType) {
      case 9:
      case 11:
        e10 = (e10 = t10.documentElement) && (e10 = e10.namespaceURI) ? cb(e10) : 0;
        break;
      default:
        if (e10 = t10.tagName, t10 = t10.namespaceURI)
          e10 = ck(t10 = cb(t10), e10);
        else
          switch (e10) {
            case "svg":
              e10 = 1;
              break;
            case "math":
              e10 = 2;
              break;
            default:
              e10 = 0;
          }
    }
    Z(ee), J(ee, e10);
  }
  function ea() {
    Z(ee), Z(et), Z(en);
  }
  function eo(e10) {
    var t10 = e10.memoizedState;
    null !== t10 && (fM._currentValue = t10.memoizedState, J(er, e10));
    var n10 = ck(t10 = ee.current, e10.type);
    t10 !== n10 && (J(et, e10), J(ee, n10));
  }
  function ei(e10) {
    et.current === e10 && (Z(ee), Z(et)), er.current === e10 && (Z(er), fM._currentValue = K);
  }
  function eu(e10) {
    if (void 0 === t0)
      try {
        throw Error();
      } catch (e11) {
        var t10 = e11.stack.trim().match(/\n( *(at )?)/);
        t0 = t10 && t10[1] || "", t1 = -1 < e11.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e11.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return "\n" + t0 + e10 + t1;
  }
  var es = false;
  function ec(e10, t10) {
    if (!e10 || es)
      return "";
    es = true;
    var n10 = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var r10 = { DetermineComponentFrameRoot: function() {
        try {
          if (t10) {
            var n11 = function() {
              throw Error();
            };
            if (Object.defineProperty(n11.prototype, "props", { set: function() {
              throw Error();
            } }), "object" == typeof Reflect && Reflect.construct) {
              try {
                Reflect.construct(n11, []);
              } catch (e11) {
                var r11 = e11;
              }
              Reflect.construct(e10, [], n11);
            } else {
              try {
                n11.call();
              } catch (e11) {
                r11 = e11;
              }
              n11 = false;
              try {
                var l11 = Object.getOwnPropertyDescriptor(e10.prototype, "props");
                Object.defineProperty(e10.prototype, "props", { configurable: true, set: function() {
                  throw Error();
                } }), n11 = true, new e10();
              } finally {
                n11 && (void 0 !== l11 ? Object.defineProperty(e10.prototype, "props", l11) : delete e10.prototype.props);
              }
            }
          } else {
            try {
              throw Error();
            } catch (e11) {
              r11 = e11;
            }
            (n11 = e10()) && "function" == typeof n11.catch && n11.catch(function() {
            });
          }
        } catch (e11) {
          if (e11 && r11 && "string" == typeof e11.stack)
            return [e11.stack, r11.stack];
        }
        return [null, null];
      } };
      r10.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var l10 = Object.getOwnPropertyDescriptor(r10.DetermineComponentFrameRoot, "name");
      l10 && l10.configurable && Object.defineProperty(r10.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
      var a10 = r10.DetermineComponentFrameRoot(), o10 = a10[0], i10 = a10[1];
      if (o10 && i10) {
        var u10 = o10.split("\n"), s10 = i10.split("\n");
        for (l10 = r10 = 0; r10 < u10.length && !u10[r10].includes("DetermineComponentFrameRoot"); )
          r10++;
        for (; l10 < s10.length && !s10[l10].includes("DetermineComponentFrameRoot"); )
          l10++;
        if (r10 === u10.length || l10 === s10.length)
          for (r10 = u10.length - 1, l10 = s10.length - 1; 1 <= r10 && 0 <= l10 && u10[r10] !== s10[l10]; )
            l10--;
        for (; 1 <= r10 && 0 <= l10; r10--, l10--)
          if (u10[r10] !== s10[l10]) {
            if (1 !== r10 || 1 !== l10)
              do
                if (r10--, l10--, 0 > l10 || u10[r10] !== s10[l10]) {
                  var c10 = "\n" + u10[r10].replace(" at new ", " at ");
                  return e10.displayName && c10.includes("<anonymous>") && (c10 = c10.replace("<anonymous>", e10.displayName)), c10;
                }
              while (1 <= r10 && 0 <= l10);
            break;
          }
      }
    } finally {
      es = false, Error.prepareStackTrace = n10;
    }
    return (n10 = e10 ? e10.displayName || e10.name : "") ? eu(n10) : "";
  }
  function ef(e10) {
    try {
      var t10 = "", n10 = null;
      do
        t10 += function(e11, t11) {
          switch (e11.tag) {
            case 26:
            case 27:
            case 5:
              return eu(e11.type);
            case 16:
              return eu("Lazy");
            case 13:
              return e11.child !== t11 && null !== t11 ? eu("Suspense Fallback") : eu("Suspense");
            case 19:
              return eu("SuspenseList");
            case 0:
            case 15:
              return ec(e11.type, false);
            case 11:
              return ec(e11.type.render, false);
            case 1:
              return ec(e11.type, true);
            case 31:
              return eu("Activity");
            case 30:
              return eu("ViewTransition");
            default:
              return "";
          }
        }(e10, n10), n10 = e10, e10 = e10.return;
      while (e10);
      return t10;
    } catch (e11) {
      return "\nError generating stack: " + e11.message + "\n" + e11.stack;
    }
  }
  var ed = Object.prototype.hasOwnProperty, ep = l.unstable_scheduleCallback, em = l.unstable_cancelCallback, eh = l.unstable_shouldYield, eg = l.unstable_requestPaint, ev = l.unstable_now, ey = l.unstable_getCurrentPriorityLevel, eb = l.unstable_ImmediatePriority, ek = l.unstable_UserBlockingPriority, ew = l.unstable_NormalPriority, eS = l.unstable_LowPriority, eE = l.unstable_IdlePriority, ex = l.log, eN = l.unstable_setDisableYieldValue, e_ = null, eC = null;
  function eT(e10) {
    if ("function" == typeof ex && eN(e10), eC && "function" == typeof eC.setStrictMode)
      try {
        eC.setStrictMode(e_, e10);
      } catch (e11) {
      }
  }
  var eP = Math.clz32 ? Math.clz32 : function(e10) {
    return 0 == (e10 >>>= 0) ? 32 : 31 - (ez(e10) / eO | 0) | 0;
  }, ez = Math.log, eO = Math.LN2, eL = 256, eD = 262144, eF = 4194304;
  function eI(e10) {
    var t10 = 42 & e10;
    if (0 !== t10)
      return t10;
    switch (e10 & -e10) {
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
        return 64;
      case 128:
        return 128;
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
        return e10 & -e10;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return 3932160 & e10;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return 62914560 & e10;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e10;
    }
  }
  function eM(e10, t10, n10) {
    var r10 = e10.pendingLanes;
    if (0 === r10)
      return 0;
    var l10 = 0, a10 = e10.suspendedLanes, o10 = e10.pingedLanes;
    e10 = e10.warmLanes;
    var i10 = 134217727 & r10;
    return 0 !== i10 ? 0 != (r10 = i10 & ~a10) ? l10 = eI(r10) : 0 != (o10 &= i10) ? l10 = eI(o10) : n10 || 0 != (n10 = i10 & ~e10) && (l10 = eI(n10)) : 0 != (i10 = r10 & ~a10) ? l10 = eI(i10) : 0 !== o10 ? l10 = eI(o10) : n10 || 0 != (n10 = r10 & ~e10) && (l10 = eI(n10)), 0 === l10 ? 0 : 0 !== t10 && t10 !== l10 && 0 == (t10 & a10) && ((a10 = l10 & -l10) >= (n10 = t10 & -t10) || 32 === a10 && 0 != (4194048 & n10)) ? t10 : l10;
  }
  function eR(e10, t10) {
    return 0 == (e10.pendingLanes & ~(e10.suspendedLanes & ~e10.pingedLanes) & t10);
  }
  function eA(e10, t10) {
    0 != (8 & t10) && (t10 |= 32 & t10);
    var n10 = e10.entangledLanes;
    if (0 !== n10)
      for (e10 = e10.entanglements, n10 &= t10; 0 < n10; ) {
        var r10 = 31 - eP(n10), l10 = 1 << r10;
        t10 |= e10[r10], n10 &= ~l10;
      }
    return t10;
  }
  function eU() {
    var e10 = eF;
    return 0 == (62914560 & (eF <<= 1)) && (eF = 4194304), e10;
  }
  function e$(e10) {
    for (var t10 = [], n10 = 0; 31 > n10; n10++)
      t10.push(e10);
    return t10;
  }
  function eH(e10, t10) {
    e10.pendingLanes |= t10, 268435456 !== t10 && (e10.suspendedLanes = 0, e10.pingedLanes = 0, e10.warmLanes = 0);
  }
  function ej(e10, t10, n10) {
    e10.pendingLanes |= t10, e10.suspendedLanes &= ~t10;
    var r10 = 31 - eP(t10);
    e10.entangledLanes |= t10, e10.entanglements[r10] = 1073741824 | e10.entanglements[r10] | 261930 & n10;
  }
  function eV(e10, t10) {
    var n10 = e10.entangledLanes |= t10;
    for (e10 = e10.entanglements; n10; ) {
      var r10 = 31 - eP(n10), l10 = 1 << r10;
      l10 & t10 | e10[r10] & t10 && (e10[r10] |= t10), n10 &= ~l10;
    }
  }
  function eB(e10, t10) {
    var n10 = t10 & -t10;
    return 0 != ((n10 = 0 != (42 & n10) ? 1 : eW(n10)) & (e10.suspendedLanes | t10)) ? 0 : n10;
  }
  function eW(e10) {
    switch (e10) {
      case 2:
        e10 = 1;
        break;
      case 8:
        e10 = 4;
        break;
      case 32:
        e10 = 16;
        break;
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
        e10 = 128;
        break;
      case 268435456:
        e10 = 134217728;
        break;
      default:
        e10 = 0;
    }
    return e10;
  }
  function eQ(e10) {
    return 2 < (e10 &= -e10) ? 8 < e10 ? 0 != (134217727 & e10) ? 32 : 268435456 : 8 : 2;
  }
  function eq() {
    var e10 = q.p;
    return 0 !== e10 ? e10 : void 0 === (e10 = window.event) ? 32 : fG(e10.type);
  }
  function eK(e10, t10) {
    var n10 = q.p;
    try {
      return q.p = e10, t10();
    } finally {
      q.p = n10;
    }
  }
  var eY = Math.random().toString(36).slice(2), eG = "__reactFiber$" + eY, eX = "__reactProps$" + eY, eZ = "__reactContainer$" + eY, eJ = "__reactEvents$" + eY, e0 = "__reactListeners$" + eY, e1 = "__reactHandles$" + eY, e2 = "__reactResources$" + eY, e3 = "__reactMarker$" + eY, e4 = "__reactLoad$" + eY;
  function e6(e10) {
    delete e10[eG], delete e10[eX], delete e10[e0], delete e10[e1];
  }
  function e5(e10) {
    var t10;
    if (t10 = e10[eG])
      return t10;
    for (var n10 = e10.parentNode; n10; ) {
      if (t10 = n10[eZ] || n10[eG]) {
        if (n10 = t10.alternate, null !== t10.child || null !== n10 && null !== n10.child)
          for (e10 = fn(e10); null !== e10; ) {
            if (n10 = e10[eG])
              return n10;
            e10 = fn(e10);
          }
        return t10;
      }
      n10 = (e10 = n10).parentNode;
    }
    return null;
  }
  function e8(e10) {
    if (e10 = e10[eG] || e10[eZ]) {
      var t10 = e10.tag;
      if (5 === t10 || 6 === t10 || 13 === t10 || 31 === t10 || 26 === t10 || 27 === t10 || 3 === t10)
        return e10;
    }
    return null;
  }
  function e9(e10) {
    var t10 = e10.tag;
    if (5 === t10 || 26 === t10 || 27 === t10 || 6 === t10)
      return e10.stateNode;
    throw Error(i(33));
  }
  function e7(e10) {
    var t10 = e10[e2];
    return t10 || (t10 = e10[e2] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t10;
  }
  function te(e10) {
    e10[e3] = true;
  }
  function tt(e10) {
    e10[e4] = void 0;
  }
  var tn = /* @__PURE__ */ new Set(), tr = {};
  function tl(e10, t10) {
    ta(e10, t10), ta(e10 + "Capture", t10);
  }
  function ta(e10, t10) {
    for (tr[e10] = t10, e10 = 0; e10 < t10.length; e10++)
      tn.add(t10[e10]);
  }
  var to = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), ti = {}, tu = {}, ts = false;
  function tc() {
    var e10 = ts;
    return ts = false, e10;
  }
  function tf(e10, t10, n10) {
    if (ed.call(tu, t10) || !ed.call(ti, t10) && (to.test(t10) ? tu[t10] = true : (ti[t10] = true, false)))
      if (null === n10)
        e10.removeAttribute(t10);
      else {
        switch (typeof n10) {
          case "undefined":
          case "function":
          case "symbol":
            e10.removeAttribute(t10);
            return;
          case "boolean":
            var r10 = t10.toLowerCase().slice(0, 5);
            if ("data-" !== r10 && "aria-" !== r10)
              return void e10.removeAttribute(t10);
        }
        e10.setAttribute(t10, n10);
      }
  }
  function td(e10, t10, n10) {
    if (null === n10)
      e10.removeAttribute(t10);
    else {
      switch (typeof n10) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e10.removeAttribute(t10);
          return;
      }
      e10.setAttribute(t10, n10);
    }
  }
  function tp(e10, t10, n10, r10) {
    if (null === r10)
      e10.removeAttribute(n10);
    else {
      switch (typeof r10) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e10.removeAttribute(n10);
          return;
      }
      e10.setAttributeNS(t10, n10, r10);
    }
  }
  function tm(e10) {
    switch (typeof e10) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
      case "object":
        return e10;
      default:
        return "";
    }
  }
  function th(e10) {
    var t10 = e10.type;
    return (e10 = e10.nodeName) && "input" === e10.toLowerCase() && ("checkbox" === t10 || "radio" === t10);
  }
  function tg(e10) {
    if (!e10._valueTracker) {
      var t10 = th(e10) ? "checked" : "value";
      e10._valueTracker = function(e11, t11, n10) {
        var r10 = Object.getOwnPropertyDescriptor(e11.constructor.prototype, t11);
        if (!e11.hasOwnProperty(t11) && void 0 !== r10 && "function" == typeof r10.get && "function" == typeof r10.set) {
          var l10 = r10.get, a10 = r10.set;
          return Object.defineProperty(e11, t11, { configurable: true, get: function() {
            return l10.call(this);
          }, set: function(e12) {
            n10 = "" + e12, a10.call(this, e12);
          } }), Object.defineProperty(e11, t11, { enumerable: r10.enumerable }), { getValue: function() {
            return n10;
          }, setValue: function(e12) {
            n10 = "" + e12;
          }, stopTracking: function() {
            e11._valueTracker = null, delete e11[t11];
          } };
        }
      }(e10, t10, "" + e10[t10]);
    }
  }
  function tv(e10) {
    if (!e10)
      return false;
    var t10 = e10._valueTracker;
    if (!t10)
      return true;
    var n10 = t10.getValue(), r10 = "";
    return e10 && (r10 = th(e10) ? e10.checked ? "true" : "false" : e10.value), (e10 = r10) !== n10 && (t10.setValue(e10), true);
  }
  var ty = /[\n"\\]/g;
  function tb(e10) {
    return e10.replace(ty, function(e11) {
      return "\\" + e11.charCodeAt(0).toString(16) + " ";
    });
  }
  function tk(e10, t10, n10, r10, l10, a10, o10, i10) {
    e10.name = "", null != o10 && "function" != typeof o10 && "symbol" != typeof o10 && "boolean" != typeof o10 ? e10.type = o10 : e10.removeAttribute("type"), null != t10 ? "number" === o10 ? (0 === t10 && "" === e10.value || e10.value != t10) && (e10.value = "" + tm(t10)) : e10.value !== "" + tm(t10) && (e10.value = "" + tm(t10)) : "submit" !== o10 && "reset" !== o10 || e10.removeAttribute("value"), null != t10 ? "number" === o10 && e10.value == t10 ? tS(e10, tm(e10.value)) : tS(e10, tm(t10)) : null != n10 ? tS(e10, tm(n10)) : null != r10 && e10.removeAttribute("value"), null == l10 && null != a10 && (e10.defaultChecked = !!a10), null != l10 && (e10.checked = l10 && "function" != typeof l10 && "symbol" != typeof l10), null != i10 && "function" != typeof i10 && "symbol" != typeof i10 && "boolean" != typeof i10 ? e10.name = "" + tm(i10) : e10.removeAttribute("name");
  }
  function tw(e10, t10, n10, r10, l10, a10, o10, i10) {
    if (null != a10 && "function" != typeof a10 && "symbol" != typeof a10 && "boolean" != typeof a10 && (e10.type = a10), null != t10 || null != n10) {
      if (("submit" === a10 || "reset" === a10) && null == t10)
        return void tg(e10);
      n10 = null != n10 ? "" + tm(n10) : "", t10 = null != t10 ? "" + tm(t10) : n10, i10 || t10 === e10.value || (e10.value = t10), e10.defaultValue = t10;
    }
    r10 = "function" != typeof (r10 = null != r10 ? r10 : l10) && "symbol" != typeof r10 && !!r10, e10.checked = i10 ? e10.checked : !!r10, e10.defaultChecked = !!r10, null != o10 && "function" != typeof o10 && "symbol" != typeof o10 && "boolean" != typeof o10 && (e10.name = o10), tg(e10);
  }
  function tS(e10, t10) {
    e10.defaultValue !== "" + t10 && (e10.defaultValue = "" + t10);
  }
  function tE(e10, t10, n10, r10) {
    if (e10 = e10.options, t10) {
      t10 = {};
      for (var l10 = 0; l10 < n10.length; l10++)
        t10["$" + n10[l10]] = true;
      for (n10 = 0; n10 < e10.length; n10++)
        l10 = t10.hasOwnProperty("$" + e10[n10].value), e10[n10].selected !== l10 && (e10[n10].selected = l10), l10 && r10 && (e10[n10].defaultSelected = true);
    } else {
      for (n10 = "" + tm(n10), t10 = null, l10 = 0; l10 < e10.length; l10++) {
        if (e10[l10].value === n10) {
          e10[l10].selected = true, r10 && (e10[l10].defaultSelected = true);
          return;
        }
        null !== t10 || e10[l10].disabled || (t10 = e10[l10]);
      }
      null !== t10 && (t10.selected = true);
    }
  }
  function tx(e10, t10, n10) {
    if (null != t10 && ((t10 = "" + tm(t10)) !== e10.value && (e10.value = t10), null == n10)) {
      e10.defaultValue !== t10 && (e10.defaultValue = t10);
      return;
    }
    e10.defaultValue = null != n10 ? "" + tm(n10) : "";
  }
  function tN(e10, t10, n10, r10) {
    if (null == t10) {
      if (null != r10) {
        if (null != n10)
          throw Error(i(92));
        if (W(r10)) {
          if (1 < r10.length)
            throw Error(i(93));
          r10 = r10[0];
        }
        n10 = r10;
      }
      null == n10 && (n10 = ""), t10 = n10;
    }
    e10.defaultValue = n10 = tm(t10), (r10 = e10.textContent) === n10 && "" !== r10 && null !== r10 && (e10.value = r10), tg(e10);
  }
  function t_(e10, t10) {
    if (t10) {
      var n10 = e10.firstChild;
      if (n10 && n10 === e10.lastChild && 3 === n10.nodeType) {
        n10.nodeValue = t10;
        return;
      }
    }
    e10.textContent = t10;
  }
  var tC = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
  function tT(e10, t10, n10) {
    var r10 = 0 === t10.indexOf("--");
    null == n10 || "boolean" == typeof n10 || "" === n10 ? r10 ? e10.setProperty(t10, "") : "float" === t10 ? e10.cssFloat = "" : e10[t10] = "" : r10 ? e10.setProperty(t10, n10) : "number" != typeof n10 || 0 === n10 || tC.has(t10) ? "float" === t10 ? e10.cssFloat = n10 : e10[t10] = ("" + n10).trim() : e10[t10] = n10 + "px";
  }
  function tP(e10, t10, n10) {
    if (null != t10 && "object" != typeof t10)
      throw Error(i(62));
    if (e10 = e10.style, null != n10) {
      for (var r10 in n10)
        !n10.hasOwnProperty(r10) || null != t10 && t10.hasOwnProperty(r10) || (0 === r10.indexOf("--") ? e10.setProperty(r10, "") : "float" === r10 ? e10.cssFloat = "" : e10[r10] = "", ts = true);
      for (var l10 in t10)
        r10 = t10[l10], t10.hasOwnProperty(l10) && n10[l10] !== r10 && (tT(e10, l10, r10), ts = true);
    } else
      for (var a10 in t10)
        t10.hasOwnProperty(a10) && tT(e10, a10, t10[a10]);
  }
  function tz(e10) {
    if (-1 === e10.indexOf("-"))
      return false;
    switch (e10) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return false;
      default:
        return true;
    }
  }
  var tO = /* @__PURE__ */ new Map([["acceptCharset", "accept-charset"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"], ["crossOrigin", "crossorigin"], ["accentHeight", "accent-height"], ["alignmentBaseline", "alignment-baseline"], ["arabicForm", "arabic-form"], ["baselineShift", "baseline-shift"], ["capHeight", "cap-height"], ["clipPath", "clip-path"], ["clipRule", "clip-rule"], ["colorInterpolation", "color-interpolation"], ["colorInterpolationFilters", "color-interpolation-filters"], ["colorProfile", "color-profile"], ["colorRendering", "color-rendering"], ["dominantBaseline", "dominant-baseline"], ["enableBackground", "enable-background"], ["fillOpacity", "fill-opacity"], ["fillRule", "fill-rule"], ["floodColor", "flood-color"], ["floodOpacity", "flood-opacity"], ["fontFamily", "font-family"], ["fontSize", "font-size"], ["fontSizeAdjust", "font-size-adjust"], ["fontStretch", "font-stretch"], ["fontStyle", "font-style"], ["fontVariant", "font-variant"], ["fontWeight", "font-weight"], ["glyphName", "glyph-name"], ["glyphOrientationHorizontal", "glyph-orientation-horizontal"], ["glyphOrientationVertical", "glyph-orientation-vertical"], ["horizAdvX", "horiz-adv-x"], ["horizOriginX", "horiz-origin-x"], ["imageRendering", "image-rendering"], ["letterSpacing", "letter-spacing"], ["lightingColor", "lighting-color"], ["markerEnd", "marker-end"], ["markerMid", "marker-mid"], ["markerStart", "marker-start"], ["maskType", "mask-type"], ["overlinePosition", "overline-position"], ["overlineThickness", "overline-thickness"], ["paintOrder", "paint-order"], ["panose-1", "panose-1"], ["pointerEvents", "pointer-events"], ["renderingIntent", "rendering-intent"], ["shapeRendering", "shape-rendering"], ["stopColor", "stop-color"], ["stopOpacity", "stop-opacity"], ["strikethroughPosition", "strikethrough-position"], ["strikethroughThickness", "strikethrough-thickness"], ["strokeDasharray", "stroke-dasharray"], ["strokeDashoffset", "stroke-dashoffset"], ["strokeLinecap", "stroke-linecap"], ["strokeLinejoin", "stroke-linejoin"], ["strokeMiterlimit", "stroke-miterlimit"], ["strokeOpacity", "stroke-opacity"], ["strokeWidth", "stroke-width"], ["textAnchor", "text-anchor"], ["textDecoration", "text-decoration"], ["textRendering", "text-rendering"], ["transformOrigin", "transform-origin"], ["underlinePosition", "underline-position"], ["underlineThickness", "underline-thickness"], ["unicodeBidi", "unicode-bidi"], ["unicodeRange", "unicode-range"], ["unitsPerEm", "units-per-em"], ["vAlphabetic", "v-alphabetic"], ["vHanging", "v-hanging"], ["vIdeographic", "v-ideographic"], ["vMathematical", "v-mathematical"], ["vectorEffect", "vector-effect"], ["vertAdvY", "vert-adv-y"], ["vertOriginX", "vert-origin-x"], ["vertOriginY", "vert-origin-y"], ["wordSpacing", "word-spacing"], ["writingMode", "writing-mode"], ["xmlnsXlink", "xmlns:xlink"], ["xHeight", "x-height"]]), tL = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function tD(e10) {
    return tL.test("" + e10) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e10;
  }
  function tF() {
  }
  var tI = null;
  function tM(e10) {
    return (e10 = e10.target || e10.srcElement || window).correspondingUseElement && (e10 = e10.correspondingUseElement), 3 === e10.nodeType ? e10.parentNode : e10;
  }
  var tR = null, tA = null;
  function tU(e10) {
    var t10 = e8(e10);
    if (t10 && (e10 = t10.stateNode)) {
      var n10 = e10[eX] || null;
      switch (e10 = t10.stateNode, t10.type) {
        case "input":
          if (tk(e10, n10.value, n10.defaultValue, n10.defaultValue, n10.checked, n10.defaultChecked, n10.type, n10.name), t10 = n10.name, "radio" === n10.type && null != t10) {
            for (n10 = e10; n10.parentNode; )
              n10 = n10.parentNode;
            for (n10 = n10.querySelectorAll('input[name="' + tb("" + t10) + '"][type="radio"]'), t10 = 0; t10 < n10.length; t10++) {
              var r10 = n10[t10];
              if (r10 !== e10 && r10.form === e10.form) {
                var l10 = r10[eX] || null;
                if (!l10)
                  throw Error(i(90));
                tk(r10, l10.value, l10.defaultValue, l10.defaultValue, l10.checked, l10.defaultChecked, l10.type, l10.name);
              }
            }
            for (t10 = 0; t10 < n10.length; t10++)
              (r10 = n10[t10]).form === e10.form && tv(r10);
          }
          break;
        case "textarea":
          tx(e10, n10.value, n10.defaultValue);
          break;
        case "select":
          null != (t10 = n10.value) && tE(e10, !!n10.multiple, t10, false);
      }
    }
  }
  var t$ = false;
  function tH(e10, t10, n10) {
    if (t$)
      return e10(t10, n10);
    t$ = true;
    try {
      return e10(t10);
    } finally {
      if (t$ = false, (null !== tR || null !== tA) && (sf(), tR && (t10 = tR, e10 = tA, tA = tR = null, tU(t10), e10)))
        for (t10 = 0; t10 < e10.length; t10++)
          tU(e10[t10]);
    }
  }
  function tj(e10, t10) {
    var n10 = e10.stateNode;
    if (null === n10)
      return null;
    var r10 = n10[eX] || null;
    if (null === r10)
      return null;
    switch (n10 = r10[t10], t10) {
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
        (r10 = !r10.disabled) || (r10 = "button" !== (e10 = e10.type) && "input" !== e10 && "select" !== e10 && "textarea" !== e10), e10 = !r10;
        break;
      default:
        e10 = false;
    }
    if (e10)
      return null;
    if (n10 && "function" != typeof n10)
      throw Error(i(231, t10, typeof n10));
    return n10;
  }
  var tV = "u" > typeof window && void 0 !== window.document && void 0 !== window.document.createElement, tB = false;
  if (tV)
    try {
      var tW = {};
      Object.defineProperty(tW, "passive", { get: function() {
        tB = true;
      } }), window.addEventListener("test", tW, tW), window.removeEventListener("test", tW, tW);
    } catch (e10) {
      tB = false;
    }
  var tQ = null, tq = null, tK = null;
  function tY() {
    if (tK)
      return tK;
    var e10, t10, n10 = tq, r10 = n10.length, l10 = "value" in tQ ? tQ.value : tQ.textContent, a10 = l10.length;
    for (e10 = 0; e10 < r10 && n10[e10] === l10[e10]; e10++)
      ;
    var o10 = r10 - e10;
    for (t10 = 1; t10 <= o10 && n10[r10 - t10] === l10[a10 - t10]; t10++)
      ;
    return tK = l10.slice(e10, 1 < t10 ? 1 - t10 : void 0);
  }
  function tG(e10) {
    var t10 = e10.keyCode;
    return "charCode" in e10 ? 0 === (e10 = e10.charCode) && 13 === t10 && (e10 = 13) : e10 = t10, 10 === e10 && (e10 = 13), 32 <= e10 || 13 === e10 ? e10 : 0;
  }
  function tX() {
    return true;
  }
  function tZ() {
    return false;
  }
  function tJ(e10) {
    function t10(t11, n10, r10, l10, a10) {
      for (var o10 in this._reactName = t11, this._targetInst = r10, this.type = n10, this.nativeEvent = l10, this.target = a10, this.currentTarget = null, e10)
        e10.hasOwnProperty(o10) && (t11 = e10[o10], this[o10] = t11 ? t11(l10) : l10[o10]);
      return this.isDefaultPrevented = (null != l10.defaultPrevented ? l10.defaultPrevented : false === l10.returnValue) ? tX : tZ, this.isPropagationStopped = tZ, this;
    }
    return E(t10.prototype, { preventDefault: function() {
      this.defaultPrevented = true;
      var e11 = this.nativeEvent;
      e11 && (e11.preventDefault ? e11.preventDefault() : "unknown" != typeof e11.returnValue && (e11.returnValue = false), this.isDefaultPrevented = tX);
    }, stopPropagation: function() {
      var e11 = this.nativeEvent;
      e11 && (e11.stopPropagation ? e11.stopPropagation() : "unknown" != typeof e11.cancelBubble && (e11.cancelBubble = true), this.isPropagationStopped = tX);
    }, persist: function() {
    }, isPersistent: tX }), t10;
  }
  var t0, t1, t2, t3, t4, t6 = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e10) {
    return e10.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, t5 = tJ(t6), t8 = E({}, t6, { view: 0, detail: 0 }), t9 = tJ(t8), t7 = E({}, t8, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: nc, button: 0, buttons: 0, relatedTarget: function(e10) {
    return void 0 === e10.relatedTarget ? e10.fromElement === e10.srcElement ? e10.toElement : e10.fromElement : e10.relatedTarget;
  }, movementX: function(e10) {
    return "movementX" in e10 ? e10.movementX : (e10 !== t4 && (t4 && "mousemove" === e10.type ? (t2 = e10.screenX - t4.screenX, t3 = e10.screenY - t4.screenY) : t3 = t2 = 0, t4 = e10), t2);
  }, movementY: function(e10) {
    return "movementY" in e10 ? e10.movementY : t3;
  } }), ne = tJ(t7), nt = tJ(E({}, t7, { dataTransfer: 0 })), nn = tJ(E({}, t8, { relatedTarget: 0 })), nr = tJ(E({}, t6, { animationName: 0, elapsedTime: 0, pseudoElement: 0 })), nl = tJ(E({}, t6, { clipboardData: function(e10) {
    return "clipboardData" in e10 ? e10.clipboardData : window.clipboardData;
  } })), na = tJ(E({}, t6, { data: 0 })), no = { Esc: "Escape", Spacebar: " ", Left: "ArrowLeft", Up: "ArrowUp", Right: "ArrowRight", Down: "ArrowDown", Del: "Delete", Win: "OS", Menu: "ContextMenu", Apps: "ContextMenu", Scroll: "ScrollLock", MozPrintableKey: "Unidentified" }, ni = { 8: "Backspace", 9: "Tab", 12: "Clear", 13: "Enter", 16: "Shift", 17: "Control", 18: "Alt", 19: "Pause", 20: "CapsLock", 27: "Escape", 32: " ", 33: "PageUp", 34: "PageDown", 35: "End", 36: "Home", 37: "ArrowLeft", 38: "ArrowUp", 39: "ArrowRight", 40: "ArrowDown", 45: "Insert", 46: "Delete", 112: "F1", 113: "F2", 114: "F3", 115: "F4", 116: "F5", 117: "F6", 118: "F7", 119: "F8", 120: "F9", 121: "F10", 122: "F11", 123: "F12", 144: "NumLock", 145: "ScrollLock", 224: "Meta" }, nu = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function ns(e10) {
    var t10 = this.nativeEvent;
    return t10.getModifierState ? t10.getModifierState(e10) : !!(e10 = nu[e10]) && !!t10[e10];
  }
  function nc() {
    return ns;
  }
  var nf = tJ(E({}, t8, { key: function(e10) {
    if (e10.key) {
      var t10 = no[e10.key] || e10.key;
      if ("Unidentified" !== t10)
        return t10;
    }
    return "keypress" === e10.type ? 13 === (e10 = tG(e10)) ? "Enter" : String.fromCharCode(e10) : "keydown" === e10.type || "keyup" === e10.type ? ni[e10.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: nc, charCode: function(e10) {
    return "keypress" === e10.type ? tG(e10) : 0;
  }, keyCode: function(e10) {
    return "keydown" === e10.type || "keyup" === e10.type ? e10.keyCode : 0;
  }, which: function(e10) {
    return "keypress" === e10.type ? tG(e10) : "keydown" === e10.type || "keyup" === e10.type ? e10.keyCode : 0;
  } })), nd = tJ(E({}, t7, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 })), np = tJ(E({}, t6, { submitter: 0 })), nm = tJ(E({}, t8, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: nc })), nh = tJ(E({}, t6, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 })), ng = tJ(E({}, t7, { deltaX: function(e10) {
    return "deltaX" in e10 ? e10.deltaX : "wheelDeltaX" in e10 ? -e10.wheelDeltaX : 0;
  }, deltaY: function(e10) {
    return "deltaY" in e10 ? e10.deltaY : "wheelDeltaY" in e10 ? -e10.wheelDeltaY : "wheelDelta" in e10 ? -e10.wheelDelta : 0;
  }, deltaZ: 0, deltaMode: 0 })), nv = tJ(E({}, t6, { newState: 0, oldState: 0, source: 0 })), ny = [9, 13, 27, 32], nb = tV && "CompositionEvent" in window, nk = null;
  tV && "documentMode" in document && (nk = document.documentMode);
  var nw = tV && "TextEvent" in window && !nk, nS = tV && (!nb || nk && 8 < nk && 11 >= nk), nE = false;
  function nx(e10, t10) {
    switch (e10) {
      case "keyup":
        return -1 !== ny.indexOf(t10.keyCode);
      case "keydown":
        return 229 !== t10.keyCode;
      case "keypress":
      case "mousedown":
      case "focusout":
        return true;
      default:
        return false;
    }
  }
  function nN(e10) {
    return "object" == typeof (e10 = e10.detail) && "data" in e10 ? e10.data : null;
  }
  var n_ = false, nC = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
  function nT(e10) {
    var t10 = e10 && e10.nodeName && e10.nodeName.toLowerCase();
    return "input" === t10 ? !!nC[e10.type] : "textarea" === t10;
  }
  function nP(e10, t10, n10, r10) {
    tR ? tA ? tA.push(r10) : tA = [r10] : tR = r10, 0 < (t10 = cl(t10, "onChange")).length && (n10 = new t5("onChange", "change", null, n10, r10), e10.push({ event: n10, listeners: t10 }));
  }
  var nz = null, nO = null;
  function nL(e10) {
    s5(e10, 0);
  }
  function nD(e10) {
    if (tv(e9(e10)))
      return e10;
  }
  function nF(e10, t10) {
    if ("change" === e10)
      return t10;
  }
  var nI = false;
  if (tV) {
    if (tV) {
      var nM = "oninput" in document;
      if (!nM) {
        var nR = document.createElement("div");
        nR.setAttribute("oninput", "return;"), nM = "function" == typeof nR.oninput;
      }
      r = nM;
    } else
      r = false;
    nI = r && (!document.documentMode || 9 < document.documentMode);
  }
  function nA() {
    nz && (nz.detachEvent("onpropertychange", nU), nO = nz = null);
  }
  function nU(e10) {
    if ("value" === e10.propertyName && nD(nO)) {
      var t10 = [];
      nP(t10, nO, e10, tM(e10)), tH(nL, t10);
    }
  }
  function n$(e10, t10, n10) {
    "focusin" === e10 ? (nA(), nz = t10, nO = n10, nz.attachEvent("onpropertychange", nU)) : "focusout" === e10 && nA();
  }
  function nH(e10) {
    if ("selectionchange" === e10 || "keyup" === e10 || "keydown" === e10)
      return nD(nO);
  }
  function nj(e10, t10) {
    if ("click" === e10)
      return nD(t10);
  }
  function nV(e10, t10) {
    if ("input" === e10 || "change" === e10)
      return nD(t10);
  }
  var nB = "function" == typeof Object.is ? Object.is : function(e10, t10) {
    return e10 === t10 && (0 !== e10 || 1 / e10 == 1 / t10) || e10 != e10 && t10 != t10;
  };
  function nW(e10, t10) {
    if (nB(e10, t10))
      return true;
    if ("object" != typeof e10 || null === e10 || "object" != typeof t10 || null === t10)
      return false;
    var n10 = Object.keys(e10), r10 = Object.keys(t10);
    if (n10.length !== r10.length)
      return false;
    for (r10 = 0; r10 < n10.length; r10++) {
      var l10 = n10[r10];
      if (!ed.call(t10, l10) || !nB(e10[l10], t10[l10]))
        return false;
    }
    return true;
  }
  function nQ(e10) {
    if (void 0 === (e10 = e10 || ("u" > typeof document ? document : void 0)))
      return null;
    try {
      return e10.activeElement || e10.body;
    } catch (t10) {
      return e10.body;
    }
  }
  function nq(e10) {
    for (; e10 && e10.firstChild; )
      e10 = e10.firstChild;
    return e10;
  }
  function nK(e10, t10) {
    var n10, r10 = nq(e10);
    for (e10 = 0; r10; ) {
      if (3 === r10.nodeType) {
        if (n10 = e10 + r10.textContent.length, e10 <= t10 && n10 >= t10)
          return { node: r10, offset: t10 - e10 };
        e10 = n10;
      }
      e: {
        for (; r10; ) {
          if (r10.nextSibling) {
            r10 = r10.nextSibling;
            break e;
          }
          r10 = r10.parentNode;
        }
        r10 = void 0;
      }
      r10 = nq(r10);
    }
  }
  function nY(e10) {
    e10 = null != e10 && null != e10.ownerDocument && null != e10.ownerDocument.defaultView ? e10.ownerDocument.defaultView : window;
    for (var t10 = nQ(e10.document); t10 instanceof e10.HTMLIFrameElement; ) {
      try {
        var n10 = "string" == typeof t10.contentWindow.location.href;
      } catch (e11) {
        n10 = false;
      }
      if (n10)
        e10 = t10.contentWindow;
      else
        break;
      t10 = nQ(e10.document);
    }
    return t10;
  }
  function nG(e10) {
    var t10 = e10 && e10.nodeName && e10.nodeName.toLowerCase();
    return t10 && ("input" === t10 && ("text" === e10.type || "search" === e10.type || "tel" === e10.type || "url" === e10.type || "password" === e10.type) || "textarea" === t10 || "true" === e10.contentEditable);
  }
  var nX = tV && "documentMode" in document && 11 >= document.documentMode, nZ = null, nJ = null, n0 = null, n1 = false;
  function n2(e10, t10, n10) {
    var r10 = n10.window === n10 ? n10.document : 9 === n10.nodeType ? n10 : n10.ownerDocument;
    n1 || null == nZ || nZ !== nQ(r10) || (r10 = "selectionStart" in (r10 = nZ) && nG(r10) ? { start: r10.selectionStart, end: r10.selectionEnd } : { anchorNode: (r10 = (r10.ownerDocument && r10.ownerDocument.defaultView || window).getSelection()).anchorNode, anchorOffset: r10.anchorOffset, focusNode: r10.focusNode, focusOffset: r10.focusOffset }, n0 && nW(n0, r10) || (n0 = r10, 0 < (r10 = cl(nJ, "onSelect")).length && (t10 = new t5("onSelect", "select", null, t10, n10), e10.push({ event: t10, listeners: r10 }), t10.target = nZ)));
  }
  function n3(e10, t10) {
    var n10 = {};
    return n10[e10.toLowerCase()] = t10.toLowerCase(), n10["Webkit" + e10] = "webkit" + t10, n10["Moz" + e10] = "moz" + t10, n10;
  }
  var n4 = { animationend: n3("Animation", "AnimationEnd"), animationiteration: n3("Animation", "AnimationIteration"), animationstart: n3("Animation", "AnimationStart"), transitionrun: n3("Transition", "TransitionRun"), transitionstart: n3("Transition", "TransitionStart"), transitioncancel: n3("Transition", "TransitionCancel"), transitionend: n3("Transition", "TransitionEnd") }, n6 = {}, n5 = {};
  function n8(e10) {
    if (n6[e10])
      return n6[e10];
    if (!n4[e10])
      return e10;
    var t10, n10 = n4[e10];
    for (t10 in n10)
      if (n10.hasOwnProperty(t10) && t10 in n5)
        return n6[e10] = n10[t10];
    return e10;
  }
  tV && (n5 = document.createElement("div").style, "AnimationEvent" in window || (delete n4.animationend.animation, delete n4.animationiteration.animation, delete n4.animationstart.animation), "TransitionEvent" in window || delete n4.transitionend.transition);
  var n9 = n8("animationend"), n7 = n8("animationiteration"), re = n8("animationstart"), rt = n8("transitionrun"), rn = n8("transitionstart"), rr = n8("transitioncancel"), rl = n8("transitionend"), ra = /* @__PURE__ */ new Map(), ro = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function ri(e10, t10) {
    ra.set(e10, t10), tl(t10, [e10]);
  }
  ro.push("scrollEnd");
  var ru = 0;
  function rs(e10, t10) {
    return null != e10.name && "auto" !== e10.name ? e10.name : null !== t10.autoName ? t10.autoName : t10.autoName = e10 = "_" + (e10 = u3.identifierPrefix) + "t_" + (ru++).toString(32) + "_";
  }
  function rc(e10) {
    if (null == e10 || "string" == typeof e10)
      return e10;
    var t10 = null, n10 = st;
    if (null !== n10)
      for (var r10 = 0; r10 < n10.length; r10++) {
        var l10 = e10[n10[r10]];
        if (null != l10) {
          if ("none" === l10)
            return "none";
          t10 = null == t10 ? l10 : t10 + " " + l10;
        }
      }
    return null == t10 ? e10.default : t10;
  }
  function rf(e10, t10) {
    return e10 = rc(e10), null == (t10 = rc(t10)) ? "auto" === e10 ? null : e10 : "auto" === t10 ? null : t10;
  }
  var rd = "function" == typeof reportError ? reportError : function(e10) {
    if ("object" == typeof window && "function" == typeof window.ErrorEvent) {
      var t10 = new window.ErrorEvent("error", { bubbles: true, cancelable: true, message: "object" == typeof e10 && null !== e10 && "string" == typeof e10.message ? String(e10.message) : String(e10), error: e10 });
      if (!window.dispatchEvent(t10))
        return;
    } else if ("object" == typeof process && "function" == typeof process.emit)
      return void process.emit("uncaughtException", e10);
    console.error(e10);
  }, rp = [], rm = 0, rh = 0;
  function rg() {
    for (var e10 = rm, t10 = rh = rm = 0; t10 < e10; ) {
      var n10 = rp[t10];
      rp[t10++] = null;
      var r10 = rp[t10];
      rp[t10++] = null;
      var l10 = rp[t10];
      rp[t10++] = null;
      var a10 = rp[t10];
      if (rp[t10++] = null, null !== r10 && null !== l10) {
        var o10 = r10.pending;
        null === o10 ? l10.next = l10 : (l10.next = o10.next, o10.next = l10), r10.pending = l10;
      }
      0 !== a10 && rk(n10, l10, a10);
    }
  }
  function rv(e10, t10, n10, r10) {
    rp[rm++] = e10, rp[rm++] = t10, rp[rm++] = n10, rp[rm++] = r10, rh |= r10, e10.lanes |= r10, null !== (e10 = e10.alternate) && (e10.lanes |= r10);
  }
  function ry(e10, t10, n10, r10) {
    return rv(e10, t10, n10, r10), rw(e10);
  }
  function rb(e10, t10) {
    return rv(e10, null, null, t10), rw(e10);
  }
  function rk(e10, t10, n10) {
    e10.lanes |= n10;
    var r10 = e10.alternate;
    null !== r10 && (r10.lanes |= n10);
    for (var l10 = false, a10 = e10.return; null !== a10; )
      a10.childLanes |= n10, null !== (r10 = a10.alternate) && (r10.childLanes |= n10), 22 === a10.tag && (null === (e10 = a10.stateNode) || 1 & e10._visibility || (l10 = true)), e10 = a10, a10 = a10.return;
    return 3 === e10.tag ? (a10 = e10.stateNode, l10 && null !== t10 && (l10 = 31 - eP(n10), null === (r10 = (e10 = a10.hiddenUpdates)[l10]) ? e10[l10] = [t10] : r10.push(t10), t10.lane = 536870912 | n10), a10) : null;
  }
  function rw(e10) {
    if (50 < sn)
      throw sn = 0, sr = null, Error(i(185));
    for (var t10 = e10.return; null !== t10; )
      t10 = (e10 = t10).return;
    return 3 === e10.tag ? e10.stateNode : null;
  }
  var rS = {};
  function rE(e10, t10, n10, r10) {
    this.tag = e10, this.key = n10, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t10, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r10, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function rx(e10, t10, n10, r10) {
    return new rE(e10, t10, n10, r10);
  }
  function rN(e10) {
    return !(!(e10 = e10.prototype) || !e10.isReactComponent);
  }
  function r_(e10, t10) {
    var n10 = e10.alternate;
    return null === n10 ? ((n10 = rx(e10.tag, t10, e10.key, e10.mode)).elementType = e10.elementType, n10.type = e10.type, n10.stateNode = e10.stateNode, n10.alternate = e10, e10.alternate = n10) : (n10.pendingProps = t10, n10.type = e10.type, n10.flags = 0, n10.subtreeFlags = 0, n10.deletions = null), n10.flags = 1206910976 & e10.flags, n10.childLanes = e10.childLanes, n10.lanes = e10.lanes, n10.child = e10.child, n10.memoizedProps = e10.memoizedProps, n10.memoizedState = e10.memoizedState, n10.updateQueue = e10.updateQueue, t10 = e10.dependencies, n10.dependencies = null === t10 ? null : { lanes: t10.lanes, firstContext: t10.firstContext }, n10.sibling = e10.sibling, n10.index = e10.index, n10.ref = e10.ref, n10.refCleanup = e10.refCleanup, n10;
  }
  function rC(e10, t10) {
    e10.flags &= 1206910978;
    var n10 = e10.alternate;
    return null === n10 ? (e10.childLanes = 0, e10.lanes = t10, e10.child = null, e10.subtreeFlags = 0, e10.memoizedProps = null, e10.memoizedState = null, e10.updateQueue = null, e10.dependencies = null, e10.stateNode = null) : (e10.childLanes = n10.childLanes, e10.lanes = n10.lanes, e10.child = n10.child, e10.subtreeFlags = 0, e10.deletions = null, e10.memoizedProps = n10.memoizedProps, e10.memoizedState = n10.memoizedState, e10.updateQueue = n10.updateQueue, e10.type = n10.type, e10.dependencies = null === (t10 = n10.dependencies) ? null : { lanes: t10.lanes, firstContext: t10.firstContext }), e10;
  }
  function rT(e10, t10, n10, r10, l10, a10) {
    var o10 = 0;
    if ("function" == typeof (r10 = e10))
      rN(r10) && (o10 = 1);
    else if ("string" == typeof r10)
      o10 = !function(e11, t11, n11) {
        if (1 === n11 || null != t11.itemProp)
          return false;
        switch (e11) {
          case "meta":
          case "title":
            return true;
          case "style":
            if ("string" != typeof t11.precedence || "string" != typeof t11.href || "" === t11.href)
              break;
            return true;
          case "link":
            if ("string" != typeof t11.rel || "string" != typeof t11.href || "" === t11.href || t11.onLoad || t11.onError)
              break;
            if ("stylesheet" === t11.rel)
              return e11 = t11.disabled, "string" == typeof t11.precedence && null == e11;
            return true;
          case "script":
            if (t11.async && "function" != typeof t11.async && "symbol" != typeof t11.async && !t11.onLoad && !t11.onError && t11.src && "string" == typeof t11.src)
              return true;
        }
        return false;
      }(e10, n10, ee.current) ? "html" === e10 || "head" === e10 || "body" === e10 ? 27 : 5 : 26;
    else
      e:
        switch (r10) {
          case R:
            return (e10 = rx(31, n10, t10, l10)).elementType = R, e10.lanes = a10, e10;
          case C:
            return rP(n10.children, l10, a10, t10);
          case T:
            o10 = 8, l10 |= 24;
            break;
          case P:
            return (e10 = rx(12, n10, t10, 2 | l10)).elementType = P, e10.lanes = a10, e10;
          case D:
            return (e10 = rx(13, n10, t10, l10)).elementType = D, e10.lanes = a10, e10;
          case F:
            return (e10 = rx(19, n10, t10, l10)).elementType = F, e10.lanes = a10, e10;
          case A:
          case $:
            return (e10 = rx(30, n10, t10, e10 = 32 | l10)).elementType = $, e10.lanes = a10, e10.stateNode = { autoName: null, paired: null, clones: null, ref: null }, e10;
          default:
            if ("object" == typeof r10 && null !== r10)
              switch (r10.$$typeof) {
                case O:
                  o10 = 10;
                  break e;
                case z:
                  o10 = 9;
                  break e;
                case L:
                  o10 = 11;
                  break e;
                case I:
                  o10 = 14;
                  break e;
                case M:
                  o10 = 16, r10 = null;
                  break e;
              }
            o10 = 29, n10 = Error(i(130, null === e10 ? "null" : typeof e10, "")), r10 = null;
        }
    return (t10 = rx(o10, n10, t10, l10)).elementType = e10, t10.type = r10, t10.lanes = a10, t10;
  }
  function rP(e10, t10, n10, r10) {
    return (e10 = rx(7, e10, r10, t10)).lanes = n10, e10;
  }
  function rz(e10, t10, n10) {
    return (e10 = rx(6, e10, null, t10)).lanes = n10, e10;
  }
  function rO(e10) {
    var t10 = rx(18, null, null, 0);
    return t10.stateNode = e10, t10;
  }
  function rL(e10, t10, n10) {
    return (t10 = rx(4, null !== e10.children ? e10.children : [], e10.key, t10)).lanes = n10, t10.stateNode = { containerInfo: e10.containerInfo, pendingChildren: null, implementation: e10.implementation }, t10;
  }
  var rD = /* @__PURE__ */ new WeakMap();
  function rF(e10, t10) {
    if ("object" == typeof e10 && null !== e10) {
      var n10 = rD.get(e10);
      return void 0 !== n10 ? n10 : (t10 = { value: e10, source: t10, stack: ef(t10) }, rD.set(e10, t10), t10);
    }
    return { value: e10, source: t10, stack: ef(t10) };
  }
  var rI = [], rM = 0, rR = null, rA = 0, rU = [], r$ = 0, rH = null, rj = 1, rV = "";
  function rB(e10, t10) {
    rI[rM++] = rA, rI[rM++] = rR, rR = e10, rA = t10;
  }
  function rW(e10, t10, n10) {
    rU[r$++] = rj, rU[r$++] = rV, rU[r$++] = rH, rH = e10;
    var r10 = rj;
    e10 = rV;
    var l10 = 32 - eP(r10) - 1;
    r10 &= ~(1 << l10), n10 += 1;
    var a10 = 32 - eP(t10) + l10;
    if (30 < a10) {
      var o10 = l10 - l10 % 5;
      a10 = (r10 & (1 << o10) - 1).toString(32), r10 >>= o10, l10 -= o10, rj = 1 << 32 - eP(t10) + l10 | n10 << l10 | r10, rV = a10 + e10;
    } else
      rj = 1 << a10 | n10 << l10 | r10, rV = e10;
  }
  function rQ(e10) {
    null !== e10.return && (rB(e10, 1), rW(e10, 1, 0));
  }
  function rq(e10) {
    for (; e10 === rR; )
      rR = rI[--rM], rI[rM] = null, rA = rI[--rM], rI[rM] = null;
    for (; e10 === rH; )
      rH = rU[--r$], rU[r$] = null, rV = rU[--r$], rU[r$] = null, rj = rU[--r$], rU[r$] = null;
  }
  function rK(e10, t10) {
    rU[r$++] = rj, rU[r$++] = rV, rU[r$++] = rH, rj = t10.id, rV = t10.overflow, rH = e10;
  }
  var rY = null, rG = null, rX = false, rZ = null, rJ = false, r0 = Error(i(519));
  function r1(e10) {
    var t10 = Error(i(418, 1 < arguments.length && void 0 !== arguments[1] && arguments[1] ? "text" : "HTML", ""));
    throw r8(rF(t10, e10)), r0;
  }
  function r2(e10) {
    var t10 = e10.stateNode, n10 = e10.type, r10 = e10.memoizedProps;
    switch (t10[eG] = e10, t10[eX] = r10, n10) {
      case "dialog":
        s8("cancel", t10), s8("close", t10);
        break;
      case "iframe":
      case "object":
      case "embed":
        s8("load", t10);
        break;
      case "video":
      case "audio":
        for (n10 = 0; n10 < s4.length; n10++)
          s8(s4[n10], t10);
        break;
      case "source":
        s8("error", t10);
        break;
      case "img":
      case "image":
      case "link":
        s8("error", t10), s8("load", t10);
        break;
      case "details":
        s8("toggle", t10);
        break;
      case "input":
        s8("invalid", t10), tw(t10, r10.value, r10.defaultValue, r10.checked, r10.defaultChecked, r10.type, r10.name, true);
        break;
      case "select":
        s8("invalid", t10);
        break;
      case "textarea":
        s8("invalid", t10), tN(t10, r10.value, r10.defaultValue, r10.children);
    }
    "string" != typeof (n10 = r10.children) && "number" != typeof n10 && "bigint" != typeof n10 || t10.textContent === "" + n10 || true === r10.suppressHydrationWarning || cc(t10.textContent, n10) ? (null != r10.popover && (s8("beforetoggle", t10), s8("toggle", t10)), null != r10.onScroll && s8("scroll", t10), null != r10.onScrollEnd && s8("scrollend", t10), null != r10.onClick && (t10.onclick = tF), t10 = true) : t10 = false, t10 || r1(e10, true);
  }
  function r3(e10) {
    for (rY = e10.return; rY; )
      switch (rY.tag) {
        case 5:
        case 31:
        case 13:
          rJ = false;
          return;
        case 27:
        case 3:
          rJ = true;
          return;
        default:
          rY = rY.return;
      }
  }
  function r4(e10) {
    if (e10 !== rY)
      return false;
    if (!rX)
      return r3(e10), rX = true, false;
    var t10, n10 = e10.tag;
    if ((t10 = 3 !== n10 && 27 !== n10) && ((t10 = 5 === n10) && (t10 = "form" === (t10 = e10.type) || "button" === t10 || cS(e10.type, e10.memoizedProps)), t10 = !t10), t10 && rG && r1(e10), r3(e10), 13 === n10) {
      if (!(e10 = null !== (e10 = e10.memoizedState) ? e10.dehydrated : null))
        throw Error(i(317));
      rG = ft(e10);
    } else if (31 === n10) {
      if (!(e10 = null !== (e10 = e10.memoizedState) ? e10.dehydrated : null))
        throw Error(i(317));
      rG = ft(e10);
    } else
      27 === n10 ? (n10 = rG, cz(e10.type) ? (e10 = fe, fe = null, rG = e10) : rG = n10) : rG = rY ? c7(e10.stateNode.nextSibling) : null;
    return true;
  }
  function r6() {
    rG = rY = null, rX = false;
  }
  function r5() {
    var e10 = rZ;
    return null !== e10 && (null === uY ? uY = e10 : uY.push.apply(uY, e10), rZ = null), e10;
  }
  function r8(e10) {
    null === rZ ? rZ = [e10] : rZ.push(e10);
  }
  var r9 = X(null), r7 = null, le = null;
  function lt(e10, t10, n10) {
    J(r9, t10._currentValue), t10._currentValue = n10;
  }
  function ln(e10) {
    e10._currentValue = r9.current, Z(r9);
  }
  function lr(e10, t10, n10) {
    for (; null !== e10; ) {
      var r10 = e10.alternate;
      if ((e10.childLanes & t10) !== t10 ? (e10.childLanes |= t10, null !== r10 && (r10.childLanes |= t10)) : null !== r10 && (r10.childLanes & t10) !== t10 && (r10.childLanes |= t10), e10 === n10)
        break;
      e10 = e10.return;
    }
  }
  function ll(e10, t10, n10, r10) {
    var l10 = e10.child;
    for (null !== l10 && (l10.return = e10); null !== l10; ) {
      var a10 = l10.dependencies;
      if (null !== a10) {
        var o10 = l10.child;
        a10 = a10.firstContext;
        e:
          for (; null !== a10; ) {
            var u10 = a10;
            a10 = l10;
            for (var s10 = 0; s10 < t10.length; s10++)
              if (u10.context === t10[s10]) {
                a10.lanes |= n10, null !== (u10 = a10.alternate) && (u10.lanes |= n10), lr(a10.return, n10, e10), r10 || (o10 = null);
                break e;
              }
            a10 = u10.next;
          }
      } else if (18 === l10.tag) {
        if (null === (o10 = l10.return))
          throw Error(i(341));
        o10.lanes |= n10, null !== (a10 = o10.alternate) && (a10.lanes |= n10), lr(o10, n10, e10), o10 = null;
      } else
        13 === l10.tag && null !== l10.memoizedState && null === l10.memoizedState.dehydrated ? (l10.lanes |= n10, null !== (o10 = l10.alternate) && (o10.lanes |= n10), lr(l10.return, n10, e10), o10 = null !== (o10 = l10.child) ? o10.sibling : null) : o10 = l10.child;
      if (null !== o10)
        o10.return = l10;
      else
        for (o10 = l10; null !== o10; ) {
          if (o10 === e10) {
            o10 = null;
            break;
          }
          if (null !== (l10 = o10.sibling)) {
            l10.return = o10.return, o10 = l10;
            break;
          }
          o10 = o10.return;
        }
      l10 = o10;
    }
  }
  function la(e10, t10, n10, r10) {
    e10 = null;
    for (var l10 = t10, a10 = false; null !== l10; ) {
      if (!a10) {
        if (0 != (524288 & l10.flags))
          a10 = true;
        else if (0 != (262144 & l10.flags))
          break;
      }
      if (10 === l10.tag) {
        var o10 = l10.alternate;
        if (null === o10)
          throw Error(i(387));
        if (null !== (o10 = o10.memoizedProps)) {
          var u10 = l10.type;
          nB(l10.pendingProps.value, o10.value) || (null !== e10 ? e10.push(u10) : e10 = [u10]);
        }
      } else if (l10 === er.current) {
        if (null === (o10 = l10.alternate))
          throw Error(i(387));
        o10.memoizedState.memoizedState !== l10.memoizedState.memoizedState && (null !== e10 ? e10.push(fM) : e10 = [fM]);
      }
      l10 = l10.return;
    }
    return null !== e10 && ll(t10, e10, n10, r10), t10.flags |= 262144, null !== e10;
  }
  function lo(e10) {
    for (e10 = e10.firstContext; null !== e10; ) {
      if (!nB(e10.context._currentValue, e10.memoizedValue))
        return true;
      e10 = e10.next;
    }
    return false;
  }
  function li(e10) {
    r7 = e10, le = null, null !== (e10 = e10.dependencies) && (e10.firstContext = null);
  }
  function lu(e10) {
    return lc(r7, e10);
  }
  function ls(e10, t10) {
    return null === r7 && li(e10), lc(e10, t10);
  }
  function lc(e10, t10) {
    var n10 = t10._currentValue;
    if (t10 = { context: t10, memoizedValue: n10, next: null }, null === le) {
      if (null === e10)
        throw Error(i(308));
      le = t10, e10.dependencies = { lanes: 0, firstContext: t10 }, e10.flags |= 524288;
    } else
      le = le.next = t10;
    return n10;
  }
  var lf = "u" > typeof AbortController ? AbortController : function() {
    var e10 = [], t10 = this.signal = { aborted: false, addEventListener: function(t11, n10) {
      e10.push(n10);
    } };
    this.abort = function() {
      t10.aborted = true, e10.forEach(function(e11) {
        return e11();
      });
    };
  }, ld = l.unstable_scheduleCallback, lp = l.unstable_NormalPriority, lm = { $$typeof: O, Consumer: null, Provider: null, _currentValue: null, _currentValue2: null, _threadCount: 0 };
  function lh() {
    return { controller: new lf(), data: /* @__PURE__ */ new Map(), refCount: 0 };
  }
  function lg(e10) {
    e10.refCount--, 0 === e10.refCount && ld(lp, function() {
      e10.controller.abort();
    });
  }
  function lv(e10, t10) {
    if (0 != (4194048 & e10.pendingLanes)) {
      var n10 = e10.transitionTypes;
      for (null === n10 && (n10 = e10.transitionTypes = []), e10 = 0; e10 < t10.length; e10++) {
        var r10 = t10[e10];
        -1 === n10.indexOf(r10) && n10.push(r10);
      }
    }
  }
  var ly = null, lb = null, lk = 0, lw = 0, lS = null;
  function lE() {
    if (0 == --lk && (ly = null, null !== lb)) {
      null !== lS && (lS.status = "fulfilled");
      var e10 = lb;
      lb = null, lw = 0, lS = null;
      for (var t10 = 0; t10 < e10.length; t10++)
        (0, e10[t10])();
    }
  }
  var lx = Q.S;
  Q.S = function(e10, t10) {
    if (uZ = ev(), "object" == typeof t10 && null !== t10 && "function" == typeof t10.then && function(e11) {
      if (null === lb) {
        var t11 = lb = [];
        lk = 0, lw = s0(), lS = { status: "pending", value: void 0, then: function(e12) {
          t11.push(e12);
        } };
      }
      lk++, e11.then(lE, lE);
    }(t10), null !== ly)
      for (var n10 = sH; null !== n10; )
        lv(n10, ly), n10 = n10.next;
    if (null !== (n10 = e10.types)) {
      for (var r10 = sH; null !== r10; )
        lv(r10, n10), r10 = r10.next;
      if (0 !== lw) {
        null === (r10 = ly) && (r10 = ly = []);
        for (var l10 = 0; l10 < n10.length; l10++) {
          var a10 = n10[l10];
          -1 === r10.indexOf(a10) && r10.push(a10);
        }
      }
    }
    null !== lx && lx(e10, t10);
  };
  var lN = X(null);
  function l_() {
    var e10 = lN.current;
    return null !== e10 ? e10 : uD.pooledCache;
  }
  function lC(e10, t10) {
    null === t10 ? J(lN, lN.current) : J(lN, t10.pool);
  }
  function lT() {
    var e10 = l_();
    return null === e10 ? null : { parent: lm._currentValue, pool: e10 };
  }
  var lP = Error(i(460)), lz = Error(i(474)), lO = Error(i(542)), lL = { then: function() {
  } };
  function lD(e10) {
    return "fulfilled" === (e10 = e10.status) || "rejected" === e10;
  }
  function lF(e10, t10, n10) {
    switch (void 0 === (n10 = e10[n10]) ? e10.push(t10) : n10 !== t10 && (t10.then(tF, tF), t10 = n10), t10.status) {
      case "fulfilled":
        return t10.value;
      case "rejected":
        if (lA(e10 = t10.reason), void 0 === e10 && !("reason" in t10))
          throw Error(i(600));
        throw e10;
      default:
        if ("string" == typeof t10.status)
          t10.then(tF, tF);
        else {
          if (null !== (e10 = uD) && 100 < e10.shellSuspendCounter)
            throw Error(i(482));
          (e10 = t10).status = "pending", e10.then(function(e11) {
            if ("pending" === t10.status) {
              var n11 = t10;
              n11.status = "fulfilled", n11.value = e11;
            }
          }, function(e11) {
            if ("pending" === t10.status) {
              var n11 = t10;
              n11.status = "rejected", n11.reason = e11;
            }
          });
        }
        switch (t10.status) {
          case "fulfilled":
            return t10.value;
          case "rejected":
            throw lA(e10 = t10.reason), e10;
        }
        throw lM = t10, lP;
    }
  }
  function lI(e10) {
    try {
      return (0, e10._init)(e10._payload);
    } catch (e11) {
      if (null !== e11 && "object" == typeof e11 && "function" == typeof e11.then)
        throw lM = e11, lP;
      throw e11;
    }
  }
  var lM = null;
  function lR() {
    if (null === lM)
      throw Error(i(459));
    var e10 = lM;
    return lM = null, e10;
  }
  function lA(e10) {
    if (e10 === lP || e10 === lO)
      throw Error(i(483));
  }
  var lU = null, l$ = 0;
  function lH(e10) {
    var t10 = l$;
    return l$ += 1, null === lU && (lU = []), lF(lU, e10, t10);
  }
  function lj(e10, t10) {
    e10.ref = void 0 !== (t10 = t10.props.ref) ? t10 : null;
  }
  function lV(e10, t10) {
    if (t10.$$typeof === x)
      throw Error(i(525));
    throw Error(i(31, "[object Object]" === (e10 = Object.prototype.toString.call(t10)) ? "object with keys {" + Object.keys(t10).join(", ") + "}" : e10));
  }
  function lB(e10) {
    function t10(t11, n11) {
      if (e10) {
        var r11 = t11.deletions;
        null === r11 ? (t11.deletions = [n11], t11.flags |= 16) : r11.push(n11);
      }
    }
    function n10(n11, r11) {
      if (!e10)
        return null;
      for (; null !== r11; )
        t10(n11, r11), r11 = r11.sibling;
      return null;
    }
    function r10(e11) {
      for (var t11 = /* @__PURE__ */ new Map(); null !== e11; )
        null === e11.key ? t11.set(e11.index, e11) : t11.set(e11.key, e11), e11 = e11.sibling;
      return t11;
    }
    function l10(e11, t11) {
      return (e11 = r_(e11, t11)).index = 0, e11.sibling = null, e11;
    }
    function a10(t11, n11, r11) {
      return (t11.index = r11, e10) ? null !== (r11 = t11.alternate) ? (r11 = r11.index) < n11 ? (t11.flags |= 2, n11) : r11 : (t11.flags |= 134217730, n11) : (t11.flags |= 1048576, n11);
    }
    function o10(t11) {
      return e10 && null === t11.alternate && (t11.flags |= 134217730), t11;
    }
    function u10(e11, t11, n11, r11) {
      return null === t11 || 6 !== t11.tag ? (t11 = rz(n11, e11.mode, r11)).return = e11 : (t11 = l10(t11, n11)).return = e11, t11;
    }
    function s10(e11, t11, n11, r11) {
      var a11 = n11.type;
      return a11 === C ? (lj(e11 = f10(e11, t11, n11.props.children, r11, n11.key), n11), e11) : (null !== t11 && (t11.elementType === a11 || "object" == typeof a11 && null !== a11 && a11.$$typeof === M && lI(a11) === t11.type) ? lj(t11 = l10(t11, n11.props), n11) : lj(t11 = rT(n11.type, n11.key, n11.props, null, e11.mode, r11), n11), t11.return = e11, t11);
    }
    function c10(e11, t11, n11, r11) {
      return null === t11 || 4 !== t11.tag || t11.stateNode.containerInfo !== n11.containerInfo || t11.stateNode.implementation !== n11.implementation ? (t11 = rL(n11, e11.mode, r11)).return = e11 : (t11 = l10(t11, n11.children || [])).return = e11, t11;
    }
    function f10(e11, t11, n11, r11, a11) {
      return null === t11 || 7 !== t11.tag ? (t11 = rP(n11, e11.mode, r11, a11)).return = e11 : (t11 = l10(t11, n11)).return = e11, t11;
    }
    function d2(e11, t11, n11) {
      if ("string" == typeof t11 && "" !== t11 || "number" == typeof t11 || "bigint" == typeof t11)
        return (t11 = rz("" + t11, e11.mode, n11)).return = e11, t11;
      if ("object" == typeof t11 && null !== t11) {
        switch (t11.$$typeof) {
          case N:
            return lj(n11 = rT(t11.type, t11.key, t11.props, null, e11.mode, n11), t11), n11.return = e11, n11;
          case _:
            return (t11 = rL(t11, e11.mode, n11)).return = e11, t11;
          case M:
            return d2(e11, t11 = lI(t11), n11);
        }
        if (W(t11) || V(t11))
          return (t11 = rP(t11, e11.mode, n11, null)).return = e11, t11;
        if ("function" == typeof t11.then)
          return d2(e11, lH(t11), n11);
        if (t11.$$typeof === O)
          return d2(e11, ls(e11, t11), n11);
        lV(e11, t11);
      }
      return null;
    }
    function p2(e11, t11, n11, r11) {
      var l11 = null !== t11 ? t11.key : null;
      if ("string" == typeof n11 && "" !== n11 || "number" == typeof n11 || "bigint" == typeof n11)
        return null !== l11 ? null : u10(e11, t11, "" + n11, r11);
      if ("object" == typeof n11 && null !== n11) {
        switch (n11.$$typeof) {
          case N:
            return n11.key === l11 ? s10(e11, t11, n11, r11) : null;
          case _:
            return n11.key === l11 ? c10(e11, t11, n11, r11) : null;
          case M:
            return p2(e11, t11, n11 = lI(n11), r11);
        }
        if (W(n11) || V(n11))
          return null !== l11 ? null : f10(e11, t11, n11, r11, null);
        if ("function" == typeof n11.then)
          return p2(e11, t11, lH(n11), r11);
        if (n11.$$typeof === O)
          return p2(e11, t11, ls(e11, n11), r11);
        lV(e11, n11);
      }
      return null;
    }
    function m2(e11, t11, n11, r11, l11) {
      if ("string" == typeof r11 && "" !== r11 || "number" == typeof r11 || "bigint" == typeof r11)
        return u10(t11, e11 = e11.get(n11) || null, "" + r11, l11);
      if ("object" == typeof r11 && null !== r11) {
        switch (r11.$$typeof) {
          case N:
            return s10(t11, e11 = e11.get(null === r11.key ? n11 : r11.key) || null, r11, l11);
          case _:
            return c10(t11, e11 = e11.get(null === r11.key ? n11 : r11.key) || null, r11, l11);
          case M:
            return m2(e11, t11, n11, r11 = lI(r11), l11);
        }
        if (W(r11) || V(r11))
          return f10(t11, e11 = e11.get(n11) || null, r11, l11, null);
        if ("function" == typeof r11.then)
          return m2(e11, t11, n11, lH(r11), l11);
        if (r11.$$typeof === O)
          return m2(e11, t11, n11, ls(t11, r11), l11);
        lV(t11, r11);
      }
      return null;
    }
    return function(u11, s11, c11, f11) {
      try {
        l$ = 0;
        var h2 = function u12(s12, c12, f12, h3) {
          if ("object" == typeof f12 && null !== f12 && f12.type === C && null === f12.key && void 0 === f12.props.ref && (f12 = f12.props.children), "object" == typeof f12 && null !== f12) {
            switch (f12.$$typeof) {
              case N:
                e: {
                  for (var g3 = f12.key; null !== c12; ) {
                    if (c12.key === g3) {
                      if ((g3 = f12.type) === C) {
                        if (7 === c12.tag) {
                          n10(s12, c12.sibling), lj(h3 = l10(c12, f12.props.children), f12), h3.return = s12, s12 = h3;
                          break e;
                        }
                      } else if (c12.elementType === g3 || "object" == typeof g3 && null !== g3 && g3.$$typeof === M && lI(g3) === c12.type) {
                        n10(s12, c12.sibling), lj(h3 = l10(c12, f12.props), f12), h3.return = s12, s12 = h3;
                        break e;
                      }
                      n10(s12, c12);
                      break;
                    }
                    t10(s12, c12), c12 = c12.sibling;
                  }
                  f12.type === C ? lj(h3 = rP(f12.props.children, s12.mode, h3, f12.key), f12) : lj(h3 = rT(f12.type, f12.key, f12.props, null, s12.mode, h3), f12), h3.return = s12, s12 = h3;
                }
                return o10(s12);
              case _:
                e: {
                  for (g3 = f12.key; null !== c12; ) {
                    if (c12.key === g3)
                      if (4 === c12.tag && c12.stateNode.containerInfo === f12.containerInfo && c12.stateNode.implementation === f12.implementation) {
                        n10(s12, c12.sibling), (h3 = l10(c12, f12.children || [])).return = s12, s12 = h3;
                        break e;
                      } else {
                        n10(s12, c12);
                        break;
                      }
                    t10(s12, c12), c12 = c12.sibling;
                  }
                  (h3 = rL(f12, s12.mode, h3)).return = s12, s12 = h3;
                }
                return o10(s12);
              case M:
                return u12(s12, c12, f12 = lI(f12), h3);
            }
            if (W(f12))
              return function(l11, o11, i10, u13) {
                for (var s13 = null, c13 = null, f13 = o11, h4 = o11 = 0, g4 = null; null !== f13 && h4 < i10.length; h4++) {
                  f13.index > h4 ? (g4 = f13, f13 = null) : g4 = f13.sibling;
                  var v2 = p2(l11, f13, i10[h4], u13);
                  if (null === v2) {
                    null === f13 && (f13 = g4);
                    break;
                  }
                  e10 && f13 && null === v2.alternate && t10(l11, f13), o11 = a10(v2, o11, h4), null === c13 ? s13 = v2 : c13.sibling = v2, c13 = v2, f13 = g4;
                }
                if (h4 === i10.length)
                  return n10(l11, f13), rX && rB(l11, h4), s13;
                if (null === f13) {
                  for (; h4 < i10.length; h4++)
                    null !== (f13 = d2(l11, i10[h4], u13)) && (o11 = a10(f13, o11, h4), null === c13 ? s13 = f13 : c13.sibling = f13, c13 = f13);
                  return rX && rB(l11, h4), s13;
                }
                for (f13 = r10(f13); h4 < i10.length; h4++)
                  null !== (g4 = m2(f13, l11, h4, i10[h4], u13)) && (e10 && null !== (v2 = g4.alternate) && f13.delete(null === v2.key ? h4 : v2.key), o11 = a10(g4, o11, h4), null === c13 ? s13 = g4 : c13.sibling = g4, c13 = g4);
                return e10 && f13.forEach(function(e11) {
                  return t10(l11, e11);
                }), rX && rB(l11, h4), s13;
              }(s12, c12, f12, h3);
            if (V(f12)) {
              if ("function" != typeof (g3 = V(f12)))
                throw Error(i(150));
              return function(l11, o11, u13, s13) {
                if (null == u13)
                  throw Error(i(151));
                for (var c13 = null, f13 = null, h4 = o11, g4 = o11 = 0, v2 = null, y2 = u13.next(); null !== h4 && !y2.done; g4++, y2 = u13.next()) {
                  h4.index > g4 ? (v2 = h4, h4 = null) : v2 = h4.sibling;
                  var b2 = p2(l11, h4, y2.value, s13);
                  if (null === b2) {
                    null === h4 && (h4 = v2);
                    break;
                  }
                  e10 && h4 && null === b2.alternate && t10(l11, h4), o11 = a10(b2, o11, g4), null === f13 ? c13 = b2 : f13.sibling = b2, f13 = b2, h4 = v2;
                }
                if (y2.done)
                  return n10(l11, h4), rX && rB(l11, g4), c13;
                if (null === h4) {
                  for (; !y2.done; g4++, y2 = u13.next())
                    null !== (y2 = d2(l11, y2.value, s13)) && (o11 = a10(y2, o11, g4), null === f13 ? c13 = y2 : f13.sibling = y2, f13 = y2);
                  return rX && rB(l11, g4), c13;
                }
                for (h4 = r10(h4); !y2.done; g4++, y2 = u13.next())
                  null !== (y2 = m2(h4, l11, g4, y2.value, s13)) && (e10 && null !== (v2 = y2.alternate) && h4.delete(null === v2.key ? g4 : v2.key), o11 = a10(y2, o11, g4), null === f13 ? c13 = y2 : f13.sibling = y2, f13 = y2);
                return e10 && h4.forEach(function(e11) {
                  return t10(l11, e11);
                }), rX && rB(l11, g4), c13;
              }(s12, c12, f12 = g3.call(f12), h3);
            }
            if ("function" == typeof f12.then)
              return u12(s12, c12, lH(f12), h3);
            if (f12.$$typeof === O)
              return u12(s12, c12, ls(s12, f12), h3);
            lV(s12, f12);
          }
          return "string" == typeof f12 && "" !== f12 || "number" == typeof f12 || "bigint" == typeof f12 ? (f12 = "" + f12, null !== c12 && 6 === c12.tag ? (n10(s12, c12.sibling), (h3 = l10(c12, f12)).return = s12) : (n10(s12, c12), (h3 = rz(f12, s12.mode, h3)).return = s12), o10(s12 = h3)) : n10(s12, c12);
        }(u11, s11, c11, f11);
        return lU = null, h2;
      } catch (e11) {
        if (e11 === lP || e11 === lO)
          throw e11;
        var g2 = rx(29, e11, null, u11.mode);
        return g2.lanes = f11, g2.return = u11, g2;
      } finally {
      }
    };
  }
  var lW = lB(true), lQ = lB(false), lq = false;
  function lK(e10) {
    e10.updateQueue = { baseState: e10.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, lanes: 0, hiddenCallbacks: null }, callbacks: null };
  }
  function lY(e10, t10) {
    e10 = e10.updateQueue, t10.updateQueue === e10 && (t10.updateQueue = { baseState: e10.baseState, firstBaseUpdate: e10.firstBaseUpdate, lastBaseUpdate: e10.lastBaseUpdate, shared: e10.shared, callbacks: null });
  }
  function lG(e10) {
    return { lane: e10, tag: 0, payload: null, callback: null, next: null };
  }
  function lX(e10, t10, n10) {
    var r10 = e10.updateQueue;
    if (null === r10)
      return null;
    if (r10 = r10.shared, 0 != (2 & uL)) {
      var l10 = r10.pending;
      return null === l10 ? t10.next = t10 : (t10.next = l10.next, l10.next = t10), r10.pending = t10, t10 = rw(e10), rk(e10, null, n10), t10;
    }
    return rv(e10, r10, t10, n10), rw(e10);
  }
  function lZ(e10, t10, n10) {
    if (null !== (t10 = t10.updateQueue) && (t10 = t10.shared, 0 != (4194048 & n10))) {
      var r10 = t10.lanes;
      r10 &= e10.pendingLanes, n10 |= r10, t10.lanes = n10, eV(e10, n10);
    }
  }
  function lJ(e10, t10) {
    var n10 = e10.updateQueue, r10 = e10.alternate;
    if (null !== r10 && n10 === (r10 = r10.updateQueue)) {
      var l10 = null, a10 = null;
      if (null !== (n10 = n10.firstBaseUpdate)) {
        do {
          var o10 = { lane: n10.lane, tag: n10.tag, payload: n10.payload, callback: null, next: null };
          null === a10 ? l10 = a10 = o10 : a10 = a10.next = o10, n10 = n10.next;
        } while (null !== n10);
        null === a10 ? l10 = a10 = t10 : a10 = a10.next = t10;
      } else
        l10 = a10 = t10;
      n10 = { baseState: r10.baseState, firstBaseUpdate: l10, lastBaseUpdate: a10, shared: r10.shared, callbacks: r10.callbacks }, e10.updateQueue = n10;
      return;
    }
    null === (e10 = n10.lastBaseUpdate) ? n10.firstBaseUpdate = t10 : e10.next = t10, n10.lastBaseUpdate = t10;
  }
  var l0 = false;
  function l1() {
    if (l0) {
      var e10 = lS;
      if (null !== e10)
        throw e10;
    }
  }
  function l2(e10, t10, n10, r10) {
    l0 = false;
    var l10 = e10.updateQueue;
    lq = false;
    var a10 = l10.firstBaseUpdate, o10 = l10.lastBaseUpdate, i10 = l10.shared.pending;
    if (null !== i10) {
      l10.shared.pending = null;
      var u10 = i10, s10 = u10.next;
      u10.next = null, null === o10 ? a10 = s10 : o10.next = s10, o10 = u10;
      var c10 = e10.alternate;
      null !== c10 && (i10 = (c10 = c10.updateQueue).lastBaseUpdate) !== o10 && (null === i10 ? c10.firstBaseUpdate = s10 : i10.next = s10, c10.lastBaseUpdate = u10);
    }
    if (null !== a10) {
      var f10 = l10.baseState;
      for (o10 = 0, c10 = s10 = u10 = null, i10 = a10; ; ) {
        var d2 = -536870913 & i10.lane, p2 = d2 !== i10.lane;
        if (p2 ? (uI & d2) === d2 : (r10 & d2) === d2) {
          0 !== d2 && d2 === lw && (l0 = true), null !== c10 && (c10 = c10.next = { lane: 0, tag: i10.tag, payload: i10.payload, callback: null, next: null });
          e: {
            var m2 = e10, h2 = i10;
            switch (d2 = t10, h2.tag) {
              case 1:
                if ("function" == typeof (m2 = h2.payload)) {
                  f10 = m2.call(n10, f10, d2);
                  break e;
                }
                f10 = m2;
                break e;
              case 3:
                m2.flags = -65537 & m2.flags | 128;
              case 0:
                if (null == (d2 = "function" == typeof (m2 = h2.payload) ? m2.call(n10, f10, d2) : m2))
                  break e;
                f10 = E({}, f10, d2);
                break e;
              case 2:
                lq = true;
            }
          }
          null !== (d2 = i10.callback) && (e10.flags |= 64, p2 && (e10.flags |= 8192), null === (p2 = l10.callbacks) ? l10.callbacks = [d2] : p2.push(d2));
        } else
          p2 = { lane: d2, tag: i10.tag, payload: i10.payload, callback: i10.callback, next: null }, null === c10 ? (s10 = c10 = p2, u10 = f10) : c10 = c10.next = p2, o10 |= d2;
        if (null === (i10 = i10.next))
          if (null === (i10 = l10.shared.pending))
            break;
          else
            i10 = (p2 = i10).next, p2.next = null, l10.lastBaseUpdate = p2, l10.shared.pending = null;
      }
      null === c10 && (u10 = f10), l10.baseState = u10, l10.firstBaseUpdate = s10, l10.lastBaseUpdate = c10, null === a10 && (l10.shared.lanes = 0), uV |= o10, e10.lanes = o10, e10.memoizedState = f10;
    }
  }
  function l3(e10, t10) {
    if ("function" != typeof e10)
      throw Error(i(191, e10));
    e10.call(t10);
  }
  function l4(e10, t10) {
    var n10 = e10.callbacks;
    if (null !== n10)
      for (e10.callbacks = null, e10 = 0; e10 < n10.length; e10++)
        l3(n10[e10], t10);
  }
  var l6 = X(null), l5 = X(0);
  function l8(e10, t10) {
    J(l5, e10 = uH), J(l6, t10), uH = e10 | t10.baseLanes;
  }
  function l9() {
    J(l5, uH), J(l6, l6.current);
  }
  function l7() {
    uH = l5.current, Z(l6), Z(l5);
  }
  var ae = X(null), at = null;
  function an(e10) {
    var t10 = e10.alternate;
    J(ai, 1 & ai.current), J(ae, e10), null === at && (null === t10 || null !== l6.current ? at = e10 : null !== t10.memoizedState && (at = e10));
  }
  function ar(e10) {
    J(ai, ai.current), J(ae, e10), null === at && (at = e10);
  }
  function al(e10) {
    22 === e10.tag ? (J(ai, ai.current), J(ae, e10), null === at && (at = e10)) : aa();
  }
  function aa() {
    J(ai, ai.current), J(ae, ae.current);
  }
  function ao(e10) {
    Z(ae), at === e10 && (at = null), Z(ai);
  }
  var ai = X(0);
  function au(e10, t10) {
    J(ae, ae.current), J(ai, t10);
  }
  function as(e10) {
    Z(ai), Z(ae), at === e10 && (at = null);
  }
  function ac(e10) {
    for (var t10 = e10; null !== t10; ) {
      if (13 === t10.tag) {
        var n10 = t10.memoizedState;
        if (null !== n10 && (null === (n10 = n10.dehydrated) || c8(n10) || c9(n10)))
          return t10;
      } else if (19 === t10.tag && "independent" !== t10.memoizedProps.revealOrder) {
        if (0 != (128 & t10.flags))
          return t10;
      } else if (null !== t10.child) {
        t10.child.return = t10, t10 = t10.child;
        continue;
      }
      if (t10 === e10)
        break;
      for (; null === t10.sibling; ) {
        if (null === t10.return || t10.return === e10)
          return null;
        t10 = t10.return;
      }
      t10.sibling.return = t10.return, t10 = t10.sibling;
    }
    return null;
  }
  var af = 0, ad = null, ap = null, am = null, ah = false, ag = false, av = false, ay = 0, ab = 0, ak = null, aw = 0;
  function aS() {
    throw Error(i(321));
  }
  function aE(e10, t10) {
    if (null === t10)
      return false;
    for (var n10 = 0; n10 < t10.length && n10 < e10.length; n10++)
      if (!nB(e10[n10], t10[n10]))
        return false;
    return true;
  }
  function ax(e10, t10, n10, r10, l10, a10) {
    return af = a10, ad = t10, t10.memoizedState = null, t10.updateQueue = null, t10.lanes = 0, Q.H = null === e10 || null === e10.memoizedState ? oz : oO, av = false, a10 = n10(r10, l10), av = false, ag && (a10 = a_(t10, n10, r10, l10)), aN(e10), a10;
  }
  function aN(e10) {
    Q.H = oP;
    var t10 = null !== ap && null !== ap.next;
    if (af = 0, am = ap = ad = null, ah = false, ab = 0, ak = null, t10)
      throw Error(i(300));
    null === e10 || oq || null !== (e10 = e10.dependencies) && lo(e10) && (oq = true);
  }
  function a_(e10, t10, n10, r10) {
    ad = e10;
    var l10 = 0;
    do {
      if (ag && (ak = null), ab = 0, ag = false, 25 <= l10)
        throw Error(i(301));
      if (l10 += 1, am = ap = null, null != e10.updateQueue) {
        var a10 = e10.updateQueue;
        a10.lastEffect = null, a10.events = null, a10.stores = null, null != a10.memoCache && (a10.memoCache.index = 0);
      }
      Q.H = oL, a10 = t10(n10, r10);
    } while (ag);
    return a10;
  }
  function aC() {
    var e10 = Q.H, t10 = e10.useState()[0];
    return t10 = "function" == typeof t10.then ? aF(t10) : t10, e10 = e10.useState()[0], (null !== ap ? ap.memoizedState : null) !== e10 && (ad.flags |= 1024), t10;
  }
  function aT() {
    var e10 = 0 !== ay;
    return ay = 0, e10;
  }
  function aP(e10, t10, n10) {
    t10.updateQueue = e10.updateQueue, t10.flags &= -2053, e10.lanes &= ~n10;
  }
  function az(e10) {
    if (ah) {
      for (e10 = e10.memoizedState; null !== e10; ) {
        var t10 = e10.queue;
        null !== t10 && (t10.pending = null), e10 = e10.next;
      }
      ah = false;
    }
    af = 0, am = ap = ad = null, ag = false, ab = ay = 0, ak = null;
  }
  function aO() {
    var e10 = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return null === am ? ad.memoizedState = am = e10 : am = am.next = e10, am;
  }
  function aL() {
    if (null === ap) {
      var e10 = ad.alternate;
      e10 = null !== e10 ? e10.memoizedState : null;
    } else
      e10 = ap.next;
    var t10 = null === am ? ad.memoizedState : am.next;
    if (null !== t10)
      am = t10, ap = e10;
    else {
      if (null === e10) {
        if (null === ad.alternate)
          throw Error(i(467));
        throw Error(i(310));
      }
      e10 = { memoizedState: (ap = e10).memoizedState, baseState: ap.baseState, baseQueue: ap.baseQueue, queue: ap.queue, next: null }, null === am ? ad.memoizedState = am = e10 : am = am.next = e10;
    }
    return am;
  }
  function aD() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function aF(e10) {
    var t10 = ab;
    return ab += 1, null === ak && (ak = []), e10 = lF(ak, e10, t10), t10 = ad, null === (null === am ? t10.memoizedState : am.next) && (Q.H = null === (t10 = t10.alternate) || null === t10.memoizedState ? oz : oO), e10;
  }
  function aI(e10) {
    if (null !== e10 && "object" == typeof e10) {
      if ("function" == typeof e10.then)
        return aF(e10);
      if (e10.$$typeof === H)
        return;
      if (e10.$$typeof === O)
        return lu(e10);
    }
    throw Error(i(438, String(e10)));
  }
  function aM(e10) {
    var t10 = null, n10 = ad.updateQueue;
    if (null !== n10 && (t10 = n10.memoCache), null == t10) {
      var r10 = ad.alternate;
      null !== r10 && null !== (r10 = r10.updateQueue) && null != (r10 = r10.memoCache) && (t10 = { data: r10.data.map(function(e11) {
        return e11.slice();
      }), index: 0 });
    }
    if (null == t10 && (t10 = { data: [], index: 0 }), null === n10 && (n10 = aD(), ad.updateQueue = n10), n10.memoCache = t10, void 0 === (n10 = t10.data[t10.index]))
      for (n10 = t10.data[t10.index] = Array(e10), r10 = 0; r10 < e10; r10++)
        n10[r10] = U;
    return t10.index++, n10;
  }
  function aR(e10, t10) {
    return "function" == typeof t10 ? t10(e10) : t10;
  }
  function aA(e10) {
    return aU(aL(), ap, e10);
  }
  function aU(e10, t10, n10) {
    var r10 = e10.queue;
    if (null === r10)
      throw Error(i(311));
    r10.lastRenderedReducer = n10;
    var l10 = e10.baseQueue, a10 = r10.pending;
    if (null !== a10) {
      if (null !== l10) {
        var o10 = l10.next;
        l10.next = a10.next, a10.next = o10;
      }
      t10.baseQueue = l10 = a10, r10.pending = null;
    }
    if (a10 = e10.baseState, null === l10)
      e10.memoizedState = a10;
    else {
      t10 = l10.next;
      var u10 = o10 = null, s10 = null, c10 = t10, f10 = false;
      do {
        var d2 = -536870913 & c10.lane;
        if (d2 !== c10.lane ? (uI & d2) === d2 : (af & d2) === d2) {
          var p2 = c10.revertLane;
          if (0 === p2)
            null !== s10 && (s10 = s10.next = { lane: 0, revertLane: 0, gesture: null, action: c10.action, hasEagerState: c10.hasEagerState, eagerState: c10.eagerState, next: null }), d2 === lw && (f10 = true);
          else if ((af & p2) === p2) {
            c10 = c10.next, p2 === lw && (f10 = true);
            continue;
          } else
            d2 = { lane: 0, revertLane: c10.revertLane, gesture: null, action: c10.action, hasEagerState: c10.hasEagerState, eagerState: c10.eagerState, next: null }, null === s10 ? (u10 = s10 = d2, o10 = a10) : s10 = s10.next = d2, ad.lanes |= p2, uV |= p2;
          d2 = c10.action, av && n10(a10, d2), a10 = c10.hasEagerState ? c10.eagerState : n10(a10, d2);
        } else
          p2 = { lane: d2, revertLane: c10.revertLane, gesture: c10.gesture, action: c10.action, hasEagerState: c10.hasEagerState, eagerState: c10.eagerState, next: null }, null === s10 ? (u10 = s10 = p2, o10 = a10) : s10 = s10.next = p2, ad.lanes |= d2, uV |= d2;
        c10 = c10.next;
      } while (null !== c10 && c10 !== t10);
      if (null === s10 ? o10 = a10 : s10.next = u10, !nB(a10, e10.memoizedState) && (oq = true, f10 && null !== (n10 = lS)))
        throw n10;
      e10.memoizedState = a10, e10.baseState = o10, e10.baseQueue = s10, r10.lastRenderedState = a10;
    }
    return null === l10 && (r10.lanes = 0), [e10.memoizedState, r10.dispatch];
  }
  function a$(e10) {
    var t10 = aL(), n10 = t10.queue;
    if (null === n10)
      throw Error(i(311));
    n10.lastRenderedReducer = e10;
    var r10 = n10.dispatch, l10 = n10.pending, a10 = t10.memoizedState;
    if (null !== l10) {
      n10.pending = null;
      var o10 = l10 = l10.next;
      do
        a10 = e10(a10, o10.action), o10 = o10.next;
      while (o10 !== l10);
      nB(a10, t10.memoizedState) || (oq = true), t10.memoizedState = a10, null === t10.baseQueue && (t10.baseState = a10), n10.lastRenderedState = a10;
    }
    return [a10, r10];
  }
  function aH(e10, t10, n10) {
    var r10 = ad, l10 = aL(), a10 = rX;
    if (a10) {
      if (void 0 === n10)
        throw Error(i(407));
      n10 = n10();
    } else
      n10 = t10();
    var o10 = !nB((ap || l10).memoizedState, n10);
    if (o10 && (l10.memoizedState = n10, oq = true), l10 = l10.queue, on(aB.bind(null, r10, l10, e10), [e10]), a8((e10 = l10.getSnapshot !== t10 || o10 || null !== am && 0 != (1 & am.memoizedState.tag)) ? 9 : 8, { destroy: void 0 }, aV.bind(null, r10, l10, n10, t10), null), e10) {
      if (r10.flags |= 2048, null === uD)
        throw Error(i(349));
      a10 || 0 != (127 & af) || aj(r10, t10, n10);
    }
    return n10;
  }
  function aj(e10, t10, n10) {
    e10.flags |= 16384, e10 = { getSnapshot: t10, value: n10 }, null === (t10 = ad.updateQueue) ? (t10 = aD(), ad.updateQueue = t10, t10.stores = [e10]) : null === (n10 = t10.stores) ? t10.stores = [e10] : n10.push(e10);
  }
  function aV(e10, t10, n10, r10) {
    t10.value = n10, t10.getSnapshot = r10, aW(t10) && aQ(e10);
  }
  function aB(e10, t10, n10) {
    return n10(function() {
      aW(t10) && aQ(e10);
    });
  }
  function aW(e10) {
    var t10 = e10.getSnapshot;
    e10 = e10.value;
    try {
      var n10 = t10();
      return !nB(e10, n10);
    } catch (e11) {
      return true;
    }
  }
  function aQ(e10) {
    var t10 = rb(e10, 2);
    null !== t10 && si(t10, e10, 2);
  }
  function aq(e10) {
    var t10 = aO();
    if ("function" == typeof e10) {
      var n10 = e10;
      if (e10 = n10(), av) {
        eT(true);
        try {
          n10();
        } finally {
          eT(false);
        }
      }
    }
    return t10.memoizedState = t10.baseState = e10, t10.queue = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: aR, lastRenderedState: e10 }, t10;
  }
  function aK(e10, t10, n10, r10) {
    return e10.baseState = n10, aU(e10, ap, "function" == typeof r10 ? r10 : aR);
  }
  function aY(e10, t10, n10, r10, l10) {
    if (o_(e10))
      throw Error(i(485));
    if (null !== (e10 = t10.action)) {
      var a10 = { payload: l10, action: e10, next: null, isTransition: true, status: "pending", value: null, reason: null, listeners: [], then: function(e11) {
        a10.listeners.push(e11);
      } };
      null !== Q.T ? n10(true) : a10.isTransition = false, r10(a10), null === (n10 = t10.pending) ? (a10.next = t10.pending = a10, aG(t10, a10)) : (a10.next = n10.next, t10.pending = n10.next = a10);
    }
  }
  function aG(e10, t10) {
    var n10 = t10.action, r10 = t10.payload, l10 = e10.state;
    if (t10.isTransition) {
      var a10 = Q.T, o10 = {};
      o10.types = null !== a10 ? a10.types : null, Q.T = o10;
      try {
        var i10 = n10(l10, r10), u10 = Q.S;
        null !== u10 && u10(o10, i10), aX(e10, t10, i10);
      } catch (n11) {
        aJ(e10, t10, n11);
      } finally {
        null !== a10 && null !== o10.types && (a10.types = o10.types), Q.T = a10;
      }
    } else
      try {
        a10 = n10(l10, r10), aX(e10, t10, a10);
      } catch (n11) {
        aJ(e10, t10, n11);
      }
  }
  function aX(e10, t10, n10) {
    null !== n10 && "object" == typeof n10 && "function" == typeof n10.then ? n10.then(function(n11) {
      aZ(e10, t10, n11);
    }, function(n11) {
      return aJ(e10, t10, n11);
    }) : aZ(e10, t10, n10);
  }
  function aZ(e10, t10, n10) {
    t10.status = "fulfilled", t10.value = n10, a0(t10), e10.state = n10, null !== (t10 = e10.pending) && ((n10 = t10.next) === t10 ? e10.pending = null : (n10 = n10.next, t10.next = n10, aG(e10, n10)));
  }
  function aJ(e10, t10, n10) {
    var r10 = e10.pending;
    if (e10.pending = null, null !== r10) {
      r10 = r10.next;
      do
        t10.status = "rejected", t10.reason = n10, a0(t10), t10 = t10.next;
      while (t10 !== r10);
    }
    e10.action = null;
  }
  function a0(e10) {
    e10 = e10.listeners;
    for (var t10 = 0; t10 < e10.length; t10++)
      (0, e10[t10])();
  }
  function a1(e10, t10) {
    return t10;
  }
  function a2(e10, t10) {
    if (rX) {
      var n10 = uD.formState;
      if (null !== n10) {
        e: {
          var r10 = ad;
          if (rX) {
            if (rG) {
              t: {
                for (var l10 = rG, a10 = rJ; 8 !== l10.nodeType; )
                  if (!a10 || null === (l10 = c7(l10.nextSibling))) {
                    l10 = null;
                    break t;
                  }
                l10 = "F!" === (a10 = l10.data) || "F" === a10 ? l10 : null;
              }
              if (l10) {
                rG = c7(l10.nextSibling), r10 = "F!" === l10.data;
                break e;
              }
            }
            r1(r10);
          }
          r10 = false;
        }
        r10 && (t10 = n10[0]);
      }
    }
    return (n10 = aO()).memoizedState = n10.baseState = t10, r10 = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: a1, lastRenderedState: t10 }, n10.queue = r10, n10 = oE.bind(null, ad, r10), r10.dispatch = n10, r10 = aq(false), a10 = oN.bind(null, ad, false, r10.queue), r10 = aO(), l10 = { state: t10, dispatch: null, action: e10, pending: null }, r10.queue = l10, n10 = aY.bind(null, ad, l10, a10, n10), l10.dispatch = n10, r10.memoizedState = e10, [t10, n10, false];
  }
  function a3(e10) {
    return a4(aL(), ap, e10);
  }
  function a4(e10, t10, n10) {
    if (t10 = aU(e10, t10, a1)[0], e10 = aA(aR)[0], "object" == typeof t10 && null !== t10 && "function" == typeof t10.then)
      try {
        var r10 = aF(t10);
      } catch (e11) {
        if (e11 === lP)
          throw lO;
        throw e11;
      }
    else
      r10 = t10;
    var l10 = (t10 = aL()).queue, a10 = l10.dispatch;
    return n10 !== t10.memoizedState && (ad.flags |= 2048, a8(9, { destroy: void 0 }, a6.bind(null, l10, n10), null)), [r10, a10, e10];
  }
  function a6(e10, t10) {
    e10.action = t10;
  }
  function a5(e10) {
    var t10 = aL(), n10 = ap;
    if (null !== n10)
      return a4(t10, n10, e10);
    aL(), t10 = t10.memoizedState;
    var r10 = (n10 = aL()).queue.dispatch;
    return n10.memoizedState = e10, [t10, r10, false];
  }
  function a8(e10, t10, n10, r10) {
    return e10 = { tag: e10, create: n10, deps: r10, inst: t10, next: null }, null === (t10 = ad.updateQueue) && (t10 = aD(), ad.updateQueue = t10), null === (n10 = t10.lastEffect) ? t10.lastEffect = e10.next = e10 : (r10 = n10.next, n10.next = e10, e10.next = r10, t10.lastEffect = e10), e10;
  }
  function a9() {
    return aL().memoizedState;
  }
  function a7(e10, t10, n10, r10) {
    var l10 = aO();
    ad.flags |= e10, l10.memoizedState = a8(1 | t10, { destroy: void 0 }, n10, void 0 === r10 ? null : r10);
  }
  function oe(e10, t10, n10, r10) {
    var l10 = aL();
    r10 = void 0 === r10 ? null : r10;
    var a10 = l10.memoizedState.inst;
    null !== ap && null !== r10 && aE(r10, ap.memoizedState.deps) ? l10.memoizedState = a8(t10, a10, n10, r10) : (ad.flags |= e10, l10.memoizedState = a8(1 | t10, a10, n10, r10));
  }
  function ot(e10, t10) {
    a7(8390656, 8, e10, t10);
  }
  function on(e10, t10) {
    oe(2048, 8, e10, t10);
  }
  function or(e10) {
    var t10 = aL().memoizedState, n10 = { ref: t10, nextImpl: e10 };
    ad.flags |= 4;
    var r10 = ad.updateQueue;
    if (null === r10)
      r10 = aD(), ad.updateQueue = r10, r10.events = [n10];
    else {
      var l10 = r10.events;
      null === l10 ? r10.events = [n10] : l10.push(n10);
    }
    return function() {
      if (0 != (2 & uL))
        throw Error(i(440));
      return t10.impl.apply(void 0, arguments);
    };
  }
  function ol(e10, t10) {
    return oe(4, 2, e10, t10);
  }
  function oa(e10, t10) {
    return oe(4, 4, e10, t10);
  }
  function oo(e10, t10) {
    if ("function" == typeof t10) {
      var n10 = t10(e10 = e10());
      return function() {
        "function" == typeof n10 ? n10() : t10(null);
      };
    }
    if (null != t10)
      return t10.current = e10 = e10(), function() {
        t10.current = null;
      };
  }
  function oi(e10, t10, n10) {
    n10 = null != n10 ? n10.concat([e10]) : null, oe(4, 4, oo.bind(null, t10, e10), n10);
  }
  function ou() {
  }
  function os(e10, t10) {
    var n10 = aL();
    t10 = void 0 === t10 ? null : t10;
    var r10 = n10.memoizedState;
    return null !== t10 && aE(t10, r10[1]) ? r10[0] : (n10.memoizedState = [e10, t10], e10);
  }
  function oc(e10, t10) {
    var n10 = aL();
    t10 = void 0 === t10 ? null : t10;
    var r10 = n10.memoizedState;
    if (null !== t10 && aE(t10, r10[1]))
      return r10[0];
    if (r10 = e10(), av) {
      eT(true);
      try {
        e10();
      } finally {
        eT(false);
      }
    }
    return n10.memoizedState = [r10, t10], r10;
  }
  function of(e10, t10, n10) {
    return void 0 === n10 || 0 != (1073741824 & af) && 0 == (261930 & uI) ? e10.memoizedState = t10 : (e10.memoizedState = n10, e10 = sa(), ad.lanes |= e10, uV |= e10, n10);
  }
  function od(e10, t10, n10, r10) {
    return nB(n10, t10) ? n10 : null !== l6.current ? (nB(e10 = of(e10, n10, r10), t10) || (oq = true), e10) : 0 == (106 & af) || 0 != (1073741824 & af) && 0 == (261930 & uI) ? (oq = true, e10.memoizedState = n10) : (e10 = sa(), ad.lanes |= e10, uV |= e10, t10);
  }
  function op(e10, t10, n10, r10, l10) {
    var a10 = q.p;
    q.p = 0 !== a10 && 8 > a10 ? a10 : 8;
    var o10 = Q.T, i10 = {};
    i10.types = null !== o10 ? o10.types : null, Q.T = i10, oN(e10, false, t10, n10);
    try {
      var u10 = l10(), s10 = Q.S;
      if (null !== s10 && s10(i10, u10), null !== u10 && "object" == typeof u10 && "function" == typeof u10.then) {
        var c10, f10, d2 = (c10 = [], f10 = { status: "pending", value: null, reason: null, then: function(e11) {
          c10.push(e11);
        } }, u10.then(function() {
          f10.status = "fulfilled", f10.value = r10;
          for (var e11 = 0; e11 < c10.length; e11++)
            (0, c10[e11])(r10);
        }, function(e11) {
          for (f10.status = "rejected", f10.reason = e11, e11 = 0; e11 < c10.length; e11++)
            (0, c10[e11])(void 0);
        }), f10);
        ox(e10, t10, d2, sl());
      } else
        ox(e10, t10, r10, sl());
    } catch (n11) {
      ox(e10, t10, { then: function() {
      }, status: "rejected", reason: n11 }, sl());
    } finally {
      q.p = a10, null !== o10 && null !== i10.types && (o10.types = i10.types), Q.T = o10;
    }
  }
  function om() {
  }
  function oh(e10, t10, n10, r10) {
    if (5 !== e10.tag)
      throw Error(i(476));
    var l10 = og(e10).queue;
    op(e10, l10, t10, K, null === n10 ? om : function() {
      return ov(e10), n10(r10);
    });
  }
  function og(e10) {
    var t10 = e10.memoizedState;
    if (null !== t10)
      return t10;
    var n10 = {};
    return (t10 = { memoizedState: K, baseState: K, baseQueue: null, queue: { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: aR, lastRenderedState: K }, next: null }).next = { memoizedState: n10, baseState: n10, baseQueue: null, queue: { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: aR, lastRenderedState: n10 }, next: null }, e10.memoizedState = t10, null !== (e10 = e10.alternate) && (e10.memoizedState = t10), t10;
  }
  function ov(e10) {
    var t10 = og(e10);
    null === t10.next && (t10 = e10.alternate.memoizedState), ox(e10, t10.next.queue, {}, sl());
  }
  function oy() {
    return lu(fM);
  }
  function ob() {
    return aL().memoizedState;
  }
  function ok() {
    return aL().memoizedState;
  }
  function ow(e10) {
    for (var t10 = e10.return; null !== t10; ) {
      switch (t10.tag) {
        case 24:
        case 3:
          var n10 = sl(), r10 = lX(t10, e10 = lG(n10), n10);
          null !== r10 && (si(r10, t10, n10), lZ(r10, t10, n10)), t10 = { cache: lh() }, e10.payload = t10;
          return;
      }
      t10 = t10.return;
    }
  }
  function oS(e10, t10, n10) {
    var r10 = sl();
    n10 = { lane: r10, revertLane: 0, gesture: null, action: n10, hasEagerState: false, eagerState: null, next: null }, o_(e10) ? oC(t10, n10) : null !== (n10 = ry(e10, t10, n10, r10)) && (si(n10, e10, r10), oT(n10, t10, r10));
  }
  function oE(e10, t10, n10) {
    ox(e10, t10, n10, sl());
  }
  function ox(e10, t10, n10, r10) {
    var l10 = { lane: r10, revertLane: 0, gesture: null, action: n10, hasEagerState: false, eagerState: null, next: null };
    if (o_(e10))
      oC(t10, l10);
    else {
      var a10 = e10.alternate;
      if (0 === e10.lanes && (null === a10 || 0 === a10.lanes) && null !== (a10 = t10.lastRenderedReducer))
        try {
          var o10 = t10.lastRenderedState, i10 = a10(o10, n10);
          if (l10.hasEagerState = true, l10.eagerState = i10, nB(i10, o10))
            return rv(e10, t10, l10, 0), null === uD && rg(), false;
        } catch (e11) {
        } finally {
        }
      if (null !== (n10 = ry(e10, t10, l10, r10)))
        return si(n10, e10, r10), oT(n10, t10, r10), true;
    }
    return false;
  }
  function oN(e10, t10, n10, r10) {
    if (r10 = { lane: 2, revertLane: s0(), gesture: null, action: r10, hasEagerState: false, eagerState: null, next: null }, o_(e10)) {
      if (t10)
        throw Error(i(479));
    } else
      null !== (t10 = ry(e10, n10, r10, 2)) && si(t10, e10, 2);
  }
  function o_(e10) {
    var t10 = e10.alternate;
    return e10 === ad || null !== t10 && t10 === ad;
  }
  function oC(e10, t10) {
    ag = ah = true;
    var n10 = e10.pending;
    null === n10 ? t10.next = t10 : (t10.next = n10.next, n10.next = t10), e10.pending = t10;
  }
  function oT(e10, t10, n10) {
    if (0 != (4194048 & n10)) {
      var r10 = t10.lanes;
      r10 &= e10.pendingLanes, t10.lanes = n10 |= r10, eV(e10, n10);
    }
  }
  var oP = { readContext: lu, use: aI, useCallback: aS, useContext: aS, useEffect: aS, useImperativeHandle: aS, useLayoutEffect: aS, useInsertionEffect: aS, useMemo: aS, useReducer: aS, useRef: aS, useState: aS, useDebugValue: aS, useDeferredValue: aS, useTransition: aS, useSyncExternalStore: aS, useId: aS, useHostTransitionStatus: aS, useFormState: aS, useActionState: aS, useOptimistic: aS, useMemoCache: aS, useCacheRefresh: aS, useEffectEvent: aS }, oz = { readContext: lu, use: aI, useCallback: function(e10, t10) {
    return aO().memoizedState = [e10, void 0 === t10 ? null : t10], e10;
  }, useContext: lu, useEffect: ot, useImperativeHandle: function(e10, t10, n10) {
    n10 = null != n10 ? n10.concat([e10]) : null, a7(4194308, 4, oo.bind(null, t10, e10), n10);
  }, useLayoutEffect: function(e10, t10) {
    return a7(4194308, 4, e10, t10);
  }, useInsertionEffect: function(e10, t10) {
    a7(4, 2, e10, t10);
  }, useMemo: function(e10, t10) {
    var n10 = aO();
    t10 = void 0 === t10 ? null : t10;
    var r10 = e10();
    if (av) {
      eT(true);
      try {
        e10();
      } finally {
        eT(false);
      }
    }
    return n10.memoizedState = [r10, t10], r10;
  }, useReducer: function(e10, t10, n10) {
    var r10 = aO();
    if (void 0 !== n10) {
      var l10 = n10(t10);
      if (av) {
        eT(true);
        try {
          n10(t10);
        } finally {
          eT(false);
        }
      }
    } else
      l10 = t10;
    return r10.memoizedState = r10.baseState = l10, r10.queue = e10 = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: e10, lastRenderedState: l10 }, e10 = e10.dispatch = oS.bind(null, ad, e10), [r10.memoizedState, e10];
  }, useRef: function(e10) {
    return aO().memoizedState = { current: e10 };
  }, useState: function(e10) {
    var t10 = (e10 = aq(e10)).queue, n10 = oE.bind(null, ad, t10);
    return t10.dispatch = n10, [e10.memoizedState, n10];
  }, useDebugValue: ou, useDeferredValue: function(e10, t10) {
    return of(aO(), e10, t10);
  }, useTransition: function() {
    var e10 = aq(false);
    return e10 = op.bind(null, ad, e10.queue, true, false), aO().memoizedState = e10, [false, e10];
  }, useSyncExternalStore: function(e10, t10, n10) {
    var r10 = ad, l10 = aO();
    if (rX) {
      if (void 0 === n10)
        throw Error(i(407));
      n10 = n10();
    } else {
      if (n10 = t10(), null === uD)
        throw Error(i(349));
      0 != (127 & uI) || aj(r10, t10, n10);
    }
    l10.memoizedState = n10;
    var a10 = { value: n10, getSnapshot: t10 };
    return l10.queue = a10, ot(aB.bind(null, r10, a10, e10), [e10]), r10.flags |= 2048, a8(9, { destroy: void 0 }, aV.bind(null, r10, a10, n10, t10), null), n10;
  }, useId: function() {
    var e10 = aO(), t10 = uD.identifierPrefix;
    if (rX) {
      var n10 = rV, r10 = rj;
      t10 = "_" + t10 + "R_" + (n10 = (r10 & ~(1 << 32 - eP(r10) - 1)).toString(32) + n10), 0 < (n10 = ay++) && (t10 += "H" + n10.toString(32)), t10 += "_";
    } else
      t10 = "_" + t10 + "r_" + (n10 = aw++).toString(32) + "_";
    return e10.memoizedState = t10;
  }, useHostTransitionStatus: oy, useFormState: a2, useActionState: a2, useOptimistic: function(e10) {
    var t10 = aO();
    t10.memoizedState = t10.baseState = e10;
    var n10 = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: null, lastRenderedState: null };
    return t10.queue = n10, t10 = oN.bind(null, ad, true, n10), n10.dispatch = t10, [e10, t10];
  }, useMemoCache: aM, useCacheRefresh: function() {
    return aO().memoizedState = ow.bind(null, ad);
  }, useEffectEvent: function(e10) {
    var t10 = aO(), n10 = { impl: e10 };
    return t10.memoizedState = n10, function() {
      if (0 != (2 & uL))
        throw Error(i(440));
      return n10.impl.apply(void 0, arguments);
    };
  } }, oO = { readContext: lu, use: aI, useCallback: os, useContext: lu, useEffect: on, useImperativeHandle: oi, useInsertionEffect: ol, useLayoutEffect: oa, useMemo: oc, useReducer: aA, useRef: a9, useState: function() {
    return aA(aR);
  }, useDebugValue: ou, useDeferredValue: function(e10, t10) {
    return od(aL(), ap.memoizedState, e10, t10);
  }, useTransition: function() {
    var e10 = aA(aR)[0], t10 = aL().memoizedState;
    return ["boolean" == typeof e10 ? e10 : aF(e10), t10];
  }, useSyncExternalStore: aH, useId: ob, useHostTransitionStatus: oy, useFormState: a3, useActionState: a3, useOptimistic: function(e10, t10) {
    return aK(aL(), ap, e10, t10);
  }, useMemoCache: aM, useCacheRefresh: ok, useEffectEvent: or }, oL = { readContext: lu, use: aI, useCallback: os, useContext: lu, useEffect: on, useImperativeHandle: oi, useInsertionEffect: ol, useLayoutEffect: oa, useMemo: oc, useReducer: a$, useRef: a9, useState: function() {
    return a$(aR);
  }, useDebugValue: ou, useDeferredValue: function(e10, t10) {
    var n10 = aL();
    return null === ap ? of(n10, e10, t10) : od(n10, ap.memoizedState, e10, t10);
  }, useTransition: function() {
    var e10 = a$(aR)[0], t10 = aL().memoizedState;
    return ["boolean" == typeof e10 ? e10 : aF(e10), t10];
  }, useSyncExternalStore: aH, useId: ob, useHostTransitionStatus: oy, useFormState: a5, useActionState: a5, useOptimistic: function(e10, t10) {
    var n10 = aL();
    return null !== ap ? aK(n10, ap, e10, t10) : (n10.baseState = e10, [e10, n10.queue.dispatch]);
  }, useMemoCache: aM, useCacheRefresh: ok, useEffectEvent: or };
  function oD(e10, t10, n10, r10) {
    n10 = null == (n10 = n10(r10, t10 = e10.memoizedState)) ? t10 : E({}, t10, n10), e10.memoizedState = n10, 0 === e10.lanes && (e10.updateQueue.baseState = n10);
  }
  var oF = { enqueueSetState: function(e10, t10, n10) {
    e10 = e10._reactInternals;
    var r10 = sl(), l10 = lG(r10);
    l10.payload = t10, null != n10 && (l10.callback = n10), null !== (t10 = lX(e10, l10, r10)) && (si(t10, e10, r10), lZ(t10, e10, r10));
  }, enqueueReplaceState: function(e10, t10, n10) {
    e10 = e10._reactInternals;
    var r10 = sl(), l10 = lG(r10);
    l10.tag = 1, l10.payload = t10, null != n10 && (l10.callback = n10), null !== (t10 = lX(e10, l10, r10)) && (si(t10, e10, r10), lZ(t10, e10, r10));
  }, enqueueForceUpdate: function(e10, t10) {
    e10 = e10._reactInternals;
    var n10 = sl(), r10 = lG(n10);
    r10.tag = 2, null != t10 && (r10.callback = t10), null !== (t10 = lX(e10, r10, n10)) && (si(t10, e10, n10), lZ(t10, e10, n10));
  } };
  function oI(e10, t10, n10, r10, l10, a10, o10) {
    return "function" == typeof (e10 = e10.stateNode).shouldComponentUpdate ? e10.shouldComponentUpdate(r10, a10, o10) : !t10.prototype || !t10.prototype.isPureReactComponent || !nW(n10, r10) || !nW(l10, a10);
  }
  function oM(e10, t10, n10, r10) {
    e10 = t10.state, "function" == typeof t10.componentWillReceiveProps && t10.componentWillReceiveProps(n10, r10), "function" == typeof t10.UNSAFE_componentWillReceiveProps && t10.UNSAFE_componentWillReceiveProps(n10, r10), t10.state !== e10 && oF.enqueueReplaceState(t10, t10.state, null);
  }
  function oR(e10, t10) {
    var n10 = t10;
    if ("ref" in t10)
      for (var r10 in n10 = {}, t10)
        "ref" !== r10 && (n10[r10] = t10[r10]);
    if (e10 = e10.defaultProps)
      for (var l10 in n10 === t10 && (n10 = E({}, n10)), e10)
        void 0 === n10[l10] && (n10[l10] = e10[l10]);
    return n10;
  }
  function oA(e10) {
    rd(e10);
  }
  function oU(e10) {
    console.error(e10);
  }
  function o$(e10) {
    rd(e10);
  }
  function oH(e10, t10) {
    try {
      (0, e10.onUncaughtError)(t10.value, { componentStack: t10.stack });
    } catch (e11) {
      setTimeout(function() {
        throw e11;
      });
    }
  }
  function oj(e10, t10, n10) {
    try {
      (0, e10.onCaughtError)(n10.value, { componentStack: n10.stack, errorBoundary: 1 === t10.tag ? t10.stateNode : null });
    } catch (e11) {
      setTimeout(function() {
        throw e11;
      });
    }
  }
  function oV(e10, t10, n10) {
    return (n10 = lG(n10)).tag = 3, n10.payload = { element: null }, n10.callback = function() {
      oH(e10, t10);
    }, n10;
  }
  function oB(e10) {
    return (e10 = lG(e10)).tag = 3, e10;
  }
  function oW(e10, t10, n10, r10) {
    var l10 = n10.type.getDerivedStateFromError;
    if ("function" == typeof l10) {
      var a10 = r10.value;
      e10.payload = function() {
        return l10(a10);
      }, e10.callback = function() {
        oj(t10, n10, r10);
      };
    }
    var o10 = n10.stateNode;
    null !== o10 && "function" == typeof o10.componentDidCatch && (e10.callback = function() {
      oj(t10, n10, r10), "function" != typeof l10 && (null === u1 ? u1 = /* @__PURE__ */ new Set([this]) : u1.add(this));
      var e11 = r10.stack;
      this.componentDidCatch(r10.value, { componentStack: null !== e11 ? e11 : "" });
    });
  }
  var oQ = Error(i(461)), oq = false;
  function oK(e10, t10, n10, r10) {
    t10.child = null === e10 ? lQ(t10, null, n10, r10) : lW(t10, e10.child, n10, r10);
  }
  function oY(e10, t10, n10, r10, l10) {
    n10 = n10.render;
    var a10 = t10.ref;
    if ("ref" in r10) {
      var o10 = {};
      for (var i10 in r10)
        "ref" !== i10 && (o10[i10] = r10[i10]);
    } else
      o10 = r10;
    return (li(t10), r10 = ax(e10, t10, n10, o10, a10, l10), i10 = aT(), null === e10 || oq) ? (rX && i10 && rQ(t10), t10.flags |= 1, oK(e10, t10, r10, l10), t10.child) : (aP(e10, t10, l10), ip(e10, t10, l10));
  }
  function oG(e10, t10, n10, r10, l10) {
    if (null === e10) {
      var a10 = n10.type;
      return "function" != typeof a10 || rN(a10) || void 0 !== a10.defaultProps || null !== n10.compare ? ((e10 = rT(n10.type, null, r10, t10, t10.mode, l10)).ref = t10.ref, e10.return = t10, t10.child = e10) : (t10.tag = 15, t10.type = a10, oX(e10, t10, a10, r10, l10));
    }
    if (a10 = e10.child, !im(e10, l10)) {
      var o10 = a10.memoizedProps;
      if ((n10 = null !== (n10 = n10.compare) ? n10 : nW)(o10, r10) && e10.ref === t10.ref)
        return ip(e10, t10, l10);
    }
    return t10.flags |= 1, (e10 = r_(a10, r10)).ref = t10.ref, e10.return = t10, t10.child = e10;
  }
  function oX(e10, t10, n10, r10, l10) {
    if (null !== e10) {
      var a10 = e10.memoizedProps;
      if (nW(a10, r10) && e10.ref === t10.ref)
        if (oq = false, t10.pendingProps = r10 = a10, !im(e10, l10))
          return t10.lanes = e10.lanes, ip(e10, t10, l10);
        else
          0 != (131072 & e10.flags) && (oq = true);
    }
    return o4(e10, t10, n10, r10, l10);
  }
  function oZ(e10, t10, n10, r10) {
    var l10 = r10.children, a10 = null !== e10 ? e10.memoizedState : null;
    if (null === e10 && null === t10.stateNode && (t10.stateNode = { _visibility: 1, _pendingMarkers: null, _retryCache: null, _transitions: null }), "hidden" === r10.mode) {
      if (0 != (128 & t10.flags)) {
        if (a10 = null !== a10 ? a10.baseLanes | n10 : n10, null !== e10) {
          for (r10 = t10.child = e10.child, l10 = 0; null !== r10; )
            l10 = l10 | r10.lanes | r10.childLanes, r10 = r10.sibling;
          r10 = l10 & ~a10;
        } else
          r10 = 0, t10.child = null;
        return o0(e10, t10, a10, n10, r10);
      }
      if (0 == (536870912 & n10))
        return r10 = t10.lanes = 536870912, o0(e10, t10, null !== a10 ? a10.baseLanes | n10 : n10, n10, r10);
      t10.memoizedState = { baseLanes: 0, cachePool: null }, null !== e10 && lC(t10, null !== a10 ? a10.cachePool : null), null !== a10 ? l8(t10, a10) : l9(), al(t10);
    } else
      null !== a10 ? (lC(t10, a10.cachePool), l8(t10, a10), aa(), t10.memoizedState = null) : (null !== e10 && lC(t10, null), l9(), aa());
    return oK(e10, t10, l10, n10), t10.child;
  }
  function oJ(e10, t10) {
    return null !== e10 && 22 === e10.tag || null !== t10.stateNode || (t10.stateNode = { _visibility: 1, _pendingMarkers: null, _retryCache: null, _transitions: null }), t10.sibling;
  }
  function o0(e10, t10, n10, r10, l10) {
    var a10 = l_();
    return t10.memoizedState = { baseLanes: n10, cachePool: a10 = null === a10 ? null : { parent: lm._currentValue, pool: a10 } }, null !== e10 && lC(t10, null), l9(), al(t10), null !== e10 && la(e10, t10, r10, true), t10.childLanes = l10, null;
  }
  function o1(e10, t10) {
    return (t10 = il({ mode: t10.mode, children: t10.children }, e10.mode)).ref = e10.ref, e10.child = t10, t10.return = e10, t10;
  }
  function o2(e10, t10, n10) {
    return lW(t10, e10.child, null, n10), e10 = o1(t10, t10.pendingProps), e10.flags |= 2, ao(t10), t10.memoizedState = null, e10;
  }
  function o3(e10, t10) {
    var n10 = t10.ref;
    if (null === n10)
      null !== e10 && null !== e10.ref && (t10.flags |= 4194816);
    else {
      if ("function" != typeof n10 && "object" != typeof n10)
        throw Error(i(284));
      (null === e10 || e10.ref !== n10) && (t10.flags |= 4194816);
    }
  }
  function o4(e10, t10, n10, r10, l10) {
    return (li(t10), n10 = ax(e10, t10, n10, r10, void 0, l10), r10 = aT(), null === e10 || oq) ? (rX && r10 && rQ(t10), t10.flags |= 1, oK(e10, t10, n10, l10), t10.child) : (aP(e10, t10, l10), ip(e10, t10, l10));
  }
  function o6(e10, t10, n10, r10, l10, a10) {
    return (li(t10), t10.updateQueue = null, n10 = a_(t10, r10, n10, l10), aN(e10), r10 = aT(), null === e10 || oq) ? (rX && r10 && rQ(t10), t10.flags |= 1, oK(e10, t10, n10, a10), t10.child) : (aP(e10, t10, a10), ip(e10, t10, a10));
  }
  function o5(e10, t10, n10, r10, l10) {
    if (li(t10), null === t10.stateNode) {
      var a10 = rS, o10 = n10.contextType;
      "object" == typeof o10 && null !== o10 && (a10 = lu(o10)), t10.memoizedState = null !== (a10 = new n10(r10, a10)).state && void 0 !== a10.state ? a10.state : null, a10.updater = oF, t10.stateNode = a10, a10._reactInternals = t10, (a10 = t10.stateNode).props = r10, a10.state = t10.memoizedState, a10.refs = {}, lK(t10), o10 = n10.contextType, a10.context = "object" == typeof o10 && null !== o10 ? lu(o10) : rS, a10.state = t10.memoizedState, "function" == typeof (o10 = n10.getDerivedStateFromProps) && (oD(t10, n10, o10, r10), a10.state = t10.memoizedState), "function" == typeof n10.getDerivedStateFromProps || "function" == typeof a10.getSnapshotBeforeUpdate || "function" != typeof a10.UNSAFE_componentWillMount && "function" != typeof a10.componentWillMount || (o10 = a10.state, "function" == typeof a10.componentWillMount && a10.componentWillMount(), "function" == typeof a10.UNSAFE_componentWillMount && a10.UNSAFE_componentWillMount(), o10 !== a10.state && oF.enqueueReplaceState(a10, a10.state, null), l2(t10, r10, a10, l10), l1(), a10.state = t10.memoizedState), "function" == typeof a10.componentDidMount && (t10.flags |= 4194308), r10 = true;
    } else if (null === e10) {
      a10 = t10.stateNode;
      var i10 = t10.memoizedProps, u10 = oR(n10, i10);
      a10.props = u10;
      var s10 = a10.context, c10 = n10.contextType;
      o10 = rS, "object" == typeof c10 && null !== c10 && (o10 = lu(c10));
      var f10 = n10.getDerivedStateFromProps;
      c10 = "function" == typeof f10 || "function" == typeof a10.getSnapshotBeforeUpdate, i10 = t10.pendingProps !== i10, c10 || "function" != typeof a10.UNSAFE_componentWillReceiveProps && "function" != typeof a10.componentWillReceiveProps || (i10 || s10 !== o10) && oM(t10, a10, r10, o10), lq = false;
      var d2 = t10.memoizedState;
      a10.state = d2, l2(t10, r10, a10, l10), l1(), s10 = t10.memoizedState, i10 || d2 !== s10 || lq ? ("function" == typeof f10 && (oD(t10, n10, f10, r10), s10 = t10.memoizedState), (u10 = lq || oI(t10, n10, u10, r10, d2, s10, o10)) ? (c10 || "function" != typeof a10.UNSAFE_componentWillMount && "function" != typeof a10.componentWillMount || ("function" == typeof a10.componentWillMount && a10.componentWillMount(), "function" == typeof a10.UNSAFE_componentWillMount && a10.UNSAFE_componentWillMount()), "function" == typeof a10.componentDidMount && (t10.flags |= 4194308)) : ("function" == typeof a10.componentDidMount && (t10.flags |= 4194308), t10.memoizedProps = r10, t10.memoizedState = s10), a10.props = r10, a10.state = s10, a10.context = o10, r10 = u10) : ("function" == typeof a10.componentDidMount && (t10.flags |= 4194308), r10 = false);
    } else {
      a10 = t10.stateNode, lY(e10, t10), c10 = oR(n10, o10 = t10.memoizedProps), a10.props = c10, f10 = t10.pendingProps, d2 = a10.context, s10 = n10.contextType, u10 = rS, "object" == typeof s10 && null !== s10 && (u10 = lu(s10)), (s10 = "function" == typeof (i10 = n10.getDerivedStateFromProps) || "function" == typeof a10.getSnapshotBeforeUpdate) || "function" != typeof a10.UNSAFE_componentWillReceiveProps && "function" != typeof a10.componentWillReceiveProps || (o10 !== f10 || d2 !== u10) && oM(t10, a10, r10, u10), lq = false, d2 = t10.memoizedState, a10.state = d2, l2(t10, r10, a10, l10), l1();
      var p2 = t10.memoizedState;
      o10 !== f10 || d2 !== p2 || lq || null !== e10 && null !== e10.dependencies && lo(e10.dependencies) ? ("function" == typeof i10 && (oD(t10, n10, i10, r10), p2 = t10.memoizedState), (c10 = lq || oI(t10, n10, c10, r10, d2, p2, u10) || null !== e10 && null !== e10.dependencies && lo(e10.dependencies)) ? (s10 || "function" != typeof a10.UNSAFE_componentWillUpdate && "function" != typeof a10.componentWillUpdate || ("function" == typeof a10.componentWillUpdate && a10.componentWillUpdate(r10, p2, u10), "function" == typeof a10.UNSAFE_componentWillUpdate && a10.UNSAFE_componentWillUpdate(r10, p2, u10)), "function" == typeof a10.componentDidUpdate && (t10.flags |= 4), "function" == typeof a10.getSnapshotBeforeUpdate && (t10.flags |= 1024)) : ("function" != typeof a10.componentDidUpdate || o10 === e10.memoizedProps && d2 === e10.memoizedState || (t10.flags |= 4), "function" != typeof a10.getSnapshotBeforeUpdate || o10 === e10.memoizedProps && d2 === e10.memoizedState || (t10.flags |= 1024), t10.memoizedProps = r10, t10.memoizedState = p2), a10.props = r10, a10.state = p2, a10.context = u10, r10 = c10) : ("function" != typeof a10.componentDidUpdate || o10 === e10.memoizedProps && d2 === e10.memoizedState || (t10.flags |= 4), "function" != typeof a10.getSnapshotBeforeUpdate || o10 === e10.memoizedProps && d2 === e10.memoizedState || (t10.flags |= 1024), r10 = false);
    }
    return a10 = r10, o3(e10, t10), r10 = 0 != (128 & t10.flags), a10 || r10 ? (a10 = t10.stateNode, n10 = r10 && "function" != typeof n10.getDerivedStateFromError ? null : a10.render(), t10.flags |= 1, null !== e10 && r10 ? (t10.child = lW(t10, e10.child, null, l10), t10.child = lW(t10, null, n10, l10)) : oK(e10, t10, n10, l10), t10.memoizedState = a10.state, e10 = t10.child) : e10 = ip(e10, t10, l10), e10;
  }
  function o8(e10, t10, n10, r10) {
    return r6(), t10.flags |= 256, oK(e10, t10, n10, r10), t10.child;
  }
  var o9 = { dehydrated: null, treeContext: null, retryLane: 0, hydrationErrors: null };
  function o7(e10) {
    return { baseLanes: e10, cachePool: lT() };
  }
  function ie(e10, t10, n10) {
    return e10 = null !== e10 ? e10.childLanes & ~n10 : 0, t10 && (e10 |= uQ), e10;
  }
  function it(e10, t10, n10) {
    var r10, l10 = t10.pendingProps, a10 = false, o10 = 0 != (128 & t10.flags);
    if ((r10 = o10) || (r10 = (null === e10 || null !== e10.memoizedState) && 0 != (2 & ai.current)), r10 && (a10 = true, t10.flags &= -129), r10 = 0 != (32 & t10.flags), t10.flags &= -33, null === e10) {
      if (rX) {
        if (a10 ? an(t10) : aa(), (e10 = rG) ? null !== (e10 = null !== (e10 = c5(e10, rJ)) && "&" !== e10.data ? e10 : null) && (t10.memoizedState = { dehydrated: e10, treeContext: null !== rH ? { id: rj, overflow: rV } : null, retryLane: 536870912, hydrationErrors: null }, (n10 = rO(e10)).return = t10, t10.child = n10, rY = t10, rG = null) : e10 = null, null === e10)
          throw r1(t10);
        return c9(e10) ? t10.lanes = 32 : t10.lanes = 536870912, null;
      }
      return (o10 = l10.children, l10 = l10.fallback, a10) ? (aa(), o10 = il({ mode: "hidden", children: o10 }, a10 = t10.mode), l10 = rP(l10, a10, n10, null), o10.return = t10, l10.return = t10, o10.sibling = l10, t10.child = o10, (l10 = t10.child).memoizedState = o7(n10), l10.childLanes = ie(e10, r10, n10), t10.memoizedState = o9, oJ(null, l10)) : (an(t10), ir(t10, o10));
    }
    var u10 = e10.memoizedState;
    if (null !== u10) {
      var s10 = u10.dehydrated;
      if (null !== s10) {
        var c10 = e10, f10 = t10, d2 = o10, p2 = r10, m2 = l10, h2 = s10, g2 = u10, v2 = n10;
        if (d2)
          return 256 & f10.flags ? (an(f10), f10.flags &= -257, ia(c10, f10, v2)) : null !== f10.memoizedState ? (aa(), f10.child = c10.child, f10.flags |= 128, null) : (aa(), h2 = m2.fallback, g2 = f10.mode, m2 = il({ mode: "visible", children: m2.children }, g2), h2 = rP(h2, g2, v2, null), h2.flags |= 2, m2.return = f10, h2.return = f10, m2.sibling = h2, f10.child = m2, lW(f10, c10.child, null, v2), (m2 = f10.child).memoizedState = o7(v2), m2.childLanes = ie(c10, p2, v2), f10.memoizedState = o9, oJ(null, m2));
        if (an(f10), c9(h2)) {
          if (p2 = h2.nextSibling && h2.nextSibling.dataset)
            var y2 = p2.dgst;
          return "" !== (p2 = y2) && ((m2 = Error(i(419))).stack = "", m2.digest = p2, r8({ value: m2, source: null, stack: null })), ia(c10, f10, v2);
        }
        if (oq || la(c10, f10, v2, false), p2 = 0 != (v2 & c10.childLanes), oq || p2) {
          if (null !== l6.current)
            return ia(c10, f10, v2);
          if (null !== (p2 = uD) && 0 !== (m2 = eB(p2, v2)) && m2 !== g2.retryLane)
            throw g2.retryLane = m2, rb(c10, m2), si(p2, c10, m2), oQ;
          return c8(h2) || sy(), ia(c10, f10, v2);
        }
        return c8(h2) ? (f10.flags |= 192, f10.child = c10.child, null) : (c10 = g2.treeContext, rG = c7(h2.nextSibling), rY = f10, rX = true, rZ = null, rJ = false, null !== c10 && rK(f10, c10), f10 = ir(f10, m2.children), f10.flags |= 134221824, f10);
      }
    }
    return a10 ? (aa(), a10 = l10.fallback, o10 = t10.mode, s10 = (u10 = e10.child).sibling, (l10 = r_(u10, { mode: "hidden", children: l10.children })).subtreeFlags = 1206910976 & u10.subtreeFlags, null !== s10 ? a10 = r_(s10, a10) : (a10 = rP(a10, o10, n10, null), a10.flags |= 2), a10.return = t10, l10.return = t10, l10.sibling = a10, t10.child = l10, oJ(null, l10), l10 = t10.child, null === (a10 = e10.child.memoizedState) ? a10 = o7(n10) : (null !== (o10 = a10.cachePool) ? (u10 = lm._currentValue, o10 = o10.parent !== u10 ? { parent: u10, pool: u10 } : o10) : o10 = lT(), a10 = { baseLanes: a10.baseLanes | n10, cachePool: o10 }), l10.memoizedState = a10, l10.childLanes = ie(e10, r10, n10), t10.memoizedState = o9, oJ(e10.child, l10)) : (an(t10), e10 = (n10 = e10.child).sibling, (n10 = r_(n10, { mode: "visible", children: l10.children })).return = t10, n10.sibling = null, null !== e10 && (null === (r10 = t10.deletions) ? (t10.deletions = [e10], t10.flags |= 16) : r10.push(e10)), t10.child = n10, t10.memoizedState = null, n10);
  }
  function ir(e10, t10) {
    return (t10 = il({ mode: "visible", children: t10 }, e10.mode)).return = e10, e10.child = t10;
  }
  function il(e10, t10) {
    return (e10 = rx(22, e10, null, t10)).lanes = 0, e10;
  }
  function ia(e10, t10, n10) {
    return lW(t10, e10.child, null, n10), e10 = ir(t10, t10.pendingProps.children), e10.flags |= 2, t10.memoizedState = null, e10;
  }
  function io(e10, t10, n10) {
    e10.lanes |= t10;
    var r10 = e10.alternate;
    null !== r10 && (r10.lanes |= t10), lr(e10.return, t10, n10);
  }
  function ii(e10) {
    for (var t10 = null; null !== e10; ) {
      var n10 = e10.alternate;
      null !== n10 && null === ac(n10) && (t10 = e10), e10 = e10.sibling;
    }
    return t10;
  }
  function iu(e10, t10, n10, r10, l10, a10) {
    var o10 = e10.memoizedState;
    null === o10 ? e10.memoizedState = { isBackwards: t10, rendering: null, renderingStartTime: 0, last: r10, tail: n10, tailMode: l10, treeForkCount: a10 } : (o10.isBackwards = t10, o10.rendering = null, o10.renderingStartTime = 0, o10.last = r10, o10.tail = n10, o10.tailMode = l10, o10.treeForkCount = a10);
  }
  function is(e10) {
    var t10 = e10.child;
    for (e10.child = null; null !== t10; ) {
      var n10 = t10.sibling;
      t10.sibling = e10.child, e10.child = t10, t10 = n10;
    }
  }
  function ic(e10, t10, n10) {
    var r10 = t10.pendingProps, l10 = r10.revealOrder, a10 = r10.tail;
    r10 = r10.children;
    var o10 = ai.current;
    if (128 & t10.flags)
      return au(t10, o10), null;
    var i10 = 0 != (2 & o10);
    if (i10 ? (o10 = 1 & o10 | 2, t10.flags |= 128) : o10 &= 1, au(t10, o10), "backwards" === l10 && null !== e10 ? (is(e10), oK(e10, t10, r10, n10), is(e10)) : oK(e10, t10, r10, n10), r10 = rX ? rA : 0, !i10 && null !== e10 && 0 != (128 & e10.flags))
      e:
        for (e10 = t10.child; null !== e10; ) {
          if (13 === e10.tag)
            null !== e10.memoizedState && io(e10, n10, t10);
          else if (19 === e10.tag)
            io(e10, n10, t10);
          else if (null !== e10.child) {
            e10.child.return = e10, e10 = e10.child;
            continue;
          }
          if (e10 === t10)
            break;
          for (; null === e10.sibling; ) {
            if (null === e10.return || e10.return === t10)
              break e;
            e10 = e10.return;
          }
          e10.sibling.return = e10.return, e10 = e10.sibling;
        }
    switch (l10) {
      case "backwards":
        null === (n10 = ii(t10.child)) ? (l10 = t10.child, t10.child = null) : (l10 = n10.sibling, n10.sibling = null, is(t10)), iu(t10, true, l10, null, a10, r10);
        break;
      case "unstable_legacy-backwards":
        for (n10 = null, l10 = t10.child, t10.child = null; null !== l10; ) {
          if (null !== (e10 = l10.alternate) && null === ac(e10)) {
            t10.child = l10;
            break;
          }
          e10 = l10.sibling, l10.sibling = n10, n10 = l10, l10 = e10;
        }
        iu(t10, true, n10, null, a10, r10);
        break;
      case "together":
        iu(t10, false, null, null, void 0, r10);
        break;
      case "independent":
        t10.memoizedState = null;
        break;
      default:
        null === (n10 = ii(t10.child)) ? (l10 = t10.child, t10.child = null) : (l10 = n10.sibling, n10.sibling = null), iu(t10, false, l10, n10, a10, r10);
    }
    return t10.child;
  }
  function id(e10, t10, n10) {
    var r10 = t10.pendingProps;
    return lt(t10, t10.type, r10.value), oK(e10, t10, r10.children, n10), t10.child;
  }
  function ip(e10, t10, n10) {
    if (null !== e10 && (t10.dependencies = e10.dependencies), uV |= t10.lanes, 0 == (n10 & t10.childLanes)) {
      if (null === e10)
        return null;
      else if (la(e10, t10, n10, false), 0 == (n10 & t10.childLanes))
        return null;
    }
    if (null !== e10 && t10.child !== e10.child)
      throw Error(i(153));
    if (null !== t10.child) {
      for (n10 = r_(e10 = t10.child, e10.pendingProps), t10.child = n10, n10.return = t10; null !== e10.sibling; )
        e10 = e10.sibling, (n10 = n10.sibling = r_(e10, e10.pendingProps)).return = t10;
      n10.sibling = null;
    }
    return t10.child;
  }
  function im(e10, t10) {
    return 0 != (e10.lanes & t10) || !!(null !== (e10 = e10.dependencies) && lo(e10));
  }
  function ih(e10, t10, n10) {
    if (null !== e10)
      if (e10.memoizedProps !== t10.pendingProps)
        oq = true;
      else {
        if (!im(e10, n10) && 0 == (128 & t10.flags))
          return oq = false, function(e11, t11, n11) {
            switch (t11.tag) {
              case 3:
                el(t11, t11.stateNode.containerInfo), lt(t11, lm, e11.memoizedState.cache), r6();
                break;
              case 27:
              case 5:
                eo(t11);
                break;
              case 4:
                el(t11, t11.stateNode.containerInfo);
                break;
              case 10:
                lt(t11, t11.type, t11.memoizedProps.value);
                break;
              case 31:
                if (null !== t11.memoizedState)
                  return t11.flags |= 128, ar(t11), null;
                break;
              case 13:
                var r11 = t11.memoizedState;
                if (null !== r11) {
                  if (null !== r11.dehydrated)
                    return an(t11), t11.flags |= 128, null;
                  r11 = la(e11, t11, n11, false);
                  var l11 = t11.child.childLanes;
                  if (r11 || 0 != (n11 & l11))
                    return it(e11, t11, n11);
                  return an(t11), null !== (e11 = ip(e11, t11, n11)) ? e11.sibling : null;
                }
                an(t11);
                break;
              case 19:
                if (128 & t11.flags)
                  return ic(e11, t11, n11);
                if (l11 = 0 != (128 & e11.flags), (r11 = 0 != (n11 & t11.childLanes)) || (la(e11, t11, n11, false), r11 = 0 != (n11 & t11.childLanes)), l11) {
                  if (r11)
                    return ic(e11, t11, n11);
                  t11.flags |= 128;
                }
                if (null !== (l11 = t11.memoizedState) && (l11.rendering = null, l11.tail = null, l11.lastEffect = null), au(t11, ai.current), !r11)
                  return null;
                break;
              case 22:
                return t11.lanes = 0, oZ(e11, t11, n11, t11.pendingProps);
              case 24:
                lt(t11, lm, e11.memoizedState.cache);
            }
            return ip(e11, t11, n11);
          }(e10, t10, n10);
        oq = 0 != (131072 & e10.flags);
      }
    else
      oq = false, rX && 0 != (1048576 & t10.flags) && rW(t10, rA, t10.index);
    switch (t10.lanes = 0, t10.tag) {
      case 16:
        e: {
          var r10 = t10.pendingProps;
          if (e10 = lI(t10.elementType), t10.type = e10, "function" == typeof e10)
            rN(e10) ? (r10 = oR(e10, r10), t10.tag = 1, t10 = o5(null, t10, e10, r10, n10)) : (t10.tag = 0, t10 = o4(null, t10, e10, r10, n10));
          else {
            if (null != e10) {
              var l10 = e10.$$typeof;
              if (l10 === L) {
                t10.tag = 11, t10 = oY(null, t10, e10, r10, n10);
                break e;
              }
              if (l10 === I) {
                t10.tag = 14, t10 = oG(null, t10, e10, r10, n10);
                break e;
              }
              if (l10 === O) {
                t10.tag = 10, t10.type = e10, t10 = id(null, t10, n10);
                break e;
              }
            }
            throw Error(i(306, t10 = function e11(t11) {
              if (null == t11)
                return null;
              if ("function" == typeof t11)
                return t11.$$typeof === B ? null : t11.displayName || t11.name || null;
              if ("string" == typeof t11)
                return t11;
              switch (t11) {
                case C:
                  return "Fragment";
                case P:
                  return "Profiler";
                case T:
                  return "StrictMode";
                case D:
                  return "Suspense";
                case F:
                  return "SuspenseList";
                case R:
                  return "Activity";
                case $:
                  return "ViewTransition";
              }
              if ("object" == typeof t11)
                switch (t11.$$typeof) {
                  case _:
                    return "Portal";
                  case O:
                    return t11.displayName || "Context";
                  case z:
                    return (t11._context.displayName || "Context") + ".Consumer";
                  case L:
                    var n11 = t11.render;
                    return (t11 = t11.displayName) || (t11 = "" !== (t11 = n11.displayName || n11.name || "") ? "ForwardRef(" + t11 + ")" : "ForwardRef"), t11;
                  case I:
                    return null !== (n11 = t11.displayName || null) ? n11 : e11(t11.type) || "Memo";
                  case M:
                    n11 = t11._payload, t11 = t11._init;
                    try {
                      return e11(t11(n11));
                    } catch (e12) {
                    }
                }
              return null;
            }(e10) || e10, ""));
          }
        }
        return t10;
      case 0:
        return o4(e10, t10, t10.type, t10.pendingProps, n10);
      case 1:
        return l10 = oR(r10 = t10.type, t10.pendingProps), o5(e10, t10, r10, l10, n10);
      case 3:
        e: {
          if (el(t10, t10.stateNode.containerInfo), null === e10)
            throw Error(i(387));
          r10 = t10.pendingProps;
          var a10 = t10.memoizedState;
          l10 = a10.element, lY(e10, t10), l2(t10, r10, null, n10);
          var o10 = t10.memoizedState;
          if (lt(t10, lm, r10 = o10.cache), r10 !== a10.cache && ll(t10, [lm], n10, true), l1(), r10 = o10.element, a10.isDehydrated)
            if (a10 = { element: r10, isDehydrated: false, cache: o10.cache }, t10.updateQueue.baseState = a10, t10.memoizedState = a10, 256 & t10.flags) {
              t10 = o8(e10, t10, r10, n10);
              break e;
            } else if (r10 !== l10) {
              r8(l10 = rF(Error(i(424)), t10)), t10 = o8(e10, t10, r10, n10);
              break e;
            } else
              for (rG = c7((e10 = 9 === (e10 = t10.stateNode.containerInfo).nodeType ? e10.body : "HTML" === e10.nodeName ? e10.ownerDocument.body : e10).firstChild), rY = t10, rX = true, rZ = null, rJ = true, n10 = lQ(t10, null, r10, n10), t10.child = n10; n10; )
                n10.flags = -3 & n10.flags | 134221824, n10 = n10.sibling;
          else {
            if (r6(), r10 === l10) {
              t10 = ip(e10, t10, n10);
              break e;
            }
            oK(e10, t10, r10, n10);
          }
          t10 = t10.child;
        }
        return t10;
      case 26:
        return o3(e10, t10), null === e10 ? (n10 = fd(t10.type, null, t10.pendingProps, null)) ? t10.memoizedState = n10 : rX || (t10.stateNode = cw(t10.type, t10.pendingProps, en.current, t10)) : t10.memoizedState = fd(t10.type, e10.memoizedProps, t10.pendingProps, e10.memoizedState), null;
      case 27:
        return eo(t10), null === e10 && rX && (r10 = t10.stateNode = fr(t10.type, t10.pendingProps, en.current), rY = t10, rJ = true, l10 = rG, cz(t10.type) ? (fe = l10, rG = c7(r10.firstChild)) : rG = l10), oK(e10, t10, t10.pendingProps.children, n10), o3(e10, t10), null === e10 && (t10.flags |= 4194304), t10.child;
      case 5:
        return null === e10 && rX && ((l10 = r10 = rG) && (null !== (r10 = function(e11, t11, n11, r11) {
          for (; 1 === e11.nodeType; ) {
            if (e11.nodeName.toLowerCase() !== t11.toLowerCase()) {
              if (!r11 && ("INPUT" !== e11.nodeName || "hidden" !== e11.type))
                break;
            } else if (r11) {
              if (!e11[e3])
                switch (t11) {
                  case "meta":
                    if (!e11.hasAttribute("itemprop"))
                      break;
                    return e11;
                  case "link":
                    if ("stylesheet" === (l11 = e11.getAttribute("rel")) && e11.hasAttribute("data-precedence") || l11 !== n11.rel || e11.getAttribute("href") !== (null == n11.href || "" === n11.href ? null : n11.href) || e11.getAttribute("crossorigin") !== (null == n11.crossOrigin ? null : n11.crossOrigin) || e11.getAttribute("title") !== (null == n11.title ? null : n11.title))
                      break;
                    return e11;
                  case "style":
                    if (e11.hasAttribute("data-precedence"))
                      break;
                    return e11;
                  case "script":
                    if (((l11 = e11.getAttribute("src")) !== (null == n11.src ? null : n11.src) || e11.getAttribute("type") !== (null == n11.type ? null : n11.type) || e11.getAttribute("crossorigin") !== (null == n11.crossOrigin ? null : n11.crossOrigin)) && l11 && e11.hasAttribute("async") && !e11.hasAttribute("itemprop"))
                      break;
                    return e11;
                  default:
                    return e11;
                }
            } else {
              if ("input" !== t11 || "hidden" !== e11.type)
                return e11;
              var l11 = null == n11.name ? null : "" + n11.name;
              if ("hidden" === n11.type && e11.getAttribute("name") === l11)
                return e11;
            }
            if (null === (e11 = c7(e11.nextSibling)))
              break;
          }
          return null;
        }(r10, t10.type, t10.pendingProps, rJ)) ? (t10.stateNode = r10, rY = t10, rG = c7(r10.firstChild), rJ = false, l10 = true) : l10 = false), l10 || r1(t10)), eo(t10), l10 = t10.type, a10 = t10.pendingProps, o10 = null !== e10 ? e10.memoizedProps : null, r10 = a10.children, cS(l10, a10) ? r10 = null : null !== o10 && cS(l10, o10) && (t10.flags |= 32), null !== t10.memoizedState && (fM._currentValue = l10 = ax(e10, t10, aC, null, null, n10)), o3(e10, t10), oK(e10, t10, r10, n10), t10.child;
      case 6:
        return null === e10 && rX && ((e10 = n10 = rG) && (null !== (n10 = function(e11, t11, n11) {
          if ("" === t11)
            return null;
          for (; 3 !== e11.nodeType; )
            if ((1 !== e11.nodeType || "INPUT" !== e11.nodeName || "hidden" !== e11.type) && !n11 || null === (e11 = c7(e11.nextSibling)))
              return null;
          return e11;
        }(n10, t10.pendingProps, rJ)) ? (t10.stateNode = n10, rY = t10, rG = null, e10 = true) : e10 = false), e10 || r1(t10)), null;
      case 13:
        return it(e10, t10, n10);
      case 4:
        return el(t10, t10.stateNode.containerInfo), r10 = t10.pendingProps, null === e10 ? t10.child = lW(t10, null, r10, n10) : oK(e10, t10, r10, n10), t10.child;
      case 11:
        return oY(e10, t10, t10.type, t10.pendingProps, n10);
      case 7:
        return r10 = t10.pendingProps, o3(e10, t10), oK(e10, t10, r10, n10), t10.child;
      case 8:
      case 12:
        return oK(e10, t10, t10.pendingProps.children, n10), t10.child;
      case 10:
        return id(e10, t10, n10);
      case 9:
        return l10 = t10.type._context, r10 = t10.pendingProps.children, li(t10), r10 = r10(l10 = lu(l10)), t10.flags |= 1, oK(e10, t10, r10, n10), t10.child;
      case 14:
        return oG(e10, t10, t10.type, t10.pendingProps, n10);
      case 15:
        return oX(e10, t10, t10.type, t10.pendingProps, n10);
      case 19:
        return ic(e10, t10, n10);
      case 31:
        var u10 = e10, s10 = t10, c10 = n10, f10 = s10.pendingProps, d2 = 0 != (128 & s10.flags);
        if (s10.flags &= -129, null === u10) {
          if (rX) {
            if ("hidden" === f10.mode)
              return u10 = o1(s10, f10), s10.lanes = 536870912, u10.memoizedState = { baseLanes: 0, cachePool: null }, oJ(null, u10);
            if (ar(s10), (u10 = rG) ? null !== (u10 = null !== (u10 = c5(u10, rJ)) && "&" === u10.data ? u10 : null) && (s10.memoizedState = { dehydrated: u10, treeContext: null !== rH ? { id: rj, overflow: rV } : null, retryLane: 536870912, hydrationErrors: null }, (c10 = rO(u10)).return = s10, s10.child = c10, rY = s10, rG = null) : u10 = null, null === u10)
              throw r1(s10);
            return s10.lanes = 536870912, null;
          }
          return o1(s10, f10);
        }
        var p2 = u10.memoizedState;
        if (null !== p2) {
          var m2 = p2.dehydrated;
          if (ar(s10), d2)
            if (256 & s10.flags)
              s10.flags &= -257, s10 = o2(u10, s10, c10);
            else if (null !== s10.memoizedState)
              s10.child = u10.child, s10.flags |= 128, s10 = null;
            else
              throw Error(i(558));
          else if (oq || la(u10, s10, c10, false), d2 = 0 != (c10 & u10.childLanes), oq || d2) {
            if (null === l6.current) {
              if (null !== (f10 = uD) && 0 !== (m2 = eB(f10, c10)) && m2 !== p2.retryLane)
                throw p2.retryLane = m2, rb(u10, m2), si(f10, u10, m2), oQ;
              sy();
            }
            s10 = o2(u10, s10, c10);
          } else
            u10 = p2.treeContext, rG = c7(m2.nextSibling), rY = s10, rX = true, rZ = null, rJ = false, null !== u10 && rK(s10, u10), s10 = o1(s10, f10), s10.flags |= 134221824;
          return s10;
        }
        return (u10 = r_(u10.child, { mode: f10.mode, children: f10.children })).ref = s10.ref, s10.child = u10, u10.return = s10, u10;
      case 22:
        return oZ(e10, t10, n10, t10.pendingProps);
      case 24:
        return li(t10), r10 = lu(lm), null === e10 ? (null === (l10 = l_()) && (l10 = uD, a10 = lh(), l10.pooledCache = a10, a10.refCount++, null !== a10 && (l10.pooledCacheLanes |= n10), l10 = a10), t10.memoizedState = { parent: r10, cache: l10 }, lK(t10), lt(t10, lm, l10)) : (0 != (e10.lanes & n10) && (lY(e10, t10), l2(t10, null, null, n10), l1()), l10 = e10.memoizedState, a10 = t10.memoizedState, l10.parent !== r10 ? (l10 = { parent: r10, cache: r10 }, t10.memoizedState = l10, 0 === t10.lanes && (t10.memoizedState = t10.updateQueue.baseState = l10), lt(t10, lm, r10)) : (lt(t10, lm, r10 = a10.cache), r10 !== l10.cache && ll(t10, [lm], n10, true))), oK(e10, t10, t10.pendingProps.children, n10), t10.child;
      case 30:
        return null === t10.stateNode && (t10.stateNode = { autoName: null, paired: null, clones: null, ref: null }), null != (r10 = t10.pendingProps).name && "auto" !== r10.name ? t10.flags |= null === e10 ? 18882560 : 18874368 : rX && rQ(t10), null !== e10 && e10.memoizedProps.name !== r10.name ? t10.flags |= 4194816 : o3(e10, t10), oK(e10, t10, r10.children, n10), t10.child;
      case 29:
        throw t10.pendingProps;
    }
    throw Error(i(156, t10.tag));
  }
  function ig(e10) {
    e10.flags |= 4;
  }
  function iv(e10, t10, n10, r10, l10) {
    var a10;
    if ((a10 = 0 != (32 & e10.mode)) && (a10 = null === n10 ? fN(t10, r10) : fN(t10, r10) && (r10.src !== n10.src || r10.srcSet !== n10.srcSet)), a10) {
      if (e10.flags |= 16777216, (335544128 & l10) === l10)
        if (e10.stateNode.complete)
          e10.flags |= 8192;
        else if (sh())
          e10.flags |= 8192;
        else
          throw lM = lL, lz;
    } else
      e10.flags &= -16777217;
  }
  function iy(e10, t10) {
    if ("stylesheet" !== t10.type || 0 != (4 & t10.state.loading))
      e10.flags &= -16777217;
    else if (e10.flags |= 16777216, !f_(t10))
      if (sh())
        e10.flags |= 8192;
      else
        throw lM = lL, lz;
  }
  function ib(e10, t10) {
    null !== t10 && (e10.flags |= 4), 16384 & e10.flags && (t10 = 22 !== e10.tag ? eU() : 536870912, e10.lanes |= t10, uq |= t10);
  }
  function ik(e10, t10) {
    if (!rX)
      switch (e10.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var n10 = e10.tail, r10 = null; null !== n10; )
            null !== n10.alternate && (r10 = n10), n10 = n10.sibling;
          null === r10 ? t10 || null === e10.tail ? e10.tail = null : e10.tail.sibling = null : r10.sibling = null;
          break;
        default:
          for (t10 = e10.tail, n10 = null; null !== t10; )
            null !== t10.alternate && (n10 = t10), t10 = t10.sibling;
          null === n10 ? e10.tail = null : n10.sibling = null;
      }
  }
  function iw(e10) {
    var t10 = null !== e10.alternate && e10.alternate.child === e10.child, n10 = 0, r10 = 0;
    if (t10)
      for (var l10 = e10.child; null !== l10; )
        n10 |= l10.lanes | l10.childLanes, r10 |= 1206910976 & l10.subtreeFlags, r10 |= 1206910976 & l10.flags, l10.return = e10, l10 = l10.sibling;
    else
      for (l10 = e10.child; null !== l10; )
        n10 |= l10.lanes | l10.childLanes, r10 |= l10.subtreeFlags, r10 |= l10.flags, l10.return = e10, l10 = l10.sibling;
    return e10.subtreeFlags |= r10, e10.childLanes = n10, t10;
  }
  function iS(e10, t10) {
    switch (rq(t10), t10.tag) {
      case 3:
        ln(lm), ea();
        break;
      case 26:
      case 27:
      case 5:
        ei(t10);
        break;
      case 4:
        ea();
        break;
      case 31:
        null !== t10.memoizedState && ao(t10);
        break;
      case 13:
        ao(t10);
        break;
      case 19:
        as(t10);
        break;
      case 10:
        ln(t10.type);
        break;
      case 22:
      case 23:
        ao(t10), l7(), null !== e10 && Z(lN);
        break;
      case 24:
        ln(lm);
    }
  }
  function iE(e10, t10) {
    try {
      var n10 = t10.updateQueue, r10 = null !== n10 ? n10.lastEffect : null;
      if (null !== r10) {
        var l10 = r10.next;
        n10 = l10;
        do {
          if ((n10.tag & e10) === e10) {
            r10 = void 0;
            var a10 = n10.create;
            n10.inst.destroy = r10 = a10();
          }
          n10 = n10.next;
        } while (n10 !== l10);
      }
    } catch (e11) {
      sI(t10, t10.return, e11);
    }
  }
  function ix(e10, t10, n10) {
    try {
      var r10 = t10.updateQueue, l10 = null !== r10 ? r10.lastEffect : null;
      if (null !== l10) {
        var a10 = l10.next;
        r10 = a10;
        do {
          if ((r10.tag & e10) === e10) {
            var o10 = r10.inst, i10 = o10.destroy;
            if (void 0 !== i10) {
              o10.destroy = void 0, l10 = t10;
              try {
                i10();
              } catch (e11) {
                sI(l10, n10, e11);
              }
            }
          }
          r10 = r10.next;
        } while (r10 !== a10);
      }
    } catch (e11) {
      sI(t10, t10.return, e11);
    }
  }
  function iN(e10) {
    var t10 = e10.updateQueue;
    if (null !== t10) {
      var n10 = e10.stateNode;
      try {
        l4(t10, n10);
      } catch (t11) {
        sI(e10, e10.return, t11);
      }
    }
  }
  function i_(e10, t10, n10) {
    n10.props = oR(e10.type, e10.memoizedProps), n10.state = e10.memoizedState;
    try {
      n10.componentWillUnmount();
    } catch (n11) {
      sI(e10, t10, n11);
    }
  }
  function iC(e10, t10) {
    try {
      var n10 = e10.ref;
      if (null !== n10) {
        switch (e10.tag) {
          case 26:
          case 27:
          case 5:
            var r10 = e10.stateNode;
            break;
          case 30:
            var l10 = e10.stateNode, a10 = rs(e10.memoizedProps, l10);
            (null === l10.ref || l10.ref.name !== a10) && (l10.ref = c$(a10)), r10 = l10.ref;
            break;
          case 7:
            if (null === e10.stateNode) {
              var o10 = new cH(e10);
              d(e10.child, false, c2, o10, void 0, void 0), e10.stateNode = o10;
            }
            r10 = e10.stateNode;
            break;
          default:
            r10 = e10.stateNode;
        }
        "function" == typeof n10 ? e10.refCleanup = n10(r10) : n10.current = r10;
      }
    } catch (n11) {
      sI(e10, t10, n11);
    }
  }
  function iT(e10, t10) {
    var n10 = e10.ref, r10 = e10.refCleanup;
    if (null !== n10)
      if ("function" == typeof r10)
        try {
          r10();
        } catch (n11) {
          sI(e10, t10, n11);
        } finally {
          e10.refCleanup = null, null != (e10 = e10.alternate) && (e10.refCleanup = null);
        }
      else if ("function" == typeof n10)
        try {
          n10(null);
        } catch (n11) {
          sI(e10, t10, n11);
        }
      else
        n10.current = null;
  }
  function iP(e10, t10) {
    if ((5 === e10.tag || 27 === e10.tag || 6 === e10.tag) && null === e10.alternate && null !== t10)
      for (var n10 = 0; n10 < t10.length; n10++)
        c4(e10.stateNode, t10[n10]);
  }
  function iz(e10) {
    for (var t10 = e10.return; null !== t10 && (iD(t10) && c4(e10.stateNode, t10.stateNode), !iL(t10)); )
      t10 = t10.return;
  }
  function iO(e10) {
    for (var t10 = e10.return; null !== t10 && (iD(t10) && function(e11, t11) {
      var n10 = t11._eventListeners;
      if (null !== n10)
        for (var r10 = 0; r10 < n10.length; r10++) {
          var l10 = n10[r10];
          e11.removeEventListener(l10.type, l10.attachedListener, cB(l10.optionsOrUseCapture));
        }
      3 !== e11.nodeType && (null !== (n10 = t11._observers) && n10.forEach(function(n11) {
        "string" == typeof n11.rootMargin ? (cZ.push({ fragmentInstance: t11, observer: n11, instance: e11 }), cJ || (cJ = true, function(e12) {
          cC(function() {
            cC(function(t12) {
              return e12(t12);
            });
          });
        }(function() {
          cJ = false;
          var e12 = cZ;
          cZ = [];
          for (var t12 = 0; t12 < e12.length; t12++) {
            var n12 = e12[t12];
            n12.observer.unobserve(n12.instance);
          }
        }))) : n11.unobserve(e11);
      }), null != e11.reactFragments && e11.reactFragments.delete(t11));
    }(e10.stateNode, t10.stateNode), !iL(t10)); )
      t10 = t10.return;
  }
  function iL(e10) {
    return 5 === e10.tag || 3 === e10.tag || 27 === e10.tag;
  }
  function iD(e10) {
    return e10 && 7 === e10.tag && null !== e10.stateNode;
  }
  function iF(e10) {
    var t10 = e10.type, n10 = e10.memoizedProps, r10 = e10.stateNode;
    try {
      switch (t10) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          n10.autoFocus && r10.focus();
          break;
        case "img":
          n10.src ? r10.src = n10.src : n10.srcSet && (r10.srcset = n10.srcSet);
      }
    } catch (t11) {
      sI(e10, e10.return, t11);
    }
  }
  function iI(e10, t10, n10) {
    try {
      var r10 = e10.stateNode;
      (function(e11, t11, n11, r11) {
        switch (t11) {
          case "div":
          case "span":
          case "svg":
          case "path":
          case "a":
          case "g":
          case "p":
          case "li":
            break;
          case "input":
            var l10 = null, a10 = null, o10 = null, u10 = null, s10 = null, c10 = null, f10 = null;
            for (m2 in n11) {
              var d2 = n11[m2];
              if (n11.hasOwnProperty(m2) && null != d2)
                switch (m2) {
                  case "checked":
                  case "value":
                    break;
                  case "defaultValue":
                    s10 = d2;
                  default:
                    r11.hasOwnProperty(m2) || cf(e11, t11, m2, null, r11, d2);
                }
            }
            for (var p2 in r11) {
              var m2 = r11[p2];
              if (d2 = n11[p2], r11.hasOwnProperty(p2) && (null != m2 || null != d2))
                switch (p2) {
                  case "type":
                    m2 !== d2 && (ts = true), a10 = m2;
                    break;
                  case "name":
                    m2 !== d2 && (ts = true), l10 = m2;
                    break;
                  case "checked":
                    m2 !== d2 && (ts = true), c10 = m2;
                    break;
                  case "defaultChecked":
                    m2 !== d2 && (ts = true), f10 = m2;
                    break;
                  case "value":
                    m2 !== d2 && (ts = true), o10 = m2;
                    break;
                  case "defaultValue":
                    m2 !== d2 && (ts = true), u10 = m2;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    if (null != m2)
                      throw Error(i(137, t11));
                    break;
                  default:
                    m2 !== d2 && cf(e11, t11, p2, m2, r11, d2);
                }
            }
            tk(e11, o10, u10, s10, c10, f10, a10, l10);
            return;
          case "select":
            for (a10 in m2 = o10 = u10 = p2 = null, n11)
              if (s10 = n11[a10], n11.hasOwnProperty(a10) && null != s10)
                switch (a10) {
                  case "value":
                    break;
                  case "multiple":
                    m2 = s10;
                  default:
                    r11.hasOwnProperty(a10) || cf(e11, t11, a10, null, r11, s10);
                }
            for (l10 in r11)
              if (a10 = r11[l10], s10 = n11[l10], r11.hasOwnProperty(l10) && (null != a10 || null != s10))
                switch (l10) {
                  case "value":
                    a10 !== s10 && (ts = true), p2 = a10;
                    break;
                  case "defaultValue":
                    a10 !== s10 && (ts = true), u10 = a10;
                    break;
                  case "multiple":
                    a10 !== s10 && (ts = true), o10 = a10;
                  default:
                    a10 !== s10 && cf(e11, t11, l10, a10, r11, s10);
                }
            t11 = u10, n11 = o10, r11 = m2, null != p2 ? tE(e11, !!n11, p2, false) : !!r11 != !!n11 && (null != t11 ? tE(e11, !!n11, t11, true) : tE(e11, !!n11, n11 ? [] : "", false));
            return;
          case "textarea":
            for (u10 in m2 = p2 = null, n11)
              if (l10 = n11[u10], n11.hasOwnProperty(u10) && null != l10 && !r11.hasOwnProperty(u10))
                switch (u10) {
                  case "value":
                  case "children":
                    break;
                  default:
                    cf(e11, t11, u10, null, r11, l10);
                }
            for (o10 in r11)
              if (l10 = r11[o10], a10 = n11[o10], r11.hasOwnProperty(o10) && (null != l10 || null != a10))
                switch (o10) {
                  case "value":
                    l10 !== a10 && (ts = true), p2 = l10;
                    break;
                  case "defaultValue":
                    l10 !== a10 && (ts = true), m2 = l10;
                    break;
                  case "children":
                    break;
                  case "dangerouslySetInnerHTML":
                    if (null != l10)
                      throw Error(i(91));
                    break;
                  default:
                    l10 !== a10 && cf(e11, t11, o10, l10, r11, a10);
                }
            tx(e11, p2, m2);
            return;
          case "option":
            for (var h2 in n11)
              p2 = n11[h2], n11.hasOwnProperty(h2) && null != p2 && !r11.hasOwnProperty(h2) && ("selected" === h2 ? e11.selected = false : cf(e11, t11, h2, null, r11, p2));
            for (s10 in r11)
              p2 = r11[s10], m2 = n11[s10], r11.hasOwnProperty(s10) && p2 !== m2 && (null != p2 || null != m2) && ("selected" === s10 ? (p2 !== m2 && (ts = true), e11.selected = p2 && "function" != typeof p2 && "symbol" != typeof p2) : cf(e11, t11, s10, p2, r11, m2));
            return;
          case "img":
          case "link":
          case "area":
          case "base":
          case "br":
          case "col":
          case "embed":
          case "hr":
          case "keygen":
          case "meta":
          case "param":
          case "source":
          case "track":
          case "wbr":
          case "menuitem":
            for (var g2 in n11)
              p2 = n11[g2], n11.hasOwnProperty(g2) && null != p2 && !r11.hasOwnProperty(g2) && cf(e11, t11, g2, null, r11, p2);
            for (c10 in r11)
              if (p2 = r11[c10], m2 = n11[c10], r11.hasOwnProperty(c10) && p2 !== m2 && (null != p2 || null != m2))
                switch (c10) {
                  case "children":
                  case "dangerouslySetInnerHTML":
                    if (null != p2)
                      throw Error(i(137, t11));
                    break;
                  default:
                    cf(e11, t11, c10, p2, r11, m2);
                }
            return;
          default:
            if (tz(t11)) {
              for (var v2 in n11)
                p2 = n11[v2], n11.hasOwnProperty(v2) && void 0 !== p2 && !r11.hasOwnProperty(v2) && cd(e11, t11, v2, void 0, r11, p2);
              for (f10 in r11)
                p2 = r11[f10], m2 = n11[f10], r11.hasOwnProperty(f10) && p2 !== m2 && (void 0 !== p2 || void 0 !== m2) && cd(e11, t11, f10, p2, r11, m2);
              return;
            }
        }
        for (var y2 in n11)
          p2 = n11[y2], n11.hasOwnProperty(y2) && null != p2 && !r11.hasOwnProperty(y2) && cf(e11, t11, y2, null, r11, p2);
        for (d2 in r11)
          p2 = r11[d2], m2 = n11[d2], r11.hasOwnProperty(d2) && p2 !== m2 && (null != p2 || null != m2) && cf(e11, t11, d2, p2, r11, m2);
      })(r10, e10.type, n10, t10), r10[eX] = t10;
    } catch (t11) {
      sI(e10, e10.return, t11);
    }
  }
  function iM(e10) {
    return 5 === e10.tag || 3 === e10.tag || 26 === e10.tag || 27 === e10.tag && cz(e10.type) || 4 === e10.tag;
  }
  function iR(e10) {
    e:
      for (; ; ) {
        for (; null === e10.sibling; ) {
          if (null === e10.return || iM(e10.return))
            return null;
          e10 = e10.return;
        }
        for (e10.sibling.return = e10.return, e10 = e10.sibling; 5 !== e10.tag && 6 !== e10.tag && 18 !== e10.tag; ) {
          if (27 === e10.tag && cz(e10.type) || 2 & e10.flags || null === e10.child || 4 === e10.tag)
            continue e;
          e10.child.return = e10, e10 = e10.child;
        }
        if (!(2 & e10.flags))
          return e10.stateNode;
      }
  }
  function iA(e10, t10, n10, r10) {
    var l10 = e10.tag;
    if (5 === l10 || 6 === l10)
      l10 = e10.stateNode, t10 ? n10.insertBefore(l10, t10) : n10.appendChild(l10), iP(e10, r10), ts = true;
    else if (4 !== l10 && (27 === l10 && (iP(e10, r10), r10 = null, cz(e10.type) && (n10 = e10.stateNode)), null !== (e10 = e10.child)))
      for (iA(e10, t10, n10, r10), e10 = e10.sibling; null !== e10; )
        iA(e10, t10, n10, r10), e10 = e10.sibling;
  }
  function iU(e10) {
    var t10 = e10.stateNode, n10 = e10.memoizedProps;
    try {
      for (var r10 = e10.type, l10 = t10.attributes; l10.length; )
        t10.removeAttributeNode(l10[0]);
      cp(t10, r10, n10), t10[eG] = e10, t10[eX] = n10;
    } catch (t11) {
      sI(e10, e10.return, t11);
    }
  }
  var i$ = false, iH = null;
  function ij(e10) {
    (30 === e10.tag || 0 != (33554432 & e10.subtreeFlags)) && (i$ = true);
  }
  var iV = null;
  function iB() {
    var e10 = iV;
    return iV = null, e10;
  }
  var iW = 0;
  function iQ(e10, t10, n10, r10, l10) {
    return iW = 0, function e11(t11, n11, r11, l11, a10) {
      for (var o10 = false; null !== t11; ) {
        if (5 === t11.tag) {
          var i10 = t11.stateNode;
          if (null !== l11) {
            var u10 = cM(i10);
            l11.push(u10), u10.view && (o10 = true);
          } else
            o10 || cM(i10).view && (o10 = true);
          i$ = true, cD(i10, 0 === iW ? n11 : n11 + "_" + iW, r11), iW++;
        } else
          (22 !== t11.tag || null === t11.memoizedState) && (30 === t11.tag && a10 || e11(t11.child, n11, r11, l11, a10) && (o10 = true));
        t11 = t11.sibling;
      }
      return o10;
    }(e10.child, t10, n10, r10, l10);
  }
  function iq(e10, t10) {
    for (; null !== e10; )
      5 === e10.tag ? cF(e10.stateNode, e10.memoizedProps) : (22 !== e10.tag || null === e10.memoizedState) && (30 === e10.tag && t10 || iq(e10.child, t10)), e10 = e10.sibling;
  }
  function iK(e10) {
    if (0 != (18874368 & e10.subtreeFlags))
      for (e10 = e10.child; null !== e10; ) {
        if ((22 !== e10.tag || null === e10.memoizedState) && (iK(e10), 30 === e10.tag && 0 != (18874368 & e10.flags) && e10.stateNode.paired)) {
          var t10 = e10.memoizedProps;
          if (null == t10.name || "auto" === t10.name)
            throw Error(i(544));
          var n10 = t10.name;
          "none" !== (t10 = rf(t10.default, t10.share)) && (iQ(e10, n10, t10, null, false) || iq(e10.child, false));
        }
        e10 = e10.sibling;
      }
  }
  function iY(e10, t10) {
    if (30 === e10.tag) {
      var n10 = e10.stateNode, r10 = e10.memoizedProps, l10 = rs(r10, n10), a10 = rf(r10.default, n10.paired ? r10.share : r10.enter);
      "none" !== a10 ? iQ(e10, l10, a10, null, false) ? (iK(e10), n10.paired || t10 || so(e10, r10.onEnter)) : iq(e10.child, false) : iK(e10);
    } else if (0 != (33554432 & e10.subtreeFlags))
      for (e10 = e10.child; null !== e10; )
        iY(e10, t10), e10 = e10.sibling;
    else
      iK(e10);
  }
  function iG(e10) {
    if (null !== iH && 0 !== iH.size) {
      var t10 = iH;
      if (0 != (18874368 & e10.subtreeFlags))
        for (e10 = e10.child; null !== e10; ) {
          if (22 !== e10.tag || null === e10.memoizedState) {
            if (30 === e10.tag && 0 != (18874368 & e10.flags)) {
              var n10 = e10.memoizedProps, r10 = n10.name;
              if (null != r10 && "auto" !== r10) {
                var l10 = t10.get(r10);
                if (void 0 !== l10) {
                  var a10 = rf(n10.default, n10.share);
                  if ("none" !== a10 && (iQ(e10, r10, a10, null, false) ? (l10.paired = a10 = e10.stateNode, a10.paired = l10, so(e10, n10.onShare)) : iq(e10.child, false)), t10.delete(r10), 0 === t10.size)
                    break;
                }
              }
            }
            iG(e10);
          }
          e10 = e10.sibling;
        }
    }
  }
  function iX(e10) {
    if (30 === e10.tag) {
      var t10 = e10.memoizedProps, n10 = rs(t10, e10.stateNode), r10 = null !== iH ? iH.get(n10) : void 0, l10 = rf(t10.default, void 0 !== r10 ? t10.share : t10.exit);
      "none" !== l10 && (iQ(e10, n10, l10, null, false) ? void 0 !== r10 ? (r10.paired = l10 = e10.stateNode, l10.paired = r10, iH.delete(n10), so(e10, t10.onShare)) : so(e10, t10.onExit) : iq(e10.child, false)), null !== iH && iG(e10);
    } else if (0 != (33554432 & e10.subtreeFlags))
      for (e10 = e10.child; null !== e10; )
        iX(e10), e10 = e10.sibling;
    else
      null !== iH && iG(e10);
  }
  function iZ(e10) {
    if (0 != (18874368 & e10.subtreeFlags))
      for (e10 = e10.child; null !== e10; ) {
        if (22 !== e10.tag || null === e10.memoizedState) {
          if (30 === e10.tag && 0 != (18874368 & e10.flags)) {
            var t10 = e10.stateNode;
            null !== t10.paired && (t10.paired = null, iq(e10.child, false));
          }
          iZ(e10);
        }
        e10 = e10.sibling;
      }
  }
  function iJ(e10) {
    if (30 === e10.tag)
      e10.stateNode.paired = null, iq(e10.child, false), iZ(e10);
    else if (0 != (33554432 & e10.subtreeFlags))
      for (e10 = e10.child; null !== e10; )
        iJ(e10), e10 = e10.sibling;
    else
      iZ(e10);
  }
  function i0(e10, t10, n10, r10, l10, a10, o10) {
    for (var i10 = false; null !== t10; ) {
      if (5 === t10.tag) {
        var u10 = t10.stateNode;
        if (null !== a10 && iW < a10.length) {
          var s10, c10 = a10[iW], f10 = cM(u10);
          if ((c10.view || f10.view) && (i10 = true), s10 = 0 == (4 & e10.flags))
            if (f10.clip)
              s10 = true;
            else {
              s10 = c10.rect;
              var d2 = f10.rect;
              s10 = s10.y !== d2.y || s10.x !== d2.x || s10.height !== d2.height || s10.width !== d2.width;
            }
          s10 && (e10.flags |= 4), f10.abs ? f10 = !c10.abs : (c10 = c10.rect, f10 = f10.rect, f10 = c10.height !== f10.height || c10.width !== f10.width), f10 && (e10.flags |= 32);
        } else
          e10.flags |= 32;
        0 != (4 & e10.flags) && cD(u10, 0 === iW ? n10 : n10 + "_" + iW, l10), i10 && 0 != (4 & e10.flags) || (null === iV && (iV = []), iV.push(u10, 0 === iW ? r10 : r10 + "_" + iW, t10.memoizedProps)), iW++;
      } else
        (22 !== t10.tag || null === t10.memoizedState) && (30 === t10.tag && o10 ? e10.flags |= 32 & t10.flags : i0(e10, t10.child, n10, r10, l10, a10, o10) && (i10 = true));
      t10 = t10.sibling;
    }
    return i10;
  }
  var i1 = false, i2 = false, i3 = false, i4 = false, i6 = "function" == typeof WeakSet ? WeakSet : Set, i5 = null, i8 = false, i9 = false, i7 = false, ue = false;
  function ut(e10) {
    for (; null !== i5; ) {
      var t10 = i5, n10 = e10, r10 = t10.alternate, l10 = t10.flags;
      switch (t10.tag) {
        case 0:
        case 11:
        case 15:
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 1:
          if (0 != (1024 & l10) && null !== r10) {
            n10 = void 0, l10 = r10.memoizedProps, r10 = r10.memoizedState;
            var a10 = t10.stateNode;
            try {
              var o10 = oR(t10.type, l10);
              n10 = a10.getSnapshotBeforeUpdate(o10, r10), a10.__reactInternalSnapshotBeforeUpdate = n10;
            } catch (e11) {
              sI(t10, t10.return, e11);
            }
          }
          break;
        case 3:
          if (0 != (1024 & l10)) {
            if (9 === (n10 = (r10 = t10.stateNode.containerInfo).nodeType))
              c6(r10);
            else if (1 === n10)
              switch (r10.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  c6(r10);
                  break;
                default:
                  r10.textContent = "";
              }
          }
          break;
        case 30:
          n10 && null !== r10 && (n10 = rs(r10.memoizedProps, r10.stateNode), "none" !== (l10 = rf((l10 = t10.memoizedProps).default, l10.update)) && iQ(r10, n10, l10, r10.memoizedState = [], true));
          break;
        default:
          if (0 != (1024 & l10))
            throw Error(i(163));
      }
      if (null !== (r10 = t10.sibling)) {
        r10.return = t10.return, i5 = r10;
        break;
      }
      i5 = t10.return;
    }
  }
  function un(e10, t10, n10) {
    var r10 = n10.flags;
    switch (n10.tag) {
      case 0:
      case 11:
      case 15:
        uv(e10, n10), 4 & r10 && iE(5, n10);
        break;
      case 1:
        if (uv(e10, n10), 4 & r10)
          if (e10 = n10.stateNode, null === t10)
            try {
              e10.componentDidMount();
            } catch (e11) {
              sI(n10, n10.return, e11);
            }
          else {
            var l10 = oR(n10.type, t10.memoizedProps);
            t10 = t10.memoizedState;
            try {
              e10.componentDidUpdate(l10, t10, e10.__reactInternalSnapshotBeforeUpdate);
            } catch (e11) {
              sI(n10, n10.return, e11);
            }
          }
        64 & r10 && iN(n10), 512 & r10 && iC(n10, n10.return);
        break;
      case 3:
        if (uv(e10, n10), 64 & r10 && null !== (e10 = n10.updateQueue)) {
          if (t10 = null, null !== n10.child)
            switch (n10.child.tag) {
              case 27:
              case 5:
              case 1:
                t10 = n10.child.stateNode;
            }
          try {
            l4(e10, t10);
          } catch (e11) {
            sI(n10, n10.return, e11);
          }
        }
        break;
      case 27:
        null === t10 && 4 & r10 && iU(n10);
      case 26:
      case 5:
        uv(e10, n10), null === t10 && 4 & r10 && iF(n10), 512 & r10 && iC(n10, n10.return);
        break;
      case 12:
        uv(e10, n10);
        break;
      case 31:
        uv(e10, n10), 4 & r10 && uu(e10, n10);
        break;
      case 13:
        uv(e10, n10), 4 & r10 && us(e10, n10), 64 & r10 && null !== (e10 = n10.memoizedState) && null !== (e10 = e10.dehydrated) && function(e11, t11) {
          var n11 = e11.ownerDocument;
          if ("$~" === e11.data)
            e11._reactRetry = t11;
          else if ("$?" !== e11.data || "loading" !== n11.readyState)
            t11();
          else {
            var r11 = function() {
              t11(), n11.removeEventListener("DOMContentLoaded", r11);
            };
            n11.addEventListener("DOMContentLoaded", r11), e11._reactRetry = r11;
          }
        }(e10, n10 = sU.bind(null, n10));
        break;
      case 22:
        if (!(r10 = null !== n10.memoizedState || i1)) {
          var a10 = null !== t10 && null !== t10.memoizedState || i2;
          t10 = i1, l10 = i2, i1 = r10, (i2 = a10) && !l10 ? (r10 = 2, 0 != (8772 & n10.subtreeFlags) && (r10 |= 1), function e11(t11, n11, r11) {
            for (r11 = 0 != (8772 & n11.subtreeFlags) ? r11 : -2 & r11, n11 = n11.child; null !== n11; ) {
              var l11 = n11.alternate, a11 = t11, o10 = n11, i10 = o10.flags, u10 = 0 != (1 & r11);
              switch (o10.tag) {
                case 0:
                case 11:
                case 15:
                  e11(a11, o10, r11), iE(4, o10);
                  break;
                case 1:
                  if (e11(a11, o10, r11), "function" == typeof (a11 = (l11 = o10).stateNode).componentDidMount)
                    try {
                      a11.componentDidMount();
                    } catch (e12) {
                      sI(l11, l11.return, e12);
                    }
                  if (null !== (a11 = (l11 = o10).updateQueue)) {
                    var s10 = l11.stateNode;
                    try {
                      var c10 = a11.shared.hiddenCallbacks;
                      if (null !== c10)
                        for (a11.shared.hiddenCallbacks = null, a11 = 0; a11 < c10.length; a11++)
                          l3(c10[a11], s10);
                    } catch (e12) {
                      sI(l11, l11.return, e12);
                    }
                  }
                  u10 && 64 & i10 && iN(o10), iC(o10, o10.return);
                  break;
                case 27:
                  0 != (2 & r11) && iU(o10);
                case 5:
                  5 !== o10.tag && 27 !== o10.tag || iz(o10), e11(a11, o10, r11), u10 && null === l11 && 4 & i10 && iF(o10), iC(o10, o10.return);
                  break;
                case 6:
                  iz(o10);
                  break;
                case 26:
                  s10 = o10.stateNode, null !== o10.memoizedState || null === s10 || i1 || fx(fu(s10.ownerDocument), o10.type, s10), e11(a11, o10, r11), u10 && null === l11 && 4 & i10 && iF(o10), iC(o10, o10.return);
                  break;
                case 12:
                  e11(a11, o10, r11);
                  break;
                case 31:
                  e11(a11, o10, r11), u10 && 4 & i10 && uu(a11, o10);
                  break;
                case 13:
                  e11(a11, o10, r11), u10 && 4 & i10 && us(a11, o10);
                  break;
                case 22:
                  null === o10.memoizedState && e11(a11, o10, r11), iC(o10, o10.return);
                  break;
                case 30:
                  e11(a11, o10, r11), iC(o10, o10.return);
                  break;
                case 7:
                  iC(o10, o10.return);
                default:
                  e11(a11, o10, r11);
              }
              n11 = n11.sibling;
            }
          }(e10, n10, r10)) : uv(e10, n10), i1 = t10, i2 = l10;
        }
        break;
      case 30:
        uv(e10, n10), 512 & r10 && iC(n10, n10.return);
        break;
      case 7:
        512 & r10 && iC(n10, n10.return);
      default:
        uv(e10, n10);
    }
  }
  function ur(e10, t10) {
    for (e10 = e10.child; null !== e10; )
      (function e11(t11, n10) {
        switch (t11.tag) {
          case 5:
          case 26:
            try {
              var r10 = t11.stateNode;
              if (n10) {
                var l10 = r10.style;
                "function" == typeof l10.setProperty ? l10.setProperty("display", "none", "important") : l10.display = "none";
              } else {
                var a10 = t11.stateNode, o10 = t11.memoizedProps.style, i10 = null != o10 && o10.hasOwnProperty("display") ? o10.display : null;
                a10.style.display = null == i10 || "boolean" == typeof i10 ? "" : ("" + i10).trim();
              }
            } catch (e12) {
              sI(t11, t11.return, e12);
            }
            !function t12(n11, r11) {
              if (67108864 & n11.subtreeFlags)
                for (n11 = n11.child; null !== n11; ) {
                  e: {
                    var l11 = n11;
                    switch (l11.tag) {
                      case 4:
                        e11(l11, r11);
                        break e;
                      case 22:
                        null === l11.memoizedState && t12(l11, r11);
                        break e;
                      default:
                        t12(l11, r11);
                    }
                  }
                  n11 = n11.sibling;
                }
            }(t11, n10);
            break;
          case 6:
            try {
              t11.stateNode.nodeValue = n10 ? "" : t11.memoizedProps, ts = true;
            } catch (e12) {
              sI(t11, t11.return, e12);
            }
            break;
          case 18:
            try {
              var u10 = t11.stateNode;
              n10 ? cL(u10, true) : cL(t11.stateNode, false);
            } catch (e12) {
              sI(t11, t11.return, e12);
            }
            break;
          case 22:
          case 23:
            null === t11.memoizedState && ur(t11, n10);
            break;
          default:
            ur(t11, n10);
        }
      })(e10, t10), e10 = e10.sibling;
  }
  var ul = null, ua = false;
  function uo(e10, t10, n10) {
    for (n10 = n10.child; null !== n10; )
      ui(e10, t10, n10), n10 = n10.sibling;
  }
  function ui(e10, t10, n10) {
    if (eC && "function" == typeof eC.onCommitFiberUnmount)
      try {
        eC.onCommitFiberUnmount(e_, n10);
      } catch (e11) {
      }
    switch (n10.tag) {
      case 26:
        i2 || iT(n10, t10), uo(e10, t10, n10), n10.memoizedState ? n10.memoizedState.count-- : n10.stateNode && !i2 && (n10 = n10.stateNode).parentNode.removeChild(n10);
        break;
      case 27:
        i2 || iT(n10, t10), iO(n10);
        var r10 = ul, l10 = ua;
        cz(n10.type) && (ul = n10.stateNode, ua = false), uo(e10, t10, n10), fl(n10.stateNode, n10.type, n10.memoizedProps), ul = r10, ua = l10;
        break;
      case 5:
        i2 || iT(n10, t10), iO(n10);
      case 6:
        if (6 === n10.tag && iO(n10), r10 = ul, l10 = ua, ul = null, uo(e10, t10, n10), ul = r10, ua = l10, null !== ul)
          if (ua)
            try {
              (9 === ul.nodeType ? ul.body : "HTML" === ul.nodeName ? ul.ownerDocument.body : ul).removeChild(n10.stateNode), ts = true;
            } catch (e11) {
              sI(n10, t10, e11);
            }
          else
            try {
              ul.removeChild(n10.stateNode), ts = true;
            } catch (e11) {
              sI(n10, t10, e11);
            }
        break;
      case 18:
        null !== ul && (ua ? (cO(9 === (e10 = ul).nodeType ? e10.body : "HTML" === e10.nodeName ? e10.ownerDocument.body : e10, n10.stateNode), dl(e10)) : cO(ul, n10.stateNode));
        break;
      case 4:
        r10 = ul, l10 = ua, ul = n10.stateNode.containerInfo, ua = true, uo(e10, t10, n10), ul = r10, ua = l10;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        ix(2, n10, t10), i2 || ix(4, n10, t10), uo(e10, t10, n10);
        break;
      case 1:
        i2 || (iT(n10, t10), "function" == typeof (r10 = n10.stateNode).componentWillUnmount && i_(n10, t10, r10)), uo(e10, t10, n10);
        break;
      case 21:
      default:
        uo(e10, t10, n10);
        break;
      case 22:
        i2 = (r10 = i2) || null !== n10.memoizedState, uo(e10, t10, n10), i2 = r10;
        break;
      case 30:
        iT(n10, t10), uo(e10, t10, n10);
        break;
      case 7:
        i2 || iT(n10, t10), uo(e10, t10, n10);
    }
  }
  function uu(e10, t10) {
    if (null === t10.memoizedState && null !== (e10 = t10.alternate) && null !== (e10 = e10.memoizedState)) {
      e10 = e10.dehydrated;
      try {
        dl(e10);
      } catch (e11) {
        sI(t10, t10.return, e11);
      }
    }
  }
  function us(e10, t10) {
    if (null === t10.memoizedState && null !== (e10 = t10.alternate) && null !== (e10 = e10.memoizedState) && null !== (e10 = e10.dehydrated))
      try {
        dl(e10);
      } catch (e11) {
        sI(t10, t10.return, e11);
      }
  }
  function uc(e10, t10) {
    var n10 = function(e11) {
      switch (e11.tag) {
        case 31:
        case 13:
        case 19:
          var t11 = e11.stateNode;
          return null === t11 && (t11 = e11.stateNode = new i6()), t11;
        case 22:
          return null === (t11 = (e11 = e11.stateNode)._retryCache) && (t11 = e11._retryCache = new i6()), t11;
        default:
          throw Error(i(435, e11.tag));
      }
    }(e10);
    t10.forEach(function(t11) {
      if (!n10.has(t11)) {
        n10.add(t11);
        var r10 = s$.bind(null, e10, t11);
        t11.then(r10, r10);
      }
    });
  }
  function uf(e10, t10, n10) {
    var r10 = t10.deletions;
    if (null !== r10)
      for (var l10 = 0; l10 < r10.length; l10++) {
        var a10 = r10[l10], o10 = e10, u10 = t10, s10 = u10;
        e:
          for (; null !== s10; ) {
            switch (s10.tag) {
              case 27:
                if (cz(s10.type)) {
                  ul = s10.stateNode, ua = false;
                  break e;
                }
                break;
              case 5:
                ul = s10.stateNode, ua = false;
                break e;
              case 3:
              case 4:
                ul = s10.stateNode.containerInfo, ua = true;
                break e;
            }
            s10 = s10.return;
          }
        if (null === ul)
          throw Error(i(160));
        ui(o10, u10, a10), ul = null, ua = false, null !== (o10 = a10.alternate) && (o10.return = null), a10.return = null;
      }
    if (13886 & t10.subtreeFlags)
      for (t10 = t10.child; null !== t10; )
        up(t10, e10, n10), t10 = t10.sibling;
  }
  var ud = null;
  function up(e10, t10, n10) {
    var r10 = e10.alternate, l10 = e10.flags;
    switch (e10.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (4 & l10 && null !== (r10 = null !== (r10 = e10.updateQueue) ? r10.events : null))
          for (var a10 = 0; a10 < r10.length; a10++) {
            var o10 = r10[a10];
            o10.ref.impl = o10.nextImpl;
          }
        uf(t10, e10, n10), um(e10), 4 & l10 && (ix(3, e10, e10.return), iE(3, e10), ix(5, e10, e10.return));
        break;
      case 1:
        uf(t10, e10, n10), um(e10), 512 & l10 && (i2 || null === r10 || iT(r10, r10.return)), 64 & l10 && i1 && null !== (e10 = e10.updateQueue) && null !== (t10 = e10.callbacks) && (n10 = e10.shared.hiddenCallbacks, e10.shared.hiddenCallbacks = null === n10 ? t10 : n10.concat(t10));
        break;
      case 26:
        if (a10 = ud, uf(t10, e10, n10), um(e10), 512 & l10 && (i2 || null === r10 || iT(r10, r10.return)), 4 & l10)
          if (l10 = null !== r10 ? r10.memoizedState : null, n10 = e10.memoizedState, null === r10)
            if (null === n10)
              if (null === e10.stateNode)
                if (i1)
                  e10.stateNode = cw(e10.type, e10.memoizedProps, t10.containerInfo, e10);
                else {
                  e: {
                    t10 = e10.type, n10 = e10.memoizedProps, l10 = a10.ownerDocument || a10;
                    t:
                      switch (t10) {
                        case "title":
                          (!(r10 = l10.getElementsByTagName("title")[0]) || r10[e3] || r10[eG] || "http://www.w3.org/2000/svg" === r10.namespaceURI || r10.hasAttribute("itemprop")) && (r10 = l10.createElement(t10), l10.head.insertBefore(r10, l10.querySelector("head > title"))), cp(r10, t10, n10), r10[eG] = e10, te(r10), t10 = r10;
                          break e;
                        case "link":
                          if (a10 = fE("link", "href", l10).get(t10 + (n10.href || ""))) {
                            for (o10 = 0; o10 < a10.length; o10++)
                              if ((r10 = a10[o10]).getAttribute("href") === (null == n10.href || "" === n10.href ? null : n10.href) && r10.getAttribute("rel") === (null == n10.rel ? null : n10.rel) && r10.getAttribute("title") === (null == n10.title ? null : n10.title) && r10.getAttribute("crossorigin") === (null == n10.crossOrigin ? null : n10.crossOrigin)) {
                                a10.splice(o10, 1);
                                break t;
                              }
                          }
                          cp(r10 = l10.createElement(t10), t10, n10), l10.head.appendChild(r10);
                          break;
                        case "meta":
                          if (a10 = fE("meta", "content", l10).get(t10 + (n10.content || ""))) {
                            for (o10 = 0; o10 < a10.length; o10++)
                              if ((r10 = a10[o10]).getAttribute("content") === (null == n10.content ? null : "" + n10.content) && r10.getAttribute("name") === (null == n10.name ? null : n10.name) && r10.getAttribute("property") === (null == n10.property ? null : n10.property) && r10.getAttribute("http-equiv") === (null == n10.httpEquiv ? null : n10.httpEquiv) && r10.getAttribute("charset") === (null == n10.charSet ? null : n10.charSet)) {
                                a10.splice(o10, 1);
                                break t;
                              }
                          }
                          cp(r10 = l10.createElement(t10), t10, n10), l10.head.appendChild(r10);
                          break;
                        default:
                          throw Error(i(468, t10));
                      }
                    r10[eG] = e10, te(r10), t10 = r10;
                  }
                  e10.stateNode = t10;
                }
              else
                i1 || fx(a10, e10.type, e10.stateNode);
            else
              e10.stateNode = fy(a10, n10, e10.memoizedProps);
          else
            l10 !== n10 ? (null === l10 ? null === (t10 = r10.stateNode) || i2 || t10.parentNode.removeChild(t10) : l10.count--, null === n10 ? i1 || fx(a10, e10.type, e10.stateNode) : fy(a10, n10, e10.memoizedProps)) : null === n10 && null !== e10.stateNode && iI(e10, e10.memoizedProps, r10.memoizedProps);
        break;
      case 27:
        uf(t10, e10, n10), um(e10), 512 & l10 && (i2 || null === r10 || iT(r10, r10.return)), null !== r10 && 4 & l10 && iI(e10, e10.memoizedProps, r10.memoizedProps);
        break;
      case 5:
        if (a10 = i3, i3 = false, uf(t10, e10, n10), i3 = a10, um(e10), 512 & l10 && (i2 || null === r10 || iT(r10, r10.return)), 32 & e10.flags) {
          t10 = e10.stateNode;
          try {
            t_(t10, ""), ts = true;
          } catch (t11) {
            sI(e10, e10.return, t11);
          }
        }
        4 & l10 && null != e10.stateNode && (t10 = e10.memoizedProps, iI(e10, t10, null !== r10 ? r10.memoizedProps : t10)), 1024 & l10 && (i4 = true);
        break;
      case 6:
        if (uf(t10, e10, n10), um(e10), 4 & l10) {
          if (null === e10.stateNode)
            throw Error(i(162));
          t10 = e10.memoizedProps, n10 = e10.stateNode;
          try {
            n10.nodeValue = t10, ts = true;
          } catch (t11) {
            sI(e10, e10.return, t11);
          }
        }
        break;
      case 3:
        if (ts = false, fS = null, a10 = ud, ud = fu(t10.containerInfo), uf(t10, e10, n10), ud = a10, um(e10), 4 & l10 && null !== r10 && r10.memoizedState.isDehydrated)
          try {
            dl(t10.containerInfo);
          } catch (t11) {
            sI(e10, e10.return, t11);
          }
        i4 && (i4 = false, function e11(t11) {
          if (1024 & t11.subtreeFlags)
            for (t11 = t11.child; null !== t11; ) {
              var n11 = t11;
              e11(n11), 5 === n11.tag && 1024 & n11.flags && (n11 = n11.stateNode, fV = true, n11.reset(), fV = false), t11 = t11.sibling;
            }
        }(e10)), ts = false;
        break;
      case 4:
        l10 = i3, i3 = i1, r10 = tc(), a10 = ud, ud = fu(e10.stateNode.containerInfo), uf(t10, e10, n10), um(e10), ud = a10, ts && i9 && (i7 = true), ts = r10, i3 = l10;
        break;
      case 12:
        uf(t10, e10, n10), um(e10);
        break;
      case 31:
      case 19:
        uf(t10, e10, n10), um(e10), 4 & l10 && null !== (t10 = e10.updateQueue) && (e10.updateQueue = null, uc(e10, t10));
        break;
      case 13:
        uf(t10, e10, n10), um(e10), 8192 & e10.child.flags && null !== e10.memoizedState != (null !== r10 && null !== r10.memoizedState) && (uX = ev()), 4 & l10 && null !== (t10 = e10.updateQueue) && (e10.updateQueue = null, uc(e10, t10));
        break;
      case 22:
        a10 = null !== e10.memoizedState, o10 = null !== r10 && null !== r10.memoizedState;
        var u10 = i1, s10 = i2, c10 = i3;
        i1 = u10 || a10, i3 = c10 || a10, i2 = s10 || o10, uf(t10, e10, n10), i2 = s10, i3 = c10, i1 = u10, um(e10), 8192 & l10 && ((t10 = e10.stateNode)._visibility = a10 ? -2 & t10._visibility : 1 | t10._visibility, !a10 || null === r10 || o10 || i1 || i2 || (t10 = o10 || i2, n10 = i1, r10 = i2, i1 = a10 || i1, i2 = t10, function e11(t11, n11) {
          for (t11 = t11.child; null !== t11; ) {
            var r11 = t11;
            switch (r11.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                ix(4, r11, r11.return), e11(r11, n11);
                break;
              case 1:
                iT(r11, r11.return);
                var l11 = r11.stateNode;
                "function" == typeof l11.componentWillUnmount && i_(r11, r11.return, l11), e11(r11, n11);
                break;
              case 27:
                0 != (2 & n11) && fl(r11.stateNode, r11.type, r11.memoizedProps);
              case 5:
                iT(r11, r11.return), 5 !== r11.tag && 27 !== r11.tag || iO(r11), e11(r11, n11);
                break;
              case 6:
                iO(r11);
                break;
              case 26:
                iT(r11, r11.return), l11 = r11.stateNode, null !== r11.memoizedState || null === l11 || i2 || l11.parentNode.removeChild(l11), e11(r11, n11);
                break;
              case 22:
                null === r11.memoizedState && e11(r11, n11);
                break;
              case 30:
                iT(r11, r11.return), e11(r11, n11);
                break;
              case 7:
                iT(r11, r11.return);
              default:
                e11(r11, n11);
            }
            t11 = t11.sibling;
          }
        }(e10, 2), i1 = n10, i2 = r10), !a10 && i3 || ur(e10, a10)), 4 & l10 && null !== (t10 = e10.updateQueue) && null !== (n10 = t10.retryQueue) && (t10.retryQueue = null, uc(e10, n10));
        break;
      case 30:
        512 & l10 && (i2 || null === r10 || iT(r10, r10.return)), l10 = tc(), a10 = i9, o10 = (335544064 & n10) === n10, u10 = e10.memoizedProps, i9 = o10 && "none" !== rf(u10.default, u10.update), uf(t10, e10, n10), um(e10), o10 && null !== r10 && ts && (e10.flags |= 4), i9 = a10, ts = l10;
        break;
      case 21:
        break;
      case 7:
        512 & l10 && (i2 || null === r10 || iT(r10, r10.return)), r10 && null !== r10.stateNode && (r10.stateNode._fragmentFiber = e10);
      default:
        uf(t10, e10, n10), um(e10);
    }
  }
  function um(e10) {
    var t10 = e10.flags;
    if (2 & t10) {
      try {
        for (var n10, r10 = e10.return; null !== r10; ) {
          if (iM(r10)) {
            n10 = r10;
            break;
          }
          r10 = r10.return;
        }
        r10 = null;
        for (var l10 = e10.return; null !== l10; ) {
          if (iD(l10)) {
            var a10 = l10.stateNode;
            null === r10 ? r10 = [a10] : r10.push(a10);
          }
          if (iL(l10))
            break;
          l10 = l10.return;
        }
        var o10 = r10;
        if (null == n10)
          throw Error(i(160));
        switch (n10.tag) {
          case 27:
            var u10 = n10.stateNode, s10 = iR(e10);
            iA(e10, s10, u10, o10);
            break;
          case 5:
            var c10 = n10.stateNode;
            32 & n10.flags && (t_(c10, ""), n10.flags &= -33);
            var f10 = iR(e10);
            iA(e10, f10, c10, o10);
            break;
          case 3:
          case 4:
            var d2 = n10.stateNode.containerInfo, p2 = iR(e10);
            !function e11(t11, n11, r11, l11) {
              var a11 = t11.tag;
              if (5 === a11 || 6 === a11)
                a11 = t11.stateNode, n11 ? (9 === r11.nodeType ? r11.body : "HTML" === r11.nodeName ? r11.ownerDocument.body : r11).insertBefore(a11, n11) : ((n11 = 9 === r11.nodeType ? r11.body : "HTML" === r11.nodeName ? r11.ownerDocument.body : r11).appendChild(a11), null != (r11 = r11._reactRootContainer) || null !== n11.onclick || (n11.onclick = tF)), iP(t11, l11), ts = true;
              else if (4 !== a11 && (27 === a11 && (iP(t11, l11), l11 = null, cz(t11.type) && (r11 = t11.stateNode, n11 = null)), null !== (t11 = t11.child)))
                for (e11(t11, n11, r11, l11), t11 = t11.sibling; null !== t11; )
                  e11(t11, n11, r11, l11), t11 = t11.sibling;
            }(e10, p2, d2, o10);
            break;
          default:
            throw Error(i(161));
        }
      } catch (t11) {
        sI(e10, e10.return, t11);
      }
      e10.flags &= -3;
    }
    4096 & t10 && (e10.flags &= -4097);
  }
  function uh(e10, t10) {
    if (9270 & t10.subtreeFlags)
      for (t10 = t10.child; null !== t10; )
        ug(t10, e10), t10 = t10.sibling;
    else
      !function e11(t11, n10) {
        for (t11 = t11.child; null !== t11; ) {
          if (30 === t11.tag) {
            var r10 = t11.memoizedProps, l10 = t11.stateNode, a10 = rs(r10, l10), o10 = rf(r10.default, r10.update);
            if (n10)
              var i10 = null === (l10 = l10.clones) ? null : l10.map(cR);
            else
              i10 = t11.memoizedState, t11.memoizedState = null;
            l10 = t11;
            var u10 = t11.child;
            iW = 0, a10 = i0(l10, u10, a10, a10, o10, i10, false), 0 != (4 & t11.flags) && a10 && (n10 || so(t11, r10.onUpdate));
          } else
            0 != (33554432 & t11.subtreeFlags) && e11(t11, n10);
          t11 = t11.sibling;
        }
      }(t10, false);
  }
  function ug(e10, t10) {
    var n10 = e10.alternate;
    if (null === n10)
      iY(e10, false);
    else
      switch (e10.tag) {
        case 3:
          if (ue = i8 = false, iB(), uh(t10, e10), !i8 && !i7) {
            if (null !== (e10 = iV))
              for (var r10 = 0; r10 < e10.length; r10 += 3) {
                n10 = e10[r10];
                var l10 = e10[r10 + 1];
                cF(n10, e10[r10 + 2]), null !== (n10 = n10.ownerDocument.documentElement) && n10.animate({ opacity: [0, 0], pointerEvents: ["none", "none"] }, { duration: 0, fill: "forwards", pseudoElement: "::view-transition-group(" + l10 + ")" });
              }
            null !== (e10 = 9 === (e10 = t10.containerInfo).nodeType ? e10.documentElement : e10.ownerDocument.documentElement) && "" === e10.style.viewTransitionName && (e10.style.viewTransitionName = "none", e10.animate({ opacity: [0, 0], pointerEvents: ["none", "none"] }, { duration: 0, fill: "forwards", pseudoElement: "::view-transition-group(root)" }), e10.animate({ width: [0, 0], height: [0, 0] }, { duration: 0, fill: "forwards", pseudoElement: "::view-transition" })), ue = true;
          }
          iV = null;
          break;
        case 5:
        default:
          uh(t10, e10);
          break;
        case 4:
          r10 = i8, i8 = false, uh(t10, e10), i8 && (i7 = true), i8 = r10;
          break;
        case 22:
          null === e10.memoizedState && (null !== n10.memoizedState ? iY(e10, false) : uh(t10, e10));
          break;
        case 30:
          r10 = i8, l10 = iB(), i8 = false, uh(t10, e10), i8 && (e10.flags |= 4);
          var a10 = e10.memoizedProps, o10 = e10.stateNode;
          t10 = rs(a10, o10), o10 = rs(n10.memoizedProps, o10);
          var i10 = rf(a10.default, a10.update);
          "none" === i10 ? t10 = false : (a10 = n10.memoizedState, n10.memoizedState = null, n10 = e10.child, iW = 0, t10 = i0(e10, n10, t10, o10, i10, a10, true), iW !== (null === a10 ? 0 : a10.length) && (e10.flags |= 32)), 0 != (4 & e10.flags) && t10 ? (so(e10, e10.memoizedProps.onUpdate), iV = l10) : null !== l10 && (l10.push.apply(l10, iV), iV = l10), i8 = 0 != (32 & e10.flags) || r10;
      }
  }
  function uv(e10, t10) {
    if (8772 & t10.subtreeFlags)
      for (t10 = t10.child; null !== t10; )
        un(e10, t10.alternate, t10), t10 = t10.sibling;
  }
  function uy(e10, t10) {
    var n10 = null;
    null !== e10 && null !== e10.memoizedState && null !== e10.memoizedState.cachePool && (n10 = e10.memoizedState.cachePool.pool), e10 = null, null !== t10.memoizedState && null !== t10.memoizedState.cachePool && (e10 = t10.memoizedState.cachePool.pool), e10 !== n10 && (null != e10 && e10.refCount++, null != n10 && lg(n10));
  }
  function ub(e10, t10) {
    e10 = null, null !== t10.alternate && (e10 = t10.alternate.memoizedState.cache), (t10 = t10.memoizedState.cache) !== e10 && (t10.refCount++, null != e10 && lg(e10));
  }
  function uk(e10, t10, n10, r10) {
    var l10 = (335544064 & n10) === n10;
    if (t10.subtreeFlags & (l10 ? 10262 : 10256))
      for (t10 = t10.child; null !== t10; )
        uw(e10, t10, n10, r10), t10 = t10.sibling;
    else
      l10 && function e11(t11) {
        for (t11 = t11.child; null !== t11; )
          30 === t11.tag ? iq(t11.child, false) : 0 != (33554432 & t11.subtreeFlags) && e11(t11), t11 = t11.sibling;
      }(t10);
  }
  function uw(e10, t10, n10, r10) {
    var l10 = (335544064 & n10) === n10;
    l10 && null === t10.alternate && null !== t10.return && null !== t10.return.alternate && iJ(t10);
    var a10 = t10.flags;
    switch (t10.tag) {
      case 0:
      case 11:
      case 15:
        uk(e10, t10, n10, r10), 2048 & a10 && iE(9, t10);
        break;
      case 1:
      case 31:
      case 13:
      default:
        uk(e10, t10, n10, r10);
        break;
      case 3:
        uk(e10, t10, n10, r10), l10 && ue && ("root" === (e10 = 9 === (e10 = e10.containerInfo).nodeType ? e10.body : "HTML" === e10.nodeName ? e10.ownerDocument.body : e10).style.viewTransitionName && (e10.style.viewTransitionName = ""), null !== (e10 = e10.ownerDocument.documentElement) && "none" === e10.style.viewTransitionName && (e10.style.viewTransitionName = "")), 2048 & a10 && (a10 = null, null !== t10.alternate && (a10 = t10.alternate.memoizedState.cache), (t10 = t10.memoizedState.cache) !== a10 && (t10.refCount++, null != a10 && lg(a10)));
        break;
      case 12:
        if (2048 & a10) {
          uk(e10, t10, n10, r10), a10 = t10.stateNode;
          try {
            var o10 = t10.memoizedProps, i10 = o10.id, u10 = o10.onPostCommit;
            "function" == typeof u10 && u10(i10, null === t10.alternate ? "mount" : "update", a10.passiveEffectDuration, -0);
          } catch (e11) {
            sI(t10, t10.return, e11);
          }
        } else
          uk(e10, t10, n10, r10);
        break;
      case 23:
        break;
      case 22:
        o10 = t10.stateNode, i10 = t10.alternate, null !== t10.memoizedState ? (l10 && null !== i10 && null === i10.memoizedState && iJ(i10), 2 & o10._visibility ? uk(e10, t10, n10, r10) : uS(e10, t10)) : (l10 && null !== i10 && null !== i10.memoizedState && iJ(t10), 2 & o10._visibility ? uk(e10, t10, n10, r10) : (o10._visibility |= 2, function e11(t11, n11, r11, l11, a11) {
          for (a11 = a11 && 0 != (10256 & n11.subtreeFlags), n11 = n11.child; null !== n11; ) {
            var o11 = n11, i11 = o11.flags;
            switch (o11.tag) {
              case 0:
              case 11:
              case 15:
                e11(t11, o11, r11, l11, a11), iE(8, o11);
                break;
              case 23:
                break;
              case 22:
                var u11 = o11.stateNode;
                null !== o11.memoizedState ? 2 & u11._visibility ? e11(t11, o11, r11, l11, a11) : uS(t11, o11) : (u11._visibility |= 2, e11(t11, o11, r11, l11, a11)), a11 && 2048 & i11 && uy(o11.alternate, o11);
                break;
              case 24:
                e11(t11, o11, r11, l11, a11), a11 && 2048 & i11 && ub(o11.alternate, o11);
                break;
              default:
                e11(t11, o11, r11, l11, a11);
            }
            n11 = n11.sibling;
          }
        }(e10, t10, n10, r10, 0 != (10256 & t10.subtreeFlags)))), 2048 & a10 && uy(i10, t10);
        break;
      case 24:
        uk(e10, t10, n10, r10), 2048 & a10 && ub(t10.alternate, t10);
        break;
      case 30:
        l10 && null !== (a10 = t10.alternate) && (iq(a10.child, true), iq(t10.child, true)), uk(e10, t10, n10, r10);
    }
  }
  function uS(e10, t10) {
    if (10256 & t10.subtreeFlags)
      for (t10 = t10.child; null !== t10; ) {
        var n10 = t10, r10 = n10.flags;
        switch (n10.tag) {
          case 22:
            uS(e10, n10), 2048 & r10 && uy(n10.alternate, n10);
            break;
          case 24:
            uS(e10, n10), 2048 & r10 && ub(n10.alternate, n10);
            break;
          default:
            uS(e10, n10);
        }
        t10 = t10.sibling;
      }
  }
  var uE = 8192;
  function ux(e10, t10, n10) {
    if (e10.subtreeFlags & uE)
      for (e10 = e10.child; null !== e10; )
        uN(e10, t10, n10), e10 = e10.sibling;
  }
  function uN(e10, t10, n10) {
    switch (e10.tag) {
      case 26:
        ux(e10, t10, n10), e10.flags & uE && (null !== e10.memoizedState ? function(e11, t11, n11, r11) {
          if ("stylesheet" === n11.type && ("string" != typeof r11.media || false !== matchMedia(r11.media).matches) && 0 == (4 & n11.state.loading)) {
            if (null === n11.instance) {
              var l11 = fp(r11.href), a10 = t11.querySelector(fm(l11));
              if (a10) {
                null !== (t11 = a10._p) && "object" == typeof t11 && "function" == typeof t11.then && (e11.count++, e11 = fO.bind(e11), t11.then(e11, e11)), n11.state.loading |= 4, n11.instance = a10, te(a10);
                return;
              }
              a10 = t11.ownerDocument || t11, r11 = fh(r11), (l11 = fo.get(l11)) && fk(r11, l11), te(a10 = a10.createElement("link"));
              var o10 = a10;
              o10._p = new Promise(function(e12, t12) {
                o10.onload = e12, o10.onerror = t12;
              }), cp(a10, "link", r11), n11.instance = a10;
            }
            null === e11.stylesheets && (e11.stylesheets = /* @__PURE__ */ new Map()), e11.stylesheets.set(n11, t11), (t11 = n11.state.preload) && 0 == (3 & n11.state.loading) && (e11.count++, n11 = fO.bind(e11), t11.addEventListener("load", n11), t11.addEventListener("error", n11));
          }
        }(n10, ud, e10.memoizedState, e10.memoizedProps) : (e10 = e10.stateNode, (335544128 & t10) === t10 && fT(n10, e10)));
        break;
      case 5:
        ux(e10, t10, n10), e10.flags & uE && (e10 = e10.stateNode, (335544128 & t10) === t10 && fT(n10, e10));
        break;
      case 3:
      case 4:
        var r10 = ud;
        ud = fu(e10.stateNode.containerInfo), ux(e10, t10, n10), ud = r10;
        break;
      case 22:
        null === e10.memoizedState && (null !== (r10 = e10.alternate) && null !== r10.memoizedState ? (r10 = uE, uE = 16777216, ux(e10, t10, n10), uE = r10) : ux(e10, t10, n10));
        break;
      case 30:
        if (0 != (e10.flags & uE) && null != (r10 = e10.memoizedProps.name) && "auto" !== r10) {
          var l10 = e10.stateNode;
          l10.paired = null, null === iH && (iH = /* @__PURE__ */ new Map()), iH.set(r10, l10);
        }
        ux(e10, t10, n10);
        break;
      default:
        ux(e10, t10, n10);
    }
  }
  function u_(e10) {
    var t10 = e10.alternate;
    if (null !== t10 && null !== (e10 = t10.child)) {
      t10.child = null;
      do
        t10 = e10.sibling, e10.sibling = null, e10 = t10;
      while (null !== e10);
    }
  }
  function uC(e10) {
    var t10 = e10.deletions;
    if (0 != (16 & e10.flags)) {
      if (null !== t10)
        for (var n10 = 0; n10 < t10.length; n10++) {
          var r10 = t10[n10];
          i5 = r10, uP(r10, e10);
        }
      u_(e10);
    }
    if (10256 & e10.subtreeFlags)
      for (e10 = e10.child; null !== e10; )
        uT(e10), e10 = e10.sibling;
  }
  function uT(e10) {
    switch (e10.tag) {
      case 0:
      case 11:
      case 15:
        uC(e10), 2048 & e10.flags && ix(9, e10, e10.return);
        break;
      case 3:
      case 12:
      default:
        uC(e10);
        break;
      case 22:
        var t10 = e10.stateNode;
        null !== e10.memoizedState && 2 & t10._visibility && (null === e10.return || 13 !== e10.return.tag) ? (t10._visibility &= -3, function e11(t11) {
          var n10 = t11.deletions;
          if (0 != (16 & t11.flags)) {
            if (null !== n10)
              for (var r10 = 0; r10 < n10.length; r10++) {
                var l10 = n10[r10];
                i5 = l10, uP(l10, t11);
              }
            u_(t11);
          }
          for (t11 = t11.child; null !== t11; ) {
            switch ((n10 = t11).tag) {
              case 0:
              case 11:
              case 15:
                ix(8, n10, n10.return), e11(n10);
                break;
              case 22:
                2 & (r10 = n10.stateNode)._visibility && (r10._visibility &= -3, e11(n10));
                break;
              default:
                e11(n10);
            }
            t11 = t11.sibling;
          }
        }(e10)) : uC(e10);
    }
  }
  function uP(e10, t10) {
    for (; null !== i5; ) {
      var n10 = i5;
      switch (n10.tag) {
        case 0:
        case 11:
        case 15:
          ix(8, n10, t10);
          break;
        case 23:
        case 22:
          if (null !== n10.memoizedState && null !== n10.memoizedState.cachePool) {
            var r10 = n10.memoizedState.cachePool.pool;
            null != r10 && r10.refCount++;
          }
          break;
        case 24:
          lg(n10.memoizedState.cache);
      }
      if (null !== (r10 = n10.child))
        r10.return = n10, i5 = r10;
      else
        for (n10 = e10; null !== i5; ) {
          var l10 = (r10 = i5).sibling, a10 = r10.return;
          if (!function e11(t11) {
            var n11 = t11.alternate;
            null !== n11 && (t11.alternate = null, e11(n11)), t11.child = null, t11.deletions = null, t11.sibling = null, 5 === t11.tag && null !== (n11 = t11.stateNode) && e6(n11), t11.stateNode = null, t11.return = null, t11.dependencies = null, t11.memoizedProps = null, t11.memoizedState = null, t11.pendingProps = null, t11.stateNode = null, t11.updateQueue = null;
          }(r10), r10 === n10) {
            i5 = null;
            break;
          }
          if (null !== l10) {
            l10.return = a10, i5 = l10;
            break;
          }
          i5 = a10;
        }
    }
  }
  var uz = { getCacheForType: function(e10) {
    var t10 = lu(lm), n10 = t10.data.get(e10);
    return void 0 === n10 && (n10 = e10(), t10.data.set(e10, n10)), n10;
  }, cacheSignal: function() {
    return lu(lm).controller.signal;
  } }, uO = "function" == typeof WeakMap ? WeakMap : Map, uL = 0, uD = null, uF = null, uI = 0, uM = 0, uR = null, uA = false, uU = false, u$ = false, uH = 0, uj = 0, uV = 0, uB = 0, uW = 0, uQ = 0, uq = 0, uK = null, uY = null, uG = false, uX = 0, uZ = 0, uJ = 1 / 0, u0 = null, u1 = null, u2 = 0, u3 = null, u4 = null, u6 = 0, u5 = 0, u8 = null, u9 = null, u7 = null, se = null, st = null, sn = 0, sr = null;
  function sl() {
    return 0 != (2 & uL) && 0 !== uI ? uI & -uI : null !== Q.T ? s0() : eq();
  }
  function sa() {
    if (0 === uQ)
      if (0 == (536870912 & uI) || rX) {
        var e10 = eD;
        0 == (3932160 & (eD <<= 1)) && (eD = 262144), uQ = e10;
      } else
        uQ = 536870912;
    return null !== (e10 = ae.current) && (e10.flags |= 32), uQ;
  }
  function so(e10, t10) {
    if (null != t10) {
      var n10 = e10.stateNode, r10 = n10.ref;
      null === r10 && (r10 = n10.ref = c$(rs(e10.memoizedProps, n10))), null === se && (se = []), se.push(t10.bind(null, r10));
    }
  }
  function si(e10, t10, n10) {
    (e10 === uD && (2 === uM || 9 === uM) || null !== e10.cancelPendingCommit) && (sp(e10, 0), sc(e10, uI, uQ, false)), eH(e10, n10), (0 == (2 & uL) || e10 !== uD) && (e10 === uD && (0 == (2 & uL) && (uB |= n10), 4 === uj && sc(e10, uI, uQ, false)), sq(e10));
  }
  function su(e10, t10, n10) {
    if (0 != (6 & uL))
      throw Error(i(327));
    for (var r10 = !n10 && 0 == (127 & t10) && 0 == (t10 & e10.expiredLanes) || eR(e10, t10), l10 = r10 ? function(e11, t11) {
      var n11 = uL;
      uL |= 2;
      var r11 = sg(), l11 = sv();
      uD !== e11 || uI !== t11 ? (u0 = null, uJ = ev() + 500, sp(e11, t11)) : uU = eR(e11, t11);
      e:
        for (; ; )
          try {
            if (0 !== uM && null !== uF) {
              t11 = uF;
              var a11 = uR;
              t:
                switch (uM) {
                  case 1:
                    uM = 0, uR = null, sS(e11, t11, a11, 1);
                    break;
                  case 2:
                  case 9:
                    if (lD(a11)) {
                      uM = 0, uR = null, sw(t11);
                      break;
                    }
                    t11 = function() {
                      2 !== uM && 9 !== uM || uD !== e11 || (uM = 7), sq(e11);
                    }, a11.then(t11, t11);
                    break e;
                  case 3:
                    uM = 7;
                    break e;
                  case 4:
                    uM = 5;
                    break e;
                  case 7:
                    lD(a11) ? (uM = 0, uR = null, sw(t11)) : (uM = 0, uR = null, sS(e11, t11, a11, 7));
                    break;
                  case 5:
                    var o11 = null;
                    switch (uF.tag) {
                      case 26:
                        o11 = uF.memoizedState;
                      case 5:
                      case 27:
                        var u11 = uF;
                        if (o11 ? f_(o11) : u11.stateNode.complete) {
                          uM = 0, uR = null;
                          var s10 = u11.sibling;
                          if (null !== s10)
                            uF = s10;
                          else {
                            var c10 = u11.return;
                            null !== c10 ? (uF = c10, sE(c10)) : uF = null;
                          }
                          break t;
                        }
                    }
                    uM = 0, uR = null, sS(e11, t11, a11, 5);
                    break;
                  case 6:
                    uM = 0, uR = null, sS(e11, t11, a11, 6);
                    break;
                  case 8:
                    sd(), uj = 6;
                    break e;
                  default:
                    throw Error(i(462));
                }
            }
            for (; null !== uF && !eh(); )
              sk(uF);
            break;
          } catch (t12) {
            sm(e11, t12);
          }
      return (le = r7 = null, Q.H = r11, Q.A = l11, uL = n11, null !== uF) ? 0 : (uD = null, uI = 0, rg(), uj);
    }(e10, t10) : sb(e10, t10, true), a10 = r10; ; ) {
      if (0 === l10)
        uU && !r10 && sc(e10, t10, 0, false);
      else {
        if (n10 = e10.current.alternate, a10 && !function(e11) {
          for (var t11 = e11; ; ) {
            var n11 = t11.tag;
            if ((0 === n11 || 11 === n11 || 15 === n11) && 16384 & t11.flags && null !== (n11 = t11.updateQueue) && null !== (n11 = n11.stores))
              for (var r11 = 0; r11 < n11.length; r11++) {
                var l11 = n11[r11], a11 = l11.getSnapshot;
                l11 = l11.value;
                try {
                  if (!nB(a11(), l11))
                    return false;
                } catch (e12) {
                  return false;
                }
              }
            if (n11 = t11.child, 16384 & t11.subtreeFlags && null !== n11)
              n11.return = t11, t11 = n11;
            else {
              if (t11 === e11)
                break;
              for (; null === t11.sibling; ) {
                if (null === t11.return || t11.return === e11)
                  return true;
                t11 = t11.return;
              }
              t11.sibling.return = t11.return, t11 = t11.sibling;
            }
          }
          return true;
        }(n10)) {
          l10 = sb(e10, t10, false), a10 = false;
          continue;
        }
        if (2 === l10) {
          if (a10 = t10, e10.errorRecoveryDisabledLanes & a10)
            var o10 = 0;
          else
            o10 = 0 != (o10 = -536870913 & e10.pendingLanes) ? o10 : 536870912 & o10 ? 536870912 : 0;
          if (0 !== o10) {
            t10 = o10;
            e: {
              l10 = uK;
              var u10 = e10.current.memoizedState.isDehydrated;
              if (u10 && (sp(e10, o10).flags |= 256), 2 !== (o10 = sb(e10, o10, false)) && 6 !== o10) {
                if (u$ && !u10) {
                  e10.errorRecoveryDisabledLanes |= a10, uB |= a10, l10 = 4;
                  break e;
                }
                a10 = uY, uY = l10, null !== a10 && (null === uY ? uY = a10 : uY.push.apply(uY, a10));
              }
              l10 = o10;
            }
            if (a10 = false, 2 !== l10)
              continue;
          }
        }
        if (1 === l10) {
          sp(e10, 0), sc(e10, t10, 0, true);
          break;
        }
        e: {
          switch (r10 = e10, a10 = l10) {
            case 0:
            case 1:
              throw Error(i(345));
            case 4:
              if ((4194048 & t10) !== t10 && (62914560 & t10) !== t10)
                break;
            case 6:
              sc(r10, t10, uQ, !uA);
              break e;
            case 2:
              uY = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(i(329));
          }
          if ((62914560 & t10) === t10 && 10 < (l10 = uX + 300 - ev())) {
            if (sc(r10, t10, uQ, !uA), 0 !== eM(r10, 0, true))
              break e;
            u6 = t10, r10.timeoutHandle = cx(ss.bind(null, r10, n10, uY, u0, uG, t10, uQ, uB, uq, uA, a10, "Throttled", -0, 0), l10);
            break e;
          }
          ss(r10, n10, uY, u0, uG, t10, uQ, uB, uq, uA, a10, null, -0, 0);
        }
      }
      break;
    }
    sq(e10);
  }
  function ss(e10, t10, n10, r10, l10, a10, o10, i10, u10, s10, c10, f10, d2, p2) {
    e10.timeoutHandle = -1;
    var m2, h2, g2 = t10.subtreeFlags, v2 = (335544064 & a10) === a10;
    if (f10 = null, (v2 || 8192 & g2 || 16785408 == (16785408 & g2)) && (iH = null, uN(t10, a10, f10 = { stylesheets: null, count: 0, imgCount: 0, imgBytes: 0, suspenseyImages: [], waitingForImages: true, waitingForViewTransition: false, unsuspend: tF }), v2 && (g2 = f10, null != (v2 = (9 === (v2 = e10.containerInfo).nodeType ? v2 : v2.ownerDocument).__reactViewTransition) && (g2.count++, g2.waitingForViewTransition = true, g2 = fO.bind(g2), v2.finished.then(g2, g2))), null !== (m2 = f10, h2 = g2 = (62914560 & a10) === a10 ? uX - ev() : (4194048 & a10) === a10 ? uZ - ev() : 0, m2.stylesheets && 0 === m2.count && fF(m2, m2.stylesheets), g2 = 0 < m2.count || 0 < m2.imgCount ? function(e11) {
      var t11 = setTimeout(function() {
        if (m2.stylesheets && fF(m2, m2.stylesheets), m2.unsuspend) {
          var e12 = m2.unsuspend;
          m2.unsuspend = null, e12();
        }
      }, 6e4 + h2);
      0 < m2.imgBytes && 0 === fP && (fP = 62500 * function() {
        if ("function" == typeof performance.getEntriesByType) {
          for (var e12 = 0, t12 = 0, n12 = performance.getEntriesByType("resource"), r11 = 0; r11 < n12.length; r11++) {
            var l11 = n12[r11], a11 = l11.transferSize, o11 = l11.initiatorType, i11 = l11.duration;
            if (a11 && i11 && ch(o11)) {
              for (o11 = 0, i11 = l11.responseEnd, r11 += 1; r11 < n12.length; r11++) {
                var u11 = n12[r11], s11 = u11.startTime;
                if (s11 > i11)
                  break;
                var c11 = u11.transferSize, f11 = u11.initiatorType;
                c11 && ch(f11) && (o11 += c11 * ((u11 = u11.responseEnd) < i11 ? 1 : (i11 - s11) / (u11 - s11)));
              }
              if (--r11, t12 += 8 * (a11 + o11) / (l11.duration / 1e3), 10 < ++e12)
                break;
            }
          }
          if (0 < e12)
            return t12 / e12 / 1e6;
        }
        return navigator.connection && "number" == typeof (e12 = navigator.connection.downlink) ? e12 : 5;
      }());
      var n11 = setTimeout(function() {
        if (m2.waitingForImages = false, 0 === m2.count && (m2.stylesheets && fF(m2, m2.stylesheets), m2.unsuspend)) {
          var e12 = m2.unsuspend;
          m2.unsuspend = null, e12();
        }
      }, (m2.imgBytes > fP ? 50 : 800) + h2);
      return m2.unsuspend = e11, function() {
        m2.unsuspend = null, clearTimeout(t11), clearTimeout(n11);
      };
    } : null))) {
      u6 = a10, e10.cancelPendingCommit = g2(sN.bind(null, e10, t10, a10, n10, r10, l10, o10, i10, u10, s10, c10, f10, null, d2, p2)), sc(e10, a10, o10, !s10);
      return;
    }
    sN(e10, t10, a10, n10, r10, l10, o10, i10, u10, s10, c10, f10);
  }
  function sc(e10, t10, n10, r10) {
    t10 = eA(e10, t10) & ~uW & ~uB, e10.suspendedLanes |= t10, e10.pingedLanes &= ~t10, r10 && (e10.warmLanes |= t10), r10 = e10.expirationTimes;
    for (var l10 = t10; 0 < l10; ) {
      var a10 = 31 - eP(l10), o10 = 1 << a10;
      r10[a10] = -1, l10 &= ~o10;
    }
    0 !== n10 && ej(e10, n10, t10);
  }
  function sf() {
    return 0 != (6 & uL) || (sK(0, false), false);
  }
  function sd() {
    if (null !== uF) {
      if (0 === uM)
        var e10 = uF.return;
      else
        e10 = uF, le = r7 = null, az(e10), lU = null, l$ = 0, e10 = uF;
      for (; null !== e10; )
        iS(e10.alternate, e10), e10 = e10.return;
      uF = null;
    }
  }
  function sp(e10, t10) {
    var n10 = e10.timeoutHandle;
    return -1 !== n10 && (e10.timeoutHandle = -1, cN(n10)), null !== (n10 = e10.cancelPendingCommit) && (e10.cancelPendingCommit = null, n10()), u6 = 0, sd(), uD = e10, uF = n10 = r_(e10.current, null), uI = t10, uM = 0, uR = null, uA = false, uU = eR(e10, t10), u$ = false, uq = uQ = uW = uB = uV = uj = 0, uY = uK = null, uG = false, uH = eA(e10, t10), rg(), n10;
  }
  function sm(e10, t10) {
    ad = null, Q.H = oP, t10 === lP || t10 === lO ? (t10 = lR(), uM = 3) : t10 === lz ? (t10 = lR(), uM = 4) : uM = t10 === oQ ? 8 : null !== t10 && "object" == typeof t10 && "function" == typeof t10.then ? 6 : 1, uR = t10, null === uF && (uj = 1, oH(e10, rF(t10, e10.current)));
  }
  function sh() {
    var e10 = ae.current;
    return null === e10 || ((4194048 & uI) === uI ? null === at : ((62914560 & uI) === uI || 0 != (536870912 & uI)) && e10 === at);
  }
  function sg() {
    var e10 = Q.H;
    return Q.H = oP, null === e10 ? oP : e10;
  }
  function sv() {
    var e10 = Q.A;
    return Q.A = uz, e10;
  }
  function sy() {
    uj = 4, uA || (4194048 & uI) !== uI && null !== ae.current || (uU = true), 0 == (134217727 & uV) && 0 == (134217727 & uB) || null === uD || sc(uD, uI, uQ, false);
  }
  function sb(e10, t10, n10) {
    var r10 = uL;
    uL |= 2;
    var l10 = sg(), a10 = sv();
    (uD !== e10 || uI !== t10) && (u0 = null, sp(e10, t10)), t10 = false;
    var o10 = uj;
    e:
      for (; ; )
        try {
          if (0 !== uM && null !== uF) {
            var i10 = uF, u10 = uR;
            switch (uM) {
              case 8:
                sd(), o10 = 6;
                break e;
              case 3:
              case 2:
              case 9:
              case 6:
                null === ae.current && (t10 = true);
                var s10 = uM;
                if (uM = 0, uR = null, sS(e10, i10, u10, s10), n10 && uU) {
                  o10 = 0;
                  break e;
                }
                break;
              default:
                s10 = uM, uM = 0, uR = null, sS(e10, i10, u10, s10);
            }
          }
          (function() {
            for (; null !== uF; )
              sk(uF);
          })(), o10 = uj;
          break;
        } catch (t11) {
          sm(e10, t11);
        }
    return t10 && e10.shellSuspendCounter++, le = r7 = null, uL = r10, Q.H = l10, Q.A = a10, null === uF && (uD = null, uI = 0, rg()), o10;
  }
  function sk(e10) {
    var t10 = ih(e10.alternate, e10, uH);
    e10.memoizedProps = e10.pendingProps, null === t10 ? sE(e10) : uF = t10;
  }
  function sw(e10) {
    var t10 = e10, n10 = t10.alternate;
    switch (t10.tag) {
      case 15:
      case 0:
        t10 = o6(n10, t10, t10.pendingProps, t10.type, void 0, uI);
        break;
      case 11:
        t10 = o6(n10, t10, t10.pendingProps, t10.type.render, t10.ref, uI);
        break;
      case 5:
        az(t10);
        var r10 = t10;
        r10 === rY && (rX ? (r3(r10), 5 === r10.tag && null != r10.stateNode && (rG = r10.stateNode)) : (r3(r10), rX = true));
      default:
        iS(n10, t10), t10 = ih(n10, t10 = uF = rC(t10, uH), uH);
    }
    e10.memoizedProps = e10.pendingProps, null === t10 ? sE(e10) : uF = t10;
  }
  function sS(e10, t10, n10, r10) {
    le = r7 = null, az(t10), lU = null, l$ = 0;
    var l10 = t10.return;
    try {
      if (function(e11, t11, n11, r11, l11) {
        if (n11.flags |= 32768, null !== r11 && "object" == typeof r11 && "function" == typeof r11.then) {
          if (null !== (t11 = n11.alternate) && la(t11, n11, l11, true), null !== (n11 = ae.current)) {
            switch (n11.tag) {
              case 31:
              case 13:
              case 19:
                return null === at ? sy() : null === n11.alternate && 0 === uj && (uj = 3), n11.flags &= -257, n11.flags |= 65536, n11.lanes = l11, r11 === lL ? n11.flags |= 16384 : (null === (t11 = n11.updateQueue) ? n11.updateQueue = /* @__PURE__ */ new Set([r11]) : t11.add(r11), sM(e11, r11, l11)), false;
              case 22:
                return n11.flags |= 65536, r11 === lL ? n11.flags |= 16384 : (null === (t11 = n11.updateQueue) ? (t11 = { transitions: null, markerInstances: null, retryQueue: /* @__PURE__ */ new Set([r11]) }, n11.updateQueue = t11) : null === (n11 = t11.retryQueue) ? t11.retryQueue = /* @__PURE__ */ new Set([r11]) : n11.add(r11), sM(e11, r11, l11)), false;
            }
            throw Error(i(435, n11.tag));
          }
          return sM(e11, r11, l11), sy(), false;
        }
        if (rX)
          return null !== (t11 = ae.current) ? (0 == (65536 & t11.flags) && (t11.flags |= 256), t11.flags |= 65536, t11.lanes = l11, r11 !== r0 && r8(rF(e11 = Error(i(422), { cause: r11 }), n11))) : (r11 !== r0 && r8(rF(t11 = Error(i(423), { cause: r11 }), n11)), e11 = e11.current.alternate, e11.flags |= 65536, l11 &= -l11, e11.lanes |= l11, r11 = rF(r11, n11), l11 = oV(e11.stateNode, r11, l11), lJ(e11, l11), 4 !== uj && (uj = 2)), false;
        var a10 = Error(i(520), { cause: r11 });
        if (a10 = rF(a10, n11), null === uK ? uK = [a10] : uK.push(a10), 4 !== uj && (uj = 2), null === t11)
          return true;
        r11 = rF(r11, n11), n11 = t11;
        do {
          switch (n11.tag) {
            case 3:
              return n11.flags |= 65536, e11 = l11 & -l11, n11.lanes |= e11, e11 = oV(n11.stateNode, r11, e11), lJ(n11, e11), false;
            case 1:
              if (t11 = n11.type, a10 = n11.stateNode, 0 == (128 & n11.flags) && ("function" == typeof t11.getDerivedStateFromError || null !== a10 && "function" == typeof a10.componentDidCatch && (null === u1 || !u1.has(a10))))
                return n11.flags |= 65536, l11 &= -l11, n11.lanes |= l11, oW(l11 = oB(l11), e11, n11, r11), lJ(n11, l11), false;
              break;
            case 22:
              if (null !== n11.memoizedState)
                return n11.flags |= 65536, false;
          }
          n11 = n11.return;
        } while (null !== n11);
        return false;
      }(e10, l10, t10, n10, uI)) {
        uj = 1, oH(e10, rF(n10, e10.current)), uF = null;
        return;
      }
    } catch (t11) {
      if (null !== l10)
        throw uF = l10, t11;
      uj = 1, oH(e10, rF(n10, e10.current)), uF = null;
      return;
    }
    32768 & t10.flags ? (rX || 1 === r10 ? e10 = true : uU || 0 != (536870912 & uI) ? e10 = false : (uA = e10 = true, (2 === r10 || 9 === r10 || 3 === r10 || 6 === r10) && null !== (r10 = ae.current) && 13 === r10.tag && (r10.flags |= 16384)), sx(t10, e10)) : sE(t10);
  }
  function sE(e10) {
    var t10 = e10;
    do {
      if (0 != (32768 & t10.flags))
        return void sx(t10, uA);
      e10 = t10.return;
      var n10 = function(e11, t11, n11) {
        var r10 = t11.pendingProps;
        switch (rq(t11), t11.tag) {
          case 16:
          case 15:
          case 0:
          case 11:
          case 7:
          case 8:
          case 12:
          case 9:
          case 14:
          case 1:
            return iw(t11), null;
          case 3:
            return n11 = t11.stateNode, r10 = null, null !== e11 && (r10 = e11.memoizedState.cache), t11.memoizedState.cache !== r10 && (t11.flags |= 2048), ln(lm), ea(), n11.pendingContext && (n11.context = n11.pendingContext, n11.pendingContext = null), (null === e11 || null === e11.child) && (r4(t11) ? ig(t11) : null === e11 || e11.memoizedState.isDehydrated && 0 == (256 & t11.flags) || (t11.flags |= 1024, r5())), iw(t11), null;
          case 26:
            var l10 = t11.type, a10 = t11.memoizedState;
            return null === e11 ? (ig(t11), null !== a10 ? (iw(t11), iy(t11, a10)) : (iw(t11), iv(t11, l10, null, r10, n11))) : a10 ? a10 !== e11.memoizedState ? (ig(t11), iw(t11), iy(t11, a10)) : (iw(t11), t11.flags &= -16777217) : ((e11 = e11.memoizedProps) !== r10 && ig(t11), iw(t11), iv(t11, l10, e11, r10, n11)), null;
          case 27:
            if (ei(t11), n11 = en.current, l10 = t11.type, null !== e11 && null != t11.stateNode)
              e11.memoizedProps !== r10 && ig(t11);
            else {
              if (!r10) {
                if (null === t11.stateNode)
                  throw Error(i(166));
                return iw(t11), t11.subtreeFlags &= -33554433, null;
              }
              e11 = ee.current, r4(t11) ? r2(t11) : (t11.stateNode = e11 = fr(l10, r10, n11), ig(t11));
            }
            return iw(t11), t11.subtreeFlags &= -33554433, null;
          case 5:
            if (ei(t11), l10 = t11.type, null !== e11 && null != t11.stateNode)
              e11.memoizedProps !== r10 && ig(t11);
            else {
              if (!r10) {
                if (null === t11.stateNode)
                  throw Error(i(166));
                return iw(t11), t11.subtreeFlags &= -33554433, null;
              }
              if (a10 = ee.current, r4(t11))
                r2(t11);
              else {
                var o10 = cy(en.current);
                switch (a10) {
                  case 1:
                    a10 = o10.createElementNS("http://www.w3.org/2000/svg", l10);
                    break;
                  case 2:
                    a10 = o10.createElementNS("http://www.w3.org/1998/Math/MathML", l10);
                    break;
                  default:
                    switch (l10) {
                      case "svg":
                        a10 = o10.createElementNS("http://www.w3.org/2000/svg", l10);
                        break;
                      case "math":
                        a10 = o10.createElementNS("http://www.w3.org/1998/Math/MathML", l10);
                        break;
                      case "script":
                        (a10 = o10.createElement("div")).innerHTML = "<script><\/script>", a10 = a10.removeChild(a10.firstChild);
                        break;
                      case "select":
                        a10 = "string" == typeof r10.is ? o10.createElement("select", { is: r10.is }) : o10.createElement("select"), r10.multiple ? a10.multiple = true : r10.size && (a10.size = r10.size);
                        break;
                      default:
                        a10 = "string" == typeof r10.is ? o10.createElement(l10, { is: r10.is }) : o10.createElement(l10);
                    }
                }
                a10[eG] = t11, a10[eX] = r10;
                e:
                  for (o10 = t11.child; null !== o10; ) {
                    if (5 === o10.tag || 6 === o10.tag)
                      a10.appendChild(o10.stateNode);
                    else if (4 !== o10.tag && 27 !== o10.tag && null !== o10.child) {
                      o10.child.return = o10, o10 = o10.child;
                      continue;
                    }
                    if (o10 === t11)
                      break;
                    for (; null === o10.sibling; ) {
                      if (null === o10.return || o10.return === t11)
                        break e;
                      o10 = o10.return;
                    }
                    o10.sibling.return = o10.return, o10 = o10.sibling;
                  }
                switch (t11.stateNode = a10, cp(a10, l10, r10), l10) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    r10 = !!r10.autoFocus;
                    break;
                  case "img":
                    r10 = true;
                    break;
                  default:
                    r10 = false;
                }
                r10 && ig(t11);
              }
            }
            return iw(t11), t11.subtreeFlags &= -33554433, iv(t11, t11.type, null === e11 ? null : e11.memoizedProps, t11.pendingProps, n11), null;
          case 6:
            if (e11 && null != t11.stateNode)
              e11.memoizedProps !== r10 && ig(t11);
            else {
              if ("string" != typeof r10 && null === t11.stateNode)
                throw Error(i(166));
              if (e11 = en.current, r4(t11)) {
                if (e11 = t11.stateNode, n11 = t11.memoizedProps, r10 = null, null !== (l10 = rY))
                  switch (l10.tag) {
                    case 27:
                    case 5:
                      r10 = l10.memoizedProps;
                  }
                e11[eG] = t11, (e11 = !!(e11.nodeValue === n11 || null !== r10 && true === r10.suppressHydrationWarning || cc(e11.nodeValue, n11))) || r1(t11, true);
              } else
                (e11 = cy(e11).createTextNode(r10))[eG] = t11, t11.stateNode = e11;
            }
            return iw(t11), null;
          case 31:
            if (n11 = t11.memoizedState, null === e11 || null !== e11.memoizedState) {
              if (r10 = r4(t11), null !== n11) {
                if (null === e11) {
                  if (!r10)
                    throw Error(i(318));
                  if (!(e11 = null !== (e11 = t11.memoizedState) ? e11.dehydrated : null))
                    throw Error(i(557));
                  e11[eG] = t11;
                } else
                  r6(), 0 == (128 & t11.flags) && (t11.memoizedState = null), t11.flags |= 4;
                iw(t11), e11 = false;
              } else
                n11 = r5(), null !== e11 && null !== e11.memoizedState && (e11.memoizedState.hydrationErrors = n11), e11 = true;
              if (!e11) {
                if (256 & t11.flags)
                  return ao(t11), t11;
                return ao(t11), null;
              }
              if (0 != (128 & t11.flags))
                throw Error(i(558));
            }
            return iw(t11), null;
          case 13:
            if (r10 = t11.memoizedState, null === e11 || null !== e11.memoizedState && null !== e11.memoizedState.dehydrated) {
              if (l10 = r4(t11), null !== r10 && null !== r10.dehydrated) {
                if (null === e11) {
                  if (!l10)
                    throw Error(i(318));
                  if (!(l10 = null !== (l10 = t11.memoizedState) ? l10.dehydrated : null))
                    throw Error(i(317));
                  l10[eG] = t11;
                } else
                  r6(), 0 == (128 & t11.flags) && (t11.memoizedState = null), t11.flags |= 4;
                iw(t11), l10 = false;
              } else
                l10 = r5(), null !== e11 && null !== e11.memoizedState && (e11.memoizedState.hydrationErrors = l10), l10 = true;
              if (!l10) {
                if (256 & t11.flags)
                  return ao(t11), t11;
                return ao(t11), null;
              }
            }
            if (ao(t11), 0 != (128 & t11.flags))
              return t11.lanes = n11, t11;
            return n11 = null !== r10, e11 = null !== e11 && null !== e11.memoizedState, n11 && (r10 = t11.child, l10 = null, null !== r10.alternate && null !== r10.alternate.memoizedState && null !== r10.alternate.memoizedState.cachePool && (l10 = r10.alternate.memoizedState.cachePool.pool), a10 = null, null !== r10.memoizedState && null !== r10.memoizedState.cachePool && (a10 = r10.memoizedState.cachePool.pool), a10 !== l10 && (r10.flags |= 2048)), n11 !== e11 && n11 && (t11.child.flags |= 8192), ib(t11, t11.updateQueue), iw(t11), null;
          case 4:
            return ea(), null === e11 && ce(t11.stateNode.containerInfo), t11.flags |= 67108864, iw(t11), null;
          case 10:
            return ln(t11.type), iw(t11), null;
          case 19:
            if (as(t11), null === (r10 = t11.memoizedState))
              return iw(t11), null;
            if (l10 = 0 != (128 & t11.flags), null === (a10 = r10.rendering))
              if (l10)
                ik(r10, false);
              else {
                if (0 !== uj || null !== e11 && 0 != (128 & e11.flags))
                  for (e11 = t11.child; null !== e11; ) {
                    if (null !== (a10 = ac(e11))) {
                      for (t11.flags |= 128, ik(r10, false), t11.updateQueue = e11 = a10.updateQueue, ib(t11, e11), t11.subtreeFlags = 0, e11 = n11, n11 = t11.child; null !== n11; )
                        rC(n11, e11), n11 = n11.sibling;
                      return au(t11, 1 & ai.current | 2), rX && rB(t11, r10.treeForkCount), t11.child;
                    }
                    e11 = e11.sibling;
                  }
                null !== r10.tail && ev() > uJ && (t11.flags |= 128, l10 = true, ik(r10, false), t11.lanes = 4194304);
              }
            else {
              if (!l10)
                if (null !== (e11 = ac(a10))) {
                  if (t11.flags |= 128, l10 = true, t11.updateQueue = e11 = e11.updateQueue, ib(t11, e11), ik(r10, true), null === r10.tail && "collapsed" !== r10.tailMode && "visible" !== r10.tailMode && !a10.alternate && !rX)
                    return iw(t11), null;
                } else
                  2 * ev() - r10.renderingStartTime > uJ && 536870912 !== n11 && (t11.flags |= 128, l10 = true, ik(r10, false), t11.lanes = 4194304);
              r10.isBackwards ? (a10.sibling = t11.child, t11.child = a10) : (null !== (e11 = r10.last) ? e11.sibling = a10 : t11.child = a10, r10.last = a10);
            }
            if (null !== r10.tail) {
              e11 = r10.tail;
              e: {
                for (n11 = e11; null !== n11; ) {
                  if (null !== n11.alternate) {
                    n11 = false;
                    break e;
                  }
                  n11 = n11.sibling;
                }
                n11 = true;
              }
              return r10.rendering = e11, r10.tail = e11.sibling, r10.renderingStartTime = ev(), e11.sibling = null, a10 = ai.current, a10 = l10 ? 1 & a10 | 2 : 1 & a10, "visible" === r10.tailMode || "collapsed" === r10.tailMode || !n11 || rX ? au(t11, a10) : (n11 = a10, J(ae, t11), J(ai, n11), null === at && (at = t11)), rX && rB(t11, r10.treeForkCount), e11;
            }
            return iw(t11), null;
          case 22:
          case 23:
            return ao(t11), l7(), r10 = null !== t11.memoizedState, null !== e11 ? null !== e11.memoizedState !== r10 && (t11.flags |= 8192) : r10 && (t11.flags |= 8192), r10 ? 0 != (536870912 & n11) && 0 == (128 & t11.flags) && (iw(t11), 6 & t11.subtreeFlags && (t11.flags |= 8192)) : iw(t11), null !== (n11 = t11.updateQueue) && ib(t11, n11.retryQueue), n11 = null, null !== e11 && null !== e11.memoizedState && null !== e11.memoizedState.cachePool && (n11 = e11.memoizedState.cachePool.pool), r10 = null, null !== t11.memoizedState && null !== t11.memoizedState.cachePool && (r10 = t11.memoizedState.cachePool.pool), r10 !== n11 && (t11.flags |= 2048), null !== e11 && Z(lN), null;
          case 24:
            return n11 = null, null !== e11 && (n11 = e11.memoizedState.cache), t11.memoizedState.cache !== n11 && (t11.flags |= 2048), ln(lm), iw(t11), null;
          case 25:
            return null;
          case 30:
            return t11.flags |= 33554432, iw(t11), null;
        }
        throw Error(i(156, t11.tag));
      }(t10.alternate, t10, uH);
      if (null !== n10) {
        uF = n10;
        return;
      }
      if (null !== (t10 = t10.sibling)) {
        uF = t10;
        return;
      }
      uF = t10 = e10;
    } while (null !== t10);
    0 === uj && (uj = 5);
  }
  function sx(e10, t10) {
    do {
      var n10 = function(e11, t11) {
        switch (rq(t11), t11.tag) {
          case 1:
            return 65536 & (e11 = t11.flags) ? (t11.flags = -65537 & e11 | 128, t11) : null;
          case 3:
            return ln(lm), ea(), 0 != (65536 & (e11 = t11.flags)) && 0 == (128 & e11) ? (t11.flags = -65537 & e11 | 128, t11) : null;
          case 26:
          case 27:
          case 5:
            return ei(t11), null;
          case 31:
            if (null !== t11.memoizedState) {
              if (ao(t11), null === t11.alternate)
                throw Error(i(340));
              r6();
            }
            return 65536 & (e11 = t11.flags) ? (t11.flags = -65537 & e11 | 128, t11) : null;
          case 13:
            if (ao(t11), null !== (e11 = t11.memoizedState) && null !== e11.dehydrated) {
              if (null === t11.alternate)
                throw Error(i(340));
              r6();
            }
            return 65536 & (e11 = t11.flags) ? (t11.flags = -65537 & e11 | 128, t11) : null;
          case 19:
            return as(t11), 65536 & (e11 = t11.flags) ? (t11.flags = -65537 & e11 | 128, null !== (e11 = t11.memoizedState) && (e11.rendering = null, e11.tail = null), t11.flags |= 4, t11) : null;
          case 4:
            return ea(), null;
          case 10:
            return ln(t11.type), null;
          case 22:
          case 23:
            return ao(t11), l7(), null !== e11 && Z(lN), 65536 & (e11 = t11.flags) ? (t11.flags = -65537 & e11 | 128, t11) : null;
          case 24:
            return ln(lm), null;
          default:
            return null;
        }
      }(e10.alternate, e10);
      if (null !== n10) {
        n10.flags &= 32767, uF = n10;
        return;
      }
      if (null !== (n10 = e10.return) && (n10.flags |= 32768, n10.subtreeFlags = 0, n10.deletions = null), !t10 && null !== (e10 = e10.sibling)) {
        uF = e10;
        return;
      }
      uF = e10 = n10;
    } while (null !== e10);
    uj = 6, uF = null;
  }
  function sN(e10, t10, n10, r10, l10, a10, o10, u10, s10, c10, f10, d2) {
    e10.cancelPendingCommit = null;
    do
      sL();
    while (0 !== u2);
    if (0 != (6 & uL))
      throw Error(i(327));
    if (null !== t10) {
      if (t10 === e10.current)
        throw Error(i(177));
      e10 === uD && (uF = uD = null, uI = 0), u4 = t10, u3 = e10, u6 = n10, u8 = l10, u9 = r10, function(e11, t11, n11, r11, l11, a11, o11) {
        var i10, u11 = t11.lanes | t11.childLanes;
        if (u5 = u11, !function(e12, t12, n12, r12, l12, a12) {
          var o12 = e12.pendingLanes;
          e12.pendingLanes = n12, e12.suspendedLanes = 0, e12.pingedLanes = 0, e12.warmLanes = 0, e12.expiredLanes &= n12, e12.entangledLanes &= n12, e12.errorRecoveryDisabledLanes &= n12, e12.shellSuspendCounter = 0;
          var i11 = e12.entanglements, u12 = e12.expirationTimes, s11 = e12.hiddenUpdates;
          for (n12 = o12 & ~n12; 0 < n12; ) {
            var c11 = 31 - eP(n12), f11 = 1 << c11;
            i11[c11] = 0, u12[c11] = -1;
            var d3 = s11[c11];
            if (null !== d3)
              for (s11[c11] = null, c11 = 0; c11 < d3.length; c11++) {
                var p2 = d3[c11];
                null !== p2 && (p2.lane &= -536870913);
              }
            n12 &= ~f11;
          }
          0 !== r12 && ej(e12, r12, 0), 0 !== a12 && 0 === l12 && 0 !== e12.tag && (e12.suspendedLanes |= a12 & ~(o12 & ~t12));
        }(e11, n11, u11 |= rh, r11, l11, a11), se = null, (335544064 & n11) === n11 ? (i10 = e11.transitionTypes, e11.transitionTypes = null, st = i10, r11 = 10262) : (st = null, r11 = 10256), 0 != (t11.subtreeFlags & r11) || 0 != (t11.flags & r11) ? (e11.callbackNode = null, e11.callbackPriority = 0, ep(ew, function() {
          return sD(), null;
        })) : (e11.callbackNode = null, e11.callbackPriority = 0), i$ = false, r11 = 0 != (13878 & t11.flags), 0 != (13878 & t11.subtreeFlags) || r11) {
          r11 = Q.T, Q.T = null, l11 = q.p, q.p = 2, a11 = uL, uL |= 4;
          try {
            !function(e12, t12, n12) {
              if (e12 = e12.containerInfo, cg = fV, nG(e12 = nY(e12))) {
                if ("selectionStart" in e12)
                  var r12 = { start: e12.selectionStart, end: e12.selectionEnd };
                else
                  e: {
                    var l12 = (r12 = (r12 = e12.ownerDocument) && r12.defaultView || window).getSelection && r12.getSelection();
                    if (l12 && 0 !== l12.rangeCount) {
                      r12 = l12.anchorNode;
                      var a12, o12 = l12.anchorOffset, i11 = l12.focusNode;
                      l12 = l12.focusOffset;
                      try {
                        r12.nodeType, i11.nodeType;
                      } catch (e13) {
                        r12 = null;
                        break e;
                      }
                      var u12 = 0, s11 = -1, c11 = -1, f11 = 0, d3 = 0, p2 = e12, m2 = null;
                      t:
                        for (; ; ) {
                          for (; p2 !== r12 || 0 !== o12 && 3 !== p2.nodeType || (s11 = u12 + o12), p2 !== i11 || 0 !== l12 && 3 !== p2.nodeType || (c11 = u12 + l12), 3 === p2.nodeType && (u12 += p2.nodeValue.length), null !== (a12 = p2.firstChild); )
                            m2 = p2, p2 = a12;
                          for (; ; ) {
                            if (p2 === e12)
                              break t;
                            if (m2 === r12 && ++f11 === o12 && (s11 = u12), m2 === i11 && ++d3 === l12 && (c11 = u12), null !== (a12 = p2.nextSibling))
                              break;
                            m2 = (p2 = m2).parentNode;
                          }
                          p2 = a12;
                        }
                      r12 = -1 === s11 || -1 === c11 ? null : { start: s11, end: c11 };
                    } else
                      r12 = null;
                  }
                r12 = r12 || { start: 0, end: 0 };
              } else
                r12 = null;
              for (cv = { focusedElem: e12, selectionRange: r12 }, fV = false, n12 = (335544064 & n12) === n12, i5 = t12, t12 = n12 ? 9270 : 1024; null !== i5; ) {
                if (e12 = i5, n12 && null !== (r12 = e12.deletions))
                  for (o12 = 0; o12 < r12.length; o12++)
                    n12 && iX(r12[o12]);
                if (null === e12.alternate && 0 != (2 & e12.flags))
                  n12 && ij(e12), ut(n12);
                else {
                  if (22 === e12.tag) {
                    if (r12 = e12.alternate, null !== e12.memoizedState) {
                      null !== r12 && null === r12.memoizedState && n12 && iX(r12), ut(n12);
                      continue;
                    } else if (null !== r12 && null !== r12.memoizedState) {
                      n12 && ij(e12), ut(n12);
                      continue;
                    }
                  }
                  r12 = e12.child, 0 != (e12.subtreeFlags & t12) && null !== r12 ? (r12.return = e12, i5 = r12) : (n12 && function e13(t13) {
                    for (t13 = t13.child; null !== t13; ) {
                      if (30 === t13.tag) {
                        var n13 = t13.memoizedProps, r13 = rs(n13, t13.stateNode);
                        n13 = rf(n13.default, n13.update), t13.flags &= -5, "none" !== n13 && iQ(t13, r13, n13, t13.memoizedState = [], false);
                      } else
                        0 != (33554432 & t13.subtreeFlags) && e13(t13);
                      t13 = t13.sibling;
                    }
                  }(e12), ut(n12));
                }
              }
              iH = null;
            }(e11, t11, n11);
          } finally {
            uL = a11, q.p = l11, Q.T = r11;
          }
        }
        u2 = 1, i$ ? u7 = function(e12, t12, n12, r12, l12, a12, o12, i11, u12) {
          var s11 = 9 === t12.nodeType ? t12 : t12.ownerDocument;
          try {
            var c11 = s11.startViewTransition({ update: function() {
              var t13 = s11.defaultView, n13 = t13.navigation && t13.navigation.transition, o13 = s11.fonts.status;
              r12();
              var i12 = [];
              if ("loaded" === o13 && (s11.documentElement.clientHeight, "loading" === s11.fonts.status && i12.push(s11.fonts.ready)), o13 = i12.length, null !== e12)
                for (var u13 = e12.suspenseyImages, c12 = 0, f12 = 0; f12 < u13.length; f12++) {
                  var d3 = u13[f12];
                  if (!d3.complete) {
                    var p2 = d3.getBoundingClientRect();
                    if (0 < p2.bottom && 0 < p2.right && p2.top < t13.innerHeight && p2.left < t13.innerWidth) {
                      if ((c12 += fC(d3)) > fP) {
                        i12.length = o13;
                        break;
                      }
                      d3 = new Promise(cA.bind(d3)), i12.push(d3);
                    }
                  }
                }
              return 0 < i12.length ? (t13 = Promise.race([Promise.all(i12), new Promise(function(e13) {
                return setTimeout(e13, 500);
              })]).then(l12, l12), (n13 ? Promise.allSettled([n13.finished, t13]) : t13).then(a12, a12)) : (l12(), n13) ? n13.finished.then(a12, a12) : void a12();
            }, types: n12 });
            s11.__reactViewTransition = c11;
            var f11 = [];
            return c11.ready.then(function() {
              for (var e13 = s11.documentElement.getAnimations({ subtree: true }), t13 = 0; t13 < e13.length; t13++) {
                var n13 = e13[t13], r13 = n13.effect, l13 = r13.pseudoElement;
                if (null != l13 && l13.startsWith("::view-transition")) {
                  f11.push(n13), n13 = r13.getKeyframes();
                  for (var a13 = l13 = void 0, i12 = true, u13 = 0; u13 < n13.length; u13++) {
                    var c12 = n13[u13], d3 = c12.width;
                    if (void 0 === l13)
                      l13 = d3;
                    else if (l13 !== d3) {
                      i12 = false;
                      break;
                    }
                    if (d3 = c12.height, void 0 === a13)
                      a13 = d3;
                    else if (a13 !== d3) {
                      i12 = false;
                      break;
                    }
                    delete c12.width, delete c12.height, "none" === c12.transform && delete c12.transform;
                  }
                  i12 && void 0 !== l13 && void 0 !== a13 && (r13.setKeyframes(n13), (i12 = getComputedStyle(r13.target, r13.pseudoElement)).width !== l13 || i12.height !== a13) && ((i12 = n13[0]).width = l13, i12.height = a13, (i12 = n13[n13.length - 1]).width = l13, i12.height = a13, r13.setKeyframes(n13));
                }
              }
              o12();
            }, function(e13) {
              s11.__reactViewTransition === c11 && (s11.__reactViewTransition = null);
              try {
                "object" == typeof e13 && null !== e13 && "InvalidStateError" === e13.name && ("View transition was skipped because document visibility state is hidden." === e13.message || "Skipping view transition because document visibility state has become hidden." === e13.message || "Skipping view transition because viewport size changed." === e13.message || "Transition was aborted because of invalid state" === e13.message) && (e13 = null), null !== e13 && u12(e13);
              } finally {
                r12(), l12(), o12();
              }
            }), c11.finished.finally(function() {
              for (var e13 = 0; e13 < f11.length; e13++)
                f11[e13].cancel();
              s11.__reactViewTransition === c11 && (s11.__reactViewTransition = null), i11();
            }), c11;
          } catch (e13) {
            return r12(), l12(), o12(), null;
          }
        }(o11, e11.containerInfo, st, sT, sP, sC, sz, sD, s_) : (sT(), sP(), sz());
      }(e10, t10, n10, o10, u10, s10, d2);
    }
  }
  function s_(e10) {
    0 !== u2 && (0, u3.onRecoverableError)(e10, { componentStack: null });
  }
  function sC() {
    3 === u2 && (u2 = 0, ug(u4, u3), u2 = 4);
  }
  function sT() {
    if (1 === u2) {
      u2 = 0;
      var e10 = u3, t10 = u4, n10 = u6, r10 = 0 != (13878 & t10.flags);
      if (0 != (13878 & t10.subtreeFlags) || r10) {
        r10 = Q.T, Q.T = null;
        var l10 = q.p;
        q.p = 2;
        var a10 = uL;
        uL |= 4;
        try {
          i9 = i7 = false, up(t10, e10, n10), n10 = cv;
          var o10 = nY(e10.containerInfo), i10 = n10.focusedElem, u10 = n10.selectionRange;
          if (o10 !== i10 && i10 && i10.ownerDocument && function e11(t11, n11) {
            return !!t11 && !!n11 && (t11 === n11 || (!t11 || 3 !== t11.nodeType) && (n11 && 3 === n11.nodeType ? e11(t11, n11.parentNode) : "contains" in t11 ? t11.contains(n11) : !!t11.compareDocumentPosition && !!(16 & t11.compareDocumentPosition(n11))));
          }(i10.ownerDocument.documentElement, i10)) {
            if (null !== u10 && nG(i10)) {
              var s10 = u10.start, c10 = u10.end;
              if (void 0 === c10 && (c10 = s10), "selectionStart" in i10)
                i10.selectionStart = s10, i10.selectionEnd = Math.min(c10, i10.value.length);
              else {
                var f10 = i10.ownerDocument || document, d2 = f10 && f10.defaultView || window;
                if (d2.getSelection) {
                  var p2 = d2.getSelection(), m2 = i10.textContent.length, h2 = Math.min(u10.start, m2), g2 = void 0 === u10.end ? h2 : Math.min(u10.end, m2);
                  !p2.extend && h2 > g2 && (o10 = g2, g2 = h2, h2 = o10);
                  var v2 = nK(i10, h2), y2 = nK(i10, g2);
                  if (v2 && y2 && (1 !== p2.rangeCount || p2.anchorNode !== v2.node || p2.anchorOffset !== v2.offset || p2.focusNode !== y2.node || p2.focusOffset !== y2.offset)) {
                    var b2 = f10.createRange();
                    b2.setStart(v2.node, v2.offset), p2.removeAllRanges(), h2 > g2 ? (p2.addRange(b2), p2.extend(y2.node, y2.offset)) : (b2.setEnd(y2.node, y2.offset), p2.addRange(b2));
                  }
                }
              }
            }
            for (f10 = [], p2 = i10; p2 = p2.parentNode; )
              1 === p2.nodeType && f10.push({ element: p2, left: p2.scrollLeft, top: p2.scrollTop });
            for ("function" == typeof i10.focus && i10.focus(), i10 = 0; i10 < f10.length; i10++) {
              var k2 = f10[i10];
              k2.element.scrollLeft = k2.left, k2.element.scrollTop = k2.top;
            }
          }
          fV = !!cg, cv = cg = null;
        } finally {
          uL = a10, q.p = l10, Q.T = r10;
        }
      }
      e10.current = t10, u2 = 2;
    }
  }
  function sP() {
    if (2 === u2) {
      u2 = 0;
      var e10 = u3, t10 = u4, n10 = 0 != (8772 & t10.flags);
      if (0 != (8772 & t10.subtreeFlags) || n10) {
        n10 = Q.T, Q.T = null;
        var r10 = q.p;
        q.p = 2;
        var l10 = uL;
        uL |= 4;
        try {
          un(e10, t10.alternate, t10);
        } finally {
          uL = l10, q.p = r10, Q.T = n10;
        }
      }
      u2 = 3;
    }
  }
  function sz() {
    if (4 === u2 || 3 === u2) {
      u2 = 0;
      var e10 = u7;
      u7 = null, eg();
      var t10 = u3, n10 = u4, r10 = u6, l10 = u9, a10 = (335544064 & r10) === r10 ? 10262 : 10256;
      if (0 != (n10.subtreeFlags & a10) || 0 != (n10.flags & a10) ? u2 = 5 : (u2 = 0, u4 = u3 = null, sO(t10, t10.pendingLanes)), 0 === (a10 = t10.pendingLanes) && (u1 = null), eQ(r10), n10 = n10.stateNode, eC && "function" == typeof eC.onCommitFiberRoot)
        try {
          eC.onCommitFiberRoot(e_, n10, void 0, 128 == (128 & n10.current.flags));
        } catch (e11) {
        }
      if (null !== l10) {
        n10 = Q.T, a10 = q.p, q.p = 2, Q.T = null;
        try {
          for (var o10 = t10.onRecoverableError, i10 = 0; i10 < l10.length; i10++) {
            var u10 = l10[i10];
            o10(u10.value, { componentStack: u10.stack });
          }
        } finally {
          Q.T = n10, q.p = a10;
        }
      }
      if (l10 = se, o10 = st, st = null, null !== l10 && (se = null, null === o10 && (o10 = []), null !== e10))
        for (u10 = 0; u10 < l10.length; u10++)
          void 0 !== (n10 = (0, l10[u10])(o10)) && e10.finished.finally(n10);
      0 != (3 & u6) && sL(), sq(t10), a10 = t10.pendingLanes, 0 != (261930 & r10) && 0 != (42 & a10) ? t10 === sr ? sn++ : (sn = 0, sr = t10) : (sn = 0, sr = null), sK(0, false);
    }
  }
  function sO(e10, t10) {
    0 == (e10.pooledCacheLanes &= t10) && null != (t10 = e10.pooledCache) && (e10.pooledCache = null, lg(t10));
  }
  function sL() {
    return null !== u7 && (u7.skipTransition(), u7 = null), sT(), sP(), sz(), sD();
  }
  function sD() {
    if (5 !== u2)
      return false;
    var e10 = u3, t10 = u5;
    u5 = 0;
    var n10 = eQ(u6), r10 = Q.T, l10 = q.p;
    try {
      q.p = 32 > n10 ? 32 : n10, Q.T = null, n10 = u8, u8 = null;
      var a10 = u3, o10 = u6;
      if (u2 = 0, u4 = u3 = null, u6 = 0, 0 != (6 & uL))
        throw Error(i(331));
      var u10 = uL;
      if (uL |= 4, uT(a10.current), uw(a10, a10.current, o10, n10), uL = u10, sK(0, false), eC && "function" == typeof eC.onPostCommitFiberRoot)
        try {
          eC.onPostCommitFiberRoot(e_, a10);
        } catch (e11) {
        }
      return true;
    } finally {
      q.p = l10, Q.T = r10, sO(e10, t10);
    }
  }
  function sF(e10, t10, n10) {
    t10 = rF(n10, t10), t10 = oV(e10.stateNode, t10, 2), null !== (e10 = lX(e10, t10, 2)) && (eH(e10, 2), sq(e10));
  }
  function sI(e10, t10, n10) {
    if (3 === e10.tag)
      sF(e10, e10, n10);
    else
      for (; null !== t10; ) {
        if (3 === t10.tag) {
          sF(t10, e10, n10);
          break;
        }
        if (1 === t10.tag) {
          var r10 = t10.stateNode;
          if ("function" == typeof t10.type.getDerivedStateFromError || "function" == typeof r10.componentDidCatch && (null === u1 || !u1.has(r10))) {
            e10 = rF(n10, e10), null !== (r10 = lX(t10, n10 = oB(2), 2)) && (oW(n10, r10, t10, e10), eH(r10, 2), sq(r10));
            break;
          }
        }
        t10 = t10.return;
      }
  }
  function sM(e10, t10, n10) {
    var r10 = e10.pingCache;
    if (null === r10) {
      r10 = e10.pingCache = new uO();
      var l10 = /* @__PURE__ */ new Set();
      r10.set(t10, l10);
    } else
      void 0 === (l10 = r10.get(t10)) && (l10 = /* @__PURE__ */ new Set(), r10.set(t10, l10));
    l10.has(n10) || (u$ = true, l10.add(n10), e10 = sR.bind(null, e10, t10, n10), t10.then(e10, e10));
  }
  function sR(e10, t10, n10) {
    var r10 = e10.pingCache;
    null !== r10 && r10.delete(t10), e10.pingedLanes |= e10.suspendedLanes & n10, e10.warmLanes &= ~n10, uD === e10 && (uI & n10) === n10 && ((4 === uj || 3 === uj && (62914560 & uI) === uI && 300 > ev() - uX) && 0 == (2 & uL) ? sp(e10, 0) : uW |= n10, uq === uI && (uq = 0)), sq(e10);
  }
  function sA(e10, t10) {
    0 === t10 && (t10 = eU()), null !== (e10 = rb(e10, t10)) && (eH(e10, t10), sq(e10));
  }
  function sU(e10) {
    var t10 = e10.memoizedState, n10 = 0;
    null !== t10 && (n10 = t10.retryLane), sA(e10, n10);
  }
  function s$(e10, t10) {
    var n10 = 0;
    switch (e10.tag) {
      case 31:
      case 13:
        var r10 = e10.stateNode, l10 = e10.memoizedState;
        null !== l10 && (n10 = l10.retryLane);
        break;
      case 19:
        r10 = e10.stateNode;
        break;
      case 22:
        r10 = e10.stateNode._retryCache;
        break;
      default:
        throw Error(i(314));
    }
    null !== r10 && r10.delete(t10), sA(e10, n10);
  }
  var sH = null, sj = null, sV = false, sB = false, sW = false, sQ = 0;
  function sq(e10) {
    e10 !== sj && null === e10.next && (null === sj ? sH = sj = e10 : sj = sj.next = e10), sB = true, sV || (sV = true, cT(function() {
      0 != (6 & uL) ? ep(eb, sY) : sG();
    }));
  }
  function sK(e10, t10) {
    if (!sW && sB) {
      sW = true;
      do
        for (var n10 = false, r10 = sH; null !== r10; ) {
          if (!t10)
            if (0 !== e10) {
              var l10 = r10.pendingLanes;
              if (0 === l10)
                var a10 = 0;
              else {
                var o10 = r10.suspendedLanes, i10 = r10.pingedLanes;
                a10 = 201326741 & (a10 = (1 << 31 - eP(42 | e10) + 1) - 1 & (l10 & ~(o10 & ~i10))) ? 201326741 & a10 | 1 : a10 ? 2 | a10 : 0;
              }
              0 !== a10 && (n10 = true, sJ(r10, a10));
            } else
              a10 = uI, 0 == (3 & (a10 = eM(r10, r10 === uD ? a10 : 0, null !== r10.cancelPendingCommit || -1 !== r10.timeoutHandle))) || eR(r10, a10) || (n10 = true, sJ(r10, a10));
          r10 = r10.next;
        }
      while (n10);
      sW = false;
    }
  }
  function sY() {
    sG();
  }
  function sG() {
    sB = sV = false;
    var e10, t10 = 0;
    0 === sQ || ((e10 = window.event) && "popstate" === e10.type ? e10 === cE || (cE = e10, 0) : (cE = null, 1)) || (t10 = sQ);
    for (var n10 = ev(), r10 = null, l10 = sH; null !== l10; ) {
      var a10 = l10.next, o10 = sX(l10, n10);
      0 === o10 ? (l10.next = null, null === r10 ? sH = a10 : r10.next = a10, null === a10 && (sj = r10)) : (r10 = l10, (0 !== t10 || 0 != (3 & o10)) && (sB = true)), l10 = a10;
    }
    0 !== u2 && 5 !== u2 || sK(t10, false), 0 !== sQ && (sQ = 0);
  }
  function sX(e10, t10) {
    for (var n10 = e10.suspendedLanes, r10 = e10.pingedLanes, l10 = e10.expirationTimes, a10 = -62914561 & e10.pendingLanes; 0 < a10; ) {
      var o10 = 31 - eP(a10), i10 = 1 << o10, u10 = l10[o10];
      -1 === u10 ? (0 == (i10 & n10) || 0 != (i10 & r10)) && (l10[o10] = function(e11, t11) {
        switch (e11) {
          case 1:
          case 2:
          case 4:
          case 8:
          case 64:
            return t11 + 250;
          case 16:
          case 32:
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
            return t11 + 5e3;
          default:
            return -1;
        }
      }(i10, t10)) : u10 <= t10 && (e10.expiredLanes |= i10), a10 &= ~i10;
    }
    if (t10 = uD, n10 = uI, n10 = eM(e10, e10 === t10 ? n10 : 0, null !== e10.cancelPendingCommit || -1 !== e10.timeoutHandle), r10 = e10.callbackNode, 0 === n10 || e10 === t10 && (2 === uM || 9 === uM) || null !== e10.cancelPendingCommit)
      return null !== r10 && null !== r10 && em(r10), e10.callbackNode = null, e10.callbackPriority = 0;
    if (0 == (3 & n10) || eR(e10, n10)) {
      if ((t10 = n10 & -n10) === e10.callbackPriority)
        return t10;
      switch (null !== r10 && em(r10), eQ(n10)) {
        case 2:
        case 8:
          n10 = ek;
          break;
        case 32:
        default:
          n10 = ew;
          break;
        case 268435456:
          n10 = eE;
      }
      return n10 = ep(n10, r10 = sZ.bind(null, e10)), e10.callbackPriority = t10, e10.callbackNode = n10, t10;
    }
    return null !== r10 && null !== r10 && em(r10), e10.callbackPriority = 2, e10.callbackNode = null, 2;
  }
  function sZ(e10, t10) {
    if (0 !== u2 && 5 !== u2)
      return e10.callbackNode = null, e10.callbackPriority = 0, null;
    var n10 = e10.callbackNode;
    if (sL() && e10.callbackNode !== n10)
      return null;
    var r10 = uI;
    return 0 === (r10 = eM(e10, e10 === uD ? r10 : 0, null !== e10.cancelPendingCommit || -1 !== e10.timeoutHandle)) ? null : (su(e10, r10, t10), sX(e10, ev()), null != e10.callbackNode && e10.callbackNode === n10 ? sZ.bind(null, e10) : null);
  }
  function sJ(e10, t10) {
    if (sL())
      return null;
    su(e10, t10, true);
  }
  function s0() {
    if (0 === sQ) {
      var e10 = lw;
      0 === e10 && (e10 = eL, 0 == (261888 & (eL <<= 1)) && (eL = 256)), sQ = e10;
    }
    return sQ;
  }
  function s1(e10) {
    return null == e10 || "symbol" == typeof e10 || "boolean" == typeof e10 ? null : "function" == typeof e10 ? e10 : tD(e10);
  }
  for (var s2 = 0; s2 < ro.length; s2++) {
    var s3 = ro[s2];
    ri(s3.toLowerCase(), "on" + (s3[0].toUpperCase() + s3.slice(1)));
  }
  ri(n9, "onAnimationEnd"), ri(n7, "onAnimationIteration"), ri(re, "onAnimationStart"), ri("dblclick", "onDoubleClick"), ri("focusin", "onFocus"), ri("focusout", "onBlur"), ri(rt, "onTransitionRun"), ri(rn, "onTransitionStart"), ri(rr, "onTransitionCancel"), ri(rl, "onTransitionEnd"), ta("onMouseEnter", ["mouseout", "mouseover"]), ta("onMouseLeave", ["mouseout", "mouseover"]), ta("onPointerEnter", ["pointerout", "pointerover"]), ta("onPointerLeave", ["pointerout", "pointerover"]), tl("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), tl("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), tl("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), tl("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), tl("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), tl("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var s4 = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), s6 = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(s4));
  function s5(e10, t10) {
    t10 = 0 != (4 & t10);
    for (var n10 = 0; n10 < e10.length; n10++) {
      var r10 = e10[n10], l10 = r10.event;
      r10 = r10.listeners;
      e: {
        var a10 = void 0;
        if (t10)
          for (var o10 = r10.length - 1; 0 <= o10; o10--) {
            var i10 = r10[o10], u10 = i10.instance, s10 = i10.currentTarget;
            if (i10 = i10.listener, u10 !== a10 && l10.isPropagationStopped())
              break e;
            a10 = i10, l10.currentTarget = s10;
            try {
              a10(l10);
            } catch (e11) {
              rd(e11);
            }
            l10.currentTarget = null, a10 = u10;
          }
        else
          for (o10 = 0; o10 < r10.length; o10++) {
            if (u10 = (i10 = r10[o10]).instance, s10 = i10.currentTarget, i10 = i10.listener, u10 !== a10 && l10.isPropagationStopped())
              break e;
            a10 = i10, l10.currentTarget = s10;
            try {
              a10(l10);
            } catch (e11) {
              rd(e11);
            }
            l10.currentTarget = null, a10 = u10;
          }
      }
    }
  }
  function s8(e10, t10) {
    var n10 = t10[eJ];
    void 0 === n10 && (n10 = t10[eJ] = /* @__PURE__ */ new Set());
    var r10 = e10 + "__bubble";
    n10.has(r10) || (ct(t10, e10, 2, false), n10.add(r10));
  }
  function s9(e10, t10, n10) {
    var r10 = 0;
    t10 && (r10 |= 4), ct(n10, e10, r10, t10);
  }
  var s7 = "_reactListening" + Math.random().toString(36).slice(2);
  function ce(e10) {
    if (!e10[s7]) {
      e10[s7] = true, tn.forEach(function(t11) {
        "selectionchange" !== t11 && (s6.has(t11) || s9(t11, false, e10), s9(t11, true, e10));
      });
      var t10 = 9 === e10.nodeType ? e10 : e10.ownerDocument;
      null === t10 || t10[s7] || (t10[s7] = true, s9("selectionchange", false, t10));
    }
  }
  function ct(e10, t10, n10, r10) {
    switch (fG(t10)) {
      case 2:
        var l10 = fB;
        break;
      case 8:
        l10 = fW;
        break;
      default:
        l10 = fQ;
    }
    n10 = l10.bind(null, t10, n10, e10), l10 = void 0, tB && ("touchstart" === t10 || "touchmove" === t10 || "wheel" === t10) && (l10 = true), r10 ? void 0 !== l10 ? e10.addEventListener(t10, n10, { capture: true, passive: l10 }) : e10.addEventListener(t10, n10, true) : void 0 !== l10 ? e10.addEventListener(t10, n10, { passive: l10 }) : e10.addEventListener(t10, n10, false);
  }
  function cn(e10, t10, n10, r10, l10) {
    var a10 = r10;
    if (0 == (1 & t10) && 0 == (2 & t10) && null !== r10)
      e:
        for (; ; ) {
          if (null === r10)
            return;
          var o10 = r10.tag;
          if (3 === o10 || 4 === o10) {
            var i10 = r10.stateNode.containerInfo;
            if (i10 === l10)
              break;
            if (4 === o10)
              for (o10 = r10.return; null !== o10; ) {
                var s10 = o10.tag;
                if ((3 === s10 || 4 === s10) && o10.stateNode.containerInfo === l10)
                  return;
                o10 = o10.return;
              }
            for (; null !== i10; ) {
              if (null === (o10 = e5(i10)))
                return;
              if (5 === (s10 = o10.tag) || 6 === s10 || 26 === s10 || 27 === s10) {
                r10 = a10 = o10;
                continue e;
              }
              i10 = i10.parentNode;
            }
          }
          r10 = r10.return;
        }
    tH(function() {
      var r11 = a10, l11 = tM(n10), o11 = [];
      e: {
        var i11 = ra.get(e10);
        if (void 0 !== i11) {
          var s11 = t5, c10 = e10;
          switch (e10) {
            case "keypress":
              if (0 === tG(n10))
                break e;
            case "keydown":
            case "keyup":
              s11 = nf;
              break;
            case "focusin":
              c10 = "focus", s11 = nn;
              break;
            case "focusout":
              c10 = "blur", s11 = nn;
              break;
            case "beforeblur":
            case "afterblur":
              s11 = nn;
              break;
            case "click":
              if (2 === n10.button)
                break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              s11 = ne;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              s11 = nt;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              s11 = nm;
              break;
            case n9:
            case n7:
            case re:
              s11 = nr;
              break;
            case rl:
              s11 = nh;
              break;
            case "scroll":
            case "scrollend":
              s11 = t9;
              break;
            case "wheel":
              s11 = ng;
              break;
            case "copy":
            case "cut":
            case "paste":
              s11 = nl;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              s11 = nd;
              break;
            case "submit":
              s11 = np;
              break;
            case "toggle":
            case "beforetoggle":
              s11 = nv;
          }
          var f10 = 0 != (4 & t10), d2 = !f10 && ("scroll" === e10 || "scrollend" === e10), p2 = f10 ? null !== i11 ? i11 + "Capture" : null : i11;
          f10 = [];
          for (var m2, h2 = r11; null !== h2; ) {
            var g2 = h2;
            if (m2 = g2.stateNode, 5 !== (g2 = g2.tag) && 26 !== g2 && 27 !== g2 || null === m2 || null === p2 || null != (g2 = tj(h2, p2)) && f10.push(cr(h2, g2, m2)), d2)
              break;
            h2 = h2.return;
          }
          0 < f10.length && (i11 = new s11(i11, c10, null, n10, l11), o11.push({ event: i11, listeners: f10 }));
        }
      }
      if (0 == (7 & t10)) {
        s11 = "mouseover" === e10 || "pointerover" === e10, i11 = "mouseout" === e10 || "pointerout" === e10, !(s11 && n10 !== tI && (c10 = n10.relatedTarget || n10.fromElement) && (e5(c10) || c10[eZ])) && (i11 || s11) && (c10 = l11.window === l11 ? l11 : (s11 = l11.ownerDocument) ? s11.defaultView || s11.parentWindow : window, i11 ? (s11 = n10.relatedTarget || n10.toElement, i11 = r11, null !== (s11 = s11 ? e5(s11) : null) && (d2 = u(s11), f10 = s11.tag, s11 !== d2 || 5 !== f10 && 27 !== f10 && 6 !== f10) && (s11 = null)) : (i11 = null, s11 = r11), i11 !== s11 && (f10 = ne, g2 = "onMouseLeave", p2 = "onMouseEnter", h2 = "mouse", ("pointerout" === e10 || "pointerover" === e10) && (f10 = nd, g2 = "onPointerLeave", p2 = "onPointerEnter", h2 = "pointer"), d2 = null == i11 ? c10 : e9(i11), m2 = null == s11 ? c10 : e9(s11), (c10 = new f10(g2, h2 + "leave", i11, n10, l11)).target = d2, c10.relatedTarget = m2, g2 = null, e5(l11) === r11 && ((f10 = new f10(p2, h2 + "enter", s11, n10, l11)).target = m2, f10.relatedTarget = d2, g2 = f10), d2 = g2, f10 = i11 && s11 ? S(i11, s11, ca) : null, null !== i11 && co(o11, c10, i11, f10, false), null !== s11 && null !== d2 && co(o11, d2, s11, f10, true)));
        e: {
          if ("select" === (s11 = (i11 = r11 ? e9(r11) : window).nodeName && i11.nodeName.toLowerCase()) || "input" === s11 && "file" === i11.type)
            var v2, y2 = nF;
          else if (nT(i11))
            if (nI)
              y2 = nV;
            else {
              y2 = nH;
              var b2 = n$;
            }
          else
            (s11 = i11.nodeName) && "input" === s11.toLowerCase() && ("checkbox" === i11.type || "radio" === i11.type) ? y2 = nj : r11 && tz(r11.elementType) && (y2 = nF);
          if (y2 && (y2 = y2(e10, r11))) {
            nP(o11, y2, n10, l11);
            break e;
          }
          b2 && b2(e10, i11, r11);
        }
        switch (b2 = r11 ? e9(r11) : window, e10) {
          case "focusin":
            (nT(b2) || "true" === b2.contentEditable) && (nZ = b2, nJ = r11, n0 = null);
            break;
          case "focusout":
            n0 = nJ = nZ = null;
            break;
          case "mousedown":
            n1 = true;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            n1 = false, n2(o11, n10, l11);
            break;
          case "selectionchange":
            if (nX)
              break;
          case "keydown":
          case "keyup":
            n2(o11, n10, l11);
        }
        if (nb)
          t: {
            switch (e10) {
              case "compositionstart":
                var k2 = "onCompositionStart";
                break t;
              case "compositionend":
                k2 = "onCompositionEnd";
                break t;
              case "compositionupdate":
                k2 = "onCompositionUpdate";
                break t;
            }
            k2 = void 0;
          }
        else
          n_ ? nx(e10, n10) && (k2 = "onCompositionEnd") : "keydown" === e10 && 229 === n10.keyCode && (k2 = "onCompositionStart");
        k2 && (nS && "ko" !== n10.locale && (n_ || "onCompositionStart" !== k2 ? "onCompositionEnd" === k2 && n_ && (v2 = tY()) : (tq = "value" in (tQ = l11) ? tQ.value : tQ.textContent, n_ = true)), 0 < (b2 = cl(r11, k2)).length && (k2 = new na(k2, e10, null, n10, l11), o11.push({ event: k2, listeners: b2 }), v2 ? k2.data = v2 : null !== (v2 = nN(n10)) && (k2.data = v2))), (v2 = nw ? function(e11, t11) {
          switch (e11) {
            case "compositionend":
              return nN(t11);
            case "keypress":
              if (32 !== t11.which)
                return null;
              return nE = true, " ";
            case "textInput":
              return " " === (e11 = t11.data) && nE ? null : e11;
            default:
              return null;
          }
        }(e10, n10) : function(e11, t11) {
          if (n_)
            return "compositionend" === e11 || !nb && nx(e11, t11) ? (e11 = tY(), tK = tq = tQ = null, n_ = false, e11) : null;
          switch (e11) {
            case "paste":
            default:
              return null;
            case "keypress":
              if (!(t11.ctrlKey || t11.altKey || t11.metaKey) || t11.ctrlKey && t11.altKey) {
                if (t11.char && 1 < t11.char.length)
                  return t11.char;
                if (t11.which)
                  return String.fromCharCode(t11.which);
              }
              return null;
            case "compositionend":
              return nS && "ko" !== t11.locale ? null : t11.data;
          }
        }(e10, n10)) && 0 < (k2 = cl(r11, "onBeforeInput")).length && (b2 = new na("onBeforeInput", "beforeinput", null, n10, l11), o11.push({ event: b2, listeners: k2 }), b2.data = v2);
        var w2 = e10;
        if ("submit" === w2 && r11 && r11.stateNode === l11) {
          var E2 = s1((l11[eX] || null).action), x2 = n10.submitter;
          x2 && null !== (w2 = (w2 = x2[eX] || null) ? s1(w2.formAction) : x2.getAttribute("formAction")) && (E2 = w2, x2 = null);
          var N2 = new t5("action", "action", null, n10, l11);
          o11.push({ event: N2, listeners: [{ instance: null, listener: function() {
            if (n10.defaultPrevented) {
              if (0 !== sQ) {
                var e11 = new FormData(l11, x2);
                oh(r11, { pending: true, data: e11, method: l11.method, action: E2 }, null, e11);
              }
            } else
              "function" == typeof E2 && (N2.preventDefault(), oh(r11, { pending: true, data: e11 = new FormData(l11, x2), method: l11.method, action: E2 }, E2, e11));
          }, currentTarget: l11 }] });
        }
      }
      s5(o11, t10);
    });
  }
  function cr(e10, t10, n10) {
    return { instance: e10, listener: t10, currentTarget: n10 };
  }
  function cl(e10, t10) {
    for (var n10 = t10 + "Capture", r10 = []; null !== e10; ) {
      var l10 = e10, a10 = l10.stateNode;
      if (5 !== (l10 = l10.tag) && 26 !== l10 && 27 !== l10 || null === a10 || (null != (l10 = tj(e10, n10)) && r10.unshift(cr(e10, l10, a10)), null != (l10 = tj(e10, t10)) && r10.push(cr(e10, l10, a10))), 3 === e10.tag)
        return r10;
      e10 = e10.return;
    }
    return [];
  }
  function ca(e10) {
    if (null === e10)
      return null;
    do
      e10 = e10.return;
    while (e10 && 5 !== e10.tag && 27 !== e10.tag);
    return e10 || null;
  }
  function co(e10, t10, n10, r10, l10) {
    for (var a10 = t10._reactName, o10 = []; null !== n10 && n10 !== r10; ) {
      var i10 = n10, u10 = i10.alternate, s10 = i10.stateNode;
      if (i10 = i10.tag, null !== u10 && u10 === r10)
        break;
      5 !== i10 && 26 !== i10 && 27 !== i10 || null === s10 || (u10 = s10, l10 ? null != (s10 = tj(n10, a10)) && o10.unshift(cr(n10, s10, u10)) : l10 || null != (s10 = tj(n10, a10)) && o10.push(cr(n10, s10, u10))), n10 = n10.return;
    }
    0 !== o10.length && e10.push({ event: t10, listeners: o10 });
  }
  var ci = /\r\n?/g, cu = /\u0000|\uFFFD/g;
  function cs(e10) {
    return ("string" == typeof e10 ? e10 : "" + e10).replace(ci, "\n").replace(cu, "");
  }
  function cc(e10, t10) {
    return t10 = cs(t10), cs(e10) === t10;
  }
  function cf(e10, t10, n10, r10, l10, a10) {
    switch (n10) {
      case "children":
        if ("string" == typeof r10)
          "body" === t10 || "textarea" === t10 && "" === r10 || t_(e10, r10);
        else {
          if ("number" != typeof r10 && "bigint" != typeof r10)
            return;
          "body" !== t10 && t_(e10, "" + r10);
        }
        break;
      case "className":
        td(e10, "class", r10);
        break;
      case "tabIndex":
        td(e10, "tabindex", r10);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        td(e10, n10, r10);
        break;
      case "style":
        tP(e10, r10, a10);
        return;
      case "data":
        if ("object" !== t10) {
          td(e10, "data", r10);
          break;
        }
      case "src":
      case "href":
        if ("" === r10 && ("a" !== t10 || "href" !== n10) || null == r10 || "function" == typeof r10 || "symbol" == typeof r10 || "boolean" == typeof r10) {
          e10.removeAttribute(n10);
          break;
        }
        r10 = tD(r10), e10.setAttribute(n10, r10);
        break;
      case "action":
      case "formAction":
        if ("function" == typeof r10) {
          e10.setAttribute(n10, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
          break;
        }
        if ("function" == typeof a10 && ("formAction" === n10 ? ("input" !== t10 && cf(e10, t10, "name", l10.name, l10, null), cf(e10, t10, "formEncType", l10.formEncType, l10, null), cf(e10, t10, "formMethod", l10.formMethod, l10, null), cf(e10, t10, "formTarget", l10.formTarget, l10, null)) : (cf(e10, t10, "encType", l10.encType, l10, null), cf(e10, t10, "method", l10.method, l10, null), cf(e10, t10, "target", l10.target, l10, null))), null == r10 || "symbol" == typeof r10 || "boolean" == typeof r10) {
          e10.removeAttribute(n10);
          break;
        }
        r10 = tD(r10), e10.setAttribute(n10, r10);
        break;
      case "onClick":
        null != r10 && (e10.onclick = tF);
        return;
      case "onScroll":
        null != r10 && s8("scroll", e10);
        return;
      case "onScrollEnd":
        null != r10 && s8("scrollend", e10);
        return;
      case "dangerouslySetInnerHTML":
        if (null != r10) {
          if ("object" != typeof r10 || !("__html" in r10))
            throw Error(i(61));
          if (null != (n10 = r10.__html)) {
            if (null != l10.children)
              throw Error(i(60));
            (null != a10 ? a10.__html : void 0) !== n10 && (e10.innerHTML = n10);
          }
        }
        break;
      case "multiple":
        e10.multiple = r10 && "function" != typeof r10 && "symbol" != typeof r10;
        break;
      case "muted":
        e10.muted = r10 && "function" != typeof r10 && "symbol" != typeof r10;
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
      case "autoFocus":
        break;
      case "xlinkHref":
        if (null == r10 || "function" == typeof r10 || "boolean" == typeof r10 || "symbol" == typeof r10) {
          e10.removeAttribute("xlink:href");
          break;
        }
        n10 = tD(r10), e10.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n10);
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        null != r10 && "function" != typeof r10 && "symbol" != typeof r10 ? e10.setAttribute(n10, r10) : e10.removeAttribute(n10);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        r10 && "function" != typeof r10 && "symbol" != typeof r10 ? e10.setAttribute(n10, "") : e10.removeAttribute(n10);
        break;
      case "capture":
      case "download":
        true === r10 ? e10.setAttribute(n10, "") : false !== r10 && null != r10 && "function" != typeof r10 && "symbol" != typeof r10 ? e10.setAttribute(n10, r10) : e10.removeAttribute(n10);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        null != r10 && "function" != typeof r10 && "symbol" != typeof r10 && !isNaN(r10) && 1 <= r10 ? e10.setAttribute(n10, r10) : e10.removeAttribute(n10);
        break;
      case "rowSpan":
      case "start":
        null == r10 || "function" == typeof r10 || "symbol" == typeof r10 || isNaN(r10) ? e10.removeAttribute(n10) : e10.setAttribute(n10, r10);
        break;
      case "popover":
        s8("beforetoggle", e10), s8("toggle", e10), tf(e10, "popover", r10);
        break;
      case "xlinkActuate":
        tp(e10, "http://www.w3.org/1999/xlink", "xlink:actuate", r10);
        break;
      case "xlinkArcrole":
        tp(e10, "http://www.w3.org/1999/xlink", "xlink:arcrole", r10);
        break;
      case "xlinkRole":
        tp(e10, "http://www.w3.org/1999/xlink", "xlink:role", r10);
        break;
      case "xlinkShow":
        tp(e10, "http://www.w3.org/1999/xlink", "xlink:show", r10);
        break;
      case "xlinkTitle":
        tp(e10, "http://www.w3.org/1999/xlink", "xlink:title", r10);
        break;
      case "xlinkType":
        tp(e10, "http://www.w3.org/1999/xlink", "xlink:type", r10);
        break;
      case "xmlBase":
        tp(e10, "http://www.w3.org/XML/1998/namespace", "xml:base", r10);
        break;
      case "xmlLang":
        tp(e10, "http://www.w3.org/XML/1998/namespace", "xml:lang", r10);
        break;
      case "xmlSpace":
        tp(e10, "http://www.w3.org/XML/1998/namespace", "xml:space", r10);
        break;
      case "is":
        tf(e10, "is", r10);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (2 < n10.length && ("o" === n10[0] || "O" === n10[0]) && ("n" === n10[1] || "N" === n10[1]))
          return;
        tf(e10, n10 = tO.get(n10) || n10, r10);
    }
    ts = true;
  }
  function cd(e10, t10, n10, r10, l10, a10) {
    switch (n10) {
      case "style":
        tP(e10, r10, a10);
        return;
      case "dangerouslySetInnerHTML":
        if (null != r10) {
          if ("object" != typeof r10 || !("__html" in r10))
            throw Error(i(61));
          if (null != (n10 = r10.__html)) {
            if (null != l10.children)
              throw Error(i(60));
            (null != a10 ? a10.__html : void 0) !== n10 && (e10.innerHTML = n10);
          }
        }
        break;
      case "children":
        if ("string" == typeof r10)
          t_(e10, r10);
        else {
          if ("number" != typeof r10 && "bigint" != typeof r10)
            return;
          t_(e10, "" + r10);
        }
        break;
      case "onScroll":
        null != r10 && s8("scroll", e10);
        return;
      case "onScrollEnd":
        null != r10 && s8("scrollend", e10);
        return;
      case "onClick":
        null != r10 && (e10.onclick = tF);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
      case "innerText":
      case "textContent":
        return;
      default:
        if (!tr.hasOwnProperty(n10))
          e: {
            if ("o" === n10[0] && "n" === n10[1] && (l10 = n10.endsWith("Capture"), a10 = n10.slice(2, l10 ? n10.length - 7 : void 0), "function" == typeof (t10 = null != (t10 = e10[eX] || null) ? t10[n10] : null) && e10.removeEventListener(a10, t10, l10), "function" == typeof r10)) {
              "function" != typeof t10 && null !== t10 && (n10 in e10 ? e10[n10] = null : e10.hasAttribute(n10) && e10.removeAttribute(n10)), e10.addEventListener(a10, r10, l10);
              break e;
            }
            ts = true, n10 in e10 ? e10[n10] = r10 : true === r10 ? e10.setAttribute(n10, "") : tf(e10, n10, r10);
          }
        return;
    }
    ts = true;
  }
  function cp(e10, t10, n10) {
    switch (t10) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        s8("error", e10), s8("load", e10);
        var r10, l10 = false, a10 = false;
        for (r10 in n10)
          if (n10.hasOwnProperty(r10)) {
            var o10 = n10[r10];
            if (null != o10)
              switch (r10) {
                case "src":
                  l10 = true;
                  break;
                case "srcSet":
                  a10 = true;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(i(137, t10));
                default:
                  cf(e10, t10, r10, o10, n10, null);
              }
          }
        a10 && cf(e10, t10, "srcSet", n10.srcSet, n10, null), l10 && cf(e10, t10, "src", n10.src, n10, null);
        return;
      case "input":
        s8("invalid", e10);
        var u10 = r10 = o10 = a10 = null, s10 = null, c10 = null;
        for (l10 in n10)
          if (n10.hasOwnProperty(l10)) {
            var f10 = n10[l10];
            if (null != f10)
              switch (l10) {
                case "name":
                  a10 = f10;
                  break;
                case "type":
                  o10 = f10;
                  break;
                case "checked":
                  s10 = f10;
                  break;
                case "defaultChecked":
                  c10 = f10;
                  break;
                case "value":
                  r10 = f10;
                  break;
                case "defaultValue":
                  u10 = f10;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (null != f10)
                    throw Error(i(137, t10));
                  break;
                default:
                  cf(e10, t10, l10, f10, n10, null);
              }
          }
        tw(e10, r10, u10, s10, c10, o10, a10, false);
        return;
      case "select":
        for (a10 in s8("invalid", e10), l10 = o10 = r10 = null, n10)
          if (n10.hasOwnProperty(a10) && null != (u10 = n10[a10]))
            switch (a10) {
              case "value":
                r10 = u10;
                break;
              case "defaultValue":
                o10 = u10;
                break;
              case "multiple":
                l10 = u10;
              default:
                cf(e10, t10, a10, u10, n10, null);
            }
        t10 = r10, n10 = o10, e10.multiple = !!l10, null != t10 ? tE(e10, !!l10, t10, false) : null != n10 && tE(e10, !!l10, n10, true);
        return;
      case "textarea":
        for (o10 in s8("invalid", e10), r10 = a10 = l10 = null, n10)
          if (n10.hasOwnProperty(o10) && null != (u10 = n10[o10]))
            switch (o10) {
              case "value":
                l10 = u10;
                break;
              case "defaultValue":
                a10 = u10;
                break;
              case "children":
                r10 = u10;
                break;
              case "dangerouslySetInnerHTML":
                if (null != u10)
                  throw Error(i(91));
                break;
              default:
                cf(e10, t10, o10, u10, n10, null);
            }
        tN(e10, l10, a10, r10);
        return;
      case "option":
        for (s10 in n10)
          n10.hasOwnProperty(s10) && null != (l10 = n10[s10]) && ("selected" === s10 ? e10.selected = l10 && "function" != typeof l10 && "symbol" != typeof l10 : cf(e10, t10, s10, l10, n10, null));
        return;
      case "dialog":
        s8("beforetoggle", e10), s8("toggle", e10), s8("cancel", e10), s8("close", e10);
        break;
      case "iframe":
      case "object":
        s8("load", e10);
        break;
      case "video":
      case "audio":
        for (l10 = 0; l10 < s4.length; l10++)
          s8(s4[l10], e10);
        break;
      case "image":
        s8("error", e10), s8("load", e10);
        break;
      case "details":
        s8("toggle", e10);
        break;
      case "embed":
      case "source":
      case "link":
        s8("error", e10), s8("load", e10);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (c10 in n10)
          if (n10.hasOwnProperty(c10) && null != (l10 = n10[c10]))
            switch (c10) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(i(137, t10));
              default:
                cf(e10, t10, c10, l10, n10, null);
            }
        return;
      default:
        if (tz(t10)) {
          for (f10 in n10)
            n10.hasOwnProperty(f10) && void 0 !== (l10 = n10[f10]) && cd(e10, t10, f10, l10, n10, void 0);
          return;
        }
    }
    for (u10 in n10)
      n10.hasOwnProperty(u10) && null != (l10 = n10[u10]) && cf(e10, t10, u10, l10, n10, null);
  }
  var cm = {};
  function ch(e10) {
    switch (e10) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return true;
      default:
        return false;
    }
  }
  var cg = null, cv = null;
  function cy(e10) {
    return 9 === e10.nodeType ? e10 : e10.ownerDocument;
  }
  function cb(e10) {
    switch (e10) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function ck(e10, t10) {
    if (0 === e10)
      switch (t10) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return 1 === e10 && "foreignObject" === t10 ? 0 : e10;
  }
  function cw(e10, t10, n10, r10) {
    return (n10 = cy(n10).createElement(e10))[eG] = r10, n10[eX] = t10, cp(n10, e10, t10), te(n10), n10;
  }
  function cS(e10, t10) {
    return "textarea" === e10 || "noscript" === e10 || "string" == typeof t10.children || "number" == typeof t10.children || "bigint" == typeof t10.children || "object" == typeof t10.dangerouslySetInnerHTML && null !== t10.dangerouslySetInnerHTML && null != t10.dangerouslySetInnerHTML.__html;
  }
  var cE = null, cx = "function" == typeof setTimeout ? setTimeout : void 0, cN = "function" == typeof clearTimeout ? clearTimeout : void 0, c_ = "function" == typeof Promise ? Promise : void 0, cC = "function" == typeof requestAnimationFrame ? requestAnimationFrame : cx, cT = "function" == typeof queueMicrotask ? queueMicrotask : void 0 !== c_ ? function(e10) {
    return c_.resolve(null).then(e10).catch(cP);
  } : cx;
  function cP(e10) {
    setTimeout(function() {
      throw e10;
    });
  }
  function cz(e10) {
    return "head" === e10;
  }
  function cO(e10, t10) {
    var n10 = t10, r10 = 0;
    do {
      var l10 = n10.nextSibling;
      if (e10.removeChild(n10), l10 && 8 === l10.nodeType)
        if ("/$" === (n10 = l10.data) || "/&" === n10) {
          if (0 === r10) {
            e10.removeChild(l10), dl(t10);
            return;
          }
          r10--;
        } else if ("$" === n10 || "$?" === n10 || "$~" === n10 || "$!" === n10 || "&" === n10)
          r10++;
        else if ("html" === n10)
          fa(e10.ownerDocument.documentElement);
        else if ("head" === n10) {
          fa(n10 = e10.ownerDocument.head);
          for (var a10 = n10.firstChild; a10; ) {
            var o10 = a10.nextSibling, i10 = a10.nodeName;
            a10[e3] || "SCRIPT" === i10 || "STYLE" === i10 || "LINK" === i10 && "stylesheet" === a10.rel.toLowerCase() || n10.removeChild(a10), a10 = o10;
          }
        } else
          "body" === n10 && fa(e10.ownerDocument.body);
      n10 = l10;
    } while (n10);
    dl(t10);
  }
  function cL(e10, t10) {
    var n10 = e10;
    e10 = 0;
    do {
      var r10 = n10.nextSibling;
      if (1 === n10.nodeType ? t10 ? (n10._stashedDisplay = n10.style.display, n10.style.display = "none") : (n10.style.display = n10._stashedDisplay || "", "" === n10.getAttribute("style") && n10.removeAttribute("style")) : 3 === n10.nodeType && (t10 ? (n10._stashedText = n10.nodeValue, n10.nodeValue = "") : n10.nodeValue = n10._stashedText || ""), r10 && 8 === r10.nodeType)
        if ("/$" === (n10 = r10.data))
          if (0 === e10)
            break;
          else
            e10--;
        else
          "$" !== n10 && "$?" !== n10 && "$~" !== n10 && "$!" !== n10 || e10++;
      n10 = r10;
    } while (n10);
  }
  function cD(e10, t10, n10) {
    if (t10 = CSS.escape(t10) !== t10 ? "r-" + btoa(t10).replace(/=/g, "") : t10, e10.style.viewTransitionName = t10, null != n10 && (e10.style.viewTransitionClass = n10), "inline" === (n10 = getComputedStyle(e10)).display) {
      if (1 === (t10 = e10.getClientRects()).length)
        var r10 = 1;
      else
        for (var l10 = r10 = 0; l10 < t10.length; l10++) {
          var a10 = t10[l10];
          0 < a10.width && 0 < a10.height && r10++;
        }
      1 === r10 && ((e10 = e10.style).display = 1 === t10.length ? "inline-block" : "block", e10.marginTop = "-" + n10.paddingTop, e10.marginBottom = "-" + n10.paddingBottom);
    }
  }
  function cF(e10, t10) {
    e10 = e10.style;
    var n10 = null != (t10 = t10.style) ? t10.hasOwnProperty("viewTransitionName") ? t10.viewTransitionName : t10.hasOwnProperty("view-transition-name") ? t10["view-transition-name"] : null : null;
    e10.viewTransitionName = null == n10 || "boolean" == typeof n10 ? "" : ("" + n10).trim(), n10 = null != t10 ? t10.hasOwnProperty("viewTransitionClass") ? t10.viewTransitionClass : t10.hasOwnProperty("view-transition-class") ? t10["view-transition-class"] : null : null, e10.viewTransitionClass = null == n10 || "boolean" == typeof n10 ? "" : ("" + n10).trim(), "inline-block" === e10.display && (null == t10 ? e10.display = e10.margin = "" : (n10 = t10.display, e10.display = null == n10 || "boolean" == typeof n10 ? "" : n10, null != (n10 = t10.margin) ? e10.margin = n10 : (n10 = t10.hasOwnProperty("marginTop") ? t10.marginTop : t10["margin-top"], e10.marginTop = null == n10 || "boolean" == typeof n10 ? "" : n10, t10 = t10.hasOwnProperty("marginBottom") ? t10.marginBottom : t10["margin-bottom"], e10.marginBottom = null == t10 || "boolean" == typeof t10 ? "" : t10)));
  }
  function cI(e10, t10, n10) {
    return n10 = n10.ownerDocument.defaultView, { rect: e10, abs: "absolute" === t10.position || "fixed" === t10.position, clip: "none" !== t10.clipPath || "visible" !== t10.overflow || "none" !== t10.filter || "none" !== t10.mask || "none" !== t10.mask || "0px" !== t10.borderRadius, view: 0 <= e10.bottom && 0 <= e10.right && e10.top <= n10.innerHeight && e10.left <= n10.innerWidth };
  }
  function cM(e10) {
    return cI(e10.getBoundingClientRect(), getComputedStyle(e10), e10);
  }
  function cR(e10) {
    var t10 = e10.getBoundingClientRect();
    return cI(t10 = new DOMRect(t10.x + 2e4, t10.y + 2e4, t10.width, t10.height), getComputedStyle(e10), e10);
  }
  function cA(e10) {
    this.addEventListener("load", e10), this.addEventListener("error", e10);
  }
  function cU(e10, t10) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e10 + "(" + t10 + ")";
  }
  function c$(e10) {
    return { name: e10, group: new cU("group", e10), imagePair: new cU("image-pair", e10), old: new cU("old", e10), new: new cU("new", e10) };
  }
  function cH(e10) {
    this._fragmentFiber = e10, this._observers = this._eventListeners = null;
  }
  function cj(e10, t10, n10, r10) {
    return g(e10).addEventListener(t10, n10, r10), false;
  }
  function cV(e10, t10, n10, r10) {
    return g(e10).removeEventListener(t10, n10, r10), false;
  }
  function cB(e10) {
    return null != e10 && "boolean" != typeof e10 && (true === e10.once || e10.signal instanceof AbortSignal) ? { capture: e10.capture, passive: e10.passive } : e10;
  }
  function cW(e10) {
    return null == e10 ? "c=0" : "boolean" == typeof e10 ? "c=" + (e10 ? "1" : "0") : "c=" + (e10.capture ? "1" : "0");
  }
  function cQ(e10, t10, n10, r10) {
    if (0 === e10.length)
      return -1;
    r10 = cW(r10);
    for (var l10 = 0; l10 < e10.length; l10++) {
      var a10 = e10[l10];
      if (a10.type === t10 && a10.listener === n10 && cW(a10.optionsOrUseCapture) === r10)
        return l10;
    }
    return -1;
  }
  function cq(e10, t10) {
    return 6 !== e10.tag && function(e11, t11) {
      function n10() {
        r10 = true;
      }
      if (e11.ownerDocument.activeElement === e11)
        return true;
      var r10 = false;
      try {
        e11.ownerDocument.addEventListener("focus", n10, true), (e11.focus || HTMLElement.prototype.focus).call(e11, t11);
      } finally {
        e11.ownerDocument.removeEventListener("focus", n10, true);
      }
      return r10;
    }(e10 = g(e10), t10);
  }
  function cK(e10, t10) {
    return t10.push(e10), false;
  }
  function cY(e10, t10) {
    return 6 !== e10.tag && !!((e10 = g(e10)) === t10 || e10.contains(t10)) && (t10.blur(), true);
  }
  function cG(e10, t10) {
    return 6 !== e10.tag && (e10 = g(e10), t10.observe(e10), false);
  }
  function cX(e10, t10) {
    return 6 !== e10.tag && (e10 = g(e10), t10.unobserve(e10), false);
  }
  cU.prototype.animate = function(e10, t10) {
    return (t10 = "number" == typeof t10 ? { duration: t10 } : E({}, t10)).pseudoElement = this._selector, this._scope.animate(e10, t10);
  }, cU.prototype.getAnimations = function() {
    for (var e10 = this._scope, t10 = this._selector, n10 = e10.getAnimations({ subtree: true }), r10 = [], l10 = 0; l10 < n10.length; l10++) {
      var a10 = n10[l10].effect;
      null !== a10 && a10.target === e10 && a10.pseudoElement === t10 && r10.push(n10[l10]);
    }
    return r10;
  }, cU.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  }, cH.prototype.addEventListener = function(e10, t10, n10) {
    var r10 = null, l10 = null;
    if (null == n10 || "boolean" == typeof n10 || null === (r10 = n10.signal || null) || !r10.aborted) {
      null === this._eventListeners && (this._eventListeners = []);
      var a10 = this._eventListeners;
      if (-1 === cQ(a10, e10, t10, n10)) {
        var o10 = this, i10 = t10;
        null != n10 && "boolean" != typeof n10 && true === n10.once && (i10 = function(r11) {
          o10.removeEventListener(e10, t10, n10), "function" == typeof t10 ? t10.call(this, r11) : t10.handleEvent(r11);
        }), null !== r10 && (l10 = o10.removeEventListener.bind(o10, e10, t10, n10), r10.addEventListener("abort", l10, { once: true }), l10 = r10.removeEventListener.bind(r10, "abort", l10)), r10 = cB(n10), a10.push({ type: e10, listener: t10, optionsOrUseCapture: n10, attachedListener: i10, cleanup: l10 }), d(this._fragmentFiber.child, false, cj, e10, i10, r10);
      }
      this._eventListeners = a10;
    }
  }, cH.prototype.removeEventListener = function(e10, t10, n10) {
    var r10 = this._eventListeners;
    if (null !== r10 && -1 !== (t10 = cQ(r10, e10, t10, n10))) {
      var l10 = r10[t10];
      n10 = l10.attachedListener;
      var a10 = l10.cleanup;
      l10 = cB(l10.optionsOrUseCapture), d(this._fragmentFiber.child, false, cV, e10, n10, l10), r10.splice(t10, 1), null !== a10 && a10();
    }
  }, cH.prototype.dispatchEvent = function(e10) {
    var t10 = p(this._fragmentFiber);
    if (null === t10)
      return true;
    t10 = g(t10);
    var n10 = this._eventListeners;
    if (null !== n10 && 0 < n10.length || !e10.bubbles) {
      var r10 = 9 === t10.nodeType ? t10.createComment("") : document.createTextNode("");
      if (n10)
        for (var l10 = 0; l10 < n10.length; l10++) {
          var a10 = n10[l10];
          r10.addEventListener(a10.type, a10.attachedListener, cB(a10.optionsOrUseCapture));
        }
      if (t10.appendChild(r10), e10 = r10.dispatchEvent(e10), n10)
        for (l10 = 0; l10 < n10.length; l10++)
          a10 = n10[l10], r10.removeEventListener(a10.type, a10.attachedListener, cB(a10.optionsOrUseCapture));
      return t10.removeChild(r10), e10;
    }
    return t10.dispatchEvent(e10);
  }, cH.prototype.focus = function(e10) {
    d(this._fragmentFiber.child, true, cq, e10, void 0, void 0);
  }, cH.prototype.focusLast = function(e10) {
    var t10 = [];
    d(this._fragmentFiber.child, true, cK, t10, void 0, void 0);
    for (var n10 = t10.length - 1; 0 <= n10 && !cq(t10[n10], e10); n10--)
      ;
  }, cH.prototype.blur = function() {
    var e10 = p(this._fragmentFiber);
    null !== e10 && null !== (e10 = cy(e10 = g(e10)).activeElement) && d(this._fragmentFiber.child, false, cY, e10, void 0, void 0);
  }, cH.prototype.observeUsing = function(e10) {
    null === this._observers && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e10), d(this._fragmentFiber.child, false, cG, e10, void 0, void 0);
  }, cH.prototype.unobserveUsing = function(e10) {
    var t10 = this._observers;
    if (null !== t10 && t10.has(e10)) {
      t10.delete(e10), d(this._fragmentFiber.child, false, cX, e10, void 0, void 0);
      for (var n10 = t10 = 0; n10 < cZ.length; n10++) {
        var r10 = cZ[n10];
        r10.fragmentInstance === this && r10.observer === e10 ? e10.unobserve(r10.instance) : cZ[t10++] = r10;
      }
      cZ.length = t10;
    }
  };
  var cZ = [], cJ = false;
  function c0(e10, t10) {
    if (6 === e10.tag) {
      var n10 = (e10 = e10.stateNode).ownerDocument.createRange();
      n10.selectNodeContents(e10), t10.push.apply(t10, n10.getClientRects());
    } else
      e10 = g(e10), t10.push.apply(t10, e10.getClientRects());
    return false;
  }
  function c1(e10, t10) {
    var n10 = e10.ownerDocument.createRange();
    n10.selectNodeContents(e10), e10 = n10.getBoundingClientRect(), window.scrollTo(window.scrollX + e10.left, t10 ? window.scrollY + e10.top : window.scrollY + e10.bottom - window.innerHeight);
  }
  function c2(e10, t10) {
    return c3(e10 = g(e10), t10), false;
  }
  function c3(e10, t10) {
    null == e10.reactFragments && (e10.reactFragments = /* @__PURE__ */ new Set()), e10.reactFragments.add(t10);
  }
  function c4(e10, t10) {
    var n10 = t10._eventListeners;
    if (null !== n10)
      for (var r10 = 0; r10 < n10.length; r10++) {
        var l10 = n10[r10];
        e10.addEventListener(l10.type, l10.attachedListener, cB(l10.optionsOrUseCapture));
      }
    3 !== e10.nodeType && (null !== (n10 = t10._observers) && n10.forEach(function(n11) {
      for (var r11 = 0, l11 = 0; l11 < cZ.length; l11++) {
        var a10 = cZ[l11];
        (a10.fragmentInstance !== t10 || a10.observer !== n11 || a10.instance !== e10) && (cZ[r11++] = a10);
      }
      cZ.length = r11, n11.observe(e10);
    }), c3(e10, t10));
  }
  function c6(e10) {
    var t10 = e10.firstChild;
    for (t10 && 10 === t10.nodeType && (t10 = t10.nextSibling); t10; ) {
      var n10 = t10;
      switch (t10 = t10.nextSibling, n10.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          c6(n10), e6(n10);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if ("stylesheet" === n10.rel.toLowerCase())
            continue;
      }
      e10.removeChild(n10);
    }
  }
  function c5(e10, t10) {
    for (; 8 !== e10.nodeType; )
      if ((1 !== e10.nodeType || "INPUT" !== e10.nodeName || "hidden" !== e10.type) && !t10 || null === (e10 = c7(e10.nextSibling)))
        return null;
    return e10;
  }
  function c8(e10) {
    return "$?" === e10.data || "$~" === e10.data;
  }
  function c9(e10) {
    return "$!" === e10.data || "$?" === e10.data && "loading" !== e10.ownerDocument.readyState;
  }
  function c7(e10) {
    for (; null != e10; e10 = e10.nextSibling) {
      var t10 = e10.nodeType;
      if (1 === t10 || 3 === t10)
        break;
      if (8 === t10) {
        if ("$" === (t10 = e10.data) || "$!" === t10 || "$?" === t10 || "$~" === t10 || "&" === t10 || "F!" === t10 || "F" === t10)
          break;
        if ("/$" === t10 || "/&" === t10)
          return null;
      }
    }
    return e10;
  }
  cH.prototype.getClientRects = function() {
    var e10 = [];
    return d(this._fragmentFiber.child, false, c0, e10, void 0, void 0), e10;
  }, cH.prototype.getRootNode = function(e10) {
    var t10 = p(this._fragmentFiber);
    return null === t10 ? this : g(t10).getRootNode(e10);
  }, cH.prototype.compareDocumentPosition = function(e10) {
    var t10 = p(this._fragmentFiber);
    if (null === t10)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n10 = [];
    d(this._fragmentFiber.child, false, cK, n10, void 0, void 0);
    var r10 = g(t10);
    if (0 === n10.length) {
      if (n10 = r10, m(this._fragmentFiber)) {
        e: {
          for (t10 = this._fragmentFiber.return; null !== t10; ) {
            if (4 === t10.tag) {
              t10 = t10.stateNode.containerInfo;
              break e;
            }
            if (3 === t10.tag || 5 === t10.tag || 27 === t10.tag)
              break;
            t10 = t10.return;
          }
          t10 = null;
        }
        null != t10 && (n10 = t10);
      }
      t10 = this._fragmentFiber;
      var l10 = r10 = n10.compareDocumentPosition(e10);
      return n10 === e10 ? l10 = Node.DOCUMENT_POSITION_CONTAINS : r10 & Node.DOCUMENT_POSITION_CONTAINED_BY && (l10 = null === (n10 = h(t10)[1]) ? Node.DOCUMENT_POSITION_PRECEDING : 0 === (e10 = g(n10).compareDocumentPosition(e10)) || e10 & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING), l10 | Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t10 = g(n10[0]), l10 = g(n10[n10.length - 1]);
    var a10 = m(this._fragmentFiber) ? t10.parentElement : r10;
    if (null == a10)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    r10 = a10.compareDocumentPosition(t10) & Node.DOCUMENT_POSITION_CONTAINED_BY, a10 = a10.compareDocumentPosition(l10) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var o10 = t10.compareDocumentPosition(e10), i10 = l10.compareDocumentPosition(e10), u10 = o10 & Node.DOCUMENT_POSITION_CONTAINED_BY || i10 & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return i10 = r10 && a10 && o10 & Node.DOCUMENT_POSITION_FOLLOWING && i10 & Node.DOCUMENT_POSITION_PRECEDING, (t10 = r10 && t10 === e10 || a10 && l10 === e10 || u10 || i10 ? Node.DOCUMENT_POSITION_CONTAINED_BY : (r10 || t10 !== e10) && (a10 || l10 !== e10) ? o10 : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC) & Node.DOCUMENT_POSITION_DISCONNECTED || t10 & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || function(e11, t11, n11, r11, l11) {
      var a11 = e5(l11);
      if (e11 & Node.DOCUMENT_POSITION_CONTAINED_BY) {
        if (n11 = !!a11)
          e: {
            for (; null !== a11; ) {
              if (7 === a11.tag && (a11 === t11 || a11.alternate === t11)) {
                n11 = true;
                break e;
              }
              a11 = a11.return;
            }
            n11 = false;
          }
        return n11;
      }
      if (e11 & Node.DOCUMENT_POSITION_CONTAINS) {
        if (null === a11)
          return a11 = l11.ownerDocument, l11 === a11 || l11 === a11.documentElement || l11 === a11.body;
        e: {
          for (a11 = t11, t11 = p(t11); null !== a11; ) {
            if ((5 === a11.tag || 3 === a11.tag || 27 === a11.tag) && (a11 === t11 || a11.alternate === t11)) {
              a11 = true;
              break e;
            }
            a11 = a11.return;
          }
          a11 = false;
        }
        return a11;
      }
      return e11 & Node.DOCUMENT_POSITION_PRECEDING ? ((t11 = !!a11) && !(t11 = a11 === n11) && (null === (t11 = S(n11, a11, w)) ? t11 = false : (d(t11, true, b, a11, n11), a11 = v, v = null, t11 = null !== a11)), t11) : !!(e11 & Node.DOCUMENT_POSITION_FOLLOWING) && ((t11 = !!a11) && !(t11 = a11 === r11) && (null === (t11 = S(r11, a11, w)) ? t11 = false : (d(t11, true, k, a11, r11), a11 = v, y = v = null, t11 = null !== a11)), t11);
    }(t10, this._fragmentFiber, n10[0], n10[n10.length - 1], e10) ? t10 : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  }, cH.prototype.scrollIntoView = function(e10) {
    if ("object" == typeof e10)
      throw Error(i(566));
    var t10 = [];
    d(this._fragmentFiber.child, false, cK, t10, void 0, void 0);
    var n10 = false !== e10;
    if (0 === t10.length) {
      var r10 = h(this._fragmentFiber);
      if (null === (r10 = n10 ? r10[1] || r10[0] || p(this._fragmentFiber) : r10[0] || r10[1]))
        return;
      if (6 === r10.tag)
        return void c1(e10 = g(r10), n10);
      if (9 !== (r10 = g(r10)).nodeType) {
        if (11 === r10.nodeType) {
          null !== (n10 = "host" in r10 ? r10.host : null) && n10.scrollIntoView(e10);
          return;
        }
        r10.scrollIntoView(e10);
      }
    }
    for (r10 = n10 ? t10.length - 1 : 0; r10 !== (n10 ? -1 : t10.length); ) {
      var l10 = t10[r10];
      6 === l10.tag ? c1(l10 = g(l10), n10) : g(l10).scrollIntoView(e10), r10 += n10 ? -1 : 1;
    }
  };
  var fe = null;
  function ft(e10) {
    e10 = e10.nextSibling;
    for (var t10 = 0; e10; ) {
      if (8 === e10.nodeType) {
        var n10 = e10.data;
        if ("/$" === n10 || "/&" === n10) {
          if (0 === t10)
            return c7(e10.nextSibling);
          t10--;
        } else
          "$" !== n10 && "$!" !== n10 && "$?" !== n10 && "$~" !== n10 && "&" !== n10 || t10++;
      }
      e10 = e10.nextSibling;
    }
    return null;
  }
  function fn(e10) {
    e10 = e10.previousSibling;
    for (var t10 = 0; e10; ) {
      if (8 === e10.nodeType) {
        var n10 = e10.data;
        if ("$" === n10 || "$!" === n10 || "$?" === n10 || "$~" === n10 || "&" === n10) {
          if (0 === t10)
            return e10;
          t10--;
        } else
          "/$" !== n10 && "/&" !== n10 || t10++;
      }
      e10 = e10.previousSibling;
    }
    return null;
  }
  function fr(e10, t10, n10) {
    switch (t10 = cy(n10), e10) {
      case "html":
        if (!(e10 = t10.documentElement))
          throw Error(i(452));
        return e10;
      case "head":
        if (!(e10 = t10.head))
          throw Error(i(453));
        return e10;
      case "body":
        if (!(e10 = t10.body))
          throw Error(i(454));
        return e10;
      default:
        throw Error(i(451));
    }
  }
  function fl(e10, t10, n10) {
    for (var r10 in n10) {
      var l10 = n10[r10];
      n10.hasOwnProperty(r10) && null != l10 && cf(e10, t10, r10, null, cm, l10);
    }
    null != n10.dangerouslySetInnerHTML && (e10.textContent = ""), e10.onclick === tF && (e10.onclick = null), e6(e10);
  }
  function fa(e10) {
    for (var t10 = e10.attributes; t10.length; )
      e10.removeAttributeNode(t10[0]);
    e6(e10);
  }
  var fo = /* @__PURE__ */ new Map(), fi = /* @__PURE__ */ new Set();
  function fu(e10) {
    if ("function" == typeof e10.getRootNode) {
      var t10 = e10.getRootNode();
      if (9 === t10.nodeType || 11 === t10.nodeType)
        return t10;
    }
    return 9 === e10.nodeType ? e10 : e10.ownerDocument;
  }
  var fs = q.d;
  q.d = { f: function() {
    var e10 = fs.f(), t10 = sf();
    return e10 || t10;
  }, r: function(e10) {
    var t10 = e8(e10);
    null !== t10 && 5 === t10.tag && "form" === t10.type ? ov(t10) : fs.r(e10);
  }, D: function(e10) {
    fs.D(e10), ff("dns-prefetch", e10, null);
  }, C: function(e10, t10) {
    fs.C(e10, t10), ff("preconnect", e10, t10);
  }, L: function(e10, t10, n10) {
    if (fs.L(e10, t10, n10), fc && e10 && t10) {
      var r10 = 'link[rel="preload"][as="' + tb(t10) + '"]';
      "image" === t10 && n10 && n10.imageSrcSet ? (r10 += '[imagesrcset="' + tb(n10.imageSrcSet) + '"]', "string" == typeof n10.imageSizes && (r10 += '[imagesizes="' + tb(n10.imageSizes) + '"]')) : r10 += '[href="' + tb(e10) + '"]';
      var l10 = r10;
      switch (t10) {
        case "style":
          l10 = fp(e10);
          break;
        case "script":
          l10 = fg(e10);
      }
      if (!(fo.has(l10) || (e10 = E({ rel: "preload", href: "image" === t10 && n10 && n10.imageSrcSet ? void 0 : e10, as: t10 }, n10), fo.set(l10, e10), null !== fc.querySelector(r10) || "style" === t10 && fc.querySelector(fm(l10)) || "script" === t10 && fc.querySelector(fv(l10))))) {
        var a10 = fc.createElement("link");
        cp(a10, "link", e10), "style" === t10 && (a10[e4] = true, a10.onload = a10.onerror = function() {
          tt(a10);
        }), te(a10), fc.head.appendChild(a10);
      }
    }
  }, m: function(e10, t10) {
    if (fs.m(e10, t10), fc && e10) {
      var n10 = t10 && "string" == typeof t10.as ? t10.as : "script", r10 = 'link[rel="modulepreload"][as="' + tb(n10) + '"][href="' + tb(e10) + '"]', l10 = r10;
      switch (n10) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          l10 = fg(e10);
      }
      if (!fo.has(l10) && (e10 = E({ rel: "modulepreload", href: e10 }, t10), fo.set(l10, e10), null === fc.querySelector(r10))) {
        switch (n10) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (fc.querySelector(fv(l10)))
              return;
        }
        cp(n10 = fc.createElement("link"), "link", e10), te(n10), fc.head.appendChild(n10);
      }
    }
  }, X: function(e10, t10) {
    if (fs.X(e10, t10), fc && e10) {
      var n10 = e7(fc).hoistableScripts, r10 = fg(e10), l10 = n10.get(r10);
      l10 || ((l10 = fc.querySelector(fv(r10))) || (e10 = E({ src: e10, async: true }, t10), (t10 = fo.get(r10)) && fw(e10, t10), te(l10 = fc.createElement("script")), cp(l10, "link", e10), fc.head.appendChild(l10)), l10 = { type: "script", instance: l10, count: 1, state: null }, n10.set(r10, l10));
    }
  }, S: function(e10, t10, n10) {
    if (fs.S(e10, t10, n10), fc && e10) {
      var r10 = e7(fc).hoistableStyles, l10 = fp(e10);
      t10 = t10 || "default";
      var a10 = r10.get(l10);
      if (!a10) {
        var o10 = { loading: 0, preload: null };
        if (a10 = fc.querySelector(fm(l10)))
          o10.loading = 5;
        else {
          e10 = E({ rel: "stylesheet", href: e10, "data-precedence": t10 }, n10), (n10 = fo.get(l10)) && fk(e10, n10);
          var i10 = a10 = fc.createElement("link");
          te(i10), cp(i10, "link", e10), i10._p = new Promise(function(e11, t11) {
            i10.onload = e11, i10.onerror = t11;
          }), i10.addEventListener("load", function() {
            o10.loading |= 1;
          }), i10.addEventListener("error", function() {
            o10.loading |= 2;
          }), o10.loading |= 4, fb(a10, t10, fc);
        }
        a10 = { type: "stylesheet", instance: a10, count: 1, state: o10 }, r10.set(l10, a10);
      }
    }
  }, M: function(e10, t10) {
    if (fs.M(e10, t10), fc && e10) {
      var n10 = e7(fc).hoistableScripts, r10 = fg(e10), l10 = n10.get(r10);
      l10 || ((l10 = fc.querySelector(fv(r10))) || (e10 = E({ src: e10, async: true, type: "module" }, t10), (t10 = fo.get(r10)) && fw(e10, t10), te(l10 = fc.createElement("script")), cp(l10, "link", e10), fc.head.appendChild(l10)), l10 = { type: "script", instance: l10, count: 1, state: null }, n10.set(r10, l10));
    }
  } };
  var fc = "u" < typeof document ? null : document;
  function ff(e10, t10, n10) {
    if (fc && "string" == typeof t10 && t10) {
      var r10 = tb(t10);
      r10 = 'link[rel="' + e10 + '"][href="' + r10 + '"]', "string" == typeof n10 && (r10 += '[crossorigin="' + n10 + '"]'), fi.has(r10) || (fi.add(r10), e10 = { rel: e10, crossOrigin: n10, href: t10 }, null === fc.querySelector(r10) && (cp(t10 = fc.createElement("link"), "link", e10), te(t10), fc.head.appendChild(t10)));
    }
  }
  function fd(e10, t10, n10, r10) {
    var l10 = (l10 = en.current) ? fu(l10) : null;
    if (!l10)
      throw Error(i(446));
    switch (e10) {
      case "meta":
      case "title":
        return null;
      case "style":
        return "string" == typeof n10.precedence && "string" == typeof n10.href ? (n10 = fp(n10.href), (r10 = (t10 = e7(l10).hoistableStyles).get(n10)) || (r10 = { type: "style", instance: null, count: 0, state: null }, t10.set(n10, r10)), r10) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if ("stylesheet" === n10.rel && "string" == typeof n10.href && "string" == typeof n10.precedence) {
          e10 = fp(n10.href);
          var a10 = e7(l10).hoistableStyles, o10 = a10.get(e10);
          if (o10 || (l10 = l10.ownerDocument || l10, o10 = { type: "stylesheet", instance: null, count: 0, state: { loading: 0, preload: null } }, a10.set(e10, o10), (a10 = l10.querySelector(fm(e10))) ? a10._p || (o10.instance = a10, o10.state.loading = 5) : ((a10 = fo.get(e10)) || (a10 = { rel: "preload", as: "style", href: n10.href, crossOrigin: n10.crossOrigin, integrity: n10.integrity, media: n10.media, hrefLang: n10.hrefLang, referrerPolicy: n10.referrerPolicy }, fo.set(e10, a10)), function(e11, t11, n11, r11) {
            if (t11 = e11.querySelector('link[rel="preload"][as="style"][' + t11 + "]")) {
              if (true !== t11[e4]) {
                r11.loading = 1;
                return;
              }
            } else
              (t11 = e11.createElement("link"))[e4] = true, t11.onload = t11.onerror = tt.bind(null, t11), cp(t11, "link", n11), te(t11), e11.head.appendChild(t11);
            r11.preload = t11, t11.addEventListener("load", function() {
              return r11.loading |= 1;
            }), t11.addEventListener("error", function() {
              return r11.loading |= 2;
            });
          }(l10, e10, a10, o10.state))), t10 && null === r10)
            throw Error(i(528, ""));
          return o10;
        }
        if (t10 && null !== r10)
          throw Error(i(529, ""));
        return null;
      case "script":
        return t10 = n10.async, "string" == typeof (n10 = n10.src) && t10 && "function" != typeof t10 && "symbol" != typeof t10 ? (n10 = fg(n10), (r10 = (t10 = e7(l10).hoistableScripts).get(n10)) || (r10 = { type: "script", instance: null, count: 0, state: null }, t10.set(n10, r10)), r10) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(i(444, e10));
    }
  }
  function fp(e10) {
    return 'href="' + tb(e10) + '"';
  }
  function fm(e10) {
    return 'link[rel="stylesheet"][' + e10 + "]";
  }
  function fh(e10) {
    return E({}, e10, { "data-precedence": e10.precedence, precedence: null });
  }
  function fg(e10) {
    return '[src="' + tb(e10) + '"]';
  }
  function fv(e10) {
    return "script[async]" + e10;
  }
  function fy(e10, t10, n10) {
    if (t10.count++, null === t10.instance)
      switch (t10.type) {
        case "style":
          var r10 = e10.querySelector('style[data-href~="' + tb(n10.href) + '"]');
          if (r10)
            return t10.instance = r10, te(r10), r10;
          var l10 = E({}, n10, { "data-href": n10.href, "data-precedence": n10.precedence, href: null, precedence: null });
          return te(r10 = (e10.ownerDocument || e10).createElement("style")), cp(r10, "style", l10), fb(r10, n10.precedence, e10), t10.instance = r10;
        case "stylesheet":
          l10 = fp(n10.href);
          var a10 = e10.querySelector(fm(l10));
          if (a10)
            return t10.state.loading |= 4, t10.instance = a10, te(a10), a10;
          r10 = fh(n10), (l10 = fo.get(l10)) && fk(r10, l10), te(a10 = (e10.ownerDocument || e10).createElement("link"));
          var o10 = a10;
          return o10._p = new Promise(function(e11, t11) {
            o10.onload = e11, o10.onerror = t11;
          }), cp(a10, "link", r10), t10.state.loading |= 4, fb(a10, n10.precedence, e10), t10.instance = a10;
        case "script":
          if (a10 = fg(n10.src), l10 = e10.querySelector(fv(a10)))
            return t10.instance = l10, te(l10), l10;
          return r10 = n10, (l10 = fo.get(a10)) && fw(r10 = E({}, n10), l10), te(l10 = (e10 = e10.ownerDocument || e10).createElement("script")), cp(l10, "link", r10), e10.head.appendChild(l10), t10.instance = l10;
        case "void":
          return null;
        default:
          throw Error(i(443, t10.type));
      }
    return "stylesheet" === t10.type && 0 == (4 & t10.state.loading) && (r10 = t10.instance, t10.state.loading |= 4, fb(r10, n10.precedence, e10)), t10.instance;
  }
  function fb(e10, t10, n10) {
    for (var r10 = n10.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), l10 = r10.length ? r10[r10.length - 1] : null, a10 = l10, o10 = 0; o10 < r10.length; o10++) {
      var i10 = r10[o10];
      if (i10.dataset.precedence === t10)
        a10 = i10;
      else if (a10 !== l10)
        break;
    }
    a10 ? a10.parentNode.insertBefore(e10, a10.nextSibling) : (t10 = 9 === n10.nodeType ? n10.head : n10).insertBefore(e10, t10.firstChild);
  }
  function fk(e10, t10) {
    null == e10.crossOrigin && (e10.crossOrigin = t10.crossOrigin), null == e10.referrerPolicy && (e10.referrerPolicy = t10.referrerPolicy), null == e10.title && (e10.title = t10.title);
  }
  function fw(e10, t10) {
    null == e10.crossOrigin && (e10.crossOrigin = t10.crossOrigin), null == e10.referrerPolicy && (e10.referrerPolicy = t10.referrerPolicy), null == e10.integrity && (e10.integrity = t10.integrity);
  }
  var fS = null;
  function fE(e10, t10, n10) {
    if (null === fS) {
      var r10 = /* @__PURE__ */ new Map(), l10 = fS = /* @__PURE__ */ new Map();
      l10.set(n10, r10);
    } else
      (r10 = (l10 = fS).get(n10)) || (r10 = /* @__PURE__ */ new Map(), l10.set(n10, r10));
    if (r10.has(e10))
      return r10;
    for (r10.set(e10, null), n10 = n10.getElementsByTagName(e10), l10 = 0; l10 < n10.length; l10++) {
      var a10 = n10[l10];
      if (!(a10[e3] || a10[eG] || "link" === e10 && "stylesheet" === a10.getAttribute("rel")) && "http://www.w3.org/2000/svg" !== a10.namespaceURI) {
        var o10 = a10.getAttribute(t10) || "";
        o10 = e10 + o10;
        var i10 = r10.get(o10);
        i10 ? i10.push(a10) : r10.set(o10, [a10]);
      }
    }
    return r10;
  }
  function fx(e10, t10, n10) {
    (e10 = e10.ownerDocument || e10).head.insertBefore(n10, "title" === t10 ? e10.querySelector("head > title") : null);
  }
  function fN(e10, t10) {
    return "img" === e10 && null != t10.src && "" !== t10.src && null == t10.onLoad && "lazy" !== t10.loading;
  }
  function f_(e10) {
    return "stylesheet" !== e10.type || 0 != (3 & e10.state.loading);
  }
  function fC(e10) {
    return (e10.width || 100) * (e10.height || 100) * ("number" == typeof devicePixelRatio ? devicePixelRatio : 1) * 0.25;
  }
  function fT(e10, t10) {
    "function" == typeof t10.decode && (e10.imgCount++, t10.complete || (e10.imgBytes += fC(t10), e10.suspenseyImages.push(t10)), e10 = fL.bind(e10), t10.decode().then(e10, e10));
  }
  var fP = 0;
  function fz(e10) {
    if (0 === e10.count && (0 === e10.imgCount || !e10.waitingForImages)) {
      if (e10.stylesheets)
        fF(e10, e10.stylesheets);
      else if (e10.unsuspend) {
        var t10 = e10.unsuspend;
        e10.unsuspend = null, t10();
      }
    }
  }
  function fO() {
    this.count--, fz(this);
  }
  function fL() {
    this.imgCount--, fz(this);
  }
  var fD = null;
  function fF(e10, t10) {
    e10.stylesheets = null, null !== e10.unsuspend && (e10.count++, fD = /* @__PURE__ */ new Map(), t10.forEach(fI, e10), fD = null, fO.call(e10));
  }
  function fI(e10, t10) {
    if (!(4 & t10.state.loading)) {
      var n10 = fD.get(e10);
      if (n10)
        var r10 = n10.get(null);
      else {
        n10 = /* @__PURE__ */ new Map(), fD.set(e10, n10);
        for (var l10 = e10.querySelectorAll("link[data-precedence],style[data-precedence]"), a10 = 0; a10 < l10.length; a10++) {
          var o10 = l10[a10];
          ("LINK" === o10.nodeName || "not all" !== o10.getAttribute("media")) && (n10.set(o10.dataset.precedence, o10), r10 = o10);
        }
        r10 && n10.set(null, r10);
      }
      o10 = (l10 = t10.instance).getAttribute("data-precedence"), (a10 = n10.get(o10) || r10) === r10 && n10.set(null, l10), n10.set(o10, l10), this.count++, r10 = fO.bind(this), l10.addEventListener("load", r10), l10.addEventListener("error", r10), a10 ? a10.parentNode.insertBefore(l10, a10.nextSibling) : (e10 = 9 === e10.nodeType ? e10.head : e10).insertBefore(l10, e10.firstChild), t10.state.loading |= 4;
    }
  }
  var fM = { $$typeof: O, Provider: null, Consumer: null, _currentValue: K, _currentValue2: K, _threadCount: 0 };
  function fR(e10, t10, n10, r10, l10, a10, o10, i10, u10) {
    this.tag = 1, this.containerInfo = e10, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = e$(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = e$(0), this.hiddenUpdates = e$(null), this.identifierPrefix = r10, this.onUncaughtError = l10, this.onCaughtError = a10, this.onRecoverableError = o10, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = u10, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function fA(e10, t10, n10, r10, l10, a10) {
    l10 = l10 ? rS : rS, null === r10.context ? r10.context = l10 : r10.pendingContext = l10, (r10 = lG(t10)).payload = { element: n10 }, null !== (a10 = void 0 === a10 ? null : a10) && (r10.callback = a10), null !== (n10 = lX(e10, r10, t10)) && (si(n10, e10, t10), lZ(n10, e10, t10));
  }
  function fU(e10, t10) {
    if (null !== (e10 = e10.memoizedState) && null !== e10.dehydrated) {
      var n10 = e10.retryLane;
      e10.retryLane = 0 !== n10 && n10 < t10 ? n10 : t10;
    }
  }
  function f$(e10, t10) {
    fU(e10, t10), (e10 = e10.alternate) && fU(e10, t10);
  }
  function fH(e10) {
    if (13 === e10.tag || 31 === e10.tag) {
      var t10 = rb(e10, 67108864);
      null !== t10 && si(t10, e10, 67108864), f$(e10, 67108864);
    }
  }
  function fj(e10) {
    if (13 === e10.tag || 31 === e10.tag) {
      var t10 = sl(), n10 = rb(e10, t10 = eW(t10));
      null !== n10 && si(n10, e10, t10), f$(e10, t10);
    }
  }
  var fV = true;
  function fB(e10, t10, n10, r10) {
    var l10 = Q.T;
    Q.T = null;
    var a10 = q.p;
    try {
      q.p = 2, fQ(e10, t10, n10, r10);
    } finally {
      q.p = a10, Q.T = l10;
    }
  }
  function fW(e10, t10, n10, r10) {
    var l10 = Q.T;
    Q.T = null;
    var a10 = q.p;
    try {
      q.p = 8, fQ(e10, t10, n10, r10);
    } finally {
      q.p = a10, Q.T = l10;
    }
  }
  function fQ(e10, t10, n10, r10) {
    if (fV) {
      var l10 = fq(r10);
      if (null === l10)
        cn(e10, t10, r10, fK, n10), f6(e10, r10);
      else if (function(e11, t11, n11, r11, l11) {
        switch (t11) {
          case "focusin":
            return fZ = f5(fZ, e11, t11, n11, r11, l11), true;
          case "dragenter":
            return fJ = f5(fJ, e11, t11, n11, r11, l11), true;
          case "mouseover":
            return f0 = f5(f0, e11, t11, n11, r11, l11), true;
          case "pointerover":
            var a11 = l11.pointerId;
            return f1.set(a11, f5(f1.get(a11) || null, e11, t11, n11, r11, l11)), true;
          case "gotpointercapture":
            return a11 = l11.pointerId, f2.set(a11, f5(f2.get(a11) || null, e11, t11, n11, r11, l11)), true;
        }
        return false;
      }(l10, e10, t10, n10, r10))
        r10.stopPropagation();
      else if (f6(e10, r10), 4 & t10 && -1 < f4.indexOf(e10)) {
        for (; null !== l10; ) {
          var a10 = e8(l10);
          if (null !== a10)
            switch (a10.tag) {
              case 3:
                if ((a10 = a10.stateNode).current.memoizedState.isDehydrated) {
                  var o10 = eI(a10.pendingLanes);
                  if (0 !== o10) {
                    var i10 = a10;
                    for (i10.pendingLanes |= 2, i10.entangledLanes |= 2; o10; ) {
                      var u10 = 1 << 31 - eP(o10);
                      i10.entanglements[1] |= u10, o10 &= ~u10;
                    }
                    sq(a10), 0 == (6 & uL) && (uJ = ev() + 500, sK(0, false));
                  }
                }
                break;
              case 31:
              case 13:
                null !== (i10 = rb(a10, 2)) && si(i10, a10, 2), sf(), f$(a10, 2);
            }
          if (null === (a10 = fq(r10)) && cn(e10, t10, r10, fK, n10), a10 === l10)
            break;
          l10 = a10;
        }
        null !== l10 && r10.stopPropagation();
      } else
        cn(e10, t10, r10, null, n10);
    }
  }
  function fq(e10) {
    return fY(e10 = tM(e10));
  }
  var fK = null;
  function fY(e10) {
    if (fK = null, null !== (e10 = e5(e10))) {
      var t10 = u(e10);
      if (null === t10)
        e10 = null;
      else {
        var n10 = t10.tag;
        if (13 === n10) {
          if (null !== (e10 = s(t10)))
            return e10;
          e10 = null;
        } else if (31 === n10) {
          if (null !== (e10 = c(t10)))
            return e10;
          e10 = null;
        } else if (3 === n10) {
          if (t10.stateNode.current.memoizedState.isDehydrated)
            return 3 === t10.tag ? t10.stateNode.containerInfo : null;
          e10 = null;
        } else
          t10 !== e10 && (e10 = null);
      }
    }
    return fK = e10, null;
  }
  function fG(e10) {
    switch (e10) {
      case "beforetoggle":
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
      case "seeked":
      case "submit":
      case "toggle":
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
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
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
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (ey()) {
          case eb:
            return 2;
          case ek:
            return 8;
          case ew:
          case eS:
            return 32;
          case eE:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var fX = false, fZ = null, fJ = null, f0 = null, f1 = /* @__PURE__ */ new Map(), f2 = /* @__PURE__ */ new Map(), f3 = [], f4 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
  function f6(e10, t10) {
    switch (e10) {
      case "focusin":
      case "focusout":
        fZ = null;
        break;
      case "dragenter":
      case "dragleave":
        fJ = null;
        break;
      case "mouseover":
      case "mouseout":
        f0 = null;
        break;
      case "pointerover":
      case "pointerout":
        f1.delete(t10.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        f2.delete(t10.pointerId);
    }
  }
  function f5(e10, t10, n10, r10, l10, a10) {
    return null === e10 || e10.nativeEvent !== a10 ? (e10 = { blockedOn: t10, domEventName: n10, eventSystemFlags: r10, nativeEvent: a10, targetContainers: [l10] }, null !== t10 && null !== (t10 = e8(t10)) && fH(t10)) : (e10.eventSystemFlags |= r10, t10 = e10.targetContainers, null !== l10 && -1 === t10.indexOf(l10) && t10.push(l10)), e10;
  }
  function f8(e10) {
    var t10 = e5(e10.target);
    if (null !== t10) {
      var n10 = u(t10);
      if (null !== n10) {
        if (13 === (t10 = n10.tag)) {
          if (null !== (t10 = s(n10))) {
            e10.blockedOn = t10, eK(e10.priority, function() {
              fj(n10);
            });
            return;
          }
        } else if (31 === t10) {
          if (null !== (t10 = c(n10))) {
            e10.blockedOn = t10, eK(e10.priority, function() {
              fj(n10);
            });
            return;
          }
        } else if (3 === t10 && n10.stateNode.current.memoizedState.isDehydrated) {
          e10.blockedOn = 3 === n10.tag ? n10.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e10.blockedOn = null;
  }
  function f9(e10) {
    if (null !== e10.blockedOn)
      return false;
    for (var t10 = e10.targetContainers; 0 < t10.length; ) {
      var n10 = fq(e10.nativeEvent);
      if (null !== n10)
        return null !== (t10 = e8(n10)) && fH(t10), e10.blockedOn = n10, false;
      var r10 = new (n10 = e10.nativeEvent).constructor(n10.type, n10);
      tI = r10, n10.target.dispatchEvent(r10), tI = null, t10.shift();
    }
    return true;
  }
  function f7(e10, t10, n10) {
    f9(e10) && n10.delete(t10);
  }
  function de() {
    fX = false, null !== fZ && f9(fZ) && (fZ = null), null !== fJ && f9(fJ) && (fJ = null), null !== f0 && f9(f0) && (f0 = null), f1.forEach(f7), f2.forEach(f7);
  }
  function dt(e10, t10) {
    e10.blockedOn === t10 && (e10.blockedOn = null, fX || (fX = true, l.unstable_scheduleCallback(l.unstable_NormalPriority, de)));
  }
  var dn = null;
  function dr(e10) {
    dn !== e10 && (dn = e10, l.unstable_scheduleCallback(l.unstable_NormalPriority, function() {
      dn === e10 && (dn = null);
      for (var t10 = 0; t10 < e10.length; t10 += 3) {
        var n10 = e10[t10], r10 = e10[t10 + 1], l10 = e10[t10 + 2];
        if ("function" != typeof r10)
          if (null === fY(r10 || n10))
            continue;
          else
            break;
        var a10 = e8(n10);
        null !== a10 && (e10.splice(t10, 3), t10 -= 3, oh(a10, { pending: true, data: l10, method: n10.method, action: r10 }, r10, l10));
      }
    }));
  }
  function dl(e10) {
    function t10(t11) {
      return dt(t11, e10);
    }
    null !== fZ && dt(fZ, e10), null !== fJ && dt(fJ, e10), null !== f0 && dt(f0, e10), f1.forEach(t10), f2.forEach(t10);
    for (var n10 = 0; n10 < f3.length; n10++) {
      var r10 = f3[n10];
      r10.blockedOn === e10 && (r10.blockedOn = null);
    }
    for (; 0 < f3.length && null === (n10 = f3[0]).blockedOn; )
      f8(n10), null === n10.blockedOn && f3.shift();
    if (null != (n10 = (e10.ownerDocument || e10).$$reactFormReplay))
      for (r10 = 0; r10 < n10.length; r10 += 3) {
        var l10 = n10[r10], a10 = n10[r10 + 1], o10 = l10[eX] || null;
        if ("function" == typeof a10)
          o10 || dr(n10);
        else if (o10) {
          var i10 = null;
          if (a10 && a10.hasAttribute("formAction")) {
            if (l10 = a10, o10 = a10[eX] || null)
              i10 = o10.formAction;
            else if (null !== fY(l10))
              continue;
          } else
            i10 = o10.action;
          "function" == typeof i10 ? n10[r10 + 1] = i10 : (n10.splice(r10, 3), r10 -= 3), dr(n10);
        }
      }
  }
  function da() {
    function e10(e11) {
      e11.canIntercept && "react-transition" === e11.info && e11.intercept({ handler: function() {
        return new Promise(function(e12) {
          return l10 = e12;
        });
      }, focusReset: "manual", scroll: "manual" });
    }
    function t10() {
      null !== l10 && (l10(), l10 = null), r10 || setTimeout(n10, 20);
    }
    function n10() {
      if (!r10 && !navigation.transition) {
        var e11 = navigation.currentEntry;
        e11 && null != e11.url && navigation.navigate(e11.url, { state: e11.getState(), info: "react-transition", history: "replace" });
      }
    }
    if ("object" == typeof navigation) {
      var r10 = false, l10 = null;
      return navigation.addEventListener("navigate", e10), navigation.addEventListener("navigatesuccess", t10), navigation.addEventListener("navigateerror", t10), setTimeout(n10, 100), function() {
        r10 = true, navigation.removeEventListener("navigate", e10), navigation.removeEventListener("navigatesuccess", t10), navigation.removeEventListener("navigateerror", t10), null !== l10 && (l10(), l10 = null);
      };
    }
  }
  function di(e10) {
    this._internalRoot = e10;
  }
  function du(e10) {
    this._internalRoot = e10;
  }
  du.prototype.render = di.prototype.render = function(e10) {
    var t10 = this._internalRoot;
    if (null === t10)
      throw Error(i(409));
    fA(t10.current, sl(), e10, t10, null, null);
  }, du.prototype.unmount = di.prototype.unmount = function() {
    var e10 = this._internalRoot;
    if (null !== e10) {
      this._internalRoot = null;
      var t10 = e10.containerInfo;
      fA(e10.current, 2, null, e10, null, null), sf(), t10[eZ] = null;
    }
  }, du.prototype.unstable_scheduleHydration = function(e10) {
    if (e10) {
      var t10 = eq();
      e10 = { blockedOn: null, target: e10, priority: t10 };
      for (var n10 = 0; n10 < f3.length && 0 !== t10 && t10 < f3[n10].priority; n10++)
        ;
      f3.splice(n10, 0, e10), 0 === n10 && f8(e10);
    }
  };
  var ds = a.version;
  if ("19.3.1" !== ds)
    throw Error(i(527, ds, "19.3.1"));
  if (q.findDOMNode = function(e10) {
    var t10 = e10._reactInternals;
    if (void 0 === t10) {
      if ("function" == typeof e10.render)
        throw Error(i(188));
      throw Error(i(268, e10 = Object.keys(e10).join(",")));
    }
    return null === (e10 = null !== (e10 = function(e11) {
      var t11 = e11.alternate;
      if (!t11) {
        if (null === (t11 = u(e11)))
          throw Error(i(188));
        return t11 !== e11 ? null : e11;
      }
      for (var n10 = e11, r10 = t11; ; ) {
        var l10 = n10.return;
        if (null === l10)
          break;
        var a10 = l10.alternate;
        if (null === a10) {
          if (null !== (r10 = l10.return)) {
            n10 = r10;
            continue;
          }
          break;
        }
        if (l10.child === a10.child) {
          for (a10 = l10.child; a10; ) {
            if (a10 === n10)
              return f(l10), e11;
            if (a10 === r10)
              return f(l10), t11;
            a10 = a10.sibling;
          }
          throw Error(i(188));
        }
        if (n10.return !== r10.return)
          n10 = l10, r10 = a10;
        else {
          for (var o10 = false, s10 = l10.child; s10; ) {
            if (s10 === n10) {
              o10 = true, n10 = l10, r10 = a10;
              break;
            }
            if (s10 === r10) {
              o10 = true, r10 = l10, n10 = a10;
              break;
            }
            s10 = s10.sibling;
          }
          if (!o10) {
            for (s10 = a10.child; s10; ) {
              if (s10 === n10) {
                o10 = true, n10 = a10, r10 = l10;
                break;
              }
              if (s10 === r10) {
                o10 = true, r10 = a10, n10 = l10;
                break;
              }
              s10 = s10.sibling;
            }
            if (!o10)
              throw Error(i(189));
          }
        }
        if (n10.alternate !== r10)
          throw Error(i(190));
      }
      if (3 !== n10.tag)
        throw Error(i(188));
      return n10.stateNode.current === n10 ? e11 : t11;
    }(t10)) ? function e11(t11) {
      var n10 = t11.tag;
      if (5 === n10 || 26 === n10 || 27 === n10 || 6 === n10)
        return t11;
      for (t11 = t11.child; null !== t11; ) {
        if (null !== (n10 = e11(t11)))
          return n10;
        t11 = t11.sibling;
      }
      return null;
    }(e10) : null) ? null : e10.stateNode;
  }, "u" > typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
    var dc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!dc.isDisabled && dc.supportsFiber)
      try {
        e_ = dc.inject({ bundleType: 0, version: "19.3.1", rendererPackageName: "react-dom", currentDispatcherRef: Q, reconcilerVersion: "19.3.1" }), eC = dc;
      } catch (e10) {
      }
  }
  t.createRoot = function(e10, t10) {
    if (!(n10 = e10) || 1 !== n10.nodeType && 9 !== n10.nodeType && 11 !== n10.nodeType)
      throw Error(i(299));
    var n10, r10, l10, a10, o10, u10 = false, s10 = "", c10 = oA, f10 = oU, d2 = o$;
    return null != t10 && (true === t10.unstable_strictMode && (u10 = true), void 0 !== t10.identifierPrefix && (s10 = t10.identifierPrefix), void 0 !== t10.onUncaughtError && (c10 = t10.onUncaughtError), void 0 !== t10.onCaughtError && (f10 = t10.onCaughtError), void 0 !== t10.onRecoverableError && (d2 = t10.onRecoverableError)), r10 = e10, l10 = 1, a10 = false, o10 = u10, r10 = new fR(r10, l10, a10, s10, c10, f10, d2, da, null), l10 = 1, true === o10 && (l10 |= 24), o10 = rx(3, null, null, l10), r10.current = o10, o10.stateNode = r10, l10 = lh(), l10.refCount++, r10.pooledCache = l10, l10.refCount++, o10.memoizedState = { element: null, isDehydrated: a10, cache: l10 }, lK(o10), t10 = r10, e10[eZ] = t10.current, ce(e10), new di(t10);
  };
}, I(e, t, n) {
  var r = n("D");
  function l(e2) {
    var t2 = "https://react.dev/errors/" + e2;
    if (1 < arguments.length) {
      t2 += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var n2 = 2; n2 < arguments.length; n2++)
        t2 += "&args[]=" + encodeURIComponent(arguments[n2]);
    }
    return "Minified React error #" + e2 + "; visit " + t2 + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function a() {
  }
  var o = { d: { f: a, r: function() {
    throw Error(l(522));
  }, D: a, C: a, L: a, m: a, X: a, S: a, M: a }, p: 0, findDOMNode: null }, i = Symbol.for("react.portal"), u = Symbol.for("react.recoverable"), s = Symbol.for("react.optimistic_key"), c = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function f(e2, t2) {
    return "font" === e2 ? "" : "string" == typeof t2 ? "use-credentials" === t2 ? t2 : "" : void 0;
  }
  t.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, t.browser = function(e2) {
    return { $$typeof: u, _reason: e2 };
  }, t.createPortal = function(e2, t2) {
    var n2 = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
    if (!t2 || 1 !== t2.nodeType && 9 !== t2.nodeType && 11 !== t2.nodeType)
      throw Error(l(299));
    return function(e3, t3, n3) {
      var r2 = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
      return { $$typeof: i, key: null == r2 ? null : r2 === s ? s : "" + r2, children: e3, containerInfo: t3, implementation: n3 };
    }(e2, t2, null, n2);
  }, t.flushSync = function(e2) {
    var t2 = c.T, n2 = o.p;
    try {
      if (c.T = null, o.p = 2, e2)
        return e2();
    } finally {
      c.T = t2, o.p = n2, o.d.f();
    }
  }, t.preconnect = function(e2, t2) {
    "string" == typeof e2 && (t2 = t2 ? "string" == typeof (t2 = t2.crossOrigin) ? "use-credentials" === t2 ? t2 : "" : void 0 : null, o.d.C(e2, t2));
  }, t.prefetchDNS = function(e2) {
    "string" == typeof e2 && o.d.D(e2);
  }, t.preinit = function(e2, t2) {
    if ("string" == typeof e2 && t2 && "string" == typeof t2.as) {
      var n2 = t2.as, r2 = f(n2, t2.crossOrigin), l2 = "string" == typeof t2.integrity ? t2.integrity : void 0, a2 = "string" == typeof t2.fetchPriority ? t2.fetchPriority : void 0;
      "style" === n2 ? o.d.S(e2, "string" == typeof t2.precedence ? t2.precedence : void 0, { crossOrigin: r2, integrity: l2, fetchPriority: a2 }) : "script" === n2 && o.d.X(e2, { crossOrigin: r2, integrity: l2, fetchPriority: a2, nonce: "string" == typeof t2.nonce ? t2.nonce : void 0 });
    }
  }, t.preinitModule = function(e2, t2) {
    if ("string" == typeof e2)
      if ("object" == typeof t2 && null !== t2) {
        if (null == t2.as || "script" === t2.as) {
          var n2 = f(t2.as, t2.crossOrigin);
          o.d.M(e2, { crossOrigin: n2, integrity: "string" == typeof t2.integrity ? t2.integrity : void 0, nonce: "string" == typeof t2.nonce ? t2.nonce : void 0, fetchPriority: "string" == typeof t2.fetchPriority ? t2.fetchPriority : void 0 });
        }
      } else
        null == t2 && o.d.M(e2);
  }, t.preload = function(e2, t2) {
    if ("string" == typeof e2 && "object" == typeof t2 && null !== t2 && "string" == typeof t2.as) {
      var n2 = t2.as, r2 = f(n2, t2.crossOrigin);
      o.d.L(e2, n2, { crossOrigin: r2, integrity: "string" == typeof t2.integrity ? t2.integrity : void 0, nonce: "string" == typeof t2.nonce ? t2.nonce : void 0, type: "string" == typeof t2.type ? t2.type : void 0, fetchPriority: "string" == typeof t2.fetchPriority ? t2.fetchPriority : void 0, referrerPolicy: "string" == typeof t2.referrerPolicy ? t2.referrerPolicy : void 0, imageSrcSet: "string" == typeof t2.imageSrcSet ? t2.imageSrcSet : void 0, imageSizes: "string" == typeof t2.imageSizes ? t2.imageSizes : void 0, media: "string" == typeof t2.media ? t2.media : void 0 });
    }
  }, t.preloadModule = function(e2, t2) {
    if ("string" == typeof e2)
      if (t2) {
        var n2 = f(t2.as, t2.crossOrigin);
        o.d.m(e2, { as: "string" == typeof t2.as && "script" !== t2.as ? t2.as : void 0, crossOrigin: n2, integrity: "string" == typeof t2.integrity ? t2.integrity : void 0, nonce: "string" == typeof t2.nonce ? t2.nonce : void 0, fetchPriority: "string" == typeof t2.fetchPriority ? t2.fetchPriority : void 0 });
      } else
        o.d.m(e2);
  }, t.requestFormReset = function(e2) {
    o.d.r(e2);
  }, t.unstable_batchedUpdates = function(e2, t2) {
    return e2(t2);
  }, t.useFormState = function(e2, t2, n2) {
    return c.H.useFormState(e2, t2, n2);
  }, t.useFormStatus = function() {
    return c.H.useHostTransitionStatus();
  }, t.version = "19.3.1";
}, B(e, t, n) {
  !function e2() {
    if ("u" > typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" == typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE)
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e2);
      } catch (e3) {
        console.error(e3);
      }
  }(), e.exports = n("L");
}, S6(e, t, n) {
  !function e2() {
    if ("u" > typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" == typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE)
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e2);
      } catch (e3) {
        console.error(e3);
      }
  }(), e.exports = n("I");
}, a(e, t) {
  var n = Symbol.for("react.transitional.element");
  function r(e2, t2, r2) {
    var l = null;
    if (void 0 !== r2 && (l = "" + r2), void 0 !== t2.key && (l = "" + t2.key), "key" in t2)
      for (var a in r2 = {}, t2)
        "key" !== a && (r2[a] = t2[a]);
    else
      r2 = t2;
    return { $$typeof: n, type: e2, key: l, ref: void 0 !== (t2 = r2.ref) ? t2 : null, props: r2 };
  }
  t.Fragment = Symbol.for("react.fragment"), t.jsx = r, t.jsxs = r;
}, C0(e, t) {
  var n = Symbol.for("react.transitional.element"), r = Symbol.for("react.portal"), l = Symbol.for("react.fragment"), a = Symbol.for("react.strict_mode"), o = Symbol.for("react.profiler"), i = Symbol.for("react.consumer"), u = Symbol.for("react.context"), s = Symbol.for("react.forward_ref"), c = Symbol.for("react.suspense"), f = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), p = Symbol.for("react.activity"), m = Symbol.for("react.view_transition"), h = Symbol.iterator, g = { isMounted: function() {
    return false;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, v = Object.assign, y = {};
  function b(e2, t2, n2) {
    this.props = e2, this.context = t2, this.refs = y, this.updater = n2 || g;
  }
  function k() {
  }
  function w(e2, t2, n2) {
    this.props = e2, this.context = t2, this.refs = y, this.updater = n2 || g;
  }
  b.prototype.isReactComponent = {}, b.prototype.setState = function(e2, t2) {
    if ("object" != typeof e2 && "function" != typeof e2 && null != e2)
      throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, e2, t2, "setState");
  }, b.prototype.forceUpdate = function(e2) {
    this.updater.enqueueForceUpdate(this, e2, "forceUpdate");
  }, k.prototype = b.prototype;
  var S = w.prototype = new k();
  S.constructor = w, v(S, b.prototype), S.isPureReactComponent = true;
  var E = Array.isArray;
  function x() {
  }
  var N = { H: null, A: null, T: null, S: null }, _ = Object.prototype.hasOwnProperty;
  function C(e2, t2, r2) {
    var l2 = r2.ref;
    return { $$typeof: n, type: e2, key: t2, ref: void 0 !== l2 ? l2 : null, props: r2 };
  }
  function T(e2) {
    return "object" == typeof e2 && null !== e2 && e2.$$typeof === n;
  }
  var P = /\/+/g;
  function z(e2, t2) {
    var n2, r2;
    return "object" == typeof e2 && null !== e2 && null != e2.key ? (n2 = "" + e2.key, r2 = { "=": "=0", ":": "=2" }, "$" + n2.replace(/[=:]/g, function(e3) {
      return r2[e3];
    })) : t2.toString(36);
  }
  function O(e2, t2, l2) {
    if (null == e2)
      return e2;
    var a2 = [], o2 = 0;
    return !function e3(t3, l3, a3, o3, i2) {
      var u2, s2, c2, f2 = typeof t3;
      ("undefined" === f2 || "boolean" === f2) && (t3 = null);
      var p2 = false;
      if (null === t3)
        p2 = true;
      else
        switch (f2) {
          case "bigint":
          case "string":
          case "number":
            p2 = true;
            break;
          case "object":
            switch (t3.$$typeof) {
              case n:
              case r:
                p2 = true;
                break;
              case d:
                return e3((p2 = t3._init)(t3._payload), l3, a3, o3, i2);
            }
        }
      if (p2)
        return i2 = i2(t3), p2 = "" === o3 ? "." + z(t3, 0) : o3, E(i2) ? (a3 = "", null != p2 && (a3 = p2.replace(P, "$&/") + "/"), e3(i2, l3, a3, "", function(e4) {
          return e4;
        })) : null != i2 && (T(i2) && (u2 = i2, s2 = a3 + (null == i2.key || t3 && t3.key === i2.key ? "" : ("" + i2.key).replace(P, "$&/") + "/") + p2, i2 = C(u2.type, s2, u2.props)), l3.push(i2)), 1;
      p2 = 0;
      var m2 = "" === o3 ? "." : o3 + ":";
      if (E(t3))
        for (var g2 = 0; g2 < t3.length; g2++)
          f2 = m2 + z(o3 = t3[g2], g2), p2 += e3(o3, l3, a3, f2, i2);
      else if ("function" == typeof (g2 = null === (c2 = t3) || "object" != typeof c2 ? null : "function" == typeof (c2 = h && c2[h] || c2["@@iterator"]) ? c2 : null))
        for (t3 = g2.call(t3), g2 = 0; !(o3 = t3.next()).done; )
          f2 = m2 + z(o3 = o3.value, g2++), p2 += e3(o3, l3, a3, f2, i2);
      else if ("object" === f2) {
        if ("function" == typeof t3.then)
          return e3(function(e4) {
            switch (e4.status) {
              case "fulfilled":
                return e4.value;
              case "rejected":
                throw e4.reason;
              default:
                switch ("string" == typeof e4.status ? e4.then(x, x) : (e4.status = "pending", e4.then(function(t4) {
                  "pending" === e4.status && (e4.status = "fulfilled", e4.value = t4);
                }, function(t4) {
                  "pending" === e4.status && (e4.status = "rejected", e4.reason = t4);
                })), e4.status) {
                  case "fulfilled":
                    return e4.value;
                  case "rejected":
                    throw e4.reason;
                }
            }
            throw e4;
          }(t3), l3, a3, o3, i2);
        throw Error("Objects are not valid as a React child (found: " + ("[object Object]" === (l3 = String(t3)) ? "object with keys {" + Object.keys(t3).join(", ") + "}" : l3) + "). If you meant to render a collection of children, use an array instead.");
      }
      return p2;
    }(e2, a2, "", "", function(e3) {
      return t2.call(l2, e3, o2++);
    }), a2;
  }
  function L(e2) {
    if (-1 === e2._status) {
      var t2 = (0, e2._result)();
      t2.then(function(n2) {
        (0 === e2._status || -1 === e2._status) && (e2._status = 1, e2._result = n2, void 0 === t2.status && (t2.status = "fulfilled", t2.value = n2));
      }, function(n2) {
        (0 === e2._status || -1 === e2._status) && (e2._status = 2, e2._result = n2, void 0 === t2.status && (t2.status = "rejected", t2.reason = n2));
      }), -1 === e2._status && (e2._status = 0, e2._result = t2);
    }
    if (1 === e2._status)
      return e2._result.default;
    throw e2._result;
  }
  var D = "function" == typeof reportError ? reportError : function(e2) {
    if ("object" == typeof window && "function" == typeof window.ErrorEvent) {
      var t2 = new window.ErrorEvent("error", { bubbles: true, cancelable: true, message: "object" == typeof e2 && null !== e2 && "string" == typeof e2.message ? String(e2.message) : String(e2), error: e2 });
      if (!window.dispatchEvent(t2))
        return;
    } else if ("object" == typeof process && "function" == typeof process.emit)
      return void process.emit("uncaughtException", e2);
    console.error(e2);
  };
  function F(e2) {
    var t2 = N.T, n2 = {};
    n2.types = null !== t2 ? t2.types : null, N.T = n2;
    try {
      var r2 = e2(), l2 = N.S;
      null !== l2 && l2(n2, r2), "object" == typeof r2 && null !== r2 && "function" == typeof r2.then && r2.then(x, D);
    } catch (e3) {
      D(e3);
    } finally {
      null !== t2 && null !== n2.types && (t2.types = n2.types), N.T = t2;
    }
  }
  function I(e2) {
    var t2 = N.T;
    if (null !== t2) {
      var n2 = t2.types;
      null === n2 ? t2.types = [e2] : -1 === n2.indexOf(e2) && n2.push(e2);
    } else
      F(I.bind(null, e2));
  }
  t.Activity = p, t.Children = { map: O, forEach: function(e2, t2, n2) {
    O(e2, function() {
      t2.apply(this, arguments);
    }, n2);
  }, count: function(e2) {
    var t2 = 0;
    return O(e2, function() {
      t2++;
    }), t2;
  }, toArray: function(e2) {
    return O(e2, function(e3) {
      return e3;
    }) || [];
  }, only: function(e2) {
    if (!T(e2))
      throw Error("React.Children.only expected to receive a single React element child.");
    return e2;
  } }, t.Component = b, t.Fragment = l, t.Profiler = o, t.PureComponent = w, t.StrictMode = a, t.Suspense = c, t.ViewTransition = m, t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = N, t.__COMPILER_RUNTIME = { __proto__: null, c: function(e2) {
    return N.H.useMemoCache(e2);
  } }, t.addTransitionType = I, t.cache = function(e2) {
    return function() {
      return e2.apply(null, arguments);
    };
  }, t.cacheSignal = function() {
    return null;
  }, t.cloneElement = function(e2, t2, n2) {
    if (null == e2)
      throw Error("The argument must be a React element, but you passed " + e2 + ".");
    var r2 = v({}, e2.props), l2 = e2.key;
    if (null != t2)
      for (a2 in void 0 !== t2.key && (l2 = "" + t2.key), t2)
        _.call(t2, a2) && "key" !== a2 && "__self" !== a2 && "__source" !== a2 && ("ref" !== a2 || void 0 !== t2.ref) && (r2[a2] = t2[a2]);
    var a2 = arguments.length - 2;
    if (1 === a2)
      r2.children = n2;
    else if (1 < a2) {
      for (var o2 = Array(a2), i2 = 0; i2 < a2; i2++)
        o2[i2] = arguments[i2 + 2];
      r2.children = o2;
    }
    return C(e2.type, l2, r2);
  }, t.createContext = function(e2) {
    return (e2 = { $$typeof: u, _currentValue: e2, _currentValue2: e2, _threadCount: 0, Provider: null, Consumer: null }).Provider = e2, e2.Consumer = { $$typeof: i, _context: e2 }, e2;
  }, t.createElement = function(e2, t2, n2) {
    var r2, l2 = {}, a2 = null;
    if (null != t2)
      for (r2 in void 0 !== t2.key && (a2 = "" + t2.key), t2)
        _.call(t2, r2) && "key" !== r2 && "__self" !== r2 && "__source" !== r2 && (l2[r2] = t2[r2]);
    var o2 = arguments.length - 2;
    if (1 === o2)
      l2.children = n2;
    else if (1 < o2) {
      for (var i2 = Array(o2), u2 = 0; u2 < o2; u2++)
        i2[u2] = arguments[u2 + 2];
      l2.children = i2;
    }
    if (e2 && e2.defaultProps)
      for (r2 in o2 = e2.defaultProps)
        void 0 === l2[r2] && (l2[r2] = o2[r2]);
    return C(e2, a2, l2);
  }, t.createRef = function() {
    return { current: null };
  }, t.forwardRef = function(e2) {
    return { $$typeof: s, render: e2 };
  }, t.isValidElement = T, t.lazy = function(e2) {
    return { $$typeof: d, _payload: { _status: -1, _result: e2 }, _init: L };
  }, t.memo = function(e2, t2) {
    return { $$typeof: f, type: e2, compare: void 0 === t2 ? null : t2 };
  }, t.startTransition = F, t.unstable_useCacheRefresh = function() {
    return N.H.useCacheRefresh();
  }, t.use = function(e2) {
    return N.H.use(e2);
  }, t.useActionState = function(e2, t2, n2) {
    return N.H.useActionState(e2, t2, n2);
  }, t.useCallback = function(e2, t2) {
    return N.H.useCallback(e2, t2);
  }, t.useContext = function(e2) {
    return N.H.useContext(e2);
  }, t.useDebugValue = function() {
  }, t.useDeferredValue = function(e2, t2) {
    return N.H.useDeferredValue(e2, t2);
  }, t.useEffect = function(e2, t2) {
    return N.H.useEffect(e2, t2);
  }, t.useEffectEvent = function(e2) {
    return N.H.useEffectEvent(e2);
  }, t.useId = function() {
    return N.H.useId();
  }, t.useImperativeHandle = function(e2, t2, n2) {
    return N.H.useImperativeHandle(e2, t2, n2);
  }, t.useInsertionEffect = function(e2, t2) {
    return N.H.useInsertionEffect(e2, t2);
  }, t.useLayoutEffect = function(e2, t2) {
    return N.H.useLayoutEffect(e2, t2);
  }, t.useMemo = function(e2, t2) {
    return N.H.useMemo(e2, t2);
  }, t.useOptimistic = function(e2, t2) {
    return N.H.useOptimistic(e2, t2);
  }, t.useReducer = function(e2, t2, n2) {
    return N.H.useReducer(e2, t2, n2);
  }, t.useRef = function(e2) {
    return N.H.useRef(e2);
  }, t.useState = function(e2) {
    return N.H.useState(e2);
  }, t.useSyncExternalStore = function(e2, t2, n2) {
    return N.H.useSyncExternalStore(e2, t2, n2);
  }, t.useTransition = function() {
    return N.H.useTransition();
  }, t.version = "19.3.1";
}, D(e, t, n) {
  e.exports = n("C0");
}, J(e, t, n) {
  e.exports = n("a");
}, t(e, t) {
  function n(e2, t2) {
    var n2 = e2.length;
    for (e2.push(t2); 0 < n2; ) {
      var r2 = n2 - 1 >>> 1, l2 = e2[r2];
      if (0 < a(l2, t2))
        e2[r2] = t2, e2[n2] = l2, n2 = r2;
      else
        break;
    }
  }
  function r(e2) {
    return 0 === e2.length ? null : e2[0];
  }
  function l(e2) {
    if (0 === e2.length)
      return null;
    var t2 = e2[0], n2 = e2.pop();
    if (n2 !== t2) {
      e2[0] = n2;
      for (var r2 = 0, l2 = e2.length, o2 = l2 >>> 1; r2 < o2; ) {
        var i2 = 2 * (r2 + 1) - 1, u2 = e2[i2], s2 = i2 + 1, c2 = e2[s2];
        if (0 > a(u2, n2))
          s2 < l2 && 0 > a(c2, u2) ? (e2[r2] = c2, e2[s2] = n2, r2 = s2) : (e2[r2] = u2, e2[i2] = n2, r2 = i2);
        else if (s2 < l2 && 0 > a(c2, n2))
          e2[r2] = c2, e2[s2] = n2, r2 = s2;
        else
          break;
      }
    }
    return t2;
  }
  function a(e2, t2) {
    var n2 = e2.sortIndex - t2.sortIndex;
    return 0 !== n2 ? n2 : e2.id - t2.id;
  }
  if (t.unstable_now = void 0, "object" == typeof performance && "function" == typeof performance.now) {
    var o, i = performance;
    t.unstable_now = function() {
      return i.now();
    };
  } else {
    var u = Date, s = u.now();
    t.unstable_now = function() {
      return u.now() - s;
    };
  }
  var c = [], f = [], d = 1, p = null, m = 3, h = false, g = false, v = false, y = false, b = "function" == typeof setTimeout ? setTimeout : null, k = "function" == typeof clearTimeout ? clearTimeout : null, w = "u" > typeof setImmediate ? setImmediate : null;
  function S(e2) {
    for (var t2 = r(f); null !== t2; ) {
      if (null === t2.callback)
        l(f);
      else if (t2.startTime <= e2)
        l(f), t2.sortIndex = t2.expirationTime, n(c, t2);
      else
        break;
      t2 = r(f);
    }
  }
  function E(e2) {
    if (v = false, S(e2), !g)
      if (null !== r(c))
        g = true, x || (x = true, o());
      else {
        var t2 = r(f);
        null !== t2 && L(E, t2.startTime - e2);
      }
  }
  var x = false, N = -1, _ = 5, C = -1;
  function T() {
    return !!y || !(t.unstable_now() - C < _);
  }
  function P() {
    if (y = false, x) {
      var e2 = t.unstable_now();
      C = e2;
      var n2 = true;
      try {
        e: {
          g = false, v && (v = false, k(N), N = -1), h = true;
          var a2 = m;
          try {
            t: {
              for (S(e2), p = r(c); null !== p && !(p.expirationTime > e2 && T()); ) {
                var i2 = p.callback;
                if ("function" == typeof i2) {
                  p.callback = null, m = p.priorityLevel;
                  var u2 = i2(p.expirationTime <= e2);
                  if (e2 = t.unstable_now(), "function" == typeof u2) {
                    p.callback = u2, S(e2), n2 = true;
                    break t;
                  }
                  p === r(c) && l(c), S(e2);
                } else
                  l(c);
                p = r(c);
              }
              if (null !== p)
                n2 = true;
              else {
                var s2 = r(f);
                null !== s2 && L(E, s2.startTime - e2), n2 = false;
              }
            }
            break e;
          } finally {
            p = null, m = a2, h = false;
          }
        }
      } finally {
        n2 ? o() : x = false;
      }
    }
  }
  if ("function" == typeof w)
    o = function() {
      w(P);
    };
  else if ("u" > typeof MessageChannel) {
    var z = new MessageChannel(), O = z.port2;
    z.port1.onmessage = P, o = function() {
      O.postMessage(null);
    };
  } else
    o = function() {
      b(P, 0);
    };
  function L(e2, n2) {
    N = b(function() {
      e2(t.unstable_now());
    }, n2);
  }
  t.unstable_IdlePriority = 5, t.unstable_ImmediatePriority = 1, t.unstable_LowPriority = 4, t.unstable_NormalPriority = 3, t.unstable_Profiling = null, t.unstable_UserBlockingPriority = 2, t.unstable_cancelCallback = function(e2) {
    e2.callback = null;
  }, t.unstable_forceFrameRate = function(e2) {
    0 > e2 || 125 < e2 ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : _ = 0 < e2 ? Math.floor(1e3 / e2) : 5;
  }, t.unstable_getCurrentPriorityLevel = function() {
    return m;
  }, t.unstable_next = function(e2) {
    switch (m) {
      case 1:
      case 2:
      case 3:
        var t2 = 3;
        break;
      default:
        t2 = m;
    }
    var n2 = m;
    m = t2;
    try {
      return e2();
    } finally {
      m = n2;
    }
  }, t.unstable_requestPaint = function() {
    y = true;
  }, t.unstable_runWithPriority = function(e2, t2) {
    switch (e2) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        e2 = 3;
    }
    var n2 = m;
    m = e2;
    try {
      return t2();
    } finally {
      m = n2;
    }
  }, t.unstable_scheduleCallback = function(e2, l2, a2) {
    var i2 = t.unstable_now();
    switch (a2 = "object" == typeof a2 && null !== a2 && "number" == typeof (a2 = a2.delay) && 0 < a2 ? i2 + a2 : i2, e2) {
      case 1:
        var u2 = -1;
        break;
      case 2:
        u2 = 250;
        break;
      case 5:
        u2 = 1073741823;
        break;
      case 4:
        u2 = 1e4;
        break;
      default:
        u2 = 5e3;
    }
    return u2 = a2 + u2, e2 = { id: d++, callback: l2, priorityLevel: e2, startTime: a2, expirationTime: u2, sortIndex: -1 }, a2 > i2 ? (e2.sortIndex = a2, n(f, e2), null === r(c) && e2 === r(f) && (v ? (k(N), N = -1) : v = true, L(E, a2 - i2))) : (e2.sortIndex = u2, n(c, e2), g || h || (g = true, x || (x = true, o()))), e2;
  }, t.unstable_shouldYield = T, t.unstable_wrapCallback = function(e2) {
    var t2 = m;
    return function() {
      var n2 = m;
      m = t2;
      try {
        return e2.apply(this, arguments);
      } finally {
        m = n2;
      }
    };
  };
}, q(e, t, n) {
  e.exports = n("t");
} }]);
