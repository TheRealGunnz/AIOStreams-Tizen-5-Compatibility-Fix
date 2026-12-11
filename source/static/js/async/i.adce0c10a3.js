var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => {
  __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
  return value;
};
(() => {
  "use strict";
  let t = (t2) => new Uint8ClampedArray(t2.buffer), e = self, i = new class {
    constructor() {
      __publicField(this, "sets", []);
      __publicField(this, "starts", /* @__PURE__ */ new Set());
    }
    add(t2) {
      for (let { startMs: e2, data: i2 } of t2)
        this.starts.has(e2) || (this.starts.add(e2), this.sets.push({ startMs: e2, set: function(t3) {
          var _a;
          let e3 = { composition: null, palettes: /* @__PURE__ */ new Map(), pictures: /* @__PURE__ */ new Map() }, i3 = new DataView(t3.buffer, t3.byteOffset, t3.byteLength), s = /* @__PURE__ */ new Map();
          for (let n = 0; n + 3 <= t3.length; ) {
            let r = t3[n], h = i3.getUint16(n + 1), a = n + 3, l = Math.min(a + h, t3.length);
            if (n = l, 22 === r && l - a >= 11) {
              let s2 = t3[a + 10], n2 = [];
              for (let e4 = 0, r2 = a + 11; e4 < s2 && r2 + 8 <= l; e4++) {
                let e5 = (128 & t3[r2 + 3]) != 0;
                n2.push({ objectId: i3.getUint16(r2), x: i3.getUint16(r2 + 4), y: i3.getUint16(r2 + 6), ...e5 && r2 + 16 <= l && { crop: { x: i3.getUint16(r2 + 8), y: i3.getUint16(r2 + 10), width: i3.getUint16(r2 + 12), height: i3.getUint16(r2 + 14) } } }), r2 += e5 ? 16 : 8;
              }
              e3.composition = { width: i3.getUint16(a), height: i3.getUint16(a + 2), epochStart: (128 & t3[a + 7]) != 0, paletteId: t3[a + 9], placed: n2 };
            } else if (20 === r && l - a >= 2) {
              let i4 = /* @__PURE__ */ new Map();
              for (let e4 = a + 2; e4 + 5 <= l; e4 += 5)
                i4.set(t3[e4], [t3[e4 + 1], t3[e4 + 2], t3[e4 + 3], t3[e4 + 4]]);
              e3.palettes.set(t3[a], i4);
            } else if (21 === r && l - a >= 4) {
              let e4 = i3.getUint16(a);
              if (128 & t3[a + 3]) {
                if (l - a < 11)
                  continue;
                s.set(e4, { width: i3.getUint16(a + 7), height: i3.getUint16(a + 9), parts: [t3.subarray(a + 11, l)] });
              } else
                (_a = s.get(e4)) == null ? void 0 : _a.parts.push(t3.subarray(a + 4, l));
            }
          }
          for (let [t4, { width: i4, height: n, parts: r }] of s) {
            let s2 = new Uint8Array(r.reduce((t5, e4) => t5 + e4.length, 0)), h = 0;
            for (let t5 of r)
              s2.set(t5, h), h += t5.length;
            e3.pictures.set(t4, { width: i4, height: n, rle: s2 });
          }
          return e3;
        }(i2) }));
      this.sets.sort((t3, e2) => t3.startMs - e2.startMs);
    }
    drop(t2) {
      this.sets = this.sets.filter((e2) => e2.startMs >= t2 || (this.starts.delete(e2.startMs), false));
    }
    async draw(e2) {
      let i2 = this.sets.findIndex((t2) => t2.startMs === e2), s = i2 < 0 ? null : function(e3, i3) {
        var _a, _b, _c;
        let s2 = (_a = e3[i3]) == null ? void 0 : _a.composition;
        if (!(s2 == null ? void 0 : s2.placed.length))
          return null;
        let n = i3;
        for (; n > 0 && !((_b = e3[n].composition) == null ? void 0 : _b.epochStart); )
          n--;
        let r = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
        for (let t2 = n; t2 <= i3; t2++) {
          for (let [i4, n2] of (_c = e3[t2].palettes.get(s2.paletteId)) != null ? _c : [])
            r.set(i4, n2);
          for (let [i4, s3] of e3[t2].pictures)
            h.set(i4, s3);
        }
        let a = function(t2, e4) {
          let i4 = new Uint32Array(256), [s3, n2, r2, h2] = e4 ? [1.793, 0.213, 0.533, 2.112] : [1.596, 0.392, 0.813, 2.017], a2 = new Uint8ClampedArray(1), l2 = (t3) => (a2[0] = t3, a2[0]);
          for (let [e5, [a3, o, g, d]] of t2) {
            let t3 = 1.164 * (a3 - 16);
            i4[e5] = (l2(t3 + s3 * (o - 128)) | l2(t3 - n2 * (g - 128) - r2 * (o - 128)) << 8 | l2(t3 + h2 * (g - 128)) << 16 | d << 24) >>> 0;
          }
          return i4;
        }(r, s2.height > 576), l = [];
        for (let e4 of s2.placed) {
          let i4 = h.get(e4.objectId);
          if (!(i4 == null ? void 0 : i4.width) || !i4.height)
            continue;
          let s3 = function(t2, e5) {
            var _a2, _b2, _c2;
            let { width: i5, height: s4, rle: n3 } = t2, r3 = new Uint32Array(i5 * s4), h2 = 0, a2 = 0;
            for (let t3 = 0; t3 < n3.length && a2 < i5 * s4; ) {
              let s5 = n3[t3++];
              if (s5) {
                h2 < i5 && (r3[a2 + h2] = e5[s5]), h2++;
                continue;
              }
              let l2 = (_a2 = n3[t3++]) != null ? _a2 : 0;
              if (!l2) {
                h2 = 0, a2 += i5;
                continue;
              }
              let o = 64 & l2 ? (63 & l2) << 8 | ((_b2 = n3[t3++]) != null ? _b2 : 0) : 63 & l2, g = e5[128 & l2 ? (_c2 = n3[t3++]) != null ? _c2 : 0 : 0], d = Math.min(h2 + o, i5);
              g && r3.fill(g, a2 + h2, a2 + d), h2 += o;
            }
            return r3;
          }(i4, a), n2 = e4.crop, r2 = n2 && n2.width > 0 && n2.height > 0 && n2.x + n2.width <= i4.width && n2.y + n2.height <= i4.height;
          l.push(r2 ? { x: e4.x, y: e4.y, width: n2.width, height: n2.height, rgba: t(function(t2, e5, i5) {
            let s4 = new Uint32Array(i5.width * i5.height);
            for (let n3 = 0; n3 < i5.height; n3++) {
              let r3 = (i5.y + n3) * e5 + i5.x;
              s4.set(t2.subarray(r3, r3 + i5.width), n3 * i5.width);
            }
            return s4;
          }(s3, i4.width, n2)) } : { x: e4.x, y: e4.y, width: i4.width, height: i4.height, rgba: t(s3) });
        }
        return { width: s2.width, height: s2.height, pictures: l };
      }(this.sets.map((t2) => t2.set), i2);
      return s ? { width: s.width, height: s.height, pictures: await Promise.all(s.pictures.map(async (t2) => {
        let { x: e3, y: i3, width: s2, height: n, rgba: r } = t2;
        return { x: e3, y: i3, image: await createImageBitmap(new ImageData(r, s2, n)) };
      })) } : null;
    }
  }();
  e.onmessage = (t2) => {
    let { data: s } = t2;
    if ("add" in s)
      i.add(s.add);
    else if ("drop" in s)
      i.drop(s.drop);
    else {
      let { id: t3 } = s;
      i.draw(s.draw).catch(() => null).then((i2) => {
        var _a;
        return e.postMessage({ id: t3, drawn: i2 }, (_a = i2 == null ? void 0 : i2.pictures.map((t4) => t4.image)) != null ? _a : []);
      });
    }
  };
})();
