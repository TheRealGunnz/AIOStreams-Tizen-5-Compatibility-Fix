(() => {
  "use strict";
  let e, t, r = "entries", n = "bodies", a = null;
  function i() {
    return a != null ? a : a = new Promise((e2) => {
      try {
        let t2 = indexedDB.open("aiostreams-web-cache", 1);
        t2.onupgradeneeded = () => {
          let e3 = t2.result, a2 = e3.createObjectStore(r, { keyPath: "id" });
          a2.createIndex("category", "category"), a2.createIndex("scope", "scope"), e3.createObjectStore(n, { keyPath: "id" });
        }, t2.onsuccess = () => {
          let r2 = t2.result;
          r2.onversionchange = () => {
            r2.close(), a = null;
          }, e2(r2);
        }, t2.onerror = () => e2(null);
      } catch {
        e2(null);
      }
    });
  }
  function l(e2) {
    return new Promise((t2, r2) => {
      e2.onsuccess = () => t2(e2.result), e2.onerror = () => r2(e2.error);
    });
  }
  function o(e2) {
    return new Promise((t2, r2) => {
      e2.oncomplete = () => t2(), e2.onerror = e2.onabort = () => r2(e2.error);
    });
  }
  let u = /* @__PURE__ */ new Set();
  async function s(t2) {
    let a2 = await i();
    if (!a2)
      return null;
    let s2 = a2.transaction([r, n]), [c2, f2] = await Promise.all([l(s2.objectStore(r).get(t2)), l(s2.objectStore(n).get(t2))]);
    return c2 && f2 ? (!c2 || Date.now() - c2.usedAt < 216e5 || (u.add(c2.id), e != null ? e : e = setTimeout(async () => {
      e = void 0;
      let t3 = [...u];
      u.clear();
      let n2 = await i();
      if (!n2)
        return;
      let a3 = n2.transaction(r, "readwrite", { durability: "relaxed" }), l2 = a3.objectStore(r), s3 = Date.now();
      for (let e2 of t3) {
        let t4 = l2.get(e2);
        t4.onsuccess = () => {
          let e3 = t4.result;
          e3 && l2.put({ ...e3, usedAt: s3 });
        };
      }
      await o(a3).catch(() => void 0);
    }, 2e3)), f2) : null;
  }
  let c = [];
  async function f() {
    t = void 0;
    let e2 = c;
    c = [];
    let a2 = await i();
    if (!a2)
      return e2.forEach((e3) => e3.done());
    let l2 = a2.transaction([r, n], "readwrite", { durability: "relaxed" });
    for (let { entry: t2, body: a3 } of e2)
      l2.objectStore(r).put(t2), l2.objectStore(n).put(a3);
    await o(l2).then(() => e2.forEach((e3) => e3.done()), (t2) => e2.forEach((e3) => e3.done(t2 != null ? t2 : Error("abort"))));
  }
  async function h(e2) {
    let t2 = await s(e2);
    return t2 && "blob" in t2 ? { type: t2.type, blob: t2.blob } : null;
  }
  function d(e2, r2, n2) {
    var a2, i2;
    let l2 = n2 instanceof Blob ? n2 : new Blob([n2], { type: r2 });
    return a2 = { id: e2, category: "artwork", scope: "", size: l2.size }, i2 = { id: e2, type: r2, blob: l2 }, new Promise((e3, r3) => {
      c.push({ entry: { ...a2, usedAt: Date.now() }, body: i2, done: (t2) => t2 ? r3(t2) : e3(a2.size) }), t != null ? t : t = setTimeout(() => void f(), 250);
    });
  }
  let w = new Float32Array(256);
  for (let e2 = 0; e2 < 256; e2++) {
    let t2 = e2 / 255;
    w[e2] = t2 <= 0.04045 ? t2 / 12.92 : ((t2 + 0.055) / 1.055) ** 2.4;
  }
  let g = new Float32Array(4097);
  for (let e2 = 0; e2 <= 4096; e2++) {
    let t2 = e2 / 4096;
    g[e2] = 255 * (t2 <= 31308e-7 ? 12.92 * t2 : 1.055 * t2 ** (1 / 2.4) - 0.055);
  }
  let y = (e2) => `#${e2.map((e3) => Math.round(e3).toString(16).padStart(2, "0")).join("")}`;
  function m(e2, t2, r2, n2, a2, i2) {
    let l2 = 1 / 17;
    for (let o2 = 0; o2 < r2; o2++) {
      let r3 = o2 * a2, u2 = r3 + (n2 - 1) * i2, s2 = 9 * e2[r3];
      for (let t3 = 1; t3 <= 8; t3++)
        s2 += e2[r3 + Math.min(t3, n2 - 1) * i2];
      for (let a3 = 0; a3 < n2; a3++) {
        t2[r3 + a3 * i2] = s2 * l2;
        let o3 = a3 + 8 + 1, c2 = a3 - 8;
        s2 += e2[o3 < n2 ? r3 + o3 * i2 : u2] - e2[c2 > 0 ? r3 + c2 * i2 : r3];
      }
    }
  }
  function p(e2, t2) {
    for (let r2 = 0; r2 < 3; r2++)
      m(e2, t2, 54, 96, 96, 1), m(t2, e2, 96, 54, 1, 96);
  }
  let b = (e2, t2, r2) => {
    let n2 = Math.min(1, Math.max(0, (r2 - e2) / (t2 - e2)));
    return n2 * n2 * (3 - 2 * n2);
  }, M = new Int32Array(320), v = new Int32Array(320), x = new Float32Array(320);
  for (let e2 = 0; e2 < 320; e2++) {
    let t2 = Math.min(95, Math.max(0, (e2 + 0.5) * 96 / 320 - 0.5));
    M[e2] = (0 | t2) * 3, v[e2] = 3 * Math.min(95, (0 | t2) + 1), x[e2] = t2 - (0 | t2);
  }
  let U = new Float32Array(12288);
  {
    let e2 = 2654435769, t2 = () => (e2 ^= e2 << 13, e2 ^= e2 >>> 17, ((e2 ^= e2 << 5) >>> 0) / 4294967296);
    for (let e3 = 0; e3 < U.length; e3++)
      U[e3] = t2() - t2();
  }
  let A = self;
  function O(e2) {
    if (255 === e2[0] && 216 === e2[1])
      return { type: "image/jpeg", ...function(e3) {
        let t3 = 2;
        for (; t3 + 9 < e3.length && 255 === e3[t3]; ) {
          let r2 = e3[t3 + 1];
          if (r2 >= 192 && r2 <= 207 && ![196, 200, 204].includes(r2))
            return { height: e3[t3 + 5] << 8 | e3[t3 + 6], width: e3[t3 + 7] << 8 | e3[t3 + 8] };
          t3 += 2 + (e3[t3 + 2] << 8 | e3[t3 + 3]);
        }
        return null;
      }(e2) };
    if (137 === e2[0] && 80 === e2[1] && 78 === e2[2] && 71 === e2[3]) {
      let t3 = new DataView(e2.buffer, e2.byteOffset);
      return { type: "image/png", width: t3.getUint32(16), height: t3.getUint32(20) };
    }
    let t2 = String.fromCharCode(...e2.subarray(0, 12));
    return t2.startsWith("RIFF") && t2.endsWith("WEBP") ? { type: "image/webp", ...function(e3) {
      let t3 = new DataView(e3.buffer, e3.byteOffset, e3.byteLength);
      switch (String.fromCharCode(...e3.subarray(12, 16))) {
        case "VP8X":
          return { width: 1 + (16777215 & t3.getUint32(24, true)), height: 1 + (16777215 & t3.getUint32(27, true)) };
        case "VP8 ":
          return { width: 16383 & t3.getUint16(26, true), height: 16383 & t3.getUint16(28, true) };
        case "VP8L": {
          let e4 = t3.getUint32(21, true);
          return { width: (16383 & e4) + 1, height: (e4 >> 14 & 16383) + 1 };
        }
      }
      return null;
    }(e2) } : "ftypavif" === t2.slice(4, 12) ? { type: "image/avif", ...function(e3) {
      for (let t3 = 4; t3 + 16 <= e3.length; t3++) {
        if (105 !== e3[t3] || 115 !== e3[t3 + 1] || 112 !== e3[t3 + 2] || 101 !== e3[t3 + 3])
          continue;
        let r2 = new DataView(e3.buffer, e3.byteOffset + t3 + 8, 8);
        return { width: r2.getUint32(0), height: r2.getUint32(4) };
      }
      return null;
    }(e2) } : null;
  }
  async function j(e2, t2, r2) {
    if ("function" != typeof ImageDecoder) {
      let r3 = await createImageBitmap(new Blob([e2], { type: t2 }));
      return { source: r3, width: r3.width, height: r3.height, close: () => r3.close() };
    }
    let n2 = new ImageDecoder({ data: e2, type: t2, ...r2 && { desiredWidth: r2.width, desiredHeight: r2.height } });
    try {
      let { image: e3 } = await n2.decode();
      return { source: e3, width: e3.displayWidth, height: e3.displayHeight, close: () => e3.close() };
    } finally {
      n2.close();
    }
  }
  async function S(e2, t2, r2, n2) {
    let a2;
    if ("image/jpeg" === t2.type && t2.width && t2.height) {
      let e3 = Math.ceil(8 * Math.min(1, 1.5 * Math.max(r2 / t2.width, n2 / t2.height)) - 1e-9);
      e3 < 8 && (a2 = { width: Math.ceil(t2.width * e3 / 8), height: Math.ceil(t2.height * e3 / 8) });
    }
    return j(e2, t2.type, a2).catch((r3) => a2 ? j(e2, t2.type) : Promise.reject(r3));
  }
  function B(e2, t2, r2, n2) {
    let a2 = Math.max(r2 / e2, n2 / t2), i2 = Math.min(e2, r2 / a2), l2 = Math.min(t2, n2 / a2);
    return [(e2 - i2) / 2, (t2 - l2) / 2, i2, l2];
  }
  async function I(e2, t2, r2) {
    let n2;
    try {
      n2 = await fetch(e2, { headers: { Accept: t2 }, priority: r2 });
    } catch (e3) {
      return { error: String(e3), blocked: true };
    }
    if (!n2.ok)
      throw Error(`HTTP ${n2.status}`);
    return n2.arrayBuffer();
  }
  async function L(e2) {
    let { id: t2, url: r2, width: n2, height: a2, save: i2, look: l2, copy: o2, lookCopy: u2, accept: s2 } = e2;
    if ("function" != typeof OffscreenCanvas)
      return { id: t2, error: "no OffscreenCanvas", unsupported: true };
    let c2 = u2 ? await h(o2).catch(() => null) : null;
    if (c2)
      return { id: t2, src: URL.createObjectURL(c2.blob), bytes: c2.blob.size };
    let f2 = l2 ? await h(r2).catch(() => null) : null, w2 = f2 ? await f2.blob.arrayBuffer() : await I(r2, s2);
    if (!(w2 instanceof ArrayBuffer))
      return { id: t2, ...w2 };
    let g2 = O(new Uint8Array(w2, 0, Math.min(w2.byteLength, 65536)));
    if (!g2)
      throw Error("unknown image type");
    if (i2 && !f2 && d(r2, g2.type, w2).then((e3) => A.postMessage({ id: -1, saved: { url: r2, bytes: e3 } }), () => void 0), g2.width && g2.height && 1.5 >= Math.min(g2.width / n2, g2.height / a2))
      return { id: t2, src: URL.createObjectURL(new Blob([w2], { type: g2.type })), bytes: w2.byteLength };
    let y2 = await S(w2, g2, n2, a2), m2 = new OffscreenCanvas(n2, a2);
    try {
      let e3 = m2.getContext("2d", { willReadFrequently: true });
      if (!e3)
        return { id: t2, error: "no 2d context", unsupported: true };
      e3.imageSmoothingQuality = "high", e3.drawImage(y2.source, ...B(y2.width, y2.height, n2, a2), 0, 0, n2, a2);
    } finally {
      y2.close();
    }
    let p2 = await createImageBitmap(m2);
    return k.push({ url: r2, width: n2, height: a2, canvas: m2, copy: i2 ? o2 : null }), k.length > E && V(k.shift().canvas), { id: t2, bitmap: p2 };
  }
  let C = /* @__PURE__ */ new Map(), F = null, P = null;
  async function R(e2) {
    let { url: t2, save: r2, look: n2, accept: a2 } = e2, i2 = n2 ? await h(t2).catch(() => null) : null, l2 = i2 ? await i2.blob.arrayBuffer() : await I(t2, a2, "low");
    if (!(l2 instanceof ArrayBuffer))
      return l2;
    let o2 = O(new Uint8Array(l2, 0, Math.min(l2.byteLength, 65536)));
    if (!o2)
      throw Error("unknown image type");
    r2 && !i2 && d(t2, o2.type, l2).then((e3) => A.postMessage({ id: -1, saved: { url: t2, bytes: e3 } }), () => void 0);
    let u2 = await S(l2, o2, 96, 54);
    try {
      let e3 = new OffscreenCanvas(96, 54).getContext("2d", { willReadFrequently: true });
      if (!e3)
        return { error: "no 2d context", unsupported: true };
      return e3.imageSmoothingQuality = "high", e3.drawImage(u2.source, ...B(u2.width, u2.height, 96, 54), 0, 0, 96, 54), function(e4) {
        let t3 = new Float32Array(5184), r3 = new Float32Array(5184), n3 = new Float32Array(5184);
        for (let a4 = 0; a4 < 5184; a4++)
          t3[a4] = w[e4[4 * a4]], r3[a4] = w[e4[4 * a4 + 1]], n3[a4] = w[e4[4 * a4 + 2]];
        let a3 = new Float32Array(5184);
        p(t3, a3), p(r3, a3), p(n3, a3);
        let i3 = 0;
        for (let e5 = 0; e5 < 5184; e5++)
          i3 += 0.2126 * t3[e5] + 0.7152 * r3[e5] + 0.0722 * n3[e5];
        let l3 = Math.min(1.2, Math.max(0.08, 0.045 / ((i3 /= 5184) || 1e-4))), o3 = new Float32Array(15552), u3 = [0, 0, 0], s2 = [0, 0, 0];
        for (let e5 = 0; e5 < 54; e5++) {
          let a4 = 1 - 0.3 * b(0.3, 1, e5 / 53);
          for (let i4 = 0; i4 < 96; i4++) {
            let c3 = 96 * e5 + i4, f3 = 2 * i4 / 95 - 1, h2 = a4 * (1 - 0.12 * f3 * f3), d2 = t3[c3] * l3, w2 = r3[c3] * l3, g2 = n3[c3] * l3, y2 = 0.2126 * d2 + 0.7152 * w2 + 0.0722 * g2;
            d2 = Math.max(0, y2 + (d2 - y2) * 1.5), w2 = Math.max(0, y2 + (w2 - y2) * 1.5), g2 = Math.max(0, y2 + (g2 - y2) * 1.5);
            let m2 = 1 / (1 + y2 / 0.2);
            s2[0] += d2 * m2, s2[1] += w2 * m2, s2[2] += g2 * m2, e5 >= 50 && (u3[0] += d2 * m2, u3[1] += w2 * m2, u3[2] += g2 * m2), o3[3 * c3] = d2 * m2 * h2, o3[3 * c3 + 1] = w2 * m2 * h2, o3[3 * c3 + 2] = g2 * m2 * h2;
          }
        }
        let c2 = (e5, t4) => e5.map((e6) => g[Math.min(4096, e6 / t4 * 4096 | 0)]), f2 = y(c2(u3, 384));
        return { rgb: o3, tint: f2, panel: function(e5) {
          let [t4, r4, n4] = e5.map((e6) => e6 / 255), a4 = Math.max(t4, r4, n4), i4 = Math.min(t4, r4, n4), l4 = a4 - i4, o4 = l4 ? Math.min(0.32, l4 / (1 - Math.abs((a4 + i4) / 2 * 2 - 1))) : 0, u4 = l4 ? a4 === t4 ? ((r4 - n4) / l4 + 6) % 6 : a4 === r4 ? (n4 - t4) / l4 + 2 : (t4 - r4) / l4 + 4 : 0, s3 = 0.1 * o4, c3 = (e6) => {
            let t5 = (e6 + 2 * u4) % 12;
            return 255 * (0.1 - s3 * Math.max(-1, Math.min(t5 - 3, 9 - t5, 1)));
          };
          return y([c3(0), c3(8), c3(4)]);
        }(c2(s2, 5184)) };
      }(e3.getImageData(0, 0, 96, 54).data);
    } finally {
      u2.close();
    }
  }
  async function D(e2) {
    if ("function" != typeof OffscreenCanvas)
      return { id: e2.id, error: "no OffscreenCanvas", unsupported: true };
    let t2 = C.get(e2.url);
    if (t2)
      C.delete(e2.url);
    else {
      let r3 = await R(e2);
      if (!("rgb" in r3))
        return { id: e2.id, ...r3 };
      t2 = r3;
    }
    C.set(e2.url, t2), C.size > 60 && C.delete(C.keys().next().value);
    let r2 = (F != null ? F : F = new OffscreenCanvas(320, 180)).getContext("2d");
    return r2 ? (!function(e3, t3) {
      let { rgb: r3 } = e3;
      for (let e4 = 0; e4 < 180; e4++) {
        let n2 = Math.min(53, Math.max(0, (e4 + 0.5) * 54 / 180 - 0.5)), a2 = 0 | n2, i2 = n2 - a2, l2 = 96 * a2 * 3, o2 = 96 * Math.min(53, a2 + 1) * 3, u2 = (63 & e4) * 64, s2 = 320 * e4 * 4;
        for (let e5 = 0; e5 < 320; e5++, s2 += 4) {
          let n3 = l2 + M[e5], a3 = l2 + v[e5], c2 = o2 + M[e5], f2 = o2 + v[e5], h2 = x[e5], d2 = (u2 + (63 & e5)) * 3;
          for (let e6 = 0; e6 < 3; e6++) {
            let l3 = r3[n3 + e6] + (r3[a3 + e6] - r3[n3 + e6]) * h2, o3 = Math.min(1, l3 + (r3[c2 + e6] + (r3[f2 + e6] - r3[c2 + e6]) * h2 - l3) * i2);
            t3[s2 + e6] = g[4096 * o3 | 0] + U[d2 + e6];
          }
          t3[s2 + 3] = 255;
        }
      }
    }(t2, (P != null ? P : P = r2.createImageData(320, 180)).data), r2.putImageData(P, 0, 0), { id: e2.id, bitmap: F.transferToImageBitmap(), tint: t2.tint, panel: t2.panel }) : { id: e2.id, error: "no 2d context", unsupported: true };
  }
  let k = [], E = 60, z = 0, T = false;
  function V(e2) {
    e2.width = 0, e2.height = 0;
  }
  async function W() {
    if (!T) {
      T = true;
      try {
        for (; 0 === z && k.length; ) {
          let { url: e2, width: t2, height: r2, canvas: n2, copy: a2 } = k.shift(), i2 = await n2.convertToBlob({ type: "image/webp", quality: 0.92 }).catch(() => null);
          V(n2), i2 && (a2 && d(a2, i2.type, i2).then((e3) => A.postMessage({ id: -1, saved: { url: a2, bytes: e3 } }), () => void 0), A.postMessage({ id: -1, encoded: { url: e2, width: t2, height: r2, src: URL.createObjectURL(i2), bytes: i2.size } }));
        }
      } finally {
        T = false;
      }
    }
  }
  A.onmessage = (e2) => {
    if ("revoke" in e2.data)
      return URL.revokeObjectURL(e2.data.revoke);
    if ("blob" in e2.data)
      return A.postMessage({ id: e2.data.id, src: URL.createObjectURL(e2.data.blob) });
    let t2 = e2.data;
    z++, ("wash" in t2 ? D(t2) : L(t2)).then((e3) => A.postMessage(e3, e3.bitmap ? [e3.bitmap] : []), (e3) => A.postMessage({ id: t2.id, error: String(e3) })).finally(() => {
      --z || W();
    });
  };
})();
