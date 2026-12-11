"use strict";
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => {
  __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
  return value;
};
var __accessCheck = (obj, member, msg) => {
  if (!member.has(obj))
    throw TypeError("Cannot " + msg);
};
var __privateGet = (obj, member, getter) => {
  __accessCheck(obj, member, "read from private field");
  return getter ? getter.call(obj) : member.get(obj);
};
var __privateAdd = (obj, member, value) => {
  if (member.has(obj))
    throw TypeError("Cannot add the same private member more than once");
  member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
};
var __privateSet = (obj, member, value, setter) => {
  __accessCheck(obj, member, "write to private field");
  setter ? setter.call(obj, value) : member.set(obj, value);
  return value;
};
var __privateWrapper = (obj, member, setter, getter) => ({
  set _(value) {
    __privateSet(obj, member, value, setter);
  },
  get _() {
    return __privateGet(obj, member, getter);
  }
});
var __privateMethod = (obj, member, method) => {
  __accessCheck(obj, member, "access private method");
  return method;
};
/*! LICENSE: y.64a925f45a.js.LICENSE.txt */
(globalThis.rspackChunk_aiostreams_web || (globalThis.rspackChunk_aiostreams_web = [])).push([["y"], { d() {
}, F() {
}, C() {
}, S() {
}, Lu(t, e, r) {
  let n = /* @__PURE__ */ new Map();
  function i(t2) {
    return [...Array.isArray(t2) ? t2 : [t2], "en"];
  }
  function o(t2, e2, r2) {
    let n2, o2 = i(t2);
    if (r2 || (r2 = "default"), "string" == typeof r2)
      switch (n2 = { day: "numeric", month: "short", year: "numeric" }, r2) {
        case "full":
          n2.weekday = "long";
        case "long":
          n2.month = "long";
          break;
        case "short":
          n2.month = "numeric";
      }
    else
      n2 = r2;
    return l(() => u("date", o2, r2), () => new Intl.DateTimeFormat(o2, n2)).format("string" == typeof e2 ? new Date(e2) : e2);
  }
  function a(t2, e2, r2) {
    let n2 = i(t2);
    return l(() => u("number", n2, r2), () => new Intl.NumberFormat(n2, r2)).format(e2);
  }
  function s(t2, e2, r2, n2) {
    var _a, _b;
    let { offset: o2 = 0, ...a2 } = n2, s2 = i(t2), c2 = e2 ? l(() => u("plural-ordinal", s2), () => new Intl.PluralRules(s2, { type: "ordinal" })) : l(() => u("plural-cardinal", s2), () => new Intl.PluralRules(s2, { type: "cardinal" }));
    return (_b = (_a = a2[r2]) != null ? _a : a2[c2.select(r2 - o2)]) != null ? _b : a2.other;
  }
  function l(t2, e2) {
    let r2 = t2(), i2 = n.get(r2);
    return i2 || (i2 = e2(), n.set(r2, i2)), i2;
  }
  function u(t2, e2, r2) {
    let n2 = e2.join("-");
    return `${t2}-${n2}-${JSON.stringify(r2)}`;
  }
  let c = /\\u[a-fA-F0-9]{4}|\\x[a-fA-F0-9]{2}/, d = (t2) => t2.replace(/\\u([a-fA-F0-9]{4})|\\x([a-fA-F0-9]{2})/g, (t3, e2, r2) => e2 ? String.fromCharCode(parseInt(e2, 16)) : String.fromCharCode(parseInt(r2, 16))), h = "%__lingui_octothorpe__%", f = function(t2, e2) {
    let r2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, n2 = e2 || t2, i2 = (t3) => "object" == typeof t3 ? t3 : r2[t3], l2 = (t3, e3) => {
      let o2 = a(n2, t3, Object.keys(r2).length ? i2("number") : void 0);
      return e3.replace(RegExp(h, "g"), o2);
    };
    return { plural: (t3, e3) => {
      let { offset: r3 = 0 } = e3, i3 = s(n2, false, t3, e3);
      return l2(t3 - r3, i3);
    }, selectordinal: (t3, e3) => {
      let { offset: r3 = 0 } = e3, i3 = s(n2, true, t3, e3);
      return l2(t3 - r3, i3);
    }, select: p, number: (t3, e3) => a(n2, t3, i2(e3) || { style: e3 }), date: (t3, e3) => o(n2, t3, i2(e3) || e3), time: (t3, e3) => function(t4, e4, r3) {
      let n3;
      if (r3 || (r3 = "default"), "string" == typeof r3)
        switch (n3 = { second: "numeric", minute: "numeric", hour: "numeric" }, r3) {
          case "full":
          case "long":
            n3.timeZoneName = "short";
            break;
          case "short":
            delete n3.second;
        }
      else
        n3 = r3;
      return o(t4, e4, n3);
    }(n2, t3, i2(e3) || e3) };
  }, p = (t2, e2) => {
    var _a;
    return (_a = Object.prototype.hasOwnProperty.call(e2, t2) ? e2[t2] : void 0) != null ? _a : e2.other;
  };
  class g {
    constructor() {
      __publicField(this, "_events", {});
    }
    on(t2, e2) {
      var _a, _b;
      return (_b = (_a = this._events)[t2]) != null ? _b : _a[t2] = /* @__PURE__ */ new Set(), this._events[t2].add(e2), () => this.removeListener(t2, e2);
    }
    removeListener(t2, e2) {
      let r2 = this._events[t2];
      r2 == null ? void 0 : r2.delete(e2), (r2 == null ? void 0 : r2.size) === 0 && delete this._events[t2];
    }
    emit(t2) {
      for (var e2 = arguments.length, r2 = Array(e2 > 1 ? e2 - 1 : 0), n2 = 1; n2 < e2; n2++)
        r2[n2 - 1] = arguments[n2];
      let i2 = this._events[t2];
      if (i2)
        for (let t3 of [...i2])
          t3.apply(this, r2);
    }
  }
  class m extends g {
    constructor(t2) {
      var _a;
      super();
      __publicField(this, "_locale", "");
      __publicField(this, "_locales");
      __publicField(this, "_messages", {});
      __publicField(this, "_variables", {});
      __publicField(this, "_missing");
      __publicField(this, "_messageCompiler");
      __publicField(this, "t", this._.bind(this));
      null != t2.missing && (this._missing = t2.missing), null != t2.messages && this.load(t2.messages), null != t2.variables && (this._variables = { ...t2.variables }), ("string" == typeof t2.locale || t2.locales) && this.activate((_a = t2.locale) != null ? _a : "en", t2.locales);
    }
    get locale() {
      return this._locale;
    }
    get locales() {
      return this._locales;
    }
    get messages() {
      var _a;
      return (_a = this._messages[this._locale]) != null ? _a : {};
    }
    get variables() {
      return this._variables;
    }
    setVariable(t2, e2) {
      return void 0 === e2 ? delete this._variables[t2] : this._variables[t2] = e2, this.emit("change"), this;
    }
    setVariables(t2) {
      return this._variables = { ..."function" == typeof t2 ? t2(this._variables) : t2 }, this.emit("change"), this;
    }
    setMessagesCompiler(t2) {
      return this._messageCompiler = t2, this;
    }
    _load(t2, e2) {
      let r2 = Object.prototype.hasOwnProperty.call(this._messages, t2) ? this._messages[t2] : void 0;
      r2 ? Object.assign(r2, e2) : this._messages[t2] = e2;
    }
    load(t2, e2) {
      "string" == typeof t2 && "object" == typeof e2 ? this._load(t2, e2) : Object.entries(t2).forEach((t3) => {
        let [e3, r2] = t3;
        return this._load(e3, r2);
      }), this.emit("change");
    }
    loadAndActivate(t2) {
      let { locale: e2, locales: r2, messages: n2 } = t2;
      this._locale = e2, this._locales = r2 || void 0, this._messages[this._locale] = n2, this.emit("change");
    }
    activate(t2, e2) {
      this._locale = t2, this._locales = e2, this.emit("change");
    }
    _(t2, e2, r2) {
      var n2, i2, o2;
      if (!this.locale)
        throw Error("Lingui: Attempted to call a translation function without setting a locale.\nMake sure to call `i18n.activate(locale)` before using Lingui functions.\nThis issue may also occur due to a race condition in your initialization logic.");
      let a2 = r2 == null ? void 0 : r2.message;
      t2 || (t2 = ""), "string" != typeof t2 && (e2 = t2.values || e2, a2 = t2.message, t2 = t2.id);
      let s2 = this.messages, l2 = Object.prototype.hasOwnProperty.call(s2, t2) ? s2[t2] : void 0, u2 = void 0 === l2, p2 = this._missing;
      if (p2 && u2)
        return "function" == typeof p2 ? p2(this._locale, t2) : p2;
      u2 && this.emit("missing", { id: t2, locale: this._locale });
      let g2 = l2 || a2 || t2;
      return ("string" == typeof g2 && (this._messageCompiler ? g2 = this._messageCompiler(g2) : console.warn(`Uncompiled message detected! Message:

> ${g2}

That means you use raw catalog or your catalog doesn't have a translation for the message and fallback was used.
ICU features such as interpolation and plurals will not work properly for that message.

Please compile your catalog first.
`)), "string" == typeof g2 && c.test(g2)) ? d(g2) : "string" == typeof g2 ? g2 : (n2 = g2, i2 = this._locale, o2 = this._locales, function() {
        let t3 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, e3 = arguments.length > 1 ? arguments[1] : void 0, r3 = arguments.length > 2 ? arguments[2] : void 0, a3 = f(i2, o2, e3), s3 = (e4) => {
          var _a;
          let n3 = r3 == null ? void 0 : r3[e4];
          return (_a = t3[e4]) != null ? _a : "function" == typeof n3 ? n3() : n3;
        }, l3 = function(t4) {
          let e4 = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return Array.isArray(t4) ? t4.reduce((t5, r4) => {
            let n3;
            if ("#" === r4 && e4)
              return t5 + h;
            if ("string" == typeof r4)
              return t5 + r4;
            let [i3, o3, u4] = r4, c2 = {};
            return ("plural" === o3 || "selectordinal" === o3 || "select" === o3 ? Object.entries(u4).forEach((t6) => {
              let [e5, r5] = t6;
              c2[e5] = l3(r5, "plural" === o3 || "selectordinal" === o3);
            }) : c2 = u4, null == (n3 = o3 ? (0, a3[o3])(s3(i3), c2) : s3(i3))) ? t5 : t5 + n3;
          }, "") : t4;
        }, u3 = l3(n2);
        return "string" == typeof u3 && c.test(u3) ? d(u3) : "string" == typeof u3 ? u3 : u3 ? String(u3) : "";
      })(e2, r2 == null ? void 0 : r2.formats, this._variables);
    }
    date(t2, e2) {
      return o(this._locales || this._locale, t2, e2);
    }
    number(t2, e2) {
      return a(this._locales || this._locale, t2, e2);
    }
  }
  let v = function() {
    let t2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
    return new m(t2);
  }();
  r.d(e, {}, { Ru: v });
}, t0(t, e, r) {
  r.d(e, { CY: () => m, x6: () => v, uB: () => p });
  var n = r("J"), i = r("D"), o = r("Z");
  let a = /<([a-zA-Z0-9_](?:[\w.-]*\w)?)>([\s\S]*?)<\/\1>|<([a-zA-Z0-9_](?:[\w.-]*\w)?)\/>/, s = { area: true, base: true, br: true, col: true, embed: true, hr: true, img: true, input: true, keygen: true, link: true, meta: true, param: true, source: true, track: true, wbr: true, menuitem: true }, l = function() {
    let t2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0, e2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
    return () => `${e2}_${t2++}`;
  };
  function u(t2) {
    let { render: e2, component: r2, id: o2, message: u2, formats: h2, lingui: { i18n: f2, defaultComponent: p2 } } = t2, { values: g2, components: m2 } = d(t2), v2 = f2 && "function" == typeof f2._ ? f2._(o2, g2, { message: u2, formats: h2 }) : o2, y = v2 ? function t3(e3) {
      let r3 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, o3 = e3.split(a);
      if (1 === o3.length)
        return e3;
      let u3 = l(0, "$lingui$"), c2 = [], d2 = o3.shift();
      for (let [e4, a2, l2] of (d2 && c2.push(d2), function t4(e5) {
        if (!e5.length)
          return [];
        let [r4, n2, i2, o4] = e5.slice(0, 4);
        return [[r4 || i2, n2 || "", o4]].concat(t4(e5.slice(4, e5.length)));
      }(o3))) {
        let o4 = void 0 !== e4 ? r3[e4] : void 0;
        (!o4 || s[o4.type] && a2) && (o4 ? console.error(`${o4.type} is a void element tag therefore it must have no children`) : console.error(`Can't use element at index '${e4}' as it is not declared in the original translation`), o4 = (0, n.jsx)(n.Fragment, {})), Array.isArray(o4) && (o4 = (0, n.jsx)(n.Fragment, { children: o4 })), c2.push((0, i.cloneElement)(o4, { key: u3() }, a2 ? t3(a2, r3) : o4.props.children)), l2 && c2.push(l2);
      }
      return 1 === c2.length ? c2[0] : c2;
    }(v2, m2) : null;
    if (null === e2 || null === r2)
      return y;
    let b = p2 || c, x = { id: o2, message: u2, translation: y, children: y };
    if (e2 && r2)
      console.error("You can't use both `component` and `render` prop at the same time. `component` is ignored.");
    else if (e2 && "function" != typeof e2)
      console.error(`Invalid value supplied to prop \`render\`. It must be a function, provided ${e2}`);
    else if (r2 && "function" != typeof r2)
      return console.error(`Invalid value supplied to prop \`component\`. It must be a React component, provided ${r2}`), (0, n.jsx)(b, { ...x, children: y });
    if ("function" == typeof e2)
      return e2(x);
    let w = r2 || b;
    return (0, n.jsx)(w, { ...x, children: y });
  }
  let c = (t2) => {
    let { children: e2 } = t2;
    return e2;
  }, d = (t2) => {
    if (!t2.values)
      return { values: void 0, components: t2.components };
    let e2 = { ...t2.values }, r2 = { ...t2.components };
    return Object.entries(t2.values).forEach((t3) => {
      let [i2, o2] = t3;
      if ("string" == typeof o2 || "number" == typeof o2)
        return;
      let a2 = Object.keys(r2).length;
      r2[a2] = (0, n.jsx)(n.Fragment, { children: o2 }), e2[i2] = `<${a2}/>`;
    }), { values: e2, components: r2 };
  }, h = (0, i.createContext)(null), f = (t2) => (0, i.useContext)(h);
  function p() {
    return f();
  }
  let g = (t2, e2) => ({ i18n: new Proxy(t2, {}), defaultComponent: e2, _: t2.t.bind(t2) }), m = (t2) => {
    let { i18n: e2, defaultComponent: r2, children: a2 } = t2, s2 = (0, i.useMemo)(() => {
      let t3, n2, i2;
      return t3 = e2.locale, n2 = g(e2, r2), i2 = () => {
        t3 = e2.locale, n2 = g(e2, r2);
      }, { getSnapshot: () => (t3 !== e2.locale && i2(), n2), subscribe: (t4) => e2.on("change", () => {
        i2(), t4();
      }) };
    }, [e2, r2]), l2 = (0, o.useSyncExternalStore)(s2.subscribe, s2.getSnapshot, s2.getSnapshot);
    return l2.i18n.locale ? (0, n.jsx)(h.Provider, { value: l2, children: a2 }) : null;
  };
  function v(t2) {
    let e2 = f(void 0);
    return (0, n.jsx)(u, { ...t2, lingui: e2 });
  }
}, Sx(t, e, r) {
  var n;
  let i, o, a;
  function s(t2) {
    return t2 instanceof Uint8Array || ArrayBuffer.isView(t2) && "Uint8Array" === t2.constructor.name && "BYTES_PER_ELEMENT" in t2 && 1 === t2.BYTES_PER_ELEMENT;
  }
  r.d(e, { iF: () => V });
  let l = (t2) => t2 ? `"${t2}" ` : "";
  function u(t2) {
    let e2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
    if ("number" != typeof t2)
      throw TypeError(l(e2) + "expected number, got " + typeof t2);
    if (!Number.isSafeInteger(t2) || t2 < 0)
      throw RangeError(l(e2) + "expected integer >= 0, got " + t2);
    return t2;
  }
  function c(t2, e2) {
    let r2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
    if (s(t2) && (void 0 === e2 || t2.length === e2))
      return t2;
    void 0 !== e2 && u(e2, "length");
    let n2 = s(t2), i2 = void 0 !== e2 ? ` of length ${e2}` : "", o2 = n2 ? `length=${t2.length}` : `type=${typeof t2}`, a2 = l(r2) + "expected Uint8Array" + i2 + ", got " + o2;
    if (!n2)
      throw TypeError(a2);
    throw RangeError(a2);
  }
  function d(t2) {
    let e2 = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
    if (t2.destroyed)
      throw Error("hash was destroyed");
    if (e2 && t2.finished)
      throw Error("digest() was already called");
  }
  function h(t2) {
    return new Uint32Array(t2.buffer, t2.byteOffset, Math.floor(t2.byteLength / 4));
  }
  function f() {
    for (var t2 = arguments.length, e2 = Array(t2), r2 = 0; r2 < t2; r2++)
      e2[r2] = arguments[r2];
    for (let t3 = 0; t3 < e2.length; t3++)
      e2[t3].fill(0);
  }
  function p(t2) {
    return new DataView(t2.buffer, t2.byteOffset, t2.byteLength);
  }
  let g = 68 === new Uint8Array(new Uint32Array([287454020]).buffer)[0];
  function m(t2) {
    return t2 << 24 & 4278190080 | t2 << 8 & 16711680 | t2 >>> 8 & 65280 | t2 >>> 24 & 255;
  }
  let v = g ? (t2) => t2 : (t2) => m(t2) >>> 0, y = g ? (t2) => t2 : function(t2) {
    for (let e2 = 0; e2 < t2.length; e2++)
      t2[e2] = m(t2[e2]);
    return t2;
  };
  function b(t2) {
    return t2.byteOffset % 4 == 0;
  }
  function x(t2) {
    return Uint8Array.from(c(t2));
  }
  let w = new Uint8Array(16), k = h(w), C = (t2, e2, r2, n2) => ({ s3: r2 << 31 | n2 >>> 1, s2: e2 << 31 | r2 >>> 1, s1: t2 << 31 | e2 >>> 1, s0: t2 >>> 1 ^ -520093696 & -(1 & n2 & 1) }), S = (t2) => (t2 >>> 0 & 255) << 24 | (t2 >>> 8 & 255) << 16 | (t2 >>> 16 & 255) << 8 | t2 >>> 24 & 255;
  class E {
    constructor(t2, e2) {
      __publicField(this, "blockLen", 16);
      __publicField(this, "outputLen", 16);
      __publicField(this, "s0", 0);
      __publicField(this, "s1", 0);
      __publicField(this, "s2", 0);
      __publicField(this, "s3", 0);
      __publicField(this, "finished", false);
      __publicField(this, "destroyed", false);
      __publicField(this, "t");
      __publicField(this, "W");
      __publicField(this, "windowSize");
      var r2;
      c(t2, 16, "key");
      let n2 = p(t2 = x(t2)), i2 = n2.getUint32(0, false), o2 = n2.getUint32(4, false), a2 = n2.getUint32(8, false), s2 = n2.getUint32(12, false), l2 = [];
      for (let t3 = 0; t3 < 128; t3++)
        l2.push({ s0: S(i2), s1: S(o2), s2: S(a2), s3: S(s2) }), { s0: i2, s1: o2, s2: a2, s3: s2 } = C(i2, o2, a2, s2);
      let u2 = (r2 = e2 || 1024) > 65536 ? 8 : r2 > 1024 ? 4 : 2;
      if (![1, 2, 4, 8].includes(u2))
        throw Error("ghash: invalid window size, expected 2, 4 or 8");
      this.W = u2;
      let d2 = 128 / u2, h2 = this.windowSize = 2 ** u2, f2 = [];
      for (let t3 = 0; t3 < d2; t3++)
        for (let e3 = 0; e3 < h2; e3++) {
          let r3 = 0, n3 = 0, i3 = 0, o3 = 0;
          for (let a3 = 0; a3 < u2; a3++) {
            if (!(e3 >>> u2 - a3 - 1 & 1))
              continue;
            let { s0: s3, s1: c2, s2: d3, s3: h3 } = l2[u2 * t3 + a3];
            r3 ^= s3, n3 ^= c2, i3 ^= d3, o3 ^= h3;
          }
          f2.push({ s0: r3, s1: n3, s2: i3, s3: o3 });
        }
      this.t = f2;
    }
    _updateBlock(t2, e2, r2, n2) {
      t2 ^= this.s0, e2 ^= this.s1, r2 ^= this.s2, n2 ^= this.s3;
      let { W: i2, t: o2, windowSize: a2 } = this, s2 = 0, l2 = 0, u2 = 0, c2 = 0, d2 = (1 << i2) - 1, h2 = 0;
      for (let f2 of [t2, e2, r2, n2])
        for (let t3 = 0; t3 < 4; t3++) {
          let e3 = f2 >>> 8 * t3 & 255;
          for (let t4 = 8 / i2 - 1; t4 >= 0; t4--) {
            let { s0: r3, s1: n3, s2: f3, s3: p2 } = o2[h2 * a2 + (e3 >>> i2 * t4 & d2)];
            s2 ^= r3, l2 ^= n3, u2 ^= f3, c2 ^= p2, h2 += 1;
          }
        }
      this.s0 = s2, this.s1 = l2, this.s2 = u2, this.s3 = c2;
    }
    update(t2) {
      d(this), c(t2);
      let e2 = h(t2 = x(t2)), r2 = Math.floor(t2.length / 16), n2 = t2.length % 16;
      for (let t3 = 0; t3 < r2; t3++)
        this._updateBlock(v(e2[4 * t3 + 0]), v(e2[4 * t3 + 1]), v(e2[4 * t3 + 2]), v(e2[4 * t3 + 3]));
      return n2 && (w.set(t2.subarray(16 * r2)), this._updateBlock(v(k[0]), v(k[1]), v(k[2]), v(k[3])), f(k)), this;
    }
    destroy() {
      this.destroyed = true;
      let { t: t2 } = this;
      for (let e2 of t2)
        e2.s0 = 0, e2.s1 = 0, e2.s2 = 0, e2.s3 = 0;
    }
    digestInto(t2) {
      d(this), function(t3, e3) {
        c(t3, void 0, "output");
        let r3 = e3.outputLen;
        if (!(t3.length >= r3))
          throw RangeError('"output" expected length >= ' + r3);
        if (!b(t3))
          throw Error("invalid output, must be aligned");
      }(t2, this), this.finished = true;
      let { s0: e2, s1: r2, s2: n2, s3: i2 } = this, o2 = h(t2);
      o2[0] = e2, o2[1] = r2, o2[2] = n2, o2[3] = i2, g || y(o2.subarray(0, 4));
    }
    digest() {
      let t2 = new Uint8Array(16);
      return this.digestInto(t2), this.destroy(), t2;
    }
  }
  let M = (n = (t2, e2) => new E(t2, e2), i = (t2) => [t2.length], (o = (t2, e2) => n(e2, ...i(t2)).update(t2).digest()).outputLen = (a = n(new Uint8Array(16), ...i(new Uint8Array(0)))).outputLen, o.blockLen = a.blockLen, o.create = function(t2) {
    for (var e2 = arguments.length, r2 = Array(e2 > 1 ? e2 - 1 : 0), i2 = 1; i2 < e2; i2++)
      r2[i2 - 1] = arguments[i2];
    return n(t2, ...r2);
  }, o), P = new Uint8Array(16);
  function R(t2) {
    return t2 << 1 ^ 283 & -(t2 >> 7);
  }
  function L(t2, e2) {
    let r2 = 0;
    for (; e2 > 0; e2 >>= 1)
      r2 ^= t2 & -(1 & e2), t2 = R(t2);
    return r2;
  }
  let T = (() => {
    let t2 = new Uint8Array(256);
    for (let e3 = 0, r2 = 1; e3 < 256; e3++, r2 ^= R(r2))
      t2[e3] = r2;
    let e2 = new Uint8Array(256);
    e2[0] = 99;
    for (let r2 = 0; r2 < 255; r2++) {
      let n2 = t2[255 - r2];
      n2 |= n2 << 8, e2[t2[r2]] = (n2 ^ n2 >> 4 ^ n2 >> 5 ^ n2 >> 6 ^ n2 >> 7 ^ 99) & 255;
    }
    return f(t2), e2;
  })(), A = (t2) => t2 << 24 | t2 >>> 8, j = (t2) => t2 << 8 | t2 >>> 24, D = function(t2, e2) {
    if (256 !== t2.length)
      throw Error("wrong sbox length");
    let r2 = new Uint32Array(256).map((r3, n3) => e2(t2[n3])), n2 = r2.map(j), i2 = n2.map(j), o2 = i2.map(j), a2 = new Uint32Array(65536), s2 = new Uint32Array(65536), l2 = new Uint16Array(65536);
    for (let e3 = 0; e3 < 256; e3++)
      for (let u2 = 0; u2 < 256; u2++) {
        let c2 = 256 * e3 + u2;
        a2[c2] = r2[e3] ^ n2[u2], s2[c2] = i2[e3] ^ o2[u2], l2[c2] = t2[e3] << 8 | t2[u2];
      }
    return { sbox: t2, sbox2: l2, T0: r2, T1: n2, T2: i2, T3: o2, T01: a2, T23: s2 };
  }(T, (t2) => L(t2, 3) << 24 | t2 << 16 | t2 << 8 | L(t2, 2)), O = (() => {
    let t2 = new Uint8Array(16);
    for (let e2 = 0, r2 = 1; e2 < 16; e2++, r2 = R(r2))
      t2[e2] = r2;
    return t2;
  })();
  function I(t2, e2, r2, n2, i2, o2) {
    return t2[r2 << 8 & 65280 | n2 >>> 8 & 255] ^ e2[i2 >>> 8 & 65280 | o2 >>> 24 & 255];
  }
  function _(t2, e2, r2, n2, i2) {
    return t2[255 & e2 | 65280 & r2] | t2[n2 >>> 16 & 255 | i2 >>> 16 & 65280] << 16;
  }
  function F(t2, e2, r2, n2, i2) {
    let { sbox2: o2, T01: a2, T23: s2 } = D, l2 = 0;
    e2 ^= t2[l2++], r2 ^= t2[l2++], n2 ^= t2[l2++], i2 ^= t2[l2++];
    let u2 = t2.length / 4 - 2;
    for (let o3 = 0; o3 < u2; o3++) {
      let o4 = t2[l2++] ^ I(a2, s2, e2, r2, n2, i2), u3 = t2[l2++] ^ I(a2, s2, r2, n2, i2, e2), c2 = t2[l2++] ^ I(a2, s2, n2, i2, e2, r2), d2 = t2[l2++] ^ I(a2, s2, i2, e2, r2, n2);
      e2 = o4, r2 = u3, n2 = c2, i2 = d2;
    }
    return { s0: t2[l2++] ^ _(o2, e2, r2, n2, i2), s1: t2[l2++] ^ _(o2, r2, n2, i2, e2), s2: t2[l2++] ^ _(o2, n2, i2, e2, r2), s3: t2[l2++] ^ _(o2, i2, e2, r2, n2) };
  }
  function B(t2, e2, r2, n2, i2) {
    c(r2, 16, "nonce"), c(n2), i2 = function(t3, e3) {
      let r3 = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2];
      if (void 0 === e3)
        return new Uint8Array(t3);
      if (c(e3, t3, "output"), r3 && !b(e3))
        throw Error("invalid output, must be aligned");
      return e3;
    }(n2.length, i2);
    let o2 = h(r2), a2 = p(r2), s2 = h(n2), l2 = h(i2), u2 = 12 * !e2, d2 = n2.length, g2 = a2.getUint32(u2, e2);
    for (let r3 = 0; r3 + 4 <= s2.length; r3 += 4) {
      let { s0: n3, s1: i3, s2: c2, s3: d3 } = F(t2, v(o2[0]), v(o2[1]), v(o2[2]), v(o2[3]));
      l2[r3 + 0] = s2[r3 + 0] ^ v(n3), l2[r3 + 1] = s2[r3 + 1] ^ v(i3), l2[r3 + 2] = s2[r3 + 2] ^ v(c2), l2[r3 + 3] = s2[r3 + 3] ^ v(d3), g2 = g2 + 1 >>> 0, a2.setUint32(u2, g2, e2);
    }
    let m2 = 16 * Math.floor(s2.length / 4);
    if (m2 < d2) {
      let { s0: e3, s1: r3, s2: a3, s3 } = F(t2, v(o2[0]), v(o2[1]), v(o2[2]), v(o2[3])), l3 = new Uint32Array([e3, r3, a3, s3]);
      y(l3);
      let u3 = new Uint8Array(l3.buffer, l3.byteOffset, l3.byteLength);
      for (let t3 = m2, e4 = 0; t3 < d2; t3++, e4++)
        i2[t3] = n2[t3] ^ u3[e4];
      f(l3);
    }
    return i2;
  }
  let V = ((t2, e2) => {
    function r2(r3) {
      for (var n2 = arguments.length, i2 = Array(n2 > 1 ? n2 - 1 : 0), o2 = 1; o2 < n2; o2++)
        i2[o2 - 1] = arguments[o2];
      c(r3, void 0, "key"), void 0 !== t2.nonceLength && c(i2[0], t2.varSizeNonce ? void 0 : t2.nonceLength, "nonce");
      let a2 = t2.tagLength, l2 = +(void 0 !== t2.nonceLength);
      if (!t2.withAAD) {
        for (let t3 = l2; t3 < i2.length; t3++)
          if (s(i2[t3]))
            throw Error("AAD not supported");
      }
      t2.withAAD && void 0 !== i2[l2] && c(i2[l2], void 0, "AAD");
      let u2 = e2(r3, ...i2), d2 = (t3, e3) => {
        if (void 0 !== e3) {
          if (2 !== t3)
            throw Error("cipher output not supported");
          c(e3, void 0, "output");
        }
      }, h2 = false;
      return { encrypt(t3, e3) {
        if (h2)
          throw Error("cannot encrypt() twice with same key + nonce");
        return h2 = true, c(t3, void 0, "data"), d2(u2.encrypt.length, e3), u2.encrypt(t3, e3);
      }, decrypt(t3, e3) {
        if (c(t3, void 0, "data"), a2 && t3.length < a2)
          throw Error('"ciphertext" expected length >= tagLength=' + a2);
        return d2(u2.decrypt.length, e3), u2.decrypt(t3, e3);
      } };
    }
    return Object.assign(r2, t2), r2;
  })({ blockSize: 16, nonceLength: 12, tagLength: 16, withAAD: true, varSizeNonce: true }, function(t2, e2, r2) {
    if (e2.length < 8)
      throw Error("aes/gcm: invalid nonce length");
    function n2(t3, e3, n3) {
      var i3, o2;
      let a2, s2, c2, d2, h2, g2, m2 = (a2 = r2 ? r2.length : 0, s2 = M.create(t3, n3.length + a2), r2 && s2.update(r2), i3 = 8 * n3.length, o2 = 8 * a2, u(i3), u(o2), !function(t4) {
        let e4 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if ("boolean" != typeof t4)
          throw TypeError(l(e4) + "expected boolean, got type=" + typeof t4);
      }(false), (d2 = p(c2 = new Uint8Array(16))).setBigUint64(0, BigInt(o2), false), d2.setBigUint64(8, BigInt(i3), false), h2 = c2, s2.update(n3), s2.update(h2), g2 = s2.digest(), f(h2), g2);
      for (let t4 = 0; t4 < e3.length; t4++)
        m2[t4] ^= e3[t4];
      return m2;
    }
    function i2() {
      let r3 = function(t3) {
        c(t3);
        let e3 = t3.length;
        var r4 = t3;
        if (![16, 24, 32].includes(r4.length))
          throw Error('"aes key" expected Uint8Array of length 16/24/32, got length=' + r4.length);
        let { sbox2: n4 } = D, i4 = [];
        g && b(t3) || i4.push(t3 = x(t3));
        let o3 = y(h(t3)), a2 = o3.length, s2 = (t4) => _(n4, t4, t4, t4, t4), l2 = new Uint32Array(e3 + 28);
        l2.set(o3);
        for (let t4 = a2; t4 < l2.length; t4++) {
          let e4 = l2[t4 - 1];
          t4 % a2 == 0 ? e4 = s2(A(e4)) ^ O[t4 / a2 - 1] : a2 > 6 && t4 % a2 == 4 && (e4 = s2(e4)), l2[t4] = l2[t4 - a2] ^ e4;
        }
        return f(...i4), l2;
      }(t2), n3 = P.slice(), i3 = P.slice();
      if (B(r3, false, i3, i3, n3), 12 === e2.length)
        i3.set(e2);
      else {
        let t3 = P.slice();
        p(t3).setBigUint64(8, BigInt(8 * e2.length), false);
        let r4 = M.create(n3).update(e2).update(t3);
        r4.digestInto(i3), r4.destroy();
      }
      let o2 = B(r3, false, i3, P);
      return { xk: r3, authKey: n3, counter: i3, tagMask: o2 };
    }
    return { encrypt(t3) {
      let { xk: e3, authKey: r3, counter: o2, tagMask: a2 } = i2(), s2 = new Uint8Array(t3.length + 16), l2 = [e3, r3, o2, a2];
      b(t3) || l2.push(t3 = x(t3)), B(e3, false, o2, t3, s2.subarray(0, t3.length));
      let u2 = n2(r3, a2, s2.subarray(0, s2.length - 16));
      return l2.push(u2), s2.set(u2, t3.length), f(...l2), s2;
    }, decrypt(t3) {
      let { xk: e3, authKey: r3, counter: o2, tagMask: a2 } = i2(), s2 = [e3, r3, a2, o2];
      b(t3) || s2.push(t3 = x(t3));
      let l2 = t3.subarray(0, -16), u2 = t3.subarray(-16), d2 = n2(r3, a2, l2);
      if (s2.push(d2), !function(t4, e4) {
        if (t4 = c(t4), e4 = c(e4), t4.length !== e4.length)
          return false;
        let r4 = 0;
        for (let n3 = 0; n3 < t4.length; n3++)
          r4 |= t4[n3] ^ e4[n3];
        return 0 === r4;
      }(d2, u2))
        throw f(...s2), Error("aes-gcm: invalid tag");
      let h2 = B(e3, false, o2, l2);
      return f(...s2), h2;
    } };
  });
  new Uint8Array(8).fill(166);
}, Lo(t, e, r) {
  let n;
  r.d(e, { a: () => s });
  var i = r("ww");
  class o {
    constructor(t2, e2) {
      __publicField(this, "oHash");
      __publicField(this, "iHash");
      __publicField(this, "blockLen");
      __publicField(this, "outputLen");
      __publicField(this, "canXOF", false);
      __publicField(this, "finished", false);
      __publicField(this, "destroyed", false);
      if ((0, i.sd)(t2), (0, i.DO)(e2, void 0, "key"), this.iHash = t2.create(), "function" != typeof this.iHash.update)
        throw Error("expected Hash instance");
      this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
      let r2 = this.blockLen, n2 = new Uint8Array(r2);
      n2.set(e2.length > r2 ? t2.create().update(e2).digest() : e2);
      for (let t3 = 0; t3 < n2.length; t3++)
        n2[t3] ^= 54;
      this.iHash.update(n2), this.oHash = t2.create();
      for (let t3 = 0; t3 < n2.length; t3++)
        n2[t3] ^= 106;
      this.oHash.update(n2), (0, i.uH)(n2);
    }
    update(t2) {
      return (0, i.CC)(this), this.iHash.update(t2), this;
    }
    digestInto(t2) {
      (0, i.CC)(this), (0, i.Ht)(t2, this), this.finished = true;
      let e2 = t2.subarray(0, this.outputLen);
      this.iHash.digestInto(e2), this.oHash.update(e2), this.oHash.digestInto(e2), this.destroy();
    }
    digest() {
      let t2 = new Uint8Array(this.oHash.outputLen);
      return this.digestInto(t2), t2;
    }
    _cloneInto(t2) {
      t2 || (t2 = Object.create(Object.getPrototypeOf(this), {}));
      let { oHash: e2, iHash: r2, finished: n2, destroyed: i2, blockLen: o2, outputLen: a2, canXOF: s2 } = this;
      return t2.finished = n2, t2.destroyed = i2, t2.blockLen = o2, t2.outputLen = a2, t2.canXOF = s2, t2.oHash = e2._cloneInto(t2.oHash), t2.iHash = r2._cloneInto(t2.iHash), t2;
    }
    clone() {
      return this._cloneInto();
    }
    destroy() {
      this.destroyed = true, this.oHash.destroy(), this.iHash.destroy();
    }
  }
  let a = ((n = (t2, e2, r2) => new o(t2, e2).update(r2).digest()).create = (t2, e2) => new o(t2, e2), n);
  async function s(t2, e2, r2, n2) {
    let { c: o2, dkLen: s2, asyncTick: l, DK: u, outputLen: c, eng: d } = function(t3, e3, r3, n3) {
      (0, i.sd)(t3);
      let { c: o3, dkLen: s3, asyncTick: l2 } = (0, i.tY)({ dkLen: 32, asyncTick: 10 }, n3);
      if ((0, i.Fe)(o3, "c"), (0, i.Fe)(s3, "dkLen"), (0, i.Fe)(l2, "asyncTick"), o3 < 1)
        throw Error('"c" (iterations) must be >= 1');
      if (s3 < 1)
        throw Error('"dkLen" must be >= 1');
      if (s3 > 4294967295 * t3.outputLen)
        throw Error("derived key too long");
      let u2 = (0, i.K_)(e3, "password");
      try {
        let e4 = (0, i.K_)(r3, "salt");
        try {
          var c2, d2, h2, f;
          let r4, n4, p, g, m, v, y = new Uint8Array(s3), { iHash: b, oHash: x, outputLen: w } = a.create(t3, u2), k = new Uint8Array(w), C = (c2 = b, d2 = x, h2 = e4, f = k, r4 = new Uint8Array(4), n4 = (0, i.O8)(r4), p = c2._cloneInto().update(h2), g = d2._cloneInto(), m = c2._cloneInto, v = d2._cloneInto, { u1: (t4, e5) => {
            n4.setInt32(0, t4, false), p._cloneInto(g).update(r4).digestInto(f), d2._cloneInto(g).update(f).digestInto(f), e5.set(f.subarray(0, e5.length));
          }, rounds: (t4, e5) => {
            for (let r5 = 1; r5 < t4; r5++) {
              m.call(c2, g).update(f).digestInto(f), v.call(d2, g).update(f).digestInto(f);
              for (let t5 = 0; t5 < e5.length; t5++)
                e5[t5] ^= f[t5];
            }
          }, output: (t4) => (c2.destroy(), d2.destroy(), p.destroy(), g.destroy(), (0, i.uH)(f), t4) });
          return { c: o3, dkLen: s3, asyncTick: l2, DK: y, outputLen: w, eng: C };
        } finally {
          "string" == typeof r3 && (0, i.uH)(e4);
        }
      } finally {
        "string" == typeof e3 && (0, i.uH)(u2);
      }
    }(t2, e2, r2, n2), h = () => {
      d.output(u), (0, i.uH)(u);
    };
    for (let t3 = 1, e3 = 0; e3 < s2; t3++, e3 += c) {
      let r3 = u.subarray(e3, e3 + c);
      d.u1(t3, r3), await (0, i.$h)(o2 - 1, l, () => {
        d.rounds(2, r3);
      }, h);
    }
    return d.output(u);
  }
}, tz(t, e, r) {
  r.d(e, { sc: () => h });
  let n = BigInt(4294967295), i = BigInt(32);
  var o = r("ww");
  class a {
    constructor(t2, e2, r2, n2) {
      __publicField(this, "blockLen");
      __publicField(this, "outputLen");
      __publicField(this, "canXOF", false);
      __publicField(this, "padOffset");
      __publicField(this, "isLE");
      __publicField(this, "buffer");
      __publicField(this, "view");
      __publicField(this, "finished", false);
      __publicField(this, "length", 0);
      __publicField(this, "pos", 0);
      __publicField(this, "destroyed", false);
      this.blockLen = t2, this.outputLen = e2, this.padOffset = r2, this.isLE = n2, this.buffer = new Uint8Array(t2), this.view = (0, o.O8)(this.buffer);
    }
    update(t2) {
      (0, o.CC)(this), (0, o.DO)(t2);
      let { view: e2, buffer: r2, blockLen: n2 } = this, i2 = t2.length, a2 = false;
      for (let s2 = 0; s2 < i2; ) {
        let l2 = Math.min(n2 - this.pos, i2 - s2);
        if (l2 === n2) {
          let e3 = (0, o.O8)(t2);
          for (; n2 <= i2 - s2; s2 += n2)
            this.process(e3, s2);
          a2 = true;
          continue;
        }
        r2.set(0 === s2 && l2 === i2 ? t2 : t2.subarray(s2, s2 + l2), this.pos), this.pos += l2, s2 += l2, this.pos === n2 && (this.process(e2, 0), this.pos = 0, a2 = true);
      }
      return this.length += t2.length, a2 && this.roundClean(), this;
    }
    digestInto(t2) {
      var e2, r2, n2, i2;
      let a2, s2;
      (0, o.CC)(this), (0, o.Ht)(t2, this), this.finished = true;
      let { buffer: l2, view: u2, blockLen: c2, isLE: d2 } = this, { pos: h2 } = this;
      l2[h2++] = 128, l2.fill(0, h2), this.padOffset > c2 - h2 && (this.process(u2, 0), l2.fill(0)), e2 = u2, r2 = c2 - 8, n2 = 8 * this.length, i2 = d2, a2 = n2 / 4294967296 | 0, s2 = n2 >>> 0, e2.setUint32(r2, i2 ? s2 : a2, i2), e2.setUint32(r2 + 4, i2 ? a2 : s2, i2), this.process(u2, 0), this.roundClean();
      let f = t2 === l2 ? u2 : (0, o.O8)(t2), p = this.outputLen, g = p / 4, m = this.get();
      if (p % 4 || g > m.length)
        throw Error("invalid outputLen");
      for (let t3 = 0; t3 < g; t3++)
        f.setUint32(4 * t3, m[t3], d2);
    }
    digest() {
      let { buffer: t2, outputLen: e2 } = this;
      this.digestInto(t2);
      let r2 = t2.slice(0, e2);
      return this.destroy(), r2;
    }
    _cloneIntoMeta(t2) {
      let { buffer: e2, length: r2, finished: n2, destroyed: i2, pos: o2 } = this;
      return t2.destroyed = i2, t2.finished = n2, t2.length = r2, t2.pos = o2, o2 && t2.buffer.set(e2), t2;
    }
    clone() {
      return this._cloneInto();
    }
  }
  let s = Uint32Array.from([1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225]), l = Uint32Array.from([1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298]), u = new Uint32Array(64);
  class c extends a {
    constructor(t2, e2) {
      super(64, t2, 8, false);
      __publicField(this, "A", 0);
      __publicField(this, "B", 0);
      __publicField(this, "C", 0);
      __publicField(this, "D", 0);
      __publicField(this, "E", 0);
      __publicField(this, "F", 0);
      __publicField(this, "G", 0);
      __publicField(this, "H", 0);
      this.A = 0 | e2[0], this.B = 0 | e2[1], this.C = 0 | e2[2], this.D = 0 | e2[3], this.E = 0 | e2[4], this.F = 0 | e2[5], this.G = 0 | e2[6], this.H = 0 | e2[7];
    }
    get() {
      let { A: t2, B: e2, C: r2, D: n2, E: i2, F: o2, G: a2, H: s2 } = this;
      return [t2, e2, r2, n2, i2, o2, a2, s2];
    }
    set(t2, e2, r2, n2, i2, o2, a2, s2) {
      this.A = 0 | t2, this.B = 0 | e2, this.C = 0 | r2, this.D = 0 | n2, this.E = 0 | i2, this.F = 0 | o2, this.G = 0 | a2, this.H = 0 | s2;
    }
    _cloneInto(t2) {
      return (t2 || (t2 = new this.constructor())).set(...this.get()), this._cloneIntoMeta(t2);
    }
    process(t2, e2) {
      for (let r3 = 0; r3 < 16; r3++, e2 += 4)
        u[r3] = t2.getUint32(e2, false);
      for (let t3 = 16; t3 < 64; t3++) {
        let e3 = u[t3 - 15], r3 = u[t3 - 2], n3 = (0, o.Ow)(e3, 7) ^ (0, o.Ow)(e3, 18) ^ e3 >>> 3, i3 = (0, o.Ow)(r3, 17) ^ (0, o.Ow)(r3, 19) ^ r3 >>> 10;
        u[t3] = i3 + u[t3 - 7] + n3 + u[t3 - 16] | 0;
      }
      let { A: r2, B: n2, C: i2, D: a2, E: s2, F: c2, G: d2, H: h2 } = this;
      for (let t3 = 0; t3 < 64; t3++) {
        var f, p, g, m;
        let e3 = h2 + ((0, o.Ow)(s2, 6) ^ (0, o.Ow)(s2, 11) ^ (0, o.Ow)(s2, 25)) + ((f = s2) & c2 ^ ~f & d2) + l[t3] + u[t3] | 0, v = ((0, o.Ow)(r2, 2) ^ (0, o.Ow)(r2, 13) ^ (0, o.Ow)(r2, 22)) + ((p = r2) & (g = n2) ^ p & (m = i2) ^ g & m) | 0;
        h2 = d2, d2 = c2, c2 = s2, s2 = a2 + e3 | 0, a2 = i2, i2 = n2, n2 = r2, r2 = e3 + v | 0;
      }
      r2 = r2 + this.A | 0, n2 = n2 + this.B | 0, i2 = i2 + this.C | 0, a2 = a2 + this.D | 0, s2 = s2 + this.E | 0, c2 = c2 + this.F | 0, d2 = d2 + this.G | 0, h2 = h2 + this.H | 0, this.set(r2, n2, i2, a2, s2, c2, d2, h2);
    }
    roundClean() {
      (0, o.uH)(u);
    }
    destroy() {
      this.destroyed = true, this.set(0, 0, 0, 0, 0, 0, 0, 0), (0, o.uH)(this.buffer);
    }
  }
  class d extends c {
    constructor() {
      super(32, s);
    }
  }
  !function(t2) {
    let e2 = arguments.length > 1 && void 0 !== arguments[1] && arguments[1], r2 = t2.length, o2 = new Uint32Array(r2), a2 = new Uint32Array(r2);
    for (let s2 = 0; s2 < r2; s2++) {
      let { h: r3, l: l2 } = function(t3) {
        let e3 = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return e3 ? { h: Number(t3 & n), l: Number(t3 >> i & n) } : { h: 0 | Number(t3 >> i & n), l: 0 | Number(t3 & n) };
      }(t2[s2], e2);
      [o2[s2], a2[s2]] = [r3, l2];
    }
  }(["0x428a2f98d728ae22", "0x7137449123ef65cd", "0xb5c0fbcfec4d3b2f", "0xe9b5dba58189dbbc", "0x3956c25bf348b538", "0x59f111f1b605d019", "0x923f82a4af194f9b", "0xab1c5ed5da6d8118", "0xd807aa98a3030242", "0x12835b0145706fbe", "0x243185be4ee4b28c", "0x550c7dc3d5ffb4e2", "0x72be5d74f27b896f", "0x80deb1fe3b1696b1", "0x9bdc06a725c71235", "0xc19bf174cf692694", "0xe49b69c19ef14ad2", "0xefbe4786384f25e3", "0x0fc19dc68b8cd5b5", "0x240ca1cc77ac9c65", "0x2de92c6f592b0275", "0x4a7484aa6ea6e483", "0x5cb0a9dcbd41fbd4", "0x76f988da831153b5", "0x983e5152ee66dfab", "0xa831c66d2db43210", "0xb00327c898fb213f", "0xbf597fc7beef0ee4", "0xc6e00bf33da88fc2", "0xd5a79147930aa725", "0x06ca6351e003826f", "0x142929670a0e6e70", "0x27b70a8546d22ffc", "0x2e1b21385c26c926", "0x4d2c6dfc5ac42aed", "0x53380d139d95b3df", "0x650a73548baf63de", "0x766a0abb3c77b2a8", "0x81c2c92e47edaee6", "0x92722c851482353b", "0xa2bfe8a14cf10364", "0xa81a664bbc423001", "0xc24b8b70d0f89791", "0xc76c51a30654be30", "0xd192e819d6ef5218", "0xd69906245565a910", "0xf40e35855771202a", "0x106aa07032bbd1b8", "0x19a4c116b8d2d0c8", "0x1e376c085141ab53", "0x2748774cdf8eeb99", "0x34b0bcb5e19b48a8", "0x391c0cb3c5c95a63", "0x4ed8aa4ae3418acb", "0x5b9cca4f7763e373", "0x682e6ff3d6b2b8a3", "0x748f82ee5defb2fc", "0x78a5636f43172f60", "0x84c87814a1f0ab72", "0x8cc702081a6439ec", "0x90befffa23631e28", "0xa4506cebde82bde9", "0xbef9a3f7b2c67915", "0xc67178f2e372532b", "0xca273eceea26619c", "0xd186b8c721c0c207", "0xeada7dd6cde0eb1e", "0xf57d4f7fee6ed178", "0x06f067aa72176fba", "0x0a637dc5a2c898a6", "0x113f9804bef90dae", "0x1b710b35131c471b", "0x28db77f523047d84", "0x32caab7b40c72493", "0x3c9ebe0a15c9bebc", "0x431d67c49c100d4c", "0x4cc5d4becb3e42b6", "0x597f299cfc657e2a", "0x5fcb6fab3ad6faec", "0x6c44198c4a475817"].map((t2) => BigInt(t2)));
  let h = (0, o.qj)(() => new d(), (0, o.nx)(1));
}, ww(t, e, r) {
  function n(t2) {
    return t2 instanceof Uint8Array || ArrayBuffer.isView(t2) && "Uint8Array" === t2.constructor.name && "BYTES_PER_ELEMENT" in t2 && 1 === t2.BYTES_PER_ELEMENT;
  }
  let i = (t2) => t2 ? `"${t2}" ` : "";
  function o(t2) {
    let e2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
    if ("number" != typeof t2)
      throw TypeError(i(e2) + "expected number, got " + typeof t2);
    if (!Number.isSafeInteger(t2) || t2 < 0)
      throw RangeError(i(e2) + "expected integer >= 0, got " + t2);
    return t2;
  }
  function a(t2, e2) {
    let r2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
    if (n(t2) && (void 0 === e2 || t2.length === e2))
      return t2;
    void 0 !== e2 && o(e2, "length");
    let a2 = n(t2), s2 = void 0 !== e2 ? ` of length ${e2}` : "", l2 = a2 ? `length=${t2.length}` : `type=${typeof t2}`, u2 = i(r2) + "expected Uint8Array" + s2 + ", got " + l2;
    if (!a2)
      throw TypeError(u2);
    throw RangeError(u2);
  }
  function s(t2) {
    if ("function" != typeof t2 || "function" != typeof t2.create)
      throw TypeError("expected hash wrapped by utils.createHasher");
    if (o(t2.outputLen), o(t2.blockLen), t2.outputLen < 1 || t2.blockLen < 1)
      throw Error("hash blockLen / outputLen must be >= 1");
  }
  let l = (t2, e2) => {
    if (null === t2 || "object" != typeof t2 || Array.isArray(t2))
      throw TypeError(("object" === e2 ? "" : `"${e2}" `) + "expected object, got type=" + typeof t2);
    let r2 = Object.getPrototypeOf(t2);
    if (r2 !== Object.prototype && null !== r2)
      throw TypeError(`"${e2}" expected plain object`);
    if (Object.hasOwn(t2, "__proto__"))
      throw TypeError(`"${e2}.__proto__" is not allowed`);
  };
  function u(t2) {
    let e2 = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
    if (t2.destroyed)
      throw Error("hash was destroyed");
    if (e2 && t2.finished)
      throw Error("digest() was already called");
  }
  function c(t2, e2) {
    a(t2, void 0, "output");
    let r2 = e2.outputLen;
    if (!(t2.length >= r2))
      throw RangeError('"output" expected length >= ' + r2);
  }
  function d() {
    for (var t2 = arguments.length, e2 = Array(t2), r2 = 0; r2 < t2; r2++)
      e2[r2] = arguments[r2];
    for (let t3 = 0; t3 < e2.length; t3++)
      e2[t3].fill(0);
  }
  function h(t2) {
    return new DataView(t2.buffer, t2.byteOffset, t2.byteLength);
  }
  function f(t2, e2) {
    return t2 << 32 - e2 | t2 >>> e2;
  }
  async function p(t2, e2, r2, n2) {
    if (o(t2, "iters"), o(e2, "tick"), "function" != typeof r2)
      throw TypeError("callback must be a function");
    let i2 = Date.now();
    for (let o2 = 0; o2 < t2; o2++) {
      r2(o2);
      let t3 = Date.now() - i2;
      t3 >= 0 && t3 < e2 || (await function(t4) {
        var _a;
        let e3 = globalThis;
        if ("function" == typeof ((_a = e3.scheduler) == null ? void 0 : _a.yield)) {
          let r3 = e3.scheduler.yield();
          return t4 && r3.catch(t4), r3;
        }
        return new Promise((t5) => e3.setTimeout(t5, 0));
      }(n2), i2 = Date.now());
    }
  }
  function g(t2) {
    let e2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
    if ("string" == typeof t2) {
      if ("string" != typeof t2)
        throw TypeError("string expected");
      let e3 = new TextEncoder().encode(t2);
      try {
        return new Uint8Array(e3);
      } finally {
        d(e3);
      }
    }
    return a(t2, void 0, e2);
  }
  function m(t2, e2) {
    let r2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "opts";
    return l(t2, "defaults"), void 0 !== e2 && l(e2, r2), Object.assign(/* @__PURE__ */ Object.create(null), t2, e2);
  }
  function v(t2) {
    let e2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
    if ("function" != typeof t2)
      throw TypeError('"hashCons" expected function, got type=' + typeof t2);
    e2 = m({}, e2, "info");
    let r2 = (e3, r3) => t2(r3).update(e3).digest(), n2 = t2(void 0);
    return r2.outputLen = n2.outputLen, r2.blockLen = n2.blockLen, r2.canXOF = n2.canXOF, r2.create = (e3) => t2(e3), Object.assign(r2, e2), Object.freeze(r2);
  }
  r.d(e, { $h: () => p, CC: () => u, DO: () => a, Fe: () => o, Ht: () => c, K_: () => g, O8: () => h, Ow: () => f, qj: () => v, sd: () => s, tY: () => m, uH: () => d }, { nx: (t2) => ({ oid: Uint8Array.from([6, 9, 96, 134, 72, 1, 101, 3, 4, 2, t2]) }) });
}, cV(t, e, r) {
  function n(t2, e2) {
    let [r2, n2] = e2;
    return Math.min(n2, Math.max(r2, t2));
  }
  (0, Object.defineProperty)(n, "name", { value: "clamp", configurable: true }), r.d(e, { q: () => n });
}, oH(t, e, r) {
  var n = Object.defineProperty, i = (t2, e2) => n(t2, "name", { value: e2, configurable: true }), o = !!("u" > typeof window && window.document && window.document.createElement);
  function a(t2, e2) {
    let { checkForDefaultPrevented: r2 = true } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    return i(function(n2) {
      if (t2 == null ? void 0 : t2(n2), false === r2 || !n2 || !n2.defaultPrevented)
        return e2 == null ? void 0 : e2(n2);
    }, "handleEvent");
  }
  function s(t2) {
    var _a;
    if (!o)
      throw Error("Cannot access document outside of the DOM");
    return (_a = t2 == null ? void 0 : t2.ownerDocument) != null ? _a : document;
  }
  function l(t2) {
    return "IFRAME" === t2.tagName;
  }
  i(a, "composeEventHandlers"), i(function(t2) {
    var _a, _b;
    if (!o)
      throw Error("Cannot access window outside of the DOM");
    return (_b = (_a = t2 == null ? void 0 : t2.ownerDocument) == null ? void 0 : _a.defaultView) != null ? _b : window;
  }, "getOwnerWindow"), i(s, "getOwnerDocument"), i(function t2(e2) {
    let r2 = arguments.length > 1 && void 0 !== arguments[1] && arguments[1], { activeElement: n2 } = s(e2);
    if (!(n2 == null ? void 0 : n2.nodeName))
      return null;
    if (l(n2) && n2.contentDocument)
      return t2(n2.contentDocument.body, r2);
    if (r2) {
      let t3 = n2.getAttribute("aria-activedescendant");
      if (t3) {
        let e3 = s(n2).getElementById(t3);
        if (e3)
          return e3;
      }
    }
    return n2;
  }, "getActiveElement"), i(l, "isFrame"), r.d(e, { mK: () => a });
}, zy(t, e, r) {
  r.d(e, { D: () => false });
}, tP(t, e, r) {
  r.d(e, { UC: () => tn, Y9: () => tt, q7: () => J, bL: () => z, l9: () => tr });
  var n = r("D"), i = r("Cu"), o = r("x4"), a = r("jD"), s = r("oH"), l = r("it"), u = r("Ew"), c = r("sP"), d = r("KQ"), h = r("zs"), f = r("J"), p = Object.defineProperty, g = (t2, e2) => p(t2, "name", { value: e2, configurable: true }), m = "Collapsible", [v, y] = (0, i.A)(m), [b, x] = v(m), w = n.forwardRef(g(function(t2, e2) {
    let { __scopeCollapsible: r2, open: i2, defaultOpen: o2, disabled: a2, onOpenChange: s2, ...c2 } = t2, [d2, p2] = (0, l.i)({ prop: i2, defaultProp: o2 != null ? o2 : false, onChange: s2, caller: m });
    return (0, f.jsx)(b, { scope: r2, disabled: a2, contentId: (0, h.B)(), open: d2, onOpenToggle: n.useCallback(() => p2((t3) => !t3), [p2]), children: (0, f.jsx)(u.sG.div, { "data-state": M(d2), "data-disabled": a2 ? "" : void 0, ...c2, ref: e2 }) });
  }, "Collapsible")), k = n.forwardRef(g(function(t2, e2) {
    let { __scopeCollapsible: r2, ...n2 } = t2, i2 = x("CollapsibleTrigger", r2);
    return (0, f.jsx)(u.sG.button, { type: "button", "aria-controls": i2.open ? i2.contentId : void 0, "aria-expanded": i2.open || false, "data-state": M(i2.open), "data-disabled": i2.disabled ? "" : void 0, disabled: i2.disabled, ...n2, ref: e2, onClick: (0, s.mK)(t2.onClick, i2.onOpenToggle) });
  }, "CollapsibleTrigger")), C = "CollapsibleContent", S = n.forwardRef(g(function(t2, e2) {
    let { forceMount: r2, ...n2 } = t2, i2 = x(C, t2.__scopeCollapsible);
    return (0, f.jsx)(d.C, { present: r2 || i2.open, children: (t3) => {
      let { present: r3 } = t3;
      return (0, f.jsx)(E, { ...n2, ref: e2, present: r3 });
    } });
  }, "CollapsibleContent")), E = n.forwardRef(g(function(t2, e2) {
    let { __scopeCollapsible: r2, present: i2, children: o2, ...s2 } = t2, l2 = x(C, r2), [d2, h2] = n.useState(i2), p2 = n.useRef(null), g2 = (0, a.s)(e2, p2), m2 = n.useRef(0), v2 = m2.current, y2 = n.useRef(0), b2 = y2.current, w2 = l2.open || d2, k2 = n.useRef(w2), S2 = n.useRef(void 0);
    return n.useEffect(() => {
      let t3 = requestAnimationFrame(() => k2.current = false);
      return () => cancelAnimationFrame(t3);
    }, []), (0, c.N)(() => {
      let t3 = p2.current;
      if (t3) {
        S2.current = S2.current || { transitionDuration: t3.style.transitionDuration, animationName: t3.style.animationName }, t3.style.transitionDuration = "0s", t3.style.animationName = "none";
        let e3 = t3.getBoundingClientRect();
        m2.current = e3.height, y2.current = e3.width, k2.current || (t3.style.transitionDuration = S2.current.transitionDuration, t3.style.animationName = S2.current.animationName), h2(i2);
      }
    }, [l2.open, i2]), (0, f.jsx)(u.sG.div, { "data-state": M(l2.open), "data-disabled": l2.disabled ? "" : void 0, id: l2.contentId, hidden: !w2, ...s2, ref: g2, style: { "--radix-collapsible-content-height": v2 ? `${v2}px` : void 0, "--radix-collapsible-content-width": b2 ? `${b2}px` : void 0, ...t2.style }, children: w2 && o2 });
  }, "CollapsibleContentImpl"));
  function M(t2) {
    return t2 ? "open" : "closed";
  }
  g(M, "getState");
  var P = r("e6"), R = Object.defineProperty, L = (t2, e2) => R(t2, "name", { value: e2, configurable: true }), T = "vertical", A = "horizontal", j = "Accordion", D = ["Home", "End", "ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"], [O, { useGetCollection: I, createCollectionScope: _ }] = (0, o.C)(j), [F, B] = (0, i.A)(j, [_, y]), V = y(), z = n.forwardRef(L(function(t2, e2) {
    let { type: r2, ...n2 } = t2;
    return (0, f.jsx)(O.Provider, { scope: t2.__scopeAccordion, children: "multiple" === r2 ? (0, f.jsx)($, { ...n2, ref: e2 }) : (0, f.jsx)(K, { ...n2, ref: e2 }) });
  }, "Accordion")), [H, N] = F(j), [U, W] = F(j, { collapsible: false }), K = n.forwardRef(L(function(t2, e2) {
    let { value: r2, defaultValue: i2, onValueChange: o2 = L(() => {
    }, "onValueChange"), collapsible: a2 = false, ...s2 } = t2, [u2, c2] = (0, l.i)({ prop: r2, defaultProp: i2 != null ? i2 : "", onChange: o2, caller: j });
    return (0, f.jsx)(H, { scope: t2.__scopeAccordion, value: n.useMemo(() => u2 ? [u2] : [], [u2]), onItemOpen: c2, onItemClose: n.useCallback(() => a2 && c2(""), [a2, c2]), children: (0, f.jsx)(U, { scope: t2.__scopeAccordion, collapsible: a2, children: (0, f.jsx)(Q, { ...s2, ref: e2 }) }) });
  }, "AccordionImplSingle")), $ = n.forwardRef(L(function(t2, e2) {
    let { value: r2, defaultValue: i2, onValueChange: o2 = L(() => {
    }, "onValueChange"), ...a2 } = t2, [s2, u2] = (0, l.i)({ prop: r2, defaultProp: i2 != null ? i2 : [], onChange: o2, caller: j }), c2 = n.useCallback((t3) => u2(function() {
      let e3 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      return [...e3, t3];
    }), [u2]), d2 = n.useCallback((t3) => u2(function() {
      let e3 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      return e3.filter((e4) => e4 !== t3);
    }), [u2]);
    return (0, f.jsx)(H, { scope: t2.__scopeAccordion, value: s2, onItemOpen: c2, onItemClose: d2, children: (0, f.jsx)(U, { scope: t2.__scopeAccordion, collapsible: true, children: (0, f.jsx)(Q, { ...a2, ref: e2 }) }) });
  }, "AccordionImplMultiple")), [G, q] = F(j), Q = n.forwardRef(L(function(t2, e2) {
    let { __scopeAccordion: r2, disabled: i2, dir: o2, orientation: l2 = T, ...c2 } = t2, d2 = n.useRef(null), h2 = (0, a.s)(d2, e2), p2 = I(r2), g2 = "ltr" === (0, P.jH)(o2), m2 = (0, s.mK)(t2.onKeyDown, (t3) => {
      var _a;
      if (!D.includes(t3.key))
        return;
      let e3 = p2(), r3 = t3.target, n2 = e3.filter((t4) => {
        let [, e4] = t4;
        return !e4.element.disabled;
      }), i3 = n2.findIndex((t4) => {
        let [, e4] = t4;
        return e4.element === r3;
      }), o3 = n2.size;
      if (-1 === i3)
        return;
      t3.preventDefault();
      let a2 = i3, s2 = o3 - 1, u2 = L(() => {
        (a2 = i3 + 1) > s2 && (a2 = 0);
      }, "moveNext"), c3 = L(() => {
        (a2 = i3 - 1) < 0 && (a2 = s2);
      }, "movePrev");
      switch (t3.key) {
        case "Home":
          a2 = 0;
          break;
        case "End":
          a2 = s2;
          break;
        case "ArrowRight":
          l2 === A && (g2 ? u2() : c3());
          break;
        case "ArrowDown":
          l2 === T && u2();
          break;
        case "ArrowLeft":
          l2 === A && (g2 ? c3() : u2());
          break;
        case "ArrowUp":
          l2 === T && c3();
      }
      let d3 = a2 % o3;
      (_a = n2.at(d3)) == null ? void 0 : _a.element.focus();
    });
    return (0, f.jsx)(G, { scope: r2, disabled: i2, direction: o2, orientation: l2, children: (0, f.jsx)(O.Slot, { scope: r2, children: (0, f.jsx)(u.sG.div, { ...c2, "data-orientation": l2, ref: h2, onKeyDown: i2 ? void 0 : m2 }) }) });
  }, "AccordionImpl")), Z = "AccordionItem", [X, Y] = F(Z), J = n.forwardRef(L(function(t2, e2) {
    let { __scopeAccordion: r2, value: n2, ...i2 } = t2, o2 = q(Z, r2), a2 = N(Z, r2), s2 = V(r2), l2 = (0, h.B)(), u2 = n2 && a2.value.includes(n2) || false, c2 = o2.disabled || t2.disabled;
    return (0, f.jsx)(X, { scope: r2, open: u2, disabled: c2, triggerId: l2, children: (0, f.jsx)(w, { "data-orientation": o2.orientation, "data-state": ti(u2), ...s2, ...i2, ref: e2, disabled: c2, open: u2, onOpenChange: (t3) => {
      t3 ? a2.onItemOpen(n2) : a2.onItemClose(n2);
    } }) });
  }, "AccordionItem")), tt = n.forwardRef(L(function(t2, e2) {
    let { __scopeAccordion: r2, ...n2 } = t2, i2 = q(j, r2), o2 = Y("AccordionHeader", r2);
    return (0, f.jsx)(u.sG.h3, { "data-orientation": i2.orientation, "data-state": ti(o2.open), "data-disabled": o2.disabled ? "" : void 0, ...n2, ref: e2 });
  }, "AccordionHeader")), te = "AccordionTrigger", tr = n.forwardRef(L(function(t2, e2) {
    let { __scopeAccordion: r2, ...n2 } = t2, i2 = q(j, r2), o2 = Y(te, r2), a2 = W(te, r2), s2 = V(r2);
    return (0, f.jsx)(O.ItemSlot, { scope: r2, children: (0, f.jsx)(k, { "aria-disabled": o2.open && !a2.collapsible || void 0, "data-orientation": i2.orientation, id: o2.triggerId, ...s2, ...n2, ref: e2 }) });
  }, "AccordionTrigger")), tn = n.forwardRef(L(function(t2, e2) {
    let { __scopeAccordion: r2, ...n2 } = t2, i2 = q(j, r2), o2 = Y("AccordionContent", r2), a2 = V(r2);
    return (0, f.jsx)(S, { role: "region", "aria-labelledby": o2.triggerId, "data-orientation": i2.orientation, ...a2, ...n2, ref: e2, style: { "--radix-accordion-content-height": "var(--radix-collapsible-content-height)", "--radix-accordion-content-width": "var(--radix-collapsible-content-width)", ...t2.style } });
  }, "AccordionContent"));
  function ti(t2) {
    return t2 ? "open" : "closed";
  }
  L(ti, "getState");
}, e8(t, e, r) {
  var n = r("D"), i = r("jD"), o = r("Cu"), a = r("oH"), s = r("it"), l = r("LD"), u = r("KQ"), c = r("Ew"), d = r("J"), h = Object.defineProperty, f = (t2, e2) => h(t2, "name", { value: e2, configurable: true }), p = "Checkbox", [g, m] = (0, o.A)(p), [v, y] = g(p);
  function b(t2) {
    let { __scopeCheckbox: e2, checked: r2, children: i2, defaultChecked: o2, disabled: a2, form: l2, name: u2, onCheckedChange: c2, required: h2, value: f2 = "on", internal_do_not_use_render: g2 } = t2, [m2, y2] = (0, s.i)({ prop: r2, defaultProp: o2 != null ? o2 : false, onChange: c2, caller: p }), [b2, x2] = n.useState(null), [w2, k2] = n.useState(null), [C2, M2] = n.useState(null), P = !b2 || !!l2 || !!b2.closest("form"), R = { checked: m2, disabled: a2, setChecked: y2, control: b2, setControl: x2, name: u2, form: l2, value: f2, userClick: C2, onUserClick: M2, required: h2, defaultChecked: !E(o2) && o2, isFormControl: P, bubbleInput: w2, setBubbleInput: k2 };
    return (0, d.jsx)(v, { scope: e2, ...R, children: S(g2) ? g2(R) : i2 });
  }
  f(b, "CheckboxProvider");
  var x = n.forwardRef(f(function(t2, e2) {
    let { __scopeCheckbox: r2, onKeyDown: o2, onClick: s2, ...l2 } = t2, { control: u2, value: h2, disabled: p2, checked: g2, required: m2, setControl: v2, setChecked: b2, onUserClick: x2, isFormControl: w2, bubbleInput: k2 } = y("CheckboxTrigger", r2), C2 = (0, i.s)(e2, v2), S2 = n.useRef(g2);
    return n.useEffect(() => {
      let t3 = u2 == null ? void 0 : u2.form;
      if (t3) {
        let e3 = f(() => b2(S2.current), "reset");
        return t3.addEventListener("reset", e3), () => t3.removeEventListener("reset", e3);
      }
    }, [u2, b2]), (0, d.jsx)(c.sG.button, { type: "button", role: "checkbox", "aria-checked": E(g2) ? "mixed" : g2, "aria-required": m2, "data-state": M(g2), "data-disabled": p2 ? "" : void 0, disabled: p2, value: h2, ...l2, ref: C2, onKeyDown: (0, a.mK)(o2, (t3) => {
      "Enter" === t3.key && t3.preventDefault();
    }), onClick: (0, a.mK)(s2, (t3) => {
      let e3 = t3.isPropagationStopped();
      x2({ requestedChecked: !!E(g2) || !g2, hasConsumerStoppedPropagation: e3 }), b2((t4) => !!E(t4) || !t4), k2 && w2 && !e3 && t3.stopPropagation();
    }) });
  }, "CheckboxTrigger")), w = n.forwardRef(f(function(t2, e2) {
    let { __scopeCheckbox: r2, name: n2, checked: i2, defaultChecked: o2, required: a2, disabled: s2, value: l2, onCheckedChange: u2, form: c2, ...h2 } = t2;
    return (0, d.jsx)(b, { __scopeCheckbox: r2, checked: i2, defaultChecked: o2, disabled: s2, required: a2, onCheckedChange: u2, name: n2, form: c2, value: l2, internal_do_not_use_render: (t3) => {
      let { isFormControl: n3 } = t3;
      return (0, d.jsxs)(d.Fragment, { children: [(0, d.jsx)(x, { ...h2, ref: e2, __scopeCheckbox: r2 }), n3 && (0, d.jsx)(C, { __scopeCheckbox: r2 })] });
    } });
  }, "Checkbox")), k = n.forwardRef(f(function(t2, e2) {
    let { __scopeCheckbox: r2, forceMount: n2, ...i2 } = t2, o2 = y("CheckboxIndicator", r2);
    return (0, d.jsx)(u.C, { present: n2 || E(o2.checked) || true === o2.checked, children: (0, d.jsx)(c.sG.span, { "data-state": M(o2.checked), "data-disabled": o2.disabled ? "" : void 0, ...i2, ref: e2, style: { pointerEvents: "none", ...t2.style } }) });
  }, "CheckboxIndicator")), C = n.forwardRef(f(function(t2, e2) {
    let { __scopeCheckbox: r2, onClick: o2, ...s2 } = t2, { control: u2, userClick: h2, checked: f2, defaultChecked: p2, required: g2, disabled: m2, name: v2, value: b2, form: x2, bubbleInput: w2, setBubbleInput: k2 } = y("CheckboxBubbleInput", r2), C2 = (0, i.s)(e2, k2), S2 = (0, l.X)(u2), M2 = n.useRef(false), P = n.useRef(f2), R = n.useRef(h2), L = n.useRef(null);
    n.useEffect(() => {
      if (!w2)
        return;
      let t3 = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "checked").set;
      if (!t3)
        return;
      let e3 = P.current !== f2;
      P.current = f2;
      let r3 = null !== h2 && h2 !== R.current;
      if (R.current = h2, r3)
        L.current = e3 ? null : h2, e3 && (w2.indeterminate = E(f2), t3.call(w2, !E(f2) && f2)), w2.dispatchEvent(new Event("click", { bubbles: !h2.hasConsumerStoppedPropagation }));
      else if (e3) {
        let e4 = L.current;
        L.current = null;
        let r4 = (e4 == null ? void 0 : e4.requestedChecked) === f2;
        M2.current = true, w2.indeterminate = E(f2), t3.call(w2, !E(f2) && f2), w2.dispatchEvent(new Event("click", { bubbles: !(r4 && e4.hasConsumerStoppedPropagation) })), M2.current = false;
      }
    }, [w2, f2, h2]);
    let T = n.useRef(!E(f2) && f2);
    return (0, d.jsx)(c.sG.input, { type: "checkbox", "aria-hidden": true, defaultChecked: p2 != null ? p2 : T.current, required: g2, disabled: m2, name: v2, value: b2, form: x2, ...s2, tabIndex: -1, ref: C2, onClick: (0, a.mK)(o2, (t3) => {
      M2.current && t3.stopPropagation();
    }), style: { ...s2.style, ...S2, position: "absolute", pointerEvents: "none", opacity: 0, margin: 0, transform: "translateX(-100%)" } });
  }, "CheckboxBubbleInput"));
  function S(t2) {
    return "function" == typeof t2;
  }
  function E(t2) {
    return "indeterminate" === t2;
  }
  function M(t2) {
    return E(t2) ? "indeterminate" : t2 ? "checked" : "unchecked";
  }
  f(S, "isFunction"), f(E, "isIndeterminate"), f(M, "getState"), r.d(e, { P7: () => k, bL: () => w });
}, x4(t, e, r) {
  var _a, _t, _e;
  var n = r("D"), i = r("Cu"), o = r("jD"), a = r("kj"), s = r("J"), l = r("sP"), u = Object.defineProperty, c = (t2, e2) => u(t2, "name", { value: e2, configurable: true });
  function d(t2) {
    let e2 = t2 + "CollectionProvider", [r2, l2] = (0, i.A)(e2), [u2, d2] = r2(e2, { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }), h2 = c((t3) => {
      let { scope: e3, children: r3 } = t3, i2 = n.useRef(null), o2 = n.useRef(/* @__PURE__ */ new Map()).current;
      return (0, s.jsx)(u2, { scope: e3, itemMap: o2, collectionRef: i2, children: r3 });
    }, "CollectionProvider");
    h2.displayName = e2;
    let f2 = t2 + "CollectionSlot", p2 = (0, a.TL)(f2), g2 = n.forwardRef((t3, e3) => {
      let { scope: r3, children: n2 } = t3, i2 = d2(f2, r3), a2 = (0, o.s)(e3, i2.collectionRef);
      return (0, s.jsx)(p2, { ref: a2, children: n2 });
    });
    g2.displayName = f2;
    let m2 = t2 + "CollectionItemSlot", v2 = "data-radix-collection-item", y2 = (0, a.TL)(m2), b2 = n.forwardRef((t3, e3) => {
      let { scope: r3, children: i2, ...a2 } = t3, l3 = n.useRef(null), u3 = (0, o.s)(e3, l3), c2 = d2(m2, r3);
      return n.useEffect(() => (c2.itemMap.set(l3, { ref: l3, ...a2 }), () => void c2.itemMap.delete(l3))), (0, s.jsx)(y2, { ...{ [v2]: "" }, ref: u3, children: i2 });
    });
    function x2(e3) {
      let r3 = d2(t2 + "CollectionConsumer", e3);
      return n.useCallback(() => {
        let t3 = r3.collectionRef.current;
        if (!t3)
          return [];
        let e4 = Array.from(t3.querySelectorAll(`[${v2}]`));
        return Array.from(r3.itemMap.values()).sort((t4, r4) => e4.indexOf(t4.ref.current) - e4.indexOf(r4.ref.current));
      }, [r3.collectionRef, r3.itemMap]);
    }
    return b2.displayName = m2, c(x2, "useCollection"), [{ Provider: h2, Slot: g2, ItemSlot: b2 }, x2, l2];
  }
  c(d, "createCollection");
  var h = /* @__PURE__ */ new WeakMap(), f = (_a = class extends Map {
    constructor(t2) {
      super(t2);
      __privateAdd(this, _e, void 0);
      __privateSet(this, _e, [...super.keys()]), h.set(this, true);
    }
    set(t2, e2) {
      return h.get(this) && !this.has(t2) && __privateGet(this, _e).push(t2), super.set(t2, e2), this;
    }
    insert(t2, e2, r2) {
      let n2 = this.has(e2), i2 = n2 ? this.size : this.size + 1, o2 = m(t2), a2 = o2 >= 0 ? Math.min(o2, i2 - 1) : Math.max(i2 + o2, 0);
      if (n2 ? __privateGet(this, _e).indexOf(e2) === a2 : a2 === this.size)
        return this.set(e2, r2), this;
      let s2 = __privateGet(this, _e).filter((t3) => t3 !== e2);
      s2.splice(a2, 0, e2);
      let l2 = s2.map((t3) => [t3, t3 === e2 ? r2 : this.get(t3)]);
      for (let [t3, e3] of (this.clear(), l2))
        this.set(t3, e3);
      return this;
    }
    with(e2, r2, n2) {
      let i2 = new _a(this);
      return i2.insert(e2, r2, n2), i2;
    }
    before(t2) {
      let e2 = __privateGet(this, _e).indexOf(t2) - 1;
      if (!(e2 < 0))
        return this.entryAt(e2);
    }
    setBefore(t2, e2, r2) {
      let n2 = __privateGet(this, _e).indexOf(t2);
      if (-1 === n2)
        return this;
      let i2 = __privateGet(this, _e).indexOf(e2);
      return this.insert(-1 !== i2 && i2 < n2 ? n2 - 1 : n2, e2, r2);
    }
    after(t2) {
      let e2 = __privateGet(this, _e).indexOf(t2);
      if (-1 !== (e2 = -1 === e2 || e2 === this.size - 1 ? -1 : e2 + 1))
        return this.entryAt(e2);
    }
    setAfter(t2, e2, r2) {
      let n2 = __privateGet(this, _e).indexOf(t2);
      if (-1 === n2)
        return this;
      let i2 = __privateGet(this, _e).indexOf(e2);
      return this.insert(-1 !== i2 && i2 <= n2 ? n2 : n2 + 1, e2, r2);
    }
    first() {
      return this.entryAt(0);
    }
    last() {
      return this.entryAt(-1);
    }
    clear() {
      return __privateSet(this, _e, []), super.clear();
    }
    delete(t2) {
      let e2 = super.delete(t2);
      return e2 && __privateGet(this, _e).splice(__privateGet(this, _e).indexOf(t2), 1), e2;
    }
    deleteAt(t2) {
      let e2 = this.keyAt(t2);
      return void 0 !== e2 && this.delete(e2);
    }
    at(t2) {
      let e2 = p(__privateGet(this, _e), t2);
      if (void 0 !== e2)
        return this.get(e2);
    }
    entryAt(t2) {
      let e2 = p(__privateGet(this, _e), t2);
      if (void 0 !== e2)
        return [e2, this.get(e2)];
    }
    indexOf(t2) {
      return __privateGet(this, _e).indexOf(t2);
    }
    keyAt(t2) {
      return p(__privateGet(this, _e), t2);
    }
    from(t2, e2) {
      let r2 = this.indexOf(t2);
      if (-1 === r2)
        return;
      let n2 = r2 + e2;
      return n2 < 0 && (n2 = 0), n2 >= this.size && (n2 = this.size - 1), this.at(n2);
    }
    keyFrom(t2, e2) {
      let r2 = this.indexOf(t2);
      if (-1 === r2)
        return;
      let n2 = r2 + e2;
      return n2 < 0 && (n2 = 0), n2 >= this.size && (n2 = this.size - 1), this.keyAt(n2);
    }
    find(t2, e2) {
      let r2 = 0;
      for (let n2 of this) {
        if (Reflect.apply(t2, e2, [n2, r2, this]))
          return n2;
        r2++;
      }
    }
    findIndex(t2, e2) {
      let r2 = 0;
      for (let n2 of this) {
        if (Reflect.apply(t2, e2, [n2, r2, this]))
          return r2;
        r2++;
      }
      return -1;
    }
    filter(e2, r2) {
      let n2 = [], i2 = 0;
      for (let t2 of this)
        Reflect.apply(e2, r2, [t2, i2, this]) && n2.push(t2), i2++;
      return new _a(n2);
    }
    map(e2, r2) {
      let n2 = [], i2 = 0;
      for (let t2 of this)
        n2.push([t2[0], Reflect.apply(e2, r2, [t2, i2, this])]), i2++;
      return new _a(n2);
    }
    reduce() {
      for (var t2 = arguments.length, e2 = Array(t2), r2 = 0; r2 < t2; r2++)
        e2[r2] = arguments[r2];
      let [n2, i2] = e2, o2 = e2.length > 1;
      if (!o2 && 0 === this.size)
        throw TypeError("Reduce of empty OrderedDict with no initial value");
      let a2 = 0, s2 = i2;
      for (let t3 of this)
        s2 = 0 !== a2 || o2 ? Reflect.apply(n2, this, [s2, t3, a2, this]) : t3, a2++;
      return s2;
    }
    reduceRight() {
      for (var t2 = arguments.length, e2 = Array(t2), r2 = 0; r2 < t2; r2++)
        e2[r2] = arguments[r2];
      let [n2, i2] = e2, o2 = e2.length > 1;
      if (!o2 && 0 === this.size)
        throw TypeError("Reduce of empty OrderedDict with no initial value");
      let a2 = i2;
      for (let t3 = this.size - 1; t3 >= 0; t3--) {
        let e3 = this.entryAt(t3);
        a2 = t3 !== this.size - 1 || o2 ? Reflect.apply(n2, this, [a2, e3, t3, this]) : e3;
      }
      return a2;
    }
    sort(t2) {
      if ("function" != typeof t2)
        throw TypeError("OrderedDict.sort requires a compare function");
      let e2 = [...this.entries()].sort(t2);
      for (let [t3, r2] of (this.clear(), e2))
        this.set(t3, r2);
      return this;
    }
    toSorted(e2) {
      if ("function" != typeof e2)
        throw TypeError("OrderedDict.toSorted requires a compare function");
      return new _a([...this.entries()].sort(e2));
    }
    toReversed() {
      let e2 = new _a();
      for (let t2 = this.size - 1; t2 >= 0; t2--) {
        let r2 = this.keyAt(t2), n2 = this.get(r2);
        e2.set(r2, n2);
      }
      return e2;
    }
    toSpliced() {
      for (var e2 = arguments.length, r2 = Array(e2), n2 = 0; n2 < e2; n2++)
        r2[n2] = arguments[n2];
      let i2 = [...this.entries()];
      return i2.splice(...r2), new _a(i2);
    }
    slice(e2, r2) {
      let n2 = new _a();
      for (let t2 of __privateGet(this, _e).slice(e2, r2))
        n2.set(t2, this.get(t2));
      return n2;
    }
    every(t2, e2) {
      let r2 = 0;
      for (let n2 of this) {
        if (!Reflect.apply(t2, e2, [n2, r2, this]))
          return false;
        r2++;
      }
      return true;
    }
    some(t2, e2) {
      let r2 = 0;
      for (let n2 of this) {
        if (Reflect.apply(t2, e2, [n2, r2, this]))
          return true;
        r2++;
      }
      return false;
    }
  }, _t = new WeakMap(), _e = new WeakMap(), __privateAdd(_a, _t, c(_a, "OrderedDict")), _a);
  function p(t2, e2) {
    if ("at" in Array.prototype)
      return Array.prototype.at.call(t2, e2);
    let r2 = g(t2, e2);
    return -1 === r2 ? void 0 : t2[r2];
  }
  function g(t2, e2) {
    let r2 = t2.length, n2 = m(e2), i2 = n2 >= 0 ? n2 : r2 + n2;
    return i2 < 0 || i2 >= r2 ? -1 : i2;
  }
  function m(t2) {
    return t2 != t2 || 0 === t2 ? 0 : Math.trunc(t2);
  }
  function v(t2) {
    let e2 = t2 + "CollectionProvider", [r2, u2] = (0, i.A)(e2), [d2, h2] = r2(e2);
    d2.displayName = t2 + "CollectionStableContextProvider";
    let [p2, g2] = r2(e2);
    p2.displayName = t2 + "CollectionStatefulContextProvider";
    let m2 = c((t3) => {
      let { state: e3, ...r3 } = t3;
      return e3 ? (0, s.jsx)(b2, { ...r3, state: e3 }) : (0, s.jsx)(v2, { ...r3 });
    }, "CollectionProvider");
    m2.displayName = e2;
    let v2 = c((t3) => {
      let e3 = L();
      return (0, s.jsx)(b2, { ...t3, state: e3 });
    }, "CollectionInit");
    v2.displayName = t2 + "CollectionInit";
    let b2 = c((t3) => {
      let { scope: e3, children: r3, state: i2 } = t3, a2 = n.useRef(null), [l2, u3] = n.useState(null), c2 = (0, o.s)(a2, u3), [h3, g3] = i2, m3 = n.useRef(new f()), v3 = n.useCallback(() => {
        let t4 = m3.current;
        return x(t4) || t4.sort(w), t4;
      }, []);
      return n.useEffect(() => {
        if (!l2)
          return;
        let t4 = k(() => {
          g3((t5) => {
            let e4 = t5.toSorted(w);
            return e4.some((e5, r4) => {
              let [n2] = e5;
              return t5.keyAt(r4) !== n2;
            }) ? e4 : t5;
          });
        });
        return t4.observe(l2, { childList: true, subtree: true }), () => {
          t4.disconnect();
        };
      }, [l2, g3]), (0, s.jsx)(d2, { scope: e3, collectionElementRef: c2, collectionElementRefObject: a2, getCollection: v3, setCollection: g3, registryRef: m3, children: (0, s.jsx)(p2, { scope: e3, collectionElement: l2, collection: h3, children: r3 }) });
    }, "CollectionProviderImpl");
    b2.displayName = t2 + "CollectionProviderImpl";
    let C = t2 + "CollectionSlot", S = (0, a.TL)(C), E = n.forwardRef((t3, e3) => {
      let { scope: r3, children: n2 } = t3, i2 = h2(C, r3), a2 = (0, o.s)(e3, i2.collectionElementRef);
      return (0, s.jsx)(S, { ref: a2, children: n2 });
    });
    E.displayName = C;
    let M = t2 + "CollectionItemSlot", P = (0, a.TL)(M), R = n.forwardRef((t3, e3) => {
      let { scope: r3, children: i2, ...a2 } = t3, u3 = n.useRef(null), { setCollection: c2, registryRef: d3 } = h2(M, r3), p3 = n.useRef(a2);
      y(p3.current, a2) || (p3.current = a2);
      let g3 = p3.current, m3 = n.useCallback((t4) => {
        let e4 = d3.current;
        t4 ? e4.set(t4, { ...p3.current, element: t4 }) : u3.current && e4.delete(u3.current);
      }, [d3]), v3 = (0, o.s)(e3, m3, u3);
      (0, l.N)(() => {
        let t4 = u3.current, e4 = d3.current;
        t4 && e4.has(t4) && e4.set(t4, { ...g3, element: t4 });
      }, [g3, d3]);
      let b3 = n.useRef(null);
      return n.useEffect(() => {
        var _a2;
        let t4 = u3.current, e4 = b3.current;
        (((_a2 = e4 == null ? void 0 : e4.element) != null ? _a2 : null) !== t4 || t4 && (e4 == null ? void 0 : e4.itemData) !== g3) && (b3.current = t4 ? { element: t4, itemData: g3 } : null, c2((r4) => {
          let n2 = new f(r4);
          return e4 && e4.element !== t4 && n2.delete(e4.element), t4 && n2.set(t4, { ...g3, element: t4 }), n2.sort(w);
        }));
      }), n.useEffect(() => () => {
        let t4 = b3.current;
        b3.current = null, t4 && c2((e4) => {
          if (!e4.has(t4.element))
            return e4;
          let r4 = new f(e4);
          return r4.delete(t4.element), r4;
        });
      }, [c2]), (0, s.jsx)(P, { "data-radix-collection-item": "", ref: v3, children: i2 });
    });
    function L() {
      return n.useState(new f());
    }
    function T(e3) {
      let { collection: r3 } = g2(t2 + "CollectionConsumer", e3);
      return r3;
    }
    function A(e3) {
      let { getCollection: r3 } = h2(t2 + "CollectionConsumer", e3);
      return r3;
    }
    return R.displayName = M, c(L, "useInitCollection"), c(T, "useCollection"), c(A, "useGetCollection"), [{ Provider: m2, Slot: E, ItemSlot: R }, { createCollectionScope: u2, useCollection: T, useGetCollection: A, useInitCollection: L }];
  }
  function y(t2, e2) {
    if (t2 === e2)
      return true;
    if ("object" != typeof t2 || "object" != typeof e2 || null == t2 || null == e2)
      return false;
    let r2 = Object.keys(t2), n2 = Object.keys(e2);
    if (r2.length !== n2.length)
      return false;
    for (let n3 of r2)
      if (!Object.prototype.hasOwnProperty.call(e2, n3) || t2[n3] !== e2[n3])
        return false;
    return true;
  }
  function b(t2, e2) {
    return !!(e2.compareDocumentPosition(t2) & Node.DOCUMENT_POSITION_PRECEDING);
  }
  function x(t2) {
    let e2;
    for (let r2 of t2.keys()) {
      if (e2) {
        let t3 = e2.compareDocumentPosition(r2);
        if (!(t3 & Node.DOCUMENT_POSITION_DISCONNECTED) && t3 & Node.DOCUMENT_POSITION_PRECEDING)
          return false;
      }
      e2 = r2;
    }
    return true;
  }
  function w(t2, e2) {
    return t2[1].element && e2[1].element ? b(t2[1].element, e2[1].element) ? -1 : 1 : 0;
  }
  function k(t2) {
    return new MutationObserver((e2) => {
      for (let r2 of e2)
        if ("childList" === r2.type)
          return void t2();
    });
  }
  c(p, "at"), c(g, "toSafeIndex"), c(m, "toSafeInteger"), c(v, "createCollection"), c(y, "shallowEqual"), c(b, "isElementPreceding"), c(x, "isInDocumentOrder"), c(w, "sortByDocumentPosition"), c(k, "getChildListObserver"), r.d(e, { C: () => v, N: () => d });
}, jD(t, e, r) {
  var n = r("D"), i = Object.defineProperty, o = (t2, e2) => i(t2, "name", { value: e2, configurable: true });
  function a(t2, e2) {
    if ("function" == typeof t2)
      return t2(e2);
    null != t2 && (t2.current = e2);
  }
  function s() {
    for (var t2 = arguments.length, e2 = Array(t2), r2 = 0; r2 < t2; r2++)
      e2[r2] = arguments[r2];
    return (t3) => {
      let r3 = false, n2 = e2.map((e3) => {
        let n3 = a(e3, t3);
        return r3 || "function" != typeof n3 || (r3 = true), n3;
      });
      if (r3)
        return () => {
          for (let t4 = 0; t4 < n2.length; t4++) {
            let r4 = n2[t4];
            "function" == typeof r4 ? r4() : a(e2[t4], null);
          }
        };
    };
  }
  function l() {
    for (var t2 = arguments.length, e2 = Array(t2), r2 = 0; r2 < t2; r2++)
      e2[r2] = arguments[r2];
    return n.useCallback(s(...e2), e2);
  }
  o(a, "setRef"), o(s, "composeRefs"), o(l, "useComposedRefs"), r.d(e, { s: () => l, t: () => s });
}, gX(t, e, r) {
  var n = r("D"), i = r("zy"), o = r("oH"), a = r("Cu"), s = r("Ew"), l = r("z1"), u = r("it"), c = r("J"), d = Object.defineProperty, h = (t2, e2) => d(t2, "name", { value: e2, configurable: true }), f = "ContextMenu", [p, g] = (0, a.A)(f, [l.UE]), m = (0, l.UE)(), [v, y] = p(f), b = h((t2) => {
    let { __scopeContextMenu: e2, children: r2, onOpenChange: o2, open: a2, dir: s2, modal: d2 = true } = t2, h2 = n.useRef(false);
    if (i.D) {
      let t3 = n.useRef(false);
      n.useEffect(() => {
        true !== a2 || h2.current || t3.current || (t3.current = true, console.warn("ContextMenu: The `open` prop has been set to `true` before the user has interacted with the trigger, so its position is indeterminate. This is likely unintended and will result in the menu being anchored to the top-left corner of the viewport."));
      }, [a2]);
    }
    let [p2, g2] = (0, u.i)({ prop: a2, defaultProp: false, onChange: o2, caller: f }), y2 = m(e2);
    return (0, c.jsx)(v, { scope: e2, open: p2, onOpenChange: g2, modal: d2, hasInteractedRef: h2, children: (0, c.jsx)(l.bL, { ...y2, dir: s2, open: p2, onOpenChange: g2, modal: d2, children: r2 }) });
  }, "ContextMenu"), x = n.forwardRef(h(function(t2, e2) {
    let { __scopeContextMenu: r2, disabled: i2 = false, ...a2 } = t2, u2 = y("ContextMenuTrigger", r2), d2 = m(r2), [f2, p2] = n.useState({ x: 0, y: 0 }), g2 = n.useMemo(() => ({ current: { getBoundingClientRect: h(() => DOMRect.fromRect({ width: 0, height: 0, ...f2 }), "getBoundingClientRect") } }), [f2]), v2 = n.useRef(0), b2 = n.useCallback(() => window.clearTimeout(v2.current), []), x2 = h((t3) => {
      u2.hasInteractedRef.current = true, p2({ x: t3.clientX, y: t3.clientY }), u2.onOpenChange(true);
    }, "handleOpen");
    return n.useEffect(() => b2, [b2]), n.useEffect(() => void (i2 && b2()), [i2, b2]), (0, c.jsxs)(c.Fragment, { children: [(0, c.jsx)(l.Mz, { ...d2, virtualRef: g2 }), (0, c.jsx)(s.sG.span, { "data-state": u2.open ? "open" : "closed", "data-disabled": i2 ? "" : void 0, ...a2, ref: e2, style: { WebkitTouchCallout: "none", ...t2.style }, onContextMenu: i2 ? t2.onContextMenu : (0, o.mK)(t2.onContextMenu, (t3) => {
      b2(), x2(t3), t3.preventDefault();
    }), onPointerDown: i2 ? t2.onPointerDown : (0, o.mK)(t2.onPointerDown, M((t3) => {
      b2(), u2.open && u2.onOpenChange(false), v2.current = window.setTimeout(() => x2(t3), 700);
    })), onPointerMove: i2 ? t2.onPointerMove : (0, o.mK)(t2.onPointerMove, M(b2)), onPointerCancel: i2 ? t2.onPointerCancel : (0, o.mK)(t2.onPointerCancel, M(b2)), onPointerUp: i2 ? t2.onPointerUp : (0, o.mK)(t2.onPointerUp, M(b2)) })] });
  }, "ContextMenuTrigger")), w = h((t2) => {
    let { __scopeContextMenu: e2, ...r2 } = t2, n2 = m(e2);
    return (0, c.jsx)(l.ZL, { ...n2, ...r2 });
  }, "ContextMenuPortal"), k = n.forwardRef(h(function(t2, e2) {
    let { __scopeContextMenu: r2, ...i2 } = t2, o2 = y("ContextMenuContent", r2), a2 = m(r2), s2 = n.useRef(false);
    return (0, c.jsx)(l.UC, { ...a2, side: "right", sideOffset: 2, align: "start", ...i2, ref: e2, onCloseAutoFocus: (e3) => {
      var _a;
      (_a = t2.onCloseAutoFocus) == null ? void 0 : _a.call(t2, e3), !e3.defaultPrevented && s2.current && e3.preventDefault(), s2.current = false;
    }, onInteractOutside: (e3) => {
      var _a;
      (_a = t2.onInteractOutside) == null ? void 0 : _a.call(t2, e3), e3.defaultPrevented || o2.modal || (s2.current = true);
    }, style: { ...t2.style, "--radix-context-menu-content-transform-origin": "var(--radix-popper-transform-origin)", "--radix-context-menu-content-available-width": "var(--radix-popper-available-width)", "--radix-context-menu-content-available-height": "var(--radix-popper-available-height)", "--radix-context-menu-trigger-width": "var(--radix-popper-anchor-width)", "--radix-context-menu-trigger-height": "var(--radix-popper-anchor-height)" } });
  }, "ContextMenuContent")), C = n.forwardRef(h(function(t2, e2) {
    let { __scopeContextMenu: r2, ...n2 } = t2, i2 = m(r2);
    return (0, c.jsx)(l.JU, { ...i2, ...n2, ref: e2 });
  }, "ContextMenuLabel")), S = n.forwardRef(h(function(t2, e2) {
    let { __scopeContextMenu: r2, ...n2 } = t2, i2 = m(r2);
    return (0, c.jsx)(l.q7, { ...i2, ...n2, ref: e2 });
  }, "ContextMenuItem")), E = n.forwardRef(h(function(t2, e2) {
    let { __scopeContextMenu: r2, ...n2 } = t2, i2 = m(r2);
    return (0, c.jsx)(l.wv, { ...i2, ...n2, ref: e2 });
  }, "ContextMenuSeparator"));
  function M(t2) {
    return (e2) => "mouse" !== e2.pointerType ? t2(e2) : void 0;
  }
  h(M, "whenTouchOrPen"), r.d(e, { JU: () => C, UC: () => k, ZL: () => w, bL: () => b, l9: () => x, q7: () => S, wv: () => E });
}, Cu(t, e, r) {
  var n = r("D"), i = r("J"), o = Object.defineProperty, a = (t2, e2) => o(t2, "name", { value: e2, configurable: true });
  function s(t2) {
    let e2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [], r2 = [];
    function o2(e3, o3) {
      let s3 = n.createContext(o3);
      s3.displayName = e3 + "Context";
      let l2 = r2.length;
      r2 = [...r2, o3];
      let u = a((e4) => {
        var _a;
        let { scope: r3, children: o4, ...a2 } = e4, u2 = ((_a = r3 == null ? void 0 : r3[t2]) == null ? void 0 : _a[l2]) || s3, c2 = n.useMemo(() => a2, Object.values(a2));
        return (0, i.jsx)(u2.Provider, { value: c2, children: o4 });
      }, "Provider");
      function c(r3, i2) {
        var _a;
        let a2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, { optional: u2 = false } = a2, c2 = ((_a = i2 == null ? void 0 : i2[t2]) == null ? void 0 : _a[l2]) || s3, d = n.useContext(c2);
        if (d)
          return d;
        if (void 0 !== o3)
          return o3;
        if (!u2)
          throw Error(`\`${r3}\` must be used within \`${e3}\``);
      }
      return u.displayName = e3 + "Provider", a(c, "useContext"), [u, c];
    }
    a(o2, "createContext");
    let s2 = a(() => {
      let e3 = r2.map((t3) => n.createContext(t3));
      return a(function(r3) {
        let i2 = (r3 == null ? void 0 : r3[t2]) || e3;
        return n.useMemo(() => ({ [`__scope${t2}`]: { ...r3, [t2]: i2 } }), [r3, i2]);
      }, "useScope");
    }, "createScope");
    return s2.scopeName = t2, [o2, l(s2, ...e2)];
  }
  function l() {
    for (var t2 = arguments.length, e2 = Array(t2), r2 = 0; r2 < t2; r2++)
      e2[r2] = arguments[r2];
    let i2 = e2[0];
    if (1 === e2.length)
      return i2;
    let o2 = a(() => {
      let t3 = e2.map((t4) => ({ useScope: t4(), scopeName: t4.scopeName }));
      return a(function(e3) {
        let r3 = t3.reduce((t4, r4) => {
          let { useScope: n2, scopeName: i3 } = r4, o3 = n2(e3)[`__scope${i3}`];
          return { ...t4, ...o3 };
        }, {});
        return n.useMemo(() => ({ [`__scope${i2.scopeName}`]: r3 }), [r3]);
      }, "useComposedScopes");
    }, "createScope");
    return o2.scopeName = i2.scopeName, o2;
  }
  a(function(t2, e2) {
    let r2 = n.createContext(e2);
    r2.displayName = t2 + "Context";
    let o2 = a((t3) => {
      let { children: e3, ...o3 } = t3, a2 = n.useMemo(() => o3, Object.values(o3));
      return (0, i.jsx)(r2.Provider, { value: a2, children: e3 });
    }, "Provider");
    function s2(i2) {
      let o3 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, { optional: a2 = false } = o3, s3 = n.useContext(r2);
      if (s3)
        return s3;
      if (void 0 !== e2)
        return e2;
      if (!a2)
        throw Error(`\`${i2}\` must be used within \`${t2}\``);
    }
    return o2.displayName = t2 + "Provider", a(s2, "useContext"), [o2, s2];
  }, "createContext"), a(s, "createContextScope"), a(l, "composeContextScopes"), r.d(e, { A: () => s });
}, V1(t, e, r) {
  var n = r("D"), i = r("oH"), o = r("jD"), a = r("Cu"), s = r("zs"), l = r("it"), u = r("FK"), c = r("Ag"), d = r("BT"), h = r("KQ"), f = r("Ew"), p = r("gT"), g = r("sP"), m = r("Ir"), v = r("Dg"), y = r("kj"), b = r("J"), x = Object.defineProperty, w = (t2, e2) => x(t2, "name", { value: e2, configurable: true }), k = "Dialog", [C, S] = (0, a.A)(k), [E, M] = C(k), P = w((t2) => {
    let { __scopeDialog: e2, children: r2, open: i2, defaultOpen: o2, onOpenChange: a2, modal: u2 = true } = t2, d2 = n.useRef(null), h2 = n.useRef(null), { nodes: f2, registry: p2 } = (0, c.Rd)(), [g2, m2] = (0, l.i)({ prop: i2, defaultProp: o2 != null ? o2 : false, onChange: a2, caller: k }), [v2, y2] = n.useState(0), [x2, w2] = n.useState(0);
    return (0, b.jsx)(E, { scope: e2, triggerRef: d2, contentRef: h2, contentId: (0, s.B)(), titleId: (0, s.B)(), descriptionId: (0, s.B)(), titlePresent: v2 > 0, descriptionPresent: x2 > 0, setTitleCount: y2, setDescriptionCount: w2, open: g2, onOpenChange: m2, onOpenToggle: n.useCallback(() => m2((t3) => !t3), [m2]), modal: u2, branchNodes: f2, branchRegistry: p2, children: r2 });
  }, "Dialog"), R = n.forwardRef(w(function(t2, e2) {
    let { __scopeDialog: r2, ...n2 } = t2, a2 = M("DialogTrigger", r2), s2 = (0, o.s)(e2, a2.triggerRef);
    return (0, b.jsx)(f.sG.button, { type: "button", "aria-haspopup": "dialog", "aria-expanded": a2.open, "aria-controls": a2.open ? a2.contentId : void 0, "data-state": $(a2.open), ...n2, ref: s2, onClick: (0, i.mK)(t2.onClick, a2.onOpenToggle) });
  }, "DialogTrigger")), L = "DialogPortal", [T, A] = C(L, { forceMount: void 0 }), j = w((t2) => {
    let { __scopeDialog: e2, forceMount: r2, children: i2, container: o2 } = t2, a2 = M(L, e2);
    return (0, b.jsx)(T, { scope: e2, forceMount: r2, children: n.Children.map(i2, (t3) => (0, b.jsx)(h.C, { present: r2 || a2.open, children: (0, b.jsx)(d.Z, { asChild: true, container: o2, children: t3 }) })) });
  }, "DialogPortal"), D = "DialogOverlay", O = n.forwardRef(w(function(t2, e2) {
    let r2 = A(D, t2.__scopeDialog), { forceMount: n2 = r2.forceMount, ...i2 } = t2, o2 = M(D, t2.__scopeDialog);
    return o2.modal ? (0, b.jsx)(h.C, { present: n2 || o2.open, children: (0, b.jsx)(_, { ...i2, ref: e2 }) }) : null;
  }, "DialogOverlay")), I = (0, y.TL)("DialogOverlay.RemoveScroll"), _ = n.forwardRef(w(function(t2, e2) {
    let { __scopeDialog: r2, ...i2 } = t2, a2 = M(D, r2), s2 = (0, u.e0)(), l2 = (0, o.s)(e2, s2);
    return (0, b.jsx)(m.A, { as: I, allowPinchZoom: true, shards: n.useMemo(() => [a2.contentRef, ...a2.branchNodes.map((t3) => ({ current: t3 }))], [a2.contentRef, a2.branchNodes]), children: (0, b.jsx)(f.sG.div, { "data-state": $(a2.open), ...i2, ref: l2, style: { pointerEvents: "auto", ...i2.style } }) });
  }, "DialogOverlayImpl")), F = "DialogContent", B = n.forwardRef(w(function(t2, e2) {
    let r2 = A(F, t2.__scopeDialog), { forceMount: n2 = r2.forceMount, ...i2 } = t2, o2 = M(F, t2.__scopeDialog);
    return (0, b.jsx)(h.C, { present: n2 || o2.open, children: o2.modal ? (0, b.jsx)(V, { ...i2, ref: e2 }) : (0, b.jsx)(z, { ...i2, ref: e2 }) });
  }, "DialogContent")), V = n.forwardRef(w(function(t2, e2) {
    let r2 = M(F, t2.__scopeDialog), a2 = n.useRef(null), s2 = (0, o.s)(e2, r2.contentRef, a2);
    return n.useEffect(() => {
      let t3 = a2.current;
      if (t3)
        return (0, v.Eq)(t3);
    }, []), (0, b.jsx)(H, { ...t2, ref: s2, trapFocus: r2.open, disableOutsidePointerEvents: r2.open, onCloseAutoFocus: (0, i.mK)(t2.onCloseAutoFocus, (t3) => {
      var _a;
      t3.preventDefault(), (_a = r2.triggerRef.current) == null ? void 0 : _a.focus();
    }), onPointerDownOutside: (0, i.mK)(t2.onPointerDownOutside, (t3) => {
      let e3 = t3.detail.originalEvent, r3 = 0 === e3.button && true === e3.ctrlKey;
      (2 === e3.button || r3) && t3.preventDefault();
    }), onFocusOutside: (0, i.mK)(t2.onFocusOutside, (t3) => t3.preventDefault()) });
  }, "DialogContentModal")), z = n.forwardRef(w(function(t2, e2) {
    let r2 = M(F, t2.__scopeDialog), i2 = n.useRef(false), o2 = n.useRef(false);
    return (0, b.jsx)(H, { ...t2, ref: e2, trapFocus: false, disableOutsidePointerEvents: false, onCloseAutoFocus: (e3) => {
      var _a, _b;
      (_a = t2.onCloseAutoFocus) == null ? void 0 : _a.call(t2, e3), e3.defaultPrevented || (i2.current || ((_b = r2.triggerRef.current) == null ? void 0 : _b.focus()), e3.preventDefault()), i2.current = false, o2.current = false;
    }, onInteractOutside: (e3) => {
      var _a, _b;
      (_a = t2.onInteractOutside) == null ? void 0 : _a.call(t2, e3), e3.defaultPrevented || (i2.current = true, "pointerdown" === e3.detail.originalEvent.type && (o2.current = true));
      let n2 = e3.target;
      ((_b = r2.triggerRef.current) == null ? void 0 : _b.contains(n2)) && e3.preventDefault(), "focusin" === e3.detail.originalEvent.type && o2.current && e3.preventDefault();
    } });
  }, "DialogContentNonModal")), H = n.forwardRef(w(function(t2, e2) {
    let { __scopeDialog: r2, trapFocus: n2, onOpenAutoFocus: i2, onCloseAutoFocus: o2, "aria-describedby": a2, children: s2, ...l2 } = t2, d2 = M(F, r2);
    return (0, p.Oh)(), (0, b.jsx)(c.UF, { registry: d2.branchRegistry, children: (0, b.jsx)(c.n1, { asChild: true, loop: true, trapped: n2, branches: d2.branchNodes, onMountAutoFocus: i2, onUnmountAutoFocus: o2, children: (0, b.jsx)(u.qW, { role: "dialog", id: d2.contentId, "aria-labelledby": d2.titlePresent ? d2.titleId : void 0, "aria-describedby": d2.descriptionPresent ? K(a2, d2.descriptionId) : a2, "data-state": $(d2.open), ...l2, ref: e2, deferPointerDownOutside: true, onDismiss: () => d2.onOpenChange(false), children: s2 }) }) });
  }, "DialogContentImpl")), N = n.forwardRef(w(function(t2, e2) {
    let { __scopeDialog: r2, ...n2 } = t2, i2 = M("DialogTitle", r2), { setTitleCount: o2 } = i2;
    return (0, g.N)(() => (o2((t3) => t3 + 1), () => o2((t3) => t3 - 1)), [o2]), (0, b.jsx)(f.sG.h2, { id: i2.titleId, ...n2, ref: e2 });
  }, "DialogTitle")), U = n.forwardRef(w(function(t2, e2) {
    let { __scopeDialog: r2, ...n2 } = t2, i2 = M("DialogDescription", r2), { setDescriptionCount: o2 } = i2;
    return (0, g.N)(() => (o2((t3) => t3 + 1), () => o2((t3) => t3 - 1)), [o2]), (0, b.jsx)(f.sG.p, { id: i2.descriptionId, ...n2, ref: e2 });
  }, "DialogDescription")), W = n.forwardRef(w(function(t2, e2) {
    let { __scopeDialog: r2, ...n2 } = t2, o2 = M("DialogClose", r2);
    return (0, b.jsx)(f.sG.button, { type: "button", ...n2, ref: e2, onClick: (0, i.mK)(t2.onClick, () => o2.onOpenChange(false)) });
  }, "DialogClose"));
  function K() {
    for (var t2 = arguments.length, e2 = Array(t2), r2 = 0; r2 < t2; r2++)
      e2[r2] = arguments[r2];
    let n2 = /* @__PURE__ */ new Set();
    for (let t3 of e2)
      if ("string" == typeof t3)
        for (let e3 of String(t3).trim().split(/\s+/))
          e3 && n2.add(e3);
    return n2.size > 0 ? Array.from(n2).join(" ") : void 0;
  }
  function $(t2) {
    return t2 ? "open" : "closed";
  }
  w(K, "concatAriaDescribedby"), w($, "getState"), r.d(e, { UC: () => B, VY: () => U, ZL: () => j, bL: () => P, bm: () => W, hE: () => N, hJ: () => O, l9: () => R });
}, e6(t, e, r) {
  var n = r("D"), i = r("J"), o = Object.defineProperty, a = (t2, e2) => o(t2, "name", { value: e2, configurable: true }), s = n.createContext(void 0), l = a((t2) => {
    let { dir: e2, children: r2 } = t2;
    return (0, i.jsx)(s.Provider, { value: e2, children: r2 });
  }, "DirectionProvider");
  function u(t2) {
    let e2 = n.useContext(s);
    return t2 || e2 || "ltr";
  }
  a(u, "useDirection"), r.d(e, { FX: () => l, jH: () => u });
}, FK(t, e, r) {
  var n, i = r("D"), o = r("oH"), a = r("Ew"), s = r("jD"), l = r("FKd"), u = r("J"), c = Object.defineProperty, d = (t2, e2) => c(t2, "name", { value: e2, configurable: true }), h = "dismissableLayer.update", f = i.createContext({ layers: /* @__PURE__ */ new Set(), layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(), branches: /* @__PURE__ */ new Set(), dismissableSurfaces: /* @__PURE__ */ new Set() }), p = i.forwardRef(d(function(t2, e2) {
    var _a;
    let { disableOutsidePointerEvents: r2 = false, deferPointerDownOutside: c2 = false, onEscapeKeyDown: p2, onPointerDownOutside: g2, onFocusOutside: m2, onInteractOutside: x2, onDismiss: w, ...k } = t2, C = i.useContext(f), [S, E] = i.useState(null), M = (_a = S == null ? void 0 : S.ownerDocument) != null ? _a : globalThis == null ? void 0 : globalThis.document, [, P] = i.useState({}), R = (0, s.s)(e2, E), L = Array.from(C.layers), [T] = [...C.layersWithOutsidePointerEventsDisabled].slice(-1), A = T ? L.indexOf(T) : -1, j = S ? L.indexOf(S) : -1, D = C.layersWithOutsidePointerEventsDisabled.size > 0, O = j >= A, I = i.useRef(false), _ = v((t3) => {
      g2 == null ? void 0 : g2(t3), x2 == null ? void 0 : x2(t3), t3.defaultPrevented || (w == null ? void 0 : w());
    }, { ownerDocument: M, deferPointerDownOutside: c2, isDeferredPointerDownOutsideRef: I, dismissableSurfaces: C.dismissableSurfaces, shouldHandlePointerDownOutside: i.useCallback((t3) => {
      if (!(t3 instanceof Node))
        return false;
      let e3 = [...C.branches].some((e4) => e4.contains(t3));
      return O && !e3;
    }, [C.branches, O]) }), F = y((t3) => {
      if (c2 && I.current)
        return;
      let e3 = t3.target;
      ![...C.branches].some((t4) => t4.contains(e3)) && (m2 == null ? void 0 : m2(t3), x2 == null ? void 0 : x2(t3), t3.defaultPrevented || (w == null ? void 0 : w()));
    }, M), B = !!S && j === L.length - 1, V = (0, l.c)((t3) => {
      "Escape" === t3.key && (p2 == null ? void 0 : p2(t3), !t3.defaultPrevented && w && (t3.preventDefault(), w()));
    });
    return i.useEffect(() => {
      if (B)
        return M.addEventListener("keydown", V, { capture: true }), () => M.removeEventListener("keydown", V, { capture: true });
    }, [M, B, V]), i.useEffect(() => {
      if (S)
        return r2 && (0 === C.layersWithOutsidePointerEventsDisabled.size && (n = M.body.style.pointerEvents, M.body.style.pointerEvents = "none"), C.layersWithOutsidePointerEventsDisabled.add(S)), C.layers.add(S), b(), () => {
          r2 && (C.layersWithOutsidePointerEventsDisabled.delete(S), 0 === C.layersWithOutsidePointerEventsDisabled.size && (M.body.style.pointerEvents = n));
        };
    }, [S, M, r2, C]), i.useEffect(() => () => {
      S && (C.layers.delete(S), C.layersWithOutsidePointerEventsDisabled.delete(S), b());
    }, [S, C]), i.useEffect(() => {
      let t3 = d(() => P({}), "handleUpdate");
      return document.addEventListener(h, t3), () => document.removeEventListener(h, t3);
    }, []), (0, u.jsx)(a.sG.div, { ...k, ref: R, style: { pointerEvents: D ? O ? "auto" : "none" : void 0, ...t2.style }, onFocusCapture: (0, o.mK)(t2.onFocusCapture, F.onFocusCapture), onBlurCapture: (0, o.mK)(t2.onBlurCapture, F.onBlurCapture), onPointerDownCapture: (0, o.mK)(t2.onPointerDownCapture, _.onPointerDownCapture) });
  }, "DismissableLayer"));
  function g() {
    let t2 = i.useContext(f), [e2, r2] = i.useState(null);
    return i.useEffect(() => {
      if (e2)
        return t2.dismissableSurfaces.add(e2), () => {
          t2.dismissableSurfaces.delete(e2);
        };
    }, [e2, t2.dismissableSurfaces]), r2;
  }
  d(g, "useDismissableLayerSurface");
  var m = d(() => true, "IS_TRUE");
  function v(t2, e2) {
    let { ownerDocument: r2 = globalThis == null ? void 0 : globalThis.document, deferPointerDownOutside: n2 = false, isDeferredPointerDownOutsideRef: o2, dismissableSurfaces: a2, shouldHandlePointerDownOutside: s2 = m } = e2, u2 = (0, l.c)(t2), c2 = i.useRef(false), h2 = i.useRef(false), f2 = i.useRef(/* @__PURE__ */ new Map()), p2 = i.useRef(() => {
    });
    return i.useEffect(() => {
      function t3() {
        h2.current = false, o2.current = false, f2.current.clear();
      }
      function e3() {
        return Array.from(f2.current.values()).some(Boolean);
      }
      function i2(t4) {
        if (!h2.current)
          return;
        let e4 = t4.target;
        e4 instanceof Node && [...a2].some((t5) => t5.contains(e4)) || f2.current.set(t4.type, true), "click" === t4.type && window.setTimeout(() => {
          h2.current && p2.current();
        }, 0);
      }
      function l2(t4) {
        h2.current && f2.current.set(t4.type, false);
      }
      d(t3, "resetOutsideInteraction"), d(e3, "isOutsideInteractionIntercepted"), d(i2, "handleInteractionCapture"), d(l2, "handleInteractionBubble");
      let g2 = d((i3) => {
        if (i3.target && !c2.current) {
          let a3 = function() {
            r2.removeEventListener("click", p2.current);
            let n3 = e3();
            t3(), n3 || x("dismissableLayer.pointerDownOutside", u2, l3, { discrete: true });
          };
          if (d(a3, "handleAndDispatchPointerDownOutsideEvent"), !s2(i3.target)) {
            r2.removeEventListener("click", p2.current), t3(), c2.current = false;
            return;
          }
          let l3 = { originalEvent: i3 };
          h2.current = true, o2.current = n2 && 0 === i3.button, f2.current.clear(), n2 && 0 === i3.button ? (r2.removeEventListener("click", p2.current), p2.current = a3, r2.addEventListener("click", p2.current, { once: true })) : a3();
        } else
          r2.removeEventListener("click", p2.current), t3();
        c2.current = false;
      }, "handlePointerDown"), m2 = ["pointerup", "mousedown", "mouseup", "touchstart", "touchend", "click"];
      for (let t4 of m2)
        r2.addEventListener(t4, i2, true), r2.addEventListener(t4, l2);
      let v2 = window.setTimeout(() => {
        r2.addEventListener("pointerdown", g2);
      }, 0);
      return () => {
        for (let t4 of (window.clearTimeout(v2), r2.removeEventListener("pointerdown", g2), r2.removeEventListener("click", p2.current), m2))
          r2.removeEventListener(t4, i2, true), r2.removeEventListener(t4, l2);
      };
    }, [r2, u2, n2, o2, a2, s2]), { onPointerDownCapture: d(() => c2.current = true, "onPointerDownCapture") };
  }
  function y(t2) {
    let e2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : globalThis == null ? void 0 : globalThis.document, r2 = (0, l.c)(t2), n2 = i.useRef(false);
    return i.useEffect(() => {
      let t3 = d((t4) => {
        t4.target && !n2.current && x("dismissableLayer.focusOutside", r2, { originalEvent: t4 }, { discrete: false });
      }, "handleFocus");
      return e2.addEventListener("focusin", t3), () => e2.removeEventListener("focusin", t3);
    }, [e2, r2]), { onFocusCapture: d(() => n2.current = true, "onFocusCapture"), onBlurCapture: d(() => n2.current = false, "onBlurCapture") };
  }
  function b() {
    let t2 = new CustomEvent(h);
    document.dispatchEvent(t2);
  }
  function x(t2, e2, r2, n2) {
    let { discrete: i2 } = n2, o2 = r2.originalEvent.target, s2 = new CustomEvent(t2, { bubbles: false, cancelable: true, detail: r2 });
    e2 && o2.addEventListener(t2, e2, { once: true }), i2 ? (0, a.hO)(o2, s2) : o2.dispatchEvent(s2);
  }
  d(v, "usePointerDownOutside"), d(y, "useFocusOutside"), d(b, "dispatchUpdate"), d(x, "handleAndDispatchCustomEvent"), r.d(e, { e0: () => g, qW: () => p });
}, sN(t, e, r) {
  var n = r("D"), i = r("oH"), o = r("jD"), a = r("Cu"), s = r("it"), l = r("Ew"), u = r("z1"), c = r("zs"), d = r("J"), h = Object.defineProperty, f = (t2, e2) => h(t2, "name", { value: e2, configurable: true }), p = "DropdownMenu", [g, m] = (0, a.A)(p, [u.UE]), v = (0, u.UE)(), [y, b] = g(p), x = f((t2) => {
    let { __scopeDropdownMenu: e2, children: r2, dir: i2, open: o2, defaultOpen: a2, onOpenChange: l2, modal: h2 = true } = t2, f2 = v(e2), g2 = n.useRef(null), [m2, b2] = (0, s.i)({ prop: o2, defaultProp: a2 != null ? a2 : false, onChange: l2, caller: p });
    return (0, d.jsx)(y, { scope: e2, triggerId: (0, c.B)(), triggerRef: g2, contentId: (0, c.B)(), open: m2, onOpenChange: b2, onOpenToggle: n.useCallback(() => b2((t3) => !t3), [b2]), modal: h2, children: (0, d.jsx)(u.bL, { ...f2, open: m2, onOpenChange: b2, dir: i2, modal: h2, children: r2 }) });
  }, "DropdownMenu"), w = n.forwardRef(f(function(t2, e2) {
    let { __scopeDropdownMenu: r2, disabled: n2 = false, ...a2 } = t2, s2 = b("DropdownMenuTrigger", r2), c2 = v(r2), h2 = (0, o.s)(e2, s2.triggerRef);
    return (0, d.jsx)(u.Mz, { asChild: true, ...c2, children: (0, d.jsx)(l.sG.button, { type: "button", id: s2.triggerId, "aria-haspopup": "menu", "aria-expanded": s2.open, "aria-controls": s2.open ? s2.contentId : void 0, "data-state": s2.open ? "open" : "closed", "data-disabled": n2 ? "" : void 0, disabled: n2, ...a2, ref: h2, onPointerDown: (0, i.mK)(t2.onPointerDown, (t3) => {
      !n2 && 0 === t3.button && false === t3.ctrlKey && (s2.onOpenToggle(), s2.open || t3.preventDefault());
    }), onKeyDown: (0, i.mK)(t2.onKeyDown, (t3) => {
      !n2 && (["Enter", " "].includes(t3.key) && s2.onOpenToggle(), "ArrowDown" === t3.key && s2.onOpenChange(true), ["Enter", " ", "ArrowDown"].includes(t3.key) && t3.preventDefault());
    }) }) });
  }, "DropdownMenuTrigger")), k = f((t2) => {
    let { __scopeDropdownMenu: e2, ...r2 } = t2, n2 = v(e2);
    return (0, d.jsx)(u.ZL, { ...n2, ...r2 });
  }, "DropdownMenuPortal"), C = n.forwardRef(f(function(t2, e2) {
    let { __scopeDropdownMenu: r2, ...o2 } = t2, a2 = b("DropdownMenuContent", r2), s2 = v(r2), l2 = n.useRef(false);
    return (0, d.jsx)(u.UC, { id: a2.contentId, "aria-labelledby": a2.triggerId, ...s2, ...o2, ref: e2, onCloseAutoFocus: (0, i.mK)(t2.onCloseAutoFocus, (t3) => {
      var _a;
      l2.current || ((_a = a2.triggerRef.current) == null ? void 0 : _a.focus()), l2.current = false, t3.preventDefault();
    }), onInteractOutside: (0, i.mK)(t2.onInteractOutside, (t3) => {
      let e3 = t3.detail.originalEvent, r3 = 0 === e3.button && true === e3.ctrlKey, n2 = 2 === e3.button || r3;
      (!a2.modal || n2) && (l2.current = true);
    }), style: { ...t2.style, "--radix-dropdown-menu-content-transform-origin": "var(--radix-popper-transform-origin)", "--radix-dropdown-menu-content-available-width": "var(--radix-popper-available-width)", "--radix-dropdown-menu-content-available-height": "var(--radix-popper-available-height)", "--radix-dropdown-menu-trigger-width": "var(--radix-popper-anchor-width)", "--radix-dropdown-menu-trigger-height": "var(--radix-popper-anchor-height)" } });
  }, "DropdownMenuContent")), S = n.forwardRef(f(function(t2, e2) {
    let { __scopeDropdownMenu: r2, ...n2 } = t2, i2 = v(r2);
    return (0, d.jsx)(u.YJ, { ...i2, ...n2, ref: e2 });
  }, "DropdownMenuGroup")), E = n.forwardRef(f(function(t2, e2) {
    let { __scopeDropdownMenu: r2, ...n2 } = t2, i2 = v(r2);
    return (0, d.jsx)(u.JU, { ...i2, ...n2, ref: e2 });
  }, "DropdownMenuLabel")), M = n.forwardRef(f(function(t2, e2) {
    let { __scopeDropdownMenu: r2, ...n2 } = t2, i2 = v(r2);
    return (0, d.jsx)(u.q7, { ...i2, ...n2, ref: e2 });
  }, "DropdownMenuItem")), P = n.forwardRef(f(function(t2, e2) {
    let { __scopeDropdownMenu: r2, ...n2 } = t2, i2 = v(r2);
    return (0, d.jsx)(u.wv, { ...i2, ...n2, ref: e2 });
  }, "DropdownMenuSeparator")), R = f((t2) => {
    let { __scopeDropdownMenu: e2, children: r2, open: n2, onOpenChange: i2, defaultOpen: o2 } = t2, a2 = v(e2), [l2, c2] = (0, s.i)({ prop: n2, defaultProp: o2 != null ? o2 : false, onChange: i2, caller: "DropdownMenuSub" });
    return (0, d.jsx)(u.Pb, { ...a2, open: l2, onOpenChange: c2, children: r2 });
  }, "DropdownMenuSub"), L = n.forwardRef(f(function(t2, e2) {
    let { __scopeDropdownMenu: r2, ...n2 } = t2, i2 = v(r2);
    return (0, d.jsx)(u.ZP, { ...i2, ...n2, ref: e2 });
  }, "DropdownMenuSubTrigger")), T = n.forwardRef(f(function(t2, e2) {
    let { __scopeDropdownMenu: r2, ...n2 } = t2, i2 = v(r2);
    return (0, d.jsx)(u.G5, { ...i2, ...n2, ref: e2, style: { ...t2.style, "--radix-dropdown-menu-content-transform-origin": "var(--radix-popper-transform-origin)", "--radix-dropdown-menu-content-available-width": "var(--radix-popper-available-width)", "--radix-dropdown-menu-content-available-height": "var(--radix-popper-available-height)", "--radix-dropdown-menu-trigger-width": "var(--radix-popper-anchor-width)", "--radix-dropdown-menu-trigger-height": "var(--radix-popper-anchor-height)" } });
  }, "DropdownMenuSubContent"));
  r.d(e, { G5: () => T, JU: () => E, Pb: () => R, UC: () => C, YJ: () => S, ZL: () => k, ZP: () => L, bL: () => x, l9: () => w, q7: () => M, wv: () => P });
}, gT(t, e, r) {
  var n = r("D"), i = Object.defineProperty, o = (t2, e2) => i(t2, "name", { value: e2, configurable: true }), a = 0, s = null;
  function l() {
    n.useEffect(() => {
      s || (s = { start: u(), end: u() });
      let { start: t2, end: e2 } = s;
      return document.body.firstElementChild !== t2 && document.body.insertAdjacentElement("afterbegin", t2), document.body.lastElementChild !== e2 && document.body.insertAdjacentElement("beforeend", e2), a++, () => {
        1 === a && (s == null ? void 0 : s.start.remove(), s == null ? void 0 : s.end.remove(), s = null), a = Math.max(0, a - 1);
      };
    }, []);
  }
  function u() {
    let t2 = document.createElement("span");
    return t2.setAttribute("data-radix-focus-guard", ""), t2.tabIndex = 0, t2.style.outline = "none", t2.style.opacity = "0", t2.style.position = "fixed", t2.style.pointerEvents = "none", t2;
  }
  o(function(t2) {
    return l(), t2.children;
  }, "FocusGuards"), o(l, "useFocusGuards"), o(u, "createFocusGuard"), r.d(e, { Oh: () => l });
}, Ag(t, e, r) {
  var n = r("D"), i = r("jD"), o = r("Ew"), a = r("FKd"), s = r("J"), l = Object.defineProperty, u = (t2, e2) => l(t2, "name", { value: e2, configurable: true }), c = "focusScope.autoFocusOnMount", d = "focusScope.autoFocusOnUnmount", h = { bubbles: false, cancelable: true }, f = n.forwardRef(u(function(t2, e2) {
    let { loop: r2 = false, trapped: l2 = false, branches: f2, onMountAutoFocus: p2, onUnmountAutoFocus: g2, ...m2 } = t2, [v2, w2] = n.useState(null), k2 = (0, a.c)(p2), C2 = (0, a.c)(g2), M2 = n.useRef(null), P2 = (0, i.s)(e2, w2), L = n.useRef(f2);
    n.useEffect(() => {
      L.current = f2;
    });
    let T = n.useCallback((t3) => {
      var _a;
      return !!t3 && (!!(v2 == null ? void 0 : v2.contains(t3)) || !!((_a = L.current) == null ? void 0 : _a.some((e3) => e3.contains(t3))));
    }, [v2]), A = n.useRef({ paused: false, pause() {
      this.paused = true;
    }, resume() {
      this.paused = false;
    } }).current;
    n.useEffect(() => {
      if (l2) {
        let t3 = function(t4) {
          if (A.paused || !v2)
            return;
          let e4 = t4.target;
          T(e4) ? M2.current = e4 : S(M2.current, { select: true });
        }, e3 = function(t4) {
          if (A.paused || !v2)
            return;
          let e4 = t4.relatedTarget;
          null !== e4 && (T(e4) || S(M2.current, { select: true }));
        }, r3 = function(t4) {
          if (document.activeElement === document.body)
            for (let e4 of t4)
              e4.removedNodes.length > 0 && S(v2);
        };
        u(t3, "handleFocusIn"), u(e3, "handleFocusOut"), u(r3, "handleMutations"), document.addEventListener("focusin", t3), document.addEventListener("focusout", e3);
        let n2 = new MutationObserver(r3);
        return v2 && n2.observe(v2, { childList: true, subtree: true }), () => {
          document.removeEventListener("focusin", t3), document.removeEventListener("focusout", e3), n2.disconnect();
        };
      }
    }, [l2, v2, A.paused, T]), n.useEffect(() => {
      if (v2) {
        E.add(A);
        let t3 = document.activeElement;
        if (!v2.contains(t3)) {
          let e3 = new CustomEvent(c, h);
          v2.addEventListener(c, k2), v2.dispatchEvent(e3), e3.defaultPrevented || (y(R(x(v2)), { select: true }), document.activeElement === t3 && S(v2));
        }
        return () => {
          v2.removeEventListener(c, k2);
          let e3 = v2.ownerDocument, r3 = CustomEvent;
          setTimeout(() => {
            let n2 = new r3(d, h);
            v2.addEventListener(d, C2), v2.dispatchEvent(n2), n2.defaultPrevented || S(t3 != null ? t3 : e3.body, { select: true }), v2.removeEventListener(d, C2), E.remove(A);
          }, 0);
        };
      }
    }, [v2, k2, C2, A]);
    let j = n.useCallback((t3) => {
      if (!r2 && !l2 || A.paused)
        return;
      let e3 = "Tab" === t3.key && !t3.altKey && !t3.ctrlKey && !t3.metaKey, n2 = document.activeElement;
      if (e3 && n2) {
        let e4 = t3.currentTarget, [i2, o2] = b(e4);
        i2 && o2 ? t3.shiftKey || n2 !== o2 ? t3.shiftKey && n2 === i2 && (t3.preventDefault(), r2 && S(o2, { select: true })) : (t3.preventDefault(), r2 && S(i2, { select: true })) : n2 === e4 && t3.preventDefault();
      }
    }, [r2, l2, A.paused]);
    return (0, s.jsx)(o.sG.div, { tabIndex: -1, ...m2, ref: P2, onKeyDown: j });
  }, "FocusScope")), p = n.createContext(null);
  function g(t2) {
    let { registry: e2, children: r2 } = t2;
    return e2 ? (0, s.jsx)(p.Provider, { value: e2, children: r2 }) : r2;
  }
  function m() {
    let [t2, e2] = n.useState([]);
    return { nodes: t2, registry: n.useMemo(() => ({ add: u((t3) => e2((e3) => e3.includes(t3) ? e3 : [...e3, t3]), "add"), remove: u((t3) => e2((e3) => e3.filter((e4) => e4 !== t3)), "remove") }), []) };
  }
  function v(t2) {
    let e2 = n.useContext(p);
    n.useEffect(() => {
      if (t2 && e2)
        return e2.add(t2), () => e2.remove(t2);
    }, [t2, e2]);
  }
  function y(t2) {
    let { select: e2 = false } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, r2 = document.activeElement;
    for (let n2 of t2)
      if (S(n2, { select: e2 }), document.activeElement !== r2)
        return;
  }
  function b(t2) {
    let e2 = x(t2);
    return [w(e2, t2), w(e2.reverse(), t2)];
  }
  function x(t2) {
    let e2 = [], r2 = t2.ownerDocument.createTreeWalker(t2, NodeFilter.SHOW_ELEMENT, { acceptNode: u((t3) => {
      let e3 = "INPUT" === t3.tagName && "hidden" === t3.type;
      return t3.disabled || t3.hidden || e3 ? NodeFilter.FILTER_SKIP : t3.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }, "acceptNode") });
    for (; r2.nextNode(); )
      e2.push(r2.currentNode);
    return e2;
  }
  function w(t2, e2) {
    let r2 = "function" == typeof e2.checkVisibility && e2.checkVisibility({ checkVisibilityCSS: true });
    for (let n2 of t2)
      if (!(r2 ? !n2.checkVisibility({ checkVisibilityCSS: true }) : k(n2, { upTo: e2 })))
        return n2;
  }
  function k(t2, e2) {
    let { upTo: r2 } = e2;
    if ("hidden" === getComputedStyle(t2).visibility)
      return true;
    for (; t2 && (void 0 === r2 || t2 !== r2); ) {
      if ("none" === getComputedStyle(t2).display)
        return true;
      t2 = t2.parentElement;
    }
    return false;
  }
  function C(t2) {
    return "INPUT" === t2.tagName && "function" == typeof t2.select;
  }
  function S(t2) {
    var _a;
    let { select: e2 = false } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
    if (t2 && t2.focus) {
      let r2 = ((_a = t2.ownerDocument) != null ? _a : document).activeElement;
      t2.focus({ preventScroll: true }), t2 !== r2 && C(t2) && e2 && t2.select();
    }
  }
  u(g, "FocusScopeBranchProvider"), u(m, "useFocusScopeBranchRegistry"), u(v, "useFocusScopeBranch"), u(y, "focusFirst"), u(b, "getTabbableEdges"), u(x, "getTabbableCandidates"), u(w, "findVisible"), u(k, "isHidden"), u(C, "isSelectableInput"), u(S, "focus");
  var E = M();
  function M() {
    let t2 = [];
    return { add(e2) {
      let r2 = t2[0];
      e2 !== r2 && (r2 == null ? void 0 : r2.pause()), (t2 = P(t2, e2)).unshift(e2);
    }, remove(e2) {
      var _a;
      t2 = P(t2, e2), (_a = t2[0]) == null ? void 0 : _a.resume();
    } };
  }
  function P(t2, e2) {
    let r2 = [...t2], n2 = r2.indexOf(e2);
    return -1 !== n2 && r2.splice(n2, 1), r2;
  }
  function R(t2) {
    return t2.filter((t3) => "A" !== t3.tagName);
  }
  u(M, "createFocusScopesStack"), u(P, "arrayRemove"), u(R, "removeLinks"), r.d(e, { Md: () => v, Rd: () => m, UF: () => g, n1: () => f });
}, PI(t, e, r) {
  var n, i = r("D"), o = r("oH"), a = r("Cu"), s = r("it"), l = r("jD"), u = r("Hd"), c = r("BT"), d = r("KQ"), h = r("Ew"), f = r("FK"), p = r("Ag"), g = r("J"), m = Object.defineProperty, v = (t2, e2) => m(t2, "name", { value: e2, configurable: true }), y = "HoverCard", [b, x] = (0, a.A)(y, [u.Bk]), w = (0, u.Bk)(), [k, C] = b(y), S = v((t2) => {
    let { __scopeHoverCard: e2, children: r2, open: n2, defaultOpen: o2, onOpenChange: a2, openDelay: l2 = 700, closeDelay: c2 = 300 } = t2, d2 = w(e2), h2 = i.useRef(0), f2 = i.useRef(0), p2 = i.useRef(false), m2 = i.useRef(false), [v2, b2] = (0, s.i)({ prop: n2, defaultProp: o2 != null ? o2 : false, onChange: a2, caller: y }), x2 = i.useCallback(() => {
      clearTimeout(f2.current), h2.current = window.setTimeout(() => b2(true), l2);
    }, [l2, b2]), C2 = i.useCallback(() => {
      clearTimeout(h2.current), p2.current || m2.current || (f2.current = window.setTimeout(() => b2(false), c2));
    }, [c2, b2]), S2 = i.useCallback(() => b2(false), [b2]);
    return i.useEffect(() => () => {
      clearTimeout(h2.current), clearTimeout(f2.current);
    }, []), (0, g.jsx)(k, { scope: e2, open: v2, onOpenChange: b2, onOpen: x2, onClose: C2, onDismiss: S2, hasSelectionRef: p2, isPointerDownOnContentRef: m2, children: (0, g.jsx)(u.bL, { ...d2, children: r2 }) });
  }, "HoverCard"), E = i.forwardRef(v(function(t2, e2) {
    let { __scopeHoverCard: r2, ...n2 } = t2, i2 = C("HoverCardTrigger", r2), a2 = w(r2);
    return (0, g.jsx)(u.Mz, { asChild: true, ...a2, children: (0, g.jsx)(h.sG.a, { "data-state": i2.open ? "open" : "closed", ...n2, ref: e2, onPointerEnter: (0, o.mK)(t2.onPointerEnter, D(i2.onOpen)), onPointerLeave: (0, o.mK)(t2.onPointerLeave, D(i2.onClose)), onFocus: (0, o.mK)(t2.onFocus, i2.onOpen), onBlur: (0, o.mK)(t2.onBlur, i2.onClose), onTouchStart: (0, o.mK)(t2.onTouchStart, (t3) => t3.preventDefault()) }) });
  }, "HoverCardTrigger")), M = "HoverCardPortal", [P, R] = b(M, { forceMount: void 0 }), L = v((t2) => {
    let { __scopeHoverCard: e2, forceMount: r2, children: n2, container: i2 } = t2, o2 = C(M, e2);
    return (0, g.jsx)(P, { scope: e2, forceMount: r2, children: (0, g.jsx)(d.C, { present: r2 || o2.open, children: (0, g.jsx)(c.Z, { asChild: true, container: i2, children: n2 }) }) });
  }, "HoverCardPortal"), T = "HoverCardContent", A = i.forwardRef(v(function(t2, e2) {
    let r2 = R(T, t2.__scopeHoverCard), { forceMount: n2 = r2.forceMount, ...i2 } = t2, a2 = C(T, t2.__scopeHoverCard);
    return (0, g.jsx)(d.C, { present: n2 || a2.open, children: (0, g.jsx)(j, { "data-state": a2.open ? "open" : "closed", ...i2, onPointerEnter: (0, o.mK)(t2.onPointerEnter, D(a2.onOpen)), onPointerLeave: (0, o.mK)(t2.onPointerLeave, D(a2.onClose)), ref: e2 }) });
  }, "HoverCardContent")), j = i.forwardRef(v(function(t2, e2) {
    let { __scopeHoverCard: r2, onEscapeKeyDown: a2, onPointerDownOutside: s2, onFocusOutside: c2, onInteractOutside: d2, ...h2 } = t2, m2 = C(T, r2), y2 = w(r2), b2 = i.useRef(null), [x2, k2] = i.useState(null), S2 = (0, l.s)(e2, b2, k2);
    (0, p.Md)(x2);
    let [E2, M2] = i.useState(false);
    return i.useEffect(() => {
      if (E2) {
        let t3 = document.body;
        return n = t3.style.userSelect || t3.style.webkitUserSelect, t3.style.userSelect = "none", t3.style.webkitUserSelect = "none", () => {
          t3.style.userSelect = n, t3.style.webkitUserSelect = n;
        };
      }
    }, [E2]), i.useEffect(() => {
      if (b2.current) {
        let t3 = v(() => {
          M2(false), m2.isPointerDownOnContentRef.current = false, setTimeout(() => {
            var _a;
            ((_a = document.getSelection()) == null ? void 0 : _a.toString()) !== "" && (m2.hasSelectionRef.current = true);
          });
        }, "handlePointerUp");
        return document.addEventListener("pointerup", t3), () => {
          document.removeEventListener("pointerup", t3), m2.hasSelectionRef.current = false, m2.isPointerDownOnContentRef.current = false;
        };
      }
    }, [m2.isPointerDownOnContentRef, m2.hasSelectionRef]), i.useEffect(() => {
      b2.current && O(b2.current).forEach((t3) => t3.setAttribute("tabindex", "-1"));
    }), (0, g.jsx)(f.qW, { asChild: true, disableOutsidePointerEvents: false, onInteractOutside: d2, onEscapeKeyDown: a2, onPointerDownOutside: s2, onFocusOutside: (0, o.mK)(c2, (t3) => {
      t3.preventDefault();
    }), onDismiss: m2.onDismiss, children: (0, g.jsx)(u.UC, { ...y2, ...h2, onPointerDown: (0, o.mK)(h2.onPointerDown, (t3) => {
      t3.currentTarget.contains(t3.target) && M2(true), m2.hasSelectionRef.current = false, m2.isPointerDownOnContentRef.current = true;
    }), ref: S2, style: { ...h2.style, userSelect: E2 ? "text" : void 0, WebkitUserSelect: E2 ? "text" : void 0, "--radix-hover-card-content-transform-origin": "var(--radix-popper-transform-origin)", "--radix-hover-card-content-available-width": "var(--radix-popper-available-width)", "--radix-hover-card-content-available-height": "var(--radix-popper-available-height)", "--radix-hover-card-trigger-width": "var(--radix-popper-anchor-width)", "--radix-hover-card-trigger-height": "var(--radix-popper-anchor-height)" } }) });
  }, "HoverCardContentImpl"));
  function D(t2) {
    return (e2) => "touch" === e2.pointerType ? void 0 : t2();
  }
  function O(t2) {
    let e2 = [], r2 = document.createTreeWalker(t2, NodeFilter.SHOW_ELEMENT, { acceptNode: v((t3) => t3.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP, "acceptNode") });
    for (; r2.nextNode(); )
      e2.push(r2.currentNode);
    return e2;
  }
  v(D, "excludeTouch"), v(O, "getTabbableNodes"), r.d(e, { UC: () => A, ZL: () => L, bL: () => S, l9: () => E });
}, zs(t, e, r) {
  var n, i = r("D"), o = r("sP"), a = Object.defineProperty, s = (n || (n = r.t(i, 2)))[" useId ".trim().toString()] || (() => void 0), l = 0;
  function u(t2) {
    let [e2, r2] = i.useState(s());
    return (0, o.N)(() => {
      t2 || r2((t3) => t3 != null ? t3 : String(l++));
    }, [t2]), t2 || (e2 ? `radix-${e2}` : "");
  }
  a(u, "name", { value: "useId", configurable: true }), r.d(e, { B: () => u });
}, z1(t, e, r) {
  var n = r("D"), i = r("oH"), o = r("x4"), a = r("jD"), s = r("Cu"), l = r("e6"), u = r("FK"), c = r("gT"), d = r("Ag"), h = r("zs"), f = r("Hd"), p = r("BT"), g = r("KQ"), m = r("Ew"), v = r("ZZ"), y = r("kj"), b = r("FKd"), x = r("Dg"), w = r("Ir"), k = r("J"), C = Object.defineProperty, S = (t2, e2) => C(t2, "name", { value: e2, configurable: true }), E = ["Enter", " "], M = ["ArrowUp", "PageDown", "End"], P = ["ArrowDown", "PageUp", "Home", ...M], R = { ltr: [...E, "ArrowRight"], rtl: [...E, "ArrowLeft"] }, L = { ltr: ["ArrowLeft"], rtl: ["ArrowRight"] }, T = "Menu", [A, j, D] = (0, o.N)(T), [O, I] = (0, s.A)(T, [D, f.Bk, v.RG]), _ = (0, f.Bk)(), F = (0, v.RG)(), [B, V] = O(T), [z, H] = O(T), N = S((t2) => {
    let { __scopeMenu: e2, open: r2 = false, children: i2, dir: o2, onOpenChange: a2, modal: s2 = true } = t2, u2 = _(e2), [c2, d2] = n.useState(null), h2 = n.useRef(false), p2 = (0, b.c)(a2), g2 = (0, l.jH)(o2);
    return n.useEffect(() => {
      let t3 = S(() => {
        h2.current = true, document.addEventListener("pointerdown", e3, { capture: true, once: true }), document.addEventListener("pointermove", e3, { capture: true, once: true });
      }, "handleKeyDown"), e3 = S(() => h2.current = false, "handlePointer");
      return document.addEventListener("keydown", t3, { capture: true }), () => {
        document.removeEventListener("keydown", t3, { capture: true }), document.removeEventListener("pointerdown", e3, { capture: true }), document.removeEventListener("pointermove", e3, { capture: true });
      };
    }, []), n.useEffect(() => {
      if (!r2)
        return;
      let t3 = S(() => p2(false), "handleBlur");
      return window.addEventListener("blur", t3), () => window.removeEventListener("blur", t3);
    }, [r2, p2]), (0, k.jsx)(f.bL, { ...u2, children: (0, k.jsx)(B, { scope: e2, open: r2, onOpenChange: p2, content: c2, onContentChange: d2, children: (0, k.jsx)(z, { scope: e2, onClose: n.useCallback(() => p2(false), [p2]), isUsingKeyboardRef: h2, dir: g2, modal: s2, children: i2 }) }) });
  }, "Menu"), U = n.forwardRef(S(function(t2, e2) {
    let { __scopeMenu: r2, ...n2 } = t2, i2 = _(r2);
    return (0, k.jsx)(f.Mz, { ...i2, ...n2, ref: e2 });
  }, "MenuAnchor")), W = "MenuPortal", [K, $] = O(W, { forceMount: void 0 }), G = S((t2) => {
    let { __scopeMenu: e2, forceMount: r2, children: n2, container: i2 } = t2, o2 = V(W, e2);
    return (0, k.jsx)(K, { scope: e2, forceMount: r2, children: (0, k.jsx)(g.C, { present: r2 || o2.open, children: (0, k.jsx)(p.Z, { asChild: true, container: i2, children: n2 }) }) });
  }, "MenuPortal"), q = "MenuContent", [Q, Z] = O(q), X = n.forwardRef(S(function(t2, e2) {
    let r2 = $(q, t2.__scopeMenu), { forceMount: n2 = r2.forceMount, ...i2 } = t2, o2 = V(q, t2.__scopeMenu), a2 = H(q, t2.__scopeMenu);
    return (0, k.jsx)(A.Provider, { scope: t2.__scopeMenu, children: (0, k.jsx)(g.C, { present: n2 || o2.open, children: (0, k.jsx)(A.Slot, { scope: t2.__scopeMenu, children: a2.modal ? (0, k.jsx)(Y, { ...i2, ref: e2 }) : (0, k.jsx)(J, { ...i2, ref: e2 }) }) }) });
  }, "MenuContent")), Y = n.forwardRef(S(function(t2, e2) {
    let r2 = V(q, t2.__scopeMenu), o2 = n.useRef(null), s2 = (0, a.s)(e2, o2);
    return n.useEffect(() => {
      let t3 = o2.current;
      if (t3)
        return (0, x.Eq)(t3);
    }, []), (0, k.jsx)(te, { ...t2, ref: s2, trapFocus: r2.open, disableOutsidePointerEvents: r2.open, disableOutsideScroll: true, onFocusOutside: (0, i.mK)(t2.onFocusOutside, (t3) => t3.preventDefault(), { checkForDefaultPrevented: false }), onDismiss: () => r2.onOpenChange(false) });
  }, "MenuRootContentModal")), J = n.forwardRef(S(function(t2, e2) {
    let r2 = V(q, t2.__scopeMenu);
    return (0, k.jsx)(te, { ...t2, ref: e2, trapFocus: false, disableOutsidePointerEvents: false, disableOutsideScroll: false, onDismiss: () => r2.onOpenChange(false) });
  }, "MenuRootContentNonModal")), tt = (0, y.TL)("MenuContent.ScrollLock"), te = n.forwardRef(S(function(t2, e2) {
    let { __scopeMenu: r2, loop: o2 = false, trapFocus: s2, onOpenAutoFocus: l2, onCloseAutoFocus: h2, disableOutsidePointerEvents: p2, onEntryFocus: g2, onEscapeKeyDown: m2, onPointerDownOutside: y2, onFocusOutside: b2, onInteractOutside: x2, onDismiss: C2, disableOutsideScroll: E2, ...R2 } = t2, L2 = V(q, r2), T2 = H(q, r2), A2 = _(r2), D2 = F(r2), O2 = j(r2), [I2, B2] = n.useState(null), z2 = n.useRef(null), [N2, U2] = n.useState(null);
    (0, d.Md)(N2);
    let { nodes: W2, registry: K2 } = (0, d.Rd)(), $2 = !!(s2 || E2), G2 = (0, a.s)(e2, z2, L2.onContentChange, U2), Z2 = n.useRef(0), X2 = n.useRef(""), Y2 = n.useRef(0), J2 = n.useRef(null), te2 = n.useRef("right"), tr2 = n.useRef(0), tn2 = n.useMemo(() => E2 ? [z2, ...W2.map((t3) => ({ current: t3 }))] : [], [z2, W2, E2]), ti2 = E2 ? w.A : n.Fragment, to2 = S((t3) => {
      var _a, _b;
      let e3 = X2.current + t3, r3 = O2().filter((t4) => !t4.disabled), n2 = document.activeElement, i2 = (_a = r3.find((t4) => t4.ref.current === n2)) == null ? void 0 : _a.textValue, o3 = tS(r3.map((t4) => t4.textValue), e3, i2), a2 = (_b = r3.find((t4) => t4.textValue === o3)) == null ? void 0 : _b.ref.current;
      function s3(t4) {
        X2.current = t4, window.clearTimeout(Z2.current), "" !== t4 && (Z2.current = window.setTimeout(() => s3(""), 1e3));
      }
      S(s3, "updateSearch"), s3(e3), a2 && setTimeout(() => a2.focus());
    }, "handleTypeaheadSearch");
    n.useEffect(() => () => window.clearTimeout(Z2.current), []), (0, c.Oh)();
    let ta2 = n.useCallback((t3) => {
      var _a, _b;
      return te2.current === ((_a = J2.current) == null ? void 0 : _a.side) && tM(t3, (_b = J2.current) == null ? void 0 : _b.area);
    }, []);
    return (0, k.jsx)(Q, { scope: r2, searchRef: X2, onItemEnter: n.useCallback((t3) => {
      ta2(t3) && t3.preventDefault();
    }, [ta2]), onItemLeave: n.useCallback((t3) => {
      var _a;
      ta2(t3) || ((_a = z2.current) == null ? void 0 : _a.focus(), B2(null));
    }, [ta2]), onTriggerLeave: n.useCallback((t3) => {
      ta2(t3) && t3.preventDefault();
    }, [ta2]), pointerGraceTimerRef: Y2, onPointerGraceIntentChange: n.useCallback((t3) => {
      J2.current = t3;
    }, []), children: (0, k.jsx)(d.UF, { registry: $2 ? K2 : null, children: (0, k.jsx)(ti2, { ...E2 ? { as: tt, allowPinchZoom: true, shards: tn2 } : void 0, children: (0, k.jsx)(d.n1, { asChild: true, trapped: s2, branches: W2, onMountAutoFocus: (0, i.mK)(l2, (t3) => {
      var _a;
      t3.preventDefault(), (_a = z2.current) == null ? void 0 : _a.focus({ preventScroll: true });
    }), onUnmountAutoFocus: h2, children: (0, k.jsx)(u.qW, { asChild: true, disableOutsidePointerEvents: p2, onEscapeKeyDown: m2, onPointerDownOutside: y2, onFocusOutside: b2, onInteractOutside: x2, onDismiss: C2, children: (0, k.jsx)(v.bL, { asChild: true, ...D2, dir: T2.dir, orientation: "vertical", loop: o2, currentTabStopId: I2, onCurrentTabStopIdChange: B2, onEntryFocus: (0, i.mK)(g2, (t3) => {
      T2.isUsingKeyboardRef.current || t3.preventDefault();
    }), preventScrollOnEntryFocus: true, children: (0, k.jsx)(f.UC, { role: "menu", "aria-orientation": "vertical", "data-state": tx(L2.open), "data-radix-menu-content": "", dir: T2.dir, ...A2, ...R2, ref: G2, style: { outline: "none", ...R2.style }, onKeyDown: (0, i.mK)(R2.onKeyDown, (t3) => {
      let e3 = t3.target.closest("[data-radix-menu-content]") === t3.currentTarget, r3 = t3.ctrlKey || t3.altKey || t3.metaKey, n2 = 1 === t3.key.length;
      e3 && ("Tab" === t3.key && t3.preventDefault(), !r3 && n2 && to2(t3.key));
      let i2 = z2.current;
      if (t3.target !== i2 || !P.includes(t3.key))
        return;
      t3.preventDefault();
      let o3 = O2().filter((t4) => !t4.disabled).map((t4) => t4.ref.current);
      M.includes(t3.key) && o3.reverse(), tk(o3);
    }), onBlur: (0, i.mK)(t2.onBlur, (t3) => {
      t3.currentTarget.contains(t3.target) || (window.clearTimeout(Z2.current), X2.current = "");
    }), onPointerMove: (0, i.mK)(t2.onPointerMove, tP((t3) => {
      let e3 = t3.target, r3 = tr2.current !== t3.clientX;
      t3.currentTarget.contains(e3) && r3 && (te2.current = t3.clientX > tr2.current ? "right" : "left", tr2.current = t3.clientX);
    })) }) }) }) }) }) }) });
  }, "MenuContentImpl")), tr = n.forwardRef(S(function(t2, e2) {
    let { __scopeMenu: r2, ...n2 } = t2;
    return (0, k.jsx)(m.sG.div, { role: "group", ...n2, ref: e2 });
  }, "MenuGroup")), tn = n.forwardRef(S(function(t2, e2) {
    let { __scopeMenu: r2, ...n2 } = t2;
    return (0, k.jsx)(m.sG.div, { ...n2, ref: e2 });
  }, "MenuLabel")), ti = "MenuItem", to = "menu.itemSelect", ta = n.forwardRef(S(function(t2, e2) {
    let { disabled: r2 = false, onSelect: o2, ...s2 } = t2, l2 = n.useRef(null), u2 = H(ti, t2.__scopeMenu), c2 = Z(ti, t2.__scopeMenu), d2 = (0, a.s)(e2, l2), h2 = n.useRef(false), f2 = S(() => {
      let t3 = l2.current;
      if (!r2 && t3) {
        let e3 = new CustomEvent(to, { bubbles: true, cancelable: true });
        t3.addEventListener(to, (t4) => o2 == null ? void 0 : o2(t4), { once: true }), (0, m.hO)(t3, e3), e3.defaultPrevented ? h2.current = false : u2.onClose();
      }
    }, "handleSelect");
    return (0, k.jsx)(ts, { ...s2, ref: d2, disabled: r2, onClick: (0, i.mK)(t2.onClick, f2), onPointerDown: (e3) => {
      var _a;
      (_a = t2.onPointerDown) == null ? void 0 : _a.call(t2, e3), h2.current = true;
    }, onPointerUp: (0, i.mK)(t2.onPointerUp, (t3) => {
      var _a;
      h2.current || ((_a = t3.currentTarget) == null ? void 0 : _a.click());
    }), onKeyDown: (0, i.mK)(t2.onKeyDown, (t3) => {
      r2 || t3.target !== t3.currentTarget || ("" === c2.searchRef.current || " " !== t3.key) && E.includes(t3.key) && (t3.currentTarget.click(), t3.preventDefault());
    }) });
  }, "MenuItem")), ts = n.forwardRef(S(function(t2, e2) {
    let { __scopeMenu: r2, disabled: o2 = false, textValue: s2, ...l2 } = t2, u2 = Z(ti, r2), c2 = F(r2), d2 = n.useRef(null), h2 = (0, a.s)(e2, d2), [f2, p2] = n.useState(false), [g2, y2] = n.useState("");
    return n.useEffect(() => {
      var _a;
      let t3 = d2.current;
      t3 && y2(((_a = t3.textContent) != null ? _a : "").trim());
    }, [l2.children]), (0, k.jsx)(A.ItemSlot, { scope: r2, disabled: o2, textValue: s2 != null ? s2 : g2, children: (0, k.jsx)(v.q7, { asChild: true, ...c2, focusable: !o2, children: (0, k.jsx)(m.sG.div, { role: "menuitem", "data-highlighted": f2 ? "" : void 0, "aria-disabled": o2 || void 0, "data-disabled": o2 ? "" : void 0, ...l2, ref: h2, onPointerMove: (0, i.mK)(t2.onPointerMove, tP((t3) => {
      o2 ? u2.onItemLeave(t3) : (u2.onItemEnter(t3), t3.defaultPrevented || t3.currentTarget.focus({ preventScroll: true }));
    })), onPointerLeave: (0, i.mK)(t2.onPointerLeave, tP((t3) => u2.onItemLeave(t3))), onFocus: (0, i.mK)(t2.onFocus, () => p2(true)), onBlur: (0, i.mK)(t2.onBlur, () => p2(false)) }) }) });
  }, "MenuItemImpl")), [tl, tu] = O("MenuRadioGroup", { value: void 0, onValueChange: S(() => {
  }, "onValueChange") }), [tc, td] = O("MenuItemIndicator", { checked: false }), th = n.forwardRef(S(function(t2, e2) {
    let { __scopeMenu: r2, ...n2 } = t2;
    return (0, k.jsx)(m.sG.div, { role: "separator", "aria-orientation": "horizontal", ...n2, ref: e2 });
  }, "MenuSeparator")), tf = "MenuSub", [tp, tg] = O(tf), tm = S((t2) => {
    let { __scopeMenu: e2, children: r2, open: i2 = false, onOpenChange: o2 } = t2, a2 = V(tf, e2), s2 = _(e2), [l2, u2] = n.useState(null), [c2, d2] = n.useState(null), p2 = (0, b.c)(o2);
    return n.useEffect(() => (false === a2.open && p2(false), () => p2(false)), [a2.open, p2]), (0, k.jsx)(f.bL, { ...s2, children: (0, k.jsx)(B, { scope: e2, open: i2, onOpenChange: p2, content: c2, onContentChange: d2, children: (0, k.jsx)(tp, { scope: e2, contentId: (0, h.B)(), triggerId: (0, h.B)(), trigger: l2, onTriggerChange: u2, children: r2 }) }) });
  }, "MenuSub"), tv = "MenuSubTrigger", ty = n.forwardRef(S(function(t2, e2) {
    let r2 = V(tv, t2.__scopeMenu), o2 = H(tv, t2.__scopeMenu), s2 = tg(tv, t2.__scopeMenu), l2 = Z(tv, t2.__scopeMenu), u2 = n.useRef(null), { pointerGraceTimerRef: c2, onPointerGraceIntentChange: d2 } = l2, h2 = { __scopeMenu: t2.__scopeMenu }, f2 = n.useCallback(() => {
      u2.current && window.clearTimeout(u2.current), u2.current = null;
    }, []);
    n.useEffect(() => f2, [f2]), n.useEffect(() => {
      let t3 = c2.current;
      return () => {
        window.clearTimeout(t3), d2(null);
      };
    }, [c2, d2]);
    let p2 = (0, a.s)(e2, s2.onTriggerChange);
    return (0, k.jsx)(U, { asChild: true, ...h2, children: (0, k.jsx)(ts, { id: s2.triggerId, "aria-haspopup": "menu", "aria-expanded": r2.open, "aria-controls": r2.open ? s2.contentId : void 0, "data-state": tx(r2.open), ...t2, ref: p2, onClick: (e3) => {
      var _a;
      (_a = t2.onClick) == null ? void 0 : _a.call(t2, e3), t2.disabled || e3.defaultPrevented || (e3.currentTarget.focus(), r2.open || r2.onOpenChange(true));
    }, onPointerMove: (0, i.mK)(t2.onPointerMove, tP((e3) => {
      l2.onItemEnter(e3), !e3.defaultPrevented && (t2.disabled || r2.open || u2.current || (l2.onPointerGraceIntentChange(null), u2.current = window.setTimeout(() => {
        r2.onOpenChange(true), f2();
      }, 100)));
    })), onPointerLeave: (0, i.mK)(t2.onPointerLeave, tP((t3) => {
      var _a, _b;
      f2();
      let e3 = (_a = r2.content) == null ? void 0 : _a.getBoundingClientRect();
      if (e3) {
        let n2 = (_b = r2.content) == null ? void 0 : _b.dataset.side, i2 = "right" === n2, o3 = e3[i2 ? "left" : "right"], a2 = e3[i2 ? "right" : "left"];
        l2.onPointerGraceIntentChange({ area: [{ x: t3.clientX + (i2 ? -5 : 5), y: t3.clientY }, { x: o3, y: e3.top }, { x: a2, y: e3.top }, { x: a2, y: e3.bottom }, { x: o3, y: e3.bottom }], side: n2 }), window.clearTimeout(c2.current), c2.current = window.setTimeout(() => l2.onPointerGraceIntentChange(null), 300);
      } else {
        if (l2.onTriggerLeave(t3), t3.defaultPrevented)
          return;
        l2.onPointerGraceIntentChange(null);
      }
    })), onKeyDown: (0, i.mK)(t2.onKeyDown, (e3) => {
      var _a;
      t2.disabled || e3.target !== e3.currentTarget || ("" === l2.searchRef.current || " " !== e3.key) && R[o2.dir].includes(e3.key) && (r2.onOpenChange(true), (_a = r2.content) == null ? void 0 : _a.focus(), e3.preventDefault());
    }) }) });
  }, "MenuSubTrigger")), tb = n.forwardRef(S(function(t2, e2) {
    let r2 = $(q, t2.__scopeMenu), { forceMount: o2 = r2.forceMount, align: s2 = "start", ...l2 } = t2, u2 = V(q, t2.__scopeMenu), c2 = H(q, t2.__scopeMenu), d2 = tg("MenuSubContent", t2.__scopeMenu), h2 = n.useRef(null), f2 = (0, a.s)(e2, h2);
    return (0, k.jsx)(A.Provider, { scope: t2.__scopeMenu, children: (0, k.jsx)(g.C, { present: o2 || u2.open, children: (0, k.jsx)(A.Slot, { scope: t2.__scopeMenu, children: (0, k.jsx)(te, { id: d2.contentId, "aria-labelledby": d2.triggerId, ...l2, ref: f2, align: s2, side: "rtl" === c2.dir ? "left" : "right", disableOutsidePointerEvents: false, disableOutsideScroll: false, trapFocus: false, onOpenAutoFocus: (t3) => {
      var _a;
      c2.isUsingKeyboardRef.current && ((_a = h2.current) == null ? void 0 : _a.focus()), t3.preventDefault();
    }, onCloseAutoFocus: (t3) => t3.preventDefault(), onFocusOutside: (0, i.mK)(t2.onFocusOutside, (t3) => {
      t3.target !== d2.trigger && u2.onOpenChange(false);
    }), onEscapeKeyDown: (0, i.mK)(t2.onEscapeKeyDown, (t3) => {
      c2.onClose(), t3.preventDefault();
    }), onKeyDown: (0, i.mK)(t2.onKeyDown, (t3) => {
      var _a;
      let e3 = t3.currentTarget.contains(t3.target), r3 = L[c2.dir].includes(t3.key);
      e3 && r3 && (u2.onOpenChange(false), (_a = d2.trigger) == null ? void 0 : _a.focus(), t3.preventDefault());
    }) }) }) }) });
  }, "MenuSubContent"));
  function tx(t2) {
    return t2 ? "open" : "closed";
  }
  function tw(t2) {
    return "indeterminate" === t2;
  }
  function tk(t2) {
    let e2 = document.activeElement;
    for (let r2 of t2)
      if (r2 === e2 || (r2.focus(), document.activeElement !== e2))
        return;
  }
  function tC(t2, e2) {
    return t2.map((r2, n2) => t2[(e2 + n2) % t2.length]);
  }
  function tS(t2, e2, r2) {
    let n2 = e2.length > 1 && Array.from(e2).every((t3) => t3 === e2[0]) ? e2[0] : e2, i2 = r2 ? t2.indexOf(r2) : -1, o2 = tC(t2, Math.max(i2, 0));
    1 === n2.length && (o2 = o2.filter((t3) => t3 !== r2));
    let a2 = o2.find((t3) => t3.toLowerCase().startsWith(n2.toLowerCase()));
    return a2 !== r2 ? a2 : void 0;
  }
  function tE(t2, e2) {
    let { x: r2, y: n2 } = t2, i2 = false;
    for (let t3 = 0, o2 = e2.length - 1; t3 < e2.length; o2 = t3++) {
      let a2 = e2[t3], s2 = e2[o2], l2 = a2.x, u2 = a2.y, c2 = s2.x, d2 = s2.y;
      u2 > n2 != d2 > n2 && r2 < (c2 - l2) * (n2 - u2) / (d2 - u2) + l2 && (i2 = !i2);
    }
    return i2;
  }
  function tM(t2, e2) {
    return !!e2 && tE({ x: t2.clientX, y: t2.clientY }, e2);
  }
  function tP(t2) {
    return (e2) => "mouse" === e2.pointerType ? t2(e2) : void 0;
  }
  S(tx, "getOpenState"), S(tw, "isIndeterminate"), S(function(t2) {
    return tw(t2) ? "indeterminate" : t2 ? "checked" : "unchecked";
  }, "getCheckedState"), S(tk, "focusFirst"), S(tC, "wrapArray"), S(tS, "getNextMatch"), S(tE, "isPointInPolygon"), S(tM, "isPointerInGraceArea"), S(tP, "whenMouse"), r.d(e, { G5: () => tb, JU: () => tn, Mz: () => U, Pb: () => tm, UC: () => X, UE: () => I, YJ: () => tr, ZL: () => G, ZP: () => ty, bL: () => N, q7: () => ta, wv: () => th });
}, Xt(t, e, r) {
  var n = r("D"), i = r("S6"), o = r("zy"), a = r("oH"), s = r("it"), l = r("Ew"), u = r("jD"), c = r("zs"), d = r("TO"), h = r("df"), f = r("Cu"), p = r("J"), g = Object.defineProperty, m = (t2, e2) => g(t2, "name", { value: e2, configurable: true }), v = "PasswordToggleField", [y] = (0, f.A)(v), [b, x] = y(v), w = { clickTriggered: false, selectionStart: null, selectionEnd: null }, k = m((t2) => {
    let { __scopePasswordToggleField: e2, ...r2 } = t2, i2 = (0, c.B)(r2.id), a2 = `${i2}-input`, [l2, u2] = n.useState(a2), d2 = l2 != null ? l2 : a2, h2 = n.useCallback((t3) => u2(null != t3 ? String(t3) : null), []), { visible: f2, defaultVisible: g2, children: m2 } = r2, y2 = r2.onVisibilityChange, x2 = false;
    !y2 && "onVisiblityChange" in r2 && "function" == typeof r2.onVisiblityChange ? (x2 = true, y2 = r2.onVisiblityChange) : y2 = r2.onVisibilityChange, o.D && n.useEffect(() => {
      x2 && console.warn("PasswordToggleField: The misspelled `onVisiblityChange` prop has been removed. Please use `onVisibilityChange` instead.");
    }, [x2]);
    let [k2 = false, C2] = (0, s.i)({ caller: v, prop: f2, defaultProp: g2 != null ? g2 : false, onChange: y2 }), S2 = n.useRef(null), E2 = n.useRef(w);
    return (0, p.jsx)(b, { scope: e2, inputId: d2, inputRef: S2, setVisible: C2, syncInputId: h2, visible: k2, focusState: E2, children: m2 });
  }, "PasswordToggleField"), C = v + "Input", S = n.forwardRef(m(function(t2, e2) {
    let { __scopePasswordToggleField: r2, autoComplete: i2 = "current-password", autoCapitalize: o2 = "off", spellCheck: s2 = false, id: c2, ...d2 } = t2, { visible: f2, inputRef: g2, inputId: m2, syncInputId: v2, setVisible: y2, focusState: b2 } = x(C, r2);
    n.useEffect(() => {
      v2(c2);
    }, [c2, v2]);
    let w2 = (0, h.J)(y2);
    return n.useEffect(() => {
      let t3 = g2.current, e3 = t3 == null ? void 0 : t3.form;
      if (!e3)
        return;
      let r3 = new AbortController();
      return e3.addEventListener("reset", (t4) => {
        t4.defaultPrevented || w2(false);
      }, { signal: r3.signal }), e3.addEventListener("submit", () => {
        w2(false);
      }, { signal: r3.signal }), () => {
        r3.abort();
      };
    }, [g2]), (0, p.jsx)(l.sG.input, { ...d2, id: c2 != null ? c2 : m2, autoCapitalize: o2, autoComplete: i2, ref: (0, u.s)(e2, g2), spellCheck: s2, type: f2 ? "text" : "password", onBlur: (0, a.mK)(d2.onBlur, (t3) => {
      let { selectionStart: e3, selectionEnd: r3 } = t3.currentTarget;
      b2.current.selectionStart = e3, b2.current.selectionEnd = r3;
    }) });
  }, "PasswordToggleFieldInput")), E = v + "Toggle", M = n.forwardRef(m(function(t2, e2) {
    let { __scopePasswordToggleField: r2, onClick: o2, onPointerDown: s2, onPointerCancel: c2, onPointerUp: h2, onFocus: f2, children: g2, "aria-label": v2, "aria-controls": y2, "aria-hidden": b2, tabIndex: k2, ...C2 } = t2, { setVisible: S2, visible: M2, inputRef: P2, inputId: R2, focusState: T } = x(E, r2), [A, j] = n.useState(void 0), D = n.useRef(null), O = (0, u.s)(e2, D), I = (0, d.z)();
    n.useEffect(() => {
      let t3 = D.current;
      if (!t3 || v2)
        return void j(void 0);
      let e3 = M2 ? "Hide password" : "Show password";
      function r3(t4) {
        j(t4 ? void 0 : e3);
      }
      m(r3, "checkForInnerTextLabel"), r3(t3.textContent);
      let n2 = new MutationObserver((e4) => {
        let n3;
        for (let r4 of e4)
          "characterData" === r4.type && t3.textContent && (n3 = t3.textContent);
        r3(n3);
      });
      return n2.observe(t3, { characterData: true, subtree: true }), () => {
        n2.disconnect();
      };
    }, [M2, v2]);
    let _ = v2 || A;
    return I ? y2 != null ? y2 : y2 = R2 : (b2 != null ? b2 : b2 = true, k2 != null ? k2 : k2 = -1), n.useEffect(() => {
      var _a, _b;
      let t3 = m(() => {
      }, "cleanup"), e3 = ((_b = (_a = D.current) == null ? void 0 : _a.ownerDocument) == null ? void 0 : _b.defaultView) || window, r3 = m(() => T.current.clickTriggered = false, "reset"), n2 = m(() => t3 = L(e3, r3), "handlePointerUp");
      return e3.addEventListener("pointerup", n2), () => {
        t3(), e3.removeEventListener("pointerup", n2);
      };
    }, [T]), (0, p.jsx)(l.sG.button, { "aria-controls": y2, "aria-hidden": b2, "aria-label": _, ref: O, id: R2, ...C2, onPointerDown: (0, a.mK)(s2, () => {
      T.current.clickTriggered = true;
    }), onPointerCancel: (t3) => {
      c2 == null ? void 0 : c2(t3), T.current = w;
    }, onClick: (t3) => {
      if (o2 == null ? void 0 : o2(t3), t3.defaultPrevented) {
        T.current = w;
        return;
      }
      if ((0, i.flushSync)(() => {
        S2((t4) => !t4);
      }), T.current.clickTriggered) {
        let t4 = P2.current;
        if (t4) {
          let { selectionStart: e3, selectionEnd: r3 } = T.current;
          t4.focus(), (null !== e3 || null !== r3) && requestAnimationFrame(() => {
            t4.ownerDocument.activeElement === t4 && (t4.selectionStart = e3, t4.selectionEnd = r3);
          });
        }
      }
      T.current = w;
    }, onPointerUp: (t3) => {
      h2 == null ? void 0 : h2(t3), setTimeout(() => {
        T.current = w;
      }, 50);
    }, type: "button", children: g2 });
  }, "PasswordToggleFieldToggle")), P = v + "Icon", R = n.forwardRef(m(function(t2, e2) {
    let { __scopePasswordToggleField: r2, children: n2, ...i2 } = t2, { visible: o2 } = x(P, r2), { visible: a2, hidden: s2, ...u2 } = i2;
    return (0, p.jsx)(l.sG.svg, { ...u2, ref: e2, "aria-hidden": true, asChild: true, children: o2 ? a2 : s2 });
  }, "PasswordToggleFieldIcon"));
  function L(t2, e2, r2) {
    if (t2.requestIdleCallback) {
      let n3 = t2.requestIdleCallback(e2, r2);
      return () => {
        t2.cancelIdleCallback(n3);
      };
    }
    let n2 = Date.now(), i2 = t2.setTimeout(() => {
      e2({ didTimeout: false, timeRemaining: m(() => Math.max(0, 50 - (Date.now() - n2)), "timeRemaining") });
    }, 1);
    return () => {
      t2.clearTimeout(i2);
    };
  }
  m(L, "requestIdleCallback"), r.d(e, { In: () => R, bL: () => k, lM: () => M, pd: () => S });
}, XA(t, e, r) {
  var n = r("D"), i = r("oH"), o = r("jD"), a = r("Cu"), s = r("FK"), l = r("gT"), u = r("Ag"), c = r("zs"), d = r("Hd"), h = r("BT"), f = r("KQ"), p = r("Ew"), g = r("kj"), m = r("it"), v = r("Dg"), y = r("Ir"), b = r("J"), x = Object.defineProperty, w = (t2, e2) => x(t2, "name", { value: e2, configurable: true }), k = "Popover", [C, S] = (0, a.A)(k, [d.Bk]), E = (0, d.Bk)(), [M, P] = C(k), R = w((t2) => {
    let { __scopePopover: e2, children: r2, open: i2, defaultOpen: o2, onOpenChange: a2, modal: s2 = false } = t2, l2 = E(e2), u2 = n.useRef(null), [h2, f2] = n.useState(false), [p2, g2] = n.useState(0), [v2, y2] = n.useState(0), [x2, w2] = (0, m.i)({ prop: i2, defaultProp: o2 != null ? o2 : false, onChange: a2, caller: k });
    return (0, b.jsx)(d.bL, { ...l2, children: (0, b.jsx)(M, { scope: e2, contentId: (0, c.B)(), titleId: (0, c.B)(), descriptionId: (0, c.B)(), titlePresent: p2 > 0, descriptionPresent: v2 > 0, setTitleCount: g2, setDescriptionCount: y2, triggerRef: u2, open: x2, onOpenChange: w2, onOpenToggle: n.useCallback(() => w2((t3) => !t3), [w2]), hasCustomAnchor: h2, onCustomAnchorAdd: n.useCallback(() => f2(true), []), onCustomAnchorRemove: n.useCallback(() => f2(false), []), modal: s2, children: r2 }) });
  }, "Popover"), L = n.forwardRef(w(function(t2, e2) {
    let { __scopePopover: r2, ...n2 } = t2, a2 = P("PopoverTrigger", r2), s2 = E(r2), l2 = (0, o.s)(e2, a2.triggerRef), u2 = (0, b.jsx)(p.sG.button, { type: "button", "aria-haspopup": "dialog", "aria-expanded": a2.open, "aria-controls": a2.open ? a2.contentId : void 0, "data-state": z(a2.open), ...n2, ref: l2, onClick: (0, i.mK)(t2.onClick, a2.onOpenToggle) });
    return a2.hasCustomAnchor ? u2 : (0, b.jsx)(d.Mz, { asChild: true, ...s2, children: u2 });
  }, "PopoverTrigger")), T = "PopoverPortal", [A, j] = C(T, { forceMount: void 0 }), D = w((t2) => {
    let { __scopePopover: e2, forceMount: r2, children: n2, container: i2 } = t2, o2 = P(T, e2);
    return (0, b.jsx)(A, { scope: e2, forceMount: r2, children: (0, b.jsx)(f.C, { present: r2 || o2.open, children: (0, b.jsx)(h.Z, { asChild: true, container: i2, children: n2 }) }) });
  }, "PopoverPortal"), O = "PopoverContent", I = n.forwardRef(w(function(t2, e2) {
    let r2 = j(O, t2.__scopePopover), { forceMount: n2 = r2.forceMount, ...i2 } = t2, o2 = P(O, t2.__scopePopover);
    return (0, b.jsx)(f.C, { present: n2 || o2.open, children: o2.modal ? (0, b.jsx)(F, { ...i2, ref: e2 }) : (0, b.jsx)(B, { ...i2, ref: e2 }) });
  }, "PopoverContent")), _ = (0, g.TL)("PopoverContent.RemoveScroll"), F = n.forwardRef(w(function(t2, e2) {
    let r2 = P(O, t2.__scopePopover), a2 = n.useRef(null), s2 = (0, o.s)(e2, a2), l2 = n.useRef(false), { nodes: c2, registry: d2 } = (0, u.Rd)();
    return n.useEffect(() => {
      let t3 = a2.current;
      if (t3)
        return (0, v.Eq)(t3);
    }, []), (0, b.jsx)(y.A, { as: _, allowPinchZoom: true, shards: n.useMemo(() => [a2, ...c2.map((t3) => ({ current: t3 }))], [a2, c2]), children: (0, b.jsx)(V, { ...t2, ref: s2, branchNodes: c2, branchRegistry: d2, trapFocus: r2.open, disableOutsidePointerEvents: true, onCloseAutoFocus: (0, i.mK)(t2.onCloseAutoFocus, (t3) => {
      var _a;
      t3.preventDefault(), l2.current || ((_a = r2.triggerRef.current) == null ? void 0 : _a.focus());
    }), onPointerDownOutside: (0, i.mK)(t2.onPointerDownOutside, (t3) => {
      let e3 = t3.detail.originalEvent, r3 = 0 === e3.button && true === e3.ctrlKey;
      l2.current = 2 === e3.button || r3;
    }, { checkForDefaultPrevented: false }), onFocusOutside: (0, i.mK)(t2.onFocusOutside, (t3) => t3.preventDefault(), { checkForDefaultPrevented: false }) }) });
  }, "PopoverContentModal")), B = n.forwardRef(w(function(t2, e2) {
    let r2 = P(O, t2.__scopePopover), i2 = n.useRef(false), o2 = n.useRef(false);
    return (0, b.jsx)(V, { ...t2, ref: e2, trapFocus: false, disableOutsidePointerEvents: false, onCloseAutoFocus: (e3) => {
      var _a, _b;
      (_a = t2.onCloseAutoFocus) == null ? void 0 : _a.call(t2, e3), e3.defaultPrevented || (i2.current || ((_b = r2.triggerRef.current) == null ? void 0 : _b.focus()), e3.preventDefault()), i2.current = false, o2.current = false;
    }, onInteractOutside: (e3) => {
      var _a, _b;
      (_a = t2.onInteractOutside) == null ? void 0 : _a.call(t2, e3), e3.defaultPrevented || (i2.current = true, "pointerdown" === e3.detail.originalEvent.type && (o2.current = true));
      let n2 = e3.target;
      ((_b = r2.triggerRef.current) == null ? void 0 : _b.contains(n2)) && e3.preventDefault(), "focusin" === e3.detail.originalEvent.type && o2.current && e3.preventDefault();
    } });
  }, "PopoverContentNonModal")), V = n.forwardRef(w(function(t2, e2) {
    let { __scopePopover: r2, trapFocus: i2, onOpenAutoFocus: a2, onCloseAutoFocus: c2, disableOutsidePointerEvents: h2, onEscapeKeyDown: f2, onPointerDownOutside: p2, onFocusOutside: g2, onInteractOutside: m2, "aria-describedby": v2, branchNodes: y2, branchRegistry: x2, ...w2 } = t2, k2 = P(O, r2), C2 = E(r2), [S2, M2] = n.useState(null), R2 = (0, o.s)(e2, M2);
    return (0, u.Md)(S2), (0, l.Oh)(), (0, b.jsx)(u.UF, { registry: x2, children: (0, b.jsx)(u.n1, { asChild: true, loop: true, trapped: i2, branches: y2, onMountAutoFocus: a2, onUnmountAutoFocus: c2, children: (0, b.jsx)(s.qW, { asChild: true, disableOutsidePointerEvents: h2, onInteractOutside: m2, onEscapeKeyDown: f2, onPointerDownOutside: p2, onFocusOutside: g2, onDismiss: () => k2.onOpenChange(false), deferPointerDownOutside: true, children: (0, b.jsx)(d.UC, { "data-state": z(k2.open), role: "dialog", id: k2.contentId, "aria-labelledby": k2.titlePresent ? k2.titleId : void 0, "aria-describedby": k2.descriptionPresent ? H(v2, k2.descriptionId) : v2, ...C2, ...w2, ref: R2, style: { ...w2.style, "--radix-popover-content-transform-origin": "var(--radix-popper-transform-origin)", "--radix-popover-content-available-width": "var(--radix-popper-available-width)", "--radix-popover-content-available-height": "var(--radix-popper-available-height)", "--radix-popover-trigger-width": "var(--radix-popper-anchor-width)", "--radix-popover-trigger-height": "var(--radix-popper-anchor-height)" } }) }) }) });
  }, "PopoverContentImpl"));
  function z(t2) {
    return t2 ? "open" : "closed";
  }
  function H() {
    for (var t2 = arguments.length, e2 = Array(t2), r2 = 0; r2 < t2; r2++)
      e2[r2] = arguments[r2];
    let n2 = /* @__PURE__ */ new Set();
    for (let t3 of e2)
      if ("string" == typeof t3)
        for (let e3 of String(t3).trim().split(/\s+/))
          e3 && n2.add(e3);
    return n2.size > 0 ? Array.from(n2).join(" ") : void 0;
  }
  w(z, "getState"), w(H, "concatAriaDescribedby"), r.d(e, { UC: () => I, ZL: () => D, bL: () => R, l9: () => L });
}, Hd(t, e, r) {
  let n;
  r.d(e, { Mz: () => tB, UC: () => tN, bL: () => tF, Bk: () => tO });
  var i = r("D");
  let o = ["top", "right", "bottom", "left"], a = Math.min, s = Math.max, l = Math.round, u = Math.floor, c = (t2) => ({ x: t2, y: t2 }), d = { left: "right", right: "left", bottom: "top", top: "bottom" };
  function h(t2, e2) {
    return "function" == typeof t2 ? t2(e2) : t2;
  }
  function f(t2) {
    return t2.split("-")[0];
  }
  function p(t2) {
    return t2.split("-")[1];
  }
  function g(t2) {
    return "x" === t2 ? "y" : "x";
  }
  function m(t2) {
    return "y" === t2 ? "height" : "width";
  }
  function v(t2) {
    let e2 = t2[0];
    return "t" === e2 || "b" === e2 ? "y" : "x";
  }
  function y(t2) {
    return t2.includes("start") ? t2.replace("start", "end") : t2.replace("end", "start");
  }
  let b = ["left", "right"], x = ["right", "left"], w = ["top", "bottom"], k = ["bottom", "top"];
  function C(t2) {
    let e2 = f(t2);
    return d[e2] + t2.slice(e2.length);
  }
  function S(t2) {
    var e2, r2, n2, i2;
    return "number" != typeof t2 ? { top: null != (e2 = t2.top) ? e2 : 0, right: null != (r2 = t2.right) ? r2 : 0, bottom: null != (n2 = t2.bottom) ? n2 : 0, left: null != (i2 = t2.left) ? i2 : 0 } : { top: t2, right: t2, bottom: t2, left: t2 };
  }
  function E(t2) {
    let { x: e2, y: r2, width: n2, height: i2 } = t2;
    return { width: n2, height: i2, top: r2, left: e2, right: e2 + n2, bottom: r2 + i2, x: e2, y: r2 };
  }
  function M(t2, e2, r2) {
    let n2, { reference: i2, floating: o2 } = t2, a2 = v(e2), s2 = g(v(e2)), l2 = m(s2), u2 = f(e2), c2 = i2.x + i2.width / 2 - o2.width / 2, d2 = i2.y + i2.height / 2 - o2.height / 2, h2 = i2[l2] / 2 - o2[l2] / 2;
    switch (u2) {
      case "top":
        n2 = { x: c2, y: i2.y - o2.height };
        break;
      case "bottom":
        n2 = { x: c2, y: i2.y + i2.height };
        break;
      case "right":
        n2 = { x: i2.x + i2.width, y: d2 };
        break;
      case "left":
        n2 = { x: i2.x - o2.width, y: d2 };
        break;
      default:
        n2 = { x: i2.x, y: i2.y };
    }
    let y2 = p(e2);
    return y2 && (n2[s2] += h2 * ("end" === y2 ? 1 : -1) * (r2 && "y" === a2 ? -1 : 1)), n2;
  }
  async function P(t2, e2) {
    var r2;
    void 0 === e2 && (e2 = {});
    let { x: n2, y: i2, platform: o2, rects: a2, elements: s2, strategy: l2 } = t2, { boundary: u2 = "clippingAncestors", rootBoundary: c2 = "viewport", elementContext: d2 = "floating", altBoundary: f2 = false, padding: p2 = 0 } = h(e2, t2), g2 = S(p2), m2 = s2[f2 ? "floating" === d2 ? "reference" : "floating" : d2], v2 = E(await o2.getClippingRect({ element: null == (r2 = await (null == o2.isElement ? void 0 : o2.isElement(m2))) || r2 ? m2 : m2.contextElement || await (null == o2.getDocumentElement ? void 0 : o2.getDocumentElement(s2.floating)), boundary: u2, rootBoundary: c2, strategy: l2 })), y2 = "floating" === d2 ? { x: n2, y: i2, width: a2.floating.width, height: a2.floating.height } : a2.reference, b2 = await (null == o2.getOffsetParent ? void 0 : o2.getOffsetParent(s2.floating)), x2 = await (null == o2.isElement ? void 0 : o2.isElement(b2)) && await (null == o2.getScale ? void 0 : o2.getScale(b2)) || { x: 1, y: 1 }, w2 = E(o2.convertOffsetParentRelativeRectToViewportRelativeRect ? await o2.convertOffsetParentRelativeRectToViewportRelativeRect({ elements: s2, rect: y2, offsetParent: b2, strategy: l2 }) : y2);
    return { top: (v2.top - w2.top + g2.top) / x2.y, bottom: (w2.bottom - v2.bottom + g2.bottom) / x2.y, left: (v2.left - w2.left + g2.left) / x2.x, right: (w2.right - v2.right + g2.right) / x2.x };
  }
  let R = async (t2, e2, r2) => {
    let { placement: n2 = "bottom", strategy: i2 = "absolute", middleware: o2 = [], platform: a2 } = r2, s2 = a2.detectOverflow ? a2 : { ...a2, detectOverflow: P }, l2 = await (null == a2.isRTL ? void 0 : a2.isRTL(e2)), u2 = await a2.getElementRects({ reference: t2, floating: e2, strategy: i2 }), { x: c2, y: d2 } = M(u2, n2, l2), h2 = n2, f2 = 0, p2 = {};
    for (let r3 = 0; r3 < o2.length; r3++) {
      let g2 = o2[r3];
      if (!g2)
        continue;
      let { name: m2, fn: v2 } = g2, { x: y2, y: b2, data: x2, reset: w2 } = await v2({ x: c2, y: d2, initialPlacement: n2, placement: h2, strategy: i2, middlewareData: p2, rects: u2, platform: s2, elements: { reference: t2, floating: e2 } });
      c2 = null != y2 ? y2 : c2, d2 = null != b2 ? b2 : d2, p2[m2] = { ...p2[m2], ...x2 }, w2 && f2 < 50 && (f2++, "object" == typeof w2 && (w2.placement && (h2 = w2.placement), w2.rects && (u2 = true === w2.rects ? await a2.getElementRects({ reference: t2, floating: e2, strategy: i2 }) : w2.rects), { x: c2, y: d2 } = M(u2, h2, l2)), r3 = -1);
    }
    return { x: c2, y: d2, placement: h2, strategy: i2, middlewareData: p2 };
  };
  function L(t2, e2) {
    return { top: t2.top - e2.height, right: t2.right - e2.width, bottom: t2.bottom - e2.height, left: t2.left - e2.width };
  }
  function T(t2) {
    return o.some((e2) => t2[e2] >= 0);
  }
  let A = /* @__PURE__ */ new Set(["left", "top"]);
  async function j(t2, e2) {
    let { placement: r2, platform: n2, elements: i2 } = t2, o2 = await (null == n2.isRTL ? void 0 : n2.isRTL(i2.floating)), a2 = f(r2), s2 = p(r2), l2 = "y" === v(r2), u2 = A.has(a2) ? -1 : 1, c2 = o2 && l2 ? -1 : 1, d2 = h(e2, t2), { mainAxis: g2, crossAxis: m2, alignmentAxis: y2 } = "number" == typeof d2 ? { mainAxis: d2, crossAxis: 0, alignmentAxis: null } : { mainAxis: d2.mainAxis || 0, crossAxis: d2.crossAxis || 0, alignmentAxis: d2.alignmentAxis };
    return s2 && "number" == typeof y2 && (m2 = "end" === s2 ? -1 * y2 : y2), l2 ? { x: m2 * c2, y: g2 * u2 } : { x: g2 * u2, y: m2 * c2 };
  }
  function D() {
    return "u" > typeof window;
  }
  function O(t2) {
    return F(t2) ? (t2.nodeName || "").toLowerCase() : "#document";
  }
  function I(t2) {
    var e2;
    return (null == t2 || null == (e2 = t2.ownerDocument) ? void 0 : e2.defaultView) || window;
  }
  function _(t2) {
    var e2;
    return null == (e2 = (F(t2) ? t2.ownerDocument : t2.document) || window.document) ? void 0 : e2.documentElement;
  }
  function F(t2) {
    return !!D() && (t2 instanceof Node || t2 instanceof I(t2).Node);
  }
  function B(t2) {
    return !!D() && (t2 instanceof Element || t2 instanceof I(t2).Element);
  }
  function V(t2) {
    return !!D() && (t2 instanceof HTMLElement || t2 instanceof I(t2).HTMLElement);
  }
  function z(t2) {
    return !(!D() || "u" < typeof ShadowRoot) && (t2 instanceof ShadowRoot || t2 instanceof I(t2).ShadowRoot);
  }
  function H(t2) {
    let { overflow: e2, overflowX: r2, overflowY: n2, display: i2 } = Q(t2);
    return /auto|scroll|overlay|hidden|clip/.test(e2 + n2 + r2) && "inline" !== i2 && "contents" !== i2;
  }
  function N(t2) {
    try {
      if (t2.matches(":popover-open"))
        return true;
    } catch (t3) {
    }
    try {
      return t2.matches(":modal");
    } catch (t3) {
      return false;
    }
  }
  let U = /transform|translate|scale|rotate|perspective|filter/, W = /paint|layout|strict|content/, K = (t2) => !!t2 && "none" !== t2;
  function $(t2) {
    let e2 = B(t2) ? Q(t2) : t2;
    return K(e2.transform) || K(e2.translate) || K(e2.scale) || K(e2.rotate) || K(e2.perspective) || !G() && (K(e2.backdropFilter) || K(e2.filter)) || U.test(e2.willChange || "") || W.test(e2.contain || "");
  }
  function G() {
    return null == n && (n = "u" > typeof CSS && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), n;
  }
  function q(t2) {
    return /^(html|body|#document)$/.test(O(t2));
  }
  function Q(t2) {
    return I(t2).getComputedStyle(t2);
  }
  function Z(t2) {
    return B(t2) ? { scrollLeft: t2.scrollLeft, scrollTop: t2.scrollTop } : { scrollLeft: t2.scrollX, scrollTop: t2.scrollY };
  }
  function X(t2) {
    if ("html" === O(t2))
      return t2;
    let e2 = t2.assignedSlot || t2.parentNode || z(t2) && t2.host || _(t2);
    return z(e2) ? e2.host : e2;
  }
  function Y(t2, e2, r2) {
    var n2;
    void 0 === e2 && (e2 = []), void 0 === r2 && (r2 = true);
    let i2 = function t3(e3) {
      let r3 = X(e3);
      return q(r3) ? (e3.ownerDocument || e3).body : V(r3) && H(r3) ? r3 : t3(r3);
    }(t2), o2 = i2 === (null == (n2 = t2.ownerDocument) ? void 0 : n2.body), a2 = I(i2);
    if (!o2)
      return e2.concat(i2, Y(i2, [], r2));
    {
      let t3 = J(a2);
      return e2.concat(a2, a2.visualViewport || [], H(i2) ? i2 : [], t3 && r2 ? Y(t3) : []);
    }
  }
  function J(t2) {
    return t2.parent && Object.getPrototypeOf(t2.parent) ? t2.frameElement : null;
  }
  function tt(t2) {
    let e2 = Q(t2), r2 = parseFloat(e2.width) || 0, n2 = parseFloat(e2.height) || 0, i2 = V(t2), o2 = i2 ? t2.offsetWidth : r2, a2 = i2 ? t2.offsetHeight : n2, s2 = l(r2) !== o2 || l(n2) !== a2;
    return s2 && (r2 = o2, n2 = a2), { width: r2, height: n2, $: s2 };
  }
  function te(t2) {
    return B(t2) ? t2 : t2.contextElement;
  }
  function tr(t2) {
    let e2 = te(t2);
    if (!V(e2))
      return c(1);
    let r2 = e2.getBoundingClientRect(), { width: n2, height: i2, $: o2 } = tt(e2), a2 = (o2 ? l(r2.width) : r2.width) / n2, s2 = (o2 ? l(r2.height) : r2.height) / i2;
    return a2 && Number.isFinite(a2) || (a2 = 1), s2 && Number.isFinite(s2) || (s2 = 1), { x: a2, y: s2 };
  }
  let tn = c(0);
  function ti(t2) {
    let e2 = I(t2);
    return G() && e2.visualViewport ? { x: e2.visualViewport.offsetLeft, y: e2.visualViewport.offsetTop } : tn;
  }
  function to(t2, e2, r2, n2) {
    var i2;
    void 0 === e2 && (e2 = false), void 0 === r2 && (r2 = false);
    let o2 = t2.getBoundingClientRect(), a2 = te(t2), s2 = c(1);
    e2 && (n2 ? B(n2) && (s2 = tr(n2)) : s2 = tr(t2));
    let l2 = (void 0 === (i2 = r2) && (i2 = false), n2 && i2 && n2 === I(a2)) ? ti(a2) : c(0), u2 = (o2.left + l2.x) / s2.x, d2 = (o2.top + l2.y) / s2.y, h2 = o2.width / s2.x, f2 = o2.height / s2.y;
    if (a2 && n2) {
      let t3 = I(a2), e3 = B(n2) ? I(n2) : n2, r3 = t3, i3 = J(r3);
      for (; i3 && e3 !== r3; ) {
        let t4 = tr(i3), e4 = i3.getBoundingClientRect(), n3 = Q(i3), o3 = e4.left + (i3.clientLeft + parseFloat(n3.paddingLeft)) * t4.x, a3 = e4.top + (i3.clientTop + parseFloat(n3.paddingTop)) * t4.y;
        u2 *= t4.x, d2 *= t4.y, h2 *= t4.x, f2 *= t4.y, u2 += o3, d2 += a3, i3 = J(r3 = I(i3));
      }
    }
    return E({ width: h2, height: f2, x: u2, y: d2 });
  }
  function ta(t2, e2) {
    let r2 = Z(t2).scrollLeft;
    return e2 ? e2.left + r2 : to(_(t2)).left + r2;
  }
  function ts(t2, e2) {
    let r2 = t2.getBoundingClientRect();
    return { x: r2.left + e2.scrollLeft - ta(t2, r2), y: r2.top + e2.scrollTop };
  }
  function tl(t2, e2, r2) {
    var n2;
    let i2;
    if ("viewport" === e2 || "layoutViewport" === e2)
      i2 = function(t3, e3, r3) {
        void 0 === r3 && (r3 = "viewport");
        let n3 = "layoutViewport" === r3, i3 = I(t3), o2 = _(t3), a2 = i3.visualViewport, s2 = o2.clientWidth, l2 = o2.clientHeight, u2 = 0, c2 = 0;
        if (a2) {
          let t4 = !G() || "fixed" === e3;
          n3 ? t4 || (u2 = -a2.offsetLeft, c2 = -a2.offsetTop) : (s2 = a2.width, l2 = a2.height, t4 && (u2 = a2.offsetLeft, c2 = a2.offsetTop));
        }
        if (0 >= ta(o2)) {
          let t4 = o2.ownerDocument, e4 = t4.body, r4 = getComputedStyle(e4), n4 = "CSS1Compat" === t4.compatMode && parseFloat(r4.marginLeft) + parseFloat(r4.marginRight) || 0, i4 = Math.abs(o2.clientWidth - e4.clientWidth - n4), a3 = "stable both-edges" === getComputedStyle(o2).scrollbarGutter ? i4 / 2 : i4;
          a3 <= 25 && (s2 -= a3);
        }
        return { width: s2, height: l2, x: u2, y: c2 };
      }(t2, r2, e2);
    else if ("document" === e2) {
      let e3, r3, o2, a2, l2, u2;
      e3 = Z(n2 = _(t2)), r3 = n2.ownerDocument.body, o2 = s(n2.scrollWidth, n2.clientWidth, r3.scrollWidth, r3.clientWidth), a2 = s(n2.scrollHeight, n2.clientHeight, r3.scrollHeight, r3.clientHeight), l2 = -e3.scrollLeft + ta(n2), u2 = -e3.scrollTop, "rtl" === Q(r3).direction && (l2 += s(n2.clientWidth, r3.clientWidth) - o2), i2 = { width: o2, height: a2, x: l2, y: u2 };
    } else if (B(e2)) {
      let t3, n3, o2, a2, s2, l2;
      n3 = (t3 = to(e2, true, "fixed" === r2)).top + e2.clientTop, o2 = t3.left + e2.clientLeft, a2 = tr(e2), s2 = e2.clientWidth * a2.x, l2 = e2.clientHeight * a2.y, i2 = { width: s2, height: l2, x: o2 * a2.x, y: n3 * a2.y };
    } else {
      let r3 = ti(t2);
      i2 = { x: e2.x - r3.x, y: e2.y - r3.y, width: e2.width, height: e2.height };
    }
    return E(i2);
  }
  function tu(t2) {
    return "static" === Q(t2).position;
  }
  function tc(t2, e2) {
    if (!V(t2) || "fixed" === Q(t2).position)
      return null;
    if (e2)
      return e2(t2);
    let r2 = t2.offsetParent;
    return _(t2) === r2 && (r2 = r2.ownerDocument.body), r2;
  }
  function td(t2, e2) {
    var r2;
    let n2 = I(t2);
    if (N(t2))
      return n2;
    if (!V(t2)) {
      let e3 = X(t2);
      for (; e3 && !q(e3); ) {
        if (B(e3) && !tu(e3))
          return e3;
        e3 = X(e3);
      }
      return n2;
    }
    let i2 = tc(t2, e2);
    for (; i2 && (r2 = i2, /^(table|td|th)$/.test(O(r2))) && tu(i2); )
      i2 = tc(i2, e2);
    return i2 && q(i2) && tu(i2) && !$(i2) ? n2 : i2 || function(t3) {
      let e3 = X(t3);
      for (; V(e3) && !q(e3); ) {
        if ($(e3))
          return e3;
        if (N(e3))
          break;
        e3 = X(e3);
      }
      return null;
    }(t2) || n2;
  }
  let th = async function(t2) {
    let e2 = this.getOffsetParent || td, r2 = this.getDimensions, n2 = await r2(t2.floating);
    return { reference: function(t3, e3, r3) {
      let n3 = V(e3), i2 = _(e3), o2 = "fixed" === r3, a2 = to(t3, true, o2, e3), s2 = { scrollLeft: 0, scrollTop: 0 }, l2 = c(0);
      if ((n3 || !o2) && (("body" !== O(e3) || H(i2)) && (s2 = Z(e3)), n3)) {
        let t4 = to(e3, true, o2, e3);
        l2.x = t4.x + e3.clientLeft, l2.y = t4.y + e3.clientTop;
      }
      !n3 && i2 && (l2.x = ta(i2));
      let u2 = !i2 || n3 || o2 ? c(0) : ts(i2, s2);
      return { x: a2.left + s2.scrollLeft - l2.x - u2.x, y: a2.top + s2.scrollTop - l2.y - u2.y, width: a2.width, height: a2.height };
    }(t2.reference, await e2(t2.floating), t2.strategy), floating: { x: 0, y: 0, width: n2.width, height: n2.height } };
  }, tf = { convertOffsetParentRelativeRectToViewportRelativeRect: function(t2) {
    let { elements: e2, rect: r2, offsetParent: n2, strategy: i2 } = t2, o2 = "fixed" === i2, a2 = _(n2), s2 = !!e2 && N(e2.floating);
    if (n2 === a2 || s2 && o2)
      return r2;
    let l2 = { scrollLeft: 0, scrollTop: 0 }, u2 = c(1), d2 = c(0), h2 = V(n2);
    if ((h2 || !o2) && (("body" !== O(n2) || H(a2)) && (l2 = Z(n2)), h2)) {
      let t3 = to(n2);
      u2 = tr(n2), d2.x = t3.x + n2.clientLeft, d2.y = t3.y + n2.clientTop;
    }
    let f2 = !a2 || h2 || o2 ? c(0) : ts(a2, l2);
    return { width: r2.width * u2.x, height: r2.height * u2.y, x: r2.x * u2.x - l2.scrollLeft * u2.x + d2.x + f2.x, y: r2.y * u2.y - l2.scrollTop * u2.y + d2.y + f2.y };
  }, getDocumentElement: _, getClippingRect: function(t2) {
    let { element: e2, boundary: r2, rootBoundary: n2, strategy: i2 } = t2, o2 = [..."clippingAncestors" === r2 ? N(e2) ? [] : function(t3, e3) {
      let r3 = e3.get(t3);
      if (r3)
        return r3;
      let n3 = Y(t3, [], false).filter((t4) => B(t4) && "body" !== O(t4)), i3 = null, o3 = "fixed" === Q(t3).position, a2 = o3 ? X(t3) : t3;
      for (; B(a2) && !q(a2); ) {
        let t4 = Q(a2), e4 = $(a2), r4 = i3 ? i3.position : o3 ? "fixed" : "";
        e4 || "fixed" !== r4 && ("absolute" !== r4 || "static" !== t4.position) ? i3 = t4 : n3 = n3.filter((t5) => t5 !== a2), a2 = X(a2);
      }
      return e3.set(t3, n3), n3;
    }(e2, this._c) : [].concat(r2), n2], l2 = tl(e2, o2[0], i2), u2 = l2.top, c2 = l2.right, d2 = l2.bottom, h2 = l2.left;
    for (let t3 = 1; t3 < o2.length; t3++) {
      let r3 = tl(e2, o2[t3], i2);
      u2 = s(r3.top, u2), c2 = a(r3.right, c2), d2 = a(r3.bottom, d2), h2 = s(r3.left, h2);
    }
    return { width: c2 - h2, height: d2 - u2, x: h2, y: u2 };
  }, getOffsetParent: td, getElementRects: th, getClientRects: function(t2) {
    return t2.getClientRects ? Array.from(t2.getClientRects()) : [];
  }, getDimensions: function(t2) {
    let { width: e2, height: r2 } = tt(t2);
    return { width: e2, height: r2 };
  }, getScale: tr, isElement: B, isRTL: function(t2) {
    return "rtl" === Q(t2).direction;
  } };
  function tp(t2, e2) {
    return t2.x === e2.x && t2.y === e2.y && t2.width === e2.width && t2.height === e2.height;
  }
  let tg = (t2) => ({ name: "arrow", options: t2, async fn(e2) {
    let { x: r2, y: n2, placement: i2, rects: o2, platform: l2, elements: u2, middlewareData: c2 } = e2, { element: d2, padding: f2 = 0 } = h(t2, e2) || {};
    if (null == d2)
      return {};
    let y2 = S(f2), b2 = { x: r2, y: n2 }, x2 = g(v(i2)), w2 = m(x2), k2 = await l2.getDimensions(d2), C2 = "y" === x2, E2 = C2 ? "clientHeight" : "clientWidth", M2 = o2.reference[w2] + o2.reference[x2] - b2[x2] - o2.floating[w2], P2 = b2[x2] - o2.reference[x2], R2 = await (null == l2.getOffsetParent ? void 0 : l2.getOffsetParent(d2)), L2 = R2 ? R2[E2] : 0;
    L2 && await (null == l2.isElement ? void 0 : l2.isElement(R2)) || (L2 = u2.floating[E2] || o2.floating[w2]);
    let T2 = L2 / 2 - k2[w2] / 2 - 1, A2 = a(y2[C2 ? "top" : "left"], T2), j2 = a(y2[C2 ? "bottom" : "right"], T2), D2 = L2 - k2[w2] - j2, O2 = L2 / 2 - k2[w2] / 2 + (M2 / 2 - P2 / 2), I2 = s(A2, a(O2, D2)), _2 = !c2.arrow && null != p(i2) && O2 !== I2 && o2.reference[w2] / 2 - (O2 < A2 ? A2 : j2) - k2[w2] / 2 < 0, F2 = _2 ? O2 < A2 ? O2 - A2 : O2 - D2 : 0;
    return { [x2]: b2[x2] + F2, data: { [x2]: I2, centerOffset: O2 - I2 - F2, ..._2 && { alignmentOffset: F2 } }, reset: _2 };
  } });
  var tm = r("S6"), tv = "u" > typeof document ? i.useLayoutEffect : function() {
  };
  function ty(t2, e2) {
    let r2, n2, i2;
    if (t2 === e2)
      return true;
    if (typeof t2 != typeof e2)
      return false;
    if ("function" == typeof t2 && t2.toString() === e2.toString())
      return true;
    if (t2 && e2 && "object" == typeof t2) {
      if (Array.isArray(t2)) {
        if ((r2 = t2.length) !== e2.length)
          return false;
        for (n2 = r2; 0 != n2--; )
          if (!ty(t2[n2], e2[n2]))
            return false;
        return true;
      }
      if ((r2 = (i2 = Object.keys(t2)).length) !== Object.keys(e2).length)
        return false;
      for (n2 = r2; 0 != n2--; )
        if (!{}.hasOwnProperty.call(e2, i2[n2]))
          return false;
      for (n2 = r2; 0 != n2--; ) {
        let r3 = i2[n2];
        if (("_owner" !== r3 || !t2.$$typeof) && !ty(t2[r3], e2[r3]))
          return false;
      }
      return true;
    }
    return t2 != t2 && e2 != e2;
  }
  function tb(t2) {
    return "u" < typeof window ? 1 : (t2.ownerDocument.defaultView || window).devicePixelRatio || 1;
  }
  function tx(t2, e2) {
    let r2 = tb(t2);
    return Math.round(e2 * r2) / r2;
  }
  function tw(t2) {
    let e2 = i.useRef(t2);
    return tv(() => {
      e2.current = t2;
    }), e2;
  }
  var tk = r("jD"), tC = r("Cu"), tS = r("Ew"), tE = r("FKd"), tM = r("sP"), tP = r("LD"), tR = r("J"), tL = Object.defineProperty, tT = (t2, e2) => tL(t2, "name", { value: e2, configurable: true }), tA = "partial", tj = "Popper", [tD, tO] = (0, tC.A)(tj), [tI, t_] = tD(tj), tF = tT((t2) => {
    let { __scopePopper: e2, children: r2 } = t2, [n2, o2] = i.useState(null), [a2, s2] = i.useState(void 0);
    return (0, tR.jsx)(tI, { scope: e2, anchor: n2, onAnchorChange: o2, placementState: a2, setPlacementState: s2, children: r2 });
  }, "Popper"), tB = i.forwardRef(tT(function(t2, e2) {
    let { __scopePopper: r2, virtualRef: n2, ...o2 } = t2, a2 = t_("PopperAnchor", r2), s2 = i.useRef(null), l2 = a2.onAnchorChange, u2 = i.useCallback((t3) => {
      s2.current = t3, t3 && l2(t3);
    }, [l2]), c2 = (0, tk.s)(e2, u2), d2 = i.useRef(null);
    i.useEffect(() => {
      if (!n2)
        return;
      let t3 = d2.current;
      d2.current = n2.current, t3 !== d2.current && l2(d2.current);
    });
    let h2 = a2.placementState && tK(a2.placementState), f2 = h2 == null ? void 0 : h2[0], p2 = h2 == null ? void 0 : h2[1];
    return n2 ? null : (0, tR.jsx)(tS.sG.div, { "data-radix-popper-side": f2, "data-radix-popper-align": p2, ...o2, ref: c2 });
  }, "PopperAnchor")), tV = "PopperContent", [tz, tH] = tD(tV), tN = i.forwardRef(tT(function(t2, e2) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _i;
    var r2, n2, o2, l2, c2, d2, S2, E2, M2, P2, D2, O2, F2;
    let B2, V2, z2, H2, N2, U2, { __scopePopper: W2, side: K2 = "bottom", sideOffset: $2 = 0, align: G2 = "center", alignOffset: q2 = 0, arrowPadding: Q2 = 0, avoidCollisions: Z2 = true, collisionBoundary: X2 = [], collisionPadding: J2 = 0, sticky: tt2 = tA, hideWhenDetached: tr2 = false, updatePositionStrategy: tn2 = "optimized", onPlaced: ti2, ...ta2 } = t2, ts2 = t_(tV, W2), [tl2, tu2] = i.useState(null), tc2 = (0, tk.s)(e2, tu2), [td2, th2] = i.useState(null), tC2 = (0, tP.X)(td2), tL2 = (_a = tC2 == null ? void 0 : tC2.width) != null ? _a : 0, tj2 = (_b = tC2 == null ? void 0 : tC2.height) != null ? _b : 0, tD2 = "number" == typeof J2 ? J2 : { top: 0, right: 0, bottom: 0, left: 0, ...J2 }, tO2 = Array.isArray(X2) ? X2 : [X2], tI2 = tO2.length > 0, tF2 = { padding: tD2, boundary: tO2.filter(tU), altBoundary: tI2 }, { refs: tB2, floatingStyles: tH2, placement: tN2, isPositioned: t$, middlewareData: tG } = function(t3) {
      void 0 === t3 && (t3 = {});
      let { placement: e3 = "bottom", strategy: r3 = "absolute", middleware: n3 = [], platform: o3, elements: { reference: a2, floating: s2 } = {}, transform: l3 = true, whileElementsMounted: u2, open: c3 } = t3, [d3, h2] = i.useState({ x: 0, y: 0, strategy: r3, placement: e3, middlewareData: {}, isPositioned: false }), [f2, p2] = i.useState(n3);
      ty(f2, n3) || p2(n3);
      let [g2, m2] = i.useState(null), [v2, y2] = i.useState(null), b2 = i.useCallback((t4) => {
        t4 !== C2.current && (C2.current = t4, m2(t4));
      }, []), x2 = i.useCallback((t4) => {
        t4 !== S3.current && (S3.current = t4, y2(t4));
      }, []), w2 = a2 || g2, k2 = s2 || v2, C2 = i.useRef(null), S3 = i.useRef(null), E3 = i.useRef(d3), M3 = null != u2, P3 = tw(u2), L2 = tw(o3), T2 = tw(c3), A2 = i.useCallback(() => {
        var t4, n4;
        let i2, o4, a3;
        if (!C2.current || !S3.current)
          return;
        let s3 = { placement: e3, strategy: r3, middleware: f2 };
        L2.current && (s3.platform = L2.current), (t4 = C2.current, n4 = S3.current, i2 = /* @__PURE__ */ new Map(), o4 = null != s3 ? s3 : {}, a3 = { ...tf, ...o4.platform, _c: i2 }, R(t4, n4, { ...o4, platform: a3 })).then((t5) => {
          let e4 = { ...t5, isPositioned: false !== T2.current };
          j2.current && !ty(E3.current, e4) && (E3.current = e4, tm.flushSync(() => {
            h2(e4);
          }));
        });
      }, [f2, e3, r3, L2, T2]);
      tv(() => {
        false === c3 && E3.current.isPositioned && (E3.current.isPositioned = false, h2((t4) => ({ ...t4, isPositioned: false })));
      }, [c3]);
      let j2 = i.useRef(false);
      tv(() => (j2.current = true, () => {
        j2.current = false;
      }), []), tv(() => {
        if (w2 && (C2.current = w2), k2 && (S3.current = k2), w2 && k2) {
          if (P3.current)
            return P3.current(w2, k2, A2);
          A2();
        }
      }, [w2, k2, A2, P3, M3]);
      let D3 = i.useMemo(() => ({ reference: C2, floating: S3, setReference: b2, setFloating: x2 }), [b2, x2]), O3 = i.useMemo(() => ({ reference: w2, floating: k2 }), [w2, k2]), I2 = i.useMemo(() => {
        let t4 = { position: r3, left: 0, top: 0 };
        if (!O3.floating)
          return t4;
        let e4 = tx(O3.floating, d3.x), n4 = tx(O3.floating, d3.y);
        return l3 ? { ...t4, transform: "translate(" + e4 + "px, " + n4 + "px)", ...tb(O3.floating) >= 1.5 && { willChange: "transform" } } : { position: r3, left: e4, top: n4 };
      }, [r3, l3, O3.floating, d3.x, d3.y]);
      return i.useMemo(() => ({ ...d3, update: A2, refs: D3, elements: O3, floatingStyles: I2 }), [d3, A2, D3, O3, I2]);
    }({ strategy: "fixed", placement: K2 + ("center" !== G2 ? "-" + G2 : ""), whileElementsMounted: tT(function() {
      for (var t3 = arguments.length, e3 = Array(t3), r3 = 0; r3 < t3; r3++)
        e3[r3] = arguments[r3];
      return function(t4, e4, r4, n3) {
        let i2;
        void 0 === n3 && (n3 = {});
        let { ancestorScroll: o3 = true, ancestorResize: l3 = true, elementResize: c3 = "function" == typeof ResizeObserver, layoutShift: d3 = "function" == typeof IntersectionObserver, animationFrame: h2 = false } = n3, f2 = te(t4), p2 = o3 || l3 ? [...f2 ? Y(f2) : [], ...e4 ? Y(e4) : []] : [];
        p2.forEach((t5) => {
          o3 && t5.addEventListener("scroll", r4), l3 && t5.addEventListener("resize", r4);
        });
        let g2 = f2 && d3 ? function(t5, e5, r5) {
          let n4, i3 = null, o4 = _(t5);
          function l4() {
            var t6;
            clearTimeout(n4), null == (t6 = i3) || t6.disconnect(), i3 = null;
          }
          function c4(r6, d5) {
            void 0 === r6 && (r6 = false), void 0 === d5 && (d5 = 1), l4();
            let h4 = t5.getBoundingClientRect(), { left: f3, top: p3, width: g3, height: m3 } = h4;
            if (r6 || e5(), !g3 || !m3)
              return;
            let v3 = { rootMargin: -u(p3) + "px " + -u(o4.clientWidth - (f3 + g3)) + "px " + -u(o4.clientHeight - (p3 + m3)) + "px " + -u(f3) + "px", threshold: s(0, a(1, d5)) || 1 }, y3 = true;
            function b2(e6) {
              let r7 = e6[0].intersectionRatio;
              if (!tp(h4, t5.getBoundingClientRect()))
                return c4();
              if (r7 !== d5) {
                if (!y3)
                  return c4();
                r7 ? c4(false, r7) : n4 = setTimeout(() => {
                  c4(false, 1e-7);
                }, 1e3);
              }
              y3 = false;
            }
            try {
              i3 = new IntersectionObserver(b2, { ...v3, root: o4.ownerDocument });
            } catch (t6) {
              i3 = new IntersectionObserver(b2, v3);
            }
            i3.observe(t5);
          }
          let d4 = I(t5), h3 = () => c4(r5);
          return d4.addEventListener("resize", h3), c4(true), () => {
            d4.removeEventListener("resize", h3), l4();
          };
        }(f2, r4, l3) : null, m2 = -1, v2 = null;
        c3 && (v2 = new ResizeObserver((t5) => {
          let [n4] = t5;
          n4 && n4.target === f2 && v2 && e4 && (v2.unobserve(e4), cancelAnimationFrame(m2), m2 = requestAnimationFrame(() => {
            var t6;
            null == (t6 = v2) || t6.observe(e4);
          })), r4();
        }), f2 && !h2 && v2.observe(f2), e4 && v2.observe(e4));
        let y2 = h2 ? to(t4) : null;
        return h2 && function e5() {
          let n4 = to(t4);
          y2 && !tp(y2, n4) && r4(), y2 = n4, i2 = requestAnimationFrame(e5);
        }(), r4(), () => {
          var t5;
          p2.forEach((t6) => {
            o3 && t6.removeEventListener("scroll", r4), l3 && t6.removeEventListener("resize", r4);
          }), null == g2 || g2(), null == (t5 = v2) || t5.disconnect(), v2 = null, h2 && cancelAnimationFrame(i2);
        };
      }(...e3, { animationFrame: "always" === tn2 });
    }, "whileElementsMounted"), elements: { reference: ts2.anchor }, middleware: [{ name: (B2 = { name: "offset", options: n2 = r2 = { mainAxis: $2 + tj2, alignmentAxis: q2 }, async fn(t3) {
      var e3, r3;
      let { x: i2, y: o3, placement: a2, middlewareData: s2 } = t3, l3 = await j(t3, n2);
      return a2 === (null == (e3 = s2.offset) ? void 0 : e3.placement) && null != (r3 = s2.arrow) && r3.alignmentOffset ? {} : { x: i2 + l3.x, y: o3 + l3.y, data: { ...l3, placement: a2 } };
    } }).name, fn: B2.fn, options: [r2, void 0] }, Z2 && { name: (V2 = { name: "shift", options: c2 = l2 = { mainAxis: true, crossAxis: false, ...tt2 === tA ? { limiter: { fn: (o2 = void 0, { options: o2 = {}, fn(t3) {
      var e3, r3, n3, i2;
      let { x: a2, y: s2, placement: l3, rects: u2, middlewareData: c3 } = t3, { offset: d3 = 0, mainAxis: p2 = true, crossAxis: m2 = true } = h(o2, t3), y2 = { x: a2, y: s2 }, b2 = v(l3), x2 = g(b2), w2 = y2[x2], k2 = y2[b2], C2 = h(d3, t3), S3 = "number" == typeof C2 ? { mainAxis: C2, crossAxis: 0 } : { mainAxis: null != (e3 = C2.mainAxis) ? e3 : 0, crossAxis: null != (r3 = C2.crossAxis) ? r3 : 0 };
      if (p2) {
        let t4 = "y" === x2 ? "height" : "width", e4 = u2.reference[x2] - u2.floating[t4] + S3.mainAxis, r4 = u2.reference[x2] + u2.reference[t4] - S3.mainAxis;
        w2 < e4 ? w2 = e4 : w2 > r4 && (w2 = r4);
      }
      if (m2) {
        let t4 = "y" === x2 ? "width" : "height", e4 = A.has(f(l3)), r4 = u2.reference[b2] - u2.floating[t4] + (e4 && (null == (n3 = c3.offset) ? void 0 : n3[b2]) || 0) + (e4 ? 0 : S3.crossAxis), o3 = u2.reference[b2] + u2.reference[t4] + (e4 ? 0 : (null == (i2 = c3.offset) ? void 0 : i2[b2]) || 0) - (e4 ? S3.crossAxis : 0);
        k2 < r4 ? k2 = r4 : k2 > o3 && (k2 = o3);
      }
      return { [x2]: w2, [b2]: k2 };
    } }).fn, options: [void 0, void 0] } } : {}, ...tF2 }, async fn(t3) {
      let { x: e3, y: r3, placement: n3, platform: i2 } = t3, { mainAxis: o3 = true, crossAxis: l3 = false, limiter: u2 = { fn: (t4) => {
        let { x: e4, y: r4 } = t4;
        return { x: e4, y: r4 };
      } }, ...d3 } = h(c2, t3), f2 = { x: e3, y: r3 }, p2 = await i2.detectOverflow(t3, d3), m2 = v(n3), y2 = g(m2), b2 = f2[y2], x2 = f2[m2], w2 = (t4, e4) => s(e4 + p2["y" === t4 ? "top" : "left"], a(e4, e4 - p2["y" === t4 ? "bottom" : "right"]));
      o3 && (b2 = w2(y2, b2)), l3 && (x2 = w2(m2, x2));
      let k2 = u2.fn({ ...t3, [y2]: b2, [m2]: x2 });
      return { ...k2, data: { x: k2.x - e3, y: k2.y - r3, enabled: { [y2]: o3, [m2]: l3 } } };
    } }).name, fn: V2.fn, options: [l2, void 0] }, Z2 && { name: (z2 = { name: "flip", options: S2 = d2 = { ...tF2 }, async fn(t3) {
      var e3, r3, n3, i2, o3, a2, s2, l3;
      let u2, c3, d3, { placement: E3, middlewareData: M3, rects: P3, initialPlacement: R2, platform: L2, elements: T2 } = t3, { mainAxis: A2 = true, crossAxis: j2 = true, fallbackPlacements: D3, fallbackStrategy: O3 = "bestFit", fallbackAxisSideDirection: I2 = "none", flipAlignment: _2 = true, ...F3 } = h(S2, t3);
      if (null != (e3 = M3.arrow) && e3.alignmentOffset)
        return {};
      let B3 = f(E3), V3 = v(R2), z3 = f(R2) === R2, H3 = await (null == L2.isRTL ? void 0 : L2.isRTL(T2.floating)), N3 = D3 || (z3 || !_2 ? [C(R2)] : (u2 = C(R2), [y(R2), u2, y(u2)])), U3 = "none" !== I2;
      !D3 && U3 && N3.push(...(c3 = p(R2), d3 = function(t4, e4, r4) {
        switch (t4) {
          case "top":
          case "bottom":
            if (r4)
              return e4 ? x : b;
            return e4 ? b : x;
          case "left":
          case "right":
            return e4 ? w : k;
          default:
            return [];
        }
      }(f(R2), "start" === I2, H3), c3 && (d3 = d3.map((t4) => t4 + "-" + c3), _2 && (d3 = d3.concat(d3.map(y)))), d3));
      let W3 = [R2, ...N3], K3 = await L2.detectOverflow(t3, F3), $3 = [], G3 = (null == (r3 = M3.flip) ? void 0 : r3.overflows) || [];
      if (A2 && $3.push(K3[B3]), j2) {
        let t4, e4, r4, n4, i3 = (a2 = E3, s2 = P3, void 0 === (l3 = H3) && (l3 = false), t4 = p(a2), r4 = m(e4 = g(v(a2))), n4 = "x" === e4 ? t4 === (l3 ? "end" : "start") ? "right" : "left" : "start" === t4 ? "bottom" : "top", s2.reference[r4] > s2.floating[r4] && (n4 = C(n4)), [n4, C(n4)]);
        $3.push(K3[i3[0]], K3[i3[1]]);
      }
      if (G3 = [...G3, { placement: E3, overflows: $3 }], !$3.every((t4) => t4 <= 0)) {
        let t4 = ((null == (n3 = M3.flip) ? void 0 : n3.index) || 0) + 1, e4 = W3[t4];
        if (e4 && ("alignment" !== j2 || V3 === v(e4) || G3.every((t5) => v(t5.placement) !== V3 || t5.overflows[0] > 0)))
          return { data: { index: t4, overflows: G3 }, reset: { placement: e4 } };
        let r4 = null == (i2 = G3.filter((t5) => t5.overflows[0] <= 0).sort((t5, e5) => t5.overflows[1] - e5.overflows[1])[0]) ? void 0 : i2.placement;
        if (!r4)
          switch (O3) {
            case "bestFit": {
              let t5 = null == (o3 = G3.filter((t6) => {
                if (U3) {
                  let e5 = v(t6.placement);
                  return e5 === V3 || "y" === e5;
                }
                return true;
              }).map((t6) => [t6.placement, t6.overflows.filter((t7) => t7 > 0).reduce((t7, e5) => t7 + e5, 0)]).sort((t6, e5) => t6[1] - e5[1])[0]) ? void 0 : o3[0];
              t5 && (r4 = t5);
              break;
            }
            case "initialPlacement":
              r4 = R2;
          }
        if (E3 !== r4)
          return { reset: { placement: r4 } };
      }
      return {};
    } }).name, fn: z2.fn, options: [d2, void 0] }, { name: (H2 = { name: "size", options: M2 = E2 = { ...tF2, apply: tT((t3) => {
      let { elements: e3, rects: r3, availableWidth: n3, availableHeight: i2 } = t3, { width: o3, height: a2 } = r3.reference, s2 = e3.floating.style;
      s2.setProperty("--radix-popper-available-width", `${n3}px`), s2.setProperty("--radix-popper-available-height", `${i2}px`), s2.setProperty("--radix-popper-anchor-width", `${o3}px`), s2.setProperty("--radix-popper-anchor-height", `${a2}px`);
    }, "apply") }, async fn(t3) {
      let e3, r3, { placement: n3, rects: i2, platform: o3, elements: l3 } = t3, { apply: u2 = () => {
      }, ...c3 } = h(M2, t3), d3 = await o3.detectOverflow(t3, c3), g2 = f(n3), m2 = p(n3), y2 = "y" === v(n3), { width: b2, height: x2 } = i2.floating;
      "top" === g2 || "bottom" === g2 ? (e3 = g2, r3 = m2 === (await (null == o3.isRTL ? void 0 : o3.isRTL(l3.floating)) ? "start" : "end") ? "left" : "right") : (r3 = g2, e3 = "end" === m2 ? "top" : "bottom");
      let w2 = x2 - d3.top - d3.bottom, k2 = b2 - d3.left - d3.right, C2 = a(x2 - d3[e3], w2), S3 = a(b2 - d3[r3], k2), E3 = t3.middlewareData.shift, P3 = !E3, R2 = C2, L2 = S3;
      null != E3 && E3.enabled.x && (L2 = k2), null != E3 && E3.enabled.y && (R2 = w2), P3 && !m2 && (y2 ? L2 = b2 - 2 * s(d3.left, d3.right) : R2 = x2 - 2 * s(d3.top, d3.bottom)), await u2({ ...t3, availableWidth: L2, availableHeight: R2 });
      let T2 = await o3.getDimensions(l3.floating);
      return b2 !== T2.width || x2 !== T2.height ? { reset: { rects: true } } : {};
    } }).name, fn: H2.fn, options: [E2, void 0] }, td2 && { name: (N2 = { name: "arrow", options: D2 = P2 = { element: td2, padding: Q2 }, fn(t3) {
      let { element: e3, padding: r3 } = "function" == typeof D2 ? D2(t3) : D2;
      return e3 && {}.hasOwnProperty.call(e3, "current") ? null != e3.current ? tg({ element: e3.current, padding: r3 }).fn(t3) : {} : e3 ? tg({ element: e3, padding: r3 }).fn(t3) : {};
    } }).name, fn: N2.fn, options: [P2, void 0] }, tW({ arrowWidth: tL2, arrowHeight: tj2 }), tr2 && { name: (U2 = { name: "hide", options: F2 = O2 = tI2 ? { strategy: "referenceHidden", ...tF2 } : { strategy: "referenceHidden", padding: tF2.padding, altBoundary: tF2.altBoundary }, async fn(t3) {
      let { rects: e3, platform: r3 } = t3, { strategy: n3 = "referenceHidden", ...i2 } = h(F2, t3);
      switch (n3) {
        case "referenceHidden": {
          let n4 = L(await r3.detectOverflow(t3, { ...i2, elementContext: "reference" }), e3.reference);
          return { data: { referenceHiddenOffsets: n4, referenceHidden: T(n4) } };
        }
        case "escaped": {
          let n4 = L(await r3.detectOverflow(t3, { ...i2, altBoundary: true }), e3.floating);
          return { data: { escapedOffsets: n4, escaped: T(n4) } };
        }
        default:
          return {};
      }
    } }).name, fn: U2.fn, options: [O2, void 0] }] }), tq = ts2.setPlacementState;
    (0, tM.N)(() => (tq(tN2), () => {
      tq(void 0);
    }), [tN2, tq]);
    let [tQ, tZ] = tK(tN2), tX = (0, tE.c)(ti2);
    (0, tM.N)(() => {
      t$ && (tX == null ? void 0 : tX());
    }, [t$, tX]);
    let tY = (_c = tG.arrow) == null ? void 0 : _c.x, tJ = (_d = tG.arrow) == null ? void 0 : _d.y, t0 = ((_e = tG.arrow) == null ? void 0 : _e.centerOffset) !== 0, [t1, t22] = i.useState();
    return (0, tM.N)(() => {
      tl2 && t22(window.getComputedStyle(tl2).zIndex);
    }, [tl2]), (0, tR.jsx)("div", { ref: tB2.setFloating, "data-radix-popper-content-wrapper": "", style: { ...tH2, transform: t$ ? tH2.transform : "translate(0, -200%)", minWidth: "max-content", zIndex: t1, "--radix-popper-transform-origin": [(_f = tG.transformOrigin) == null ? void 0 : _f.x, (_g = tG.transformOrigin) == null ? void 0 : _g.y].join(" "), ...((_h = tG.hide) == null ? void 0 : _h.referenceHidden) && { visibility: "hidden", pointerEvents: "none" } }, dir: t2.dir, children: (0, tR.jsx)(tz, { scope: W2, placedSide: tQ, placedAlign: tZ, onArrowChange: th2, arrowX: tY, arrowY: tJ, shouldHideArrow: t0, children: (0, tR.jsx)(tS.sG.div, { "data-side": tQ, "data-align": tZ, ...ta2, ref: tc2, style: { ...ta2.style, animation: t$ ? (_i = ta2.style) == null ? void 0 : _i.animation : "none" } }) }) });
  }, "PopperContent"));
  function tU(t2) {
    return null !== t2;
  }
  tT(tU, "isNotNull");
  var tW = tT((t2) => ({ name: "transformOrigin", options: t2, fn(e2) {
    var _a, _b, _c, _d, _e;
    let { placement: r2, rects: n2, middlewareData: i2 } = e2, o2 = ((_a = i2.arrow) == null ? void 0 : _a.centerOffset) !== 0, a2 = o2 ? 0 : t2.arrowWidth, s2 = o2 ? 0 : t2.arrowHeight, [l2, u2] = tK(r2), c2 = { start: "0%", center: "50%", end: "100%" }[u2], d2 = ((_c = (_b = i2.arrow) == null ? void 0 : _b.x) != null ? _c : 0) + a2 / 2, h2 = ((_e = (_d = i2.arrow) == null ? void 0 : _d.y) != null ? _e : 0) + s2 / 2, f2 = "", p2 = "";
    return "bottom" === l2 ? (f2 = o2 ? c2 : `${d2}px`, p2 = `${-s2}px`) : "top" === l2 ? (f2 = o2 ? c2 : `${d2}px`, p2 = `${n2.floating.height + s2}px`) : "right" === l2 ? (f2 = `${-s2}px`, p2 = o2 ? c2 : `${h2}px`) : "left" === l2 && (f2 = `${n2.floating.width + s2}px`, p2 = o2 ? c2 : `${h2}px`), { data: { x: f2, y: p2 } };
  } }), "transformOrigin");
  function tK(t2) {
    let [e2, r2 = "center"] = t2.split("-");
    return [e2, r2];
  }
  tT(tK, "getSideAndAlignFromPlacement");
}, BT(t, e, r) {
  var n = r("D"), i = r("S6"), o = r("Ew"), a = r("sP"), s = r("J"), l = Object.defineProperty, u = n.forwardRef(l(function(t2, e2) {
    var _a;
    let { container: r2, ...l2 } = t2, [u2, c] = n.useState(false);
    (0, a.N)(() => c(true), []);
    let d = r2 || u2 && ((_a = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : _a.body);
    return d ? i.createPortal((0, s.jsx)(o.sG.div, { ...l2, ref: e2 }), d) : null;
  }, "name", { value: "Portal", configurable: true }));
  r.d(e, { Z: () => u });
}, KQ(t, e, r) {
  var n = r("D"), i = r("sP"), o = Object.defineProperty, a = (t2, e2) => o(t2, "name", { value: e2, configurable: true });
  function s(t2, e2) {
    return n.useReducer((t3, r2) => {
      var _a;
      return (_a = e2[t3][r2]) != null ? _a : t3;
    }, t2);
  }
  a(s, "useStateMachine");
  var l = a((t2) => {
    let { present: e2, children: r2 } = t2, i2 = u(e2), o2 = "function" == typeof r2 ? r2({ present: i2.isPresent }) : n.Children.only(r2), a2 = d(i2.ref, f(o2));
    return "function" == typeof r2 || i2.isPresent ? n.cloneElement(o2, { ref: a2 }) : null;
  }, "Presence");
  function u(t2) {
    let [e2, r2] = n.useState(), o2 = n.useRef(null), l2 = n.useRef(t2), u2 = n.useRef("none"), c2 = n.useRef(void 0), [d2, f2] = s(t2 ? "mounted" : "unmounted", { mounted: { UNMOUNT: "unmounted", ANIMATION_OUT: "unmountSuspended" }, unmountSuspended: { MOUNT: "mounted", ANIMATION_END: "unmounted" }, unmounted: { MOUNT: "mounted" } });
    return n.useEffect(() => {
      var _a;
      "mounted" === d2 ? (u2.current = (_a = c2.current) != null ? _a : h(o2.current), c2.current = void 0) : u2.current = "none";
    }, [d2]), (0, i.N)(() => {
      let e3 = o2.current, r3 = l2.current;
      if (r3 !== t2) {
        let n2 = u2.current, i2 = h(e3);
        t2 ? (c2.current = i2, f2("MOUNT")) : "none" === i2 || (e3 == null ? void 0 : e3.display) === "none" ? f2("UNMOUNT") : r3 && n2 !== i2 ? f2("ANIMATION_OUT") : f2("UNMOUNT"), l2.current = t2;
      }
    }, [t2, f2]), (0, i.N)(() => {
      var _a;
      if (e2) {
        let t3, r3 = (_a = e2.ownerDocument.defaultView) != null ? _a : window, n2 = a((n3) => {
          let i3 = h(o2.current).includes(CSS.escape(n3.animationName));
          if (n3.target === e2 && i3 && (f2("ANIMATION_END"), !l2.current)) {
            let n4 = e2.style.animationFillMode;
            e2.style.animationFillMode = "forwards", t3 = r3.setTimeout(() => {
              "forwards" === e2.style.animationFillMode && (e2.style.animationFillMode = n4);
            });
          }
        }, "handleAnimationEnd"), i2 = a((t4) => {
          t4.target === e2 && (u2.current = h(o2.current));
        }, "handleAnimationStart");
        return e2.addEventListener("animationstart", i2), e2.addEventListener("animationcancel", n2), e2.addEventListener("animationend", n2), () => {
          r3.clearTimeout(t3), e2.removeEventListener("animationstart", i2), e2.removeEventListener("animationcancel", n2), e2.removeEventListener("animationend", n2);
        };
      }
      f2("ANIMATION_END");
    }, [e2, f2]), { isPresent: ["mounted", "unmountSuspended"].includes(d2), ref: n.useCallback((t3) => {
      if (t3) {
        let e3 = getComputedStyle(t3);
        o2.current = e3, c2.current = h(e3);
      } else
        o2.current = null;
      r2(t3);
    }, []) };
  }
  function c(t2, e2) {
    if ("function" == typeof t2)
      return t2(e2);
    null != t2 && (t2.current = e2);
  }
  function d() {
    for (var t2 = arguments.length, e2 = Array(t2), r2 = 0; r2 < t2; r2++)
      e2[r2] = arguments[r2];
    let i2 = n.useRef(e2);
    return i2.current = e2, n.useCallback((t3) => {
      let e3 = i2.current, r3 = false, n2 = e3.map((e4) => {
        let n3 = c(e4, t3);
        return r3 || "function" != typeof n3 || (r3 = true), n3;
      });
      if (r3)
        return () => {
          for (let t4 = 0; t4 < n2.length; t4++) {
            let r4 = n2[t4];
            "function" == typeof r4 ? r4() : c(e3[t4], null);
          }
        };
    }, []);
  }
  function h(t2) {
    return (t2 == null ? void 0 : t2.animationName) || "none";
  }
  function f(t2) {
    var _a, _b;
    let e2 = (_a = Object.getOwnPropertyDescriptor(t2.props, "ref")) == null ? void 0 : _a.get, r2 = e2 && "isReactWarning" in e2 && e2.isReactWarning;
    return r2 ? t2.ref : (r2 = (e2 = (_b = Object.getOwnPropertyDescriptor(t2, "ref")) == null ? void 0 : _b.get) && "isReactWarning" in e2 && e2.isReactWarning) ? t2.props.ref : t2.props.ref || t2.ref;
  }
  a(u, "usePresence"), a(c, "setRef"), a(d, "useStableComposedRefs"), a(h, "getAnimationName"), a(f, "getElementRef"), r.d(e, { C: () => l });
}, Ew(t, e, r) {
  var n = r("D"), i = r("S6"), o = r("kj"), a = r("J"), s = Object.defineProperty, l = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "select", "span", "svg", "ul"].reduce((t2, e2) => {
    let r2 = (0, o.TL)(`Primitive.${e2}`), i2 = n.forwardRef((t3, n2) => {
      let { asChild: i3, ...o2 } = t3;
      return "u" > typeof window && (window[Symbol.for("radix-ui")] = true), (0, a.jsx)(i3 ? r2 : e2, { ...o2, ref: n2 });
    });
    return i2.displayName = `Primitive.${e2}`, { ...t2, [e2]: i2 };
  }, {});
  function u(t2, e2) {
    t2 && i.flushSync(() => t2.dispatchEvent(e2));
  }
  s(u, "name", { value: "dispatchDiscreteCustomEvent", configurable: true }), r.d(e, { hO: () => u, sG: () => l });
}, ZZ(t, e, r) {
  var n = r("D"), i = r("oH"), o = r("x4"), a = r("jD"), s = r("Cu"), l = r("zs"), u = r("Ew"), c = r("FKd"), d = r("it"), h = r("e6"), f = r("sP"), p = r("TO"), g = r("J"), m = Object.defineProperty, v = (t2, e2) => m(t2, "name", { value: e2, configurable: true }), y = "rovingFocusGroup.onEntryFocus", b = { bubbles: false, cancelable: true }, x = "RovingFocusGroup", [w, k, C] = (0, o.N)(x), [S, E] = (0, s.A)(x, [C]), [M, P] = S(x), R = n.forwardRef(v(function(t2, e2) {
    return (0, g.jsx)(w.Provider, { scope: t2.__scopeRovingFocusGroup, children: (0, g.jsx)(w.Slot, { scope: t2.__scopeRovingFocusGroup, children: (0, g.jsx)(L, { ...t2, ref: e2 }) }) });
  }, "RovingFocusGroup")), L = n.forwardRef(v(function(t2, e2) {
    let { __scopeRovingFocusGroup: r2, orientation: o2, loop: s2 = false, dir: l2, currentTabStopId: f2, defaultCurrentTabStopId: p2, onCurrentTabStopIdChange: m2, onEntryFocus: v2, preventScrollOnEntryFocus: w2 = false, ...C2 } = t2, S2 = n.useRef(null), E2 = (0, a.s)(e2, S2), P2 = (0, h.jH)(l2), [R2, L2] = (0, d.i)({ prop: f2, defaultProp: p2 != null ? p2 : null, onChange: m2, caller: x }), [T2, A2] = n.useState(false), j2 = (0, c.c)(v2), D2 = k(r2), I2 = n.useRef(false), [_, F] = n.useState(0);
    return n.useEffect(() => {
      let t3 = S2.current;
      if (t3)
        return t3.addEventListener(y, j2), () => t3.removeEventListener(y, j2);
    }, [j2]), (0, g.jsx)(M, { scope: r2, orientation: o2, dir: P2, loop: s2, currentTabStopId: R2, onItemFocus: n.useCallback((t3) => L2(t3), [L2]), onItemShiftTab: n.useCallback(() => A2(true), []), onFocusableItemAdd: n.useCallback(() => F((t3) => t3 + 1), []), onFocusableItemRemove: n.useCallback(() => F((t3) => t3 - 1), []), children: (0, g.jsx)(u.sG.div, { tabIndex: T2 || 0 === _ ? -1 : 0, "data-orientation": o2, ...C2, ref: E2, style: { outline: "none", ...t2.style }, onMouseDown: (0, i.mK)(t2.onMouseDown, () => {
      I2.current = true;
    }), onFocus: (0, i.mK)(t2.onFocus, (t3) => {
      let e3 = !I2.current;
      if (t3.target === t3.currentTarget && e3 && !T2) {
        let e4 = new CustomEvent(y, b);
        if (t3.currentTarget.dispatchEvent(e4), !e4.defaultPrevented) {
          let t4 = D2().filter((t5) => t5.focusable);
          O([t4.find((t5) => t5.active), t4.find((t5) => t5.id === R2), ...t4].filter(Boolean).map((t5) => t5.ref.current), w2);
        }
      }
      I2.current = false;
    }), onBlur: (0, i.mK)(t2.onBlur, () => A2(false)) }) });
  }, "RovingFocusGroupImpl")), T = n.forwardRef(v(function(t2, e2) {
    let { __scopeRovingFocusGroup: r2, focusable: o2 = true, active: a2 = false, tabStopId: s2, children: c2, ...d2 } = t2, h2 = (0, l.B)(), m2 = s2 || h2, v2 = P("RovingFocusGroupItem", r2), y2 = v2.currentTabStopId === m2, b2 = k(r2), { onFocusableItemAdd: x2, onFocusableItemRemove: C2, currentTabStopId: S2 } = v2, E2 = (0, p.z)();
    return (0, f.N)(() => {
      if (E2 && o2)
        return x2(), () => C2();
    }, [E2, o2, x2, C2]), n.useEffect(() => {
      if (!E2 && o2)
        return x2(), () => C2();
    }, [E2, o2, x2, C2]), (0, g.jsx)(w.ItemSlot, { scope: r2, id: m2, focusable: o2, active: a2, children: (0, g.jsx)(u.sG.span, { tabIndex: y2 ? 0 : -1, "data-orientation": v2.orientation, ...d2, ref: e2, onMouseDown: (0, i.mK)(t2.onMouseDown, (t3) => {
      o2 ? v2.onItemFocus(m2) : t3.preventDefault();
    }), onFocus: (0, i.mK)(t2.onFocus, () => v2.onItemFocus(m2)), onKeyDown: (0, i.mK)(t2.onKeyDown, (t3) => {
      if ("Tab" === t3.key && t3.shiftKey)
        return void v2.onItemShiftTab();
      if (t3.target !== t3.currentTarget)
        return;
      let e3 = D(t3, v2.orientation, v2.dir);
      if (void 0 !== e3) {
        if (t3.metaKey || t3.ctrlKey || t3.altKey || t3.shiftKey)
          return;
        t3.preventDefault();
        let r3 = b2().filter((t4) => t4.focusable).map((t4) => t4.ref.current);
        if ("last" === e3)
          r3.reverse();
        else if ("prev" === e3 || "next" === e3) {
          "prev" === e3 && r3.reverse();
          let n2 = r3.indexOf(t3.currentTarget);
          r3 = v2.loop ? I(r3, n2 + 1) : r3.slice(n2 + 1);
        }
        setTimeout(() => O(r3));
      }
    }), children: "function" == typeof c2 ? c2({ isCurrentTabStop: y2, hasTabStop: null != S2 }) : c2 }) });
  }, "RovingFocusGroupItem")), A = { ArrowLeft: "prev", ArrowUp: "prev", ArrowRight: "next", ArrowDown: "next", PageUp: "first", Home: "first", PageDown: "last", End: "last" };
  function j(t2, e2) {
    return "rtl" !== e2 ? t2 : "ArrowLeft" === t2 ? "ArrowRight" : "ArrowRight" === t2 ? "ArrowLeft" : t2;
  }
  function D(t2, e2, r2) {
    let n2 = j(t2.key, r2);
    if (!("vertical" === e2 && ["ArrowLeft", "ArrowRight"].includes(n2)) && !("horizontal" === e2 && ["ArrowUp", "ArrowDown"].includes(n2)))
      return A[n2];
  }
  function O(t2) {
    let e2 = arguments.length > 1 && void 0 !== arguments[1] && arguments[1], r2 = document.activeElement;
    for (let n2 of t2)
      if (n2 === r2 || (n2.focus({ preventScroll: e2 }), document.activeElement !== r2))
        return;
  }
  function I(t2, e2) {
    return t2.map((r2, n2) => t2[(e2 + n2) % t2.length]);
  }
  v(j, "getDirectionAwareKey"), v(D, "getFocusIntent"), v(O, "focusFirst"), v(I, "wrapArray"), r.d(e, { RG: () => E, bL: () => R, q7: () => T });
}, dT(t, e, r) {
  var n = r("D"), i = r("S6"), o = r("cV"), a = r("oH"), s = r("x4"), l = r("jD"), u = r("Cu"), c = r("e6"), d = r("FK"), h = r("gT"), f = r("Ag"), p = r("zs"), g = r("Hd"), m = r("BT"), v = r("KQ"), y = r("Ew"), b = r("kj"), x = r("FKd"), w = r("it"), k = r("sP"), C = r("R3"), S = r("Dg"), E = r("Ir"), M = r("J"), P = Object.defineProperty, R = (t2, e2) => P(t2, "name", { value: e2, configurable: true }), L = [" ", "Enter", "ArrowUp", "ArrowDown"], T = [" ", "Enter"], A = "Select", [j, D, O] = (0, s.N)(A), [I, _] = (0, u.A)(A, [O, g.Bk]), F = (0, g.Bk)(), [B, V] = I(A), [z, H] = I(A);
  function N(t2) {
    let { __scopeSelect: e2, children: r2, open: i2, defaultOpen: o2, onOpenChange: a2, value: s2, defaultValue: l2, onValueChange: u2, dir: d2, name: h2, autoComplete: f2, disabled: m2, required: v2, form: y2, internal_do_not_use_render: b2 } = t2, x2 = F(e2), [k2, C2] = n.useState(null), [S2, E2] = n.useState(null), [P2, L2] = n.useState(false), T2 = (0, c.jH)(d2), [D2, O2] = (0, w.i)({ prop: i2, defaultProp: o2 != null ? o2 : false, onChange: a2, caller: A }), [I2, _2] = (0, w.i)({ prop: s2, defaultProp: l2, onChange: u2, caller: A }), V2 = n.useRef(null), H2 = n.useRef(false), [N2, U2] = n.useState(null), W2 = R((t3) => {
      U2({ value: t3, hasConsumerStoppedPropagation: H2.current }), _2(t3);
    }, "handleUserSelect"), K2 = n.useRef(I2);
    n.useEffect(() => {
      let t3 = y2 ? k2 == null ? void 0 : k2.ownerDocument.getElementById(y2) : k2 == null ? void 0 : k2.form;
      if (t3 instanceof HTMLFormElement) {
        let e3 = R(() => _2(K2.current), "reset");
        return t3.addEventListener("reset", e3), () => t3.removeEventListener("reset", e3);
      }
    }, [y2, k2, _2]);
    let $2 = !k2 || !!y2 || !!k2.closest("form"), [G2, q2] = n.useState(/* @__PURE__ */ new Set()), Q2 = (0, p.B)(), Z2 = Array.from(G2).map((t3) => t3.props.value).join(";"), X2 = n.useCallback((t3) => {
      q2((e3) => new Set(e3).add(t3));
    }, []), Y2 = n.useCallback((t3) => {
      q2((e3) => {
        let r3 = new Set(e3);
        return r3.delete(t3), r3;
      });
    }, []), J2 = { required: v2, trigger: k2, onTriggerChange: C2, valueNode: S2, onValueNodeChange: E2, valueNodeHasChildren: P2, onValueNodeHasChildrenChange: L2, contentId: Q2, value: I2, onValueChange: _2, hasConsumerStoppedPropagationRef: H2, userSelection: N2, onUserSelect: W2, open: D2, onOpenChange: O2, dir: T2, triggerPointerDownPosRef: V2, disabled: m2, name: h2, autoComplete: f2, form: y2, nativeOptions: G2, nativeSelectKey: Z2, isFormControl: $2 };
    return (0, M.jsx)(g.bL, { ...x2, children: (0, M.jsx)(B, { scope: e2, ...J2, children: (0, M.jsx)(j.Provider, { scope: e2, children: (0, M.jsx)(z, { scope: e2, onNativeOptionAdd: X2, onNativeOptionRemove: Y2, children: tS(b2) ? b2(J2) : r2 }) }) }) });
  }
  R(N, "SelectProvider");
  var U = R((t2) => {
    let { __scopeSelect: e2, children: r2, ...n2 } = t2;
    return (0, M.jsx)(N, { __scopeSelect: e2, ...n2, internal_do_not_use_render: (t3) => {
      let { isFormControl: n3 } = t3;
      return (0, M.jsxs)(M.Fragment, { children: [r2, n3 ? (0, M.jsx)(tC, { __scopeSelect: e2 }) : null] });
    } });
  }, "Select"), W = n.forwardRef(R(function(t2, e2) {
    let { __scopeSelect: r2, disabled: i2 = false, ...o2 } = t2, s2 = F(r2), u2 = V("SelectTrigger", r2), c2 = u2.disabled || i2, d2 = (0, l.s)(e2, u2.onTriggerChange), h2 = D(r2), f2 = n.useRef("touch"), [p2, m2, v2] = tM((t3) => {
      let e3 = h2().filter((t4) => !t4.disabled), r3 = e3.find((t4) => t4.value === u2.value), n2 = tP(e3, t3, r3);
      void 0 !== n2 && u2.onUserSelect(n2.value);
    }), b2 = R((t3) => {
      c2 || (u2.onOpenChange(true), v2()), t3 && (u2.triggerPointerDownPosRef.current = { x: Math.round(t3.pageX), y: Math.round(t3.pageY) });
    }, "handleOpen");
    return (0, M.jsx)(g.Mz, { asChild: true, ...s2, children: (0, M.jsx)(y.sG.button, { type: "button", role: "combobox", "aria-controls": u2.open ? u2.contentId : void 0, "aria-expanded": u2.open, "aria-required": u2.required, "aria-autocomplete": "none", dir: u2.dir, "data-state": u2.open ? "open" : "closed", disabled: c2, "data-disabled": c2 ? "" : void 0, "data-placeholder": tE(u2.value) ? "" : void 0, ...o2, ref: d2, onClick: (0, a.mK)(o2.onClick, (t3) => {
      t3.currentTarget.focus(), "mouse" !== f2.current && b2(t3);
    }), onPointerDown: (0, a.mK)(o2.onPointerDown, (t3) => {
      f2.current = t3.pointerType;
      let e3 = t3.target;
      e3.hasPointerCapture(t3.pointerId) && e3.releasePointerCapture(t3.pointerId), 0 === t3.button && false === t3.ctrlKey && "mouse" === t3.pointerType && (b2(t3), t3.preventDefault());
    }), onKeyDown: (0, a.mK)(o2.onKeyDown, (t3) => {
      let e3 = "" !== p2.current;
      t3.ctrlKey || t3.altKey || t3.metaKey || 1 !== t3.key.length || (u2.hasConsumerStoppedPropagationRef.current = t3.isPropagationStopped(), m2(t3.key)), (!e3 || " " !== t3.key) && L.includes(t3.key) && (b2(), t3.preventDefault());
    }) }) });
  }, "SelectTrigger")), K = n.forwardRef(R(function(t2, e2) {
    let { __scopeSelect: r2, className: i2, style: o2, children: a2, placeholder: s2 = "", ...u2 } = t2, c2 = V("SelectValue", r2), { onValueNodeHasChildrenChange: d2 } = c2, h2 = void 0 !== a2, f2 = (0, l.s)(e2, c2.onValueNodeChange);
    (0, k.N)(() => {
      d2(h2);
    }, [d2, h2]);
    let p2 = tE(c2.value);
    return (0, M.jsx)(y.sG.span, { ...u2, asChild: !p2 && u2.asChild, ref: f2, style: { pointerEvents: "none" }, children: (0, M.jsx)(n.Fragment, { children: p2 ? s2 : a2 }, p2 ? "placeholder" : "value") });
  }, "SelectValue")), $ = n.forwardRef(R(function(t2, e2) {
    let { __scopeSelect: r2, children: n2, ...i2 } = t2;
    return (0, M.jsx)(y.sG.span, { "aria-hidden": true, ...i2, ref: e2, children: n2 || "\u25BC" });
  }, "SelectIcon")), [G, q] = I("SelectPortal", { forceMount: void 0 }), Q = R((t2) => {
    let { __scopeSelect: e2, forceMount: r2, ...n2 } = t2;
    return (0, M.jsx)(G, { scope: t2.__scopeSelect, forceMount: r2, children: (0, M.jsx)(m.Z, { asChild: true, ...n2 }) });
  }, "SelectPortal"), Z = "SelectContent", X = n.forwardRef(R(function(t2, e2) {
    let r2 = q(Z, t2.__scopeSelect), { forceMount: i2 = r2.forceMount, ...o2 } = t2, a2 = V(Z, t2.__scopeSelect), [s2, l2] = n.useState();
    return (0, k.N)(() => {
      l2(new DocumentFragment());
    }, []), (0, M.jsx)(v.C, { present: i2 || a2.open, children: (t3) => {
      let { present: r3 } = t3;
      return r3 ? (0, M.jsx)(tr, { ...o2, ref: e2 }) : (0, M.jsx)(Y, { ...o2, fragment: s2 });
    } });
  }, "SelectContent")), Y = n.forwardRef(R(function(t2, e2) {
    let { __scopeSelect: r2, children: n2, fragment: o2 } = t2;
    return o2 ? i.createPortal((0, M.jsx)(J, { scope: r2, children: (0, M.jsx)(j.Slot, { scope: r2, children: (0, M.jsx)("div", { ref: e2, children: n2 }) }) }), o2) : null;
  }, "SelectContentFragment")), [J, tt] = I(Z), te = (0, b.TL)("SelectContent.RemoveScroll"), tr = n.forwardRef(R(function(t2, e2) {
    let { __scopeSelect: r2 } = t2, { position: i2 = "item-aligned", onCloseAutoFocus: o2, onEscapeKeyDown: s2, onPointerDownOutside: u2, side: c2, sideOffset: p2, align: g2, alignOffset: m2, arrowPadding: v2, collisionBoundary: y2, collisionPadding: b2, sticky: x2, hideWhenDetached: w2, avoidCollisions: k2, ...C2 } = t2, P2 = V(Z, r2), [L2, T2] = n.useState(null), [A2, j2] = n.useState(null), O2 = (0, l.s)(e2, T2), [I2, _2] = n.useState(null), [F2, B2] = n.useState(null), z2 = D(r2), [H2, N2] = n.useState(false), U2 = n.useCallback(() => N2(true), []), W2 = n.useRef(false), K2 = n.useRef(false), $2 = n.useRef(false);
    n.useEffect(() => {
      if (L2)
        return (0, S.Eq)(L2);
    }, [L2]), (0, h.Oh)();
    let G2 = n.useCallback((t3) => {
      let [e3, ...r3] = z2().map((t4) => t4.ref.current), [n2] = r3.slice(-1), i3 = document.activeElement;
      for (let r4 of t3)
        if (r4 === i3 || (r4 == null ? void 0 : r4.scrollIntoView({ block: "nearest" }), r4 === e3 && A2 && (A2.scrollTop = 0), r4 === n2 && A2 && (A2.scrollTop = A2.scrollHeight), r4 == null ? void 0 : r4.focus(), document.activeElement !== i3))
          return;
    }, [z2, A2]), q2 = n.useCallback(() => G2([I2, L2]), [G2, I2, L2]);
    n.useEffect(() => {
      H2 && q2();
    }, [H2, q2]);
    let { onOpenChange: Q2, triggerPointerDownPosRef: X2 } = P2;
    n.useEffect(() => {
      if (L2) {
        let t3 = { x: 0, y: 0 }, e3 = R((e4) => {
          var _a, _b, _c, _d;
          t3 = { x: Math.abs(Math.round(e4.pageX) - ((_b = (_a = X2.current) == null ? void 0 : _a.x) != null ? _b : 0)), y: Math.abs(Math.round(e4.pageY) - ((_d = (_c = X2.current) == null ? void 0 : _c.y) != null ? _d : 0)) };
        }, "handlePointerMove"), r3 = R((r4) => {
          t3.x <= 10 && t3.y <= 10 ? r4.preventDefault() : r4.composedPath().includes(L2) || Q2(false), document.removeEventListener("pointermove", e3), X2.current = null;
        }, "handlePointerUp");
        return null !== X2.current && (document.addEventListener("pointermove", e3), document.addEventListener("pointerup", r3, { capture: true, once: true })), () => {
          document.removeEventListener("pointermove", e3), document.removeEventListener("pointerup", r3, { capture: true });
        };
      }
    }, [L2, Q2, X2]), n.useEffect(() => {
      let t3 = R(() => Q2(false), "close");
      return window.addEventListener("blur", t3), window.addEventListener("resize", t3), () => {
        window.removeEventListener("blur", t3), window.removeEventListener("resize", t3);
      };
    }, [Q2]);
    let [Y2, tt2] = tM((t3) => {
      let e3 = z2().filter((t4) => !t4.disabled), r3 = e3.find((t4) => t4.ref.current === document.activeElement), n2 = tP(e3, t3, r3);
      n2 && setTimeout(() => {
        var _a;
        return (_a = n2.ref.current) == null ? void 0 : _a.focus();
      });
    }), tr2 = n.useCallback((t3, e3, r3) => {
      let n2 = !K2.current;
      n2 && (K2.current = true);
      let i3 = !W2.current && !r3;
      void 0 !== P2.value && P2.value === e3 || i3 ? (_2(t3), i3 && (W2.current = true)) : n2 && _2(t3);
    }, [P2.value]), to2 = n.useCallback(() => L2 == null ? void 0 : L2.focus(), [L2]), ta2 = n.useCallback((t3, e3, r3) => {
      if (!t3)
        return;
      let n2 = !$2.current;
      n2 && ($2.current = true);
      let i3 = !W2.current && !r3;
      void 0 !== P2.value && P2.value === e3 || i3 ? B2(t3) : n2 && B2(t3);
    }, [P2.value]), ts2 = "popper" === i2 ? ti : tn;
    return (0, M.jsx)(J, { scope: r2, content: L2, viewport: A2, onViewportChange: j2, itemRefCallback: tr2, selectedItem: I2, onItemLeave: to2, itemTextRefCallback: ta2, focusSelectedItem: q2, selectedItemText: F2, position: i2, isPositioned: H2, searchRef: Y2, children: (0, M.jsx)(E.A, { as: te, allowPinchZoom: true, children: (0, M.jsx)(f.n1, { asChild: true, trapped: P2.open, onMountAutoFocus: (t3) => {
      t3.preventDefault();
    }, onUnmountAutoFocus: (0, a.mK)(o2, (t3) => {
      var _a;
      (_a = P2.trigger) == null ? void 0 : _a.focus({ preventScroll: true }), t3.preventDefault();
    }), children: (0, M.jsx)(d.qW, { asChild: true, disableOutsidePointerEvents: true, onEscapeKeyDown: s2, onPointerDownOutside: u2, onFocusOutside: (t3) => t3.preventDefault(), onDismiss: () => P2.onOpenChange(false), children: (0, M.jsx)(ts2, { role: "listbox", id: P2.contentId, "data-state": P2.open ? "open" : "closed", dir: P2.dir, onContextMenu: (t3) => t3.preventDefault(), ...C2, ...ts2 === ti ? { side: c2, sideOffset: p2, align: g2, alignOffset: m2, arrowPadding: v2, collisionBoundary: y2, collisionPadding: b2, sticky: x2, hideWhenDetached: w2, avoidCollisions: k2 } : {}, onPlaced: U2, ref: O2, style: { display: "flex", flexDirection: "column", outline: "none", ...C2.style }, onKeyDown: (0, a.mK)(C2.onKeyDown, (t3) => {
      let e3 = t3.ctrlKey || t3.altKey || t3.metaKey;
      if ("Tab" === t3.key && t3.preventDefault(), e3 || 1 !== t3.key.length || tt2(t3.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(t3.key)) {
        let e4 = z2().filter((t4) => !t4.disabled).map((t4) => t4.ref.current);
        if (["ArrowUp", "End"].includes(t3.key) && (e4 = e4.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(t3.key)) {
          let r3 = t3.target, n2 = e4.indexOf(r3);
          e4 = e4.slice(n2 + 1);
        }
        setTimeout(() => G2(e4)), t3.preventDefault();
      }
    }) }) }) }) }) });
  }, "SelectContentImpl")), tn = n.forwardRef(R(function(t2, e2) {
    let { __scopeSelect: r2, onPlaced: i2, ...a2 } = t2, s2 = V(Z, r2), u2 = tt(Z, r2), [c2, d2] = n.useState(null), [h2, f2] = n.useState(null), p2 = (0, l.s)(e2, f2), g2 = D(r2), m2 = n.useRef(false), v2 = n.useRef(true), { viewport: b2, selectedItem: x2, selectedItemText: w2, focusSelectedItem: C2 } = u2, S2 = n.useCallback(() => {
      if (s2.trigger && s2.valueNode && c2 && h2 && b2 && x2 && w2) {
        let t3 = s2.trigger.getBoundingClientRect(), e3 = h2.getBoundingClientRect(), r3 = s2.valueNode.getBoundingClientRect(), n2 = w2.getBoundingClientRect();
        if ("rtl" !== s2.dir) {
          let i3 = n2.left - e3.left, a4 = r3.left - i3, s3 = t3.left - a4, l3 = t3.width + s3, u4 = Math.max(l3, e3.width), d4 = window.innerWidth - 10, h3 = (0, o.q)(a4, [10, Math.max(10, d4 - u4)]);
          c2.style.minWidth = l3 + "px", c2.style.left = h3 + "px";
        } else {
          let i3 = e3.right - n2.right, a4 = window.innerWidth - r3.right - i3, s3 = window.innerWidth - t3.right - a4, l3 = t3.width + s3, u4 = Math.max(l3, e3.width), d4 = window.innerWidth - 10, h3 = (0, o.q)(a4, [10, Math.max(10, d4 - u4)]);
          c2.style.minWidth = l3 + "px", c2.style.right = h3 + "px";
        }
        let a3 = g2(), l2 = window.innerHeight - 20, u3 = b2.scrollHeight, d3 = window.getComputedStyle(h2), f3 = parseInt(d3.borderTopWidth, 10), p3 = parseInt(d3.paddingTop, 10), v3 = parseInt(d3.borderBottomWidth, 10), y2 = f3 + p3 + u3 + parseInt(d3.paddingBottom, 10) + v3, k2 = Math.min(5 * x2.offsetHeight, y2), C3 = window.getComputedStyle(b2), S3 = parseInt(C3.paddingTop, 10), E3 = parseInt(C3.paddingBottom, 10), M2 = t3.top + t3.height / 2 - 10, P3 = x2.offsetHeight / 2, R3 = f3 + p3 + (x2.offsetTop + P3);
        if (R3 <= M2) {
          let t4 = a3.length > 0 && x2 === a3[a3.length - 1].ref.current;
          c2.style.bottom = "0px";
          let e4 = Math.max(l2 - M2, P3 + (t4 ? E3 : 0) + (h2.clientHeight - b2.offsetTop - b2.offsetHeight) + v3);
          c2.style.height = R3 + e4 + "px";
        } else {
          let t4 = a3.length > 0 && x2 === a3[0].ref.current;
          c2.style.top = "0px";
          let e4 = Math.max(M2, f3 + b2.offsetTop + (t4 ? S3 : 0) + P3);
          c2.style.height = e4 + (y2 - R3) + "px", b2.scrollTop = R3 - M2 + b2.offsetTop;
        }
        c2.style.margin = "10px 0", c2.style.minHeight = k2 + "px", c2.style.maxHeight = l2 + "px", i2 == null ? void 0 : i2(), requestAnimationFrame(() => m2.current = true);
      }
    }, [g2, s2.trigger, s2.valueNode, c2, h2, b2, x2, w2, s2.dir, i2]);
    (0, k.N)(() => S2(), [S2]);
    let [E2, P2] = n.useState();
    (0, k.N)(() => {
      h2 && P2(window.getComputedStyle(h2).zIndex);
    }, [h2]);
    let R2 = n.useCallback((t3) => {
      t3 && true === v2.current && (S2(), C2 == null ? void 0 : C2(), v2.current = false);
    }, [S2, C2]);
    return (0, M.jsx)(to, { scope: r2, contentWrapper: c2, shouldExpandOnScrollRef: m2, onScrollButtonChange: R2, children: (0, M.jsx)("div", { ref: d2, style: { display: "flex", flexDirection: "column", position: "fixed", zIndex: E2 }, children: (0, M.jsx)(y.sG.div, { ...a2, ref: p2, style: { boxSizing: "border-box", maxHeight: "100%", ...a2.style } }) }) });
  }, "SelectItemAlignedPosition")), ti = n.forwardRef(R(function(t2, e2) {
    let { __scopeSelect: r2, align: n2 = "start", collisionPadding: i2 = 10, ...o2 } = t2, a2 = F(r2);
    return (0, M.jsx)(g.UC, { ...a2, ...o2, ref: e2, align: n2, collisionPadding: i2, style: { boxSizing: "border-box", ...o2.style, "--radix-select-content-transform-origin": "var(--radix-popper-transform-origin)", "--radix-select-content-available-width": "var(--radix-popper-available-width)", "--radix-select-content-available-height": "var(--radix-popper-available-height)", "--radix-select-trigger-width": "var(--radix-popper-anchor-width)", "--radix-select-trigger-height": "var(--radix-popper-anchor-height)" } });
  }, "SelectPopperPosition")), [to, ta] = I(Z, {}), ts = "SelectViewport", tl = n.forwardRef(R(function(t2, e2) {
    let { __scopeSelect: r2, nonce: i2, ...o2 } = t2, s2 = tt(ts, r2), u2 = ta(ts, r2), c2 = (0, l.s)(e2, s2.onViewportChange), d2 = n.useRef(0);
    return (0, M.jsxs)(M.Fragment, { children: [(0, M.jsx)("style", { dangerouslySetInnerHTML: { __html: "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}" }, nonce: i2 }), (0, M.jsx)(j.Slot, { scope: r2, children: (0, M.jsx)(y.sG.div, { "data-radix-select-viewport": "", role: "presentation", ...o2, ref: c2, style: { position: "relative", flex: 1, overflow: "hidden auto", ...o2.style }, onScroll: (0, a.mK)(o2.onScroll, (t3) => {
      let e3 = t3.currentTarget, { contentWrapper: r3, shouldExpandOnScrollRef: n2 } = u2;
      if ((n2 == null ? void 0 : n2.current) && r3) {
        let t4 = Math.abs(d2.current - e3.scrollTop);
        if (t4 > 0) {
          let n3 = window.innerHeight - 20, i3 = Math.max(parseFloat(r3.style.minHeight), parseFloat(r3.style.height));
          if (i3 < n3) {
            let o3 = i3 + t4, a2 = Math.min(n3, o3), s3 = o3 - a2;
            r3.style.height = a2 + "px", "0px" === r3.style.bottom && (e3.scrollTop = s3 > 0 ? s3 : 0, r3.style.justifyContent = "flex-end");
          }
        }
      }
      d2.current = e3.scrollTop;
    }) }) })] });
  }, "SelectViewport")), [tu, tc] = I("SelectGroup"), td = "SelectItem", [th, tf] = I(td), tp = n.forwardRef(R(function(t2, e2) {
    let { __scopeSelect: r2, value: i2, disabled: o2 = false, textValue: s2, ...u2 } = t2, c2 = V(td, r2), d2 = tt(td, r2), h2 = c2.value === i2, [f2, g2] = n.useState(s2 != null ? s2 : ""), [m2, v2] = n.useState(false), b2 = (0, x.c)((t3) => {
      var _a;
      return (_a = d2.itemRefCallback) == null ? void 0 : _a.call(d2, t3, i2, o2);
    }), w2 = (0, l.s)(e2, b2), k2 = (0, p.B)(), C2 = n.useRef("touch");
    function S2(t3) {
      c2.hasConsumerStoppedPropagationRef.current = t3.isPropagationStopped(), c2.onUserSelect(i2), c2.onOpenChange(false);
    }
    return R(S2, "handleSelect"), (0, M.jsx)(th, { scope: r2, value: i2, disabled: o2, textId: k2, isSelected: h2, onItemTextChange: n.useCallback((t3) => {
      g2((e3) => {
        var _a;
        return e3 || ((_a = t3 == null ? void 0 : t3.textContent) != null ? _a : "").trim();
      });
    }, []), children: (0, M.jsx)(j.ItemSlot, { scope: r2, value: i2, disabled: o2, textValue: f2, children: (0, M.jsx)(y.sG.div, { role: "option", "aria-labelledby": k2, "data-highlighted": m2 ? "" : void 0, "aria-selected": h2 && m2, "data-state": h2 ? "checked" : "unchecked", "aria-disabled": o2 || void 0, "data-disabled": o2 ? "" : void 0, tabIndex: o2 ? void 0 : -1, ...u2, ref: w2, onFocus: (0, a.mK)(u2.onFocus, () => v2(true)), onBlur: (0, a.mK)(u2.onBlur, () => v2(false)), onClick: (0, a.mK)(u2.onClick, (t3) => {
      o2 || "mouse" !== C2.current && S2(t3);
    }), onPointerUp: (0, a.mK)(u2.onPointerUp, (t3) => {
      o2 || "mouse" === C2.current && S2(t3);
    }), onPointerDown: (0, a.mK)(u2.onPointerDown, (t3) => {
      C2.current = t3.pointerType;
    }), onPointerMove: (0, a.mK)(u2.onPointerMove, (t3) => {
      var _a;
      C2.current = t3.pointerType, o2 ? (_a = d2.onItemLeave) == null ? void 0 : _a.call(d2) : "mouse" === C2.current && t3.currentTarget.focus({ preventScroll: true });
    }), onPointerLeave: (0, a.mK)(u2.onPointerLeave, (t3) => {
      var _a;
      t3.currentTarget === document.activeElement && ((_a = d2.onItemLeave) == null ? void 0 : _a.call(d2));
    }), onKeyDown: (0, a.mK)(u2.onKeyDown, (t3) => {
      var _a;
      o2 || t3.target !== t3.currentTarget || (((_a = d2.searchRef) == null ? void 0 : _a.current) === "" || " " !== t3.key) && (T.includes(t3.key) && S2(t3), " " === t3.key && t3.preventDefault());
    }) }) }) });
  }, "SelectItem")), tg = "SelectItemText", tm = n.forwardRef(R(function(t2, e2) {
    let { __scopeSelect: r2, className: o2, style: a2, ...s2 } = t2, u2 = V(tg, r2), c2 = tt(tg, r2), d2 = tf(tg, r2), h2 = H(tg, r2), [f2, p2] = n.useState(null), g2 = (0, x.c)((t3) => {
      var _a;
      return (_a = c2.itemTextRefCallback) == null ? void 0 : _a.call(c2, t3, d2.value, d2.disabled);
    }), m2 = (0, l.s)(e2, p2, d2.onItemTextChange, g2), v2 = f2 == null ? void 0 : f2.textContent, b2 = n.useMemo(() => (0, M.jsx)("option", { value: d2.value, disabled: d2.disabled, children: v2 }, d2.value), [d2.disabled, d2.value, v2]), { onNativeOptionAdd: w2, onNativeOptionRemove: C2 } = h2;
    return (0, k.N)(() => (w2(b2), () => C2(b2)), [w2, C2, b2]), (0, M.jsxs)(M.Fragment, { children: [(0, M.jsx)(y.sG.span, { id: d2.textId, ...s2, ref: m2 }), d2.isSelected && u2.valueNode && !u2.valueNodeHasChildren && !tE(u2.value) ? i.createPortal(s2.children, u2.valueNode) : null] });
  }, "SelectItemText")), tv = n.forwardRef(R(function(t2, e2) {
    let { __scopeSelect: r2, ...n2 } = t2;
    return tf("SelectItemIndicator", r2).isSelected ? (0, M.jsx)(y.sG.span, { "aria-hidden": true, ...n2, ref: e2 }) : null;
  }, "SelectItemIndicator")), ty = "SelectScrollUpButton", tb = n.forwardRef(R(function(t2, e2) {
    let r2 = tt(ty, t2.__scopeSelect), i2 = ta(ty, t2.__scopeSelect), [o2, a2] = n.useState(false), s2 = (0, l.s)(e2, i2.onScrollButtonChange);
    return (0, k.N)(() => {
      if (r2.viewport && r2.isPositioned) {
        let t3 = function() {
          a2(e3.scrollTop > 0);
        };
        R(t3, "handleScroll");
        let e3 = r2.viewport;
        return t3(), e3.addEventListener("scroll", t3), () => e3.removeEventListener("scroll", t3);
      }
    }, [r2.viewport, r2.isPositioned]), o2 ? (0, M.jsx)(tk, { ...t2, ref: s2, onAutoScroll: () => {
      let { viewport: t3, selectedItem: e3 } = r2;
      t3 && e3 && (t3.scrollTop = t3.scrollTop - e3.offsetHeight);
    } }) : null;
  }, "SelectScrollUpButton")), tx = "SelectScrollDownButton", tw = n.forwardRef(R(function(t2, e2) {
    let r2 = tt(tx, t2.__scopeSelect), i2 = ta(tx, t2.__scopeSelect), [o2, a2] = n.useState(false), s2 = (0, l.s)(e2, i2.onScrollButtonChange);
    return (0, k.N)(() => {
      if (r2.viewport && r2.isPositioned) {
        let t3 = function() {
          let t4 = e3.scrollHeight - e3.clientHeight;
          a2(Math.ceil(e3.scrollTop) < t4);
        };
        R(t3, "handleScroll");
        let e3 = r2.viewport;
        return t3(), e3.addEventListener("scroll", t3), () => e3.removeEventListener("scroll", t3);
      }
    }, [r2.viewport, r2.isPositioned]), o2 ? (0, M.jsx)(tk, { ...t2, ref: s2, onAutoScroll: () => {
      let { viewport: t3, selectedItem: e3 } = r2;
      t3 && e3 && (t3.scrollTop = t3.scrollTop + e3.offsetHeight);
    } }) : null;
  }, "SelectScrollDownButton")), tk = n.forwardRef(R(function(t2, e2) {
    let { __scopeSelect: r2, onAutoScroll: i2, ...o2 } = t2, s2 = tt("SelectScrollButton", r2), l2 = n.useRef(null), u2 = D(r2), c2 = n.useCallback(() => {
      null !== l2.current && (window.clearInterval(l2.current), l2.current = null);
    }, []);
    return n.useEffect(() => () => c2(), [c2]), (0, k.N)(() => {
      var _a;
      let t3 = u2().find((t4) => t4.ref.current === document.activeElement);
      (_a = t3 == null ? void 0 : t3.ref.current) == null ? void 0 : _a.scrollIntoView({ block: "nearest" });
    }, [u2]), (0, M.jsx)(y.sG.div, { "aria-hidden": true, ...o2, ref: e2, style: { flexShrink: 0, ...o2.style }, onPointerDown: (0, a.mK)(o2.onPointerDown, () => {
      null === l2.current && (l2.current = window.setInterval(i2, 50));
    }), onPointerMove: (0, a.mK)(o2.onPointerMove, () => {
      var _a;
      (_a = s2.onItemLeave) == null ? void 0 : _a.call(s2), null === l2.current && (l2.current = window.setInterval(i2, 50));
    }), onPointerLeave: (0, a.mK)(o2.onPointerLeave, () => {
      c2();
    }) });
  }, "SelectScrollButtonImpl")), tC = n.forwardRef(R(function(t2, e2) {
    let { __scopeSelect: r2, ...i2 } = t2, o2 = V("SelectBubbleInput", r2), { value: a2, onValueChange: s2, required: u2, disabled: c2, name: d2, autoComplete: h2, form: f2, userSelection: p2 } = o2, { nativeOptions: g2, nativeSelectKey: m2 } = o2, v2 = n.useRef(null), b2 = (0, l.s)(e2, v2), x2 = a2 != null ? a2 : "", w2 = n.useRef(x2), k2 = n.useRef(p2), S2 = n.useRef(false), E2 = Array.from(g2).some((t3) => {
      var _a;
      return ((_a = t3.props.value) != null ? _a : "") === "";
    });
    return n.useEffect(() => {
      let t3 = v2.current;
      if (!t3)
        return;
      let e3 = Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype, "value").set, r3 = null !== p2 && p2 !== k2.current;
      k2.current = p2;
      let n2 = w2.current !== x2;
      if (w2.current = x2, r3 && !n2 && p2.value !== x2 && !p2.hasConsumerStoppedPropagation && e3) {
        S2.current = true;
        try {
          e3.call(t3, p2.value), t3.dispatchEvent(new Event("change", { bubbles: true }));
        } finally {
          S2.current = false, e3.call(t3, x2);
        }
        return;
      }
      let i3 = r3 && n2 && !p2.hasConsumerStoppedPropagation;
      if (n2 && e3) {
        let r4 = new Event("change", { bubbles: i3 });
        e3.call(t3, x2), t3.dispatchEvent(r4);
      }
    }, [x2, p2]), (0, M.jsxs)(y.sG.select, { "aria-hidden": true, required: u2, tabIndex: -1, name: d2, autoComplete: h2, disabled: c2, form: f2, onChange: (t3) => {
      S2.current || s2(t3.target.value);
    }, ...i2, style: { ...C.Qg, ...i2.style }, ref: b2, defaultValue: x2, children: [tE(a2) && !E2 ? (0, M.jsx)("option", { value: "" }) : null, Array.from(g2)] }, m2);
  }, "SelectBubbleInput"));
  function tS(t2) {
    return "function" == typeof t2;
  }
  function tE(t2) {
    return "" === t2 || void 0 === t2;
  }
  function tM(t2) {
    let e2 = (0, x.c)(t2), r2 = n.useRef(""), i2 = n.useRef(0), o2 = n.useCallback((t3) => {
      let n2 = r2.current + t3;
      function o3(t4) {
        r2.current = t4, window.clearTimeout(i2.current), "" !== t4 && (i2.current = window.setTimeout(() => o3(""), 1e3));
      }
      e2(n2), R(o3, "updateSearch"), o3(n2);
    }, [e2]), a2 = n.useCallback(() => {
      r2.current = "", window.clearTimeout(i2.current);
    }, []);
    return n.useEffect(() => () => window.clearTimeout(i2.current), []), [r2, o2, a2];
  }
  function tP(t2, e2, r2) {
    let n2 = e2.length > 1 && Array.from(e2).every((t3) => t3 === e2[0]) ? e2[0] : e2, i2 = r2 ? t2.indexOf(r2) : -1, o2 = tR(t2, Math.max(i2, 0));
    1 === n2.length && (o2 = o2.filter((t3) => t3 !== r2));
    let a2 = o2.find((t3) => t3.textValue.toLowerCase().startsWith(n2.toLowerCase()));
    return a2 !== r2 ? a2 : void 0;
  }
  function tR(t2, e2) {
    return t2.map((r2, n2) => t2[(e2 + n2) % t2.length]);
  }
  R(tS, "isFunction"), R(tE, "shouldShowPlaceholder"), R(tM, "useTypeaheadSearch"), R(tP, "findNextItem"), R(tR, "wrapArray"), r.d(e, { In: () => $, LM: () => tl, PP: () => tb, UC: () => X, VF: () => tv, WT: () => K, ZL: () => Q, bL: () => U, l9: () => W, p4: () => tm, q7: () => tp, wn: () => tw });
}, se(t, e, r) {
  var n = r("D"), i = r("cV"), o = r("oH"), a = r("jD"), s = r("Cu"), l = r("it"), u = r("e6"), c = r("LD"), d = r("Ew"), h = r("x4"), f = r("J"), p = Object.defineProperty, g = (t2, e2) => p(t2, "name", { value: e2, configurable: true }), m = "horizontal", v = ["PageUp", "PageDown"], y = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"], b = { "from-left": ["Home", "PageDown", "ArrowDown", "ArrowLeft"], "from-right": ["Home", "PageDown", "ArrowDown", "ArrowRight"], "from-bottom": ["Home", "PageDown", "ArrowDown", "ArrowLeft"], "from-top": ["Home", "PageDown", "ArrowUp", "ArrowLeft"] }, x = "Slider", [w, k, C] = (0, h.N)(x), [S, E] = (0, s.A)(x, [C]), [M, P] = S(x), R = n.forwardRef(g(function(t2, e2) {
    let { name: r2, min: s2 = 0, max: u2 = 100, step: c2 = 1, orientation: d2 = m, disabled: h2 = false, minStepsBetweenThumbs: p2 = 0, preserveThumbOrder: b2 = false, defaultValue: x2 = [s2], value: k2, onValueChange: C2 = g(() => {
    }, "onValueChange"), onValueCommit: S2 = g(() => {
    }, "onValueCommit"), inverted: E2 = false, form: P2, ...R2 } = t2, L2 = n.useRef(/* @__PURE__ */ new Set()), T2 = n.useRef(0), D2 = n.useRef(false), [O2, I2] = n.useState(null), _2 = d2 === m, [F2, B2] = n.useState(null), V2 = (0, a.s)(e2, B2), [z2 = [], H2] = (0, l.i)({ prop: k2, defaultProp: x2, onChange: g((t3) => {
      var _a;
      let e3 = [...L2.current];
      (_a = e3[T2.current]) == null ? void 0 : _a.focus({ preventScroll: true, focusVisible: D2.current }), D2.current = false, C2(t3);
    }, "onChange") }), N2 = n.useRef(z2), U2 = n.useRef(z2);
    function W2(t3) {
      let e3 = q(z2, t3);
      Q2(t3, e3);
    }
    function $2(t3) {
      Q2(t3, T2.current);
    }
    function G2() {
      String(z2) !== String(N2.current) && S2(z2);
    }
    function Q2(t3, e3) {
      let { commit: r3 } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : { commit: false }, n2 = J(c2), o2 = tt(Math.round((t3 - s2) / c2) * c2 + s2, n2), a2 = (0, i.q)(o2, [s2, u2]), l2 = p2 * c2;
      function d3(t4) {
        let r4 = b2 ? (0, i.q)(a2, [void 0 === t4[e3 - 1] ? s2 : t4[e3 - 1] + l2, void 0 === t4[e3 + 1] ? u2 : t4[e3 + 1] - l2]) : a2, n3 = K(t4, r4, e3);
        return X(n3, l2) ? { nextValues: n3, changedIndex: b2 ? e3 : n3.indexOf(r4), hasChanged: String(n3) !== String(t4) } : null;
      }
      g(d3, "getNextValues");
      let h3 = d3(z2);
      (h3 == null ? void 0 : h3.hasChanged) && I2(h3.nextValues), H2(function() {
        let t4 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [], e4 = d3(t4);
        return e4 ? (T2.current = e4.changedIndex, e4.hasChanged && r3 && S2(e4.nextValues), e4.hasChanged ? e4.nextValues : t4) : t4;
      });
    }
    return n.useEffect(() => {
      let t3 = P2 ? F2 == null ? void 0 : F2.ownerDocument.getElementById(P2) : F2 == null ? void 0 : F2.closest("form");
      if (t3 instanceof HTMLFormElement) {
        let e3 = g(() => H2(U2.current), "reset");
        return t3.addEventListener("reset", e3), () => t3.removeEventListener("reset", e3);
      }
    }, [F2, P2, H2]), g(W2, "handleSlideStart"), g($2, "handleSlideMove"), g(G2, "handleSlideEnd"), g(Q2, "updateValues"), (0, f.jsx)(M, { scope: t2.__scopeSlider, name: r2, disabled: h2, min: s2, max: u2, valueIndexToChangeRef: T2, thumbs: L2.current, values: z2, orientation: d2, form: P2, userRequestedValues: O2, children: (0, f.jsx)(w.Provider, { scope: t2.__scopeSlider, children: (0, f.jsx)(w.Slot, { scope: t2.__scopeSlider, children: (0, f.jsx)(_2 ? A : j, { "aria-disabled": h2, "data-disabled": h2 ? "" : void 0, ...R2, ref: V2, onPointerDown: (0, o.mK)(R2.onPointerDown, () => {
      h2 || (N2.current = z2, D2.current = false);
    }), min: s2, max: u2, inverted: E2, onSlideStart: h2 ? void 0 : W2, onSlideMove: h2 ? void 0 : $2, onSlideEnd: h2 ? void 0 : G2, onHomeKeyDown: () => {
      h2 || (D2.current = true, Q2(s2, 0, { commit: true }));
    }, onEndKeyDown: () => {
      h2 || (D2.current = true, Q2(u2, z2.length - 1, { commit: true }));
    }, onStepKeyDown: (t3) => {
      let { event: e3, direction: r3 } = t3;
      if (!h2) {
        D2.current = true;
        let t4 = v.includes(e3.key) || e3.shiftKey && y.includes(e3.key), n2 = T2.current;
        Q2(te(z2[n2], { min: s2, step: c2, direction: r3, multiplier: t4 ? 10 : 1 }), n2, { commit: true });
      }
    } }) }) }) });
  }, "Slider")), [L, T] = S(x, { startEdge: "left", endEdge: "right", size: "width", direction: 1 }), A = n.forwardRef(g(function(t2, e2) {
    let { min: r2, max: i2, dir: o2, inverted: s2, onSlideStart: l2, onSlideMove: c2, onSlideEnd: d2, onStepKeyDown: h2, ...p2 } = t2, [m2, v2] = n.useState(null), y2 = (0, a.s)(e2, v2), x2 = n.useRef(void 0), w2 = (0, u.jH)(o2), k2 = "ltr" === w2, C2 = k2 && !s2 || !k2 && s2;
    function S2(t3) {
      let e3 = x2.current || m2.getBoundingClientRect(), n2 = Y([0, e3.width], C2 ? [r2, i2] : [i2, r2]);
      return x2.current = e3, n2(t3 - e3.left);
    }
    return g(S2, "getValueFromPointer"), (0, f.jsx)(L, { scope: t2.__scopeSlider, startEdge: C2 ? "left" : "right", endEdge: C2 ? "right" : "left", direction: C2 ? 1 : -1, size: "width", children: (0, f.jsx)(D, { dir: w2, "data-orientation": "horizontal", ...p2, ref: y2, style: { ...p2.style, "--radix-slider-thumb-transform": "translateX(-50%)" }, onSlideStart: (t3) => {
      let e3 = S2(t3.clientX);
      l2 == null ? void 0 : l2(e3);
    }, onSlideMove: (t3) => {
      let e3 = S2(t3.clientX);
      c2 == null ? void 0 : c2(e3);
    }, onSlideEnd: () => {
      x2.current = void 0, d2 == null ? void 0 : d2();
    }, onStepKeyDown: (t3) => {
      let e3 = b[C2 ? "from-left" : "from-right"].includes(t3.key);
      h2 == null ? void 0 : h2({ event: t3, direction: e3 ? -1 : 1 });
    } }) });
  }, "SliderHorizontal")), j = n.forwardRef(g(function(t2, e2) {
    let { min: r2, max: i2, inverted: o2, onSlideStart: s2, onSlideMove: l2, onSlideEnd: u2, onStepKeyDown: c2, ...d2 } = t2, h2 = n.useRef(null), p2 = (0, a.s)(e2, h2), m2 = n.useRef(void 0), v2 = !o2;
    function y2(t3) {
      let e3 = m2.current || h2.current.getBoundingClientRect(), n2 = Y([0, e3.height], v2 ? [i2, r2] : [r2, i2]);
      return m2.current = e3, n2(t3 - e3.top);
    }
    return g(y2, "getValueFromPointer"), (0, f.jsx)(L, { scope: t2.__scopeSlider, startEdge: v2 ? "bottom" : "top", endEdge: v2 ? "top" : "bottom", size: "height", direction: v2 ? 1 : -1, children: (0, f.jsx)(D, { "data-orientation": "vertical", ...d2, ref: p2, style: { ...d2.style, "--radix-slider-thumb-transform": "translateY(50%)" }, onSlideStart: (t3) => {
      let e3 = y2(t3.clientY);
      s2 == null ? void 0 : s2(e3);
    }, onSlideMove: (t3) => {
      let e3 = y2(t3.clientY);
      l2 == null ? void 0 : l2(e3);
    }, onSlideEnd: () => {
      m2.current = void 0, u2 == null ? void 0 : u2();
    }, onStepKeyDown: (t3) => {
      let e3 = b[v2 ? "from-bottom" : "from-top"].includes(t3.key);
      c2 == null ? void 0 : c2({ event: t3, direction: e3 ? -1 : 1 });
    } }) });
  }, "SliderVertical")), D = n.forwardRef(g(function(t2, e2) {
    let { __scopeSlider: r2, onSlideStart: n2, onSlideMove: i2, onSlideEnd: a2, onHomeKeyDown: s2, onEndKeyDown: l2, onStepKeyDown: u2, ...c2 } = t2, h2 = P(x, r2);
    return (0, f.jsx)(d.sG.span, { ...c2, ref: e2, onKeyDown: (0, o.mK)(t2.onKeyDown, (t3) => {
      "Home" === t3.key ? (s2(t3), t3.preventDefault()) : "End" === t3.key ? (l2(t3), t3.preventDefault()) : v.concat(y).includes(t3.key) && (u2(t3), t3.preventDefault());
    }), onPointerDown: (0, o.mK)(t2.onPointerDown, (t3) => {
      let e3 = t3.target;
      e3.setPointerCapture(t3.pointerId), t3.preventDefault(), h2.thumbs.has(e3) ? e3.focus({ preventScroll: true, focusVisible: false }) : n2(t3);
    }), onPointerMove: (0, o.mK)(t2.onPointerMove, (t3) => {
      t3.target.hasPointerCapture(t3.pointerId) && i2(t3);
    }), onPointerUp: (0, o.mK)(t2.onPointerUp, (t3) => {
      let e3 = t3.target;
      e3.hasPointerCapture(t3.pointerId) && (e3.releasePointerCapture(t3.pointerId), a2(t3));
    }) });
  }, "SliderImpl")), O = n.forwardRef(g(function(t2, e2) {
    let { __scopeSlider: r2, ...n2 } = t2, i2 = P("SliderTrack", r2);
    return (0, f.jsx)(d.sG.span, { "data-disabled": i2.disabled ? "" : void 0, "data-orientation": i2.orientation, ...n2, ref: e2 });
  }, "SliderTrack")), I = "SliderRange", _ = n.forwardRef(g(function(t2, e2) {
    let { __scopeSlider: r2, ...i2 } = t2, o2 = P(I, r2), s2 = T(I, r2), l2 = n.useRef(null), u2 = (0, a.s)(e2, l2), c2 = o2.values.length, h2 = o2.values.map((t3) => $(t3, o2.min, o2.max)), p2 = c2 > 1 ? Math.min(...h2) : 0, g2 = 100 - Math.max(...h2);
    return (0, f.jsx)(d.sG.span, { "data-orientation": o2.orientation, "data-disabled": o2.disabled ? "" : void 0, ...i2, ref: u2, style: { ...t2.style, [s2.startEdge]: p2 + "%", [s2.endEdge]: g2 + "%" } });
  }, "SliderRange")), [F, B] = S("SliderThumb");
  function V(t2) {
    let { __scopeSlider: e2, name: r2, children: i2, internal_do_not_use_render: o2 } = t2, a2 = P("SliderThumbProvider", e2), s2 = k(e2), [l2, u2] = n.useState(null), d2 = n.useMemo(() => l2 ? s2().findIndex((t3) => t3.ref.current === l2) : -1, [s2, l2]), h2 = (0, c.X)(l2), p2 = !l2 || !!a2.form || !!l2.closest("form"), g2 = a2.values[d2], m2 = r2 != null ? r2 : a2.name ? a2.name + (a2.values.length > 1 ? "[]" : "") : void 0, v2 = void 0 === g2 ? 0 : $(g2, a2.min, a2.max);
    n.useEffect(() => {
      if (l2)
        return a2.thumbs.add(l2), () => {
          a2.thumbs.delete(l2);
        };
    }, [l2, a2.thumbs]);
    let y2 = { value: g2, name: m2, form: a2.form, isFormControl: p2, index: d2, thumb: l2, onThumbChange: u2, percent: v2, size: h2 };
    return (0, f.jsx)(F, { scope: e2, ...y2, children: tr(o2) ? o2(y2) : i2 });
  }
  g(V, "SliderThumbProvider");
  var z = "SliderThumbTrigger", H = n.forwardRef(g(function(t2, e2) {
    let { __scopeSlider: r2, ...n2 } = t2, i2 = P(z, r2), s2 = T(z, r2), { index: l2, value: u2, percent: c2, size: h2, onThumbChange: p2 } = B(z, r2), g2 = (0, a.s)(e2, p2), m2 = G(l2, i2.values.length), v2 = h2 == null ? void 0 : h2[s2.size], y2 = v2 ? Q(v2, c2, s2.direction) : 0;
    return (0, f.jsx)("span", { style: { transform: "var(--radix-slider-thumb-transform)", position: "absolute", [s2.startEdge]: `calc(${c2}% + ${y2}px)` }, children: (0, f.jsx)(w.ItemSlot, { scope: r2, children: (0, f.jsx)(d.sG.span, { role: "slider", "aria-label": t2["aria-label"] || m2, "aria-valuemin": i2.min, "aria-valuenow": u2, "aria-valuemax": i2.max, "aria-orientation": i2.orientation, "data-orientation": i2.orientation, "data-disabled": i2.disabled ? "" : void 0, tabIndex: i2.disabled ? void 0 : 0, ...n2, ref: g2, style: void 0 === u2 ? { display: "none" } : t2.style, onFocus: (0, o.mK)(t2.onFocus, () => {
      i2.valueIndexToChangeRef.current = l2;
    }) }) }) });
  }, "SliderThumbTrigger")), N = n.forwardRef(g(function(t2, e2) {
    let { __scopeSlider: r2, name: n2, ...i2 } = t2;
    return (0, f.jsx)(V, { __scopeSlider: r2, name: n2, internal_do_not_use_render: (t3) => {
      let { index: n3, isFormControl: o2 } = t3;
      return (0, f.jsxs)(f.Fragment, { children: [(0, f.jsx)(H, { ...i2, ref: e2, __scopeSlider: r2 }), o2 ? (0, f.jsx)(W, { __scopeSlider: r2 }, n3) : null] });
    } });
  }, "SliderThumb")), U = "SliderBubbleInput", W = n.forwardRef(g(function(t2, e2) {
    let { __scopeSlider: r2, onInput: i2, ...s2 } = t2, { index: l2, value: u2, name: c2, form: h2 } = B(U, r2), { userRequestedValues: p2 } = P(U, r2), g2 = n.useRef(null), m2 = (0, a.s)(g2, e2), v2 = n.useRef(false), y2 = n.useRef(u2), b2 = n.useRef(p2), x2 = n.useRef(p2);
    return n.useEffect(() => {
      let t3 = g2.current;
      if (!t3)
        return;
      let e3 = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set, r3 = y2.current, n2 = r3 !== u2;
      y2.current = u2;
      let i3 = p2 !== x2.current;
      if (x2.current = p2, n2 && e3) {
        let n3 = p2 !== b2.current;
        b2.current = p2;
        let o2 = p2 == null ? void 0 : p2[l2];
        v2.current = !(n3 && (i3 && o2 !== r3 || o2 === u2));
        let a2 = new Event("input", { bubbles: true });
        e3.call(t3, u2), t3.dispatchEvent(a2), v2.current = false;
      }
    }, [l2, u2, p2]), (0, f.jsx)(d.sG.input, { style: { display: "none" }, name: c2, form: h2, ...s2, ref: m2, defaultValue: u2, onInput: (0, o.mK)(i2, (t3) => {
      v2.current && t3.stopPropagation();
    }) });
  }, "SliderBubbleInput"));
  function K() {
    let t2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [], e2 = arguments.length > 1 ? arguments[1] : void 0, r2 = arguments.length > 2 ? arguments[2] : void 0, n2 = [...t2];
    return n2[r2] = e2, n2.sort((t3, e3) => t3 - e3);
  }
  function $(t2, e2, r2) {
    return (0, i.q)(100 / (r2 - e2) * (t2 - e2), [0, 100]);
  }
  function G(t2, e2) {
    return e2 > 2 ? `Value ${t2 + 1} of ${e2}` : 2 === e2 ? ["Minimum", "Maximum"][t2] : void 0;
  }
  function q(t2, e2) {
    if (1 === t2.length)
      return 0;
    let r2 = t2.map((t3) => Math.abs(t3 - e2)), n2 = Math.min(...r2);
    return r2.indexOf(n2);
  }
  function Q(t2, e2, r2) {
    let n2 = t2 / 2, i2 = Y([0, 50], [0, n2]);
    return (n2 - i2(e2) * r2) * r2;
  }
  function Z(t2) {
    return t2.slice(0, -1).map((e2, r2) => t2[r2 + 1] - e2);
  }
  function X(t2, e2) {
    return !(e2 > 0) || Math.min(...Z(t2)) >= e2;
  }
  function Y(t2, e2) {
    return (r2) => {
      if (t2[0] === t2[1] || e2[0] === e2[1])
        return e2[0];
      let n2 = (e2[1] - e2[0]) / (t2[1] - t2[0]);
      return e2[0] + n2 * (r2 - t2[0]);
    };
  }
  function J(t2) {
    if (!Number.isFinite(t2))
      return 0;
    let e2 = t2.toString();
    if (e2.includes("e")) {
      let [t3, r3] = e2.split("e"), n2 = t3.split(".")[1] || "", i2 = Number(r3);
      return Math.max(0, n2.length - i2);
    }
    let r2 = e2.split(".")[1];
    return r2 ? r2.length : 0;
  }
  function tt(t2, e2) {
    let r2 = Math.pow(10, e2);
    return Math.round(t2 * r2) / r2;
  }
  function te(t2, e2) {
    let r2, { min: n2, step: i2, direction: o2, multiplier: a2 } = e2, s2 = J(i2), l2 = (t2 - n2) / i2, u2 = Math.round(l2);
    return r2 = tt(u2 * i2 + n2, s2) === tt(t2, s2) ? u2 + a2 * o2 : o2 > 0 ? Math.ceil(l2) : Math.floor(l2), tt(r2 * i2 + n2, s2);
  }
  function tr(t2) {
    return "function" == typeof t2;
  }
  g(K, "getNextSortedValues"), g($, "convertValueToPercentage"), g(G, "getLabel"), g(q, "getClosestValueIndex"), g(Q, "getThumbInBoundsOffset"), g(Z, "getStepsBetweenValues"), g(X, "hasMinStepsBetweenValues"), g(Y, "linearScale"), g(J, "getDecimalCount"), g(tt, "roundValue"), g(te, "getNextStepValue"), g(tr, "isFunction"), r.d(e, { CC: () => O, Q6: () => _, bL: () => R, zi: () => N });
}, kj(t, e, r) {
  var n, i = r("D"), o = r("jD"), a = Object.defineProperty, s = (t2, e2) => a(t2, "name", { value: e2, configurable: true });
  function l(t2) {
    let e2 = i.forwardRef((e3, r2) => {
      var _a;
      let { children: n2, ...a2 } = e3, s2 = null, l2 = false, u2 = [];
      n2 = y(n2), i.Children.forEach(n2, (t3) => {
        var _a2;
        if (p(t3)) {
          l2 = true;
          let e4 = "child" in t3.props ? t3.props.child : t3.props.children;
          for (; m(e4) && "function" == typeof k; )
            e4 = k(e4._payload);
          s2 = d(t3, e4), u2.push((_a2 = s2 == null ? void 0 : s2.props) == null ? void 0 : _a2.children);
        } else
          u2.push(t3);
      }), s2 ? s2 = i.cloneElement(s2, void 0, u2) : !l2 && 1 === i.Children.count(n2) && i.isValidElement(n2) && (s2 = n2);
      let c2 = s2 ? f(s2) : void 0, g2 = (0, o.s)(r2, c2);
      if (!s2) {
        if (n2 || 0 === n2)
          throw Error(l2 ? w(t2) : x(t2));
        return n2;
      }
      let v2 = h(a2, (_a = s2.props) != null ? _a : {});
      return s2.type !== i.Fragment && (v2.ref = r2 ? g2 : c2), i.cloneElement(s2, v2);
    });
    return e2.displayName = `${t2}.Slot`, e2;
  }
  s(l, "createSlot");
  var u = Symbol.for("radix.slottable");
  function c(t2) {
    let e2 = s((t3) => "child" in t3 ? t3.children(t3.child) : t3.children, "Slottable");
    return e2.displayName = `${t2}.Slottable`, e2.__radixId = u, e2;
  }
  s(c, "createSlottable");
  var d = s((t2, e2) => "child" in t2.props ? i.isValidElement(e2) ? i.cloneElement(e2, void 0, t2.props.children(e2.props.children)) : null : i.isValidElement(e2) ? e2 : null, "getSlottableElementFromSlottable");
  function h(t2, e2) {
    let r2 = { ...e2 };
    for (let n2 in e2) {
      let i2 = t2[n2], o2 = e2[n2];
      /^on[A-Z]/.test(n2) ? i2 && o2 ? r2[n2] = function() {
        for (var t3 = arguments.length, e3 = Array(t3), r3 = 0; r3 < t3; r3++)
          e3[r3] = arguments[r3];
        let n3 = o2(...e3);
        return i2(...e3), n3;
      } : i2 && (r2[n2] = i2) : "style" === n2 ? r2[n2] = { ...i2, ...o2 } : "className" === n2 ? r2[n2] = [i2, o2].filter(Boolean).join(" ") : "aria-describedby" === n2 && (r2[n2] = b(o2, i2));
    }
    return { ...t2, ...r2 };
  }
  function f(t2) {
    var _a, _b;
    let e2 = (_a = Object.getOwnPropertyDescriptor(t2.props, "ref")) == null ? void 0 : _a.get, r2 = e2 && "isReactWarning" in e2 && e2.isReactWarning;
    return r2 ? t2.ref : (r2 = (e2 = (_b = Object.getOwnPropertyDescriptor(t2, "ref")) == null ? void 0 : _b.get) && "isReactWarning" in e2 && e2.isReactWarning) ? t2.props.ref : t2.props.ref || t2.ref;
  }
  function p(t2) {
    return i.isValidElement(t2) && "function" == typeof t2.type && "__radixId" in t2.type && t2.type.__radixId === u;
  }
  s(h, "mergeProps"), s(f, "getElementRef"), s(p, "isSlottable");
  var g = Symbol.for("react.lazy");
  function m(t2) {
    return null != t2 && "object" == typeof t2 && "$$typeof" in t2 && t2.$$typeof === g && "_payload" in t2 && v(t2._payload);
  }
  function v(t2) {
    return "object" == typeof t2 && null !== t2 && "then" in t2;
  }
  function y(t2) {
    let e2 = t2;
    for (; m(e2) && "function" == typeof k; )
      e2 = k(e2._payload);
    return e2;
  }
  function b() {
    for (var t2 = arguments.length, e2 = Array(t2), r2 = 0; r2 < t2; r2++)
      e2[r2] = arguments[r2];
    let n2 = /* @__PURE__ */ new Set();
    for (let t3 of e2)
      if ("string" == typeof t3)
        for (let e3 of String(t3).trim().split(/\s+/))
          e3 && n2.add(e3);
    return n2.size > 0 ? Array.from(n2).join(" ") : void 0;
  }
  s(m, "isLazyComponent"), s(v, "isPromiseLike"), s(y, "useUnwrappedLazy"), s(b, "concatAriaDescribedby");
  var x = s((t2) => `${t2} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), w = s((t2) => `${t2} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), k = (n || (n = r.t(i, 2)))[" use ".trim().toString()];
  r.d(e, { Dc: () => c, TL: () => l });
}, H5(t, e, r) {
  var n = r("D"), i = r("oH"), o = r("Cu"), a = r("ZZ"), s = r("KQ"), l = r("Ew"), u = r("e6"), c = r("it"), d = r("zs"), h = r("J"), f = Object.defineProperty, p = (t2, e2) => f(t2, "name", { value: e2, configurable: true }), g = "Tabs", [m, v] = (0, o.A)(g, [a.RG]), y = (0, a.RG)(), [b, x] = m(g), w = n.forwardRef(p(function(t2, e2) {
    let { __scopeTabs: r2, value: n2, onValueChange: i2, defaultValue: o2, orientation: a2 = "horizontal", dir: s2, activationMode: f2 = "automatic", ...p2 } = t2, m2 = (0, u.jH)(s2), [v2, y2] = (0, c.i)({ prop: n2, onChange: i2, defaultProp: o2 != null ? o2 : "", caller: g });
    return (0, h.jsx)(b, { scope: r2, baseId: (0, d.B)(), value: v2, onValueChange: y2, orientation: a2, dir: m2, activationMode: f2, children: (0, h.jsx)(l.sG.div, { dir: m2, "data-orientation": a2, ...p2, ref: e2 }) });
  }, "Tabs")), k = n.forwardRef(p(function(t2, e2) {
    let { __scopeTabs: r2, loop: n2 = true, ...i2 } = t2, o2 = x("TabsList", r2), s2 = y(r2);
    return (0, h.jsx)(a.bL, { asChild: true, ...s2, orientation: o2.orientation, dir: o2.dir, loop: n2, children: (0, h.jsx)(l.sG.div, { role: "tablist", "aria-orientation": o2.orientation, ...i2, ref: e2 }) });
  }, "TabsList")), C = n.forwardRef(p(function(t2, e2) {
    let { __scopeTabs: r2, value: n2, disabled: o2 = false, ...s2 } = t2, u2 = x("TabsTrigger", r2), c2 = y(r2), d2 = E(u2.baseId, n2), f2 = M(u2.baseId, n2), p2 = n2 === u2.value;
    return (0, h.jsx)(a.q7, { asChild: true, ...c2, focusable: !o2, active: p2, children: (0, h.jsx)(l.sG.button, { type: "button", role: "tab", "aria-selected": p2, "aria-controls": f2, "data-state": p2 ? "active" : "inactive", "data-disabled": o2 ? "" : void 0, disabled: o2, id: d2, ...s2, ref: e2, onMouseDown: (0, i.mK)(t2.onMouseDown, (t3) => {
      o2 || 0 !== t3.button || false !== t3.ctrlKey ? t3.preventDefault() : (t3.currentTarget.focus(), u2.onValueChange(n2));
    }), onKeyDown: (0, i.mK)(t2.onKeyDown, (t3) => {
      !o2 && t3.target === t3.currentTarget && [" ", "Enter"].includes(t3.key) && u2.onValueChange(n2);
    }), onFocus: (0, i.mK)(t2.onFocus, () => {
      let t3 = "manual" !== u2.activationMode;
      p2 || o2 || !t3 || u2.onValueChange(n2);
    }) }) });
  }, "TabsTrigger")), S = n.forwardRef(p(function(t2, e2) {
    let { __scopeTabs: r2, value: i2, forceMount: o2, children: a2, ...u2 } = t2, c2 = x("TabsContent", r2), d2 = E(c2.baseId, i2), f2 = M(c2.baseId, i2), p2 = i2 === c2.value, g2 = n.useRef(p2);
    return n.useEffect(() => {
      let t3 = requestAnimationFrame(() => g2.current = false);
      return () => cancelAnimationFrame(t3);
    }, []), (0, h.jsx)(s.C, { present: o2 || p2, children: (r3) => {
      let { present: n2 } = r3;
      return (0, h.jsx)(l.sG.div, { "data-state": p2 ? "active" : "inactive", "data-orientation": c2.orientation, role: "tabpanel", "aria-labelledby": d2, hidden: !n2, id: f2, tabIndex: 0, ...u2, ref: e2, style: { ...t2.style, animationDuration: g2.current ? "0s" : void 0 }, children: n2 && a2 });
    } });
  }, "TabsContent"));
  function E(t2, e2) {
    return `${t2}-trigger-${e2}`;
  }
  function M(t2, e2) {
    return `${t2}-content-${e2}`;
  }
  p(E, "makeTriggerId"), p(M, "makeContentId"), r.d(e, { B8: () => k, UC: () => S, bL: () => w, l9: () => C });
}, iM(t, e, r) {
  var n = r("D"), i = r("oH"), o = r("jD"), a = r("Cu"), s = r("FK"), l = r("Ag"), u = r("zs"), c = r("Hd"), d = r("BT"), h = r("KQ"), f = r("Ew"), p = r("kj"), g = r("it"), m = r("sP"), v = r("R3"), y = r("J"), b = Object.defineProperty, x = (t2, e2) => b(t2, "name", { value: e2, configurable: true }), [w, k] = (0, a.A)("Tooltip", [c.Bk]), C = (0, c.Bk)(), S = "tooltip.open", [E, M] = w("TooltipProvider"), P = x((t2) => {
    let { __scopeTooltip: e2, delayDuration: r2 = 700, skipDelayDuration: i2 = 300, disableHoverableContent: o2 = false, children: a2 } = t2, s2 = n.useRef(true), l2 = n.useRef(false), u2 = n.useRef(0);
    return n.useEffect(() => {
      let t3 = u2.current;
      return () => window.clearTimeout(t3);
    }, []), (0, y.jsx)(E, { scope: e2, isOpenDelayedRef: s2, delayDuration: r2, onOpen: n.useCallback(() => {
      i2 <= 0 || (window.clearTimeout(u2.current), s2.current = false);
    }, [i2]), onClose: n.useCallback(() => {
      i2 <= 0 || (window.clearTimeout(u2.current), u2.current = window.setTimeout(() => s2.current = true, i2));
    }, [i2]), isPointerInTransitRef: l2, onPointerInTransitChange: n.useCallback((t3) => {
      l2.current = t3;
    }, []), disableHoverableContent: o2, children: a2 });
  }, "TooltipProvider"), R = "Tooltip", [L, T] = w(R), A = x((t2) => {
    let { __scopeTooltip: e2, children: r2, open: i2, defaultOpen: o2, onOpenChange: a2, disableHoverableContent: s2, delayDuration: l2 } = t2, d2 = M(R, t2.__scopeTooltip), h2 = C(e2), [f2, p2] = n.useState(null), [m2, v2] = n.useState(void 0), b2 = (0, u.B)(), w2 = n.useRef(0), k2 = s2 != null ? s2 : d2.disableHoverableContent, E2 = l2 != null ? l2 : d2.delayDuration, P2 = n.useRef(false), [T2, A2] = (0, g.i)({ prop: i2, defaultProp: o2 != null ? o2 : false, onChange: x((t3) => {
      t3 ? (d2.onOpen(), document.dispatchEvent(new CustomEvent(S))) : d2.onClose(), a2 == null ? void 0 : a2(t3);
    }, "onChange"), caller: R }), j2 = n.useMemo(() => T2 ? P2.current ? "delayed-open" : "instant-open" : "closed", [T2]), D2 = n.useCallback(() => {
      window.clearTimeout(w2.current), w2.current = 0, P2.current = false, A2(true);
    }, [A2]), O2 = n.useCallback(() => {
      window.clearTimeout(w2.current), w2.current = 0, A2(false);
    }, [A2]), I2 = n.useCallback(() => {
      window.clearTimeout(w2.current), w2.current = window.setTimeout(() => {
        P2.current = true, A2(true), w2.current = 0;
      }, E2);
    }, [E2, A2]);
    return n.useEffect(() => () => {
      w2.current && (window.clearTimeout(w2.current), w2.current = 0);
    }, []), (0, y.jsx)(c.bL, { ...h2, children: (0, y.jsx)(L, { scope: e2, contentId: m2 != null ? m2 : b2, setContentId: v2, open: T2, stateAttribute: j2, trigger: f2, onTriggerChange: p2, onTriggerEnter: n.useCallback(() => {
      d2.isOpenDelayedRef.current ? I2() : D2();
    }, [d2.isOpenDelayedRef, I2, D2]), onTriggerLeave: n.useCallback(() => {
      k2 ? O2() : (window.clearTimeout(w2.current), w2.current = 0);
    }, [O2, k2]), onOpen: D2, onClose: O2, disableHoverableContent: k2, children: r2 }) });
  }, "Tooltip"), j = "TooltipTrigger", D = n.forwardRef(x(function(t2, e2) {
    let { __scopeTooltip: r2, "aria-describedby": a2, ...s2 } = t2, l2 = T(j, r2), u2 = M(j, r2), d2 = C(r2), h2 = n.useRef(null), p2 = (0, o.s)(e2, h2, l2.onTriggerChange), g2 = n.useRef(false), m2 = n.useRef(false), v2 = n.useCallback(() => g2.current = false, []);
    return n.useEffect(() => () => document.removeEventListener("pointerup", v2), [v2]), (0, y.jsx)(c.Mz, { asChild: true, ...d2, children: (0, y.jsx)(f.sG.button, { "aria-describedby": l2.open ? Q(a2, l2.contentId) : a2, "data-state": l2.stateAttribute, ...s2, ref: p2, onPointerMove: (0, i.mK)(t2.onPointerMove, (t3) => {
      "touch" !== t3.pointerType && (m2.current || u2.isPointerInTransitRef.current || (l2.onTriggerEnter(), m2.current = true));
    }), onPointerLeave: (0, i.mK)(t2.onPointerLeave, () => {
      l2.onTriggerLeave(), m2.current = false;
    }), onPointerDown: (0, i.mK)(t2.onPointerDown, () => {
      l2.open && l2.onClose(), g2.current = true, document.addEventListener("pointerup", v2, { once: true });
    }), onFocus: (0, i.mK)(t2.onFocus, () => {
      g2.current || l2.onOpen();
    }), onBlur: (0, i.mK)(t2.onBlur, l2.onClose), onClick: (0, i.mK)(t2.onClick, l2.onClose) }) });
  }, "TooltipTrigger")), O = "TooltipPortal", [I, _] = w(O, { forceMount: void 0 }), F = x((t2) => {
    let { __scopeTooltip: e2, forceMount: r2, children: n2, container: i2 } = t2, o2 = T(O, e2);
    return (0, y.jsx)(I, { scope: e2, forceMount: r2, children: (0, y.jsx)(h.C, { present: r2 || o2.open, children: (0, y.jsx)(d.Z, { asChild: true, container: i2, children: n2 }) }) });
  }, "TooltipPortal"), B = "TooltipContent", V = n.forwardRef(x(function(t2, e2) {
    let r2 = _(B, t2.__scopeTooltip), { forceMount: n2 = r2.forceMount, side: i2 = "top", ...o2 } = t2, a2 = T(B, t2.__scopeTooltip);
    return (0, y.jsx)(h.C, { present: n2 || a2.open, children: a2.disableHoverableContent ? (0, y.jsx)(N, { side: i2, ...o2, ref: e2 }) : (0, y.jsx)(z, { side: i2, ...o2, ref: e2 }) });
  }, "TooltipContent")), z = n.forwardRef(x(function(t2, e2) {
    let r2 = T(B, t2.__scopeTooltip), i2 = M(B, t2.__scopeTooltip), a2 = n.useRef(null), s2 = (0, o.s)(e2, a2), [l2, u2] = n.useState(null), { trigger: c2, onClose: d2 } = r2, h2 = a2.current, { onPointerInTransitChange: f2 } = i2, p2 = n.useCallback(() => {
      u2(null), f2(false);
    }, [f2]), g2 = n.useCallback((t3, e3) => {
      let r3 = t3.currentTarget, n2 = { x: t3.clientX, y: t3.clientY }, i3 = U(n2, r3.getBoundingClientRect()), o2 = W(n2, i3), a3 = K(e3.getBoundingClientRect());
      u2(G([...o2, ...a3])), f2(true);
    }, [f2]);
    return n.useEffect(() => () => p2(), [p2]), n.useEffect(() => {
      if (c2 && h2) {
        let t3 = x((t4) => g2(t4, h2), "handleTriggerLeave"), e3 = x((t4) => g2(t4, c2), "handleContentLeave");
        return c2.addEventListener("pointerleave", t3), h2.addEventListener("pointerleave", e3), () => {
          c2.removeEventListener("pointerleave", t3), h2.removeEventListener("pointerleave", e3);
        };
      }
    }, [c2, h2, g2, p2]), n.useEffect(() => {
      if (l2) {
        let t3 = x((t4) => {
          let e3 = t4.target, r3 = { x: t4.clientX, y: t4.clientY }, n2 = (c2 == null ? void 0 : c2.contains(e3)) || (h2 == null ? void 0 : h2.contains(e3)), i3 = !$(r3, l2);
          n2 ? p2() : i3 && (p2(), d2());
        }, "handleTrackPointerGrace");
        return document.addEventListener("pointermove", t3), () => document.removeEventListener("pointermove", t3);
      }
    }, [c2, h2, l2, d2, p2]), (0, y.jsx)(N, { ...t2, ref: s2 });
  }, "TooltipContentHoverable")), H = (0, p.Dc)("TooltipContent"), N = n.forwardRef(x(function(t2, e2) {
    let { __scopeTooltip: r2, children: i2, "aria-label": a2, id: u2, onEscapeKeyDown: d2, onPointerDownOutside: h2, ...f2 } = t2, p2 = T(B, r2), g2 = C(r2), { onClose: b2 } = p2, [w2, k2] = n.useState(null), E2 = (0, o.s)(e2, k2);
    (0, l.Md)(w2), n.useEffect(() => (document.addEventListener(S, b2), () => document.removeEventListener(S, b2)), [b2]), n.useEffect(() => {
      if (p2.trigger) {
        let t3 = x((t4) => {
          t4.target instanceof Node && t4.target.contains(p2.trigger) && b2();
        }, "handleScroll");
        return window.addEventListener("scroll", t3, { capture: true }), () => window.removeEventListener("scroll", t3, { capture: true });
      }
    }, [p2.trigger, b2]);
    let { setContentId: M2 } = p2;
    return (0, m.N)(() => (M2(u2), () => {
      M2(void 0);
    }), [u2, M2]), (0, y.jsx)(s.qW, { asChild: true, disableOutsidePointerEvents: false, onEscapeKeyDown: d2, onPointerDownOutside: h2, onFocusOutside: (t3) => t3.preventDefault(), onDismiss: b2, children: (0, y.jsxs)(c.UC, { "data-state": p2.stateAttribute, role: a2 ? void 0 : "tooltip", id: a2 ? void 0 : p2.contentId, ...g2, ...f2, ref: E2, style: { ...f2.style, "--radix-tooltip-content-transform-origin": "var(--radix-popper-transform-origin)", "--radix-tooltip-content-available-width": "var(--radix-popper-available-width)", "--radix-tooltip-content-available-height": "var(--radix-popper-available-height)", "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)", "--radix-tooltip-trigger-height": "var(--radix-popper-anchor-height)" }, children: [(0, y.jsx)(H, { children: i2 }), a2 ? (0, y.jsx)(v.bL, { id: p2.contentId, role: "tooltip", children: a2 }) : null] }) });
  }, "TooltipContentImpl"));
  function U(t2, e2) {
    let r2 = Math.abs(e2.top - t2.y), n2 = Math.abs(e2.bottom - t2.y), i2 = Math.abs(e2.right - t2.x), o2 = Math.abs(e2.left - t2.x);
    switch (Math.min(r2, n2, i2, o2)) {
      case o2:
        return "left";
      case i2:
        return "right";
      case r2:
        return "top";
      case n2:
        return "bottom";
      default:
        throw Error("unreachable");
    }
  }
  function W(t2, e2) {
    let r2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5, n2 = [];
    switch (e2) {
      case "top":
        n2.push({ x: t2.x - r2, y: t2.y + r2 }, { x: t2.x + r2, y: t2.y + r2 });
        break;
      case "bottom":
        n2.push({ x: t2.x - r2, y: t2.y - r2 }, { x: t2.x + r2, y: t2.y - r2 });
        break;
      case "left":
        n2.push({ x: t2.x + r2, y: t2.y - r2 }, { x: t2.x + r2, y: t2.y + r2 });
        break;
      case "right":
        n2.push({ x: t2.x - r2, y: t2.y - r2 }, { x: t2.x - r2, y: t2.y + r2 });
    }
    return n2;
  }
  function K(t2) {
    let { top: e2, right: r2, bottom: n2, left: i2 } = t2;
    return [{ x: i2, y: e2 }, { x: r2, y: e2 }, { x: r2, y: n2 }, { x: i2, y: n2 }];
  }
  function $(t2, e2) {
    let { x: r2, y: n2 } = t2, i2 = false;
    for (let t3 = 0, o2 = e2.length - 1; t3 < e2.length; o2 = t3++) {
      let a2 = e2[t3], s2 = e2[o2], l2 = a2.x, u2 = a2.y, c2 = s2.x, d2 = s2.y;
      u2 > n2 != d2 > n2 && r2 < (c2 - l2) * (n2 - u2) / (d2 - u2) + l2 && (i2 = !i2);
    }
    return i2;
  }
  function G(t2) {
    let e2 = t2.slice();
    return e2.sort((t3, e3) => t3.x < e3.x ? -1 : t3.x > e3.x ? 1 : t3.y < e3.y ? -1 : 1 * !!(t3.y > e3.y)), q(e2);
  }
  function q(t2) {
    if (t2.length <= 1)
      return t2.slice();
    let e2 = [];
    for (let r3 = 0; r3 < t2.length; r3++) {
      let n2 = t2[r3];
      for (; e2.length >= 2; ) {
        let t3 = e2[e2.length - 1], r4 = e2[e2.length - 2];
        if ((t3.x - r4.x) * (n2.y - r4.y) >= (t3.y - r4.y) * (n2.x - r4.x))
          e2.pop();
        else
          break;
      }
      e2.push(n2);
    }
    e2.pop();
    let r2 = [];
    for (let e3 = t2.length - 1; e3 >= 0; e3--) {
      let n2 = t2[e3];
      for (; r2.length >= 2; ) {
        let t3 = r2[r2.length - 1], e4 = r2[r2.length - 2];
        if ((t3.x - e4.x) * (n2.y - e4.y) >= (t3.y - e4.y) * (n2.x - e4.x))
          r2.pop();
        else
          break;
      }
      r2.push(n2);
    }
    return (r2.pop(), 1 === e2.length && 1 === r2.length && e2[0].x === r2[0].x && e2[0].y === r2[0].y) ? e2 : e2.concat(r2);
  }
  function Q() {
    for (var t2 = arguments.length, e2 = Array(t2), r2 = 0; r2 < t2; r2++)
      e2[r2] = arguments[r2];
    let n2 = /* @__PURE__ */ new Set();
    for (let t3 of e2)
      if ("string" == typeof t3)
        for (let e3 of String(t3).trim().split(/\s+/))
          e3 && n2.add(e3);
    return n2.size > 0 ? Array.from(n2).join(" ") : void 0;
  }
  x(U, "getExitSideFromRect"), x(W, "getPaddedExitPoints"), x(K, "getPointsFromRect"), x($, "isPointInPolygon"), x(G, "getHull"), x(q, "getHullPresorted"), x(Q, "concatAriaDescribedby"), r.d(e, { Kq: () => P, UC: () => V, ZL: () => F, bL: () => A, l9: () => D });
}, FKd(t, e, r) {
  var n, i = r("sP"), o = r("D"), a = Object.defineProperty, s = (n || (n = r.t(o, 2)))[" useInsertionEffect ".trim().toString()];
  function l(t2) {
    let e2 = o.useRef(t2);
    return "function" == typeof s ? s(() => {
      e2.current = t2;
    }) : (0, i.N)(() => {
      e2.current = t2;
    }), o.useMemo(() => function() {
      var _a;
      for (var t3 = arguments.length, r2 = Array(t3), n2 = 0; n2 < t3; n2++)
        r2[n2] = arguments[n2];
      return (_a = e2.current) == null ? void 0 : _a.call(e2, ...r2);
    }, []);
  }
  a(l, "name", { value: "useCallbackRef", configurable: true }), r.d(e, { c: () => l });
}, it(t, e, r) {
  var n, i = r("D"), o = r("zy"), a = r("sP"), s = r("df"), l = Object.defineProperty, u = (t2, e2) => l(t2, "name", { value: e2, configurable: true }), c = (n || (n = r.t(i, 2)))[" useInsertionEffect ".trim().toString()] || a.N;
  function d(t2) {
    let { prop: e2, defaultProp: r2, onChange: n2 = u(() => {
    }, "onChange"), caller: a2 } = t2, [s2, l2, c2] = h({ defaultProp: r2, onChange: n2 }), d2 = void 0 !== e2, p2 = d2 ? e2 : s2;
    if (o.D) {
      let t3 = i.useRef(void 0 !== e2);
      i.useEffect(() => {
        let e3 = t3.current;
        if (e3 !== d2) {
          let t4 = d2 ? "controlled" : "uncontrolled";
          console.warn(`${a2} is changing from ${e3 ? "controlled" : "uncontrolled"} to ${t4}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`);
        }
        t3.current = d2;
      }, [d2, a2]);
    }
    return [p2, i.useCallback((t3) => {
      var _a;
      if (d2) {
        let r3 = f(t3) ? t3(e2) : t3;
        r3 !== e2 && ((_a = c2.current) == null ? void 0 : _a.call(c2, r3));
      } else
        l2(t3);
    }, [d2, e2, l2, c2])];
  }
  function h(t2) {
    let { defaultProp: e2, onChange: r2 } = t2, [n2, o2] = i.useState(e2), a2 = i.useRef(n2), s2 = i.useRef(r2);
    return c(() => {
      s2.current = r2;
    }, [r2]), i.useEffect(() => {
      var _a;
      a2.current !== n2 && ((_a = s2.current) == null ? void 0 : _a.call(s2, n2), a2.current = n2);
    }, [n2, a2]), [n2, o2, s2];
  }
  function f(t2) {
    return "function" == typeof t2;
  }
  u(d, "useControllableState"), u(h, "useUncontrolledState"), u(f, "isFunction");
  var p = Symbol("RADIX:SYNC_STATE");
  u(function(t2, e2, r2, n2) {
    let { prop: a2, defaultProp: l2, onChange: u2, caller: c2 } = e2, d2 = void 0 !== a2, h2 = (0, s.J)(u2);
    if (o.D) {
      let t3 = i.useRef(void 0 !== a2);
      i.useEffect(() => {
        let e3 = t3.current;
        if (e3 !== d2) {
          let t4 = d2 ? "controlled" : "uncontrolled";
          console.warn(`${c2} is changing from ${e3 ? "controlled" : "uncontrolled"} to ${t4}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`);
        }
        t3.current = d2;
      }, [d2, c2]);
    }
    let f2 = [{ ...r2, state: l2 }];
    n2 && f2.push(n2);
    let [g, m] = i.useReducer((e3, r3) => {
      if (r3.type === p)
        return { ...e3, state: r3.state };
      let n3 = t2(e3, r3);
      return d2 && !Object.is(n3.state, e3.state) && h2(n3.state), n3;
    }, ...f2), v = g.state, y = i.useRef(v);
    i.useEffect(() => {
      y.current !== v && (y.current = v, d2 || h2(v));
    }, [v, y, d2]);
    let b = i.useMemo(() => void 0 !== a2 ? { ...g, state: a2 } : g, [g, a2]);
    return i.useEffect(() => {
      d2 && !Object.is(a2, g.state) && m({ type: p, state: a2 });
    }, [a2, g.state, d2]), [b, m];
  }, "useControllableStateReducer"), r.d(e, { i: () => d });
}, df(t, e, r) {
  var n, i = r("sP"), o = r("D"), a = Object.defineProperty, s = (n || (n = r.t(o, 2)))[" useEffectEvent ".trim().toString()], l = (n || (n = r.t(o, 2)))[" useInsertionEffect ".trim().toString()];
  function u(t2) {
    if ("function" == typeof s)
      return s(t2);
    let e2 = o.useRef(() => {
      throw Error("Cannot call an event handler while rendering.");
    });
    return "function" == typeof l ? l(() => {
      e2.current = t2;
    }) : (0, i.N)(() => {
      e2.current = t2;
    }), o.useMemo(() => function() {
      var _a;
      for (var t3 = arguments.length, r2 = Array(t3), n2 = 0; n2 < t3; n2++)
        r2[n2] = arguments[n2];
      return (_a = e2.current) == null ? void 0 : _a.call(e2, ...r2);
    }, []);
  }
  a(u, "name", { value: "useEffectEvent", configurable: true }), r.d(e, { J: () => u });
}, TO(t, e, r) {
  var n, i = r("D"), o = Object.defineProperty, a = (t2, e2) => o(t2, "name", { value: e2, configurable: true }), s = false;
  function l() {
    let [t2, e2] = i.useState(s);
    return i.useEffect(() => {
      s || (s = true, e2(true));
    }, []), t2;
  }
  a(l, "useIsHydrated");
  var u = (n || (n = r.t(i, 2)))[" useSyncExternalStore ".trim().toString()];
  function c() {
    return () => {
    };
  }
  function d() {
    return u(c, () => true, () => false);
  }
  a(c, "subscribe"), a(d, "useIsHydratedModern");
  var h = "function" == typeof u ? d : l;
  r.d(e, { z: () => h });
}, sP(t, e, r) {
  var n = r("D"), i = (globalThis == null ? void 0 : globalThis.document) ? n.useLayoutEffect : () => {
  };
  r.d(e, { N: () => i });
}, LD(t, e, r) {
  var n = r("D"), i = r("sP");
  function o(t2) {
    let [e2, r2] = n.useState(void 0);
    return (0, i.N)(() => {
      if (t2) {
        r2({ width: t2.offsetWidth, height: t2.offsetHeight });
        let e3 = 0, n2 = new ResizeObserver((n3) => {
          if (!Array.isArray(n3) || !n3.length)
            return;
          let i2 = n3[0];
          window.cancelAnimationFrame(e3), e3 = window.requestAnimationFrame(() => {
            let e4, n4;
            if ("borderBoxSize" in i2) {
              let t3 = i2.borderBoxSize, r3 = Array.isArray(t3) ? t3[0] : t3;
              e4 = r3.inlineSize, n4 = r3.blockSize;
            } else
              e4 = t2.offsetWidth, n4 = t2.offsetHeight;
            r2({ width: e4, height: n4 });
          });
        });
        return n2.observe(t2, { box: "border-box" }), () => {
          window.cancelAnimationFrame(e3), n2.unobserve(t2);
        };
      }
      r2(void 0);
    }, [t2]), e2;
  }
  (0, Object.defineProperty)(o, "name", { value: "useSize", configurable: true }), r.d(e, { X: () => o });
}, R3(t, e, r) {
  var n = r("D"), i = r("Ew"), o = r("J"), a = Object.defineProperty, s = Object.freeze({ position: "absolute", border: 0, width: 1, height: 1, padding: 0, margin: -1, overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap", wordWrap: "normal" }), l = n.forwardRef(a(function(t2, e2) {
    return (0, o.jsx)(i.sG.span, { ...t2, ref: e2, style: { ...s, ...t2.style } });
  }, "name", { value: "VisuallyHidden", configurable: true }));
  r.d(e, { Qg: () => s, bL: () => l, s6: () => l });
}, dv(t, e, r) {
  var n = "__TSR_index", i = "popstate", o = "beforeunload", a = /^[\x00-\x20]*(?:[\\/][\t\n\r]*){2,}/;
  function s(t2) {
    let e2 = a.exec(t2);
    return e2 ? "/" + t2.slice(e2[0].length) : t2;
  }
  function l(t2) {
    return /[\x00-\x1f\x7f]/.test(t2) && (t2 = t2.replace(/[\x00-\x1f\x7f]/g, (t3) => "	\n\r".includes(t3) ? "" : encodeURIComponent(t3))), s(t2);
  }
  function u(t2, e2) {
    let r2 = f();
    return { ...e2, key: r2, __TSR_key: r2, [n]: t2 };
  }
  function c(t2) {
    var _a, _b, _c, _d;
    var e2;
    let r2, a2, s2, c2, d2, p, g, m = (_a = t2 == null ? void 0 : t2.window) != null ? _a : "u" > typeof document ? window : void 0, v = m.history.pushState, y = m.history.replaceState, b = [], x = () => b, w = (e3) => l((t2 == null ? void 0 : t2.createHref) ? t2.createHref(e3) : e3), k = (_b = t2 == null ? void 0 : t2.parseLocation) != null ? _b : () => h(`${m.location.pathname}${m.location.search}${m.location.hash}`, m.history.state);
    if (!((_c = m.history.state) == null ? void 0 : _c.__TSR_key) && !((_d = m.history.state) == null ? void 0 : _d.key)) {
      let t3 = f();
      m.history.replaceState({ [n]: 0, key: t3, __TSR_key: t3 }, "");
    }
    let C = k(), S = false, E = false, M = false, P = false, R = () => {
      a2 && (D._ignoreSubscribers = true, (a2[2] ? m.history.pushState : m.history.replaceState)(a2[1], "", a2[0]), D._ignoreSubscribers = false, a2 = void 0, r2 = void 0);
    }, L = (e3, n2, i2) => {
      let o2 = (t2 == null ? void 0 : t2.createHref) ? w(n2) : void 0, s3 = !!a2;
      s3 || (r2 = C), C = h(n2, i2), a2 = [o2 != null ? o2 : C.href, i2, (a2 == null ? void 0 : a2[2]) || e3], s3 || queueMicrotask(() => R());
    }, T = (t3) => {
      C = k(), D.notify({ type: t3 });
    }, A = async () => {
      if (P = false, E) {
        E = false;
        return;
      }
      let t3 = k(), e3 = t3.state[n] - C.state[n], r3 = 1 === e3, i2 = -1 === e3, o2 = !r3 && !i2 || S;
      S = false;
      let a3 = o2 ? "GO" : i2 ? "BACK" : "FORWARD", s3 = o2 ? { type: "GO", index: e3 } : { type: i2 ? "BACK" : "FORWARD" };
      if (M)
        M = false;
      else {
        let r4 = x();
        if ("u" > typeof document && r4.length) {
          for (let n2 of r4)
            if (await n2.blockerFn({ currentLocation: C, nextLocation: t3, action: a3 })) {
              E = true, m.history.go(-e3), D.notify(s3);
              return;
            }
        }
      }
      C = k(), D.notify(s3);
    }, j = (t3) => {
      var _a2;
      if (P) {
        P = false;
        return;
      }
      let e3 = false, r3 = x();
      if ("u" > typeof document && r3.length)
        for (let t4 of r3) {
          let r4 = (_a2 = t4.enableBeforeUnload) != null ? _a2 : true;
          if (true === r4 || "function" == typeof r4 && true === r4()) {
            e3 = true;
            break;
          }
        }
      if (e3)
        return t3.preventDefault(), t3.returnValue = "";
    }, D = (s2 = (e2 = { getLocation: () => C, getLength: () => m.history.length, pushState: (t3, e3) => L(true, t3, e3), replaceState: (t3, e3) => L(false, t3, e3), back: (t3) => (t3 && (M = true, P = true), m.history.back()), forward: (t3) => {
      t3 && (M = true, P = true), m.history.forward();
    }, go: (t3, e3) => {
      S = true, e3 && (M = true, P = true), m.history.go(t3);
    }, createHref: w, flush: R, destroy: () => {
      m.history.pushState = v, m.history.replaceState = y, m.removeEventListener(o, j, { capture: true }), m.removeEventListener(i, A);
    }, onBlocked: () => {
      r2 && C !== r2 && (C = r2);
    }, getBlockers: x, setBlockers: (t3) => b = t3, notifyOnIndexChange: false }).getLocation(), c2 = /* @__PURE__ */ new Set(), d2 = (t3) => {
      s2 = e2.getLocation(), c2.forEach((e3) => e3({ location: s2, action: t3 }));
    }, p = (t3) => {
      var _a2;
      ((_a2 = e2.notifyOnIndexChange) != null ? _a2 : true) ? d2(t3) : s2 = e2.getLocation();
    }, g = async (t3) => {
      var _a2, _b2, _c2;
      let r3 = ((_a2 = t3.navigateOpts) == null ? void 0 : _a2.ignoreBlocker) ? void 0 : (_b2 = e2.getBlockers) == null ? void 0 : _b2.call(e2);
      if ("u" > typeof document && (r3 == null ? void 0 : r3.length) && ("PUSH" === t3.type || "REPLACE" === t3.type))
        for (let n2 of r3) {
          let r4 = h(t3.path, t3.state);
          if (await n2.blockerFn({ currentLocation: s2, nextLocation: r4, action: t3.type }))
            return void ((_c2 = e2.onBlocked) == null ? void 0 : _c2.call(e2));
        }
      t3.task();
    }, { get location() {
      return s2;
    }, get length() {
      return e2.getLength();
    }, subscribers: c2, subscribe: (t3) => (c2.add(t3), () => {
      c2.delete(t3);
    }), push: (t3, r3, i2) => {
      g({ task: () => {
        e2.pushState(t3, r3), d2({ type: "PUSH" });
      }, navigateOpts: i2, type: "PUSH", path: t3, state: r3 = u(s2.state[n] + 1, r3) });
    }, replace: (t3, r3, i2) => {
      g({ task: () => {
        e2.replaceState(t3, r3), d2({ type: "REPLACE" });
      }, navigateOpts: i2, type: "REPLACE", path: t3, state: r3 = u(s2.state[n], r3) });
    }, go: (t3, r3) => {
      g({ task: () => {
        var _a2;
        e2.go(t3, (_a2 = r3 == null ? void 0 : r3.ignoreBlocker) != null ? _a2 : false), p({ type: "GO", index: t3 });
      }, navigateOpts: r3, type: "GO" });
    }, back: (t3) => {
      g({ task: () => {
        var _a2;
        e2.back((_a2 = t3 == null ? void 0 : t3.ignoreBlocker) != null ? _a2 : false), p({ type: "BACK" });
      }, navigateOpts: t3, type: "BACK" });
    }, forward: (t3) => {
      g({ task: () => {
        var _a2;
        e2.forward((_a2 = t3 == null ? void 0 : t3.ignoreBlocker) != null ? _a2 : false), p({ type: "FORWARD" });
      }, navigateOpts: t3, type: "FORWARD" });
    }, canGoBack: () => 0 !== s2.state[n], createHref: (t3) => e2.createHref(t3), block: (t3) => {
      var _a2, _b2;
      if (!e2.setBlockers)
        return () => {
        };
      let r3 = (_b2 = (_a2 = e2.getBlockers) == null ? void 0 : _a2.call(e2)) != null ? _b2 : [];
      return e2.setBlockers([...r3, t3]), () => {
        var _a3, _b3, _c2;
        let r4 = (_b3 = (_a3 = e2.getBlockers) == null ? void 0 : _a3.call(e2)) != null ? _b3 : [];
        (_c2 = e2.setBlockers) == null ? void 0 : _c2.call(e2, r4.filter((e3) => e3 !== t3));
      };
    }, flush: () => {
      var _a2;
      return (_a2 = e2.flush) == null ? void 0 : _a2.call(e2);
    }, destroy: () => {
      var _a2;
      return (_a2 = e2.destroy) == null ? void 0 : _a2.call(e2);
    }, notify: d2, _getBlockers: () => {
      var _a2, _b2;
      return (_b2 = (_a2 = e2.getBlockers) == null ? void 0 : _a2.call(e2)) != null ? _b2 : [];
    } });
    return D._ignoreNextBeforeUnload = (t3) => {
      P = false;
      try {
        t3 = new URL(t3, m.document.baseURI).href, P = /^https?:/.test(t3) && (!t3.includes("#") || t3.split("#")[0] !== m.location.href.split("#")[0]);
      } catch {
      }
    }, m.addEventListener(o, j, { capture: true }), m.addEventListener(i, A), m.history.pushState = function() {
      for (var t3 = arguments.length, e3 = Array(t3), r3 = 0; r3 < t3; r3++)
        e3[r3] = arguments[r3];
      let n2 = v.apply(m.history, e3);
      return D._ignoreSubscribers || T("PUSH"), n2;
    }, m.history.replaceState = function() {
      for (var t3 = arguments.length, e3 = Array(t3), r3 = 0; r3 < t3; r3++)
        e3[r3] = arguments[r3];
      let n2 = y.apply(m.history, e3);
      return D._ignoreSubscribers || T("REPLACE"), n2;
    }, D;
  }
  function d(t2) {
    var _a;
    let e2 = (_a = t2 == null ? void 0 : t2.window) != null ? _a : "u" > typeof document ? window : void 0;
    return c({ window: e2, parseLocation: () => {
      let t3 = e2.location.hash, r2 = t3.indexOf("#", 1);
      return r2 < 0 && (r2 = t3.length), h(`${t3 ? t3.slice(1, r2) : "/"}${e2.location.search}${t3.slice(r2)}`, e2.history.state);
    }, createHref: (t3) => `${e2.location.pathname}${e2.location.search}#${t3}` });
  }
  function h(t2, e2) {
    let r2 = l(t2), i2 = r2.indexOf("#"), o2 = r2.indexOf("?");
    if (!e2) {
      let t3 = f();
      e2 = { [n]: 0, key: t3, __TSR_key: t3 };
    }
    return { href: r2, pathname: r2.slice(0, i2 > -1 ? o2 > -1 ? Math.min(i2, o2) : i2 : o2 > -1 ? o2 : r2.length), hash: i2 > -1 ? r2.slice(i2) : "", search: o2 > -1 ? r2.slice(o2, -1 === i2 ? void 0 : i2) : "", state: e2 };
  }
  function f() {
    return (Math.random() + 1).toString(36).slice(7);
  }
  r.d(e, { TM: () => d, dy: () => h, y0: () => s, zR: () => c });
}, j(t, e, r) {
  var n = r("r");
  r.d(e, {}, { S: () => n.S$ });
}, h(t, e, r) {
  var _r, _n, _i, _a;
  var n = r("Zc");
  let i = new (_a = class extends n.Q {
    constructor() {
      super();
      __privateAdd(this, _r, void 0);
      __privateAdd(this, _n, void 0);
      __privateAdd(this, _i, void 0);
      __privateSet(this, _i, (t2) => {
        if ("u" > typeof window && window.addEventListener) {
          let e2 = () => t2();
          return window.addEventListener("visibilitychange", e2, false), () => {
            window.removeEventListener("visibilitychange", e2);
          };
        }
      });
    }
    onSubscribe() {
      __privateGet(this, _n) || this.setEventListener(__privateGet(this, _i));
    }
    onUnsubscribe() {
      var _a2;
      this.hasListeners() || ((_a2 = __privateGet(this, _n)) == null ? void 0 : _a2.call(this), __privateSet(this, _n, void 0));
    }
    setEventListener(t2) {
      var _a2;
      __privateSet(this, _i, t2), (_a2 = __privateGet(this, _n)) == null ? void 0 : _a2.call(this), __privateSet(this, _n, t2((t3) => {
        "boolean" == typeof t3 ? this.setFocused(t3) : this.onFocus();
      }));
    }
    setFocused(t2) {
      __privateGet(this, _r) !== t2 && (__privateSet(this, _r, t2), this.onFocus());
    }
    onFocus() {
      let t2 = this.isFocused();
      this.listeners.forEach((e2) => {
        e2(t2);
      });
    }
    isFocused() {
      var _a2;
      return "boolean" == typeof __privateGet(this, _r) ? __privateGet(this, _r) : ((_a2 = globalThis.document) == null ? void 0 : _a2.visibilityState) !== "hidden";
    }
  }, _r = new WeakMap(), _n = new WeakMap(), _i = new WeakMap(), _a)();
  r.d(e, {}, { m: i });
}, O(t, e, r) {
  var n = r("r");
  function i(t2) {
    return { onFetch: (e2, r2) => {
      var _a, _b, _c, _d, _e;
      let i2 = e2.options, s2 = (_c = (_b = (_a = e2.fetchOptions) == null ? void 0 : _a.meta) == null ? void 0 : _b.fetchMore) == null ? void 0 : _c.direction, l2 = ((_d = e2.state.data) == null ? void 0 : _d.pages) || [], u = ((_e = e2.state.data) == null ? void 0 : _e.pageParams) || [], c = { pages: [], pageParams: [] }, d = 0, h = async () => {
        let r3 = false, h2 = (0, n.ZM)(e2.options, e2.fetchOptions), f = async (t3, i3, o2) => {
          let a2;
          if (r3)
            return Promise.reject(e2.signal.reason);
          if (null == i3 && t3.pages.length)
            return Promise.resolve(t3);
          let s3 = (a2 = { client: e2.client, queryKey: e2.queryKey, pageParam: i3, direction: o2 ? "backward" : "forward", meta: e2.options.meta }, (0, n.ox)(a2, () => e2.signal, () => r3 = true), a2), l3 = await h2(s3), { maxPages: u2 } = e2.options, c2 = o2 ? n.ZZ : n.y9;
          return { pages: c2(t3.pages, l3, u2), pageParams: c2(t3.pageParams, i3, u2) };
        };
        if (s2 && l2.length) {
          let t3 = "backward" === s2, e3 = t3 ? a : o, r4 = { pages: l2, pageParams: u };
          c = await f(r4, e3(i2, r4), t3);
        } else {
          let e3 = t2 != null ? t2 : l2.length;
          do {
            let t3 = 0 === d ? void 0 === u[0] ? i2.initialPageParam : u[0] : o(i2, c);
            if (d > 0 && null == t3)
              break;
            c = await f(c, t3), d++;
          } while (d < e3);
        }
        return c;
      };
      e2.options.persister ? e2.fetchFn = () => {
        var _a2, _b2;
        return (_b2 = (_a2 = e2.options).persister) == null ? void 0 : _b2.call(_a2, h, { client: e2.client, queryKey: e2.queryKey, meta: e2.options.meta, signal: e2.signal }, r2);
      } : e2.fetchFn = h;
    } };
  }
  function o(t2, e2) {
    let { pages: r2, pageParams: n2 } = e2, i2 = r2.length - 1;
    return r2.length > 0 ? t2.getNextPageParam(r2[i2], r2, n2[i2], n2) : void 0;
  }
  function a(t2, e2) {
    var _a;
    let { pages: r2, pageParams: n2 } = e2;
    return r2.length > 0 ? (_a = t2.getPreviousPageParam) == null ? void 0 : _a.call(t2, r2[0], r2, n2[0], n2) : void 0;
  }
  function s(t2, e2) {
    return !!e2 && null != o(t2, e2);
  }
  function l(t2, e2) {
    return !!e2 && !!t2.getPreviousPageParam && null != a(t2, e2);
  }
  r.d(e, { PL: () => i, RQ: () => l, rB: () => s });
}, x(t, e, r) {
  var _o, _a, _s, _l, _u, u_fn, _a2;
  var n = r("T"), i = r("v"), o = r("o"), a = (_a2 = class extends o.k {
    constructor(t2) {
      super();
      __privateAdd(this, _u);
      __privateAdd(this, _o, void 0);
      __privateAdd(this, _a, void 0);
      __privateAdd(this, _s, void 0);
      __privateAdd(this, _l, void 0);
      __privateSet(this, _o, t2.client), this.mutationId = t2.mutationId, __privateSet(this, _s, t2.mutationCache), __privateSet(this, _a, []), this.state = t2.state || s(), this.setOptions(t2.options), this.scheduleGc();
    }
    setOptions(t2) {
      this.options = t2, this.updateGcTime(this.options.gcTime);
    }
    get meta() {
      return this.options.meta;
    }
    addObserver(t2) {
      __privateGet(this, _a).includes(t2) || (__privateGet(this, _a).push(t2), this.clearGcTimeout(), __privateGet(this, _s).notify({ type: "observerAdded", mutation: this, observer: t2 }));
    }
    removeObserver(t2) {
      __privateSet(this, _a, __privateGet(this, _a).filter((e2) => e2 !== t2)), this.scheduleGc(), __privateGet(this, _s).notify({ type: "observerRemoved", mutation: this, observer: t2 });
    }
    optionalRemove() {
      __privateGet(this, _a).length || ("pending" === this.state.status ? this.scheduleGc() : __privateGet(this, _s).remove(this));
    }
    continue() {
      var _a3, _b;
      return (_b = (_a3 = __privateGet(this, _l)) == null ? void 0 : _a3.continue()) != null ? _b : "pending" === this.state.status ? this.execute(this.state.variables) : Promise.resolve();
    }
    async execute(t2) {
      var _a3, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l2, _m, _n, _o2, _p, _q, _r, _s2;
      let e2 = () => {
        __privateMethod(this, _u, u_fn).call(this, { type: "continue" });
      }, r2 = { client: __privateGet(this, _o), meta: this.options.meta, mutationKey: this.options.mutationKey }, n2 = __privateSet(this, _l, (0, i.II)({ fn: () => this.options.mutationFn ? this.options.mutationFn(t2, r2) : Promise.reject(Error("No mutationFn found")), onFail: (t3, e3) => {
        __privateMethod(this, _u, u_fn).call(this, { type: "failed", failureCount: t3, error: e3 });
      }, onPause: () => {
        __privateMethod(this, _u, u_fn).call(this, { type: "pause" });
      }, onContinue: e2, retry: (_a3 = this.options.retry) != null ? _a3 : 0, retryDelay: this.options.retryDelay, networkMode: this.options.networkMode, canRun: () => __privateGet(this, _s).canRun(this) })), o2 = "pending" === this.state.status, a2 = !n2.canStart();
      try {
        if (o2)
          e2();
        else {
          __privateMethod(this, _u, u_fn).call(this, { type: "pending", variables: t2, isPaused: a2 }), __privateGet(this, _s).config.onMutate && await __privateGet(this, _s).config.onMutate(t2, this, r2);
          let e3 = await ((_c = (_b = this.options).onMutate) == null ? void 0 : _c.call(_b, t2, r2));
          e3 !== this.state.context && __privateMethod(this, _u, u_fn).call(this, { type: "pending", context: e3, variables: t2, isPaused: a2 });
        }
        let i2 = await n2.start();
        return await ((_e = (_d = __privateGet(this, _s).config).onSuccess) == null ? void 0 : _e.call(_d, i2, t2, this.state.context, this, r2)), await ((_g = (_f = this.options).onSuccess) == null ? void 0 : _g.call(_f, i2, t2, this.state.context, r2)), await ((_i = (_h = __privateGet(this, _s).config).onSettled) == null ? void 0 : _i.call(_h, i2, null, this.state.variables, this.state.context, this, r2)), await ((_k = (_j = this.options).onSettled) == null ? void 0 : _k.call(_j, i2, null, t2, this.state.context, r2)), __privateMethod(this, _u, u_fn).call(this, { type: "success", data: i2 }), i2;
      } catch (e3) {
        try {
          await ((_m = (_l2 = __privateGet(this, _s).config).onError) == null ? void 0 : _m.call(_l2, e3, t2, this.state.context, this, r2));
        } catch (t3) {
          Promise.reject(t3);
        }
        try {
          await ((_o2 = (_n = this.options).onError) == null ? void 0 : _o2.call(_n, e3, t2, this.state.context, r2));
        } catch (t3) {
          Promise.reject(t3);
        }
        try {
          await ((_q = (_p = __privateGet(this, _s).config).onSettled) == null ? void 0 : _q.call(_p, void 0, e3, this.state.variables, this.state.context, this, r2));
        } catch (t3) {
          Promise.reject(t3);
        }
        try {
          await ((_s2 = (_r = this.options).onSettled) == null ? void 0 : _s2.call(_r, void 0, e3, t2, this.state.context, r2));
        } catch (t3) {
          Promise.reject(t3);
        }
        throw __privateMethod(this, _u, u_fn).call(this, { type: "error", error: e3 }), e3;
      } finally {
        __privateGet(this, _l) === n2 && __privateSet(this, _l, void 0), __privateGet(this, _s).runNext(this);
      }
    }
  }, _o = new WeakMap(), _a = new WeakMap(), _s = new WeakMap(), _l = new WeakMap(), _u = new WeakSet(), u_fn = function(t2) {
    this.state = ((e2) => {
      switch (t2.type) {
        case "failed":
          return { ...e2, failureCount: t2.failureCount, failureReason: t2.error };
        case "pause":
          return { ...e2, isPaused: true };
        case "continue":
          return { ...e2, isPaused: false };
        case "pending":
          return { ...e2, context: t2.context, data: void 0, failureCount: 0, failureReason: null, error: null, isPaused: t2.isPaused, status: "pending", variables: t2.variables, submittedAt: Date.now() };
        case "success":
          return { ...e2, data: t2.data, failureCount: 0, failureReason: null, error: null, status: "success", isPaused: false };
        case "error":
          return { ...e2, data: void 0, error: t2.error, failureCount: e2.failureCount + 1, failureReason: t2.error, isPaused: false, status: "error" };
      }
    })(this.state), n.jG.batch(() => {
      __privateGet(this, _a).forEach((e2) => {
        e2.onMutationUpdate(t2);
      }), __privateGet(this, _s).notify({ mutation: this, type: "updated", action: t2 });
    });
  }, _a2);
  function s() {
    return { context: void 0, data: void 0, error: null, failureCount: 0, failureReason: null, isPaused: false, status: "idle", variables: void 0, submittedAt: 0 };
  }
  r.d(e, { $: () => s, s: () => a });
}, T(t, e, r) {
  let n, i, o, a, s, l, u = r("d4").Zq, c = (n = [], i = 0, o = (t2) => {
    t2();
  }, a = (t2) => {
    t2();
  }, s = u, { batch: (t2) => {
    let e2;
    i++;
    try {
      e2 = t2();
    } finally {
      let t3;
      --i || (t3 = n, n = [], t3.length && s(() => {
        a(() => {
          t3.forEach((t4) => {
            o(t4);
          });
        });
      }));
    }
    return e2;
  }, batchCalls: (t2) => function() {
    for (var e2 = arguments.length, r2 = Array(e2), n2 = 0; n2 < e2; n2++)
      r2[n2] = arguments[n2];
    l(() => {
      t2(...r2);
    });
  }, schedule: l = (t2) => {
    i ? n.push(t2) : s(() => {
      o(t2);
    });
  }, setNotifyFunction: (t2) => {
    o = t2;
  }, setBatchNotifyFunction: (t2) => {
    a = t2;
  }, setScheduler: (t2) => {
    s = t2;
  } });
  r.d(e, {}, { jG: c });
}, G(t, e, r) {
  var _c, _n, _i, _a;
  var n = r("Zc");
  let i = new (_a = class extends n.Q {
    constructor() {
      super();
      __privateAdd(this, _c, true);
      __privateAdd(this, _n, void 0);
      __privateAdd(this, _i, void 0);
      __privateSet(this, _i, (t2) => {
        if ("u" > typeof window && window.addEventListener) {
          let e2 = () => t2(true), r2 = () => t2(false);
          return window.addEventListener("online", e2, false), window.addEventListener("offline", r2, false), () => {
            window.removeEventListener("online", e2), window.removeEventListener("offline", r2);
          };
        }
      });
    }
    onSubscribe() {
      __privateGet(this, _n) || this.setEventListener(__privateGet(this, _i));
    }
    onUnsubscribe() {
      var _a2;
      this.hasListeners() || ((_a2 = __privateGet(this, _n)) == null ? void 0 : _a2.call(this), __privateSet(this, _n, void 0));
    }
    setEventListener(t2) {
      var _a2;
      __privateSet(this, _i, t2), (_a2 = __privateGet(this, _n)) == null ? void 0 : _a2.call(this), __privateSet(this, _n, t2(this.setOnline.bind(this)));
    }
    setOnline(t2) {
      __privateGet(this, _c) !== t2 && (__privateSet(this, _c, t2), this.listeners.forEach((e2) => {
        e2(t2);
      }));
    }
    isOnline() {
      return __privateGet(this, _c);
    }
  }, _c = new WeakMap(), _n = new WeakMap(), _i = new WeakMap(), _a)();
  r.d(e, {}, { t: i });
}, w(t, e, r) {
  var _d, _h, _f, _p, _o, _l, _g, _m, _u, u_fn, _a;
  var n = r("r"), i = r("T"), o = r("v"), a = r("o"), s = r("O"), l = (_a = class extends a.k {
    constructor(t2) {
      var _a2;
      super();
      __privateAdd(this, _u);
      __privateAdd(this, _d, void 0);
      __privateAdd(this, _h, void 0);
      __privateAdd(this, _f, void 0);
      __privateAdd(this, _p, void 0);
      __privateAdd(this, _o, void 0);
      __privateAdd(this, _l, void 0);
      __privateAdd(this, _g, void 0);
      __privateAdd(this, _m, void 0);
      __privateSet(this, _m, false), __privateSet(this, _g, t2.defaultOptions), this.setOptions(t2.options), this.observers = [], __privateSet(this, _o, t2.client), __privateSet(this, _p, __privateGet(this, _o).getQueryCache()), this.queryKey = t2.queryKey, this.queryHash = t2.queryHash, __privateSet(this, _h, d(this.options)), this.state = (_a2 = t2.state) != null ? _a2 : __privateGet(this, _h), this.scheduleGc();
    }
    get meta() {
      return this.options.meta;
    }
    get queryType() {
      return __privateGet(this, _d);
    }
    get promise() {
      var _a2;
      return (_a2 = __privateGet(this, _l)) == null ? void 0 : _a2.promise;
    }
    setOptions(t2) {
      if (this.options = { ...__privateGet(this, _g), ...t2 }, (t2 == null ? void 0 : t2._type) && __privateSet(this, _d, t2._type), this.updateGcTime(this.options.gcTime), this.state && void 0 === this.state.data) {
        let t3 = d(this.options);
        void 0 !== t3.data && (this.setState(c(t3.data, t3.dataUpdatedAt)), __privateSet(this, _h, t3));
      }
    }
    optionalRemove() {
      this.observers.length || "idle" !== this.state.fetchStatus || __privateGet(this, _p).remove(this);
    }
    setData(t2, e2) {
      let r2 = (0, n.pl)(this.state.data, t2, this.options);
      return __privateMethod(this, _u, u_fn).call(this, { data: r2, type: "success", dataUpdatedAt: e2 == null ? void 0 : e2.updatedAt, manual: e2 == null ? void 0 : e2.manual }), r2;
    }
    setState(t2) {
      __privateMethod(this, _u, u_fn).call(this, { type: "setState", state: t2 });
    }
    cancel(t2) {
      var _a2, _b;
      let e2 = (_a2 = __privateGet(this, _l)) == null ? void 0 : _a2.promise;
      return (_b = __privateGet(this, _l)) == null ? void 0 : _b.cancel(t2), e2 ? e2.then(n.lQ).catch(n.lQ) : Promise.resolve();
    }
    destroy() {
      super.destroy(), this.cancel({ silent: true });
    }
    get resetState() {
      return __privateGet(this, _h);
    }
    reset() {
      this.destroy(), this.setState(this.resetState);
    }
    isActive() {
      return this.observers.some((t2) => false !== (0, n.GF)(t2.options.enabled, this));
    }
    isDisabled() {
      return this.getObserversCount() > 0 ? !this.isActive() : this.options.queryFn === n.hT || !this.isFetched();
    }
    isFetched() {
      return this.state.dataUpdateCount + this.state.errorUpdateCount > 0;
    }
    isStatic() {
      return this.getObserversCount() > 0 && this.observers.some((t2) => "static" === (0, n.GF)(t2.options.staleTime, this));
    }
    isStale() {
      return this.getObserversCount() > 0 ? this.observers.some((t2) => t2.getCurrentResult().isStale) : void 0 === this.state.data || this.state.isInvalidated;
    }
    isStaleByTime() {
      let t2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return void 0 === this.state.data || "static" !== t2 && (!!this.state.isInvalidated || !(0, n.j3)(this.state.dataUpdatedAt, t2));
    }
    onFocus() {
      var _a2, _b;
      (_a2 = this.observers.find((t2) => t2.shouldFetchOnWindowFocus())) == null ? void 0 : _a2.refetch({ cancelRefetch: false }), (_b = __privateGet(this, _l)) == null ? void 0 : _b.continue();
    }
    onOnline() {
      var _a2, _b;
      (_a2 = this.observers.find((t2) => t2.shouldFetchOnReconnect())) == null ? void 0 : _a2.refetch({ cancelRefetch: false }), (_b = __privateGet(this, _l)) == null ? void 0 : _b.continue();
    }
    addObserver(t2) {
      this.observers.includes(t2) || (this.observers.push(t2), this.clearGcTimeout(), __privateGet(this, _p).notify({ type: "observerAdded", query: this, observer: t2 }));
    }
    removeObserver(t2) {
      let e2 = this.observers.indexOf(t2);
      -1 !== e2 && (this.observers.splice(e2, 1), this.observers.length || (__privateGet(this, _l) && (__privateGet(this, _m) || "paused" === this.state.fetchStatus && "pending" === this.state.status ? __privateGet(this, _l).cancel({ revert: true }) : __privateGet(this, _l).cancelRetry()), this.scheduleGc()), __privateGet(this, _p).notify({ type: "observerRemoved", query: this, observer: t2 }));
    }
    getObserversCount() {
      return this.observers.length;
    }
    invalidate() {
      this.state.isInvalidated || __privateMethod(this, _u, u_fn).call(this, { type: "invalidate" });
    }
    async fetch(t2, e2) {
      var _a2, _b, _c, _d2, _e, _f2, _g2, _h2, _i, _j, _k, _l2;
      let r2;
      if ("idle" !== this.state.fetchStatus && ((_a2 = __privateGet(this, _l)) == null ? void 0 : _a2.status()) !== "rejected") {
        if (void 0 !== this.state.data && (e2 == null ? void 0 : e2.cancelRefetch))
          this.cancel({ silent: true });
        else if (__privateGet(this, _l))
          return __privateGet(this, _l).continueRetry(), __privateGet(this, _l).promise;
      }
      if (t2 && this.setOptions(t2), !this.options.queryFn) {
        let t3 = this.observers.find((t4) => t4.options.queryFn);
        t3 && this.setOptions(t3.options);
      }
      let i2 = new AbortController(), a2 = (t3) => {
        Object.defineProperty(t3, "signal", { enumerable: true, get: () => (__privateSet(this, _m, true), i2.signal) });
      }, l2 = () => {
        let t3, r3 = (0, n.ZM)(this.options, e2), i3 = (a2(t3 = { client: __privateGet(this, _o), queryKey: this.queryKey, meta: this.meta }), t3);
        return (__privateSet(this, _m, false), this.options.persister) ? this.options.persister(r3, i3, this) : r3(i3);
      }, u2 = (a2(r2 = { fetchOptions: e2, options: this.options, queryKey: this.queryKey, client: __privateGet(this, _o), state: this.state, fetchFn: l2 }), r2);
      (_b = "infinite" === __privateGet(this, _d) ? (0, s.PL)(this.options.pages) : this.options.behavior) == null ? void 0 : _b.onFetch(u2, this), __privateSet(this, _f, this.state), ("idle" === this.state.fetchStatus || this.state.fetchMeta !== ((_c = u2.fetchOptions) == null ? void 0 : _c.meta)) && __privateMethod(this, _u, u_fn).call(this, { type: "fetch", meta: (_d2 = u2.fetchOptions) == null ? void 0 : _d2.meta });
      let c2 = __privateSet(this, _l, (0, o.II)({ initialPromise: e2 == null ? void 0 : e2.initialPromise, fn: u2.fetchFn, onCancel: (t3) => {
        t3 instanceof o.cc && t3.revert && this.setState({ ...__privateGet(this, _f), fetchStatus: "idle" }), i2.abort();
      }, onFail: (t3, e3) => {
        __privateMethod(this, _u, u_fn).call(this, { type: "failed", failureCount: t3, error: e3 });
      }, onPause: () => {
        __privateMethod(this, _u, u_fn).call(this, { type: "pause" });
      }, onContinue: () => {
        __privateMethod(this, _u, u_fn).call(this, { type: "continue" });
      }, retry: u2.options.retry, retryDelay: u2.options.retryDelay, networkMode: u2.options.networkMode, canRun: () => true }));
      try {
        let t3 = await c2.start();
        if (void 0 === t3)
          throw Error(`${this.queryHash} data is undefined`);
        return this.setData(t3), (_f2 = (_e = __privateGet(this, _p).config).onSuccess) == null ? void 0 : _f2.call(_e, t3, this), (_h2 = (_g2 = __privateGet(this, _p).config).onSettled) == null ? void 0 : _h2.call(_g2, t3, this.state.error, this), t3;
      } catch (t3) {
        if (t3 instanceof o.cc) {
          if (t3.silent)
            return __privateGet(this, _l).promise;
          else if (t3.revert) {
            if (void 0 === this.state.data)
              throw t3;
            return this.state.data;
          }
        }
        throw __privateMethod(this, _u, u_fn).call(this, { type: "error", error: t3 }), (_j = (_i = __privateGet(this, _p).config).onError) == null ? void 0 : _j.call(_i, t3, this), (_l2 = (_k = __privateGet(this, _p).config).onSettled) == null ? void 0 : _l2.call(_k, this.state.data, t3, this), t3;
      } finally {
        __privateGet(this, _l) === c2 && __privateSet(this, _l, void 0), this.scheduleGc();
      }
    }
  }, _d = new WeakMap(), _h = new WeakMap(), _f = new WeakMap(), _p = new WeakMap(), _o = new WeakMap(), _l = new WeakMap(), _g = new WeakMap(), _m = new WeakMap(), _u = new WeakSet(), u_fn = function(t2) {
    let e2 = (e3) => {
      var _a2;
      switch (t2.type) {
        case "failed":
          return { ...e3, fetchFailureCount: t2.failureCount, fetchFailureReason: t2.error };
        case "pause":
          return { ...e3, fetchStatus: "paused" };
        case "continue":
          return { ...e3, fetchStatus: "fetching" };
        case "fetch":
          return { ...e3, ...u(e3.data, this.options), fetchMeta: (_a2 = t2.meta) != null ? _a2 : null };
        case "success":
          let r2 = { ...e3, ...c(t2.data, t2.dataUpdatedAt), dataUpdateCount: e3.dataUpdateCount + 1, ...!t2.manual && { fetchStatus: "idle", fetchFailureCount: 0, fetchFailureReason: null } };
          return __privateSet(this, _f, t2.manual ? r2 : void 0), r2;
        case "error":
          let n2 = t2.error;
          return { ...e3, error: n2, errorUpdateCount: e3.errorUpdateCount + 1, errorUpdatedAt: Date.now(), fetchFailureCount: e3.fetchFailureCount + 1, fetchFailureReason: n2, fetchStatus: "idle", status: "error", isInvalidated: true };
        case "invalidate":
          return { ...e3, isInvalidated: true };
        case "setState":
          return { ...e3, ...t2.state };
      }
    };
    this.state = e2(this.state), i.jG.batch(() => {
      this.observers.slice().forEach((t3) => {
        t3.onQueryUpdate();
      }), __privateGet(this, _p).notify({ query: this, type: "updated", action: t2 });
    });
  }, _a);
  function u(t2, e2) {
    return { fetchFailureCount: 0, fetchFailureReason: null, fetchStatus: (0, o.v_)(e2.networkMode) ? "fetching" : "paused", ...void 0 === t2 && { error: null, status: "pending" } };
  }
  function c(t2, e2) {
    return { data: t2, dataUpdatedAt: e2 != null ? e2 : Date.now(), error: null, isInvalidated: false, status: "success" };
  }
  function d(t2) {
    let e2 = "function" == typeof t2.initialData ? t2.initialData() : t2.initialData, r2 = void 0 !== e2, n2 = r2 ? "function" == typeof t2.initialDataUpdatedAt ? t2.initialDataUpdatedAt() : t2.initialDataUpdatedAt : 0;
    return { data: e2, dataUpdateCount: 0, dataUpdatedAt: r2 ? n2 != null ? n2 : Date.now() : 0, error: null, errorUpdateCount: 0, errorUpdatedAt: 0, fetchFailureCount: 0, fetchFailureReason: null, fetchMeta: null, isInvalidated: false, status: r2 ? "success" : "pending", fetchStatus: "idle" };
  }
  r.d(e, { X: () => l, k: () => u });
}, A(t, e, r) {
  var _v, _y, _b, _a, _x, _b2, _w, _s, _g, _k, _C, _S, _E, _M, _c;
  r.d(e, { E: () => f });
  var n = r("r"), i = r("h"), o = r("T"), a = r("G"), s = r("Zc"), l = r("x"), u = (_a = class extends s.Q {
    constructor(t2 = {}) {
      super();
      __privateAdd(this, _v, void 0);
      __privateAdd(this, _y, void 0);
      __privateAdd(this, _b, void 0);
      this.config = t2, __privateSet(this, _v, /* @__PURE__ */ new Set()), __privateSet(this, _y, /* @__PURE__ */ new Map()), __privateSet(this, _b, 0);
    }
    build(t2, e2, r2) {
      let n2 = new l.s({ client: t2, mutationCache: this, mutationId: ++__privateWrapper(this, _b)._, options: t2.defaultMutationOptions(e2), state: r2 });
      return this.add(n2), n2;
    }
    add(t2) {
      __privateGet(this, _v).add(t2);
      let e2 = c(t2);
      if ("string" == typeof e2) {
        let r2 = __privateGet(this, _y).get(e2);
        r2 ? r2.push(t2) : __privateGet(this, _y).set(e2, [t2]);
      }
      this.notify({ type: "added", mutation: t2 });
    }
    remove(t2) {
      if (__privateGet(this, _v).delete(t2)) {
        let e2 = c(t2);
        if ("string" == typeof e2) {
          let r2 = __privateGet(this, _y).get(e2);
          if (r2)
            if (r2.length > 1) {
              let e3 = r2.indexOf(t2);
              -1 !== e3 && r2.splice(e3, 1);
            } else
              r2[0] === t2 && __privateGet(this, _y).delete(e2);
        }
      }
      this.notify({ type: "removed", mutation: t2 });
    }
    canRun(t2) {
      var _a2;
      let e2 = c(t2);
      if ("string" != typeof e2)
        return true;
      {
        let r2 = (_a2 = __privateGet(this, _y).get(e2)) == null ? void 0 : _a2.find((t3) => "pending" === t3.state.status);
        return !r2 || r2 === t2;
      }
    }
    runNext(t2) {
      var _a2, _b3, _c2;
      let e2 = c(t2);
      return "string" == typeof e2 ? (_c2 = (_b3 = (_a2 = __privateGet(this, _y).get(e2)) == null ? void 0 : _a2.find((e3) => e3 !== t2 && e3.state.isPaused)) == null ? void 0 : _b3.continue()) != null ? _c2 : Promise.resolve() : Promise.resolve();
    }
    clear() {
      o.jG.batch(() => {
        let t2 = this.getAll();
        __privateGet(this, _v).clear(), __privateGet(this, _y).clear(), t2.forEach((t3) => {
          this.notify({ type: "removed", mutation: t3 });
        });
      });
    }
    getAll() {
      return Array.from(__privateGet(this, _v));
    }
    find(t2) {
      let e2 = { exact: true, ...t2 };
      return this.getAll().find((t3) => (0, n.nJ)(e2, t3));
    }
    findAll() {
      let t2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return this.getAll().filter((e2) => (0, n.nJ)(t2, e2));
    }
    notify(t2) {
      o.jG.batch(() => {
        this.listeners.forEach((e2) => {
          e2(t2);
        });
      });
    }
    resumePausedMutations() {
      let t2 = this.getAll().filter((t3) => t3.state.isPaused);
      return o.jG.batch(() => Promise.all(t2.map((t3) => t3.continue().catch(n.lQ))));
    }
  }, _v = new WeakMap(), _y = new WeakMap(), _b = new WeakMap(), _a);
  function c(t2) {
    var _a2;
    return (_a2 = t2.options.scope) == null ? void 0 : _a2.id;
  }
  var d = r("w"), h = (_b2 = class extends s.Q {
    constructor(t2 = {}) {
      super();
      __privateAdd(this, _x, void 0);
      this.config = t2, __privateSet(this, _x, /* @__PURE__ */ new Map());
    }
    build(t2, e2, r2) {
      var _a2;
      let i2 = e2.queryKey, o2 = (_a2 = e2.queryHash) != null ? _a2 : (0, n.F$)(i2, e2), a2 = this.get(o2);
      return a2 || (a2 = new d.X({ client: t2, queryKey: i2, queryHash: o2, options: t2.defaultQueryOptions(e2), state: r2, defaultOptions: t2.getQueryDefaults(i2) }), this.add(a2)), a2;
    }
    add(t2) {
      __privateGet(this, _x).has(t2.queryHash) || (__privateGet(this, _x).set(t2.queryHash, t2), this.notify({ type: "added", query: t2 }));
    }
    remove(t2) {
      __privateGet(this, _x).get(t2.queryHash) === t2 && (t2.destroy(), __privateGet(this, _x).delete(t2.queryHash), this.notify({ type: "removed", query: t2 }));
    }
    clear() {
      o.jG.batch(() => {
        this.getAll().forEach((t2) => {
          this.remove(t2);
        });
      });
    }
    get(t2) {
      return __privateGet(this, _x).get(t2);
    }
    getAll() {
      return [...__privateGet(this, _x).values()];
    }
    find(t2) {
      let e2 = { exact: true, ...t2 };
      return this.getAll().find((t3) => (0, n.MK)(e2, t3));
    }
    findAll() {
      let t2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, e2 = this.getAll();
      return Object.keys(t2).length > 0 ? e2.filter((e3) => (0, n.MK)(t2, e3)) : e2;
    }
    notify(t2) {
      o.jG.batch(() => {
        this.listeners.forEach((e2) => {
          e2(t2);
        });
      });
    }
    onFocus() {
      o.jG.batch(() => {
        this.getAll().forEach((t2) => {
          t2.onFocus();
        });
      });
    }
    onOnline() {
      o.jG.batch(() => {
        this.getAll().forEach((t2) => {
          t2.onOnline();
        });
      });
    }
  }, _x = new WeakMap(), _b2), f = (_c = class {
    constructor(t2 = {}) {
      __privateAdd(this, _w, void 0);
      __privateAdd(this, _s, void 0);
      __privateAdd(this, _g, void 0);
      __privateAdd(this, _k, void 0);
      __privateAdd(this, _C, void 0);
      __privateAdd(this, _S, void 0);
      __privateAdd(this, _E, void 0);
      __privateAdd(this, _M, void 0);
      __privateSet(this, _w, t2.queryCache || new h()), __privateSet(this, _s, t2.mutationCache || new u()), __privateSet(this, _g, t2.defaultOptions || {}), __privateSet(this, _k, /* @__PURE__ */ new Map()), __privateSet(this, _C, /* @__PURE__ */ new Map()), __privateSet(this, _S, 0);
    }
    mount() {
      __privateWrapper(this, _S)._++, 1 === __privateGet(this, _S) && (__privateSet(this, _E, i.m.subscribe(async (t2) => {
        t2 && (await this.resumePausedMutations(), __privateGet(this, _w).onFocus());
      })), __privateSet(this, _M, a.t.subscribe(async (t2) => {
        t2 && (await this.resumePausedMutations(), __privateGet(this, _w).onOnline());
      })));
    }
    unmount() {
      var _a2, _b3;
      __privateWrapper(this, _S)._--, 0 === __privateGet(this, _S) && ((_a2 = __privateGet(this, _E)) == null ? void 0 : _a2.call(this), __privateSet(this, _E, void 0), (_b3 = __privateGet(this, _M)) == null ? void 0 : _b3.call(this), __privateSet(this, _M, void 0));
    }
    isFetching(t2) {
      return __privateGet(this, _w).findAll({ ...t2, fetchStatus: "fetching" }).length;
    }
    isMutating(t2) {
      return __privateGet(this, _s).findAll({ ...t2, status: "pending" }).length;
    }
    getQueryData(t2) {
      var _a2;
      let e2 = this.defaultQueryOptions({ queryKey: t2 });
      return (_a2 = __privateGet(this, _w).get(e2.queryHash)) == null ? void 0 : _a2.state.data;
    }
    ensureQueryData(t2) {
      let e2 = this.defaultQueryOptions(t2), r2 = __privateGet(this, _w).build(this, e2), i2 = r2.state.data;
      return void 0 === i2 ? this.fetchQuery(t2) : (t2.revalidateIfStale && r2.isStaleByTime((0, n.GF)(e2.staleTime, r2)) && this.prefetchQuery(e2), Promise.resolve(i2));
    }
    getQueriesData(t2) {
      return __privateGet(this, _w).findAll(t2).map((t3) => {
        let { queryKey: e2, state: r2 } = t3;
        return [e2, r2.data];
      });
    }
    setQueryData(t2, e2, r2) {
      var _a2;
      let i2 = this.defaultQueryOptions({ queryKey: t2 }), o2 = (_a2 = __privateGet(this, _w).get(i2.queryHash)) == null ? void 0 : _a2.state.data, a2 = (0, n.Zw)(e2, o2);
      if (void 0 !== a2)
        return __privateGet(this, _w).build(this, i2).setData(a2, { ...r2, manual: true });
    }
    setQueriesData(t2, e2, r2) {
      return o.jG.batch(() => __privateGet(this, _w).findAll(t2).map((t3) => {
        let { queryKey: n2 } = t3;
        return [n2, this.setQueryData(n2, e2, r2)];
      }));
    }
    getQueryState(t2) {
      var _a2;
      let e2 = this.defaultQueryOptions({ queryKey: t2 });
      return (_a2 = __privateGet(this, _w).get(e2.queryHash)) == null ? void 0 : _a2.state;
    }
    removeQueries(t2) {
      let e2 = __privateGet(this, _w);
      o.jG.batch(() => {
        e2.findAll(t2).forEach((t3) => {
          e2.remove(t3);
        });
      });
    }
    resetQueries(t2, e2) {
      let r2 = __privateGet(this, _w);
      return o.jG.batch(() => {
        let n2 = r2.findAll(t2), i2 = new Set(n2);
        return n2.forEach((t3) => {
          t3.reset();
        }), this.refetchQueries({ type: "active", predicate: (t3) => i2.has(t3) }, e2);
      });
    }
    cancelQueries(t2) {
      let e2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, r2 = { revert: true, ...e2 };
      return Promise.all(o.jG.batch(() => __privateGet(this, _w).findAll(t2).map((t3) => t3.cancel(r2)))).then(n.lQ).catch(n.lQ);
    }
    invalidateQueries(t2) {
      let e2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return o.jG.batch(() => {
        var _a2, _b3;
        return (__privateGet(this, _w).findAll(t2).forEach((t3) => {
          t3.invalidate();
        }), (t2 == null ? void 0 : t2.refetchType) === "none") ? Promise.resolve() : this.refetchQueries({ ...t2, type: (_b3 = (_a2 = t2 == null ? void 0 : t2.refetchType) != null ? _a2 : t2 == null ? void 0 : t2.type) != null ? _b3 : "active" }, e2);
      });
    }
    refetchQueries(t2) {
      var _a2;
      let e2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, r2 = { ...e2, cancelRefetch: (_a2 = e2.cancelRefetch) != null ? _a2 : true };
      return Promise.all(o.jG.batch(() => __privateGet(this, _w).findAll(t2).filter((t3) => !t3.isDisabled() && !t3.isStatic()).map((t3) => {
        let e3 = t3.fetch(void 0, r2);
        return r2.throwOnError || (e3 = e3.catch(n.lQ)), "paused" === t3.state.fetchStatus ? Promise.resolve() : e3;
      }))).then(n.lQ);
    }
    async query(t2) {
      let e2 = this.defaultQueryOptions(t2);
      void 0 === e2.retry && (e2.retry = false);
      let r2 = __privateGet(this, _w).build(this, e2), i2 = r2.isStaleByTime((0, n.GF)(e2.staleTime, r2)) ? await r2.fetch(e2) : r2.state.data, o2 = e2.select;
      return o2 ? o2(i2) : i2;
    }
    fetchQuery(t2) {
      let e2 = this.defaultQueryOptions(t2);
      void 0 === e2.retry && (e2.retry = false);
      let r2 = __privateGet(this, _w).build(this, e2);
      return r2.isStaleByTime((0, n.GF)(e2.staleTime, r2)) ? r2.fetch(e2) : Promise.resolve(r2.state.data);
    }
    prefetchQuery(t2) {
      return this.fetchQuery(t2).then(n.lQ).catch(n.lQ);
    }
    infiniteQuery(t2) {
      return t2._type = "infinite", this.query(t2);
    }
    fetchInfiniteQuery(t2) {
      return t2._type = "infinite", this.fetchQuery(t2);
    }
    prefetchInfiniteQuery(t2) {
      return this.fetchInfiniteQuery(t2).then(n.lQ).catch(n.lQ);
    }
    ensureInfiniteQueryData(t2) {
      return t2._type = "infinite", this.ensureQueryData(t2);
    }
    resumePausedMutations() {
      return a.t.isOnline() ? __privateGet(this, _s).resumePausedMutations() : Promise.resolve();
    }
    getQueryCache() {
      return __privateGet(this, _w);
    }
    getMutationCache() {
      return __privateGet(this, _s);
    }
    getDefaultOptions() {
      return __privateGet(this, _g);
    }
    setDefaultOptions(t2) {
      __privateSet(this, _g, t2);
    }
    setQueryDefaults(t2, e2) {
      __privateGet(this, _k).set((0, n.EN)(t2), { queryKey: t2, defaultOptions: e2 });
    }
    getQueryDefaults(t2) {
      let e2 = [...__privateGet(this, _k).values()], r2 = {};
      return e2.forEach((e3) => {
        (0, n.Cp)(t2, e3.queryKey) && Object.assign(r2, e3.defaultOptions);
      }), r2;
    }
    setMutationDefaults(t2, e2) {
      __privateGet(this, _C).set((0, n.EN)(t2), { mutationKey: t2, defaultOptions: e2 });
    }
    getMutationDefaults(t2) {
      let e2 = [...__privateGet(this, _C).values()], r2 = {};
      return e2.forEach((e3) => {
        (0, n.Cp)(t2, e3.mutationKey) && Object.assign(r2, e3.defaultOptions);
      }), r2;
    }
    defaultQueryOptions(t2) {
      if (t2._defaulted)
        return t2;
      let e2 = { ...__privateGet(this, _g).queries, ...this.getQueryDefaults(t2.queryKey), ...t2, _defaulted: true };
      return e2.queryHash || (e2.queryHash = (0, n.F$)(e2.queryKey, e2)), void 0 === e2.refetchOnReconnect && (e2.refetchOnReconnect = "always" !== e2.networkMode), void 0 === e2.throwOnError && (e2.throwOnError = !!e2.suspense), !e2.networkMode && e2.persister && (e2.networkMode = "offlineFirst"), e2.queryFn === n.hT && (e2.enabled = false), e2;
    }
    defaultMutationOptions(t2) {
      return (t2 == null ? void 0 : t2._defaulted) ? t2 : { ...__privateGet(this, _g).mutations, ...(t2 == null ? void 0 : t2.mutationKey) && this.getMutationDefaults(t2.mutationKey), ...t2, _defaulted: true };
    }
    clear() {
      __privateGet(this, _w).clear(), __privateGet(this, _s).clear();
    }
  }, _w = new WeakMap(), _s = new WeakMap(), _g = new WeakMap(), _k = new WeakMap(), _C = new WeakMap(), _S = new WeakMap(), _E = new WeakMap(), _M = new WeakMap(), _c);
}, Qg(t, e, r) {
  var _o, _P, _R, _L, _T, _A, _j, _D, _O, _I, __, _F, _B, _V, _z, z_fn, _q, q_fn, _K, K_fn, _$, $_fn, _G, G_fn, _H, H_fn, _N, N_fn, _U, U_fn, _W, W_fn, _a;
  var n = r("d4"), i = r("r"), o = r("j"), a = r("Zc"), s = r("h"), l = r("T"), u = r("w"), c = (_a = class extends a.Q {
    constructor(t2, e2) {
      super();
      __privateAdd(this, _z);
      __privateAdd(this, _q);
      __privateAdd(this, _K);
      __privateAdd(this, _$);
      __privateAdd(this, _G);
      __privateAdd(this, _H);
      __privateAdd(this, _N);
      __privateAdd(this, _U);
      __privateAdd(this, _W);
      __privateAdd(this, _o, void 0);
      __privateAdd(this, _P, void 0);
      __privateAdd(this, _R, void 0);
      __privateAdd(this, _L, void 0);
      __privateAdd(this, _T, void 0);
      __privateAdd(this, _A, void 0);
      __privateAdd(this, _j, void 0);
      __privateAdd(this, _D, void 0);
      __privateAdd(this, _O, void 0);
      __privateAdd(this, _I, void 0);
      __privateAdd(this, __, void 0);
      __privateAdd(this, _F, void 0);
      __privateAdd(this, _B, void 0);
      __privateAdd(this, _V, /* @__PURE__ */ new Set());
      this.options = e2, __privateSet(this, _o, t2), __privateSet(this, _j, null), this.bindMethods(), this.setOptions(e2);
    }
    bindMethods() {
      this.refetch = this.refetch.bind(this);
    }
    onSubscribe() {
      1 === this.listeners.size && (__privateGet(this, _P).addObserver(this), d(__privateGet(this, _P), this.options) ? __privateMethod(this, _z, z_fn).call(this) : this.updateResult(), __privateMethod(this, _H, H_fn).call(this));
    }
    onUnsubscribe() {
      this.hasListeners() || this.destroy();
    }
    shouldFetchOnReconnect() {
      return h(__privateGet(this, _P), this.options, this.options.refetchOnReconnect);
    }
    shouldFetchOnWindowFocus() {
      return h(__privateGet(this, _P), this.options, this.options.refetchOnWindowFocus);
    }
    destroy() {
      this.listeners = /* @__PURE__ */ new Set(), __privateMethod(this, _N, N_fn).call(this), __privateMethod(this, _U, U_fn).call(this), __privateGet(this, _P).removeObserver(this);
    }
    setOptions(t2) {
      let e2 = this.options, r2 = __privateGet(this, _P);
      if (this.options = __privateGet(this, _o).defaultQueryOptions(t2), void 0 !== this.options.enabled && "boolean" != typeof this.options.enabled && "function" != typeof this.options.enabled && "boolean" != typeof (0, i.GF)(this.options.enabled, __privateGet(this, _P)))
        throw Error("Expected enabled to be a boolean or a callback that returns a boolean");
      __privateMethod(this, _W, W_fn).call(this), __privateGet(this, _P).setOptions(this.options), e2._defaulted && !(0, i.f8)(this.options, e2) && __privateGet(this, _o).getQueryCache().notify({ type: "observerOptionsUpdated", query: __privateGet(this, _P), observer: this });
      let n2 = this.hasListeners();
      n2 && f(__privateGet(this, _P), r2, this.options, e2) && __privateMethod(this, _z, z_fn).call(this), this.updateResult(), n2 && (__privateGet(this, _P) !== r2 || (0, i.GF)(this.options.enabled, __privateGet(this, _P)) !== (0, i.GF)(e2.enabled, __privateGet(this, _P)) || (0, i.GF)(this.options.staleTime, __privateGet(this, _P)) !== (0, i.GF)(e2.staleTime, __privateGet(this, _P))) && __privateMethod(this, _K, K_fn).call(this);
      let o2 = __privateMethod(this, _$, $_fn).call(this);
      n2 && (__privateGet(this, _P) !== r2 || (0, i.GF)(this.options.enabled, __privateGet(this, _P)) !== (0, i.GF)(e2.enabled, __privateGet(this, _P)) || o2 !== __privateGet(this, _B)) && __privateMethod(this, _G, G_fn).call(this, o2);
    }
    getOptimisticResult(t2) {
      let e2 = __privateGet(this, _o).getQueryCache().build(__privateGet(this, _o), t2), r2 = this.createResult(e2, t2);
      return (0, i.f8)(this.getCurrentResult(), r2) || (__privateSet(this, _L, r2), __privateSet(this, _A, this.options), __privateSet(this, _T, __privateGet(this, _P).state)), r2;
    }
    getCurrentResult() {
      return __privateGet(this, _L);
    }
    trackResult(t2, e2) {
      return new Proxy(t2, { get: (t3, r2) => (this.trackProp(r2), e2 == null ? void 0 : e2(r2), Reflect.get(t3, r2)) });
    }
    trackProp(t2) {
      __privateGet(this, _V).add(t2);
    }
    getCurrentQuery() {
      return __privateGet(this, _P);
    }
    refetch() {
      let { ...t2 } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return this.fetch({ ...t2 });
    }
    fetchOptimistic(t2) {
      let e2, r2 = __privateGet(this, _o).defaultQueryOptions(t2), n2 = __privateGet(this, _o).getQueryCache().build(__privateGet(this, _o), r2), i2 = () => {
      }, o2 = new Promise((t3) => {
        e2 = t3, i2 = __privateGet(this, _o).getQueryCache().subscribe((e3) => {
          "updated" === e3.type && e3.query.queryHash === n2.queryHash && void 0 !== n2.state.data && (i2(), t3(this.createResult(n2, r2)));
        });
      });
      return Promise.race([n2.fetch(r2).then(() => {
        let t3 = this.createResult(n2, r2);
        return e2 == null ? void 0 : e2(t3), t3;
      }).finally(() => {
        i2();
      }), o2]);
    }
    fetch(t2) {
      var _a2;
      return __privateMethod(this, _z, z_fn).call(this, { ...t2, cancelRefetch: (_a2 = t2.cancelRefetch) != null ? _a2 : true }).then(() => (this.updateResult(), __privateGet(this, _L)));
    }
    createResult(t2, e2) {
      var _a2;
      let r2, n2 = __privateGet(this, _P), o2 = this.options, a2 = __privateGet(this, _L), s2 = __privateGet(this, _T), l2 = __privateGet(this, _A), c2 = t2 !== n2 ? t2.state : __privateGet(this, _R), { state: h2 } = t2, g = { ...h2 }, m = false;
      if (e2._optimisticResults) {
        let r3 = this.hasListeners(), i2 = !r3 && d(t2, e2), a3 = r3 && f(t2, n2, e2, o2);
        (i2 || a3) && (g = { ...g, ...(0, u.k)(h2.data, t2.options) }), "isRestoring" === e2._optimisticResults && (g.fetchStatus = "idle");
      }
      let { error: v, errorUpdatedAt: y, status: b } = g;
      r2 = g.data;
      let x = false;
      if (void 0 !== e2.placeholderData && void 0 === r2 && "pending" === b) {
        let t3;
        (a2 == null ? void 0 : a2.isPlaceholderData) && e2.placeholderData === (l2 == null ? void 0 : l2.placeholderData) ? (t3 = a2.data, x = true) : t3 = "function" == typeof e2.placeholderData ? e2.placeholderData((_a2 = __privateGet(this, _I)) == null ? void 0 : _a2.state.data, __privateGet(this, _I)) : e2.placeholderData, void 0 !== t3 && (b = "success", r2 = (0, i.pl)(a2 == null ? void 0 : a2.data, t3, e2), m = true);
      }
      if (e2.select && void 0 !== r2 && !x)
        if (a2 && r2 === (s2 == null ? void 0 : s2.data) && e2.select === __privateGet(this, _D))
          r2 = __privateGet(this, _O);
        else
          try {
            __privateSet(this, _D, e2.select), r2 = e2.select(r2), r2 = (0, i.pl)(a2 == null ? void 0 : a2.data, r2, e2), __privateSet(this, _O, r2), __privateSet(this, _j, null);
          } catch (t3) {
            __privateSet(this, _j, t3);
          }
      else
        void 0 === r2 && __privateSet(this, _j, null);
      __privateGet(this, _j) && (v = __privateGet(this, _j), r2 = __privateGet(this, _O), y = Date.now(), b = "error", m = false);
      let w = "fetching" === g.fetchStatus, k = "pending" === b, C = "error" === b, S = k && w, E = void 0 !== r2;
      return { status: b, fetchStatus: g.fetchStatus, isPending: k, isSuccess: "success" === b, isError: C, isInitialLoading: S, isLoading: S, data: r2, dataUpdatedAt: g.dataUpdatedAt, error: v, errorUpdatedAt: y, failureCount: g.fetchFailureCount, failureReason: g.fetchFailureReason, errorUpdateCount: g.errorUpdateCount, isFetched: t2.isFetched(), isFetchedAfterMount: g.dataUpdateCount > c2.dataUpdateCount || g.errorUpdateCount > c2.errorUpdateCount, isFetching: w, isRefetching: w && !k, isLoadingError: C && !E, isPaused: "paused" === g.fetchStatus, isPlaceholderData: m, isRefetchError: C && E, isStale: p(t2, e2), refetch: this.refetch, isEnabled: false !== (0, i.GF)(e2.enabled, t2) };
    }
    updateResult() {
      let t2 = __privateGet(this, _L), e2 = this.createResult(__privateGet(this, _P), this.options);
      if (__privateSet(this, _T, __privateGet(this, _P).state), __privateSet(this, _A, this.options), void 0 !== __privateGet(this, _T).data && __privateSet(this, _I, __privateGet(this, _P)), (0, i.f8)(e2, t2))
        return;
      __privateSet(this, _L, e2);
      let r2 = (() => {
        if (!t2)
          return true;
        let { notifyOnChangeProps: e3 } = this.options, r3 = "function" == typeof e3 ? e3() : e3;
        if ("all" === r3 || !r3 && !__privateGet(this, _V).size)
          return true;
        let n2 = new Set(r3 != null ? r3 : __privateGet(this, _V));
        return this.options.throwOnError && n2.add("error"), Object.keys(__privateGet(this, _L)).some((e4) => __privateGet(this, _L)[e4] !== t2[e4] && n2.has(e4));
      })();
      l.jG.batch(() => {
        r2 && this.listeners.forEach((t3) => {
          t3(__privateGet(this, _L));
        }), __privateGet(this, _o).getQueryCache().notify({ query: __privateGet(this, _P), type: "observerResultsUpdated" });
      });
    }
    onQueryUpdate() {
      this.updateResult(), this.hasListeners() && __privateMethod(this, _H, H_fn).call(this);
    }
  }, _o = new WeakMap(), _P = new WeakMap(), _R = new WeakMap(), _L = new WeakMap(), _T = new WeakMap(), _A = new WeakMap(), _j = new WeakMap(), _D = new WeakMap(), _O = new WeakMap(), _I = new WeakMap(), __ = new WeakMap(), _F = new WeakMap(), _B = new WeakMap(), _V = new WeakMap(), _z = new WeakSet(), z_fn = function(t2) {
    __privateMethod(this, _W, W_fn).call(this);
    let e2 = __privateGet(this, _P).fetch(this.options, t2);
    return (t2 == null ? void 0 : t2.throwOnError) || (e2 = e2.catch(i.lQ)), e2;
  }, _q = new WeakSet(), q_fn = function(t2) {
    return !(0, o.S)() && false !== (0, i.GF)(this.options.enabled, __privateGet(this, _P)) && (0, i.gn)(t2);
  }, _K = new WeakSet(), K_fn = function() {
    __privateMethod(this, _N, N_fn).call(this);
    let t2 = (0, i.GF)(this.options.staleTime, __privateGet(this, _P));
    if (__privateGet(this, _L).isStale || !__privateMethod(this, _q, q_fn).call(this, t2))
      return;
    let e2 = (0, i.j3)(__privateGet(this, _L).dataUpdatedAt, t2) + 1;
    __privateSet(this, __, n.zs.setTimeout(() => {
      __privateGet(this, _L).isStale || this.updateResult();
    }, e2));
  }, _$ = new WeakSet(), $_fn = function() {
    var _a2;
    return (_a2 = (0, i.GF)(this.options.refetchInterval, __privateGet(this, _P))) != null ? _a2 : false;
  }, _G = new WeakSet(), G_fn = function(t2) {
    __privateMethod(this, _U, U_fn).call(this), __privateSet(this, _B, t2), 0 !== __privateGet(this, _B) && __privateMethod(this, _q, q_fn).call(this, __privateGet(this, _B)) && __privateSet(this, _F, n.zs.setInterval(() => {
      (this.options.refetchIntervalInBackground || s.m.isFocused()) && __privateMethod(this, _z, z_fn).call(this);
    }, __privateGet(this, _B)));
  }, _H = new WeakSet(), H_fn = function() {
    __privateMethod(this, _K, K_fn).call(this), __privateMethod(this, _G, G_fn).call(this, __privateMethod(this, _$, $_fn).call(this));
  }, _N = new WeakSet(), N_fn = function() {
    void 0 !== __privateGet(this, __) && (n.zs.clearTimeout(__privateGet(this, __)), __privateSet(this, __, void 0));
  }, _U = new WeakSet(), U_fn = function() {
    void 0 !== __privateGet(this, _F) && (n.zs.clearInterval(__privateGet(this, _F)), __privateSet(this, _F, void 0));
  }, _W = new WeakSet(), W_fn = function() {
    let t2 = __privateGet(this, _o).getQueryCache().build(__privateGet(this, _o), this.options);
    if (t2 === __privateGet(this, _P))
      return;
    let e2 = __privateGet(this, _P);
    __privateSet(this, _P, t2), __privateSet(this, _R, t2.state), this.hasListeners() && (e2 == null ? void 0 : e2.removeObserver(this), t2.addObserver(this));
  }, _a);
  function d(t2, e2) {
    return false !== (0, i.GF)(e2.enabled, t2) && void 0 === t2.state.data && ("error" !== t2.state.status || false !== (0, i.GF)(e2.retryOnMount, t2)) || void 0 !== t2.state.data && h(t2, e2, e2.refetchOnMount);
  }
  function h(t2, e2, r2) {
    if (false !== (0, i.GF)(e2.enabled, t2) && "static" !== (0, i.GF)(e2.staleTime, t2)) {
      let n2 = (0, i.GF)(r2, t2);
      return "always" === n2 || false !== n2 && p(t2, e2);
    }
    return false;
  }
  function f(t2, e2, r2, n2) {
    return (t2 !== e2 || false === (0, i.GF)(n2.enabled, t2)) && (!r2.suspense || "error" !== t2.state.status) && p(t2, r2);
  }
  function p(t2, e2) {
    return false !== (0, i.GF)(e2.enabled, t2) && t2.isStaleByTime((0, i.GF)(e2.staleTime, t2));
  }
  r.d(e, { $: () => c });
}, o(t, e, r) {
  var _Q, _a;
  var n = r("d4"), i = r("r"), o = r("j"), a = (_a = class {
    constructor() {
      __privateAdd(this, _Q, void 0);
    }
    destroy() {
      this.clearGcTimeout();
    }
    scheduleGc() {
      this.clearGcTimeout(), (0, i.gn)(this.gcTime) && __privateSet(this, _Q, n.zs.setTimeout(() => {
        this.optionalRemove();
      }, this.gcTime));
    }
    updateGcTime(t2) {
      this.gcTime = Math.max(this.gcTime || 0, t2 != null ? t2 : (0, o.S)() ? 1 / 0 : 3e5);
    }
    clearGcTimeout() {
      void 0 !== __privateGet(this, _Q) && (n.zs.clearTimeout(__privateGet(this, _Q)), __privateSet(this, _Q, void 0));
    }
  }, _Q = new WeakMap(), _a);
  r.d(e, { k: () => a });
}, v(t, e, r) {
  var n = r("r"), i = r("j"), o = r("h"), a = r("G");
  function s(t2) {
    return Math.min(1e3 * 2 ** t2, 3e4);
  }
  function l(t2) {
    return (t2 != null ? t2 : "online") !== "online" || a.t.isOnline();
  }
  var u = class extends Error {
    constructor(t2) {
      super("CancelledError"), this.revert = t2 == null ? void 0 : t2.revert, this.silent = t2 == null ? void 0 : t2.silent;
    }
  };
  function c(t2) {
    let e2, r2, c2, d = false, h = 0, f = "pending", p = new Promise((t3, e3) => {
      r2 = t3, c2 = e3;
    });
    p.catch(n.lQ);
    let g = () => o.m.isFocused() && ("always" === t2.networkMode || a.t.isOnline()) && t2.canRun(), m = () => l(t2.networkMode) && t2.canRun(), v = (t3) => {
      "pending" === f && (e2 == null ? void 0 : e2(), f = "resolved", r2(t3));
    }, y = (t3) => {
      "pending" === f && (e2 == null ? void 0 : e2(), f = "rejected", c2(t3));
    }, b = (r3) => new Promise((n2) => {
      var _a;
      e2 = (t3) => {
        ("pending" !== f || r3()) && n2(t3);
      }, (_a = t2.onPause) == null ? void 0 : _a.call(t2);
    }).then(() => {
      var _a;
      e2 = void 0, "pending" === f && ((_a = t2.onContinue) == null ? void 0 : _a.call(t2));
    }), x = () => {
      let e3;
      if ("pending" !== f)
        return;
      let r3 = 0 === h ? t2.initialPromise : void 0;
      try {
        e3 = r3 != null ? r3 : t2.fn();
      } catch (t3) {
        e3 = Promise.reject(t3);
      }
      Promise.resolve(e3).then(v).catch((e4) => {
        var _a, _b, _c;
        if ("pending" !== f)
          return;
        let r4 = (_a = t2.retry) != null ? _a : 3 * !(0, i.S)(), o2 = (_b = t2.retryDelay) != null ? _b : s, a2 = "function" == typeof o2 ? o2(h, e4) : o2, l2 = true === r4 || "number" == typeof r4 && h < r4 || "function" == typeof r4 && r4(h, e4);
        d || !l2 ? y(e4) : (h++, (_c = t2.onFail) == null ? void 0 : _c.call(t2, h, e4), (0, n.yy)(a2).then(() => g() ? void 0 : b(g)).then(() => {
          d ? y(e4) : x();
        }));
      });
    };
    return { promise: p, status: () => f, cancel: (e3) => {
      var _a;
      if ("pending" === f) {
        let r3 = new u(e3);
        y(r3), (_a = t2.onCancel) == null ? void 0 : _a.call(t2, r3);
      }
    }, continue: () => (e2 == null ? void 0 : e2(), p), cancelRetry: () => {
      d = true;
    }, continueRetry: () => {
      d = false;
    }, canStart: m, start: () => (m() ? x() : b(m).then(x), p) };
  }
  r.d(e, { II: () => c, cc: () => u, v_: () => l });
}, Zc(t, e, r) {
  var n = class {
    constructor() {
      this.listeners = /* @__PURE__ */ new Set(), this.subscribe = this.subscribe.bind(this);
    }
    subscribe(t2) {
      return this.listeners.add(t2), this.onSubscribe(), () => {
        this.listeners.delete(t2), this.onUnsubscribe();
      };
    }
    hasListeners() {
      return this.listeners.size > 0;
    }
    onSubscribe() {
    }
    onUnsubscribe() {
    }
  };
  r.d(e, { Q: () => n });
}, d4(t, e, r) {
  var _Z, _X, _a;
  let n = { setTimeout: (t2, e2) => setTimeout(t2, e2), clearTimeout: (t2) => clearTimeout(t2), setInterval: (t2, e2) => setInterval(t2, e2), clearInterval: (t2) => clearInterval(t2) }, i = new (_a = class {
    constructor() {
      __privateAdd(this, _Z, n);
      __privateAdd(this, _X, false);
    }
    setTimeoutProvider(t2) {
      __privateSet(this, _Z, t2);
    }
    setTimeout(t2, e2) {
      return __privateGet(this, _Z).setTimeout(t2, e2);
    }
    clearTimeout(t2) {
      __privateGet(this, _Z).clearTimeout(t2);
    }
    setInterval(t2, e2) {
      return __privateGet(this, _Z).setInterval(t2, e2);
    }
    clearInterval(t2) {
      __privateGet(this, _Z).clearInterval(t2);
    }
  }, _Z = new WeakMap(), _X = new WeakMap(), _a)();
  function o(t2) {
    setTimeout(t2, 0);
  }
  r.d(e, { Zq: () => o }, { zs: i });
}, r(t, e, r) {
  var n = r("d4");
  let i = "u" < typeof window || "Deno" in globalThis;
  function o() {
  }
  function a(t2, e2) {
    return "function" == typeof t2 ? t2(e2) : t2;
  }
  function s(t2) {
    return "number" == typeof t2 && t2 >= 0 && 1 / 0 !== t2;
  }
  function l(t2, e2) {
    return Math.max(t2 + (e2 || 0) - Date.now(), 0);
  }
  function u(t2, e2) {
    return "function" == typeof t2 ? t2(e2) : t2;
  }
  function c(t2, e2) {
    let { type: r2 = "all", exact: n2, fetchStatus: i2, predicate: o2, queryKey: a2, stale: s2 } = t2;
    if (a2) {
      if (n2) {
        if (e2.queryHash !== h(a2, e2.options))
          return false;
      } else if (!p(e2.queryKey, a2))
        return false;
    }
    if ("all" !== r2) {
      let t3 = e2.isActive();
      if ("active" === r2 && !t3 || "inactive" === r2 && t3)
        return false;
    }
    return ("boolean" != typeof s2 || e2.isStale() === s2) && (!i2 || i2 === e2.state.fetchStatus) && (!o2 || !!o2(e2));
  }
  function d(t2, e2) {
    let { exact: r2, status: n2, predicate: i2, mutationKey: o2 } = t2;
    if (o2) {
      if (!e2.options.mutationKey)
        return false;
      if (r2) {
        if (f(e2.options.mutationKey) !== f(o2))
          return false;
      } else if (!p(e2.options.mutationKey, o2))
        return false;
    }
    return (!n2 || e2.state.status === n2) && (!i2 || !!i2(e2));
  }
  function h(t2, e2) {
    return ((e2 == null ? void 0 : e2.queryKeyHashFn) || f)(t2);
  }
  function f(t2) {
    return JSON.stringify(t2, (t3, e2) => b(e2) ? Object.keys(e2).sort().reduce((t4, r2) => (t4[r2] = e2[r2], t4), {}) : e2);
  }
  function p(t2, e2) {
    if (t2 === e2)
      return true;
    if (typeof t2 != typeof e2)
      return false;
    if (t2 && e2 && "object" == typeof t2 && "object" == typeof e2) {
      if (Array.isArray(t2) && Array.isArray(e2)) {
        if (e2.length > t2.length)
          return false;
        for (let r2 = 0; r2 < e2.length; r2++)
          if (!p(t2[r2], e2[r2]))
            return false;
        return true;
      }
      for (let r2 of Object.keys(e2))
        if (!p(t2[r2], e2[r2]))
          return false;
      return true;
    }
    return false;
  }
  let g = Object.prototype.hasOwnProperty;
  function m(t2, e2) {
    let r2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
    if (t2 === e2)
      return t2;
    if (r2 > 500)
      return e2;
    let n2 = y(t2) && y(e2);
    if (!n2 && !(b(t2) && b(e2)))
      return e2;
    let i2 = (n2 ? t2 : Object.keys(t2)).length, o2 = n2 ? e2 : Object.keys(e2), a2 = o2.length, s2 = n2 ? Array(a2) : {}, l2 = 0;
    for (let u2 = 0; u2 < a2; u2++) {
      let a3 = n2 ? u2 : o2[u2], c2 = t2[a3], d2 = e2[a3];
      if (c2 === d2) {
        s2[a3] = c2, (n2 ? u2 < i2 : g.call(t2, a3)) && l2++;
        continue;
      }
      if (null === c2 || null === d2 || "object" != typeof c2 || "object" != typeof d2) {
        s2[a3] = d2;
        continue;
      }
      let h2 = m(c2, d2, r2 + 1);
      s2[a3] = h2, h2 === c2 && l2++;
    }
    return i2 === a2 && l2 === i2 ? t2 : s2;
  }
  function v(t2, e2) {
    if (!e2 || Object.keys(t2).length !== Object.keys(e2).length)
      return false;
    for (let r2 in t2)
      if (t2[r2] !== e2[r2])
        return false;
    return true;
  }
  function y(t2) {
    return Array.isArray(t2) && t2.length === Object.keys(t2).length;
  }
  function b(t2) {
    if (!x(t2))
      return false;
    let e2 = Object.getPrototypeOf(t2), r2 = e2 == null ? void 0 : e2.constructor;
    if (void 0 === r2)
      return true;
    if ("function" != typeof r2)
      return false;
    let n2 = r2.prototype;
    return !!x(n2) && !!n2.hasOwnProperty("isPrototypeOf") && e2 === Object.prototype;
  }
  function x(t2) {
    return "[object Object]" === Object.prototype.toString.call(t2);
  }
  function w(t2) {
    return new Promise((e2) => {
      n.zs.setTimeout(e2, t2);
    });
  }
  function k(t2, e2, r2) {
    return "function" == typeof r2.structuralSharing ? r2.structuralSharing(t2, e2) : false !== r2.structuralSharing ? m(t2, e2) : e2;
  }
  function C(t2) {
    return t2;
  }
  function S(t2, e2) {
    let r2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, n2 = [...t2, e2];
    return r2 && n2.length > r2 ? n2.slice(1) : n2;
  }
  function E(t2, e2) {
    let r2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, n2 = [e2, ...t2];
    return r2 && n2.length > r2 ? n2.slice(0, -1) : n2;
  }
  let M = Symbol();
  function P(t2, e2) {
    return !t2.queryFn && (e2 == null ? void 0 : e2.initialPromise) ? () => e2.initialPromise : t2.queryFn && t2.queryFn !== M ? t2.queryFn : () => Promise.reject(Error(`Missing queryFn: '${t2.queryHash}'`));
  }
  function R(t2, e2) {
    return "function" == typeof t2 ? t2(...e2) : !!t2;
  }
  function L(t2, e2, r2) {
    let n2, i2 = false;
    return Object.defineProperty(t2, "signal", { enumerable: true, get: () => (n2 != null ? n2 : n2 = e2(), i2 || (i2 = true, n2.aborted ? r2() : n2.addEventListener("abort", r2, { once: true })), n2) }), t2;
  }
  r.d(e, { BH: () => m, Cp: () => p, EN: () => f, F$: () => h, GF: () => u, GU: () => R, MK: () => c, ZM: () => P, ZZ: () => E, Zw: () => a, f8: () => v, gn: () => s, j3: () => l, lQ: () => o, nJ: () => d, ox: () => L, pl: () => k, rX: () => C, y9: () => S, yy: () => w }, { S$: i, hT: M });
}, Ws(t, e, r) {
  var n = r("D");
  let i = n.createContext(false);
  i.Provider, r.d(e, {}, { w: () => n.useContext(i) });
}, M(t, e, r) {
  var n = r("D"), i = r("J");
  let o = n.createContext(void 0);
  r.d(e, {}, { Ht: (t2) => {
    let { client: e2, children: r2 } = t2;
    return n.useEffect(() => (e2.mount(), () => {
      e2.unmount();
    }), [e2]), (0, i.jsx)(o.Provider, { value: e2, children: r2 });
  }, jE: (t2) => {
    let e2 = n.useContext(o);
    if (t2)
      return t2;
    if (!e2)
      throw Error("No QueryClient set, use QueryClientProvider to set one");
    return e2;
  } });
}, Tn(t, e, r) {
  let n;
  var i = r("D");
  r("J");
  let o = i.createContext((n = false, { clearReset: () => {
    n = false;
  }, reset: () => {
    n = true;
  }, isReset: () => n }));
  r.d(e, {}, { h: () => i.useContext(o) });
}, Vf(t, e, r) {
  var n = r("D"), i = r("r");
  r.d(e, {}, { $1: (t2) => {
    let { result: e2, errorResetBoundary: r2, throwOnError: n2, query: o, suspense: a } = t2;
    return e2.isError && !r2.isReset() && !e2.isFetching && o && (a && void 0 === e2.data || (0, i.GU)(n2, [e2.error, o]));
  }, LJ: (t2, e2, r2) => {
    let n2 = (r2 == null ? void 0 : r2.state.status) === "error" && "function" == typeof t2.throwOnError ? (0, i.GU)(t2.throwOnError, [r2.state.error, r2]) : t2.throwOnError;
    (t2.suspense || n2) && !e2.isReset() && (t2.retryOnMount = false);
  }, wZ: (t2) => {
    n.useEffect(() => {
      t2.clearReset();
    }, [t2]);
  } });
}, jPG(t, e, r) {
  function n(t2) {
    return t2;
  }
  r.d(e, { j: () => n });
}, p(t, e, r) {
  r.d(e, {}, { EU: (t2, e2) => (t2 == null ? void 0 : t2.suspense) && e2.isPending, iL: (t2, e2, r2) => e2.fetchOptimistic(t2).catch(() => {
    r2.clearReset();
  }), jv: (t2) => {
    if (t2.suspense) {
      let e2 = (t3) => "static" === t3 ? t3 : Math.max(t3 != null ? t3 : 1e3, 1e3), r2 = t2.staleTime;
      t2.staleTime = "function" == typeof r2 ? function() {
        for (var t3 = arguments.length, n = Array(t3), i = 0; i < t3; i++)
          n[i] = arguments[i];
        return e2(r2(...n));
      } : e2(r2), "number" == typeof t2.gcTime && (t2.gcTime = Math.max(t2.gcTime, 1e3));
    }
  } });
}, DY(t, e, r) {
  var n = r("M"), i = r("Ws"), o = r("Tn"), a = r("Vf"), s = r("p"), l = r("D"), u = r("T"), c = r("r");
  function d(t2, e2, r2) {
    let d2 = (0, i.w)(), h = (0, o.h)(), f = (0, n.jE)(r2), p = f.defaultQueryOptions(t2), g = f.getQueryCache().get(p.queryHash), m = false !== t2.subscribed;
    p._optimisticResults = d2 ? "isRestoring" : m ? "optimistic" : void 0, (0, s.jv)(p), (0, a.LJ)(p, h, g), (0, a.wZ)(h);
    let [v] = l.useState(() => new e2(f, p)), y = v.getOptimisticResult(p), b = !d2 && m;
    if (l.useSyncExternalStore(l.useCallback((t3) => {
      let e3 = b ? v.subscribe(u.jG.batchCalls(t3)) : c.lQ;
      return v.updateResult(), e3;
    }, [v, b]), () => v.getCurrentResult(), () => v.getCurrentResult()), l.useEffect(() => {
      v.setOptions(p);
    }, [p, v]), (0, s.EU)(p, y))
      throw (0, s.iL)(p, v, h);
    if ((0, a.$1)({ result: y, errorResetBoundary: h, throwOnError: p.throwOnError, query: g, suspense: p.suspense }))
      throw y.error;
    return p.notifyOnChangeProps ? y : v.trackResult(y);
  }
  r.d(e, { t: () => d });
}, iu(t, e, r) {
  r.d(e, { q: () => s });
  var n = r("DY"), i = r("O"), o = r("Qg"), a = class extends o.$ {
    constructor(t2, e2) {
      super(t2, e2);
    }
    bindMethods() {
      super.bindMethods(), this.fetchNextPage = this.fetchNextPage.bind(this), this.fetchPreviousPage = this.fetchPreviousPage.bind(this);
    }
    setOptions(t2) {
      t2._type = "infinite", super.setOptions(t2);
    }
    getOptimisticResult(t2) {
      return t2._type = "infinite", super.getOptimisticResult(t2);
    }
    fetchNextPage(t2) {
      return this.fetch({ ...t2, meta: { fetchMore: { direction: "forward" } } });
    }
    fetchPreviousPage(t2) {
      return this.fetch({ ...t2, meta: { fetchMore: { direction: "backward" } } });
    }
    createResult(t2, e2) {
      var _a, _b;
      let { state: r2 } = t2, n2 = super.createResult(t2, e2), { isFetching: o2, isRefetching: a2, isError: s2, isRefetchError: l } = n2, u = (_b = (_a = r2.fetchMeta) == null ? void 0 : _a.fetchMore) == null ? void 0 : _b.direction, c = s2 && "forward" === u, d = o2 && "forward" === u, h = s2 && "backward" === u, f = o2 && "backward" === u;
      return { ...n2, fetchNextPage: this.fetchNextPage, fetchPreviousPage: this.fetchPreviousPage, hasNextPage: (0, i.rB)(e2, r2.data), hasPreviousPage: (0, i.RQ)(e2, r2.data), isFetchNextPageError: c, isFetchingNextPage: d, isFetchPreviousPageError: h, isFetchingPreviousPage: f, isRefetchError: l && !c && !h, isRefetching: a2 && !d && !f };
    }
  };
  function s(t2, e2) {
    return (0, n.t)(t2, a, e2);
  }
}, rB(t, e, r) {
  var _o, _L, _Y, _J, _tt, tt_fn, _te, te_fn, _a;
  r.d(e, { n: () => c });
  var n = r("M"), i = r("D"), o = r("r"), a = r("Zc"), s = r("T"), l = r("x"), u = (_a = class extends a.Q {
    constructor(t2, e2) {
      super();
      __privateAdd(this, _tt);
      __privateAdd(this, _te);
      __privateAdd(this, _o, void 0);
      __privateAdd(this, _L, void 0);
      __privateAdd(this, _Y, void 0);
      __privateAdd(this, _J, void 0);
      __privateSet(this, _o, t2), this.setOptions(e2), this.bindMethods(), __privateMethod(this, _tt, tt_fn).call(this);
    }
    bindMethods() {
      this.mutate = this.mutate.bind(this), this.reset = this.reset.bind(this);
    }
    setOptions(t2) {
      var _a2;
      let e2 = this.options;
      this.options = __privateGet(this, _o).defaultMutationOptions(t2), (0, o.f8)(this.options, e2) || __privateGet(this, _o).getMutationCache().notify({ type: "observerOptionsUpdated", mutation: __privateGet(this, _Y), observer: this }), (e2 == null ? void 0 : e2.mutationKey) && this.options.mutationKey && (0, o.EN)(e2.mutationKey) !== (0, o.EN)(this.options.mutationKey) ? this.reset() : ((_a2 = __privateGet(this, _Y)) == null ? void 0 : _a2.state.status) === "pending" && __privateGet(this, _Y).setOptions(this.options);
    }
    onSubscribe() {
      1 === this.listeners.size && __privateGet(this, _Y) && (__privateGet(this, _Y).addObserver(this), __privateMethod(this, _tt, tt_fn).call(this));
    }
    onUnsubscribe() {
      var _a2;
      this.hasListeners() || ((_a2 = __privateGet(this, _Y)) == null ? void 0 : _a2.removeObserver(this));
    }
    onMutationUpdate(t2) {
      __privateMethod(this, _tt, tt_fn).call(this), __privateMethod(this, _te, te_fn).call(this, t2);
    }
    getCurrentResult() {
      return __privateGet(this, _L);
    }
    reset() {
      var _a2;
      (_a2 = __privateGet(this, _Y)) == null ? void 0 : _a2.removeObserver(this), __privateSet(this, _Y, void 0), __privateMethod(this, _tt, tt_fn).call(this), __privateMethod(this, _te, te_fn).call(this);
    }
    mutate(t2, e2) {
      var _a2;
      return __privateSet(this, _J, e2), (_a2 = __privateGet(this, _Y)) == null ? void 0 : _a2.removeObserver(this), __privateSet(this, _Y, __privateGet(this, _o).getMutationCache().build(__privateGet(this, _o), this.options)), __privateGet(this, _Y).addObserver(this), __privateGet(this, _Y).execute(t2);
    }
  }, _o = new WeakMap(), _L = new WeakMap(), _Y = new WeakMap(), _J = new WeakMap(), _tt = new WeakSet(), tt_fn = function() {
    var _a2, _b;
    let t2 = (_b = (_a2 = __privateGet(this, _Y)) == null ? void 0 : _a2.state) != null ? _b : (0, l.$)();
    __privateSet(this, _L, { ...t2, isPending: "pending" === t2.status, isSuccess: "success" === t2.status, isError: "error" === t2.status, isIdle: "idle" === t2.status, mutate: this.mutate, reset: this.reset });
  }, _te = new WeakSet(), te_fn = function(t2) {
    s.jG.batch(() => {
      var _a2, _b, _c, _d;
      let e2 = __privateGet(this, _J);
      if (e2 && this.hasListeners()) {
        let r2 = __privateGet(this, _L).variables, n2 = __privateGet(this, _L).context, i2 = { client: __privateGet(this, _o), meta: this.options.meta, mutationKey: this.options.mutationKey };
        if ((t2 == null ? void 0 : t2.type) === "success") {
          try {
            (_a2 = e2.onSuccess) == null ? void 0 : _a2.call(e2, t2.data, r2, n2, i2);
          } catch (t3) {
            Promise.reject(t3);
          }
          try {
            (_b = e2.onSettled) == null ? void 0 : _b.call(e2, t2.data, null, r2, n2, i2);
          } catch (t3) {
            Promise.reject(t3);
          }
        } else if ((t2 == null ? void 0 : t2.type) === "error") {
          try {
            (_c = e2.onError) == null ? void 0 : _c.call(e2, t2.error, r2, n2, i2);
          } catch (t3) {
            Promise.reject(t3);
          }
          try {
            (_d = e2.onSettled) == null ? void 0 : _d.call(e2, void 0, t2.error, r2, n2, i2);
          } catch (t3) {
            Promise.reject(t3);
          }
        }
      }
      this.listeners.forEach((t3) => {
        t3(__privateGet(this, _L));
      });
    });
  }, _a);
  function c(t2, e2) {
    let r2 = (0, n.jE)(e2), [a2] = i.useState(() => new u(r2, t2));
    i.useEffect(() => {
      a2.setOptions(t2);
    }, [a2, t2]);
    let l2 = i.useSyncExternalStore(i.useCallback((t3) => a2.subscribe(s.jG.batchCalls(t3)), [a2]), () => a2.getCurrentResult(), () => a2.getCurrentResult()), c2 = i.useCallback(function() {
      for (var t3 = arguments.length, e3 = Array(t3), r3 = 0; r3 < t3; r3++)
        e3[r3] = arguments[r3];
      a2.mutate(e3[0], e3[1]).catch(o.lQ);
    }, [a2]);
    if (l2.error && (0, o.GU)(a2.options.throwOnError, [l2.error]))
      throw l2.error;
    return { ...l2, mutate: c2, mutateAsync: l2.mutate };
  }
}, gK(t, e, r) {
  var _o, _tr, _x, _tn, _a, _ti, _to, _ta, _ts, _tl, _th, th_fn, _td, td_fn, _tf, tf_fn, _tc, tc_fn, _tu, tu_fn, _te, te_fn, _a2;
  r.d(e, { E: () => g });
  var n = r("M"), i = r("Ws"), o = r("Tn"), a = r("Vf"), s = r("p"), l = r("D"), u = r("r"), c = r("Zc"), d = r("T"), h = r("Qg");
  function f(t2, e2) {
    let r2 = new Set(e2);
    return t2.filter((t3) => !r2.has(t3));
  }
  var p = (_a2 = class extends c.Q {
    constructor(t2, e2, r2) {
      super();
      __privateAdd(this, _th);
      __privateAdd(this, _td);
      __privateAdd(this, _tf);
      __privateAdd(this, _tc);
      __privateAdd(this, _tu);
      __privateAdd(this, _te);
      __privateAdd(this, _o, void 0);
      __privateAdd(this, _tr, void 0);
      __privateAdd(this, _x, void 0);
      __privateAdd(this, _tn, void 0);
      __privateAdd(this, _a, void 0);
      __privateAdd(this, _ti, void 0);
      __privateAdd(this, _to, void 0);
      __privateAdd(this, _ta, void 0);
      __privateAdd(this, _ts, void 0);
      __privateAdd(this, _tl, []);
      __privateSet(this, _o, t2), __privateSet(this, _tn, r2), __privateSet(this, _x, []), __privateSet(this, _a, []), __privateSet(this, _tr, []), this.setQueries(e2);
    }
    onSubscribe() {
      1 === this.listeners.size && __privateGet(this, _a).forEach((t2) => {
        t2.subscribe((e2) => {
          __privateMethod(this, _tu, tu_fn).call(this, t2, e2);
        });
      });
    }
    onUnsubscribe() {
      this.listeners.size || this.destroy();
    }
    destroy() {
      this.listeners = /* @__PURE__ */ new Set(), __privateGet(this, _a).forEach((t2) => {
        t2.destroy();
      });
    }
    setQueries(t2, e2) {
      __privateSet(this, _x, t2), __privateSet(this, _tn, e2), d.jG.batch(() => {
        let t3 = __privateGet(this, _a), e3 = __privateMethod(this, _tc, tc_fn).call(this, __privateGet(this, _x));
        e3.forEach((t4) => t4.observer.setOptions(t4.defaultedQueryOptions));
        let r2 = e3.map((t4) => t4.observer), n2 = r2.map((t4) => t4.getCurrentResult()), i2 = t3.length !== r2.length, o2 = r2.some((e4, r3) => e4 !== t3[r3]), a2 = i2 || o2, s2 = !!a2 || n2.some((t4, e4) => {
          let r3 = __privateGet(this, _tr)[e4];
          return !r3 || !(0, u.f8)(t4, r3);
        });
        (a2 || s2) && (a2 && (__privateSet(this, _tl, e3), __privateSet(this, _a, r2)), __privateSet(this, _tr, n2), this.hasListeners() && (a2 && (f(t3, r2).forEach((t4) => {
          t4.destroy();
        }), f(r2, t3).forEach((t4) => {
          t4.subscribe((e4) => {
            __privateMethod(this, _tu, tu_fn).call(this, t4, e4);
          });
        })), __privateMethod(this, _te, te_fn).call(this)));
      });
    }
    getCurrentResult() {
      return __privateGet(this, _tr);
    }
    getQueries() {
      return __privateGet(this, _a).map((t2) => t2.getCurrentQuery());
    }
    getObservers() {
      return __privateGet(this, _a);
    }
    getOptimisticResult(t2, e2) {
      let r2 = __privateMethod(this, _tc, tc_fn).call(this, t2), n2 = r2.map((t3) => t3.observer.getOptimisticResult(t3.defaultedQueryOptions)), i2 = r2.map((t3) => t3.defaultedQueryOptions.queryHash);
      return [n2, (t3) => __privateMethod(this, _td, td_fn).call(this, t3 != null ? t3 : n2, e2, i2), () => __privateMethod(this, _th, th_fn).call(this, n2, r2)];
    }
  }, _o = new WeakMap(), _tr = new WeakMap(), _x = new WeakMap(), _tn = new WeakMap(), _a = new WeakMap(), _ti = new WeakMap(), _to = new WeakMap(), _ta = new WeakMap(), _ts = new WeakMap(), _tl = new WeakMap(), _th = new WeakSet(), th_fn = function(t2, e2) {
    let r2 = /* @__PURE__ */ new Set();
    return e2.map((n2, i2) => {
      let o2 = t2[i2];
      return n2.defaultedQueryOptions.notifyOnChangeProps ? o2 : n2.observer.trackResult(o2, (t3) => {
        r2.has(t3) || (r2.add(t3), e2.forEach((e3) => {
          e3.observer.trackProp(t3);
        }));
      });
    });
  }, _td = new WeakSet(), td_fn = function(t2, e2, r2) {
    if (e2) {
      let n2 = __privateGet(this, _ts), i2 = void 0 !== r2 && void 0 !== n2 && (n2.length !== r2.length || r2.some((t3, e3) => t3 !== n2[e3]));
      return (__privateGet(this, _tr) !== __privateGet(this, _ta) || i2 || e2 !== __privateGet(this, _to)) && (__privateSet(this, _to, e2), __privateSet(this, _ta, __privateGet(this, _tr)), void 0 !== r2 && __privateSet(this, _ts, r2), __privateSet(this, _ti, (0, u.BH)(__privateGet(this, _ti), e2(t2)))), __privateGet(this, _ti);
    }
    return t2;
  }, _tf = new WeakSet(), tf_fn = function() {
    var _a3;
    return !((_a3 = __privateGet(this, _tn)) == null ? void 0 : _a3.combine) || __privateGet(this, _a).some((t2, e2) => {
      var _a4;
      return t2.options.suspense && ((_a4 = __privateGet(this, _tr)[e2]) == null ? void 0 : _a4.data) === void 0;
    });
  }, _tc = new WeakSet(), tc_fn = function(t2) {
    let e2 = /* @__PURE__ */ new Map();
    __privateGet(this, _a).forEach((t3) => {
      let r3 = t3.options.queryHash;
      if (!r3)
        return;
      let n2 = e2.get(r3);
      n2 ? n2.push(t3) : e2.set(r3, [t3]);
    });
    let r2 = [];
    return t2.forEach((t3) => {
      var _a3, _b;
      let n2 = __privateGet(this, _o).defaultQueryOptions(t3), i2 = (_b = (_a3 = e2.get(n2.queryHash)) == null ? void 0 : _a3.shift()) != null ? _b : new h.$(__privateGet(this, _o), n2);
      r2.push({ defaultedQueryOptions: n2, observer: i2 });
    }), r2;
  }, _tu = new WeakSet(), tu_fn = function(t2, e2) {
    let r2 = __privateGet(this, _a).indexOf(t2);
    -1 !== r2 && (__privateSet(this, _tr, __privateGet(this, _tr).slice()), __privateGet(this, _tr)[r2] = e2, __privateMethod(this, _te, te_fn).call(this));
  }, _te = new WeakSet(), te_fn = function() {
    var _a3;
    if (this.hasListeners()) {
      let t2 = __privateMethod(this, _tf, tf_fn).call(this), e2 = __privateGet(this, _ti), r2 = t2 ? e2 : __privateMethod(this, _td, td_fn).call(this, __privateMethod(this, _th, th_fn).call(this, __privateGet(this, _tr), __privateGet(this, _tl)), (_a3 = __privateGet(this, _tn)) == null ? void 0 : _a3.combine);
      (t2 || e2 !== r2) && d.jG.batch(() => {
        this.listeners.forEach((t3) => {
          t3(__privateGet(this, _tr));
        });
      });
    }
  }, _a2);
  function g(t2, e2) {
    let { queries: r2, ...c2 } = t2, f2 = (0, n.jE)(e2), g2 = (0, i.w)(), m = (0, o.h)(), v = false !== c2.subscribed, y = l.useMemo(() => r2.map((t3) => {
      let e3 = f2.defaultQueryOptions(t3);
      return e3._optimisticResults = g2 ? "isRestoring" : v ? "optimistic" : void 0, e3;
    }), [r2, f2, g2, v]);
    y.forEach((t3) => {
      (0, s.jv)(t3);
      let e3 = f2.getQueryCache().get(t3.queryHash);
      (0, a.LJ)(t3, m, e3);
    }), (0, a.wZ)(m);
    let [b] = l.useState(() => new p(f2, y, c2)), [x, w, k] = b.getOptimisticResult(y, c2.combine), C = !g2 && v;
    l.useSyncExternalStore(l.useCallback((t3) => C ? b.subscribe(d.jG.batchCalls(t3)) : u.lQ, [b, C]), () => b.getCurrentResult(), () => b.getCurrentResult()), l.useEffect(() => {
      b.setQueries(y, c2);
    }, [y, c2, b]);
    let S = x.some((t3, e3) => (0, s.EU)(y[e3], t3)) ? x.flatMap((t3, e3) => {
      let r3 = y[e3];
      if (r3 && (0, s.EU)(r3, t3)) {
        let t4 = new h.$(f2, r3);
        return (0, s.iL)(r3, t4, m);
      }
      return [];
    }) : [];
    if (S.length > 0)
      throw Promise.all(S);
    let E = x.find((t3, e3) => {
      let r3 = y[e3];
      return r3 && (0, a.$1)({ result: t3, errorResetBoundary: m, throwOnError: r3.throwOnError, query: f2.getQueryCache().get(r3.queryHash), suspense: r3.suspense });
    });
    if (E)
      throw E.error;
    return w(k());
  }
}, HZm(t, e, r) {
  var n = r("DY"), i = r("Qg");
  function o(t2, e2) {
    return (0, n.t)(t2, i.$, e2);
  }
  r.d(e, { I: () => o });
}, rv(t, e, r) {
  var n = r("D"), i = r("J"), o = class extends n.Component {
    constructor(...t2) {
      super(...t2), this.state = { error: 0 }, this.reset = () => {
        this.setState({ error: 0 });
      };
    }
    static getDerivedStateFromProps(t2, e2) {
      let r2 = t2.getResetKey();
      return e2.error && e2.resetKey !== r2 ? { resetKey: r2, error: 0 } : { resetKey: r2 };
    }
    static getDerivedStateFromError(t2) {
      return { error: [t2] };
    }
    componentDidCatch(t2, e2) {
      var _a, _b;
      (_b = (_a = this.props).onCatch) == null ? void 0 : _b.call(_a, t2, e2);
    }
    render() {
      var _a;
      let t2 = this.state.error;
      return t2 ? n.createElement((_a = this.props.errorComponent) != null ? _a : a, { error: t2[0], reset: this.reset }) : this.props.children;
    }
  };
  function a(t2) {
    let { error: e2 } = t2, [r2, o2] = n.useState(false);
    return (0, i.jsxs)("div", { style: { padding: ".5rem", maxWidth: "100%" }, children: [(0, i.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: ".5rem" }, children: [(0, i.jsx)("strong", { style: { fontSize: "1rem" }, children: "Something went wrong!" }), (0, i.jsx)("button", { style: { appearance: "none", fontSize: ".6em", border: "1px solid currentColor", padding: ".1rem .2rem", fontWeight: "bold", borderRadius: ".25rem" }, onClick: () => o2((t3) => !t3), children: r2 ? "Hide Error" : "Show Error" })] }), (0, i.jsx)("div", { style: { height: ".25rem" } }), r2 ? (0, i.jsx)("div", { children: (0, i.jsx)("pre", { style: { fontSize: ".7em", border: "1px solid red", borderRadius: ".25rem", padding: ".3rem", color: "red", overflow: "auto" }, children: (e2 == null ? void 0 : e2.message) ? (0, i.jsx)("code", { children: e2.message }) : null }) }) : null] });
  }
  r.d(e, { A: () => a, g: () => o });
}, Z0(t, e, r) {
  r.d(e, { YG: () => w, sv: () => C, O_: () => y });
  var n = r("rv"), i = r("D"), o = r("J"), a = () => true, s = () => false;
  function l(t2) {
    let { children: e2, fallback: r2 = null } = t2;
    return (0, o.jsx)(i.Fragment, { children: !function() {
      let t3 = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0];
      return i.useSyncExternalStore(u, a, t3 ? s : a);
    }() ? r2 : e2 });
  }
  function u() {
    return () => {
    };
  }
  var c = r("tS"), d = r("sQ"), h = r("Um"), f = r("gy");
  function p(t2) {
    let e2 = (0, d.r)(), r2 = `not-found-${(0, f.d)(e2.stores.location, (t3) => t3.pathname)}-${(0, f.d)(e2.stores.status)}`;
    return (0, o.jsx)(n.g, { getResetKey: () => r2, onCatch: (e3, r3) => {
      var _a;
      if ((0, h.c)(e3))
        (_a = t2.onCatch) == null ? void 0 : _a.call(t2, e3, r3);
      else
        throw e3;
    }, errorComponent: (e3) => {
      var _a;
      let { error: r3 } = e3;
      if ((0, h.c)(r3))
        return (_a = t2.fallback) == null ? void 0 : _a.call(t2, r3);
      throw r3;
    }, children: t2.children });
  }
  function g() {
    return (0, o.jsx)("p", { children: "Not Found" });
  }
  function m(t2, e2, r2) {
    return e2.options.notFoundComponent ? (0, o.jsx)(e2.options.notFoundComponent, { ...r2 }) : t2.options.defaultNotFoundComponent ? (0, o.jsx)(t2.options.defaultNotFoundComponent, { ...r2 }) : (0, o.jsx)(g, {});
  }
  var v = r("wO");
  function y(t2, e2) {
    var _a;
    let r2 = (_a = e2 == null ? void 0 : e2.options.pendingComponent) != null ? _a : t2.options.defaultPendingComponent;
    return r2 ? (0, o.jsx)(r2, {}) : null;
  }
  var b = (t2, e2) => t2[0] === e2[0] && t2[1] === e2[1], x = (t2, e2, r2) => !e2.isRoot || e2.options.shellComponent || e2.options.wrapInSuspense || false === r2 || "data-only" === r2 || !t2.ssr, w = i.memo(function(t2) {
    var _a, _b, _c, _d, _e, _f, _g;
    var e2, r2;
    let a2, s2, u2, g2, m2, v2, b2, w2, C2, { routeId: S } = t2, E = (0, d.r)(), M = E.stores.getMatchStore(S);
    return e2 = E, r2 = (0, f.d)(M), a2 = e2.routesById[r2.routeId], s2 = y(e2, a2), u2 = (_a = a2.options.errorComponent) != null ? _a : e2.options.defaultErrorComponent, g2 = (_b = a2.options.onCatch) != null ? _b : e2.options.defaultOnCatch, m2 = a2.isRoot ? (_d = a2.options.notFoundComponent) != null ? _d : (_c = e2.options.notFoundRoute) == null ? void 0 : _c.options.component : a2.options.notFoundComponent, v2 = false === r2.ssr || "data-only" === r2.ssr, b2 = x(e2, a2, r2.ssr) && ((_g = (_e = a2.options.wrapInSuspense) != null ? _e : s2) != null ? _g : ((_f = a2.options.errorComponent) == null ? void 0 : _f.preload) || v2), w2 = (0, o.jsx)(k, { match: r2 }), v2 && (w2 = (0, o.jsx)(l, { fallback: s2, children: w2 })), m2 && (w2 = (0, o.jsx)(p, { fallback: (t3) => {
      var _a2;
      if ((_a2 = t3.routeId) != null ? _a2 : t3.routeId = r2.routeId, t3.routeId !== r2.routeId)
        throw t3;
      return i.createElement(m2, t3);
    }, children: w2 })), u2 && (w2 = (0, o.jsx)(n.g, { getResetKey: () => r2, errorComponent: u2, onCatch: (t3, e3) => {
      var _a2;
      if ((0, h.c)(t3))
        throw (_a2 = t3.routeId) != null ? _a2 : t3.routeId = r2.routeId, t3;
      g2 == null ? void 0 : g2(t3, e3);
    }, children: w2 })), b2 && (w2 = (0, o.jsx)(i.Suspense, { fallback: s2, children: w2 })), (C2 = a2.isRoot && a2.options.shellComponent) ? (0, o.jsx)(c.$L.Provider, { value: r2.routeId, children: (0, o.jsxs)(C2, { children: [w2, null] }) }) : (0, o.jsxs)(c.$L.Provider, { value: r2.routeId, children: [w2, null] });
  }), k = i.memo(function(t2) {
    let { match: e2 } = t2, r2 = (0, d.r)(), n2 = e2.routeId, a2 = r2.routesById[n2], s2 = i.useMemo(() => {
      var _a, _b;
      let t3 = (_b = (_a = a2.options.remountDeps) != null ? _a : r2.options.defaultRemountDeps) == null ? void 0 : _b({ routeId: n2, loaderDeps: e2.loaderDeps, params: e2._strictParams, search: e2._strictSearch });
      return t3 ? JSON.stringify(t3) : void 0;
    }, [n2, e2.loaderDeps, e2._strictParams, e2._strictSearch, a2.options.remountDeps, r2.options.defaultRemountDeps]), l2 = i.useMemo(() => {
      var _a;
      let t3 = (_a = a2.options.component) != null ? _a : r2.options.defaultComponent;
      return t3 ? (0, o.jsx)(t3, {}, s2) : (0, o.jsx)(C, {});
    }, [s2, a2.options.component, r2.options.defaultComponent]);
    if ("pending" === e2.status) {
      if (r2.ssr && !x(r2, a2, e2.ssr))
        return l2;
      if (r2._tx)
        throw r2._tx[5];
      return y(r2, a2);
    }
    if ("notFound" === e2.status)
      return m(r2, a2, e2.error);
    if ("error" === e2.status)
      throw e2.error;
    return l2;
  }), C = i.memo(function() {
    let t2, e2, r2, n2 = (0, d.r)(), a2 = i.useContext(c.$L);
    {
      let i2 = n2.stores.getMatchStore(a2);
      [t2, e2] = (0, f.d)(i2, (t3) => [!!t3._notFound, t3.error], { compare: b }), r2 = (0, f.d)(n2.stores.ids, (t3) => t3[t3.indexOf(a2) + 1]);
    }
    if (t2)
      return m(n2, n2.routesById[a2], e2);
    if (!r2)
      return null;
    let s2 = (0, o.jsx)(w, { routeId: r2 });
    return a2 === v.n ? (0, o.jsx)(i.Suspense, { fallback: y(n2), children: s2 }) : s2;
  });
}, vJ(t, e, r) {
  r.d(e, { uP: () => v, BD: () => b });
  var n = r("D");
  n.use;
  var i = n.useLayoutEffect, o = r("rv"), a = r("tS"), s = r("sQ"), l = r("u"), u = r("Ct"), c = r("zo");
  function d(t2, e2) {
    let r2 = t2[1];
    t2.length = 0, r2 == null ? void 0 : r2(e2);
  }
  function h(t2) {
    var _a;
    let { t: e2 } = t2, r2 = (0, s.r)(), o2 = (_a = r2._rendered) != null ? _a : r2._rendered = [], a2;
    return r2.startTransition = (t3, i2) => new Promise((a3) => {
      d(o2, false), o2.push(i2, a3), e2(r2), n.startTransition(t3);
    }), i(() => {
      let t3 = r2.history.subscribe(r2.load);
      if (a2 == null ? void 0 : a2.current)
        return t3;
      a2 && (a2.current = true), r2.updateLatestLocation();
      let e3 = r2.latestLocation, n2 = r2.buildLocation({ to: e3.pathname, search: true, params: true, hash: true, state: true, _includeValidateSearch: true });
      if ((0, u.gx)(e3.publicHref) !== (0, u.gx)(n2.publicHref))
        return r2.commitLocation({ ...n2, replace: true, ignoreBlocker: true }), t3;
      let i2 = r2.stores.resolvedLocation.get();
      return (i2 == null ? void 0 : i2.href) === e3.href && i2.state.__TSR_key === e3.state.__TSR_key ? o2.push(r2.stores.matches.get(), (t4) => {
        t4 && r2.emit({ type: "onRendered", ...(0, c.CG)(i2, i2) });
      }) : r2._tx || r2.load({ sync: true }).catch(console.error), t3;
    }, [r2, r2.history]), null;
  }
  var f = r("Z0"), p = r("wO"), g = r("J"), m = r("gy");
  function v() {
    let t2 = (0, s.r)(), e2 = t2.routesById[p.n], r2 = (0, f.O_)(t2, e2), i2 = (0, g.jsxs)(g.Fragment, { children: [(0, g.jsx)(h, { t: n.useState()[1] }), t2.ssr ? (0, g.jsx)(y, {}) : (0, g.jsx)(n.Suspense, { fallback: r2, children: (0, g.jsx)(y, {}) })] });
    return t2.options.InnerWrap ? (0, g.jsx)(t2.options.InnerWrap, { children: i2 }) : i2;
  }
  function y() {
    let t2 = (0, s.r)(), e2 = t2._rendered, r2 = (0, m.d)(t2.stores.matches, (t3) => {
      var _a;
      return (_a = e2[0]) != null ? _a : t3;
    }), n2 = r2[0], a2 = n2 == null ? void 0 : n2.routeId;
    i(() => {
      e2[0] === r2 && d(e2, true);
    }, [e2, r2]);
    let l2 = a2 ? (0, g.jsx)(f.YG, { routeId: a2 }) : null;
    return t2.options.disableGlobalCatchBoundary ? l2 : (0, g.jsx)(o.g, { getResetKey: () => n2, onCatch: void 0, children: l2 });
  }
  function b(t2) {
    var e2;
    let r2, i2 = n.useContext(a.$L);
    return e2 = { select: (e3) => (e3 = e3.slice(e3.findIndex((t3) => t3.routeId === i2) + 1), (t2 == null ? void 0 : t2.select) ? t2.select(e3) : e3), structuralSharing: t2 == null ? void 0 : t2.structuralSharing }, r2 = (0, s.r)(), (0, m.d)(r2.stores.matches, (0, l.X)(e2, r2));
  }
}, BU(t, e, r) {
  var n = r("lE"), i = r("vJ"), o = r("nH");
  r("D");
  var a = r("J");
  function s(t2) {
    let { router: e2, children: r2, ...i2 } = t2;
    (0, o.xV)(i2) && e2.update({ ...e2.options, ...i2, context: { ...e2.options.context, ...i2.context } });
    let s2 = (0, a.jsx)(n.F.Provider, { value: e2, children: r2 });
    return e2.options.Wrap ? (0, a.jsx)(e2.options.Wrap, { children: s2 }) : s2;
  }
  function l(t2) {
    let { router: e2, ...r2 } = t2;
    return (0, a.jsx)(s, { router: e2, ...r2, children: (0, a.jsx)(i.uP, {}) });
  }
  r.d(e, { p: () => l });
}, gG(t, e, r) {
  var n = r("sQ"), i = r("Gm");
  function o(t2) {
    let e2;
    return e2 = (0, n.r)(), (0, i.j1)(e2, true), (0, i.Si)((0, n.r)(), t2);
  }
  r.d(e, { x: () => o });
}, tS(t, e, r) {
  var n = r("e3"), i = r("D");
  function o(t2, e2) {
    let r2, i2, o2 = t2.stores.location, a2 = /* @__PURE__ */ new Set(), s2 = (i3) => {
      (0, n.no)(t2, e2, i3) || (r2 = i3, a2.forEach((t3) => t3()));
    };
    return [() => r2 != null ? r2 : o2.get(), (t3) => (a2.size || (r2 = o2.get(), i2 = o2.subscribe(s2).unsubscribe), a2.add(t3), () => {
      a2.delete(t3), a2.size || (i2(), r2 = void 0);
    })];
  }
  var a = i.createContext(void 0), s = i.createContext(void 0);
  r.d(e, { $L: () => a, n4: () => s, nq: () => o });
}, QX(t, e, r) {
  r.d(e, { gI: () => A, un: () => L });
  var n = r("sQ"), i = r("u");
  function o(t2) {
    return (0, i.R)({ from: t2.from, strict: t2.strict, structuralSharing: t2.structuralSharing, select: (e2) => t2.select ? t2.select(e2.loaderData) : e2.loaderData });
  }
  function a(t2) {
    let { select: e2, ...r2 } = t2;
    return (0, i.R)({ ...r2, select: (t3) => e2 ? e2(t3.loaderDeps) : t3.loaderDeps });
  }
  function s(t2) {
    return (0, i.R)({ from: t2.from, shouldThrow: t2.shouldThrow, structuralSharing: t2.structuralSharing, strict: t2.strict, select: (e2) => {
      let r2 = false === t2.strict ? e2.params : e2._strictParams;
      return t2.select ? t2.select(r2) : r2;
    } });
  }
  function l(t2) {
    return (0, i.R)({ from: t2.from, strict: t2.strict, shouldThrow: t2.shouldThrow, structuralSharing: t2.structuralSharing, select: (e2) => t2.select ? t2.select(e2.search) : e2.search });
  }
  var u = r("D");
  function c(t2) {
    let e2 = (0, n.r)();
    return u.useCallback((r2) => {
      var _a;
      return e2.navigate({ ...r2, from: (_a = r2.from) != null ? _a : t2 == null ? void 0 : t2.from });
    }, [t2 == null ? void 0 : t2.from, e2]);
  }
  function d(t2) {
    return (0, i.R)({ ...t2, select: (e2) => t2.select ? t2.select(e2.context) : e2.context });
  }
  var h = r("tS"), f = r("nH"), p = r("Ct"), g = r("J");
  function m(t2, e2) {
    t2.preloadRoute(e2).catch((t3) => {
      console.warn(t3), console.warn("Error preloading route! \u261D\uFE0F");
    });
  }
  var v = {}, y = { className: "active" }, b = /* @__PURE__ */ new Set(["to", "params", "search", "hash", "state", "mask", "from", "unsafeRelative", "reloadDocument", "preload", "preloadDelay", "preloadIntentProximity", "hashScrollIntoView", "replace", "startTransition", "resetScroll", "viewTransition", "ignoreBlocker", "activeProps", "inactiveProps", "activeOptions", "_asChild"]), x = (t2) => {
    clearTimeout(t2.t), t2.t = void 0;
  }, w = (t2, e2) => t2 ? (r2) => r2.defaultPrevented || (t2(r2), r2.defaultPrevented || e2(r2)) : e2, k = u.memo(u.forwardRef((t2, e2) => {
    let r2 = t2._asChild || "a", i2 = function(t3, e3, r3) {
      var _a, _b, _c, _d, _e;
      let i3 = (0, n.r)(), o3 = u.useRef(null), a2 = u.useCallback((t4) => {
        if (o3.current = t4, "function" == typeof e3)
          return e3(t4);
        e3 && (e3.current = t4);
      }, [e3]), { activeOptions: s2, to: l2, preload: c2, preloadDelay: d2, disabled: g2, target: k2, onClick: C2, onBlur: S2, onFocus: E2, onMouseEnter: M2, onMouseLeave: P2, onTouchStart: R2 } = t3, [L2, T2, A2] = function() {
        for (var t4 = arguments.length, e4 = Array(t4), r4 = 0; r4 < t4; r4++)
          e4[r4] = arguments[r4];
        let n2 = u.useRef(e4), i4 = n2.current;
        return e4.forEach((t5, e5) => {
          (0, f.bD)(i4[e5], t5, false, true) || (i4[e5] = t5);
        }), n2.current;
      }(t3.search, t3.params, s2), j = u.useContext(h.$L), D = (_d = (_c = (_b = (_a = i3.stores)._linkScopes) != null ? _b : _a._linkScopes = {})[j]) != null ? _d : _c[j] = (0, h.nq)(i3, j), [O, I, _] = u.useMemo(() => {
        let e4, r4, n2, o4 = function(t4, e5) {
          let r5 = "string" == typeof t4 && (0, f.Rx)(t4);
          if (r5)
            return e5.has(r5) ? t4 : null;
        }(l2, i3.protocolAllowlist);
        if (void 0 !== o4) {
          let e5 = [o4 != null ? o4 : void 0];
          return [t3, () => e5];
        }
        let a3 = { ...t3 }, s3 = () => {
          var _a2;
          let t4 = D[0]();
          if (t4 !== e4) {
            var n3, o5, s4, l3;
            let u2, c3;
            a3._fromLocation = t4;
            let d3 = i3.buildLocation(a3), h2 = function(t5, e5, r5) {
              var _a3;
              if (r5)
                return;
              let n4 = (_a3 = t5.maskedLocation) != null ? _a3 : t5, i4 = n4.external ? n4.publicHref : e5.history.createHref(n4.publicHref) || "/";
              return (n4.external || i4 !== n4.publicHref) && (0, f.Rp)(i4, e5.protocolAllowlist) ? void 0 : i4;
            }(d3, i3, g2), m2 = g2 || h2 && !(0, f.Rx)(h2) ? (n3 = t4, o5 = d3, s4 = A2, l3 = i3.basepath, u2 = (0, p.UC)(n3.pathname, l3), c3 = (0, p.UC)(o5.pathname, l3), !(((s4 == null ? void 0 : s4.exact) ? u2 !== c3 : !(u2.startsWith(c3) && (u2.length === c3.length || "/" === u2[c3.length]))) || ((_a2 = s4 == null ? void 0 : s4.includeSearch) != null ? _a2 : true) && !(0, f.bD)(n3.search, o5.search, !(s4 == null ? void 0 : s4.exact), s4 == null ? void 0 : s4.explicitUndefined)) && (!(s4 == null ? void 0 : s4.includeHash) || n3.hash === o5.hash)) : void 0;
            r4 && r4[0] === h2 && r4[1] === m2 || (r4 = [h2, m2]), e4 = t4;
          }
          return r4;
        };
        return [a3, s3, (A2 == null ? void 0 : A2.includeHash) && (() => {
          let t4 = s3();
          return t4[1] ? n2 != null ? n2 : n2 = [t4[0], false] : t4;
        })];
      }, [i3, D, t3.from, t3.hash, t3.href, l2, L2, T2, t3.state, t3.mask, t3.unsafeRelative, A2, g2]), [F, B] = u.useSyncExternalStore(D[1], I, _ || I), V = void 0 === B && F, z = g2 || void 0 === F, H = u.useRef(false), N = !t3.reloadDocument && !V && !z && (c2 != null ? c2 : i3.options.defaultPreload), U = (_e = d2 != null ? d2 : i3.options.defaultPreloadDelay) != null ? _e : 0, W = u.useCallback((t4) => {
        var _a2;
        let e4 = t4 == null ? void 0 : t4.isIntersecting;
        if (!(e4 != null ? e4 : "intent" === N)) {
          false === e4 && x(o3);
          return;
        }
        U ? (_a2 = o3.t) != null ? _a2 : o3.t = setTimeout(() => {
          o3.t = void 0, m(i3, O);
        }, U) : m(i3, O);
      }, [i3, O, o3, N, U]);
      u.useEffect(() => {
        let t4;
        if (!N)
          return;
        "render" !== N || H.current || (H.current = true, m(i3, O));
        let e4 = true;
        return "viewport" === N && o3.current && "function" == typeof IntersectionObserver && (t4 = new IntersectionObserver((t5) => {
          e4 && W(t5.pop());
        }, { rootMargin: "100px" })).observe(o3.current), () => {
          e4 = false, t4 == null ? void 0 : t4.disconnect(), x(o3);
        };
      }, [i3, O, N, W, o3]);
      let K = function(t4, e4) {
        let r4 = {};
        for (let n2 in t4)
          b.has(n2) || "type" === n2 && void 0 !== e4 || "disabled" === n2 && "a" === e4 || (r4[n2] = t4[n2]);
        return r4;
      }(t3, r3);
      if (K.ref = e3 ? a2 : o3, V)
        return K.href = V, K;
      let $ = () => {
        "intent" === N && x(o3);
      };
      return K.onClick = w(C2, (e4) => {
        let r4 = k2 != null ? k2 : e4.currentTarget.getAttribute("target");
        z || e4.metaKey || e4.altKey || e4.ctrlKey || e4.shiftKey || e4.defaultPrevented || r4 && "_self" !== r4 || 0 !== e4.button || (e4.preventDefault(), x(o3), i3.navigate({ ...t3, _fromLocation: O._fromLocation }));
      }), K.onBlur = w(S2, $), K.onFocus = w(E2, W), K.onMouseEnter = w(M2, W), K.onMouseLeave = w(P2, $), K.onTouchStart = w(R2, () => {
        "intent" === N && m(i3, O);
      }), function(t4, e4, r4, n2, i4, o4) {
        var _a2;
        let { activeProps: a3, inactiveProps: s3, className: l3, style: u2, target: c3 } = e4, d3 = (_a2 = (0, f.Zw)(r4 ? a3 : s3, {})) != null ? _a2 : r4 ? y : v;
        Object.assign(t4, d3), t4.href = n2, "a" !== o4 && (t4.disabled = i4), t4.target = c3;
        let h2 = d3.style;
        (u2 || h2) && (t4.style = u2 && h2 ? { ...u2, ...h2 } : u2 || h2);
        let p2 = d3.className;
        return (l3 || p2) && (t4.className = l3 ? p2 ? `${l3} ${p2}` : l3 : p2), i4 && (t4.role = "link", t4["aria-disabled"] = true), r4 && (t4["data-status"] = "active", t4["aria-current"] = "page"), t4;
      }(K, t3, B, F, z, r3);
    }(t2, e2, r2), o2 = "function" == typeof t2.children ? t2.children({ isActive: "active" === i2["data-status"] }) : t2.children;
    return u.createElement(r2, i2, o2);
  }), function(t2, e2) {
    let r2 = 0;
    for (let n2 in e2)
      if (r2++, t2[n2] !== e2[n2] && (!b.has(n2) || !(0, f.bD)(t2[n2], e2[n2], false, true)))
        return false;
    for (let e3 in t2)
      r2--;
    return 0 === r2;
  }), C = r("y3");
  r("Um");
  var S = r("wO"), E = r("kH"), M = class {
    get to() {
      return this._to;
    }
    get id() {
      return this._id;
    }
    get path() {
      return this._path;
    }
    get fullPath() {
      return this._fullPath;
    }
    constructor(t2) {
      if (this.init = (t3) => {
        var _a, _b;
        this.originalIndex = t3, this._branch = void 0;
        let e2 = this.options, r2 = !(e2 == null ? void 0 : e2.path) && !(e2 == null ? void 0 : e2.id);
        this.parentRoute = (_b = (_a = this.options).getParentRoute) == null ? void 0 : _b.call(_a), r2 ? this._path = S.n : this.parentRoute || (0, C.V)();
        let n2 = r2 ? S.n : e2 == null ? void 0 : e2.path;
        n2 && "/" !== n2 && (n2 = (0, p.p1)(n2));
        let i2 = (e2 == null ? void 0 : e2.id) || n2, o2 = r2 ? S.n : (0, p.ts)(("__root__" === this.parentRoute.id ? "" : this.parentRoute.id) + "/" + (i2 != null ? i2 : ""));
        "__root__" === n2 && (n2 = "/");
        let a2 = "__root__" === o2 ? "/" : void 0 === n2 ? this.parentRoute.fullPath : (0, p.ts)(this.parentRoute.fullPath + "/" + n2);
        this._path = n2, this._id = o2, this._fullPath = a2, this._to = (0, p.gx)(a2);
      }, this.addChildren = (t3) => this._addFileChildren(t3), this._addFileChildren = (t3) => (Array.isArray(t3) && (this.children = t3), "object" == typeof t3 && null !== t3 && (this.children = Object.values(t3)), this), this._addFileTypes = () => this, this.updateLoader = (t3) => (Object.assign(this.options, t3), this), this.update = (t3) => (Object.assign(this.options, t3), this), this.lazy = (t3) => (this.lazyFn = t3, this), this.redirect = (t3) => (0, E.V2)({ from: this.fullPath, ...t3 }), this.options = t2 || {}, this.isRoot = !(t2 == null ? void 0 : t2.getParentRoute), (t2 == null ? void 0 : t2.id) && (t2 == null ? void 0 : t2.path))
        throw Error("Route cannot have both an 'id' and a 'path' option.");
    }
  }, P = class extends M {
    constructor(t2) {
      super(t2);
    }
  }, R = class extends M {
    constructor(t2) {
      super(t2), this.useMatch = (t3) => (0, i.R)({ ...t3, from: this.id }), this.useRouteContext = (t3) => d({ ...t3, from: this.id }), this.useSearch = (t3) => l({ ...t3, from: this.id }), this.useParams = (t3) => s({ ...t3, from: this.id }), this.useLoaderDeps = (t3) => a({ ...t3, from: this.id }), this.useLoaderData = (t3) => o({ ...t3, from: this.id }), this.useNavigate = () => c({ from: this.fullPath }), this.Link = u.forwardRef((t3, e2) => (0, g.jsx)(k, { ref: e2, from: this.fullPath, ...t3 }));
    }
  };
  function L(t2) {
    return new R(t2);
  }
  var T = class extends P {
    constructor(t2) {
      super(t2), this.useMatch = (t3) => (0, i.R)({ ...t3, from: this.id }), this.useRouteContext = (t3) => d({ ...t3, from: this.id }), this.useSearch = (t3) => l({ ...t3, from: this.id }), this.useParams = (t3) => s({ ...t3, from: this.id }), this.useLoaderDeps = (t3) => a({ ...t3, from: this.id }), this.useLoaderData = (t3) => o({ ...t3, from: this.id }), this.useNavigate = () => c({ from: this.fullPath }), this.Link = u.forwardRef((t3, e2) => (0, g.jsx)(k, { ref: e2, from: this.fullPath, ...t3 }));
    }
  };
  function A(t2) {
    return new T(t2);
  }
}, NW(t, e, r) {
  let n;
  r.d(e, { a: () => x }), r("jP");
  let i = [], o = 0, { link: a, unlink: s, propagate: l, checkDirty: u, shallowPropagate: c } = function(t2) {
    let { update: e2, notify: r2, unwatched: n2 } = t2;
    return { link: function(t3, e3, r3) {
      let n3 = e3.depsTail;
      if (void 0 !== n3 && n3.dep === t3)
        return;
      let i3 = void 0 !== n3 ? n3.nextDep : e3.deps;
      if (void 0 !== i3 && i3.dep === t3) {
        i3.version = r3, e3.depsTail = i3;
        return;
      }
      let o2 = t3.subsTail;
      if (void 0 !== o2 && o2.version === r3 && o2.sub === e3)
        return;
      let a2 = e3.depsTail = t3.subsTail = { version: r3, dep: t3, sub: e3, prevDep: n3, nextDep: i3, prevSub: o2, nextSub: void 0 };
      void 0 !== i3 && (i3.prevDep = a2), void 0 !== n3 ? n3.nextDep = a2 : e3.deps = a2, void 0 !== o2 ? o2.nextSub = a2 : t3.subs = a2;
    }, unlink: function(t3) {
      let e3 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : t3.sub, r3 = t3.dep, i3 = t3.prevDep, o2 = t3.nextDep, a2 = t3.nextSub, s2 = t3.prevSub;
      return void 0 !== o2 ? o2.prevDep = i3 : e3.depsTail = i3, void 0 !== i3 ? i3.nextDep = o2 : e3.deps = o2, void 0 !== a2 ? a2.prevSub = s2 : r3.subsTail = s2, void 0 !== s2 ? s2.nextSub = a2 : void 0 === (r3.subs = a2) && n2(r3), o2;
    }, propagate: function(t3) {
      let e3, n3 = t3.nextSub;
      t:
        for (; ; ) {
          let i3 = t3.sub, o2 = i3.flags;
          if (60 & o2 ? 12 & o2 ? 4 & o2 ? !(48 & o2) && function(t4, e4) {
            let r3 = e4.depsTail;
            for (; void 0 !== r3; ) {
              if (r3 === t4)
                return true;
              r3 = r3.prevDep;
            }
            return false;
          }(t3, i3) ? (i3.flags = 40 | o2, o2 &= 1) : o2 = 0 : i3.flags = -9 & o2 | 32 : o2 = 0 : i3.flags = 32 | o2, 2 & o2 && r2(i3), 1 & o2) {
            let r3 = i3.subs;
            if (void 0 !== r3) {
              let i4 = (t3 = r3).nextSub;
              void 0 !== i4 && (e3 = { value: n3, prev: e3 }, n3 = i4);
              continue;
            }
          }
          if (void 0 !== (t3 = n3)) {
            n3 = t3.nextSub;
            continue;
          }
          for (; void 0 !== e3; )
            if (t3 = e3.value, e3 = e3.prev, void 0 !== t3) {
              n3 = t3.nextSub;
              continue t;
            }
          break;
        }
    }, checkDirty: function(t3, r3) {
      let n3, o2 = 0, a2 = false;
      t:
        for (; ; ) {
          let s2 = t3.dep, l2 = s2.flags;
          if (16 & r3.flags)
            a2 = true;
          else if ((17 & l2) == 17) {
            if (e2(s2)) {
              let t4 = s2.subs;
              void 0 !== t4.nextSub && i2(t4), a2 = true;
            }
          } else if ((33 & l2) == 33) {
            (void 0 !== t3.nextSub || void 0 !== t3.prevSub) && (n3 = { value: t3, prev: n3 }), t3 = s2.deps, r3 = s2, ++o2;
            continue;
          }
          if (!a2) {
            let e3 = t3.nextDep;
            if (void 0 !== e3) {
              t3 = e3;
              continue;
            }
          }
          for (; o2--; ) {
            let o3 = r3.subs, s3 = void 0 !== o3.nextSub;
            if (s3 ? (t3 = n3.value, n3 = n3.prev) : t3 = o3, a2) {
              if (e2(r3)) {
                s3 && i2(o3), r3 = t3.sub;
                continue;
              }
              a2 = false;
            } else
              r3.flags &= -33;
            r3 = t3.sub;
            let l3 = t3.nextDep;
            if (void 0 !== l3) {
              t3 = l3;
              continue t;
            }
          }
          return a2;
        }
    }, shallowPropagate: i2 };
    function i2(t3) {
      do {
        let e3 = t3.sub, n3 = e3.flags;
        (48 & n3) == 32 && (e3.flags = 16 | n3, (6 & n3) == 2 && r2(e3));
      } while (void 0 !== (t3 = t3.nextSub));
    }
  }({ update: (t2) => t2._update(), notify(t2) {
    i[h++] = t2, t2.flags &= -3;
  }, unwatched(t2) {
    void 0 !== t2.depsTail && (t2.depsTail = void 0, t2.flags = 17, g(t2));
  } }), d = 0, h = 0, f = 0;
  function p(t2) {
    try {
      ++f, t2();
    } finally {
      --f || m();
    }
  }
  function g(t2) {
    let e2 = t2.depsTail, r2 = void 0 !== e2 ? e2.nextDep : t2.deps;
    for (; void 0 !== r2; )
      r2 = s(r2, t2);
  }
  function m() {
    if (!(f > 0)) {
      for (; d < h; ) {
        let t2 = i[d];
        i[d++] = void 0, t2.notify();
      }
      d = 0, h = 0;
    }
  }
  function v(t2, e2) {
    let r2 = "function" == typeof t2, i2 = { _snapshot: r2 ? void 0 : t2, subs: void 0, subsTail: void 0, deps: void 0, depsTail: void 0, flags: +!r2, get: () => (void 0 !== n && a(i2, n, o), i2._snapshot), subscribe(t3) {
      var _a, _b, _c;
      var e3;
      let r3, a2, s2, l2, c2 = (l2 = (s2 = "object" == typeof t3) ? t3 : void 0, { next: (_a = s2 ? t3.next : t3) == null ? void 0 : _a.bind(l2), error: (_b = s2 ? t3.error : void 0) == null ? void 0 : _b.bind(l2), complete: (_c = s2 ? t3.complete : void 0) == null ? void 0 : _c.bind(l2) }), d2 = { current: false }, h2 = (e3 = () => {
        var _a2;
        i2.get(), d2.current ? (n = void 0, (_a2 = c2.next) == null ? void 0 : _a2.call(c2, i2._snapshot)) : d2.current = true;
      }, r3 = () => {
        let t4 = n;
        n = a2, ++o, a2.depsTail = void 0, a2.flags = 6;
        try {
          return e3();
        } finally {
          n = t4, a2.flags &= -5, g(a2);
        }
      }, a2 = { deps: void 0, depsTail: void 0, subs: void 0, subsTail: void 0, flags: 6, notify() {
        let t4 = this.flags;
        16 & t4 || 32 & t4 && u(this.deps, this) ? r3() : this.flags = 2;
      }, stop() {
        this.flags = 0, this.depsTail = void 0, g(this);
      } }, r3(), a2);
      return { unsubscribe: () => {
        h2.stop();
      } };
    }, _update(a2) {
      var _a;
      let s2 = n, l2 = (_a = e2 == null ? void 0 : e2.compare) != null ? _a : Object.is;
      if (r2)
        n = i2, ++o, i2.depsTail = void 0;
      else if (void 0 === a2)
        return false;
      r2 && (i2.flags = 5);
      try {
        let e3 = i2._snapshot, n2 = "function" == typeof a2 ? a2(e3) : void 0 === a2 && r2 ? t2(e3) : a2;
        if (void 0 === e3 || !l2(e3, n2))
          return i2._snapshot = n2, true;
        return false;
      } finally {
        n = s2, r2 && (i2.flags &= -5), g(i2);
      }
    } };
    return r2 ? (i2.flags = 17, i2.get = function() {
      let t3 = i2.flags;
      if (16 & t3 || 32 & t3 && u(i2.deps, i2)) {
        if (i2._update()) {
          let t4 = i2.subs;
          void 0 !== t4 && c(t4);
        }
      } else
        32 & t3 && (i2.flags = -33 & t3);
      return void 0 !== n && a(i2, n, o), i2._snapshot;
    }) : i2.set = function(t3) {
      if (i2._update(t3)) {
        let t4 = i2.subs;
        void 0 !== t4 && (l(t4), c(t4), m());
      }
    }, i2;
  }
  var y = (t2) => ({ createMutableStore: v, createReadonlyStore: v, batch: p }), b = r("zo"), x = (t2) => new w(t2), w = class extends b.rm {
    constructor(t2) {
      super(t2, y);
    }
  };
}, lE(t, e, r) {
  var n = r("D").createContext(null);
  r.d(e, { F: () => n });
}, u(t, e, r) {
  var n = r("tS"), i = r("sQ"), o = r("nH"), a = r("y3"), s = r("D"), l = r("gy"), u = {};
  function c(t2, e2) {
    let r2 = s.useRef();
    return (n2) => {
      var _a;
      let i2 = (t2 == null ? void 0 : t2.select) ? t2.select(n2) : n2;
      return ((_a = t2 == null ? void 0 : t2.structuralSharing) != null ? _a : e2.options.defaultStructuralSharing) ? r2.current = (0, o.BH)(r2.current, i2) : i2;
    };
  }
  function d(t2) {
    var _a, _b;
    let e2 = (0, i.r)(), r2 = s.useContext(t2.from ? n.n4 : n.$L), o2 = (_a = t2.from) != null ? _a : r2, d2 = e2.stores.getMatchStore(o2), h = c(t2, e2), f = (0, l.d)(d2, (t3) => t3 ? h(t3) : u);
    if (f !== u)
      return f;
    ((_b = t2.shouldThrow) != null ? _b : true) && (0, a.V)();
  }
  r.d(e, { R: () => d, X: () => c });
}, sQ(t, e, r) {
  var n = r("lE"), i = r("D");
  function o(t2) {
    let e2 = i.useContext(n.F);
    return e2;
  }
  r.d(e, { r: () => o });
}, Yb(t, e, r) {
  var n = r("sQ"), i = r("u"), o = r("gy");
  function a(t2) {
    let e2 = (0, n.r)({ warn: (t2 == null ? void 0 : t2.router) === void 0 }), r2 = (t2 == null ? void 0 : t2.router) || e2;
    return (0, o.d)(r2.stores.__store, (0, i.X)(t2, r2));
  }
  r.d(e, { k: () => a });
}, gy(t, e, r) {
  var n = r("D"), i = r("jU");
  function o(t2, e2) {
    return t2 === e2;
  }
  function a(t2) {
    var _a;
    let e2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (t3) => t3, r2 = arguments.length > 2 ? arguments[2] : void 0, a2 = (_a = r2 == null ? void 0 : r2.compare) != null ? _a : o, s = (0, n.useCallback)((e3) => {
      let { unsubscribe: r3 } = t2.subscribe(e3);
      return r3;
    }, [t2]), l = (0, n.useCallback)(() => t2.get(), [t2]);
    return (0, i.useSyncExternalStoreWithSelector)(s, l, l, e2, a2);
  }
  r.d(e, { d: () => a });
}, y3(t, e, r) {
  function n() {
    throw Error("Invariant failed");
  }
  r.d(e, { V: () => n });
}, e3(t, e, r) {
  r.d(e, { Qy: () => U, j: () => N, no: () => u, tV: () => s });
  var n = r("Um"), i = r("kH"), o = r("zo");
  function a(t2, e2) {
    var _a, _b;
    return (_b = (_a = t2.options[e2]) == null ? void 0 : _a.preload) == null ? void 0 : _b.call(_a);
  }
  function s(t2, e2, r2) {
    let n2 = () => {
      let n3, i3;
      return false === e2 ? void 0 : e2 ? a(t2, e2) : (n3 = a(t2, "component"), i3 = a(t2, "pendingComponent"), (r2 && (i3 ? i3 = i3.then(r2) : r2()), n3 && i3) ? Promise.all([n3, i3]).then(() => {
      }) : n3 != null ? n3 : i3);
    }, i2 = t2._lazy;
    if (i2)
      return true === i2 ? n2() : i2.then(n2);
    if (!t2.lazyFn)
      return n2();
    let o2 = t2.lazyFn().then((e3) => {
      {
        let { id: r3, ...n3 } = e3.options;
        Object.assign(t2.options, n3), t2._lazy = true;
      }
    }, (e3) => {
      throw t2._lazy = void 0, e3;
    });
    return t2._lazy = o2, o2.then(n2);
  }
  function l(t2) {
    let e2 = t2.findIndex((t3) => "success" !== t3.status || t3._notFound) + 1;
    return e2 && e2 < t2.length ? t2.slice(0, e2) : t2;
  }
  function u(t2, e2, r2) {
    let n2 = t2._tx;
    return e2 && (n2 == null ? void 0 : n2[2]) === r2 && !n2[3].some((t3) => t3.routeId === e2);
  }
  let c = [4];
  function d(t2) {
    return "number" == typeof t2[0];
  }
  function h(t2, e2) {
    return e2.aborted ? Promise.race([Promise.reject(e2), t2]) : new Promise((r2, n2) => {
      let i2 = () => n2(e2);
      e2.addEventListener("abort", i2, { once: true }), Promise.resolve(t2).then(r2, n2).then(() => e2.removeEventListener("abort", i2));
    });
  }
  function f(t2, e2) {
    return t2.routesById[e2.routeId];
  }
  function p(t2, e2, r2) {
    return (0, i.N6)(t2) ? [3, t2] : (0, n.c)(t2) ? (t2.routeId || (t2.routeId = r2), [2, t2]) : e2 ? ("function" == typeof (t2 == null ? void 0 : t2.then) && (t2 = Error("A Promise was thrown", { cause: t2 })), [1, t2]) : [0, t2];
  }
  function g(t2, e2) {
    var _a, _b;
    let r2 = p(e2, true, t2.id);
    if (1 !== r2[0])
      return r2;
    try {
      (_b = (_a = t2.options).onError) == null ? void 0 : _b.call(_a, r2[1]);
    } catch (e3) {
      r2 = p(e3, true, t2.id);
    }
    return r2;
  }
  function m(t2, e2, r2, n2, i2) {
    return i2[0].signal.aborted ? c : T(t2, e2, r2, g(r2, n2), i2);
  }
  async function v(t2, e2, r2, n2, i2, o2) {
    var _a, _b, _c, _d, _e, _f;
    let [a2, s2] = e2, l2 = r2[0].signal, u2 = !!r2[3];
    for (let i3 = (_a = r2[6]) != null ? _a : 0; i3 < n2; i3++) {
      let n3 = s2[i3], d2 = f(t2, n3);
      n3.abortController = r2[0];
      let g2 = (_d = (_c = (_b = s2[i3 - 1]) == null ? void 0 : _b.context) != null ? _c : t2.options.context) != null ? _d : {}, v2 = { params: n3.params, location: a2, navigate: (e3) => t2.navigate({ ...e3, _fromLocation: a2 }), buildLocation: t2.buildLocation, cause: u2 ? "preload" : n3.cause, abortController: r2[0], preload: u2, matches: s2, routeId: d2.id };
      try {
        let t3 = n3._ctx || (n3._ctx = d2.options.context ? d2.options.context({ ...v2, deps: n3.loaderDeps, context: g2 }) || {} : void 0);
        n3.context = { ...g2, ...t3 };
      } catch (o3) {
        return b(t2, n3), [i3, m(t2, e2, d2, o3, r2)];
      }
      if (l2.aborted)
        return [i3, c];
      let y2 = (_e = n3.paramsError) != null ? _e : n3.searchError;
      if (void 0 !== y2)
        return b(t2, n3), [i3, m(t2, e2, d2, y2, r2)];
      let x2 = d2.options.beforeLoad;
      if (!x2)
        continue;
      let w2 = n3.status;
      i3 >= o2 && (n3.status = "pending", (_f = r2[7]) == null ? void 0 : _f.call(r2));
      try {
        k(t2, n3, "beforeLoad", r2[0]);
        let o3 = x2({ ...v2, search: n3.search, context: n3.context, ...t2.options.additionalContext }), a3 = await ("function" == typeof (o3 == null ? void 0 : o3.then) ? h(o3, l2) : o3);
        if (l2.aborted)
          return [i3, c];
        let s3 = T(t2, e2, d2, p(a3, false, d2.id), r2);
        if (0 !== s3[0])
          return b(t2, n3), [i3, s3];
        n3.context = { ...n3.context, ...a3 };
      } catch (o3) {
        return b(t2, n3), [i3, m(t2, e2, d2, o3, r2)];
      } finally {
        n3.status = w2, k(t2, n3, false, r2[0]);
      }
    }
    i2();
  }
  function y(t2, e2, r2) {
    var _a;
    if (!(!r2 || --r2[2])) {
      if (((_a = t2._flights) == null ? void 0 : _a.get(e2.id)) === r2) {
        let r3 = t2._tx;
        if (r3 && !r3[0].signal.aborted && !r3[3].includes(e2) && r3[3].some((t3) => t3.id === e2.id) && r3[3].some((t3) => "beforeLoad" === t3.isFetching))
          return;
        t2._flights.delete(e2.id);
      }
      return r2[1];
    }
  }
  function b(t2, e2) {
    var _a;
    let r2 = e2._flight;
    e2._flight = void 0, (_a = y(t2, e2, r2)) == null ? void 0 : _a.abort();
  }
  function x(t2, e2, r2, n2) {
    var _a;
    let i2 = [];
    for (let o2 of e2)
      if (!(r2 == null ? void 0 : r2.includes(o2))) {
        let e3 = o2._flight;
        if (o2._flight = void 0, n2 && (e3 == null ? void 0 : e3[2]) === 1 && ((_a = t2._flights) == null ? void 0 : _a.get(o2.id)) === e3 && (r2 == null ? void 0 : r2.some((t3) => t3.id === o2.id)))
          e3[2] = 0;
        else {
          let r3 = y(t2, o2, e3);
          r3 && i2.push(r3);
        }
      }
    for (let t3 of i2)
      t3.abort();
  }
  function w(t2) {
    for (let e2 of t2) {
      let t3 = e2._flight;
      t3 && t3[2]++;
    }
  }
  function k(t2, e2, r2, n2) {
    var _a;
    if (e2.isFetching = r2, n2 && ((_a = t2._tx) == null ? void 0 : _a[0]) !== n2)
      return;
    let i2 = t2.stores.byRoute.get(e2.routeId), o2 = i2 == null ? void 0 : i2.get();
    (o2 == null ? void 0 : o2.id) === e2.id && i2.set({ ...o2, isFetching: r2 });
  }
  function C(t2, e2, r2, n2, i2, o2, a2) {
    let s2 = e2[0];
    return { params: r2.params, location: s2, navigate: (e3) => t2.navigate({ ...e3, _fromLocation: s2 }), cause: a2 ? "preload" : r2.cause, abortController: i2, preload: a2, deps: r2.loaderDeps, parentMatchPromise: o2, context: r2.context, route: n2, ...t2.options.additionalContext };
  }
  async function S(t2, e2, r2, n2, i2, o2, a2) {
    var _a;
    let s2 = a2[0], l2 = s2.signal;
    if (l2.aborted)
      return c;
    if (!i2)
      return [0, void 0];
    let u2 = r2._flight;
    k(t2, r2, "loader", s2);
    try {
      if (!u2) {
        let s3 = new AbortController();
        u2 = [Promise.resolve().then(() => i2(C(t2, e2, r2, n2, s3, o2, !!a2[3]))).then((t3) => p(t3, false, n2.id), (t3) => p(t3, true, n2.id)).then((e3) => {
          var _a2;
          return 0 !== e3[0] && ((_a2 = t2._flights) == null ? void 0 : _a2.get(r2.id)) === u2 && (t2._flights.delete(r2.id), u2[2] || s3.abort()), 1 === e3[0] && u2[2] ? g(n2, e3[1]) : e3;
        }), s3, 1], ((_a = t2._flights) != null ? _a : t2._flights = /* @__PURE__ */ new Map()).set(r2.id, u2);
      }
      return r2._flight = u2, r2.abortController = u2[1], T(t2, e2, n2, await h(u2[0], l2), a2);
    } catch (e3) {
      if (e3 !== l2 || !l2.aborted)
        throw e3;
      return b(t2, r2), c;
    } finally {
      k(t2, r2, false, s2);
    }
  }
  function E(t2, e2, r2) {
    3 !== e2[0] && (t2.status = "success", t2.error = void 0, 0 === e2[0] ? (t2.loaderData = e2[1], t2.invalid = false, t2.updatedAt = Date.now(), t2.preload = r2) : t2.invalid = true);
  }
  function M(t2, e2) {
    return 1 === e2[0] || 2 === e2[0] ? { ...t2, status: 1 === e2[0] ? "error" : "notFound", error: e2[1], _flight: void 0 } : t2;
  }
  async function P(t2, e2, r2, n2) {
    var _a;
    let i2 = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0, o2 = r2 == null ? void 0 : r2[1][1], a2 = (o2 == null ? void 0 : o2.routeId) ? e2.findIndex((t3) => t3.routeId === o2.routeId) : (_a = r2 == null ? void 0 : r2[0]) != null ? _a : e2.length - 1;
    a2 < 0 && (a2 = 0);
    for (let r3 = a2; r3 >= 0; r3--) {
      let i3 = f(t2, e2[r3]);
      try {
        let t3 = s(i3, false);
        t3 && await h(t3, n2);
      } catch (t3) {
        if (t3 === n2 && n2.aborted)
          throw t3;
      }
      if (i3.options.notFoundComponent)
        return r3;
    }
    return (o2 == null ? void 0 : o2.routeId) ? a2 : i2;
  }
  function R(t2, e2) {
    e2[2] && (x(t2, e2[2].map((t3) => t3[3])), e2[2] = void 0);
  }
  async function L(t2, e2, r2, n2) {
    let i2;
    try {
      await Promise.all(t2.map((t3) => t3[1].then(async (e3) => {
        let o2 = t3[0];
        if (!(n2 && o2 >= await n2)) {
          if (e3[0] >= 3)
            throw [o2, e3];
          i2 || 0 === e3[0] || (i2 = [o2, e3], await Promise.all((r2 != null ? r2 : []).map((t4) => {
            if (!(t4[0] <= o2))
              return t4[1].then((e4) => {
                if (3 === e4[0])
                  throw [t4[0], e4];
              });
          })));
        }
      })));
    } catch (t3) {
      return t3;
    }
    return e2 != null ? e2 : i2;
  }
  function T(t2, e2, r2, n2, i2, o2) {
    var _a;
    for (; 3 === n2[0]; ) {
      let a2 = n2[1], s2 = a2.options;
      try {
        if ((s2.href || a2.headers.has("Location")) && (t2.resolveRedirect(a2), s2.reloadDocument) || (s2.reloadDocument ? i2[3] : i2[1] >= 20))
          return n2;
        let r3 = t2.buildLocation({ ...s2, _fromLocation: e2[0], _includeValidateSearch: true }), o3 = (_a = r3.maskedLocation) != null ? _a : r3;
        if (o3.external) {
          let e3 = a2.clone();
          return e3.options = { ...s2 }, e3.headers.set("Location", o3.publicHref), t2.resolveRedirect(e3), i2[3] ? [3, e3] : [3, e3, o3];
        }
        return [3, a2, r3];
      } catch (t3) {
        n2 = o2 ? [1, t3] : g(r2, t3), o2 = true;
      }
    }
    return n2;
  }
  async function A(t2, e2, r2, n2, i2, o2) {
    var _a, _b, _c, _d, _e;
    let a2 = e2[1], l2 = await i2, u2 = false, d2 = a2.findIndex((t3) => t3._notFound), p2 = (e3) => 2 === e3[1][0] ? P(t2, a2, e3, n2.signal) : e3[0], g2 = d2 < 0 ? a2.length : d2;
    if (((_a = l2 == null ? void 0 : l2[1][0]) != null ? _a : 0) >= 3)
      g2 = 0;
    else if (l2)
      for (let t3 of (g2 = (_b = l2[2]) != null ? _b : l2[2] = await p2(l2), r2)) {
        if (t3[0] >= g2)
          break;
        let e3 = await t3[1];
        if (0 !== e3[0] && e3[0] < 3 && !("loaderData" in a2[t3[0]])) {
          g2 = (l2 = [t3[0], e3])[2] = await p2(l2);
          break;
        }
      }
    for (let t3 of r2) {
      if (t3[0] >= g2)
        break;
      let e3 = await t3[2];
      if (e3) {
        l2 = e3;
        break;
      }
    }
    if (((_c = l2 == null ? void 0 : l2[1][0]) != null ? _c : 0) >= 3) {
      let r3 = l2[1];
      if (3 !== r3[0] || r3[1].options.reloadDocument || r3[2])
        return R(t2, e2), r3;
      u2 = true, l2 = [0, [1, Error("Too many redirects")]];
    }
    let m2 = l2 ? (_d = l2[2]) != null ? _d : await p2(l2) : d2;
    if (m2 >= 0) {
      let i3 = l2 == null ? void 0 : l2[1], d3 = i3 == null ? void 0 : i3[0], p3 = a2[m2], g3 = i3 == null ? void 0 : i3[1], v2 = () => {
        i3 && (p3._notFound = void 0, 1 === d3 ? p3.status = "error" : (g3.routeId = p3.routeId, p3.routeId === t2.routeTree.id ? (p3.status = "success", p3._notFound = true) : p3.status = "notFound"), p3.error = g3, p3.isFetching = false);
      };
      v2(), i3 || (o2 == null ? void 0 : o2());
      let y2 = f(t2, p3);
      try {
        await h(i3 ? Promise.resolve().then(() => s(y2, 1 === d3 ? "errorComponent" : "notFoundComponent")) : Promise.all([s(y2), s(y2, "notFoundComponent")]), n2.signal);
      } catch (r3) {
        if (r3 === n2.signal && n2.signal.aborted)
          return R(t2, e2), c;
      }
      i3 ? u2 && (n2.abort(), await Promise.all([...r2.map((t3) => t3[1]), ...r2.map((t3) => t3[2]), ...((_e = e2[2]) != null ? _e : []).map((t3) => t3[1])]), R(t2, e2), x(t2, a2), v2()) : p3.status = "success";
    }
    return e2;
  }
  async function j(t2, e2, r2) {
    var _a, _b;
    let n2 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0, i2 = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : e2[1].length, o2 = e2[1];
    for (let e3 = n2; e3 < i2; e3++) {
      let n3 = o2[e3], i3 = f(t2, n3).options;
      if (i3.head || i3.scripts)
        try {
          let e4 = { ssr: t2.options.ssr, matches: o2, match: n3, params: n3.params, loaderData: n3.loaderData }, [a2, s2] = await h(Promise.all([(_a = i3.head) == null ? void 0 : _a.call(i3, e4), (_b = i3.scripts) == null ? void 0 : _b.call(i3, e4)]), r2);
          n3.meta = a2 == null ? void 0 : a2.meta, n3.links = a2 == null ? void 0 : a2.links, n3.headScripts = a2 == null ? void 0 : a2.scripts, n3.styles = a2 == null ? void 0 : a2.styles, n3.scripts = s2;
        } catch (t3) {
          if (t3 === r2 && r2.aborted)
            break;
          console.error(t3);
        }
      if ("success" !== n3.status || n3._notFound)
        break;
    }
    return e2;
  }
  async function D(t2, e2, r2, n2) {
    var _a, _b, _c;
    let i2, o2 = [e2, r2], a2 = n2[0].signal;
    try {
      let e3 = t2.stores.matches.get(), u2 = r2.findIndex((t3) => t3._notFound);
      if ("root" !== t2.options.notFoundMode && u2 >= 0) {
        let e4 = await P(t2, r2, void 0, a2, u2);
        r2[u2]._notFound = void 0, r2[e4]._notFound = true, u2 = e4;
      }
      let p2 = u2 < 0 ? r2.length : u2 + 1, g2 = 0;
      for (; g2 < p2 && g2 !== u2; ) {
        let t3 = r2[g2], i3 = n2[2][g2], o3 = e3[g2];
        if ((i3 == null ? void 0 : i3.id) !== t3.id || "success" !== i3.status || t3.preload || (o3 == null ? void 0 : o3.id) !== t3.id || "success" !== o3.status || (g2++, i3._notFound || o3._notFound))
          break;
      }
      let x2 = [], w2 = (_a = n2[6]) != null ? _a : 0, k2 = w2 ? Promise.resolve(r2[w2 - 1]) : void 0, R2 = () => {
        for (let e4 = w2; e4 < p2 && !a2.aborted; e4++)
          k2 = function(t3, e5, r3, n3, i3, o3, a3) {
            var _a2, _b2, _c2, _d, _e, _f, _g, _h;
            let l2, u3, d2 = e5[1][r3], p3 = f(t3, d2), g3 = !!o3[3], v2 = t3._cache.get(d2.id), x3 = false;
            try {
              if ("success" === d2.status && (l2 = p3.options.shouldReload, "function" == typeof l2 && (l2 = l2(C(t3, e5, d2, p3, o3[0], i3, g3))), o3[0].signal.aborted && (u3 = c)), !u3)
                if ("success" !== d2.status)
                  x3 = true;
                else {
                  let e6 = g3 || d2.preload ? (_b2 = (_a2 = p3.options.preloadStaleTime) != null ? _a2 : t3.options.defaultPreloadStaleTime) != null ? _b2 : 3e4 : (_d = (_c2 = p3.options.staleTime) != null ? _c2 : t3.options.defaultStaleTime) != null ? _d : 0;
                  x3 = !!(d2.invalid || l2 || void 0 === l2 && Date.now() - d2.updatedAt >= e6 && (o3[5] || "enter" === d2.cause || o3[2].some((t4) => t4.routeId === d2.routeId && t4.id !== d2.id)));
                }
            } catch (r4) {
              d2.invalid = true, b(t3, d2), u3 = m(t3, e5, p3, r4, o3);
            }
            let w3 = p3.options.loader, k3 = "function" == typeof w3, P2 = k3 ? w3 : w3 == null ? void 0 : w3.handler, R3 = !g3 || false !== p3.options.preload, L2 = R3 && w3 && 1 ? (_e = t3._flights) == null ? void 0 : _e.get(d2.id) : void 0;
            L2 === d2._flight || u3 ? L2 = void 0 : !L2 || x3 || g3 || void 0 !== l2 ? x3 || (L2 = void 0) : x3 = true;
            let T3 = !!(w3 && x3 && "success" === d2.status && !g3 && !o3[4] && ((_f = k3 ? void 0 : w3.staleReloadMode) != null ? _f : t3.options.defaultStaleReloadMode) !== "blocking"), A2 = x3 && R3, j3 = A2 && !T3 && ("success" !== d2.status || !!w3), D2 = r3 >= a3 ? o3[7] : void 0, O2 = p3.lazyFn && true !== p3._lazy ? D2 : void 0;
            if (A2 && !w3 && (d2.invalid = false, d2.updatedAt = Date.now()), L2 && L2[2]++, j3) {
              let e6 = d2._flight;
              d2._flight = L2, (_g = y(t3, d2, e6)) == null ? void 0 : _g.abort(), r3 >= a3 && (d2.status = "pending"), D2 == null ? void 0 : D2();
            }
            A2 || (d2.isFetching = false);
            let I2 = !u3 && j3 ? S(t3, e5, d2, p3, P2, i3, o3).then((e6) => (E(d2, e6, g3), 0 === e6[0] && (w3 && !o3[0].signal.aborted && function(t4, e7, r4) {
              let n4 = t4._cache.get(e7.id);
              if (n4 !== r4 || t4._committed.some((t5) => t5.id === e7.id && t5._flight === e7._flight))
                return;
              let i4 = { ...e7, _notFound: void 0, context: {} };
              i4._flight && i4._flight[2]++, t4._cache.set(e7.id, i4), n4 && b(t4, n4);
            }(t3, d2, v2), r3 >= a3 && (d2.status = "pending")), e6)) : Promise.resolve(u3 != null ? u3 : [0, d2.loaderData]), _2 = (async () => {
              try {
                let t4 = s(p3, void 0, O2);
                t4 && await h(t4, o3[0].signal);
              } catch (n5) {
                if (!e5[1].some((t4, e6) => e6 <= r3 && ("error" === t4.status || "notFound" === t4.status || t4._notFound)))
                  return [r3, m(t3, e5, p3, n5, o3)];
              }
              let n4 = await I2;
              j3 && 0 === n4[0] && "pending" === d2.status && !o3[0].signal.aborted && (d2.status = "success", D2 == null ? void 0 : D2());
            })();
            if (n3.push([r3, I2, _2]), !T3)
              return I2.then((t4) => M(d2, t4));
            let F2 = { ...d2, status: "pending", preload: false, _flight: L2 };
            d2.invalid = false, d2.isFetching = "loader";
            let B2 = S(t3, e5, F2, p3, P2, i3, o3).then((t4) => (d2.isFetching = false, E(F2, t4, false), t4));
            return ((_h = e5[2]) != null ? _h : e5[2] = []).push([r3, B2, _2, F2]), B2.then((t4) => M(F2, t4));
          }(t2, o2, e4, x2, k2, n2, g2);
      }, T2 = await v(t2, o2, n2, p2, R2, g2);
      if (T2) {
        if (n2[4] = true, p2 = T2[0], 2 === T2[1][0]) {
          let e4 = await P(t2, r2, T2, a2);
          T2[2] = e4, p2 = Math.min(p2, e4 + 1);
        } else
          T2[1][0] >= 3 && (p2 = 0);
        R2();
      }
      if (!a2.aborted && !n2[3]) {
        let e4 = [];
        for (let [r3, n3] of (_b = t2._flights) != null ? _b : [])
          n3[2] || (t2._flights.delete(r3), e4.push(n3[1]));
        for (let t3 of e4)
          t3.abort();
      }
      let j2 = A(t2, o2, x2, n2[0], L(x2, T2, o2[2]), n2[7]);
      ((_c = o2[2]) == null ? void 0 : _c.length) && (o2[3] = L(o2[2], void 0, void 0, j2.then((t3) => d(t3) ? 0 : l(r2).length, () => 0))), i2 = await j2;
    } catch (e3) {
      if (R(t2, o2), e3 === a2 && a2.aborted)
        return c;
      throw e3;
    }
    return d(i2) ? i2 : j(t2, i2, a2, n2[6] === r2.length ? n2[6] : 0);
  }
  function O(t2, e2) {
    var _a, _b, _c, _d, _e, _f;
    if (t2._tx !== e2)
      return;
    let r2 = e2[3], n2 = t2.stores.matches.get(), i2 = t2._pending;
    for (let o2 = 0; o2 < r2.length; o2++) {
      let a2 = r2[o2], s2 = "success" === a2.status && !a2._notFound, l2 = ((_a = n2[o2]) == null ? void 0 : _a.id) === a2.id && ((_b = n2[o2]) == null ? void 0 : _b.status) === "pending";
      if (s2 && !l2)
        continue;
      let u2 = f(t2, a2), c2 = s2 || a2.invalid ? 0 : (_c = u2.options.pendingMs) != null ? _c : t2.options.defaultPendingMs, d2 = (_d = u2.options.pendingComponent) != null ? _d : t2.options.defaultPendingComponent;
      if (!d2 || "number" != typeof c2 || 1 / 0 === c2) {
        i2 && (i2[0] = e2, i2[2] = 0, i2[4] = true);
        return;
      }
      let h2 = (_f = (_e = u2.options.pendingMinMs) != null ? _e : t2.options.defaultPendingMinMs) != null ? _f : 0, p2 = false;
      if ((i2 == null ? void 0 : i2[1]) === a2.id ? (p2 = i2[0] !== e2, i2[0] = e2) : (clearTimeout(i2 == null ? void 0 : i2[3]), t2._pending = i2 = void 0), i2 || (t2._pending = i2 = [e2, a2.id, l2 ? Date.now() + h2 : e2[4] + c2, void 0, l2 || void 0, d2]), i2[4] && !p2 && i2[5] === d2)
        return;
      if (i2[5] = d2, !i2[4]) {
        clearTimeout(i2[3]);
        let r3 = i2[2] - Date.now();
        if (r3 > 0) {
          i2[3] = setTimeout(() => O(t2, e2), r3);
          return;
        }
        i2[2] = 0;
      }
      let g2 = r2.map((t3) => ({ ...t3, _flight: void 0 }));
      g2[o2].status = "pending";
      let m2 = i2[4] = t2.startTransition(() => t2.stores.setMatches(g2), g2).then((e3) => (e3 && t2._pending === i2 && i2[4] === m2 && !i2[2] && (i2[2] = Date.now() + h2), e3));
      return;
    }
  }
  function I(t2, e2) {
    var _a;
    let r2 = t2._pending;
    t2._tx !== e2 && ((_a = t2._tx) == null ? void 0 : _a[3].some((t3) => t3.id === (r2 == null ? void 0 : r2[1]))) || (clearTimeout(r2 == null ? void 0 : r2[3]), t2._pending = void 0);
  }
  async function _(t2, e2) {
    let r2, n2 = t2._pending;
    if (!n2)
      return;
    clearTimeout(n2[3]);
    let i2 = n2[2] - Date.now();
    if (n2[4] && !(i2 <= 0) && l(e2[3]).some((t3) => t3.id === n2[1])) {
      try {
        await h(new Promise((t3) => {
          r2 = setTimeout(t3, i2);
        }), e2[0].signal);
      } catch {
      }
      clearTimeout(r2);
    }
  }
  function F(t2, e2) {
    t2._committed = e2, t2.stores.setMatches(e2);
  }
  async function B(t2, e2) {
    let r2 = t2._tx;
    for (; r2 && r2 !== e2; )
      e2 = r2, await r2[5], r2 = t2._tx;
  }
  function V(t2, e2, r2) {
    var _a;
    let n2 = r2[1].options, i2 = r2[2];
    if (!i2)
      return t2.navigate({ ...n2, replace: true, ignoreBlocker: true });
    if (n2.reloadDocument)
      return t2.navigate({ href: ((_a = i2.maskedLocation) != null ? _a : i2).publicHref, reloadDocument: true, replace: true, ignoreBlocker: true });
    i2._redirects = e2[1] + 1, t2._pendingLocation = i2;
    let o2 = t2.commitLocation({ ...i2, viewTransition: n2.viewTransition, replace: true, resetScroll: n2.resetScroll, hashScrollIntoView: n2.hashScrollIntoView, ignoreBlocker: true });
    return queueMicrotask(() => {
      t2._pendingLocation === i2 && (t2._pendingLocation = void 0);
    }), o2;
  }
  async function z(t2, e2, r2, n2, i2) {
    let o2, a2 = r2.map((t3) => ({ ...t3 }));
    for (let e3 of (w(a2), n2))
      b(t2, a2[e3[0]]), a2[e3[0]] = e3[3];
    let s2 = [e2[2], a2];
    try {
      o2 = await A(t2, s2, n2, e2[0], i2);
    } catch (e3) {
      throw x(t2, a2), e3;
    }
    if (d(o2)) {
      x(t2, a2), 3 === o2[0] && t2._tx === e2 && t2._committed === r2 && await V(t2, e2, o2);
      return;
    }
    if (await j(t2, o2, e2[0].signal), t2._tx !== e2 || t2._committed !== r2)
      return void x(t2, a2);
    for (let e3 of a2) {
      let r3 = t2._cache.get(e3.id);
      (r3 == null ? void 0 : r3._flight) && r3._flight === e3._flight && (t2._cache.delete(e3.id), b(t2, r3));
    }
    F(t2, a2), x(t2, r2, a2);
  }
  async function H(t2, e2, r2, n2, i2, a2) {
    let s2 = await D(t2, e2[2], e2[3], [e2[0], e2[1], t2._committed, void 0, i2, r2, a2, n2]);
    if (d(s2)) {
      let r3 = 3 === s2[0] && t2._tx === e2;
      return ((!r3 || s2[1].options.reloadDocument) && I(t2, e2), x(t2, e2[3]), e2[3] = [], r3) ? t2._tx !== e2 ? void I(t2, e2) : void await V(t2, e2, s2) : void 0;
    }
    let u2 = s2[1];
    if (t2._tx === e2 && await _(t2, e2), t2._tx !== e2) {
      I(t2, e2), x(t2, u2), R(t2, s2);
      return;
    }
    let c2 = e2[2], h2 = (0, o.CG)(c2, t2.stores.resolvedLocation.get()), p2 = s2[2];
    await t2.startViewTransition(async () => {
      var _a;
      if (t2._tx === e2 && await _(t2, e2), t2._tx !== e2) {
        I(t2, e2), x(t2, u2), R(t2, s2);
        return;
      }
      let r3 = await t2.startTransition(() => {
        I(t2, e2), function(t3, e3, r4, n3) {
          var _a2, _b, _c, _d;
          let i3 = t3._committed, a3 = t3._lifecycleEnd, s3 = t3._cache;
          for (let t4 of r4)
            t4.preload = false, n3 && (t4._assetEnd = void 0);
          let u3 = l(r4).length, c3 = /* @__PURE__ */ new Map();
          {
            let e4 = Date.now(), n4 = /* @__PURE__ */ new Set();
            for (let t4 = 0; t4 < r4.length; t4++) {
              let e5 = r4[t4];
              (t4 < u3 || "success" === e5.status) && n4.add(e5.id);
            }
            for (let r5 of [...i3, ...s3.values()]) {
              if ("success" !== r5.status || n4.has(r5.id))
                continue;
              let i4 = f(t3, r5);
              i4.options.loader && !(e4 - r5.updatedAt >= (r5.preload ? (_b = (_a2 = i4.options.preloadGcTime) != null ? _a2 : t3.options.defaultPreloadGcTime) != null ? _b : 3e5 : (_d = (_c = i4.options.gcTime) != null ? _c : t3.options.defaultGcTime) != null ? _d : 3e5)) && c3.set(r5.id, s3.get(r5.id) === r5 ? r5 : { ...r5, _flight: void 0, isFetching: false, context: {} });
            }
          }
          e3[3] = [], t3._cache = c3;
          let d2 = t3._lifecycleEnd = (0, o.Qh)(r4);
          F(t3, r4), x(t3, [...s3.values(), ...i3].filter((t4) => t4._flight && c3.get(t4.id) !== t4), r4), (0, o.hy)(t3, i3, r4, a3, d2, e3);
        }(t2, e2, u2, a2), t2._tx === e2 && (t2.emit({ type: "onLoad", ...h2 }), t2._tx === e2 && t2.emit({ type: "onBeforeRouteMount", ...h2 }));
      }, u2);
      t2._tx !== e2 ? R(t2, s2) : ((p2 == null ? void 0 : p2.length) && z(t2, e2, u2, p2, s2[3]).catch(console.error), t2.batch(() => {
        t2.stores.resolvedLocation.set(c2), t2.stores.status.set("idle"), t2._tx === e2 && t2.emit({ type: "onResolved", ...h2 }), r3 && t2._tx === e2 && t2.emit({ type: "onRendered", ...h2 });
      }), t2._tx === e2 && ((_a = t2._commitPromise) == null ? void 0 : _a.resolve(), t2._commitPromise = void 0));
    });
  }
  async function N(t2, e2) {
    var _a, _b;
    let r2, n2 = t2._tx, i2 = t2.stores.resolvedLocation.get(), a2 = i2 != null ? i2 : t2.stores.location.get(), s2 = t2.latestLocation, l2 = t2._pendingLocation, u2 = (l2 == null ? void 0 : l2.href) === s2.href ? (_a = l2._redirects) != null ? _a : 0 : 0, c2 = t2._handoff, d2 = c2 == null ? void 0 : c2[0](), h2 = new AbortController(), f2 = t2._preflight;
    if (t2._preflight = h2, d2 || (c2 == null ? void 0 : c2[1]()), f2 == null ? void 0 : f2.abort(), !h2.signal.aborted) {
      let e3 = (0, o.CG)(s2, i2);
      t2.emit({ type: "onBeforeNavigate", ...e3 }), h2.signal.aborted || t2.emit({ type: "onBeforeLoad", ...e3 });
    }
    if (h2.signal.aborted)
      return void await B(t2, n2);
    let p2 = a2.href === s2.href, g2 = h2, m2 = t2.matchRoutes(s2, { _controller: h2 });
    w(m2);
    let v2 = d2 ? c2[1](m2) : void 0;
    if (v2 ? g2 = d2 : d2 == null ? void 0 : d2.abort(), h2.signal.aborted) {
      x(t2, m2), await B(t2, n2);
      return;
    }
    t2._preflight = void 0;
    let y2 = () => H(t2, C2, p2, () => O(t2, C2), e2 == null ? void 0 : e2.sync, v2), b2 = (e2 == null ? void 0 : e2.sync) ? new Promise((t3) => r2 = t3) : Promise.resolve().then(y2), C2 = [g2, u2, s2, m2, Date.now(), b2.then(() => B(t2, C2))];
    if (t2._tx = C2, n2) {
      for (let e3 of t2.stores.matches.get()) {
        if (t2._tx !== C2)
          break;
        e3.isFetching && k(t2, e3, false);
      }
      n2[0].abort(), x(t2, n2[3], C2[3], true);
    }
    if (t2._tx !== C2) {
      x(t2, C2[3]), C2[3] = [], r2 == null ? void 0 : r2(), await B(t2, C2);
      return;
    }
    t2.batch(() => {
      t2.stores.status.set("pending"), t2.stores.location.set(s2);
    }), !v2 && (t2._committed.length || ((_b = m2[0]) == null ? void 0 : _b.status) === "success" || m2.some((t3) => t3._notFound)) || O(t2, C2), r2 == null ? void 0 : r2(y2()), await C2[5];
  }
  async function U(t2, e2) {
    var _a;
    let r2 = t2.buildLocation(e2);
    for (let e3 = 0; ; e3++) {
      let i2, o2, a2, s2 = t2._committed, l2 = new AbortController();
      try {
        try {
          i2 = t2.matchRoutes(r2, { _controller: l2 }), w(i2), o2 = ((_a = t2._preloads) != null ? _a : t2._preloads = /* @__PURE__ */ new Map()).set(l2, i2), a2 = await D(t2, r2, i2, [l2, e3, s2, true]);
        } finally {
          o2 && (o2 = o2.delete(l2), x(t2, i2)), l2.abort();
        }
        if (!d(a2))
          return a2[1];
        if (!o2 || a2.length < 3)
          return;
        r2 = a2[2];
      } catch (t3) {
        (0, n.c)(t3) || console.error(t3);
        return;
      }
    }
  }
}, Um(t, e, r) {
  function n() {
    let t2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
    if (t2.isNotFound = true, t2.throw)
      throw t2;
    return t2;
  }
  function i(t2) {
    return (t2 == null ? void 0 : t2.isNotFound) === true;
  }
  r.d(e, { c: () => i, m: () => n });
}, Ct(t, e, r) {
  var n = r("nH");
  function i(t2) {
    return t2.replace(/\/{2,}/g, "/");
  }
  function o(t2) {
    return "/" === t2 ? t2 : t2.replace(/^\/+/, "");
  }
  function a(t2) {
    let e2 = t2.length;
    return e2 > 1 && "/" === t2[e2 - 1] ? t2.replace(/\/+$/, "") : t2;
  }
  function s(t2) {
    return a(o(t2));
  }
  function l(t2, e2) {
    return (t2 == null ? void 0 : t2.endsWith("/")) && "/" !== t2 && t2 !== `${e2}/` ? t2.slice(0, -1) : t2;
  }
  function u(t2, e2) {
    let r2, o2, a2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "never", s2 = arguments.length > 3 ? arguments[3] : void 0;
    if (e2.includes("//") && (e2 = i(e2)), e2.startsWith("/"))
      return 1 === e2.length || "preserve" === a2 ? e2 : "always" === a2 ? e2.endsWith("/") ? e2 : `${e2}/` : e2.endsWith("/") ? e2.slice(0, -1) : e2;
    let l2 = "." === e2;
    if (s2) {
      r2 = l2 ? t2 : t2 + "\0" + e2;
      let n2 = s2.get(r2);
      if (n2)
        return n2;
    }
    if (l2)
      o2 = t2.split("/");
    else {
      for (t2.includes("//") && (t2 = i(t2)), o2 = t2.split("/"); o2.length > 1 && "" === (0, n.HV)(o2); )
        o2.pop();
      let r3 = e2.split("/");
      for (let t3 = 0, e3 = r3.length; t3 < e3; t3++) {
        let n2 = r3[t3];
        "" === n2 ? t3 ? t3 === e3 - 1 && o2.push(n2) : o2 = [n2] : ".." === n2 ? o2.length > 1 ? o2.pop() : o2 = [""] : "." === n2 || o2.push(n2);
      }
    }
    o2.length > 1 && ("" === (0, n.HV)(o2) ? "never" === a2 && o2.pop() : "always" === a2 && o2.push(""));
    let u2 = o2.join("/"), c2 = (l2 ? i(u2) : u2) || "/";
    return r2 && s2 && s2.set(r2, c2), c2;
  }
  function c(t2) {
    let e2 = new Map(t2.map((t3) => [encodeURIComponent(t3), t3])), r2 = RegExp([...e2.keys()].join("|").replace(/[.*()]/g, "\\$&"), "g");
    return (t3) => t3.replace(r2, (t4) => {
      var _a;
      return (_a = e2.get(t4)) != null ? _a : t4;
    });
  }
  function d(t2, e2, r2, n2, i2) {
    let o2 = t2.endsWith("/") ? "/" : "", a2 = "";
    for (let t3 of e2) {
      if ("string" == typeof t3) {
        a2 += t3;
        continue;
      }
      let [e3, l2, u2, c2] = t3, d2 = 2 === e3, h = d2 && void 0 !== c2 ? c2 + o2 : c2, f = r2[l2];
      if (3 !== e3 || null != f) {
        var s2;
        if (i2 && (i2[l2] = f, d2 && (i2["*"] = f)), d2 && (null == (s2 = f) || "" === s2)) {
          if ("/" === u2 && !h)
            continue;
          f = "";
        }
        a2 += u2 + function(t4, e4, r3) {
          if ("string" != typeof e4)
            return "" + (e4 != null ? e4 : void 0);
          let n3 = "_splat" === t4;
          if (n3 && (!e4 || /^[a-zA-Z0-9\-._~!/]*$/.test(e4)))
            return e4;
          let i3 = encodeURIComponent(e4);
          return n3 && (i3 = i3.replaceAll("%2F", "/")), r3 ? r3(i3) : i3;
        }(l2, f, n2) + (h || "");
      }
    }
    return a2 + o2 || "/";
  }
  r.d(e, { UC: () => l, cg: () => s, gx: () => a, kM: () => c, o1: () => u, p1: () => o, ts: () => i, xv: () => d });
}, kH(t, e, r) {
  function n(t2) {
    t2.statusCode = t2.statusCode || t2.code || 307;
    let e2 = new Headers(t2.headers);
    t2.href && null === e2.get("Location") && e2.set("Location", t2.href);
    let r2 = new Response(null, { status: t2.statusCode, headers: e2 });
    if (r2.options = t2, t2.throw)
      throw r2;
    return r2;
  }
  function i(t2) {
    return t2 instanceof Response && !!t2.options;
  }
  r.d(e, { N6: () => i, V2: () => n });
}, wO(t, e, r) {
  r.d(e, {}, { n: "__root__" });
}, zo(t, e, r) {
  let n;
  r.d(e, { rm: () => F, CG: () => D, Qh: () => I, hy: () => _ });
  var i, o = r("nH"), a = r("Ct");
  function s(t2) {
    let e2, r2, n2 = /* @__PURE__ */ new Map();
    return { get(t3) {
      let e3 = n2.get(t3);
      if (e3)
        return e3.visited = true, e3.value;
    }, set(i2, o2) {
      let a2 = n2.get(i2);
      if (a2) {
        a2.value = o2;
        return;
      }
      if (n2.size >= t2) {
        let t3 = e2 == null ? void 0 : e2.next().value;
        for (; !t3 || t3.visited; )
          t3 ? t3.visited = false : e2 = n2.values(), t3 = e2.next().value;
        t3 === r2 && (e2 = void 0), n2.delete(t3.key);
      }
      let s2 = { key: i2, value: o2, visited: false };
      r2 = s2, n2.set(i2, s2);
    }, clear() {
      n2.clear(), e2 = void 0, r2 = void 0;
    } };
  }
  var l = r("y3");
  function u(t2, e2, r2, n2, i2, a2) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n;
    let s2, l2 = r2, u2 = (_a = e2.fullPath) != null ? _a : e2.from, c2 = e2.options, h2 = u2.length, f2 = u2.endsWith("/") ? h2 - 1 : h2, p2 = (_b = c2 == null ? void 0 : c2.caseSensitive) != null ? _b : t2, g2 = (_d = (_c = c2 == null ? void 0 : c2.params) == null ? void 0 : _c.parse) != null ? _d : c2 == null ? void 0 : c2.parseParams, m2 = a2 ? r2 - 1 : 0;
    if (!n2 || u2.includes("$")) {
      s2 = (_e = a2 == null ? void 0 : a2.slice()) != null ? _e : [];
      let t3 = (0, o.HV)(s2);
      t3 && "string" != typeof t3 && 2 === t3[0] && (s2[s2.length - 1] = [t3[0], t3[1], t3[2], void 0 === t3[3] ? void 0 : t3[3] + u2.substring(r2 - ("/" === u2[r2 - 2] ? 2 : 1), f2)], m2 = h2);
    }
    for (; l2 < h2; ) {
      let t3, e3 = l2, r3 = u2.indexOf("/", e3), o2 = -1 === r3 ? h2 : r3, a3 = function(t4, e4, r4) {
        let n3 = t4.slice(e4, r4);
        if (36 === n3.charCodeAt(0))
          return 1 === n3.length ? [2, "_splat", "", void 0] : [1, n3.slice(1), "", ""];
        let i3 = n3.indexOf("{");
        if (i3 >= 0) {
          let o3 = n3.indexOf("}", i3), a4 = 45 === n3.charCodeAt(i3 + 1), s3 = i3 + (a4 ? 3 : 2);
          if (o3 >= 0 && 36 === n3.charCodeAt(s3 - 1) && (!a4 || s3 < o3)) {
            let l3 = n3.slice(s3, o3);
            return [a4 ? 3 : l3 ? 1 : 2, l3 || "_splat", n3.slice(0, i3), t4.slice(e4 + o3 + 1, l3 ? r4 : t4.length)];
          }
        }
        return n3;
      }(u2, e3, o2);
      if (l2 = o2 + 1, "string" == typeof a3) {
        let e4;
        if (!n2)
          continue;
        let r4 = a3;
        p2 ? e4 = (_f = n2.static) != null ? _f : n2.static = /* @__PURE__ */ new Map() : (r4 = a3.toLowerCase(), e4 = (_g = n2.staticInsensitive) != null ? _g : n2.staticInsensitive = /* @__PURE__ */ new Map());
        let i3 = e4.get(r4);
        if (i3)
          t3 = i3;
        else {
          let i4 = d(n2);
          t3 = i4, e4.set(r4, i4);
        }
      } else {
        let r4 = a3[0], c3 = a3[2], v3 = (_h = a3[3]) != null ? _h : "";
        if (2 === r4 && (l2 = (o2 = h2) + 1), s2 && m2 < o2 && (m2 < e3 - 1 && s2.push(u2.slice(m2, e3 - 1)), a3[2] = "/" + c3, 2 === r4 && void 0 !== a3[3] && f2 < h2 && (a3[3] = v3.slice(0, -1)), s2.push(a3), m2 = o2), !n2)
          continue;
        let y3 = p2 && !!(c3 || v3);
        p2 || (c3 = c3.toLowerCase(), v3 = v3.toLowerCase());
        let b2 = 1 === r4 ? (_i = n2.dynamic) != null ? _i : n2.dynamic = [] : 3 === r4 ? (_j = n2.optional) != null ? _j : n2.optional = [] : (_k = n2.wildcard) != null ? _k : n2.wildcard = [], x2 = 2 !== r4 && !g2 && b2.find((t4) => !t4.parse && t4.caseSensitive === y3 && t4.prefix === c3 && t4.suffix === v3);
        if (x2)
          t3 = x2;
        else {
          let e4 = d(n2, r4, y3, c3, v3);
          t3 = e4, b2.push(e4), 2 === b2.length && (i2 == null ? void 0 : i2.push(b2));
        }
      }
      n2 = t3;
    }
    s2 && m2 < f2 && s2.push(u2.slice(m2, f2));
    let v2 = s2 == null ? void 0 : s2.slice();
    if (!n2)
      return v2;
    if (g2 && e2.children && !e2.isRoot && e2.id && 95 === e2.id.charCodeAt(e2.id.lastIndexOf("/") + 1)) {
      let t3 = d(n2, 5);
      ((_l = n2.pathless) != null ? _l : n2.pathless = []).push(t3), n2 = t3;
    }
    let y2 = (e2.path || !e2.children) && !e2.isRoot;
    if (y2 && f2 < h2) {
      let t3 = d(n2, 4);
      n2.index = t3, n2 = t3;
    }
    return n2.parse = g2 != null ? g2 : null, n2.priority = (_n = (_m = c2 == null ? void 0 : c2.params) == null ? void 0 : _m.priority) != null ? _n : 0, !n2.route && (n2.data = v2, y2 && (n2.route = e2)), [n2, l2, v2];
  }
  function c(t2, e2) {
    if (t2.parse && !e2.parse)
      return -1;
    if (!t2.parse && e2.parse)
      return 1;
    if (t2.parse && e2.parse && (t2.priority || e2.priority))
      return e2.priority - t2.priority;
    if (t2.prefix && e2.prefix && t2.prefix !== e2.prefix) {
      if (t2.prefix.startsWith(e2.prefix))
        return -1;
      if (e2.prefix.startsWith(t2.prefix))
        return 1;
    }
    if (t2.suffix && e2.suffix && t2.suffix !== e2.suffix) {
      if (t2.suffix.endsWith(e2.suffix))
        return -1;
      if (e2.suffix.endsWith(t2.suffix))
        return 1;
    }
    return t2.prefix && !e2.prefix ? -1 : !t2.prefix && e2.prefix ? 1 : t2.suffix && !e2.suffix ? -1 : !t2.suffix && e2.suffix ? 1 : t2.caseSensitive && !e2.caseSensitive ? -1 : !t2.caseSensitive && e2.caseSensitive ? 1 : 0;
  }
  function d(t2) {
    let e2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, r2 = arguments.length > 2 ? arguments[2] : void 0, n2 = arguments.length > 3 ? arguments[3] : void 0, i2 = arguments.length > 4 ? arguments[4] : void 0;
    return { kind: e2, depth: t2 ? t2.depth + 1 : 0, pathless: null, index: null, static: null, staticInsensitive: null, dynamic: null, optional: null, wildcard: null, route: null, data: void 0, parent: t2, parse: null, priority: 0, caseSensitive: r2, prefix: n2, suffix: i2 };
  }
  function h(t2, e2) {
    let r2 = arguments.length > 2 && void 0 !== arguments[2] && arguments[2], n2 = t2.split("/"), i2 = function(t3, e3, r3, n3) {
      var _a;
      if ("/" === t3 && r3.index)
        return { node: r3.index, skipped: 0 };
      let i3 = !(0, o.HV)(e3), a3 = i3 && "/" !== t3, s2 = e3.length - !!i3, l2 = [{ node: r3, index: 1, skipped: 0, statics: 0, dynamics: 0, optionals: 0 }], u2 = null, c2 = null;
      for (; l2.length; ) {
        let r4, i4 = l2.pop(), { node: o2, index: f2, skipped: p2, statics: v2, dynamics: y2, optionals: b2 } = i4, { extract: x2, rawParams: w2 } = i4;
        if (2 === o2.kind && o2.route && !m(c2, i4))
          continue;
        if (o2.parse) {
          if (!g(t3, e3, i4))
            continue;
          w2 = i4.rawParams, x2 = i4.extract;
        }
        n3 && o2.route && 4 !== o2.kind && m(u2, i4) && (u2 = i4);
        let k2 = f2 === s2;
        if (k2 && (o2.route && (!a3 || 4 === o2.kind || 2 === o2.kind) && m(c2, i4) && (c2 = i4), !o2.optional && !o2.wildcard && !o2.index && !o2.pathless))
          continue;
        let C2 = k2 ? void 0 : e3[f2];
        if (k2 && o2.index) {
          let r5 = { node: o2.index, index: f2, skipped: p2, statics: v2, dynamics: y2, optionals: b2, extract: x2, rawParams: w2 }, n4 = true;
          if (o2.index.parse && !g(t3, e3, r5) && (n4 = false), n4) {
            var d2, h2;
            if (!y2 && !b2 && !p2 && (d2 = v2, h2 = s2, d2 === 2 ** (h2 - 1) - 1))
              return r5;
            m(c2, r5) && (c2 = r5);
          }
        }
        if (o2.wildcard)
          for (let t4 = o2.wildcard.length - 1; t4 >= 0; t4--) {
            let n4 = o2.wildcard[t4], { prefix: i5, suffix: a4 } = n4;
            if (!i5 || !k2 && (n4.caseSensitive ? C2 : r4 != null ? r4 : r4 = C2.toLowerCase()).startsWith(i5)) {
              if (a4) {
                if (k2)
                  continue;
                let t5 = e3.slice(f2).join("/"), r5 = t5.slice(-a4.length);
                if ((n4.caseSensitive ? r5 : r5.toLowerCase()) !== a4 || t5.length - a4.length < i5.length)
                  continue;
              }
              l2.push({ node: n4, index: s2, skipped: p2, statics: v2, dynamics: y2, optionals: b2, extract: x2, rawParams: w2 });
            }
          }
        if (o2.optional) {
          let t4 = p2 | 1 << o2.depth + 1;
          for (let e4 = o2.optional.length - 1; e4 >= 0; e4--) {
            let r5 = o2.optional[e4];
            l2.push({ node: r5, index: f2, skipped: t4, statics: v2, dynamics: y2, optionals: b2, extract: x2, rawParams: w2 });
          }
          if (!k2)
            for (let t5 = o2.optional.length - 1; t5 >= 0; t5--) {
              let e4 = o2.optional[t5], { prefix: n4, suffix: i5 } = e4;
              if (n4 || i5) {
                let t6 = e4.caseSensitive ? C2 : r4 != null ? r4 : r4 = C2.toLowerCase();
                if (n4 && !t6.startsWith(n4) || i5 && t6.indexOf(i5, t6.length - i5.length) < n4.length)
                  continue;
              }
              l2.push({ node: e4, index: f2 + 1, skipped: p2, statics: v2, dynamics: y2, optionals: b2 + function(t6, e5) {
                return 2 ** (t6 - e5 - 1);
              }(s2, f2), extract: x2, rawParams: w2 });
            }
        }
        if (!k2 && o2.dynamic && C2)
          for (let t4 = o2.dynamic.length - 1; t4 >= 0; t4--) {
            let e4 = o2.dynamic[t4], { prefix: n4, suffix: i5 } = e4;
            if (n4 || i5) {
              let t5 = e4.caseSensitive ? C2 : r4 != null ? r4 : r4 = C2.toLowerCase();
              if (n4 && !t5.startsWith(n4) || i5 && t5.indexOf(i5, t5.length - i5.length) < n4.length)
                continue;
            }
            l2.push({ node: e4, index: f2 + 1, skipped: p2, statics: v2, dynamics: y2 + function(t5, e5) {
              return 2 ** (t5 - e5 - 1);
            }(s2, f2), optionals: b2, extract: x2, rawParams: w2 });
          }
        if (!k2 && o2.staticInsensitive) {
          let t4 = o2.staticInsensitive.get(r4 != null ? r4 : r4 = C2.toLowerCase());
          t4 && l2.push({ node: t4, index: f2 + 1, skipped: p2, statics: v2 + function(t5, e4) {
            return 2 ** (t5 - e4 - 1);
          }(s2, f2), dynamics: y2, optionals: b2, extract: x2, rawParams: w2 });
        }
        if (!k2 && o2.static) {
          let t4 = o2.static.get(C2);
          t4 && l2.push({ node: t4, index: f2 + 1, skipped: p2, statics: v2 + function(t5, e4) {
            return 2 ** (t5 - e4 - 1);
          }(s2, f2), dynamics: y2, optionals: b2, extract: x2, rawParams: w2 });
        }
        if (o2.pathless)
          for (let t4 = o2.pathless.length - 1; t4 >= 0; t4--) {
            let e4 = o2.pathless[t4];
            l2.push({ node: e4, index: f2, skipped: p2, statics: v2, dynamics: y2, optionals: b2, extract: x2, rawParams: w2 });
          }
      }
      if (c2)
        return c2;
      if (n3 && u2) {
        let r4 = u2.index;
        for (let t4 = 0; t4 < u2.index; t4++)
          r4 += e3[t4].length;
        let n4 = r4 === t3.length ? "/" : t3.slice(r4);
        return (_a = u2.rawParams) != null ? _a : u2.rawParams = /* @__PURE__ */ Object.create(null), u2.rawParams["**"] = decodeURIComponent(n4), u2;
      }
      return null;
    }(t2, n2, e2, r2);
    if (!i2)
      return null;
    let [a2] = f(t2, n2, i2);
    return { route: i2.node.route, rawParams: a2 };
  }
  function f(t2, e2, r2) {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    let n2 = function(t3) {
      let e3 = Array(t3.depth + 1);
      do
        e3[t3.depth] = t3, t3 = t3.parent;
      while (t3);
      return e3;
    }(r2.node), i2 = r2.node.data && function(t3) {
      let e3 = t3.names;
      if (e3)
        return e3;
      let r3 = [];
      for (let e4 of t3)
        "string" != typeof e4 && r3.push(e4[1]);
      return t3.names = r3;
    }(r2.node.data), o2 = /* @__PURE__ */ Object.create(null), a2 = (_b = (_a = r2.extract) == null ? void 0 : _a.part) != null ? _b : 0, s2 = (_d = (_c = r2.extract) == null ? void 0 : _c.node) != null ? _d : 0, l2 = (_f = (_e = r2.extract) == null ? void 0 : _e.path) != null ? _f : 0, u2 = (_h = (_g = r2.extract) == null ? void 0 : _g.param) != null ? _h : 0;
    for (; s2 < n2.length; a2++, s2++, l2++) {
      let c2 = n2[s2];
      if (4 === c2.kind)
        break;
      if (5 === c2.kind) {
        a2--, l2--;
        continue;
      }
      let d2 = e2[a2], h2 = l2;
      if (d2 && (l2 += d2.length), 1 === c2.kind || 3 === c2.kind) {
        let t3 = i2[u2++];
        if (3 === c2.kind && r2.skipped & 1 << s2) {
          a2--, l2 = h2 - 1;
          continue;
        }
        let e3 = c2.suffix || c2.prefix ? d2.substring(c2.prefix.length, d2.length - c2.suffix.length) : d2;
        (e3 || 1 === c2.kind) && (o2[t3] = decodeURIComponent(e3));
      } else if (2 === c2.kind) {
        let e3 = decodeURIComponent(t2.substring(h2 + c2.prefix.length, t2.length - c2.suffix.length));
        o2["*"] = e3, o2._splat = e3;
        break;
      }
    }
    return r2.rawParams && Object.assign(o2, r2.rawParams), [o2, { part: a2, node: s2, path: l2, param: u2 }];
  }
  function p(t2) {
    let e2 = [t2];
    for (; t2.parentRoute; )
      e2.push(t2 = t2.parentRoute);
    return e2.reverse(), e2;
  }
  function g(t2, e2, r2) {
    let n2, i2;
    try {
      [n2, i2] = f(t2, e2, r2);
    } catch {
      return null;
    }
    if (r2.rawParams = n2, r2.extract = i2, !r2.node.parse)
      return true;
    try {
      if (false === r2.node.parse(n2))
        return null;
    } catch {
    }
    return true;
  }
  function m(t2, e2) {
    return !t2 || e2.statics > t2.statics || e2.statics === t2.statics && (e2.dynamics > t2.dynamics || e2.dynamics === t2.dynamics && (e2.optionals > t2.optionals || e2.optionals === t2.optionals && ((4 === e2.node.kind) > (4 === t2.node.kind) || 4 === e2.node.kind == (4 === t2.node.kind) && e2.node.depth > t2.node.depth)));
  }
  var v = r("Um"), y = r("Gm");
  function b(t2) {
    return t2 ? "false" !== t2 && ("true" === t2 || (0 * t2 == 0 && +t2 + "" === t2 ? +t2 : t2)) : "";
  }
  let x = /^(?:\s|["[{\d-]|fa|nu|tr)/, w = (n = (i = JSON.parse) === JSON.parse, (t2) => {
    "?" === t2[0] && (t2 = t2.slice(1));
    let e2 = function(t3) {
      let e3 = new URLSearchParams(t3), r2 = /* @__PURE__ */ Object.create(null);
      for (let [t4, n2] of e3.entries()) {
        let e4 = r2[t4];
        null == e4 ? r2[t4] = b(n2) : Array.isArray(e4) ? e4.push(b(n2)) : r2[t4] = [e4, b(n2)];
      }
      return r2;
    }(t2);
    for (let t3 in e2) {
      let r2 = e2[t3];
      if ("string" == typeof r2) {
        if (n && !x.test(r2))
          continue;
        try {
          e2[t3] = i(r2);
        } catch (t4) {
        }
      }
    }
    return e2;
  }), k = /* @__PURE__ */ function(t2, e2) {
    let r2 = e2 === JSON.parse;
    function n2(n3) {
      if (n3 && "object" == typeof n3)
        try {
          return t2(n3);
        } catch (t3) {
        }
      else if (e2 && "string" == typeof n3) {
        if (r2 && !x.test(n3))
          return n3;
        try {
          return e2(n3), t2(n3);
        } catch (t3) {
        }
      }
      return n3;
    }
    return (t3) => {
      let e3 = function(t4) {
        let e4, r3 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : String;
        for (let n3 in t4) {
          let i2 = t4[n3];
          void 0 !== i2 && (e4 || (e4 = new URLSearchParams())).set(n3, r3(i2));
        }
        return e4 ? e4.toString() : "";
      }(t3, n2);
      return e3 ? `?${e3}` : "";
    };
  }(JSON.stringify, JSON.parse);
  var C = r("wO"), S = r("kH"), E = r("e3");
  function M(t2, e2) {
    var _a;
    let r2 = (_a = t2 == null ? void 0 : t2.input) == null ? void 0 : _a.call(t2, { url: e2 });
    if (r2) {
      if ("string" == typeof r2)
        return new URL(r2);
      else if (r2 instanceof URL)
        return r2;
    }
    return e2;
  }
  function P(t2, e2) {
    var _a;
    let r2 = (_a = t2 == null ? void 0 : t2.output) == null ? void 0 : _a.call(t2, { url: e2 });
    if (r2) {
      if ("string" == typeof r2)
        return new URL(r2);
      else if (r2 instanceof URL)
        return r2;
    }
    return e2;
  }
  var R = r("jP"), L = r("dv");
  function T(t2, e2) {
    return "http:" !== t2.protocol && "https:" !== t2.protocol || t2.origin !== e2 || !!t2.username || !!t2.password;
  }
  function A(t2) {
    return t2.pathname + t2.search + t2.hash;
  }
  function j(t2) {
    var _a, _b;
    return t2.options.loader || t2.options.beforeLoad || t2.lazyFn || ((_a = t2.options.component) == null ? void 0 : _a.preload) || ((_b = t2.options.pendingComponent) == null ? void 0 : _b.preload);
  }
  function D(t2, e2) {
    return { fromLocation: e2, toLocation: t2, pathChanged: (e2 == null ? void 0 : e2.pathname) !== t2.pathname, hrefChanged: (e2 == null ? void 0 : e2.href) !== t2.href, hashChanged: (e2 == null ? void 0 : e2.hash) !== t2.hash };
  }
  function O(t2) {
    let { key: e2, __TSR_key: r2, __TSR_index: n2, __hashScrollIntoViewOptions: i2, ...o2 } = t2;
    return o2;
  }
  function I(t2) {
    return t2.findIndex((t3) => "error" === t3.status || "notFound" === t3.status || t3._notFound) + 1;
  }
  function _(t2, e2, r2, n2, i2, o2) {
    var _a, _b, _c, _d;
    for (let a2 of (n2 && (e2 = e2.slice(0, n2)), i2 && (r2 = r2.slice(0, i2)), e2)) {
      if (o2 && t2._tx !== o2)
        return;
      r2.some((t3) => t3.routeId === a2.routeId) || ((_b = (_a = t2.routesById[a2.routeId].options).onLeave) == null ? void 0 : _b.call(_a, a2));
    }
    for (let n3 of r2) {
      if (o2 && t2._tx !== o2)
        return;
      (_d = (_c = t2.routesById[n3.routeId].options)[e2.some((t3) => t3.routeId === n3.routeId) ? "onStay" : "onEnter"]) == null ? void 0 : _d.call(_c, n3);
    }
  }
  var F = class {
    constructor(t2, e2) {
      var _a, _b, _c, _d, _e, _f;
      var r2 = this;
      this.tempLocationKey = `${Math.round(1e7 * Math.random())}`, this._scroll = { n: true }, this.subscribers = /* @__PURE__ */ new Set(), this._cache = /* @__PURE__ */ new Map(), this._committed = [], this.startTransition = async (t3) => (t3(), false), this.update = (t3) => {
        var _a2, _b2, _c2;
        let e3 = this.options;
        this.options = { ...e3, ...t3 }, this.isServer = (_b2 = (_a2 = this.options.isServer) != null ? _a2 : false) != null ? _b2 : "u" < typeof document, this.staticLocations = /* @__PURE__ */ new WeakMap(), this.protocolAllowlist = new Set(this.options.protocolAllowlist), (!this.history || this.options.history && this.options.history !== this.history) && (this.options.history ? this.history = this.options.history : this.history = (0, L.zR)()), this.origin = this.options.origin, this.origin || ((window == null ? void 0 : window.origin) && "null" !== window.origin ? this.origin = window.origin : this.origin = "http://localhost");
        let r3 = (_c2 = this.options.basepath) != null ? _c2 : "/", n2 = this.options.rewrite, i2 = this.basepath !== r3 || (e3 == null ? void 0 : e3.rewrite) !== n2 || (e3 == null ? void 0 : e3.caseSensitive) !== this.options.caseSensitive;
        if (i2) {
          var o2;
          let t4, e4, i3, s2, l2;
          this.basepath = r3, this.rewrite = "/" !== r3 && (0, a.cg)(r3) ? (o2 = this.options.caseSensitive, t4 = (0, a.cg)(r3), e4 = `/${t4}`, i3 = o2 ? e4 : e4.toLowerCase(), s2 = `${i3}/`, l2 = { input: (t5) => {
            let { url: r4 } = t5, n3 = o2 ? r4.pathname : r4.pathname.toLowerCase();
            return n3 === i3 ? r4.pathname = "/" : n3.startsWith(s2) && (r4.pathname = r4.pathname.slice(e4.length)), r4;
          }, output: (e5) => {
            let { url: r4 } = e5;
            return r4.pathname = (0, a.ts)(`/${t4}${r4.pathname}`), r4;
          } }, n2 ? { input: (t5) => {
            let { url: e5 } = t5;
            return M(n2, l2.input({ url: e5 }));
          }, output: (t5) => {
            let { url: e5 } = t5;
            return l2.output({ url: P(n2, e5) });
          } } : l2) : n2;
        }
        if (this.history && this.updateLatestLocation(), this.options.routeTree !== this.routeTree) {
          let t4;
          this.routeTree = this.options.routeTree, t4 = this.buildRouteTree(), this.setRoutes(t4);
        }
        if (this.stores)
          i2 && this.stores.location.set(this.latestLocation);
        else if (this.latestLocation) {
          let t4 = this.getStoreConfig(this);
          this.batch = t4.batch, this.stores = (0, R.qD)(this.latestLocation, t4), (0, y.j1)(this);
        }
      }, this.updateLatestLocation = () => {
        this.latestLocation = this.parseLocation(this.history.location, this.latestLocation);
      }, this.buildRouteTree = () => {
        let t3 = function(t4) {
          let e3 = arguments.length > 1 && void 0 !== arguments[1] && arguments[1], r3 = d(), n2 = [], i2 = {}, o2 = {}, h2 = 0;
          for (let s2 of (!function t5(r4, s3, c2, d2) {
            if (r4.init(h2), r4.id in i2 && (0, l.V)(), i2[r4.id] = r4, 0 !== h2 && r4.path) {
              let t6 = (0, a.gx)(r4.fullPath);
              (!o2[t6] || r4.fullPath.endsWith("/")) && (o2[t6] = r4);
            }
            h2++;
            let [f2, p2, g2] = u(e3, r4, s3, c2, n2, d2);
            if (r4._interpolation = g2, r4.children)
              for (let e4 of r4.children)
                t5(e4, p2, f2, g2);
          }(t4, 1, r3), n2))
            s2.sort(c);
          return { processedTree: { segmentTree: r3, singleCache: s(1e3), matchCache: s(1e3), flatCache: null, masksTree: null }, routesById: i2, routesByPath: o2 };
        }(this.routeTree, this.options.caseSensitive);
        return this.options.routeMasks && function(t4, e3) {
          let r3 = d(), n2 = [];
          for (let e4 of t4)
            !function t5(e5, r4, i2, o2) {
              let [a2, s2, l2] = u(false, e5, r4, i2, n2, o2);
              if (e5.children)
                for (let r5 of e5.children)
                  t5(r5, s2, a2, l2);
            }(e4, 1, r3);
          for (let t5 of n2)
            t5.sort(c);
          e3.masksTree = r3, e3.flatCache = s(1e3);
        }(this.options.routeMasks, t3.processedTree), { ...t3, resolvePathCache: s(1e3) };
      }, this.subscribe = (t3, e3) => {
        let r3 = { eventType: t3, fn: e3 };
        return this.subscribers.add(r3), () => {
          this.subscribers.delete(r3);
        };
      }, this.emit = (t3) => {
        for (let e3 of this.subscribers)
          if (e3.eventType === t3.type)
            try {
              e3.fn(t3);
            } catch (t4) {
              console.error(t4);
            }
      }, this.parseLocation = (t3, e3) => {
        let r3 = (t4, r4) => {
          let { pathname: n3, search: i3, hash: a3, href: s2 } = t4;
          if (!this.rewrite && !/[ \x00-\x1f\x7f\u0080-\uffff]/.test(n3)) {
            let t5 = this.options.parseSearch(i3), s3 = this.options.stringifySearch(t5);
            return { href: n3 + s3 + a3, publicHref: n3 + s3 + a3, pathname: (0, o.q0)(n3), external: false, searchStr: s3, search: (0, o.Ey)(e3 == null ? void 0 : e3.search, t5), hash: (0, o.q0)(a3.slice(1)), state: (0, o.BH)(e3 == null ? void 0 : e3.state, r4) };
          }
          let l2 = M(this.rewrite, new URL(s2, this.origin)), u2 = this.options.parseSearch(l2.search), c2 = this.options.stringifySearch(u2);
          return l2.search = c2, { href: l2.href.replace(l2.origin, ""), publicHref: s2, pathname: (0, o.q0)((0, L.y0)(l2.pathname)), external: !!this.rewrite && T(l2, this.origin), searchStr: c2, search: (0, o.Ey)(e3 == null ? void 0 : e3.search, u2), hash: (0, o.q0)(l2.hash.slice(1)), state: (0, o.BH)(e3 == null ? void 0 : e3.state, r4) };
        }, n2 = r3(t3, t3.state), { __tempLocation: i2, __tempKey: a2 } = n2.state;
        if (i2 && (!a2 || a2 === this.tempLocationKey)) {
          let t4 = r3(i2, { ...i2.state, __tempLocation: void 0, key: n2.state.key, __TSR_key: n2.state.__TSR_key });
          return t4.maskedLocation = n2, t4;
        }
        return n2;
      }, this.matchRoutes = (t3, e3, r3) => "string" == typeof t3 ? this.matchRoutesInternal({ pathname: t3, search: e3 }, r3) : this.matchRoutesInternal(t3, e3), this.getMatchedRoutes = (t3) => {
        let e3 = /* @__PURE__ */ Object.create(null), r3 = function(t4, e4) {
          let r4, n2 = arguments.length > 2 && void 0 !== arguments[2] && arguments[2], i2 = n2 ? t4 : `nofuzz\0${t4}`, o2 = e4.matchCache.get(i2);
          if (void 0 !== o2)
            return o2;
          t4 || (t4 = "/");
          try {
            r4 = h(t4, e4.segmentTree, n2);
          } catch (t5) {
            if (t5 instanceof URIError)
              r4 = null;
            else
              throw t5;
          }
          return r4 && (r4.branch = p(r4.route)), e4.matchCache.set(i2, r4), r4;
        }((0, a.gx)(t3), this.processedTree, true);
        return r3 && Object.assign(e3, r3.rawParams), [(r3 == null ? void 0 : r3.branch) || [this.routesById.__root__], e3, r3 == null ? void 0 : r3.route];
      }, this.buildLocation = (t3) => {
        var e3 = this;
        {
          let e4 = this.staticLocations.get(t3);
          if (e4)
            return e4;
        }
        let r3 = false, n2 = function() {
          var _a2, _b2, _c2, _d2, _e2;
          var n3, i3, s2, l2, c2;
          let d2, h2, f2, g2, m2, v2, y2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          if (y2.href) {
            let t4 = (0, L.dy)(y2.href, {});
            y2 = { ...y2, to: M(e3.rewrite, new URL(t4.pathname, e3.origin)).pathname, search: e3.options.parseSearch(t4.search), hash: t4.hash.slice(1) };
          }
          let b2 = t3._fromLocation || e3._pendingLocation || e3.latestLocation, x2 = () => (r3 = true, b2), w2 = () => h2 != null ? h2 : h2 = e3.matchRoutesLightweight(x2()), k2 = y2.to ? `${y2.to}` : ".", C2 = (0, a.o1)("/" === k2[0] ? "" : "path" === y2.unsafeRelative ? x2().pathname : (_a2 = y2.from) != null ? _a2 : w2()[1], k2, e3.options.trailingSlash, e3.resolvePathCache), S2 = e3.routesByPath[(0, a.gx)(C2)], E2 = C2.includes("$");
          if (S2)
            f2 = (_b2 = S2._branch) != null ? _b2 : S2._branch = p(S2);
          else if (E2)
            f2 = [];
          else {
            let [t4, r4, n4] = e3.getMatchedRoutes(C2);
            f2 = t4, e3.options.notFoundRoute && (!n4 || "/" !== n4.path && r4["**"]) && (f2 = [...f2, e3.options.notFoundRoute]);
          }
          let R2 = E2 ? (_c2 = S2 == null ? void 0 : S2._interpolation) != null ? _c2 : u(false, { fullPath: C2 }, 0) : void 0;
          for (let t4 of f2) {
            let e4 = (_e2 = (_d2 = t4.options.params) == null ? void 0 : _d2.stringify) != null ? _e2 : t4.options.stringifyParams;
            if (e4) {
              let t5 = w2()[3];
              if (g2 != null ? g2 : g2 = N(y2.params, t5), !(0, o.xV)(g2))
                break;
              g2 === t5 && (g2 = Object.assign((0, o.Er)(), g2));
              try {
                Object.assign(g2, e4(g2));
              } catch {
              }
            }
          }
          g2 != null ? g2 : g2 = N(y2.params, (n3 = y2.params, i3 = R2, "function" == typeof n3 || i3 && false !== n3 && null !== n3 && (void 0 === n3 || true === n3 || i3.some((t4) => "string" != typeof t4 && !o.$3.call(n3, t4[1])))) ? w2()[3] : U);
          let j2 = t3.leaveParams ? C2 : (0, L.y0)((0, o.q0)(R2 ? (0, a.xv)(C2, R2, g2, e3.pathParamsDecoder) : C2)), D2 = function(t4, e4) {
            var _a3;
            let r4 = [];
            for (let n4 = 0; n4 < t4.length; n4++) {
              let i4 = t4[n4].options;
              if ("search" in i4)
                ((_a3 = i4.search) == null ? void 0 : _a3.middlewares) && r4.push(...i4.search.middlewares);
              else if (i4.preSearchFilters || i4.postSearchFilters) {
                let t5 = (t6) => {
                  let { search: e5, next: r5 } = t6, n5 = r5(i4.preSearchFilters ? i4.preSearchFilters.reduce((t7, e6) => e6(t7), e5) : e5);
                  return i4.postSearchFilters ? i4.postSearchFilters.reduce((t7, e6) => e6(t7), n5) : n5;
                };
                r4.push(t5);
              }
              let o2 = i4.validateSearch;
              if (e4 && o2) {
                let t5 = (t6) => {
                  let { search: e5, next: r5, meta: n5 } = t6, i5 = r5(e5);
                  try {
                    let t7 = H(o2, i5);
                    if (n5 && t7)
                      for (let e6 in t7)
                        e6 in i5 || (n5.defaulted || (n5.defaulted = /* @__PURE__ */ new Map())).set(e6, t7[e6]);
                    return { ...i5, ...t7 };
                  } catch {
                  }
                  return i5;
                };
                r4.push(t5);
              }
            }
            return r4;
          }(f2, t3._includeValidateSearch), O2 = () => {
            var _a3;
            let r4 = w2()[2];
            if (t3._includeValidateSearch && ((_a3 = e3.options.search) == null ? void 0 : _a3.strict)) {
              let t4 = {};
              f2.forEach((e4) => {
                if (e4.options.validateSearch)
                  try {
                    Object.assign(t4, H(e4.options.validateSearch, { ...t4, ...r4 }));
                  } catch {
                  }
              }), r4 = t4;
            }
            return r4;
          }, I2 = D2.length ? (s2 = D2, l2 = O2(), c2 = y2, (d2 = (t4, e4, r4) => {
            if (t4 >= s2.length) {
              if (!c2.search)
                return {};
              if (true === c2.search)
                return e4;
              let t5 = (0, o.Zw)(c2.search, e4);
              return r4 && (r4.explicit = t5), t5;
            }
            return s2[t4]({ search: e4, next: (e5, n4) => {
              if (n4) {
                let n5 = r4 || {};
                return { search: d2(t4 + 1, e5, n5), meta: n5 };
              }
              return d2(t4 + 1, e5, r4);
            }, meta: r4 });
          })(0, l2)) : true === y2.search ? O2() : "function" == typeof y2.search ? y2.search(O2()) : y2.search || U, _2 = e3.options.stringifySearch(I2), F2 = true === y2.hash ? x2().hash : "function" == typeof y2.hash ? y2.hash(x2().hash) : y2.hash || void 0, B2 = F2 ? `#${F2}` : "", V2 = y2.state ? true === y2.state ? x2().state : "function" == typeof y2.state ? y2.state(x2().state) : y2.state : U, z2 = `${j2}${_2}${B2}`, W2 = false;
          if (e3.rewrite) {
            let t4 = new URL(z2, e3.origin), r4 = t4.origin, n4 = P(e3.rewrite, t4);
            m2 = A(t4), T(n4, r4) ? (v2 = n4.href, W2 = true) : v2 = (0, L.y0)(A(n4));
          } else
            v2 = m2 = (0, o.CW)(z2);
          return { publicHref: v2, href: m2, pathname: j2, search: I2, searchStr: _2, state: V2, hash: F2 != null ? F2 : "", external: W2, unmaskOnReload: y2.unmaskOnReload };
        }, i2 = n2(t3);
        if (t3.mask)
          i2.maskedLocation = n2({ from: t3.from, ...t3.mask });
        else if (this.options.routeMasks) {
          let e4 = function(t4, e5) {
            t4 || (t4 = "/");
            let r4 = e5.flatCache.get(t4);
            if (void 0 !== r4)
              return r4;
            let n3 = h(t4, e5.masksTree);
            return e5.flatCache.set(t4, n3), n3;
          }(i2.pathname, this.processedTree);
          if (e4) {
            let r4 = Object.assign((0, o.Er)(), e4.rawParams), { from: a2, params: s2, ...l2 } = e4.route, u2 = N(s2, r4);
            i2.maskedLocation = n2({ from: t3.from, ...l2, params: u2 });
          }
        }
        return !r3 && t3._fromLocation && this.staticLocations.set(t3, i2), i2;
      }, this.commitLocation = async (t3) => {
        var _a2, _b2, _c2, _d2;
        let e3, r3, { viewTransition: n2, ignoreBlocker: i2, ...s2 } = t3, l2 = (_a2 = s2.maskedLocation) != null ? _a2 : s2;
        if (l2.external && 1)
          return B(this, l2.publicHref, { replace: s2.replace, ignoreBlocker: i2 });
        let u2 = (0, a.gx)(this.latestLocation.href) === (0, a.gx)(s2.href) && (0, o.bD)(O(s2.state), O(this.latestLocation.state)), c2 = this._commitPromise, d2 = new Promise((t4) => {
          r3 = t4;
        });
        if (d2.resolve = () => {
          r3(), c2 == null ? void 0 : c2.resolve();
        }, this._commitPromise = d2, u2)
          this.load();
        else {
          let { maskedLocation: t4, hashScrollIntoView: r4, ...o2 } = s2;
          t4 && ((_b2 = (o2 = { ...t4, state: { ...t4.state, __tempKey: void 0, __tempLocation: { ...o2, search: o2.searchStr, state: { ...o2.state, __tempKey: void 0, __tempLocation: void 0, __TSR_key: void 0, key: void 0 } } } }).unmaskOnReload) != null ? _b2 : this.options.unmaskOnReload) && (o2.state.__tempKey = this.tempLocationKey), o2.state = { ...o2.state, __hashScrollIntoViewOptions: (_c2 = r4 != null ? r4 : this.options.defaultHashScrollIntoView) != null ? _c2 : true }, this.shouldViewTransition = n2, e3 = s2.replace ? "REPLACE" : "PUSH", this.history["REPLACE" === e3 ? "replace" : "push"](o2.publicHref, o2.state, { ignoreBlocker: i2 }), this.history.subscribers.size || this.load({ action: { type: e3 } });
        }
        return this._scroll.n = (_d2 = s2.resetScroll) != null ? _d2 : true, this._commitPromise;
      }, this.buildAndCommitLocation = function() {
        let { replace: t3, resetScroll: e3, hashScrollIntoView: n2, viewTransition: i2, ignoreBlocker: o2, ...a2 } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, s2 = r2.buildLocation({ ...a2, _includeValidateSearch: true });
        r2._pendingLocation = s2;
        let l2 = r2.commitLocation({ ...s2, viewTransition: i2, replace: t3, resetScroll: e3, hashScrollIntoView: n2, ignoreBlocker: o2 });
        return queueMicrotask(() => {
          r2._pendingLocation === s2 && (r2._pendingLocation = void 0);
        }), l2;
      }, this.navigate = async (t3) => {
        var _a2;
        let { to: e3, reloadDocument: r3, href: n2, publicHref: i2, ...a2 } = t3, s2 = n2 ? (0, o.Rx)(n2) : void 0;
        if (s2 || r3) {
          if (void 0 !== e3 || !n2) {
            let t4 = this.buildLocation({ to: e3, ...a2 }), r4 = (_a2 = t4.maskedLocation) != null ? _a2 : t4;
            n2 != null ? n2 : n2 = r4.publicHref, i2 != null ? i2 : i2 = r4.publicHref;
          }
          return B(this, !s2 && i2 ? i2 : n2, a2);
        }
        return this.buildAndCommitLocation({ ...a2, href: n2, to: e3, _isNavigate: true });
      }, this.load = async (t3) => {
        this.updateLatestLocation(), (t3 == null ? void 0 : t3.action) && (this._scroll.h = "PUSH" === t3.action.type || "REPLACE" === t3.action.type), await (0, E.j)(this, t3);
      }, this.startViewTransition = (t3) => {
        var _a2, _b2, _c2;
        let e3 = (_a2 = this.shouldViewTransition) != null ? _a2 : this.options.defaultViewTransition;
        if (this.shouldViewTransition = void 0, e3 && "function" == typeof document.startViewTransition) {
          let r3;
          if ("object" == typeof e3 && ((_c2 = (_b2 = window.CSS) == null ? void 0 : _b2.supports) == null ? void 0 : _c2.call(_b2, "selector(:active-view-transition-type(a))"))) {
            let n2 = this.latestLocation, i2 = this.stores.resolvedLocation.get(), o2 = "function" == typeof e3.types ? e3.types(D(n2, i2)) : e3.types;
            if (false === o2)
              return t3();
            r3 = { update: t3, types: o2 };
          } else
            r3 = t3;
          return document.startViewTransition(r3).updateCallbackDone;
        }
        return t3();
      }, this.invalidate = (t3) => {
        var _a2, _b2, _c2;
        let e3 = this._committed, r3 = t3 == null ? void 0 : t3.filter, n2 = this._preloads, i2 = /* @__PURE__ */ new Set(), o2 = (t4) => {
          (!r3 || r3(t4)) && i2.add(t4.id);
        };
        e3.forEach(o2), this._cache.forEach(o2), n2 == null ? void 0 : n2.forEach((t4) => t4.forEach(o2)), (_a2 = this._tx) == null ? void 0 : _a2[3].forEach(o2);
        let a2 = [];
        for (let [t4, e4] of n2 != null ? n2 : [])
          e4.some((t5) => i2.has(t5.id)) && (n2.delete(t4), a2.push(t4));
        let s2 = (e4) => {
          if (i2.has(e4.id)) {
            let r4 = this.routesById[e4.routeId], n3 = { ...e4, invalid: true, ...((t3 == null ? void 0 : t3.forcePending) || "error" === e4.status || "notFound" === e4.status) && j(r4) ? { status: "pending", error: void 0 } : void 0 };
            return e4._flight = void 0, n3;
          }
          return e4;
        };
        for (let [r4, n3] of (this._committed = e3.map(s2), this._cache))
          i2.has(r4) && (n3.invalid = true, (t3 == null ? void 0 : t3.forcePending) && (n3.status = "pending"));
        for (let t4 of i2) {
          let e4 = (_b2 = this._flights) == null ? void 0 : _b2.get(t4);
          (_c2 = this._flights) == null ? void 0 : _c2.delete(t4), e4 && !e4[2] && a2.push(e4[1]);
        }
        for (let t4 of a2)
          t4.abort();
        return this.shouldViewTransition = false, this.load({ sync: t3 == null ? void 0 : t3.sync });
      }, this.resolveRedirect = (t3) => {
        var _a2;
        let e3, r3 = t3.options, n2 = t3.headers.get("Location") || r3.href;
        if (!n2) {
          let t4 = this.buildLocation(r3);
          n2 = ((_a2 = t4.maskedLocation) != null ? _a2 : t4).publicHref || "/";
        }
        if (o.Yh.test(n2) || (e3 = (0, o.Rx)(n2)) && !this.protocolAllowlist.has(e3))
          throw Error("Redirect blocked: unsafe protocol");
        if ("http:" === e3 || "https:" === e3) {
          let t4 = new URL(n2);
          t4.pathname.startsWith("//") ? n2 = t4.href : T(t4, this.origin) || (n2 = A(t4), e3 = void 0);
        }
        return e3 && (r3.reloadDocument = true), r3.href = n2, t3.headers.set("Location", n2), t3;
      }, this.clearCache = (t3) => {
        var _a2;
        let e3 = this._cache, r3 = this._preloads, n2 = t3 == null ? void 0 : t3.filter, i2 = [], o2 = [];
        for (let [t4, r4] of e3)
          (!n2 || n2(r4)) && (o2.push(t4), i2.push(r4));
        let a2 = [];
        for (let [t4, e4] of r3 != null ? r3 : [])
          (!n2 || e4.some(n2)) && (a2.push(t4), i2.push(...e4));
        for (let t4 of o2)
          e3.delete(t4);
        for (let t4 of a2)
          r3.delete(t4);
        for (let t4 of i2) {
          let e4 = t4._flight;
          t4._flight = void 0, !e4 || --e4[2] || (((_a2 = this._flights) == null ? void 0 : _a2.get(t4.id)) === e4 && this._flights.delete(t4.id), a2.push(e4[1]));
        }
        for (let t4 of a2)
          t4.abort();
      }, this.loadRouteChunk = E.tV, this.preloadRoute = (t3) => (0, E.Qy)(this, t3), this.matchRoute = (t3, e3) => {
        var _a2, _b2, _c2, _d2;
        var r3, n2, i2, s2, l2;
        let c2, f2, p2 = { ...t3, to: t3.to ? (0, a.o1)(t3.from || "", t3.to, this.options.trailingSlash, this.resolvePathCache) : void 0, params: t3.params || {}, leaveParams: true }, g2 = this.buildLocation(p2), m2 = "pending" === this.stores.status.get();
        if ((e3 == null ? void 0 : e3.pending) && !m2)
          return false;
        let v2 = ((_a2 = e3 == null ? void 0 : e3.pending) != null ? _a2 : !m2) ? this.latestLocation : this.stores.resolvedLocation.get() || this.stores.location.get(), y2 = (r3 = g2.pathname, n2 = (_b2 = e3 == null ? void 0 : e3.caseSensitive) != null ? _b2 : false, i2 = (_c2 = e3 == null ? void 0 : e3.fuzzy) != null ? _c2 : false, s2 = v2.pathname, l2 = this.processedTree, r3 || (r3 = "/"), s2 || (s2 = "/"), c2 = n2 ? `case\0${r3}` : r3, (f2 = l2.singleCache.get(c2)) || (u(n2, { from: r3 }, 1, f2 = d()), l2.singleCache.set(c2, f2)), h(s2, f2, i2));
        return !!y2 && (!t3.params || !!(0, o.bD)(y2.rawParams, t3.params, true)) && (((_d2 = e3 == null ? void 0 : e3.includeSearch) != null ? _d2 : true) ? !!(0, o.bD)(v2.search, g2.search, true) && y2.rawParams : y2.rawParams);
      }, this.getStoreConfig = e2, ((_a = t2.pathParamsAllowedCharacters) == null ? void 0 : _a.length) && (this.pathParamsDecoder = (0, a.kM)(t2.pathParamsAllowedCharacters)), this.update({ defaultPreloadDelay: 50, defaultPendingMs: 1e3, defaultPendingMinMs: 500, context: void 0, ...t2, caseSensitive: (_b = t2.caseSensitive) != null ? _b : false, notFoundMode: (_c = t2.notFoundMode) != null ? _c : "fuzzy", stringifySearch: (_d = t2.stringifySearch) != null ? _d : k, parseSearch: (_e = t2.parseSearch) != null ? _e : w, protocolAllowlist: (_f = t2.protocolAllowlist) != null ? _f : o.lI }), self.__TSR_ROUTER__ = this;
    }
    isShell() {
      return !!this.options.isShell;
    }
    get state() {
      return this.stores.__store.get();
    }
    setRoutes(t2) {
      Object.assign(this, t2), this.lightweightCache = /* @__PURE__ */ new WeakMap(), this.staticLocations = /* @__PURE__ */ new WeakMap();
      let e2 = this.options.notFoundRoute;
      e2 && (e2.init(99999999999), this.routesById[e2.id] !== e2 && (e2._interpolation = u(false, e2, 0)), this.routesById[e2.id] = e2);
    }
    matchRoutesInternal(t2, e2) {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
      let r2, [n2, i2, s2] = this.getMatchedRoutes(t2.pathname), l2 = n2, u2 = false;
      (s2 ? "/" !== s2.path && i2["**"] : (0, a.gx)(t2.pathname)) && (this.options.notFoundRoute ? l2 = [...l2, this.options.notFoundRoute] : u2 = true);
      let c2 = u2 ? function(t3, e3) {
        if ("root" !== t3) {
          let t4;
          for (let r3 = e3.length - 1; r3 >= 0; r3--) {
            let n3 = e3[r3];
            if (n3.options.notFoundComponent)
              return n3.id;
            t4 || (t4 = n3.children && n3.id);
          }
          if (t4)
            return t4;
        }
        return C.n;
      }(this.options.notFoundMode, l2) : void 0, d2 = Array(l2.length), h2 = this._committed, f2 = (t3, e3) => {
        let r3 = h2[e3];
        return (r3 == null ? void 0 : r3.routeId) === t3.id ? r3 : t3 === this.options.notFoundRoute ? h2.find((e4) => e4.routeId === t3.id) : void 0;
      };
      for (let n3 = 0; n3 < l2.length; n3++) {
        let s3, u3, h3, p2, g2, m2 = l2[n3], y2 = d2[n3 - 1];
        {
          let r3 = (_a = y2 == null ? void 0 : y2.search) != null ? _a : t2.search, n4 = (_b = y2 == null ? void 0 : y2._strictSearch) != null ? _b : void 0;
          try {
            let t3 = (_c = H(m2.options.validateSearch, { ...r3 })) != null ? _c : void 0;
            s3 = { ...r3, ...t3 }, u3 = { ...n4, ...t3 };
          } catch (n5) {
            let t3 = n5;
            if (n5 instanceof V || (t3 = new V(n5.message, { cause: n5 })), e2 == null ? void 0 : e2.throwOnError)
              throw t3;
            s3 = r3, u3 = {}, h3 = t3;
          }
        }
        let b2 = "", x2 = "";
        try {
          x2 = (b2 = (_f = (_e = (_d = m2.options).loaderDeps) == null ? void 0 : _e.call(_d, { search: s3 })) != null ? _f : "") && JSON.stringify(b2) || "";
        } catch (t3) {
          if (e2 == null ? void 0 : e2.throwOnError)
            throw t3;
          h3 != null ? h3 : h3 = t3;
        }
        let w2 = (0, o.Er)(), k2 = m2._interpolation ? (0, a.xv)(m2.fullPath, m2._interpolation, i2, this.pathParamsDecoder, w2) : m2.fullPath, C2 = m2.id + k2 + x2, E2 = f2(m2, n3), M2 = (_g = this._cache.get(C2)) != null ? _g : (E2 == null ? void 0 : E2.id) === C2 ? E2 : void 0;
        if (r2 = (_h = M2 == null ? void 0 : M2._strictParams) != null ? _h : Object.assign(w2, r2), !M2)
          try {
            W(m2, r2);
          } catch (t3) {
            if (p2 = (0, v.c)(t3) || (0, S.N6)(t3) ? t3 : new z(t3.message, { cause: t3 }), e2 == null ? void 0 : e2.throwOnError)
              throw p2;
          }
        let P2 = E2 ? "stay" : "enter";
        if (M2)
          g2 = { ...M2, cause: P2, search: E2 ? (0, o.Ey)(E2.search, s3) : (0, o.Ey)(M2.search, s3), _strictSearch: u3, searchError: h3 };
        else {
          let t3 = j(m2) ? "pending" : "success";
          g2 = { id: C2, ssr: m2.options.ssr, index: n3, routeId: m2.id, params: (_i = E2 == null ? void 0 : E2.params) != null ? _i : r2, _strictParams: r2, pathname: k2, updatedAt: Date.now(), search: E2 ? (0, o.Ey)(E2.search, s3) : s3, _strictSearch: u3, searchError: h3, status: t3, isFetching: false, error: void 0, paramsError: p2, context: {}, abortController: (_j = e2 == null ? void 0 : e2._controller) != null ? _j : new AbortController(), cause: P2, loaderDeps: E2 ? (0, o.BH)(E2.loaderDeps, b2) : b2, invalid: false, preload: false, staticData: m2.options.staticData || {}, fullPath: m2.fullPath };
        }
        let R2 = c2 === m2.id;
        g2._notFound && !R2 && (g2.error = void 0), g2._notFound = R2, d2[n3] = g2;
      }
      for (let t3 = 0; t3 < d2.length; t3++) {
        let n3 = d2[t3];
        n3.params = "stay" === n3.cause ? (0, o.Ey)(n3.params, r2) : r2, (e2 == null ? void 0 : e2._controller) && (n3.context = {});
      }
      return d2;
    }
    matchRoutesLightweight(t2) {
      let e2, r2 = (0, o.HV)(this.stores.ids.get()), n2 = r2 ? this.stores.byRoute.get(r2).get() : void 0, i2 = n2 == null ? void 0 : n2.id, a2 = this.lightweightCache.get(t2);
      if (a2 && a2[0] === i2)
        return a2[1];
      let [s2, l2] = this.getMatchedRoutes(t2.pathname), u2 = (0, o.HV)(s2), c2 = { ...t2.search };
      for (let t3 of s2)
        try {
          Object.assign(c2, H(t3.options.validateSearch, c2));
        } catch {
        }
      if (n2 && n2.routeId === u2.id && n2.pathname === t2.pathname)
        e2 = n2.params;
      else {
        for (let t3 of s2)
          try {
            W(t3, l2);
          } catch {
          }
        e2 = l2;
      }
      let d2 = [s2, u2.fullPath, c2, e2];
      return this.lightweightCache.set(t2, [i2, d2]), d2;
    }
  };
  async function B(t2, e2, r2) {
    var _a, _b;
    let { replace: n2, ignoreBlocker: i2 } = r2;
    if (!(0, o.Rp)(e2, t2.protocolAllowlist)) {
      if (!i2) {
        for (let e3 of t2.history._getBlockers())
          if ((e3 == null ? void 0 : e3.blockerFn) && await e3.blockerFn({ currentLocation: t2.history.location, nextLocation: t2.history.location, action: n2 ? "REPLACE" : "PUSH" }))
            return;
      }
      (_b = (_a = t2.history)._ignoreNextBeforeUnload) == null ? void 0 : _b.call(_a, e2), n2 ? window.location.replace(e2) : window.location.href = e2;
    }
  }
  var V = class extends Error {
  }, z = class extends Error {
  };
  function H(t2, e2) {
    if (null == t2)
      return {};
    if ("~standard" in t2) {
      let r2 = t2["~standard"].validate(e2);
      if (r2 instanceof Promise)
        throw new V("Async validation not supported");
      if (r2.issues)
        throw new V(JSON.stringify(r2.issues, void 0, 2), { cause: r2 });
      return r2.value;
    }
    return "parse" in t2 ? t2.parse(e2) : "function" == typeof t2 ? t2(e2) : {};
  }
  function N(t2, e2) {
    if (void 0 === t2 || true === t2)
      return e2;
    let r2 = /* @__PURE__ */ Object.create(null);
    return false === t2 || null === t2 ? r2 : "function" == typeof t2 ? (Object.assign(r2, e2), Object.assign(r2, t2(r2))) : Object.assign(r2, e2, t2);
  }
  let U = Object.freeze({});
  function W(t2, e2) {
    var _a, _b;
    let r2 = (_b = (_a = t2.options.params) == null ? void 0 : _a.parse) != null ? _b : t2.options.parseParams;
    r2 && Object.assign(e2, r2(e2));
  }
}, Gm(t, e, r) {
  let n = function() {
    try {
      return sessionStorage;
    } catch {
      return;
    }
  }(), i = function() {
    try {
      return JSON.parse((n == null ? void 0 : n.getItem("tsr-scroll-restoration-v1_3")) || "{}");
    } catch {
      return {};
    }
  }(), o = "data-scroll-restoration-id", a = (t2) => t2.state.__TSR_key || t2.href;
  function s(t2) {
    let e2, r2 = t2.getAttribute(o);
    if (r2)
      return `[${o}="${r2}"]`;
    let n2 = "", i2 = t2;
    for (; e2 = i2.parentNode; ) {
      let t3 = 1, r3 = i2;
      for (; r3 = r3.previousElementSibling; )
        t3++;
      let o2 = `${i2.localName}:nth-child(${t3})`;
      n2 = n2 ? `${o2} > ${n2}` : o2, i2 = e2;
    }
    return n2;
  }
  function l(t2, e2) {
    var _a;
    let r2 = i[(e2.getKey || a)(t2.latestLocation)];
    if (!r2)
      return;
    if (e2.id)
      return r2[`[${o}="${e2.id}"]`];
    let n2 = (_a = e2.getElement) == null ? void 0 : _a.call(e2);
    if (n2)
      return r2[n2 === window ? c : s(n2)];
  }
  let u = false, c = "window";
  function d(t2) {
    try {
      return "function" == typeof t2 ? t2() : document.querySelector(t2);
    } catch {
    }
  }
  function h(t2) {
    let e2 = /* @__PURE__ */ new Set();
    for (let r2 of t2) {
      if (r2 === c)
        continue;
      let t3 = d(r2);
      t3 && e2.add(t3);
    }
    return e2;
  }
  function f(t2, e2) {
    let r2 = e2 != null ? e2 : t2.options.scrollRestoration, o2 = t2._scroll;
    r2 && (o2.e = true);
    let l2 = t2.options.getScrollRestorationKey || a, f2 = /* @__PURE__ */ new Set(), p = (t3) => {
      let e3 = i[t3] || (i[t3] = {});
      for (let t4 of f2)
        t4 === document ? e3[c] = { scrollX, scrollY } : t4.isConnected && (e3[s(t4)] = { scrollX: t4.scrollLeft, scrollY: t4.scrollTop });
    };
    r2 && !o2.s && (o2.s = true, u = false, history.scrollRestoration = "manual", document.addEventListener("scroll", (t3) => {
      u || f2.add(t3.target);
    }, true), t2.subscribe("onBeforeLoad", (t3) => {
      t3.fromLocation && p(l2(t3.fromLocation)), f2.clear();
    }), addEventListener("pagehide", () => {
      var _a;
      history.scrollRestoration = "auto", p(l2((_a = t2.stores.resolvedLocation.get()) != null ? _a : t2.stores.location.get()));
      try {
        n == null ? void 0 : n.setItem("tsr-scroll-restoration-v1_3", JSON.stringify(i));
      } catch {
      }
    }), addEventListener("pageshow", (t3) => {
      t3.persisted && (history.scrollRestoration = "manual");
    })), o2.r || (o2.r = true, t2.subscribe("onRendered", (e3) => {
      var _a, _b, _c;
      let r3, n2 = t2.options.scrollRestorationBehavior, a2 = t2.options.scrollToTopSelectors, s2 = o2.n, p2 = o2.h;
      if (f2.clear(), o2.n = true, o2.h = false, "function" == typeof t2.options.scrollRestoration && !t2.options.scrollRestoration({ location: t2.latestLocation }))
        return;
      let g = l2(e3.toLocation), m = e3.fromLocation && l2(e3.fromLocation);
      if (o2.e && m && m !== g) {
        let t3 = i[m];
        if (t3) {
          let e4 = i[g];
          for (let n3 in t3) {
            if (n3 === c) {
              if (s2)
                continue;
            } else {
              let t4 = d(n3);
              if (!t4 || s2 && a2 && (r3 != null ? r3 : r3 = h(a2)).has(t4))
                continue;
            }
            e4 || (e4 = i[g] = {}), (_a = e4[n3]) != null ? _a : e4[n3] = t3[n3];
          }
        }
      }
      u = true;
      try {
        let t3 = e3.toLocation.hash, l3 = (_b = e3.toLocation.state.__hashScrollIntoViewOptions) != null ? _b : true, u2 = false;
        if (s2) {
          !t3 && a2 && (r3 != null ? r3 : r3 = h(a2));
          let e4 = t3 && l3 && p2, s3 = o2.e ? i[g] : void 0;
          if (s3)
            for (let t4 in s3) {
              let { scrollX: i2, scrollY: o3 } = s3[t4];
              if (t4 === c) {
                if (e4)
                  continue;
                scrollTo({ top: o3, left: i2, behavior: n2 }), u2 = true;
              } else {
                let e5 = d(t4);
                e5 && (e5.scrollLeft = i2, e5.scrollTop = o3, r3 == null ? void 0 : r3.delete(e5));
              }
            }
          if (!t3) {
            let t4 = { top: 0, left: 0, behavior: n2 };
            if (u2 || scrollTo(t4), r3)
              for (let e5 of r3)
                e5.scrollTo(t4);
          }
        }
        !u2 && t3 && l3 && ((_c = document.getElementById(t3)) == null ? void 0 : _c.scrollIntoView(l3));
      } finally {
        u = false;
      }
    }));
  }
  r.d(e, { Si: () => l, j1: () => f });
}, jP(t, e, r) {
  var n = r("nH");
  function i(t2) {
    let e2 = t2;
    return { get: () => e2, set(t3) {
      e2 = (0, n.Zw)(t3, e2);
    } };
  }
  function o(t2) {
    return { get: () => t2() };
  }
  function a(t2, e2) {
    let { createMutableStore: r2, createReadonlyStore: i2, batch: o2 } = e2, a2 = /* @__PURE__ */ new Map(), s = r2("idle"), l = r2(t2), u = r2(void 0), c = r2([]), d = i2(() => c.get().map((t3) => a2.get(t3).get())), h = i2(() => ({ status: s.get(), isLoading: "pending" === s.get(), matches: d.get(), location: l.get(), resolvedLocation: u.get() }));
    function f(t3) {
      let e3 = a2.get(t3);
      return e3 || (e3 = r2(void 0), a2.set(t3, e3)), e3;
    }
    return { status: s, location: l, resolvedLocation: u, ids: c, matches: d, byRoute: a2, __store: h, getMatchStore: f, setMatches: function(t3) {
      let e3 = c.get(), r3 = t3.map((t4) => t4.routeId);
      o2(() => {
        for (let t4 of ((0, n.r1)(e3, r3) || c.set(r3), e3))
          r3.includes(t4) || a2.get(t4).set(() => void 0);
        for (let e4 of t3) {
          let t4 = f(e4.routeId);
          t4.get() !== e4 && t4.set(e4);
        }
      });
    } };
  }
  r.d(e, { c7: () => i, en: () => o, qD: () => a });
}, nH(t, e, r) {
  function n(t2) {
    return t2[t2.length - 1];
  }
  function i(t2, e2) {
    return "function" == typeof t2 ? t2(e2) : t2;
  }
  let o = Object.prototype.hasOwnProperty;
  function a(t2) {
    for (let e2 in t2)
      if (o.call(t2, e2))
        return true;
    return false;
  }
  let s = () => /* @__PURE__ */ Object.create(null);
  function l(t2, e2, r2) {
    let i2, a2, c2, d2 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
    if (t2 === e2)
      return t2;
    if (d2++ > 500)
      return e2;
    let h2 = Array.isArray(t2) && Array.isArray(e2);
    if (!h2 && !(u(t2) && u(e2)))
      return e2;
    let f2 = Object.keys(t2), p2 = f2.length, g2 = Object.keys(e2), m2 = g2.length;
    if (h2 ? p2 !== t2.length || m2 !== e2.length || p2 && n(f2) !== `${p2 - 1}` || m2 && n(g2) !== `${m2 - 1}` : p2 !== Object.getOwnPropertyNames(t2).length || m2 !== Object.getOwnPropertyNames(e2).length || Object.getOwnPropertySymbols(e2).length)
      return e2;
    let v2 = 0;
    if (h2) {
      for (; v2 < m2 && (i2 = (a2 = t2[c2 = v2]) === (i2 = e2[c2]) ? a2 : "object" == typeof a2 ? l(a2, i2, r2, d2) : i2) === a2; v2++)
        ;
      if (v2 === m2 && p2 === m2)
        return t2;
    } else {
      let n2 = p2 === m2, s2 = true;
      for (; v2 < m2; v2++) {
        a2 = t2[c2 = g2[v2]];
        let u2 = e2[c2];
        i2 = a2 === u2 ? a2 : "object" == typeof a2 ? l(a2, u2, r2, d2) : u2, n2 && (n2 = i2 === a2 && (f2[v2] === c2 || o.call(t2, c2))), s2 && (s2 = Object.is(i2, u2)), f2[v2] = i2;
      }
      if (n2)
        return Object.getOwnPropertySymbols(t2).length ? e2 : t2;
      if (s2)
        return e2;
    }
    let y = h2 ? g2.fill(0) : r2 ? s() : {};
    for (let n2 = 0; n2 < m2; n2++)
      c2 = h2 ? n2 : g2[n2], h2 ? (a2 = t2[c2], n2 > v2 && (i2 = a2 === (i2 = e2[c2]) ? a2 : "object" == typeof a2 ? l(a2, i2, r2, d2) : i2), y[c2] = n2 < v2 ? a2 : i2) : y[c2] = f2[n2];
    return y;
  }
  function u(t2) {
    var _a, _b;
    return !!t2 && "object" == typeof t2 && ((_b = (_a = Object.getPrototypeOf(t2)) == null ? void 0 : _a.constructor) != null ? _b : Object) === Object;
  }
  let c = /[\x00-\x1f\x7f"<>`{}]/g;
  function d(t2) {
    let e2;
    try {
      e2 = decodeURI(t2);
    } catch {
      e2 = t2.replaceAll(/%[0-9A-F]{2}/gi, (t3) => {
        try {
          return decodeURI(t3);
        } catch {
          return t3;
        }
      });
    }
    return e2.replace(c, (t3) => "%" + t3.charCodeAt(0).toString(16).toUpperCase().padStart(2, "0"));
  }
  function h(t2) {
    var _a, _b;
    if ("/" !== t2[0] && t2.includes(":"))
      return (_b = (_a = /^[\x00-\x20]*([a-z][a-z\d+.\t\n\r-]*:)/i.exec(t2)) == null ? void 0 : _a[1]) == null ? void 0 : _b.replace(/[\t\n\r]/g, "").toLowerCase();
  }
  let f = /^[\x00-\x20]*[\\/][\t\n\r]*[\\/]/;
  function p(t2, e2) {
    if (!t2)
      return false;
    if (f.test(t2))
      return true;
    let r2 = h(t2);
    return !!r2 && !e2.has(r2);
  }
  function g(t2) {
    if (!t2)
      return t2;
    let e2 = t2;
    if (/[%\\\x00-\x1f\x7f]/.test(t2)) {
      let r2, n2 = /%25|%5C/gi, i2 = 0;
      for (e2 = ""; null !== (r2 = n2.exec(t2)); )
        e2 += d(t2.slice(i2, r2.index)) + r2[0], i2 = n2.lastIndex;
      e2 += d(i2 ? t2.slice(i2) : t2);
    }
    return e2;
  }
  function m(t2) {
    return /[\s\u0080-\uFFFF]/.test(t2) ? t2.replace(/\s|[^\u0000-\u007F]/gu, encodeURIComponent) : t2;
  }
  function v(t2, e2) {
    if (t2 === e2)
      return true;
    if (t2.length !== e2.length)
      return false;
    for (let r2 = 0; r2 < t2.length; r2++)
      if (t2[r2] !== e2[r2])
        return false;
    return true;
  }
  r.d(e, { BH: () => l, CW: () => m, HV: () => n, Rp: () => p, Rx: () => h, Zw: () => i, bD: () => function t2(e2, r2, n2, i2) {
    if (e2 === r2)
      return true;
    if (Array.isArray(e2) && Array.isArray(r2)) {
      if (e2.length !== r2.length)
        return false;
      for (let o2 = 0, a2 = e2.length; o2 < a2; o2++) {
        let a3 = e2[o2], s2 = r2[o2];
        if (a3 !== s2 && !t2(a3, s2, n2, i2))
          return false;
      }
      return true;
    }
    if (u(e2) && u(r2)) {
      if (n2) {
        for (let o3 in r2)
          if ((i2 || void 0 !== r2[o3]) && !t2(e2[o3], r2[o3], n2, i2))
            return false;
        return true;
      }
      let o2 = 0;
      if (i2)
        o2 = Object.keys(e2).length;
      else
        for (let t3 in e2)
          void 0 !== e2[t3] && o2++;
      for (let a2 in r2)
        if ((i2 || void 0 !== r2[a2]) && (0 == o2-- || !t2(e2[a2], r2[a2], n2, i2)))
          return false;
      return 0 === o2;
    }
    return false;
  }, q0: () => g, r1: () => v, xV: () => a }, { $3: o, Er: s, Ey: (t2, e2) => l(t2, e2, true), Yh: f, lI: ["http:", "https:", "mailto:", "tel:"] });
}, Dg(t, e, r) {
  var n = /* @__PURE__ */ new WeakMap(), i = /* @__PURE__ */ new WeakMap(), o = {}, a = 0, s = function(t2) {
    return t2 && (t2.host || s(t2.parentNode));
  }, l = function(t2, e2, r2, l2) {
    var u2 = (Array.isArray(t2) ? t2 : [t2]).map(function(t3) {
      if (e2.contains(t3))
        return t3;
      var r3 = s(t3);
      return r3 && e2.contains(r3) ? r3 : (console.error("aria-hidden", t3, "in not contained inside", e2, ". Doing nothing"), null);
    }).filter(function(t3) {
      return !!t3;
    });
    o[r2] || (o[r2] = /* @__PURE__ */ new WeakMap());
    var c = o[r2], d = [], h = /* @__PURE__ */ new Set(), f = new Set(u2), p = function(t3) {
      !t3 || h.has(t3) || (h.add(t3), p(t3.parentNode));
    };
    u2.forEach(p);
    var g = function(t3) {
      !t3 || f.has(t3) || Array.prototype.forEach.call(t3.children, function(t4) {
        if (h.has(t4))
          g(t4);
        else
          try {
            var e3 = t4.getAttribute(l2), o2 = null !== e3 && "false" !== e3, a2 = (n.get(t4) || 0) + 1, s2 = (c.get(t4) || 0) + 1;
            n.set(t4, a2), c.set(t4, s2), d.push(t4), 1 === a2 && o2 && i.set(t4, true), 1 === s2 && t4.setAttribute(r2, "true"), o2 || t4.setAttribute(l2, "true");
          } catch (e4) {
            console.error("aria-hidden: cannot operate on ", t4, e4);
          }
      });
    };
    return g(e2), h.clear(), a++, function() {
      d.forEach(function(t3) {
        var e3 = n.get(t3) - 1, o2 = c.get(t3) - 1;
        n.set(t3, e3), c.set(t3, o2), e3 || (i.has(t3) || t3.removeAttribute(l2), i.delete(t3)), o2 || t3.removeAttribute(r2);
      }), --a || (n = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap(), i = /* @__PURE__ */ new WeakMap(), o = {});
    };
  }, u = function(t2, e2, r2) {
    void 0 === r2 && (r2 = "data-aria-hidden");
    var n2 = Array.from(Array.isArray(t2) ? t2 : [t2]), i2 = e2 || ("u" < typeof document ? null : (Array.isArray(t2) ? t2[0] : t2).ownerDocument.body);
    return i2 ? (n2.push.apply(n2, Array.from(i2.querySelectorAll("[aria-live], script"))), l(n2, i2, r2, "aria-hidden")) : function() {
      return null;
    };
  };
  r.d(e, { Eq: () => u });
}, QF(t, e, r) {
  var n = r("hW");
  let i = (t2) => "boolean" == typeof t2 ? `${t2}` : 0 === t2 ? "0" : t2, o = n.$;
  r.d(e, {}, { F: (t2, e2) => (r2) => {
    var n2;
    if ((null == e2 ? void 0 : e2.variants) == null)
      return o(t2, null == r2 ? void 0 : r2.class, null == r2 ? void 0 : r2.className);
    let { variants: a, defaultVariants: s } = e2, l = Object.keys(a).map((t3) => {
      let e3 = null == r2 ? void 0 : r2[t3], n3 = null == s ? void 0 : s[t3];
      if (null === e3)
        return null;
      let o2 = i(e3) || i(n3);
      return a[t3][o2];
    }), u = r2 && Object.entries(r2).reduce((t3, e3) => {
      let [r3, n3] = e3;
      return void 0 === n3 || (t3[r3] = n3), t3;
    }, {});
    return o(t2, l, null == e2 || null == (n2 = e2.compoundVariants) ? void 0 : n2.reduce((t3, e3) => {
      let { class: r3, className: n3, ...i2 } = e3;
      return Object.entries(i2).every((t4) => {
        let [e4, r4] = t4;
        return Array.isArray(r4) ? r4.includes({ ...s, ...u }[e4]) : { ...s, ...u }[e4] === r4;
      }) ? [...t3, r3, n3] : t3;
    }, []), null == r2 ? void 0 : r2.class, null == r2 ? void 0 : r2.className);
  } });
}, hW(t, e, r) {
  function n() {
    for (var t2, e2, r2 = 0, n2 = "", i = arguments.length; r2 < i; r2++)
      (t2 = arguments[r2]) && (e2 = function t3(e3) {
        var r3, n3, i2 = "";
        if ("string" == typeof e3 || "number" == typeof e3)
          i2 += e3;
        else if ("object" == typeof e3)
          if (Array.isArray(e3)) {
            var o = e3.length;
            for (r3 = 0; r3 < o; r3++)
              e3[r3] && (n3 = t3(e3[r3])) && (i2 && (i2 += " "), i2 += n3);
          } else
            for (n3 in e3)
              e3[n3] && (i2 && (i2 += " "), i2 += n3);
        return i2;
      }(t2)) && (n2 && (n2 += " "), n2 += e2);
    return n2;
  }
  r.d(e, { $: () => n });
}, yR(t, e, r) {
  r.d(e, { uB: () => T });
  var n = /[\\\/_+.#"@\[\(\{&]/, i = /[\\\/_+.#"@\[\(\{&]/g, o = /[\s-]/, a = /[\s-]/g;
  function s(t2) {
    return t2.toLowerCase().replace(a, " ");
  }
  var l = r("V1"), u = r("D"), c = r("Ew"), d = r("zs"), h = r("jD"), f = '[cmdk-group=""]', p = '[cmdk-group-items=""]', g = '[cmdk-item=""]', m = `${g}:not([aria-disabled="true"])`, v = "cmdk-item-select", y = "data-value", b = (t2, e2, r2) => {
    var l2;
    return l2 = t2, function t3(e3, r3, s2, l3, u2, c2, d2) {
      if (c2 === r3.length)
        return u2 === e3.length ? 1 : 0.99;
      var h2 = `${u2},${c2}`;
      if (void 0 !== d2[h2])
        return d2[h2];
      for (var f2, p2, g2, m2, v2 = l3.charAt(c2), y2 = s2.indexOf(v2, u2), b2 = 0; y2 >= 0; )
        (f2 = t3(e3, r3, s2, l3, y2 + 1, c2 + 1, d2)) > b2 && (y2 === u2 ? f2 *= 1 : n.test(e3.charAt(y2 - 1)) ? (f2 *= 0.8, (g2 = e3.slice(u2, y2 - 1).match(i)) && u2 > 0 && (f2 *= Math.pow(0.999, g2.length))) : o.test(e3.charAt(y2 - 1)) ? (f2 *= 0.9, (m2 = e3.slice(u2, y2 - 1).match(a)) && u2 > 0 && (f2 *= Math.pow(0.999, m2.length))) : (f2 *= 0.17, u2 > 0 && (f2 *= Math.pow(0.999, y2 - u2))), e3.charAt(y2) !== r3.charAt(c2) && (f2 *= 0.9999)), (f2 < 0.1 && s2.charAt(y2 - 1) === l3.charAt(c2 + 1) || l3.charAt(c2 + 1) === l3.charAt(c2) && s2.charAt(y2 - 1) !== l3.charAt(c2)) && 0.1 * (p2 = t3(e3, r3, s2, l3, y2 + 1, c2 + 2, d2)) > f2 && (f2 = 0.1 * p2), f2 > b2 && (b2 = f2), y2 = s2.indexOf(v2, y2 + 1);
      return d2[h2] = b2, b2;
    }(l2 = r2 && r2.length > 0 ? `${l2 + " " + r2.join(" ")}` : l2, e2, s(l2), s(e2), 0, 0, {});
  }, x = u.createContext(void 0), w = u.createContext(void 0), k = u.createContext(void 0), C = u.forwardRef((t2, e2) => {
    let r2 = D(() => {
      var e3, r3;
      return { search: "", value: null != (r3 = null != (e3 = t2.value) ? e3 : t2.defaultValue) ? r3 : "", selectedItemId: void 0, filtered: { count: 0, items: /* @__PURE__ */ new Map(), groups: /* @__PURE__ */ new Set() } };
    }), n2 = D(() => /* @__PURE__ */ new Set()), i2 = D(() => /* @__PURE__ */ new Map()), o2 = D(() => /* @__PURE__ */ new Map()), a2 = D(() => /* @__PURE__ */ new Set()), s2 = A(t2), { label: l2, children: h2, value: k2, onValueChange: C2, filter: S2, shouldFilter: E2, loop: M2, disablePointerSelection: P2 = false, vimBindings: R2 = true, ...L2 } = t2, T2 = (0, d.B)(), O2 = (0, d.B)(), I2 = (0, d.B)(), V = u.useRef(null), z = _();
    j(() => {
      if (void 0 !== k2) {
        let t3 = k2.trim();
        r2.current.value = t3, H.emit();
      }
    }, [k2]), j(() => {
      z(6, G);
    }, []);
    let H = u.useMemo(() => ({ subscribe: (t3) => (a2.current.add(t3), () => a2.current.delete(t3)), snapshot: () => r2.current, setState: (t3, e3, n3) => {
      var i3, o3, a3, l3;
      if (!Object.is(r2.current[t3], e3)) {
        if (r2.current[t3] = e3, "search" === t3)
          $(), W(), z(1, K);
        else if ("value" === t3) {
          if (document.activeElement.hasAttribute("cmdk-input") || document.activeElement.hasAttribute("cmdk-root")) {
            let t4 = document.getElementById(I2);
            t4 ? t4.focus() : null == (i3 = document.getElementById(T2)) || i3.focus();
          }
          if (z(7, () => {
            var t4;
            r2.current.selectedItemId = null == (t4 = q()) ? void 0 : t4.id, H.emit();
          }), n3 || z(5, G), (null == (o3 = s2.current) ? void 0 : o3.value) !== void 0) {
            null == (l3 = (a3 = s2.current).onValueChange) || l3.call(a3, null != e3 ? e3 : "");
            return;
          }
        }
        H.emit();
      }
    }, emit: () => {
      a2.current.forEach((t3) => t3());
    } }), []), N = u.useMemo(() => ({ value: (t3, e3, n3) => {
      var i3;
      e3 !== (null == (i3 = o2.current.get(t3)) ? void 0 : i3.value) && (o2.current.set(t3, { value: e3, keywords: n3 }), r2.current.filtered.items.set(t3, U(e3, n3)), z(2, () => {
        W(), H.emit();
      }));
    }, item: (t3, e3) => (n2.current.add(t3), e3 && (i2.current.has(e3) ? i2.current.get(e3).add(t3) : i2.current.set(e3, /* @__PURE__ */ new Set([t3]))), z(3, () => {
      $(), W(), r2.current.value || K(), H.emit();
    }), () => {
      o2.current.delete(t3), n2.current.delete(t3), r2.current.filtered.items.delete(t3);
      let e4 = q();
      z(4, () => {
        $(), (null == e4 ? void 0 : e4.getAttribute("id")) === t3 && K(), H.emit();
      });
    }), group: (t3) => (i2.current.has(t3) || i2.current.set(t3, /* @__PURE__ */ new Set()), () => {
      o2.current.delete(t3), i2.current.delete(t3);
    }), filter: () => s2.current.shouldFilter, label: l2 || t2["aria-label"], getDisablePointerSelection: () => s2.current.disablePointerSelection, listId: T2, inputId: I2, labelId: O2, listInnerRef: V }), []);
    function U(t3, e3) {
      var n3, i3;
      let o3 = null != (i3 = null == (n3 = s2.current) ? void 0 : n3.filter) ? i3 : b;
      return t3 ? o3(t3, r2.current.search, e3) : 0;
    }
    function W() {
      if (!r2.current.search || false === s2.current.shouldFilter)
        return;
      let t3 = r2.current.filtered.items, e3 = [];
      r2.current.filtered.groups.forEach((r3) => {
        let n4 = i2.current.get(r3), o3 = 0;
        n4.forEach((e4) => {
          o3 = Math.max(t3.get(e4), o3);
        }), e3.push([r3, o3]);
      });
      let n3 = V.current;
      Q().sort((e4, r3) => {
        var n4, i3;
        let o3 = e4.getAttribute("id"), a3 = r3.getAttribute("id");
        return (null != (n4 = t3.get(a3)) ? n4 : 0) - (null != (i3 = t3.get(o3)) ? i3 : 0);
      }).forEach((t4) => {
        let e4 = t4.closest(p);
        e4 ? e4.appendChild(t4.parentElement === e4 ? t4 : t4.closest(`${p} > *`)) : n3.appendChild(t4.parentElement === n3 ? t4 : t4.closest(`${p} > *`));
      }), e3.sort((t4, e4) => e4[1] - t4[1]).forEach((t4) => {
        var e4;
        let r3 = null == (e4 = V.current) ? void 0 : e4.querySelector(`${f}[${y}="${encodeURIComponent(t4[0])}"]`);
        null == r3 || r3.parentElement.appendChild(r3);
      });
    }
    function K() {
      let t3 = Q().find((t4) => "true" !== t4.getAttribute("aria-disabled")), e3 = null == t3 ? void 0 : t3.getAttribute(y);
      H.setState("value", e3 || void 0);
    }
    function $() {
      var t3, e3, a3, l3;
      if (!r2.current.search || false === s2.current.shouldFilter) {
        r2.current.filtered.count = n2.current.size;
        return;
      }
      r2.current.filtered.groups = /* @__PURE__ */ new Set();
      let u2 = 0;
      for (let i3 of n2.current) {
        let n3 = U(null != (e3 = null == (t3 = o2.current.get(i3)) ? void 0 : t3.value) ? e3 : "", null != (l3 = null == (a3 = o2.current.get(i3)) ? void 0 : a3.keywords) ? l3 : []);
        r2.current.filtered.items.set(i3, n3), n3 > 0 && u2++;
      }
      for (let [t4, e4] of i2.current)
        for (let n3 of e4)
          if (r2.current.filtered.items.get(n3) > 0) {
            r2.current.filtered.groups.add(t4);
            break;
          }
      r2.current.filtered.count = u2;
    }
    function G() {
      var t3, e3, r3;
      let n3 = q();
      n3 && ((null == (t3 = n3.parentElement) ? void 0 : t3.firstChild) === n3 && (null == (r3 = null == (e3 = n3.closest(f)) ? void 0 : e3.querySelector('[cmdk-group-heading=""]')) || r3.scrollIntoView({ block: "nearest" })), n3.scrollIntoView({ block: "nearest" }));
    }
    function q() {
      var t3;
      return null == (t3 = V.current) ? void 0 : t3.querySelector(`${g}[aria-selected="true"]`);
    }
    function Q() {
      var t3;
      return Array.from((null == (t3 = V.current) ? void 0 : t3.querySelectorAll(m)) || []);
    }
    function Z(t3) {
      let e3 = Q()[t3];
      e3 && H.setState("value", e3.getAttribute(y));
    }
    function X(t3) {
      var e3;
      let r3 = q(), n3 = Q(), i3 = n3.findIndex((t4) => t4 === r3), o3 = n3[i3 + t3];
      null != (e3 = s2.current) && e3.loop && (o3 = i3 + t3 < 0 ? n3[n3.length - 1] : i3 + t3 === n3.length ? n3[0] : n3[i3 + t3]), o3 && H.setState("value", o3.getAttribute(y));
    }
    function Y(t3) {
      let e3 = q(), r3 = null == e3 ? void 0 : e3.closest(f), n3;
      for (; r3 && !n3; )
        n3 = null == (r3 = t3 > 0 ? function(t4, e4) {
          let r4 = t4.nextElementSibling;
          for (; r4; ) {
            if (r4.matches(e4))
              return r4;
            r4 = r4.nextElementSibling;
          }
        }(r3, f) : function(t4, e4) {
          let r4 = t4.previousElementSibling;
          for (; r4; ) {
            if (r4.matches(e4))
              return r4;
            r4 = r4.previousElementSibling;
          }
        }(r3, f)) ? void 0 : r3.querySelector(m);
      n3 ? H.setState("value", n3.getAttribute(y)) : X(t3);
    }
    let J = () => Z(Q().length - 1), tt = (t3) => {
      t3.preventDefault(), t3.metaKey ? J() : t3.altKey ? Y(1) : X(1);
    }, te = (t3) => {
      t3.preventDefault(), t3.metaKey ? Z(0) : t3.altKey ? Y(-1) : X(-1);
    };
    return u.createElement(c.sG.div, { ref: e2, tabIndex: -1, ...L2, "cmdk-root": "", onKeyDown: (t3) => {
      var e3;
      null == (e3 = L2.onKeyDown) || e3.call(L2, t3);
      let r3 = t3.nativeEvent.isComposing || 229 === t3.keyCode;
      if (!(t3.defaultPrevented || r3))
        switch (t3.key) {
          case "n":
          case "j":
            R2 && t3.ctrlKey && tt(t3);
            break;
          case "ArrowDown":
            tt(t3);
            break;
          case "p":
          case "k":
            R2 && t3.ctrlKey && te(t3);
            break;
          case "ArrowUp":
            te(t3);
            break;
          case "Home":
            t3.preventDefault(), Z(0);
            break;
          case "End":
            t3.preventDefault(), J();
            break;
          case "Enter": {
            t3.preventDefault();
            let e4 = q();
            if (e4) {
              let t4 = new Event(v);
              e4.dispatchEvent(t4);
            }
          }
        }
    } }, u.createElement("label", { "cmdk-label": "", htmlFor: N.inputId, id: N.labelId, style: B }, l2), F(t2, (t3) => u.createElement(w.Provider, { value: H }, u.createElement(x.Provider, { value: N }, t3))));
  }), S = u.forwardRef((t2, e2) => {
    var r2, n2;
    let i2 = (0, d.B)(), o2 = u.useRef(null), a2 = u.useContext(k), s2 = u.useContext(x), l2 = A(t2), f2 = null != (n2 = null == (r2 = l2.current) ? void 0 : r2.forceMount) ? n2 : null == a2 ? void 0 : a2.forceMount;
    j(() => {
      if (!f2)
        return s2.item(i2, null == a2 ? void 0 : a2.id);
    }, [f2]);
    let p2 = I(i2, o2, [t2.value, t2.children, o2], t2.keywords), g2 = u.useContext(w), m2 = O((t3) => t3.value && t3.value === p2.current), y2 = O((t3) => !!f2 || false === s2.filter() || !t3.search || t3.filtered.items.get(i2) > 0);
    function b2() {
      var t3, e3;
      C2(), null == (e3 = (t3 = l2.current).onSelect) || e3.call(t3, p2.current);
    }
    function C2() {
      g2.setState("value", p2.current, true);
    }
    if (u.useEffect(() => {
      let e3 = o2.current;
      if (!(!e3 || t2.disabled))
        return e3.addEventListener(v, b2), () => e3.removeEventListener(v, b2);
    }, [y2, t2.onSelect, t2.disabled]), !y2)
      return null;
    let { disabled: S2, value: E2, onSelect: M2, forceMount: P2, keywords: R2, ...L2 } = t2;
    return u.createElement(c.sG.div, { ref: (0, h.t)(o2, e2), ...L2, id: i2, "cmdk-item": "", role: "option", "aria-disabled": !!S2, "aria-selected": !!m2, "data-disabled": !!S2, "data-selected": !!m2, onPointerMove: S2 || s2.getDisablePointerSelection() ? void 0 : C2, onClick: S2 ? void 0 : b2 }, t2.children);
  }), E = u.forwardRef((t2, e2) => {
    let { heading: r2, children: n2, forceMount: i2, ...o2 } = t2, a2 = (0, d.B)(), s2 = u.useRef(null), l2 = u.useRef(null), f2 = (0, d.B)(), p2 = u.useContext(x), g2 = O((t3) => !!i2 || false === p2.filter() || !t3.search || t3.filtered.groups.has(a2));
    j(() => p2.group(a2), []), I(a2, s2, [t2.value, t2.heading, l2]);
    let m2 = u.useMemo(() => ({ id: a2, forceMount: i2 }), [i2]);
    return u.createElement(c.sG.div, { ref: (0, h.t)(s2, e2), ...o2, "cmdk-group": "", role: "presentation", hidden: !g2 || void 0 }, r2 && u.createElement("div", { ref: l2, "cmdk-group-heading": "", "aria-hidden": true, id: f2 }, r2), F(t2, (t3) => u.createElement("div", { "cmdk-group-items": "", role: "group", "aria-labelledby": r2 ? f2 : void 0 }, u.createElement(k.Provider, { value: m2 }, t3))));
  }), M = u.forwardRef((t2, e2) => {
    let { alwaysRender: r2, ...n2 } = t2, i2 = u.useRef(null), o2 = O((t3) => !t3.search);
    return r2 || o2 ? u.createElement(c.sG.div, { ref: (0, h.t)(i2, e2), ...n2, "cmdk-separator": "", role: "separator" }) : null;
  }), P = u.forwardRef((t2, e2) => {
    let { onValueChange: r2, ...n2 } = t2, i2 = null != t2.value, o2 = u.useContext(w), a2 = O((t3) => t3.search), s2 = O((t3) => t3.selectedItemId), l2 = u.useContext(x);
    return u.useEffect(() => {
      null != t2.value && o2.setState("search", t2.value);
    }, [t2.value]), u.createElement(c.sG.input, { ref: e2, ...n2, "cmdk-input": "", autoComplete: "off", autoCorrect: "off", spellCheck: false, "aria-autocomplete": "list", role: "combobox", "aria-expanded": true, "aria-controls": l2.listId, "aria-labelledby": l2.labelId, "aria-activedescendant": s2, id: l2.inputId, type: "text", value: i2 ? t2.value : a2, onChange: (t3) => {
      i2 || o2.setState("search", t3.target.value), null == r2 || r2(t3.target.value);
    } });
  }), R = u.forwardRef((t2, e2) => {
    let { children: r2, label: n2 = "Suggestions", ...i2 } = t2, o2 = u.useRef(null), a2 = u.useRef(null), s2 = O((t3) => t3.selectedItemId), l2 = u.useContext(x);
    return u.useEffect(() => {
      if (a2.current && o2.current) {
        let t3 = a2.current, e3 = o2.current, r3, n3 = new ResizeObserver(() => {
          r3 = requestAnimationFrame(() => {
            let r4 = t3.offsetHeight;
            e3.style.setProperty("--cmdk-list-height", r4.toFixed(1) + "px");
          });
        });
        return n3.observe(t3), () => {
          cancelAnimationFrame(r3), n3.unobserve(t3);
        };
      }
    }, []), u.createElement(c.sG.div, { ref: (0, h.t)(o2, e2), ...i2, "cmdk-list": "", role: "listbox", tabIndex: -1, "aria-activedescendant": s2, "aria-label": n2, id: l2.listId }, F(t2, (t3) => u.createElement("div", { ref: (0, h.t)(a2, l2.listInnerRef), "cmdk-list-sizer": "" }, t3)));
  }), L = u.forwardRef((t2, e2) => {
    let { open: r2, onOpenChange: n2, overlayClassName: i2, contentClassName: o2, container: a2, ...s2 } = t2;
    return u.createElement(l.bL, { open: r2, onOpenChange: n2 }, u.createElement(l.ZL, { container: a2 }, u.createElement(l.hJ, { "cmdk-overlay": "", className: i2 }), u.createElement(l.UC, { "aria-label": t2.label, "cmdk-dialog": "", className: o2 }, u.createElement(C, { ref: e2, ...s2 }))));
  }), T = Object.assign(C, { List: R, Item: S, Input: P, Group: E, Separator: M, Dialog: L, Empty: u.forwardRef((t2, e2) => O((t3) => 0 === t3.filtered.count) ? u.createElement(c.sG.div, { ref: e2, ...t2, "cmdk-empty": "", role: "presentation" }) : null), Loading: u.forwardRef((t2, e2) => {
    let { progress: r2, children: n2, label: i2 = "Loading...", ...o2 } = t2;
    return u.createElement(c.sG.div, { ref: e2, ...o2, "cmdk-loading": "", role: "progressbar", "aria-valuenow": r2, "aria-valuemin": 0, "aria-valuemax": 100, "aria-label": i2 }, F(t2, (t3) => u.createElement("div", { "aria-hidden": true }, t3)));
  }) });
  function A(t2) {
    let e2 = u.useRef(t2);
    return j(() => {
      e2.current = t2;
    }), e2;
  }
  var j = "u" < typeof window ? u.useEffect : u.useLayoutEffect;
  function D(t2) {
    let e2 = u.useRef();
    return void 0 === e2.current && (e2.current = t2()), e2;
  }
  function O(t2) {
    let e2 = u.useContext(w), r2 = () => t2(e2.snapshot());
    return u.useSyncExternalStore(e2.subscribe, r2, r2);
  }
  function I(t2, e2, r2) {
    let n2 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [], i2 = u.useRef(), o2 = u.useContext(x);
    return j(() => {
      var a2;
      let s2 = (() => {
        var t3;
        for (let e3 of r2) {
          if ("string" == typeof e3)
            return e3.trim();
          if ("object" == typeof e3 && "current" in e3)
            return e3.current ? null == (t3 = e3.current.textContent) ? void 0 : t3.trim() : i2.current;
        }
      })(), l2 = n2.map((t3) => t3.trim());
      o2.value(t2, s2, l2), null == (a2 = e2.current) || a2.setAttribute(y, s2), i2.current = s2;
    }), i2;
  }
  var _ = () => {
    let [t2, e2] = u.useState(), r2 = D(() => /* @__PURE__ */ new Map());
    return j(() => {
      r2.current.forEach((t3) => t3()), r2.current = /* @__PURE__ */ new Map();
    }, [t2]), (t3, n2) => {
      r2.current.set(t3, n2), e2({});
    };
  };
  function F(t2, e2) {
    let r2, { asChild: n2, children: i2 } = t2;
    return n2 && u.isValidElement(i2) ? u.cloneElement("function" == typeof (r2 = i2.type) ? r2(i2.props) : "render" in r2 ? r2.render(i2.props) : i2, { ref: i2.ref }, e2(i2.props.children)) : e2(i2);
  }
  var B = { position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap", borderWidth: "0" };
}, NT(t, e, r) {
  for (var n = { grad: 0.9, turn: 360, rad: 360 / (2 * Math.PI) }, i = function(t2) {
    return "string" == typeof t2 ? t2.length > 0 : "number" == typeof t2;
  }, o = function(t2, e2, r2) {
    return void 0 === e2 && (e2 = 0), void 0 === r2 && (r2 = Math.pow(10, e2)), Math.round(r2 * t2) / r2 + 0;
  }, a = function(t2, e2, r2) {
    return void 0 === e2 && (e2 = 0), void 0 === r2 && (r2 = 1), t2 > r2 ? r2 : t2 > e2 ? t2 : e2;
  }, s = function(t2) {
    return (t2 = isFinite(t2) ? t2 % 360 : 0) < 0 ? t2 + 360 : t2;
  }, l = function(t2, e2) {
    return void 0 === e2 && (e2 = 0), o(t2, e2) % 360;
  }, u = function(t2) {
    return { r: a(t2.r, 0, 255), g: a(t2.g, 0, 255), b: a(t2.b, 0, 255), a: a(t2.a) };
  }, c = function(t2) {
    return { r: o(t2.r), g: o(t2.g), b: o(t2.b), a: o(t2.a, 3) };
  }, d = /^#([0-9a-f]{3,8})$/i, h = function(t2, e2) {
    var r2 = t2.charCodeAt(e2);
    return (15 & r2) + 9 * (r2 >> 6);
  }, f = function(t2, e2) {
    return h(t2, e2) << 4 | h(t2, e2 + 1);
  }, p = [], g = 0; g < 256; g++)
    p.push((g < 16 ? "0" : "") + g.toString(16));
  var m = function(t2) {
    return p[a(t2, 0, 255)];
  }, v = function(t2) {
    var e2 = t2.r, r2 = t2.g, n2 = t2.b, i2 = t2.a, o2 = Math.max(e2, r2, n2), a2 = o2 - Math.min(e2, r2, n2), s2 = a2 ? o2 === e2 ? (r2 - n2) / a2 : o2 === r2 ? 2 + (n2 - e2) / a2 : 4 + (e2 - r2) / a2 : 0;
    return { h: 60 * (s2 < 0 ? s2 + 6 : s2), s: o2 ? a2 / o2 * 100 : 0, v: o2 / 255 * 100, a: i2 };
  }, y = function(t2) {
    var e2 = t2.h, r2 = t2.s, n2 = t2.v, i2 = t2.a;
    e2 = e2 / 360 * 6, r2 /= 100, n2 /= 100;
    var o2 = Math.floor(e2), a2 = n2 * (1 - r2), s2 = n2 * (1 - (e2 - o2) * r2), l2 = n2 * (1 - (1 - e2 + o2) * r2), u2 = o2 % 6;
    return { r: 255 * [n2, s2, a2, a2, l2, n2][u2], g: 255 * [l2, n2, n2, s2, a2, a2][u2], b: 255 * [a2, a2, l2, n2, n2, s2][u2], a: i2 };
  }, b = function(t2) {
    return { h: s(t2.h), s: a(t2.s, 0, 100), l: a(t2.l, 0, 100), a: a(t2.a) };
  }, x = function(t2) {
    return { h: l(t2.h), s: o(t2.s), l: o(t2.l), a: o(t2.a, 3) };
  }, w = function(t2) {
    var e2, r2;
    return y((e2 = t2.s, { h: t2.h, s: (e2 *= ((r2 = t2.l) < 50 ? r2 : 100 - r2) / 100) > 0 ? 2 * e2 / (r2 + e2) * 100 : 0, v: r2 + e2, a: t2.a }));
  }, k = function(t2) {
    var e2, r2, n2, i2;
    return { h: (n2 = v(t2)).h, s: (e2 = (200 - (r2 = n2.s)) * (i2 = n2.v) / 100) > 0 && e2 < 200 ? r2 * i2 / 100 / (e2 <= 100 ? e2 : 200 - e2) * 100 : 0, l: e2 / 2, a: n2.a };
  }, C = /^hsla?\(\s*([+-]?(?:\d*\.\d+|\d+))(deg|rad|grad|turn)?\s*,\s*([+-]?(?:\d*\.\d+|\d+))%\s*,\s*([+-]?(?:\d*\.\d+|\d+))%\s*(?:,\s*([+-]?(?:\d*\.\d+|\d+))(%)?\s*)?\)$/i, S = /^hsla?\(\s*([+-]?(?:\d*\.\d+|\d+))(deg|rad|grad|turn)?\s+([+-]?(?:\d*\.\d+|\d+))%\s+([+-]?(?:\d*\.\d+|\d+))%\s*(?:\/\s*([+-]?(?:\d*\.\d+|\d+))(%)?\s*)?\)$/i, E = /^rgba?\(\s*([+-]?(?:\d*\.\d+|\d+))(%)?\s*,\s*([+-]?(?:\d*\.\d+|\d+))(%)?\s*,\s*([+-]?(?:\d*\.\d+|\d+))(%)?\s*(?:,\s*([+-]?(?:\d*\.\d+|\d+))(%)?\s*)?\)$/i, M = /^rgba?\(\s*([+-]?(?:\d*\.\d+|\d+))(%)?\s+([+-]?(?:\d*\.\d+|\d+))(%)?\s+([+-]?(?:\d*\.\d+|\d+))(%)?\s*(?:\/\s*([+-]?(?:\d*\.\d+|\d+))(%)?\s*)?\)$/i, P = { string: [[function(t2) {
    if (!d.test(t2))
      return null;
    var e2 = t2.length;
    return e2 <= 5 ? { r: 17 * h(t2, 1), g: 17 * h(t2, 2), b: 17 * h(t2, 3), a: 5 === e2 ? o(17 * h(t2, 4) / 255, 2) : 1 } : 7 === e2 || 9 === e2 ? { r: f(t2, 1), g: f(t2, 3), b: f(t2, 5), a: 9 === e2 ? o(f(t2, 7) / 255, 2) : 1 } : null;
  }, "hex"], [function(t2) {
    var e2 = E.exec(t2) || M.exec(t2);
    return e2 ? e2[2] !== e2[4] || e2[4] !== e2[6] ? null : u({ r: Number(e2[1]) / (e2[2] ? 100 / 255 : 1), g: Number(e2[3]) / (e2[4] ? 100 / 255 : 1), b: Number(e2[5]) / (e2[6] ? 100 / 255 : 1), a: void 0 === e2[7] ? 1 : Number(e2[7]) / (e2[8] ? 100 : 1) }) : null;
  }, "rgb"], [function(t2) {
    var e2, r2, i2 = C.exec(t2) || S.exec(t2);
    return i2 ? w(b({ h: (e2 = i2[1], void 0 === (r2 = i2[2]) && (r2 = "deg"), Number(e2) * (n[r2] || 1)), s: Number(i2[3]), l: Number(i2[4]), a: void 0 === i2[5] ? 1 : Number(i2[5]) / (i2[6] ? 100 : 1) })) : null;
  }, "hsl"]], object: [[function(t2) {
    var e2 = t2.r, r2 = t2.g, n2 = t2.b, o2 = t2.a;
    return i(e2) && i(r2) && i(n2) ? u({ r: Number(e2), g: Number(r2), b: Number(n2), a: Number(void 0 === o2 ? 1 : o2) }) : null;
  }, "rgb"], [function(t2) {
    var e2 = t2.h, r2 = t2.s, n2 = t2.l, o2 = t2.a;
    return i(e2) && i(r2) && i(n2) ? w(b({ h: Number(e2), s: Number(r2), l: Number(n2), a: Number(void 0 === o2 ? 1 : o2) })) : null;
  }, "hsl"], [function(t2) {
    var e2, r2 = t2.h, n2 = t2.s, o2 = t2.v, l2 = t2.a;
    return i(r2) && i(n2) && i(o2) ? y({ h: s((e2 = { h: Number(r2), s: Number(n2), v: Number(o2), a: Number(void 0 === l2 ? 1 : l2) }).h), s: a(e2.s, 0, 100), v: a(e2.v, 0, 100), a: a(e2.a) }) : null;
  }, "hsv"]] }, R = function(t2, e2) {
    for (var r2 = 0; r2 < e2.length; r2++) {
      var n2 = e2[r2][0](t2);
      if (n2)
        return [n2, e2[r2][1]];
    }
    return [null, void 0];
  }, L = function(t2, e2) {
    var r2 = k(t2);
    return { h: r2.h, s: a(r2.s + 100 * e2, 0, 100), l: r2.l, a: r2.a };
  }, T = function(t2) {
    return (299 * t2.r + 587 * t2.g + 114 * t2.b) / 1e3 / 255;
  }, A = function(t2, e2) {
    var r2 = k(t2);
    return { h: r2.h, s: r2.s, l: a(r2.l + 100 * e2, 0, 100), a: r2.a };
  }, j = function() {
    function t2(t3) {
      this.parsed = ("string" == typeof t3 ? R(t3.trim(), P.string) : "object" == typeof t3 && null !== t3 ? R(t3, P.object) : [null, void 0])[0], this.rgba = this.parsed || { r: 0, g: 0, b: 0, a: 1 };
    }
    return t2.prototype.isValid = function() {
      return null !== this.parsed;
    }, t2.prototype.brightness = function() {
      return o(T(this.rgba), 2);
    }, t2.prototype.isDark = function() {
      return 0.5 > T(this.rgba);
    }, t2.prototype.isLight = function() {
      return T(this.rgba) >= 0.5;
    }, t2.prototype.toHex = function() {
      var t3, e2, r2, n2, i2, a2;
      return i2 = (n2 = c(this.rgba)).r, a2 = n2.g, e2 = n2.b, t3 = (r2 = n2.a) < 1 ? m(o(255 * r2)) : "", "#" + m(i2) + m(a2) + m(e2) + t3;
    }, t2.prototype.toRgb = function() {
      return c(this.rgba);
    }, t2.prototype.toRgbString = function() {
      var t3, e2, r2, n2, i2;
      return n2 = (r2 = c(this.rgba)).r, e2 = r2.g, i2 = r2.b, (t3 = r2.a) < 1 ? "rgba(" + n2 + ", " + e2 + ", " + i2 + ", " + t3 + ")" : "rgb(" + n2 + ", " + e2 + ", " + i2 + ")";
    }, t2.prototype.toHsl = function() {
      return x(k(this.rgba));
    }, t2.prototype.toHslString = function() {
      var t3, e2, r2, n2, i2;
      return n2 = (r2 = x(k(this.rgba))).h, e2 = r2.s, i2 = r2.l, (t3 = r2.a) < 1 ? "hsla(" + n2 + ", " + e2 + "%, " + i2 + "%, " + t3 + ")" : "hsl(" + n2 + ", " + e2 + "%, " + i2 + "%)";
    }, t2.prototype.toHsv = function() {
      var t3;
      return { h: l((t3 = v(this.rgba)).h), s: o(t3.s), v: o(t3.v), a: o(t3.a, 3) };
    }, t2.prototype.invert = function() {
      var t3;
      return D({ r: 255 - (t3 = this.rgba).r, g: 255 - t3.g, b: 255 - t3.b, a: t3.a });
    }, t2.prototype.saturate = function(t3) {
      return void 0 === t3 && (t3 = 0.1), D(L(this.rgba, t3));
    }, t2.prototype.desaturate = function(t3) {
      return void 0 === t3 && (t3 = 0.1), D(L(this.rgba, -t3));
    }, t2.prototype.grayscale = function() {
      return D(L(this.rgba, -1));
    }, t2.prototype.lighten = function(t3) {
      return void 0 === t3 && (t3 = 0.1), D(A(this.rgba, t3));
    }, t2.prototype.darken = function(t3) {
      return void 0 === t3 && (t3 = 0.1), D(A(this.rgba, -t3));
    }, t2.prototype.rotate = function(t3) {
      return void 0 === t3 && (t3 = 15), this.hue(k(this.rgba).h + t3);
    }, t2.prototype.alpha = function(t3) {
      var e2;
      return "number" == typeof t3 ? D({ r: (e2 = this.rgba).r, g: e2.g, b: e2.b, a: t3 }) : o(this.rgba.a, 3);
    }, t2.prototype.hue = function(t3) {
      var e2 = k(this.rgba);
      return "number" == typeof t3 ? D({ h: t3, s: e2.s, l: e2.l, a: e2.a }) : l(e2.h);
    }, t2.prototype.isEqual = function(t3) {
      return this.toHex() === D(t3).toHex();
    }, t2;
  }(), D = function(t2) {
    return t2 instanceof j ? t2 : new j(t2);
  }, O = [], I = function(t2) {
    t2.forEach(function(t3) {
      0 > O.indexOf(t3) && (t3(j, P), O.push(t3));
    });
  };
  r.d(e, { Mj: () => D, X$: () => I });
}, jj(t, e, r) {
  var n = function(t2, e2, r2) {
    return void 0 === e2 && (e2 = 0), void 0 === r2 && (r2 = 1), t2 > r2 ? r2 : t2 > e2 ? t2 : e2;
  }, i = function(t2) {
    var e2 = t2 / 255;
    return e2 < 0.04045 ? e2 / 12.92 : Math.pow((e2 + 0.055) / 1.055, 2.4);
  }, o = function(t2) {
    return 255 * (t2 > 31308e-7 ? 1.055 * Math.pow(t2, 1 / 2.4) - 0.055 : 12.92 * t2);
  }, a = function(t2) {
    var e2, r2 = { x: 0.9555766 * t2.x + -0.0230393 * t2.y + 0.0631636 * t2.z, y: -0.0282895 * t2.x + 1.0099416 * t2.y + 0.0210077 * t2.z, z: 0.0122982 * t2.x + -0.020483 * t2.y + 1.3299098 * t2.z };
    return { r: n((e2 = { r: o(0.032404542 * r2.x - 0.015371385 * r2.y - 4985314e-9 * r2.z), g: o(-969266e-8 * r2.x + 0.018760108 * r2.y + 41556e-8 * r2.z), b: o(556434e-9 * r2.x - 2040259e-9 * r2.y + 0.010572252 * r2.z), a: t2.a }).r, 0, 255), g: n(e2.g, 0, 255), b: n(e2.b, 0, 255), a: n(e2.a) };
  }, s = function(t2) {
    var e2, r2, o2 = i(t2.r), a2 = i(t2.g), s2 = i(t2.b);
    return { x: n((r2 = { x: 1.0478112 * (e2 = { x: 100 * (0.4124564 * o2 + 0.3575761 * a2 + 0.1804375 * s2), y: 100 * (0.2126729 * o2 + 0.7151522 * a2 + 0.072175 * s2), z: 100 * (0.0193339 * o2 + 0.119192 * a2 + 0.9503041 * s2), a: t2.a }).x + 0.0228866 * e2.y + -0.050127 * e2.z, y: 0.0295424 * e2.x + 0.9904844 * e2.y + -0.0170491 * e2.z, z: -92345e-7 * e2.x + 0.0150436 * e2.y + 0.7521316 * e2.z, a: e2.a }).x, 0, 96.422), y: n(r2.y, 0, 100), z: n(r2.z, 0, 82.521), a: n(r2.a) };
  }, l = 216 / 24389, u = 24389 / 27, c = function(t2) {
    var e2 = s(t2), r2 = e2.x / 96.422, n2 = e2.y / 100, i2 = e2.z / 82.521;
    return r2 = r2 > l ? Math.cbrt(r2) : (u * r2 + 16) / 116, { l: 116 * (n2 = n2 > l ? Math.cbrt(n2) : (u * n2 + 16) / 116) - 16, a: 500 * (r2 - n2), b: 200 * (n2 - (i2 = i2 > l ? Math.cbrt(i2) : (u * i2 + 16) / 116)), alpha: e2.a };
  }, d = function(t2, e2, r2, i2) {
    var o2, s2, d2, h2, f = function(t3, e3) {
      return t3 + (e3 - t3) * r2;
    };
    if ("rgb" === i2)
      return { r: f(t2.r, e2.r), g: f(t2.g, e2.g), b: f(t2.b, e2.b), a: f(t2.a, e2.a) };
    var p, g = c(t2), m = c(e2);
    return s2 = ((o2 = { l: n((p = { l: f(g.l, m.l), a: f(g.a, m.a), b: f(g.b, m.b), alpha: f(g.alpha, m.alpha) }).l, 0, 400), a: p.a, b: p.b, alpha: n(p.alpha) }).l + 16) / 116, d2 = o2.a / 500 + s2, h2 = s2 - o2.b / 200, a({ x: (Math.pow(d2, 3) > l ? Math.pow(d2, 3) : (116 * d2 - 16) / u) * 96.422, y: (o2.l > 8 ? Math.pow((o2.l + 16) / 116, 3) : o2.l / u) * 100, z: (Math.pow(h2, 3) > l ? Math.pow(h2, 3) : (116 * h2 - 16) / u) * 82.521, a: o2.alpha });
  }, h = function(t2) {
    function e2(t3, e3, r2, n2) {
      void 0 === r2 && (r2 = 5);
      for (var i2 = [], o2 = 1 / (r2 - 1), a2 = 0; a2 <= r2 - 1; a2++)
        i2.push(t3.mix(e3, o2 * a2, n2));
      return i2;
    }
    t2.prototype.mix = function(e3, r2, n2) {
      void 0 === r2 && (r2 = 0.5);
      var i2 = e3 instanceof t2 ? e3 : new t2(e3);
      return new t2(d(this.toRgb(), i2.toRgb(), r2, n2));
    }, t2.prototype.tints = function(t3, r2) {
      return e2(this, "#fff", t3, r2);
    }, t2.prototype.shades = function(t3, r2) {
      return e2(this, "#000", t3, r2);
    }, t2.prototype.tones = function(t3, r2) {
      return e2(this, "#808080", t3, r2);
    };
  };
  r.d(e, { A: () => h });
}, br(t, e, r) {
  r.d(e, { A: () => E });
  var n = r("D");
  function i(t2) {
    return "[object Object]" === Object.prototype.toString.call(t2) || Array.isArray(t2);
  }
  function o(t2, e2) {
    let r2 = Object.keys(t2), n2 = Object.keys(e2);
    return r2.length === n2.length && JSON.stringify(Object.keys(t2.breakpoints || {})) === JSON.stringify(Object.keys(e2.breakpoints || {})) && r2.every((r3) => {
      let n3 = t2[r3], a2 = e2[r3];
      return "function" == typeof n3 ? `${n3}` == `${a2}` : i(n3) && i(a2) ? o(n3, a2) : n3 === a2;
    });
  }
  function a(t2) {
    return t2.concat().sort((t3, e2) => t3.name > e2.name ? 1 : -1).map((t3) => t3.options);
  }
  function s(t2) {
    return "number" == typeof t2;
  }
  function l(t2) {
    return "string" == typeof t2;
  }
  function u(t2) {
    return "boolean" == typeof t2;
  }
  function c(t2) {
    return "[object Object]" === Object.prototype.toString.call(t2);
  }
  function d(t2) {
    return Math.abs(t2);
  }
  function h(t2) {
    return Math.sign(t2);
  }
  function f(t2) {
    return v(t2).map(Number);
  }
  function p(t2) {
    return t2[g(t2)];
  }
  function g(t2) {
    return Math.max(0, t2.length - 1);
  }
  function m(t2) {
    let e2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
    return Array.from(Array(t2), (t3, r2) => e2 + r2);
  }
  function v(t2) {
    return Object.keys(t2);
  }
  function y(t2, e2) {
    return void 0 !== e2.MouseEvent && t2 instanceof e2.MouseEvent;
  }
  function b() {
    let t2 = [], e2 = { add: function(r2, n2, i2) {
      let o2, a2 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : { passive: true };
      return "addEventListener" in r2 ? (r2.addEventListener(n2, i2, a2), o2 = () => r2.removeEventListener(n2, i2, a2)) : (r2.addListener(i2), o2 = () => r2.removeListener(i2)), t2.push(o2), e2;
    }, clear: function() {
      t2 = t2.filter((t3) => t3());
    } };
    return e2;
  }
  function x() {
    let t2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0, e2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, r2 = d(t2 - e2);
    function n2(r3) {
      return r3 < t2 || r3 > e2;
    }
    return { length: r2, max: e2, min: t2, constrain: function(r3) {
      return n2(r3) ? r3 < t2 ? t2 : e2 : r3;
    }, reachedAny: n2, reachedMax: function(t3) {
      return t3 > e2;
    }, reachedMin: function(e3) {
      return e3 < t2;
    }, removeOffset: function(t3) {
      return r2 ? t3 - r2 * Math.ceil((t3 - e2) / r2) : t3;
    } };
  }
  function w(t2) {
    let e2 = t2;
    function r2(t3) {
      return s(t3) ? t3 : t3.get();
    }
    return { get: function() {
      return e2;
    }, set: function(t3) {
      e2 = r2(t3);
    }, add: function(t3) {
      e2 += r2(t3);
    }, subtract: function(t3) {
      e2 -= r2(t3);
    } };
  }
  function k(t2, e2) {
    let r2 = "x" === t2.scroll ? function(t3) {
      return `translate3d(${t3}px,0px,0px)`;
    } : function(t3) {
      return `translate3d(0px,${t3}px,0px)`;
    }, n2 = e2.style, i2 = null, o2 = false;
    return { clear: function() {
      !o2 && (n2.transform = "", e2.getAttribute("style") || e2.removeAttribute("style"));
    }, to: function(e3) {
      if (o2)
        return;
      let a2 = Math.round(100 * t2.direction(e3)) / 100;
      a2 !== i2 && (n2.transform = r2(a2), i2 = a2);
    }, toggleActive: function(t3) {
      o2 = !t3;
    } };
  }
  let C = { align: "center", axis: "x", container: null, slides: null, containScroll: "trimSnaps", direction: "ltr", slidesToScroll: 1, inViewThreshold: 0, breakpoints: {}, dragFree: false, dragThreshold: 10, loop: false, skipSnaps: false, duration: 25, startIndex: 0, active: true, watchDrag: true, watchResize: true, watchSlides: true, watchFocus: true };
  function S(t2, e2, r2) {
    let n2, i2, o2, a2, E2, M, P, R, L = t2.ownerDocument, T = L.defaultView, A = /* @__PURE__ */ function(t3) {
      function e3(t4, e4) {
        return function t5(e5, r3) {
          return [e5, r3].reduce((e6, r4) => (v(r4).forEach((n3) => {
            let i3 = e6[n3], o3 = r4[n3], a3 = c(i3) && c(o3);
            e6[n3] = a3 ? t5(i3, o3) : o3;
          }), e6), {});
        }(t4, e4 || {});
      }
      return { mergeOptions: e3, optionsAtMedia: function(r3) {
        let n3 = r3.breakpoints || {}, i3 = v(n3).filter((e4) => t3.matchMedia(e4).matches).map((t4) => n3[t4]).reduce((t4, r4) => e3(t4, r4), {});
        return e3(r3, i3);
      }, optionsMediaQueries: function(e4) {
        return e4.map((t4) => v(t4.breakpoints || {})).reduce((t4, e5) => t4.concat(e5), []).map(t3.matchMedia);
      } };
    }(T), j = (R = [], { init: function(t3, e3) {
      return (R = e3.filter((t4) => {
        let { options: e4 } = t4;
        return false !== A.optionsAtMedia(e4).active;
      })).forEach((e4) => e4.init(t3, A)), e3.reduce((t4, e4) => Object.assign(t4, { [e4.name]: e4 }), {});
    }, destroy: function() {
      R = R.filter((t3) => t3.destroy());
    } }), D = b(), O = (i2 = {}, o2 = { init: function(t3) {
      n2 = t3;
    }, emit: function(t3) {
      return (i2[t3] || []).forEach((e3) => e3(n2, t3)), o2;
    }, off: function(t3, e3) {
      return i2[t3] = (i2[t3] || []).filter((t4) => t4 !== e3), o2;
    }, on: function(t3, e3) {
      return i2[t3] = (i2[t3] || []).concat([e3]), o2;
    }, clear: function() {
      i2 = {};
    } }), { mergeOptions: I, optionsAtMedia: _, optionsMediaQueries: F } = A, { on: B, off: V, emit: z } = O, H = false, N = I(C, S.globalOptions), U = I(N), W = [];
    function K(e3, r3) {
      H || (U = _(N = I(N, e3)), W = r3 || W, function() {
        let { container: e4, slides: r4 } = U;
        M = (l(e4) ? t2.querySelector(e4) : e4) || t2.children[0];
        let n3 = l(r4) ? M.querySelectorAll(r4) : r4;
        P = [].slice.call(n3 || M.children);
      }(), a2 = function e4(r4) {
        let n3 = function(t3, e5, r5, n4, i3, o3, a3) {
          var c2, C2;
          let S2, E3, M2, P2, R2, L2, T2, A2, j2, D2, O2, I2, _2, F2, { align: B2, axis: V2, direction: z2, startIndex: H2, loop: N2, duration: U2, dragFree: W2, dragThreshold: K2, inViewThreshold: $2, slidesToScroll: G2, skipSnaps: q2, containScroll: Q2, watchResize: Z2, watchSlides: X, watchDrag: Y, watchFocus: J } = o3, tt = { measure: function(t4) {
            let { offsetTop: e6, offsetLeft: r6, offsetWidth: n5, offsetHeight: i4 } = t4;
            return { top: e6, right: r6 + n5, bottom: e6 + i4, left: r6, width: n5, height: i4 };
          } }, te = tt.measure(e5), tr = r5.map(tt.measure), tn = (E3 = "rtl" === z2, P2 = (M2 = "y" === V2) || !E3 ? 1 : -1, R2 = M2 ? "top" : E3 ? "right" : "left", L2 = M2 ? "bottom" : E3 ? "left" : "right", { scroll: M2 ? "y" : "x", cross: M2 ? "x" : "y", startEdge: R2, endEdge: L2, measureSize: function(t4) {
            let { height: e6, width: r6 } = t4;
            return M2 ? e6 : r6;
          }, direction: function(t4) {
            return t4 * P2;
          } }), ti = tn.measureSize(te), to = { measure: function(t4) {
            return t4 / 100 * ti;
          } }, ta = (c2 = B2, C2 = ti, S2 = { start: function() {
            return 0;
          }, center: function(t4) {
            return (C2 - t4) / 2;
          }, end: function(t4) {
            return C2 - t4;
          } }, { measure: function(t4, e6) {
            return l(c2) ? S2[c2](t4) : c2(C2, t4, e6);
          } }), ts = !N2 && !!Q2, { slideSizes: tl, slideSizesWithGaps: tu, startGap: tc, endGap: td } = function(t4, e6, r6, n5, i4, o4) {
            let { measureSize: a4, startEdge: s2, endEdge: l2 } = t4, u2 = r6[0] && i4, c3 = function() {
              if (!u2)
                return 0;
              let t5 = r6[0];
              return d(e6[s2] - t5[s2]);
            }(), h2 = u2 ? parseFloat(o4.getComputedStyle(p(n5)).getPropertyValue(`margin-${l2}`)) : 0, f2 = r6.map(a4), m2 = r6.map((t5, e7, r7) => {
              let n6 = e7 === g(r7);
              return e7 ? n6 ? f2[e7] + h2 : r7[e7 + 1][s2] - t5[s2] : f2[e7] + c3;
            }).map(d);
            return { slideSizes: f2, slideSizesWithGaps: m2, startGap: c3, endGap: h2 };
          }(tn, te, tr, r5, N2 || !!Q2, i3), th = function(t4, e6, r6, n5, i4, o4, a4, l2) {
            let { startEdge: u2, endEdge: c3, direction: h2 } = t4, m2 = s(r6);
            return { groupSlides: function(t5) {
              return m2 ? f(t5).filter((t6) => t6 % r6 == 0).map((e7) => t5.slice(e7, e7 + r6)) : t5.length ? f(t5).reduce((r7, s2, f2) => {
                let m3 = p(r7) || 0, v2 = s2 === g(t5), y2 = i4[u2] - o4[m3][u2], b2 = i4[u2] - o4[s2][c3], x2 = n5 || 0 !== m3 ? 0 : h2(a4), w2 = d(b2 - (!n5 && v2 ? h2(l2) : 0) - (y2 + x2));
                return f2 && w2 > e6 + 2 && r7.push(s2), v2 && r7.push(t5.length), r7;
              }, []).map((e7, r7, n6) => {
                let i5 = Math.max(n6[r7 - 1] || 0);
                return t5.slice(i5, e7);
              }) : [];
            } };
          }(tn, ti, G2, N2, te, tr, tc, td), { snaps: tf, snapsAligned: tp } = function(t4, e6, r6, n5, i4) {
            let { startEdge: o4, endEdge: a4 } = t4, { groupSlides: s2 } = i4, l2 = s2(n5).map((t5) => p(t5)[a4] - t5[0][o4]).map(d).map(e6.measure), u2 = n5.map((t5) => r6[o4] - t5[o4]).map((t5) => -d(t5)), c3 = s2(u2).map((t5) => t5[0]).map((t5, e7) => t5 + l2[e7]);
            return { snaps: u2, snapsAligned: c3 };
          }(tn, ta, te, tr, th), tg = -p(tf) + p(tu), { snapsContained: tm, scrollContainLimit: tv } = function(t4, e6, r6, n5) {
            let i4, o4, a4 = x(-e6 + t4, 0), s2 = r6.map((t5, e7) => {
              let { min: n6, max: i5 } = a4, o5 = a4.constrain(t5), s3 = e7 === g(r6);
              return e7 ? s3 || function(t6, e8) {
                return 1 >= d(t6 - e8);
              }(n6, o5) ? n6 : function(t6, e8) {
                return 1 >= d(t6 - e8);
              }(i5, o5) ? i5 : o5 : i5;
            }).map((t5) => parseFloat(t5.toFixed(3))), l2 = (i4 = s2[0], o4 = p(s2), x(s2.lastIndexOf(i4), s2.indexOf(o4) + 1));
            return { snapsContained: function() {
              if (e6 <= t4 + 2)
                return [a4.max];
              if ("keepSnaps" === n5)
                return s2;
              let { min: r7, max: i5 } = l2;
              return s2.slice(r7, i5);
            }(), scrollContainLimit: l2 };
          }(ti, tg, tp, Q2), ty = ts ? tm : tp, { limit: tb } = (T2 = ty[0], { limit: x(N2 ? T2 - tg : p(ty), T2) }), tx = function t4(e6, r6, n5) {
            let { constrain: i4 } = x(0, e6), o4 = e6 + 1, a4 = s2(r6);
            function s2(t5) {
              return n5 ? d((o4 + t5) % o4) : i4(t5);
            }
            function l2() {
              return t4(e6, a4, n5);
            }
            let u2 = { get: function() {
              return a4;
            }, set: function(t5) {
              return a4 = s2(t5), u2;
            }, add: function(t5) {
              return l2().set(a4 + t5);
            }, clone: l2 };
            return u2;
          }(g(ty), H2, N2), tw = tx.clone(), tk = f(r5), tC = function(t4, e6, r6, n5) {
            let i4 = b(), o4 = 1e3 / 60, a4 = null, s2 = 0, l2 = 0;
            function u2(t5) {
              if (!l2)
                return;
              a4 || (a4 = t5, r6(), r6());
              let i5 = t5 - a4;
              for (a4 = t5, s2 += i5; s2 >= o4; )
                r6(), s2 -= o4;
              n5(s2 / o4), l2 && (l2 = e6.requestAnimationFrame(u2));
            }
            function c3() {
              e6.cancelAnimationFrame(l2), a4 = null, s2 = 0, l2 = 0;
            }
            return { init: function() {
              i4.add(t4, "visibilitychange", () => {
                t4.hidden && (a4 = null, s2 = 0);
              });
            }, destroy: function() {
              c3(), i4.clear();
            }, start: function() {
              l2 || (l2 = e6.requestAnimationFrame(u2));
            }, stop: c3, update: r6, render: n5 };
          }(n4, i3, () => ((t4) => {
            let { dragHandler: e6, scrollBody: r6, scrollBounds: n5, options: { loop: i4 } } = t4;
            i4 || n5.constrain(e6.pointerDown()), r6.seek();
          })(tF), (t4) => ((t5, e6) => {
            let { scrollBody: r6, translate: n5, location: i4, offsetLocation: o4, previousLocation: a4, scrollLooper: s2, slideLooper: l2, dragHandler: u2, animation: c3, eventHandler: d2, scrollBounds: h2, options: { loop: f2 } } = t5, p2 = r6.settled(), g2 = !h2.shouldConstrain(), m2 = f2 ? p2 : p2 && g2, v2 = m2 && !u2.pointerDown();
            v2 && c3.stop();
            let y2 = i4.get() * e6 + a4.get() * (1 - e6);
            o4.set(y2), f2 && (s2.loop(r6.direction()), l2.loop()), n5.to(o4.get()), v2 && d2.emit("settle"), m2 || d2.emit("scroll");
          })(tF, t4)), tS = ty[tx.get()], tE = w(tS), tM = w(tS), tP = w(tS), tR = w(tS), tL = function(t4, e6, r6, n5, i4) {
            let o4 = 0, a4 = 0, s2 = i4, l2 = 0.68, u2 = t4.get(), c3 = 0;
            function f2(t5) {
              return s2 = t5, g2;
            }
            function p2(t5) {
              return l2 = t5, g2;
            }
            let g2 = { direction: function() {
              return a4;
            }, duration: function() {
              return s2;
            }, velocity: function() {
              return o4;
            }, seek: function() {
              let e7 = n5.get() - t4.get(), i5 = 0;
              return s2 ? (r6.set(t4), o4 += e7 / s2, o4 *= l2, u2 += o4, t4.add(o4), i5 = u2 - c3) : (o4 = 0, r6.set(n5), t4.set(n5), i5 = e7), a4 = h(i5), c3 = u2, g2;
            }, settled: function() {
              return 1e-3 > d(n5.get() - e6.get());
            }, useBaseFriction: function() {
              return p2(0.68);
            }, useBaseDuration: function() {
              return f2(i4);
            }, useFriction: p2, useDuration: f2 };
            return g2;
          }(tE, tP, tM, tR, U2), tT = function(t4, e6, r6, n5, i4) {
            let { reachedAny: o4, removeOffset: a4, constrain: s2 } = n5;
            function l2(t5) {
              return t5.concat().sort((t6, e7) => d(t6) - d(e7))[0];
            }
            function u2(e7, n6) {
              let i5 = [e7, e7 + r6, e7 - r6];
              if (!t4)
                return e7;
              if (!n6)
                return l2(i5);
              let o5 = i5.filter((t5) => h(t5) === n6);
              return o5.length ? l2(o5) : p(i5) - r6;
            }
            return { byDistance: function(r7, n6) {
              let l3 = i4.get() + r7, { index: c3, distance: h2 } = function(r8) {
                let n7 = t4 ? a4(r8) : s2(r8), { index: i5 } = e6.map((t5, e7) => ({ diff: u2(t5 - n7, 0), index: e7 })).sort((t5, e7) => d(t5.diff) - d(e7.diff))[0];
                return { index: i5, distance: n7 };
              }(l3), f2 = !t4 && o4(l3);
              if (!n6 || f2)
                return { index: c3, distance: r7 };
              let p2 = r7 + u2(e6[c3] - h2, 0);
              return { index: c3, distance: p2 };
            }, byIndex: function(t5, r7) {
              let n6 = u2(e6[t5] - i4.get(), r7);
              return { index: t5, distance: n6 };
            }, shortcut: u2 };
          }(N2, ty, tg, tb, tR), tA = /* @__PURE__ */ function(t4, e6, r6, n5, i4, o4, a4) {
            function s2(i5) {
              let s3 = i5.distance, l2 = i5.index !== e6.get();
              o4.add(s3), s3 && (n5.duration() ? t4.start() : (t4.update(), t4.render(1), t4.update())), l2 && (r6.set(e6.get()), e6.set(i5.index), a4.emit("select"));
            }
            return { distance: function(t5, e7) {
              s2(i4.byDistance(t5, e7));
            }, index: function(t5, r7) {
              let n6 = e6.clone().set(t5);
              s2(i4.byIndex(n6.get(), r7));
            } };
          }(tC, tx, tw, tL, tT, tR, a3), tj = function(t4) {
            let { max: e6, length: r6 } = t4;
            return { get: function(t5) {
              return r6 ? -((t5 - e6) / r6) : 0;
            } };
          }(tb), tD = b(), tO = (j2 = {}, D2 = null, O2 = null, I2 = false, { init: function() {
            A2 = new IntersectionObserver((t4) => {
              I2 || (t4.forEach((t5) => {
                j2[r5.indexOf(t5.target)] = t5;
              }), D2 = null, O2 = null, a3.emit("slidesInView"));
            }, { root: e5.parentElement, threshold: $2 }), r5.forEach((t4) => A2.observe(t4));
          }, destroy: function() {
            A2 && A2.disconnect(), I2 = true;
          }, get: function() {
            let t4 = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0];
            if (t4 && D2)
              return D2;
            if (!t4 && O2)
              return O2;
            let e6 = v(j2).reduce((e7, r6) => {
              let n5 = parseInt(r6), { isIntersecting: i4 } = j2[n5];
              return (t4 && i4 || !t4 && !i4) && e7.push(n5), e7;
            }, []);
            return t4 && (D2 = e6), t4 || (O2 = e6), e6;
          } }), { slideRegistry: tI } = function(t4, e6, r6, n5, i4, o4) {
            let a4, { groupSlides: s2 } = i4, { min: l2, max: u2 } = n5;
            return { slideRegistry: (a4 = s2(o4), 1 === r6.length ? [o4] : t4 && "keepSnaps" !== e6 ? a4.slice(l2, u2).map((t5, e7, r7) => {
              let n6 = e7 === g(r7);
              return e7 ? n6 ? m(g(o4) - p(r7)[0] + 1, p(r7)[0]) : t5 : m(p(r7[0]) + 1);
            }) : a4) };
          }(ts, Q2, ty, tv, th, tk), t_ = /* @__PURE__ */ function(t4, e6, r6, n5, i4, o4, a4, l2) {
            let c3 = { passive: true, capture: true }, d2 = 0;
            function h2(t5) {
              "Tab" === t5.code && (d2 = (/* @__PURE__ */ new Date()).getTime());
            }
            return { init: function(f2) {
              l2 && (o4.add(document, "keydown", h2, false), e6.forEach((e7, h3) => {
                o4.add(e7, "focus", (e8) => {
                  (u(l2) || l2(f2, e8)) && function(e9) {
                    if ((/* @__PURE__ */ new Date()).getTime() - d2 > 10)
                      return;
                    a4.emit("slideFocusStart"), t4.scrollLeft = 0;
                    let o5 = r6.findIndex((t5) => t5.includes(e9));
                    s(o5) && (i4.useDuration(0), n5.index(o5, 0), a4.emit("slideFocus"));
                  }(h3);
                }, c3);
              }));
            } };
          }(t3, r5, tI, tA, tL, tD, a3, J), tF = { ownerDocument: n4, ownerWindow: i3, eventHandler: a3, containerRect: te, slideRects: tr, animation: tC, axis: tn, dragHandler: function(t4, e6, r6, n5, i4, o4, a4, s2, l2, c3, f2, p2, g2, m2, v2, w2, k2, C3) {
            let { cross: S3, direction: E4 } = t4, M3 = ["INPUT", "SELECT", "TEXTAREA"], P3 = { passive: false }, R3 = b(), L3 = b(), T3 = x(50, 225).constrain(m2.measure(20)), A3 = { mouse: 300, touch: 400 }, j3 = { mouse: 500, touch: 600 }, D3 = v2 ? 43 : 25, O3 = false, I3 = 0, _3 = 0, F3 = false, B3 = false, V3 = false, z3 = false;
            function H3(t5) {
              if (!y(t5, n5) && t5.touches.length >= 2)
                return N3(t5);
              let e7 = o4.readPoint(t5), r7 = o4.readPoint(t5, S3), a5 = d(e7 - I3), l3 = d(r7 - _3);
              if (!B3 && !z3 && (!t5.cancelable || !(B3 = a5 > l3)))
                return N3(t5);
              let u2 = o4.pointerMove(t5);
              a5 > w2 && (V3 = true), c3.useFriction(0.3).useDuration(0.75), s2.start(), i4.add(E4(u2)), t5.preventDefault();
            }
            function N3(t5) {
              var e7;
              let r7, n6, i5 = f2.byDistance(0, false).index !== p2.get(), a5 = o4.pointerUp(t5) * (v2 ? j3 : A3)[z3 ? "mouse" : "touch"], s3 = (e7 = E4(a5), r7 = p2.add(-1 * h(e7)), n6 = f2.byDistance(e7, !v2).distance, v2 || d(e7) < T3 ? n6 : k2 && i5 ? 0.5 * n6 : f2.byIndex(r7.get(), 0).distance), u2 = function(t6, e8) {
                var r8, n7;
                if (0 === t6 || 0 === e8 || d(t6) <= d(e8))
                  return 0;
                let i6 = (r8 = d(t6), n7 = d(e8), d(r8 - n7));
                return d(i6 / t6);
              }(a5, s3);
              B3 = false, F3 = false, L3.clear(), c3.useDuration(D3 - 10 * u2).useFriction(0.68 + u2 / 50), l2.distance(s3, !v2), z3 = false, g2.emit("pointerUp");
            }
            function U3(t5) {
              V3 && (t5.stopPropagation(), t5.preventDefault(), V3 = false);
            }
            return { init: function(t5) {
              C3 && R3.add(e6, "dragstart", (t6) => t6.preventDefault(), P3).add(e6, "touchmove", () => void 0, P3).add(e6, "touchend", () => void 0).add(e6, "touchstart", s3).add(e6, "mousedown", s3).add(e6, "touchcancel", N3).add(e6, "contextmenu", N3).add(e6, "click", U3, true);
              function s3(s4) {
                (u(C3) || C3(t5, s4)) && function(t6) {
                  let s5, l3 = y(t6, n5);
                  if ((z3 = l3, V3 = v2 && l3 && !t6.buttons && O3, O3 = d(i4.get() - a4.get()) >= 2, !l3 || 0 === t6.button) && (s5 = t6.target.nodeName || "", !M3.includes(s5))) {
                    let n6;
                    F3 = true, o4.pointerDown(t6), c3.useFriction(0).useDuration(0), i4.set(a4), n6 = z3 ? r6 : e6, L3.add(n6, "touchmove", H3, P3).add(n6, "touchend", N3).add(n6, "mousemove", H3, P3).add(n6, "mouseup", N3), I3 = o4.readPoint(t6), _3 = o4.readPoint(t6, S3), g2.emit("pointerDown");
                  }
                }(s4);
              }
            }, destroy: function() {
              R3.clear(), L3.clear();
            }, pointerDown: function() {
              return F3;
            } };
          }(tn, t3, n4, i3, tR, /* @__PURE__ */ function(t4, e6) {
            let r6, n5;
            function i4(t5) {
              return t5.timeStamp;
            }
            function o4(r7, n6) {
              let i5 = n6 || t4.scroll, o5 = `client${"x" === i5 ? "X" : "Y"}`;
              return (y(r7, e6) ? r7 : r7.touches[0])[o5];
            }
            return { pointerDown: function(t5) {
              return r6 = t5, n5 = t5, o4(t5);
            }, pointerMove: function(t5) {
              let e7 = o4(t5) - o4(n5), a4 = i4(t5) - i4(r6) > 170;
              return n5 = t5, a4 && (r6 = t5), e7;
            }, pointerUp: function(t5) {
              if (!r6 || !n5)
                return 0;
              let e7 = o4(n5) - o4(r6), a4 = i4(t5) - i4(r6), s2 = i4(t5) - i4(n5) > 170, l2 = e7 / a4;
              return a4 && !s2 && d(l2) > 0.1 ? l2 : 0;
            }, readPoint: o4 };
          }(tn, i3), tE, tC, tA, tL, tT, tx, a3, to, W2, K2, q2, Y), eventStore: tD, percentOfView: to, index: tx, indexPrevious: tw, limit: tb, location: tE, offsetLocation: tP, previousLocation: tM, options: o3, resizeHandler: function(t4, e6, r6, n5, i4, o4, a4) {
            let s2, l2, c3 = [t4].concat(n5), h2 = [], f2 = false;
            function p2(t5) {
              return i4.measureSize(a4.measure(t5));
            }
            return { init: function(i5) {
              o4 && (l2 = p2(t4), h2 = n5.map(p2), s2 = new ResizeObserver((r7) => {
                (u(o4) || o4(i5, r7)) && function(r8) {
                  for (let o5 of r8) {
                    if (f2)
                      return;
                    let r9 = o5.target === t4, a5 = n5.indexOf(o5.target), s3 = r9 ? l2 : h2[a5];
                    if (d(p2(r9 ? t4 : n5[a5]) - s3) >= 0.5) {
                      i5.reInit(), e6.emit("resize");
                      break;
                    }
                  }
                }(r7);
              }), r6.requestAnimationFrame(() => {
                c3.forEach((t5) => s2.observe(t5));
              }));
            }, destroy: function() {
              f2 = true, s2 && s2.disconnect();
            } };
          }(e5, a3, i3, r5, tn, Z2, tt), scrollBody: tL, scrollBounds: function(t4, e6, r6, n5, i4) {
            let o4 = i4.measure(10), a4 = i4.measure(50), s2 = x(0.1, 0.99), l2 = false;
            function u2() {
              return !l2 && !!t4.reachedAny(r6.get()) && !!t4.reachedAny(e6.get());
            }
            return { shouldConstrain: u2, constrain: function(i5) {
              if (!u2())
                return;
              let l3 = t4.reachedMin(e6.get()) ? "min" : "max", c3 = d(t4[l3] - e6.get()), h2 = r6.get() - e6.get(), f2 = s2.constrain(c3 / a4);
              r6.subtract(h2 * f2), !i5 && d(h2) < o4 && (r6.set(t4.constrain(r6.get())), n5.useDuration(25).useBaseFriction());
            }, toggleActive: function(t5) {
              l2 = !t5;
            } };
          }(tb, tP, tR, tL, to), scrollLooper: function(t4, e6, r6, n5) {
            let { reachedMin: i4, reachedMax: o4 } = x(e6.min + 0.1, e6.max + 0.1);
            return { loop: function(e7) {
              if (!(1 === e7 ? o4(r6.get()) : -1 === e7 && i4(r6.get())))
                return;
              let a4 = -1 * e7 * t4;
              n5.forEach((t5) => t5.add(a4));
            } };
          }(tg, tb, tP, [tE, tP, tM, tR]), scrollProgress: tj, scrollSnapList: ty.map(tj.get), scrollSnaps: ty, scrollTarget: tT, scrollTo: tA, slideLooper: function(t4, e6, r6, n5, i4, o4, a4, s2, l2) {
            let u2 = f(i4), c3 = f(i4).reverse(), d2 = g2(p2(c3, a4[0]), r6, false).concat(g2(p2(u2, e6 - a4[0] - 1), -r6, true));
            function h2(t5, e7) {
              return t5.reduce((t6, e8) => t6 - i4[e8], e7);
            }
            function p2(t5, e7) {
              return t5.reduce((t6, r7) => h2(t6, e7) > 0 ? t6.concat([r7]) : t6, []);
            }
            function g2(i5, a5, u3) {
              let c4 = o4.map((t5, r7) => ({ start: t5 - n5[r7] + 0.5 + a5, end: t5 + e6 - 0.5 + a5 }));
              return i5.map((e7) => {
                let n6 = u3 ? 0 : -r6, i6 = u3 ? r6 : 0, o5 = c4[e7][u3 ? "end" : "start"];
                return { index: e7, loopPoint: o5, slideLocation: w(-1), translate: k(t4, l2[e7]), target: () => s2.get() > o5 ? n6 : i6 };
              });
            }
            return { canLoop: function() {
              return d2.every((t5) => {
                let { index: r7 } = t5;
                return 0.1 >= h2(u2.filter((t6) => t6 !== r7), e6);
              });
            }, clear: function() {
              d2.forEach((t5) => t5.translate.clear());
            }, loop: function() {
              d2.forEach((t5) => {
                let { target: e7, translate: r7, slideLocation: n6 } = t5, i5 = e7();
                i5 !== n6.get() && (r7.to(i5), n6.set(i5));
              });
            }, loopPoints: d2 };
          }(tn, ti, tg, tl, tu, tf, ty, tP, r5), slideFocus: t_, slidesHandler: (F2 = false, { init: function(t4) {
            X && (_2 = new MutationObserver((e6) => {
              !F2 && (u(X) || X(t4, e6)) && function(e7) {
                for (let r6 of e7)
                  if ("childList" === r6.type) {
                    t4.reInit(), a3.emit("slidesChanged");
                    break;
                  }
              }(e6);
            })).observe(e5, { childList: true });
          }, destroy: function() {
            _2 && _2.disconnect(), F2 = true;
          } }), slidesInView: tO, slideIndexes: tk, slideRegistry: tI, slidesToScroll: th, target: tR, translate: k(tn, e5) };
          return tF;
        }(t2, M, P, L, T, r4, O);
        return r4.loop && !n3.slideLooper.canLoop() ? e4(Object.assign({}, r4, { loop: false })) : n3;
      }(U), F([N, ...W.map((t3) => {
        let { options: e4 } = t3;
        return e4;
      })]).forEach((t3) => D.add(t3, "change", $)), U.active && (a2.translate.to(a2.location.get()), a2.animation.init(), a2.slidesInView.init(), a2.slideFocus.init(Z), a2.eventHandler.init(Z), a2.resizeHandler.init(Z), a2.slidesHandler.init(Z), a2.options.loop && a2.slideLooper.loop(), M.offsetParent && P.length && a2.dragHandler.init(Z), E2 = j.init(Z, W)));
    }
    function $(t3, e3) {
      let r3 = Q();
      G(), K(I({ startIndex: r3 }, t3), e3), O.emit("reInit");
    }
    function G() {
      a2.dragHandler.destroy(), a2.eventStore.clear(), a2.translate.clear(), a2.slideLooper.clear(), a2.resizeHandler.destroy(), a2.slidesHandler.destroy(), a2.slidesInView.destroy(), a2.animation.destroy(), j.destroy(), D.clear();
    }
    function q(t3, e3, r3) {
      U.active && !H && (a2.scrollBody.useBaseFriction().useDuration(true === e3 ? 0 : U.duration), a2.scrollTo.index(t3, r3 || 0));
    }
    function Q() {
      return a2.index.get();
    }
    let Z = { canScrollNext: function() {
      return a2.index.add(1).get() !== Q();
    }, canScrollPrev: function() {
      return a2.index.add(-1).get() !== Q();
    }, containerNode: function() {
      return M;
    }, internalEngine: function() {
      return a2;
    }, destroy: function() {
      H || (H = true, D.clear(), G(), O.emit("destroy"), O.clear());
    }, off: V, on: B, emit: z, plugins: function() {
      return E2;
    }, previousScrollSnap: function() {
      return a2.indexPrevious.get();
    }, reInit: $, rootNode: function() {
      return t2;
    }, scrollNext: function(t3) {
      q(a2.index.add(1).get(), t3, -1);
    }, scrollPrev: function(t3) {
      q(a2.index.add(-1).get(), t3, 1);
    }, scrollProgress: function() {
      return a2.scrollProgress.get(a2.offsetLocation.get());
    }, scrollSnapList: function() {
      return a2.scrollSnapList;
    }, scrollTo: q, selectedScrollSnap: Q, slideNodes: function() {
      return P;
    }, slidesInView: function() {
      return a2.slidesInView.get();
    }, slidesNotInView: function() {
      return a2.slidesInView.get(false);
    } };
    return K(e2, r2), setTimeout(() => O.emit("init"), 0), Z;
  }
  function E() {
    let t2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, e2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [], r2 = (0, n.useRef)(t2), i2 = (0, n.useRef)(e2), [s2, l2] = (0, n.useState)(), [u2, c2] = (0, n.useState)(), d2 = (0, n.useCallback)(() => {
      s2 && s2.reInit(r2.current, i2.current);
    }, [s2]);
    return (0, n.useEffect)(() => {
      o(r2.current, t2) || (r2.current = t2, d2());
    }, [t2, d2]), (0, n.useEffect)(() => {
      !function(t3, e3) {
        if (t3.length !== e3.length)
          return false;
        let r3 = a(t3), n2 = a(e3);
        return r3.every((t4, e4) => o(t4, n2[e4]));
      }(i2.current, e2) && (i2.current = e2, d2());
    }, [e2, d2]), (0, n.useEffect)(() => {
      if ("u" > typeof window && window.document && window.document.createElement && u2) {
        S.globalOptions = E.globalOptions;
        let t3 = S(u2, r2.current, i2.current);
        return l2(t3), () => t3.destroy();
      }
      l2(void 0);
    }, [u2, l2]), [c2, s2];
  }
  S.globalOptions = void 0, E.globalOptions = void 0;
}, S1(t) {
  t.exports = function t2(e, r) {
    if (e === r)
      return true;
    if (e && r && "object" == typeof e && "object" == typeof r) {
      if (e.constructor !== r.constructor)
        return false;
      if (Array.isArray(e)) {
        if ((n = e.length) != r.length)
          return false;
        for (i = n; 0 != i--; )
          if (!t2(e[i], r[i]))
            return false;
        return true;
      }
      if (e.constructor === RegExp)
        return e.source === r.source && e.flags === r.flags;
      if (e.valueOf !== Object.prototype.valueOf)
        return e.valueOf() === r.valueOf();
      if (e.toString !== Object.prototype.toString)
        return e.toString() === r.toString();
      if ((n = (o = Object.keys(e)).length) !== Object.keys(r).length)
        return false;
      for (i = n; 0 != i--; )
        if (!Object.prototype.hasOwnProperty.call(r, o[i]))
          return false;
      for (i = n; 0 != i--; ) {
        var n, i, o, a = o[i];
        if (!t2(e[a], r[a]))
          return false;
      }
      return true;
    }
    return e != e && r != r;
  };
}, u6(t, e, r) {
  r.d(e, { l: () => q });
  var n = r("D"), i = r("WC"), o = r("R7"), a = r("Tg");
  class s {
    constructor(t2) {
      this.stop = () => this.runAll("stop"), this.animations = t2.filter(Boolean);
    }
    get finished() {
      return Promise.all(this.animations.map((t2) => t2.finished));
    }
    getAll(t2) {
      return this.animations[0][t2];
    }
    setAll(t2, e2) {
      for (let r2 = 0; r2 < this.animations.length; r2++)
        this.animations[r2][t2] = e2;
    }
    attachTimeline(t2) {
      let e2 = this.animations.map((e3) => e3.attachTimeline(t2));
      return () => {
        e2.forEach((t3, e3) => {
          t3 && t3(), this.animations[e3].stop();
        });
      };
    }
    get time() {
      return this.getAll("time");
    }
    set time(t2) {
      this.setAll("time", t2);
    }
    get speed() {
      return this.getAll("speed");
    }
    set speed(t2) {
      this.setAll("speed", t2);
    }
    get state() {
      return this.getAll("state");
    }
    get startTime() {
      return this.getAll("startTime");
    }
    get duration() {
      return l(this.animations, "duration");
    }
    get iterationDuration() {
      return l(this.animations, "iterationDuration");
    }
    runAll(t2) {
      this.animations.forEach((e2) => e2[t2]());
    }
    play() {
      this.runAll("play");
    }
    pause() {
      this.runAll("pause");
    }
    cancel() {
      this.runAll("cancel");
    }
    complete() {
      this.runAll("complete");
    }
  }
  function l(t2, e2) {
    let r2 = 0;
    for (let n2 = 0; n2 < t2.length; n2++) {
      let i2 = t2[n2][e2];
      null !== i2 && i2 > r2 && (r2 = i2);
    }
    return r2;
  }
  class u extends s {
    then(t2, e2) {
      return this.finished.finally(t2).then(() => {
      });
    }
  }
  var c = r("vg"), d = r("rj"), h = r("oR"), f = r("AY"), p = r("s"), g = r("NO"), m = r("bS"), v = r("Q"), y = r("Gj"), b = r("Ci"), x = r("Nd"), w = r("CU");
  function k(t2, e2) {
    var r2;
    let n2;
    return (0, w.h)(t2) ? t2[r2 = t2.length, ((e2 - 0) % (n2 = r2 - 0) + n2) % n2 + 0] : t2;
  }
  var C = r("b4"), S = r("g6");
  function E(t2) {
    return "object" == typeof t2 && !Array.isArray(t2);
  }
  function M(t2, e2, r2, n2) {
    return null == t2 ? [] : "string" == typeof t2 && E(e2) ? (0, S.K)(t2, r2, n2) : t2 instanceof NodeList ? Array.from(t2) : Array.isArray(t2) ? t2.filter((t3) => null != t3) : [t2];
  }
  function P(t2, e2, r2, n2) {
    var _a;
    return "number" == typeof e2 ? e2 : e2.startsWith("-") || e2.startsWith("+") ? Math.max(0, t2 + parseFloat(e2)) : "<" === e2 ? r2 : e2.startsWith("<") ? Math.max(0, r2 + parseFloat(e2.slice(1))) : (_a = n2.get(e2)) != null ? _a : t2;
  }
  var R = r("Fx");
  function L(t2, e2) {
    return t2.at !== e2.at ? t2.at - e2.at : null === t2.value ? 1 : null === e2.value ? -1 : 0;
  }
  function T(t2, e2) {
    return e2.has(t2) || e2.set(t2, {}), e2.get(t2);
  }
  function A(t2, e2) {
    return e2[t2] || (e2[t2] = []), e2[t2];
  }
  let j = (t2) => "number" == typeof t2, D = (t2) => t2.every(j);
  var O = r("Vr"), I = r("WH"), _ = r("jp"), F = r("ty"), B = r("Kj"), V = r("k"), z = r("x0"), H = r("h7"), N = r("Iz");
  class U extends N.BX {
    constructor() {
      super(...arguments), this.type = "object";
    }
    readValueFromInstance(t2, e2) {
      if (e2 in t2) {
        let r2 = t2[e2];
        if ("string" == typeof r2 || "number" == typeof r2)
          return r2;
      }
    }
    getBaseTargetFromProps() {
    }
    removeValueFromRenderState(t2, e2) {
      delete e2.output[t2];
    }
    measureInstanceViewportBox() {
      return (0, H.ge)();
    }
    build(t2, e2) {
      Object.assign(t2.output, e2);
    }
    renderInstance(t2, e2) {
      let { output: r2 } = e2;
      Object.assign(t2, r2);
    }
    sortInstanceNodePosition() {
      return 0;
    }
  }
  function W(t2) {
    let e2 = { presenceContext: null, props: {}, visualState: { renderState: { transform: {}, transformOrigin: {}, style: {}, vars: {}, attrs: {} }, latestValues: {} } }, r2 = (0, F.x)(t2) && !(0, B.h)(t2) ? new V.l(e2) : new z.M(e2);
    r2.mount(t2), I.C.set(t2, r2);
  }
  function K(t2) {
    let e2 = new U({ presenceContext: null, props: {}, visualState: { renderState: { output: {} }, latestValues: {} } });
    e2.mount(t2), I.C.set(t2, e2);
  }
  function $(t2, e2, r2, n2) {
    let i2 = [];
    if ((0, v.S)(t2) || "number" == typeof t2 || "string" == typeof t2 && !E(e2))
      i2.push((0, O.z)(t2, E(e2) && e2.default || e2, r2 && r2.default || r2));
    else {
      if (null == t2)
        return i2;
      let o2 = M(t2, e2, n2), a2 = o2.length;
      (0, b.V)(!!a2, "No valid elements provided.", "no-valid-elements");
      for (let t3 = 0; t3 < a2; t3++) {
        let n3 = o2[t3], s2 = n3 instanceof Element ? W : K;
        I.C.has(n3) || s2(n3);
        let l2 = I.C.get(n3), u2 = { ...r2 };
        "delay" in u2 && "function" == typeof u2.delay && (u2.delay = u2.delay(t3, a2)), i2.push(...(0, _.$)(l2, { ...e2, transition: u2 }, {}));
      }
    }
    return i2;
  }
  function G() {
    let t2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, { scope: e2, reduceMotion: r2, skipAnimations: n2 } = t2;
    return function(t3, i2, o2) {
      var a2;
      let s2, l2 = [], w2 = {};
      if (void 0 !== r2 && (w2.reduceMotion = r2), void 0 !== n2 && (w2.skipAnimations = n2), Array.isArray(t3) && t3.some(Array.isArray)) {
        let r3, { onComplete: n3, ...o3 } = i2 || {};
        "function" == typeof n3 && (s2 = n3), a2 = { ...w2, ...o3 }, r3 = [], function(t4) {
          let { defaultTransition: e3 = {}, ...r4 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, n4 = arguments.length > 2 ? arguments[2] : void 0, i3 = arguments.length > 3 ? arguments[3] : void 0, o4 = e3.duration || 0.3, a3 = /* @__PURE__ */ new Map(), s3 = /* @__PURE__ */ new Map(), l3 = {}, u2 = /* @__PURE__ */ new Map(), d2 = 0, h2 = 0, w3 = 0;
          for (let r5 = 0; r5 < t4.length; r5++) {
            let a4 = t4[r5];
            if ("string" == typeof a4) {
              u2.set(a4, h2);
              continue;
            }
            if (!Array.isArray(a4)) {
              u2.set(a4.name, P(h2, a4.at, d2, u2));
              continue;
            }
            let [C2, L2, j2 = {}] = a4;
            void 0 !== j2.at && (h2 = P(h2, j2.at, d2, u2));
            let O2 = 0, I2 = function(t5, r6, n5) {
              var a5;
              let s4 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0, l4 = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0, u3 = Array.isArray(a5 = t5) ? a5 : [a5], { delay: d3 = 0, times: v2 = (0, f.Z)(u3), type: C3 = e3.type || "keyframes", repeat: S4, repeatType: E3, repeatDelay: M2 = 0, ...P2 } = r6, { ease: L3 = e3.ease || "easeOut", duration: T2 } = r6, A2 = "function" == typeof d3 ? d3(s4, l4) : d3, j3 = u3.length, I3 = (0, p.W)(C3) ? C3 : i3 == null ? void 0 : i3[C3 || "keyframes"];
              if (j3 <= 2 && I3) {
                let t6 = 100;
                2 === j3 && D(u3) && (t6 = Math.abs(u3[1] - u3[0]));
                let r7 = { ...e3, ...P2 };
                void 0 !== T2 && (r7.duration = (0, y.f)(T2));
                let n6 = (0, g.X)(r7, t6, I3);
                L3 = n6.ease, T2 = n6.duration;
              }
              T2 != null ? T2 : T2 = o4;
              let _2 = h2 + A2;
              1 === v2.length && 0 === v2[0] && (v2[1] = 1);
              let F2 = v2.length - u3.length;
              if (F2 > 0 && (0, m.f)(v2, F2), 1 === u3.length && u3.unshift(null), S4 && (0, b.$)(S4 < 20, `Sequence segments can't repeat ${S4} times \u2014 ignoring repeat option. Use a value below 20 or apply repeat at the sequence level instead.`), S4 && S4 < 20) {
                let t6 = T2 > 0 ? M2 / T2 : 0;
                T2 = T2 * (S4 + 1) + M2 * S4;
                let e4 = [...u3], r7 = [...v2], n6 = [...L3 = Array.isArray(L3) ? [...L3] : [L3]], i4 = "reverse" === E3 || "mirror" === E3, o5 = e4, a6 = n6;
                i4 && (o5 = [...e4].reverse(), "reverse" === E3 && (a6 = [...n6].reverse().map((t7) => "function" == typeof t7 ? (0, x.G)(t7) : t7)));
                for (let s5 = 0; s5 < S4; s5++) {
                  let l5 = i4 && s5 % 2 == 0, c2 = l5 ? o5 : e4, d4 = l5 ? a6 : n6, h3 = (s5 + 1) * (1 + t6);
                  t6 > 0 && (u3.push(u3[u3.length - 1]), v2.push(h3), L3.push("linear")), u3.push(...c2);
                  for (let t7 = 0; t7 < c2.length; t7++)
                    v2.push(r7[t7] + h3), L3.push(0 === t7 ? "linear" : k(d4, t7 - 1));
                }
                !function(t7, e5) {
                  let r8 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, n7 = e5 + 1 + e5 * r8;
                  for (let e6 = 0; e6 < t7.length; e6++)
                    t7[e6] = t7[e6] / n7;
                }(v2, S4, t6);
              }
              let B2 = _2 + T2;
              !function(t6, e4, r7, n6, i4, o5) {
                for (let e5 = 0; e5 < t6.length; e5++) {
                  let r8 = t6[e5];
                  r8.at > i4 && r8.at < o5 && ((0, c.Ai)(t6, r8), e5--);
                }
                for (let a6 = 0; a6 < e4.length; a6++)
                  t6.push({ value: e4[a6], at: (0, R.k)(i4, o5, n6[a6]), easing: k(r7, a6) });
              }(n5, u3, L3, v2, _2, B2), O2 = Math.max(A2 + T2, O2), w3 = Math.max(B2, w3);
            };
            if ((0, v.S)(C2))
              I2(L2, j2, A("default", T(C2, s3)));
            else {
              let t5 = M(C2, L2, n4, l3), e4 = t5.length;
              for (let r6 = 0; r6 < e4; r6++) {
                let n5 = T(t5[r6], s3);
                for (let t6 in L2) {
                  var S3, E2;
                  I2(L2[t6], (S3 = j2, E2 = t6, S3 && S3[E2] ? { ...S3, ...S3[E2] } : { ...S3 }), A(t6, n5), r6, e4);
                }
              }
            }
            d2 = h2, h2 += O2;
          }
          return s3.forEach((t5, n5) => {
            for (let i4 in t5) {
              let o5 = t5[i4];
              o5.sort(L);
              let s4 = [], l4 = [], u3 = [];
              for (let t6 = 0; t6 < o5.length; t6++) {
                let { at: e4, value: r5, easing: n6 } = o5[t6];
                s4.push(r5), l4.push((0, C.q)(0, w3, e4)), u3.push(n6 || "easeOut");
              }
              0 !== l4[0] && (l4.unshift(0), s4.unshift(s4[0]), u3.unshift("easeInOut")), 1 !== l4[l4.length - 1] && (l4.push(1), s4.push(null)), a3.has(n5) || a3.set(n5, { keyframes: {}, transition: {} });
              let c2 = a3.get(n5);
              c2.keyframes[i4] = s4;
              let { type: d3, ...h3 } = e3;
              c2.transition[i4] = { ...h3, duration: w3, ease: u3, times: l4, ...r4 };
            }
          }), a3;
        }(t3.map((t4) => {
          if (Array.isArray(t4) && "function" == typeof t4[0]) {
            let e3 = t4[0], r4 = (0, d.OQ)(0);
            return (r4.on("change", e3), 1 === t4.length) ? [r4, [0, 1]] : 2 === t4.length ? [r4, [0, 1], t4[1]] : [r4, t4[1], t4[2]];
          }
          return t4;
        }), a2, e2, { spring: h.o }).forEach((t4, e3) => {
          let { keyframes: n4, transition: i3 } = t4;
          r3.push(...$(e3, n4, i3));
        }), l2 = r3;
      } else {
        let { onComplete: r3, ...n3 } = o2 || {};
        "function" == typeof r3 && (s2 = r3), l2 = $(t3, i2, { ...w2, ...n3 }, e2);
      }
      let S2 = new u(l2);
      return s2 && S2.finished.then(s2), e2 && (e2.animations.push(S2), S2.finished.then(() => {
        (0, c.Ai)(e2.animations, S2);
      })), S2;
    };
  }
  function q() {
    var _a;
    var t2;
    let e2 = (0, i.M)(() => ({ current: null, animations: [] })), r2 = (_a = function() {
      let t3 = (0, a.I)(), { reducedMotion: e3 } = (0, n.useContext)(o.Q);
      return "never" !== e3 && ("always" === e3 || t3);
    }()) != null ? _a : void 0, { skipAnimations: s2 } = (0, n.useContext)(o.Q), l2 = (0, n.useMemo)(() => G({ scope: e2, reduceMotion: r2, skipAnimations: s2 }), [e2, r2, s2]);
    return t2 = () => {
      e2.animations.forEach((t3) => t3.stop()), e2.animations.length = 0;
    }, (0, n.useEffect)(() => () => t2(), []), [e2, l2];
  }
  G();
}, AU(t, e, r) {
  r.d(e, { N: () => b });
  var n = r("J"), i = r("D"), o = r("BW"), a = r("WC"), s = r("VG"), l = r("g"), u = r("rU"), c = r("R7");
  function d(t2, e2) {
    if ("function" == typeof t2)
      return t2(e2);
    null != t2 && (t2.current = e2);
  }
  class h extends i.Component {
    getSnapshotBeforeUpdate(t2) {
      let e2 = this.props.childRef.current;
      if ((0, u.s)(e2) && t2.isPresent && !this.props.isPresent && false !== this.props.pop) {
        let t3 = e2.offsetParent, r2 = (0, u.s)(t3) && t3.offsetWidth || 0, n2 = (0, u.s)(t3) && t3.offsetHeight || 0, i2 = getComputedStyle(e2), o2 = this.props.sizeRef.current;
        o2.height = parseFloat(i2.height), o2.width = parseFloat(i2.width), o2.top = e2.offsetTop, o2.left = e2.offsetLeft, o2.right = r2 - o2.width - o2.left, o2.bottom = n2 - o2.height - o2.top, o2.direction = i2.direction;
      }
      return null;
    }
    componentDidUpdate() {
    }
    render() {
      return this.props.children;
    }
  }
  function f(t2) {
    var _a, _b;
    let { children: e2, isPresent: r2, anchorX: o2, anchorY: a2, root: s2, pop: l2 } = t2, u2 = (0, i.useId)(), f2 = (0, i.useRef)(null), p2 = (0, i.useRef)({ width: 0, height: 0, top: 0, left: 0, right: 0, bottom: 0, direction: "ltr" }), { nonce: g2 } = (0, i.useContext)(c.Q), m2 = function() {
      for (var t3 = arguments.length, e3 = Array(t3), r3 = 0; r3 < t3; r3++)
        e3[r3] = arguments[r3];
      return i.useCallback(function() {
        for (var t4 = arguments.length, e4 = Array(t4), r4 = 0; r4 < t4; r4++)
          e4[r4] = arguments[r4];
        return (t5) => {
          let r5 = false, n2 = e4.map((e5) => {
            let n3 = d(e5, t5);
            return r5 || "function" != typeof n3 || (r5 = true), n3;
          });
          if (r5)
            return () => {
              for (let t6 = 0; t6 < n2.length; t6++) {
                let r6 = n2[t6];
                "function" == typeof r6 ? r6() : d(e4[t6], null);
              }
            };
        };
      }(...e3), e3);
    }(f2, false !== l2 ? (_b = (_a = e2.props) == null ? void 0 : _a.ref) != null ? _b : e2 == null ? void 0 : e2.ref : void 0);
    return (0, i.useInsertionEffect)(() => {
      let { width: t3, height: e3, top: n2, left: i2, right: c2, bottom: d2, direction: h2 } = p2.current;
      if (r2 || false === l2 || !f2.current || !t3 || !e3)
        return;
      let m3 = "rtl" === h2, v2 = "left" === o2 ? m3 ? `right: ${c2}` : `left: ${i2}` : m3 ? `left: ${i2}` : `right: ${c2}`, y2 = "bottom" === a2 ? `bottom: ${d2}` : `top: ${n2}`;
      f2.current.dataset.motionPopId = u2;
      let b2 = document.createElement("style");
      g2 && (b2.nonce = g2);
      let x = s2 != null ? s2 : document.head;
      return x.appendChild(b2), b2.sheet && b2.sheet.insertRule(`
          [data-motion-pop-id="${u2}"] {
            position: absolute !important;
            width: ${t3}px !important;
            height: ${e3}px !important;
            ${v2}px !important;
            ${y2}px !important;
          }
        `), () => {
        var _a2;
        (_a2 = f2.current) == null ? void 0 : _a2.removeAttribute("data-motion-pop-id"), x.contains(b2) && x.removeChild(b2);
      };
    }, [r2]), (0, n.jsx)(h, { isPresent: r2, childRef: f2, sizeRef: p2, pop: l2, children: false === l2 ? e2 : i.cloneElement(e2, { ref: m2 }) });
  }
  let p = (t2) => {
    let { children: e2, initial: r2, isPresent: o2, onExitComplete: u2, custom: c2, presenceAffectsLayout: d2, mode: h2, anchorX: p2, anchorY: m2, root: v2 } = t2, y2 = (0, a.M)(g), b2 = (0, i.useId)(), x = (0, i.useRef)(o2), w = (0, i.useRef)(u2);
    (0, s.E)(() => {
      x.current = o2, w.current = u2;
    });
    let k = true, C = (0, i.useMemo)(() => (k = false, { id: b2, initial: r2, isPresent: o2, custom: c2, onExitComplete: (t3) => {
      for (let e3 of (y2.set(t3, true), y2.values()))
        if (!e3)
          return;
      u2 && u2();
    }, register: (t3) => (y2.set(t3, false), () => {
      var _a;
      y2.delete(t3), x.current || y2.size || ((_a = w.current) == null ? void 0 : _a.call(w));
    }) }), [o2, y2, u2]);
    return d2 && k && (C = { ...C }), (0, i.useMemo)(() => {
      y2.forEach((t3, e3) => y2.set(e3, false));
    }, [o2]), i.useEffect(() => {
      o2 || y2.size || !u2 || u2();
    }, [o2]), e2 = (0, n.jsx)(f, { pop: "popLayout" === h2, isPresent: o2, anchorX: p2, anchorY: m2, root: v2, children: e2 }), (0, n.jsx)(l.t.Provider, { value: C, children: e2 });
  };
  function g() {
    return /* @__PURE__ */ new Map();
  }
  var m = r("P9");
  let v = (t2) => t2.key || "";
  function y(t2) {
    let e2 = [];
    return i.Children.forEach(t2, (t3) => {
      (0, i.isValidElement)(t3) && e2.push(t3);
    }), e2;
  }
  let b = (t2) => {
    let { children: e2, custom: r2, initial: l2 = true, onExitComplete: u2, presenceAffectsLayout: c2 = true, mode: d2 = "sync", propagate: h2 = false, anchorX: f2 = "left", anchorY: g2 = "top", root: b2 } = t2, [x, w] = (0, m.xQ)(h2), k = (0, i.useMemo)(() => y(e2), [e2]), C = h2 && !x ? [] : k.map(v), S = (0, i.useRef)(true), E = (0, i.useRef)(k), M = (0, a.M)(() => /* @__PURE__ */ new Map()), P = (0, i.useRef)(/* @__PURE__ */ new Set()), [R, L] = (0, i.useState)(k), [T, A] = (0, i.useState)(k);
    (0, s.E)(() => {
      S.current = false, E.current = k;
      for (let t3 = 0; t3 < T.length; t3++) {
        let e3 = v(T[t3]);
        C.includes(e3) ? (M.delete(e3), P.current.delete(e3)) : true !== M.get(e3) && M.set(e3, false);
      }
    }, [T, C.length, C.join("-")]);
    let j = [];
    if (k !== R) {
      let t3 = [...k];
      for (let e3 = 0; e3 < T.length; e3++) {
        let r3 = T[e3], n2 = v(r3);
        C.includes(n2) || (t3.splice(e3, 0, r3), j.push(r3));
      }
      return "wait" === d2 && j.length && (t3 = j), A(y(t3)), L(k), null;
    }
    let { forceRender: D } = (0, i.useContext)(o.L);
    return (0, n.jsx)(n.Fragment, { children: T.map((t3) => {
      let e3 = v(t3), i2 = (!h2 || !!x) && (k === T || C.includes(e3));
      return (0, n.jsx)(p, { isPresent: i2, initial: (!S.current || !!l2) && void 0, custom: r2, presenceAffectsLayout: c2, mode: d2, root: b2, onExitComplete: i2 ? void 0 : () => {
        if (P.current.has(e3) || !M.has(e3))
          return;
        P.current.add(e3), M.set(e3, true);
        let t4 = true;
        M.forEach((e4) => {
          e4 || (t4 = false);
        }), t4 && (D == null ? void 0 : D(), A(E.current), h2 && (w == null ? void 0 : w()), u2 && u2());
      }, anchorX: f2, anchorY: g2, children: t3 }, e3);
    }) });
  };
}, P9(t, e, r) {
  var n = r("D"), i = r("g");
  function o() {
    let t2 = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0], e2 = (0, n.useContext)(i.t);
    if (null === e2)
      return [true, null];
    let { isPresent: r2, onExitComplete: o2, register: a } = e2, s = (0, n.useId)();
    (0, n.useEffect)(() => {
      if (t2)
        return a(s);
    }, [t2]);
    let l = (0, n.useCallback)(() => t2 && o2 && o2(s), [s, o2, t2]);
    return !r2 && o2 ? [false, l] : [true];
  }
  r.d(e, { xQ: () => o });
}, Ki(t, e, r) {
  r.d(e, { o: () => c });
  var n = r("J"), i = r("D"), o = r("BW");
  let a = (0, i.createContext)(null);
  var s = r("TL"), l = r("VG");
  let u = (t2) => !t2.isLayoutDirty && t2.willUpdate(false), c = (t2) => {
    let { children: e2, id: r2, inherit: c2 = true } = t2, d = (0, i.useContext)(o.L), h = (0, i.useContext)(a), [f, p] = function() {
      let t3, e3 = (t3 = (0, i.useRef)(false), (0, l.E)(() => (t3.current = true, () => {
        t3.current = false;
      }), []), t3), [r3, n2] = (0, i.useState)(0), o2 = (0, i.useCallback)(() => {
        e3.current && n2(r3 + 1);
      }, [r3]);
      return [(0, i.useCallback)(() => s.Gt.postRender(o2), [o2]), r3];
    }(), g = (0, i.useRef)(null), m = d.id || h;
    if (null === g.current) {
      let t3, e3, n2, i2;
      (true == (true === (i2 = c2)) || "id" === i2) && m && (r2 = r2 ? m + "-" + r2 : m), g.current = { id: r2, group: true === c2 && d.group || (t3 = /* @__PURE__ */ new Set(), e3 = /* @__PURE__ */ new WeakMap(), { add: (r3) => {
        t3.add(r3), e3.set(r3, r3.addEventListener("willUpdate", n2));
      }, remove: (r3) => {
        t3.delete(r3);
        let i3 = e3.get(r3);
        i3 && (i3(), e3.delete(r3)), n2();
      }, dirty: n2 = () => t3.forEach(u) }) };
    }
    let v = (0, i.useMemo)(() => ({ ...g.current, forceRender: f }), [p]);
    return (0, n.jsx)(o.L.Provider, { value: v, children: e2 });
  };
}, m(t, e, r) {
  var n = r("J"), i = r("D"), o = r("vb"), a = r("R7"), s = r("Pa"), l = r("WC");
  function u(t2) {
    let { children: e2, isValidProp: r2, ...u2 } = t2;
    r2 && (0, s.D)(r2);
    let c = (0, i.useContext)(a.Q);
    (u2 = { ...c, ...u2 }).transition = (0, o.K)(u2.transition, c.transition), u2.isStatic = (0, l.M)(() => u2.isStatic);
    let d = (0, i.useMemo)(() => u2, [JSON.stringify(u2.transition), u2.transformPagePoint, u2.reducedMotion, u2.skipAnimations]);
    return (0, n.jsx)(a.Q.Provider, { value: d, children: e2 });
  }
  r.d(e, { x: () => u });
}, BW(t, e, r) {
  let n = (0, r("D").createContext)({});
  r.d(e, {}, { L: n });
}, R7(t, e, r) {
  let n = (0, r("D").createContext)({ transformPagePoint: (t2) => t2, isStatic: false, reducedMotion: "never" });
  r.d(e, {}, { Q: n });
}, g(t, e, r) {
  let n = (0, r("D").createContext)(null);
  r.d(e, {}, { t: n });
}, Pa(t, e, r) {
  r.d(e, { J: () => l, D: () => s });
  var n = r("Q");
  let i = /* @__PURE__ */ new Set(["animate", "exit", "variants", "initial", "style", "values", "variants", "transition", "transformTemplate", "custom", "inherit", "onBeforeLayoutMeasure", "onAnimationStart", "onAnimationComplete", "onUpdate", "onDragStart", "onDrag", "onDragEnd", "onMeasureDragConstraints", "onDirectionLock", "onDragTransitionEnd", "_dragX", "_dragY", "onHoverStart", "onHoverEnd", "onViewportEnter", "onViewportLeave", "globalTapTarget", "propagate", "ignoreStrict", "viewport"]);
  function o(t2) {
    return t2.startsWith("while") || t2.startsWith("drag") && "draggable" !== t2 || t2.startsWith("layout") || t2.startsWith("onTap") || t2.startsWith("onPan") || t2.startsWith("onLayout") || i.has(t2);
  }
  let a = (t2) => !o(t2);
  function s(t2) {
    "function" == typeof t2 && (a = (e2) => e2.startsWith("on") ? !o(e2) : t2(e2));
  }
  try {
    s(r("vi")("@emotion/is-prop-valid").default);
  } catch {
  }
  function l(t2, e2, r2) {
    let i2 = {};
    for (let s2 in t2)
      ("values" !== s2 || "object" != typeof t2.values) && !(0, n.S)(t2[s2]) && (a(s2) || true === r2 && o(s2) || !e2 && !o(s2) || t2.draggable && s2.startsWith("onDrag")) && (i2[s2] = t2[s2]);
    return i2;
  }
}, Tg(t, e, r) {
  var n = r("l"), i = r("Nym"), o = r("D");
  function a() {
    n.r.current || (0, i.U)();
    let [t2] = (0, o.useState)(n.O.current);
    return t2;
  }
  r.d(e, { I: () => a });
}, WC(t, e, r) {
  var n = r("D");
  function i(t2) {
    let e2 = (0, n.useRef)(null);
    return null === e2.current && (e2.current = t2()), e2.current;
  }
  r.d(e, { M: () => i });
}, VG(t, e, r) {
  r.d(e, { E: () => i });
  var n = r("D");
  let i = "u" > typeof window ? n.useLayoutEffect : n.useEffect;
}, c(t, e, r) {
  r.d(e, { m: () => b });
  var n = r("Ci"), i = r("Gj"), o = r("qO"), a = r("y"), s = r("P");
  let l = {};
  function u(t2, e2) {
    let r2 = (0, s.p)(t2);
    return () => {
      var _a;
      return (_a = l[e2]) != null ? _a : r2();
    };
  }
  let c = u(() => void 0 !== window.ScrollTimeline, "scrollTimeline");
  var d = r("wy"), h = r("HZ"), f = r("MP");
  let p = u(() => {
    try {
      document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
    } catch (t2) {
      return false;
    }
    return true;
  }, "linearEasing");
  var g = r("Zf");
  let m = (t2) => {
    let [e2, r2, n2, i2] = t2;
    return `cubic-bezier(${e2}, ${r2}, ${n2}, ${i2})`;
  }, v = { linear: "linear", ease: "ease", easeIn: "ease-in", easeOut: "ease-out", easeInOut: "ease-in-out", circIn: m([0, 0.65, 0.55, 1]), circOut: m([0.55, 0, 1, 0.45]), backIn: m([0.31, 0.01, 0.66, -0.59]), backOut: m([0.33, 1.53, 0.69, 0.99]) };
  var y = r("s");
  class b extends h.q {
    constructor(t2) {
      if (super(), this.finishedTime = null, this.isStopped = false, this.manualStartTime = null, !t2)
        return;
      let { element: e2, name: r2, keyframes: i2, pseudoElement: o2, allowFlatten: s2 = false, finalKeyframe: l2, onComplete: u2 } = t2;
      this.isPseudoElement = !!o2, this.allowFlatten = s2, this.options = t2, (0, n.V)("string" != typeof t2.type, `Mini animate() doesn't support "type" as a string.`, "mini-spring");
      let c2 = function(t3) {
        var _a, _b2;
        let { type: e3, ...r3 } = t3;
        return (0, y.W)(e3) && p() ? e3.applyToOptions(r3) : ((_a = r3.duration) != null ? _a : r3.duration = 300, (_b2 = r3.ease) != null ? _b2 : r3.ease = "easeOut", r3);
      }(t2);
      this.animation = function(t3, e3, r3) {
        let { delay: n2 = 0, duration: i3 = 300, repeat: o3 = 0, repeatType: a2 = "loop", ease: s3 = "easeOut", times: l3 } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, u3 = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : void 0, c3 = { [e3]: r3 };
        l3 && (c3.offset = l3);
        let d2 = function t4(e4, r4) {
          if (e4)
            return "function" == typeof e4 ? p() ? (0, g.K)(e4, r4) : "ease-out" : (0, f.D)(e4) ? m(e4) : Array.isArray(e4) ? e4.map((e5) => t4(e5, r4) || v.easeOut) : v[e4];
        }(s3, i3);
        Array.isArray(d2) && (c3.easing = d2);
        let h2 = { delay: n2, duration: i3, easing: Array.isArray(d2) ? "linear" : d2, fill: "both", iterations: o3 + 1, direction: "reverse" === a2 ? "alternate" : "normal" };
        return u3 && (h2.pseudoElement = u3), t3.animate(c3, h2);
      }(e2, r2, i2, c2, o2), false === c2.autoplay && this.animation.pause(), this.animation.onfinish = () => {
        if (this.finishedTime = this.time, !o2) {
          let t3 = (0, d.X)(i2, this.options, l2, this.speed);
          this.updateMotionValue && this.updateMotionValue(t3), (0, a.e)(e2, r2, t3), this.animation.cancel();
        }
        u2 == null ? void 0 : u2(), this.notifyFinished();
      };
    }
    play() {
      this.isStopped || (this.manualStartTime = null, this.animation.play(), "finished" === this.state && this.updateFinished());
    }
    pause() {
      this.animation.pause();
    }
    complete() {
      var _a, _b2;
      (_b2 = (_a = this.animation).finish) == null ? void 0 : _b2.call(_a);
    }
    cancel() {
      try {
        this.animation.cancel();
      } catch (t2) {
      }
    }
    stop() {
      if (this.isStopped)
        return;
      this.isStopped = true;
      let { state: t2 } = this;
      "idle" !== t2 && "finished" !== t2 && (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel());
    }
    commitStyles() {
      var _a, _b2, _c;
      let t2 = (_a = this.options) == null ? void 0 : _a.element;
      !this.isPseudoElement && (t2 == null ? void 0 : t2.isConnected) && ((_c = (_b2 = this.animation).commitStyles) == null ? void 0 : _c.call(_b2));
    }
    get duration() {
      var _a, _b2;
      let t2 = ((_b2 = (_a = this.animation.effect) == null ? void 0 : _a.getComputedTiming) == null ? void 0 : _b2.call(_a).duration) || 0;
      return (0, i.X)(Number(t2));
    }
    get iterationDuration() {
      let { delay: t2 = 0 } = this.options || {};
      return this.duration + (0, i.X)(t2);
    }
    get time() {
      return (0, i.X)(Number(this.animation.currentTime) || 0);
    }
    set time(t2) {
      let e2 = null !== this.finishedTime;
      this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = (0, i.f)(t2), e2 && this.animation.pause();
    }
    get speed() {
      return this.animation.playbackRate;
    }
    set speed(t2) {
      t2 < 0 && (this.finishedTime = null), this.animation.playbackRate = t2;
    }
    get state() {
      return null !== this.finishedTime ? "finished" : this.animation.playState;
    }
    get startTime() {
      var _a;
      return (_a = this.manualStartTime) != null ? _a : Number(this.animation.startTime);
    }
    set startTime(t2) {
      this.manualStartTime = this.animation.startTime = t2;
    }
    attachTimeline(t2) {
      var _a;
      let { timeline: e2, rangeStart: r2, rangeEnd: n2, observe: i2 } = t2;
      return (this.allowFlatten && ((_a = this.animation.effect) == null ? void 0 : _a.updateTiming({ easing: "linear" })), this.animation.onfinish = null, e2 && c()) ? (this.animation.timeline = e2, r2 && (this.animation.rangeStart = r2), n2 && (this.animation.rangeEnd = n2), o.l) : i2(this);
    }
  }
}, Vr(t, e, r) {
  var n = r("f7"), i = r("rj"), o = r("Q");
  function a(t2, e2, r2) {
    let a2 = (0, o.S)(t2) ? t2 : (0, i.OQ)(t2);
    return a2.start((0, n.f)("", a2, e2, r2)), a2.animation;
  }
  r.d(e, { z: () => a });
}, oR(t, e, r) {
  var n = r("Ci"), i = r("Gj"), o = r("dp"), a = r("Zf"), s = r("E"), l = r("NO");
  let u = 0.01, c = 2, d = 5e-3, h = 0.5;
  function f(t2, e2) {
    return t2 * Math.sqrt(1 - e2 * e2);
  }
  let p = ["duration", "bounce"], g = ["stiffness", "damping", "mass"];
  function m(t2, e2) {
    return e2.some((e3) => void 0 !== t2[e3]);
  }
  function v() {
    let t2, e2, r2, l2, v2, y, b = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0.3, x = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0.3, w = "object" != typeof b ? { visualDuration: b, keyframes: [0, 1], bounce: x } : b, { restSpeed: k, restDelta: C } = w, S = w.keyframes[0], E = w.keyframes[w.keyframes.length - 1], M = { done: false, value: S }, { stiffness: P, damping: R, mass: L, duration: T, velocity: A, isResolvedFromDuration: j } = function(t3) {
      let e3 = { velocity: 0, stiffness: 100, damping: 10, mass: 1, isResolvedFromDuration: false, ...t3 };
      if (!m(t3, g) && m(t3, p))
        if (e3.velocity = 0, t3.visualDuration) {
          let r3 = 2 * Math.PI / (1.2 * t3.visualDuration), n2 = r3 * r3, i2 = 2 * (0, o.q)(0.05, 1, 1 - (t3.bounce || 0)) * Math.sqrt(n2);
          e3 = { ...e3, mass: 1, stiffness: n2, damping: i2 };
        } else {
          let r3 = function(t4) {
            let e4, r4, { duration: a2 = 800, bounce: s2 = 0.3, velocity: l3 = 0, mass: u2 = 1 } = t4;
            (0, n.$)(a2 <= (0, i.f)(10), "Spring duration must be 10 seconds or less", "spring-duration-limit");
            let c2 = 1 - s2;
            c2 = (0, o.q)(0.05, 1, c2), a2 = (0, o.q)(0.01, 10, (0, i.X)(a2)), c2 < 1 ? (e4 = (t5) => {
              let e5 = t5 * c2, r5 = e5 * a2;
              return 1e-3 - (e5 - l3) / f(t5, c2) * Math.exp(-r5);
            }, r4 = (t5) => {
              let r5 = t5 * c2 * a2, n2 = Math.pow(c2, 2) * Math.pow(t5, 2) * a2, i2 = Math.exp(-r5), o2 = f(Math.pow(t5, 2), c2);
              return (r5 * l3 + l3 - n2) * i2 * (-e4(t5) + 1e-3 > 0 ? -1 : 1) / o2;
            }) : (e4 = (t5) => -1e-3 + Math.exp(-t5 * a2) * ((t5 - l3) * a2 + 1), r4 = (t5) => a2 * a2 * (l3 - t5) * Math.exp(-t5 * a2));
            let d2 = function(t5, e5, r5) {
              let n2 = r5;
              for (let r6 = 1; r6 < 12; r6++)
                n2 -= t5(n2) / e5(n2);
              return n2;
            }(e4, r4, 5 / a2);
            if (a2 = (0, i.f)(a2), isNaN(d2))
              return { stiffness: 100, damping: 10, duration: a2 };
            {
              let t5 = Math.pow(d2, 2) * u2;
              return { stiffness: t5, damping: 2 * c2 * Math.sqrt(u2 * t5), duration: a2 };
            }
          }({ ...t3, velocity: 0 });
          (e3 = { ...e3, ...r3, mass: 1 }).isResolvedFromDuration = true;
        }
      return e3;
    }({ ...w, velocity: -(0, i.X)(w.velocity || 0) }), D = A || 0, O = R / (2 * Math.sqrt(P * L)), I = E - S, _ = (0, i.X)(Math.sqrt(P / L)), F = 5 > Math.abs(I);
    if (k || (k = F ? u : c), C || (C = F ? d : h), O < 1)
      r2 = f(_, O), l2 = (D + O * _ * I) / r2, t2 = (t3) => E - Math.exp(-O * _ * t3) * (l2 * Math.sin(r2 * t3) + I * Math.cos(r2 * t3)), v2 = O * _ * l2 + I * r2, y = O * _ * I - l2 * r2, e2 = (t3) => Math.exp(-O * _ * t3) * (v2 * Math.sin(r2 * t3) + y * Math.cos(r2 * t3));
    else if (1 === O) {
      t2 = (t3) => E - Math.exp(-_ * t3) * (I + (D + _ * I) * t3);
      let r3 = D + _ * I;
      e2 = (t3) => Math.exp(-_ * t3) * (_ * r3 * t3 - D);
    } else {
      let r3 = _ * Math.sqrt(O * O - 1);
      t2 = (t3) => {
        let e3 = Math.exp(-O * _ * t3), n3 = Math.min(r3 * t3, 300);
        return E - e3 * ((D + O * _ * I) * Math.sinh(n3) + r3 * I * Math.cosh(n3)) / r3;
      };
      let n2 = (D + O * _ * I) / r3, i2 = O * _ * n2 - I * r3, o2 = O * _ * I - n2 * r3;
      e2 = (t3) => {
        let e3 = Math.exp(-O * _ * t3), n3 = Math.min(r3 * t3, 300);
        return e3 * (i2 * Math.sinh(n3) + o2 * Math.cosh(n3));
      };
    }
    let B = { calculatedDuration: j && T || null, velocity: (t3) => (0, i.f)(e2(t3)), next: (n2) => {
      if (!j && O < 1) {
        let t3 = Math.exp(-O * _ * n2), e3 = Math.sin(r2 * n2), o3 = Math.cos(r2 * n2), a2 = E - t3 * (l2 * e3 + I * o3);
        return M.done = Math.abs((0, i.f)(t3 * (v2 * e3 + y * o3))) <= k && Math.abs(E - a2) <= C, M.value = M.done ? E : a2, M;
      }
      let o2 = t2(n2);
      return j ? M.done = n2 >= T : M.done = Math.abs((0, i.f)(e2(n2))) <= k && Math.abs(E - o2) <= C, M.value = M.done ? E : o2, M;
    }, toString: () => {
      let t3 = Math.min((0, s.t)(B), 2e4), e3 = (0, a.K)((e4) => B.next(t3 * e4).value, t3, 30);
      return t3 + "ms " + e3;
    }, toTransition: () => {
    } };
    return B;
  }
  v.applyToOptions = (t2) => {
    let e2 = (0, l.X)(t2, 100, v);
    return t2.ease = e2.ease, t2.duration = (0, i.f)(e2.duration), t2.type = "keyframes", t2;
  }, r.d(e, { o: () => v });
}, E(t, e, r) {
  function n(t2) {
    let e2 = 0, r2 = t2.next(e2);
    for (; !r2.done && e2 < 2e4; )
      e2 += 50, r2 = t2.next(e2);
    return e2 >= 2e4 ? 1 / 0 : e2;
  }
  r.d(e, { t: () => n });
}, NO(t, e, r) {
  var n = r("Gj"), i = r("E");
  function o(t2) {
    let e2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, r2 = arguments.length > 2 ? arguments[2] : void 0, o2 = r2({ ...t2, keyframes: [0, e2] }), a = Math.min((0, i.t)(o2), 2e4);
    return { type: "keyframes", ease: (t3) => o2.next(a * t3).value / e2, duration: (0, n.X)(a) };
  }
  r.d(e, { X: () => o });
}, s(t, e, r) {
  function n(t2) {
    return "function" == typeof t2 && "applyToOptions" in t2;
  }
  r.d(e, { W: () => n });
}, f7(t, e, r) {
  r.d(e, { f: () => tR });
  var n = r("Gj"), i = r("z"), o = r("qO"), a = r("V"), s = r("LW"), l = r("dp"), u = r("Ci"), c = r("Xe"), d = r("A9"), h = r("Ny"), f = r("BB"), p = r("W");
  function g(t2, e2, r2) {
    return (r2 < 0 && (r2 += 1), r2 > 1 && (r2 -= 1), r2 < 1 / 6) ? t2 + (e2 - t2) * 6 * r2 : r2 < 0.5 ? e2 : r2 < 2 / 3 ? t2 + (e2 - t2) * (2 / 3 - r2) * 6 : t2;
  }
  var m = r("kl");
  function v(t2, e2) {
    return (r2) => r2 > 0 ? e2 : t2;
  }
  var y = r("Fx");
  let b = (t2, e2, r2) => {
    let n2 = t2 * t2, i2 = r2 * (e2 * e2 - n2) + n2;
    return i2 < 0 ? 0 : Math.sqrt(i2);
  }, x = [f.u, m.B, p.V];
  function w(t2) {
    let e2 = x.find((e3) => e3.test(t2));
    if ((0, u.$)(!!e2, `'${t2}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"), !e2)
      return false;
    let r2 = e2.parse(t2);
    return e2 === p.V && (r2 = function(t3) {
      let { hue: e3, saturation: r3, lightness: n2, alpha: i2 } = t3;
      e3 /= 360, n2 /= 100;
      let o2 = 0, a2 = 0, s2 = 0;
      if (r3 /= 100) {
        let t4 = n2 < 0.5 ? n2 * (1 + r3) : n2 + r3 - n2 * r3, i3 = 2 * n2 - t4;
        o2 = g(i3, t4, e3 + 1 / 3), a2 = g(i3, t4, e3), s2 = g(i3, t4, e3 - 1 / 3);
      } else
        o2 = a2 = s2 = n2;
      return { red: Math.round(255 * o2), green: Math.round(255 * a2), blue: Math.round(255 * s2), alpha: i2 };
    }(r2)), r2;
  }
  let k = (t2, e2) => {
    let r2 = w(t2), n2 = w(e2);
    if (!r2 || !n2)
      return v(t2, e2);
    let i2 = { ...r2 };
    return (t3) => (i2.red = b(r2.red, n2.red, t3), i2.green = b(r2.green, n2.green, t3), i2.blue = b(r2.blue, n2.blue, t3), i2.alpha = (0, y.k)(r2.alpha, n2.alpha, t3), m.B.transform(i2));
  }, C = /* @__PURE__ */ new Set(["none", "hidden"]);
  function S(t2, e2) {
    return (r2) => (0, y.k)(t2, e2, r2);
  }
  function E(t2) {
    return "number" == typeof t2 ? S : "string" == typeof t2 ? (0, c.pG)(t2) ? v : d.y.test(t2) ? k : R : Array.isArray(t2) ? M : "object" == typeof t2 ? d.y.test(t2) ? k : P : v;
  }
  function M(t2, e2) {
    let r2 = [...t2], n2 = r2.length, i2 = t2.map((t3, r3) => E(t3)(t3, e2[r3]));
    return (t3) => {
      for (let e3 = 0; e3 < n2; e3++)
        r2[e3] = i2[e3](t3);
      return r2;
    };
  }
  function P(t2, e2) {
    let r2 = { ...t2, ...e2 }, n2 = {};
    for (let i2 in r2)
      void 0 !== t2[i2] && void 0 !== e2[i2] && (n2[i2] = E(t2[i2])(t2[i2], e2[i2]));
    return (t3) => {
      for (let e3 in n2)
        r2[e3] = n2[e3](t3);
      return r2;
    };
  }
  let R = (t2, e2) => {
    let r2 = h.f.createTransformer(e2), n2 = (0, h.V)(t2), i2 = (0, h.V)(e2);
    if (!(n2.indexes.var.length === i2.indexes.var.length && n2.indexes.color.length === i2.indexes.color.length && n2.indexes.number.length >= i2.indexes.number.length))
      return (0, u.$)(true, `Complex values '${t2}' and '${e2}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"), v(t2, e2);
    if (C.has(t2) && !i2.values.length || C.has(e2) && !n2.values.length)
      return C.has(t2) ? (r3) => r3 <= 0 ? t2 : e2 : (r3) => r3 >= 1 ? e2 : t2;
    return (0, s.F)(M(function(t3, e3) {
      var _a;
      let r3 = [], n3 = { color: 0, var: 0, number: 0 };
      for (let i3 = 0; i3 < e3.values.length; i3++) {
        let o2 = e3.types[i3], a2 = t3.indexes[o2][n3[o2]], s2 = (_a = t3.values[a2]) != null ? _a : 0;
        r3[i3] = s2, n3[o2]++;
      }
      return r3;
    }(n2, i2), i2.values), r2);
  };
  function L(t2, e2, r2) {
    return "number" == typeof t2 && "number" == typeof e2 && "number" == typeof r2 ? (0, y.k)(t2, e2, r2) : E(t2)(t2, e2);
  }
  var T = r("TL");
  let A = (t2) => {
    let e2 = (e3) => {
      let { timestamp: r2 } = e3;
      return t2(r2);
    };
    return { start: function() {
      let t3 = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0];
      return T.Gt.update(e2, t3);
    }, stop: () => (0, T.WG)(e2), now: () => T.uv.isProcessing ? T.uv.timestamp : a.k.now() };
  };
  var j = r("oR"), D = r("Uv");
  function O(t2, e2, r2) {
    let n2 = Math.max(e2 - 5, 0);
    return (0, D.f)(r2 - t2(n2), e2 - n2);
  }
  function I(t2) {
    let e2, r2, { keyframes: n2, velocity: i2 = 0, power: o2 = 0.8, timeConstant: a2 = 325, bounceDamping: s2 = 10, bounceStiffness: l2 = 500, modifyTarget: u2, min: c2, max: d2, restDelta: h2 = 0.5, restSpeed: f2 } = t2, p2 = n2[0], g2 = { done: false, value: p2 }, m2 = o2 * i2, v2 = p2 + m2, y2 = void 0 === u2 ? v2 : u2(v2);
    y2 !== v2 && (m2 = y2 - p2);
    let b2 = (t3) => -m2 * Math.exp(-t3 / a2), x2 = (t3) => y2 + b2(t3), w2 = (t3) => {
      let e3 = b2(t3), r3 = x2(t3);
      g2.done = Math.abs(e3) <= h2, g2.value = g2.done ? y2 : r3;
    }, k2 = (t3) => {
      let n3;
      if (n3 = g2.value, void 0 !== c2 && n3 < c2 || void 0 !== d2 && n3 > d2) {
        var i3;
        e2 = t3, r2 = (0, j.o)({ keyframes: [g2.value, (i3 = g2.value, void 0 === c2 ? d2 : void 0 === d2 || Math.abs(c2 - i3) < Math.abs(d2 - i3) ? c2 : d2)], velocity: O(x2, t3, g2.value), damping: s2, stiffness: l2, restDelta: h2, restSpeed: f2 });
      }
    };
    return k2(0), { calculatedDuration: null, next: (t3) => {
      let n3 = false;
      return (r2 || void 0 !== e2 || (n3 = true, w2(t3), k2(t3)), void 0 !== e2 && t3 >= e2) ? r2.next(t3 - e2) : (n3 || w2(t3), g2);
    } };
  }
  let _ = (t2, e2, r2) => (((1 - 3 * r2 + 3 * e2) * t2 + (3 * r2 - 6 * e2)) * t2 + 3 * e2) * t2;
  function F(t2, e2, r2, n2) {
    return t2 === e2 && r2 === n2 ? o.l : (i2) => 0 === i2 || 1 === i2 ? i2 : _(function(t3, e3, r3, n3, i3) {
      let o2, a2, s2 = 0;
      do
        (o2 = _(a2 = e3 + (r3 - e3) / 2, n3, i3) - t3) > 0 ? r3 = a2 : e3 = a2;
      while (Math.abs(o2) > 1e-7 && ++s2 < 12);
      return a2;
    }(i2, 0, 1, t2, r2), e2, n2);
  }
  let B = F(0.42, 0, 1, 1), V = F(0, 0, 0.58, 1), z = F(0.42, 0, 0.58, 1);
  var H = r("CU"), N = r("za"), U = r("Nd");
  let W = F(0.33, 1.53, 0.69, 0.99), K = (0, U.G)(W), $ = (0, N.V)(K), G = (t2) => t2 >= 1 ? 1 : (t2 *= 2) < 1 ? 0.5 * K(t2) : 0.5 * (2 - Math.pow(2, -10 * (t2 - 1)));
  var q = r("oT"), Q = r("MP");
  let Z = { linear: o.l, easeIn: B, easeInOut: z, easeOut: V, circIn: q.po, circInOut: q.tn, circOut: q.yT, backIn: K, backInOut: $, backOut: W, anticipate: G }, X = (t2) => {
    if ((0, Q.D)(t2)) {
      (0, u.V)(4 === t2.length, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
      let [e2, r2, n2, i2] = t2;
      return F(e2, r2, n2, i2);
    }
    return "string" == typeof t2 ? ((0, u.V)(void 0 !== Z[t2], `Invalid easing type '${t2}'`, "invalid-easing-type"), Z[t2]) : t2;
  };
  var Y = r("b4"), J = r("AY");
  function tt(t2) {
    var e2;
    let { duration: r2 = 300, keyframes: n2, times: a2, ease: c2 = "easeInOut" } = t2, d2 = (0, H.h)(c2) ? c2.map(X) : X(c2), h2 = { done: false, value: n2[0] }, f2 = function(t3, e3) {
      let { clamp: r3 = true, ease: n3, mixer: a3 } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, c3 = t3.length;
      if ((0, u.V)(c3 === e3.length, "Both input and output ranges must be the same length", "range-length"), 1 === c3)
        return () => e3[0];
      if (2 === c3 && e3[0] === e3[1])
        return () => e3[1];
      let d3 = t3[0] === t3[1];
      t3[0] > t3[c3 - 1] && (t3 = [...t3].reverse(), e3 = [...e3].reverse());
      let h3 = function(t4, e4, r4) {
        let n4 = [], a4 = r4 || i.W.mix || L, l2 = t4.length - 1;
        for (let r5 = 0; r5 < l2; r5++) {
          let i2 = a4(t4[r5], t4[r5 + 1]);
          if (e4) {
            let t5 = Array.isArray(e4) ? e4[r5] || o.l : e4;
            i2 = (0, s.F)(t5, i2);
          }
          n4.push(i2);
        }
        return n4;
      }(e3, n3, a3), f3 = h3.length, p2 = (r4) => {
        if (d3 && r4 < t3[0])
          return e3[0];
        let n4 = 0;
        if (f3 > 1)
          for (; n4 < t3.length - 2 && !(r4 < t3[n4 + 1]); n4++)
            ;
        let i2 = (0, Y.q)(t3[n4], t3[n4 + 1], r4);
        return h3[n4](i2);
      };
      return r3 ? (e4) => p2((0, l.q)(t3[0], t3[c3 - 1], e4)) : p2;
    }((e2 = a2 && a2.length === n2.length ? a2 : (0, J.Z)(n2), e2.map((t3) => t3 * r2)), n2, { ease: Array.isArray(d2) ? d2 : n2.map(() => d2 || z).splice(0, n2.length - 1) });
    return { calculatedDuration: r2, next: (t3) => (h2.value = f2(t3), h2.done = t3 >= r2, h2) };
  }
  var te = r("E"), tr = r("wy");
  let tn = { decay: I, inertia: I, tween: tt, keyframes: tt, spring: j.o };
  function ti(t2) {
    "string" == typeof t2.type && (t2.type = tn[t2.type]);
  }
  var to = r("HZ");
  let ta = (t2) => t2 / 100;
  class ts extends to.q {
    constructor(t2) {
      super(), this.state = "idle", this.startTime = null, this.isStopped = false, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = { done: false, value: void 0 }, this.stop = () => {
        var _a, _b;
        let { motionValue: t3 } = this.options;
        t3 && t3.updatedAt !== a.k.now() && this.tick(a.k.now()), this.isStopped = true, "idle" !== this.state && (this.teardown(), (_b = (_a = this.options).onStop) == null ? void 0 : _b.call(_a));
      }, this.options = t2, this.initAnimation(), this.play(), false === t2.autoplay && this.pause();
    }
    initAnimation() {
      let { options: t2 } = this;
      ti(t2);
      let { type: e2 = tt, repeat: r2 = 0, repeatDelay: n2 = 0, repeatType: i2, velocity: o2 = 0 } = t2, { keyframes: a2 } = t2, l2 = e2 || tt;
      l2 !== tt && "number" != typeof a2[0] && (this.mixKeyframes = (0, s.F)(ta, L(a2[0], a2[1])), a2 = [0, 100]);
      let u2 = l2({ ...t2, keyframes: a2 });
      "mirror" === i2 && (this.mirroredGenerator = l2({ ...t2, keyframes: [...a2].reverse(), velocity: -o2 })), null === u2.calculatedDuration && (u2.calculatedDuration = (0, te.t)(u2));
      let { calculatedDuration: c2 } = u2;
      this.calculatedDuration = c2, this.resolvedDuration = c2 + n2, this.totalDuration = this.resolvedDuration * (r2 + 1) - n2, this.generator = u2;
    }
    updateTime(t2) {
      let e2 = Math.round(t2 - this.startTime) * this.playbackSpeed;
      null !== this.holdTime ? this.currentTime = this.holdTime : this.currentTime = e2;
    }
    tick(t2) {
      let e2, r2 = arguments.length > 1 && void 0 !== arguments[1] && arguments[1], { generator: n2, totalDuration: i2, mixKeyframes: o2, mirroredGenerator: a2, resolvedDuration: s2, calculatedDuration: u2 } = this;
      if (null === this.startTime)
        return n2.next(0);
      let { delay: c2 = 0, keyframes: d2, repeat: h2, repeatType: f2, repeatDelay: p2, type: g2, onUpdate: m2, finalKeyframe: v2 } = this.options;
      this.speed > 0 ? this.startTime = Math.min(this.startTime, t2) : this.speed < 0 && (this.startTime = Math.min(t2 - i2 / this.speed, this.startTime)), r2 ? this.currentTime = t2 : this.updateTime(t2);
      let y2 = this.currentTime - c2 * (this.playbackSpeed >= 0 ? 1 : -1), b2 = this.playbackSpeed >= 0 ? y2 < 0 : y2 > i2;
      this.currentTime = Math.max(y2, 0), "finished" === this.state && null === this.holdTime && (this.currentTime = i2);
      let x2 = this.currentTime, w2 = n2;
      if (h2) {
        let t3 = Math.min(this.currentTime, i2) / s2, e3 = Math.floor(t3), r3 = t3 % 1;
        !r3 && t3 >= 1 && (r3 = 1), 1 === r3 && e3--, (e3 = Math.min(e3, h2 + 1)) % 2 && ("reverse" === f2 ? (r3 = 1 - r3, p2 && (r3 -= p2 / s2)) : "mirror" === f2 && (w2 = a2)), x2 = (0, l.q)(0, 1, r3) * s2;
      }
      b2 ? (this.delayState.value = d2[0], e2 = this.delayState) : e2 = w2.next(x2), o2 && !b2 && (e2.value = o2(e2.value));
      let { done: k2 } = e2;
      b2 || null === u2 || (k2 = this.playbackSpeed >= 0 ? this.currentTime >= i2 : this.currentTime <= 0);
      let C2 = null === this.holdTime && ("finished" === this.state || "running" === this.state && k2);
      return C2 && g2 !== I && (e2.value = (0, tr.X)(d2, this.options, v2, this.speed)), m2 && m2(e2.value), C2 && this.finish(), e2;
    }
    then(t2, e2) {
      return this.finished.then(t2, e2);
    }
    get duration() {
      return (0, n.X)(this.calculatedDuration);
    }
    get iterationDuration() {
      let { delay: t2 = 0 } = this.options || {};
      return this.duration + (0, n.X)(t2);
    }
    get time() {
      return (0, n.X)(this.currentTime);
    }
    set time(t2) {
      t2 = (0, n.f)(t2), this.currentTime = t2, null === this.startTime || null !== this.holdTime || 0 === this.playbackSpeed ? this.holdTime = t2 : this.driver && (this.startTime = this.driver.now() - t2 / this.playbackSpeed), this.driver ? this.driver.start(false) : (this.startTime = 0, this.state = "paused", this.holdTime = t2, this.tick(t2));
    }
    getGeneratorVelocity() {
      let t2 = this.currentTime;
      if (t2 <= 0)
        return this.options.velocity || 0;
      if (this.generator.velocity)
        return this.generator.velocity(t2);
      let e2 = this.generator.next(t2).value;
      return O((t3) => this.generator.next(t3).value, t2, e2);
    }
    get speed() {
      return this.playbackSpeed;
    }
    set speed(t2) {
      let e2 = this.playbackSpeed !== t2;
      e2 && this.driver && this.updateTime(a.k.now()), this.playbackSpeed = t2, e2 && this.driver && (this.time = (0, n.X)(this.currentTime));
    }
    play() {
      var _a, _b;
      if (this.isStopped)
        return;
      let { driver: t2 = A, startTime: e2 } = this.options;
      this.driver || (this.driver = t2((t3) => this.tick(t3))), (_b = (_a = this.options).onPlay) == null ? void 0 : _b.call(_a);
      let r2 = this.driver.now();
      "finished" === this.state ? (this.updateFinished(), this.startTime = r2) : null !== this.holdTime ? this.startTime = r2 - this.holdTime : this.startTime || (this.startTime = e2 != null ? e2 : r2), "finished" === this.state && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start();
    }
    pause() {
      this.state = "paused", this.updateTime(a.k.now()), this.holdTime = this.currentTime;
    }
    complete() {
      "running" !== this.state && this.play(), this.state = "finished", this.holdTime = null;
    }
    finish() {
      var _a, _b;
      this.notifyFinished(), this.teardown(), this.state = "finished", (_b = (_a = this.options).onComplete) == null ? void 0 : _b.call(_a);
    }
    cancel() {
      var _a, _b;
      this.holdTime = null, this.startTime = 0, this.tick(0), this.teardown(), (_b = (_a = this.options).onCancel) == null ? void 0 : _b.call(_a);
    }
    teardown() {
      this.state = "idle", this.stopDriver(), this.startTime = this.holdTime = null;
    }
    stopDriver() {
      this.driver && (this.driver.stop(), this.driver = void 0);
    }
    sample(t2) {
      return this.startTime = 0, this.tick(t2, true);
    }
    attachTimeline(t2) {
      var _a;
      return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), (_a = this.driver) == null ? void 0 : _a.stop(), t2.observe(this);
    }
  }
  var tl = r("k9"), tu = r("y"), tc = r("c");
  let td = { anticipate: G, backInOut: $, circInOut: q.tn };
  class th extends tc.m {
    constructor(t2) {
      "string" == typeof t2.ease && t2.ease in td && (t2.ease = td[t2.ease]), ti(t2), super(t2), void 0 !== t2.startTime && false !== t2.autoplay && (this.startTime = t2.startTime), this.options = t2;
    }
    updateMotionValue(t2) {
      let { motionValue: e2, onUpdate: r2, onComplete: n2, element: i2, ...o2 } = this.options;
      if (!e2)
        return;
      if (void 0 !== t2)
        return void e2.set(t2);
      let s2 = new ts({ ...o2, autoplay: false }), u2 = Math.max(10, a.k.now() - this.startTime), c2 = (0, l.q)(0, 10, u2 - 10), d2 = s2.sample(u2).value, { name: h2 } = this.options;
      i2 && h2 && (0, tu.e)(i2, h2, d2), e2.setWithVelocity(s2.sample(Math.max(0, u2 - c2)).value, d2, c2), s2.stop();
    }
  }
  var tf = r("s");
  let tp = (t2, e2) => "zIndex" !== e2 && !!("number" == typeof t2 || Array.isArray(t2) || "string" == typeof t2 && (h.f.test(t2) || "0" === t2) && !t2.startsWith("url("));
  function tg(t2) {
    t2.duration = 0, t2.type = "keyframes";
  }
  var tm = r("P"), tv = r("QD");
  let ty = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/, tb = /* @__PURE__ */ new Set(["color", "backgroundColor", "outlineColor", "fill", "stroke", "borderColor", "borderTopColor", "borderRightColor", "borderBottomColor", "borderLeftColor"]), tx = (0, tm.p)(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
  class tw extends to.q {
    constructor({ autoplay: t2 = true, delay: e2 = 0, type: r2 = "keyframes", repeat: n2 = 0, repeatDelay: i2 = 0, repeatType: o2 = "loop", keyframes: s2, name: l2, motionValue: u2, element: c2, ...d2 }) {
      var _a;
      super(), this.stop = () => {
        var _a2, _b;
        this._animation && (this._animation.stop(), (_a2 = this.stopTimeline) == null ? void 0 : _a2.call(this)), (_b = this.keyframeResolver) == null ? void 0 : _b.cancel();
      }, this.createdAt = a.k.now();
      let h2 = { autoplay: t2, delay: e2, type: r2, repeat: n2, repeatDelay: i2, repeatType: o2, name: l2, motionValue: u2, element: c2, ...d2 }, f2 = (c2 == null ? void 0 : c2.KeyframeResolver) || tl.h;
      this.keyframeResolver = new f2(s2, (t3, e3, r3) => this.onKeyframesResolved(t3, e3, h2, !r3), l2, u2, c2), (_a = this.keyframeResolver) == null ? void 0 : _a.scheduleResolve();
    }
    onKeyframesResolved(t2, e2, r2, n2) {
      var _a, _b;
      let s2;
      this.keyframeResolver = void 0;
      let { name: l2, type: c2, velocity: d2, delay: h2, isHandoff: f2, onUpdate: p2 } = r2;
      this.resolvedAt = a.k.now();
      let g2 = true;
      !function(t3, e3, r3, n3) {
        let i2 = t3[0];
        if (null === i2)
          return false;
        if ("display" === e3 || "visibility" === e3)
          return true;
        let o2 = t3[t3.length - 1], a2 = tp(i2, e3), s3 = tp(o2, e3);
        return (0, u.$)(a2 === s3, `You are trying to animate ${e3} from "${i2}" to "${o2}". "${a2 ? o2 : i2}" is not an animatable value.`, "value-not-animatable"), !!a2 && !!s3 && (function(t4) {
          let e4 = t4[0];
          if (1 === t4.length)
            return true;
          for (let r4 = 0; r4 < t4.length; r4++)
            if (t4[r4] !== e4)
              return true;
        }(t3) || ("spring" === r3 || (0, tf.W)(r3)) && n3);
      }(t2, l2, c2, d2) && (g2 = false, (i.W.instantAnimations || !h2) && (p2 == null ? void 0 : p2((0, tr.X)(t2, r2, e2))), t2[0] = t2[t2.length - 1], tg(r2), r2.repeat = 0);
      let m2 = { startTime: n2 ? this.resolvedAt && this.resolvedAt - this.createdAt > 40 ? this.resolvedAt : this.createdAt : void 0, finalKeyframe: e2, ...r2, keyframes: t2 }, v2 = g2 && !f2 && function(t3) {
        var _a2;
        let { motionValue: e3, name: r3, repeatDelay: n3, repeatType: i2, damping: o2, type: a2, keyframes: s3 } = t3, l3 = (_a2 = e3 == null ? void 0 : e3.owner) == null ? void 0 : _a2.current;
        if (!(l3 instanceof HTMLElement) && !(l3 instanceof SVGElement))
          return false;
        let { onUpdate: u2, transformTemplate: c3 } = e3.owner.getProps();
        return tx() && r3 && (tv.M.has(r3) || tb.has(r3) && function(t4) {
          for (let e4 = 0; e4 < t4.length; e4++)
            if ("string" == typeof t4[e4] && ty.test(t4[e4]))
              return true;
          return false;
        }(s3)) && ("transform" !== r3 || !c3) && !u2 && !n3 && "mirror" !== i2 && 0 !== o2 && "inertia" !== a2;
      }(m2), y2 = (_b = (_a = m2.motionValue) == null ? void 0 : _a.owner) == null ? void 0 : _b.current;
      if (v2)
        try {
          s2 = new th({ ...m2, element: y2 });
        } catch {
          s2 = new ts(m2);
        }
      else
        s2 = new ts(m2);
      s2.finished.then(() => {
        this.notifyFinished();
      }).catch(o.l), this.pendingTimeline && (this.stopTimeline = s2.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = s2;
    }
    get finished() {
      return this._animation ? this.animation.finished : this._finished;
    }
    then(t2, e2) {
      return this.finished.finally(t2).then(() => {
      });
    }
    get animation() {
      var _a;
      return this._animation || ((_a = this.keyframeResolver) == null ? void 0 : _a.resume(), (0, tl.q)()), this._animation;
    }
    get duration() {
      return this.animation.duration;
    }
    get iterationDuration() {
      return this.animation.iterationDuration;
    }
    get time() {
      return this.animation.time;
    }
    set time(t2) {
      this.animation.time = t2;
    }
    get speed() {
      return this.animation.speed;
    }
    get state() {
      return this.animation.state;
    }
    set speed(t2) {
      this.animation.speed = t2;
    }
    get startTime() {
      return this.animation.startTime;
    }
    attachTimeline(t2) {
      return this._animation ? this.stopTimeline = this.animation.attachTimeline(t2) : this.pendingTimeline = t2, () => this.stop();
    }
    play() {
      this.animation.play();
    }
    pause() {
      this.animation.pause();
    }
    complete() {
      this.animation.complete();
    }
    cancel() {
      var _a;
      this._animation && this.animation.cancel(), (_a = this.keyframeResolver) == null ? void 0 : _a.cancel();
    }
  }
  var tk = r("zV"), tC = r("K");
  let tS = { type: "spring", stiffness: 500, damping: 25, restSpeed: 10 }, tE = { type: "keyframes", duration: 0.8 }, tM = { type: "keyframes", ease: [0.25, 0.1, 0.35, 1], duration: 0.3 }, tP = /* @__PURE__ */ new Set(["when", "delay", "delayChildren", "staggerChildren", "staggerDirection", "repeat", "repeatType", "repeatDelay", "from", "elapsed"]), tR = function(t2, e2, r2) {
    let o2 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, a2 = arguments.length > 4 ? arguments[4] : void 0, s2 = arguments.length > 5 ? arguments[5] : void 0;
    return (l2) => {
      let u2 = (0, tk.r)(o2, t2) || {}, c2 = u2.delay || o2.delay || 0, { elapsed: d2 = 0 } = o2;
      d2 -= (0, n.f)(c2);
      let h2 = { keyframes: Array.isArray(r2) ? r2 : [null, r2], ease: "easeOut", velocity: e2.getVelocity(), ...u2, delay: -d2, onUpdate: (t3) => {
        e2.set(t3), u2.onUpdate && u2.onUpdate(t3);
      }, onComplete: () => {
        l2(), u2.onComplete && u2.onComplete();
      }, name: t2, motionValue: e2, element: s2 ? void 0 : a2 };
      !function(t3) {
        for (let e3 in t3)
          if (!tP.has(e3))
            return true;
        return false;
      }(u2) && Object.assign(h2, ((t3, e3) => {
        let { keyframes: r3 } = e3;
        return r3.length > 2 ? tE : tC.f.has(t3) ? t3.startsWith("scale") ? { type: "spring", stiffness: 550, damping: 0 === r3[1] ? 2 * Math.sqrt(550) : 30, restSpeed: 10 } : tS : tM;
      })(t2, h2)), h2.duration && (h2.duration = (0, n.f)(h2.duration)), h2.repeatDelay && (h2.repeatDelay = (0, n.f)(h2.repeatDelay)), void 0 !== h2.from && (h2.keyframes[0] = h2.from);
      let f2 = false;
      if (false !== h2.type && (0 !== h2.duration || h2.repeatDelay) || (tg(h2), 0 === h2.delay && (f2 = true)), (i.W.instantAnimations || i.W.skipAnimations || (a2 == null ? void 0 : a2.shouldSkipAnimations) || u2.skipAnimations) && (f2 = true, tg(h2), h2.delay = 0), h2.allowFlatten = !u2.type && !u2.ease, f2 && !s2 && void 0 !== e2.get()) {
        let t3 = (0, tr.X)(h2.keyframes, u2);
        if (void 0 !== t3)
          return void T.Gt.update(() => {
            h2.onUpdate(t3), h2.onComplete();
          });
      }
      return u2.isSync ? new ts(h2) : new tw(h2);
    };
  };
}, jp(t, e, r) {
  r.d(e, { $: () => f });
  var n = r("zV"), i = r("vb"), o = r("Rw"), a = r("rj"), s = r("YQ"), l = r("vi0"), u = r("e"), c = r("wB"), d = r("f7"), h = r("TL");
  function f(t2, e2) {
    var _a;
    let { delay: r2 = 0, transitionOverride: f2, type: p } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, { transition: g, transitionEnd: m, ...v } = e2, y = t2.getDefaultTransition();
    g = g ? (0, i.K)(g, y) : y;
    let b = g == null ? void 0 : g.reduceMotion, x = g == null ? void 0 : g.skipAnimations;
    f2 && (g = f2);
    let w = [], k = p && t2.animationState && t2.animationState.getState()[p], C = g == null ? void 0 : g.path;
    for (let e3 in C && C.animateVisualElement(t2, v, g, r2, w), v) {
      let i2 = t2.getValue(e3, (_a = t2.latestValues[e3]) != null ? _a : null), a2 = v[e3];
      if (void 0 === a2 || k && function(t3, e4) {
        let { protectedKeys: r3, needsAnimating: n2 } = t3, i3 = r3.hasOwnProperty(e4) && true !== n2[e4];
        return n2[e4] = false, i3;
      }(k, e3))
        continue;
      let s2 = { delay: r2, ...(0, n.r)(g || {}, e3) };
      x && (s2.skipAnimations = true);
      let l2 = i2.get();
      if (void 0 !== l2 && !i2.isAnimating() && !Array.isArray(a2) && a2 === l2 && !s2.velocity) {
        h.Gt.update(() => i2.set(a2));
        continue;
      }
      let f3 = false;
      if (window.MotionHandoffAnimation) {
        let r3 = (0, c.P)(t2);
        if (r3) {
          let t3 = window.MotionHandoffAnimation(r3, e3, h.Gt);
          null !== t3 && (s2.startTime = t3, f3 = true);
        }
      }
      (0, u.g)(t2, e3);
      let p2 = b != null ? b : t2.shouldReduceMotion;
      i2.start((0, d.f)(e3, i2, a2, p2 && o.$.has(e3) ? { type: false } : s2, t2, f3));
      let m2 = i2.animation;
      m2 && w.push(m2);
    }
    if (m) {
      let e3 = () => h.Gt.update(() => {
        m && function(t3, e4) {
          let { transitionEnd: r3 = {}, transition: n2 = {}, ...i2 } = (0, s.K)(t3, e4) || {};
          for (let e5 in i2 = { ...i2, ...r3 }) {
            var o2;
            let r4 = (o2 = i2[e5], (0, l.p)(o2) ? o2[o2.length - 1] || 0 : o2);
            t3.hasValue(e5) ? t3.getValue(e5).set(r4) : t3.addValue(e5, (0, a.OQ)(r4));
          }
        }(t2, m);
      });
      w.length ? Promise.all(w).then(e3) : e3();
    }
    return w;
  }
}, k9(t, e, r) {
  r.d(e, { h: () => h, q: () => d });
  var n = r("wf"), i = r("TL");
  let o = /* @__PURE__ */ new Set(), a = false, s = false, l = false;
  function u() {
    if (s) {
      let t2 = Array.from(o).filter((t3) => t3.needsMeasurement), e2 = new Set(t2.map((t3) => t3.element)), r2 = /* @__PURE__ */ new Map();
      e2.forEach((t3) => {
        let e3 = (0, n.W9)(t3);
        e3.length && (r2.set(t3, e3), t3.render());
      }), t2.forEach((t3) => t3.measureInitialState()), e2.forEach((t3) => {
        t3.render();
        let e3 = r2.get(t3);
        e3 && e3.forEach((e4) => {
          var _a;
          let [r3, n2] = e4;
          (_a = t3.getValue(r3)) == null ? void 0 : _a.set(n2);
        });
      }), t2.forEach((t3) => t3.measureEndState()), t2.forEach((t3) => {
        void 0 !== t3.suspendedScrollY && window.scrollTo(0, t3.suspendedScrollY);
      });
    }
    s = false, a = false, o.forEach((t2) => t2.complete(l)), o.clear();
  }
  function c() {
    o.forEach((t2) => {
      t2.readKeyframes(), t2.needsMeasurement && (s = true);
    });
  }
  function d() {
    l = true, c(), u(), l = false;
  }
  class h {
    constructor(t2, e2, r2, n2, i2, o2 = false) {
      this.state = "pending", this.isAsync = false, this.needsMeasurement = false, this.unresolvedKeyframes = [...t2], this.onComplete = e2, this.name = r2, this.motionValue = n2, this.element = i2, this.isAsync = o2;
    }
    scheduleResolve() {
      this.state = "scheduled", this.isAsync ? (o.add(this), a || (a = true, i.Gt.read(c), i.Gt.resolveKeyframes(u))) : (this.readKeyframes(), this.complete());
    }
    readKeyframes() {
      var _a;
      let { unresolvedKeyframes: t2, name: e2, element: r2, motionValue: n2 } = this;
      if (null === t2[0]) {
        let i2 = n2 == null ? void 0 : n2.get(), o2 = t2[t2.length - 1];
        if (void 0 !== i2)
          t2[0] = i2;
        else if (r2 && e2) {
          let n3 = r2.readValue(e2, o2);
          null != n3 && (t2[0] = n3);
        }
        void 0 === t2[0] && (t2[0] = o2), n2 && void 0 === i2 && n2.set(t2[0]);
      }
      for (let e3 = 1; e3 < t2.length; e3++)
        (_a = t2[e3]) != null ? _a : t2[e3] = t2[e3 - 1];
    }
    setFinalKeyframe() {
    }
    measureInitialState() {
    }
    renderEndStyles() {
    }
    measureEndState() {
    }
    complete() {
      let t2 = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, t2), o.delete(this);
    }
    cancel() {
      "scheduled" === this.state && (o.delete(this), this.state = "pending");
    }
    resume() {
      "pending" === this.state && this.scheduleResolve();
    }
  }
}, wy(t, e, r) {
  let n = (t2) => null !== t2;
  function i(t2, e2, r2) {
    let { repeat: i2, repeatType: o = "loop" } = e2, a = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1, s = t2.filter(n), l = a < 0 || i2 && "loop" !== o && i2 % 2 == 1 ? 0 : s.length - 1;
    return l && void 0 !== r2 ? r2 : s[l];
  }
  r.d(e, { X: () => i });
}, AY(t, e, r) {
  var n = r("bS");
  function i(t2) {
    let e2 = [0];
    return (0, n.f)(e2, t2.length - 1), e2;
  }
  r.d(e, { Z: () => i });
}, bS(t, e, r) {
  var n = r("b4"), i = r("Fx");
  function o(t2, e2) {
    let r2 = t2[t2.length - 1];
    for (let o2 = 1; o2 <= e2; o2++) {
      let a = (0, n.q)(0, e2, o2);
      t2.push((0, i.k)(r2, 1, a));
    }
  }
  r.d(e, { f: () => o });
}, wf(t, e, r) {
  var n = r("qG"), i = r("K"), o = r("d0"), a = r("Yw");
  let s = /* @__PURE__ */ new Set(["x", "y", "z"]), l = i.U.filter((t2) => !s.has(t2));
  function u(t2) {
    let e2 = [];
    return l.forEach((r2) => {
      let n2 = t2.getValue(r2);
      void 0 !== n2 && (e2.push([r2, n2.get()]), n2.set(+!!r2.startsWith("scale")));
    }), e2;
  }
  let c = { width: (t2, e2) => {
    let { x: r2 } = t2, { paddingLeft: n2 = "0", paddingRight: i2 = "0", boxSizing: o2 } = e2, a2 = r2.max - r2.min;
    return "border-box" === o2 ? a2 : a2 - parseFloat(n2) - parseFloat(i2);
  }, height: (t2, e2) => {
    let { y: r2 } = t2, { paddingTop: n2 = "0", paddingBottom: i2 = "0", boxSizing: o2 } = e2, a2 = r2.max - r2.min;
    return "border-box" === o2 ? a2 : a2 - parseFloat(n2) - parseFloat(i2);
  }, top: (t2, e2) => {
    let { top: r2 } = e2;
    return parseFloat(r2);
  }, left: (t2, e2) => {
    let { left: r2 } = e2;
    return parseFloat(r2);
  }, bottom: (t2, e2) => {
    let { y: r2 } = t2, { top: n2 } = e2;
    return parseFloat(n2) + (r2.max - r2.min);
  }, right: (t2, e2) => {
    let { x: r2 } = t2, { left: n2 } = e2;
    return parseFloat(n2) + (r2.max - r2.min);
  }, x: (t2, e2) => {
    let { transform: r2 } = e2;
    return (0, n.ry)(r2, "x");
  }, y: (t2, e2) => {
    let { transform: r2 } = e2;
    return (0, n.ry)(r2, "y");
  } };
  c.translateX = c.x, c.translateY = c.y, r.d(e, { W9: () => u }, { E4: (t2) => t2 === o.ai || t2 === a.px, Hr: c });
}, TW(t, e, r) {
  let n = "data-" + (0, r("CO").I)("framerAppearId");
  r.d(e, {}, { n });
}, wB(t, e, r) {
  var n = r("TW");
  function i(t2) {
    return t2.props[n.n];
  }
  r.d(e, { P: () => i });
}, HZ(t, e, r) {
  class n {
    constructor() {
      this.updateFinished();
    }
    get finished() {
      return this._finished;
    }
    updateFinished() {
      this._finished = new Promise((t2) => {
        this.resolve = t2;
      });
    }
    notifyFinished() {
      this.resolve();
    }
    then(t2, e2) {
      return this.finished.then(t2, e2);
    }
  }
  r.d(e, { q: () => n });
}, zV(t, e, r) {
  var n = r("vb");
  function i(t2, e2) {
    var _a, _b;
    let r2 = (_b = (_a = t2 == null ? void 0 : t2[e2]) != null ? _a : t2 == null ? void 0 : t2.default) != null ? _b : t2;
    return r2 !== t2 ? (0, n.K)(r2, t2) : r2;
  }
  r.d(e, { r: () => i });
}, Xe(t, e, r) {
  let n = (t2) => (e2) => "string" == typeof e2 && e2.startsWith(t2), i = n("--"), o = n("var(--"), a = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
  function s(t2) {
    return "string" == typeof t2 && t2.split("/*")[0].includes("var(--");
  }
  r.d(e, { rm: () => s }, { j4: i, pG: (t2) => !!o(t2) && a.test(t2.split("/*")[0].trim()) });
}, vb(t, e, r) {
  function n(t2, e2) {
    if ((t2 == null ? void 0 : t2.inherit) && e2) {
      let { inherit: r2, ...n2 } = t2;
      return { ...e2, ...n2 };
    }
    return t2;
  }
  r.d(e, { K: () => n });
}, QD(t, e, r) {
  let n = /* @__PURE__ */ new Set(["opacity", "clipPath", "filter", "transform", "backgroundColor"]);
  r.d(e, {}, { M: n });
}, Zf(t, e, r) {
  r.d(e, {}, { K: function(t2, e2) {
    let r2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 10, n = "", i = Math.max(Math.round(e2 / r2), 2);
    for (let e3 = 0; e3 < i; e3++)
      n += Math.round(1e4 * t2(e3 / (i - 1))) / 1e4 + ", ";
    return `linear(${n.substring(0, n.length - 2)})`;
  } });
}, a5(t, e, r) {
  r.d(e, { I: () => o });
  var n = r("z");
  let i = ["setup", "read", "resolveKeyframes", "preUpdate", "update", "preRender", "render", "postRender"];
  function o(t2, e2) {
    let r2 = false, o2 = true, a = { delta: 0, timestamp: 0, isProcessing: false }, s = () => r2 = true, l = i.reduce((t3, e3) => (t3[e3] = /* @__PURE__ */ function(t4) {
      let e4 = /* @__PURE__ */ new Set(), r3 = /* @__PURE__ */ new Set(), n2 = false, i2 = false, o3 = /* @__PURE__ */ new WeakSet(), a2 = { delta: 0, timestamp: 0, isProcessing: false };
      function s2(e5) {
        o3.has(e5) && (l2.schedule(e5), t4()), e5(a2);
      }
      let l2 = { schedule: function(t5) {
        let i3 = arguments.length > 1 && void 0 !== arguments[1] && arguments[1], a3 = arguments.length > 2 && void 0 !== arguments[2] && arguments[2], s3 = a3 && n2 ? e4 : r3;
        return i3 && o3.add(t5), s3.add(t5), t5;
      }, cancel: (t5) => {
        r3.delete(t5), o3.delete(t5);
      }, process: (t5) => {
        if (a2 = t5, n2) {
          i2 = true;
          return;
        }
        n2 = true;
        let o4 = e4;
        e4 = r3, r3 = o4, e4.forEach(s2), e4.clear(), n2 = false, i2 && (i2 = false, l2.process(t5));
      } };
      return l2;
    }(s), t3), {}), { setup: u, read: c, resolveKeyframes: d, preUpdate: h, update: f, preRender: p, render: g, postRender: m } = l, v = () => {
      let i2 = n.W.useManualTiming, s2 = i2 ? a.timestamp : performance.now();
      r2 = false, i2 || (a.delta = o2 ? 1e3 / 60 : Math.max(Math.min(s2 - a.timestamp, 40), 1)), a.timestamp = s2, a.isProcessing = true, u.process(a), c.process(a), d.process(a), h.process(a), f.process(a), p.process(a), g.process(a), m.process(a), a.isProcessing = false, r2 && e2 && (o2 = false, t2(v));
    };
    return { schedule: i.reduce((e3, n2) => {
      let i2 = l[n2];
      return e3[n2] = function(e4) {
        let n3 = arguments.length > 1 && void 0 !== arguments[1] && arguments[1], s2 = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !r2 && (r2 = true, o2 = true, a.isProcessing || t2(v)), i2.schedule(e4, n3, s2);
      }, e3;
    }, {}), cancel: (t3) => {
      for (let e3 = 0; e3 < i.length; e3++)
        l[i[e3]].cancel(t3);
    }, state: a, steps: l };
  }
}, TL(t, e, r) {
  var n = r("qO");
  let { schedule: i, cancel: o, state: a, steps: s } = (0, r("a5").I)("u" > typeof requestAnimationFrame ? requestAnimationFrame : n.l, true);
  r.d(e, {}, { Gt: i, PP: s, WG: o, uv: a });
}, ZP(t, e, r) {
  let { schedule: n, cancel: i } = (0, r("a5").I)(queueMicrotask, false);
  r.d(e, {}, { k: n });
}, V(t, e, r) {
  let n;
  var i = r("z"), o = r("TL");
  function a() {
    n = void 0;
  }
  let s = { now: () => (void 0 === n && s.set(o.uv.isProcessing || i.W.useManualTiming ? o.uv.timestamp : performance.now()), n), set: (t2) => {
    n = t2, queueMicrotask(a);
  } };
  r.d(e, {}, { k: s });
}, YX(t, e, r) {
  function n(t2) {
    let { top: e2, left: r2, right: n2, bottom: i2 } = t2;
    return { x: { min: r2, max: n2 }, y: { min: e2, max: i2 } };
  }
  function i(t2) {
    let { x: e2, y: r2 } = t2;
    return { top: r2.min, right: e2.max, bottom: r2.max, left: e2.min };
  }
  function o(t2, e2) {
    if (!e2)
      return t2;
    let r2 = e2({ x: t2.left, y: t2.top }), n2 = e2({ x: t2.right, y: t2.bottom });
    return { top: r2.y, left: r2.x, bottom: n2.y, right: n2.x };
  }
  r.d(e, { FY: () => n, bS: () => o, pA: () => i });
}, M9(t, e, r) {
  var n = r("Fx"), i = r("jo");
  function o(t2, e2, r2) {
    return r2 + e2 * (t2 - r2);
  }
  function a(t2, e2, r2, n2, i2) {
    return void 0 !== i2 && (t2 = n2 + i2 * (t2 - n2)), n2 + r2 * (t2 - n2) + e2;
  }
  function s(t2) {
    let e2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, r2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, n2 = arguments.length > 3 ? arguments[3] : void 0, i2 = arguments.length > 4 ? arguments[4] : void 0;
    t2.min = a(t2.min, e2, r2, n2, i2), t2.max = a(t2.max, e2, r2, n2, i2);
  }
  function l(t2, e2) {
    let { x: r2, y: n2 } = e2;
    s(t2.x, r2.translate, r2.scale, r2.originPoint), s(t2.y, n2.translate, n2.scale, n2.originPoint);
  }
  function u(t2, e2, r2) {
    var _a;
    let n2, o2, a2 = arguments.length > 3 && void 0 !== arguments[3] && arguments[3], s2 = r2.length;
    if (s2) {
      e2.x = e2.y = 1;
      for (let u2 = 0; u2 < s2; u2++) {
        o2 = (n2 = r2[u2]).projectionDelta;
        let { visualElement: s3 } = n2.options;
        (!s3 || !s3.props.style || "contents" !== s3.props.style.display) && (a2 && n2.options.layoutScroll && n2.scroll && n2 !== n2.root && (c(t2.x, -n2.scroll.offset.x), c(t2.y, -n2.scroll.offset.y)), o2 && (e2.x *= o2.x.scale, e2.y *= o2.y.scale, l(t2, o2)), a2 && (0, i.HD)(n2.latestValues) && f(t2, n2.latestValues, (_a = n2.layout) == null ? void 0 : _a.layoutBox));
      }
      e2.x < 1.0000000000001 && e2.x > 0.999999999999 && (e2.x = 1), e2.y < 1.0000000000001 && e2.y > 0.999999999999 && (e2.y = 1);
    }
  }
  function c(t2, e2) {
    t2.min += e2, t2.max += e2;
  }
  function d(t2, e2, r2, i2) {
    let o2 = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0.5, a2 = (0, n.k)(t2.min, t2.max, o2);
    s(t2, e2, r2, a2, i2);
  }
  function h(t2, e2) {
    return "string" == typeof t2 ? parseFloat(t2) / 100 * (e2.max - e2.min) : t2;
  }
  function f(t2, e2, r2) {
    let n2 = r2 != null ? r2 : t2;
    d(t2.x, h(e2.x, n2.x), e2.scaleX, e2.scale, e2.originX), d(t2.y, h(e2.y, n2.y), e2.scaleY, e2.scale, e2.originY);
  }
  r.d(e, { OU: () => u, Ql: () => c, Ww: () => f, hq: () => o, o4: () => l });
}, h7(t, e, r) {
  let n = () => ({ translate: 0, scale: 1, origin: 0, originPoint: 0 }), i = () => ({ min: 0, max: 0 });
  r.d(e, {}, { ge: () => ({ x: i(), y: i() }), xU: () => ({ x: n(), y: n() }) });
}, rO(t, e, r) {
  r.d(e, { H: () => u });
  var n = r("dK"), i = r("Yw");
  function o(t2, e2) {
    return e2.max === e2.min ? 0 : t2 / (e2.max - e2.min) * 100;
  }
  let a = { correct: (t2, e2) => {
    if (!e2.target)
      return t2;
    if ("string" == typeof t2)
      if (!i.px.test(t2))
        return t2;
      else
        t2 = parseFloat(t2);
    let r2 = o(t2, e2.target.x), n2 = o(t2, e2.target.y);
    return `${r2}% ${n2}%`;
  } };
  var s = r("Ny"), l = r("Fx");
  let u = { borderRadius: { ...a, applyTo: [...n.S] }, borderTopLeftRadius: a, borderTopRightRadius: a, borderBottomLeftRadius: a, borderBottomRightRadius: a, boxShadow: { correct: (t2, e2) => {
    let { treeScale: r2, projectionDelta: n2 } = e2, i2 = s.f.parse(t2);
    if (i2.length > 5)
      return t2;
    let o2 = s.f.createTransformer(t2), a2 = +("number" != typeof i2[0]), u2 = n2.x.scale * r2.x, c = n2.y.scale * r2.y;
    i2[0 + a2] /= u2, i2[1 + a2] /= c;
    let d = (0, l.k)(u2, c, 0.5);
    return "number" == typeof i2[2 + a2] && (i2[2 + a2] /= d), "number" == typeof i2[3 + a2] && (i2[3 + a2] /= d), o2(i2);
  } } };
}, jo(t, e, r) {
  function n(t2) {
    return void 0 === t2 || 1 === t2;
  }
  function i(t2) {
    let { scale: e2, scaleX: r2, scaleY: i2 } = t2;
    return !n(e2) || !n(r2) || !n(i2);
  }
  function o(t2) {
    return i(t2) || a(t2) || t2.z || t2.rotate || t2.rotateX || t2.rotateY || t2.skewX || t2.skewY;
  }
  function a(t2) {
    var e2, r2;
    return (e2 = t2.x) && "0%" !== e2 || (r2 = t2.y) && "0%" !== r2;
  }
  r.d(e, { HD: () => o, vF: () => a, vk: () => i });
}, Ox(t, e, r) {
  var n = r("YX"), i = r("M9");
  function o(t2, e2) {
    return (0, n.FY)((0, n.bS)(t2.getBoundingClientRect(), e2));
  }
  function a(t2, e2, r2) {
    let n2 = o(t2, r2), { scroll: a2 } = e2;
    return a2 && ((0, i.Ql)(n2.x, a2.offset.x), (0, i.Ql)(n2.y, a2.offset.y)), n2;
  }
  r.d(e, { L: () => a, m: () => o });
}, Iz(t, e, r) {
  r.d(e, { BX: () => j, vK: () => A, lr: () => T });
  var n = r("Gj"), i = r("Rv"), o = r("zq"), a = r("LZ"), s = r("k9"), l = r("c"), u = r("QD"), c = r("ZP"), d = r("V"), h = r("h7"), f = r("rj"), p = r("Ny"), g = r("n"), m = r("A9"), v = r("aG"), y = r("AG");
  let b = [...v.T, m.y, p.f];
  var x = r("Q"), w = r("WH"), k = r("t2"), C = r("K"), S = r("Nym"), E = r("dD"), M = r("l"), P = r("TL");
  let R = ["AnimationStart", "AnimationComplete", "Update", "BeforeLayoutMeasure", "LayoutMeasure", "LayoutAnimationStart", "LayoutAnimationComplete"], L = {};
  function T(t2) {
    L = t2;
  }
  function A() {
    return L;
  }
  class j {
    scrapeMotionValuesFromProps(t2, e2, r2) {
      return {};
    }
    constructor({ parent: t2, props: e2, presenceContext: r2, reducedMotionConfig: n2, skipAnimations: i2, blockInitialAnimation: o2, visualState: a2 }, l2 = {}) {
      this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = false, this.isControllingVariants = false, this.shouldReduceMotion = null, this.shouldSkipAnimations = false, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = s.h, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.hasBeenMounted = false, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
        this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
      }, this.renderScheduledAt = 0, this.scheduleRender = () => {
        let t3 = d.k.now();
        this.renderScheduledAt < t3 && (this.renderScheduledAt = t3, P.Gt.render(this.render, false, true));
      };
      let { latestValues: u2, renderState: c2 } = a2;
      this.latestValues = u2, this.baseTarget = { ...u2 }, this.initialValues = e2.initial ? { ...u2 } : {}, this.renderState = c2, this.parent = t2, this.props = e2, this.presenceContext = r2, this.depth = t2 ? t2.depth + 1 : 0, this.reducedMotionConfig = n2, this.skipAnimationsConfig = i2, this.options = l2, this.blockInitialAnimation = !!o2, this.isControllingVariants = (0, k.e)(e2), this.isVariantNode = (0, k.O)(e2), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(t2 && t2.current);
      let { willChange: h2, ...f2 } = this.scrapeMotionValuesFromProps(e2, {}, this);
      for (let t3 in f2) {
        let e3 = f2[t3];
        void 0 !== u2[t3] && (0, x.S)(e3) && e3.set(u2[t3]);
      }
    }
    mount(t2) {
      var _a, _b, _c;
      if (this.hasBeenMounted)
        for (let t3 in this.initialValues)
          (_a = this.values.get(t3)) == null ? void 0 : _a.jump(this.initialValues[t3]), this.latestValues[t3] = this.initialValues[t3];
      this.current = t2, w.C.set(t2, this), this.projection && !this.projection.instance && this.projection.mount(t2), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((t3, e2) => this.bindToMotionValue(e2, t3)), "never" === this.reducedMotionConfig ? this.shouldReduceMotion = false : "always" === this.reducedMotionConfig ? this.shouldReduceMotion = true : (M.r.current || (0, S.U)(), this.shouldReduceMotion = M.O.current), this.shouldSkipAnimations = (_b = this.skipAnimationsConfig) != null ? _b : false, (_c = this.parent) == null ? void 0 : _c.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = true;
    }
    unmount() {
      var _a;
      for (let t2 in this.projection && this.projection.unmount(), (0, P.WG)(this.notifyUpdate), (0, P.WG)(this.render), this.valueSubscriptions.forEach((t3) => t3()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), (_a = this.parent) == null ? void 0 : _a.removeChild(this), this.events)
        this.events[t2].clear();
      for (let t2 in this.features) {
        let e2 = this.features[t2];
        e2 && (e2.unmount(), e2.isMounted = false);
      }
      this.current = null;
    }
    addChild(t2) {
      var _a;
      this.children.add(t2), (_a = this.enteringChildren) != null ? _a : this.enteringChildren = /* @__PURE__ */ new Set(), this.enteringChildren.add(t2);
    }
    removeChild(t2) {
      this.children.delete(t2), this.enteringChildren && this.enteringChildren.delete(t2);
    }
    bindToMotionValue(t2, e2) {
      let r2;
      if (this.valueSubscriptions.has(t2) && this.valueSubscriptions.get(t2)(), e2.accelerate && u.M.has(t2) && this.current instanceof HTMLElement) {
        let { factory: r3, keyframes: i3, times: o3, ease: a2, duration: s2 } = e2.accelerate, u2 = new l.m({ element: this.current, name: t2, keyframes: i3, times: o3, ease: a2, duration: (0, n.f)(s2) }), c2 = r3(u2);
        this.valueSubscriptions.set(t2, () => {
          c2(), u2.cancel();
        });
        return;
      }
      let i2 = C.f.has(t2);
      i2 && this.onBindTransform && this.onBindTransform();
      let o2 = e2.on("change", (e3) => {
        this.latestValues[t2] = e3, this.props.onUpdate && P.Gt.preRender(this.notifyUpdate), i2 && this.projection && (this.projection.isTransformDirty = true), this.scheduleRender();
      });
      "u" > typeof window && window.MotionCheckAppearSync && (r2 = window.MotionCheckAppearSync(this, t2, e2)), this.valueSubscriptions.set(t2, () => {
        o2(), r2 && r2();
      });
    }
    sortNodePosition(t2) {
      return this.current && this.sortInstanceNodePosition && this.type === t2.type ? this.sortInstanceNodePosition(this.current, t2.current) : 0;
    }
    updateFeatures() {
      let t2 = "animation";
      for (t2 in L) {
        let e2 = L[t2];
        if (!e2)
          continue;
        let { isEnabled: r2, Feature: n2 } = e2;
        if (!this.features[t2] && n2 && r2(this.props) && (this.features[t2] = new n2(this)), this.features[t2]) {
          let e3 = this.features[t2];
          e3.isMounted ? e3.update() : (e3.mount(), e3.isMounted = true);
        }
      }
    }
    triggerBuild() {
      this.build(this.renderState, this.latestValues, this.props);
    }
    measureViewportBox() {
      return this.current ? this.measureInstanceViewportBox(this.current, this.props) : (0, h.ge)();
    }
    getStaticValue(t2) {
      return this.latestValues[t2];
    }
    setStaticValue(t2, e2) {
      this.latestValues[t2] = e2;
    }
    update(t2, e2) {
      (t2.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = t2, this.prevPresenceContext = this.presenceContext, this.presenceContext = e2;
      for (let e3 = 0; e3 < R.length; e3++) {
        let r2 = R[e3];
        this.propEventSubscriptions[r2] && (this.propEventSubscriptions[r2](), delete this.propEventSubscriptions[r2]);
        let n2 = t2["on" + r2];
        n2 && (this.propEventSubscriptions[r2] = this.on(r2, n2));
      }
      this.prevMotionValues = function(t3, e3, r2) {
        for (let n2 in e3) {
          let i2 = e3[n2], o2 = r2[n2];
          if ((0, x.S)(i2))
            t3.addValue(n2, i2);
          else if ((0, x.S)(o2))
            t3.addValue(n2, (0, f.OQ)(i2, { owner: t3 }));
          else if (o2 !== i2)
            if (t3.hasValue(n2)) {
              let e4 = t3.getValue(n2);
              true === e4.liveStyle ? e4.jump(i2) : e4.hasAnimated || e4.set(i2);
            } else {
              let e4 = t3.getStaticValue(n2);
              t3.addValue(n2, (0, f.OQ)(void 0 !== e4 ? e4 : i2, { owner: t3 }));
            }
        }
        for (let n2 in r2)
          void 0 === e3[n2] && t3.removeValue(n2);
        return e3;
      }(this, this.scrapeMotionValuesFromProps(t2, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue();
    }
    getProps() {
      return this.props;
    }
    getVariant(t2) {
      return this.props.variants ? this.props.variants[t2] : void 0;
    }
    getDefaultTransition() {
      return this.props.transition;
    }
    getTransformPagePoint() {
      return this.props.transformPagePoint;
    }
    getClosestVariantNode() {
      return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0;
    }
    addVariantChild(t2) {
      let e2 = this.getClosestVariantNode();
      if (e2)
        return e2.variantChildren && e2.variantChildren.add(t2), () => e2.variantChildren.delete(t2);
    }
    addValue(t2, e2) {
      let r2 = this.values.get(t2);
      e2 !== r2 && (r2 && this.removeValue(t2), this.bindToMotionValue(t2, e2), this.values.set(t2, e2), this.latestValues[t2] = e2.get());
    }
    removeValue(t2) {
      this.values.delete(t2);
      let e2 = this.valueSubscriptions.get(t2);
      e2 && (e2(), this.valueSubscriptions.delete(t2)), delete this.latestValues[t2], this.removeValueFromRenderState(t2, this.renderState);
    }
    hasValue(t2) {
      return this.values.has(t2);
    }
    getValue(t2, e2) {
      if (this.props.values && this.props.values[t2])
        return this.props.values[t2];
      let r2 = this.values.get(t2);
      return void 0 === r2 && void 0 !== e2 && (r2 = (0, f.OQ)(null === e2 ? void 0 : e2, { owner: this }), this.addValue(t2, r2)), r2;
    }
    readValue(t2, e2) {
      var _a;
      let r2 = void 0 === this.latestValues[t2] && this.current ? (_a = this.getBaseTargetFromProps(this.props, t2)) != null ? _a : this.readValueFromInstance(this.current, t2, this.options) : this.latestValues[t2];
      if (null != r2) {
        if ("string" == typeof r2 && ((0, i.i)(r2) || (0, o.$)(r2)))
          r2 = parseFloat(r2);
        else {
          let n2;
          n2 = r2, !b.find((0, y.w)(n2)) && p.f.test(e2) && (r2 = (0, g.J)(t2, e2));
        }
        this.setBaseTarget(t2, (0, x.S)(r2) ? r2.get() : r2);
      }
      return (0, x.S)(r2) ? r2.get() : r2;
    }
    setBaseTarget(t2, e2) {
      this.baseTarget[t2] = e2;
    }
    getBaseTarget(t2) {
      var _a;
      let e2, { initial: r2 } = this.props;
      if ("string" == typeof r2 || "object" == typeof r2) {
        let n3 = (0, E.a)(this.props, r2, (_a = this.presenceContext) == null ? void 0 : _a.custom);
        n3 && (e2 = n3[t2]);
      }
      if (r2 && void 0 !== e2)
        return e2;
      let n2 = this.getBaseTargetFromProps(this.props, t2);
      return void 0 === n2 || (0, x.S)(n2) ? void 0 !== this.initialValues[t2] && void 0 === e2 ? void 0 : this.baseTarget[t2] : n2;
    }
    on(t2, e2) {
      return this.events[t2] || (this.events[t2] = new a.v()), this.events[t2].add(e2);
    }
    notify(t2) {
      for (var e2 = arguments.length, r2 = Array(e2 > 1 ? e2 - 1 : 0), n2 = 1; n2 < e2; n2++)
        r2[n2 - 1] = arguments[n2];
      this.events[t2] && this.events[t2].notify(...r2);
    }
    scheduleRenderMicrotask() {
      c.k.render(this.render);
    }
  }
}, S5(t, e, r) {
  r.d(e, { b: () => y });
  var n = r("Q"), i = r("Rw"), o = r("aG"), a = r("Ci"), s = r("Rv"), l = r("Xe");
  let u = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
  var c = r("k9"), d = r("zq"), h = r("Ny"), f = r("n");
  let p = /* @__PURE__ */ new Set(["auto", "none", "0"]);
  var g = r("wf");
  class m extends c.h {
    constructor(t2, e2, r2, n2, i2) {
      super(t2, e2, r2, n2, i2, true);
    }
    readKeyframes() {
      let { unresolvedKeyframes: t2, element: e2, name: r2 } = this;
      if (!e2 || !e2.current)
        return;
      super.readKeyframes();
      for (let r3 = 0; r3 < t2.length; r3++) {
        let n3 = t2[r3];
        if ("string" == typeof n3 && (n3 = n3.trim(), (0, l.pG)(n3))) {
          let i2 = function t3(e3, r4) {
            let n4 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            (0, a.V)(n4 <= 4, `Max CSS variable fallback depth detected in property "${e3}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
            let [i3, o2] = function(t4) {
              let e4 = u.exec(t4);
              if (!e4)
                return [,];
              let [, r5, n5, i4] = e4;
              return [`--${r5 != null ? r5 : n5}`, i4];
            }(e3);
            if (!i3)
              return;
            let c3 = window.getComputedStyle(r4).getPropertyValue(i3);
            if (c3) {
              let t4 = c3.trim();
              return (0, s.i)(t4) ? parseFloat(t4) : t4;
            }
            return (0, l.pG)(o2) ? t3(o2, r4, n4 + 1) : o2;
          }(n3, e2.current);
          void 0 !== i2 && (t2[r3] = i2), r3 === t2.length - 1 && (this.finalKeyframe = n3);
        }
      }
      if (this.resolveNoneKeyframes(), !i.$.has(r2) || 2 !== t2.length)
        return;
      let [n2, c2] = t2, d2 = (0, o.n)(n2), h2 = (0, o.n)(c2);
      if ((0, l.rm)(n2) !== (0, l.rm)(c2) && g.Hr[r2]) {
        this.needsMeasurement = true;
        return;
      }
      if (d2 !== h2)
        if ((0, g.E4)(d2) && (0, g.E4)(h2))
          for (let e3 = 0; e3 < t2.length; e3++) {
            let r3 = t2[e3];
            "string" == typeof r3 && (t2[e3] = parseFloat(r3));
          }
        else
          g.Hr[r2] && (this.needsMeasurement = true);
    }
    resolveNoneKeyframes() {
      let { unresolvedKeyframes: t2, name: e2 } = this, r2 = [];
      for (let e3 = 0; e3 < t2.length; e3++) {
        var n2;
        (null === t2[e3] || ("number" == typeof (n2 = t2[e3]) ? 0 === n2 : null === n2 || "none" === n2 || "0" === n2 || (0, d.$)(n2))) && r2.push(e3);
      }
      r2.length && function(t3, e3, r3) {
        let n3, i2 = 0;
        for (; i2 < t3.length && !n3; ) {
          let e4 = t3[i2];
          "string" == typeof e4 && !p.has(e4) && (0, h.V)(e4).values.length && (n3 = t3[i2]), i2++;
        }
        if (n3 && r3)
          for (let i3 of e3)
            t3[i3] = (0, f.J)(r3, n3);
      }(t2, r2, e2);
    }
    measureInitialState() {
      let { element: t2, unresolvedKeyframes: e2, name: r2 } = this;
      if (!t2 || !t2.current)
        return;
      "height" === r2 && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = g.Hr[r2](t2.measureViewportBox(), window.getComputedStyle(t2.current)), e2[0] = this.measuredOrigin;
      let n2 = e2[e2.length - 1];
      void 0 !== n2 && t2.getValue(r2, n2).jump(n2, false);
    }
    measureEndState() {
      var _a;
      let { element: t2, name: e2, unresolvedKeyframes: r2 } = this;
      if (!t2 || !t2.current)
        return;
      let n2 = t2.getValue(e2);
      n2 && n2.jump(this.measuredOrigin, false);
      let i2 = r2.length - 1, o2 = r2[i2];
      r2[i2] = g.Hr[e2](t2.measureViewportBox(), window.getComputedStyle(t2.current)), null !== o2 && void 0 === this.finalKeyframe && (this.finalKeyframe = o2), ((_a = this.removedTransforms) == null ? void 0 : _a.length) && this.removedTransforms.forEach((e3) => {
        let [r3, n3] = e3;
        t2.getValue(r3).set(n3);
      }), this.resolveNoneKeyframes();
    }
  }
  var v = r("Iz");
  class y extends v.BX {
    constructor() {
      super(...arguments), this.KeyframeResolver = m;
    }
    sortInstanceNodePosition(t2, e2) {
      return 2 & t2.compareDocumentPosition(e2) ? 1 : -1;
    }
    getBaseTargetFromProps(t2, e2) {
      let r2 = t2.style;
      return r2 ? r2[e2] : void 0;
    }
    removeValueFromRenderState(t2, e2) {
      let { vars: r2, style: n2 } = e2;
      delete r2[t2], delete n2[t2];
    }
    handleChildMotionValue() {
      this.childSubscription && (this.childSubscription(), delete this.childSubscription);
      let { children: t2 } = this.props;
      (0, n.S)(t2) && (this.childSubscription = t2.on("change", (t3) => {
        this.current && (this.current.textContent = `${t3}`);
      }));
    }
  }
}, qG(t, e, r) {
  let n = (t2) => 180 * t2 / Math.PI, i = (t2) => a(n(Math.atan2(t2[1], t2[0]))), o = { x: 4, y: 5, translateX: 4, translateY: 5, scaleX: 0, scaleY: 3, scale: (t2) => (Math.abs(t2[0]) + Math.abs(t2[3])) / 2, rotate: i, rotateZ: i, skewX: (t2) => n(Math.atan(t2[1])), skewY: (t2) => n(Math.atan(t2[2])), skew: (t2) => (Math.abs(t2[1]) + Math.abs(t2[2])) / 2 }, a = (t2) => ((t2 %= 360) < 0 && (t2 += 360), t2), s = (t2) => Math.sqrt(t2[0] * t2[0] + t2[1] * t2[1]), l = (t2) => Math.sqrt(t2[4] * t2[4] + t2[5] * t2[5]), u = { x: 12, y: 13, z: 14, translateX: 12, translateY: 13, translateZ: 14, scaleX: s, scaleY: l, scale: (t2) => (s(t2) + l(t2)) / 2, rotateX: (t2) => a(n(Math.atan2(t2[6], t2[5]))), rotateY: (t2) => a(n(Math.atan2(-t2[2], t2[0]))), rotateZ: i, rotate: i, skewX: (t2) => n(Math.atan(t2[4])), skewY: (t2) => n(Math.atan(t2[1])), skew: (t2) => (Math.abs(t2[1]) + Math.abs(t2[4])) / 2 };
  function c(t2) {
    return +!!t2.includes("scale");
  }
  function d(t2, e2) {
    let r2, n2;
    if (!t2 || "none" === t2)
      return c(e2);
    let i2 = t2.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
    if (i2)
      r2 = u, n2 = i2;
    else {
      let e3 = t2.match(/^matrix\(([-\d.e\s,]+)\)$/u);
      r2 = o, n2 = e3;
    }
    if (!n2)
      return c(e2);
    let a2 = r2[e2], s2 = n2[1].split(",").map(h);
    return "function" == typeof a2 ? a2(s2) : s2[a2];
  }
  function h(t2) {
    return parseFloat(t2.trim());
  }
  r.d(e, { ry: () => d, zs: () => c }, { Ib: (t2, e2) => {
    let { transform: r2 = "none" } = getComputedStyle(t2);
    return d(r2, e2);
  } });
}, y(t, e, r) {
  r.d(e, { e: () => n });
  function n(t2, e2, r2) {
    e2.startsWith("--") ? t2.style.setProperty(e2, r2) : t2.style[e2] = r2;
  }
}, CO(t, e, r) {
  function n(t2) {
    return t2.replace(/([A-Z])/g, (t3) => `-${t3.toLowerCase()}`);
  }
  r.d(e, { I: () => n });
}, x0(t, e, r) {
  var n = r("Ci"), i = r("Xe"), o = r("K"), a = r("qG"), s = r("Ox"), l = r("S5"), u = r("K7"), c = r("f"), d = r("lZ");
  class h extends l.b {
    constructor() {
      super(...arguments), this.type = "html", this.renderInstance = c.e;
    }
    mount(t2) {
      (0, n.V)(!!t2.style, "motion.create() components must forward their ref to a HTML or SVG element", "custom-component-ref"), super.mount(t2);
    }
    readValueFromInstance(t2, e2) {
      var _a;
      if (o.f.has(e2))
        return ((_a = this.projection) == null ? void 0 : _a.isProjecting) ? (0, a.zs)(e2) : (0, a.Ib)(t2, e2);
      {
        let r2 = window.getComputedStyle(t2), n2 = ((0, i.j4)(e2) ? r2.getPropertyValue(e2) : r2[e2]) || 0;
        return "string" == typeof n2 ? n2.trim() : n2;
      }
    }
    measureInstanceViewportBox(t2, e2) {
      let { transformPagePoint: r2 } = e2;
      return (0, s.m)(t2, r2);
    }
    build(t2, e2, r2) {
      (0, u.O)(t2, e2, r2.transformTemplate);
    }
    scrapeMotionValuesFromProps(t2, e2, r2) {
      return (0, d.x)(t2, e2, r2);
    }
  }
  r.d(e, { M: () => h });
}, K7(t, e, r) {
  r.d(e, { O: () => u });
  let n = (t2, e2) => e2 && "number" == typeof t2 ? e2.transform(t2) : t2;
  var i = r("R"), o = r("K"), a = r("Xe");
  let s = { x: "translateX", y: "translateY", z: "translateZ", transformPerspective: "perspective" }, l = o.U.length;
  function u(t2, e2, r2) {
    let { style: u2, vars: c, transformOrigin: d } = t2, h = false, f = false;
    for (let t3 in e2) {
      let r3 = e2[t3];
      if (o.f.has(t3)) {
        h = true;
        continue;
      }
      if ((0, a.j4)(t3)) {
        c[t3] = r3;
        continue;
      }
      {
        let e3 = n(r3, i.W[t3]);
        t3.startsWith("origin") ? (f = true, d[t3] = e3) : u2[t3] = e3;
      }
    }
    if (!e2.transform && (h || r2 ? u2.transform = function(t3, e3, r3) {
      let a2 = "", u3 = true;
      for (let c3 = 0; c3 < l; c3++) {
        let l2 = o.U[c3], d2 = t3[l2];
        if (void 0 === d2)
          continue;
        let h2 = true;
        if ("number" == typeof d2)
          h2 = d2 === +!!l2.startsWith("scale");
        else {
          let t4 = parseFloat(d2);
          h2 = l2.startsWith("scale") ? 1 === t4 : 0 === t4;
        }
        if (!h2 || r3) {
          let t4 = n(d2, i.W[l2]);
          if (!h2) {
            u3 = false;
            let e4 = s[l2] || l2;
            a2 += `${e4}(${t4}) `;
          }
          r3 && (e3[l2] = t4);
        }
      }
      let c2 = t3.pathRotation;
      return c2 && (u3 = false, a2 += `rotate(${n(c2, i.W.pathRotation)}) `), a2 = a2.trim(), r3 ? a2 = r3(e3, u3 ? "" : a2) : u3 && (a2 = "none"), a2;
    }(e2, t2.transform, r2) : u2.transform && (u2.transform = "none")), f) {
      let { originX: t3 = "50%", originY: e3 = "50%", originZ: r3 = 0 } = d;
      u2.transformOrigin = `${t3} ${e3} ${r3}`;
    }
  }
}, f(t, e, r) {
  function n(t2, e2, r2, n2) {
    let i, { style: o, vars: a } = e2, s = t2.style;
    for (i in o)
      s[i] = o[i];
    for (i in n2 == null ? void 0 : n2.applyProjectionStyles(s, r2), a)
      s.setProperty(i, a[i]);
  }
  r.d(e, { e: () => n });
}, lZ(t, e, r) {
  var n = r("Q"), i = r("r4");
  function o(t2, e2, r2) {
    var _a;
    let o2 = t2.style, a = e2 == null ? void 0 : e2.style, s = {};
    if (!o2)
      return s;
    for (let e3 in o2)
      ((0, n.S)(o2[e3]) || a && (0, n.S)(a[e3]) || (0, i.z)(e3, t2) || ((_a = r2 == null ? void 0 : r2.getValue(e3)) == null ? void 0 : _a.liveStyle) !== void 0) && (s[e3] = o2[e3]);
    return s;
  }
  r.d(e, { x: () => o });
}, WH(t, e, r) {
  let n = /* @__PURE__ */ new WeakMap();
  r.d(e, {}, { C: n });
}, k(t, e, r) {
  r.d(e, { l: () => f });
  var n = r("K"), i = r("H"), o = r("h7"), a = r("S5"), s = r("CO"), l = r("v6");
  let u = /* @__PURE__ */ new Set(["baseFrequency", "diffuseConstant", "kernelMatrix", "kernelUnitLength", "keySplines", "keyTimes", "limitingConeAngle", "markerHeight", "markerWidth", "numOctaves", "targetX", "targetY", "surfaceScale", "specularConstant", "specularExponent", "stdDeviation", "tableValues", "viewBox", "gradientTransform", "pathLength", "startOffset", "textLength", "lengthAdjust"]);
  var c = r("su"), d = r("f"), h = r("S4");
  class f extends a.b {
    constructor() {
      super(...arguments), this.type = "svg", this.isSVGTag = false, this.measureInstanceViewportBox = o.ge;
    }
    getBaseTargetFromProps(t2, e2) {
      return t2[e2];
    }
    readValueFromInstance(t2, e2) {
      if (n.f.has(e2)) {
        let t3 = (0, i.D)(e2);
        return t3 && t3.default || 0;
      }
      return e2 = u.has(e2) ? e2 : (0, s.I)(e2), t2.getAttribute(e2);
    }
    scrapeMotionValuesFromProps(t2, e2, r2) {
      return (0, h.x)(t2, e2, r2);
    }
    build(t2, e2, r2) {
      (0, l.B)(t2, e2, this.isSVGTag, r2.transformTemplate, r2.style);
    }
    renderInstance(t2, e2, r2, n2) {
      for (let r3 in (0, d.e)(t2, e2, void 0, n2), e2.attrs)
        t2.setAttribute(u.has(r3) ? r3 : (0, s.I)(r3), e2.attrs[r3]);
    }
    mount(t2) {
      this.isSVGTag = (0, c.n)(t2.tagName), super.mount(t2);
    }
  }
}, v6(t, e, r) {
  r.d(e, { B: () => s });
  var n = r("K7");
  let i = { offset: "stroke-dashoffset", array: "stroke-dasharray" }, o = { offset: "strokeDashoffset", array: "strokeDasharray" }, a = ["offsetDistance", "offsetPath", "offsetRotate", "offsetAnchor"];
  function s(t2, e2, r2, s2, l) {
    var _a, _b;
    let { attrX: u, attrY: c, attrScale: d, pathLength: h, pathSpacing: f = 1, pathOffset: p = 0, ...g } = e2;
    if ((0, n.O)(t2, g, s2), r2) {
      t2.style.viewBox && (t2.attrs.viewBox = t2.style.viewBox);
      return;
    }
    t2.attrs = t2.style, t2.style = {};
    let { attrs: m, style: v } = t2;
    for (let t3 of (m.transform && (v.transform = m.transform, delete m.transform), (v.transform || m.transformOrigin) && (v.transformOrigin = (_a = m.transformOrigin) != null ? _a : "50% 50%", delete m.transformOrigin), v.transform && (v.transformBox = (_b = l == null ? void 0 : l.transformBox) != null ? _b : "fill-box", delete m.transformBox), a))
      void 0 !== m[t3] && (v[t3] = m[t3], delete m[t3]);
    void 0 !== u && (m.x = u), void 0 !== c && (m.y = c), void 0 !== d && (m.scale = d), void 0 !== h && function(t3, e3) {
      let r3 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, n2 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0, a2 = !(arguments.length > 4) || void 0 === arguments[4] || arguments[4];
      t3.pathLength = 1;
      let s3 = a2 ? i : o;
      t3[s3.offset] = `${-n2}`, t3[s3.array] = `${e3} ${r3}`;
    }(m, h, f, p, false);
  }
}, su(t, e, r) {
  r.d(e, {}, { n: (t2) => "string" == typeof t2 && "svg" === t2.toLowerCase() });
}, S4(t, e, r) {
  var n = r("Q"), i = r("K"), o = r("lZ");
  function a(t2, e2, r2) {
    let a2 = (0, o.x)(t2, e2, r2);
    for (let r3 in t2)
      ((0, n.S)(t2[r3]) || (0, n.S)(e2[r3])) && (a2[-1 !== i.U.indexOf(r3) ? "attr" + r3.charAt(0).toUpperCase() + r3.substring(1) : r3] = t2[r3]);
    return a2;
  }
  r.d(e, { x: () => a });
}, L9(t, e, r) {
  function n(t2) {
    return null !== t2 && "object" == typeof t2 && "function" == typeof t2.start;
  }
  r.d(e, { N: () => n });
}, t2(t, e, r) {
  var n = r("L9"), i = r("i"), o = r("b");
  function a(t2) {
    return (0, n.N)(t2.animate) || o._.some((e2) => (0, i.w)(t2[e2]));
  }
  function s(t2) {
    return !!(a(t2) || t2.variants);
  }
  r.d(e, { O: () => s, e: () => a });
}, r4(t, e, r) {
  var n = r("K"), i = r("rO");
  function o(t2, e2) {
    let { layout: r2, layoutId: o2 } = e2;
    return n.f.has(t2) || t2.startsWith("origin") || (r2 || void 0 !== o2) && (!!i.H[t2] || "opacity" === t2);
  }
  r.d(e, { z: () => o });
}, vi0(t, e, r) {
  r.d(e, {}, { p: (t2) => Array.isArray(t2) });
}, i(t, e, r) {
  function n(t2) {
    return "string" == typeof t2 || Array.isArray(t2);
  }
  r.d(e, { w: () => n });
}, Rw(t, e, r) {
  let n = /* @__PURE__ */ new Set(["width", "height", "top", "left", "right", "bottom", ...r("K").U]);
  r.d(e, {}, { $: n });
}, K(t, e, r) {
  let n = ["transformPerspective", "x", "y", "z", "translateX", "translateY", "translateZ", "scale", "scaleX", "scaleY", "rotate", "rotateX", "rotateY", "rotateZ", "skew", "skewX", "skewY"], i = /* @__PURE__ */ new Set([...n, "pathRotation"]);
  r.d(e, {}, { U: n, f: i });
}, Nym(t, e, r) {
  var n = r("l");
  let i = "u" > typeof window;
  function o() {
    if (n.r.current = true, i)
      if (window.matchMedia) {
        let t2 = window.matchMedia("(prefers-reduced-motion)"), e2 = () => n.O.current = t2.matches;
        t2.addEventListener("change", e2), e2();
      } else
        n.O.current = false;
  }
  r.d(e, { U: () => o });
}, l(t, e, r) {
  r.d(e, {}, { O: { current: null }, r: { current: false } });
}, YQ(t, e, r) {
  var n = r("dD");
  function i(t2, e2, r2) {
    let i2 = t2.getProps();
    return (0, n.a)(i2, e2, void 0 !== r2 ? r2 : i2.custom, t2);
  }
  r.d(e, { K: () => i });
}, dD(t, e, r) {
  function n(t2) {
    let e2 = [{}, {}];
    return t2 == null ? void 0 : t2.values.forEach((t3, r2) => {
      e2[0][r2] = t3.get(), e2[1][r2] = t3.getVelocity();
    }), e2;
  }
  function i(t2, e2, r2, i2) {
    if ("function" == typeof e2) {
      let [o, a] = n(i2);
      e2 = e2(void 0 !== r2 ? r2 : t2.custom, o, a);
    }
    if ("string" == typeof e2 && (e2 = t2.variants && t2.variants[e2]), "function" == typeof e2) {
      let [o, a] = n(i2);
      e2 = e2(void 0 !== r2 ? r2 : t2.custom, o, a);
    }
    return e2;
  }
  r.d(e, { a: () => i });
}, b(t, e, r) {
  let n = ["animate", "whileInView", "whileFocus", "whileHover", "whileTap", "whileDrag", "exit"], i = ["initial", ...n];
  r.d(e, {}, { U: n, _: i });
}, dK(t, e, r) {
  r.d(e, {}, { S: ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomRightRadius", "borderBottomLeftRadius"] });
}, rU(t, e, r) {
  var n = r("FT");
  function i(t2) {
    return (0, n.G)(t2) && "offsetHeight" in t2 && !("ownerSVGElement" in t2);
  }
  r.d(e, { s: () => i });
}, ty(t, e, r) {
  var n = r("FT");
  function i(t2) {
    return (0, n.G)(t2) && "ownerSVGElement" in t2;
  }
  r.d(e, { x: () => i });
}, Kj(t, e, r) {
  var n = r("ty");
  function i(t2) {
    return (0, n.x)(t2) && "svg" === t2.tagName;
  }
  r.d(e, { h: () => i });
}, Fx(t, e, r) {
  r.d(e, {}, { k: (t2, e2, r2) => t2 + (e2 - t2) * r2 });
}, g6(t, e, r) {
  function n(t2, e2, r2) {
    var _a;
    if (null == t2)
      return [];
    if (t2 instanceof EventTarget)
      return [t2];
    if ("string" == typeof t2) {
      let n2 = document;
      e2 && (n2 = e2.current);
      let i = (_a = r2 == null ? void 0 : r2[t2]) != null ? _a : n2.querySelectorAll(t2);
      return i ? Array.from(i) : [];
    }
    return Array.from(t2).filter((t3) => null != t3);
  }
  r.d(e, { K: () => n });
}, rj(t, e, r) {
  let n;
  var i = r("LZ"), o = r("Uv"), a = r("V"), s = r("TL");
  class l {
    constructor(t2, e2 = {}) {
      this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (t3) => {
        var _a;
        let e3 = a.k.now();
        if (this.updatedAt !== e3 && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(t3), this.current !== this.prev && ((_a = this.events.change) == null ? void 0 : _a.notify(this.current), this.dependents))
          for (let t4 of this.dependents)
            t4.dirty();
      }, this.hasAnimated = false, this.setCurrent(t2), this.owner = e2.owner;
    }
    setCurrent(t2) {
      this.current = t2, this.updatedAt = a.k.now(), null === this.canTrackVelocity && void 0 !== t2 && (this.canTrackVelocity = !isNaN(parseFloat(this.current)));
    }
    setPrevFrameValue() {
      let t2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.current;
      this.prevFrameValue = t2, this.prevUpdatedAt = this.updatedAt;
    }
    onChange(t2) {
      return this.on("change", t2);
    }
    on(t2, e2) {
      this.events[t2] || (this.events[t2] = new i.v());
      let r2 = this.events[t2].add(e2);
      return "change" === t2 ? () => {
        r2(), s.Gt.read(() => {
          this.events.change.getSize() || this.stop();
        });
      } : r2;
    }
    clearListeners() {
      for (let t2 in this.events)
        this.events[t2].clear();
    }
    attach(t2, e2) {
      this.passiveEffect = t2, this.stopPassiveEffect = e2;
    }
    set(t2) {
      this.passiveEffect ? this.passiveEffect(t2, this.updateAndNotify) : this.updateAndNotify(t2);
    }
    setWithVelocity(t2, e2, r2) {
      this.set(e2), this.prev = void 0, this.prevFrameValue = t2, this.prevUpdatedAt = this.updatedAt - r2;
    }
    jump(t2) {
      let e2 = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
      this.updateAndNotify(t2), this.prev = t2, this.prevUpdatedAt = this.prevFrameValue = void 0, e2 && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
    }
    dirty() {
      var _a;
      (_a = this.events.change) == null ? void 0 : _a.notify(this.current);
    }
    addDependent(t2) {
      this.dependents || (this.dependents = /* @__PURE__ */ new Set()), this.dependents.add(t2);
    }
    removeDependent(t2) {
      this.dependents && this.dependents.delete(t2);
    }
    get() {
      return n && n.push(this), this.current;
    }
    getPrevious() {
      return this.prev;
    }
    getVelocity() {
      let t2 = a.k.now();
      if (!this.canTrackVelocity || void 0 === this.prevFrameValue || t2 - this.updatedAt > 30)
        return 0;
      let e2 = Math.min(this.updatedAt - this.prevUpdatedAt, 30);
      return (0, o.f)(parseFloat(this.current) - parseFloat(this.prevFrameValue), e2);
    }
    start(t2) {
      return this.stop(), new Promise((e2) => {
        this.hasAnimated = true, this.animation = t2(e2), this.events.animationStart && this.events.animationStart.notify();
      }).then(() => {
        this.events.animationComplete && this.events.animationComplete.notify(), this.clearAnimation();
      });
    }
    stop() {
      this.animation && (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()), this.clearAnimation();
    }
    isAnimating() {
      return !!this.animation;
    }
    clearAnimation() {
      delete this.animation;
    }
    destroy() {
      var _a, _b;
      (_a = this.dependents) == null ? void 0 : _a.clear(), (_b = this.events.destroy) == null ? void 0 : _b.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
    }
  }
  function u(t2, e2) {
    return new l(t2, e2);
  }
  r.d(e, { OQ: () => u });
}, BB(t, e, r) {
  var n = r("kl");
  let i = { test: (0, r("Y").$)("#"), parse: function(t2) {
    let e2 = "", r2 = "", n2 = "", i2 = "";
    return t2.length > 5 ? (e2 = t2.substring(1, 3), r2 = t2.substring(3, 5), n2 = t2.substring(5, 7), i2 = t2.substring(7, 9)) : (e2 = t2.substring(1, 2), r2 = t2.substring(2, 3), n2 = t2.substring(3, 4), i2 = t2.substring(4, 5), e2 += e2, r2 += r2, n2 += n2, i2 += i2), { red: parseInt(e2, 16), green: parseInt(r2, 16), blue: parseInt(n2, 16), alpha: i2 ? parseInt(i2, 16) / 255 : 1 };
  }, transform: n.B.transform };
  r.d(e, {}, { u: i });
}, W(t, e, r) {
  var n = r("d0"), i = r("Yw"), o = r("XS"), a = r("Y");
  let s = { test: (0, a.$)("hsl", "hue"), parse: (0, a.q)("hue", "saturation", "lightness"), transform: (t2) => {
    let { hue: e2, saturation: r2, lightness: a2, alpha: s2 = 1 } = t2;
    return "hsla(" + Math.round(e2) + ", " + i.KN.transform((0, o.a)(r2)) + ", " + i.KN.transform((0, o.a)(a2)) + ", " + (0, o.a)(n.X4.transform(s2)) + ")";
  } };
  r.d(e, {}, { V: s });
}, A9(t, e, r) {
  var n = r("BB"), i = r("W"), o = r("kl");
  let a = { test: (t2) => o.B.test(t2) || n.u.test(t2) || i.V.test(t2), parse: (t2) => o.B.test(t2) ? o.B.parse(t2) : i.V.test(t2) ? i.V.parse(t2) : n.u.parse(t2), transform: (t2) => "string" == typeof t2 ? t2 : t2.hasOwnProperty("red") ? o.B.transform(t2) : i.V.transform(t2), getAnimatableNone: (t2) => {
    let e2 = a.parse(t2);
    return e2.alpha = 0, a.transform(e2);
  } };
  r.d(e, {}, { y: a });
}, kl(t, e, r) {
  var n = r("dp"), i = r("d0"), o = r("XS"), a = r("Y");
  let s = { ...i.ai, transform: (t2) => Math.round((0, n.q)(0, 255, t2)) }, l = { test: (0, a.$)("rgb", "red"), parse: (0, a.q)("red", "green", "blue"), transform: (t2) => {
    let { red: e2, green: r2, blue: n2, alpha: a2 = 1 } = t2;
    return "rgba(" + s.transform(e2) + ", " + s.transform(r2) + ", " + s.transform(n2) + ", " + (0, o.a)(i.X4.transform(a2)) + ")";
  } };
  r.d(e, {}, { B: l });
}, Y(t, e, r) {
  r.d(e, { $: () => o, q: () => a });
  var n = r("Zi");
  let i = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, o = (t2, e2) => (r2) => !!("string" == typeof r2 && i.test(r2) && r2.startsWith(t2) || e2 && null != r2 && Object.prototype.hasOwnProperty.call(r2, e2)), a = (t2, e2, r2) => (i2) => {
    if ("string" != typeof i2)
      return i2;
    let [o2, a2, s, l] = i2.match(n.S);
    return { [t2]: parseFloat(o2), [e2]: parseFloat(a2), [r2]: parseFloat(s), alpha: void 0 !== l ? parseFloat(l) : 1 };
  };
}, Wf(t, e, r) {
  var n = r("Ny"), i = r("Zi");
  let o = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]);
  function a(t2) {
    let [e2, r2] = t2.slice(0, -1).split("(");
    if ("drop-shadow" === e2)
      return t2;
    let [n2] = r2.match(i.S) || [];
    if (!n2)
      return t2;
    let a2 = r2.replace(n2, ""), s2 = +!!o.has(e2);
    return n2 !== r2 && (s2 *= 100), e2 + "(" + s2 + a2 + ")";
  }
  let s = /\b([a-z-]*)\(.*?\)/gu, l = { ...n.f, getAnimatableNone: (t2) => {
    let e2 = t2.match(s);
    return e2 ? e2.map(a).join(" ") : t2;
  } };
  r.d(e, {}, { p: l });
}, Ny(t, e, r) {
  r.d(e, { V: () => c, f: () => h });
  var n = r("A9");
  let i = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
  var o = r("Zi"), a = r("XS");
  let s = "number", l = "color", u = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
  function c(t2) {
    let e2 = t2.toString(), r2 = [], i2 = { color: [], number: [], var: [] }, o2 = [], a2 = 0, c2 = e2.replace(u, (t3) => (n.y.test(t3) ? (i2.color.push(a2), o2.push(l), r2.push(n.y.parse(t3))) : t3.startsWith("var(") ? (i2.var.push(a2), o2.push("var"), r2.push(t3)) : (i2.number.push(a2), o2.push(s), r2.push(parseFloat(t3))), ++a2, "${}")).split("${}");
    return { values: r2, split: c2, indexes: i2, types: o2 };
  }
  function d(t2) {
    let { split: e2, types: r2 } = t2, i2 = e2.length;
    return (t3) => {
      let o2 = "";
      for (let u2 = 0; u2 < i2; u2++)
        if (o2 += e2[u2], void 0 !== t3[u2]) {
          let e3 = r2[u2];
          e3 === s ? o2 += (0, a.a)(t3[u2]) : e3 === l ? o2 += n.y.transform(t3[u2]) : o2 += t3[u2];
        }
      return o2;
    };
  }
  let h = { test: function(t2) {
    var _a, _b;
    return isNaN(t2) && "string" == typeof t2 && (((_a = t2.match(o.S)) == null ? void 0 : _a.length) || 0) + (((_b = t2.match(i)) == null ? void 0 : _b.length) || 0) > 0;
  }, parse: function(t2) {
    return c(t2).values;
  }, createTransformer: function(t2) {
    return d(c(t2));
  }, getAnimatableNone: function(t2) {
    let e2 = c(t2);
    return d(e2)(e2.values.map((t3, r2) => ((t4, e3) => "number" == typeof t4 ? (e3 == null ? void 0 : e3.trim().endsWith("/")) ? t4 : 0 : "number" == typeof t4 ? 0 : n.y.test(t4) ? n.y.getAnimatableNone(t4) : t4)(t3, e2.split[r2])));
  } };
}, ZW(t, e, r) {
  var n = r("Ny");
  let i = { ...n.f, getAnimatableNone: (t2) => {
    let e2 = n.f.parse(t2);
    return n.f.createTransformer(t2)(e2.map((t3) => "number" == typeof t3 ? 0 : "object" == typeof t3 ? { ...t3, alpha: 1 } : t3));
  } };
  r.d(e, {}, { d: i });
}, aG(t, e, r) {
  r.d(e, { T: () => a, n: () => s });
  var n = r("d0"), i = r("Yw"), o = r("AG");
  let a = [n.ai, i.px, i.KN, i.uj, i.vw, i.vh, { test: (t2) => "auto" === t2, parse: (t2) => t2 }], s = (t2) => a.find((0, o.w)(t2));
}, H(t, e, r) {
  var n = r("A9"), i = r("Wf"), o = r("ZW");
  let a = { ...r("R").W, color: n.y, backgroundColor: n.y, outlineColor: n.y, fill: n.y, stroke: n.y, borderColor: n.y, borderTopColor: n.y, borderRightColor: n.y, borderBottomColor: n.y, borderLeftColor: n.y, filter: i.p, WebkitFilter: i.p, mask: o.d, WebkitMask: o.d };
  r.d(e, {}, { D: (t2) => a[t2] });
}, R(t, e, r) {
  r.d(e, { W: () => s });
  var n = r("d0");
  let i = { ...n.ai, transform: Math.round };
  var o = r("Yw");
  let a = { rotate: o.uj, pathRotation: o.uj, rotateX: o.uj, rotateY: o.uj, rotateZ: o.uj, scale: n.hs, scaleX: n.hs, scaleY: n.hs, scaleZ: n.hs, skew: o.uj, skewX: o.uj, skewY: o.uj, distance: o.px, translateX: o.px, translateY: o.px, translateZ: o.px, x: o.px, y: o.px, z: o.px, perspective: o.px, transformPerspective: o.px, opacity: n.X4, originX: o.gQ, originY: o.gQ, originZ: o.px }, s = { borderWidth: o.px, borderTopWidth: o.px, borderRightWidth: o.px, borderBottomWidth: o.px, borderLeftWidth: o.px, borderRadius: o.px, borderTopLeftRadius: o.px, borderTopRightRadius: o.px, borderBottomRightRadius: o.px, borderBottomLeftRadius: o.px, width: o.px, maxWidth: o.px, height: o.px, maxHeight: o.px, top: o.px, right: o.px, bottom: o.px, left: o.px, inset: o.px, insetBlock: o.px, insetBlockStart: o.px, insetBlockEnd: o.px, insetInline: o.px, insetInlineStart: o.px, insetInlineEnd: o.px, padding: o.px, paddingTop: o.px, paddingRight: o.px, paddingBottom: o.px, paddingLeft: o.px, paddingBlock: o.px, paddingBlockStart: o.px, paddingBlockEnd: o.px, paddingInline: o.px, paddingInlineStart: o.px, paddingInlineEnd: o.px, margin: o.px, marginTop: o.px, marginRight: o.px, marginBottom: o.px, marginLeft: o.px, marginBlock: o.px, marginBlockStart: o.px, marginBlockEnd: o.px, marginInline: o.px, marginInlineStart: o.px, marginInlineEnd: o.px, fontSize: o.px, backgroundPositionX: o.px, backgroundPositionY: o.px, ...a, zIndex: i, fillOpacity: n.X4, strokeOpacity: n.X4, numOctaves: i };
}, d0(t, e, r) {
  var n = r("dp");
  let i = { test: (t2) => "number" == typeof t2, parse: parseFloat, transform: (t2) => t2 }, o = { ...i, transform: (t2) => (0, n.q)(0, 1, t2) }, a = { ...i, default: 1 };
  r.d(e, {}, { X4: o, ai: i, hs: a });
}, Yw(t, e, r) {
  let n = (t2) => ({ test: (e2) => "string" == typeof e2 && e2.endsWith(t2) && 1 === e2.split(" ").length, parse: parseFloat, transform: (e2) => `${e2}${t2}` }), i = n("deg"), o = n("%"), a = n("px"), s = n("vh"), l = n("vw"), u = { ...o, parse: (t2) => o.parse(t2) / 100, transform: (t2) => o.transform(100 * t2) };
  r.d(e, {}, { KN: o, gQ: u, px: a, uj: i, vh: s, vw: l });
}, AG(t, e, r) {
  r.d(e, {}, { w: (t2) => (e2) => e2.test(t2) });
}, n(t, e, r) {
  var n = r("Ny"), i = r("Wf"), o = r("ZW"), a = r("H");
  let s = /* @__PURE__ */ new Set([i.p, o.d]);
  function l(t2, e2) {
    let r2 = (0, a.D)(t2);
    return s.has(r2) || (r2 = n.f), r2.getAnimatableNone ? r2.getAnimatableNone(e2) : void 0;
  }
  r.d(e, { J: () => l });
}, Zi(t, e, r) {
  r.d(e, {}, { S: /-?(?:\d+(?:\.\d+)?|\.\d+)/gu });
}, XS(t, e, r) {
  r.d(e, {}, { a: (t2) => Math.round(1e5 * t2) / 1e5 });
}, Q(t, e, r) {
  r.d(e, {}, { S: (t2) => !!(t2 && t2.getVelocity) });
}, e(t, e, r) {
  r.d(e, { g: () => o });
  var n = r("z"), i = r("Q");
  function o(t2, e2) {
    let r2 = t2.getValue("willChange");
    if ((0, i.S)(r2) && r2.add)
      return r2.add(e2);
    if (!r2 && n.W.WillChange) {
      let r3 = new n.W.WillChange("auto");
      t2.addValue("willChange", r3), r3.add(e2);
    }
  }
}, vg(t, e, r) {
  function n(t2, e2) {
    -1 === t2.indexOf(e2) && t2.push(e2);
  }
  function i(t2, e2) {
    let r2 = t2.indexOf(e2);
    r2 > -1 && t2.splice(r2, 1);
  }
  r.d(e, { Ai: () => i, Kq: () => n });
}, dp(t, e, r) {
  r.d(e, {}, { q: (t2, e2, r2) => r2 > e2 ? e2 : r2 < t2 ? t2 : r2 });
}, oT(t, e, r) {
  var n = r("za"), i = r("Nd");
  let o = (t2) => 1 - Math.sin(Math.acos(t2)), a = (0, i.G)(o), s = (0, n.V)(o);
  r.d(e, {}, { po: o, tn: s, yT: a });
}, za(t, e, r) {
  r.d(e, {}, { V: (t2) => (e2) => e2 <= 0.5 ? t2(2 * e2) / 2 : (2 - t2(2 * (1 - e2))) / 2 });
}, Nd(t, e, r) {
  r.d(e, {}, { G: (t2) => (e2) => 1 - t2(1 - e2) });
}, MP(t, e, r) {
  r.d(e, {}, { D: (t2) => Array.isArray(t2) && "number" == typeof t2[0] });
}, CU(t, e, r) {
  r.d(e, {}, { h: (t2) => Array.isArray(t2) && "number" != typeof t2[0] });
}, Ci(t, e, r) {
  let n = () => {
  }, i = () => {
  };
  r.d(e, { $: () => n, V: () => i });
}, z(t, e, r) {
  r.d(e, {}, { W: {} });
}, Rv(t, e, r) {
  r.d(e, {}, { i: (t2) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(t2) });
}, FT(t, e, r) {
  r.d(e, {}, { G: (t2) => "object" == typeof t2 && null !== t2 });
}, zq(t, e, r) {
  r.d(e, {}, { $: (t2) => /^0[^.\s]+$/u.test(t2) });
}, P(t, e, r) {
  function n(t2) {
    let e2;
    return () => (void 0 === e2 && (e2 = t2()), e2);
  }
  r.d(e, { p: () => n });
}, qO(t, e, r) {
  r.d(e, {}, { l: (t2) => t2 });
}, LW(t, e, r) {
  r.d(e, {}, { F: function() {
    for (var t2 = arguments.length, e2 = Array(t2), r2 = 0; r2 < t2; r2++)
      e2[r2] = arguments[r2];
    return e2.reduce((t3, e3) => (r3) => e3(t3(r3)));
  } });
}, b4(t, e, r) {
  r.d(e, {}, { q: (t2, e2, r2) => {
    let n = e2 - t2;
    return n ? (r2 - t2) / n : 1;
  } });
}, LZ(t, e, r) {
  var n = r("vg");
  class i {
    constructor() {
      this.subscriptions = [];
    }
    add(t2) {
      return (0, n.Kq)(this.subscriptions, t2), () => (0, n.Ai)(this.subscriptions, t2);
    }
    notify(t2, e2, r2) {
      let n2 = this.subscriptions.length;
      if (n2)
        if (1 === n2)
          this.subscriptions[0](t2, e2, r2);
        else
          for (let i2 = 0; i2 < n2; i2++) {
            let n3 = this.subscriptions[i2];
            n3 && n3(t2, e2, r2);
          }
    }
    getSize() {
      return this.subscriptions.length;
    }
    clear() {
      this.subscriptions.length = 0;
    }
  }
  r.d(e, { v: () => i });
}, Gj(t, e, r) {
  r.d(e, {}, { X: (t2) => t2 / 1e3, f: (t2) => 1e3 * t2 });
}, Uv(t, e, r) {
  r.d(e, {}, { f: (t2, e2) => e2 ? 1e3 / e2 * t2 : 0 });
}, N(t, e, r) {
  let n, i;
  r.d(e, { PY1: () => rC });
  var o = r("k"), a = r("x0"), s = r("D");
  let l = ["animate", "circle", "defs", "desc", "ellipse", "g", "image", "line", "filter", "marker", "mask", "metadata", "path", "pattern", "polygon", "polyline", "rect", "stop", "switch", "symbol", "svg", "text", "tspan", "use", "view"];
  function u(t10) {
    if ("string" != typeof t10 || t10.includes("-"))
      ;
    else if (l.indexOf(t10) > -1 || /[A-Z]/u.test(t10))
      return true;
    return false;
  }
  var c = r("J"), d = r("BW");
  let h = (0, s.createContext)({ strict: false });
  var f = r("R7");
  let p = (0, s.createContext)({});
  var g = r("t2"), m = r("i");
  function v(t10) {
    return Array.isArray(t10) ? t10.join(" ") : t10;
  }
  var y = r("Q"), b = r("r4"), x = r("K7");
  let w = () => ({ style: {}, transform: {}, transformOrigin: {}, vars: {} });
  function k(t10, e10, r2) {
    for (let n2 in e10)
      (0, y.S)(e10[n2]) || (0, b.z)(n2, r2) || (t10[n2] = e10[n2]);
  }
  var C = r("v6"), S = r("su");
  let E = () => ({ ...w(), attrs: {} });
  var M = r("Pa"), P = r("lZ");
  function R(t10) {
    return (0, y.S)(t10) ? t10.get() : t10;
  }
  var L = r("L9"), T = r("dD"), A = r("g"), j = r("WC");
  let D = (t10) => (e10, r2) => {
    let n2 = (0, s.useContext)(p), i2 = (0, s.useContext)(A.t), o2 = () => function(t11, e11, r3, n3) {
      let { scrapeMotionValuesFromProps: i3, createRenderState: o3 } = t11;
      return { latestValues: function(t12, e12, r4, n4) {
        let i4 = {}, o4 = n4(t12, {});
        for (let t13 in o4)
          i4[t13] = R(o4[t13]);
        let { initial: a2, animate: s2 } = t12, l2 = (0, g.e)(t12), u2 = (0, g.O)(t12);
        e12 && u2 && !l2 && false !== t12.inherit && (void 0 === a2 && (a2 = e12.initial), void 0 === s2 && (s2 = e12.animate));
        let c2 = !!r4 && false === r4.initial, d2 = (c2 = c2 || false === a2) ? s2 : a2;
        if (d2 && "boolean" != typeof d2 && !(0, L.N)(d2)) {
          let e13 = Array.isArray(d2) ? d2 : [d2];
          for (let r5 = 0; r5 < e13.length; r5++) {
            let n5 = (0, T.a)(t12, e13[r5]);
            if (n5) {
              let { transitionEnd: t13, transition: e14, ...r6 } = n5;
              for (let t14 in r6) {
                let e15 = r6[t14];
                if (Array.isArray(e15)) {
                  let t15 = c2 ? e15.length - 1 : 0;
                  e15 = e15[t15];
                }
                null !== e15 && (i4[t14] = e15);
              }
              for (let e15 in t13)
                i4[e15] = t13[e15];
            }
          }
        }
        return i4;
      }(e11, r3, n3, i3), renderState: o3() };
    }(t10, e10, n2, i2);
    return r2 ? o2() : (0, j.M)(o2);
  }, O = D({ scrapeMotionValuesFromProps: P.x, createRenderState: w }), I = D({ scrapeMotionValuesFromProps: r("S4").x, createRenderState: E });
  var _ = r("Iz");
  let F = { animation: ["animate", "variants", "whileHover", "whileTap", "exit", "whileInView", "whileFocus", "whileDrag"], exit: ["exit"], drag: ["drag", "dragControls"], focus: ["whileFocus"], hover: ["whileHover", "onHoverStart", "onHoverEnd"], tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"], pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"], inView: ["whileInView", "onViewportEnter", "onViewportLeave"], layout: ["layout", "layoutId"] }, B = false;
  function V() {
    return !function() {
      if (B)
        return;
      let t10 = {};
      for (let e10 in F)
        t10[e10] = { isEnabled: (t11) => F[e10].some((e11) => !!t11[e11]) };
      (0, _.lr)(t10), B = true;
    }(), (0, _.vK)();
  }
  let z = Symbol.for("motionComponentSymbol");
  var H = r("TW");
  let N = (0, s.createContext)({});
  function U(t10) {
    return t10 && "object" == typeof t10 && Object.prototype.hasOwnProperty.call(t10, "current");
  }
  var W = r("VG");
  function K(t10) {
    var _a, _b;
    let { forwardMotionProps: e10 = false, type: r2 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, n2 = arguments.length > 2 ? arguments[2] : void 0, i2 = arguments.length > 3 ? arguments[3] : void 0;
    n2 && function(t11) {
      let e11 = V();
      for (let r3 in t11)
        e11[r3] = { ...e11[r3], ...t11[r3] };
      (0, _.lr)(e11);
    }(n2);
    let o2 = r2 ? "svg" === r2 : u(t10), a2 = o2 ? I : O;
    function l2(r3, n3) {
      var l3;
      let b3, P2, R2, L2 = { ...(0, s.useContext)(f.Q), ...r3, layoutId: function(t11) {
        let { layoutId: e11 } = t11, r4 = (0, s.useContext)(d.L).id;
        return r4 && void 0 !== e11 ? r4 + "-" + e11 : e11;
      }(r3) }, { isStatic: T2 } = L2, j2 = function(t11) {
        let { initial: e11, animate: r4 } = function(t12, e12) {
          if ((0, g.e)(t12)) {
            let { initial: e13, animate: r5 } = t12;
            return { initial: false === e13 || (0, m.w)(e13) ? e13 : void 0, animate: (0, m.w)(r5) ? r5 : void 0 };
          }
          return false !== t12.inherit ? e12 : {};
        }(t11, (0, s.useContext)(p));
        return (0, s.useMemo)(() => ({ initial: e11, animate: r4 }), [v(e11), v(r4)]);
      }(r3), D2 = a2(r3, T2);
      if (!T2 && "u" > typeof window) {
        (0, s.useContext)(h).strict;
        let e11 = function(t11) {
          let { drag: e12, layout: r4 } = V();
          if (!e12 && !r4)
            return {};
          let n4 = { ...e12, ...r4 };
          return { MeasureLayout: (e12 == null ? void 0 : e12.isEnabled(t11)) || (r4 == null ? void 0 : r4.isEnabled(t11)) ? n4.MeasureLayout : void 0, ProjectionNode: n4.ProjectionNode };
        }(L2);
        b3 = e11.MeasureLayout, j2.visualElement = function(t11, e12, r4, n4, i3, o3) {
          var _a2, _b2;
          let { visualElement: a3 } = (0, s.useContext)(p), l4 = (0, s.useContext)(h), u2 = (0, s.useContext)(A.t), c2 = (0, s.useContext)(f.Q), d2 = c2.reducedMotion, g2 = c2.skipAnimations, m2 = (0, s.useRef)(null), v2 = (0, s.useRef)(false);
          n4 = n4 || l4.renderer, !m2.current && n4 && (m2.current = n4(t11, { visualState: e12, parent: a3, props: r4, presenceContext: u2, blockInitialAnimation: !!u2 && false === u2.initial, reducedMotionConfig: d2, skipAnimations: g2, isSVG: o3 }), v2.current && m2.current && (m2.current.manuallyAnimateOnMount = true));
          let y2 = m2.current, b4 = (0, s.useContext)(N);
          y2 && !y2.projection && i3 && ("html" === y2.type || "svg" === y2.type) && function(t12, e13, r5, n5) {
            let { layoutId: i4, layout: o4, drag: a4, dragConstraints: s2, layoutScroll: l5, layoutRoot: u3, layoutAnchor: c3, layoutCrossfade: d3 } = e13;
            t12.projection = new r5(t12.latestValues, e13["data-framer-portal-id"] ? void 0 : function t13(e14) {
              if (e14)
                return false !== e14.options.allowProjection ? e14.projection : t13(e14.parent);
            }(t12.parent)), t12.projection.setOptions({ layoutId: i4, layout: o4, alwaysMeasureLayout: !!a4 || s2 && U(s2), visualElement: t12, animationType: "string" == typeof o4 ? o4 : "both", initialPromotionConfig: n5, crossfade: d3, layoutScroll: l5, layoutRoot: u3, layoutAnchor: c3 });
          }(m2.current, r4, i3, b4);
          let x2 = (0, s.useRef)(false);
          (0, s.useInsertionEffect)(() => {
            y2 && x2.current && y2.update(r4, u2);
          });
          let w2 = r4[H.n], k2 = (0, s.useRef)(!!w2 && "u" > typeof window && !((_a2 = window.MotionHandoffIsComplete) == null ? void 0 : _a2.call(window, w2)) && ((_b2 = window.MotionHasOptimisedAnimation) == null ? void 0 : _b2.call(window, w2)));
          return (0, W.E)(() => {
            v2.current = true, y2 && (x2.current = true, window.MotionIsMounted = true, y2.updateFeatures(), y2.scheduleRenderMicrotask(), k2.current && y2.animationState && y2.animationState.animateChanges());
          }), (0, s.useEffect)(() => {
            y2 && (!k2.current && y2.animationState && y2.animationState.animateChanges(), k2.current && (queueMicrotask(() => {
              var _a3;
              (_a3 = window.MotionHandoffMarkAsComplete) == null ? void 0 : _a3.call(window, w2);
            }), k2.current = false), y2.enteringChildren = void 0);
          }), y2;
        }(t10, D2, L2, i2, e11.ProjectionNode, o2);
      }
      return (0, c.jsxs)(p.Provider, { value: j2, children: [b3 && j2.visualElement ? (0, c.jsx)(b3, { visualElement: j2.visualElement, ...L2 }) : null, function(t11, e11, r4, n4, i3) {
        let { latestValues: o3 } = n4, a3 = arguments.length > 5 && void 0 !== arguments[5] && arguments[5], l4 = arguments.length > 6 ? arguments[6] : void 0, c2 = ((l4 != null ? l4 : u(t11)) ? function(t12, e12, r5, n5) {
          let i4 = (0, s.useMemo)(() => {
            let r6 = E();
            return (0, C.B)(r6, e12, (0, S.n)(n5), t12.transformTemplate, t12.style), { ...r6.attrs, style: { ...r6.style } };
          }, [e12]);
          if (t12.style) {
            let e13 = {};
            k(e13, t12.style, t12), i4.style = { ...e13, ...i4.style };
          }
          return i4;
        } : function(t12, e12) {
          let r5, n5, i4 = {}, o4 = (r5 = t12.style || {}, k(n5 = {}, r5, t12), Object.assign(n5, function(t13, e13) {
            let { transformTemplate: r6 } = t13;
            return (0, s.useMemo)(() => {
              let t14 = w();
              return (0, x.O)(t14, e13, r6), Object.assign({}, t14.vars, t14.style);
            }, [e13]);
          }(t12, e12)), n5);
          return t12.drag && false !== t12.dragListener && (i4.draggable = false, o4.userSelect = o4.WebkitUserSelect = o4.WebkitTouchCallout = "none", o4.touchAction = true === t12.drag ? "none" : `pan-${"x" === t12.drag ? "y" : "x"}`), void 0 === t12.tabIndex && (t12.onTap || t12.onTapStart || t12.whileTap) && (i4.tabIndex = 0), i4.style = o4, i4;
        })(e11, o3, i3, t11), d2 = (0, M.J)(e11, "string" == typeof t11, a3), h2 = t11 !== s.Fragment ? { ...d2, ...c2, ref: r4 } : {}, { children: f2 } = e11, p2 = (0, s.useMemo)(() => (0, y.S)(f2) ? f2.get() : f2, [f2]);
        return (0, s.createElement)(t11, { ...h2, children: p2 });
      }(t10, r3, (l3 = j2.visualElement, P2 = (0, s.useRef)(n3), (0, s.useInsertionEffect)(() => {
        P2.current = n3;
      }), R2 = (0, s.useRef)(null), (0, s.useCallback)((t11) => {
        var _a2;
        t11 && ((_a2 = D2.onMount) == null ? void 0 : _a2.call(D2, t11)), l3 && (t11 ? l3.mount(t11) : l3.unmount());
        let e11 = P2.current;
        if ("function" == typeof e11)
          if (t11) {
            let r4 = e11(t11);
            "function" == typeof r4 && (R2.current = r4);
          } else
            R2.current ? (R2.current(), R2.current = null) : e11(t11);
        else
          e11 && (e11.current = t11);
      }, [l3])), D2, T2, e10, o2)] });
    }
    l2.displayName = `motion.${"string" == typeof t10 ? t10 : `create(${(_b = (_a = t10.displayName) != null ? _a : t10.name) != null ? _b : ""})`}`;
    let b2 = (0, s.forwardRef)(l2);
    return b2[z] = t10, b2;
  }
  class $ {
    constructor(t10) {
      this.isMounted = false, this.node = t10;
    }
    update() {
    }
  }
  var G = r("YQ"), q = r("jp");
  function Q(t10, e10, r2) {
    let n2 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0, i2 = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1, o2 = Array.from(t10).sort((t11, e11) => t11.sortNodePosition(e11)).indexOf(e10), a2 = t10.size, s2 = (a2 - 1) * n2;
    return "function" == typeof r2 ? r2(o2, a2) : 1 === i2 ? o2 * n2 : s2 - o2 * n2;
  }
  function Z(t10, e10) {
    var _a;
    let r2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, n2 = (0, G.K)(t10, e10, "exit" === r2.type ? (_a = t10.presenceContext) == null ? void 0 : _a.custom : void 0), { transition: i2 = t10.getDefaultTransition() || {} } = n2 || {};
    r2.transitionOverride && (i2 = r2.transitionOverride);
    let o2 = n2 ? () => Promise.all((0, q.$)(t10, n2, r2)) : () => Promise.resolve(), a2 = t10.variantChildren && t10.variantChildren.size ? function() {
      let n3 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0, { delayChildren: o3 = 0, staggerChildren: a3, staggerDirection: s3 } = i2;
      return function(t11, e11) {
        let r3 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, n4 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0, i3 = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0, o4 = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1, a4 = arguments.length > 6 ? arguments[6] : void 0, s4 = [];
        for (let l2 of t11.variantChildren)
          l2.notify("AnimationStart", e11), s4.push(Z(l2, e11, { ...a4, delay: r3 + ("function" == typeof n4 ? 0 : n4) + Q(t11.variantChildren, l2, n4, i3, o4) }).then(() => l2.notify("AnimationComplete", e11)));
        return Promise.all(s4);
      }(t10, e10, n3, o3, a3, s3, r2);
    } : () => Promise.resolve(), { when: s2 } = i2;
    if (!s2)
      return Promise.all([o2(), a2(r2.delay)]);
    {
      let [t11, e11] = "beforeChildren" === s2 ? [o2, a2] : [a2, o2];
      return t11().then(() => e11());
    }
  }
  var X = r("b");
  let Y = X._.length;
  var J = r("vi0");
  function tt(t10, e10) {
    if (!Array.isArray(e10))
      return false;
    let r2 = e10.length;
    if (r2 !== t10.length)
      return false;
    for (let n2 = 0; n2 < r2; n2++)
      if (e10[n2] !== t10[n2])
        return false;
    return true;
  }
  let te = [...X.U].reverse(), tr = X.U.length;
  function tn() {
    let t10 = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
    return { isActive: t10, protectedKeys: {}, needsAnimating: {}, prevResolvedValues: {} };
  }
  function ti() {
    return { animate: tn(true), whileInView: tn(), whileHover: tn(), whileTap: tn(), whileDrag: tn(), whileFocus: tn(), exit: tn() };
  }
  let to = 0;
  var ta = r("qO"), ts = r("h7");
  let tl = { x: false, y: false };
  function tu(t10) {
    return [t10("x"), t10("y")];
  }
  var tc = r("Yw"), td = r("Fx");
  function th(t10) {
    return t10.max - t10.min;
  }
  function tf(t10, e10, r2) {
    let n2 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0.5;
    t10.origin = n2, t10.originPoint = (0, td.k)(e10.min, e10.max, t10.origin), t10.scale = th(r2) / th(e10), t10.translate = (0, td.k)(r2.min, r2.max, t10.origin) - t10.originPoint, (t10.scale >= 0.9999 && t10.scale <= 1.0001 || isNaN(t10.scale)) && (t10.scale = 1), (t10.translate >= -0.01 && t10.translate <= 0.01 || isNaN(t10.translate)) && (t10.translate = 0);
  }
  function tp(t10, e10, r2, n2) {
    tf(t10.x, e10.x, r2.x, n2 ? n2.originX : void 0), tf(t10.y, e10.y, r2.y, n2 ? n2.originY : void 0);
  }
  function tg(t10, e10, r2) {
    let n2 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
    t10.min = (n2 ? (0, td.k)(r2.min, r2.max, n2) : r2.min) + e10.min, t10.max = t10.min + th(e10);
  }
  function tm(t10, e10, r2) {
    let n2 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0, i2 = n2 ? (0, td.k)(r2.min, r2.max, n2) : r2.min;
    t10.min = e10.min - i2, t10.max = t10.min + th(e10);
  }
  function tv(t10, e10, r2, n2) {
    tm(t10.x, e10.x, r2.x, n2 == null ? void 0 : n2.x), tm(t10.y, e10.y, r2.y, n2 == null ? void 0 : n2.y);
  }
  var ty = r("TL"), tb = r("e"), tx = r("Ox"), tw = r("YX"), tk = r("f7");
  let tC = /* @__PURE__ */ new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]), tS = /* @__PURE__ */ new Set(["INPUT", "SELECT", "TEXTAREA"]);
  function tE(t10, e10, r2) {
    let n2 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : { passive: true };
    return t10.addEventListener(e10, r2, n2), () => t10.removeEventListener(e10, r2, n2);
  }
  var tM = r("ty"), tP = r("g6");
  let tR = /* @__PURE__ */ new WeakMap(), tL = (t10, e10, r2) => (n2, i2) => i2 && i2[0] ? i2[0][t10 + "Size"] : (0, tM.x)(n2) && "getBBox" in n2 ? n2.getBBox()[e10] : n2[r2], tT = tL("inline", "width", "offsetWidth"), tA = tL("block", "height", "offsetHeight");
  function tj(t10) {
    var _a;
    let { target: e10, borderBoxSize: r2 } = t10;
    (_a = tR.get(e10)) == null ? void 0 : _a.forEach((t11) => {
      t11(e10, { get width() {
        return tT(e10, r2);
      }, get height() {
        return tA(e10, r2);
      } });
    });
  }
  function tD(t10) {
    t10.forEach(tj);
  }
  let tO = /* @__PURE__ */ new Set();
  function tI(t10, e10) {
    let r2;
    return "function" == typeof t10 ? (tO.add(t10), i || (i = () => {
      let t11 = { get width() {
        return window.innerWidth;
      }, get height() {
        return window.innerHeight;
      } };
      tO.forEach((e11) => e11(t11));
    }, window.addEventListener("resize", i)), () => {
      tO.delete(t10), tO.size || "function" != typeof i || (window.removeEventListener("resize", i), i = void 0);
    }) : (!n && "u" > typeof ResizeObserver && (n = new ResizeObserver(tD)), (r2 = (0, tP.K)(t10)).forEach((t11) => {
      let r3 = tR.get(t11);
      r3 || (r3 = /* @__PURE__ */ new Set(), tR.set(t11, r3)), r3.add(e10), n == null ? void 0 : n.observe(t11);
    }), () => {
      r2.forEach((t11) => {
        let r3 = tR.get(t11);
        r3 == null ? void 0 : r3.delete(e10), (r3 == null ? void 0 : r3.size) || (n == null ? void 0 : n.unobserve(t11));
      });
    });
  }
  var t_ = r("Ci");
  let tF = (t10) => "mouse" === t10.pointerType ? "number" != typeof t10.button || t10.button <= 0 : false !== t10.isPrimary;
  function tB(t10) {
    return { point: { x: t10.pageX, y: t10.pageY } };
  }
  function tV(t10, e10, r2, n2) {
    return tE(t10, e10, (t11) => tF(t11) && r2(t11, tB(t11)), n2);
  }
  let tz = (t10) => {
    let { current: e10 } = t10;
    return e10 ? e10.ownerDocument.defaultView : null;
  };
  var tH = r("LW"), tN = r("Gj");
  let tU = (t10, e10) => Math.abs(t10 - e10), tW = /* @__PURE__ */ new Set(["auto", "scroll"]);
  class tK {
    constructor(t10, e10, { transformPagePoint: r2, contextWindow: n2 = window, dragSnapToOrigin: i2 = false, distanceThreshold: o2 = 3, element: a2 } = {}) {
      if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.lastRawMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.scrollPositions = /* @__PURE__ */ new Map(), this.removeScrollListeners = null, this.onElementScroll = (t11) => {
        this.handleScroll(t11.target);
      }, this.onWindowScroll = () => {
        this.handleScroll(window);
      }, this.updatePoint = () => {
        var t11, e11;
        if (!(this.lastMoveEvent && this.lastMoveEventInfo))
          return;
        this.lastRawMoveEventInfo && (this.lastMoveEventInfo = t$(this.lastRawMoveEventInfo, this.transformPagePoint));
        let r3 = tq(this.lastMoveEventInfo, this.history), n3 = null !== this.startEvent, i3 = (t11 = r3.offset, e11 = { x: 0, y: 0 }, Math.sqrt(tU(t11.x, e11.x) ** 2 + tU(t11.y, e11.y) ** 2) >= this.distanceThreshold);
        if (!n3 && !i3)
          return;
        let { point: o3 } = r3, { timestamp: a3 } = ty.uv;
        this.history.push({ ...o3, timestamp: a3 });
        let { onStart: s3, onMove: l3 } = this.handlers;
        n3 || (s3 && s3(this.lastMoveEvent, r3), this.startEvent = this.lastMoveEvent), l3 && l3(this.lastMoveEvent, r3);
      }, this.handlePointerMove = (t11, e11) => {
        this.lastMoveEvent = t11, this.lastRawMoveEventInfo = e11, this.lastMoveEventInfo = t$(e11, this.transformPagePoint), ty.Gt.update(this.updatePoint, true);
      }, this.handlePointerUp = (t11, e11) => {
        this.end();
        let { onEnd: r3, onSessionEnd: n3, resumeAnimation: i3 } = this.handlers;
        if ((this.dragSnapToOrigin || !this.startEvent) && i3 && i3(), !(this.lastMoveEvent && this.lastMoveEventInfo))
          return;
        let o3 = tq("pointercancel" === t11.type ? this.lastMoveEventInfo : t$(e11, this.transformPagePoint), this.history);
        this.startEvent && r3 && r3(t11, o3), n3 && n3(t11, o3);
      }, !tF(t10))
        return;
      this.dragSnapToOrigin = i2, this.handlers = e10, this.transformPagePoint = r2, this.distanceThreshold = o2, this.contextWindow = n2 || window;
      let s2 = t$(tB(t10), this.transformPagePoint), { point: l2 } = s2, { timestamp: u2 } = ty.uv;
      this.history = [{ ...l2, timestamp: u2 }];
      let { onSessionStart: c2 } = e10;
      c2 && c2(t10, tq(s2, this.history));
      let d2 = { passive: true, capture: true };
      this.removeListeners = (0, tH.F)(tV(this.contextWindow, "pointermove", this.handlePointerMove, d2), tV(this.contextWindow, "pointerup", this.handlePointerUp, d2), tV(this.contextWindow, "pointercancel", this.handlePointerUp, d2)), a2 && this.startScrollTracking(a2);
    }
    startScrollTracking(t10) {
      let e10 = t10.parentElement;
      for (; e10; ) {
        let t11 = getComputedStyle(e10);
        (tW.has(t11.overflowX) || tW.has(t11.overflowY)) && this.scrollPositions.set(e10, { x: e10.scrollLeft, y: e10.scrollTop }), e10 = e10.parentElement;
      }
      this.scrollPositions.set(window, { x: window.scrollX, y: window.scrollY }), window.addEventListener("scroll", this.onElementScroll, { capture: true }), window.addEventListener("scroll", this.onWindowScroll), this.removeScrollListeners = () => {
        window.removeEventListener("scroll", this.onElementScroll, { capture: true }), window.removeEventListener("scroll", this.onWindowScroll);
      };
    }
    handleScroll(t10) {
      let e10 = this.scrollPositions.get(t10);
      if (!e10)
        return;
      let r2 = t10 === window, n2 = r2 ? { x: window.scrollX, y: window.scrollY } : { x: t10.scrollLeft, y: t10.scrollTop }, i2 = { x: n2.x - e10.x, y: n2.y - e10.y };
      (0 !== i2.x || 0 !== i2.y) && (r2 ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += i2.x, this.lastMoveEventInfo.point.y += i2.y) : this.history.length > 0 && (this.history[0].x -= i2.x, this.history[0].y -= i2.y), this.scrollPositions.set(t10, n2), ty.Gt.update(this.updatePoint, true));
    }
    updateHandlers(t10) {
      this.handlers = t10;
    }
    end() {
      this.removeListeners && this.removeListeners(), this.removeScrollListeners && this.removeScrollListeners(), this.scrollPositions.clear(), (0, ty.WG)(this.updatePoint);
    }
  }
  function t$(t10, e10) {
    return e10 ? { point: e10(t10.point) } : t10;
  }
  function tG(t10, e10) {
    return { x: t10.x - e10.x, y: t10.y - e10.y };
  }
  function tq(t10, e10) {
    let { point: r2 } = t10;
    return { point: r2, delta: tG(r2, tQ(e10)), offset: tG(r2, e10[0]), velocity: function(t11) {
      if (t11.length < 2)
        return { x: 0, y: 0 };
      let e11 = t11.length - 1, r3 = null, n2 = tQ(t11);
      for (; e11 >= 0 && (r3 = t11[e11], !(n2.timestamp - r3.timestamp > (0, tN.f)(0.1))); )
        e11--;
      if (!r3)
        return { x: 0, y: 0 };
      r3 === t11[0] && t11.length > 2 && n2.timestamp - r3.timestamp > 2 * (0, tN.f)(0.1) && (r3 = t11[1]);
      let i2 = (0, tN.X)(n2.timestamp - r3.timestamp);
      if (0 === i2)
        return { x: 0, y: 0 };
      let o2 = { x: (n2.x - r3.x) / i2, y: (n2.y - r3.y) / i2 };
      return 1 / 0 === o2.x && (o2.x = 0), 1 / 0 === o2.y && (o2.y = 0), o2;
    }(e10) };
  }
  function tQ(t10) {
    return t10[t10.length - 1];
  }
  var tZ = r("b4"), tX = r("dp");
  function tY(t10, e10, r2) {
    return { min: void 0 !== e10 ? t10.min + e10 : void 0, max: void 0 !== r2 ? t10.max + r2 - (t10.max - t10.min) : void 0 };
  }
  function tJ(t10, e10) {
    let r2 = e10.min - t10.min, n2 = e10.max - t10.max;
    return e10.max - e10.min < t10.max - t10.min && ([r2, n2] = [n2, r2]), { min: r2, max: n2 };
  }
  function t0(t10, e10, r2) {
    return { min: t1(t10, e10), max: t1(t10, r2) };
  }
  function t1(t10, e10) {
    return "number" == typeof t10 ? t10 : t10[e10] || 0;
  }
  let t2 = /* @__PURE__ */ new WeakMap();
  class t4 {
    constructor(t10) {
      this.openDragLock = null, this.isDragging = false, this.currentDirection = null, this.originPoint = { x: 0, y: 0 }, this.constraints = false, this.hasMutatedConstraints = false, this.elastic = (0, ts.ge)(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = t10;
    }
    start(t10) {
      let { snapToCursor: e10 = false, distanceThreshold: r2 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, { presenceContext: n2 } = this.visualElement;
      if (n2 && false === n2.isPresent)
        return;
      let i2 = (t11) => {
        e10 && this.snapToCursor(tB(t11).point), this.stopAnimation();
      }, o2 = (t11, e11) => {
        let { drag: r3, dragPropagation: n3, onDragStart: i3 } = this.getProps();
        if (r3 && !n3 && (this.openDragLock && this.openDragLock(), this.openDragLock = function(t12) {
          if ("x" === t12 || "y" === t12)
            if (tl[t12])
              return null;
            else
              return tl[t12] = true, () => {
                tl[t12] = false;
              };
          return tl.x || tl.y ? null : (tl.x = tl.y = true, () => {
            tl.x = tl.y = false;
          });
        }(r3), !this.openDragLock))
          return;
        this.latestPointerEvent = t11, this.latestPanInfo = e11, this.isDragging = true, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = true, this.visualElement.projection.target = void 0), tu((t12) => {
          let e12 = this.getAxisMotionValue(t12).get() || 0;
          if (tc.KN.test(e12)) {
            let { projection: r4 } = this.visualElement;
            if (r4 && r4.layout) {
              let n4 = r4.layout.layoutBox[t12];
              n4 && (e12 = th(n4) * (parseFloat(e12) / 100));
            }
          }
          this.originPoint[t12] = e12;
        }), i3 && ty.Gt.update(() => i3(t11, e11), false, true), (0, tb.g)(this.visualElement, "transform");
        let { animationState: o3 } = this.visualElement;
        o3 && o3.setActive("whileDrag", true);
      }, a2 = (t11, e11) => {
        this.latestPointerEvent = t11, this.latestPanInfo = e11;
        let { dragPropagation: r3, dragDirectionLock: n3, onDirectionLock: i3, onDrag: o3 } = this.getProps();
        if (!r3 && !this.openDragLock)
          return;
        let { offset: a3 } = e11;
        if (n3 && null === this.currentDirection) {
          this.currentDirection = function(t12) {
            let e12 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10, r4 = null;
            return Math.abs(t12.y) > e12 ? r4 = "y" : Math.abs(t12.x) > e12 && (r4 = "x"), r4;
          }(a3), null !== this.currentDirection && i3 && i3(this.currentDirection);
          return;
        }
        this.updateAxis("x", e11.point, a3), this.updateAxis("y", e11.point, a3), this.visualElement.render(), o3 && ty.Gt.update(() => o3(t11, e11), false, true);
      }, s2 = (t11, e11) => {
        this.latestPointerEvent = t11, this.latestPanInfo = e11, this.stop(t11, e11), this.latestPointerEvent = null, this.latestPanInfo = null;
      }, l2 = () => {
        let { dragSnapToOrigin: t11 } = this.getProps();
        (t11 || this.constraints) && this.startAnimation({ x: 0, y: 0 });
      }, { dragSnapToOrigin: u2 } = this.getProps();
      this.panSession = new tK(t10, { onSessionStart: i2, onStart: o2, onMove: a2, onSessionEnd: s2, resumeAnimation: l2 }, { transformPagePoint: this.visualElement.getTransformPagePoint(), dragSnapToOrigin: u2, distanceThreshold: r2, contextWindow: tz(this.visualElement), element: this.visualElement.current });
    }
    stop(t10, e10) {
      let r2 = t10 || this.latestPointerEvent, n2 = e10 || this.latestPanInfo, i2 = this.isDragging;
      if (this.cancel(), !i2 || !n2 || !r2)
        return;
      let { velocity: o2 } = n2;
      this.startAnimation(o2);
      let { onDragEnd: a2 } = this.getProps();
      a2 && ty.Gt.postRender(() => a2(r2, n2));
    }
    cancel() {
      this.isDragging = false;
      let { projection: t10, animationState: e10 } = this.visualElement;
      t10 && (t10.isAnimationBlocked = false), this.endPanSession();
      let { dragPropagation: r2 } = this.getProps();
      !r2 && this.openDragLock && (this.openDragLock(), this.openDragLock = null), e10 && e10.setActive("whileDrag", false);
    }
    endPanSession() {
      this.panSession && this.panSession.end(), this.panSession = void 0;
    }
    updateAxis(t10, e10, r2) {
      let { drag: n2 } = this.getProps();
      if (!r2 || !t3(t10, n2, this.currentDirection))
        return;
      let i2 = this.getAxisMotionValue(t10), o2 = this.originPoint[t10] + r2[t10];
      this.constraints && this.constraints[t10] && (o2 = function(t11, e11, r3) {
        let { min: n3, max: i3 } = e11;
        return void 0 !== n3 && t11 < n3 ? t11 = r3 ? (0, td.k)(n3, t11, r3.min) : Math.max(t11, n3) : void 0 !== i3 && t11 > i3 && (t11 = r3 ? (0, td.k)(i3, t11, r3.max) : Math.min(t11, i3)), t11;
      }(o2, this.constraints[t10], this.elastic[t10])), i2.set(o2);
    }
    resolveConstraints() {
      var _a;
      let { dragConstraints: t10, dragElastic: e10 } = this.getProps(), r2 = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(false) : (_a = this.visualElement.projection) == null ? void 0 : _a.layout, n2 = this.constraints;
      t10 && U(t10) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : t10 && r2 ? this.constraints = function(t11, e11) {
        let { top: r3, left: n3, bottom: i2, right: o2 } = e11;
        return { x: tY(t11.x, n3, o2), y: tY(t11.y, r3, i2) };
      }(r2.layoutBox, t10) : this.constraints = false, this.elastic = function() {
        let t11 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0.35;
        return false === t11 ? t11 = 0 : true === t11 && (t11 = 0.35), { x: t0(t11, "left", "right"), y: t0(t11, "top", "bottom") };
      }(e10), n2 !== this.constraints && !U(t10) && r2 && this.constraints && !this.hasMutatedConstraints && tu((t11) => {
        var e11, n3;
        let i2;
        false !== this.constraints && this.getAxisMotionValue(t11) && (this.constraints[t11] = (e11 = r2.layoutBox[t11], n3 = this.constraints[t11], i2 = {}, void 0 !== n3.min && (i2.min = n3.min - e11.min), void 0 !== n3.max && (i2.max = n3.max - e11.min), i2));
      });
    }
    resolveRefConstraints() {
      var t10;
      let { dragConstraints: e10, onMeasureDragConstraints: r2 } = this.getProps();
      if (!e10 || !U(e10))
        return false;
      let n2 = e10.current;
      (0, t_.V)(null !== n2, "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.", "drag-constraints-ref");
      let { projection: i2 } = this.visualElement;
      if (!i2 || !i2.layout)
        return false;
      i2.root && (i2.root.scroll = void 0, i2.root.updateScroll());
      let o2 = (0, tx.L)(n2, i2.root, this.visualElement.getTransformPagePoint()), a2 = (t10 = i2.layout.layoutBox, { x: tJ(t10.x, o2.x), y: tJ(t10.y, o2.y) });
      if (r2) {
        let t11 = r2((0, tw.pA)(a2));
        this.hasMutatedConstraints = !!t11, t11 && (a2 = (0, tw.FY)(t11));
      }
      return a2;
    }
    startAnimation(t10) {
      let { drag: e10, dragMomentum: r2, dragElastic: n2, dragTransition: i2, dragSnapToOrigin: o2, onDragTransitionEnd: a2 } = this.getProps(), s2 = this.constraints || {};
      return Promise.all(tu((a3) => {
        if (!t3(a3, e10, this.currentDirection))
          return;
        let l2 = s2 && s2[a3] || {};
        (true === o2 || o2 === a3) && (l2 = { min: 0, max: 0 });
        let u2 = { type: "inertia", velocity: r2 ? t10[a3] : 0, bounceStiffness: n2 ? 200 : 1e6, bounceDamping: n2 ? 40 : 1e7, timeConstant: 750, restDelta: 1, restSpeed: 10, ...i2, ...l2 };
        return this.startAxisValueAnimation(a3, u2);
      })).then(a2);
    }
    startAxisValueAnimation(t10, e10) {
      let r2 = this.getAxisMotionValue(t10);
      return (0, tb.g)(this.visualElement, t10), r2.start((0, tk.f)(t10, r2, 0, e10, this.visualElement, false));
    }
    stopAnimation() {
      tu((t10) => this.getAxisMotionValue(t10).stop());
    }
    getAxisMotionValue(t10) {
      var _a;
      let e10 = `_drag${t10.toUpperCase()}`;
      return this.visualElement.getProps()[e10] || this.visualElement.getValue(t10, (_a = this.visualElement.latestValues[t10]) != null ? _a : 0);
    }
    snapToCursor(t10) {
      tu((e10) => {
        let { drag: r2 } = this.getProps();
        if (!t3(e10, r2, this.currentDirection))
          return;
        let { projection: n2 } = this.visualElement, i2 = this.getAxisMotionValue(e10);
        if (n2 && n2.layout) {
          let { min: r3, max: o2 } = n2.layout.layoutBox[e10], a2 = i2.get() || 0;
          i2.set(t10[e10] - (0, td.k)(r3, o2, 0.5) + a2);
        }
      });
    }
    scalePositionWithinConstraints() {
      if (!this.visualElement.current)
        return;
      let { drag: t10, dragConstraints: e10 } = this.getProps(), { projection: r2 } = this.visualElement;
      if (!U(e10) || !r2 || !this.constraints)
        return;
      this.stopAnimation();
      let n2 = { x: 0, y: 0 };
      tu((t11) => {
        let e11 = this.getAxisMotionValue(t11);
        if (e11 && false !== this.constraints) {
          var r3, i3;
          let o2, a2, s2, l2 = e11.get();
          n2[t11] = (r3 = { min: l2, max: l2 }, i3 = this.constraints[t11], o2 = 0.5, a2 = th(r3), (s2 = th(i3)) > a2 ? o2 = (0, tZ.q)(i3.min, i3.max - a2, r3.min) : a2 > s2 && (o2 = (0, tZ.q)(r3.min, r3.max - s2, i3.min)), (0, tX.q)(0, 1, o2));
        }
      });
      let { transformTemplate: i2 } = this.visualElement.getProps();
      this.visualElement.current.style.transform = i2 ? i2({}, "") : "none", r2.root && r2.root.updateScroll(), r2.updateLayout(), this.constraints = false, this.resolveConstraints(), tu((e11) => {
        if (!t3(e11, t10, null))
          return;
        let r3 = this.getAxisMotionValue(e11), { min: i3, max: o2 } = this.constraints[e11];
        r3.set((0, td.k)(i3, o2, n2[e11]));
      }), this.visualElement.render();
    }
    addListeners() {
      let t10;
      if (!this.visualElement.current)
        return;
      t2.set(this.visualElement, this);
      let e10 = this.visualElement.current, r2 = tV(e10, "pointerdown", (t11) => {
        let { drag: r3, dragListener: n3 = true } = this.getProps(), i3 = t11.target, o3 = i3 !== e10 && (tS.has(i3.tagName) || true === i3.isContentEditable);
        r3 && n3 && !o3 && this.start(t11);
      }), n2 = () => {
        var r3, n3, i3;
        let o3, a3, { dragConstraints: s3 } = this.getProps();
        U(s3) && s3.current && (this.constraints = this.resolveRefConstraints(), t10 || (r3 = e10, n3 = s3.current, o3 = tI(r3, t5(i3 = () => this.scalePositionWithinConstraints())), a3 = tI(n3, t5(i3)), t10 = () => {
          o3(), a3();
        }));
      }, { projection: i2 } = this.visualElement, o2 = i2.addEventListener("measure", n2);
      i2 && !i2.layout && (i2.root && i2.root.updateScroll(), i2.updateLayout()), ty.Gt.read(n2);
      let a2 = tE(window, "resize", () => this.scalePositionWithinConstraints()), s2 = i2.addEventListener("didUpdate", (t11) => {
        let { delta: e11, hasLayoutChanged: r3 } = t11;
        this.isDragging && r3 && (tu((t12) => {
          let r4 = this.getAxisMotionValue(t12);
          r4 && (this.originPoint[t12] += e11[t12].translate, r4.set(r4.get() + e11[t12].translate));
        }), this.visualElement.render());
      });
      return () => {
        a2(), r2(), o2(), s2 && s2(), t10 && t10();
      };
    }
    getProps() {
      let t10 = this.visualElement.getProps(), { drag: e10 = false, dragDirectionLock: r2 = false, dragPropagation: n2 = false, dragConstraints: i2 = false, dragElastic: o2 = 0.35, dragMomentum: a2 = true } = t10;
      return { ...t10, drag: e10, dragDirectionLock: r2, dragPropagation: n2, dragConstraints: i2, dragElastic: o2, dragMomentum: a2 };
    }
  }
  function t5(t10) {
    let e10 = true;
    return () => {
      if (e10) {
        e10 = false;
        return;
      }
      t10();
    };
  }
  function t3(t10, e10, r2) {
    return (true === e10 || e10 === t10) && (null === r2 || r2 === t10);
  }
  let t6 = (t10) => (e10, r2) => {
    t10 && ty.Gt.update(() => t10(e10, r2), false, true);
  }, t8 = { hasAnimatedSinceResize: true, hasEverUpdated: false };
  var t9 = r("ZP"), t7 = r("P9");
  let et = false;
  class ee extends s.Component {
    componentDidMount() {
      let { visualElement: t10, layoutGroup: e10, switchLayoutGroup: r2, layoutId: n2 } = this.props, { projection: i2 } = t10;
      i2 && (e10.group && e10.group.add(i2), r2 && r2.register && n2 && r2.register(i2), et && i2.root.didUpdate(), i2.addEventListener("animationComplete", () => {
        this.safeToRemove();
      }), i2.setOptions({ ...i2.options, layoutDependency: this.props.layoutDependency, onExitComplete: () => this.safeToRemove() })), t8.hasEverUpdated = true;
    }
    getSnapshotBeforeUpdate(t10) {
      let { layoutDependency: e10, visualElement: r2, drag: n2, isPresent: i2 } = this.props, { projection: o2 } = r2;
      return o2 && (o2.isPresent = i2, t10.layoutDependency !== e10 && o2.setOptions({ ...o2.options, layoutDependency: e10 }), et = true, n2 || t10.layoutDependency !== e10 || void 0 === e10 || t10.isPresent !== i2 ? o2.willUpdate() : this.safeToRemove(), t10.isPresent !== i2 && (i2 ? o2.promote() : o2.relegate() || ty.Gt.postRender(() => {
        let t11 = o2.getStack();
        t11 && t11.members.length || this.safeToRemove();
      }))), null;
    }
    componentDidUpdate() {
      let { visualElement: t10, layoutAnchor: e10 } = this.props, { projection: r2 } = t10;
      r2 && (r2.options.layoutAnchor = e10, r2.root.didUpdate(), t9.k.postRender(() => {
        !r2.currentAnimation && r2.isLead() && this.safeToRemove();
      }));
    }
    componentWillUnmount() {
      let { visualElement: t10, layoutGroup: e10, switchLayoutGroup: r2 } = this.props, { projection: n2 } = t10;
      et = true, n2 && (n2.scheduleCheckAfterUnmount(), e10 && e10.group && e10.group.remove(n2), r2 && r2.deregister && r2.deregister(n2));
    }
    safeToRemove() {
      let { safeToRemove: t10 } = this.props;
      t10 && t10();
    }
    render() {
      return null;
    }
  }
  function er(t10) {
    let [e10, r2] = (0, t7.xQ)(), n2 = (0, s.useContext)(d.L);
    return (0, c.jsx)(ee, { ...t10, layoutGroup: n2, switchLayoutGroup: (0, s.useContext)(N), isPresent: e10, safeToRemove: r2 });
  }
  var en = r("LZ"), ei = r("Vr"), eo = r("wB"), ea = r("zV"), es = r("V"), el = r("rO"), eu = r("Kj"), ec = r("rj"), ed = r("oT"), eh = r("dK");
  let ef = eh.S.length, ep = (t10) => "string" == typeof t10 ? parseFloat(t10) : t10, eg = (t10) => "number" == typeof t10 || tc.px.test(t10);
  function em(t10, e10) {
    return void 0 !== t10[e10] ? t10[e10] : t10.borderRadius;
  }
  let ev = eb(0, 0.5, ed.yT), ey = eb(0.5, 0.95, ta.l);
  function eb(t10, e10, r2) {
    return (n2) => n2 < t10 ? 0 : n2 > e10 ? 1 : r2((0, tZ.q)(t10, e10, n2));
  }
  function ex(t10, e10) {
    t10.min = e10.min, t10.max = e10.max;
  }
  function ew(t10, e10) {
    ex(t10.x, e10.x), ex(t10.y, e10.y);
  }
  function ek(t10, e10) {
    t10.translate = e10.translate, t10.scale = e10.scale, t10.originPoint = e10.originPoint, t10.origin = e10.origin;
  }
  var eC = r("M9");
  function eS(t10, e10, r2, n2, i2) {
    return t10 -= e10, t10 = (0, eC.hq)(t10, 1 / r2, n2), void 0 !== i2 && (t10 = (0, eC.hq)(t10, 1 / i2, n2)), t10;
  }
  function eE(t10, e10, r2, n2, i2) {
    let [o2, a2, s2] = r2;
    !function(t11) {
      let e11 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, r3 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, n3 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0.5, i3 = arguments.length > 4 ? arguments[4] : void 0, o3 = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : t11, a3 = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : t11;
      if (tc.KN.test(e11) && (e11 = parseFloat(e11), e11 = (0, td.k)(a3.min, a3.max, e11 / 100) - a3.min), "number" != typeof e11)
        return;
      let s3 = (0, td.k)(o3.min, o3.max, n3);
      t11 === o3 && (s3 -= e11), t11.min = eS(t11.min, e11, r3, s3, i3), t11.max = eS(t11.max, e11, r3, s3, i3);
    }(t10, e10[o2], e10[a2], e10[s2], e10.scale, n2, i2);
  }
  let eM = ["x", "scaleX", "originX"], eP = ["y", "scaleY", "originY"];
  function eR(t10, e10, r2, n2) {
    eE(t10.x, e10, eM, r2 ? r2.x : void 0, n2 ? n2.x : void 0), eE(t10.y, e10, eP, r2 ? r2.y : void 0, n2 ? n2.y : void 0);
  }
  function eL(t10) {
    return 0 === t10.translate && 1 === t10.scale;
  }
  function eT(t10) {
    return eL(t10.x) && eL(t10.y);
  }
  function eA(t10, e10) {
    return t10.min === e10.min && t10.max === e10.max;
  }
  function ej(t10, e10) {
    return Math.round(t10.min) === Math.round(e10.min) && Math.round(t10.max) === Math.round(e10.max);
  }
  function eD(t10, e10) {
    return ej(t10.x, e10.x) && ej(t10.y, e10.y);
  }
  function eO(t10) {
    return th(t10.x) / th(t10.y);
  }
  function eI(t10, e10) {
    return t10.translate === e10.translate && t10.scale === e10.scale && t10.originPoint === e10.originPoint;
  }
  var e_ = r("vg");
  class eF {
    constructor() {
      this.members = [];
    }
    add(t10) {
      (0, e_.Kq)(this.members, t10);
      for (let e10 = this.members.length - 1; e10 >= 0; e10--) {
        let r2 = this.members[e10];
        if (r2 === t10 || r2 === this.lead || r2 === this.prevLead)
          continue;
        let n2 = r2.instance;
        n2 && false !== n2.isConnected || r2.snapshot || ((0, e_.Ai)(this.members, r2), r2.unmount());
      }
      t10.scheduleRender();
    }
    remove(t10) {
      if ((0, e_.Ai)(this.members, t10), t10 === this.prevLead && (this.prevLead = void 0), t10 === this.lead) {
        let t11 = this.members[this.members.length - 1];
        t11 && this.promote(t11);
      }
    }
    relegate(t10) {
      var _a;
      for (let e10 = this.members.indexOf(t10) - 1; e10 >= 0; e10--) {
        let t11 = this.members[e10];
        if (false !== t11.isPresent && ((_a = t11.instance) == null ? void 0 : _a.isConnected) !== false)
          return this.promote(t11), true;
      }
      return false;
    }
    promote(t10, e10) {
      var _a;
      let r2 = this.lead;
      if (t10 !== r2 && (this.prevLead = r2, this.lead = t10, t10.show(), r2)) {
        r2.updateSnapshot(), t10.scheduleRender();
        let { layoutDependency: n2 } = r2.options, { layoutDependency: i2 } = t10.options;
        (void 0 === n2 || n2 !== i2) && (t10.resumeFrom = r2, e10 && (r2.preserveOpacity = true), r2.snapshot && (t10.snapshot = r2.snapshot, t10.snapshot.latestValues = r2.animationValues || r2.latestValues), ((_a = t10.root) == null ? void 0 : _a.isUpdating) && (t10.isLayoutDirty = true)), false === t10.options.crossfade && r2.hide();
      }
    }
    exitAnimationComplete() {
      this.members.forEach((t10) => {
        var _a, _b, _c, _d, _e;
        (_b = (_a = t10.options).onExitComplete) == null ? void 0 : _b.call(_a), (_e = (_c = t10.resumingFrom) == null ? void 0 : (_d = _c.options).onExitComplete) == null ? void 0 : _e.call(_d);
      });
    }
    scheduleRender() {
      this.members.forEach((t10) => t10.instance && t10.scheduleRender(false));
    }
    removeLeadSnapshot() {
      var _a;
      ((_a = this.lead) == null ? void 0 : _a.snapshot) && (this.lead.snapshot = void 0);
    }
  }
  let eB = (t10, e10) => t10.depth - e10.depth;
  class eV {
    constructor() {
      this.children = [], this.isDirty = false;
    }
    add(t10) {
      (0, e_.Kq)(this.children, t10), this.isDirty = true;
    }
    remove(t10) {
      (0, e_.Ai)(this.children, t10), this.isDirty = true;
    }
    forEach(t10) {
      this.isDirty && this.children.sort(eB), this.isDirty = false, this.children.forEach(t10);
    }
  }
  var ez = r("jo");
  let eH = ["", "X", "Y", "Z"], eN = 0;
  function eU(t10, e10, r2, n2) {
    let { latestValues: i2 } = e10;
    i2[t10] && (r2[t10] = i2[t10], e10.setStaticValue(t10, 0), n2 && (n2[t10] = 0));
  }
  function eW(t10) {
    let { attachResizeListener: e10, defaultParent: r2, measureScroll: n2, checkIsScrollRoot: i2, resetTransform: o2 } = t10;
    return class {
      constructor(t11 = {}, e11 = r2 == null ? void 0 : r2()) {
        this.id = eN++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = false, this.isAnimationBlocked = false, this.isLayoutDirty = false, this.isProjectionDirty = false, this.isSharedProjectionDirty = false, this.isTransformDirty = false, this.updateManuallyBlocked = false, this.updateBlockedByResize = false, this.isUpdating = false, this.isSVG = false, this.needsReset = false, this.shouldResetTransform = false, this.hasCheckedOptimisedAppear = false, this.treeScale = { x: 1, y: 1 }, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = false, this.layoutVersion = 0, this.updateScheduled = false, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = false, this.checkUpdateFailed = () => {
          this.isUpdating && (this.isUpdating = false, this.clearAllSnapshots());
        }, this.updateProjection = () => {
          this.projectionUpdateScheduled = false, this.nodes.forEach(eG), this.nodes.forEach(e2), this.nodes.forEach(e4), this.nodes.forEach(eq);
        }, this.resolvedRelativeTargetAt = 0, this.linkedParentVersion = 0, this.hasProjected = false, this.isVisible = true, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.latestValues = t11, this.root = e11 ? e11.root || e11 : this, this.path = e11 ? [...e11.path, e11] : [], this.parent = e11, this.depth = e11 ? e11.depth + 1 : 0;
        for (let t12 = 0; t12 < this.path.length; t12++)
          this.path[t12].shouldResetTransform = true;
        this.root === this && (this.nodes = new eV());
      }
      addEventListener(t11, e11) {
        return this.eventHandlers.has(t11) || this.eventHandlers.set(t11, new en.v()), this.eventHandlers.get(t11).add(e11);
      }
      notifyListeners(t11) {
        for (var e11 = arguments.length, r3 = Array(e11 > 1 ? e11 - 1 : 0), n3 = 1; n3 < e11; n3++)
          r3[n3 - 1] = arguments[n3];
        let i3 = this.eventHandlers.get(t11);
        i3 && i3.notify(...r3);
      }
      hasListeners(t11) {
        return this.eventHandlers.has(t11);
      }
      mount(t11) {
        if (this.instance)
          return;
        this.isSVG = (0, tM.x)(t11) && !(0, eu.h)(t11), this.instance = t11;
        let { layoutId: r3, layout: n3, visualElement: i3 } = this.options;
        if (i3 && !i3.current && i3.mount(t11), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (n3 || r3) && (this.isLayoutDirty = true), e10) {
          let r4, n4 = 0, i4 = () => this.root.updateBlockedByResize = false;
          ty.Gt.read(() => {
            n4 = window.innerWidth;
          }), e10(t11, () => {
            let t12 = window.innerWidth;
            if (t12 !== n4) {
              let e11, o3;
              n4 = t12, this.root.updateBlockedByResize = true, r4 && r4(), e11 = es.k.now(), o3 = (t13) => {
                let { timestamp: r5 } = t13, n5 = r5 - e11;
                n5 >= 250 && ((0, ty.WG)(o3), i4());
              }, ty.Gt.setup(o3, true), r4 = () => (0, ty.WG)(o3), t8.hasAnimatedSinceResize && (t8.hasAnimatedSinceResize = false, this.nodes.forEach(e1));
            }
          });
        }
        r3 && this.root.registerSharedNode(r3, this), false !== this.options.animate && i3 && (r3 || n3) && this.addEventListener("didUpdate", (t12) => {
          let { delta: e11, hasLayoutChanged: r4, hasRelativeLayoutChanged: n4, layout: o3 } = t12;
          if (this.isTreeAnimationBlocked()) {
            this.target = void 0, this.relativeTarget = void 0;
            return;
          }
          let a2 = this.options.transition || i3.getDefaultTransition() || e7, { onLayoutAnimationStart: s2, onLayoutAnimationComplete: l2 } = i3.getProps(), u2 = !this.targetLayout || !eD(this.targetLayout, o3), c2 = !r4 && n4;
          if (this.options.layoutRoot || this.resumeFrom || c2 || r4 && (u2 || !this.currentAnimation)) {
            this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
            let t13 = { ...(0, ea.r)(a2, "layout"), onPlay: s2, onComplete: l2 };
            (i3.shouldReduceMotion || this.options.layoutRoot) && (t13.delay = 0, t13.type = false), this.startAnimation(t13), this.setAnimationOrigin(e11, c2, t13.path);
          } else
            r4 || e1(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
          this.targetLayout = o3;
        });
      }
      unmount() {
        this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
        let t11 = this.getStack();
        t11 && t11.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), (0, ty.WG)(this.updateProjection);
      }
      blockUpdate() {
        this.updateManuallyBlocked = true;
      }
      unblockUpdate() {
        this.updateManuallyBlocked = false;
      }
      isUpdateBlocked() {
        return this.updateManuallyBlocked || this.updateBlockedByResize;
      }
      isTreeAnimationBlocked() {
        return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || false;
      }
      startUpdate() {
        !this.isUpdateBlocked() && (this.isUpdating = true, this.nodes && this.nodes.forEach(e5), this.animationId++);
      }
      getTransformTemplate() {
        let { visualElement: t11 } = this.options;
        return t11 && t11.getProps().transformTemplate;
      }
      willUpdate() {
        let t11 = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0];
        if (this.root.hasTreeAnimated = true, this.root.isUpdateBlocked()) {
          this.options.onExitComplete && this.options.onExitComplete();
          return;
        }
        if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && function t12(e12) {
          if (e12.hasCheckedOptimisedAppear = true, e12.root === e12)
            return;
          let { visualElement: r4 } = e12.options;
          if (!r4)
            return;
          let n4 = (0, eo.P)(r4);
          if (window.MotionHasOptimisedAnimation(n4, "transform")) {
            let { layout: t13, layoutId: r5 } = e12.options;
            window.MotionCancelOptimisedAnimation(n4, "transform", ty.Gt, !(t13 || r5));
          }
          let { parent: i3 } = e12;
          i3 && !i3.hasCheckedOptimisedAppear && t12(i3);
        }(this), this.root.isUpdating || this.root.startUpdate(), this.isLayoutDirty)
          return;
        this.isLayoutDirty = true;
        for (let t12 = 0; t12 < this.path.length; t12++) {
          let e12 = this.path[t12];
          e12.shouldResetTransform = true, ("string" == typeof e12.latestValues.x || "string" == typeof e12.latestValues.y) && (e12.isLayoutDirty = true), e12.updateScroll("snapshot"), e12.options.layoutRoot && e12.willUpdate(false);
        }
        let { layoutId: e11, layout: r3 } = this.options;
        if (void 0 === e11 && !r3)
          return;
        let n3 = this.getTransformTemplate();
        this.prevTransformTemplateValue = n3 ? n3(this.latestValues, "") : void 0, this.updateSnapshot(), t11 && this.notifyListeners("willUpdate");
      }
      update() {
        if (this.updateScheduled = false, this.isUpdateBlocked()) {
          let t12 = this.updateBlockedByResize;
          this.unblockUpdate(), this.updateBlockedByResize = false, this.clearAllSnapshots(), t12 && this.nodes.forEach(eX), this.nodes.forEach(eZ);
          return;
        }
        if (this.animationId <= this.animationCommitId)
          return void this.nodes.forEach(eY);
        this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = false, this.nodes.forEach(eJ), this.nodes.forEach(e0), this.nodes.forEach(eK), this.nodes.forEach(e$)) : this.nodes.forEach(eY), this.clearAllSnapshots();
        let t11 = es.k.now();
        ty.uv.delta = (0, tX.q)(0, 1e3 / 60, t11 - ty.uv.timestamp), ty.uv.timestamp = t11, ty.uv.isProcessing = true, ty.PP.update.process(ty.uv), ty.PP.preRender.process(ty.uv), ty.PP.render.process(ty.uv), ty.uv.isProcessing = false;
      }
      didUpdate() {
        this.updateScheduled || (this.updateScheduled = true, t9.k.read(this.scheduleUpdate));
      }
      clearAllSnapshots() {
        this.nodes.forEach(eQ), this.sharedNodes.forEach(e3);
      }
      scheduleUpdateProjection() {
        this.projectionUpdateScheduled || (this.projectionUpdateScheduled = true, ty.Gt.preRender(this.updateProjection, false, true));
      }
      scheduleCheckAfterUnmount() {
        ty.Gt.postRender(() => {
          this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
        });
      }
      updateSnapshot() {
        !this.snapshot && this.instance && (this.snapshot = this.measure(), !this.snapshot || th(this.snapshot.measuredBox.x) || th(this.snapshot.measuredBox.y) || (this.snapshot = void 0));
      }
      updateLayout() {
        if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty))
          return;
        if (this.resumeFrom && !this.resumeFrom.instance)
          for (let t12 = 0; t12 < this.path.length; t12++)
            this.path[t12].updateScroll();
        let t11 = this.layout;
        this.layout = this.measure(false), this.layoutVersion++, this.layoutCorrected || (this.layoutCorrected = (0, ts.ge)()), this.isLayoutDirty = false, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
        let { visualElement: e11 } = this.options;
        e11 && e11.notify("LayoutMeasure", this.layout.layoutBox, t11 ? t11.layoutBox : void 0);
      }
      updateScroll() {
        let t11 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "measure", e11 = !!(this.options.layoutScroll && this.instance);
        if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === t11 && (e11 = false), e11 && this.instance) {
          let e12 = i2(this.instance);
          this.scroll = { animationId: this.root.animationId, phase: t11, isRoot: e12, offset: n2(this.instance), wasRoot: this.scroll ? this.scroll.isRoot : e12 };
        }
      }
      resetTransform() {
        if (!o2)
          return;
        let t11 = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout, e11 = this.projectionDelta && !eT(this.projectionDelta), r3 = this.getTransformTemplate(), n3 = r3 ? r3(this.latestValues, "") : void 0, i3 = n3 !== this.prevTransformTemplateValue;
        t11 && this.instance && (e11 || (0, ez.HD)(this.latestValues) || i3) && (o2(this.instance, n3), this.shouldResetTransform = false, this.scheduleRender());
      }
      measure() {
        var t11;
        let e11 = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0], r3 = this.measurePageBox(), n3 = this.removeElementScroll(r3);
        return e11 && (n3 = this.removeTransform(n3)), rr((t11 = n3).x), rr(t11.y), { animationId: this.root.animationId, measuredBox: r3, layoutBox: n3, latestValues: {}, source: this.id };
      }
      measurePageBox() {
        var _a;
        let { visualElement: t11 } = this.options;
        if (!t11)
          return (0, ts.ge)();
        let e11 = t11.measureViewportBox();
        if (!(((_a = this.scroll) == null ? void 0 : _a.wasRoot) || this.path.some(ri))) {
          let { scroll: t12 } = this.root;
          t12 && ((0, eC.Ql)(e11.x, t12.offset.x), (0, eC.Ql)(e11.y, t12.offset.y));
        }
        return e11;
      }
      removeElementScroll(t11) {
        var _a;
        let e11 = (0, ts.ge)();
        if (ew(e11, t11), (_a = this.scroll) == null ? void 0 : _a.wasRoot)
          return e11;
        for (let r3 = 0; r3 < this.path.length; r3++) {
          let n3 = this.path[r3], { scroll: i3, options: o3 } = n3;
          n3 !== this.root && i3 && o3.layoutScroll && (i3.wasRoot && ew(e11, t11), (0, eC.Ql)(e11.x, i3.offset.x), (0, eC.Ql)(e11.y, i3.offset.y));
        }
        return e11;
      }
      applyTransform(t11) {
        var _a, _b;
        let e11 = arguments.length > 1 && void 0 !== arguments[1] && arguments[1], r3 = arguments.length > 2 ? arguments[2] : void 0, n3 = r3 || (0, ts.ge)();
        ew(n3, t11);
        for (let t12 = 0; t12 < this.path.length; t12++) {
          let r4 = this.path[t12];
          !e11 && r4.options.layoutScroll && r4.scroll && r4 !== r4.root && ((0, eC.Ql)(n3.x, -r4.scroll.offset.x), (0, eC.Ql)(n3.y, -r4.scroll.offset.y)), (0, ez.HD)(r4.latestValues) && (0, eC.Ww)(n3, r4.latestValues, (_a = r4.layout) == null ? void 0 : _a.layoutBox);
        }
        return (0, ez.HD)(this.latestValues) && (0, eC.Ww)(n3, this.latestValues, (_b = this.layout) == null ? void 0 : _b.layoutBox), n3;
      }
      removeTransform(t11) {
        var _a;
        let e11 = (0, ts.ge)();
        ew(e11, t11);
        for (let t12 = 0; t12 < this.path.length; t12++) {
          let r3, n3 = this.path[t12];
          (0, ez.HD)(n3.latestValues) && (n3.instance && ((0, ez.vk)(n3.latestValues) && n3.updateSnapshot(), ew(r3 = (0, ts.ge)(), n3.measurePageBox())), eR(e11, n3.latestValues, (_a = n3.snapshot) == null ? void 0 : _a.layoutBox, r3));
        }
        return (0, ez.HD)(this.latestValues) && eR(e11, this.latestValues), e11;
      }
      setTargetDelta(t11) {
        this.targetDelta = t11, this.root.scheduleUpdateProjection(), this.isProjectionDirty = true;
      }
      setOptions(t11) {
        this.options = { ...this.options, ...t11, crossfade: void 0 === t11.crossfade || t11.crossfade };
      }
      clearMeasurements() {
        this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = false;
      }
      forceRelativeParentToResolveTarget() {
        this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== ty.uv.timestamp && this.relativeParent.resolveTargetDelta(true);
      }
      resolveTargetDelta() {
        var _a;
        let t11 = arguments.length > 0 && void 0 !== arguments[0] && arguments[0], e11 = this.getLead();
        this.isProjectionDirty || (this.isProjectionDirty = e11.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = e11.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = e11.isSharedProjectionDirty);
        let r3 = !!this.resumingFrom || this !== e11;
        if (!(t11 || r3 && this.isSharedProjectionDirty || this.isProjectionDirty || ((_a = this.parent) == null ? void 0 : _a.isProjectionDirty) || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize))
          return;
        let { layout: n3, layoutId: i3 } = this.options;
        if (!this.layout || !(n3 || i3))
          return;
        this.resolvedRelativeTargetAt = ty.uv.timestamp;
        let o3 = this.getClosestProjectingParent();
        if (o3 && this.linkedParentVersion !== o3.layoutVersion && !o3.options.layoutRoot && this.removeRelativeTarget(), this.targetDelta || this.relativeTarget || (false !== this.options.layoutAnchor && o3 && o3.layout ? this.createRelativeTarget(o3, this.layout.layoutBox, o3.layout.layoutBox) : this.removeRelativeTarget()), this.relativeTarget || this.targetDelta) {
          if (this.target || (this.target = (0, ts.ge)(), this.targetWithTransforms = (0, ts.ge)()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target) {
            var a2, s2, l2, u2;
            this.forceRelativeParentToResolveTarget(), a2 = this.target, s2 = this.relativeTarget, l2 = this.relativeParent.target, u2 = this.options.layoutAnchor || void 0, tg(a2.x, s2.x, l2.x, u2 == null ? void 0 : u2.x), tg(a2.y, s2.y, l2.y, u2 == null ? void 0 : u2.y);
          } else
            this.targetDelta ? (this.resumingFrom ? this.applyTransform(this.layout.layoutBox, false, this.target) : ew(this.target, this.layout.layoutBox), (0, eC.o4)(this.target, this.targetDelta)) : ew(this.target, this.layout.layoutBox);
          this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = false, false !== this.options.layoutAnchor && o3 && !!o3.resumingFrom == !!this.resumingFrom && !o3.options.layoutScroll && o3.target && 1 !== this.animationProgress ? this.createRelativeTarget(o3, this.target, o3.target) : this.relativeParent = this.relativeTarget = void 0);
        }
      }
      getClosestProjectingParent() {
        if (!(!this.parent || (0, ez.vk)(this.parent.latestValues) || (0, ez.vF)(this.parent.latestValues)))
          if (this.parent.isProjecting())
            return this.parent;
          else
            return this.parent.getClosestProjectingParent();
      }
      isProjecting() {
        return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
      }
      createRelativeTarget(t11, e11, r3) {
        this.relativeParent = t11, this.linkedParentVersion = t11.layoutVersion, this.forceRelativeParentToResolveTarget(), this.relativeTarget = (0, ts.ge)(), this.relativeTargetOrigin = (0, ts.ge)(), tv(this.relativeTargetOrigin, e11, r3, this.options.layoutAnchor || void 0), ew(this.relativeTarget, this.relativeTargetOrigin);
      }
      removeRelativeTarget() {
        this.relativeParent = this.relativeTarget = void 0;
      }
      calcProjection() {
        var _a;
        let t11 = this.getLead(), e11 = !!this.resumingFrom || this !== t11, r3 = true;
        if ((this.isProjectionDirty || ((_a = this.parent) == null ? void 0 : _a.isProjectionDirty)) && (r3 = false), e11 && (this.isSharedProjectionDirty || this.isTransformDirty) && (r3 = false), this.resolvedRelativeTargetAt === ty.uv.timestamp && (r3 = false), r3)
          return;
        let { layout: n3, layoutId: i3 } = this.options;
        if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(n3 || i3))
          return;
        ew(this.layoutCorrected, this.layout.layoutBox);
        let o3 = this.treeScale.x, a2 = this.treeScale.y;
        (0, eC.OU)(this.layoutCorrected, this.treeScale, this.path, e11), t11.layout && !t11.target && (1 !== this.treeScale.x || 1 !== this.treeScale.y) && (t11.target = t11.layout.layoutBox, t11.targetWithTransforms = (0, ts.ge)());
        let { target: s2 } = t11;
        if (!s2) {
          this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
          return;
        }
        this.projectionDelta && this.prevProjectionDelta ? (ek(this.prevProjectionDelta.x, this.projectionDelta.x), ek(this.prevProjectionDelta.y, this.projectionDelta.y)) : this.createProjectionDeltas(), tp(this.projectionDelta, this.layoutCorrected, s2, this.latestValues), this.treeScale.x === o3 && this.treeScale.y === a2 && eI(this.projectionDelta.x, this.prevProjectionDelta.x) && eI(this.projectionDelta.y, this.prevProjectionDelta.y) || (this.hasProjected = true, this.scheduleRender(), this.notifyListeners("projectionUpdate", s2));
      }
      hide() {
        this.isVisible = false;
      }
      show() {
        this.isVisible = true;
      }
      scheduleRender() {
        var _a;
        let t11 = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0];
        if ((_a = this.options.visualElement) == null ? void 0 : _a.scheduleRender(), t11) {
          let t12 = this.getStack();
          t12 && t12.scheduleRender();
        }
        this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
      }
      createProjectionDeltas() {
        this.prevProjectionDelta = (0, ts.xU)(), this.projectionDelta = (0, ts.xU)(), this.projectionDeltaWithTransform = (0, ts.xU)();
      }
      setAnimationOrigin(t11) {
        let e11, r3 = arguments.length > 1 && void 0 !== arguments[1] && arguments[1], n3 = arguments.length > 2 ? arguments[2] : void 0, i3 = this.snapshot, o3 = i3 ? i3.latestValues : {}, a2 = { ...this.latestValues }, s2 = (0, ts.xU)();
        this.relativeParent && this.relativeParent.options.layoutRoot || (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !r3;
        let l2 = (0, ts.ge)(), u2 = (i3 ? i3.source : void 0) !== (this.layout ? this.layout.source : void 0), c2 = this.getStack(), d2 = !c2 || c2.members.length <= 1, h2 = !!(u2 && !d2 && true === this.options.crossfade && !this.path.some(e9));
        this.animationProgress = 0;
        let f2 = n3 == null ? void 0 : n3.interpolateProjection(t11);
        this.mixTargetDelta = (r4) => {
          let n4 = r4 / 1e3, i4 = f2 == null ? void 0 : f2(n4);
          if (i4 ? (s2.x.translate = i4.x, s2.x.scale = (0, td.k)(t11.x.scale, 1, n4), s2.x.origin = t11.x.origin, s2.x.originPoint = t11.x.originPoint, s2.y.translate = i4.y, s2.y.scale = (0, td.k)(t11.y.scale, 1, n4), s2.y.origin = t11.y.origin, s2.y.originPoint = t11.y.originPoint) : (e6(s2.x, t11.x, n4), e6(s2.y, t11.y, n4)), this.setTargetDelta(s2), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout) {
            var c3, p2, g2, m2, v2, y2;
            tv(l2, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0), g2 = this.relativeTarget, m2 = this.relativeTargetOrigin, v2 = l2, y2 = n4, e8(g2.x, m2.x, v2.x, y2), e8(g2.y, m2.y, v2.y, y2), e11 && (c3 = this.relativeTarget, p2 = e11, eA(c3.x, p2.x) && eA(c3.y, p2.y)) && (this.isProjectionDirty = false), e11 || (e11 = (0, ts.ge)()), ew(e11, this.relativeTarget);
          }
          u2 && (this.animationValues = a2, function(t12, e12, r5, n5, i5, o4) {
            var _a, _b, _c, _d;
            i5 ? (t12.opacity = (0, td.k)(0, (_a = r5.opacity) != null ? _a : 1, ev(n5)), t12.opacityExit = (0, td.k)((_b = e12.opacity) != null ? _b : 1, 0, ey(n5))) : o4 && (t12.opacity = (0, td.k)((_c = e12.opacity) != null ? _c : 1, (_d = r5.opacity) != null ? _d : 1, n5));
            for (let i6 = 0; i6 < ef; i6++) {
              let o5 = eh.S[i6], a3 = em(e12, o5), s3 = em(r5, o5);
              (void 0 !== a3 || void 0 !== s3) && (a3 || (a3 = 0), s3 || (s3 = 0), 0 === a3 || 0 === s3 || eg(a3) === eg(s3) ? (t12[o5] = Math.max((0, td.k)(ep(a3), ep(s3), n5), 0), (tc.KN.test(s3) || tc.KN.test(a3)) && (t12[o5] += "%")) : t12[o5] = s3);
            }
            (e12.rotate || r5.rotate) && (t12.rotate = (0, td.k)(e12.rotate || 0, r5.rotate || 0, n5));
          }(a2, o3, this.latestValues, n4, h2, d2)), i4 && void 0 !== i4.rotate && (this.animationValues || (this.animationValues = a2), this.animationValues.pathRotation = i4.rotate), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = n4;
        }, this.mixTargetDelta(1e3 * !!this.options.layoutRoot);
      }
      startAnimation(t11) {
        var _a, _b, _c;
        this.notifyListeners("animationStart"), (_a = this.currentAnimation) == null ? void 0 : _a.stop(), (_c = (_b = this.resumingFrom) == null ? void 0 : _b.currentAnimation) == null ? void 0 : _c.stop(), this.pendingAnimation && ((0, ty.WG)(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = ty.Gt.update(() => {
          t8.hasAnimatedSinceResize = true, this.motionValue || (this.motionValue = (0, ec.OQ)(0)), this.motionValue.jump(0, false), this.currentAnimation = (0, ei.z)(this.motionValue, [0, 1e3], { ...t11, velocity: 0, isSync: true, onUpdate: (e11) => {
            this.mixTargetDelta(e11), t11.onUpdate && t11.onUpdate(e11);
          }, onComplete: () => {
            t11.onComplete && t11.onComplete(), this.completeAnimation();
          } }), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0;
        });
      }
      completeAnimation() {
        this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
        let t11 = this.getStack();
        t11 && t11.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete");
      }
      finishAnimation() {
        this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(1e3), this.currentAnimation.stop()), this.completeAnimation();
      }
      applyTransformsToTarget() {
        let t11 = this.getLead(), { targetWithTransforms: e11, target: r3, layout: n3, latestValues: i3 } = t11;
        if (e11 && r3 && n3) {
          if (this !== t11 && this.layout && n3 && rn(this.options.animationType, this.layout.layoutBox, n3.layoutBox)) {
            r3 = this.target || (0, ts.ge)();
            let e12 = th(this.layout.layoutBox.x);
            r3.x.min = t11.target.x.min, r3.x.max = r3.x.min + e12;
            let n4 = th(this.layout.layoutBox.y);
            r3.y.min = t11.target.y.min, r3.y.max = r3.y.min + n4;
          }
          ew(e11, r3), (0, eC.Ww)(e11, i3), tp(this.projectionDeltaWithTransform, this.layoutCorrected, e11, i3);
        }
      }
      registerSharedNode(t11, e11) {
        this.sharedNodes.has(t11) || this.sharedNodes.set(t11, new eF()), this.sharedNodes.get(t11).add(e11);
        let r3 = e11.options.initialPromotionConfig;
        e11.promote({ transition: r3 ? r3.transition : void 0, preserveFollowOpacity: r3 && r3.shouldPreserveFollowOpacity ? r3.shouldPreserveFollowOpacity(e11) : void 0 });
      }
      isLead() {
        let t11 = this.getStack();
        return !t11 || t11.lead === this;
      }
      getLead() {
        var _a;
        let { layoutId: t11 } = this.options;
        return t11 && ((_a = this.getStack()) == null ? void 0 : _a.lead) || this;
      }
      getPrevLead() {
        var _a;
        let { layoutId: t11 } = this.options;
        return t11 ? (_a = this.getStack()) == null ? void 0 : _a.prevLead : void 0;
      }
      getStack() {
        let { layoutId: t11 } = this.options;
        if (t11)
          return this.root.sharedNodes.get(t11);
      }
      promote() {
        let { needsReset: t11, transition: e11, preserveFollowOpacity: r3 } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, n3 = this.getStack();
        n3 && n3.promote(this, r3), t11 && (this.projectionDelta = void 0, this.needsReset = true), e11 && this.setOptions({ transition: e11 });
      }
      relegate() {
        let t11 = this.getStack();
        return !!t11 && t11.relegate(this);
      }
      resetSkewAndRotation() {
        let { visualElement: t11 } = this.options;
        if (!t11)
          return;
        let e11 = false, { latestValues: r3 } = t11;
        if ((r3.z || r3.rotate || r3.rotateX || r3.rotateY || r3.rotateZ || r3.skewX || r3.skewY) && (e11 = true), !e11)
          return;
        let n3 = {};
        r3.z && eU("z", t11, n3, this.animationValues);
        for (let e12 = 0; e12 < eH.length; e12++)
          eU(`rotate${eH[e12]}`, t11, n3, this.animationValues), eU(`skew${eH[e12]}`, t11, n3, this.animationValues);
        for (let e12 in t11.render(), n3)
          t11.setStaticValue(e12, n3[e12]), this.animationValues && (this.animationValues[e12] = n3[e12]);
        t11.scheduleRender();
      }
      applyProjectionStyles(t11, e11) {
        var _a, _b;
        if (!this.instance || this.isSVG)
          return;
        if (!this.isVisible) {
          t11.visibility = "hidden";
          return;
        }
        let r3 = this.getTransformTemplate();
        if (this.needsReset) {
          this.needsReset = false, t11.visibility = "", t11.opacity = "", t11.pointerEvents = R(e11 == null ? void 0 : e11.pointerEvents) || "", t11.transform = r3 ? r3(this.latestValues, "") : "none";
          return;
        }
        let n3 = this.getLead();
        if (!this.projectionDelta || !this.layout || !n3.target) {
          this.options.layoutId && (t11.opacity = void 0 !== this.latestValues.opacity ? this.latestValues.opacity : 1, t11.pointerEvents = R(e11 == null ? void 0 : e11.pointerEvents) || ""), this.hasProjected && !(0, ez.HD)(this.latestValues) && (t11.transform = r3 ? r3({}, "") : "none", this.hasProjected = false);
          return;
        }
        t11.visibility = "";
        let i3 = n3.animationValues || n3.latestValues;
        this.applyTransformsToTarget();
        let o3 = function(t12, e12, r4) {
          let n4 = "", i4 = t12.x.translate / e12.x, o4 = t12.y.translate / e12.y, a3 = (r4 == null ? void 0 : r4.z) || 0;
          if ((i4 || o4 || a3) && (n4 = `translate3d(${i4}px, ${o4}px, ${a3}px) `), (1 !== e12.x || 1 !== e12.y) && (n4 += `scale(${1 / e12.x}, ${1 / e12.y}) `), r4) {
            let { transformPerspective: t13, rotate: e13, pathRotation: i5, rotateX: o5, rotateY: a4, skewX: s4, skewY: l3 } = r4;
            t13 && (n4 = `perspective(${t13}px) ${n4}`), e13 && (n4 += `rotate(${e13}deg) `), i5 && (n4 += `rotate(${i5}deg) `), o5 && (n4 += `rotateX(${o5}deg) `), a4 && (n4 += `rotateY(${a4}deg) `), s4 && (n4 += `skewX(${s4}deg) `), l3 && (n4 += `skewY(${l3}deg) `);
          }
          let s3 = t12.x.scale * e12.x, l2 = t12.y.scale * e12.y;
          return (1 !== s3 || 1 !== l2) && (n4 += `scale(${s3}, ${l2})`), n4 || "none";
        }(this.projectionDeltaWithTransform, this.treeScale, i3);
        r3 && (o3 = r3(i3, o3)), t11.transform = o3;
        let { x: a2, y: s2 } = this.projectionDelta;
        for (let e12 in t11.transformOrigin = `${100 * a2.origin}% ${100 * s2.origin}% 0`, n3.animationValues ? t11.opacity = n3 === this ? (_b = (_a = i3.opacity) != null ? _a : this.latestValues.opacity) != null ? _b : 1 : this.preserveOpacity ? this.latestValues.opacity : i3.opacityExit : t11.opacity = n3 === this ? void 0 !== i3.opacity ? i3.opacity : "" : void 0 !== i3.opacityExit ? i3.opacityExit : 0, el.H) {
          if (void 0 === i3[e12])
            continue;
          let { correct: r4, applyTo: a3, isCSSVariable: s3 } = el.H[e12], l2 = "none" === o3 ? i3[e12] : r4(i3[e12], n3);
          if (a3) {
            let e13 = a3.length;
            for (let r5 = 0; r5 < e13; r5++)
              t11[a3[r5]] = l2;
          } else
            s3 ? this.options.visualElement.renderState.vars[e12] = l2 : t11[e12] = l2;
        }
        this.options.layoutId && (t11.pointerEvents = n3 === this ? R(e11 == null ? void 0 : e11.pointerEvents) || "" : "none");
      }
      clearSnapshot() {
        this.resumeFrom = this.snapshot = void 0;
      }
      resetTree() {
        this.root.nodes.forEach((t11) => {
          var _a;
          return (_a = t11.currentAnimation) == null ? void 0 : _a.stop();
        }), this.root.nodes.forEach(eZ), this.root.sharedNodes.clear();
      }
    };
  }
  function eK(t10) {
    t10.updateLayout();
  }
  function e$(t10) {
    var _a;
    let e10 = ((_a = t10.resumeFrom) == null ? void 0 : _a.snapshot) || t10.snapshot;
    if (t10.isLead() && t10.layout && e10 && t10.hasListeners("didUpdate")) {
      let { layoutBox: r2, measuredBox: n2 } = t10.layout, { animationType: i2 } = t10.options, o2 = e10.source !== t10.layout.source;
      if ("size" === i2)
        tu((t11) => {
          let n3 = o2 ? e10.measuredBox[t11] : e10.layoutBox[t11], i3 = th(n3);
          n3.min = r2[t11].min, n3.max = n3.min + i3;
        });
      else if ("x" === i2 || "y" === i2) {
        let t11 = "x" === i2 ? "y" : "x";
        ex(o2 ? e10.measuredBox[t11] : e10.layoutBox[t11], r2[t11]);
      } else
        rn(i2, e10.layoutBox, r2) && tu((n3) => {
          let i3 = o2 ? e10.measuredBox[n3] : e10.layoutBox[n3], a3 = th(r2[n3]);
          i3.max = i3.min + a3, t10.relativeTarget && !t10.currentAnimation && (t10.isProjectionDirty = true, t10.relativeTarget[n3].max = t10.relativeTarget[n3].min + a3);
        });
      let a2 = (0, ts.xU)();
      tp(a2, r2, e10.layoutBox);
      let s2 = (0, ts.xU)();
      o2 ? tp(s2, t10.applyTransform(n2, true), e10.measuredBox) : tp(s2, r2, e10.layoutBox);
      let l2 = !eT(a2), u2 = false;
      if (!t10.resumeFrom) {
        let n3 = t10.getClosestProjectingParent();
        if (n3 && !n3.resumeFrom) {
          let { snapshot: i3, layout: o3 } = n3;
          if (i3 && o3) {
            let a3 = t10.options.layoutAnchor || void 0, s3 = (0, ts.ge)();
            tv(s3, e10.layoutBox, i3.layoutBox, a3);
            let l3 = (0, ts.ge)();
            tv(l3, r2, o3.layoutBox, a3), eD(s3, l3) || (u2 = true), n3.options.layoutRoot && (t10.relativeTarget = l3, t10.relativeTargetOrigin = s3, t10.relativeParent = n3);
          }
        }
      }
      t10.notifyListeners("didUpdate", { layout: r2, snapshot: e10, delta: s2, layoutDelta: a2, hasLayoutChanged: l2, hasRelativeLayoutChanged: u2 });
    } else if (t10.isLead()) {
      let { onExitComplete: e11 } = t10.options;
      e11 && e11();
    }
    t10.options.transition = void 0;
  }
  function eG(t10) {
    t10.parent && (t10.isProjecting() || (t10.isProjectionDirty = t10.parent.isProjectionDirty), t10.isSharedProjectionDirty || (t10.isSharedProjectionDirty = !!(t10.isProjectionDirty || t10.parent.isProjectionDirty || t10.parent.isSharedProjectionDirty)), t10.isTransformDirty || (t10.isTransformDirty = t10.parent.isTransformDirty));
  }
  function eq(t10) {
    t10.isProjectionDirty = t10.isSharedProjectionDirty = t10.isTransformDirty = false;
  }
  function eQ(t10) {
    t10.clearSnapshot();
  }
  function eZ(t10) {
    t10.clearMeasurements();
  }
  function eX(t10) {
    t10.isLayoutDirty = true, t10.updateLayout();
  }
  function eY(t10) {
    t10.isLayoutDirty = false;
  }
  function eJ(t10) {
    t10.isAnimationBlocked && t10.layout && !t10.isLayoutDirty && (t10.snapshot = t10.layout, t10.isLayoutDirty = true);
  }
  function e0(t10) {
    let { visualElement: e10 } = t10.options;
    e10 && e10.getProps().onBeforeLayoutMeasure && e10.notify("BeforeLayoutMeasure"), t10.resetTransform();
  }
  function e1(t10) {
    t10.finishAnimation(), t10.targetDelta = t10.relativeTarget = t10.target = void 0, t10.isProjectionDirty = true;
  }
  function e2(t10) {
    t10.resolveTargetDelta();
  }
  function e4(t10) {
    t10.calcProjection();
  }
  function e5(t10) {
    t10.resetSkewAndRotation();
  }
  function e3(t10) {
    t10.removeLeadSnapshot();
  }
  function e6(t10, e10, r2) {
    t10.translate = (0, td.k)(e10.translate, 0, r2), t10.scale = (0, td.k)(e10.scale, 1, r2), t10.origin = e10.origin, t10.originPoint = e10.originPoint;
  }
  function e8(t10, e10, r2, n2) {
    t10.min = (0, td.k)(e10.min, r2.min, n2), t10.max = (0, td.k)(e10.max, r2.max, n2);
  }
  function e9(t10) {
    return t10.animationValues && void 0 !== t10.animationValues.opacityExit;
  }
  let e7 = { duration: 0.45, ease: [0.4, 0, 0.1, 1] }, rt = (t10) => "u" > typeof navigator && navigator.userAgent && navigator.userAgent.toLowerCase().includes(t10), re = rt("applewebkit/") && !rt("chrome/") ? Math.round : ta.l;
  function rr(t10) {
    t10.min = re(t10.min), t10.max = re(t10.max);
  }
  function rn(t10, e10, r2) {
    return "position" === t10 || "preserve-aspect" === t10 && !(0.2 >= Math.abs(eO(e10) - eO(r2)));
  }
  function ri(t10) {
    var _a;
    return t10 !== t10.root && ((_a = t10.scroll) == null ? void 0 : _a.wasRoot);
  }
  let ro = eW({ attachResizeListener: (t10, e10) => tE(t10, "resize", e10), measureScroll: () => {
    var _a, _b;
    return { x: document.documentElement.scrollLeft || ((_a = document.body) == null ? void 0 : _a.scrollLeft) || 0, y: document.documentElement.scrollTop || ((_b = document.body) == null ? void 0 : _b.scrollTop) || 0 };
  }, checkIsScrollRoot: () => true }), ra = { current: void 0 }, rs = eW({ measureScroll: (t10) => ({ x: t10.scrollLeft, y: t10.scrollTop }), defaultParent: () => {
    if (!ra.current) {
      let t10 = new ro({});
      t10.mount(window), t10.setOptions({ layoutScroll: true }), ra.current = t10;
    }
    return ra.current;
  }, resetTransform: (t10, e10) => {
    t10.style.transform = void 0 !== e10 ? e10 : "none";
  }, checkIsScrollRoot: (t10) => "fixed" === window.getComputedStyle(t10).position });
  function rl(t10, e10) {
    let r2 = (0, tP.K)(t10), n2 = new AbortController();
    return [r2, { passive: true, ...e10, signal: n2.signal }, () => n2.abort()];
  }
  function ru(t10, e10, r2) {
    let { props: n2 } = t10;
    t10.animationState && n2.whileHover && t10.animationState.setActive("whileHover", "Start" === r2);
    let i2 = n2["onHover" + r2];
    i2 && ty.Gt.postRender(() => i2(e10, tB(e10)));
  }
  var rc = r("rU");
  let rd = (t10, e10) => !!e10 && (t10 === e10 || rd(t10, e10.parentElement)), rh = /* @__PURE__ */ new WeakSet();
  function rf(t10) {
    return (e10) => {
      "Enter" === e10.key && t10(e10);
    };
  }
  function rp(t10, e10) {
    t10.dispatchEvent(new PointerEvent("pointer" + e10, { isPrimary: true, bubbles: true }));
  }
  function rg(t10) {
    return tF(t10) && !(tl.x || tl.y);
  }
  let rm = /* @__PURE__ */ new WeakSet();
  function rv(t10, e10, r2) {
    let { props: n2 } = t10;
    if (t10.current instanceof HTMLButtonElement && t10.current.disabled)
      return;
    t10.animationState && n2.whileTap && t10.animationState.setActive("whileTap", "Start" === r2);
    let i2 = n2["onTap" + ("End" === r2 ? "" : r2)];
    i2 && ty.Gt.postRender(() => i2(e10, tB(e10)));
  }
  let ry = /* @__PURE__ */ new WeakMap(), rb = /* @__PURE__ */ new WeakMap(), rx = (t10) => {
    let e10 = ry.get(t10.target);
    e10 && e10(t10);
  }, rw = (t10) => {
    t10.forEach(rx);
  }, rk = { some: 0, all: 1 }, rC = function(t10, e10) {
    if ("u" < typeof Proxy)
      return K;
    let r2 = /* @__PURE__ */ new Map(), n2 = (r3, n3) => K(r3, n3, t10, e10);
    return new Proxy((t11, e11) => n2(t11, e11), { get: (i2, o2) => "create" === o2 ? n2 : (r2.has(o2) || r2.set(o2, K(o2, void 0, t10, e10)), r2.get(o2)) });
  }({ animation: { Feature: class extends $ {
    constructor(t10) {
      super(t10), t10.animationState || (t10.animationState = function(t11) {
        let e10 = (e11) => Promise.all(e11.map((e12) => {
          let { animation: r3, options: n3 } = e12;
          return function(t12, e13) {
            let r4, n4 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            if (t12.notify("AnimationStart", e13), Array.isArray(e13))
              r4 = Promise.all(e13.map((e14) => Z(t12, e14, n4)));
            else if ("string" == typeof e13)
              r4 = Z(t12, e13, n4);
            else {
              let i3 = "function" == typeof e13 ? (0, G.K)(t12, e13, n4.custom) : e13;
              r4 = Promise.all((0, q.$)(t12, i3, n4));
            }
            return r4.then(() => {
              t12.notify("AnimationComplete", e13);
            });
          }(t11, r3, n3);
        })), r2 = ti(), n2 = true, i2 = false, o2 = (e11) => (r3, n3) => {
          var _a;
          let i3 = (0, G.K)(t11, n3, "exit" === e11 ? (_a = t11.presenceContext) == null ? void 0 : _a.custom : void 0);
          if (i3) {
            let { transition: t12, transitionEnd: e12, ...n4 } = i3;
            r3 = { ...r3, ...n4, ...e12 };
          }
          return r3;
        };
        function a2(a3) {
          let { props: s2 } = t11, l2 = function t12(e11) {
            if (!e11)
              return;
            if (!e11.isControllingVariants) {
              let r4 = e11.parent && t12(e11.parent) || {};
              return void 0 !== e11.props.initial && (r4.initial = e11.props.initial), r4;
            }
            let r3 = {};
            for (let t13 = 0; t13 < Y; t13++) {
              let n3 = X._[t13], i3 = e11.props[n3];
              ((0, m.w)(i3) || false === i3) && (r3[n3] = i3);
            }
            return r3;
          }(t11.parent) || {}, u2 = [], c2 = /* @__PURE__ */ new Set(), d2 = {}, h2 = 1 / 0;
          for (let e11 = 0; e11 < tr; e11++) {
            var f2, p2;
            let g3 = te[e11], v2 = r2[g3], y2 = void 0 !== s2[g3] ? s2[g3] : l2[g3], b2 = (0, m.w)(y2), x2 = g3 === a3 ? v2.isActive : null;
            false === x2 && (h2 = e11);
            let w2 = y2 === l2[g3] && y2 !== s2[g3] && b2;
            if (w2 && (n2 || i2) && t11.manuallyAnimateOnMount && (w2 = false), v2.protectedKeys = { ...d2 }, !v2.isActive && null === x2 || !y2 && !v2.prevProp || (0, L.N)(y2) || "boolean" == typeof y2)
              continue;
            if ("exit" === g3 && v2.isActive && true !== x2) {
              v2.prevResolvedValues && (d2 = { ...d2, ...v2.prevResolvedValues });
              continue;
            }
            let k2 = (f2 = v2.prevProp, "string" == typeof (p2 = y2) ? p2 !== f2 : !!Array.isArray(p2) && !tt(p2, f2)), C2 = k2 || g3 === a3 && v2.isActive && !w2 && b2 || e11 > h2 && b2, S2 = false, E2 = Array.isArray(y2) ? y2 : [y2], M2 = E2.reduce(o2(g3), {});
            false === x2 && (M2 = {});
            let { prevResolvedValues: P2 = {} } = v2, R2 = { ...P2, ...M2 }, T2 = (e12) => {
              C2 = true, c2.has(e12) && (S2 = true, c2.delete(e12)), v2.needsAnimating[e12] = true;
              let r3 = t11.getValue(e12);
              r3 && (r3.liveStyle = false);
            };
            for (let t12 in R2) {
              let e12 = M2[t12], r3 = P2[t12];
              if (!d2.hasOwnProperty(t12))
                ((0, J.p)(e12) && (0, J.p)(r3) ? !tt(e12, r3) || k2 : e12 !== r3) ? null != e12 ? T2(t12) : c2.add(t12) : void 0 !== e12 && c2.has(t12) ? T2(t12) : v2.protectedKeys[t12] = true;
            }
            v2.prevProp = y2, v2.prevResolvedValues = M2, v2.isActive && (d2 = { ...d2, ...M2 }), (n2 || i2) && t11.blockInitialAnimation && (C2 = false);
            let A2 = w2 && k2, j2 = !A2 || S2;
            C2 && j2 && u2.push(...E2.map((e12) => {
              let r3 = { type: g3 };
              if ("string" == typeof e12 && (n2 || i2) && !A2 && t11.manuallyAnimateOnMount && t11.parent) {
                let { parent: n3 } = t11, i3 = (0, G.K)(n3, e12);
                if (n3.enteringChildren && i3) {
                  let { delayChildren: e13 } = i3.transition || {};
                  r3.delay = Q(n3.enteringChildren, t11, e13);
                }
              }
              return { animation: e12, options: r3 };
            }));
          }
          if (c2.size) {
            let e11 = {};
            if ("boolean" != typeof s2.initial) {
              let r3 = (0, G.K)(t11, Array.isArray(s2.initial) ? s2.initial[0] : s2.initial);
              r3 && r3.transition && (e11.transition = r3.transition);
            }
            c2.forEach((r3) => {
              let n3 = t11.getBaseTarget(r3), i3 = t11.getValue(r3);
              i3 && (i3.liveStyle = true), e11[r3] = n3 != null ? n3 : null;
            }), u2.push({ animation: e11 });
          }
          let g2 = !!u2.length;
          return n2 && (false === s2.initial || s2.initial === s2.animate) && !t11.manuallyAnimateOnMount && (g2 = false), n2 = false, i2 = false, g2 ? e10(u2) : Promise.resolve();
        }
        return { animateChanges: a2, setActive: function(e11, n3) {
          var _a;
          if (r2[e11].isActive === n3)
            return Promise.resolve();
          (_a = t11.variantChildren) == null ? void 0 : _a.forEach((t12) => {
            var _a2;
            return (_a2 = t12.animationState) == null ? void 0 : _a2.setActive(e11, n3);
          }), r2[e11].isActive = n3;
          let i3 = a2(e11);
          for (let t12 in r2)
            r2[t12].protectedKeys = {};
          return i3;
        }, setAnimateFunction: function(r3) {
          e10 = r3(t11);
        }, getState: () => r2, reset: () => {
          r2 = ti(), i2 = true;
        } };
      }(t10));
    }
    updateAnimationControlsSubscription() {
      let { animate: t10 } = this.node.getProps();
      (0, L.N)(t10) && (this.unmountControls = t10.subscribe(this.node));
    }
    mount() {
      this.updateAnimationControlsSubscription();
    }
    update() {
      let { animate: t10 } = this.node.getProps(), { animate: e10 } = this.node.prevProps || {};
      t10 !== e10 && this.updateAnimationControlsSubscription();
    }
    unmount() {
      var _a;
      this.node.animationState.reset(), (_a = this.unmountControls) == null ? void 0 : _a.call(this);
    }
  } }, exit: { Feature: class extends $ {
    constructor() {
      super(...arguments), this.id = to++, this.isExitComplete = false;
    }
    update() {
      var _a;
      if (!this.node.presenceContext)
        return;
      let { isPresent: t10, onExitComplete: e10 } = this.node.presenceContext, { isPresent: r2 } = this.node.prevPresenceContext || {};
      if (!this.node.animationState || t10 === r2)
        return;
      if (t10 && false === r2) {
        if (this.isExitComplete) {
          let { initial: t11, custom: e11 } = this.node.getProps();
          if ("string" == typeof t11 || "object" == typeof t11 && null !== t11 && !Array.isArray(t11)) {
            let r3 = (0, G.K)(this.node, t11, e11);
            if (r3) {
              let { transition: t12, transitionEnd: e12, ...n3 } = r3;
              for (let t13 in n3)
                (_a = this.node.getValue(t13)) == null ? void 0 : _a.jump(n3[t13]);
            }
          }
          this.node.animationState.reset(), this.node.animationState.animateChanges();
        } else
          this.node.animationState.setActive("exit", false);
        this.isExitComplete = false;
        return;
      }
      let n2 = this.node.animationState.setActive("exit", !t10);
      e10 && !t10 && n2.then(() => {
        this.isExitComplete = true, e10(this.id);
      });
    }
    mount() {
      let { register: t10, onExitComplete: e10 } = this.node.presenceContext || {};
      e10 && e10(this.id), t10 && (this.unmount = t10(this.id));
    }
    unmount() {
    }
  } }, inView: { Feature: class extends $ {
    constructor() {
      super(...arguments), this.hasEnteredView = false, this.isInView = false;
    }
    startObserver() {
      var _a;
      var t10;
      let e10;
      (_a = this.stopObserver) == null ? void 0 : _a.call(this);
      let { viewport: r2 = {} } = this.node.getProps(), { root: n2, margin: i2, amount: o2 = "some", once: a2 } = r2, s2 = { root: n2 ? n2.current : void 0, rootMargin: i2, threshold: "number" == typeof o2 ? o2 : rk[o2] }, l2 = (t11) => {
        let { isIntersecting: e11 } = t11;
        if (this.isInView === e11 || (this.isInView = e11, a2 && !e11 && this.hasEnteredView))
          return;
        e11 && (this.hasEnteredView = true), this.node.animationState && this.node.animationState.setActive("whileInView", e11);
        let { onViewportEnter: r3, onViewportLeave: n3 } = this.node.getProps(), i3 = e11 ? r3 : n3;
        i3 && i3(t11);
      };
      this.stopObserver = (t10 = this.node.current, e10 = function(t11) {
        let { root: e11, ...r3 } = t11, n3 = e11 || document;
        rb.has(n3) || rb.set(n3, {});
        let i3 = rb.get(n3), o3 = JSON.stringify(r3);
        return i3[o3] || (i3[o3] = new IntersectionObserver(rw, { root: e11, ...r3 })), i3[o3];
      }(s2), ry.set(t10, l2), e10.observe(t10), () => {
        ry.delete(t10), e10.unobserve(t10);
      });
    }
    mount() {
      this.startObserver();
    }
    update() {
      if ("u" < typeof IntersectionObserver)
        return;
      let { props: t10, prevProps: e10 } = this.node;
      ["amount", "margin", "root"].some(function(t11) {
        let { viewport: e11 = {} } = t11, { viewport: r2 = {} } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (t12) => e11[t12] !== r2[t12];
      }(t10, e10)) && this.startObserver();
    }
    unmount() {
      var _a;
      (_a = this.stopObserver) == null ? void 0 : _a.call(this), this.hasEnteredView = false, this.isInView = false;
    }
  } }, tap: { Feature: class extends $ {
    mount() {
      let { current: t10 } = this.node;
      if (!t10)
        return;
      let { globalTapTarget: e10, propagate: r2 } = this.node.props;
      this.unmount = function(t11, e11) {
        let r3 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, [n2, i2, o2] = rl(t11, r3), a2 = (t12) => {
          let n3 = t12.currentTarget;
          if (!rg(t12) || rm.has(t12))
            return;
          rh.add(n3), r3.stopPropagation && rm.add(t12);
          let o3 = e11(n3, t12), a3 = { ...i2, capture: true }, s2 = (t13, e12) => {
            window.removeEventListener("pointerup", l2, a3), window.removeEventListener("pointercancel", u2, a3), rh.has(n3) && rh.delete(n3), rg(t13) && "function" == typeof o3 && o3(t13, { success: e12 });
          }, l2 = (t13) => {
            s2(t13, n3 === window || n3 === document || r3.useGlobalTarget || rd(n3, t13.target));
          }, u2 = (t13) => {
            s2(t13, false);
          };
          window.addEventListener("pointerup", l2, a3), window.addEventListener("pointercancel", u2, a3);
        };
        return n2.forEach((t12) => {
          ((r3.useGlobalTarget ? window : t12).addEventListener("pointerdown", a2, i2), (0, rc.s)(t12)) && (t12.addEventListener("focus", (t13) => ((t14, e12) => {
            let r4 = t14.currentTarget;
            if (!r4)
              return;
            let n3 = rf(() => {
              if (rh.has(r4))
                return;
              rp(r4, "down");
              let t15 = rf(() => {
                rp(r4, "up");
              });
              r4.addEventListener("keyup", t15, e12), r4.addEventListener("blur", () => rp(r4, "cancel"), e12);
            });
            r4.addEventListener("keydown", n3, e12), r4.addEventListener("blur", () => r4.removeEventListener("keydown", n3), e12);
          })(t13, i2)), tC.has(t12.tagName) || true === t12.isContentEditable || t12.hasAttribute("tabindex") || (t12.tabIndex = 0));
        }), o2;
      }(t10, (t11, e11) => (rv(this.node, e11, "Start"), (t12, e12) => {
        let { success: r3 } = e12;
        return rv(this.node, t12, r3 ? "End" : "Cancel");
      }), { useGlobalTarget: e10, stopPropagation: (r2 == null ? void 0 : r2.tap) === false });
    }
    unmount() {
    }
  } }, focus: { Feature: class extends $ {
    constructor() {
      super(...arguments), this.isActive = false;
    }
    onFocus() {
      let t10 = false;
      try {
        t10 = this.node.current.matches(":focus-visible");
      } catch (e10) {
        t10 = true;
      }
      t10 && this.node.animationState && (this.node.animationState.setActive("whileFocus", true), this.isActive = true);
    }
    onBlur() {
      this.isActive && this.node.animationState && (this.node.animationState.setActive("whileFocus", false), this.isActive = false);
    }
    mount() {
      this.unmount = (0, tH.F)(tE(this.node.current, "focus", () => this.onFocus()), tE(this.node.current, "blur", () => this.onBlur()));
    }
    unmount() {
    }
  } }, hover: { Feature: class extends $ {
    mount() {
      let { current: t10 } = this.node;
      t10 && (this.unmount = function(t11, e10) {
        let r2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, [n2, i2, o2] = rl(t11, r2);
        return n2.forEach((t12) => {
          let r3, n3 = false, o3 = false, a2 = (e11) => {
            r3 && (r3(e11), r3 = void 0), t12.removeEventListener("pointerleave", l2);
          }, s2 = (t13) => {
            n3 = false, window.removeEventListener("pointerup", s2), window.removeEventListener("pointercancel", s2), o3 && (o3 = false, a2(t13));
          }, l2 = (t13) => {
            if ("touch" !== t13.pointerType) {
              if (n3) {
                o3 = true;
                return;
              }
              a2(t13);
            }
          };
          t12.addEventListener("pointerenter", (n4) => {
            if ("touch" === n4.pointerType || tl.x || tl.y)
              return;
            o3 = false;
            let a3 = e10(t12, n4);
            "function" == typeof a3 && (r3 = a3, t12.addEventListener("pointerleave", l2, i2));
          }, i2), t12.addEventListener("pointerdown", () => {
            n3 = true, window.addEventListener("pointerup", s2, i2), window.addEventListener("pointercancel", s2, i2);
          }, i2);
        }), o2;
      }(t10, (t11, e10) => (ru(this.node, e10, "Start"), (t12) => ru(this.node, t12, "End"))));
    }
    unmount() {
    }
  } }, pan: { Feature: class extends $ {
    constructor() {
      super(...arguments), this.removePointerDownListener = ta.l;
    }
    onPointerDown(t10) {
      this.session = new tK(t10, this.createPanHandlers(), { transformPagePoint: this.node.getTransformPagePoint(), contextWindow: tz(this.node) });
    }
    createPanHandlers() {
      let { onPanSessionStart: t10, onPanStart: e10, onPan: r2, onPanEnd: n2 } = this.node.getProps();
      return { onSessionStart: t6(t10), onStart: t6(e10), onMove: t6(r2), onEnd: (t11, e11) => {
        delete this.session, n2 && ty.Gt.postRender(() => n2(t11, e11));
      } };
    }
    mount() {
      this.removePointerDownListener = tV(this.node.current, "pointerdown", (t10) => this.onPointerDown(t10));
    }
    update() {
      this.session && this.session.updateHandlers(this.createPanHandlers());
    }
    unmount() {
      this.removePointerDownListener(), this.session && this.session.end();
    }
  } }, drag: { Feature: class extends $ {
    constructor(t10) {
      super(t10), this.removeGroupControls = ta.l, this.removeListeners = ta.l, this.controls = new t4(t10);
    }
    mount() {
      let { dragControls: t10 } = this.node.getProps();
      t10 && (this.removeGroupControls = t10.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || ta.l;
    }
    update() {
      let { dragControls: t10 } = this.node.getProps(), { dragControls: e10 } = this.node.prevProps || {};
      t10 !== e10 && (this.removeGroupControls(), t10 && (this.removeGroupControls = t10.subscribe(this.controls)));
    }
    unmount() {
      this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession();
    }
  }, ProjectionNode: rs, MeasureLayout: er }, layout: { ProjectionNode: rs, MeasureLayout: er } }, (t10, e10) => {
    var _a;
    return ((_a = e10.isSVG) != null ? _a : u(t10)) ? new o.l(e10) : new a.M(e10, { allowProjection: t10 !== s.Fragment });
  });
}, RV(t, e, r) {
  var n = r("D"), i = (t2, e2, r2, n2, i2, o2, a2, s2) => {
    let l2 = document.documentElement, u2 = ["light", "dark"];
    function c2(e3) {
      var r3;
      (Array.isArray(t2) ? t2 : [t2]).forEach((t3) => {
        let r4 = "class" === t3, n3 = r4 && o2 ? i2.map((t4) => o2[t4] || t4) : i2;
        r4 ? (l2.classList.remove(...n3), l2.classList.add(o2 && o2[e3] ? o2[e3] : e3)) : l2.setAttribute(t3, e3);
      }), r3 = e3, s2 && u2.includes(r3) && (l2.style.colorScheme = r3);
    }
    if (n2)
      c2(n2);
    else
      try {
        let t3 = localStorage.getItem(e2) || r2, n3 = a2 && "system" === t3 ? window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light" : t3;
        c2(n3);
      } catch (t3) {
      }
  }, o = ["light", "dark"], a = "(prefers-color-scheme: dark)", s = "u" < typeof window, l = n.createContext(void 0), u = (t2) => n.useContext(l) ? n.createElement(n.Fragment, null, t2.children) : n.createElement(d, { ...t2 }), c = ["light", "dark"], d = (t2) => {
    let { forcedTheme: e2, disableTransitionOnChange: r2 = false, enableSystem: i2 = true, enableColorScheme: s2 = true, storageKey: u2 = "theme", themes: d2 = c, defaultTheme: m = i2 ? "system" : "light", attribute: v = "data-theme", value: y, children: b, nonce: x, scriptProps: w } = t2, [k, C] = n.useState(() => f(u2, m)), [S, E] = n.useState(() => "system" === k ? g() : k), M = y ? Object.values(y) : d2, P = n.useCallback((t3) => {
      let e3 = t3;
      if (!e3)
        return;
      "system" === t3 && i2 && (e3 = g());
      let n2 = y ? y[e3] : e3, a2 = r2 ? p(x) : null, l2 = document.documentElement, u3 = (t4) => {
        "class" === t4 ? (l2.classList.remove(...M), n2 && l2.classList.add(n2)) : t4.startsWith("data-") && (n2 ? l2.setAttribute(t4, n2) : l2.removeAttribute(t4));
      };
      if (Array.isArray(v) ? v.forEach(u3) : u3(v), s2) {
        let t4 = o.includes(m) ? m : null, r3 = o.includes(e3) ? e3 : t4;
        l2.style.colorScheme = r3;
      }
      null == a2 || a2();
    }, [x]), R = n.useCallback((t3) => {
      let e3 = "function" == typeof t3 ? t3(k) : t3;
      C(e3);
      try {
        localStorage.setItem(u2, e3);
      } catch (t4) {
      }
    }, [k]), L = n.useCallback((t3) => {
      E(g(t3)), "system" === k && i2 && !e2 && P("system");
    }, [k, e2]);
    n.useEffect(() => {
      let t3 = window.matchMedia(a);
      return t3.addListener(L), L(t3), () => t3.removeListener(L);
    }, [L]), n.useEffect(() => {
      let t3 = (t4) => {
        t4.key === u2 && (t4.newValue ? C(t4.newValue) : R(m));
      };
      return window.addEventListener("storage", t3), () => window.removeEventListener("storage", t3);
    }, [R]), n.useEffect(() => {
      P(null != e2 ? e2 : k);
    }, [e2, k]);
    let T = n.useMemo(() => ({ theme: k, setTheme: R, forcedTheme: e2, resolvedTheme: "system" === k ? S : k, themes: i2 ? [...d2, "system"] : d2, systemTheme: i2 ? S : void 0 }), [k, R, e2, S, i2, d2]);
    return n.createElement(l.Provider, { value: T }, n.createElement(h, { forcedTheme: e2, storageKey: u2, attribute: v, enableSystem: i2, enableColorScheme: s2, defaultTheme: m, value: y, themes: d2, nonce: x, scriptProps: w }), b);
  }, h = n.memo((t2) => {
    let { forcedTheme: e2, storageKey: r2, attribute: o2, enableSystem: a2, enableColorScheme: s2, defaultTheme: l2, value: u2, themes: c2, nonce: d2, scriptProps: h2 } = t2, f2 = JSON.stringify([o2, r2, l2, e2, c2, u2, a2, s2]).slice(1, -1);
    return n.createElement("script", { ...h2, suppressHydrationWarning: true, nonce: "u" < typeof window ? d2 : "", dangerouslySetInnerHTML: { __html: `(${i.toString()})(${f2})` } });
  }), f = (t2, e2) => {
    let r2;
    if (!s) {
      try {
        r2 = localStorage.getItem(t2) || void 0;
      } catch (t3) {
      }
      return r2 || e2;
    }
  }, p = (t2) => {
    let e2 = document.createElement("style");
    return t2 && e2.setAttribute("nonce", t2), e2.appendChild(document.createTextNode("*,*::before,*::after{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}")), document.head.appendChild(e2), () => {
      window.getComputedStyle(document.body), setTimeout(() => {
        document.head.removeChild(e2);
      }, 1);
    };
  }, g = (t2) => (t2 || (t2 = window.matchMedia(a)), t2.matches ? "dark" : "light");
  r.d(e, { N: () => u });
}, VV(t, e, r) {
  var n = r("D");
  function i() {
    return (i = Object.assign || function(t2) {
      for (var e2 = 1; e2 < arguments.length; e2++) {
        var r2 = arguments[e2];
        for (var n2 in r2)
          Object.prototype.hasOwnProperty.call(r2, n2) && (t2[n2] = r2[n2]);
      }
      return t2;
    }).apply(this, arguments);
  }
  function o(t2, e2) {
    if (null == t2)
      return {};
    var r2, n2, i2 = {}, o2 = Object.keys(t2);
    for (n2 = 0; n2 < o2.length; n2++)
      e2.indexOf(r2 = o2[n2]) >= 0 || (i2[r2] = t2[r2]);
    return i2;
  }
  function a(t2) {
    var e2 = (0, n.useRef)(t2), r2 = (0, n.useRef)(function(t3) {
      e2.current && e2.current(t3);
    });
    return e2.current = t2, r2.current;
  }
  var s, l = function(t2, e2, r2) {
    return void 0 === e2 && (e2 = 0), void 0 === r2 && (r2 = 1), t2 > r2 ? r2 : t2 < e2 ? e2 : t2;
  }, u = function(t2) {
    return "touches" in t2;
  }, c = function(t2) {
    return t2 && t2.ownerDocument.defaultView || self;
  }, d = function(t2, e2, r2) {
    var n2 = t2.getBoundingClientRect(), i2 = u(e2) ? function(t3, e3) {
      for (var r3 = 0; r3 < t3.length; r3++)
        if (t3[r3].identifier === e3)
          return t3[r3];
      return t3[0];
    }(e2.touches, r2) : e2;
    return { left: l((i2.pageX - (n2.left + c(t2).pageXOffset)) / n2.width), top: l((i2.pageY - (n2.top + c(t2).pageYOffset)) / n2.height) };
  }, h = function(t2) {
    u(t2) || t2.preventDefault();
  }, f = n.memo(function(t2) {
    var e2 = t2.onMove, r2 = t2.onKey, s2 = t2.onEnd, l2 = o(t2, ["onMove", "onKey", "onEnd"]), f2 = (0, n.useRef)(null), p2 = a(e2), g2 = a(r2), m2 = a(s2), v2 = (0, n.useRef)(null), y2 = (0, n.useRef)(false), b2 = (0, n.useMemo)(function() {
      var t3 = function(t4) {
        h(t4), (u(t4) ? t4.touches.length > 0 : t4.buttons > 0) && f2.current ? p2(d(f2.current, t4, v2.current)) : (r3(false), m2());
      }, e3 = function() {
        r3(false), m2();
      };
      function r3(r4) {
        var n2 = y2.current, i2 = c(f2.current), o2 = r4 ? i2.addEventListener : i2.removeEventListener;
        o2(n2 ? "touchmove" : "mousemove", t3), o2(n2 ? "touchend" : "mouseup", e3);
      }
      return [function(t4) {
        var e4 = t4.nativeEvent, n2 = f2.current;
        if (n2 && (h(e4), (!y2.current || u(e4)) && n2)) {
          if (u(e4)) {
            y2.current = true;
            var i2 = e4.changedTouches || [];
            i2.length && (v2.current = i2[0].identifier);
          }
          n2.focus(), p2(d(n2, e4, v2.current)), r3(true);
        }
      }, function(t4) {
        var e4 = t4.which || t4.keyCode;
        e4 < 37 || e4 > 40 || (t4.preventDefault(), g2({ left: 39 === e4 ? 0.05 : 37 === e4 ? -0.05 : 0, top: 40 === e4 ? 0.05 : 38 === e4 ? -0.05 : 0 }));
      }, function(t4) {
        var e4 = t4.which || t4.keyCode;
        e4 >= 37 && e4 <= 40 && m2();
      }, r3];
    }, [g2, p2, m2]), x2 = b2[0], w2 = b2[1], k2 = b2[2], C2 = b2[3];
    return (0, n.useEffect)(function() {
      return C2;
    }, [C2]), n.createElement("div", i({}, l2, { onTouchStart: x2, onMouseDown: x2, className: "react-colorful__interactive", ref: f2, onKeyDown: w2, onKeyUp: k2, tabIndex: 0, role: "slider" }));
  }), p = function(t2) {
    return t2.filter(Boolean).join(" ");
  }, g = function(t2) {
    var e2 = t2.color, r2 = t2.left, i2 = t2.top, o2 = p(["react-colorful__pointer", t2.className]);
    return n.createElement("div", { className: o2, style: { top: 100 * (void 0 === i2 ? 0.5 : i2) + "%", left: 100 * r2 + "%" } }, n.createElement("div", { className: "react-colorful__pointer-fill", style: { backgroundColor: e2 } }));
  }, m = function(t2, e2, r2) {
    return void 0 === e2 && (e2 = 0), void 0 === r2 && (r2 = Math.pow(10, e2)), Math.round(r2 * t2) / r2;
  }, v = function(t2) {
    return "#" === t2[0] && (t2 = t2.substring(1)), t2.length < 6 ? { r: parseInt(t2[0] + t2[0], 16), g: parseInt(t2[1] + t2[1], 16), b: parseInt(t2[2] + t2[2], 16), a: 4 === t2.length ? m(parseInt(t2[3] + t2[3], 16) / 255, 2) : 1 } : { r: parseInt(t2.substring(0, 2), 16), g: parseInt(t2.substring(2, 4), 16), b: parseInt(t2.substring(4, 6), 16), a: 8 === t2.length ? m(parseInt(t2.substring(6, 8), 16) / 255, 2) : 1 };
  }, y = function(t2) {
    var e2 = t2.s, r2 = t2.v, n2 = t2.a, i2 = (200 - e2) * r2 / 100;
    return { h: m(t2.h), s: m(i2 > 0 && i2 < 200 ? e2 * r2 / 100 / (i2 <= 100 ? i2 : 200 - i2) * 100 : 0), l: m(i2 / 2), a: m(n2, 2) };
  }, b = function(t2) {
    var e2 = y(t2);
    return "hsl(" + e2.h + ", " + e2.s + "%, " + e2.l + "%)";
  }, x = function(t2) {
    var e2 = t2.h, r2 = t2.s, n2 = t2.v, i2 = t2.a;
    e2 = e2 / 360 * 6, r2 /= 100, n2 /= 100;
    var o2 = Math.floor(e2), a2 = n2 * (1 - r2), s2 = n2 * (1 - (e2 - o2) * r2), l2 = n2 * (1 - (1 - e2 + o2) * r2), u2 = o2 % 6;
    return { r: m(255 * [n2, s2, a2, a2, l2, n2][u2]), g: m(255 * [l2, n2, n2, s2, a2, a2][u2]), b: m(255 * [a2, a2, l2, n2, n2, s2][u2]), a: m(i2, 2) };
  }, w = function(t2) {
    var e2 = t2.toString(16);
    return e2.length < 2 ? "0" + e2 : e2;
  }, k = function(t2) {
    var e2 = t2.r, r2 = t2.g, n2 = t2.b, i2 = t2.a, o2 = i2 < 1 ? w(m(255 * i2)) : "";
    return "#" + w(e2) + w(r2) + w(n2) + o2;
  }, C = function(t2) {
    var e2 = t2.r, r2 = t2.g, n2 = t2.b, i2 = t2.a, o2 = Math.max(e2, r2, n2), a2 = o2 - Math.min(e2, r2, n2), s2 = a2 ? o2 === e2 ? (r2 - n2) / a2 : o2 === r2 ? 2 + (n2 - e2) / a2 : 4 + (e2 - r2) / a2 : 0;
    return { h: 60 * (s2 < 0 ? s2 + 6 : s2), s: o2 ? a2 / o2 * 100 : 0, v: o2 / 255 * 100, a: i2 };
  }, S = n.memo(function(t2) {
    var e2 = t2.hue, r2 = t2.onChange, i2 = t2.onChangeEnd, o2 = p(["react-colorful__hue", t2.className]);
    return n.createElement("div", { className: o2 }, n.createElement(f, { onMove: function(t3) {
      r2({ h: 360 * t3.left });
    }, onKey: function(t3) {
      r2({ h: l(e2 + 360 * t3.left, 0, 360) });
    }, onEnd: i2, "aria-label": "Hue", "aria-valuenow": m(e2), "aria-valuemax": "360", "aria-valuemin": "0" }, n.createElement(g, { className: "react-colorful__hue-pointer", left: e2 / 360, color: b({ h: e2, s: 100, v: 100, a: 1 }) })));
  }), E = n.memo(function(t2) {
    var e2 = t2.hsva, r2 = t2.onChange, i2 = t2.onChangeEnd, o2 = { backgroundColor: b({ h: e2.h, s: 100, v: 100, a: 1 }) };
    return n.createElement("div", { className: "react-colorful__saturation", style: o2 }, n.createElement(f, { onMove: function(t3) {
      r2({ s: 100 * t3.left, v: 100 - 100 * t3.top });
    }, onKey: function(t3) {
      r2({ s: l(e2.s + 100 * t3.left, 0, 100), v: l(e2.v - 100 * t3.top, 0, 100) });
    }, onEnd: i2, "aria-label": "Color", "aria-valuetext": "Saturation " + m(e2.s) + "%, Brightness " + m(e2.v) + "%" }, n.createElement(g, { className: "react-colorful__saturation-pointer", top: 1 - e2.v / 100, left: e2.s / 100, color: b(e2) })));
  }), M = function(t2, e2) {
    if (t2 === e2)
      return true;
    for (var r2 in t2)
      if (t2[r2] !== e2[r2])
        return false;
    return true;
  }, P = "u" > typeof window ? n.useLayoutEffect : n.useEffect, R = /* @__PURE__ */ new WeakMap(), L = function(t2) {
    P(function() {
      var e2 = t2.current;
      if ("u" > typeof document && e2) {
        var n2 = e2.getRootNode ? e2.getRootNode() : e2.ownerDocument, i2 = n2 && ("head" in n2 || "host" in n2) ? n2 : e2.ownerDocument;
        if (!R.has(i2)) {
          var o2 = "head" in i2 ? i2.head : i2, a2 = (o2.ownerDocument || document).createElement("style");
          a2.innerHTML = `.react-colorful{position:relative;display:flex;flex-direction:column;width:200px;height:200px;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;cursor:default}.react-colorful__saturation{position:relative;flex-grow:1;border-color:transparent;border-bottom:12px solid #000;border-radius:8px 8px 0 0;background-image:linear-gradient(0deg,#000,transparent),linear-gradient(90deg,#fff,hsla(0,0%,100%,0))}.react-colorful__alpha-gradient,.react-colorful__pointer-fill{content:"";position:absolute;left:0;top:0;right:0;bottom:0;pointer-events:none;border-radius:inherit}.react-colorful__alpha-gradient,.react-colorful__saturation{box-shadow:inset 0 0 0 1px rgba(0,0,0,.05)}.react-colorful__alpha,.react-colorful__hue{position:relative;height:24px}.react-colorful__hue{background:linear-gradient(90deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.react-colorful__last-control{border-radius:0 0 8px 8px}.react-colorful__interactive{position:absolute;left:0;top:0;right:0;bottom:0;border-radius:inherit;outline:none;touch-action:none}.react-colorful__pointer{position:absolute;z-index:1;box-sizing:border-box;width:28px;height:28px;transform:translate(-50%,-50%);background-color:#fff;border:2px solid #fff;border-radius:50%;box-shadow:0 2px 4px rgba(0,0,0,.2)}.react-colorful__interactive:focus .react-colorful__pointer{transform:translate(-50%,-50%) scale(1.1)}.react-colorful__alpha,.react-colorful__alpha-pointer{background-color:#fff;background-image:url('data:image/svg+xml;charset=utf-8,<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill-opacity=".05"><path d="M8 0h8v8H8zM0 8h8v8H0z"/></svg>')}.react-colorful__saturation-pointer{z-index:3}.react-colorful__hue-pointer{z-index:2}`;
          var l2 = s || r.nc;
          l2 && a2.setAttribute("nonce", l2), R.set(i2, a2), o2.appendChild(a2);
        }
      }
    }, []);
  }, T = function(t2) {
    var e2, r2, s2, l2, u2, c2, d2, h2 = t2.className, f2 = t2.colorModel, g2 = t2.color, m2 = void 0 === g2 ? f2.defaultColor : g2, v2 = t2.onChange, y2 = t2.onChangeEnd, b2 = o(t2, ["className", "colorModel", "color", "onChange", "onChangeEnd"]), x2 = (0, n.useRef)(null);
    L(x2);
    var w2 = (e2 = a(v2), r2 = a(y2), l2 = (s2 = (0, n.useState)(function() {
      return f2.toHsva(m2);
    }))[0], u2 = s2[1], c2 = (0, n.useRef)({ color: m2, hsva: l2 }), d2 = (0, n.useRef)(false), (0, n.useEffect)(function() {
      if (!f2.equal(m2, c2.current.color)) {
        var t3 = f2.toHsva(m2);
        c2.current = { hsva: t3, color: m2 }, u2(t3), d2.current = false;
      }
    }, [m2, f2]), (0, n.useEffect)(function() {
      var t3;
      M(l2, c2.current.hsva) || f2.equal(t3 = f2.fromHsva(l2), c2.current.color) || (c2.current = { hsva: l2, color: t3 }, e2(t3), d2.current = true);
    }, [l2, f2, e2]), [l2, (0, n.useCallback)(function(t3) {
      u2(function(e3) {
        return Object.assign({}, e3, t3);
      });
    }, []), (0, n.useCallback)(function() {
      d2.current && (d2.current = false, r2(c2.current.color));
    }, [r2])]), k2 = w2[0], C2 = w2[1], P2 = w2[2], R2 = p(["react-colorful", h2]);
    return n.createElement("div", i({}, b2, { ref: x2, className: R2 }), n.createElement(E, { hsva: k2, onChange: C2, onChangeEnd: P2 }), n.createElement(S, { hue: k2.h, onChange: C2, onChangeEnd: P2, className: "react-colorful__last-control" }));
  }, A = { defaultColor: "000", toHsva: function(t2) {
    return C(v(t2));
  }, fromHsva: function(t2) {
    return k(x({ h: t2.h, s: t2.s, v: t2.v, a: 1 }));
  }, equal: function(t2, e2) {
    return t2.toLowerCase() === e2.toLowerCase() || M(v(t2), v(e2));
  } }, j = function(t2) {
    return n.createElement(T, i({}, t2, { colorModel: A }));
  };
  r.d(e, { jI: () => j });
}, Id(t, e, r) {
  var n = r("nt");
  function i(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 1024 1024" }, child: [{ tag: "path", attr: { d: "M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm0 820c-205.4 0-372-166.6-372-372s166.6-372 372-372 372 166.6 372 372-166.6 372-372 372z" }, child: [] }, { tag: "path", attr: { d: "M464 688a48 48 0 1 0 96 0 48 48 0 1 0-96 0zm24-112h48c4.4 0 8-3.6 8-8V296c0-4.4-3.6-8-8-8h-48c-4.4 0-8 3.6-8 8v272c0 4.4 3.6 8 8 8z" }, child: [] }] })(t2);
  }
  r.d(e, { ExT: () => i });
}, Np(t, e, r) {
  var n = r("nt");
  function i(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "m16.192 6.344-4.243 4.242-4.242-4.242-1.414 1.414L10.535 12l-4.242 4.242 1.414 1.414 4.242-4.242 4.243 4.242 1.414-1.414L13.364 12l4.242-4.242z" }, child: [] }] })(t2);
  }
  function o(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "m1.293 8.395 1.414 1.414c.504-.504 1.052-.95 1.622-1.359L2.9 7.021c-.56.422-1.104.87-1.607 1.374zM6.474 5.06 3.707 2.293 2.293 3.707l18 18 1.414-1.414-5.012-5.012.976-.975a7.86 7.86 0 0 0-4.099-2.148L11.294 9.88c2.789-.191 5.649.748 7.729 2.827l1.414-1.414c-2.898-2.899-7.061-3.936-10.888-3.158L8.024 6.61A13.366 13.366 0 0 1 12 6c3.537 0 6.837 1.353 9.293 3.809l1.414-1.414C19.874 5.561 16.071 4 12 4a15.198 15.198 0 0 0-5.526 1.06zm-2.911 6.233 1.414 1.414a9.563 9.563 0 0 1 2.058-1.551L5.576 9.697c-.717.451-1.395.979-2.013 1.596zm2.766 3.014 1.414 1.414c.692-.692 1.535-1.151 2.429-1.428l-1.557-1.557a7.76 7.76 0 0 0-2.286 1.571zm7.66 3.803-2.1-2.1a1.996 1.996 0 1 0 2.1 2.1z" }, child: [] }] })(t2);
  }
  function a(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M20 6h-5.586l2.293-2.293-1.414-1.414L12 5.586 8.707 2.293 7.293 3.707 9.586 6H4c-1.103 0-2 .897-2 2v11c0 1.103.897 2 2 2h16c1.103 0 2-.897 2-2V8c0-1.103-.897-2-2-2zM4 19V8h16l.002 11H4z" }, child: [] }] })(t2);
  }
  function s(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M5 20a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8h2V6h-4V4a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2v2H3v2h2zM9 4h6v2H9zM8 8h9v12H7V8z" }, child: [] }, { tag: "path", attr: { d: "M9 10h2v8H9zm4 0h2v8h-2z" }, child: [] }] })(t2);
  }
  function l(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M19.924 10.383a1 1 0 0 0-.217-1.09l-5-5-1.414 1.414L16.586 9H4v2h15a1 1 0 0 0 .924-.617zM4.076 13.617a1 1 0 0 0 .217 1.09l5 5 1.414-1.414L7.414 15H20v-2H5a.999.999 0 0 0-.924.617z" }, child: [] }] })(t2);
  }
  function u(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "m6.516 14.323-1.49 6.452a.998.998 0 0 0 1.529 1.057L12 18.202l5.445 3.63a1.001 1.001 0 0 0 1.517-1.106l-1.829-6.4 4.536-4.082a1 1 0 0 0-.59-1.74l-5.701-.454-2.467-5.461a.998.998 0 0 0-1.822 0L8.622 8.05l-5.701.453a1 1 0 0 0-.619 1.713l4.214 4.107zm2.853-4.326a.998.998 0 0 0 .832-.586L12 5.43l1.799 3.981a.998.998 0 0 0 .832.586l3.972.315-3.271 2.944c-.284.256-.397.65-.293 1.018l1.253 4.385-3.736-2.491a.995.995 0 0 0-1.109 0l-3.904 2.603 1.05-4.546a1 1 0 0 0-.276-.94l-3.038-2.962 4.09-.326z" }, child: [] }] })(t2);
  }
  function c(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M7 7v10l7-5zm9 10V7h-2v10z" }, child: [] }] })(t2);
  }
  function d(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M17 17h-1.559l-9.7-10.673A1 1 0 0 0 5.001 6H2v2h2.559l4.09 4.5-4.09 4.501H2v2h3.001a1 1 0 0 0 .74-.327L10 13.987l4.259 4.686a1 1 0 0 0 .74.327H17v3l5-4-5-4v3z" }, child: [] }, { tag: "path", attr: { d: "M15.441 8H17v3l5-3.938L17 3v3h-2.001a1 1 0 0 0-.74.327l-3.368 3.707 1.48 1.346L15.441 8z" }, child: [] }] })(t2);
  }
  function h(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M10 18a7.952 7.952 0 0 0 4.897-1.688l4.396 4.396 1.414-1.414-4.396-4.396A7.952 7.952 0 0 0 18 10c0-4.411-3.589-8-8-8s-8 3.589-8 8 3.589 8 8 8zm0-14c3.309 0 6 2.691 6 6s-2.691 6-6 6-6-2.691-6-6 2.691-6 6-6z" }, child: [] }] })(t2);
  }
  function f(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M12 16c1.671 0 3-1.331 3-3s-1.329-3-3-3-3 1.331-3 3 1.329 3 3 3z" }, child: [] }, { tag: "path", attr: { d: "M20.817 11.186a8.94 8.94 0 0 0-1.355-3.219 9.053 9.053 0 0 0-2.43-2.43 8.95 8.95 0 0 0-3.219-1.355 9.028 9.028 0 0 0-1.838-.18V2L8 5l3.975 3V6.002c.484-.002.968.044 1.435.14a6.961 6.961 0 0 1 2.502 1.053 7.005 7.005 0 0 1 1.892 1.892A6.967 6.967 0 0 1 19 13a7.032 7.032 0 0 1-.55 2.725 7.11 7.11 0 0 1-.644 1.188 7.2 7.2 0 0 1-.858 1.039 7.028 7.028 0 0 1-3.536 1.907 7.13 7.13 0 0 1-2.822 0 6.961 6.961 0 0 1-2.503-1.054 7.002 7.002 0 0 1-1.89-1.89A6.996 6.996 0 0 1 5 13H3a9.02 9.02 0 0 0 1.539 5.034 9.096 9.096 0 0 0 2.428 2.428A8.95 8.95 0 0 0 12 22a9.09 9.09 0 0 0 1.814-.183 9.014 9.014 0 0 0 3.218-1.355 8.886 8.886 0 0 0 1.331-1.099 9.228 9.228 0 0 0 1.1-1.332A8.952 8.952 0 0 0 21 13a9.09 9.09 0 0 0-.183-1.814z" }, child: [] }] })(t2);
  }
  function p(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M10 11H7.101l.001-.009a4.956 4.956 0 0 1 .752-1.787 5.054 5.054 0 0 1 2.2-1.811c.302-.128.617-.226.938-.291a5.078 5.078 0 0 1 2.018 0 4.978 4.978 0 0 1 2.525 1.361l1.416-1.412a7.036 7.036 0 0 0-2.224-1.501 6.921 6.921 0 0 0-1.315-.408 7.079 7.079 0 0 0-2.819 0 6.94 6.94 0 0 0-1.316.409 7.04 7.04 0 0 0-3.08 2.534 6.978 6.978 0 0 0-1.054 2.505c-.028.135-.043.273-.063.41H2l4 4 4-4zm4 2h2.899l-.001.008a4.976 4.976 0 0 1-2.103 3.138 4.943 4.943 0 0 1-1.787.752 5.073 5.073 0 0 1-2.017 0 4.956 4.956 0 0 1-1.787-.752 5.072 5.072 0 0 1-.74-.61L7.05 16.95a7.032 7.032 0 0 0 2.225 1.5c.424.18.867.317 1.315.408a7.07 7.07 0 0 0 2.818 0 7.031 7.031 0 0 0 4.395-2.945 6.974 6.974 0 0 0 1.053-2.503c.027-.135.043-.273.063-.41H22l-4-4-4 4z" }, child: [] }] })(t2);
  }
  function g(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M19 11h-6V5h-2v6H5v2h6v6h2v-6h6z" }, child: [] }] })(t2);
  }
  function m(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M7 6v12l10-6z" }, child: [] }] })(t2);
  }
  function v(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z" }, child: [] }, { tag: "path", attr: { d: "m9 17 8-5-8-5z" }, child: [] }] })(t2);
  }
  function y(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M8 7h3v10H8zm5 0h3v10h-3z" }, child: [] }] })(t2);
  }
  function b(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M20 3H4c-1.103 0-2 .897-2 2v14c0 1.103.897 2 2 2h16c1.103 0 2-.897 2-2V5c0-1.103-.897-2-2-2zm.001 6c-.001 0-.001 0 0 0h-.465l-2.667-4H20l.001 4zM9.536 9 6.869 5h2.596l2.667 4H9.536zm5 0-2.667-4h2.596l2.667 4h-2.596zM4 5h.465l2.667 4H4V5zm0 14v-8h16l.002 8H4z" }, child: [] }, { tag: "path", attr: { d: "m10 18 5.5-3-5.5-3z" }, child: [] }] })(t2);
  }
  function x(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M16 12V6c0-2.217-1.785-4.021-3.979-4.021a.933.933 0 0 0-.209.025A4.006 4.006 0 0 0 8 6v6c0 2.206 1.794 4 4 4s4-1.794 4-4zm-6 0V6c0-1.103.897-2 2-2a.89.89 0 0 0 .163-.015C13.188 4.06 14 4.935 14 6v6c0 1.103-.897 2-2 2s-2-.897-2-2z" }, child: [] }, { tag: "path", attr: { d: "M6 12H4c0 4.072 3.061 7.436 7 7.931V22h2v-2.069c3.939-.495 7-3.858 7-7.931h-2c0 3.309-2.691 6-6 6s-6-2.691-6-6z" }, child: [] }] })(t2);
  }
  function w(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M12 2C9.243 2 7 4.243 7 7v3H6c-1.103 0-2 .897-2 2v8c0 1.103.897 2 2 2h12c1.103 0 2-.897 2-2v-8c0-1.103-.897-2-2-2h-1V7c0-2.757-2.243-5-5-5zm6 10 .002 8H6v-8h12zm-9-2V7c0-1.654 1.346-3 3-3s3 1.346 3 3v3H9z" }, child: [] }] })(t2);
  }
  function k(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M12 22c5.421 0 10-4.579 10-10h-2c0 4.337-3.663 8-8 8s-8-3.663-8-8c0-4.336 3.663-8 8-8V2C6.579 2 2 6.58 2 12c0 5.421 4.579 10 10 10z" }, child: [] }] })(t2);
  }
  function C(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M4 6h2v2H4zm0 5h2v2H4zm0 5h2v2H4zm16-8V6H8.023v2H18.8zM8 11h12v2H8zm0 5h12v2H8z" }, child: [] }] })(t2);
  }
  function S(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M19 15v-3h-2v3h-3v2h3v3h2v-3h3v-2h-.937zM4 7h11v2H4zm0 4h11v2H4zm0 4h8v2H4z" }, child: [] }] })(t2);
  }
  function E(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M8.465 11.293c1.133-1.133 3.109-1.133 4.242 0l.707.707 1.414-1.414-.707-.707c-.943-.944-2.199-1.465-3.535-1.465s-2.592.521-3.535 1.465L4.929 12a5.008 5.008 0 0 0 0 7.071 4.983 4.983 0 0 0 3.535 1.462A4.982 4.982 0 0 0 12 19.071l.707-.707-1.414-1.414-.707.707a3.007 3.007 0 0 1-4.243 0 3.005 3.005 0 0 1 0-4.243l2.122-2.121z" }, child: [] }, { tag: "path", attr: { d: "m12 4.929-.707.707 1.414 1.414.707-.707a3.007 3.007 0 0 1 4.243 0 3.005 3.005 0 0 1 0 4.243l-2.122 2.121c-1.133 1.133-3.109 1.133-4.242 0L10.586 12l-1.414 1.414.707.707c.943.944 2.199 1.465 3.535 1.465s2.592-.521 3.535-1.465L19.071 12a5.008 5.008 0 0 0 0-7.071 5.006 5.006 0 0 0-7.071 0z" }, child: [] }] })(t2);
  }
  function M(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "m13 3 3.293 3.293-7 7 1.414 1.414 7-7L21 11V3z" }, child: [] }, { tag: "path", attr: { d: "M19 19H5V5h7l-2-2H5c-1.103 0-2 .897-2 2v14c0 1.103.897 2 2 2h14c1.103 0 2-.897 2-2v-5l-2-2v7z" }, child: [] }] })(t2);
  }
  function P(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M22 7.999a1 1 0 0 0-.516-.874l-9.022-5a1.003 1.003 0 0 0-.968 0l-8.978 4.96a1 1 0 0 0-.003 1.748l9.022 5.04a.995.995 0 0 0 .973.001l8.978-5A1 1 0 0 0 22 7.999zm-9.977 3.855L5.06 7.965l6.917-3.822 6.964 3.859-6.918 3.852z" }, child: [] }, { tag: "path", attr: { d: "M20.515 11.126 12 15.856l-8.515-4.73-.971 1.748 9 5a1 1 0 0 0 .971 0l9-5-.97-1.748z" }, child: [] }, { tag: "path", attr: { d: "M20.515 15.126 12 19.856l-8.515-4.73-.971 1.748 9 5a1 1 0 0 0 .971 0l9-5-.97-1.748z" }, child: [] }] })(t2);
  }
  function R(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z" }, child: [] }, { tag: "path", attr: { d: "M11 11h2v6h-2zm0-4h2v2h-2z" }, child: [] }] })(t2);
  }
  function L(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M12.71 2.29a1 1 0 0 0-1.42 0l-9 9a1 1 0 0 0 0 1.42A1 1 0 0 0 3 13h1v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7h1a1 1 0 0 0 1-1 1 1 0 0 0-.29-.71zM6 20v-9.59l6-6 6 6V20z" }, child: [] }] })(t2);
  }
  function T(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M12 8v5h5v-2h-3V8z" }, child: [] }, { tag: "path", attr: { d: "M21.292 8.497a8.957 8.957 0 0 0-1.928-2.862 9.004 9.004 0 0 0-4.55-2.452 9.09 9.09 0 0 0-3.626 0 8.965 8.965 0 0 0-4.552 2.453 9.048 9.048 0 0 0-1.928 2.86A8.963 8.963 0 0 0 4 12l.001.025H2L5 16l3-3.975H6.001L6 12a6.957 6.957 0 0 1 1.195-3.913 7.066 7.066 0 0 1 1.891-1.892 7.034 7.034 0 0 1 2.503-1.054 7.003 7.003 0 0 1 8.269 5.445 7.117 7.117 0 0 1 0 2.824 6.936 6.936 0 0 1-1.054 2.503c-.25.371-.537.72-.854 1.036a7.058 7.058 0 0 1-2.225 1.501 6.98 6.98 0 0 1-1.313.408 7.117 7.117 0 0 1-2.823 0 6.957 6.957 0 0 1-2.501-1.053 7.066 7.066 0 0 1-1.037-.855l-1.414 1.414A8.985 8.985 0 0 0 13 21a9.05 9.05 0 0 0 3.503-.707 9.009 9.009 0 0 0 3.959-3.26A8.968 8.968 0 0 0 22 12a8.928 8.928 0 0 0-.708-3.503z" }, child: [] }] })(t2);
  }
  function A(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M12 4.595a5.904 5.904 0 0 0-3.996-1.558 5.942 5.942 0 0 0-4.213 1.758c-2.353 2.363-2.352 6.059.002 8.412l7.332 7.332c.17.299.498.492.875.492a.99.99 0 0 0 .792-.409l7.415-7.415c2.354-2.354 2.354-6.049-.002-8.416a5.938 5.938 0 0 0-4.209-1.754A5.906 5.906 0 0 0 12 4.595zm6.791 1.61c1.563 1.571 1.564 4.025.002 5.588L12 18.586l-6.793-6.793c-1.562-1.563-1.561-4.017-.002-5.584.76-.756 1.754-1.172 2.799-1.172s2.035.416 2.789 1.17l.5.5a.999.999 0 0 0 1.414 0l.5-.5c1.512-1.509 4.074-1.505 5.584-.002z" }, child: [] }] })(t2);
  }
  function j(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M16.604 11.048a5.67 5.67 0 0 0 .751-3.44c-.179-1.784-1.175-3.361-2.803-4.44l-1.105 1.666c1.119.742 1.8 1.799 1.918 2.974a3.693 3.693 0 0 1-1.072 2.986l-1.192 1.192 1.618.475C18.951 13.701 19 17.957 19 18h2c0-1.789-.956-5.285-4.396-6.952z" }, child: [] }, { tag: "path", attr: { d: "M9.5 12c2.206 0 4-1.794 4-4s-1.794-4-4-4-4 1.794-4 4 1.794 4 4 4zm0-6c1.103 0 2 .897 2 2s-.897 2-2 2-2-.897-2-2 .897-2 2-2zm1.5 7H8c-3.309 0-6 2.691-6 6v1h2v-1c0-2.206 1.794-4 4-4h3c2.206 0 4 1.794 4 4v1h2v-1c0-3.309-2.691-6-6-6z" }, child: [] }] })(t2);
  }
  function D(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M10 3H4a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1zM9 9H5V5h4v4zm5 2h6a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1zm1-6h4v4h-4V5zM3 20a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v6zm2-5h4v4H5v-4zm8 5a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6zm2-5h4v4h-4v-4z" }, child: [] }] })(t2);
  }
  function O(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M2.165 19.551c.186.28.499.449.835.449h15c.4 0 .762-.238.919-.606l3-7A.998.998 0 0 0 21 11h-1V7c0-1.103-.897-2-2-2h-6.1L9.616 3.213A.997.997 0 0 0 9 3H4c-1.103 0-2 .897-2 2v14h.007a1 1 0 0 0 .158.551zM17.341 18H4.517l2.143-5h12.824l-2.143 5zM18 7v4H6c-.4 0-.762.238-.919.606L4 14.129V7h14z" }, child: [] }] })(t2);
  }
  function I(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "m21 15.344-2.121 2.121-3.172-3.172-1.414 1.414 3.172 3.172L15.344 21H21zM3 8.656l2.121-2.121 3.172 3.172 1.414-1.414-3.172-3.172L8.656 3H3zM21 3h-5.656l2.121 2.121-3.172 3.172 1.414 1.414 3.172-3.172L21 8.656zM3 21h5.656l-2.121-2.121 3.172-3.172-1.414-1.414-3.172 3.172L3 15.344z" }, child: [] }] })(t2);
  }
  function _(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M11.953 2C6.465 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.493 2 11.953 2zM12 20c-4.411 0-8-3.589-8-8s3.567-8 7.953-8C16.391 4 20 7.589 20 12s-3.589 8-8 8z" }, child: [] }, { tag: "path", attr: { d: "M11 7h2v7h-2zm0 8h2v2h-2z" }, child: [] }] })(t2);
  }
  function F(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M19.045 7.401c.378-.378.586-.88.586-1.414s-.208-1.036-.586-1.414l-1.586-1.586c-.378-.378-.88-.586-1.414-.586s-1.036.208-1.413.585L4 13.585V18h4.413L19.045 7.401zm-3-3 1.587 1.585-1.59 1.584-1.586-1.585 1.589-1.584zM6 16v-1.585l7.04-7.018 1.586 1.586L7.587 16H6zm-2 4h16v2H4z" }, child: [] }] })(t2);
  }
  function B(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "m12 16 4-5h-3V4h-2v7H8z" }, child: [] }, { tag: "path", attr: { d: "M20 18H4v-7H2v7c0 1.103.897 2 2 2h16c1.103 0 2-.897 2-2v-7h-2v7z" }, child: [] }] })(t2);
  }
  function V(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M12 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0-6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 12c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" }, child: [] }] })(t2);
  }
  function z(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M12 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm6 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM6 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" }, child: [] }] })(t2);
  }
  function H(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M20 3H6.693A2.01 2.01 0 0 0 4.82 4.298l-2.757 7.351A1 1 0 0 0 2 12v2c0 1.103.897 2 2 2h5.612L8.49 19.367a2.004 2.004 0 0 0 .274 1.802c.376.52.982.831 1.624.831H12c.297 0 .578-.132.769-.36l4.7-5.64H20c1.103 0 2-.897 2-2V5c0-1.103-.897-2-2-2zm-8.469 17h-1.145l1.562-4.684A1 1 0 0 0 11 14H4v-1.819L6.693 5H16v9.638L11.531 20zM18 14V5h2l.001 9H18z" }, child: [] }] })(t2);
  }
  function N(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M20 2H10c-1.103 0-2 .897-2 2v4H4c-1.103 0-2 .897-2 2v10c0 1.103.897 2 2 2h10c1.103 0 2-.897 2-2v-4h4c1.103 0 2-.897 2-2V4c0-1.103-.897-2-2-2zM4 20V10h10l.002 10H4zm16-6h-4v-4c0-1.103-.897-2-2-2h-4V4h10v10z" }, child: [] }] })(t2);
  }
  function U(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z" }, child: [] }, { tag: "path", attr: { d: "m8 16 5.991-2L16 8l-6 2z" }, child: [] }] })(t2);
  }
  function W(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M12 16c2.206 0 4-1.794 4-4s-1.794-4-4-4-4 1.794-4 4 1.794 4 4 4zm0-6c1.084 0 2 .916 2 2s-.916 2-2 2-2-.916-2-2 .916-2 2-2z" }, child: [] }, { tag: "path", attr: { d: "m2.845 16.136 1 1.73c.531.917 1.809 1.261 2.73.73l.529-.306A8.1 8.1 0 0 0 9 19.402V20c0 1.103.897 2 2 2h2c1.103 0 2-.897 2-2v-.598a8.132 8.132 0 0 0 1.896-1.111l.529.306c.923.53 2.198.188 2.731-.731l.999-1.729a2.001 2.001 0 0 0-.731-2.732l-.505-.292a7.718 7.718 0 0 0 0-2.224l.505-.292a2.002 2.002 0 0 0 .731-2.732l-.999-1.729c-.531-.92-1.808-1.265-2.731-.732l-.529.306A8.1 8.1 0 0 0 15 4.598V4c0-1.103-.897-2-2-2h-2c-1.103 0-2 .897-2 2v.598a8.132 8.132 0 0 0-1.896 1.111l-.529-.306c-.924-.531-2.2-.187-2.731.732l-.999 1.729a2.001 2.001 0 0 0 .731 2.732l.505.292a7.683 7.683 0 0 0 0 2.223l-.505.292a2.003 2.003 0 0 0-.731 2.733zm3.326-2.758A5.703 5.703 0 0 1 6 12c0-.462.058-.926.17-1.378a.999.999 0 0 0-.47-1.108l-1.123-.65.998-1.729 1.145.662a.997.997 0 0 0 1.188-.142 6.071 6.071 0 0 1 2.384-1.399A1 1 0 0 0 11 5.3V4h2v1.3a1 1 0 0 0 .708.956 6.083 6.083 0 0 1 2.384 1.399.999.999 0 0 0 1.188.142l1.144-.661 1 1.729-1.124.649a1 1 0 0 0-.47 1.108c.112.452.17.916.17 1.378 0 .461-.058.925-.171 1.378a1 1 0 0 0 .471 1.108l1.123.649-.998 1.729-1.145-.661a.996.996 0 0 0-1.188.142 6.071 6.071 0 0 1-2.384 1.399A1 1 0 0 0 13 18.7l.002 1.3H11v-1.3a1 1 0 0 0-.708-.956 6.083 6.083 0 0 1-2.384-1.399.992.992 0 0 0-1.188-.141l-1.144.662-1-1.729 1.124-.651a1 1 0 0 0 .471-1.108z" }, child: [] }] })(t2);
  }
  function K(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "m6.293 13.293 1.414 1.414L12 10.414l4.293 4.293 1.414-1.414L12 7.586z" }, child: [] }] })(t2);
  }
  function $(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M10.707 17.707 16.414 12l-5.707-5.707-1.414 1.414L13.586 12l-4.293 4.293z" }, child: [] }] })(t2);
  }
  function G(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M16.293 9.293 12 13.586 7.707 9.293l-1.414 1.414L12 16.414l5.707-5.707z" }, child: [] }] })(t2);
  }
  function q(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "m10 15.586-3.293-3.293-1.414 1.414L10 18.414l9.707-9.707-1.414-1.414z" }, child: [] }] })(t2);
  }
  function Q(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "m2.394 13.742 4.743 3.62 7.616-8.704-1.506-1.316-6.384 7.296-3.257-2.486zm19.359-5.084-1.506-1.316-6.369 7.279-.753-.602-1.25 1.562 2.247 1.798z" }, child: [] }] })(t2);
  }
  function Z(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M11 21.001h2C13 14.935 8.065 10 2 10v2c4.962 0 9 4.038 9 9.001z" }, child: [] }, { tag: "path", attr: { d: "M7 21.001h2C9 17.141 5.86 14 2 14v2c2.757 0 5 2.243 5 5.001z" }, child: [] }, { tag: "circle", attr: { cx: "3.5", cy: "19.5", r: "1.5" }, child: [] }, { tag: "path", attr: { d: "M20 4H4c-1.103 0-2 .897-2 2v2.052c.68.025 1.349.094 2 .217V6h16v13h-5.269c.123.651.191 1.32.217 2H20c1.103 0 2-.897 2-2V6c0-1.103-.897-2-2-2z" }, child: [] }] })(t2);
  }
  function X(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M7 11h2v2H7zm0 4h2v2H7zm4-4h2v2h-2zm0 4h2v2h-2zm4-4h2v2h-2zm0 4h2v2h-2z" }, child: [] }, { tag: "path", attr: { d: "M5 22h14c1.103 0 2-.897 2-2V6c0-1.103-.897-2-2-2h-2V2h-2v2H9V2H7v2H5c-1.103 0-2 .897-2 2v14c0 1.103.897 2 2 2zM19 8l.001 12H5V8h14z" }, child: [] }] })(t2);
  }
  function Y(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2H7v2H5a2 2 0 0 0-2 2zm16 14H5V8h14z" }, child: [] }] })(t2);
  }
  function J(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M19 13.586V10c0-3.217-2.185-5.927-5.145-6.742C13.562 2.52 12.846 2 12 2s-1.562.52-1.855 1.258C7.185 4.074 5 6.783 5 10v3.586l-1.707 1.707A.996.996 0 0 0 3 16v2a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-2a.996.996 0 0 0-.293-.707L19 13.586zM19 17H5v-.586l1.707-1.707A.996.996 0 0 0 7 14v-4c0-2.757 2.243-5 5-5s5 2.243 5 5v4c0 .266.105.52.293.707L19 16.414V17zm-7 5a2.98 2.98 0 0 0 2.818-2H9.182A2.98 2.98 0 0 0 12 22z" }, child: [] }] })(t2);
  }
  function tt(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M20 7h-4V4c0-1.103-.897-2-2-2h-4c-1.103 0-2 .897-2 2v5H4c-1.103 0-2 .897-2 2v9a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1V9c0-1.103-.897-2-2-2zM4 11h4v8H4v-8zm6-1V4h4v15h-4v-9zm10 9h-4V9h4v10z" }, child: [] }] })(t2);
  }
  function te(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M21 11H6.414l5.293-5.293-1.414-1.414L2.586 12l7.707 7.707 1.414-1.414L6.414 13H21z" }, child: [] }] })(t2);
  }
  function tr(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M21.947 9.179a1.001 1.001 0 0 0-.868-.676l-5.701-.453-2.467-5.461a.998.998 0 0 0-1.822-.001L8.622 8.05l-5.701.453a1 1 0 0 0-.619 1.713l4.213 4.107-1.49 6.452a1 1 0 0 0 1.53 1.057L12 18.202l5.445 3.63a1.001 1.001 0 0 0 1.517-1.106l-1.829-6.4 4.536-4.082c.297-.268.406-.686.278-1.065z" }, child: [] }] })(t2);
  }
  function tn(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M5.025 20.775A.998.998 0 0 0 6 22a1 1 0 0 0 .555-.168L12 18.202l5.445 3.63a1.001 1.001 0 0 0 1.517-1.106l-1.829-6.4 4.536-4.082a1 1 0 0 0-.59-1.74l-5.701-.454-2.467-5.461a.998.998 0 0 0-1.822-.001L8.622 8.05l-5.701.453a1 1 0 0 0-.619 1.713l4.214 4.107-1.491 6.452zM12 5.429l2.042 4.521.588.047h.001l3.972.315-3.271 2.944-.001.002-.463.416.171.597v.003l1.253 4.385L12 15.798V5.429z" }, child: [] }] })(t2);
  }
  function ti(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M4 21h1V8H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2zM20 8h-7l1.122-3.368A2 2 0 0 0 12.225 2H12L7 7.438V21h11l3.912-8.596L22 12v-2a2 2 0 0 0-2-2z" }, child: [] }] })(t2);
  }
  function to(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M20.205 4.791a5.938 5.938 0 0 0-4.209-1.754A5.906 5.906 0 0 0 12 4.595a5.904 5.904 0 0 0-3.996-1.558 5.942 5.942 0 0 0-4.213 1.758c-2.353 2.363-2.352 6.059.002 8.412L12 21.414l8.207-8.207c2.354-2.353 2.355-6.049-.002-8.416z" }, child: [] }] })(t2);
  }
  function ta(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M19 9h-4V3H9v6H5l7 8zM4 19h16v2H4z" }, child: [] }] })(t2);
  }
  function ts(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M20 3h-1v13h1a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zM4 16h7l-1.122 3.368A2 2 0 0 0 11.775 22H12l5-5.438V3H6l-3.937 8.649-.063.293V14a2 2 0 0 0 2 2z" }, child: [] }] })(t2);
  }
  function tl(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M12 22a2.98 2.98 0 0 0 2.818-2H9.182A2.98 2.98 0 0 0 12 22zm7-7.414V10c0-3.217-2.185-5.927-5.145-6.742C13.562 2.52 12.846 2 12 2s-1.562.52-1.855 1.258C7.185 4.074 5 6.783 5 10v4.586l-1.707 1.707A.996.996 0 0 0 3 17v1a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-1a.996.996 0 0 0-.293-.707L19 14.586z" }, child: [] }] })(t2);
  }
  r.d(e, { $iZ: () => tr, Ah9: () => B, AnD: () => ti, CV$: () => c, Ca6: () => g, DfY: () => to, E0d: () => b, E2M: () => w, FwF: () => z, Gsv: () => i, Jk1: () => J, Jok: () => d, Jvn: () => Z, OLK: () => te, P$d: () => P, U2S: () => v, UIR: () => m, VZ_: () => F, WFn: () => ts, XWt: () => $, XfR: () => C, Xpf: () => N, ZNA: () => ta, Zxy: () => p, _$P: () => tn, _5G: () => y, aLL: () => tl, cJR: () => U, d1R: () => H, fiy: () => D, grf: () => T, hTi: () => j, id1: () => s, iyI: () => h, klO: () => x, koG: () => l, kpv: () => u, kxS: () => S, mlL: () => K, mmP: () => q, nMM: () => W, nwe: () => G, o9J: () => E, qzG: () => k, sED: () => a, ti3: () => Q, u$_: () => X, uSl: () => I, uoR: () => A, uwC: () => O, voe: () => V, wY6: () => o, wew: () => _, wfp: () => R, y2w: () => L, yWU: () => tt, zBL: () => Y, zOm: () => f, zaF: () => M });
}, pD(t, e, r) {
  var n = r("nt");
  function i(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 512 512" }, child: [{ tag: "path", attr: { d: "M133 440a35.37 35.37 0 0 1-17.5-4.67c-12-6.8-19.46-20-19.46-34.33V111c0-14.37 7.46-27.53 19.46-34.33a35.13 35.13 0 0 1 35.77.45l247.85 148.36a36 36 0 0 1 0 61l-247.89 148.4A35.5 35.5 0 0 1 133 440" }, child: [] }] })(t2);
  }
  r.d(e, { vWc: () => i });
}, nt(t, e, r) {
  r.d(e, { k5: () => c });
  var n = r("D"), i = { color: void 0, size: void 0, className: void 0, style: void 0, attr: void 0 }, o = n.createContext && n.createContext(i), a = ["attr", "size", "title"];
  function s() {
    return (s = Object.assign ? Object.assign.bind() : function(t2) {
      for (var e2 = 1; e2 < arguments.length; e2++) {
        var r2 = arguments[e2];
        for (var n2 in r2)
          ({}).hasOwnProperty.call(r2, n2) && (t2[n2] = r2[n2]);
      }
      return t2;
    }).apply(null, arguments);
  }
  function l(t2, e2) {
    var r2 = Object.keys(t2);
    if (Object.getOwnPropertySymbols) {
      var n2 = Object.getOwnPropertySymbols(t2);
      e2 && (n2 = n2.filter(function(e3) {
        return Object.getOwnPropertyDescriptor(t2, e3).enumerable;
      })), r2.push.apply(r2, n2);
    }
    return r2;
  }
  function u(t2) {
    for (var e2 = 1; e2 < arguments.length; e2++) {
      var r2 = null != arguments[e2] ? arguments[e2] : {};
      e2 % 2 ? l(Object(r2), true).forEach(function(e3) {
        var n2, i2, o2;
        n2 = t2, i2 = e3, o2 = r2[e3], (i2 = function(t3) {
          var e4 = function(t4, e5) {
            if ("object" != typeof t4 || !t4)
              return t4;
            var r3 = t4[Symbol.toPrimitive];
            if (void 0 !== r3) {
              var n3 = r3.call(t4, e5 || "default");
              if ("object" != typeof n3)
                return n3;
              throw TypeError("@@toPrimitive must return a primitive value.");
            }
            return ("string" === e5 ? String : Number)(t4);
          }(t3, "string");
          return "symbol" == typeof e4 ? e4 : e4 + "";
        }(i2)) in n2 ? Object.defineProperty(n2, i2, { value: o2, enumerable: true, configurable: true, writable: true }) : n2[i2] = o2;
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t2, Object.getOwnPropertyDescriptors(r2)) : l(Object(r2)).forEach(function(e3) {
        Object.defineProperty(t2, e3, Object.getOwnPropertyDescriptor(r2, e3));
      });
    }
    return t2;
  }
  function c(t2) {
    return (e2) => n.createElement(d, s({ attr: u({}, t2.attr) }, e2), function t3(e3) {
      return e3 && e3.map((e4, r2) => n.createElement(e4.tag, u({ key: r2 }, e4.attr), t3(e4.child)));
    }(t2.child));
  }
  function d(t2) {
    var e2 = (e3) => {
      var r2, i2 = t2.attr, o2 = t2.size, l2 = t2.title, c2 = function(t3, e4) {
        if (null == t3)
          return {};
        var r3, n2, i3 = function(t4, e5) {
          if (null == t4)
            return {};
          var r4 = {};
          for (var n3 in t4)
            if ({}.hasOwnProperty.call(t4, n3)) {
              if (-1 !== e5.indexOf(n3))
                continue;
              r4[n3] = t4[n3];
            }
          return r4;
        }(t3, e4);
        if (Object.getOwnPropertySymbols) {
          var o3 = Object.getOwnPropertySymbols(t3);
          for (n2 = 0; n2 < o3.length; n2++)
            r3 = o3[n2], -1 === e4.indexOf(r3) && {}.propertyIsEnumerable.call(t3, r3) && (i3[r3] = t3[r3]);
        }
        return i3;
      }(t2, a), d2 = o2 || e3.size || "1em";
      return e3.className && (r2 = e3.className), t2.className && (r2 = (r2 ? r2 + " " : "") + t2.className), n.createElement("svg", s({ stroke: "currentColor", fill: "currentColor", strokeWidth: "0" }, e3.attr, i2, c2, { className: r2, style: u(u({ color: t2.color || e3.color }, e3.style), t2.style), height: d2, width: d2, xmlns: "http://www.w3.org/2000/svg" }), l2 && n.createElement("title", null, l2), t2.children);
    };
    return void 0 !== o ? n.createElement(o.Consumer, null, (t3) => e2(t3)) : e2(i);
  }
}, lm(t, e, r) {
  var n = r("nt");
  function i(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M18 6 6 18" }, child: [] }, { tag: "path", attr: { d: "m6 6 12 12" }, child: [] }] })(t2);
  }
  function o(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72" }, child: [] }, { tag: "path", attr: { d: "m14 7 3 3" }, child: [] }, { tag: "path", attr: { d: "M5 6v4" }, child: [] }, { tag: "path", attr: { d: "M19 14v4" }, child: [] }, { tag: "path", attr: { d: "M10 2v2" }, child: [] }, { tag: "path", attr: { d: "M7 8H3" }, child: [] }, { tag: "path", attr: { d: "M21 16h-4" }, child: [] }, { tag: "path", attr: { d: "M11 3H9" }, child: [] }] })(t2);
  }
  function a(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" }, child: [] }, { tag: "line", attr: { x1: "22", x2: "16", y1: "9", y2: "15" }, child: [] }, { tag: "line", attr: { x1: "16", x2: "22", y1: "9", y2: "15" }, child: [] }] })(t2);
  }
  function s(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" }, child: [] }, { tag: "path", attr: { d: "M16 9a5 5 0 0 1 0 6" }, child: [] }, { tag: "path", attr: { d: "M19.364 18.364a9 9 0 0 0 0-12.728" }, child: [] }] })(t2);
  }
  function l(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" }, child: [] }, { tag: "path", attr: { d: "M16 9a5 5 0 0 1 0 6" }, child: [] }] })(t2);
  }
  function u(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }, child: [] }, { tag: "circle", attr: { cx: "9", cy: "7", r: "4" }, child: [] }, { tag: "path", attr: { d: "M22 21v-2a4 4 0 0 0-3-3.87" }, child: [] }, { tag: "path", attr: { d: "M16 3.13a4 4 0 0 1 0 7.75" }, child: [] }] })(t2);
  }
  function c(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" }, child: [] }, { tag: "circle", attr: { cx: "12", cy: "7", r: "4" }, child: [] }] })(t2);
  }
  function d(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }, child: [] }, { tag: "circle", attr: { cx: "9", cy: "7", r: "4" }, child: [] }, { tag: "line", attr: { x1: "22", x2: "16", y1: "11", y2: "11" }, child: [] }] })(t2);
  }
  function h(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M9 14 4 9l5-5" }, child: [] }, { tag: "path", attr: { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11" }, child: [] }] })(t2);
  }
  function f(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "polyline", attr: { points: "4 7 4 4 20 4 20 7" }, child: [] }, { tag: "line", attr: { x1: "9", x2: "15", y1: "20", y2: "20" }, child: [] }, { tag: "line", attr: { x1: "12", x2: "12", y1: "4", y2: "20" }, child: [] }] })(t2);
  }
  function p(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "rect", attr: { width: "20", height: "15", x: "2", y: "7", rx: "2", ry: "2" }, child: [] }, { tag: "polyline", attr: { points: "17 2 12 7 7 2" }, child: [] }] })(t2);
  }
  function g(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M3 6h18" }, child: [] }, { tag: "path", attr: { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" }, child: [] }, { tag: "path", attr: { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" }, child: [] }, { tag: "line", attr: { x1: "10", x2: "10", y1: "11", y2: "17" }, child: [] }, { tag: "line", attr: { x1: "14", x2: "14", y1: "11", y2: "17" }, child: [] }] })(t2);
  }
  function m(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "line", attr: { x1: "10", x2: "14", y1: "2", y2: "2" }, child: [] }, { tag: "line", attr: { x1: "12", x2: "15", y1: "14", y2: "11" }, child: [] }, { tag: "circle", attr: { cx: "12", cy: "14", r: "8" }, child: [] }] })(t2);
  }
  function v(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "rect", attr: { width: "20", height: "6", x: "2", y: "4", rx: "2" }, child: [] }, { tag: "rect", attr: { width: "20", height: "6", x: "2", y: "14", rx: "2" }, child: [] }] })(t2);
  }
  function y(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "rect", attr: { width: "18", height: "18", x: "3", y: "3", rx: "2" }, child: [] }] })(t2);
  }
  function b(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "rect", attr: { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2" }, child: [] }, { tag: "path", attr: { d: "M12 18h.01" }, child: [] }] })(t2);
  }
  function x(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "line", attr: { x1: "21", x2: "14", y1: "4", y2: "4" }, child: [] }, { tag: "line", attr: { x1: "10", x2: "3", y1: "4", y2: "4" }, child: [] }, { tag: "line", attr: { x1: "21", x2: "12", y1: "12", y2: "12" }, child: [] }, { tag: "line", attr: { x1: "8", x2: "3", y1: "12", y2: "12" }, child: [] }, { tag: "line", attr: { x1: "21", x2: "16", y1: "20", y2: "20" }, child: [] }, { tag: "line", attr: { x1: "12", x2: "3", y1: "20", y2: "20" }, child: [] }, { tag: "line", attr: { x1: "14", x2: "14", y1: "2", y2: "6" }, child: [] }, { tag: "line", attr: { x1: "8", x2: "8", y1: "10", y2: "14" }, child: [] }, { tag: "line", attr: { x1: "16", x2: "16", y1: "18", y2: "22" }, child: [] }] })(t2);
  }
  function w(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "polygon", attr: { points: "5 4 15 12 5 20 5 4" }, child: [] }, { tag: "line", attr: { x1: "19", x2: "19", y1: "5", y2: "19" }, child: [] }] })(t2);
  }
  function k(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "polygon", attr: { points: "19 20 9 12 19 4 19 20" }, child: [] }, { tag: "line", attr: { x1: "5", x2: "5", y1: "19", y2: "5" }, child: [] }] })(t2);
  }
  function C(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M2 20h.01" }, child: [] }, { tag: "path", attr: { d: "M7 20v-4" }, child: [] }, { tag: "path", attr: { d: "M12 20v-8" }, child: [] }, { tag: "path", attr: { d: "M17 20V8" }, child: [] }] })(t2);
  }
  function S(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "m18 14 4 4-4 4" }, child: [] }, { tag: "path", attr: { d: "m18 2 4 4-4 4" }, child: [] }, { tag: "path", attr: { d: "M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22" }, child: [] }, { tag: "path", attr: { d: "M2 6h1.972a4 4 0 0 1 3.6 2.2" }, child: [] }, { tag: "path", attr: { d: "M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45" }, child: [] }] })(t2);
  }
  function E(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "circle", attr: { cx: "18", cy: "5", r: "3" }, child: [] }, { tag: "circle", attr: { cx: "6", cy: "12", r: "3" }, child: [] }, { tag: "circle", attr: { cx: "18", cy: "19", r: "3" }, child: [] }, { tag: "line", attr: { x1: "8.59", x2: "15.42", y1: "13.51", y2: "17.49" }, child: [] }, { tag: "line", attr: { x1: "15.41", x2: "8.59", y1: "6.51", y2: "10.49" }, child: [] }] })(t2);
  }
  function M(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" }, child: [] }, { tag: "path", attr: { d: "m21.854 2.147-10.94 10.939" }, child: [] }] })(t2);
  }
  function P(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "circle", attr: { cx: "11", cy: "11", r: "8" }, child: [] }, { tag: "path", attr: { d: "m21 21-4.3-4.3" }, child: [] }] })(t2);
  }
  function R(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" }, child: [] }, { tag: "path", attr: { d: "M21 3v5h-5" }, child: [] }] })(t2);
  }
  function L(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }, child: [] }, { tag: "path", attr: { d: "M3 3v5h5" }, child: [] }] })(t2);
  }
  function T(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "m17 2 4 4-4 4" }, child: [] }, { tag: "path", attr: { d: "M3 11v-1a4 4 0 0 1 4-4h14" }, child: [] }, { tag: "path", attr: { d: "m7 22-4-4 4-4" }, child: [] }, { tag: "path", attr: { d: "M21 13v1a4 4 0 0 1-4 4H3" }, child: [] }] })(t2);
  }
  function A(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "rect", attr: { width: "12", height: "20", x: "6", y: "2", rx: "2" }, child: [] }, { tag: "rect", attr: { width: "20", height: "12", x: "2", y: "6", rx: "2" }, child: [] }] })(t2);
  }
  function j(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "rect", attr: { width: "5", height: "5", x: "3", y: "3", rx: "1" }, child: [] }, { tag: "rect", attr: { width: "5", height: "5", x: "16", y: "3", rx: "1" }, child: [] }, { tag: "rect", attr: { width: "5", height: "5", x: "3", y: "16", rx: "1" }, child: [] }, { tag: "path", attr: { d: "M21 16h-3a2 2 0 0 0-2 2v3" }, child: [] }, { tag: "path", attr: { d: "M21 21v.01" }, child: [] }, { tag: "path", attr: { d: "M12 7v3a2 2 0 0 1-2 2H7" }, child: [] }, { tag: "path", attr: { d: "M3 12h.01" }, child: [] }, { tag: "path", attr: { d: "M12 3h.01" }, child: [] }, { tag: "path", attr: { d: "M12 16v.01" }, child: [] }, { tag: "path", attr: { d: "M16 12h1" }, child: [] }, { tag: "path", attr: { d: "M21 12v.01" }, child: [] }, { tag: "path", attr: { d: "M12 21v-1" }, child: [] }] })(t2);
  }
  function D(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M5 12h14" }, child: [] }, { tag: "path", attr: { d: "M12 5v14" }, child: [] }] })(t2);
  }
  function O(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "polygon", attr: { points: "6 3 20 12 6 21 6 3" }, child: [] }] })(t2);
  }
  function I(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M8 4.5v5H3m-1-6 6 6m13 0v-3c0-1.16-.84-2-2-2h-7m-9 9v2c0 1.05.95 2 2 2h3" }, child: [] }, { tag: "rect", attr: { width: "10", height: "7", x: "12", y: "13.5", ry: "2" }, child: [] }] })(t2);
  }
  function _(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M21 9V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h4" }, child: [] }, { tag: "rect", attr: { width: "10", height: "7", x: "12", y: "13", rx: "2" }, child: [] }] })(t2);
  }
  function F(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" }, child: [] }, { tag: "path", attr: { d: "m15 5 4 4" }, child: [] }] })(t2);
  }
  function B(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "rect", attr: { x: "14", y: "4", width: "4", height: "16", rx: "1" }, child: [] }, { tag: "rect", attr: { x: "6", y: "4", width: "4", height: "16", rx: "1" }, child: [] }] })(t2);
  }
  function V(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "rect", attr: { width: "18", height: "18", x: "3", y: "3", rx: "2" }, child: [] }, { tag: "path", attr: { d: "M3 9h18" }, child: [] }, { tag: "path", attr: { d: "M9 21V9" }, child: [] }] })(t2);
  }
  function z(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "circle", attr: { cx: "13.5", cy: "6.5", r: ".5", fill: "currentColor" }, child: [] }, { tag: "circle", attr: { cx: "17.5", cy: "10.5", r: ".5", fill: "currentColor" }, child: [] }, { tag: "circle", attr: { cx: "8.5", cy: "7.5", r: ".5", fill: "currentColor" }, child: [] }, { tag: "circle", attr: { cx: "6.5", cy: "12.5", r: ".5", fill: "currentColor" }, child: [] }, { tag: "path", attr: { d: "M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" }, child: [] }] })(t2);
  }
  function H(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "rect", attr: { width: "20", height: "14", x: "2", y: "3", rx: "2" }, child: [] }, { tag: "line", attr: { x1: "8", x2: "16", y1: "21", y2: "21" }, child: [] }, { tag: "line", attr: { x1: "12", x2: "12", y1: "17", y2: "21" }, child: [] }] })(t2);
  }
  function N(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M10 7.75a.75.75 0 0 1 1.142-.638l3.664 2.249a.75.75 0 0 1 0 1.278l-3.664 2.25a.75.75 0 0 1-1.142-.64z" }, child: [] }, { tag: "path", attr: { d: "M12 17v4" }, child: [] }, { tag: "path", attr: { d: "M8 21h8" }, child: [] }, { tag: "rect", attr: { x: "2", y: "3", width: "20", height: "14", rx: "2" }, child: [] }] })(t2);
  }
  function U(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M5 12h14" }, child: [] }] })(t2);
  }
  function W(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M8 3v3a2 2 0 0 1-2 2H3" }, child: [] }, { tag: "path", attr: { d: "M21 8h-3a2 2 0 0 1-2-2V3" }, child: [] }, { tag: "path", attr: { d: "M3 16h3a2 2 0 0 1 2 2v3" }, child: [] }, { tag: "path", attr: { d: "M16 21v-3a2 2 0 0 1 2-2h3" }, child: [] }] })(t2);
  }
  function K(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M8 3H5a2 2 0 0 0-2 2v3" }, child: [] }, { tag: "path", attr: { d: "M21 8V5a2 2 0 0 0-2-2h-3" }, child: [] }, { tag: "path", attr: { d: "M3 16v3a2 2 0 0 0 2 2h3" }, child: [] }, { tag: "path", attr: { d: "M16 21h3a2 2 0 0 0 2-2v-3" }, child: [] }] })(t2);
  }
  function $(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" }, child: [] }, { tag: "polyline", attr: { points: "16 17 21 12 16 7" }, child: [] }, { tag: "line", attr: { x1: "21", x2: "9", y1: "12", y2: "12" }, child: [] }] })(t2);
  }
  function G(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "rect", attr: { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2" }, child: [] }, { tag: "path", attr: { d: "M7 11V7a5 5 0 0 1 10 0v4" }, child: [] }] })(t2);
  }
  function q(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M21 12a9 9 0 1 1-6.219-8.56" }, child: [] }] })(t2);
  }
  function Q(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M12 12H3" }, child: [] }, { tag: "path", attr: { d: "M16 6H3" }, child: [] }, { tag: "path", attr: { d: "M12 18H3" }, child: [] }, { tag: "path", attr: { d: "m16 12 5 3-5 3v-6Z" }, child: [] }] })(t2);
  }
  function Z(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M10 12h11" }, child: [] }, { tag: "path", attr: { d: "M10 18h11" }, child: [] }, { tag: "path", attr: { d: "M10 6h11" }, child: [] }, { tag: "path", attr: { d: "M4 10h2" }, child: [] }, { tag: "path", attr: { d: "M4 6h1v4" }, child: [] }, { tag: "path", attr: { d: "M6 18H4c0-1 2-2 2-3s-1-1.5-2-1" }, child: [] }] })(t2);
  }
  function X(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" }, child: [] }, { tag: "path", attr: { d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" }, child: [] }] })(t2);
  }
  function Y(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "rect", attr: { width: "7", height: "7", x: "3", y: "3", rx: "1" }, child: [] }, { tag: "rect", attr: { width: "7", height: "7", x: "14", y: "3", rx: "1" }, child: [] }, { tag: "rect", attr: { width: "7", height: "7", x: "14", y: "14", rx: "1" }, child: [] }, { tag: "rect", attr: { width: "7", height: "7", x: "3", y: "14", rx: "1" }, child: [] }] })(t2);
  }
  function J(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" }, child: [] }, { tag: "path", attr: { d: "m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" }, child: [] }, { tag: "path", attr: { d: "m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" }, child: [] }] })(t2);
  }
  function tt(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M10 8h.01" }, child: [] }, { tag: "path", attr: { d: "M12 12h.01" }, child: [] }, { tag: "path", attr: { d: "M14 8h.01" }, child: [] }, { tag: "path", attr: { d: "M16 12h.01" }, child: [] }, { tag: "path", attr: { d: "M18 8h.01" }, child: [] }, { tag: "path", attr: { d: "M6 8h.01" }, child: [] }, { tag: "path", attr: { d: "M7 16h10" }, child: [] }, { tag: "path", attr: { d: "M8 12h.01" }, child: [] }, { tag: "rect", attr: { width: "20", height: "16", x: "2", y: "4", rx: "2" }, child: [] }] })(t2);
  }
  function te(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "circle", attr: { cx: "12", cy: "12", r: "10" }, child: [] }, { tag: "path", attr: { d: "M12 16v-4" }, child: [] }, { tag: "path", attr: { d: "M12 8h.01" }, child: [] }] })(t2);
  }
  function tr(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" }, child: [] }] })(t2);
  }
  function tn(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "m12 14 4-4" }, child: [] }, { tag: "path", attr: { d: "M3.34 19a10 10 0 1 1 17.32 0" }, child: [] }] })(t2);
  }
  function ti(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M7 2h10" }, child: [] }, { tag: "path", attr: { d: "M5 6h14" }, child: [] }, { tag: "rect", attr: { width: "18", height: "12", x: "3", y: "10", rx: "2" }, child: [] }] })(t2);
  }
  function to(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }, child: [] }, { tag: "path", attr: { d: "M14 2v4a2 2 0 0 0 2 2h4" }, child: [] }, { tag: "path", attr: { d: "M9 15h6" }, child: [] }, { tag: "path", attr: { d: "M12 18v-6" }, child: [] }] })(t2);
  }
  function ta(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "polygon", attr: { points: "13 19 22 12 13 5 13 19" }, child: [] }, { tag: "polygon", attr: { points: "2 19 11 12 2 5 2 19" }, child: [] }] })(t2);
  }
  function ts(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" }, child: [] }, { tag: "circle", attr: { cx: "12", cy: "12", r: "3" }, child: [] }] })(t2);
  }
  function tl(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "m15 18-.722-3.25" }, child: [] }, { tag: "path", attr: { d: "M2 8a10.645 10.645 0 0 0 20 0" }, child: [] }, { tag: "path", attr: { d: "m20 15-1.726-2.05" }, child: [] }, { tag: "path", attr: { d: "m4 15 1.726-2.05" }, child: [] }, { tag: "path", attr: { d: "m9 18 .722-3.25" }, child: [] }] })(t2);
  }
  function tu(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M15 3h6v6" }, child: [] }, { tag: "path", attr: { d: "M10 14 21 3" }, child: [] }, { tag: "path", attr: { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" }, child: [] }] })(t2);
  }
  function tc(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "circle", attr: { cx: "12", cy: "12", r: "1" }, child: [] }, { tag: "circle", attr: { cx: "12", cy: "5", r: "1" }, child: [] }, { tag: "circle", attr: { cx: "12", cy: "19", r: "1" }, child: [] }] })(t2);
  }
  function td(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0" }, child: [] }, { tag: "path", attr: { d: "M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4" }, child: [] }] })(t2);
  }
  function th(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }, child: [] }, { tag: "polyline", attr: { points: "7 10 12 15 17 10" }, child: [] }, { tag: "line", attr: { x1: "12", x2: "12", y1: "15", y2: "3" }, child: [] }] })(t2);
  }
  function tf(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "ellipse", attr: { cx: "12", cy: "5", rx: "9", ry: "3" }, child: [] }, { tag: "path", attr: { d: "M3 5V19A9 3 0 0 0 21 19V5" }, child: [] }, { tag: "path", attr: { d: "M3 12A9 3 0 0 0 21 12" }, child: [] }] })(t2);
  }
  function tp(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M6 2v14a2 2 0 0 0 2 2h14" }, child: [] }, { tag: "path", attr: { d: "M18 22V8a2 2 0 0 0-2-2H2" }, child: [] }] })(t2);
  }
  function tg(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "rect", attr: { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2" }, child: [] }, { tag: "path", attr: { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" }, child: [] }] })(t2);
  }
  function tm(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "circle", attr: { cx: "12", cy: "12", r: "10" }, child: [] }, { tag: "polygon", attr: { points: "10 8 16 12 10 16 10 8" }, child: [] }] })(t2);
  }
  function tv(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "circle", attr: { cx: "12", cy: "12", r: "10" }, child: [] }, { tag: "path", attr: { d: "M8 12h8" }, child: [] }, { tag: "path", attr: { d: "m12 16 4-4-4-4" }, child: [] }] })(t2);
  }
  function ty(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "circle", attr: { cx: "12", cy: "12", r: "10" }, child: [] }, { tag: "path", attr: { d: "M16 12H8" }, child: [] }, { tag: "path", attr: { d: "m12 8-4 4 4 4" }, child: [] }] })(t2);
  }
  function tb(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "m18 15-6-6-6 6" }, child: [] }] })(t2);
  }
  function tx(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "m9 18 6-6-6-6" }, child: [] }] })(t2);
  }
  function tw(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "m15 18-6-6 6-6" }, child: [] }] })(t2);
  }
  function tk(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "m6 9 6 6 6-6" }, child: [] }] })(t2);
  }
  function tC(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M20 6 9 17l-5-5" }, child: [] }] })(t2);
  }
  function tS(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M2 8V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6" }, child: [] }, { tag: "path", attr: { d: "M2 12a9 9 0 0 1 8 8" }, child: [] }, { tag: "path", attr: { d: "M2 16a5 5 0 0 1 4 4" }, child: [] }, { tag: "line", attr: { x1: "2", x2: "2.01", y1: "20", y2: "20" }, child: [] }] })(t2);
  }
  function tE(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "rect", attr: { width: "18", height: "14", x: "3", y: "5", rx: "2", ry: "2" }, child: [] }, { tag: "path", attr: { d: "M7 15h4M15 15h2M7 11h2M13 11h4" }, child: [] }] })(t2);
  }
  function tM(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M10.5 5H19a2 2 0 0 1 2 2v8.5" }, child: [] }, { tag: "path", attr: { d: "M17 11h-.5" }, child: [] }, { tag: "path", attr: { d: "M19 19H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2" }, child: [] }, { tag: "path", attr: { d: "m2 2 20 20" }, child: [] }, { tag: "path", attr: { d: "M7 11h4" }, child: [] }, { tag: "path", attr: { d: "M7 15h2.5" }, child: [] }] })(t2);
  }
  function tP(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M2 10v3" }, child: [] }, { tag: "path", attr: { d: "M6 6v11" }, child: [] }, { tag: "path", attr: { d: "M10 3v18" }, child: [] }, { tag: "path", attr: { d: "M14 8v7" }, child: [] }, { tag: "path", attr: { d: "M18 5v13" }, child: [] }, { tag: "path", attr: { d: "M22 10v3" }, child: [] }] })(t2);
  }
  function tR(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "m5 12 7-7 7 7" }, child: [] }, { tag: "path", attr: { d: "M12 19V5" }, child: [] }] })(t2);
  }
  function tL(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "m3 8 4-4 4 4" }, child: [] }, { tag: "path", attr: { d: "M7 4v16" }, child: [] }, { tag: "path", attr: { d: "M11 12h4" }, child: [] }, { tag: "path", attr: { d: "M11 16h7" }, child: [] }, { tag: "path", attr: { d: "M11 20h10" }, child: [] }] })(t2);
  }
  function tT(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "m12 19-7-7 7-7" }, child: [] }, { tag: "path", attr: { d: "M19 12H5" }, child: [] }] })(t2);
  }
  function tA(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M12 5v14" }, child: [] }, { tag: "path", attr: { d: "m19 12-7 7-7-7" }, child: [] }] })(t2);
  }
  function tj(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "m3 16 4 4 4-4" }, child: [] }, { tag: "path", attr: { d: "M7 20V4" }, child: [] }, { tag: "path", attr: { d: "M11 4h10" }, child: [] }, { tag: "path", attr: { d: "M11 8h7" }, child: [] }, { tag: "path", attr: { d: "M11 12h4" }, child: [] }] })(t2);
  }
  function tD(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "rect", attr: { x: "2", y: "4", width: "20", height: "16", rx: "2" }, child: [] }, { tag: "path", attr: { d: "M10 4v4" }, child: [] }, { tag: "path", attr: { d: "M2 8h20" }, child: [] }, { tag: "path", attr: { d: "M6 4v4" }, child: [] }] })(t2);
  }
  function tO(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, child: [{ tag: "path", attr: { d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" }, child: [] }] })(t2);
  }
  r.d(e, { $AG: () => ti, $G0: () => tg, AJ$: () => O, Bt4: () => _, Cd7: () => tL, FSR: () => b, FY8: () => tn, Fnz: () => tl, Fqr: () => tE, GPF: () => X, GYQ: () => p, H6t: () => F, HhW: () => tS, I4m: () => U, Inx: () => K, Juj: () => y, L4z: () => tO, L6g: () => tj, Lx0: () => G, MD9: () => H, MO8: () => te, MmG: () => u, Mst: () => g, Oz0: () => th, P7M: () => A, Qv8: () => M, SXS: () => i, TdP: () => tu, TeN: () => v, UUB: () => N, Ubi: () => tm, UmZ: () => C, V0p: () => ta, VkU: () => tD, W$T: () => w, W1j: () => tM, WLc: () => W, Wvp: () => f, ZN1: () => Z, ZQS: () => Q, ZT8: () => ts, ZZj: () => d, ZdT: () => tf, ZkX: () => z, _rf: () => D, aGf: () => j, aPL: () => tR, aY$: () => tp, b2r: () => I, bTr: () => T, bWB: () => tc, exc: () => s, f5q: () => E, fkC: () => m, gXU: () => Y, hjC: () => tP, hoy: () => q, i84: () => tw, iBT: () => k, kyI: () => h, l$p: () => l, lfb: () => tA, mDR: () => tr, pmW: () => c, qW5: () => L, qbB: () => P, qwm: () => B, sRF: () => a, sVv: () => x, sk9: () => tC, tXg: () => o, tfA: () => tv, tzj: () => S, ucQ: () => tb, ueG: () => $, v9d: () => V, vAB: () => R, wTn: () => J, waz: () => td, wwB: () => tT, xCi: () => tx, xjf: () => tt, yAK: () => to, yNv: () => ty, zrT: () => tk });
}, oTJ(t, e, r) {
  var n = r("nt");
  function i(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 256 256", fill: "currentColor" }, child: [{ tag: "path", attr: { d: "M228.23,134.69,84.15,222.81A8,8,0,0,1,72,216.12V39.88a8,8,0,0,1,12.15-6.69l144.08,88.12A7.82,7.82,0,0,1,228.23,134.69Z", opacity: "0.2" }, child: [] }, { tag: "path", attr: { d: "M232.4,114.49,88.32,26.35a16,16,0,0,0-16.2-.3A15.86,15.86,0,0,0,64,39.87V216.13A15.94,15.94,0,0,0,80,232a16.07,16.07,0,0,0,8.36-2.35L232.4,141.51a15.81,15.81,0,0,0,0-27ZM80,215.94V40l143.83,88Z" }, child: [] }] })(t2);
  }
  function o(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 256 256", fill: "currentColor" }, child: [{ tag: "path", attr: { d: "M208,48V208a8,8,0,0,1-8,8H160a8,8,0,0,1-8-8V48a8,8,0,0,1,8-8h40A8,8,0,0,1,208,48ZM96,40H56a8,8,0,0,0-8,8V208a8,8,0,0,0,8,8H96a8,8,0,0,0,8-8V48A8,8,0,0,0,96,40Z", opacity: "0.2" }, child: [] }, { tag: "path", attr: { d: "M200,32H160a16,16,0,0,0-16,16V208a16,16,0,0,0,16,16h40a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm0,176H160V48h40ZM96,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V48A16,16,0,0,0,96,32Zm0,176H56V48H96Z" }, child: [] }] })(t2);
  }
  r.d(e, { IrE: () => i, olp: () => o });
}, WM(t, e, r) {
  var n = r("nt");
  function i(t2) {
    return (0, n.k5)({ tag: "svg", attr: { role: "img", viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "m15.082 15.107-.73-.73 9.578-9.583a4.499 4.499 0 0 0-.115-.575L13.662 14.382l1.08 1.08-.73.73-1.81-1.81L23.422 3.144c-.075-.15-.155-.3-.25-.44L11.508 14.377l2.154 2.155-.73.73-7.193-7.199.73-.73 4.309 4.31L22.546 1.86A5.618 5.618 0 0 0 18.362 0H5.635A5.637 5.637 0 0 0 0 5.634V18.37A5.632 5.632 0 0 0 5.635 24h12.732C21.477 24 24 21.48 24 18.37V6.19l-8.913 8.918zm-4.314-2.155L6.814 8.988l.73-.73 3.954 3.96zm1.075-1.084-3.954-3.96.73-.73 3.959 3.96zm9.853 5.688a4.141 4.141 0 0 1-4.14 4.14H6.438a4.144 4.144 0 0 1-4.139-4.14V6.438A4.141 4.141 0 0 1 6.44 2.3h10.387v1.04H6.438c-1.71 0-3.099 1.39-3.099 3.1V17.55c0 1.71 1.39 3.105 3.1 3.105h11.117c1.71 0 3.1-1.395 3.1-3.105v-1.754h1.04v1.754z" }, child: [] }] })(t2);
  }
  function o(t2) {
    return (0, n.k5)({ tag: "svg", attr: { role: "img", viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M6.62 12a2.291 2.291 0 0 1 2.292-2.295h-.013A2.291 2.291 0 0 1 11.189 12a2.291 2.291 0 0 1-2.29 2.291h.013A2.291 2.291 0 0 1 6.62 12zm10.72-4.062h4.266a2.291 2.291 0 0 0 2.29-2.291 2.291 2.291 0 0 0-2.29-2.296H17.34a2.291 2.291 0 0 0-2.291 2.296 2.291 2.291 0 0 0 2.29 2.29zM2.688 20.645h8.285a2.291 2.291 0 0 0 2.291-2.292 2.291 2.291 0 0 0-2.29-2.295H2.687a2.291 2.291 0 0 0-2.291 2.295 2.291 2.291 0 0 0 2.29 2.292zm10.881-6.354h.81l1.894-4.586H15.19l-1.154 3.008h-.013l-1.135-3.008h-1.154zm4.208 0h1.011V9.705h-1.011zm2.878 0h3.235v-.93h-2.223v-.933h1.99v-.934h-1.99v-.855h2.107v-.934h-3.112zM1.31 7.941h1.01V4.247h1.31v-.895H0v.895h1.31zm3.747 0h1.011V5.959h1.958v1.984h1.011v-4.59h-1.01v1.711H6.061V3.351H5.057zm5.348 0h3.242v-.933H11.41v-.934h1.99v-.933h-1.99v-.856h2.107v-.934h-3.112zM.162 14.296h1.005v-3.52h.013l1.167 3.52h.765l1.206-3.52h.013v3.52h1.011v-4.59H3.82L2.755 12.7h-.013L1.686 9.705H.156zm14.534 6.353h1.641a3.188 3.188 0 0 0 .98-.149 2.531 2.531 0 0 0 .824-.437 2.123 2.123 0 0 0 .567-.713 2.193 2.193 0 0 0 .223-.983 2.399 2.399 0 0 0-.218-1.07 1.958 1.958 0 0 0-.586-.716 2.405 2.405 0 0 0-.873-.392 4.349 4.349 0 0 0-1.046-.13h-1.519zm1.013-3.656h.596a2.26 2.26 0 0 1 .606.08 1.514 1.514 0 0 1 .503.244 1.167 1.167 0 0 1 .34.412 1.28 1.28 0 0 1 .13.587 1.546 1.546 0 0 1-.13.658 1.127 1.127 0 0 1-.347.433 1.41 1.41 0 0 1-.518.238 2.797 2.797 0 0 1-.649.07h-.538zm4.686 3.656h1.88a2.997 2.997 0 0 0 .613-.064 1.735 1.735 0 0 0 .554-.214 1.221 1.221 0 0 0 .402-.39 1.105 1.105 0 0 0 .155-.606 1.188 1.188 0 0 0-.071-.415 1.01 1.01 0 0 0-.204-.34 1.087 1.087 0 0 0-.317-.24 1.297 1.297 0 0 0-.413-.13v-.012a1.203 1.203 0 0 0 .575-.366.962.962 0 0 0 .216-.648 1.081 1.081 0 0 0-.149-.603 1.022 1.022 0 0 0-.389-.354 1.673 1.673 0 0 0-.54-.169 4.463 4.463 0 0 0-.6-.041h-1.712zm1.011-3.734h.687a1.4 1.4 0 0 1 .24.022.748.748 0 0 1 .22.075.432.432 0 0 1 .16.147.418.418 0 0 1 .061.236.47.47 0 0 1-.055.233.433.433 0 0 1-.146.156.62.62 0 0 1-.204.084 1.058 1.058 0 0 1-.23.026h-.745zm0 1.835h.765a1.96 1.96 0 0 1 .266.02 1.015 1.015 0 0 1 .26.07.519.519 0 0 1 .204.152.406.406 0 0 1 .08.26.481.481 0 0 1-.06.253.519.519 0 0 1-.16.168.62.62 0 0 1-.217.09 1.155 1.155 0 0 1-.237.027H21.4z" }, child: [] }] })(t2);
  }
  function a(t2) {
    return (0, n.k5)({ tag: "svg", attr: { role: "img", viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M14.921 6.479c-.82 0-3.683 0-4.947 3.156-.662 1.652-.986 4.812.876 7.886l1.934-1.41s-.767-1.095-1.083-3.191h2.897l.022 3.19h2.604V8.835h-2.581v2.043l-2.46-.023s.413-2.408 2.877-2.336h2.454l-.572-2.04ZM0 6.528v9.624h2.348v-5.84l2.031 2.664 2.047-2.652v5.828h2.336V6.528H6.437L4.368 9.474 2.31 6.528Zm18.447.022v9.583h5.022L24 14.09h-3.232V6.55Z" }, child: [] }] })(t2);
  }
  function s(t2) {
    return (0, n.k5)({ tag: "svg", attr: { role: "img", viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M11.351 2.715c-2.7 0-4.986.025-6.83.26C2.078 3.285 0 5.154 0 8.61c0 3.506.182 6.13 1.585 8.493 1.584 2.701 4.233 4.182 7.662 4.182h.83c4.209 0 6.494-2.234 7.637-4a9.5 9.5 0 0 0 1.091-2.338C21.792 14.688 24 12.22 24 9.208v-.415c0-3.247-2.13-5.507-5.792-5.87-1.558-.156-2.65-.208-6.857-.208m0 1.947c4.208 0 5.09.052 6.571.182 2.624.311 4.13 1.584 4.13 4v.39c0 2.156-1.792 3.844-3.87 3.844h-.935l-.156.649c-.208 1.013-.597 1.818-1.039 2.546-.909 1.428-2.545 3.064-5.922 3.064h-.805c-2.571 0-4.831-.883-6.078-3.195-1.09-2-1.298-4.155-1.298-7.506 0-2.181.857-3.402 3.012-3.714 1.533-.233 3.559-.26 6.39-.26m6.547 2.287c-.416 0-.65.234-.65.546v2.935c0 .311.234.545.65.545 1.324 0 2.051-.754 2.051-2s-.727-2.026-2.052-2.026m-10.39.182c-1.818 0-3.013 1.48-3.013 3.142 0 1.533.858 2.857 1.949 3.897.727.701 1.87 1.429 2.649 1.896a1.47 1.47 0 0 0 1.507 0c.78-.467 1.922-1.195 2.623-1.896 1.117-1.039 1.974-2.364 1.974-3.897 0-1.662-1.247-3.142-3.039-3.142-1.065 0-1.792.545-2.338 1.298-.493-.753-1.246-1.298-2.312-1.298" }, child: [] }] })(t2);
  }
  function l(t2) {
    return (0, n.k5)({ tag: "svg", attr: { role: "img", viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M1.429 5.441a12.478 12.478 0 0 0 1.916 2.056c.011.011.022.011.022.022.452.387 1.313.947 1.937 1.173 0 0 3.886 1.496 4.091 1.582a1.4 1.4 0 0 0 .237.075.694.694 0 0 0 .808-.549c.011-.065.022-.172.022-.248V5.161c.011-.667-.205-1.679-.398-2.239 0-.011-.011-.022-.011-.032A11.979 11.979 0 0 0 8.824.36L8.781.285a.697.697 0 0 0-.958-.162c-.054.032-.086.075-.129.119L7.608.36a4.743 4.743 0 0 0-.786 3.412 8.212 8.212 0 0 0-.775.463c-.043.032-.42.291-.71.56A4.803 4.803 0 0 0 1.87 4.3c-.043.011-.097.021-.14.032-.054.022-.107.043-.151.076a.702.702 0 0 0-.193.958l.043.075zM8.222 1.07c.366.614.678 1.249.925 1.917-.495.086-.98.215-1.453.388a3.918 3.918 0 0 1 .528-2.305zM4.658 5.463a7.467 7.467 0 0 0-.893 1.216 11.68 11.68 0 0 1-1.453-1.55 3.825 3.825 0 0 1 2.346.334zm13.048-.302a7.673 7.673 0 0 0-2.347-.474 7.583 7.583 0 0 0-3.811.818l-.215.108v3.918c0 .054 0 .258-.032.431a1.535 1.535 0 0 1-.646.98 1.545 1.545 0 0 1-1.152.247 2.618 2.618 0 0 1-.409-.118 747.6 747.6 0 0 1-3.402-1.313 8.9 8.9 0 0 0-.323-.129 30.597 30.597 0 0 0-3.822 3.832l-.075.086a.698.698 0 0 0 .538 1.098.676.676 0 0 0 .42-.118c.011-.011.022-.022.043-.032 1.313-.947 2.756-1.712 4.284-2.325a.7.7 0 0 1 .818.13.704.704 0 0 1 .054.915l-.237.388a20.277 20.277 0 0 0-1.97 4.306l-.032.129a.646.646 0 0 0 .108.538.713.713 0 0 0 .549.301.657.657 0 0 0 .42-.118c.054-.043.108-.086.151-.14l.043-.065a18.95 18.95 0 0 1 1.765-2.153 20.156 20.156 0 0 1 10.797-6.018c.032-.011.065-.011.097-.011.237.011.42.215.409.452a.424.424 0 0 1-.344.398c-3.908.829-10.948 5.469-8.483 12.208.043.108.075.172.129.269a.71.71 0 0 0 .538.301.742.742 0 0 0 .657-.398c.398-.754 1.152-1.593 3.326-2.497 6.061-2.508 7.062-6.093 7.17-8.364v-.129a7.716 7.716 0 0 0-5.016-7.451zm-6.083 17.762c-.56-1.669-.506-3.283.151-4.823 1.26 2.035 3.456 2.207 3.456 2.207-2.25.937-3.133 1.863-3.607 2.616z" }, child: [] }] })(t2);
  }
  function u(t2) {
    return (0, n.k5)({ tag: "svg", attr: { role: "img", viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M22.3781 0H1.6218C.7411.0583.0587.7437.0018 1.5953l-.001 20.783c.0585.8761.7125 1.543 1.5559 1.6191A.337.337 0 0 0 1.6016 24h20.7971a.4579.4579 0 0 0 .0437-.002c.8727-.0768 1.5568-.8271 1.5568-1.7085V1.7098c0-.8914-.696-1.6416-1.584-1.7078A.3294.3294 0 0 0 22.3781 0zm0 .496a1.2144 1.2144 0 0 1 1.1252 1.2139v20.5797c0 .6377-.4875 1.1602-1.1045 1.2145H1.6016c-.5967-.0543-1.0645-.5297-1.1053-1.1258V1.6284C.5371 1.0185 1.0184.5364 1.6217.496h20.7564zM4.7954 8.2603v7.3636H2.8899V8.2603h1.9055zm6.5367 0v7.3636H9.6707v-4.9704l-.6711 4.9704H7.813l-.6986-4.8618-.0066 4.8618h-1.668V8.2603h2.468c.0748.4476.1492.9694.2307 1.5734l.2712 1.8713.4407-3.4447h2.4817zm2.9772 1.3289c.0742.0404.122.108.1417.2034.0279.0953.0345.3118.0345.6442v2.8548c0 .4881-.0345.7867-.0955.8954-.0609.1152-.2304.1695-.5018.1695V9.5211c.204 0 .3457.0205.4211.0681zm-.0211 6.0347c.4543 0 .8006-.0265 1.0245-.0742.2304-.0477.4204-.1357.5694-.2648.1556-.1218.2642-.298.3251-.5219.0611-.2238.1021-.6648.1021-1.3224v-2.5832c0-.6986-.0271-1.1668-.0742-1.4039-.041-.237-.1431-.4543-.3126-.6437-.1695-.1973-.4198-.3324-.7456-.421-.3191-.0808-.8542-.1285-1.7694-.1285h-1.4244v7.3636h2.3051zm5.14-1.7827c0 .3523-.0199.5762-.0544.6708-.033.0947-.1894.1424-.3046.1424-.1086 0-.19-.0477-.2238-.1351-.041-.0887-.0609-.2986-.0609-.6238v-1.9469c0-.3324.0199-.5423.0543-.6237.0338-.0808.1086-.122.2171-.122.1153 0 .2709.0412.3114.1425.041.0947.0609.2986.0609.6032v1.8926zm-2.4747-5.5809v7.3636h1.7157l.1152-.4675c.1556.1894.3251.3324.5152.4271.1828.0881.4608.1357.678.1357.3047 0 .5629-.0748.7802-.237.2165-.1562.3589-.3462.4198-.5628.0543-.2173.0887-.543.0887-.9841v-2.0675c0-.4409-.0139-.7324-.0344-.8681-.0199-.1357-.0742-.2781-.1695-.4204-.1021-.1425-.2437-.251-.4272-.3325-.1834-.0742-.3999-.1152-.6576-.1152-.2172 0-.4952.0477-.6846.1285-.1835.0887-.353.2238-.5086.4007V8.2603h-1.8309z" }, child: [] }] })(t2);
  }
  function c(t2) {
    return (0, n.k5)({ tag: "svg", attr: { role: "img", viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M17.625 1.499c-2.32 0-4.354 1.203-5.625 3.03-1.271-1.827-3.305-3.03-5.625-3.03C3.129 1.499 0 4.253 0 8.249c0 4.275 3.068 7.847 5.828 10.227a33.14 33.14 0 0 0 5.616 3.876l.028.017.008.003-.001.003c.163.085.342.126.521.125.179.001.358-.041.521-.125l-.001-.003.008-.003.028-.017a33.14 33.14 0 0 0 5.616-3.876C20.932 16.096 24 12.524 24 8.249c0-3.996-3.129-6.75-6.375-6.75zm-.919 15.275a30.766 30.766 0 0 1-4.703 3.316l-.004-.002-.004.002a30.955 30.955 0 0 1-4.703-3.316c-2.677-2.307-5.047-5.298-5.047-8.523 0-2.754 2.121-4.5 4.125-4.5 2.06 0 3.914 1.479 4.544 3.684.143.495.596.797 1.086.796.49.001.943-.302 1.085-.796.63-2.205 2.484-3.684 4.544-3.684 2.004 0 4.125 1.746 4.125 4.5 0 3.225-2.37 6.216-5.048 8.523z" }, child: [] }] })(t2);
  }
  function d(t2) {
    return (0, n.k5)({ tag: "svg", attr: { role: "img", viewBox: "0 0 24 24" }, child: [{ tag: "path", attr: { d: "M24 17.53v2.421c0 .71-.391 1.101-1.1 1.101h-5l-.057-.165L11.84 3.736c.106-.502.46-.788 1.053-.788h2.422c.71 0 1.1.391 1.1 1.1v12.38H22.9c.71 0 1.1.392 1.1 1.101zM11.034 2.947l6.337 18.104h-4.918l-1.052-3.131H6.019l-1.077 3.131H0L6.361 2.948h4.673zm-.66 10.96-1.69-5.014-1.541 5.015h3.23z" }, child: [] }] })(t2);
  }
  r.d(e, { EjM: () => a, J3g: () => l, OnT: () => s, ZU4: () => i, Zak: () => c, nnV: () => u, vFL: () => d, vPn: () => o });
}, bp(t, e, r) {
  var n = r("nt");
  function i(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 16 16", fill: "currentColor" }, child: [{ tag: "path", attr: { d: "M11 4C11 4.55228 11.4477 5 12 5H13.5C13.7761 5 14 5.22386 14 5.5C14 5.77614 13.7761 6 13.5 6H12C10.8954 6 10 5.10457 10 4V2.5C10 2.22386 10.2239 2 10.5 2C10.7761 2 11 2.22386 11 2.5V4ZM11 12C11 11.4477 11.4477 11 12 11H13.5C13.7761 11 14 10.7761 14 10.5C14 10.2239 13.7761 10 13.5 10H12C10.8954 10 10 10.8954 10 12V13.5C10 13.7761 10.2239 14 10.5 14C10.7761 14 11 13.7761 11 13.5V12ZM4 11C4.55228 11 5 11.4477 5 12V13.5C5 13.7761 5.22386 14 5.5 14C5.77614 14 6 13.7761 6 13.5V12C6 10.8954 5.10457 10 4 10H2.5C2.22386 10 2 10.2239 2 10.5C2 10.7761 2.22386 11 2.5 11H4ZM5 4C5 4.55228 4.55228 5 4 5H2.5C2.22386 5 2 5.22386 2 5.5C2 5.77614 2.22386 6 2.5 6H4C5.10457 6 6 5.10457 6 4V2.5C6 2.22386 5.77614 2 5.5 2C5.22386 2 5 2.22386 5 2.5V4Z" }, child: [] }] })(t2);
  }
  function o(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 16 16", fill: "currentColor" }, child: [{ tag: "path", attr: { d: "M5.08496 4C5.29088 3.4174 5.8465 3 6.49961 3H9.99961C11.6565 3 12.9996 4.34315 12.9996 6V9.5C12.9996 10.1531 12.5822 10.7087 11.9996 10.9146V6C11.9996 4.89543 11.1042 4 9.99961 4H5.08496ZM4.5 5H9.5C10.3284 5 11 5.67157 11 6.5V11.5C11 12.3284 10.3284 13 9.5 13H4.5C3.67157 13 3 12.3284 3 11.5V6.5C3 5.67157 3.67157 5 4.5 5ZM4.5 6C4.22386 6 4 6.22386 4 6.5V11.5C4 11.7761 4.22386 12 4.5 12H9.5C9.77614 12 10 11.7761 10 11.5V6.5C10 6.22386 9.77614 6 9.5 6H4.5Z" }, child: [] }] })(t2);
  }
  function a(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 16 16", fill: "currentColor" }, child: [{ tag: "path", attr: { d: "M3 7.5C3 7.22386 3.22386 7 3.5 7H12.5C12.7761 7 13 7.22386 13 7.5C13 7.77614 12.7761 8 12.5 8H3.5C3.22386 8 3 7.77614 3 7.5Z" }, child: [] }] })(t2);
  }
  function s(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 16 16", fill: "currentColor" }, child: [{ tag: "path", attr: { d: "M2 4.5C2 3.11929 3.11929 2 4.5 2H11.5C12.8807 2 14 3.11929 14 4.5V11.5C14 12.8807 12.8807 14 11.5 14H4.5C3.11929 14 2 12.8807 2 11.5V4.5ZM4.5 3C3.67157 3 3 3.67157 3 4.5V11.5C3 12.3284 3.67157 13 4.5 13H11.5C12.3284 13 13 12.3284 13 11.5V4.5C13 3.67157 12.3284 3 11.5 3H4.5Z" }, child: [] }] })(t2);
  }
  function l(t2) {
    return (0, n.k5)({ tag: "svg", attr: { viewBox: "0 0 16 16", fill: "currentColor" }, child: [{ tag: "path", attr: { d: "M2.58859 2.71569L2.64645 2.64645C2.82001 2.47288 3.08944 2.4536 3.28431 2.58859L3.35355 2.64645L8 7.293L12.6464 2.64645C12.8417 2.45118 13.1583 2.45118 13.3536 2.64645C13.5488 2.84171 13.5488 3.15829 13.3536 3.35355L8.707 8L13.3536 12.6464C13.5271 12.82 13.5464 13.0894 13.4114 13.2843L13.3536 13.3536C13.18 13.5271 12.9106 13.5464 12.7157 13.4114L12.6464 13.3536L8 8.707L3.35355 13.3536C3.15829 13.5488 2.84171 13.5488 2.64645 13.3536C2.45118 13.1583 2.45118 12.8417 2.64645 12.6464L7.293 8L2.64645 3.35355C2.47288 3.17999 2.4536 2.91056 2.58859 2.71569L2.64645 2.64645L2.58859 2.71569Z" }, child: [] }] })(t2);
  }
  r.d(e, { LAA: () => s, Pp0: () => a, hvQ: () => l, jLe: () => o, u8u: () => i });
}, Ir(t, e, r) {
  r.d(e, { A: () => Z });
  var n, i, o, a, s, l, u, c = function() {
    return (c = Object.assign || function(t2) {
      for (var e2, r2 = 1, n2 = arguments.length; r2 < n2; r2++)
        for (var i2 in e2 = arguments[r2])
          Object.prototype.hasOwnProperty.call(e2, i2) && (t2[i2] = e2[i2]);
      return t2;
    }).apply(this, arguments);
  };
  function d(t2, e2) {
    var r2 = {};
    for (var n2 in t2)
      Object.prototype.hasOwnProperty.call(t2, n2) && 0 > e2.indexOf(n2) && (r2[n2] = t2[n2]);
    if (null != t2 && "function" == typeof Object.getOwnPropertySymbols)
      for (var i2 = 0, n2 = Object.getOwnPropertySymbols(t2); i2 < n2.length; i2++)
        0 > e2.indexOf(n2[i2]) && Object.prototype.propertyIsEnumerable.call(t2, n2[i2]) && (r2[n2[i2]] = t2[n2[i2]]);
    return r2;
  }
  var h = r("D"), f = "right-scroll-bar-position", p = "width-before-scroll-bar";
  function g(t2, e2) {
    return "function" == typeof t2 ? t2(e2) : t2 && (t2.current = e2), t2;
  }
  var m = "u" > typeof window ? h.useLayoutEffect : h.useEffect, v = /* @__PURE__ */ new WeakMap(), y = (void 0 === n && (n = {}), (void 0 === i && (i = function(t2) {
    return t2;
  }), o = [], a = false, s = { read: function() {
    if (a)
      throw Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
    return o.length ? o[o.length - 1] : null;
  }, useMedium: function(t2) {
    var e2 = i(t2, a);
    return o.push(e2), function() {
      o = o.filter(function(t3) {
        return t3 !== e2;
      });
    };
  }, assignSyncMedium: function(t2) {
    for (a = true; o.length; ) {
      var e2 = o;
      o = [], e2.forEach(t2);
    }
    o = { push: function(e3) {
      return t2(e3);
    }, filter: function() {
      return o;
    } };
  }, assignMedium: function(t2) {
    a = true;
    var e2 = [];
    if (o.length) {
      var r2 = o;
      o = [], r2.forEach(t2), e2 = o;
    }
    var n2 = function() {
      var r3 = e2;
      e2 = [], r3.forEach(t2);
    }, i2 = function() {
      return Promise.resolve().then(n2);
    };
    i2(), o = { push: function(t3) {
      e2.push(t3), i2();
    }, filter: function(t3) {
      return e2 = e2.filter(t3), o;
    } };
  } }).options = c({ async: true, ssr: false }, n), s), b = function() {
  }, x = h.forwardRef(function(t2, e2) {
    var r2, n2, i2, o2, a2 = h.useRef(null), s2 = h.useState({ onScrollCapture: b, onWheelCapture: b, onTouchMoveCapture: b }), l2 = s2[0], u2 = s2[1], f2 = t2.forwardProps, p2 = t2.children, x2 = t2.className, w2 = t2.removeScrollBar, k2 = t2.enabled, C2 = t2.shards, S2 = t2.sideCar, E2 = t2.noRelative, M2 = t2.noIsolation, P2 = t2.inert, R2 = t2.allowPinchZoom, L2 = t2.as, T2 = t2.gapMode, A2 = d(t2, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), j2 = (r2 = [a2, e2], n2 = function(t3) {
      return r2.forEach(function(e3) {
        return g(e3, t3);
      });
    }, (i2 = (0, h.useState)(function() {
      return { value: null, callback: n2, facade: { get current() {
        return i2.value;
      }, set current(t3) {
        var e3 = i2.value;
        e3 !== t3 && (i2.value = t3, i2.callback(t3, e3));
      } } };
    })[0]).callback = n2, o2 = i2.facade, m(function() {
      var t3 = v.get(o2);
      if (t3) {
        var e3 = new Set(t3), n3 = new Set(r2), i3 = o2.current;
        e3.forEach(function(t4) {
          n3.has(t4) || g(t4, null);
        }), n3.forEach(function(t4) {
          e3.has(t4) || g(t4, i3);
        });
      }
      v.set(o2, r2);
    }, [r2]), o2), D2 = c(c({}, A2), l2);
    return h.createElement(h.Fragment, null, k2 && h.createElement(S2, { sideCar: y, removeScrollBar: w2, shards: C2, noRelative: E2, noIsolation: M2, inert: P2, setCallbacks: u2, allowPinchZoom: !!R2, lockRef: a2, gapMode: T2 }), f2 ? h.cloneElement(h.Children.only(p2), c(c({}, D2), { ref: j2 })) : h.createElement(void 0 === L2 ? "div" : L2, c({}, D2, { className: x2, ref: j2 }), p2));
  });
  x.defaultProps = { enabled: true, removeScrollBar: true, inert: false }, x.classNames = { fullWidth: p, zeroRight: f };
  var w = function(t2) {
    var e2 = t2.sideCar, r2 = d(t2, ["sideCar"]);
    if (!e2)
      throw Error("Sidecar: please provide `sideCar` property to import the right car");
    var n2 = e2.read();
    if (!n2)
      throw Error("Sidecar medium not found");
    return h.createElement(n2, c({}, r2));
  };
  w.isSideCarExport = true;
  var k = function() {
    var t2 = 0, e2 = null;
    return { add: function(n2) {
      if (0 == t2 && (e2 = function() {
        if (!document)
          return null;
        var t3 = document.createElement("style");
        t3.type = "text/css";
        var e3 = u || r.nc;
        return e3 && t3.setAttribute("nonce", e3), t3;
      }())) {
        var i2, o2;
        (i2 = e2).styleSheet ? i2.styleSheet.cssText = n2 : i2.appendChild(document.createTextNode(n2)), o2 = e2, (document.head || document.getElementsByTagName("head")[0]).appendChild(o2);
      }
      t2++;
    }, remove: function() {
      --t2 || !e2 || (e2.parentNode && e2.parentNode.removeChild(e2), e2 = null);
    } };
  }, C = function() {
    var t2 = k();
    return function(e2, r2) {
      h.useEffect(function() {
        return t2.add(e2), function() {
          t2.remove();
        };
      }, [e2 && r2]);
    };
  }, S = function() {
    var t2 = C();
    return function(e2) {
      return t2(e2.styles, e2.dynamic), null;
    };
  }, E = { left: 0, top: 0, right: 0, gap: 0 }, M = function(t2) {
    return parseInt(t2 || "", 10) || 0;
  }, P = function(t2) {
    var e2 = window.getComputedStyle(document.body), r2 = e2["padding" === t2 ? "paddingLeft" : "marginLeft"], n2 = e2["padding" === t2 ? "paddingTop" : "marginTop"], i2 = e2["padding" === t2 ? "paddingRight" : "marginRight"];
    return [M(r2), M(n2), M(i2)];
  }, R = function(t2) {
    if (void 0 === t2 && (t2 = "margin"), "u" < typeof window)
      return E;
    var e2 = P(t2), r2 = document.documentElement.clientWidth, n2 = window.innerWidth;
    return { left: e2[0], top: e2[1], right: e2[2], gap: Math.max(0, n2 - r2 + e2[2] - e2[0]) };
  }, L = S(), T = "data-scroll-locked", A = function(t2, e2, r2, n2) {
    var i2 = t2.left, o2 = t2.top, a2 = t2.right, s2 = t2.gap;
    return void 0 === r2 && (r2 = "margin"), "\n  .".concat("with-scroll-bars-hidden", " {\n   overflow: hidden ").concat(n2, ";\n   padding-right: ").concat(s2, "px ").concat(n2, ";\n  }\n  body[").concat(T, "] {\n    overflow: hidden ").concat(n2, ";\n    overscroll-behavior: contain;\n    ").concat([e2 && "position: relative ".concat(n2, ";"), "margin" === r2 && "\n    padding-left: ".concat(i2, "px;\n    padding-top: ").concat(o2, "px;\n    padding-right: ").concat(a2, "px;\n    margin-left:0;\n    margin-top:0;\n    margin-right: ").concat(s2, "px ").concat(n2, ";\n    "), "padding" === r2 && "padding-right: ".concat(s2, "px ").concat(n2, ";")].filter(Boolean).join(""), "\n  }\n  \n  .").concat(f, " {\n    right: ").concat(s2, "px ").concat(n2, ";\n  }\n  \n  .").concat(p, " {\n    margin-right: ").concat(s2, "px ").concat(n2, ";\n  }\n  \n  .").concat(f, " .").concat(f, " {\n    right: 0 ").concat(n2, ";\n  }\n  \n  .").concat(p, " .").concat(p, " {\n    margin-right: 0 ").concat(n2, ";\n  }\n  \n  body[").concat(T, "] {\n    ").concat("--removed-body-scroll-bar-size", ": ").concat(s2, "px;\n  }\n");
  }, j = function() {
    var t2 = parseInt(document.body.getAttribute(T) || "0", 10);
    return isFinite(t2) ? t2 : 0;
  }, D = function() {
    h.useEffect(function() {
      return document.body.setAttribute(T, (j() + 1).toString()), function() {
        var t2 = j() - 1;
        t2 <= 0 ? document.body.removeAttribute(T) : document.body.setAttribute(T, t2.toString());
      };
    }, []);
  }, O = function(t2) {
    var e2 = t2.noRelative, r2 = t2.noImportant, n2 = t2.gapMode, i2 = void 0 === n2 ? "margin" : n2;
    D();
    var o2 = h.useMemo(function() {
      return R(i2);
    }, [i2]);
    return h.createElement(L, { styles: A(o2, !e2, i2, r2 ? "" : "!important") });
  }, I = false;
  if ("u" > typeof window)
    try {
      var _ = Object.defineProperty({}, "passive", { get: function() {
        return I = true, true;
      } });
      window.addEventListener("test", _, _), window.removeEventListener("test", _, _);
    } catch (t2) {
      I = false;
    }
  var F = !!I && { passive: false }, B = function(t2, e2) {
    if (!(t2 instanceof Element))
      return false;
    var r2 = window.getComputedStyle(t2);
    return "hidden" !== r2[e2] && (r2.overflowY !== r2.overflowX || "TEXTAREA" === t2.tagName || "visible" !== r2[e2]);
  }, V = function(t2, e2) {
    var r2 = e2.ownerDocument, n2 = e2;
    do {
      if ("u" > typeof ShadowRoot && n2 instanceof ShadowRoot && (n2 = n2.host), z(t2, n2)) {
        var i2 = H(t2, n2);
        if (i2[1] > i2[2])
          return true;
      }
      n2 = n2.parentNode;
    } while (n2 && n2 !== r2.body);
    return false;
  }, z = function(t2, e2) {
    return "v" === t2 ? B(e2, "overflowY") : B(e2, "overflowX");
  }, H = function(t2, e2) {
    return "v" === t2 ? [e2.scrollTop, e2.scrollHeight, e2.clientHeight] : [e2.scrollLeft, e2.scrollWidth, e2.clientWidth];
  }, N = function(t2, e2, r2, n2, i2) {
    var o2, a2 = (o2 = window.getComputedStyle(e2).direction, "h" === t2 && "rtl" === o2 ? -1 : 1), s2 = a2 * n2, l2 = r2.target, u2 = e2.contains(l2), c2 = false, d2 = s2 > 0, h2 = 0, f2 = 0;
    do {
      if (!l2)
        break;
      var p2 = H(t2, l2), g2 = p2[0], m2 = p2[1] - p2[2] - a2 * g2;
      (g2 || m2) && z(t2, l2) && (h2 += m2, f2 += g2);
      var v2 = l2.parentNode;
      l2 = v2 && v2.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? v2.host : v2;
    } while (!u2 && l2 !== document.body || u2 && (e2.contains(l2) || e2 === l2));
    return d2 && (i2 && 1 > Math.abs(h2) || !i2 && s2 > h2) ? c2 = true : !d2 && (i2 && 1 > Math.abs(f2) || !i2 && -s2 > f2) && (c2 = true), c2;
  }, U = function(t2) {
    return "changedTouches" in t2 ? [t2.changedTouches[0].clientX, t2.changedTouches[0].clientY] : [0, 0];
  }, W = function(t2) {
    return [t2.deltaX, t2.deltaY];
  }, K = function(t2) {
    return t2 && "current" in t2 ? t2.current : t2;
  }, $ = 0, G = [], q = (l = function(t2) {
    var e2 = h.useRef([]), r2 = h.useRef([0, 0]), n2 = h.useRef(), i2 = h.useState($++)[0], o2 = h.useState(S)[0], a2 = h.useRef(t2);
    h.useEffect(function() {
      a2.current = t2;
    }, [t2]), h.useEffect(function() {
      if (t2.inert) {
        document.body.classList.add("block-interactivity-".concat(i2));
        var e3 = function(t3, e4, r3) {
          if (r3 || 2 == arguments.length)
            for (var n3, i3 = 0, o3 = e4.length; i3 < o3; i3++)
              !n3 && i3 in e4 || (n3 || (n3 = Array.prototype.slice.call(e4, 0, i3)), n3[i3] = e4[i3]);
          return t3.concat(n3 || Array.prototype.slice.call(e4));
        }([t2.lockRef.current], (t2.shards || []).map(K), true).filter(Boolean);
        return e3.forEach(function(t3) {
          return t3.classList.add("allow-interactivity-".concat(i2));
        }), function() {
          document.body.classList.remove("block-interactivity-".concat(i2)), e3.forEach(function(t3) {
            return t3.classList.remove("allow-interactivity-".concat(i2));
          });
        };
      }
    }, [t2.inert, t2.lockRef.current, t2.shards]);
    var s2 = h.useCallback(function(t3, e3) {
      if ("touches" in t3 && 2 === t3.touches.length || "wheel" === t3.type && t3.ctrlKey)
        return !a2.current.allowPinchZoom;
      var i3, o3 = U(t3), s3 = r2.current, l3 = "deltaX" in t3 ? t3.deltaX : s3[0] - o3[0], u3 = "deltaY" in t3 ? t3.deltaY : s3[1] - o3[1], c3 = t3.target, d3 = Math.abs(l3) > Math.abs(u3) ? "h" : "v";
      if ("touches" in t3 && "h" === d3 && "range" === c3.type)
        return false;
      var h2 = window.getSelection(), f3 = h2 && h2.anchorNode;
      if (f3 && (f3 === c3 || f3.contains(c3)))
        return false;
      var p3 = V(d3, c3);
      if (!p3)
        return true;
      if (p3 ? i3 = d3 : (i3 = "v" === d3 ? "h" : "v", p3 = V(d3, c3)), !p3)
        return false;
      if (!n2.current && "changedTouches" in t3 && (l3 || u3) && (n2.current = i3), !i3)
        return true;
      var g3 = n2.current || i3;
      return N(g3, e3, t3, "h" === g3 ? l3 : u3, true);
    }, []), l2 = h.useCallback(function(t3) {
      if (G.length && G[G.length - 1] === o2) {
        var r3 = "deltaY" in t3 ? W(t3) : U(t3), n3 = e2.current.filter(function(e3) {
          var n4;
          return e3.name === t3.type && (e3.target === t3.target || t3.target === e3.shadowParent) && (n4 = e3.delta, n4[0] === r3[0] && n4[1] === r3[1]);
        })[0];
        if (n3 && n3.should) {
          t3.cancelable && t3.preventDefault();
          return;
        }
        if (!n3) {
          var i3 = (a2.current.shards || []).map(K).filter(Boolean).filter(function(e3) {
            return e3.contains(t3.target);
          });
          (i3.length > 0 ? s2(t3, i3[0]) : !a2.current.noIsolation) && t3.cancelable && t3.preventDefault();
        }
      }
    }, []), u2 = h.useCallback(function(t3, r3, n3, i3) {
      var o3 = { name: t3, delta: r3, target: n3, should: i3, shadowParent: function(t4) {
        for (var e3 = null; null !== t4; )
          t4 instanceof ShadowRoot && (e3 = t4.host, t4 = t4.host), t4 = t4.parentNode;
        return e3;
      }(n3) };
      e2.current.push(o3), setTimeout(function() {
        e2.current = e2.current.filter(function(t4) {
          return t4 !== o3;
        });
      }, 1);
    }, []), c2 = h.useCallback(function(t3) {
      r2.current = U(t3), n2.current = void 0;
    }, []), d2 = h.useCallback(function(e3) {
      u2(e3.type, W(e3), e3.target, s2(e3, t2.lockRef.current));
    }, []), f2 = h.useCallback(function(e3) {
      u2(e3.type, U(e3), e3.target, s2(e3, t2.lockRef.current));
    }, []);
    h.useEffect(function() {
      return G.push(o2), t2.setCallbacks({ onScrollCapture: d2, onWheelCapture: d2, onTouchMoveCapture: f2 }), document.addEventListener("wheel", l2, F), document.addEventListener("touchmove", l2, F), document.addEventListener("touchstart", c2, F), function() {
        G = G.filter(function(t3) {
          return t3 !== o2;
        }), document.removeEventListener("wheel", l2, F), document.removeEventListener("touchmove", l2, F), document.removeEventListener("touchstart", c2, F);
      };
    }, []);
    var p2 = t2.removeScrollBar, g2 = t2.inert;
    return h.createElement(h.Fragment, null, g2 ? h.createElement(o2, { styles: "\n  .block-interactivity-".concat(i2, " {pointer-events: none;}\n  .allow-interactivity-").concat(i2, " {pointer-events: all;}\n") }) : null, p2 ? h.createElement(O, { noRelative: t2.noRelative, gapMode: t2.gapMode }) : null);
  }, y.useMedium(l), w), Q = h.forwardRef(function(t2, e2) {
    return h.createElement(x, c({}, t2, { ref: e2, sideCar: q }));
  });
  Q.classNames = x.classNames;
  var Z = Q;
}, Be(t, e, r) {
  var n = r("D"), i = r("S6");
  let o = Array(12).fill(0), a = (t2) => {
    let { visible: e2, className: r2 } = t2;
    return n.createElement("div", { className: ["sonner-loading-wrapper", r2].filter(Boolean).join(" "), "data-visible": e2 }, n.createElement("div", { className: "sonner-spinner" }, o.map((t3, e3) => n.createElement("div", { className: "sonner-loading-bar", key: `spinner-bar-${e3}` }))));
  }, s = n.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 20 20", fill: "currentColor", height: "20", width: "20" }, n.createElement("path", { fillRule: "evenodd", d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z", clipRule: "evenodd" })), l = n.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", height: "20", width: "20" }, n.createElement("path", { fillRule: "evenodd", d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z", clipRule: "evenodd" })), u = n.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 20 20", fill: "currentColor", height: "20", width: "20" }, n.createElement("path", { fillRule: "evenodd", d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z", clipRule: "evenodd" })), c = n.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 20 20", fill: "currentColor", height: "20", width: "20" }, n.createElement("path", { fillRule: "evenodd", d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z", clipRule: "evenodd" })), d = n.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" }, n.createElement("line", { x1: "18", y1: "6", x2: "6", y2: "18" }), n.createElement("line", { x1: "6", y1: "6", x2: "18", y2: "18" })), h = 1, f = new class {
    constructor() {
      this.subscribe = (t2) => (this.subscribers.push(t2), () => {
        let e2 = this.subscribers.indexOf(t2);
        this.subscribers.splice(e2, 1);
      }), this.publish = (t2) => {
        this.subscribers.forEach((e2) => e2(t2));
      }, this.addToast = (t2) => {
        this.publish(t2), this.toasts = [...this.toasts, t2];
      }, this.create = (t2) => {
        var e2;
        let { message: r2, ...n2 } = t2, i2 = "number" == typeof (null == t2 ? void 0 : t2.id) || (null == (e2 = t2.id) ? void 0 : e2.length) > 0 ? t2.id : h++, o2 = this.toasts.find((t3) => t3.id === i2), a2 = void 0 === t2.dismissible || t2.dismissible;
        return this.dismissedToasts.has(i2) && this.dismissedToasts.delete(i2), o2 ? this.toasts = this.toasts.map((e3) => e3.id === i2 ? (this.publish({ ...e3, ...t2, id: i2, title: r2 }), { ...e3, ...t2, id: i2, dismissible: a2, title: r2 }) : e3) : this.addToast({ title: r2, ...n2, dismissible: a2, id: i2 }), i2;
      }, this.dismiss = (t2) => (t2 ? (this.dismissedToasts.add(t2), requestAnimationFrame(() => this.subscribers.forEach((e2) => e2({ id: t2, dismiss: true })))) : this.toasts.forEach((t3) => {
        this.subscribers.forEach((e2) => e2({ id: t3.id, dismiss: true }));
      }), t2), this.message = (t2, e2) => this.create({ ...e2, message: t2 }), this.error = (t2, e2) => this.create({ ...e2, message: t2, type: "error" }), this.success = (t2, e2) => this.create({ ...e2, type: "success", message: t2 }), this.info = (t2, e2) => this.create({ ...e2, type: "info", message: t2 }), this.warning = (t2, e2) => this.create({ ...e2, type: "warning", message: t2 }), this.loading = (t2, e2) => this.create({ ...e2, type: "loading", message: t2 }), this.promise = (t2, e2) => {
        let r2, i2;
        if (!e2)
          return;
        void 0 !== e2.loading && (i2 = this.create({ ...e2, promise: t2, type: "loading", message: e2.loading, description: "function" != typeof e2.description ? e2.description : void 0 }));
        let o2 = Promise.resolve(t2 instanceof Function ? t2() : t2), a2 = void 0 !== i2, s2 = o2.then(async (t3) => {
          if (r2 = ["resolve", t3], n.isValidElement(t3))
            a2 = false, this.create({ id: i2, type: "default", message: t3 });
          else if (p(t3) && !t3.ok) {
            a2 = false;
            let r3 = "function" == typeof e2.error ? await e2.error(`HTTP error! status: ${t3.status}`) : e2.error, o3 = "function" == typeof e2.description ? await e2.description(`HTTP error! status: ${t3.status}`) : e2.description, s3 = "object" != typeof r3 || n.isValidElement(r3) ? { message: r3 } : r3;
            this.create({ id: i2, type: "error", description: o3, ...s3 });
          } else if (t3 instanceof Error) {
            a2 = false;
            let r3 = "function" == typeof e2.error ? await e2.error(t3) : e2.error, o3 = "function" == typeof e2.description ? await e2.description(t3) : e2.description, s3 = "object" != typeof r3 || n.isValidElement(r3) ? { message: r3 } : r3;
            this.create({ id: i2, type: "error", description: o3, ...s3 });
          } else if (void 0 !== e2.success) {
            a2 = false;
            let r3 = "function" == typeof e2.success ? await e2.success(t3) : e2.success, o3 = "function" == typeof e2.description ? await e2.description(t3) : e2.description, s3 = "object" != typeof r3 || n.isValidElement(r3) ? { message: r3 } : r3;
            this.create({ id: i2, type: "success", description: o3, ...s3 });
          }
        }).catch(async (t3) => {
          if (r2 = ["reject", t3], void 0 !== e2.error) {
            a2 = false;
            let r3 = "function" == typeof e2.error ? await e2.error(t3) : e2.error, o3 = "function" == typeof e2.description ? await e2.description(t3) : e2.description, s3 = "object" != typeof r3 || n.isValidElement(r3) ? { message: r3 } : r3;
            this.create({ id: i2, type: "error", description: o3, ...s3 });
          }
        }).finally(() => {
          a2 && (this.dismiss(i2), i2 = void 0), null == e2.finally || e2.finally.call(e2);
        }), l2 = () => new Promise((t3, e3) => s2.then(() => "reject" === r2[0] ? e3(r2[1]) : t3(r2[1])).catch(e3));
        return "string" != typeof i2 && "number" != typeof i2 ? { unwrap: l2 } : Object.assign(i2, { unwrap: l2 });
      }, this.custom = (t2, e2) => {
        let r2 = (null == e2 ? void 0 : e2.id) || h++;
        return this.create({ jsx: t2(r2), id: r2, ...e2 }), r2;
      }, this.getActiveToasts = () => this.toasts.filter((t2) => !this.dismissedToasts.has(t2.id)), this.subscribers = [], this.toasts = [], this.dismissedToasts = /* @__PURE__ */ new Set();
    }
  }(), p = (t2) => t2 && "object" == typeof t2 && "ok" in t2 && "boolean" == typeof t2.ok && "status" in t2 && "number" == typeof t2.status, g = Object.assign((t2, e2) => {
    let r2 = (null == e2 ? void 0 : e2.id) || h++;
    return f.addToast({ title: t2, ...e2, id: r2 }), r2;
  }, { success: f.success, info: f.info, warning: f.warning, error: f.error, custom: f.custom, message: f.message, promise: f.promise, dismiss: f.dismiss, loading: f.loading }, { getHistory: () => f.toasts, getToasts: () => f.getActiveToasts() });
  function m(t2) {
    return void 0 !== t2.label;
  }
  function v() {
    for (var t2 = arguments.length, e2 = Array(t2), r2 = 0; r2 < t2; r2++)
      e2[r2] = arguments[r2];
    return e2.filter(Boolean).join(" ");
  }
  !function(t2) {
    if (!t2 || "u" < typeof document)
      return;
    let e2 = document.head || document.getElementsByTagName("head")[0], r2 = document.createElement("style");
    r2.type = "text/css", e2.appendChild(r2), r2.styleSheet ? r2.styleSheet.cssText = t2 : r2.appendChild(document.createTextNode(t2));
  }("[data-sonner-toaster][dir=ltr],html[dir=ltr]{--toast-icon-margin-start:-3px;--toast-icon-margin-end:4px;--toast-svg-margin-start:-1px;--toast-svg-margin-end:0px;--toast-button-margin-start:auto;--toast-button-margin-end:0;--toast-close-button-start:0;--toast-close-button-end:unset;--toast-close-button-transform:translate(-35%, -35%)}[data-sonner-toaster][dir=rtl],html[dir=rtl]{--toast-icon-margin-start:4px;--toast-icon-margin-end:-3px;--toast-svg-margin-start:0px;--toast-svg-margin-end:-1px;--toast-button-margin-start:0;--toast-button-margin-end:auto;--toast-close-button-start:unset;--toast-close-button-end:0;--toast-close-button-transform:translate(35%, -35%)}[data-sonner-toaster]{position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1:hsl(0, 0%, 99%);--gray2:hsl(0, 0%, 97.3%);--gray3:hsl(0, 0%, 95.1%);--gray4:hsl(0, 0%, 93%);--gray5:hsl(0, 0%, 90.9%);--gray6:hsl(0, 0%, 88.7%);--gray7:hsl(0, 0%, 85.8%);--gray8:hsl(0, 0%, 78%);--gray9:hsl(0, 0%, 56.1%);--gray10:hsl(0, 0%, 52.3%);--gray11:hsl(0, 0%, 43.5%);--gray12:hsl(0, 0%, 9%);--border-radius:8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:0;z-index:999999999;transition:transform .4s ease}@media (hover:none) and (pointer:coarse){[data-sonner-toaster][data-lifted=true]{transform:none}}[data-sonner-toaster][data-x-position=right]{right:var(--offset-right)}[data-sonner-toaster][data-x-position=left]{left:var(--offset-left)}[data-sonner-toaster][data-x-position=center]{left:50%;transform:translateX(-50%)}[data-sonner-toaster][data-y-position=top]{top:var(--offset-top)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--offset-bottom)}[data-sonner-toast]{--y:translateY(100%);--lift-amount:calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:0;overflow-wrap:anywhere}[data-sonner-toast][data-styled=true]{padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px rgba(0,0,0,.1);width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}[data-sonner-toast]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-y-position=top]{top:0;--y:translateY(-100%);--lift:1;--lift-amount:calc(1 * var(--gap))}[data-sonner-toast][data-y-position=bottom]{bottom:0;--y:translateY(100%);--lift:-1;--lift-amount:calc(var(--lift) * var(--gap))}[data-sonner-toast][data-styled=true] [data-description]{font-weight:400;line-height:1.4;color:#3f3f3f}[data-rich-colors=true][data-sonner-toast][data-styled=true] [data-description]{color:inherit}[data-sonner-toaster][data-sonner-theme=dark] [data-description]{color:#e8e8e8}[data-sonner-toast][data-styled=true] [data-title]{font-weight:500;line-height:1.5;color:inherit}[data-sonner-toast][data-styled=true] [data-icon]{display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}[data-sonner-toast][data-promise=true] [data-icon]>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}[data-sonner-toast][data-styled=true] [data-icon]>*{flex-shrink:0}[data-sonner-toast][data-styled=true] [data-icon] svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}[data-sonner-toast][data-styled=true] [data-content]{display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;font-weight:500;cursor:pointer;outline:0;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}[data-sonner-toast][data-styled=true] [data-button]:focus-visible{box-shadow:0 0 0 2px rgba(0,0,0,.4)}[data-sonner-toast][data-styled=true] [data-button]:first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}[data-sonner-toast][data-styled=true] [data-cancel]{color:var(--normal-text);background:rgba(0,0,0,.08)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-styled=true] [data-cancel]{background:rgba(255,255,255,.3)}[data-sonner-toast][data-styled=true] [data-close-button]{position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);background:var(--normal-bg);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast][data-styled=true] [data-close-button]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-styled=true] [data-disabled=true]{cursor:not-allowed}[data-sonner-toast][data-styled=true]:hover [data-close-button]:hover{background:var(--gray2);border-color:var(--gray5)}[data-sonner-toast][data-swiping=true]::before{content:'';position:absolute;left:-100%;right:-100%;height:100%;z-index:-1}[data-sonner-toast][data-y-position=top][data-swiping=true]::before{bottom:50%;transform:scaleY(3) translateY(50%)}[data-sonner-toast][data-y-position=bottom][data-swiping=true]::before{top:50%;transform:scaleY(3) translateY(-50%)}[data-sonner-toast][data-swiping=false][data-removed=true]::before{content:'';position:absolute;inset:0;transform:scaleY(2)}[data-sonner-toast][data-expanded=true]::after{content:'';position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}[data-sonner-toast][data-mounted=true]{--y:translateY(0);opacity:1}[data-sonner-toast][data-expanded=false][data-front=false]{--scale:var(--toasts-before) * 0.05 + 1;--y:translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}[data-sonner-toast]>*{transition:opacity .4s}[data-sonner-toast][data-x-position=right]{right:0}[data-sonner-toast][data-x-position=left]{left:0}[data-sonner-toast][data-expanded=false][data-front=false][data-styled=true]>*{opacity:0}[data-sonner-toast][data-visible=false]{opacity:0;pointer-events:none}[data-sonner-toast][data-mounted=true][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}[data-sonner-toast][data-removed=true][data-front=true][data-swipe-out=false]{--y:translateY(calc(var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=false]{--y:translateY(40%);opacity:0;transition:transform .5s,opacity .2s}[data-sonner-toast][data-removed=true][data-front=false]::before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y,0)) translateX(var(--swipe-amount-x,0));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width:600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-sonner-theme=light]{--normal-bg:#fff;--normal-border:var(--gray4);--normal-text:var(--gray12);--success-bg:hsl(143, 85%, 96%);--success-border:hsl(145, 92%, 87%);--success-text:hsl(140, 100%, 27%);--info-bg:hsl(208, 100%, 97%);--info-border:hsl(221, 91%, 93%);--info-text:hsl(210, 92%, 45%);--warning-bg:hsl(49, 100%, 97%);--warning-border:hsl(49, 91%, 84%);--warning-text:hsl(31, 92%, 45%);--error-bg:hsl(359, 100%, 97%);--error-border:hsl(359, 100%, 94%);--error-text:hsl(360, 100%, 45%)}[data-sonner-toaster][data-sonner-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg:#000;--normal-border:hsl(0, 0%, 20%);--normal-text:var(--gray1)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg:#fff;--normal-border:var(--gray3);--normal-text:var(--gray12)}[data-sonner-toaster][data-sonner-theme=dark]{--normal-bg:#000;--normal-bg-hover:hsl(0, 0%, 12%);--normal-border:hsl(0, 0%, 20%);--normal-border-hover:hsl(0, 0%, 25%);--normal-text:var(--gray1);--success-bg:hsl(150, 100%, 6%);--success-border:hsl(147, 100%, 12%);--success-text:hsl(150, 86%, 65%);--info-bg:hsl(215, 100%, 6%);--info-border:hsl(223, 43%, 17%);--info-text:hsl(216, 87%, 65%);--warning-bg:hsl(64, 100%, 6%);--warning-border:hsl(60, 100%, 9%);--warning-text:hsl(46, 87%, 65%);--error-bg:hsl(358, 76%, 10%);--error-border:hsl(357, 89%, 16%);--error-text:hsl(358, 100%, 81%)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size:16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:first-child{animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}100%{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}100%{opacity:.15}}@media (prefers-reduced-motion){.sonner-loading-bar,[data-sonner-toast],[data-sonner-toast]>*{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}");
  let y = (t2) => {
    var e2, r2, i2, o2, h2, f2, p2, g2, y2, b2, x2, w, k;
    let { invert: C, toast: S, unstyled: E, interacting: M, setHeights: P, visibleToasts: R, heights: L, index: T, toasts: A, expanded: j, removeToast: D, defaultRichColors: O, closeButton: I, style: _, cancelButtonStyle: F, actionButtonStyle: B, className: V = "", descriptionClassName: z = "", duration: H, position: N, gap: U, expandByDefault: W, classNames: K, icons: $, closeButtonAriaLabel: G = "Close toast" } = t2, [q, Q] = n.useState(null), [Z, X] = n.useState(null), [Y, J] = n.useState(false), [tt, te] = n.useState(false), [tr, tn] = n.useState(false), [ti, to] = n.useState(false), [ta, ts] = n.useState(false), [tl, tu] = n.useState(0), [tc, td] = n.useState(0), th = n.useRef(S.duration || H || 4e3), tf = n.useRef(null), tp = n.useRef(null), tg = 0 === T, tm = T + 1 <= R, tv = S.type, ty = false !== S.dismissible, tb = S.className || "", tx = S.descriptionClassName || "", tw = n.useMemo(() => L.findIndex((t3) => t3.toastId === S.id) || 0, [L, S.id]), tk = n.useMemo(() => {
      var t3;
      return null != (t3 = S.closeButton) ? t3 : I;
    }, [S.closeButton, I]), tC = n.useMemo(() => S.duration || H || 4e3, [S.duration, H]), tS = n.useRef(0), tE = n.useRef(0), tM = n.useRef(0), tP = n.useRef(null), [tR, tL] = N.split("-"), tT = n.useMemo(() => L.reduce((t3, e3, r3) => r3 >= tw ? t3 : t3 + e3.height, 0), [L, tw]), tA = (() => {
      let [t3, e3] = n.useState(document.hidden);
      return n.useEffect(() => {
        let t4 = () => {
          e3(document.hidden);
        };
        return document.addEventListener("visibilitychange", t4), () => window.removeEventListener("visibilitychange", t4);
      }, []), t3;
    })(), tj = S.invert || C, tD = "loading" === tv;
    tE.current = n.useMemo(() => tw * U + tT, [tw, tT]), n.useEffect(() => {
      th.current = tC;
    }, [tC]), n.useEffect(() => {
      J(true);
    }, []), n.useEffect(() => {
      let t3 = tp.current;
      if (t3) {
        let e3 = t3.getBoundingClientRect().height;
        return td(e3), P((t4) => [{ toastId: S.id, height: e3, position: S.position }, ...t4]), () => P((t4) => t4.filter((t5) => t5.toastId !== S.id));
      }
    }, [P, S.id]), n.useLayoutEffect(() => {
      if (!Y)
        return;
      let t3 = tp.current, e3 = t3.style.height;
      t3.style.height = "auto";
      let r3 = t3.getBoundingClientRect().height;
      t3.style.height = e3, td(r3), P((t4) => t4.find((t5) => t5.toastId === S.id) ? t4.map((t5) => t5.toastId === S.id ? { ...t5, height: r3 } : t5) : [{ toastId: S.id, height: r3, position: S.position }, ...t4]);
    }, [Y, S.title, S.description, P, S.id, S.jsx, S.action, S.cancel]);
    let tO = n.useCallback(() => {
      te(true), tu(tE.current), P((t3) => t3.filter((t4) => t4.toastId !== S.id)), setTimeout(() => {
        D(S);
      }, 200);
    }, [S, D, P, tE]);
    n.useEffect(() => {
      let t3;
      if ((!S.promise || "loading" !== tv) && 1 / 0 !== S.duration && "loading" !== S.type) {
        if (j || M || tA) {
          if (tM.current < tS.current) {
            let t4 = (/* @__PURE__ */ new Date()).getTime() - tS.current;
            th.current = th.current - t4;
          }
          tM.current = (/* @__PURE__ */ new Date()).getTime();
        } else
          1 / 0 !== th.current && (tS.current = (/* @__PURE__ */ new Date()).getTime(), t3 = setTimeout(() => {
            null == S.onAutoClose || S.onAutoClose.call(S, S), tO();
          }, th.current));
        return () => clearTimeout(t3);
      }
    }, [j, M, S, tv, tA, tO]), n.useEffect(() => {
      S.delete && (tO(), null == S.onDismiss || S.onDismiss.call(S, S));
    }, [tO, S.delete]);
    let tI = S.icon || (null == $ ? void 0 : $[tv]) || ((t3) => {
      switch (t3) {
        case "success":
          return s;
        case "info":
          return u;
        case "warning":
          return l;
        case "error":
          return c;
        default:
          return null;
      }
    })(tv);
    return n.createElement("li", { tabIndex: 0, ref: tp, className: v(V, tb, null == K ? void 0 : K.toast, null == S || null == (e2 = S.classNames) ? void 0 : e2.toast, null == K ? void 0 : K.default, null == K ? void 0 : K[tv], null == S || null == (r2 = S.classNames) ? void 0 : r2[tv]), "data-sonner-toast": "", "data-rich-colors": null != (b2 = S.richColors) ? b2 : O, "data-styled": !(S.jsx || S.unstyled || E), "data-mounted": Y, "data-promise": !!S.promise, "data-swiped": ta, "data-removed": tt, "data-visible": tm, "data-y-position": tR, "data-x-position": tL, "data-index": T, "data-front": tg, "data-swiping": tr, "data-dismissible": ty, "data-type": tv, "data-invert": tj, "data-swipe-out": ti, "data-swipe-direction": Z, "data-expanded": !!(j || W && Y), style: { "--index": T, "--toasts-before": T, "--z-index": A.length - T, "--offset": `${tt ? tl : tE.current}px`, "--initial-height": W ? "auto" : `${tc}px`, ..._, ...S.style }, onDragEnd: () => {
      tn(false), Q(null), tP.current = null;
    }, onPointerDown: (t3) => {
      tD || !ty || (tf.current = /* @__PURE__ */ new Date(), tu(tE.current), t3.target.setPointerCapture(t3.pointerId), "BUTTON" !== t3.target.tagName && (tn(true), tP.current = { x: t3.clientX, y: t3.clientY }));
    }, onPointerUp: () => {
      var t3, e3, r3, n2, i3;
      if (ti || !ty)
        return;
      tP.current = null;
      let o3 = Number((null == (t3 = tp.current) ? void 0 : t3.style.getPropertyValue("--swipe-amount-x").replace("px", "")) || 0), a2 = Number((null == (e3 = tp.current) ? void 0 : e3.style.getPropertyValue("--swipe-amount-y").replace("px", "")) || 0), s2 = (/* @__PURE__ */ new Date()).getTime() - (null == (r3 = tf.current) ? void 0 : r3.getTime()), l2 = "x" === q ? o3 : a2, u2 = Math.abs(l2) / s2;
      if (Math.abs(l2) >= 45 || u2 > 0.11) {
        tu(tE.current), null == S.onDismiss || S.onDismiss.call(S, S), "x" === q ? X(o3 > 0 ? "right" : "left") : X(a2 > 0 ? "down" : "up"), tO(), to(true);
        return;
      }
      null == (n2 = tp.current) || n2.style.setProperty("--swipe-amount-x", "0px"), null == (i3 = tp.current) || i3.style.setProperty("--swipe-amount-y", "0px"), ts(false), tn(false), Q(null);
    }, onPointerMove: (e3) => {
      var r3, n2, i3, o3;
      if (!tP.current || !ty || (null == (r3 = window.getSelection()) ? void 0 : r3.toString().length) > 0)
        return;
      let a2 = e3.clientY - tP.current.y, s2 = e3.clientX - tP.current.x, l2 = null != (o3 = t2.swipeDirections) ? o3 : function(t3) {
        let [e4, r4] = t3.split("-"), n3 = [];
        return e4 && n3.push(e4), r4 && n3.push(r4), n3;
      }(N);
      !q && (Math.abs(s2) > 1 || Math.abs(a2) > 1) && Q(Math.abs(s2) > Math.abs(a2) ? "x" : "y");
      let u2 = { x: 0, y: 0 }, c2 = (t3) => 1 / (1.5 + Math.abs(t3) / 20);
      if ("y" === q) {
        if (l2.includes("top") || l2.includes("bottom"))
          if (l2.includes("top") && a2 < 0 || l2.includes("bottom") && a2 > 0)
            u2.y = a2;
          else {
            let t3 = a2 * c2(a2);
            u2.y = Math.abs(t3) < Math.abs(a2) ? t3 : a2;
          }
      } else if ("x" === q && (l2.includes("left") || l2.includes("right")))
        if (l2.includes("left") && s2 < 0 || l2.includes("right") && s2 > 0)
          u2.x = s2;
        else {
          let t3 = s2 * c2(s2);
          u2.x = Math.abs(t3) < Math.abs(s2) ? t3 : s2;
        }
      (Math.abs(u2.x) > 0 || Math.abs(u2.y) > 0) && ts(true), null == (n2 = tp.current) || n2.style.setProperty("--swipe-amount-x", `${u2.x}px`), null == (i3 = tp.current) || i3.style.setProperty("--swipe-amount-y", `${u2.y}px`);
    } }, tk && !S.jsx && "loading" !== tv ? n.createElement("button", { "aria-label": G, "data-disabled": tD, "data-close-button": true, onClick: tD || !ty ? () => {
    } : () => {
      tO(), null == S.onDismiss || S.onDismiss.call(S, S);
    }, className: v(null == K ? void 0 : K.closeButton, null == S || null == (i2 = S.classNames) ? void 0 : i2.closeButton) }, null != (x2 = null == $ ? void 0 : $.close) ? x2 : d) : null, (tv || S.icon || S.promise) && null !== S.icon && ((null == $ ? void 0 : $[tv]) !== null || S.icon) ? n.createElement("div", { "data-icon": "", className: v(null == K ? void 0 : K.icon, null == S || null == (o2 = S.classNames) ? void 0 : o2.icon) }, S.promise || "loading" === S.type && !S.icon ? S.icon || ((null == $ ? void 0 : $.loading) ? n.createElement("div", { className: v(null == K ? void 0 : K.loader, null == S || null == (k = S.classNames) ? void 0 : k.loader, "sonner-loader"), "data-visible": "loading" === tv }, $.loading) : n.createElement(a, { className: v(null == K ? void 0 : K.loader, null == S || null == (w = S.classNames) ? void 0 : w.loader), visible: "loading" === tv })) : null, "loading" !== S.type ? tI : null) : null, n.createElement("div", { "data-content": "", className: v(null == K ? void 0 : K.content, null == S || null == (h2 = S.classNames) ? void 0 : h2.content) }, n.createElement("div", { "data-title": "", className: v(null == K ? void 0 : K.title, null == S || null == (f2 = S.classNames) ? void 0 : f2.title) }, S.jsx ? S.jsx : "function" == typeof S.title ? S.title() : S.title), S.description ? n.createElement("div", { "data-description": "", className: v(z, tx, null == K ? void 0 : K.description, null == S || null == (p2 = S.classNames) ? void 0 : p2.description) }, "function" == typeof S.description ? S.description() : S.description) : null), n.isValidElement(S.cancel) ? S.cancel : S.cancel && m(S.cancel) ? n.createElement("button", { "data-button": true, "data-cancel": true, style: S.cancelButtonStyle || F, onClick: (t3) => {
      !m(S.cancel) || ty && (null == S.cancel.onClick || S.cancel.onClick.call(S.cancel, t3), tO());
    }, className: v(null == K ? void 0 : K.cancelButton, null == S || null == (g2 = S.classNames) ? void 0 : g2.cancelButton) }, S.cancel.label) : null, n.isValidElement(S.action) ? S.action : S.action && m(S.action) ? n.createElement("button", { "data-button": true, "data-action": true, style: S.actionButtonStyle || B, onClick: (t3) => {
      !m(S.action) || (null == S.action.onClick || S.action.onClick.call(S.action, t3), t3.defaultPrevented || tO());
    }, className: v(null == K ? void 0 : K.actionButton, null == S || null == (y2 = S.classNames) ? void 0 : y2.actionButton) }, S.action.label) : null);
  };
  function b() {
    if ("u" < typeof window || "u" < typeof document)
      return "ltr";
    let t2 = document.documentElement.getAttribute("dir");
    return "auto" !== t2 && t2 ? t2 : window.getComputedStyle(document.documentElement).direction;
  }
  let x = n.forwardRef(function(t2, e2) {
    let { invert: r2, position: o2 = "bottom-right", hotkey: a2 = ["altKey", "KeyT"], expand: s2, closeButton: l2, className: u2, offset: c2, mobileOffset: d2, theme: h2 = "light", richColors: p2, duration: g2, style: m2, visibleToasts: v2 = 3, toastOptions: x2, dir: w = b(), gap: k = 14, icons: C, containerAriaLabel: S = "Notifications" } = t2, [E, M] = n.useState([]), P = n.useMemo(() => Array.from(new Set([o2].concat(E.filter((t3) => t3.position).map((t3) => t3.position)))), [E, o2]), [R, L] = n.useState([]), [T, A] = n.useState(false), [j, D] = n.useState(false), [O, I] = n.useState("system" !== h2 ? h2 : "u" > typeof window && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"), _ = n.useRef(null), F = a2.join("+").replace(/Key/g, "").replace(/Digit/g, ""), B = n.useRef(null), V = n.useRef(false), z = n.useCallback((t3) => {
      M((e3) => {
        var r3;
        return (null == (r3 = e3.find((e4) => e4.id === t3.id)) ? void 0 : r3.delete) || f.dismiss(t3.id), e3.filter((e4) => {
          let { id: r4 } = e4;
          return r4 !== t3.id;
        });
      });
    }, []);
    return n.useEffect(() => f.subscribe((t3) => {
      t3.dismiss ? requestAnimationFrame(() => {
        M((e3) => e3.map((e4) => e4.id === t3.id ? { ...e4, delete: true } : e4));
      }) : setTimeout(() => {
        i.flushSync(() => {
          M((e3) => {
            let r3 = e3.findIndex((e4) => e4.id === t3.id);
            return -1 !== r3 ? [...e3.slice(0, r3), { ...e3[r3], ...t3 }, ...e3.slice(r3 + 1)] : [t3, ...e3];
          });
        });
      });
    }), [E]), n.useEffect(() => {
      if ("system" !== h2)
        return void I(h2);
      if ("system" === h2 && (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? I("dark") : I("light")), "u" < typeof window)
        return;
      let t3 = window.matchMedia("(prefers-color-scheme: dark)");
      try {
        t3.addEventListener("change", (t4) => {
          let { matches: e3 } = t4;
          e3 ? I("dark") : I("light");
        });
      } catch (e3) {
        t3.addListener((t4) => {
          let { matches: e4 } = t4;
          try {
            e4 ? I("dark") : I("light");
          } catch (t5) {
            console.error(t5);
          }
        });
      }
    }, [h2]), n.useEffect(() => {
      E.length <= 1 && A(false);
    }, [E]), n.useEffect(() => {
      let t3 = (t4) => {
        var e3, r3;
        a2.every((e4) => t4[e4] || t4.code === e4) && (A(true), null == (r3 = _.current) || r3.focus()), "Escape" === t4.code && (document.activeElement === _.current || (null == (e3 = _.current) ? void 0 : e3.contains(document.activeElement))) && A(false);
      };
      return document.addEventListener("keydown", t3), () => document.removeEventListener("keydown", t3);
    }, [a2]), n.useEffect(() => {
      if (_.current)
        return () => {
          B.current && (B.current.focus({ preventScroll: true }), B.current = null, V.current = false);
        };
    }, [_.current]), n.createElement("section", { ref: e2, "aria-label": `${S} ${F}`, tabIndex: -1, "aria-live": "polite", "aria-relevant": "additions text", "aria-atomic": "false", suppressHydrationWarning: true }, P.map((e3, i2) => {
      var o3;
      let a3, [h3, f2] = e3.split("-");
      return E.length ? n.createElement("ol", { key: e3, dir: "auto" === w ? b() : w, tabIndex: -1, ref: _, className: u2, "data-sonner-toaster": true, "data-sonner-theme": O, "data-y-position": h3, "data-x-position": f2, style: { "--front-toast-height": `${(null == (o3 = R[0]) ? void 0 : o3.height) || 0}px`, "--width": "356px", "--gap": `${k}px`, ...m2, ...(a3 = {}, [c2, d2].forEach((t3, e4) => {
        let r3 = 1 === e4, n2 = r3 ? "--mobile-offset" : "--offset", i3 = r3 ? "16px" : "24px";
        function o4(t4) {
          ["top", "right", "bottom", "left"].forEach((e5) => {
            a3[`${n2}-${e5}`] = "number" == typeof t4 ? `${t4}px` : t4;
          });
        }
        "number" == typeof t3 || "string" == typeof t3 ? o4(t3) : "object" == typeof t3 ? ["top", "right", "bottom", "left"].forEach((e5) => {
          void 0 === t3[e5] ? a3[`${n2}-${e5}`] = i3 : a3[`${n2}-${e5}`] = "number" == typeof t3[e5] ? `${t3[e5]}px` : t3[e5];
        }) : o4(i3);
      }), a3) }, onBlur: (t3) => {
        V.current && !t3.currentTarget.contains(t3.relatedTarget) && (V.current = false, B.current && (B.current.focus({ preventScroll: true }), B.current = null));
      }, onFocus: (t3) => {
        !(t3.target instanceof HTMLElement && "false" === t3.target.dataset.dismissible) && (V.current || (V.current = true, B.current = t3.relatedTarget));
      }, onMouseEnter: () => A(true), onMouseMove: () => A(true), onMouseLeave: () => {
        j || A(false);
      }, onDragEnd: () => A(false), onPointerDown: (t3) => {
        t3.target instanceof HTMLElement && "false" === t3.target.dataset.dismissible || D(true);
      }, onPointerUp: () => D(false) }, E.filter((t3) => !t3.position && 0 === i2 || t3.position === e3).map((i3, o4) => {
        var a4, u3;
        return n.createElement(y, { key: i3.id, icons: C, index: o4, toast: i3, defaultRichColors: p2, duration: null != (a4 = null == x2 ? void 0 : x2.duration) ? a4 : g2, className: null == x2 ? void 0 : x2.className, descriptionClassName: null == x2 ? void 0 : x2.descriptionClassName, invert: r2, visibleToasts: v2, closeButton: null != (u3 = null == x2 ? void 0 : x2.closeButton) ? u3 : l2, interacting: j, position: e3, style: null == x2 ? void 0 : x2.style, unstyled: null == x2 ? void 0 : x2.unstyled, classNames: null == x2 ? void 0 : x2.classNames, cancelButtonStyle: null == x2 ? void 0 : x2.cancelButtonStyle, actionButtonStyle: null == x2 ? void 0 : x2.actionButtonStyle, closeButtonAriaLabel: null == x2 ? void 0 : x2.closeButtonAriaLabel, removeToast: z, toasts: E.filter((t3) => t3.position == i3.position), heights: R.filter((t3) => t3.position == i3.position), setHeights: L, expandByDefault: s2, gap: k, expanded: T, swipeDirections: t2.swipeDirections });
      })) : null;
    }));
  });
  r.d(e, {}, { l$: x, oR: g });
}, BH(t, e, r) {
  let n = (t2, e2) => {
    var _a;
    if (0 === t2.length)
      return e2.classGroupId;
    let r2 = t2[0], i2 = e2.nextPart.get(r2), o2 = i2 ? n(t2.slice(1), i2) : void 0;
    if (o2)
      return o2;
    if (0 === e2.validators.length)
      return;
    let a2 = t2.join("-");
    return (_a = e2.validators.find((t3) => {
      let { validator: e3 } = t3;
      return e3(a2);
    })) == null ? void 0 : _a.classGroupId;
  }, i = /^\[(.+)\]$/, o = (t2, e2, r2, n2) => {
    t2.forEach((t3) => {
      if ("string" == typeof t3) {
        ("" === t3 ? e2 : a(e2, t3)).classGroupId = r2;
        return;
      }
      "function" == typeof t3 ? s(t3) ? o(t3(n2), e2, r2, n2) : e2.validators.push({ validator: t3, classGroupId: r2 }) : Object.entries(t3).forEach((t4) => {
        let [i2, s2] = t4;
        o(s2, a(e2, i2), r2, n2);
      });
    });
  }, a = (t2, e2) => {
    let r2 = t2;
    return e2.split("-").forEach((t3) => {
      r2.nextPart.has(t3) || r2.nextPart.set(t3, { nextPart: /* @__PURE__ */ new Map(), validators: [] }), r2 = r2.nextPart.get(t3);
    }), r2;
  }, s = (t2) => t2.isThemeGetter, l = (t2, e2) => e2 ? t2.map((t3) => {
    let [r2, n2] = t3;
    return [r2, n2.map((t4) => "string" == typeof t4 ? e2 + t4 : "object" == typeof t4 ? Object.fromEntries(Object.entries(t4).map((t5) => {
      let [r3, n3] = t5;
      return [e2 + r3, n3];
    })) : t4)];
  }) : t2, u = (t2) => {
    if (t2.length <= 1)
      return t2;
    let e2 = [], r2 = [];
    return t2.forEach((t3) => {
      "[" === t3[0] ? (e2.push(...r2.sort(), t3), r2 = []) : r2.push(t3);
    }), e2.push(...r2.sort()), e2;
  }, c = /\s+/;
  function d() {
    let t2, e2, r2 = 0, n2 = "";
    for (; r2 < arguments.length; )
      (t2 = arguments[r2++]) && (e2 = h(t2)) && (n2 && (n2 += " "), n2 += e2);
    return n2;
  }
  let h = (t2) => {
    let e2;
    if ("string" == typeof t2)
      return t2;
    let r2 = "";
    for (let n2 = 0; n2 < t2.length; n2++)
      t2[n2] && (e2 = h(t2[n2])) && (r2 && (r2 += " "), r2 += e2);
    return r2;
  }, f = (t2) => {
    let e2 = (e3) => e3[t2] || [];
    return e2.isThemeGetter = true, e2;
  }, p = /^\[(?:([a-z-]+):)?(.+)\]$/i, g = /^\d+\/\d+$/, m = /* @__PURE__ */ new Set(["px", "full", "screen"]), v = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, y = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, b = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, x = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, w = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, k = (t2) => S(t2) || m.has(t2) || g.test(t2), C = (t2) => F(t2, "length", B), S = (t2) => !!t2 && !Number.isNaN(Number(t2)), E = (t2) => F(t2, "number", S), M = (t2) => !!t2 && Number.isInteger(Number(t2)), P = (t2) => t2.endsWith("%") && S(t2.slice(0, -1)), R = (t2) => p.test(t2), L = (t2) => v.test(t2), T = /* @__PURE__ */ new Set(["length", "size", "percentage"]), A = (t2) => F(t2, T, V), j = (t2) => F(t2, "position", V), D = /* @__PURE__ */ new Set(["image", "url"]), O = (t2) => F(t2, D, H), I = (t2) => F(t2, "", z), _ = () => true, F = (t2, e2, r2) => {
    let n2 = p.exec(t2);
    return !!n2 && (n2[1] ? "string" == typeof e2 ? n2[1] === e2 : e2.has(n2[1]) : r2(n2[2]));
  }, B = (t2) => y.test(t2) && !b.test(t2), V = () => false, z = (t2) => x.test(t2), H = (t2) => w.test(t2), N = function(t2) {
    let e2, r2, a2;
    for (var s2 = arguments.length, h2 = Array(s2 > 1 ? s2 - 1 : 0), f2 = 1; f2 < s2; f2++)
      h2[f2 - 1] = arguments[f2];
    let p2 = function(s3) {
      let u2;
      return r2 = (e2 = { cache: ((t3) => {
        if (t3 < 1)
          return { get: () => void 0, set: () => {
          } };
        let e3 = 0, r3 = /* @__PURE__ */ new Map(), n2 = /* @__PURE__ */ new Map(), i2 = (i3, o2) => {
          r3.set(i3, o2), ++e3 > t3 && (e3 = 0, n2 = r3, r3 = /* @__PURE__ */ new Map());
        };
        return { get(t4) {
          let e4 = r3.get(t4);
          return void 0 !== e4 ? e4 : void 0 !== (e4 = n2.get(t4)) ? (i2(t4, e4), e4) : void 0;
        }, set(t4, e4) {
          r3.has(t4) ? r3.set(t4, e4) : i2(t4, e4);
        } };
      })((u2 = h2.reduce((t3, e3) => e3(t3), t2())).cacheSize), parseClassName: ((t3) => {
        let { separator: e3, experimentalParseClassName: r3 } = t3, n2 = 1 === e3.length, i2 = e3[0], o2 = e3.length, a3 = (t4) => {
          let r4, a4 = [], s4 = 0, l2 = 0;
          for (let u4 = 0; u4 < t4.length; u4++) {
            let c3 = t4[u4];
            if (0 === s4) {
              if (c3 === i2 && (n2 || t4.slice(u4, u4 + o2) === e3)) {
                a4.push(t4.slice(l2, u4)), l2 = u4 + o2;
                continue;
              }
              if ("/" === c3) {
                r4 = u4;
                continue;
              }
            }
            "[" === c3 ? s4++ : "]" === c3 && s4--;
          }
          let u3 = 0 === a4.length ? t4 : t4.substring(l2), c2 = u3.startsWith("!"), d2 = c2 ? u3.substring(1) : u3;
          return { modifiers: a4, hasImportantModifier: c2, baseClassName: d2, maybePostfixModifierPosition: r4 && r4 > l2 ? r4 - l2 : void 0 };
        };
        return r3 ? (t4) => r3({ className: t4, parseClassName: a3 }) : a3;
      })(u2), ...((t3) => {
        let e3 = ((t4) => {
          let { theme: e4, prefix: r4 } = t4, n2 = { nextPart: /* @__PURE__ */ new Map(), validators: [] };
          return l(Object.entries(t4.classGroups), r4).forEach((t5) => {
            let [r5, i2] = t5;
            o(i2, n2, r5, e4);
          }), n2;
        })(t3), { conflictingClassGroups: r3, conflictingClassGroupModifiers: a3 } = t3;
        return { getClassGroupId: (t4) => {
          let r4 = t4.split("-");
          return "" === r4[0] && 1 !== r4.length && r4.shift(), n(r4, e3) || ((t5) => {
            if (i.test(t5)) {
              let e4 = i.exec(t5)[1], r5 = e4 == null ? void 0 : e4.substring(0, e4.indexOf(":"));
              if (r5)
                return "arbitrary.." + r5;
            }
          })(t4);
        }, getConflictingClassGroupIds: (t4, e4) => {
          let n2 = r3[t4] || [];
          return e4 && a3[t4] ? [...n2, ...a3[t4]] : n2;
        } };
      })(u2) }).cache.get, a2 = e2.cache.set, p2 = g2, g2(s3);
    };
    function g2(t3) {
      let n2 = r2(t3);
      if (n2)
        return n2;
      let i2 = ((t4, e3) => {
        let { parseClassName: r3, getClassGroupId: n3, getConflictingClassGroupIds: i3 } = e3, o2 = [], a3 = t4.trim().split(c), s3 = "";
        for (let t5 = a3.length - 1; t5 >= 0; t5 -= 1) {
          let e4 = a3[t5], { modifiers: l2, hasImportantModifier: c2, baseClassName: d2, maybePostfixModifierPosition: h3 } = r3(e4), f3 = !!h3, p3 = n3(f3 ? d2.substring(0, h3) : d2);
          if (!p3) {
            if (!f3 || !(p3 = n3(d2))) {
              s3 = e4 + (s3.length > 0 ? " " + s3 : s3);
              continue;
            }
            f3 = false;
          }
          let g3 = u(l2).join(":"), m2 = c2 ? g3 + "!" : g3, v2 = m2 + p3;
          if (o2.includes(v2))
            continue;
          o2.push(v2);
          let y2 = i3(p3, f3);
          for (let t6 = 0; t6 < y2.length; ++t6) {
            let e5 = y2[t6];
            o2.push(m2 + e5);
          }
          s3 = e4 + (s3.length > 0 ? " " + s3 : s3);
        }
        return s3;
      })(t3, e2);
      return a2(t3, i2), i2;
    }
    return function() {
      return p2(d.apply(null, arguments));
    };
  }(() => {
    let t2 = f("colors"), e2 = f("spacing"), r2 = f("blur"), n2 = f("brightness"), i2 = f("borderColor"), o2 = f("borderRadius"), a2 = f("borderSpacing"), s2 = f("borderWidth"), l2 = f("contrast"), u2 = f("grayscale"), c2 = f("hueRotate"), d2 = f("invert"), h2 = f("gap"), p2 = f("gradientColorStops"), g2 = f("gradientColorStopPositions"), m2 = f("inset"), v2 = f("margin"), y2 = f("opacity"), b2 = f("padding"), x2 = f("saturate"), w2 = f("scale"), T2 = f("sepia"), D2 = f("skew"), F2 = f("space"), B2 = f("translate"), V2 = () => ["auto", "contain", "none"], z2 = () => ["auto", "hidden", "clip", "visible", "scroll"], H2 = () => ["auto", R, e2], N2 = () => [R, e2], U = () => ["", k, C], W = () => ["auto", S, R], K = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"], $ = () => ["solid", "dashed", "dotted", "double", "none"], G = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], q = () => ["start", "end", "center", "between", "around", "evenly", "stretch"], Q = () => ["", "0", R], Z = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], X = () => [S, R];
    return { cacheSize: 500, separator: ":", theme: { colors: [_], spacing: [k, C], blur: ["none", "", L, R], brightness: X(), borderColor: [t2], borderRadius: ["none", "", "full", L, R], borderSpacing: N2(), borderWidth: U(), contrast: X(), grayscale: Q(), hueRotate: X(), invert: Q(), gap: N2(), gradientColorStops: [t2], gradientColorStopPositions: [P, C], inset: H2(), margin: H2(), opacity: X(), padding: N2(), saturate: X(), scale: X(), sepia: Q(), skew: X(), space: N2(), translate: N2() }, classGroups: { aspect: [{ aspect: ["auto", "square", "video", R] }], container: ["container"], columns: [{ columns: [L] }], "break-after": [{ "break-after": Z() }], "break-before": [{ "break-before": Z() }], "break-inside": [{ "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"] }], "box-decoration": [{ "box-decoration": ["slice", "clone"] }], box: [{ box: ["border", "content"] }], display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"], float: [{ float: ["right", "left", "none", "start", "end"] }], clear: [{ clear: ["left", "right", "both", "none", "start", "end"] }], isolation: ["isolate", "isolation-auto"], "object-fit": [{ object: ["contain", "cover", "fill", "none", "scale-down"] }], "object-position": [{ object: [...K(), R] }], overflow: [{ overflow: z2() }], "overflow-x": [{ "overflow-x": z2() }], "overflow-y": [{ "overflow-y": z2() }], overscroll: [{ overscroll: V2() }], "overscroll-x": [{ "overscroll-x": V2() }], "overscroll-y": [{ "overscroll-y": V2() }], position: ["static", "fixed", "absolute", "relative", "sticky"], inset: [{ inset: [m2] }], "inset-x": [{ "inset-x": [m2] }], "inset-y": [{ "inset-y": [m2] }], start: [{ start: [m2] }], end: [{ end: [m2] }], top: [{ top: [m2] }], right: [{ right: [m2] }], bottom: [{ bottom: [m2] }], left: [{ left: [m2] }], visibility: ["visible", "invisible", "collapse"], z: [{ z: ["auto", M, R] }], basis: [{ basis: H2() }], "flex-direction": [{ flex: ["row", "row-reverse", "col", "col-reverse"] }], "flex-wrap": [{ flex: ["wrap", "wrap-reverse", "nowrap"] }], flex: [{ flex: ["1", "auto", "initial", "none", R] }], grow: [{ grow: Q() }], shrink: [{ shrink: Q() }], order: [{ order: ["first", "last", "none", M, R] }], "grid-cols": [{ "grid-cols": [_] }], "col-start-end": [{ col: ["auto", { span: ["full", M, R] }, R] }], "col-start": [{ "col-start": W() }], "col-end": [{ "col-end": W() }], "grid-rows": [{ "grid-rows": [_] }], "row-start-end": [{ row: ["auto", { span: [M, R] }, R] }], "row-start": [{ "row-start": W() }], "row-end": [{ "row-end": W() }], "grid-flow": [{ "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"] }], "auto-cols": [{ "auto-cols": ["auto", "min", "max", "fr", R] }], "auto-rows": [{ "auto-rows": ["auto", "min", "max", "fr", R] }], gap: [{ gap: [h2] }], "gap-x": [{ "gap-x": [h2] }], "gap-y": [{ "gap-y": [h2] }], "justify-content": [{ justify: ["normal", ...q()] }], "justify-items": [{ "justify-items": ["start", "end", "center", "stretch"] }], "justify-self": [{ "justify-self": ["auto", "start", "end", "center", "stretch"] }], "align-content": [{ content: ["normal", ...q(), "baseline"] }], "align-items": [{ items: ["start", "end", "center", "baseline", "stretch"] }], "align-self": [{ self: ["auto", "start", "end", "center", "stretch", "baseline"] }], "place-content": [{ "place-content": [...q(), "baseline"] }], "place-items": [{ "place-items": ["start", "end", "center", "baseline", "stretch"] }], "place-self": [{ "place-self": ["auto", "start", "end", "center", "stretch"] }], p: [{ p: [b2] }], px: [{ px: [b2] }], py: [{ py: [b2] }], ps: [{ ps: [b2] }], pe: [{ pe: [b2] }], pt: [{ pt: [b2] }], pr: [{ pr: [b2] }], pb: [{ pb: [b2] }], pl: [{ pl: [b2] }], m: [{ m: [v2] }], mx: [{ mx: [v2] }], my: [{ my: [v2] }], ms: [{ ms: [v2] }], me: [{ me: [v2] }], mt: [{ mt: [v2] }], mr: [{ mr: [v2] }], mb: [{ mb: [v2] }], ml: [{ ml: [v2] }], "space-x": [{ "space-x": [F2] }], "space-x-reverse": ["space-x-reverse"], "space-y": [{ "space-y": [F2] }], "space-y-reverse": ["space-y-reverse"], w: [{ w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", R, e2] }], "min-w": [{ "min-w": [R, e2, "min", "max", "fit"] }], "max-w": [{ "max-w": [R, e2, "none", "full", "min", "max", "fit", "prose", { screen: [L] }, L] }], h: [{ h: [R, e2, "auto", "min", "max", "fit", "svh", "lvh", "dvh"] }], "min-h": [{ "min-h": [R, e2, "min", "max", "fit", "svh", "lvh", "dvh"] }], "max-h": [{ "max-h": [R, e2, "min", "max", "fit", "svh", "lvh", "dvh"] }], size: [{ size: [R, e2, "auto", "min", "max", "fit"] }], "font-size": [{ text: ["base", L, C] }], "font-smoothing": ["antialiased", "subpixel-antialiased"], "font-style": ["italic", "not-italic"], "font-weight": [{ font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", E] }], "font-family": [{ font: [_] }], "fvn-normal": ["normal-nums"], "fvn-ordinal": ["ordinal"], "fvn-slashed-zero": ["slashed-zero"], "fvn-figure": ["lining-nums", "oldstyle-nums"], "fvn-spacing": ["proportional-nums", "tabular-nums"], "fvn-fraction": ["diagonal-fractions", "stacked-fractions"], tracking: [{ tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", R] }], "line-clamp": [{ "line-clamp": ["none", S, E] }], leading: [{ leading: ["none", "tight", "snug", "normal", "relaxed", "loose", k, R] }], "list-image": [{ "list-image": ["none", R] }], "list-style-type": [{ list: ["none", "disc", "decimal", R] }], "list-style-position": [{ list: ["inside", "outside"] }], "placeholder-color": [{ placeholder: [t2] }], "placeholder-opacity": [{ "placeholder-opacity": [y2] }], "text-alignment": [{ text: ["left", "center", "right", "justify", "start", "end"] }], "text-color": [{ text: [t2] }], "text-opacity": [{ "text-opacity": [y2] }], "text-decoration": ["underline", "overline", "line-through", "no-underline"], "text-decoration-style": [{ decoration: [...$(), "wavy"] }], "text-decoration-thickness": [{ decoration: ["auto", "from-font", k, C] }], "underline-offset": [{ "underline-offset": ["auto", k, R] }], "text-decoration-color": [{ decoration: [t2] }], "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"], "text-overflow": ["truncate", "text-ellipsis", "text-clip"], "text-wrap": [{ text: ["wrap", "nowrap", "balance", "pretty"] }], indent: [{ indent: N2() }], "vertical-align": [{ align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", R] }], whitespace: [{ whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"] }], break: [{ break: ["normal", "words", "all", "keep"] }], hyphens: [{ hyphens: ["none", "manual", "auto"] }], content: [{ content: ["none", R] }], "bg-attachment": [{ bg: ["fixed", "local", "scroll"] }], "bg-clip": [{ "bg-clip": ["border", "padding", "content", "text"] }], "bg-opacity": [{ "bg-opacity": [y2] }], "bg-origin": [{ "bg-origin": ["border", "padding", "content"] }], "bg-position": [{ bg: [...K(), j] }], "bg-repeat": [{ bg: ["no-repeat", { repeat: ["", "x", "y", "round", "space"] }] }], "bg-size": [{ bg: ["auto", "cover", "contain", A] }], "bg-image": [{ bg: ["none", { "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"] }, O] }], "bg-color": [{ bg: [t2] }], "gradient-from-pos": [{ from: [g2] }], "gradient-via-pos": [{ via: [g2] }], "gradient-to-pos": [{ to: [g2] }], "gradient-from": [{ from: [p2] }], "gradient-via": [{ via: [p2] }], "gradient-to": [{ to: [p2] }], rounded: [{ rounded: [o2] }], "rounded-s": [{ "rounded-s": [o2] }], "rounded-e": [{ "rounded-e": [o2] }], "rounded-t": [{ "rounded-t": [o2] }], "rounded-r": [{ "rounded-r": [o2] }], "rounded-b": [{ "rounded-b": [o2] }], "rounded-l": [{ "rounded-l": [o2] }], "rounded-ss": [{ "rounded-ss": [o2] }], "rounded-se": [{ "rounded-se": [o2] }], "rounded-ee": [{ "rounded-ee": [o2] }], "rounded-es": [{ "rounded-es": [o2] }], "rounded-tl": [{ "rounded-tl": [o2] }], "rounded-tr": [{ "rounded-tr": [o2] }], "rounded-br": [{ "rounded-br": [o2] }], "rounded-bl": [{ "rounded-bl": [o2] }], "border-w": [{ border: [s2] }], "border-w-x": [{ "border-x": [s2] }], "border-w-y": [{ "border-y": [s2] }], "border-w-s": [{ "border-s": [s2] }], "border-w-e": [{ "border-e": [s2] }], "border-w-t": [{ "border-t": [s2] }], "border-w-r": [{ "border-r": [s2] }], "border-w-b": [{ "border-b": [s2] }], "border-w-l": [{ "border-l": [s2] }], "border-opacity": [{ "border-opacity": [y2] }], "border-style": [{ border: [...$(), "hidden"] }], "divide-x": [{ "divide-x": [s2] }], "divide-x-reverse": ["divide-x-reverse"], "divide-y": [{ "divide-y": [s2] }], "divide-y-reverse": ["divide-y-reverse"], "divide-opacity": [{ "divide-opacity": [y2] }], "divide-style": [{ divide: $() }], "border-color": [{ border: [i2] }], "border-color-x": [{ "border-x": [i2] }], "border-color-y": [{ "border-y": [i2] }], "border-color-s": [{ "border-s": [i2] }], "border-color-e": [{ "border-e": [i2] }], "border-color-t": [{ "border-t": [i2] }], "border-color-r": [{ "border-r": [i2] }], "border-color-b": [{ "border-b": [i2] }], "border-color-l": [{ "border-l": [i2] }], "divide-color": [{ divide: [i2] }], "outline-style": [{ outline: ["", ...$()] }], "outline-offset": [{ "outline-offset": [k, R] }], "outline-w": [{ outline: [k, C] }], "outline-color": [{ outline: [t2] }], "ring-w": [{ ring: U() }], "ring-w-inset": ["ring-inset"], "ring-color": [{ ring: [t2] }], "ring-opacity": [{ "ring-opacity": [y2] }], "ring-offset-w": [{ "ring-offset": [k, C] }], "ring-offset-color": [{ "ring-offset": [t2] }], shadow: [{ shadow: ["", "inner", "none", L, I] }], "shadow-color": [{ shadow: [_] }], opacity: [{ opacity: [y2] }], "mix-blend": [{ "mix-blend": [...G(), "plus-lighter", "plus-darker"] }], "bg-blend": [{ "bg-blend": G() }], filter: [{ filter: ["", "none"] }], blur: [{ blur: [r2] }], brightness: [{ brightness: [n2] }], contrast: [{ contrast: [l2] }], "drop-shadow": [{ "drop-shadow": ["", "none", L, R] }], grayscale: [{ grayscale: [u2] }], "hue-rotate": [{ "hue-rotate": [c2] }], invert: [{ invert: [d2] }], saturate: [{ saturate: [x2] }], sepia: [{ sepia: [T2] }], "backdrop-filter": [{ "backdrop-filter": ["", "none"] }], "backdrop-blur": [{ "backdrop-blur": [r2] }], "backdrop-brightness": [{ "backdrop-brightness": [n2] }], "backdrop-contrast": [{ "backdrop-contrast": [l2] }], "backdrop-grayscale": [{ "backdrop-grayscale": [u2] }], "backdrop-hue-rotate": [{ "backdrop-hue-rotate": [c2] }], "backdrop-invert": [{ "backdrop-invert": [d2] }], "backdrop-opacity": [{ "backdrop-opacity": [y2] }], "backdrop-saturate": [{ "backdrop-saturate": [x2] }], "backdrop-sepia": [{ "backdrop-sepia": [T2] }], "border-collapse": [{ border: ["collapse", "separate"] }], "border-spacing": [{ "border-spacing": [a2] }], "border-spacing-x": [{ "border-spacing-x": [a2] }], "border-spacing-y": [{ "border-spacing-y": [a2] }], "table-layout": [{ table: ["auto", "fixed"] }], caption: [{ caption: ["top", "bottom"] }], transition: [{ transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", R] }], duration: [{ duration: X() }], ease: [{ ease: ["linear", "in", "out", "in-out", R] }], delay: [{ delay: X() }], animate: [{ animate: ["none", "spin", "ping", "pulse", "bounce", R] }], transform: [{ transform: ["", "gpu", "none"] }], scale: [{ scale: [w2] }], "scale-x": [{ "scale-x": [w2] }], "scale-y": [{ "scale-y": [w2] }], rotate: [{ rotate: [M, R] }], "translate-x": [{ "translate-x": [B2] }], "translate-y": [{ "translate-y": [B2] }], "skew-x": [{ "skew-x": [D2] }], "skew-y": [{ "skew-y": [D2] }], "transform-origin": [{ origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", R] }], accent: [{ accent: ["auto", t2] }], appearance: [{ appearance: ["none", "auto"] }], cursor: [{ cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", R] }], "caret-color": [{ caret: [t2] }], "pointer-events": [{ "pointer-events": ["none", "auto"] }], resize: [{ resize: ["none", "y", "x", ""] }], "scroll-behavior": [{ scroll: ["auto", "smooth"] }], "scroll-m": [{ "scroll-m": N2() }], "scroll-mx": [{ "scroll-mx": N2() }], "scroll-my": [{ "scroll-my": N2() }], "scroll-ms": [{ "scroll-ms": N2() }], "scroll-me": [{ "scroll-me": N2() }], "scroll-mt": [{ "scroll-mt": N2() }], "scroll-mr": [{ "scroll-mr": N2() }], "scroll-mb": [{ "scroll-mb": N2() }], "scroll-ml": [{ "scroll-ml": N2() }], "scroll-p": [{ "scroll-p": N2() }], "scroll-px": [{ "scroll-px": N2() }], "scroll-py": [{ "scroll-py": N2() }], "scroll-ps": [{ "scroll-ps": N2() }], "scroll-pe": [{ "scroll-pe": N2() }], "scroll-pt": [{ "scroll-pt": N2() }], "scroll-pr": [{ "scroll-pr": N2() }], "scroll-pb": [{ "scroll-pb": N2() }], "scroll-pl": [{ "scroll-pl": N2() }], "snap-align": [{ snap: ["start", "end", "center", "align-none"] }], "snap-stop": [{ snap: ["normal", "always"] }], "snap-type": [{ snap: ["none", "x", "y", "both"] }], "snap-strictness": [{ snap: ["mandatory", "proximity"] }], touch: [{ touch: ["auto", "none", "manipulation"] }], "touch-x": [{ "touch-pan": ["x", "left", "right"] }], "touch-y": [{ "touch-pan": ["y", "up", "down"] }], "touch-pz": ["touch-pinch-zoom"], select: [{ select: ["none", "text", "all", "auto"] }], "will-change": [{ "will-change": ["auto", "scroll", "contents", "transform", R] }], fill: [{ fill: [t2, "none"] }], "stroke-w": [{ stroke: [k, C, E] }], stroke: [{ stroke: [t2, "none"] }], sr: ["sr-only", "not-sr-only"], "forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }] }, conflictingClassGroups: { overflow: ["overflow-x", "overflow-y"], overscroll: ["overscroll-x", "overscroll-y"], inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"], "inset-x": ["right", "left"], "inset-y": ["top", "bottom"], flex: ["basis", "grow", "shrink"], gap: ["gap-x", "gap-y"], p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"], px: ["pr", "pl"], py: ["pt", "pb"], m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"], mx: ["mr", "ml"], my: ["mt", "mb"], size: ["w", "h"], "font-size": ["leading"], "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"], "fvn-ordinal": ["fvn-normal"], "fvn-slashed-zero": ["fvn-normal"], "fvn-figure": ["fvn-normal"], "fvn-spacing": ["fvn-normal"], "fvn-fraction": ["fvn-normal"], "line-clamp": ["display", "overflow"], rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"], "rounded-s": ["rounded-ss", "rounded-es"], "rounded-e": ["rounded-se", "rounded-ee"], "rounded-t": ["rounded-tl", "rounded-tr"], "rounded-r": ["rounded-tr", "rounded-br"], "rounded-b": ["rounded-br", "rounded-bl"], "rounded-l": ["rounded-tl", "rounded-bl"], "border-spacing": ["border-spacing-x", "border-spacing-y"], "border-w": ["border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"], "border-w-x": ["border-w-r", "border-w-l"], "border-w-y": ["border-w-t", "border-w-b"], "border-color": ["border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"], "border-color-x": ["border-color-r", "border-color-l"], "border-color-y": ["border-color-t", "border-color-b"], "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"], "scroll-mx": ["scroll-mr", "scroll-ml"], "scroll-my": ["scroll-mt", "scroll-mb"], "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"], "scroll-px": ["scroll-pr", "scroll-pl"], "scroll-py": ["scroll-pt", "scroll-pb"], touch: ["touch-x", "touch-y", "touch-pz"], "touch-x": ["touch"], "touch-y": ["touch"], "touch-pz": ["touch"] }, conflictingClassGroupModifiers: { "font-size": ["leading"] } };
  });
  r.d(e, {}, { QP: N });
}, r6(t, e, r) {
  var n, i = ((n = i || {})[n.Border = -1] = "Border", n[n.Data = 0] = "Data", n[n.Function = 1] = "Function", n[n.Position = 2] = "Position", n[n.Timing = 3] = "Timing", n[n.Alignment = 4] = "Alignment", n);
  let o = [1, 0], a = [2, 3], s = [3, 2], l = { L: [0, 1], M: o, Q: a, H: s }, u = /^\d*$/, c = /^[A-Z0-9 $%*+./:-]*$/, d = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:", h = [[-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30], [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28], [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30], [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]], f = [[-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25], [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49], [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68], [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]];
  class p {
    constructor(t2, e2, r2, n2) {
      __publicField(this, "size");
      __publicField(this, "mask");
      __publicField(this, "modules", []);
      __publicField(this, "types", []);
      if (this.version = t2, this.ecc = e2, t2 < 1 || t2 > 40)
        throw RangeError("Version value out of range");
      if (n2 < -1 || n2 > 7)
        throw RangeError("Mask value out of range");
      this.size = 4 * t2 + 17;
      let i2 = Array.from({ length: this.size }).fill(false);
      for (let t3 = 0; t3 < this.size; t3++)
        this.modules.push(i2.slice()), this.types.push(i2.map(() => 0));
      this.drawFunctionPatterns();
      let o2 = this.addEccAndInterleave(r2);
      if (this.drawCodewords(o2), -1 === n2) {
        let t3 = 1e9;
        for (let e3 = 0; e3 < 8; e3++) {
          this.applyMask(e3), this.drawFormatBits(e3);
          let r3 = this.getPenaltyScore();
          r3 < t3 && (n2 = e3, t3 = r3), this.applyMask(e3);
        }
      }
      this.mask = n2, this.applyMask(n2), this.drawFormatBits(n2);
    }
    getModule(t2, e2) {
      return t2 >= 0 && t2 < this.size && e2 >= 0 && e2 < this.size && this.modules[e2][t2];
    }
    drawFunctionPatterns() {
      for (let t3 = 0; t3 < this.size; t3++)
        this.setFunctionModule(6, t3, t3 % 2 == 0, i.Timing), this.setFunctionModule(t3, 6, t3 % 2 == 0, i.Timing);
      this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
      let t2 = this.getAlignmentPatternPositions(), e2 = t2.length;
      for (let r2 = 0; r2 < e2; r2++)
        for (let n2 = 0; n2 < e2; n2++)
          (0 !== r2 || 0 !== n2) && (0 !== r2 || n2 !== e2 - 1) && (r2 !== e2 - 1 || 0 !== n2) && this.drawAlignmentPattern(t2[r2], t2[n2]);
      this.drawFormatBits(0), this.drawVersion();
    }
    drawFormatBits(t2) {
      let e2 = this.ecc[1] << 3 | t2, r2 = e2;
      for (let t3 = 0; t3 < 10; t3++)
        r2 = r2 << 1 ^ (r2 >>> 9) * 1335;
      let n2 = (e2 << 10 | r2) ^ 21522;
      for (let t3 = 0; t3 <= 5; t3++)
        this.setFunctionModule(8, t3, m(n2, t3));
      this.setFunctionModule(8, 7, m(n2, 6)), this.setFunctionModule(8, 8, m(n2, 7)), this.setFunctionModule(7, 8, m(n2, 8));
      for (let t3 = 9; t3 < 15; t3++)
        this.setFunctionModule(14 - t3, 8, m(n2, t3));
      for (let t3 = 0; t3 < 8; t3++)
        this.setFunctionModule(this.size - 1 - t3, 8, m(n2, t3));
      for (let t3 = 8; t3 < 15; t3++)
        this.setFunctionModule(8, this.size - 15 + t3, m(n2, t3));
      this.setFunctionModule(8, this.size - 8, true);
    }
    drawVersion() {
      if (this.version < 7)
        return;
      let t2 = this.version;
      for (let e3 = 0; e3 < 12; e3++)
        t2 = t2 << 1 ^ (t2 >>> 11) * 7973;
      let e2 = this.version << 12 | t2;
      for (let t3 = 0; t3 < 18; t3++) {
        let r2 = m(e2, t3), n2 = this.size - 11 + t3 % 3, i2 = Math.floor(t3 / 3);
        this.setFunctionModule(n2, i2, r2), this.setFunctionModule(i2, n2, r2);
      }
    }
    drawFinderPattern(t2, e2) {
      for (let r2 = -4; r2 <= 4; r2++)
        for (let n2 = -4; n2 <= 4; n2++) {
          let o2 = Math.max(Math.abs(n2), Math.abs(r2)), a2 = t2 + n2, s2 = e2 + r2;
          a2 >= 0 && a2 < this.size && s2 >= 0 && s2 < this.size && this.setFunctionModule(a2, s2, 2 !== o2 && 4 !== o2, i.Position);
        }
    }
    drawAlignmentPattern(t2, e2) {
      for (let r2 = -2; r2 <= 2; r2++)
        for (let n2 = -2; n2 <= 2; n2++)
          this.setFunctionModule(t2 + n2, e2 + r2, 1 !== Math.max(Math.abs(n2), Math.abs(r2)), i.Alignment);
    }
    setFunctionModule(t2, e2, r2) {
      let n2 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : i.Function;
      this.modules[e2][t2] = r2, this.types[e2][t2] = n2;
    }
    addEccAndInterleave(t2) {
      let e2 = this.version, r2 = this.ecc;
      if (t2.length !== S(e2, r2))
        throw RangeError("Invalid argument");
      let n2 = f[r2[0]][e2], i2 = h[r2[0]][e2], o2 = Math.floor(C(e2) / 8), a2 = n2 - o2 % n2, s2 = Math.floor(o2 / n2), l2 = [], u2 = function(t3) {
        if (t3 < 1 || t3 > 255)
          throw RangeError("Degree out of range");
        let e3 = [];
        for (let r4 = 0; r4 < t3 - 1; r4++)
          e3.push(0);
        e3.push(1);
        let r3 = 1;
        for (let n3 = 0; n3 < t3; n3++) {
          for (let t4 = 0; t4 < e3.length; t4++)
            e3[t4] = E(e3[t4], r3), t4 + 1 < e3.length && (e3[t4] ^= e3[t4 + 1]);
          r3 = E(r3, 2);
        }
        return e3;
      }(i2);
      for (let e3 = 0, r3 = 0; e3 < n2; e3++) {
        let n3 = t2.slice(r3, r3 + s2 - i2 + (e3 < a2 ? 0 : 1));
        r3 += n3.length;
        let o3 = function(t3, e4) {
          let r4 = e4.map((t4) => 0);
          for (let n4 of t3) {
            let t4 = n4 ^ r4.shift();
            r4.push(0), e4.forEach((e5, n5) => r4[n5] ^= E(e5, t4));
          }
          return r4;
        }(n3, u2);
        e3 < a2 && n3.push(0), l2.push(n3.concat(o3));
      }
      let c2 = [];
      for (let t3 = 0; t3 < l2[0].length; t3++)
        l2.forEach((e3, r3) => {
          (t3 !== s2 - i2 || r3 >= a2) && c2.push(e3[t3]);
        });
      return c2;
    }
    drawCodewords(t2) {
      if (t2.length !== Math.floor(C(this.version) / 8))
        throw RangeError("Invalid argument");
      let e2 = 0;
      for (let r2 = this.size - 1; r2 >= 1; r2 -= 2) {
        6 === r2 && (r2 = 5);
        for (let n2 = 0; n2 < this.size; n2++)
          for (let i2 = 0; i2 < 2; i2++) {
            let o2 = r2 - i2, a2 = (r2 + 1 & 2) == 0 ? this.size - 1 - n2 : n2;
            !this.types[a2][o2] && e2 < 8 * t2.length && (this.modules[a2][o2] = m(t2[e2 >>> 3], 7 - (7 & e2)), e2++);
          }
      }
    }
    applyMask(t2) {
      if (t2 < 0 || t2 > 7)
        throw RangeError("Mask value out of range");
      for (let e2 = 0; e2 < this.size; e2++)
        for (let r2 = 0; r2 < this.size; r2++) {
          let n2;
          switch (t2) {
            case 0:
              n2 = (r2 + e2) % 2 == 0;
              break;
            case 1:
              n2 = e2 % 2 == 0;
              break;
            case 2:
              n2 = r2 % 3 == 0;
              break;
            case 3:
              n2 = (r2 + e2) % 3 == 0;
              break;
            case 4:
              n2 = (Math.floor(r2 / 3) + Math.floor(e2 / 2)) % 2 == 0;
              break;
            case 5:
              n2 = r2 * e2 % 2 + r2 * e2 % 3 == 0;
              break;
            case 6:
              n2 = (r2 * e2 % 2 + r2 * e2 % 3) % 2 == 0;
              break;
            case 7:
              n2 = ((r2 + e2) % 2 + r2 * e2 % 3) % 2 == 0;
              break;
            default:
              throw Error("Unreachable");
          }
          !this.types[e2][r2] && n2 && (this.modules[e2][r2] = !this.modules[e2][r2]);
        }
    }
    getPenaltyScore() {
      let t2 = 0;
      for (let e3 = 0; e3 < this.size; e3++) {
        let r3 = false, n2 = 0, i2 = [0, 0, 0, 0, 0, 0, 0];
        for (let o2 = 0; o2 < this.size; o2++)
          this.modules[e3][o2] === r3 ? 5 == ++n2 ? t2 += 3 : n2 > 5 && t2++ : (this.finderPenaltyAddHistory(n2, i2), r3 || (t2 += 40 * this.finderPenaltyCountPatterns(i2)), r3 = this.modules[e3][o2], n2 = 1);
        t2 += 40 * this.finderPenaltyTerminateAndCount(r3, n2, i2);
      }
      for (let e3 = 0; e3 < this.size; e3++) {
        let r3 = false, n2 = 0, i2 = [0, 0, 0, 0, 0, 0, 0];
        for (let o2 = 0; o2 < this.size; o2++)
          this.modules[o2][e3] === r3 ? 5 == ++n2 ? t2 += 3 : n2 > 5 && t2++ : (this.finderPenaltyAddHistory(n2, i2), r3 || (t2 += 40 * this.finderPenaltyCountPatterns(i2)), r3 = this.modules[o2][e3], n2 = 1);
        t2 += 40 * this.finderPenaltyTerminateAndCount(r3, n2, i2);
      }
      for (let e3 = 0; e3 < this.size - 1; e3++)
        for (let r3 = 0; r3 < this.size - 1; r3++) {
          let n2 = this.modules[e3][r3];
          n2 === this.modules[e3][r3 + 1] && n2 === this.modules[e3 + 1][r3] && n2 === this.modules[e3 + 1][r3 + 1] && (t2 += 3);
        }
      let e2 = 0;
      for (let t3 of this.modules)
        e2 = t3.reduce((t4, e3) => t4 + +!!e3, e2);
      let r2 = this.size * this.size;
      return t2 + (Math.ceil(Math.abs(20 * e2 - 10 * r2) / r2) - 1) * 10;
    }
    getAlignmentPatternPositions() {
      if (1 === this.version)
        return [];
      {
        let t2 = Math.floor(this.version / 7) + 2, e2 = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * t2 - 2)), r2 = [6];
        for (let n2 = this.size - 7; r2.length < t2; n2 -= e2)
          r2.splice(1, 0, n2);
        return r2;
      }
    }
    finderPenaltyCountPatterns(t2) {
      let e2 = t2[1], r2 = e2 > 0 && t2[2] === e2 && t2[3] === 3 * e2 && t2[4] === e2 && t2[5] === e2;
      return (r2 && t2[0] >= 4 * e2 && t2[6] >= e2 ? 1 : 0) + (r2 && t2[6] >= 4 * e2 && t2[0] >= e2 ? 1 : 0);
    }
    finderPenaltyTerminateAndCount(t2, e2, r2) {
      return t2 && (this.finderPenaltyAddHistory(e2, r2), e2 = 0), e2 += this.size, this.finderPenaltyAddHistory(e2, r2), this.finderPenaltyCountPatterns(r2);
    }
    finderPenaltyAddHistory(t2, e2) {
      0 === e2[0] && (t2 += this.size), e2.pop(), e2.unshift(t2);
    }
  }
  function g(t2, e2, r2) {
    if (e2 < 0 || e2 > 31 || t2 >>> e2 != 0)
      throw RangeError("Value out of range");
    for (let n2 = e2 - 1; n2 >= 0; n2--)
      r2.push(t2 >>> n2 & 1);
  }
  function m(t2, e2) {
    return (t2 >>> e2 & 1) != 0;
  }
  class v {
    constructor(t2, e2, r2) {
      if (this.mode = t2, this.numChars = e2, this.bitData = r2, e2 < 0)
        throw RangeError("Invalid argument");
      this.bitData = r2.slice();
    }
    getData() {
      return this.bitData.slice();
    }
  }
  let y = [1, 10, 12, 14], b = [2, 9, 11, 13], x = [4, 8, 16, 16];
  function w(t2, e2) {
    return t2[Math.floor((e2 + 7) / 17) + 1];
  }
  function k(t2) {
    let e2 = [];
    for (let r2 of t2)
      g(r2, 8, e2);
    return new v(x, t2.length, e2);
  }
  function C(t2) {
    if (t2 < 1 || t2 > 40)
      throw RangeError("Version number out of range");
    let e2 = (16 * t2 + 128) * t2 + 64;
    if (t2 >= 2) {
      let r2 = Math.floor(t2 / 7) + 2;
      e2 -= (25 * r2 - 10) * r2 - 55, t2 >= 7 && (e2 -= 36);
    }
    return e2;
  }
  function S(t2, e2) {
    return Math.floor(C(t2) / 8) - h[e2[0]][t2] * f[e2[0]][t2];
  }
  function E(t2, e2) {
    if (t2 >>> 8 != 0 || e2 >>> 8 != 0)
      throw RangeError("Byte out of range");
    let r2 = 0;
    for (let n2 = 7; n2 >= 0; n2--)
      r2 = r2 << 1 ^ (r2 >>> 7) * 285 ^ (e2 >>> n2 & 1) * t2;
    return r2;
  }
  function M(t2, e2) {
    var _a;
    let { ecc: r2 = "L", boostEcc: n2 = false, minVersion: h2 = 1, maxVersion: f2 = 40, maskPattern: m2 = -1, border: x2 = 1 } = e2 || {}, C2 = "string" == typeof t2 ? function(t3) {
      var e3, r3;
      if ("" === t3)
        return [];
      if (e3 = t3, u.test(e3))
        return [function(t4) {
          var e4;
          if (e4 = t4, !u.test(e4))
            throw RangeError("String contains non-numeric characters");
          let r4 = [];
          for (let e5 = 0; e5 < t4.length; ) {
            let n3 = Math.min(t4.length - e5, 3);
            g(Number.parseInt(t4.substring(e5, e5 + n3), 10), 3 * n3 + 1, r4), e5 += n3;
          }
          return new v(y, t4.length, r4);
        }(t3)];
      return (r3 = t3, c.test(r3)) ? [function(t4) {
        var e4;
        let r4;
        if (e4 = t4, !c.test(e4))
          throw RangeError("String contains unencodable characters in alphanumeric mode");
        let n3 = [];
        for (r4 = 0; r4 + 2 <= t4.length; r4 += 2) {
          let e5 = 45 * d.indexOf(t4.charAt(r4));
          g(e5 += d.indexOf(t4.charAt(r4 + 1)), 11, n3);
        }
        return r4 < t4.length && g(d.indexOf(t4.charAt(r4)), 6, n3), new v(b, t4.length, n3);
      }(t3)] : [k(function(t4) {
        t4 = encodeURI(t4);
        let e4 = [];
        for (let r4 = 0; r4 < t4.length; r4++)
          "%" !== t4.charAt(r4) ? e4.push(t4.charCodeAt(r4)) : (e4.push(Number.parseInt(t4.substring(r4 + 1, r4 + 3), 16)), r4 += 2);
        return e4;
      }(t3))];
    }(t2) : Array.isArray(t2) ? [k(t2)] : void 0;
    if (!C2)
      throw Error(`uqr only supports encoding string and binary data, but got: ${typeof t2}`);
    let E2 = function(t3, e3) {
      let r3, n3, i2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, l2 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40, u2 = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1, c2 = !(arguments.length > 5) || void 0 === arguments[5] || arguments[5];
      if (!(1 <= i2 && i2 <= l2 && l2 <= 40) || u2 < -1 || u2 > 7)
        throw RangeError("Invalid value");
      for (r3 = i2; ; r3++) {
        let i3 = 8 * S(r3, e3), o2 = function(t4, e4) {
          let r4 = 0;
          for (let n4 of t4) {
            let t5 = w(n4.mode, e4);
            if (n4.numChars >= 1 << t5)
              return 1 / 0;
            r4 += 4 + t5 + n4.bitData.length;
          }
          return r4;
        }(t3, r3);
        if (o2 <= i3) {
          n3 = o2;
          break;
        }
        if (r3 >= l2)
          throw RangeError("Data too long");
      }
      for (let t4 of [o, a, s])
        c2 && n3 <= 8 * S(r3, t4) && (e3 = t4);
      let d2 = [];
      for (let e4 of t3)
        for (let t4 of (g(e4.mode[0], 4, d2), g(e4.numChars, w(e4.mode, r3), d2), e4.getData()))
          d2.push(t4);
      let h3 = 8 * S(r3, e3);
      g(0, Math.min(4, h3 - d2.length), d2), g(0, (8 - d2.length % 8) % 8, d2);
      for (let t4 = 236; d2.length < h3; t4 ^= 253)
        g(t4, 8, d2);
      let f3 = Array.from({ length: Math.ceil(d2.length / 8) }, () => 0);
      return d2.forEach((t4, e4) => f3[e4 >>> 3] |= t4 << 7 - (7 & e4)), new p(r3, e3, f3, u2);
    }(C2, l[r2], h2, f2, m2, n2), M2 = function(t3) {
      let e3 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!e3)
        return t3;
      let { size: r3 } = t3, n3 = r3 + 2 * e3;
      t3.size = n3, t3.data.forEach((t4) => {
        for (let r4 = 0; r4 < e3; r4++)
          t4.unshift(false), t4.push(false);
      });
      for (let r4 = 0; r4 < e3; r4++)
        t3.data.unshift(Array.from({ length: n3 }, (t4) => false)), t3.data.push(Array.from({ length: n3 }, (t4) => false));
      let o2 = i.Border;
      t3.types.forEach((t4) => {
        for (let r4 = 0; r4 < e3; r4++)
          t4.unshift(o2), t4.push(o2);
      });
      for (let r4 = 0; r4 < e3; r4++)
        t3.types.unshift(Array.from({ length: n3 }, (t4) => o2)), t3.types.push(Array.from({ length: n3 }, (t4) => o2));
      return t3;
    }({ version: E2.version, maskPattern: E2.mask, size: E2.size, data: E2.modules, types: E2.types }, x2);
    return (e2 == null ? void 0 : e2.invert) && (M2.data = M2.data.map((t3) => t3.map((t4) => !t4))), (_a = e2 == null ? void 0 : e2.onEncoded) == null ? void 0 : _a.call(e2, M2), M2;
  }
  r.d(e, { lF: () => M });
}, X(t, e, r) {
  var n = r("D"), i = "function" == typeof Object.is ? Object.is : function(t2, e2) {
    return t2 === e2 && (0 !== t2 || 1 / t2 == 1 / e2) || t2 != t2 && e2 != e2;
  }, o = n.useState, a = n.useEffect, s = n.useLayoutEffect, l = n.useDebugValue;
  function u(t2) {
    var e2 = t2.getSnapshot;
    t2 = t2.value;
    try {
      var r2 = e2();
      return !i(t2, r2);
    } catch (t3) {
      return true;
    }
  }
  var c = "u" < typeof window || void 0 === window.document || void 0 === window.document.createElement ? function(t2, e2) {
    return e2();
  } : function(t2, e2) {
    var r2 = e2(), n2 = o({ inst: { value: r2, getSnapshot: e2 } }), i2 = n2[0].inst, c2 = n2[1];
    return s(function() {
      i2.value = r2, i2.getSnapshot = e2, u(i2) && c2({ inst: i2 });
    }, [t2, r2, e2]), a(function() {
      return u(i2) && c2({ inst: i2 }), t2(function() {
        u(i2) && c2({ inst: i2 });
      });
    }, [t2]), l(r2), r2;
  };
  e.useSyncExternalStore = void 0 !== n.useSyncExternalStore ? n.useSyncExternalStore : c;
}, hi(t, e, r) {
  var n = r("D"), i = r("Z"), o = "function" == typeof Object.is ? Object.is : function(t2, e2) {
    return t2 === e2 && (0 !== t2 || 1 / t2 == 1 / e2) || t2 != t2 && e2 != e2;
  }, a = i.useSyncExternalStore, s = n.useRef, l = n.useEffect, u = n.useMemo, c = n.useDebugValue;
  e.useSyncExternalStoreWithSelector = function(t2, e2, r2, n2, i2) {
    var d = s(null);
    if (null === d.current) {
      var h = { hasValue: false, value: null };
      d.current = h;
    } else
      h = d.current;
    var f = a(t2, (d = u(function() {
      function t3(t4) {
        if (!l2) {
          if (l2 = true, a2 = t4, t4 = n2(t4), void 0 !== i2 && h.hasValue) {
            var e3 = h.value;
            if (i2(e3, t4))
              return s2 = e3;
          }
          return s2 = t4;
        }
        if (e3 = s2, o(a2, t4))
          return e3;
        var r3 = n2(t4);
        return void 0 !== i2 && i2(e3, r3) ? (a2 = t4, e3) : (a2 = t4, s2 = r3);
      }
      var a2, s2, l2 = false, u2 = void 0 === r2 ? null : r2;
      return [function() {
        return t3(e2());
      }, null === u2 ? void 0 : function() {
        return t3(u2());
      }];
    }, [e2, r2, n2, i2]))[0], d[1]);
    return l(function() {
      h.hasValue = true, h.value = f;
    }, [f]), c(f), f;
  };
}, Z(t, e, r) {
  t.exports = r("X");
}, jU(t, e, r) {
  t.exports = r("hi");
} }]);
