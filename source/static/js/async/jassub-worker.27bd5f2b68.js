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
(() => {
  "use strict";
  var t, e, i, a = { Ne(t2, e2, i2) {
    var _t, _e;
    let a2 = "HANDLER", s2 = "APPLY", r2 = "CONSTRUCT", l2 = "RELEASE", o2 = Symbol("Abslink.proxy"), n2 = Symbol("Abslink.releaseProxy"), h2 = Symbol("Abslink.finalizer"), c2 = Symbol("Abslink.thrown"), g2 = (t3) => "object" == typeof t3 && null !== t3 || "function" == typeof t3, u = /* @__PURE__ */ new Map([["proxy", { canHandle: (t3) => g2(t3) && o2 in t3, serialize(t3, e3) {
      let i3 = t3[o2];
      return f(t3, e3, i3), [i3, []];
    }, deserialize: (t3, e3) => {
      var i3, a3;
      let l3;
      return i3 = e3, a3 = t3, l3 = /* @__PURE__ */ new Map(), i3.on("message", (t4) => {
        if (!(t4 == null ? void 0 : t4.id))
          return;
        let e4 = l3.get(t4.id);
        if (e4)
          try {
            e4(t4);
          } finally {
            l3.delete(t4.id);
          }
      }), function t4(e4) {
        var _a;
        let i4, a4 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [], l4 = false, o3 = /* @__PURE__ */ new Map(), h3 = new Proxy(function() {
        }, { get(i5, s3) {
          if (d(l4), s3 === n2)
            return async () => {
              for (let t5 of o3.values())
                t5[n2]();
              o3.clear(), m && m.unregister(h3), _(e4).finally(() => {
                e4.pendingListeners.clear();
              }), l4 = true;
            };
          if ("then" === s3) {
            if (0 === a4.length)
              return { then: () => h3 };
            let t5 = w(e4, { type: "GET", path: a4.map((t6) => t6.toString()) }).then((t6) => x(t6, e4.endpoint));
            return t5.then.bind(t5);
          }
          let r3 = o3.get(s3);
          if (r3)
            return r3;
          let c3 = t4(e4, [...a4, s3]);
          return o3.set(s3, c3), c3;
        }, set(t5, i5, s3) {
          d(l4);
          let [r3, o4] = v(s3, e4.endpoint);
          return w(e4, { type: "SET", path: [...a4, i5].map((t6) => t6.toString()), value: r3 }, o4).then((t6) => x(t6, e4.endpoint));
        }, apply(i5, r3, o4) {
          if (d(l4), "bind" === a4[a4.length - 1])
            return t4(e4, a4.slice(0, -1));
          let [n3, h4] = T(o4, e4);
          return w(e4, { type: s2, path: a4.map((t5) => t5.toString()), argumentList: n3 }, h4).then((t5) => x(t5, e4.endpoint));
        }, construct(t5, i5) {
          d(l4);
          let [s3, o4] = T(i5, e4);
          return w(e4, { type: r2, path: a4.map((t6) => t6.toString()), argumentList: s3 }, o4).then((t6) => x(t6, e4.endpoint));
        } });
        return i4 = ((_a = p.get(e4)) != null ? _a : 0) + 1, p.set(e4, i4), m && m.register(h3, e4, h3), h3;
      }({ endpoint: i3, pendingListeners: l3, rootMarkerID: a3 });
    } }], ["throw", { canHandle: (t3) => g2(t3) && c2 in t3, serialize(t3) {
      let { value: e3 } = t3;
      return [e3 instanceof Error ? { isError: true, value: { message: e3.message, name: e3.name, stack: e3.stack } } : { isError: false, value: e3 }, []];
    }, deserialize(t3) {
      if (t3.isError)
        throw Object.assign(Error(t3.value.message), t3.value);
      throw t3.value;
    } }]]);
    function f(t3, e3, i3) {
      return e3.on("message", function a3(n3) {
        var _a;
        let u2;
        if (!n3)
          return;
        let { id: f2, type: d2, path: _2, markerID: p2 } = { path: [], ...n3 };
        if (p2 !== i3)
          return;
        let m2 = ((_a = n3.argumentList) != null ? _a : []).map((t4) => x(t4, e3));
        try {
          let { parent: i4, RawValue: a4, lastSegment: o3 } = function(t4, e4) {
            let i5 = e4;
            for (let e5 of t4.slice(0, -1))
              Object.prototype.hasOwnProperty.call(i5, e5) && (i5 = i5[e5]);
            let a5 = t4[t4.length - 1], s3 = a5 ? i5[a5] : i5;
            return { parent: i5, RawValue: s3, lastSegment: a5 };
          }(_2, t3);
          switch (d2) {
            case "GET":
              u2 = a4;
              break;
            case "SET":
              i4[o3] = x(n3.value, e3), u2 = true;
              break;
            case s2:
              u2 = a4.apply(i4, m2);
              break;
            case r2:
              u2 = new a4(...m2);
              break;
            case l2:
              u2 = void 0;
              break;
            default:
              return;
          }
        } catch (t4) {
          u2 = { value: t4, [c2]: 0 };
        }
        Promise.resolve(u2).catch((t4) => ({ value: t4, [c2]: 0 })).then((s3) => {
          var _a2;
          d2 !== r2 || g2(s3) && c2 in s3 || (s3 = Object.assign(s3, { [o2]: P() }));
          let [n4, u3] = v(s3, e3);
          e3.postMessage({ ...n4, id: f2, markerID: i3 }, u3), d2 === l2 && (e3.off("message", a3), (_a2 = t3[h2]) == null ? void 0 : _a2.call(t3));
        }).catch((t4) => {
          let [a4, s3] = v({ value: TypeError("Unserializable return value"), [c2]: 0 }, e3);
          e3.postMessage({ ...a4, id: f2, markerID: i3 }, s3);
        });
      }), t3;
    }
    function d(t3) {
      if (t3)
        throw Error("Proxy has been released and is not useable");
    }
    async function _(t3) {
      await w(t3, { type: l2 });
    }
    let p = /* @__PURE__ */ new WeakMap(), m = "FinalizationRegistry" in globalThis && new FinalizationRegistry((t3) => {
      var _a;
      let e3 = ((_a = p.get(t3)) != null ? _a : 0) - 1;
      p.set(t3, e3), 0 === e3 && _(t3).finally(() => {
        t3.pendingListeners.clear();
      });
    }), y = /* @__PURE__ */ new WeakMap();
    function T(t3, e3) {
      let i3 = [], a3 = [];
      for (let s3 of t3) {
        let [t4, r3] = v(s3, e3.endpoint);
        i3.push(t4), a3.push(...r3);
      }
      return [i3, a3];
    }
    function v(t3, e3) {
      var _a;
      for (let [i3, s3] of u)
        if (s3.canHandle(t3)) {
          let [r3, l3] = s3.serialize(t3, e3);
          return [{ type: a2, name: i3, value: r3 }, l3];
        }
      return [{ type: "RAW", value: t3 }, (_a = y.get(t3)) != null ? _a : []];
    }
    function x(t3, e3) {
      switch (t3.type) {
        case a2:
          return u.get(t3.name).deserialize(t3.value, e3);
        case "RAW":
          return t3.value;
      }
    }
    function w(t3, e3) {
      let i3 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return new Promise((a3) => {
        let s3 = P();
        t3.pendingListeners.set(s3, a3), t3.endpoint.postMessage({ id: s3, ...e3, markerID: t3.rootMarkerID }, i3);
      });
    }
    let A = [], b = "0123456789abcdef";
    for (let t3 = 0; t3 < 256; t3++)
      A[t3] = b[t3 >> 4 & 15] + b[15 & t3];
    let E = 0, S = "";
    function P() {
      let t3 = 0;
      if (!S || E + 16 > 512)
        for (S = "", E = 0; t3 < 256; ++t3)
          S += A[256 * Math.random() | 0];
      return S.substring(E, ++E + 16);
    }
    let C = { 100: "Thin", 200: "ExtraLight", 300: "Light", 400: "Regular", 500: "Medium", 600: "SemiBold", 700: "Bold", 800: "ExtraBold", 900: "Black", 1e3: "UltraBlack" };
    class R {
      constructor({ family: t3, weight: e3, isItalic: i3, weightName: a3 }) {
        __publicField(this, "family");
        __publicField(this, "fullName");
        __publicField(this, "postscriptName");
        __publicField(this, "style");
        __privateAdd(this, _t, void 0);
        __privateAdd(this, _e, void 0);
        this.family = t3, __privateSet(this, _t, e3), __privateSet(this, _e, i3), "Regular" === a3 ? i3 ? this.style = "Italic" : this.style = "Regular" : this.style = a3 + (i3 ? " Italic" : ""), "Regular" === this.style ? this.fullName = t3 : this.fullName = `${t3} ${this.style}`, this.postscriptName = this.fullName.replace(/ /g, "-");
      }
      async blob() {
        var _a;
        let t3 = await fetch(`https://fonts.googleapis.com/css2?family=${this.family}:${__privateGet(this, _e) ? "ital," : ""}wght@${__privateGet(this, _e) ? "1," : ""}${__privateGet(this, _t)}`), e3 = await t3.text();
        for (let t4 of [/\/\* latin-ext \*\/[\s\S]+url\(([^)]+)\)/, /\/\* latin \*\/[\s\S]+url\(([^)]+)\)/, /url\(([^)]+)\)/]) {
          let i3 = (_a = e3.match(t4)) == null ? void 0 : _a[1];
          if (i3) {
            let t5 = await fetch(i3);
            if (t5.ok)
              return t5.blob();
          }
        }
        throw Error("Failed to load font blob");
      }
    }
    _t = new WeakMap();
    _e = new WeakMap();
    let B = /* @__PURE__ */ new Map();
    async function F() {
      if (0 === B.size)
        for (let t3 of (await i2.e("f").then(i2.t.bind(i2, "Nf", 19))).default.flatMap((t4) => function(t5) {
          let [e3, i3] = t5, a3 = [];
          for (let t6 of i3) {
            let i4 = "" + t6, s3 = i4.endsWith("i"), r3 = i4.replace("i", "");
            if (r3.includes("a")) {
              let [t7, i5] = r3.split("a").map((t8) => 100 * parseInt(t8));
              for (let r4 = t7; r4 <= i5; r4 += 100)
                a3.push(new R({ family: e3, weight: `${t7}..${i5}`, isItalic: s3, weightName: C[r4] }));
            } else
              a3.push(new R({ family: e3, weight: `${r3}00`, isItalic: s3, weightName: C[100 * parseInt(r3)] }));
          }
          return a3;
        }(t4)))
          B.set(t3.postscriptName.toLowerCase().replace(/-/g, ""), t3);
      return B;
    }
    async function D() {
      let { postscriptNames: t3 } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, e3 = await F();
      return t3 ? 0 === t3.length ? [] : t3.reduce((t4, i3) => {
        let a3 = e3.get(i3.toLowerCase().replace(/regular$/, "").replace(/-reg$/, "").replace(/[- ]/g, ""));
        return a3 && t4.push(a3), t4;
      }, []) : [...e3.values()];
    }
    let U = ["BT.601 TV", void 0, void 0, "BT.601 TV", "BT.601 PC", "BT.709 TV", "BT.709 PC", "SMPTE240M TV", "SMPTE240M PC", "FCC TV", "FCC PC"], M = { bt709: "BT.709", bt470bg: "BT.601", smpte170m: "BT.601", "bt2020-ncl": "BT.2020" }, L = new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0]), I = { "BT.601 TV": { "BT.709 TV": [1.0864, 0.096546, -0.014106, -0.072349, 0.845052, -0.027694, -0.014051, 0.058402, 1.0418, 0, 0, 0], "BT.709 PC": [0.948465, 0.078946, -0.018254, -0.075064, 0.73081, -0.035837, -0.014578, 0.049067, 0.912915, 0.062745, 0.062745, 0.062745], "BT.601 PC": [0.872569, -5863e-6, -5863e-6, -0.01151, 0.866922, -0.01151, -2235e-6, -2235e-6, 0.876196, 0.062745, 0.062745, 0.062745], "BT.2020 TV": [1.0363, 0.041089, -0.01846, -0.030397, 0.880729, -0.03624, -5903e-6, 0.078182, 1.0547, 0, 0, 0], "BT.2020 PC": [0.904456, 0.030232, -0.022078, -0.038211, 0.76215, -0.043344, -7421e-6, 0.066442, 0.924246, 0.062745, 0.062745, 0.062745] }, "BT.601 PC": { "BT.709 TV": [1.244521, 0.117679, -8287e-6, -0.067105, 0.977257, -0.01627, -0.013032, 0.069448, 1.188941, -0.073059, -0.073059, -0.073059], "BT.709 PC": [1.0864, 0.096546, -0.014106, -0.072349, 0.845052, -0.027694, -0.014051, 0.058402, 1.0418, 0, 0, 0], "BT.601 TV": [1.146164, 7771e-6, 7771e-6, 0.015257, 1.153649, 0.015257, 2963e-6, 2963e-6, 1.141356, -0.073059, -0.073059, -0.073059], "BT.2020 TV": [1.187488, 0.054547, -0.013243, -0.019347, 1.017872, -0.025999, -3757e-6, 0.091964, 1.203626, -0.073059, -0.073059, -0.073059], "BT.2020 PC": [1.0363, 0.041089, -0.01846, -0.030397, 0.880729, -0.03624, -5903e-6, 0.078182, 1.0547, 0, 0, 0] }, "BT.709 TV": { "BT.709 PC": [0.874263, -4169e-6, -4169e-6, -0.014024, 0.864408, -0.014024, -1416e-6, -1416e-6, 0.877016, 0.062745, 0.062745, 0.062745], "BT.601 TV": [0.9136, -0.10504, 9578e-6, 0.078478, 1.172167, 0.032222, 7922e-6, -0.067127, 0.9582, 0, 0, 0], "BT.601 PC": [0.798366, -0.096439, 4245e-6, 0.054914, 1.015645, 0.014281, 5544e-6, -0.060382, 0.840297, 0.062745, 0.062745, 0.062745], "BT.2020 TV": [0.9499, -0.054223, -2956e-6, 0.045506, 1.038105, -9944e-6, 4594e-6, 0.016118, 1.0129, 0, 0, 0], "BT.2020 PC": [0.830253, -0.0518, -6765e-6, 0.02595, 0.897881, -0.022759, 262e-5, 0.012743, 0.888347, 0.062745, 0.062745, 0.062745] }, "BT.709 PC": { "BT.709 TV": [1.143918, 5526e-6, 5526e-6, 0.018589, 1.156981, 0.018589, 1877e-6, 1877e-6, 1.140269, -0.073059, -0.073059, -0.073059], "BT.601 TV": [1.045561, -0.114051, 0.016429, 0.107927, 1.352975, 0.05527, 0.010895, -0.07454, 1.092685, -0.073059, -0.073059, -0.073059], "BT.601 PC": [0.9136, -0.10504, 9578e-6, 0.078478, 1.172167, 0.032222, 7922e-6, -0.067127, 0.9582, 0, 0, 0], "BT.2020 TV": [1.086885, -0.056202, 2161e-6, 0.070392, 1.20036, 7268e-6, 7106e-6, 0.020226, 1.154955, -0.073059, -0.073059, -0.073059], "BT.2020 PC": [0.9499, -0.054223, -2956e-6, 0.045506, 1.038105, -9944e-6, 4594e-6, 0.016118, 1.0129, 0, 0, 0] }, "BT.2020 TV": { "BT.709 TV": [1.0501, 0.054794, 3602e-6, -0.046071, 0.960743, 9298e-6, -4029e-6, -0.015537, 0.9871, 0, 0, 0], "BT.709 PC": [0.91729, 0.042982, -1986e-6, -0.053764, 0.830653, -5127e-6, -4702e-6, -0.014811, 0.865937, 0.062745, 0.062745, 0.062745], "BT.601 TV": [0.9637, -0.046316, 0.015276, 0.03338, 1.130366, 0.039424, 292e-5, -0.08405, 0.9453, 0, 0, 0], "BT.601 PC": [0.841393, -0.045837, 8268e-6, 0.016028, 0.979655, 0.021338, 1402e-6, -0.074995, 0.829218, 0.062745, 0.062745, 0.062745], "BT.2020 PC": [0.87328, -5151e-6, -5151e-6, -0.013294, 0.865137, -0.013294, -1163e-6, -1163e-6, 0.877269, 0.062745, 0.062745, 0.062745] }, "BT.2020 PC": { "BT.709 TV": [1.202254, 0.069205, 0.010929, -0.034825, 1.111325, 0.028206, -3046e-6, -0.016146, 1.125249, -0.073059, -0.073059, -0.073059], "BT.709 PC": [1.0501, 0.054794, 3602e-6, -0.046071, 0.960743, 9298e-6, -4029e-6, -0.015537, 0.9871, 0, 0, 0], "BT.601 TV": [1.103897, -0.045898, 0.024217, 0.055622, 1.304422, 0.062502, 4865e-6, -0.09414, 1.077664, -0.073059, -0.073059, -0.073059], "BT.601 PC": [0.9637, -0.046316, 0.015276, 0.03338, 1.130366, 0.039424, 292e-5, -0.08405, 0.9453, 0, 0, 0], "BT.2020 TV": [1.145221, 6828e-6, 6828e-6, 0.017622, 1.156015, 0.017622, 1541e-6, 1541e-6, 1.139934, -0.073059, -0.073059, -0.073059] }, "FCC TV": { "BT.709 TV": [1.0874, 0.097509, -0.012742, -0.073666, 0.849372, -0.025058, -0.013734, 0.053119, 1.0378, 0, 0, 0], "BT.709 PC": [0.949324, 0.079773, -0.017075, -0.076279, 0.734546, -0.033581, -0.014221, 0.044505, 0.909479, 0.062745, 0.062745, 0.062745], "BT.601 TV": [1.001, 932e-6, 1348e-6, -843e-6, 1.005025, 2652e-6, -157e-6, -5957e-6, 0.996, 0, 0, 0], "BT.601 PC": [0.873427, -5063e-6, -4698e-6, -0.012309, 0.871277, -9239e-6, -2295e-6, -739e-5, 0.872761, 0.062745, 0.062745, 0.062745], "BT.2020 TV": [1.0373, 0.042057, -0.01709, -0.031439, 0.885327, -0.03361, -5861e-6, 0.072615, 1.0507, 0, 0, 0], "BT.2020 PC": [0.905315, 0.031062, -0.020895, -0.039185, 0.766131, -0.041093, -7306e-6, 0.061631, 0.920811, 0.062745, 0.062745, 0.062745] }, "FCC PC": { "BT.709 TV": [1.245686, 0.118801, -6708e-6, -0.068526, 0.982253, -0.013192, -0.012776, 0.063329, 1.184283, -0.073059, -0.073059, -0.073059], "BT.709 PC": [1.0874, 0.097509, -0.012742, -0.073666, 0.849372, -0.025058, -0.013734, 0.053119, 1.0378, 0, 0, 0], "BT.601 TV": [1.147328, 8859e-6, 9332e-6, 0.014375, 1.159448, 0.018353, 268e-5, -3923e-6, 1.136698, -0.073059, -0.073059, -0.073059], "BT.601 PC": [1.001, 932e-6, 1348e-6, -843e-6, 1.005025, 2652e-6, -157e-6, -5957e-6, 0.996, 0, 0, 0], "BT.2020 TV": [1.188652, 0.055675, -0.011658, -0.020455, 1.023185, -0.022927, -3814e-6, 0.085524, 1.198968, -0.073059, -0.073059, -0.073059], "BT.2020 PC": [1.0373, 0.042057, -0.01709, -0.031439, 0.885327, -0.03361, -5861e-6, 0.072615, 1.0507, 0, 0, 0] }, "SMPTE240M TV": { "BT.709 TV": [0.9994, -314e-6, -3437e-6, 534e-6, 0.981134, -0.011363, 66e-6, 0.01918, 1.0148, 0, 0, 0], "BT.709 PC": [0.873747, -4432e-6, -7176e-6, -0.013276, 0.848114, -0.023727, -1648e-6, 0.015142, 0.889726, 0.062745, 0.062745, 0.062745], "BT.601 TV": [0.913, -0.105114, 6269e-6, 0.077395, 1.150759, 0.020731, 9605e-6, -0.045646, 0.973, 0, 0, 0], "BT.601 PC": [0.797851, -0.096492, 135e-5, 0.054241, 0.997118, 4465e-6, 6732e-6, -0.041802, 0.853008, 0.062745, 0.062745, 0.062745], "BT.2020 TV": [0.9493, -0.054572, -6432e-6, 0.045102, 1.018308, -0.021268, 5598e-6, 0.036264, 1.0277, 0, 0, 0], "BT.2020 PC": [0.829738, -0.052094, -9807e-6, 0.025874, 0.880769, -0.032428, 3211e-6, 0.030149, 0.901058, 0.062745, 0.062745, 0.062745] }, "SMPTE240M PC": { "BT.709 TV": [1.14322, 5153e-6, 1598e-6, 0.018827, 1.135135, 5283e-6, 2337e-6, 0.024095, 1.157502, -0.073059, -0.073059, -0.073059], "BT.709 PC": [0.9994, -314e-6, -3437e-6, 534e-6, 0.981134, -0.011363, 66e-6, 0.01918, 1.0148, 0, 0, 0], "BT.601 TV": [1.044863, -0.114151, 0.012647, 0.106325, 1.328236, 0.041819, 0.013196, -0.049701, 1.109917, -0.073059, -0.073059, -0.073059], "BT.601 PC": [0.913, -0.105114, 6269e-6, 0.077395, 1.150759, 0.020731, 9605e-6, -0.045646, 0.973, 0, 0, 0], "BT.2020 TV": [1.086186, -0.056614, -1812e-6, 0.069564, 1.177454, -5992e-6, 8633e-6, 0.043544, 1.172188, -0.073059, -0.073059, -0.073059], "BT.2020 PC": [0.9493, -0.054572, -6432e-6, 0.045102, 1.018308, -0.021268, 5598e-6, 0.036264, 1.0277, 0, 0, 0] } };
    class z {
      constructor(t3) {
        __publicField(this, "canvas");
        __publicField(this, "_scheduledResize");
        __publicField(this, "colorMatrix", L);
        this.canvas = t3;
      }
      static isSupported(t3) {
        try {
          return new this(t3);
        } catch (t4) {
        }
      }
      resizeCanvas(t3, e3) {
        this._scheduledResize = t3 && e3 && (this.canvas.width !== t3 || this.canvas.height !== e3) ? { width: t3, height: e3 } : void 0;
      }
      applyScheduledResize() {
        if (!this._scheduledResize)
          return;
        let t3 = this._scheduledResize;
        return this._scheduledResize = void 0, this.canvas.width = t3.width, this.canvas.height = t3.height, t3;
      }
      packAtlas(t3, e3) {
        var _a;
        let i3 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, a3 = arguments.length > 3 && void 0 !== arguments[3] && arguments[3], s3 = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : e3, r3 = /* @__PURE__ */ new Map(), l3 = [], o3 = { index: 0, y: 0 };
        for (let n3 of (e3 += i3, s3 += i3, t3)) {
          let { img: t4, sourceKey: h3 } = n3, c3 = h3 && r3.get(h3);
          if (c3) {
            n3.x = c3.x, n3.y = c3.y, n3.layer = c3.layer;
            continue;
          }
          let g3 = ((_a = n3.packW) != null ? _a : t4.w) + i3, u2 = t4.h + i3, f2 = a3 ? 0 : Math.max(0, l3.length - 1);
          for (; f2 < l3.length && !function(t5, e4, i4, a4, s4, r4) {
            let l4 = s4 - i4 + 1, o4 = t5.length;
            for (let i5 = 0; i5 < o4; i5++) {
              let s5 = t5[i5], n4 = s5.x + e4;
              if (n4 > a4)
                break;
              if (s5.y >= l4)
                continue;
              let h4 = s5.y;
              for (let e5 = i5 + 1; e5 < o4; e5++) {
                let i6 = t5[e5];
                if (i6.x >= n4 || i6.y > h4 && (h4 = i6.y) >= l4)
                  break;
              }
              h4 < l4 && (l4 = h4, r4.index = i5, r4.y = h4);
            }
            return l4 <= s4 - i4;
          }(l3[f2], g3, u2, e3, s3, o3); )
            f2++;
          f2 === l3.length && (l3.push([{ x: 0, y: 0, w: e3 }]), a3 || r3.clear(), o3.index = 0, o3.y = 0), n3.x = function(t5, e4, i4, a4) {
            let { index: s4, y: r4 } = e4, l4 = t5[s4].x, o4 = l4 + i4, n4 = r4 + a4, h4 = s4;
            for (; h4 < t5.length && t5[h4].x + t5[h4].w <= o4; )
              h4++;
            if (h4 < t5.length && t5[h4].x < o4) {
              let e5 = t5[h4];
              e5.w -= o4 - e5.x, e5.x = o4;
            }
            return t5.splice(s4, h4 - s4, { x: l4, y: n4, w: i4 }), s4 + 1 < t5.length && t5[s4 + 1].y === n4 && (t5[s4].w += t5[s4 + 1].w, t5.splice(s4 + 1, 1)), s4 > 0 && t5[s4 - 1].y === n4 && (t5[s4 - 1].w += t5[s4].w, t5.splice(s4, 1)), l4;
          }(l3[f2], o3, g3, u2), n3.y = o3.y, n3.layer = f2, h3 && r3.set(h3, n3);
        }
        return l3.length;
      }
      destroy() {
      }
    }
    let N = (t3) => t3 < 0 ? 0 : t3 > 1 ? 255 : Math.round(255 * t3), k = { alpha: true, desynchronized: true, willReadFrequently: false };
    class O extends z {
      constructor(t3) {
        super(t3);
        __publicField(this, "ctx");
        __publicField(this, "bufferCtx");
        __publicField(this, "bufferCanvas", new OffscreenCanvas(1024, 1024));
        __publicField(this, "colorTable", new Uint32Array(256));
        __publicField(this, "pagePixels", new Uint32Array(1048576));
        __publicField(this, "pageImageData", new ImageData(new Uint8ClampedArray(this.pagePixels.buffer), 1024, 1024));
        let e3 = t3.getContext("2d", k), i3 = this.bufferCanvas.getContext("2d", k);
        if (!e3 || !i3)
          throw Error("Could not get 2D context");
        this.ctx = e3, this.bufferCtx = i3, this.ctx.imageSmoothingEnabled = false;
      }
      setColorConversion(t3) {
        this.colorMatrix = t3;
      }
      render(t3, e3) {
        this.applyScheduledResize() && (this.ctx.imageSmoothingEnabled = false), this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        let i3 = [], a3 = 0, s3 = 0;
        for (let e4 of t3)
          i3.push({ img: e4, sourceKey: 0, x: 0, y: 0, layer: 0 }), a3 = Math.max(a3, e4.w), s3 = Math.max(s3, e4.h);
        let r3 = this.bufferCanvas;
        (a3 > r3.width || s3 > r3.height) && (a3 > r3.width && (r3.width = a3), s3 > r3.height && (r3.height = s3), this.pagePixels = new Uint32Array(r3.width * r3.height), this.pageImageData = new ImageData(new Uint8ClampedArray(this.pagePixels.buffer), r3.width, r3.height));
        let { width: l3, height: o3 } = r3, n3 = this.pagePixels, h3 = this.colorTable, c3 = self.HEAPU32RAW, g3 = this.colorMatrix, u2 = this.packAtlas(i3, l3, 0, false, o3);
        for (let t4 = 0, a4 = 0; t4 < u2; t4++) {
          let s4 = a4, o4 = 0, u3 = 0;
          for (; s4 < i3.length && i3[s4].layer === t4; s4++) {
            let { img: t5, x: a5, y: r4 } = i3[s4], { w: f2, h: d2, stride: _2 } = t5, p2 = (t5.color >>> 24 & 255) / 255, m2 = (t5.color >>> 16 & 255) / 255, y2 = (t5.color >>> 8 & 255) / 255, T2 = N(g3[0] * p2 + g3[3] * m2 + g3[6] * y2 + g3[9]), v2 = N(g3[1] * p2 + g3[4] * m2 + g3[7] * y2 + g3[10]), x2 = N(g3[2] * p2 + g3[5] * m2 + g3[8] * y2 + g3[11]) << 16 | v2 << 8 | T2, w2 = (255 - (255 & t5.color)) / 255;
            for (let t6 = 1; t6 < 256; t6++)
              h3[t6] = Math.round(w2 * t6) << 24 | x2;
            let A2 = r4 * l3 + a5;
            for (let i4 = 0, a6 = t5.bitmap, s5 = A2; i4 < d2; i4++, a6 += _2, s5 += l3) {
              let t6 = Math.min(3 & -a6, f2), i5 = t6 + (f2 - t6 & -4);
              for (let i6 = 0; i6 < t6; i6++)
                n3[s5 + i6] = h3[e3[a6 + i6]];
              for (let e4 = a6 + t6 >>> 2, r5 = a6 + i5 >>> 2, l4 = s5 + t6; e4 < r5; e4++, l4 += 4) {
                let t7 = c3[e4];
                n3[l4] = h3[255 & t7], n3[l4 + 1] = h3[t7 >>> 8 & 255], n3[l4 + 2] = h3[t7 >>> 16 & 255], n3[l4 + 3] = h3[t7 >>> 24];
              }
              for (let t7 = i5; t7 < f2; t7++)
                n3[s5 + t7] = h3[e3[a6 + t7]];
            }
            o4 = Math.max(o4, a5 + f2), u3 = Math.max(u3, r4 + d2);
          }
          this.bufferCtx.putImageData(this.pageImageData, 0, 0, 0, 0, o4, u3);
          for (let t5 = a4; t5 < s4; t5++) {
            let { img: e4, x: a5, y: s5 } = i3[t5];
            this.ctx.drawImage(r3, a5, s5, e4.w, e4.h, e4.dst_x, e4.dst_y, e4.w, e4.h);
          }
          a4 = s4;
        }
      }
      destroy() {
        this.ctx = this.bufferCtx = this.bufferCanvas = null;
      }
    }
    function V(t3, e3, i3) {
      return (16384 * i3 + e3) * 16384 + t3;
    }
    class X extends z {
      constructor(t3) {
        super(t3);
        __publicField(this, "gl");
        __publicField(this, "program");
        __publicField(this, "u_resolution", null);
        __publicField(this, "u_colorMatrix", null);
        __publicField(this, "u_colorOffset", null);
        __publicField(this, "ctrl", new AbortController());
        t3.addEventListener("webglcontextlost", (t4) => {
          t4.preventDefault(), this.gl = null;
        }, this.ctrl), t3.addEventListener("webglcontextrestored", () => this._initGL(), this.ctrl);
      }
      createProgram(t3, e3) {
        let i3 = this.createShader(this.gl.VERTEX_SHADER, t3), a3 = this.createShader(this.gl.FRAGMENT_SHADER, e3), s3 = this.gl.createProgram();
        if (!s3)
          throw Error("Failed to create program");
        if (this.gl.attachShader(s3, i3), this.gl.attachShader(s3, a3), this.gl.linkProgram(s3), !this.gl.getProgramParameter(s3, this.gl.LINK_STATUS)) {
          let t4 = this.gl.getProgramInfoLog(s3);
          throw this.gl.deleteProgram(s3), Error("Failed to link program: " + t4);
        }
        this.gl.deleteShader(i3), this.gl.deleteShader(a3), this.program = s3;
      }
      createShader(t3, e3) {
        let i3 = this.gl.createShader(t3);
        if (!i3)
          throw Error("Failed to create shader");
        if (this.gl.shaderSource(i3, e3), this.gl.compileShader(i3), !this.gl.getShaderParameter(i3, this.gl.COMPILE_STATUS)) {
          let t4 = this.gl.getShaderInfoLog(i3);
          throw this.gl.deleteShader(i3), Error("Failed to compile shader: " + t4);
        }
        return i3;
      }
      setColorConversion(t3) {
        this.colorMatrix = t3, this.gl && (this.gl.uniformMatrix3fv(this.u_colorMatrix, false, t3.subarray(0, 9)), this.gl.uniform3fv(this.u_colorOffset, t3.subarray(9)));
      }
      beginFrame(t3) {
        let e3 = this.applyScheduledResize();
        return e3 && (this.gl.viewport(0, 0, e3.width, e3.height), this.gl.uniform2f(this.u_resolution, e3.width, e3.height)), this.gl.clear(this.gl.COLOR_BUFFER_BIT), 0 !== t3.length || (this.gl.flush(), false);
      }
      applyCommonState(t3) {
        this.gl.enable(this.gl.BLEND), this.gl.blendFunc(this.gl.ONE, this.gl.ONE_MINUS_SRC_ALPHA), this.gl.useProgram(this.program), this.gl.uniform1i(t3, 0), this.setColorConversion(this.colorMatrix), this.gl.pixelStorei(this.gl.UNPACK_ALIGNMENT, 1), this.gl.clearColor(0, 0, 0, 0), this.gl.activeTexture(this.gl.TEXTURE0), this.gl.viewport(0, 0, this.canvas.width, this.canvas.height), this.gl.uniform2f(this.u_resolution, this.canvas.width, this.canvas.height);
      }
    }
    let Y = `
precision highp float;

// Quad position attribute (0,0), (1,0), (0,1), (1,0), (1,1), (0,1)
attribute vec2 a_quadPos;

uniform vec2 u_resolution;
uniform vec2 u_atlasSize;

// Per-image attributes
attribute vec4 a_destRect;  // x, y, w, h
attribute vec2 a_srcXY;     // atlas x, y
attribute vec4 a_color;     // r, g, b, a

varying highp vec2 v_quadPos;
varying highp vec2 v_srcUV;
varying highp vec2 v_sizeUV;
varying mediump vec4 v_color;

void main() {
  vec2 pixelPos = a_destRect.xy + a_quadPos * a_destRect.zw;
  vec2 clipPos = (pixelPos / u_resolution) * 2.0 - 1.0;
  clipPos.y = -clipPos.y;

  gl_Position = vec4(clipPos, 0.0, 1.0);
  v_quadPos = a_quadPos;
  v_srcUV = a_srcXY / u_atlasSize;
  v_sizeUV = a_destRect.zw / u_atlasSize;
  v_color = a_color;
}
`, G = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
#define PRECISION highp
#else
#define PRECISION mediump
#endif

precision PRECISION float;

uniform sampler2D u_tex;
uniform mat3 u_colorMatrix;
uniform vec3 u_colorOffset;

varying PRECISION vec2 v_quadPos;
varying PRECISION vec2 v_srcUV;
varying PRECISION vec2 v_sizeUV;
varying mediump vec4 v_color;

void main() {
  // The alpha channel contains the mask.
  float mask = texture2D(u_tex, v_srcUV + v_quadPos * v_sizeUV).a;

  // Convert to the color space of the video (identity if no conversion needed)
  vec3 correctedColor = clamp(u_colorMatrix * v_color.rgb + u_colorOffset, 0.0, 1.0);

  // libass color alpha: 0 = opaque, 255 = transparent (inverted)
  float colorAlpha = 1.0 - v_color.a;

  // Final alpha = colorAlpha * mask
  float a = colorAlpha * mask;

  // Premultiplied alpha output
  gl_FragColor = vec4(correctedColor * a, a);
}
`, q = new Float32Array([0, 0, 1, 0, 0, 1, 1, 0, 1, 1, 0, 1]);
    class $ extends X {
      constructor(t3) {
        super(t3);
        __publicField(this, "maxAtlasSize", 0);
        __publicField(this, "atlasPadding", 0);
        __publicField(this, "instancedArraysExt", null);
        __publicField(this, "u_tex", null);
        __publicField(this, "u_atlasSize", null);
        __publicField(this, "a_quadPos", -1);
        __publicField(this, "a_destRect", -1);
        __publicField(this, "a_srcXY", -1);
        __publicField(this, "a_color", -1);
        __publicField(this, "quadPosBuffer");
        __publicField(this, "instanceBuffer");
        __publicField(this, "instanceData", new Float32Array(0));
        __publicField(this, "instanceCapacity", 0);
        __publicField(this, "instanceStride", 0);
        __publicField(this, "atlasPages", []);
        __publicField(this, "atlasFullAt", 0);
        __publicField(this, "atlasSize", 0);
        __publicField(this, "maxTextureSize", 0);
        __publicField(this, "uploadCache", /* @__PURE__ */ new Map());
        __publicField(this, "copyData", new Uint8Array(0));
        try {
          this._initGL();
        } catch (t4) {
          throw this.destroy(), t4;
        }
      }
      _initGL() {
        var _a, _b, _c;
        let t3 = this.canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, preserveDrawingBuffer: false, stencil: false, desynchronized: true, powerPreference: "default" });
        if (!t3)
          throw Error("Could not get WebGL context");
        this.gl = t3;
        let e3 = !!((_a = t3.getShaderPrecisionFormat(t3.FRAGMENT_SHADER, t3.HIGH_FLOAT)) == null ? void 0 : _a.precision);
        this.atlasPages = [], this.atlasSize = 0, this.uploadCache.clear(), this.maxTextureSize = t3.getParameter(t3.MAX_TEXTURE_SIZE), this.instancedArraysExt = this.gl.getExtension("ANGLE_instanced_arrays"), this.createProgram(Y, G);
        let i3 = (_c = (_b = t3.getShaderPrecisionFormat(t3.FRAGMENT_SHADER, t3.MEDIUM_FLOAT)) == null ? void 0 : _b.precision) != null ? _c : 10;
        this.maxAtlasSize = e3 ? Math.min(this.maxTextureSize, 2048) : Math.min(this.maxTextureSize, 2 ** Math.max(6, i3 - 1)), this.atlasPadding = +!e3, this.u_resolution = this.gl.getUniformLocation(this.program, "u_resolution"), this.u_tex = this.gl.getUniformLocation(this.program, "u_tex"), this.u_colorMatrix = this.gl.getUniformLocation(this.program, "u_colorMatrix"), this.u_colorOffset = this.gl.getUniformLocation(this.program, "u_colorOffset"), this.u_atlasSize = this.gl.getUniformLocation(this.program, "u_atlasSize"), this.a_quadPos = this.gl.getAttribLocation(this.program, "a_quadPos"), this.a_destRect = this.gl.getAttribLocation(this.program, "a_destRect"), this.a_srcXY = this.gl.getAttribLocation(this.program, "a_srcXY"), this.a_color = this.gl.getAttribLocation(this.program, "a_color"), this.quadPosBuffer = this.gl.createBuffer(), this.gl.bindBuffer(this.gl.ARRAY_BUFFER, this.quadPosBuffer), this.gl.bufferData(this.gl.ARRAY_BUFFER, q, this.gl.STATIC_DRAW), this.instanceBuffer = this.gl.createBuffer(), this.instanceCapacity = 0;
        let a3 = this.instancedArraysExt ? 10 : 72;
        this.ensureInstanceCapacity(256, a3), this.gl.bindBuffer(this.gl.ARRAY_BUFFER, this.instanceBuffer), this.instancedArraysExt ? (this.vertexAttrib(this.a_destRect, 4, 40, 0, 1), this.vertexAttrib(this.a_srcXY, 2, 40, 16, 1), this.vertexAttrib(this.a_color, 4, 40, 24, 1), this.gl.bindBuffer(this.gl.ARRAY_BUFFER, this.quadPosBuffer), this.vertexAttrib(this.a_quadPos, 2, 0, 0)) : (this.vertexAttrib(this.a_quadPos, 2, 48, 0), this.vertexAttrib(this.a_destRect, 4, 48, 8), this.vertexAttrib(this.a_srcXY, 2, 48, 24), this.vertexAttrib(this.a_color, 4, 48, 32)), this.applyCommonState(this.u_tex), this.gl.uniform2f(this.u_atlasSize, 1, 1);
      }
      vertexAttrib(t3, e3, i3, a3) {
        var _a;
        let s3 = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        this.gl.enableVertexAttribArray(t3), this.gl.vertexAttribPointer(t3, e3, this.gl.FLOAT, false, i3, a3), s3 && ((_a = this.instancedArraysExt) == null ? void 0 : _a.vertexAttribDivisorANGLE(t3, s3));
      }
      ensureInstanceCapacity(t3, e3) {
        t3 <= this.instanceCapacity || (this.instanceCapacity = Math.max(t3, 2 * this.instanceCapacity, 256), this.instanceStride = e3, this.instanceData = new Float32Array(this.instanceCapacity * e3), this.gl.bindBuffer(this.gl.ARRAY_BUFFER, this.instanceBuffer), this.gl.bufferData(this.gl.ARRAY_BUFFER, this.instanceData.byteLength, this.gl.DYNAMIC_DRAW));
      }
      writeImage(t3, e3, i3, a3) {
        let s3 = this.instanceData;
        s3[t3] = e3.dst_x, s3[t3 + 1] = e3.dst_y, s3[t3 + 2] = e3.w, s3[t3 + 3] = e3.h, s3[t3 + 4] = i3, s3[t3 + 5] = a3, s3[t3 + 6] = (e3.color >>> 24 & 255) / 255, s3[t3 + 7] = (e3.color >>> 16 & 255) / 255, s3[t3 + 8] = (e3.color >>> 8 & 255) / 255, s3[t3 + 9] = (255 & e3.color) / 255;
      }
      createAtlasPage(t3) {
        let e3 = this.gl.createTexture();
        return this.gl.bindTexture(this.gl.TEXTURE_2D, e3), this.gl.texImage2D(this.gl.TEXTURE_2D, 0, this.gl.ALPHA, t3, t3, 0, this.gl.ALPHA, this.gl.UNSIGNED_BYTE, null), this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_MIN_FILTER, this.gl.NEAREST), this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_MAG_FILTER, this.gl.NEAREST), this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_WRAP_S, this.gl.CLAMP_TO_EDGE), this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_WRAP_T, this.gl.CLAMP_TO_EDGE), e3;
      }
      ensureAtlas(t3, e3) {
        if (this.atlasSize !== t3) {
          for (let t4 of this.atlasPages)
            this.gl.deleteTexture(t4);
          this.atlasPages = [], this.atlasSize = t3, this.uploadCache.clear();
        }
        for (; this.atlasPages.length < e3; )
          this.atlasPages.push(this.createAtlasPage(t3));
        let i3 = performance.now();
        if (e3 === this.atlasPages.length)
          this.atlasFullAt = i3;
        else if (i3 - this.atlasFullAt > 2e4)
          for (let t4 of this.atlasPages.splice(e3))
            this.gl.deleteTexture(t4);
      }
      render(t3, e3) {
        if (!this.gl || !this.beginFrame(t3))
          return;
        let i3 = [], a3 = 0, s3 = 0;
        for (let r4 of t3) {
          if (r4.w > this.maxTextureSize || r4.h > this.maxTextureSize)
            continue;
          let t4 = r4.stride >= r4.w && r4.stride <= this.maxTextureSize && r4.bitmap + r4.stride * r4.h <= e3.length, l4 = t4 ? r4.stride : r4.w;
          i3.push({ img: r4, packW: l4, uploadStrided: t4, x: 0, y: 0, layer: 0, sourceKey: r4.cache_id && `${r4.cache_id}:${r4.bitmap}:${r4.w}:${r4.h}:${r4.stride}` }), a3 = Math.max(a3, l4, r4.h), s3 += l4 * r4.h;
        }
        if (0 === i3.length)
          return void this.gl.flush();
        let r3 = Math.max(64, 64 * Math.ceil(Math.max(a3, Math.ceil(Math.sqrt(s3))) / 64)), l3 = Math.min(this.maxTextureSize, Math.max(this.atlasSize, r3), Math.max(this.maxAtlasSize, a3)), o3 = this.packAtlas(i3, l3, this.atlasPadding);
        o3 > 64 && l3 < this.maxAtlasSize && (l3 = this.maxAtlasSize, o3 = this.packAtlas(i3, l3, this.atlasPadding));
        let n3 = 128 * this.canvas.width * this.canvas.height;
        if (o3 > 64 || o3 > 1 && l3 * l3 * o3 > n3) {
          console.warn("JASSUB: frame exceeds WebGL1 atlas capacity"), this.gl.flush();
          return;
        }
        this.gl.finish(), this.ensureAtlas(l3, o3), this.ensureInstanceCapacity(i3.length, this.instanceStride);
        let h3 = this.uploadCache;
        this.uploadCache = /* @__PURE__ */ new Map();
        let c3 = Array.from({ length: o3 }, () => []);
        for (let t4 of i3)
          c3[t4.layer].push(t4);
        for (let t4 = 0; t4 < o3; t4++) {
          let i4 = c3[t4];
          if (i4.length)
            for (let { img: a4, x: s4, y: r4, layer: l4, sourceKey: o4, packW: n4, uploadStrided: c4 } of (this.gl.bindTexture(this.gl.TEXTURE_2D, this.atlasPages[t4]), i4)) {
              if (o4) {
                let t5 = V(s4, r4, l4), e4 = h3.get(o4) === t5 || this.uploadCache.get(o4) === t5;
                if (this.uploadCache.set(o4, t5), e4)
                  continue;
              }
              if (c4)
                this.gl.texSubImage2D(this.gl.TEXTURE_2D, 0, s4, r4, n4, a4.h, this.gl.ALPHA, this.gl.UNSIGNED_BYTE, e3.subarray(a4.bitmap, a4.bitmap + a4.stride * a4.h));
              else {
                let t5 = a4.w * a4.h;
                t5 > this.copyData.length && (this.copyData = new Uint8Array(t5));
                let i5 = e3.subarray(a4.bitmap, a4.bitmap + a4.stride * a4.h);
                for (let t6 = 0; t6 < a4.h; t6++) {
                  let e4 = t6 * a4.stride;
                  this.copyData.set(i5.subarray(e4, e4 + a4.w), t6 * a4.w);
                }
                this.gl.texSubImage2D(this.gl.TEXTURE_2D, 0, s4, r4, a4.w, a4.h, this.gl.ALPHA, this.gl.UNSIGNED_BYTE, this.copyData.subarray(0, t5));
              }
            }
        }
        for (let t4 = 0; t4 < o3; t4++) {
          let e4 = c3[t4];
          if (e4.length) {
            for (let t5 = 0; t5 < e4.length; t5++) {
              let { img: i4, x: a4, y: s4 } = e4[t5];
              if (this.instancedArraysExt)
                this.writeImage(10 * t5, i4, a4, s4);
              else
                for (let e5 = 0; e5 < 6; e5++) {
                  let r4 = (6 * t5 + e5) * 12;
                  this.instanceData[r4] = q[2 * e5], this.instanceData[r4 + 1] = q[2 * e5 + 1], this.writeImage(r4 + 2, i4, a4, s4);
                }
            }
            this.gl.bindBuffer(this.gl.ARRAY_BUFFER, this.instanceBuffer), this.gl.bufferSubData(this.gl.ARRAY_BUFFER, 0, this.instanceData.subarray(0, e4.length * this.instanceStride)), this.gl.bindTexture(this.gl.TEXTURE_2D, this.atlasPages[t4]), this.gl.uniform2f(this.u_atlasSize, this.atlasSize, this.atlasSize), this.instancedArraysExt ? this.instancedArraysExt.drawArraysInstancedANGLE(this.gl.TRIANGLES, 0, 6, e4.length) : this.gl.drawArrays(this.gl.TRIANGLES, 0, 6 * e4.length);
          }
        }
        this.gl.flush();
      }
      destroy() {
        var _a;
        if (this.ctrl.abort(), this.gl) {
          for (let t3 of this.atlasPages)
            this.gl.deleteTexture(t3);
          this.atlasPages = [], this.uploadCache.clear(), this.gl.deleteBuffer(this.quadPosBuffer), this.gl.deleteBuffer(this.instanceBuffer), this.gl.deleteProgram(this.program), (_a = this.gl.getExtension("WEBGL_lose_context")) == null ? void 0 : _a.loseContext(), this.quadPosBuffer = this.instanceBuffer = this.program = this.gl = this.copyData = null;
        }
      }
    }
    let W = `#version 300 es
precision highp float;

const vec2 QUAD_POSITIONS[6] = vec2[6](
  vec2(0.0, 0.0),
  vec2(1.0, 0.0),
  vec2(0.0, 1.0),
  vec2(1.0, 0.0),
  vec2(1.0, 1.0),
  vec2(0.0, 1.0)
);

uniform vec2 u_resolution;

// Instance attributes
in vec4 a_destRect;  // x, y, w, h
in vec2 a_srcXY;     // atlas x, y
in vec4 a_color;     // r, g, b, a
in float a_layer;    // atlas layer

flat out vec2 v_destXY;
flat out vec4 v_color;
flat out vec2 v_texSize;
flat out vec2 v_srcXY;
flat out float v_layer;

void main() {
  vec2 quadPos = QUAD_POSITIONS[gl_VertexID];
  vec2 pixelPos = a_destRect.xy + quadPos * a_destRect.zw;
  vec2 clipPos = (pixelPos / u_resolution) * 2.0 - 1.0;
  clipPos.y = -clipPos.y;

  gl_Position = vec4(clipPos, 0.0, 1.0);
  v_destXY = a_destRect.xy;
  v_color = a_color;
  v_texSize = a_destRect.zw;
  v_srcXY = a_srcXY;
  v_layer = a_layer;
}
`, j = `#version 300 es
precision highp float;
precision highp sampler2DArray;

uniform sampler2DArray u_atlas;
uniform mat3 u_colorMatrix;
uniform vec3 u_colorOffset;
uniform vec2 u_resolution;

flat in vec2 v_destXY;
flat in vec4 v_color;
flat in vec2 v_texSize;
flat in vec2 v_srcXY;
flat in float v_layer;

out vec4 fragColor;

void main() {
  // Flip Y: WebGL's gl_FragCoord.y is 0 at bottom, but destXY.y is from top
  vec2 fragPos = vec2(gl_FragCoord.x, u_resolution.y - gl_FragCoord.y);

  // Calculate local position within the quad (screen coords)
  vec2 localPos = fragPos - v_destXY;

  // Convert to integer texel coordinates for texelFetch
  ivec2 texCoord = ivec2(floor(localPos));

  // Bounds check (prevents out-of-bounds access)
  ivec2 texSizeI = ivec2(v_texSize);
  if (texCoord.x < 0 || texCoord.y < 0 || texCoord.x >= texSizeI.x || texCoord.y >= texSizeI.y) {
    discard;
  }

  // texelFetch: integer coords, no interpolation, no precision issues
  float mask = texelFetch(u_atlas, ivec3(ivec2(v_srcXY) + texCoord, int(v_layer)), 0).r;

  // Convert to the color space of the video (identity if no conversion needed)
  vec3 correctedColor = clamp(u_colorMatrix * v_color.rgb + u_colorOffset, 0.0, 1.0);

  // libass color alpha: 0 = opaque, 255 = transparent (inverted)
  float colorAlpha = 1.0 - v_color.a;

  // Final alpha = colorAlpha * mask
  float a = colorAlpha * mask;

  // Premultiplied alpha output
  fragColor = vec4(correctedColor * a, a);
}
`;
    class H extends X {
      constructor(t3) {
        super(t3);
        __publicField(this, "vao");
        __publicField(this, "u_atlas", null);
        __publicField(this, "instanceBuffer");
        __publicField(this, "instanceData");
        __publicField(this, "instanceFloats");
        __publicField(this, "instanceBytes");
        __publicField(this, "instanceCapacity", 0);
        __publicField(this, "atlas", null);
        __publicField(this, "atlasFullAt", 0);
        __publicField(this, "maxTextureSize", 0);
        __publicField(this, "maxArrayTextureLayers", 0);
        __publicField(this, "uploadCache", /* @__PURE__ */ new Map());
        try {
          this._initGL();
        } catch (t4) {
          throw this.destroy(), t4;
        }
      }
      _createInstanceData() {
        this.instanceData = new ArrayBuffer(32 * this.instanceCapacity), this.instanceFloats = new Float32Array(this.instanceData), this.instanceBytes = new Uint8Array(this.instanceData);
      }
      ensureInstanceCapacity(t3) {
        t3 <= this.instanceCapacity || (this.instanceCapacity = Math.max(t3, 2 * this.instanceCapacity, 256), this._createInstanceData(), this.gl.bindBuffer(this.gl.ARRAY_BUFFER, this.instanceBuffer), this.gl.bufferData(this.gl.ARRAY_BUFFER, 32 * this.instanceCapacity, this.gl.DYNAMIC_DRAW));
      }
      _initGL() {
        let t3 = this.canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, preserveDrawingBuffer: false, stencil: false, desynchronized: true, powerPreference: "default" });
        if (!t3)
          throw Error("Could not get WebGL2 context");
        this.gl = t3, this.maxTextureSize = this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE), this.maxArrayTextureLayers = this.gl.getParameter(this.gl.MAX_ARRAY_TEXTURE_LAYERS), this.atlas = null, this.uploadCache.clear(), this.createProgram(W, j), this.u_resolution = this.gl.getUniformLocation(this.program, "u_resolution"), this.u_atlas = this.gl.getUniformLocation(this.program, "u_atlas"), this.u_colorMatrix = this.gl.getUniformLocation(this.program, "u_colorMatrix"), this.u_colorOffset = this.gl.getUniformLocation(this.program, "u_colorOffset"), this.instanceBuffer = this.gl.createBuffer(), this.instanceCapacity = 0, this.ensureInstanceCapacity(256), this.vao = this.gl.createVertexArray(), this.gl.bindVertexArray(this.vao);
        let e3 = this.gl.getAttribLocation(this.program, "a_destRect");
        this.gl.enableVertexAttribArray(e3), this.gl.vertexAttribPointer(e3, 4, this.gl.FLOAT, false, 32, 0), this.gl.vertexAttribDivisor(e3, 1);
        let i3 = this.gl.getAttribLocation(this.program, "a_srcXY");
        this.gl.enableVertexAttribArray(i3), this.gl.vertexAttribPointer(i3, 2, this.gl.FLOAT, false, 32, 16), this.gl.vertexAttribDivisor(i3, 1);
        let a3 = this.gl.getAttribLocation(this.program, "a_color");
        this.gl.enableVertexAttribArray(a3), this.gl.vertexAttribPointer(a3, 4, this.gl.UNSIGNED_BYTE, true, 32, 24), this.gl.vertexAttribDivisor(a3, 1);
        let s3 = this.gl.getAttribLocation(this.program, "a_layer");
        this.gl.enableVertexAttribArray(s3), this.gl.vertexAttribPointer(s3, 1, this.gl.FLOAT, false, 32, 28), this.gl.vertexAttribDivisor(s3, 1), this.applyCommonState(this.u_atlas);
      }
      createAtlasTexture(t3, e3) {
        this.atlas && this.gl.deleteTexture(this.atlas.texture);
        let i3 = this.gl.createTexture();
        this.gl.bindTexture(this.gl.TEXTURE_2D_ARRAY, i3), this.gl.texImage3D(this.gl.TEXTURE_2D_ARRAY, 0, this.gl.R8, t3, t3, e3, 0, this.gl.RED, this.gl.UNSIGNED_BYTE, null), this.gl.texParameteri(this.gl.TEXTURE_2D_ARRAY, this.gl.TEXTURE_MIN_FILTER, this.gl.NEAREST), this.gl.texParameteri(this.gl.TEXTURE_2D_ARRAY, this.gl.TEXTURE_MAG_FILTER, this.gl.NEAREST), this.gl.texParameteri(this.gl.TEXTURE_2D_ARRAY, this.gl.TEXTURE_WRAP_S, this.gl.CLAMP_TO_EDGE), this.gl.texParameteri(this.gl.TEXTURE_2D_ARRAY, this.gl.TEXTURE_WRAP_T, this.gl.CLAMP_TO_EDGE), this.gl.texParameteri(this.gl.TEXTURE_2D_ARRAY, this.gl.TEXTURE_MAX_LEVEL, 0), this.atlas = { texture: i3, size: t3, depth: e3 };
      }
      render(t3, e3) {
        var _a, _b;
        if (!this.gl || !this.beginFrame(t3))
          return;
        let i3 = 0, a3 = 0, s3 = [];
        for (let e4 of t3)
          e4.w > this.maxTextureSize || e4.h > this.maxTextureSize || (s3.push({ img: e4, x: 0, y: 0, layer: 0, sourceKey: e4.cache_id && `${e4.cache_id}:${e4.bitmap}:${e4.w}:${e4.h}:${e4.stride}` }), i3 = Math.max(i3, e4.w, e4.h), a3 += e4.w * e4.h);
        if (0 === s3.length)
          return void this.gl.flush();
        let r3 = Math.min(1024, Math.sqrt(a3 / 8)), l3 = Math.min(this.maxTextureSize, 64 * Math.ceil(Math.max(i3, r3) / 64)), o3 = Math.max((_b = (_a = this.atlas) == null ? void 0 : _a.size) != null ? _b : 0, l3), n3 = this.maxArrayTextureLayers || 256, h3 = [...s3].sort((t4, e4) => e4.img.h - t4.img.h), c3 = this.packAtlas(h3, o3, 1, true);
        for (; c3 > n3 && o3 < this.maxTextureSize; )
          o3 = Math.min(this.maxTextureSize, 2 * o3), c3 = this.packAtlas(h3, o3, 1, true);
        let g3 = 128 * this.canvas.width * this.canvas.height;
        if (c3 > n3 || c3 > 1 && o3 * o3 * c3 > g3) {
          console.warn("JASSUB: frame exceeds texture array capacity"), this.gl.flush();
          return;
        }
        this.gl.finish();
        let u2 = this.uploadCache, f2 = performance.now(), d2 = !this.atlas || this.atlas.size < o3 || this.atlas.depth < c3, _2 = !d2 && c3 < this.atlas.depth && f2 - this.atlasFullAt > 2e4;
        (d2 || _2) && (this.createAtlasTexture(o3, c3), u2.clear()), c3 === this.atlas.depth && (this.atlasFullAt = f2), this.ensureInstanceCapacity(s3.length), this.uploadCache = /* @__PURE__ */ new Map();
        let p2 = 0;
        for (let { img: t4, x: i4, y: a4, layer: r4, sourceKey: l4 } of s3) {
          let s4 = false;
          if (l4) {
            let t5 = V(i4, a4, r4);
            s4 = u2.get(l4) === t5 || this.uploadCache.get(l4) === t5, this.uploadCache.set(l4, t5);
          }
          s4 || (this.gl.pixelStorei(this.gl.UNPACK_ROW_LENGTH, t4.stride), this.gl.texSubImage3D(this.gl.TEXTURE_2D_ARRAY, 0, i4, a4, r4, t4.w, t4.h, 1, this.gl.RED, this.gl.UNSIGNED_BYTE, e3, t4.bitmap));
          let o4 = 8 * p2;
          this.instanceFloats[o4] = t4.dst_x, this.instanceFloats[o4 + 1] = t4.dst_y, this.instanceFloats[o4 + 2] = t4.w, this.instanceFloats[o4 + 3] = t4.h, this.instanceFloats[o4 + 4] = i4, this.instanceFloats[o4 + 5] = a4, this.instanceFloats[o4 + 7] = r4;
          let n4 = 32 * p2 + 24;
          this.instanceBytes[n4] = t4.color >>> 24 & 255, this.instanceBytes[n4 + 1] = t4.color >>> 16 & 255, this.instanceBytes[n4 + 2] = t4.color >>> 8 & 255, this.instanceBytes[n4 + 3] = 255 & t4.color, p2++;
        }
        this.gl.pixelStorei(this.gl.UNPACK_ROW_LENGTH, 0), 0 !== p2 && (this.gl.bindBuffer(this.gl.ARRAY_BUFFER, this.instanceBuffer), this.gl.bufferSubData(this.gl.ARRAY_BUFFER, 0, this.instanceBytes, 0, 32 * p2), this.gl.drawArraysInstanced(this.gl.TRIANGLES, 0, 6, p2)), this.gl.flush();
      }
      destroy() {
        var _a;
        this.ctrl.abort(), this.uploadCache.clear(), this.gl && (this.atlas && this.gl.deleteTexture(this.atlas.texture), this.gl.deleteBuffer(this.instanceBuffer), this.gl.deleteVertexArray(this.vao), this.gl.deleteProgram(this.program), (_a = this.gl.getExtension("WEBGL_lose_context")) == null ? void 0 : _a.loseContext(), this.instanceBuffer = this.vao = this.program = this.gl = this.atlas = null);
      }
    }
    let J = ["thin", "extralight", "light", "regular", "medium", "semibold", "bold", "extrabold", "black", "ultrablack"];
    async function K(t3) {
      let e3 = await fetch(t3);
      if (!e3.ok)
        throw Error(`JASSUB: failed to fetch ${t3}: HTTP ${e3.status}`);
      return e3;
    }
    async function Q(t3) {
      let e3 = await K(t3);
      return await e3.text();
    }
    let Z = self.crossOriginIsolated ? Math.min(Math.max(1, navigator.hardwareConcurrency - 2), 8) : 1, tt = Symbol.for("constructor");
    function te(t3) {
      let e3 = [];
      for (let i3 = 0; i3 < t3.length; i3 += 8)
        e3.push({ w: t3[i3], h: t3[i3 + 1], dst_x: t3[i3 + 2], dst_y: t3[i3 + 3], bitmap: t3[i3 + 4] >>> 0, color: t3[i3 + 5] >>> 0, stride: t3[i3 + 6], cache_id: t3[i3 + 7] >>> 0 });
      return e3;
    }
    let ti = "JASSUB: no track is loaded", ta = "JASSUB: libass rejected the subtitle content, it is not a valid SSA/ASS track", ts = RegExp(`^(.+)\\s+(${J.join("|")})$`);
    "jassub-worker" === self.name && function(t3) {
      var _a, _b;
      let e3, i3 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : globalThis, a3 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : i3;
      f(t3, (e3 = /* @__PURE__ */ new WeakMap(), (_a = i3.start) == null ? void 0 : _a.call(i3), (_b = a3.start) == null ? void 0 : _b.call(a3), { on(t4, a4) {
        let s3 = (t5) => a4(t5.data);
        "addEventListener" in i3 ? i3.addEventListener(t4, s3) : "addListener" in i3 ? i3.addListener(t4, s3) : i3.on(t4, s3), e3.set(a4, s3);
      }, off(t4, a4) {
        let s3 = e3.get(a4);
        "removeEventListener" in i3 ? i3.removeEventListener(t4, s3) : "removeListener" in i3 ? i3.removeListener(t4, s3) : i3.off(t4, s3), e3.delete(a4);
      }, postMessage(t4) {
        let e4 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        a3.postMessage(t4, e4);
      } }));
    }(class {
      constructor(...t3) {
        __publicField(this, "_wasm");
        __publicField(this, "_videoColorSpace");
        __publicField(this, "_malloc");
        __publicField(this, "_gpurender");
        __publicField(this, "debug", false);
        __publicField(this, "_pruneDelay", -1);
        __publicField(this, "_defaultFont");
        __publicField(this, "_loadedInitialFonts", false);
        __publicField(this, "_getFont");
        __publicField(this, "_availableFonts", {});
        __publicField(this, "_checkedFonts", /* @__PURE__ */ new Set());
        __publicField(this, "queryFonts");
        __publicField(this, "_fontId", 0);
        __publicField(this, "_lastDrawTime");
        return this[tt](...t3);
      }
      async [tt](t3, e3, i3) {
        var _a, _b, _c;
        var a3;
        this._availableFonts = Object.fromEntries(Object.entries(t3.availableFonts).map((t4) => {
          let [e4, i4] = t4;
          return [e4.trim().toLowerCase(), i4];
        })), this.debug = t3.debug, this.queryFonts = t3.queryFonts, this._getFont = e3, this._defaultFont = t3.defaultFont.trim().toLowerCase();
        let s3 = globalThis.fetch;
        globalThis.fetch = (e4) => s3(t3.wasmUrl), this._gpurender = (_b = (_a = H.isSupported(i3)) != null ? _a : $.isSupported(i3)) != null ? _b : new O(i3), i3.addEventListener("webglcontextrestored", () => {
          this._lastDrawTime && this._draw(this._lastDrawTime, true);
        }), this._loadedInitialFonts = !t3.fonts.length;
        let { default: r3 } = await ("string" == typeof (a3 = t3.wasmWorkerUrl) && /^\.\.?\//.test(a3) ? import(a3.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, function(t4, e4, i4, a4, s4) {
          return e4 ? ".js" : !i4 || a4 && s4 ? i4 + a4 + "." + s4.toLowerCase() + "js" : t4;
        })) : import(a3)), { _malloc: l3, JASSUB: o3 } = await r3({ __url: t3.wasmUrl, __workerUrl: t3.wasmWorkerUrl, __poolSize: Z > 1 ? Z : 0, __out: (t4) => this._log(t4) });
        if (globalThis.fetch = s3, this._malloc = l3, this._wasm = new o3(t3.width, t3.height, this._defaultFont), this._wasm.setThreads(Z), this._loadedInitialFonts || await this._loadInitialFonts(t3.fonts), !this._wasm.createTrackMem((_c = t3.subContent) != null ? _c : await Q(t3.subUrl)))
          throw Error(ta);
        return (t3.libassMemoryLimit > 0 || t3.libassGlyphLimit > 0) && this._wasm.setMemoryLimits(t3.libassGlyphLimit || 0, t3.libassMemoryLimit || 0), this._checkColorSpace(), this;
      }
      processData(t3) {
        if (!this._wasm.processData(t3))
          throw Error(ti);
      }
      processChunk(t3, e3, i3) {
        if (!this._wasm.processChunk(t3, e3, i3))
          throw Error(ti);
      }
      pruneEvents(t3) {
        if (!this._wasm.pruneEvents(t3))
          throw Error(ti);
      }
      configurePrune(t3) {
        this._pruneDelay = t3, this._wasm.configurePrune(t3);
      }
      removeAllEvents() {
        if (!this._wasm.removeAllEvents())
          throw Error(ti);
      }
      createEvent(t3) {
        if (!this._wasm.createEvent(t3))
          throw Error(ti);
      }
      getEvents() {
        return this._wasm.getEvents();
      }
      setEvent(t3, e3) {
        if (!this._wasm.setEvent(e3, t3))
          throw RangeError(`JASSUB: no event at index ${e3}`);
      }
      removeEvent(t3) {
        if (!this._wasm.removeEvent(t3))
          throw RangeError(`JASSUB: no event at index ${t3}`);
      }
      createStyle(t3) {
        if (!this._wasm.createStyle(t3))
          throw Error(ti);
      }
      getStyles() {
        return this._wasm.getStyles();
      }
      setStyle(t3, e3) {
        if (!this._wasm.setStyle(e3, t3))
          throw RangeError(`JASSUB: no style at index ${e3}`);
      }
      removeStyle(t3) {
        if (!this._wasm.removeStyle(t3))
          throw RangeError(`JASSUB: no style at index ${t3}`);
      }
      styleOverride(t3) {
        this._wasm.styleOverride(t3);
      }
      disableStyleOverride() {
        this._wasm.disableStyleOverride();
      }
      setTrack(t3) {
        if (!this._wasm.createTrackMem(t3))
          throw Error(ta);
        this._wasm.configurePrune(this._pruneDelay), this._checkColorSpace();
      }
      freeTrack() {
        this._wasm.removeTrack();
      }
      async setTrackByUrl(t3) {
        this.setTrack(await Q(t3));
      }
      _checkColorSpace() {
        var _a;
        let t3 = U[this._wasm.trackColorSpace];
        this._gpurender.setColorConversion(new Float32Array((_a = t3 && this._videoColorSpace && I[t3][this._videoColorSpace]) != null ? _a : L)), this._lastDrawTime && this._draw(this._lastDrawTime, true);
      }
      setDefaultFont(t3) {
        this._defaultFont = t3.trim().toLowerCase(), this._wasm.setDefaultFont(this._defaultFont);
      }
      setLinePosition(t3) {
        this._wasm.setLinePosition(t3), this._lastDrawTime && this._draw(this._lastDrawTime, true);
      }
      async _log(t3) {
        console.debug(t3);
        let e3 = t3.match(/JASSUB: fontselect:[^(]+: \(([^,]*), (\d{1,4}), \d+\)/);
        e3 && !await this._findAvailableFont(e3[1].trim().toLowerCase(), J[Math.ceil(parseInt(e3[2]) / 100) - 1]) && await this._findAvailableFont(this._defaultFont);
      }
      async addFonts(t3) {
        if (!t3.length)
          return false;
        let e3 = [], i3 = [];
        for (let a3 of t3)
          "string" == typeof a3 ? e3.push(a3) : i3.push(a3);
        for (let t4 of (i3.length && this._allocFonts(i3), await Promise.allSettled(e3.map((t5) => this._asyncWrite(t5)))))
          "rejected" === t4.status && console.warn("JASSUB: failed to load font", t4.reason);
        return true;
      }
      async _loadInitialFonts(t3) {
        await this.addFonts(t3), this._loadedInitialFonts = true, this._wasm.reloadFonts();
      }
      async _findAvailableFont(t3, e3) {
        var _a, _b, _c;
        if (!this._loadedInitialFonts)
          return;
        let i3 = t3.match(ts);
        i3 && (t3 = i3[1], e3 = i3[2]), e3 != null ? e3 : e3 = "regular";
        let a3 = t3 + " " + e3;
        if (!this._checkedFonts.has(a3)) {
          this._checkedFonts.add(a3);
          try {
            let i4 = (_c = (_b = (_a = this._availableFonts[a3]) != null ? _a : this._availableFonts[t3]) != null ? _b : await this._queryLocalFont(t3, e3)) != null ? _c : await this._queryRemoteFont([a3, t3]);
            if (i4)
              return await this.addFonts([i4]);
          } catch (i4) {
            console.warn("Error querying font", t3, e3, i4);
          }
        }
      }
      async _queryLocalFont(t3, e3) {
        if (this.queryFonts)
          return await this._getFont(t3, e3);
      }
      async _queryRemoteFont(t3) {
        if ("localandremote" !== this.queryFonts)
          return;
        let e3 = await D({ postscriptNames: t3 });
        if (!e3.length)
          return;
        let i3 = await e3[0].blob();
        return new Uint8Array(await i3.arrayBuffer());
      }
      async _asyncWrite(t3) {
        let e3 = await K(t3);
        this._allocFonts([new Uint8Array(await e3.arrayBuffer())]);
      }
      _allocFonts(t3) {
        for (let e3 of t3) {
          let t4 = this._malloc(e3.byteLength) >>> 0;
          self.HEAPU8RAW.set(e3, t4), this._wasm.addFont("font-" + this._fontId++, t4, e3.byteLength);
        }
        this._wasm.reloadFonts(), this._lastDrawTime && this._draw(this._lastDrawTime, true);
      }
      _resizeCanvas(t3, e3, i3, a3) {
        this._wasm.resizeCanvas(t3, e3, i3, a3), this._gpurender.resizeCanvas(t3, e3);
      }
      async [h2]() {
        this._wasm.quitLibrary(), this._gpurender.destroy(), this._wasm = null, this._gpurender = null, this._availableFonts = {};
      }
      _draw(t3) {
        let e3 = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._lastDrawTime = t3;
        try {
          let i3 = this._wasm.rawRender(t3, Number(e3));
          if (!i3)
            return;
          this._gpurender.render(te(i3), self.HEAPU8RAW);
        } catch (t4) {
          throw t4 instanceof Error ? t4 : "unwind" === t4 ? Error("JASSUB: a render thread crashed, the WASM heap probably could not grow") : t4 ? Error(`JASSUB: rendering failed: ${JSON.stringify(t4)}`) : Error("JASSUB: rendering aborted, the WASM heap probably could not grow");
        }
      }
      _drawCapture(t3) {
        let e3 = this._wasm.rawRender(t3, 1);
        this._gpurender.render(e3 ? te(e3) : [], self.HEAPU8RAW);
        let i3 = this._gpurender.canvas;
        if (!i3)
          return;
        let { width: a3, height: s3 } = i3, r3 = new OffscreenCanvas(a3, s3).getContext("2d");
        if (r3)
          return r3.drawImage(i3, 0, 0), { data: r3.getImageData(0, 0, a3, s3).data, width: a3, height: s3 };
      }
      _setColorSpace(t3, e3) {
        this._videoColorSpace = t3 && "rgb" !== t3 ? `${M[t3]} ${e3 ? "PC" : "TV"}` : void 0, this._checkColorSpace();
      }
    });
  } }, s = {};
  function r(t2) {
    var e2 = s[t2];
    if (void 0 !== e2)
      return e2.exports;
    var i2 = s[t2] = { exports: {} };
    return a[t2](i2, i2.exports, r), i2.exports;
  }
  r.m = a, o = Object.getPrototypeOf ? (t2) => Object.getPrototypeOf(t2) : (t2) => t2.__proto__, r.t = function(t2, e2) {
    if (1 & e2 && (t2 = this(t2)), 8 & e2 || "object" == typeof t2 && t2 && (4 & e2 && t2.__esModule || 16 & e2 && "function" == typeof t2.then))
      return t2;
    var i2 = /* @__PURE__ */ Object.create(null);
    r.r(i2);
    var a2 = {};
    l = l || [null, o({}), o([]), o(o)];
    for (var s2 = 2 & e2 && t2; ("object" == typeof s2 || "function" == typeof s2) && !~l.indexOf(s2); s2 = o(s2))
      Object.getOwnPropertyNames(s2).forEach((e3) => {
        a2[e3] = () => t2[e3];
      });
    return a2.default = () => t2, r.d(i2, a2), i2;
  }, r.d = (t2, e2, i2) => {
    var a2 = (e3, i3) => {
      for (var a3 in e3)
        r.o(e3, a3) && !r.o(t2, a3) && Object.defineProperty(t2, a3, { enumerable: true, [i3]: e3[a3] });
    };
    a2(e2, "get"), a2(i2, "value");
  }, r.f = {}, r.e = (t2) => Promise.all(Object.keys(r.f).reduce((e2, i2) => (r.f[i2](t2, e2), e2), [])), r.u = (t2) => "static/js/async/" + t2 + ".7eced6e775.js", r.miniCssF = (t2) => "" + t2 + ".css", r.g = (() => {
    if ("object" == typeof globalThis)
      return globalThis;
    try {
      return this || Function("return this")();
    } catch (t2) {
      if ("object" == typeof window)
        return window;
    }
  })(), r.o = (t2, e2) => Object.prototype.hasOwnProperty.call(t2, e2), r.r = (t2) => {
    "u" > typeof Symbol && Symbol.toStringTag && Object.defineProperty(t2, Symbol.toStringTag, { value: "Module" }), Object.defineProperty(t2, "__esModule", { value: true });
  }, r.g.importScripts && (n = r.g.location + "");
  var l, o, n, h = r.g.document;
  if (!n && h && (h.currentScript && "SCRIPT" === h.currentScript.tagName.toUpperCase() && (n = h.currentScript.src), !n)) {
    var c = h.getElementsByTagName("script");
    if (c.length)
      for (var g = c.length - 1; g > -1 && (!n || !/^http(s?):/.test(n)); )
        n = c[g--].src;
  }
  if (!n)
    throw Error("Automatic publicPath is not supported in this browser");
  r.p = (n = n.replace(/^blob:/, "").replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/")) + "../../../", t = { 3: 1 }, i = (e = globalThis.rspackChunk_aiostreams_web || (globalThis.rspackChunk_aiostreams_web = [])).push.bind(e), e.push = (e2) => {
    var [a2, s2, l2] = e2;
    for (var o2 in s2)
      r.o(s2, o2) && (r.m[o2] = s2[o2]);
    for (l2 && l2(r); a2.length; )
      t[a2.pop()] = 1;
    i(e2);
  }, r.f.i = (e2, i2) => {
    t[e2] || importScripts(r.p + r.u(e2));
  }, r("Ne");
})();
