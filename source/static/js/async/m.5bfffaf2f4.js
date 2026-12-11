var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => {
  __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
  return value;
};
(globalThis.rspackChunk_aiostreams_web || (globalThis.rspackChunk_aiostreams_web = [])).push([["m"], { Z1(e, t, i) {
  "use strict";
  e.exports = i.p + "static/assets/jassub-worker-modern.f3af2944f4.js";
}, Uk(e, t, i) {
  "use strict";
  e.exports = i.p + "static/wasm/66bc53240a.module.wasm";
}, Fk(e, t, i) {
  "use strict";
  e.exports = i.p + "static/assets/jassub-worker.996496cc77.js";
}, hC(e, t, i) {
  "use strict";
  e.exports = i.p + "static/wasm/6fcd5583dd.module.wasm";
}, lo(e, t, i) {
  "use strict";
  e.exports = i.p + "static/font/default.5c596a1d72.woff2";
}, od(e, t, i) {
  "use strict";
  i.d(t, { default: () => D }), i("mj");
  let r = "HANDLER", s = "APPLY", a = "CONSTRUCT", n = "RELEASE", o = Symbol("Abslink.proxy"), l = Symbol("Abslink.releaseProxy"), d = Symbol("Abslink.finalizer"), h = Symbol("Abslink.thrown"), c = (e2) => "object" == typeof e2 && null !== e2 || "function" == typeof e2, m = /* @__PURE__ */ new Map([["proxy", { canHandle: (e2) => c(e2) && o in e2, serialize(e2, t2) {
    var i2, r2, l2;
    let m2 = e2[o];
    return i2 = e2, r2 = t2, l2 = m2, r2.on("message", function e3(t3) {
      var _a;
      let o2;
      if (!t3)
        return;
      let { id: m3, type: p2, path: u2, markerID: f2 } = { path: [], ...t3 };
      if (f2 !== l2)
        return;
      let v2 = ((_a = t3.argumentList) != null ? _a : []).map((e4) => F(e4, r2));
      try {
        let { parent: e4, RawValue: l3, lastSegment: d2 } = function(e5, t4) {
          let i3 = t4;
          for (let t5 of e5.slice(0, -1))
            Object.prototype.hasOwnProperty.call(i3, t5) && (i3 = i3[t5]);
          let r3 = e5[e5.length - 1], s2 = r3 ? i3[r3] : i3;
          return { parent: i3, RawValue: s2, lastSegment: r3 };
        }(u2, i2);
        switch (p2) {
          case "GET":
            o2 = l3;
            break;
          case "SET":
            e4[d2] = F(t3.value, r2), o2 = true;
            break;
          case s:
            o2 = l3.apply(e4, v2);
            break;
          case a:
            o2 = new l3(...v2);
            break;
          case n:
            o2 = void 0;
            break;
          default:
            return;
        }
      } catch (e4) {
        o2 = { value: e4, [h]: 0 };
      }
      Promise.resolve(o2).catch((e4) => ({ value: e4, [h]: 0 })).then((t4) => {
        var _a2;
        p2 !== a || c(t4) && h in t4 || (t4 = b(t4));
        let [s2, o3] = w(t4, r2);
        r2.postMessage({ ...s2, id: m3, markerID: l2 }, o3), p2 === n && (r2.off("message", e3), (_a2 = i2[d]) == null ? void 0 : _a2.call(i2));
      }).catch((e4) => {
        let [t4, i3] = w({ value: TypeError("Unserializable return value"), [h]: 0 }, r2);
        r2.postMessage({ ...t4, id: m3, markerID: l2 }, i3);
      });
    }), [m2, []];
  }, deserialize: (e2, t2) => p(t2, e2) }], ["throw", { canHandle: (e2) => c(e2) && h in e2, serialize(e2) {
    let { value: t2 } = e2;
    return [t2 instanceof Error ? { isError: true, value: { message: t2.message, name: t2.name, stack: t2.stack } } : { isError: false, value: t2 }, []];
  }, deserialize(e2) {
    if (e2.isError)
      throw Object.assign(Error(e2.value.message), e2.value);
    throw e2.value;
  } }]]);
  function p(e2, t2) {
    let i2 = /* @__PURE__ */ new Map();
    return e2.on("message", (e3) => {
      if (!(e3 == null ? void 0 : e3.id))
        return;
      let t3 = i2.get(e3.id);
      if (t3)
        try {
          t3(e3);
        } finally {
          i2.delete(e3.id);
        }
    }), function e3(t3) {
      var _a;
      let i3, r2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [], n2 = false, o2 = /* @__PURE__ */ new Map(), d2 = new Proxy(function() {
      }, { get(i4, s2) {
        if (u(n2), s2 === l)
          return async () => {
            for (let e4 of o2.values())
              e4[l]();
            o2.clear(), y && y.unregister(d2), f(t3).finally(() => {
              t3.pendingListeners.clear();
            }), n2 = true;
          };
        if ("then" === s2) {
          if (0 === r2.length)
            return { then: () => d2 };
          let e4 = k(t3, { type: "GET", path: r2.map((e5) => e5.toString()) }).then((e5) => F(e5, t3.endpoint));
          return e4.then.bind(e4);
        }
        let a2 = o2.get(s2);
        if (a2)
          return a2;
        let h2 = e3(t3, [...r2, s2]);
        return o2.set(s2, h2), h2;
      }, set(e4, i4, s2) {
        u(n2);
        let [a2, o3] = w(s2, t3.endpoint);
        return k(t3, { type: "SET", path: [...r2, i4].map((e5) => e5.toString()), value: a2 }, o3).then((e5) => F(e5, t3.endpoint));
      }, apply(i4, a2, o3) {
        if (u(n2), "bind" === r2[r2.length - 1])
          return e3(t3, r2.slice(0, -1));
        let [l2, d3] = g(o3, t3);
        return k(t3, { type: s, path: r2.map((e4) => e4.toString()), argumentList: l2 }, d3).then((e4) => F(e4, t3.endpoint));
      }, construct(e4, i4) {
        u(n2);
        let [s2, o3] = g(i4, t3);
        return k(t3, { type: a, path: r2.map((e5) => e5.toString()), argumentList: s2 }, o3).then((e5) => F(e5, t3.endpoint));
      } });
      return i3 = ((_a = v.get(t3)) != null ? _a : 0) + 1, v.set(t3, i3), y && y.register(d2, t3, d2), d2;
    }({ endpoint: e2, pendingListeners: i2, rootMarkerID: t2 });
  }
  function u(e2) {
    if (e2)
      throw Error("Proxy has been released and is not useable");
  }
  async function f(e2) {
    await k(e2, { type: n });
  }
  let v = /* @__PURE__ */ new WeakMap(), y = "FinalizationRegistry" in globalThis && new FinalizationRegistry((e2) => {
    var _a;
    let t2 = ((_a = v.get(e2)) != null ? _a : 0) - 1;
    v.set(e2, t2), 0 === t2 && f(e2).finally(() => {
      e2.pendingListeners.clear();
    });
  }), _ = /* @__PURE__ */ new WeakMap();
  function g(e2, t2) {
    let i2 = [], r2 = [];
    for (let s2 of e2) {
      let [e3, a2] = w(s2, t2.endpoint);
      i2.push(e3), r2.push(...a2);
    }
    return [i2, r2];
  }
  function b(e2) {
    return Object.assign(e2, { [o]: E() });
  }
  function w(e2, t2) {
    var _a;
    for (let [i2, s2] of m)
      if (s2.canHandle(e2)) {
        let [a2, n2] = s2.serialize(e2, t2);
        return [{ type: r, name: i2, value: a2 }, n2];
      }
    return [{ type: "RAW", value: e2 }, (_a = _.get(e2)) != null ? _a : []];
  }
  function F(e2, t2) {
    switch (e2.type) {
      case r:
        return m.get(e2.name).deserialize(e2.value, t2);
      case "RAW":
        return e2.value;
    }
  }
  function k(e2, t2) {
    let i2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
    return new Promise((r2) => {
      let s2 = E();
      e2.pendingListeners.set(s2, r2), e2.endpoint.postMessage({ id: s2, ...t2, markerID: e2.rootMarkerID }, i2);
    });
  }
  let L = [], M = "0123456789abcdef";
  for (let e2 = 0; e2 < 256; e2++)
    L[e2] = M[e2 >> 4 & 15] + M[15 & e2];
  let x = 0, C = "";
  function E() {
    let e2 = 0;
    if (!C || x + 16 > 512)
      for (C = "", x = 0; e2 < 256; ++e2)
        C += L[256 * Math.random() | 0];
    return C.substring(x, ++x + 16);
  }
  var R = i("nu"), S = i.n(R);
  class T {
    constructor() {
      __publicField(this, "fps", S()(5));
      __publicField(this, "processingDuration", S()(5));
      __publicField(this, "droppedFrames", 0);
      __publicField(this, "presentedFrames", 0);
      __publicField(this, "mistimedFrames", 0);
      __publicField(this, "_startTime", 0);
      __publicField(this, "onsubtitleFrameCallback", (e2, t2) => {
        let { fps: i2, processingDuration: r2, droppedFrames: s2 } = t2;
        return console.info("%cFPS: %c%f %c| Frame Time: %c%d ms %c| Dropped Frames: %c%d %c| 5s Avg", "color: #888", "color: #0f0; font-weight: bold", i2.toFixed(1), "color: #888", "color: #0ff; font-weight: bold", r2, "color: #888", "color: #f00; font-weight: bold", s2, "color: #888");
      });
    }
    _drop() {
      ++this.droppedFrames;
    }
    _startFrame() {
      this._startTime = performance.now();
    }
    _endFrame(e2) {
      var _a;
      ++this.presentedFrames;
      let t2 = this.fps(1), i2 = performance.now(), r2 = this.processingDuration((i2 - this._startTime) / t2), s2 = Math.max(0, i2 - e2.expectedDisplayTime);
      s2 && ++this.mistimedFrames, (_a = this.onsubtitleFrameCallback) == null ? void 0 : _a.call(this, i2, { fps: t2, processingDuration: r2, droppedFrames: this.droppedFrames, presentedFrames: this.presentedFrames, mistimedFrames: this.mistimedFrames, presentationTime: i2, expectedDisplayTime: e2.expectedDisplayTime + (s2 > 0 ? t2 / 1e3 : 0), frameDelay: s2, width: e2.width, height: e2.height, mediaTime: e2.mediaTime });
    }
  }
  const _D = class _D {
    constructor(e2) {
      __publicField(this, "timeOffset");
      __publicField(this, "prescaleFactor");
      __publicField(this, "prescaleHeightLimit");
      __publicField(this, "maxRenderHeight");
      __publicField(this, "debug");
      __publicField(this, "renderer");
      __publicField(this, "ready");
      __publicField(this, "busy", false);
      __publicField(this, "_video");
      __publicField(this, "_videoWidth", 0);
      __publicField(this, "_videoHeight", 0);
      __publicField(this, "_videoColorSpace", null);
      __publicField(this, "_canvas");
      __publicField(this, "_ro", new ResizeObserver(async () => {
        try {
          await this.ready, this.resize();
        } catch {
        }
      }));
      __publicField(this, "_destroyed", false);
      __publicField(this, "_lastDemandTime");
      __publicField(this, "_skipped", false);
      __publicField(this, "_worker");
      __publicField(this, "_rvfcLoop", 0);
      __publicField(this, "_boundUpdateColorSpace", this._updateColorSpace.bind(this));
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r;
      var t2;
      if (!globalThis.Worker)
        throw Error("Worker not supported");
      if (!e2)
        throw Error("No options provided");
      if (!e2.video && !e2.canvas)
        throw Error("You should give video or canvas in options.");
      _D._test(), this.timeOffset = (_a = e2.timeOffset) != null ? _a : 0, this._video = e2.video, this._canvas = (_b = e2.canvas) != null ? _b : document.createElement("canvas"), this._video && !e2.canvas && (this._canvas.className = "JASSUB", this._canvas.style.position = "absolute", this._canvas.style.pointerEvents = "none", this._video.insertAdjacentElement("afterend", this._canvas));
      let r2 = this._canvas.transferControlToOffscreen();
      this.debug = e2.debug ? new T() : null, this.prescaleFactor = (_c = e2.prescaleFactor) != null ? _c : 1, this.prescaleHeightLimit = (_d = e2.prescaleHeightLimit) != null ? _d : 1080, this.maxRenderHeight = (_e = e2.maxRenderHeight) != null ? _e : 2160, this._worker = e2.workerUrl ? new Worker(e2.workerUrl, { name: "jassub-worker", type: "module" }) : new Worker(new URL(i.p + i.u(3), i.b), Object.assign({}, { name: "jassub-worker", type: "module" }, { type: void 0 }));
      let s2 = function(e3) {
        var _a2, _b2;
        let t3, i2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : e3;
        return p((t3 = /* @__PURE__ */ new WeakMap(), (_a2 = e3.start) == null ? void 0 : _a2.call(e3), (_b2 = i2.start) == null ? void 0 : _b2.call(i2), { on(i3, r3) {
          let s3 = (e4) => r3(e4.data);
          "addEventListener" in e3 ? e3.addEventListener(i3, s3) : "addListener" in e3 ? e3.addListener(i3, s3) : e3.on(i3, s3), t3.set(r3, s3);
        }, off(i3, r3) {
          let s3 = t3.get(r3);
          "removeEventListener" in e3 ? e3.removeEventListener(i3, s3) : "removeListener" in e3 ? e3.removeListener(i3, s3) : e3.off(i3, s3), t3.delete(r3);
        }, postMessage(e4) {
          let t4 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          i2.postMessage(e4, t4);
        } }));
      }(this._worker), a2 = (_f = e2.modernWasmUrl) != null ? _f : new URL(i("Uk"), i.b).href, n2 = (_g = e2.wasmUrl) != null ? _g : new URL(i("hC"), i.b).href, o2 = (_h = e2.modernWasmWorkerUrl) != null ? _h : new URL(i("Z1"), i.b).href, l2 = (_i = e2.wasmWorkerUrl) != null ? _i : new URL(i("Fk"), i.b).href, d2 = !!_D._supportsSIMD && ((_j = navigator.deviceMemory) != null ? _j : 1 / 0) > 2, h2 = { ...e2.availableFonts };
      h2["liberation sans"] || e2.defaultFont || (h2["liberation sans"] = new URL(i("lo"), i.b).href), this.ready = new s2({ wasmUrl: d2 ? a2 : n2, wasmWorkerUrl: d2 ? o2 : l2, width: r2.width, height: r2.height, subUrl: e2.subUrl, subContent: (_k = e2.subContent) != null ? _k : null, fonts: (_l = e2.fonts) != null ? _l : [], availableFonts: h2, defaultFont: (_m = e2.defaultFont) != null ? _m : "liberation sans", debug: !!e2.debug, libassMemoryLimit: (_o = e2.libassMemoryLimit) != null ? _o : ((_n = navigator.deviceMemory) != null ? _n : 1 / 0) <= 2 ? 32 : 128, libassGlyphLimit: (_q = e2.libassGlyphLimit) != null ? _q : ((_p = navigator.deviceMemory) != null ? _p : 1 / 0) <= 2 ? 1e3 : 3e3, queryFonts: (_r = e2.queryFonts) != null ? _r : "local" }, b((e3) => this._getLocalFont(e3)), (t2 = [r2], _.set(r2, t2), r2)).then((e3) => {
        this.renderer = e3;
      }), this._video ? this.setVideo(this._video) : this._ro.observe(this._canvas);
    }
    static _test() {
      if (null != _D._supportsSIMD)
        return;
      try {
        _D._supportsSIMD = WebAssembly.validate(Uint8Array.of(0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 43, 1, 41, 0, 253, 12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 253, 12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 253, 128, 2, 11));
      } catch (e3) {
        _D._supportsSIMD = false;
      }
      let e2 = new WebAssembly.Module(Uint8Array.of(0, 97, 115, 109, 1, 0, 0, 0));
      if (!(e2 instanceof WebAssembly.Module) || !(new WebAssembly.Instance(e2) instanceof WebAssembly.Instance))
        throw Error("WASM not supported");
    }
    async resize() {
      var _a, _b, _c, _d, _e, _f;
      let e2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !!((_a = this._video) == null ? void 0 : _a.paused), t2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, i2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, r2 = (_c = (_b = this._video) == null ? void 0 : _b.videoWidth) != null ? _c : this._videoWidth, s2 = (_e = (_d = this._video) == null ? void 0 : _d.videoHeight) != null ? _e : this._videoHeight, a2 = this._getElementBoundingBox((_f = this._video) != null ? _f : this._canvas, r2, s2);
      if (!t2 || !i2) {
        let e3 = this._videoWidth / r2 || 1, n2 = this._videoHeight / s2 || 1, { width: o2, height: l2 } = this._computeRenderSize(a2.width * e3, a2.height * n2);
        t2 = Math.round(o2), i2 = Math.round(l2);
      }
      this._video && (this._canvas.style.width = Math.round(a2.width) + "px", this._canvas.style.height = Math.round(a2.height) + "px", this._canvas.style.top = a2.y + "px", this._canvas.style.left = a2.x + "px"), await this.renderer._resizeCanvas(t2, i2, this._video ? this._videoWidth || t2 : 0, this._video ? this._videoHeight || i2 : 0), this._lastDemandTime && await this._demandRender(e2);
    }
    _getElementBoundingBox(e2, t2, i2) {
      let { clientWidth: r2, clientHeight: s2, offsetLeft: a2, offsetTop: n2 } = e2, o2 = t2 / i2;
      return r2 / s2 > o2 ? (i2 = s2, t2 = s2 * o2) : (i2 = r2 / o2, t2 = r2), { x: a2 + (r2 - t2) / 2, y: n2 + (s2 - i2) / 2, width: t2, height: i2 };
    }
    _computeRenderSize() {
      let e2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0, t2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      if (t2 <= 0 || e2 <= 0)
        return { width: 0, height: 0 };
      let i2 = this.prescaleFactor <= 0 ? 1 : this.prescaleFactor, r2 = self.devicePixelRatio || 1, s2 = i2 < 1 ? -1 : 1, a2 = t2 * r2;
      return s2 * a2 * i2 <= s2 * this.prescaleHeightLimit ? a2 *= i2 : s2 * a2 < s2 * this.prescaleHeightLimit && (a2 = this.prescaleHeightLimit), this.maxRenderHeight > 0 && a2 > this.maxRenderHeight && (a2 = this.maxRenderHeight), { width: e2 *= a2 / t2, height: t2 = a2 };
    }
    async setVideo(e2) {
      this._removeListeners(), this._video = e2, this._ro.observe(e2), "u" > typeof VideoFrame && (e2.addEventListener("loadedmetadata", this._boundUpdateColorSpace), this._updateColorSpace({ target: e2 }));
      let t2 = ++this._rvfcLoop;
      await this.ready, t2 === this._rvfcLoop && e2.requestVideoFrameCallback((e3, i2) => this._handleRVFC(t2, i2));
    }
    async _getLocalFont(e2) {
      var _a;
      let t2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "regular";
      if ((_a = navigator.permissions) == null ? void 0 : _a.query) {
        let { state: e3 } = await navigator.permissions.query({ name: "local-fonts" });
        if ("granted" !== e3)
          return;
      }
      for (let i2 of await self.queryLocalFonts()) {
        let r2 = i2.family.toLowerCase(), s2 = i2.style.toLowerCase();
        if (r2 === e2 && s2 === t2) {
          let e3 = await i2.blob();
          return new Uint8Array(await e3.arrayBuffer());
        }
      }
    }
    _handleRVFC(e2, t2) {
      this._destroyed || e2 !== this._rvfcLoop || (this.manualRender(t2).catch(console.error), this._video.requestVideoFrameCallback((t3, i2) => this._handleRVFC(e2, i2)));
    }
    manualRender(e2) {
      let t2 = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      return this._lastDemandTime = e2, this._demandRender(t2);
    }
    async _demandRender() {
      var _a, _b, _c;
      let e2 = arguments.length > 0 && void 0 !== arguments[0] && arguments[0], { mediaTime: t2, width: i2, height: r2 } = this._lastDemandTime;
      if (i2 !== this._videoWidth || r2 !== this._videoHeight)
        return this._videoWidth = i2, this._videoHeight = r2, await this.resize(e2);
      if (this.busy) {
        this._skipped = true, (_a = this.debug) == null ? void 0 : _a._drop();
        return;
      }
      this.busy = true, this._skipped = false;
      try {
        (_b = this.debug) == null ? void 0 : _b._startFrame(), await this.renderer._draw(t2 + this.timeOffset, e2), (_c = this.debug) == null ? void 0 : _c._endFrame(this._lastDemandTime);
      } catch (e3) {
        console.error(e3);
      } finally {
        this.busy = false;
      }
      this._skipped && await this._demandRender();
    }
    _updateColorSpace(e2) {
      let { target: t2 } = e2;
      this._video.requestVideoFrameCallback(async () => {
        if (!this._destroyed && this._video === t2)
          try {
            let e3 = new VideoFrame(this._video), { matrix: t3, fullRange: i2 } = e3.colorSpace;
            e3.close(), await this.ready, await this.renderer._setColorSpace(t3, i2);
          } catch (e3) {
            console.warn(e3);
          }
      });
    }
    _removeListeners() {
      var _a;
      this._ro.disconnect(), (_a = this._video) == null ? void 0 : _a.removeEventListener("loadedmetadata", this._boundUpdateColorSpace);
    }
    async destroy() {
      var _a;
      if (!this._destroyed) {
        this._destroyed = true, this._canvas.remove(), this._removeListeners();
        try {
          await this.ready, await ((_a = this.renderer) == null ? void 0 : _a[l]());
        } finally {
          this._worker.terminate();
        }
      }
    }
  };
  __publicField(_D, "_supportsSIMD");
  let D = _D;
}, mj() {
  let e = "u" > typeof HTMLVideoElement ? HTMLVideoElement.prototype : {}, t = "getVideoPlaybackQuality" in e || "webkitDecodedFrameCount" in e || "mozPresentedFrames" in e || "mozPaintedFrames" in e;
  if (!("requestVideoFrameCallback" in e) && t && "function" == typeof requestAnimationFrame) {
    e._rvfcpolyfillmap = {};
    let t2 = "getVideoPlaybackQuality" in e ? (e2) => {
      let { totalFrameDelay: t3, totalVideoFrames: i, droppedVideoFrames: r } = e2.getVideoPlaybackQuality();
      return { presentedFrames: i - r, totalFrameDelay: t3 };
    } : (e2) => ({ presentedFrames: e2.mozPresentedFrames || e2.mozPaintedFrames || e2.webkitDecodedFrameCount - (e2.webkitDroppedFrameCount || 0), totalFrameDelay: e2.mozFrameDelay || 0 });
    e.requestVideoFrameCallback = function(e2) {
      let i = performance.now(), r = t2(this), s = r.presentedFrames, a = (n, o) => {
        let l = t2(this), d = l.presentedFrames;
        if (d > s) {
          let t3 = l.totalFrameDelay - r.totalFrameDelay || 0, s2 = o - n;
          e2(o, { presentationTime: o + 1e3 * t3, expectedDisplayTime: o + s2, width: this.videoWidth, height: this.videoHeight, mediaTime: Math.max(0, this.currentTime || 0) + s2 / 1e3, presentedFrames: d, processingDuration: t3 }), delete this._rvfcpolyfillmap[i];
        } else
          this._rvfcpolyfillmap[i] = requestAnimationFrame((e3) => a(o, e3));
      };
      return this._rvfcpolyfillmap[i] = requestAnimationFrame((e3) => a(i, e3)), i;
    }, e.cancelVideoFrameCallback = function(e2) {
      cancelAnimationFrame(this._rvfcpolyfillmap[e2]), delete this._rvfcpolyfillmap[e2];
    };
  }
}, nu(e) {
  let t = "u" > typeof process && !!process.hrtime, i = t ? 1e8 : 100, r = t ? () => {
    let [e2, t2] = process.hrtime();
    return 1e9 * e2 + t2;
  } : () => performance.now();
  function s(e2) {
    return (r() - e2) / i & 65535;
  }
  e.exports = function(e2) {
    let t2 = r(), i2 = 10 * (e2 || 5), a = [0], n = 1, o = s(t2) - 1 & 65535;
    return function(e3) {
      let r2 = s(t2), l = r2 - o & 65535;
      for (l > i2 && (l = i2), o = r2; l--; )
        n === i2 && (n = 0), a[n] = a[0 === n ? i2 - 1 : n - 1], n++;
      e3 && (a[n - 1] += e3);
      let d = a[n - 1], h = a.length < i2 ? 0 : a[n === i2 ? 0 : n];
      return a.length < 10 ? d : (d - h) * 10 / a.length;
    };
  };
} }]);
