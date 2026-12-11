(function () {
  var g = typeof globalThis !== 'undefined' ? globalThis :
          typeof self !== 'undefined' ? self :
          typeof window !== 'undefined' ? window : this;
  if (typeof g.globalThis === 'undefined') g.globalThis = g;
  if (typeof Object.hasOwn !== 'function')
    Object.hasOwn = function (o, k) { return Object.prototype.hasOwnProperty.call(o, k); };
  if (typeof g.queueMicrotask !== 'function')
    g.queueMicrotask = function (f) { Promise.resolve().then(f); };
  if (typeof Object.fromEntries !== 'function')
    Object.fromEntries = function (it) {
      var o = {}, e;
      for (e of it) o[e[0]] = e[1];
      return o;
    };
  if (typeof Promise.allSettled !== 'function')
    Promise.allSettled = function (it) {
      var a = Array.from(it);
      return Promise.all(a.map(function (p) {
        return Promise.resolve(p).then(
          function (v) { return { status: 'fulfilled', value: v }; },
          function (r) { return { status: 'rejected', reason: r }; });
      }));
    };
  if (typeof g.crypto === 'object' && typeof g.crypto.randomUUID !== 'function')
    g.crypto.randomUUID = function () {
      var b = new Uint8Array(16);
      g.crypto.getRandomValues(b);
      b[6] = (b[6] & 0x0f) | 0x40; b[8] = (b[8] & 0x3f) | 0x80;
      var h = '', i;
      for (i = 0; i < 16; i++) h += (b[i] < 16 ? '0' : '') + b[i].toString(16);
      return h.substr(0, 8) + '-' + h.substr(8, 4) + '-' + h.substr(12, 4) +
             '-' + h.substr(16, 4) + '-' + h.substr(20);
    };
  if (typeof g.FinalizationRegistry === 'undefined')
    g.FinalizationRegistry = function () {
      this.register = function () {};
      this.unregister = function () { return false; };
      this[Symbol.toStringTag] = 'FinalizationRegistry';
    };
  if (!String.prototype.replaceAll)
    String.prototype.replaceAll = function (s, r) {
      if (s instanceof RegExp) {
        if (!s.global) throw new TypeError('replaceAll must be called with a global RegExp');
        return this.replace(s, r);
      }
      return this.split(String(s)).join(r);
    };
  if (!String.prototype.matchAll)
    String.prototype.matchAll = function (re) {
      if (!(re instanceof RegExp)) re = new RegExp(String(re), 'g');
      if (!re.global) re = new RegExp(re.source, re.flags + 'g');
      var str = String(this), m, out = [];
      while ((m = re.exec(str)) !== null) {
        out.push(m);
        if (m[0] === '') re.lastIndex++;
      }
      return out;
    };
  if (!Array.prototype.at)
    Array.prototype.at = function (i) {
      var n = this.length, k = i < 0 ? n + i : i;
      return (k >= 0 && k < n) ? this[k] : undefined;
    };
  if (!String.prototype.at)
    String.prototype.at = function (i) {
      var n = this.length, k = i < 0 ? n + i : i;
      return (k >= 0 && k < n) ? this.charAt(k) : undefined;
    };
})();
(function () {
  if (typeof Intl === 'undefined') return;
  if (!Intl.ListFormat) {
    Intl.ListFormat = function (loc, opts) {
      var style = (opts && opts.type) || 'conjunction';
      this.format = function (list) {
        if (!list || !list.length) return '';
        if (list.length === 1) return String(list[0]);
        var sep = style === 'disjunction' ? ' or ' : (style === 'unit' ? ', ' : ', ');
        var last = list[list.length - 1];
        var head = list.slice(0, -1).join(sep);
        return head + (style === 'disjunction' ? ' or ' : style === 'unit' ? ', ' : ' and ') + last;
      };
      this.formatToParts = function (list) {
        var s = this.format(list);
        return [{ type: 'element', value: s }];
      };
      this.resolvedOptions = function () { return { locale: 'en', type: style, style: 'long' }; };
    };
  }
  if (!Intl.RelativeTimeFormat) {
    Intl.RelativeTimeFormat = function (loc, opts) {
      var numeric = opts && opts.numeric;
      this.format = function (v, u) {
        var s = Math.abs(v) === 1 ? u : u + 's';
        if (v < 0) return Math.abs(v) + ' ' + s + ' ago';
        return 'in ' + v + ' ' + s;
      };
      this.formatToParts = function (v, u) {
        return [{ type: 'literal', value: this.format(v, u) }];
      };
      this.resolvedOptions = function () { return { locale: 'en', numeric: numeric || 'always' }; };
    };
  }
  if (!Intl.DisplayNames) {
    Intl.DisplayNames = function (loc, opts) {
      this.of = function (code) { return String(code); };
      this.resolvedOptions = function () { return { locale: 'en', type: opts && opts.type }; };
    };
  }
  if (!Intl.Locale) {
    Intl.Locale = function (tag) {
      var parts = String(tag).split(/[-_]/);
      this.baseName = String(tag);
      this.language = parts[0];
      this.region = parts[1];
      this.toString = function () { return this.baseName; };
    };
  }
  if (!Intl.Segmenter) {
    Intl.Segmenter = function (loc, opts) {
      var g = (opts && opts.granularity) || 'grapheme';
      this.segment = function (str) {
        str = String(str);
        var units = g === 'word' ? str.match(/\S+\s*/g) || [] :
                    g === 'sentence' ? str.match(/[^.!?]+[.!?\s]*/g) || [] :
                    str.split('');
        var pos = 0, arr = units.map(function (s) {
          var o = { segment: s, index: pos, input: str };
          pos += s.length;
          return o;
        });
        return arr;
      };
      this.resolvedOptions = function () { return { locale: 'en', granularity: g }; };
    };
  }
})();
(function () {
  if (window.Animation && !('finished' in window.Animation.prototype)) {
    Object.defineProperty(window.Animation.prototype, 'finished', {
      get: function () {
        var self = this;
        if (!this.__finP) {
          this.__finP = new Promise(function (res, rej) {
            var of_ = self.onfinish, oc = self.oncancel;
            self.onfinish = function (e) { res(self); if (of_) of_.call(self, e); };
            self.oncancel = function (e) { rej(new DOMException('aborted', 'AbortError')); if (oc) oc.call(self, e); };
          });
        }
        return this.__finP;
      }
    });
  }
})();
(function () {
  if (window.Element && !window.Element.prototype.getAnimations) {
    window.Element.prototype.getAnimations = function () { return []; };
  }
  if (window.document && !document.getAnimations) {
    document.getAnimations = function () { return []; };
  }
})();
(function () {
  var P = window.Element && window.Element.prototype;
  if (!P || !P.animate) return;
  var orig = P.animate;
  P.animate = function () {
    var a = orig.apply(this, arguments);
    if (a && a.finished === undefined) {
      try {
        Object.defineProperty(a, 'finished', {
          configurable: true,
          get: function () {
            if (!this.__finP) {
              var self = this;
              this.__finP = new Promise(function (res, rej) {
                var of_ = self.onfinish, oc = self.oncancel;
                self.onfinish = function (e) { res(self); if (of_) of_.call(self, e); };
                self.oncancel = function (e) { rej(e); if (oc) oc.call(self, e); };
              });
            }
            return this.__finP;
          }
        });
      } catch (e) {}
    }
    return a;
  };
})();
