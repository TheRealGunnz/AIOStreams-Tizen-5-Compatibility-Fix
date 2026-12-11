"use strict";
(globalThis.rspackChunk_aiostreams_web || (globalThis.rspackChunk_aiostreams_web = [])).push([["rv"], { NM(e, t, i) {
  let r, s, a, n, l, o = Number.isFinite || function(e10) {
    return "number" == typeof e10 && isFinite(e10);
  }, h = Number.isSafeInteger || function(e10) {
    return "number" == typeof e10 && Math.abs(e10) <= d;
  }, d = Number.MAX_SAFE_INTEGER || 9007199254740991, u = ((A = {}).NETWORK_ERROR = "networkError", A.MEDIA_ERROR = "mediaError", A.KEY_SYSTEM_ERROR = "keySystemError", A.MUX_ERROR = "muxError", A.OTHER_ERROR = "otherError", A), f = ((R = {}).KEY_SYSTEM_NO_KEYS = "keySystemNoKeys", R.KEY_SYSTEM_NO_ACCESS = "keySystemNoAccess", R.KEY_SYSTEM_NO_SESSION = "keySystemNoSession", R.KEY_SYSTEM_NO_CONFIGURED_LICENSE = "keySystemNoConfiguredLicense", R.KEY_SYSTEM_LICENSE_REQUEST_FAILED = "keySystemLicenseRequestFailed", R.KEY_SYSTEM_SERVER_CERTIFICATE_REQUEST_FAILED = "keySystemServerCertificateRequestFailed", R.KEY_SYSTEM_SERVER_CERTIFICATE_UPDATE_FAILED = "keySystemServerCertificateUpdateFailed", R.KEY_SYSTEM_SESSION_UPDATE_FAILED = "keySystemSessionUpdateFailed", R.KEY_SYSTEM_STATUS_OUTPUT_RESTRICTED = "keySystemStatusOutputRestricted", R.KEY_SYSTEM_STATUS_INTERNAL_ERROR = "keySystemStatusInternalError", R.KEY_SYSTEM_DESTROY_MEDIA_KEYS_ERROR = "keySystemDestroyMediaKeysError", R.KEY_SYSTEM_DESTROY_CLOSE_SESSION_ERROR = "keySystemDestroyCloseSessionError", R.KEY_SYSTEM_DESTROY_REMOVE_SESSION_ERROR = "keySystemDestroyRemoveSessionError", R.MANIFEST_LOAD_ERROR = "manifestLoadError", R.MANIFEST_LOAD_TIMEOUT = "manifestLoadTimeOut", R.MANIFEST_PARSING_ERROR = "manifestParsingError", R.MANIFEST_INCOMPATIBLE_CODECS_ERROR = "manifestIncompatibleCodecsError", R.LEVEL_EMPTY_ERROR = "levelEmptyError", R.PLAYLIST_UNCHANGED_ERROR = "playlistUnchangedError", R.LEVEL_LOAD_ERROR = "levelLoadError", R.LEVEL_LOAD_TIMEOUT = "levelLoadTimeOut", R.LEVEL_PARSING_ERROR = "levelParsingError", R.LEVEL_SWITCH_ERROR = "levelSwitchError", R.AUDIO_TRACK_LOAD_ERROR = "audioTrackLoadError", R.AUDIO_TRACK_LOAD_TIMEOUT = "audioTrackLoadTimeOut", R.SUBTITLE_LOAD_ERROR = "subtitleTrackLoadError", R.SUBTITLE_TRACK_LOAD_TIMEOUT = "subtitleTrackLoadTimeOut", R.FRAG_LOAD_ERROR = "fragLoadError", R.FRAG_LOAD_TIMEOUT = "fragLoadTimeOut", R.FRAG_DECRYPT_ERROR = "fragDecryptError", R.FRAG_PARSING_ERROR = "fragParsingError", R.FRAG_GAP = "fragGap", R.REMUX_ALLOC_ERROR = "remuxAllocError", R.KEY_LOAD_ERROR = "keyLoadError", R.KEY_LOAD_TIMEOUT = "keyLoadTimeOut", R.BUFFER_ADD_CODEC_ERROR = "bufferAddCodecError", R.BUFFER_INCOMPATIBLE_CODECS_ERROR = "bufferIncompatibleCodecsError", R.BUFFER_APPEND_ERROR = "bufferAppendError", R.BUFFER_APPENDING_ERROR = "bufferAppendingError", R.BUFFER_APPEND_NO_PROGRESS = "bufferAppendNoProgress", R.BUFFER_STALLED_ERROR = "bufferStalledError", R.BUFFER_FULL_ERROR = "bufferFullError", R.BUFFER_SEEK_OVER_HOLE = "bufferSeekOverHole", R.BUFFER_NUDGE_ON_STALL = "bufferNudgeOnStall", R.ASSET_LIST_LOAD_ERROR = "assetListLoadError", R.ASSET_LIST_LOAD_TIMEOUT = "assetListLoadTimeout", R.ASSET_LIST_PARSING_ERROR = "assetListParsingError", R.INTERSTITIAL_ASSET_ITEM_ERROR = "interstitialAssetItemError", R.INTERNAL_EXCEPTION = "internalException", R.INTERNAL_ABORTED = "aborted", R.ATTACH_MEDIA_ERROR = "attachMediaError", R.MEDIA_SOURCE_REQUIRES_RESET = "mediaSourceRequiresReset", R.UNKNOWN = "unknown", R), c = ((b = {}).MEDIA_ATTACHING = "hlsMediaAttaching", b.MEDIA_ATTACHED = "hlsMediaAttached", b.MEDIA_DETACHING = "hlsMediaDetaching", b.MEDIA_DETACHED = "hlsMediaDetached", b.MEDIA_ENDED = "hlsMediaEnded", b.STALL_RESOLVED = "hlsStallResolved", b.BUFFER_RESET = "hlsBufferReset", b.BUFFER_CODECS = "hlsBufferCodecs", b.BUFFER_CREATED = "hlsBufferCreated", b.BUFFER_APPENDING = "hlsBufferAppending", b.BUFFER_APPENDED = "hlsBufferAppended", b.BUFFER_EOS = "hlsBufferEos", b.BUFFERED_TO_END = "hlsBufferedToEnd", b.BUFFER_FLUSHING = "hlsBufferFlushing", b.BUFFER_FLUSHED = "hlsBufferFlushed", b.MANIFEST_LOADING = "hlsManifestLoading", b.MANIFEST_LOADED = "hlsManifestLoaded", b.MANIFEST_PARSED = "hlsManifestParsed", b.LEVEL_SWITCHING = "hlsLevelSwitching", b.LEVEL_SWITCHED = "hlsLevelSwitched", b.LEVEL_LOADING = "hlsLevelLoading", b.LEVEL_LOADED = "hlsLevelLoaded", b.LEVEL_UPDATED = "hlsLevelUpdated", b.LEVEL_PTS_UPDATED = "hlsLevelPtsUpdated", b.LEVELS_UPDATED = "hlsLevelsUpdated", b.AUDIO_TRACKS_UPDATED = "hlsAudioTracksUpdated", b.AUDIO_TRACK_SWITCHING = "hlsAudioTrackSwitching", b.AUDIO_TRACK_SWITCHED = "hlsAudioTrackSwitched", b.AUDIO_TRACK_LOADING = "hlsAudioTrackLoading", b.AUDIO_TRACK_LOADED = "hlsAudioTrackLoaded", b.AUDIO_TRACK_UPDATED = "hlsAudioTrackUpdated", b.SUBTITLE_TRACKS_UPDATED = "hlsSubtitleTracksUpdated", b.SUBTITLE_TRACKS_CLEARED = "hlsSubtitleTracksCleared", b.SUBTITLE_TRACK_SWITCH = "hlsSubtitleTrackSwitch", b.SUBTITLE_TRACK_LOADING = "hlsSubtitleTrackLoading", b.SUBTITLE_TRACK_LOADED = "hlsSubtitleTrackLoaded", b.SUBTITLE_TRACK_UPDATED = "hlsSubtitleTrackUpdated", b.SUBTITLE_FRAG_PROCESSED = "hlsSubtitleFragProcessed", b.CUES_PARSED = "hlsCuesParsed", b.NON_NATIVE_TEXT_TRACKS_FOUND = "hlsNonNativeTextTracksFound", b.INIT_PTS_FOUND = "hlsInitPtsFound", b.FRAG_LOADING = "hlsFragLoading", b.FRAG_LOAD_EMERGENCY_ABORTED = "hlsFragLoadEmergencyAborted", b.FRAG_LOADED = "hlsFragLoaded", b.FRAG_DECRYPTED = "hlsFragDecrypted", b.FRAG_PARSING_INIT_SEGMENT = "hlsFragParsingInitSegment", b.FRAG_PARSING_USERDATA = "hlsFragParsingUserdata", b.FRAG_PARSING_METADATA = "hlsFragParsingMetadata", b.FRAG_PARSED = "hlsFragParsed", b.FRAG_BUFFERED = "hlsFragBuffered", b.FRAG_CHANGED = "hlsFragChanged", b.FPS_DROP = "hlsFpsDrop", b.FPS_DROP_LEVEL_CAPPING = "hlsFpsDropLevelCapping", b.MAX_AUTO_LEVEL_UPDATED = "hlsMaxAutoLevelUpdated", b.ERROR = "hlsError", b.DESTROYING = "hlsDestroying", b.KEY_LOADING = "hlsKeyLoading", b.KEY_LOADED = "hlsKeyLoaded", b.LIVE_BACK_BUFFER_REACHED = "hlsLiveBackBufferReached", b.BACK_BUFFER_REACHED = "hlsBackBufferReached", b.STEERING_MANIFEST_LOADED = "hlsSteeringManifestLoaded", b.ASSET_LIST_LOADING = "hlsAssetListLoading", b.ASSET_LIST_LOADED = "hlsAssetListLoaded", b.INTERSTITIALS_UPDATED = "hlsInterstitialsUpdated", b.INTERSTITIALS_BUFFERED_TO_BOUNDARY = "hlsInterstitialsBufferedToBoundary", b.INTERSTITIAL_ASSET_PLAYER_CREATED = "hlsInterstitialAssetPlayerCreated", b.INTERSTITIAL_STARTED = "hlsInterstitialStarted", b.INTERSTITIAL_ASSET_STARTED = "hlsInterstitialAssetStarted", b.INTERSTITIAL_ASSET_ENDED = "hlsInterstitialAssetEnded", b.INTERSTITIAL_ASSET_ERROR = "hlsInterstitialAssetError", b.INTERSTITIAL_ENDED = "hlsInterstitialEnded", b.INTERSTITIALS_PRIMARY_RESUMED = "hlsInterstitialsPrimaryResumed", b.PLAYOUT_LIMIT_REACHED = "hlsPlayoutLimitReached", b.EVENT_CUE_ENTER = "hlsEventCueEnter", b);
  function g(e10) {
    return e10 && e10.__esModule && Object.prototype.hasOwnProperty.call(e10, "default") ? e10.default : e10;
  }
  var m, p, v, E, y, T, S, L, A, R, b, D, _, k, I, x = { exports: {} }, C = D ? x.exports : (D = 1, m = /^(?=((?:[a-zA-Z0-9+\-.]+:)?))\1(?=((?:\/\/[^\/?#]*)?))\2(?=((?:(?:[^?#\/]*\/)*[^;?#\/]*)?))\3((?:;[^?#]*)?)(\?[^#]*)?(#[^]*)?$/, p = /^(?=([^\/?#]*))\1([^]*)$/, v = /(?:\/|^)\.(?=\/)/g, E = /(?:\/|^)\.\.\/(?!\.\.\/)[^\/]*(?=\/)/g, x.exports = y = { buildAbsoluteURL: function(e10, t10, i10) {
    if (i10 = i10 || {}, e10 = e10.trim(), !(t10 = t10.trim())) {
      if (!i10.alwaysNormalize)
        return e10;
      var r10 = y.parseURL(e10);
      if (!r10)
        throw Error("Error trying to parse base URL.");
      return r10.path = y.normalizePath(r10.path), y.buildURLFromParts(r10);
    }
    var s2 = y.parseURL(t10);
    if (!s2)
      throw Error("Error trying to parse relative URL.");
    if (s2.scheme)
      return i10.alwaysNormalize ? (s2.path = y.normalizePath(s2.path), y.buildURLFromParts(s2)) : t10;
    var a2 = y.parseURL(e10);
    if (!a2)
      throw Error("Error trying to parse base URL.");
    if (!a2.netLoc && a2.path && "/" !== a2.path[0]) {
      var n2 = p.exec(a2.path);
      a2.netLoc = n2[1], a2.path = n2[2];
    }
    a2.netLoc && !a2.path && (a2.path = "/");
    var l2 = { scheme: a2.scheme, netLoc: s2.netLoc, path: null, params: s2.params, query: s2.query, fragment: s2.fragment };
    if (!s2.netLoc && (l2.netLoc = a2.netLoc, "/" !== s2.path[0]))
      if (s2.path) {
        var o2 = a2.path, h2 = o2.substring(0, o2.lastIndexOf("/") + 1) + s2.path;
        l2.path = y.normalizePath(h2);
      } else
        l2.path = a2.path, !s2.params && (l2.params = a2.params, s2.query || (l2.query = a2.query));
    return null === l2.path && (l2.path = i10.alwaysNormalize ? y.normalizePath(s2.path) : s2.path), y.buildURLFromParts(l2);
  }, parseURL: function(e10) {
    var t10 = m.exec(e10);
    return t10 ? { scheme: t10[1] || "", netLoc: t10[2] || "", path: t10[3] || "", params: t10[4] || "", query: t10[5] || "", fragment: t10[6] || "" } : null;
  }, normalizePath: function(e10) {
    for (e10 = e10.split("").reverse().join("").replace(v, ""); e10.length !== (e10 = e10.replace(E, "")).length; )
      ;
    return e10.split("").reverse().join("");
  }, buildURLFromParts: function(e10) {
    return e10.scheme + e10.netLoc + e10.path + e10.params + e10.query + e10.fragment;
  } }, x.exports);
  class P {
    constructor() {
      this.aborted = false, this.loaded = 0, this.retry = 0, this.total = 0, this.chunkCount = 0, this.bwEstimate = 0, this.loading = { start: 0, first: 0, end: 0 }, this.parsing = { start: 0, end: 0 }, this.buffering = { start: 0, first: 0, end: 0 };
    }
  }
  let M = ((T = {}).MANIFEST = "manifest", T.LEVEL = "level", T.AUDIO_TRACK = "audioTrack", T.SUBTITLE_TRACK = "subtitleTrack", T.MEDIA_FRAGMENT = "media-fragment", T.KEY = "key", T.STEERING_MANIFEST = "steering-manifest", T.SERVER_CERTIFICATE = "server-certificate", T.INTERSTITIAL_ASSET_LIST = "interstitial-asset-list", T), O = ((S = {}).MAIN = "main", S.AUDIO = "audio", S.SUBTITLE = "subtitle", S);
  var w = "audio", F = "video", $ = "audiovideo";
  class N {
    constructor(e10) {
      var t10, i10;
      let r10;
      this._byteRange = null, this._url = null, this._stats = null, this._streams = null, this.base = void 0, this.relurl = void 0, "string" == typeof e10 && (e10 = { url: e10 }), this.base = e10, t10 = this, (r10 = function e11(t11, i11) {
        let r11 = Object.getPrototypeOf(t11);
        if (r11) {
          let t12 = Object.getOwnPropertyDescriptor(r11, i11);
          return t12 || e11(r11, i11);
        }
      }(t10, i10 = "stats")) && (r10.enumerable = true, Object.defineProperty(t10, i10, r10));
    }
    setByteRange(e10, t10) {
      let i10, r10 = e10.split("@", 2);
      i10 = 1 === r10.length ? (null == t10 ? void 0 : t10.byteRangeEndOffset) || 0 : parseInt(r10[1]), this._byteRange = [i10, parseInt(r10[0]) + i10];
    }
    get baseurl() {
      return this.base.url;
    }
    get byteRange() {
      return null === this._byteRange ? [] : this._byteRange;
    }
    get byteRangeStartOffset() {
      return this.byteRange[0];
    }
    get byteRangeEndOffset() {
      return this.byteRange[1];
    }
    get elementaryStreams() {
      return null === this._streams && (this._streams = { [w]: null, [F]: null, [$]: null }), this._streams;
    }
    set elementaryStreams(e10) {
      this._streams = e10;
    }
    get hasStats() {
      return null !== this._stats;
    }
    get hasStreams() {
      return null !== this._streams;
    }
    get stats() {
      return null === this._stats && (this._stats = new P()), this._stats;
    }
    set stats(e10) {
      this._stats = e10;
    }
    get url() {
      return !this._url && this.relurl && (this._url = C.buildAbsoluteURL(this.baseurl, this.relurl, { alwaysNormalize: true })), this._url || "";
    }
    set url(e10) {
      this._url = e10;
    }
    clearElementaryStreamInfo() {
      let { elementaryStreams: e10 } = this;
      e10[w] = null, e10[F] = null, e10[$] = null, this.url = null;
    }
  }
  function B(e10) {
    return "initSegment" !== e10.sn;
  }
  function U(e10, t10) {
    return e10.sn === (null == t10 ? void 0 : t10.sn) && e10.level === t10.level;
  }
  function G(e10, t10) {
    return e10.sn === (null == t10 ? void 0 : t10.sn) && e10.level === t10.level && e10.cc === t10.cc;
  }
  class V extends N {
    constructor(e10, t10) {
      super(t10), this._decryptdata = null, this._programDateTime = null, this._ref = null, this._bitrate = void 0, this.rawProgramDateTime = null, this.tagList = [], this.duration = 0, this.sn = 0, this.levelkeys = void 0, this.type = void 0, this.loader = null, this.keyLoader = null, this.level = -1, this.cc = 0, this.startPTS = void 0, this.endPTS = void 0, this.startDTS = void 0, this.endDTS = void 0, this.start = 0, this.playlistOffset = 0, this.deltaPTS = void 0, this.maxStartPTS = void 0, this.minEndPTS = void 0, this.data = void 0, this.bitrateTest = false, this.title = null, this.initSegment = null, this.endList = void 0, this.gap = void 0, this.urlId = 0, this.type = e10;
    }
    get byteLength() {
      if (this.hasStats) {
        let e10 = this.stats.total;
        if (e10)
          return e10;
      }
      if (this.byteRange.length) {
        let e10 = this.byteRange[0], t10 = this.byteRange[1];
        if (o(e10) && o(t10))
          return t10 - e10;
      }
      return null;
    }
    get bitrate() {
      return this.byteLength ? 8 * this.byteLength / this.duration : this._bitrate ? this._bitrate : null;
    }
    set bitrate(e10) {
      this._bitrate = e10;
    }
    get decryptdata() {
      var e10;
      let { levelkeys: t10 } = this;
      if (!t10 || t10.NONE)
        return null;
      if (t10.identity)
        this._decryptdata || (this._decryptdata = t10.identity.getDecryptData(this.sn));
      else if (!(null != (e10 = this._decryptdata) && e10.keyId)) {
        let e11 = Object.keys(t10);
        if (1 === e11.length) {
          let i10 = this._decryptdata = t10[e11[0]] || null;
          i10 && (this._decryptdata = i10.getDecryptData(this.sn, t10));
        }
      }
      return this._decryptdata;
    }
    get end() {
      return this.start + this.duration;
    }
    get endProgramDateTime() {
      if (null === this.programDateTime)
        return null;
      let e10 = o(this.duration) ? this.duration : 0;
      return this.programDateTime + 1e3 * e10;
    }
    get encrypted() {
      var e10, t10;
      if (null != (e10 = this._decryptdata) && e10.encrypted)
        return true;
      if (this.levelkeys) {
        let e11 = Object.keys(this.levelkeys), i10 = e11.length;
        if (i10 > 1 || 1 === i10 && null != (t10 = this.levelkeys[e11[0]]) && t10.encrypted)
          return true;
      }
      return false;
    }
    get programDateTime() {
      return null === this._programDateTime && this.rawProgramDateTime && (this.programDateTime = Date.parse(this.rawProgramDateTime)), this._programDateTime;
    }
    set programDateTime(e10) {
      if (!o(e10)) {
        this._programDateTime = this.rawProgramDateTime = null;
        return;
      }
      this._programDateTime = e10;
    }
    get ref() {
      return B(this) ? (this._ref || (this._ref = { base: this.base, start: this.start, duration: this.duration, sn: this.sn, programDateTime: this.programDateTime }), this._ref) : null;
    }
    addStart(e10) {
      this.setStart(this.start + e10);
    }
    setStart(e10) {
      this.start = e10, this._ref && (this._ref.start = e10);
    }
    setDuration(e10) {
      this.duration = e10, this._ref && (this._ref.duration = e10);
    }
    setKeyFormat(e10) {
      let t10 = this.levelkeys;
      if (t10) {
        var i10;
        let r10 = t10[e10];
        r10 && !(null != (i10 = this._decryptdata) && i10.keyId) && (this._decryptdata = r10.getDecryptData(this.sn, t10));
      }
    }
    abortRequests() {
      var e10, t10;
      null == (e10 = this.loader) || e10.abort(), null == (t10 = this.keyLoader) || t10.abort();
    }
    setElementaryStreamInfo(e10, t10, i10, r10, s2) {
      let a2 = arguments.length > 5 && void 0 !== arguments[5] && arguments[5], { elementaryStreams: n2 } = this, l2 = n2[e10];
      if (!l2) {
        n2[e10] = { startPTS: t10, endPTS: i10, startDTS: r10, endDTS: s2, partial: a2 };
        return;
      }
      l2.startPTS = Math.min(l2.startPTS, t10), l2.endPTS = Math.max(l2.endPTS, i10), l2.startDTS = Math.min(l2.startDTS, r10), l2.endDTS = Math.max(l2.endDTS, s2);
    }
  }
  class H extends N {
    constructor(e10, t10, i10, r10, s2) {
      super(i10), this.fragOffset = 0, this.duration = 0, this.independent = false, this.relurl = void 0, this.fragment = void 0, this.index = void 0, this.gap = false, this.duration = e10.decimalFloatingPoint("DURATION"), this.gap = e10.bool("GAP"), this.independent = e10.bool("INDEPENDENT"), this.relurl = e10.enumeratedString("URI"), this.fragment = t10, this.index = r10;
      let a2 = e10.enumeratedString("BYTERANGE");
      a2 && this.setByteRange(a2, s2), s2 && (this.fragOffset = s2.fragOffset + s2.duration);
    }
    get start() {
      return this.fragment.start + this.fragOffset;
    }
    get end() {
      return this.start + this.duration;
    }
    get loaded() {
      let { elementaryStreams: e10 } = this;
      return !!(e10.audio || e10.video || e10.audiovideo || this.fragment.type === O.SUBTITLE && this.stats.loading.end > 0);
    }
  }
  function K() {
    return (K = Object.assign ? Object.assign.bind() : function(e10) {
      for (var t10 = 1; t10 < arguments.length; t10++) {
        var i10 = arguments[t10];
        for (var r10 in i10)
          ({}).hasOwnProperty.call(i10, r10) && (e10[r10] = i10[r10]);
      }
      return e10;
    }).apply(null, arguments);
  }
  function W(e10, t10) {
    var i10 = Object.keys(e10);
    if (Object.getOwnPropertySymbols) {
      var r10 = Object.getOwnPropertySymbols(e10);
      t10 && (r10 = r10.filter(function(t11) {
        return Object.getOwnPropertyDescriptor(e10, t11).enumerable;
      })), i10.push.apply(i10, r10);
    }
    return i10;
  }
  function j(e10) {
    for (var t10 = 1; t10 < arguments.length; t10++) {
      var i10 = null != arguments[t10] ? arguments[t10] : {};
      t10 % 2 ? W(Object(i10), true).forEach(function(t11) {
        var r10, s2;
        r10 = t11, s2 = i10[t11], (r10 = function(e11) {
          var t12 = function(e12, t13) {
            if ("object" != typeof e12 || !e12)
              return e12;
            var i11 = e12[Symbol.toPrimitive];
            if (void 0 !== i11) {
              var r11 = i11.call(e12, t13);
              if ("object" != typeof r11)
                return r11;
              throw TypeError("@@toPrimitive must return a primitive value.");
            }
            return ("string" === t13 ? String : Number)(e12);
          }(e11, "string");
          return "symbol" == typeof t12 ? t12 : t12 + "";
        }(r10)) in e10 ? Object.defineProperty(e10, r10, { value: s2, enumerable: true, configurable: true, writable: true }) : e10[r10] = s2;
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e10, Object.getOwnPropertyDescriptors(i10)) : W(Object(i10)).forEach(function(t11) {
        Object.defineProperty(e10, t11, Object.getOwnPropertyDescriptor(i10, t11));
      });
    }
    return e10;
  }
  function Y(e10) {
    switch (e10.details) {
      case f.FRAG_LOAD_TIMEOUT:
      case f.KEY_LOAD_TIMEOUT:
      case f.LEVEL_LOAD_TIMEOUT:
      case f.MANIFEST_LOAD_TIMEOUT:
      case f.AUDIO_TRACK_LOAD_TIMEOUT:
      case f.SUBTITLE_TRACK_LOAD_TIMEOUT:
      case f.ASSET_LIST_LOAD_TIMEOUT:
        return true;
    }
    return false;
  }
  function q(e10) {
    return e10.details.startsWith("key");
  }
  function X(e10) {
    return q(e10) && !!e10.frag && !e10.frag.decryptdata;
  }
  function z(e10, t10) {
    let i10 = Y(t10);
    return e10.default[`${i10 ? "timeout" : "error"}Retry`];
  }
  function Q(e10, t10) {
    return Math.min(("linear" === e10.backoff ? 1 : Math.pow(2, t10)) * e10.retryDelayMs, e10.maxRetryDelayMs);
  }
  function Z(e10) {
    return j(j({}, e10), { errorRetry: null, timeoutRetry: null });
  }
  function J(e10, t10, i10, r10) {
    var s2;
    if (!e10)
      return false;
    let a2 = null == r10 ? void 0 : r10.code, n2 = t10 < e10.maxNumRetry && (ee(s2 = a2) || !!s2 && (s2 < 400 || s2 > 499) || !!i10);
    return e10.shouldRetry ? e10.shouldRetry(e10, t10, i10, r10, n2) : n2;
  }
  function ee(e10) {
    return 0 === e10 && false === navigator.onLine;
  }
  function et(e10, t10) {
    return t10 > 0 && e10.loadError > 0 && 0 !== e10.loadErrorTime && self.performance.now() - e10.loadErrorTime > t10;
  }
  class ei {
    constructor(e10, t10 = 0, i10 = 0) {
      this.halfLife = void 0, this.alpha_ = void 0, this.estimate_ = void 0, this.totalWeight_ = void 0, this.halfLife = e10, this.alpha_ = e10 ? Math.exp(Math.log(0.5) / e10) : 0, this.estimate_ = t10, this.totalWeight_ = i10;
    }
    sample(e10, t10) {
      let i10 = Math.pow(this.alpha_, e10);
      this.estimate_ = t10 * (1 - i10) + i10 * this.estimate_, this.totalWeight_ += e10;
    }
    getTotalWeight() {
      return this.totalWeight_;
    }
    getEstimate() {
      if (this.alpha_) {
        let e10 = 1 - Math.pow(this.alpha_, this.totalWeight_);
        if (e10)
          return this.estimate_ / e10;
      }
      return this.estimate_;
    }
  }
  class er {
    constructor(e10, t10, i10, r10 = 100) {
      this.defaultEstimate_ = void 0, this.minWeight_ = void 0, this.minDelayMs_ = void 0, this.slow_ = void 0, this.fast_ = void 0, this.defaultTTFB_ = void 0, this.ttfb_ = void 0, this.defaultEstimate_ = i10, this.minWeight_ = 1e-3, this.minDelayMs_ = 50, this.slow_ = new ei(e10), this.fast_ = new ei(t10), this.defaultTTFB_ = r10, this.ttfb_ = new ei(e10);
    }
    update(e10, t10) {
      let { slow_: i10, fast_: r10, ttfb_: s2 } = this;
      i10.halfLife !== e10 && (this.slow_ = new ei(e10, i10.getEstimate(), i10.getTotalWeight())), r10.halfLife !== t10 && (this.fast_ = new ei(t10, r10.getEstimate(), r10.getTotalWeight())), s2.halfLife !== e10 && (this.ttfb_ = new ei(e10, s2.getEstimate(), s2.getTotalWeight()));
    }
    sample(e10, t10) {
      if (t10 <= 0)
        return;
      let i10 = Math.max(e10, Math.min(this.minDelayMs_, t10 / 1e5)) / 1e3, r10 = 8 * t10 / i10;
      this.fast_.sample(i10, r10), this.slow_.sample(i10, r10);
    }
    sampleTTFB(e10) {
      let t10 = Math.sqrt(2) * Math.exp(-Math.pow(e10 / 1e3, 2) / 2);
      this.ttfb_.sample(t10, Math.max(e10, 5));
    }
    canEstimate() {
      return this.fast_.getTotalWeight() >= this.minWeight_;
    }
    getEstimate() {
      return this.canEstimate() ? Math.min(this.fast_.getEstimate(), this.slow_.getEstimate()) : this.defaultEstimate_;
    }
    getEstimateTTFB() {
      return this.ttfb_.getTotalWeight() >= this.minWeight_ ? this.ttfb_.getEstimate() : this.defaultTTFB_;
    }
    get defaultEstimate() {
      return this.defaultEstimate_;
    }
    destroy() {
    }
  }
  class es {
    constructor(e10, t10) {
      this.trace = void 0, this.debug = void 0, this.log = void 0, this.warn = void 0, this.info = void 0, this.error = void 0;
      let i10 = `[${e10}]:`;
      this.trace = ea, this.debug = t10.debug.bind(null, i10), this.log = t10.log.bind(null, i10), this.warn = t10.warn.bind(null, i10), this.info = t10.info.bind(null, i10), this.error = t10.error.bind(null, i10);
    }
  }
  let ea = function() {
  }, en = { trace: ea, debug: ea, log: ea, warn: ea, info: ea, error: ea };
  function el() {
    return K({}, en);
  }
  function eo(e10, t10, i10) {
    let r10;
    return t10[e10] ? t10[e10].bind(t10) : (r10 = self.console[e10]) ? r10.bind(self.console, `${i10 ? "[" + i10 + "] " : ""}[${e10}] >`) : ea;
  }
  let eh = el();
  var ed = k ? _ : (k = 1, _ = {}), eu = g(ed);
  function ef() {
    let e10 = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0];
    if (!("u" < typeof self))
      return (e10 || !self.MediaSource) && self.ManagedMediaSource || self.MediaSource || self.WebKitMediaSource;
  }
  function ec(e10) {
    return e10 instanceof ArrayBuffer || "u" > typeof SharedArrayBuffer && e10 instanceof SharedArrayBuffer;
  }
  let eg = "utf-16be", em = "utf-16le", ep = "utf-8";
  function ev(e10, t10) {
    return t10 + 10 <= e10.length && 73 === e10[t10] && 68 === e10[t10 + 1] && 51 === e10[t10 + 2] && e10[t10 + 3] < 255 && e10[t10 + 4] < 255 && e10[t10 + 6] < 128 && e10[t10 + 7] < 128 && e10[t10 + 8] < 128 && e10[t10 + 9] < 128 || false;
  }
  function eE(e10, t10) {
    return (127 & e10[t10]) << 21 | (127 & e10[t10 + 1]) << 14 | (127 & e10[t10 + 2]) << 7 | 127 & e10[t10 + 3];
  }
  function ey(e10, t10) {
    return t10 + 10 <= e10.length && 51 === e10[t10] && 68 === e10[t10 + 1] && 73 === e10[t10 + 2] && e10[t10 + 3] < 255 && e10[t10 + 4] < 255 && e10[t10 + 6] < 128 && e10[t10 + 7] < 128 && e10[t10 + 8] < 128 && e10[t10 + 9] < 128 || false;
  }
  function eT(e10, t10) {
    let i10 = t10, r10 = 0;
    for (; ev(e10, t10); )
      r10 += 10, r10 += eE(e10, t10 + 6), ey(e10, t10 + 10) && (r10 += 10), t10 += r10;
    if (r10 > 0)
      return e10.subarray(i10, i10 + r10);
  }
  function eS(e10) {
    var t10, i10, r10, s2, a2, n2;
    let l2, o2, h2, d2, u2, f2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, c2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1 / 0;
    return t10 = e10, i10 = f2, r10 = c2, s2 = Uint8Array, l2 = ec(a2 = t10) ? a2 : a2.buffer, o2 = 1, "BYTES_PER_ELEMENT" in s2 && (o2 = s2.BYTES_PER_ELEMENT), d2 = ((h2 = (n2 = t10) && ec(n2.buffer) && void 0 !== n2.byteLength && void 0 !== n2.byteOffset ? t10.byteOffset : 0) + t10.byteLength) / o2, new s2(l2, u2 = Math.floor(Math.max(0, Math.min((h2 + i10) / o2, d2))), Math.floor(Math.min(u2 + Math.max(r10, 0), d2)) - u2);
  }
  function eL(e10) {
    let t10 = arguments.length > 1 && void 0 !== arguments[1] && arguments[1], i10 = t10 ? e10.indexOf(0) : e10.length, r10 = function(e11) {
      let t11, i11, r11 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      t11 = ec(e11) ? new DataView(e11) : new DataView(e11.buffer, e11.byteOffset, e11.byteLength);
      let s2 = 0, { encoding: a2 } = r11;
      if (!a2) {
        let e12 = t11.getUint8(0), i12 = t11.getUint8(1);
        239 == e12 && 187 == i12 && 191 == t11.getUint8(2) ? (a2 = ep, s2 = 3) : 254 == e12 && 255 == i12 ? (a2 = eg, s2 = 2) : 255 == e12 && 254 == i12 ? (a2 = em, s2 = 2) : a2 = ep;
      }
      if ("u" > typeof TextDecoder)
        return new TextDecoder(a2).decode(t11);
      let { byteLength: n2 } = t11, l2 = a2 !== eg, o2 = "";
      for (; s2 < n2; ) {
        switch (a2) {
          case ep:
            if ((i11 = t11.getUint8(s2)) < 128)
              s2++;
            else if (i11 >= 194 && i11 <= 223)
              if (s2 + 1 < n2) {
                let e12 = t11.getUint8(s2 + 1);
                e12 >= 128 && e12 <= 191 ? (i11 = (31 & i11) << 6 | 63 & e12, s2 += 2) : s2++;
              } else
                s2++;
            else if (i11 >= 224 && i11 <= 239)
              if (s2 + 2 <= n2 - 1) {
                let e12 = t11.getUint8(s2 + 1), r12 = t11.getUint8(s2 + 2);
                e12 >= 128 && e12 <= 191 && r12 >= 128 && r12 <= 191 ? (i11 = (15 & i11) << 12 | (63 & e12) << 6 | 63 & r12, s2 += 3) : s2++;
              } else
                s2++;
            else if (i11 >= 240 && i11 <= 244)
              if (s2 + 3 <= n2 - 1) {
                let e12 = t11.getUint8(s2 + 1), r12 = t11.getUint8(s2 + 2), a3 = t11.getUint8(s2 + 3);
                e12 >= 128 && e12 <= 191 && r12 >= 128 && r12 <= 191 && a3 >= 128 && a3 <= 191 ? (i11 = (7 & i11) << 18 | (63 & e12) << 12 | (63 & r12) << 6 | 63 & a3, s2 += 4) : s2++;
              } else
                s2++;
            else
              s2++;
            break;
          case eg:
          case "utf-16":
          case em:
            i11 = t11.getUint16(s2, l2), s2 += 2;
        }
        o2 += String.fromCodePoint(i11);
      }
      return o2;
    }(new DataView(e10.buffer, e10.byteOffset, i10), { encoding: ep });
    return t10 ? r10 : r10.replace(/\0/g, "");
  }
  function eA(e10) {
    let t10 = 0, i10 = [];
    for (; ev(e10, t10); ) {
      let r10 = eE(e10, t10 + 6);
      e10[t10 + 5] >> 6 & 1 && (t10 += 10);
      let s2 = (t10 += 10) + r10;
      for (; t10 + 10 < s2; ) {
        let r11 = function(e11) {
          let t11 = String.fromCharCode(e11[0], e11[1], e11[2], e11[3]), i11 = eE(e11, 4);
          return { type: t11, size: i11, data: e11.subarray(10, 10 + i11) };
        }(e10.subarray(t10)), s3 = function(e11) {
          if ("PRIV" === e11.type) {
            if (e11.size < 2)
              return;
            let t11 = eL(e11.data, true), i11 = new Uint8Array(e11.data.subarray(t11.length + 1));
            return { key: e11.type, info: t11, data: i11.buffer };
          }
          if ("W" === e11.type[0]) {
            if ("WXXX" === e11.type) {
              if (e11.size < 2)
                return;
              let t12 = 1, i11 = eL(e11.data.subarray(t12), true);
              t12 += i11.length + 1;
              let r12 = eL(e11.data.subarray(t12));
              return { key: e11.type, info: i11, data: r12 };
            }
            let t11 = eL(e11.data);
            return { key: e11.type, info: "", data: t11 };
          }
          return "APIC" === e11.type ? function(e12) {
            let t11, i11 = { key: e12.type, description: "", data: "", mimeType: null, pictureType: null };
            if (e12.size < 2)
              return;
            if (3 !== e12.data[0])
              return void console.log("Ignore frame with unrecognized character encoding");
            let r12 = e12.data.subarray(1).indexOf(0);
            if (-1 === r12)
              return;
            let s4 = eL(eS(e12.data, 1, r12)), a2 = e12.data[2 + r12], n2 = e12.data.subarray(3 + r12).indexOf(0);
            if (-1 === n2)
              return;
            let l2 = eL(eS(e12.data, 3 + r12, n2));
            if ("-->" === s4)
              t11 = eL(eS(e12.data, 4 + r12 + n2));
            else {
              var o2;
              t11 = ec(o2 = e12.data.subarray(4 + r12 + n2)) ? o2 : 0 == o2.byteOffset && o2.byteLength == o2.buffer.byteLength ? o2.buffer : new Uint8Array(o2).buffer;
            }
            return i11.mimeType = s4, i11.pictureType = a2, i11.description = l2, i11.data = t11, i11;
          }(e11) : function(e12) {
            if (e12.size < 2)
              return;
            if ("TXXX" === e12.type) {
              let t12 = 1, { data: i11 } = e12, r12 = eL(i11.subarray(t12), true);
              t12 += r12.length + 1;
              let s4 = eL(i11.subarray(t12));
              return { key: e12.type, info: r12, data: s4 };
            }
            let t11 = eL(e12.data.subarray(1));
            return { key: e12.type, info: "", data: t11 };
          }(e11);
        }(r11);
        s3 && i10.push(s3), t10 += r11.size + 10;
      }
      ey(e10, t10) && (t10 += 10);
    }
    return i10;
  }
  function eR(e10) {
    return e10 && "PRIV" === e10.key && "com.apple.streaming.transportStreamTimestamp" === e10.info;
  }
  function eb(e10) {
    for (let t10 of eA(e10))
      if (eR(t10))
        return function(e11) {
          if (8 === e11.data.byteLength) {
            let t11 = new Uint8Array(e11.data), i10 = 1 & t11[3], r10 = (t11[4] << 23) + (t11[5] << 15) + (t11[6] << 7) + t11[7];
            return r10 /= 45, i10 && (r10 += 4772185884e-2), Math.round(r10);
          }
        }(t10);
  }
  function eD(e10) {
    let t10 = "";
    for (let i10 = 0; i10 < e10.length; i10++) {
      let r10 = e10[i10].toString(16);
      r10.length < 2 && (r10 = "0" + r10), t10 += r10;
    }
    return t10;
  }
  function e_(e10) {
    return Uint8Array.from(e10.replace(/^0x/, "").replace(/([\da-fA-F]{2}) ?/g, "0x$1 ").replace(/ +$/, "").split(" ")).buffer;
  }
  function ek(e10) {
    return String.fromCharCode.apply(null, e10);
  }
  let eI = 1635148593, ex = 1635148611, eC = 1651798644, eP = 1684631142, eM = 1685218662, eO = 1702061171, ew = 1718909296, eF = 1751411826, e$ = 1835295092, eN = 1835296868, eB = 1835297121, eU = 1835427940, eG = 1835626086, eV = 1836019558, eH = 1836019574, eK = 1836069985, eW = 778924083, ej = 1684103987, eY = 1633889587, eq = 1836475768, eX = 1836476516, ez = 1885434736, eQ = 1935963248, eZ = 1937007212, eJ = 1937007471, e0 = 1937011555, e1 = 1937011556, e2 = 1937011578, e3 = 1937011827, e4 = 1952867444, e5 = 1952868452, e8 = 1953653094, e6 = 1953653099, e9 = 1953658222, e7 = 1953654136, te = 1953196132, tt = 1986881636, ti = 1936549988, tr = { video: 1, audio: 2, id3: 3, text: 4 };
  function ts(e10, t10) {
    let i10 = e10[t10] << 8 | e10[t10 + 1];
    return i10 < 0 ? 65536 + i10 : i10;
  }
  function ta(e10, t10) {
    let i10 = e10[t10] << 24 | e10[t10 + 1] << 16 | e10[t10 + 2] << 8 | e10[t10 + 3];
    return i10 < 0 ? 4294967296 + i10 : i10;
  }
  function tn(e10, t10) {
    let i10 = ta(e10, t10);
    return i10 *= 4294967296, i10 += ta(e10, t10 + 4);
  }
  function tl(e10, t10) {
    let i10 = "";
    for (let r10 = t10; r10 < e10.length; r10++)
      if (i10 += String.fromCharCode(e10[r10]), 0 === e10[r10])
        return i10;
    return null;
  }
  function to(e10, t10) {
    return e10[t10] << 24 | e10[t10 + 1] << 16 | e10[t10 + 2] << 8 | e10[t10 + 3];
  }
  function th(e10, t10, i10) {
    e10[t10] = i10 >> 24, e10[t10 + 1] = i10 >> 16 & 255, e10[t10 + 2] = i10 >> 8 & 255, e10[t10 + 3] = 255 & i10;
  }
  function td(e10, t10) {
    let i10 = [];
    return t10.length && function e11(t11, i11, r10, s2, a2, n2) {
      let l2 = i11[r10];
      if ((null == l2 ? void 0 : l2.length) !== 4)
        return;
      let o2 = l2.charCodeAt(0), h2 = l2.charCodeAt(1), d2 = l2.charCodeAt(2), u2 = l2.charCodeAt(3), f2 = i11.length - 1;
      for (let l3 = s2; l3 < a2; ) {
        let s3 = l3 + 8 <= a2, c2 = l3 + 4 <= a2 ? 16777216 * t11[l3] + (t11[l3 + 1] << 16 | t11[l3 + 2] << 8 | t11[l3 + 3]) : ta(t11, l3), g2 = c2 > 1 ? l3 + c2 : a2;
        if (s3 && t11[l3 + 4] === o2 && t11[l3 + 5] === h2 && t11[l3 + 6] === d2 && t11[l3 + 7] === u2) {
          let s4 = Math.min(g2, a2);
          r10 === f2 ? n2.push(t11.subarray(l3 + 8, s4)) : e11(t11, i11, r10 + 1, l3 + 8, s4, n2);
        }
        l3 = g2;
      }
    }(e10, t10, 0, 0, e10.byteLength, i10), i10;
  }
  function tu(e10) {
    let t10 = [], i10 = td(e10, ["moov", "trak"]);
    for (let e11 = 0; e11 < i10.length; e11++) {
      let r10 = i10[e11], s2 = td(r10, ["tkhd"])[0];
      if (s2) {
        let e12 = s2[0], i11 = ta(s2, 0 === e12 ? 12 : 20), a2 = td(r10, ["mdia", "mdhd"])[0];
        if (a2) {
          e12 = a2[0];
          let s3 = ta(a2, 0 === e12 ? 12 : 20), n2 = td(r10, ["mdia", "hdlr"])[0];
          if (n2) {
            let e13 = ek(n2.subarray(8, 12)), a3 = { soun: w, vide: F }[e13], l2 = function(e14) {
              let t11, i12 = e14.subarray(8), r11 = i12.subarray(86), s4 = ek(i12.subarray(4, 8)), a4 = s4, n3 = "enca" === s4 || "encv" === s4;
              if (n3) {
                let e15 = td(i12, [s4])[0].subarray("enca" === s4 ? 28 : 78);
                td(e15, ["sinf"]).forEach((e16) => {
                  let t12 = td(e16, ["schm"])[0];
                  if (t12) {
                    let i13 = ek(t12.subarray(4, 8));
                    if ("cbcs" === i13 || "cenc" === i13) {
                      let t13 = td(e16, ["frma"])[0];
                      t13 && (a4 = ek(t13));
                    }
                  }
                });
              }
              let l3 = a4;
              switch (a4) {
                case "avc1":
                case "avc2":
                case "avc3":
                case "avc4": {
                  let e15 = td(r11, ["avcC"])[0];
                  e15 && e15.length > 3 && (a4 += "." + tg(e15[1]) + tg(e15[2]) + tg(e15[3]), t11 = tf("avc1" === l3 ? "dva1" : "dvav", r11));
                  break;
                }
                case "mp4a": {
                  let e15 = td(i12, [s4])[0], t12 = td(e15.subarray(28), ["esds"])[0];
                  if (t12 && t12.length > 7) {
                    let e16 = 4;
                    if (3 !== t12[e16++])
                      break;
                    e16 = tc(t12, e16) + 2;
                    let i13 = t12[e16++];
                    if (128 & i13 && (e16 += 2), 64 & i13 && (e16 += t12[e16++]), 4 !== t12[e16++])
                      break;
                    e16 = tc(t12, e16);
                    let r12 = t12[e16++];
                    if (64 === r12)
                      a4 += "." + tg(r12);
                    else
                      break;
                    if (e16 += 12, 5 !== t12[e16++])
                      break;
                    e16 = tc(t12, e16);
                    let s5 = t12[e16++], n4 = (248 & s5) >> 3;
                    31 === n4 && (n4 += 1 + ((7 & s5) << 3) + ((224 & t12[e16]) >> 5)), a4 += "." + n4;
                  }
                  break;
                }
                case "hvc1":
                case "hev1": {
                  let e15 = td(r11, ["hvcC"])[0];
                  if (e15 && e15.length > 12) {
                    let t12 = e15[1], i13 = ["", "A", "B", "C"][t12 >> 6], r12 = ta(e15, 2), s5 = e15[12], n4 = e15.subarray(6, 12);
                    a4 += "." + i13 + (31 & t12), a4 += "." + function(e16) {
                      let t13 = 0;
                      for (let i14 = 0; i14 < 32; i14++)
                        t13 |= (e16 >> i14 & 1) << 31 - i14;
                      return t13 >>> 0;
                    }(r12).toString(16).toUpperCase(), a4 += "." + ((32 & t12) >> 5 ? "H" : "L") + s5;
                    let l4 = "";
                    for (let e16 = n4.length; e16--; ) {
                      let t13 = n4[e16];
                      (t13 || l4) && (l4 = "." + t13.toString(16).toUpperCase() + l4);
                    }
                    a4 += l4;
                  }
                  t11 = tf("hev1" == l3 ? "dvhe" : "dvh1", r11);
                  break;
                }
                case "dvh1":
                case "dvhe":
                case "dvav":
                case "dva1":
                case "dav1":
                  a4 = tf(a4, r11) || a4;
                  break;
                case "vp09": {
                  let e15 = td(r11, ["vpcC"])[0];
                  if (e15 && e15.length > 6) {
                    let t12 = e15[4], i13 = e15[5], r12 = e15[6] >> 4 & 15;
                    a4 += "." + tm(t12) + "." + tm(i13) + "." + tm(r12);
                  }
                  break;
                }
                case "av01": {
                  let e15 = td(r11, ["av1C"])[0];
                  if (e15 && e15.length > 2) {
                    let i13 = e15[1] >>> 5, s5 = 31 & e15[1], n4 = e15[2] >>> 7 ? "H" : "M", l4 = (64 & e15[2]) >> 6, o2 = (32 & e15[2]) >> 5, h2 = (16 & e15[2]) >> 4, d2 = (8 & e15[2]) >> 3, u2 = (4 & e15[2]) >> 2, f2 = 3 & e15[2];
                    a4 += "." + i13 + "." + tm(s5) + n4 + "." + tm(2 === i13 && l4 ? o2 ? 12 : 10 : l4 ? 10 : 8) + "." + h2 + "." + d2 + u2 + f2 + "." + tm(1) + "." + tm(1) + "." + tm(1) + ".0", t11 = tf("dav1", r11);
                  }
                }
              }
              return { codec: a4, encrypted: n3, supplemental: t11 };
            }(td(r10, ["mdia", "minf", "stbl", "stsd"])[0]);
            a3 ? (t10[i11] = { timescale: s3, type: a3, stsd: l2 }, t10[a3] = j({ timescale: s3, id: i11 }, l2)) : t10[i11] = { timescale: s3, type: e13, stsd: l2 };
          }
        }
      }
    }
    return td(e10, ["moov", "mvex", "trex"]).forEach((e11) => {
      let i11 = t10[ta(e11, 4)];
      i11 && (i11.default = { duration: ta(e11, 12), sampleSize: ta(e11, 16), flags: ta(e11, 20) });
    }), t10;
  }
  function tf(e10, t10) {
    let i10 = td(t10, ["dvvC"]), r10 = i10.length ? i10[0] : td(t10, ["dvcC"])[0];
    if (r10) {
      let t11 = r10[2] >> 1 & 127, i11 = r10[2] << 5 & 32 | r10[3] >> 3 & 31;
      return e10 + "." + tm(t11) + "." + tm(i11);
    }
  }
  function tc(e10, t10) {
    let i10 = t10 + 5;
    for (; 128 & e10[t10++] && t10 < i10; )
      ;
    return t10;
  }
  function tg(e10) {
    return ("0" + e10.toString(16).toUpperCase()).slice(-2);
  }
  function tm(e10) {
    return (e10 < 10 ? "0" : "") + e10;
  }
  function tp(e10, t10) {
    td(e10, ["moov", "trak"]).forEach((e11) => {
      let i10 = td(e11, ["mdia", "minf", "stbl", "stsd"])[0];
      if (!i10)
        return;
      let r10 = i10.subarray(8), s2 = td(r10, ["enca"]), a2 = s2.length > 0;
      a2 || (s2 = td(r10, ["encv"])), s2.forEach((e12) => {
        td(a2 ? e12.subarray(28) : e12.subarray(78), ["sinf"]).forEach((e13) => {
          let i11 = function(e14) {
            let t11 = td(e14, ["schm"])[0];
            if (t11) {
              let i12 = ek(t11.subarray(4, 8));
              if ("cbcs" === i12 || "cenc" === i12) {
                let t12 = td(e14, ["schi", "tenc"])[0];
                if (t12)
                  return t12;
              }
            }
          }(e13);
          i11 && t10(i11, a2);
        });
      });
    });
  }
  function tv(e10, t10, i10, r10, s2) {
    let a2 = {}, n2 = false, l2 = function(e11) {
      let t11 = e11.byteLength, i11 = [];
      for (let r11 = 0; r11 < t11; ) {
        let s3 = r11 + 8 <= t11, a3 = r11 + 4 <= t11 ? 16777216 * e11[r11] + (e11[r11 + 1] << 16 | e11[r11 + 2] << 8 | e11[r11 + 3]) : ta(e11, r11), n3 = a3 > 1 ? r11 + a3 : t11;
        if (s3 && 109 === e11[r11 + 4] && 111 === e11[r11 + 5] && 111 === e11[r11 + 6] && 102 === e11[r11 + 7]) {
          let s4 = Math.min(n3, t11);
          for (let t12 = r11 + 8; t12 < s4; ) {
            let a4 = t12 + 8 <= s4, n4 = t12 + 4 <= s4 ? 16777216 * e11[t12] + (e11[t12 + 1] << 16 | e11[t12 + 2] << 8 | e11[t12 + 3]) : ta(e11, t12), l3 = n4 > 1 ? t12 + n4 : s4;
            if (a4 && 116 === e11[t12 + 4] && 114 === e11[t12 + 5] && 97 === e11[t12 + 6] && 102 === e11[t12 + 7]) {
              let a5, n5, o2 = Math.min(l3, s4), h3 = [];
              for (let i12 = t12 + 8; i12 < o2; ) {
                let t13 = i12 + 8 <= o2, r12 = i12 + 4 <= o2 ? 16777216 * e11[i12] + (e11[i12 + 1] << 16 | e11[i12 + 2] << 8 | e11[i12 + 3]) : ta(e11, i12), s5 = r12 > 1 ? i12 + r12 : o2;
                if (t13 && 116 === e11[i12 + 4]) {
                  let t14 = Math.min(s5, o2);
                  102 === e11[i12 + 5] && 104 === e11[i12 + 6] && 100 === e11[i12 + 7] ? n5 || (n5 = e11.subarray(i12 + 8, t14)) : 102 === e11[i12 + 5] && 100 === e11[i12 + 6] && 116 === e11[i12 + 7] ? a5 || (a5 = e11.subarray(i12 + 8, t14)) : 114 === e11[i12 + 5] && 117 === e11[i12 + 6] && 110 === e11[i12 + 7] && h3.push(e11.subarray(i12 + 8, t14));
                }
                i12 = s5;
              }
              i11.push({ moofOffset: e11.byteOffset + r11, tfdt: a5, tfhd: n5, truns: h3 });
            }
            t12 = l3;
          }
        }
        r11 = n3;
      }
      return i11;
    }(e10), h2 = e10.byteLength;
    for (let f2 = 0; f2 < l2.length; f2++) {
      let c2, g2, { moofOffset: m2, tfdt: p2, tfhd: v2, truns: E2 } = l2[f2], y2 = ta(v2, 4), T2 = t10[y2];
      if (!T2)
        continue;
      let S2 = a2[y2] || (a2[y2] = { start: 0 / 0, duration: 0, sampleCount: 0, trun: [], timescale: T2.timescale, type: T2.type });
      if (p2) {
        let e11 = p2[0];
        c2 = ta(p2, 4), 1 === e11 && (4294967295 === c2 ? i10.warn("[mp4-demuxer]: Ignoring assumed invalid signed 64-bit track fragment decode time") : (c2 *= 4294967296, c2 += ta(p2, 8))), o(c2) && (!o(S2.start) || c2 < S2.start) && (S2.start = c2), s2 && o(c2) && (s2.timeOffset = c2 / s2.timescale);
      }
      let L2 = (null == s2 ? void 0 : s2.trackId) === y2 && T2.type === F, A2 = T2.default, R2 = 16777215 & ta(v2, 0), b2 = (null == A2 ? void 0 : A2.duration) || 0, D2 = (null == A2 ? void 0 : A2.sampleSize) || 0, _2 = 8;
      1 & R2 && (_2 += 8), 2 & R2 && (_2 += 4), 8 & R2 && (b2 = ta(v2, _2), g2 = v2.byteOffset - e10.byteOffset + _2, _2 += 4), 16 & R2 && (D2 = ta(v2, _2));
      let k2 = 0, I2 = (1 & R2) != 0, x2 = !I2 && (131072 & R2) != 0;
      I2 ? k2 = 4294967296 * ta(v2, 8) + ta(v2, 12) : x2 && (k2 = m2);
      let C2 = c2 || 0, P2 = 0, M2 = b2;
      for (let t11 = 0; t11 < E2.length; t11++) {
        let i11, a3, n3, l3 = E2[t11], f3 = ta(l3, 4), c3 = S2.sampleCount;
        S2.sampleCount += f3;
        let m3 = 1 & l3[3], p3 = 0, v3 = 4 & l3[3], y3 = 1 & l3[2], T3 = 2 & l3[2], A3 = 4 & l3[2], R3 = 8 & l3[2], _3 = 8;
        m3 && (p3 = to(l3, _3), _3 += 4), v3 && (1 & l3[_3 + 1] || void 0 !== S2.keyFrameIndex || (S2.keyFrameIndex = c3), _3 += 4);
        let I3 = k2 + p3;
        if (!r10 && 0 === l3[1] && 6 === l3[2] && 1 === l3[3]) {
          var d2, u2;
          let t12 = C2, i12 = I3, r11 = _3, a4 = -1, n4 = 0, c4 = 0, g3 = null != (d2 = null == s2 ? void 0 : s2.timeOffset) ? d2 : 0, m4 = b2 / (null != (u2 = null == s2 ? void 0 : s2.timescale) ? u2 : 1), p4 = (null == s2 ? void 0 : s2.isHEVCFlavor) === true, v4 = p4 ? 2 : 1;
          for (let t13 = 0; t13 < f3; t13++) {
            let i13 = 0 === l3[_3] ? l3[_3 + 1] << 16 | l3[_3 + 2] << 8 | l3[_3 + 3] : ta(l3, _3), r12 = -1 === a4 && void 0 === S2.keyFrameIndex && (1 & l3[_3 + 5]) == 0;
            _3 += 8;
            let o2 = I3 + i13;
            if (L2) {
              if (i13 > 0) {
                let t14 = I3;
                do {
                  let i14 = 0 === e10[t14] ? e10[t14 + 1] << 16 | e10[t14 + 2] << 8 | e10[t14 + 3] : ta(e10, t14), r13 = e10[t14 += 4], a5 = p4 ? r13 >> 1 & 63 : 31 & r13;
                  (p4 ? 39 === a5 || 40 === a5 : 6 === a5) && tS(e10.subarray(t14, t14 + i14), v4, g3, s2.samples), t14 += i14;
                } while (t14 < o2);
              }
              g3 += m4;
            }
            I3 = o2, r12 && (a4 = t13, n4 = I3);
          }
          if (I3 <= h2)
            c4 = f3;
          else {
            let e11 = i12, t13 = r11;
            for (let i13 = 0; i13 < f3 && !((e11 += 0 === l3[t13] ? l3[t13 + 1] << 16 | l3[t13 + 2] << 8 | l3[t13 + 3] : ta(l3, t13)) > h2); i13++)
              c4 = i13 + 1, t13 += 8;
          }
          if (L2 && (s2.timeOffset = g3), -1 !== a4 && n4 <= h2 && void 0 === S2.keyFrameIndex && (S2.keyFrameIndex = a4, S2.keyFrameStart = t12 + a4 * b2), c4) {
            (!o(S2.ptsMin) || t12 < S2.ptsMin) && (S2.ptsMin = t12);
            let e11 = t12 + c4 * b2;
            (!o(S2.ptsMax) || e11 > S2.ptsMax) && (S2.ptsMax = e11);
          }
          let E3 = b2 * f3;
          C2 = t12 + E3, P2 += E3;
          continue;
        }
        r10 && (a3 = { sampleOffset: I3, samples: i11 = [], defaultSampleDurationOffset: g2 }, I3 <= h2 && S2.trun.push(a3));
        for (let t12 = 0; t12 < f3; t12++) {
          let d3, u3, f4;
          y3 ? (r10 && (d3 = l3.byteOffset - e10.byteOffset + _3), M2 = ta(l3, _3), _3 += 4) : M2 = b2, T3 ? (n3 = ta(l3, _3), _3 += 4) : n3 = D2, A3 && (f4 = 1 & l3[_3 + 1] ? 1 : 0, r10 && (u3 = { isNonSync: f4, dependsOn: (3 & l3[_3]) == 1 ? 1 : 2 }), _3 += 4);
          let c4 = 0;
          if (R3 && (c4 = 0 === l3[0] ? ta(l3, _3) : to(l3, _3), _3 += 4), L2) {
            let t13 = I3, i12 = 0;
            for (; i12 < n3; ) {
              let r11 = ta(e10, t13);
              t13 += 4, tT(s2.isHEVCFlavor, e10[t13]) && tS(e10.subarray(t13, t13 + r11), s2.isHEVCFlavor ? 2 : 1, s2.timeOffset + c4 / s2.timescale, s2.samples), t13 += r11, i12 += r11 + 4;
            }
            s2.timeOffset += M2 / s2.timescale;
          }
          if ((I3 += n3) <= h2) {
            a3 && void 0 !== d3 && (a3.lastSampleDurationOffset = d3), 0 === f4 && void 0 === S2.keyFrameIndex && (S2.keyFrameIndex = t12, S2.keyFrameStart = C2);
            let e11 = C2 + c4;
            (!o(S2.ptsMin) || e11 < S2.ptsMin) && (S2.ptsMin = e11), (!o(S2.ptsMax) || e11 + M2 > S2.ptsMax) && (S2.ptsMax = e11 + M2), i11 && (i11[t12] = { cts: c4, duration: M2, flags: u3, size: n3 });
          }
          C2 += M2, P2 += M2;
        }
        !P2 && b2 && (P2 += b2 * f3);
      }
      S2.duration += P2, S2.duration && (n2 = true);
    }
    if (!n2) {
      let t11 = 1 / 0, i11 = 0, r11 = td(e10, ["sidx"]);
      for (let e11 = 0; e11 < r11.length; e11++) {
        let s3 = function(e12) {
          let t12 = [], i12 = e12[0], r12 = 8, s4 = ta(e12, 8);
          r12 += 4;
          let a3 = 0, n3 = 0;
          0 === i12 ? (a3 = ta(e12, r12), n3 = ta(e12, r12 + 4), r12 += 8) : (a3 = tn(e12, r12), n3 = tn(e12, r12 + 8), r12 += 16), r12 += 2;
          let l3 = e12.length + n3, o2 = ts(e12, r12);
          r12 += 2;
          for (let i13 = 0; i13 < o2; i13++) {
            let i14 = r12, a4 = ta(e12, i14);
            i14 += 4;
            let n4 = 2147483647 & a4;
            if (1 == (2147483648 & a4) >>> 31)
              return eh.warn("SIDX has hierarchical references (not supported)"), null;
            let o3 = ta(e12, i14);
            i14 += 4, t12.push({ referenceSize: n4, subsegmentDuration: o3, info: { duration: o3 / s4, start: l3, end: l3 + n4 - 1 } }), l3 += n4, i14 += 4, r12 = i14;
          }
          return { earliestPresentationTime: a3, timescale: s4, version: i12, referencesCount: o2, references: t12 };
        }(r11[e11]);
        if (null != s3 && s3.references) {
          t11 = Math.min(t11, s3.earliestPresentationTime / s3.timescale);
          let e12 = s3.references.reduce((e13, t12) => e13 + t12.info.duration || 0, 0);
          i11 = Math.max(i11, e12 + s3.earliestPresentationTime / s3.timescale);
        }
      }
      i11 && o(i11) && Object.keys(a2).forEach((e11) => {
        a2[e11].duration || (a2[e11].duration = i11 * a2[e11].timescale - a2[e11].start);
      });
    }
    return a2;
  }
  function tE(e10, t10) {
    let i10 = new Uint8Array(e10.length + t10.length);
    return i10.set(e10), i10.set(t10, e10.length), i10;
  }
  function ty(e10) {
    if (!e10)
      return false;
    let t10 = e10.substring(0, 4);
    return "hvc1" === t10 || "hev1" === t10 || "dvh1" === t10 || "dvhe" === t10;
  }
  function tT(e10, t10) {
    if (!e10)
      return 6 == (31 & t10);
    {
      let e11 = t10 >> 1 & 63;
      return 39 === e11 || 40 === e11;
    }
  }
  function tS(e10, t10, i10, s2) {
    let a2, n2 = tL(e10);
    a2 = 0 + t10;
    let l2 = 0, o2 = 0, h2 = 0;
    for (; a2 < n2.length; ) {
      l2 = 0;
      do {
        if (a2 >= n2.length)
          break;
        l2 += h2 = n2[a2++];
      } while (255 === h2);
      o2 = 0;
      do {
        if (a2 >= n2.length)
          break;
        o2 += h2 = n2[a2++];
      } while (255 === h2);
      let e11 = n2.length - a2, t11 = a2;
      if (o2 < e11)
        a2 += o2;
      else if (o2 > e11) {
        eh.error(`Malformed SEI payload. ${o2} is too small, only ${e11} bytes left to parse.`);
        break;
      }
      if (4 === l2) {
        if (181 === n2[t11++]) {
          let e12 = ts(n2, t11);
          if (t11 += 2, 49 === e12) {
            let e13 = ta(n2, t11);
            if (t11 += 4, 1195456820 === e13) {
              let e14 = n2[t11++];
              if (3 === e14) {
                let r10 = n2[t11++], a3 = 31 & r10, o3 = 64 & r10, h3 = o3 ? 2 + 3 * a3 : 0, d2 = new Uint8Array(h3);
                if (o3) {
                  d2[0] = r10;
                  for (let e15 = 1; e15 < h3; e15++)
                    d2[e15] = n2[t11++];
                }
                s2.push({ type: e14, payloadType: l2, pts: i10, bytes: d2 });
              }
            }
          }
        }
      } else if (5 === l2 && o2 > 16) {
        let e12 = [];
        for (let i11 = 0; i11 < 16; i11++) {
          let r10 = n2[t11++].toString(16);
          e12.push(1 == r10.length ? "0" + r10 : r10), (3 === i11 || 5 === i11 || 7 === i11 || 9 === i11) && e12.push("-");
        }
        let a3 = o2 - 16, h3 = new Uint8Array(a3);
        for (let e13 = 0; e13 < a3; e13++)
          h3[e13] = n2[t11++];
        s2.push({ payloadType: l2, pts: i10, uuid: e12.join(""), userData: "u" < typeof TextDecoder ? eL(h3) : (r || (r = new TextDecoder("utf-8"))).decode(h3).replace(/\0/g, ""), userDataBytes: h3 });
      }
    }
  }
  function tL(e10) {
    let t10, i10 = e10.byteLength, r10 = e10.indexOf(3, 3);
    for (; -1 !== r10; )
      0 === e10[r10 - 1] && 0 === e10[r10 - 2] && (t10 || (t10 = [])).push(r10), r10 = e10.indexOf(3, r10 + 1);
    if (!t10)
      return e10;
    let s2 = i10 - t10.length, a2 = new Uint8Array(s2), n2 = 0, l2 = 0;
    for (let i11 = 0; i11 < s2; l2++, i11++)
      l2 === t10[n2] && (l2++, n2++), a2[i11] = e10[l2];
    return a2;
  }
  let tA = tR("userAgent");
  function tR(e10) {
    try {
      return navigator[e10] || "";
    } catch (e11) {
    }
    return "";
  }
  function tb() {
    if (void 0 === s) {
      let e10 = tA.match(/Chrome\/(\d+)/i);
      s = e10 ? parseInt(e10[1]) : 0;
    }
    return s;
  }
  tR("vendor");
  let tD = { audio: { a3ds: 1, "ac-3": 0.95, "ac-4": 1, alac: 0.9, alaw: 1, dra1: 1, "dts+": 1, "dts-": 1, dtsc: 1, dtse: 1, dtsh: 1, "ec-3": 0.9, enca: 1, fLaC: 0.9, flac: 0.9, FLAC: 0.9, g719: 1, g726: 1, m4ae: 1, mha1: 1, mha2: 1, mhm1: 1, mhm2: 1, mlpa: 1, mp4a: 1, "raw ": 1, Opus: 1, opus: 1, samr: 1, sawb: 1, sawp: 1, sevc: 1, sqcp: 1, ssmv: 1, twos: 1, ulaw: 1 }, video: { avc1: 1, avc2: 1, avc3: 1, avc4: 1, avcp: 1, av01: 0.8, dav1: 0.8, drac: 1, dva1: 1, dvav: 1, dvh1: 0.7, dvhe: 0.7, encv: 1, hev1: 0.75, hvc1: 0.75, mjp2: 1, mp4v: 1, mvc1: 1, mvc2: 1, mvc3: 1, mvc4: 1, resv: 1, rv60: 1, s263: 1, svc1: 1, svc2: 1, "vc-1": 1, vp08: 1, vp09: 0.9 }, text: { stpp: 1, wvtt: 1 }, image: { mjpg: 1 } };
  function t_(e10, t10) {
    let i10 = tD[t10];
    return !!i10 && !!i10[e10.slice(0, 4)];
  }
  function tk(e10, t10) {
    let i10 = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2];
    return !e10.split(",").some((e11) => !tI(e11, t10, i10));
  }
  function tI(e10, t10) {
    var i10;
    let r10 = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2], s2 = ef(r10);
    return null != (i10 = null == s2 ? void 0 : s2.isTypeSupported(tx(e10, t10))) && i10;
  }
  function tx(e10, t10) {
    return `${t10}/mp4;codecs=${e10}`;
  }
  function tC(e10) {
    if (e10) {
      let t10 = e10.substring(0, 4);
      return tD.video[t10];
    }
    return 2;
  }
  function tP(e10) {
    let t10 = /\(Windows.+Firefox\//i.test(tA);
    return e10.split(",").reduce((e11, i10) => {
      let r10 = t10 && ty(i10) ? 9 : tD.video[i10];
      return r10 ? (2 * r10 + e11) / (e11 ? 3 : 2) : (tD.audio[i10] + e11) / (e11 ? 2 : 1);
    }, 0);
  }
  let tM = {}, tO = /flac|opus|mp4a\.40\.34/i;
  function tw(e10) {
    let t10 = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
    return e10.replace(tO, (e11) => function(e12) {
      let t11 = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
      if (tM[e12])
        return tM[e12];
      let i10 = { flac: ["flac", "fLaC", "FLAC"], opus: ["opus", "Opus"], "mp4a.40.34": ["mp3"] }[e12];
      for (let s2 = 0; s2 < i10.length; s2++) {
        var r10;
        if (tI(i10[s2], "audio", t11))
          return tM[e12] = i10[s2], i10[s2];
        if ("mp3" === i10[s2] && null != (r10 = ef(t11)) && r10.isTypeSupported("audio/mpeg"))
          return "";
      }
      return e12;
    }(e11.toLowerCase(), t10));
  }
  function tF(e10, t10) {
    if (e10 && (e10.length > 4 || -1 !== ["ac-3", "ec-3", "alac", "fLaC", "Opus"].indexOf(e10)) && (t$(e10, "audio") || t$(e10, "video")))
      return e10;
    if (t10) {
      let i10 = t10.split(",");
      if (i10.length > 1) {
        if (e10) {
          for (let t11 = i10.length; t11--; )
            if (i10[t11].substring(0, 4) === e10.substring(0, 4))
              return i10[t11];
        }
        return i10[0];
      }
    }
    return t10 || e10;
  }
  function t$(e10, t10) {
    return t_(e10, t10) && tI(e10, t10);
  }
  function tN(e10) {
    let t10 = ef(e10) || { isTypeSupported: () => false };
    return { mpeg: t10.isTypeSupported("audio/mpeg"), mp3: t10.isTypeSupported('audio/mp4; codecs="mp3"'), ac3: false };
  }
  function tB(e10, t10, i10) {
    let r10 = encodeURIComponent(t10), s2 = `${r10}=${encodeURIComponent(i10)}`, a2 = false, n2 = [];
    e10.search.substring(1).split("&").forEach((e11) => {
      e11 === r10 || e11.startsWith(r10 + "=") ? a2 || (n2.push(s2), a2 = true) : e11 && n2.push(e11);
    }), a2 || n2.push(s2), e10.search = n2.join("&");
  }
  let tU = ["NONE", "TYPE-0", "TYPE-1", null], tG = ["SDR", "PQ", "HLG"];
  function tV(e10) {
    let { canSkipUntil: t10, canSkipDateRanges: i10, age: r10 } = e10;
    return t10 && r10 < t10 / 2 ? i10 ? "v2" : "YES" : "";
  }
  class tH {
    constructor(e10, t10, i10) {
      this.msn = void 0, this.part = void 0, this.skip = void 0, this.msn = e10, this.part = t10, this.skip = i10;
    }
    addDirectives(e10) {
      let t10 = new self.URL(e10);
      return void 0 !== this.msn && tB(t10, "_HLS_msn", this.msn.toString()), void 0 !== this.part && tB(t10, "_HLS_part", this.part.toString()), this.skip && tB(t10, "_HLS_skip", this.skip), t10.href;
    }
  }
  class tK {
    constructor(e10) {
      if (this._attrs = void 0, this.audioCodec = void 0, this.bitrate = void 0, this.codecSet = void 0, this.url = void 0, this.frameRate = void 0, this.height = void 0, this.id = void 0, this.name = void 0, this.supplemental = void 0, this.videoCodec = void 0, this.width = void 0, this.imageCodec = void 0, this.iframes = void 0, this.details = void 0, this.fragmentError = 0, this.loadError = 0, this.loadErrorTime = 0, this.loaded = void 0, this.realBitrate = 0, this.supportedPromise = void 0, this.supportedResult = void 0, this._avgBitrate = 0, this._audioGroups = void 0, this._subtitleGroups = void 0, this._urlId = 0, this.url = [e10.url], this._attrs = [e10.attrs], this.bitrate = e10.bitrate, e10.details && (this.details = e10.details), this.id = e10.id || 0, this.name = e10.name, this.width = e10.width || 0, this.height = e10.height || 0, this.frameRate = e10.attrs.optionalFloat("FRAME-RATE", 0), this._avgBitrate = e10.attrs.decimalInteger("AVERAGE-BANDWIDTH"), this.audioCodec = e10.audioCodec, this.videoCodec = e10.videoCodec, "imageCodec" in e10 && (this.imageCodec = e10.imageCodec), this.codecSet = [e10.videoCodec, e10.audioCodec].filter((e11) => !!e11).map((e11) => e11.substring(0, 4)).join(","), "supplemental" in e10) {
        var t10;
        this.supplemental = e10.supplemental;
        let i10 = null == (t10 = e10.supplemental) ? void 0 : t10.videoCodec;
        i10 && i10 !== e10.videoCodec && (this.codecSet += `,${i10.substring(0, 4)}`);
      }
      "iframes" in e10 && e10.iframes ? this.iframes = true : (this.addGroupId("audio", e10.attrs.AUDIO), this.addGroupId("text", e10.attrs.SUBTITLES));
    }
    get maxBitrate() {
      return Math.max(this.realBitrate, this.bitrate);
    }
    get averageBitrate() {
      return this._avgBitrate || this.realBitrate || this.bitrate;
    }
    get attrs() {
      return this._attrs[0];
    }
    get codecs() {
      return this.attrs.CODECS || "";
    }
    get pathwayId() {
      return this.attrs["PATHWAY-ID"] || ".";
    }
    get videoRange() {
      return this.attrs["VIDEO-RANGE"] || "SDR";
    }
    get score() {
      return this.attrs.optionalFloat("SCORE", 0);
    }
    get uri() {
      return this.url[0] || "";
    }
    hasAudioGroup(e10) {
      return tW(this._audioGroups, e10);
    }
    hasSubtitleGroup(e10) {
      return tW(this._subtitleGroups, e10);
    }
    get audioGroups() {
      return this._audioGroups;
    }
    get subtitleGroups() {
      return this._subtitleGroups;
    }
    addGroupId(e10, t10) {
      if (t10) {
        if ("audio" === e10) {
          let e11 = this._audioGroups;
          e11 || (e11 = this._audioGroups = []), -1 === e11.indexOf(t10) && e11.push(t10);
        } else if ("text" === e10) {
          let e11 = this._subtitleGroups;
          e11 || (e11 = this._subtitleGroups = []), -1 === e11.indexOf(t10) && e11.push(t10);
        }
      }
    }
    get urlId() {
      return 0;
    }
    set urlId(e10) {
    }
    get audioGroupIds() {
      return this.audioGroups ? [this.audioGroupId] : void 0;
    }
    get textGroupIds() {
      return this.subtitleGroups ? [this.textGroupId] : void 0;
    }
    get audioGroupId() {
      var e10;
      return null == (e10 = this.audioGroups) ? void 0 : e10[0];
    }
    get textGroupId() {
      var e10;
      return null == (e10 = this.subtitleGroups) ? void 0 : e10[0];
    }
    addFallback() {
    }
  }
  function tW(e10, t10) {
    return !!t10 && !!e10 && -1 !== e10.indexOf(t10);
  }
  let tj = (e10, t10) => {
    let i10;
    return JSON.stringify(e10, (i10 = /* @__PURE__ */ new WeakSet(), (e11, r10) => {
      if (t10 && (r10 = t10(e11, r10)), "object" == typeof r10 && null !== r10) {
        if (i10.has(r10))
          return;
        i10.add(r10);
      }
      return r10;
    }));
  };
  function tY(e10, t10) {
    eh.log(`[abr] start candidates with "${e10}" ignored because ${t10}`);
  }
  function tq(e10) {
    return e10.reduce((e11, t10) => {
      let i10 = e11.groups[t10.groupId];
      i10 || (i10 = e11.groups[t10.groupId] = { tracks: [], channels: { 2: 0 }, hasDefault: false, hasAutoSelect: false }), i10.tracks.push(t10);
      let r10 = t10.channels || "2";
      return i10.channels[r10] = (i10.channels[r10] || 0) + 1, i10.hasDefault = i10.hasDefault || t10.default, i10.hasAutoSelect = i10.hasAutoSelect || t10.autoselect, i10.hasDefault && (e11.hasDefaultAudio = true), i10.hasAutoSelect && (e11.hasAutoSelectAudio = true), e11;
    }, { hasDefaultAudio: false, hasAutoSelectAudio: false, groups: {} });
  }
  function tX(e10, t10) {
    var i10;
    return !!e10 && e10 !== (null == (i10 = t10.loadLevelObj) ? void 0 : i10.uri);
  }
  let tz = function(e10, t10) {
    let i10 = 0, r10 = e10.length - 1, s2 = null, a2 = null;
    for (; i10 <= r10; ) {
      let n2 = t10(a2 = e10[s2 = (i10 + r10) / 2 | 0]);
      if (n2 > 0)
        i10 = s2 + 1;
      else {
        if (!(n2 < 0))
          return a2;
        r10 = s2 - 1;
      }
    }
    return null;
  };
  function tQ(e10, t10) {
    let i10 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, r10 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0, s2 = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 5e-3, a2 = null;
    if (e10) {
      a2 = t10[1 + e10.sn - t10[0].sn] || null;
      let r11 = e10.endDTS - i10;
      r11 > 0 && r11 < 15e-7 && (i10 += 15e-7), a2 && e10.level !== a2.level && a2.end <= e10.end && (a2 = t10[2 + e10.sn - t10[0].sn] || null);
    } else
      0 === i10 && 0 === t10[0].start && (a2 = t10[0]);
    if (a2 && ((!e10 || e10.level === a2.level) && 0 === tZ(i10, r10, a2) || function(e11, t11, i11) {
      if ((null == t11 ? void 0 : t11.start) === 0 && t11.level < e11.level && (t11.endPTS || 0) > 0) {
        let r11 = t11.tagList.reduce((e12, t12) => ("INF" === t12[0] && (e12 += parseFloat(t12[1])), e12), i11);
        return e11.start <= r11;
      }
      return false;
    }(a2, e10, Math.min(s2, r10))))
      return a2;
    let n2 = tz(t10, tZ.bind(null, i10, r10));
    return n2 && (n2 !== e10 || !a2) ? n2 : a2;
  }
  function tZ() {
    let e10 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0, t10 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, i10 = arguments.length > 2 ? arguments[2] : void 0;
    if (i10.start <= e10 && i10.start + i10.duration > e10)
      return 0;
    let r10 = Math.min(t10, i10.duration + (i10.deltaPTS ? i10.deltaPTS : 0));
    return i10.start + i10.duration - r10 <= e10 ? 1 : i10.start - r10 > e10 && i10.start ? -1 : 0;
  }
  function tJ(e10) {
    let t10 = e10.details;
    return !(t10 !== f.BUFFER_ADD_CODEC_ERROR && t10 !== f.MEDIA_SOURCE_REQUIRES_RESET && (t10 !== f.BUFFER_APPEND_ERROR || t0(e10)));
  }
  function t0(e10) {
    return e10.details === f.BUFFER_APPEND_ERROR && ("QuotaExceededError" === e10.error.name || "InvalidStateError" === e10.error.name);
  }
  function t1(e10) {
    let t10 = { action: 0, flags: 0 };
    return e10 && (t10.resolved = true), t10;
  }
  let t2 = /^(\d+)x(\d+)$/, t3 = /(.+?)=(".*?"|.*?)(?:,|$)/g;
  class t4 {
    constructor(e10, t10) {
      "string" == typeof e10 && (e10 = t4.parseAttrList(e10, t10)), K(this, e10);
    }
    get clientAttrs() {
      return Object.keys(this).filter((e10) => "X-" === e10.substring(0, 2));
    }
    decimalInteger(e10) {
      let t10 = parseInt(this[e10], 10);
      return t10 > Number.MAX_SAFE_INTEGER ? 1 / 0 : t10;
    }
    hexadecimalInteger(e10) {
      if (this[e10]) {
        let t10 = (this[e10] || "0x").slice(2), i10 = new Uint8Array((t10 = (1 & t10.length ? "0" : "") + t10).length / 2);
        for (let e11 = 0; e11 < t10.length / 2; e11++)
          i10[e11] = parseInt(t10.slice(2 * e11, 2 * e11 + 2), 16);
        return i10;
      }
      return null;
    }
    hexadecimalIntegerAsNumber(e10) {
      let t10 = parseInt(this[e10], 16);
      return t10 > Number.MAX_SAFE_INTEGER ? 1 / 0 : t10;
    }
    decimalFloatingPoint(e10) {
      return parseFloat(this[e10]);
    }
    optionalFloat(e10, t10) {
      let i10 = this[e10];
      return i10 ? parseFloat(i10) : t10;
    }
    enumeratedString(e10) {
      return this[e10];
    }
    enumeratedStringList(e10, t10) {
      let i10 = this[e10];
      return (i10 ? i10.split(/[ ,]+/) : []).reduce((e11, t11) => (e11[t11.toLowerCase()] = true, e11), t10);
    }
    bool(e10) {
      return "YES" === this[e10];
    }
    decimalResolution(e10) {
      let t10 = t2.exec(this[e10]);
      if (null !== t10)
        return { width: parseInt(t10[1], 10), height: parseInt(t10[2], 10) };
    }
    static parseAttrList(e10, t10) {
      let i10, r10 = {};
      for (t3.lastIndex = 0; null !== (i10 = t3.exec(e10)); ) {
        let s2 = i10[1].trim(), a2 = i10[2], n2 = 0 === a2.indexOf('"') && a2.lastIndexOf('"') === a2.length - 1, l2 = false;
        if (n2)
          a2 = a2.slice(1, -1);
        else
          switch (s2) {
            case "IV":
            case "SCTE35-CMD":
            case "SCTE35-IN":
            case "SCTE35-OUT":
              l2 = true;
          }
        if (t10 && (n2 || l2))
          ;
        else if (!l2 && !n2)
          switch (s2) {
            case "CLOSED-CAPTIONS":
              if ("NONE" === a2)
                break;
            case "ALLOWED-CPC":
            case "CLASS":
            case "ASSOC-LANGUAGE":
            case "AUDIO":
            case "BYTERANGE":
            case "CHANNELS":
            case "CHARACTERISTICS":
            case "CODECS":
            case "DATA-ID":
            case "END-DATE":
            case "GROUP-ID":
            case "ID":
            case "IMPORT":
            case "INSTREAM-ID":
            case "KEYFORMAT":
            case "KEYFORMATVERSIONS":
            case "LANGUAGE":
            case "NAME":
            case "PATHWAY-ID":
            case "QUERYPARAM":
            case "RECENTLY-REMOVED-DATERANGES":
            case "SERVER-URI":
            case "STABLE-RENDITION-ID":
            case "STABLE-VARIANT-ID":
            case "START-DATE":
            case "SUBTITLES":
            case "SUPPLEMENTAL-CODECS":
            case "URI":
            case "VALUE":
            case "VIDEO":
            case "X-ASSET-LIST":
            case "X-ASSET-URI":
              eh.warn(`${e10}: attribute ${s2} is missing quotes`);
          }
        r10[s2] = a2;
      }
      return r10;
    }
  }
  class t5 {
    constructor(e10, t10, i10 = 0) {
      var r10;
      if (this.attr = void 0, this.tagAnchor = void 0, this.tagOrder = void 0, this._startDate = void 0, this._endDate = void 0, this._dateAtEnd = void 0, this._cue = void 0, this._badValueForSameId = void 0, this.tagAnchor = (null == t10 ? void 0 : t10.tagAnchor) || null, this.tagOrder = null != (r10 = null == t10 ? void 0 : t10.tagOrder) ? r10 : i10, t10) {
        let i11 = t10.attr;
        for (let t11 in i11)
          if (Object.prototype.hasOwnProperty.call(e10, t11) && e10[t11] !== i11[t11]) {
            eh.warn(`DATERANGE tag attribute: "${t11}" does not match for tags with ID: "${e10.ID}"`), this._badValueForSameId = t11;
            break;
          }
        e10 = K(new t4({}), i11, e10);
      }
      if (this.attr = e10, t10 ? (this._startDate = t10._startDate, this._cue = t10._cue, this._endDate = t10._endDate, this._dateAtEnd = t10._dateAtEnd) : this._startDate = new Date(e10["START-DATE"]), "END-DATE" in e10) {
        let i11 = (null == t10 ? void 0 : t10.endDate) || new Date(e10["END-DATE"]);
        o(i11.getTime()) && (this._endDate = i11);
      }
    }
    get id() {
      return this.attr.ID;
    }
    get class() {
      return this.attr.CLASS;
    }
    get cue() {
      let e10 = this._cue;
      return void 0 === e10 ? this._cue = this.attr.enumeratedStringList(this.attr.CUE ? "CUE" : "X-CUE", { pre: false, post: false, once: false }) : e10;
    }
    get startTime() {
      let { tagAnchor: e10 } = this;
      return null === e10 || null === e10.programDateTime ? (eh.warn(`Expected tagAnchor Fragment with PDT set for DateRange "${this.id}": ${e10}`), 0 / 0) : e10.start + (this.startDate.getTime() - e10.programDateTime) / 1e3;
    }
    get startDate() {
      return this._startDate;
    }
    get endDate() {
      let e10 = this._endDate || this._dateAtEnd;
      if (e10)
        return e10;
      let t10 = this.duration;
      return null !== t10 ? this._dateAtEnd = new Date(this._startDate.getTime() + 1e3 * t10) : null;
    }
    get duration() {
      if ("DURATION" in this.attr) {
        let e10 = this.attr.decimalFloatingPoint("DURATION");
        if (o(e10))
          return e10;
      } else if (this._endDate)
        return (this._endDate.getTime() - this._startDate.getTime()) / 1e3;
      return null;
    }
    get plannedDuration() {
      return "PLANNED-DURATION" in this.attr ? this.attr.decimalFloatingPoint("PLANNED-DURATION") : null;
    }
    get endOnNext() {
      return this.attr.bool("END-ON-NEXT");
    }
    get isInterstitial() {
      return "com.apple.hls.interstitial" === this.class;
    }
    get isValid() {
      return !!this.id && !this._badValueForSameId && o(this.startDate.getTime()) && (null === this.duration || this.duration >= 0) && (!this.endOnNext || !!this.class) && (!this.attr.CUE || !this.cue.pre && !this.cue.post || this.cue.pre !== this.cue.post) && (!this.isInterstitial || "X-ASSET-URI" in this.attr || "X-ASSET-LIST" in this.attr);
    }
    get invalidReason() {
      return this.id ? this._badValueForSameId ? `Date range ${this._badValueForSameId} mismatch` : o(this.startDate.getTime()) ? this.isInterstitial && !("X-ASSET-URI" in this.attr || "X-ASSET-LIST" in this.attr) ? "Interstitial Date range missing X-ASSET-(LIST|URI)" : this.isValid ? null : "Unknown (check DURATION(|END|NEXT), CLASS, and CUE)" : "Date range invalid start date" : "Missing ID";
    }
  }
  class t8 {
    constructor(e10) {
      this.PTSKnown = false, this.alignedSliding = false, this.averagetargetduration = void 0, this.endCC = 0, this.endSN = 0, this.fragments = void 0, this.fragmentHint = void 0, this.partList = null, this.dateRanges = void 0, this.dateRangeTagCount = 0, this.live = true, this.iframesOnly = false, this.requestScheduled = -1, this.ageHeader = 0, this.advancedDateTime = void 0, this.updated = true, this.advanced = true, this.misses = 0, this.startCC = 0, this.startSN = 0, this.startTimeOffset = null, this.targetduration = 0, this.totalduration = 0, this.type = null, this.url = void 0, this.m3u8 = "", this.version = null, this.canBlockReload = false, this.canSkipUntil = 0, this.canSkipDateRanges = false, this.skippedSegments = 0, this.recentlyRemovedDateranges = void 0, this.partHoldBack = 0, this.holdBack = 0, this.partTarget = 0, this.preloadHint = void 0, this.renditionReports = void 0, this.tuneInGoal = 0, this.deltaUpdateFailed = void 0, this.driftStartTime = 0, this.driftEndTime = 0, this.driftStart = 0, this.driftEnd = 0, this.encryptedFragments = void 0, this.playlistParsingError = null, this.variableList = null, this.hasVariableRefs = false, this.appliedTimelineOffset = void 0, this.fragments = [], this.encryptedFragments = [], this.dateRanges = {}, this.url = e10;
    }
    reloaded(e10) {
      if (!e10) {
        this.advanced = true, this.updated = true;
        return;
      }
      let t10 = this.lastPartSn - e10.lastPartSn, i10 = this.lastPartIndex - e10.lastPartIndex;
      this.updated = this.endSN !== e10.endSN || !!i10 || !!t10 || !this.live, this.advanced = this.endSN > e10.endSN || t10 > 0 || 0 === t10 && i10 > 0, this.updated || this.advanced ? this.misses = 0 : this.misses = e10.misses + 1;
    }
    hasKey(e10) {
      return this.encryptedFragments.some((t10) => {
        let i10 = t10.decryptdata;
        return i10 || (t10.setKeyFormat(e10.keyFormat), i10 = t10.decryptdata), !!i10 && e10.matches(i10);
      });
    }
    get hasProgramDateTime() {
      return !!this.fragments.length && o(this.fragments[this.fragments.length - 1].programDateTime);
    }
    get levelTargetDuration() {
      return this.averagetargetduration || this.targetduration || 10;
    }
    get drift() {
      let e10 = this.driftEndTime - this.driftStartTime;
      return e10 > 0 ? 1e3 * (this.driftEnd - this.driftStart) / e10 : 1;
    }
    get edge() {
      return this.partEnd || this.fragmentEnd;
    }
    get partEnd() {
      var e10;
      return null != (e10 = this.partList) && e10.length ? this.partList[this.partList.length - 1].end : this.fragmentEnd;
    }
    get fragmentEnd() {
      return this.fragments.length ? this.fragments[this.fragments.length - 1].end : 0;
    }
    get fragmentStart() {
      return this.fragments.length ? this.fragments[0].start : 0;
    }
    get age() {
      return this.advancedDateTime ? Math.max(Date.now() - this.advancedDateTime, 0) / 1e3 : 0;
    }
    get lastPartIndex() {
      var e10;
      return null != (e10 = this.partList) && e10.length ? this.partList[this.partList.length - 1].index : -1;
    }
    get maxPartIndex() {
      let e10 = this.partList;
      if (e10) {
        let t10 = this.lastPartIndex;
        if (-1 !== t10) {
          for (let i10 = e10.length; i10--; )
            if (e10[i10].index > t10)
              return e10[i10].index;
          return t10;
        }
      }
      return 0;
    }
    get lastPartSn() {
      var e10;
      return null != (e10 = this.partList) && e10.length ? this.partList[this.partList.length - 1].fragment.sn : this.endSN;
    }
    get expired() {
      if (this.live && void 0 !== this.advancedDateTime && this.misses < 3) {
        let e10 = this.partEnd - this.fragmentStart;
        return this.age > Math.max(e10, this.totalduration) + this.levelTargetDuration;
      }
      return false;
    }
    get partsExpired() {
      return !!this.live && !!this.partTarget && void 0 !== this.advancedDateTime && this.misses < 3 && this.age > 1.5 * (this.partHoldBack || 3 * this.partTarget);
    }
  }
  function t6(e10, t10) {
    return e10.length === t10.length && !e10.some((e11, i10) => e11 !== t10[i10]);
  }
  function t9(e10, t10) {
    return !e10 && !t10 || !!e10 && !!t10 && t6(e10, t10);
  }
  function t7(e10) {
    return "AES-128" === e10 || "AES-256" === e10 || "AES-256-CTR" === e10;
  }
  function ie(e10) {
    switch (e10) {
      case "AES-128":
      case "AES-256":
        return 0;
      case "AES-256-CTR":
        return 1;
      default:
        throw Error(`invalid full segment method ${e10}`);
    }
  }
  let it = {};
  class ii {
    static clearKeyUriToKeyIdMap() {
      it = {};
    }
    static setKeyIdForUri(e10, t10) {
      it[e10] = t10;
    }
    static addKeyIdForUri(e10) {
      let t10 = Object.keys(it).length % Number.MAX_SAFE_INTEGER, i10 = new Uint8Array(16);
      return new DataView(i10.buffer, 12, 4).setUint32(0, t10), it[e10] = i10, i10;
    }
    constructor(e10, t10, i10, r10 = [1], s2 = null, a2) {
      this.uri = void 0, this.method = void 0, this.keyFormat = void 0, this.keyFormatVersions = void 0, this.encrypted = void 0, this.isCommonEncryption = void 0, this.iv = null, this.key = null, this.keyId = null, this.pssh = null, this.scheme = void 0, this.method = e10, this.uri = t10, this.keyFormat = i10, this.keyFormatVersions = r10, this.iv = s2, this.encrypted = !!e10 && "NONE" !== e10, this.isCommonEncryption = this.encrypted && !t7(e10), null != a2 && a2.startsWith("0x") && (this.keyId = new Uint8Array(e_(a2)));
    }
    matches(e10) {
      return e10.uri === this.uri && e10.method === this.method && e10.encrypted === this.encrypted && e10.keyFormat === this.keyFormat && t6(e10.keyFormatVersions, this.keyFormatVersions) && t9(e10.iv, this.iv) && t9(e10.keyId, this.keyId);
    }
    isSupported() {
      if (this.method) {
        if (t7(this.method) || "NONE" === this.method)
          return true;
        if ("identity" === this.keyFormat)
          return "SAMPLE-AES" === this.method;
      }
      return false;
    }
    getDecryptData(e10, t10) {
      if (!this.encrypted || !this.uri)
        return null;
      if (t7(this.method)) {
        let t11 = this.iv;
        return t11 || ("number" != typeof e10 && (eh.warn(`missing IV for initialization segment with method="${this.method}" - compliance issue`), e10 = 0), t11 = function(e11) {
          let t12 = new Uint8Array(16);
          for (let i10 = 12; i10 < 16; i10++)
            t12[i10] = e11 >> 8 * (15 - i10) & 255;
          return t12;
        }(e10)), new ii(this.method, this.uri, "identity", this.keyFormatVersions, t11);
      }
      return this;
    }
  }
  let ir = /#EXT-X-STREAM-INF:([^\r\n]*)(?:[\r\n](?:#[^\r\n]*)?)*([^\r\n]+)|#EXT-X-(I-FRAME-STREAM-INF|SESSION-DATA|SESSION-KEY|DEFINE|CONTENT-STEERING|START):([^\r\n]*)(?:[\r\n]+|$)/g, is = /#EXT-X-MEDIA:(.*)/g, ia = /^#EXT(?:INF|-X-TARGETDURATION):/m, il = RegExp([/#EXTINF:\s*(\d+(?:\.\d*)?|\.\d+)?(?:,(.*)\s+)?/.source, /(?!#) *(\S[^\r\n]*)/.source, /#.*/.source].join("|"), "g"), io = new RegExp([/#EXT-X-(PROGRAM-DATE-TIME|BYTERANGE|DATERANGE|DEFINE|KEY|MAP|PART|PART-INF|PLAYLIST-TYPE|PRELOAD-HINT|RENDITION-REPORT|SERVER-CONTROL|SKIP|START):(.+)/.source, /#EXT-X-(BITRATE|DISCONTINUITY-SEQUENCE|MEDIA-SEQUENCE|TARGETDURATION|VERSION): *(\d+)/.source, /#EXT-X-(DISCONTINUITY|ENDLIST|GAP|INDEPENDENT-SEGMENTS|I-FRAMES-ONLY)/.source, /(#)([^:]*):(.*)/.source, /(#)(.*)(?:.*)\r?\n?/.source].join("|"));
  class ih {
    static findGroup(e10, t10) {
      for (let i10 = 0; i10 < e10.length; i10++) {
        let r10 = e10[i10];
        if (r10.id === t10)
          return r10;
      }
    }
    static resolve(e10, t10) {
      return C.buildAbsoluteURL(t10, e10, { alwaysNormalize: true });
    }
    static isMediaPlaylist(e10) {
      return ia.test(e10);
    }
    static parseMasterPlaylist(e10, t10) {
      let i10, r10 = { contentSteering: null, levels: [], iframeVariants: [], playlistParsingError: null, sessionData: null, sessionKeys: null, startTimeOffset: null, variableList: null, hasVariableRefs: false }, s2 = [];
      if (ir.lastIndex = 0, !e10.startsWith("#EXTM3U"))
        return r10.playlistParsingError = Error("no EXTM3U delimiter"), r10;
      for (; null != (i10 = ir.exec(e10)); )
        if (i10[1]) {
          let e11 = id(new t4(i10[1], r10), i10[2], t10, r10, s2);
          e11 && r10.levels.push(e11);
        } else if (i10[3]) {
          let e11 = i10[3], a3 = i10[4];
          switch (e11) {
            case "I-FRAME-STREAM-INF":
              {
                let e12 = new t4(a3, r10), i11 = id(e12, e12.URI, t10, r10, s2, true);
                i11 && r10.iframeVariants.push(i11);
              }
              break;
            case "SESSION-DATA": {
              let e12 = new t4(a3, r10), t11 = e12["DATA-ID"];
              t11 && (null === r10.sessionData && (r10.sessionData = {}), r10.sessionData[t11] = e12);
              break;
            }
            case "SESSION-KEY": {
              let e12 = ic(a3, t10, r10);
              e12.encrypted && e12.isSupported() ? (null === r10.sessionKeys && (r10.sessionKeys = []), r10.sessionKeys.push(e12)) : eh.warn(`[Keys] Ignoring invalid EXT-X-SESSION-KEY tag: "${a3}"`);
              break;
            }
            case "DEFINE":
              break;
            case "CONTENT-STEERING": {
              let e12 = new t4(a3, r10);
              r10.contentSteering = { uri: ih.resolve(e12["SERVER-URI"], t10), pathwayId: e12["PATHWAY-ID"] || "." };
              break;
            }
            case "START":
              r10.startTimeOffset = ig(a3);
          }
        }
      let a2 = s2.length > 0 && s2.length < r10.levels.length;
      return r10.levels = a2 ? s2 : r10.levels, 0 === r10.levels.length && (r10.playlistParsingError = Error("no levels found in manifest")), r10;
    }
    static parseMasterPlaylistMedia(e10, t10, i10) {
      let r10, s2 = {}, a2 = i10.levels, n2 = { AUDIO: a2.map((e11) => ({ id: e11.attrs.AUDIO, audioCodec: e11.audioCodec })), SUBTITLES: a2.map((e11) => ({ id: e11.attrs.SUBTITLES, textCodec: e11.textCodec })), "CLOSED-CAPTIONS": [] }, l2 = 0;
      for (is.lastIndex = 0; null !== (r10 = is.exec(e10)); ) {
        let e11 = new t4(r10[1], i10), a3 = e11.TYPE;
        if (a3) {
          let i11 = n2[a3], r11 = s2[a3] || [];
          s2[a3] = r11;
          let o2 = e11.LANGUAGE, h2 = e11["ASSOC-LANGUAGE"], d2 = e11.CHANNELS, u2 = e11.CHARACTERISTICS, f2 = e11["INSTREAM-ID"], c2 = { attrs: e11, bitrate: 0, id: l2++, groupId: e11["GROUP-ID"] || "", name: e11.NAME || o2 || "", type: a3, default: e11.bool("DEFAULT"), autoselect: e11.bool("AUTOSELECT"), forced: e11.bool("FORCED"), lang: o2, url: e11.URI ? ih.resolve(e11.URI, t10) : "" };
          if (h2 && (c2.assocLang = h2), d2 && (c2.channels = d2), u2 && (c2.characteristics = u2), f2 && (c2.instreamId = f2), null != i11 && i11.length) {
            let e12 = ih.findGroup(i11, c2.groupId) || i11[0];
            ip(c2, e12, "audioCodec"), ip(c2, e12, "textCodec");
          }
          r11.push(c2);
        }
      }
      return s2;
    }
    static parseLevelPlaylist(e10, t10, i10, r10, s2, a2) {
      var n2, l2, h2, d2, u2;
      let f2, c2, g2, m2, p2 = { url: t10 }, v2 = new t8(t10), E2 = v2.fragments, y2 = [], T2 = null, S2 = 0, L2 = 0, A2 = 0, R2 = 0, b2 = 0, D2 = null, _2 = new V(r10, p2), k2 = -1, I2 = false, x2 = null;
      if (il.lastIndex = 0, v2.m3u8 = e10, v2.hasVariableRefs = false, (null == (n2 = il.exec(e10)) ? void 0 : n2[0]) !== "#EXTM3U")
        return v2.playlistParsingError = Error("Missing format identifier #EXTM3U"), v2;
      for (; null !== (f2 = il.exec(e10)); ) {
        I2 && (I2 = false, (_2 = new V(r10, p2)).playlistOffset = A2, _2.setStart(A2), _2.sn = S2, _2.cc = R2, b2 && (_2.bitrate = b2), _2.level = i10, T2 && (_2.initSegment = T2, T2.rawProgramDateTime && (_2.rawProgramDateTime = T2.rawProgramDateTime, T2.rawProgramDateTime = null), x2 && (_2.setByteRange(x2), x2 = null)));
        let e11 = f2[1];
        if (e11) {
          _2.duration = parseFloat(e11);
          let t11 = (" " + f2[2]).slice(1);
          _2.title = t11 || null, _2.tagList.push(t11 ? ["INF", e11, t11] : ["INF", e11]);
        } else if (f2[3]) {
          if (o(_2.duration)) {
            _2.playlistOffset = A2, _2.setStart(A2), g2 && iy(_2, g2, v2), _2.sn = S2, _2.level = i10, _2.cc = R2;
            let e12 = (" " + f2[3]).slice(1);
            _2.relurl = e12, iv(_2, D2, y2), D2 = _2, A2 += _2.duration, S2++, L2 = 0;
            let t11 = _2.byteRange;
            if (2 === t11.length && (_2.bitrate = (t11[1] - t11[0]) * 8 / _2.duration | 0), v2.iframesOnly && t11[0] && (null == (l2 = T2) ? void 0 : l2.cc) !== R2) {
              let e13 = new V(r10, p2);
              e13.relurl = _2.relurl, e13.setByteRange(`${Math.min(t11[0], 1316)}@0`), e13.level = i10, e13.sn = "initSegment", g2 && (e13.levelkeys = g2, g2.identity && (e13._decryptdata = g2.identity.getDecryptData(0))), T2 = e13, _2.initSegment = T2;
            }
            E2.push(_2), I2 = true;
          }
        } else {
          if (!(f2 = f2[0].match(io))) {
            eh.warn("No matches on slow regex match for level playlist!");
            continue;
          }
          for (c2 = 1; c2 < f2.length && void 0 === f2[c2]; c2++)
            ;
          let e12 = (" " + f2[c2]).slice(1), s3 = (" " + f2[c2 + 1]).slice(1), a3 = f2[c2 + 2] ? (" " + f2[c2 + 2]).slice(1) : null;
          switch (e12) {
            case "BYTERANGE":
              D2 ? _2.setByteRange(s3, D2) : _2.setByteRange(s3);
              break;
            case "PROGRAM-DATE-TIME":
              _2.rawProgramDateTime = s3, _2.tagList.push(["PROGRAM-DATE-TIME", s3]), -1 === k2 && (k2 = E2.length);
              break;
            case "PLAYLIST-TYPE":
              v2.type && iT(v2, e12, f2), v2.type = s3.toUpperCase();
              break;
            case "MEDIA-SEQUENCE":
              0 !== v2.startSN ? iT(v2, e12, f2) : null !== D2 && (h2 = v2, d2 = e12, u2 = f2, h2.playlistParsingError = Error(`#EXT-X-${d2} must appear before the first Media Segment (${u2[0]})`)), v2.startSN = parseInt(s3), S2 = v2.startSN + v2.skippedSegments;
              break;
            case "SKIP": {
              v2.skippedSegments && iT(v2, e12, f2);
              let t11 = new t4(s3, v2), i11 = t11.decimalInteger("SKIPPED-SEGMENTS");
              if (o(i11)) {
                v2.skippedSegments += i11;
                for (let e13 = i11; e13--; )
                  E2.push(null);
                S2 += i11;
              }
              let r11 = t11.enumeratedString("RECENTLY-REMOVED-DATERANGES");
              r11 && (v2.recentlyRemovedDateranges = (v2.recentlyRemovedDateranges || []).concat(r11.split("	")));
              break;
            }
            case "TARGETDURATION":
              0 !== v2.targetduration && iT(v2, e12, f2), v2.targetduration = Math.max(parseInt(s3), 1);
              break;
            case "VERSION":
              null !== v2.version && iT(v2, e12, f2), v2.version = parseInt(s3);
              break;
            case "INDEPENDENT-SEGMENTS":
            case "DEFINE":
              break;
            case "I-FRAMES-ONLY":
              v2.iframesOnly = true;
              break;
            case "ENDLIST":
              v2.live || iT(v2, e12, f2), v2.live = false;
              break;
            case "#":
              (s3 || a3) && _2.tagList.push(a3 ? [s3, a3] : [s3]);
              break;
            case "DISCONTINUITY":
              R2++, _2.tagList.push(["DIS"]);
              break;
            case "GAP":
              _2.gap = true, _2.tagList.push([e12]);
              break;
            case "BITRATE":
              _2.tagList.push([e12, s3]), o(b2 = 1e3 * parseInt(s3)) ? _2.bitrate = b2 : b2 = 0;
              break;
            case "DATERANGE": {
              let e13 = new t4(s3, v2), t11 = new t5(e13, v2.dateRanges[e13.ID], v2.dateRangeTagCount);
              v2.dateRangeTagCount++, t11.isValid || v2.skippedSegments ? v2.dateRanges[t11.id] = t11 : eh.log(`Ignoring invalid DATERANGE tag: ${t11.invalidReason}: ${s3}`), _2.tagList.push(["EXT-X-DATERANGE", s3]);
              break;
            }
            case "DISCONTINUITY-SEQUENCE":
              0 !== v2.startCC && iT(v2, e12, f2), v2.startCC = R2 = parseInt(s3), E2.forEach((e13) => e13 && (e13.cc = R2));
              break;
            case "KEY": {
              let e13 = ic(s3, t10, v2);
              if (e13.isSupported()) {
                if ("NONE" === e13.method) {
                  g2 = void 0;
                  break;
                }
                g2 || (g2 = {});
                let t11 = g2[e13.keyFormat];
                null != t11 && t11.matches(e13) || (t11 && (g2 = K({}, g2)), g2[e13.keyFormat] = e13);
              } else
                eh.warn(`[Keys] Ignoring unsupported EXT-X-KEY tag: "${s3}" (light build)`);
              break;
            }
            case "START":
              v2.startTimeOffset = ig(s3);
              break;
            case "MAP": {
              let e13 = new t4(s3, v2);
              if (_2.duration) {
                let t11 = new V(r10, p2);
                iE(t11, e13, i10, g2), T2 = t11, _2.initSegment = T2, T2.rawProgramDateTime && !_2.rawProgramDateTime && (_2.rawProgramDateTime = T2.rawProgramDateTime);
              } else {
                let t11 = _2.byteRangeEndOffset;
                if (t11) {
                  let e14 = _2.byteRangeStartOffset;
                  x2 = `${t11 - e14}@${e14}`;
                } else
                  x2 = null;
                iE(_2, e13, i10, g2), T2 = _2, I2 = true;
              }
              T2.cc = R2;
              break;
            }
            case "SERVER-CONTROL":
              m2 && iT(v2, e12, f2), v2.canBlockReload = (m2 = new t4(s3)).bool("CAN-BLOCK-RELOAD"), v2.canSkipUntil = m2.optionalFloat("CAN-SKIP-UNTIL", 0), v2.canSkipDateRanges = v2.canSkipUntil > 0 && m2.bool("CAN-SKIP-DATERANGES"), v2.partHoldBack = m2.optionalFloat("PART-HOLD-BACK", 0), v2.holdBack = m2.optionalFloat("HOLD-BACK", 0);
              break;
            case "PART-INF":
              v2.partTarget && iT(v2, e12, f2), v2.partTarget = new t4(s3).decimalFloatingPoint("PART-TARGET");
              break;
            case "PART": {
              let e13 = v2.partList;
              e13 || (e13 = v2.partList = []);
              let t11 = L2 > 0 ? e13[e13.length - 1] : void 0, i11 = L2++, r11 = new H(new t4(s3, v2), _2, p2, i11, t11);
              e13.push(r11), _2.duration += r11.duration;
              break;
            }
            case "PRELOAD-HINT": {
              let e13 = new t4(s3, v2);
              v2.preloadHint = e13;
              break;
            }
            case "RENDITION-REPORT": {
              let e13 = new t4(s3, v2);
              v2.renditionReports = v2.renditionReports || [], v2.renditionReports.push(e13);
              break;
            }
            default:
              eh.warn(`line parsed but not handled: ${f2}`);
          }
        }
      }
      D2 && !D2.relurl ? (E2.pop(), A2 -= D2.duration, v2.partList && (v2.fragmentHint = D2)) : v2.partList && (iv(_2, D2, y2), _2.cc = R2, v2.fragmentHint = _2, g2 && iy(_2, g2, v2)), v2.targetduration || (v2.playlistParsingError = Error("Missing Target Duration"));
      let C2 = E2.length, P2 = E2[0], M2 = E2[C2 - 1];
      if ((A2 += v2.skippedSegments * v2.targetduration) > 0 && C2 && M2) {
        v2.averagetargetduration = A2 / C2;
        let e11 = M2.sn;
        v2.endSN = "initSegment" !== e11 ? e11 : 0, v2.live || (M2.endList = true), k2 > 0 && (function(e12, t11, i11) {
          if (i11 || (i11 = e12[t11]), i11)
            for (let r11 = t11; r11--; ) {
              let t12 = e12[r11];
              if (!t12)
                return;
              t12.programDateTime = i11.programDateTime - 1e3 * t12.duration, i11 = t12;
            }
        }(E2, k2, k2 > C2 - 1 ? _2 : null), P2 && y2.unshift(P2));
      }
      return v2.fragmentHint && (A2 += v2.fragmentHint.duration), v2.totalduration = A2, y2.length && v2.dateRangeTagCount && P2 && iu(y2, v2), v2.endCC = R2, v2;
    }
  }
  function id(e10, t10, i10, r10, s2, a2) {
    var n2;
    if (void 0 === t10)
      return null;
    let l2 = { attrs: e10, bitrate: e10.decimalInteger("BANDWIDTH") || e10.decimalInteger("AVERAGE-BANDWIDTH"), name: e10.NAME, url: ih.resolve(t10, i10) }, o2 = e10.decimalResolution("RESOLUTION");
    o2 && (l2.width = o2.width, l2.height = o2.height), im(e10.CODECS, l2);
    let h2 = e10["SUPPLEMENTAL-CODECS"];
    return h2 && (l2.supplemental = {}, im(h2, l2.supplemental)), null != (n2 = l2.unknownCodecs) && n2.length || s2.push(l2), a2 && (l2.iframes = true), l2;
  }
  function iu(e10, t10) {
    let i10 = e10.length;
    if (!i10)
      if (!t10.hasProgramDateTime)
        return;
      else {
        let r11 = t10.fragments[t10.fragments.length - 1];
        e10.push(r11), i10++;
      }
    let r10 = e10[i10 - 1], s2 = t10.live ? 1 / 0 : t10.totalduration, a2 = Object.keys(t10.dateRanges);
    for (let l2 = a2.length; l2--; ) {
      let o2 = t10.dateRanges[a2[l2]], h2 = o2.startDate.getTime();
      o2.tagAnchor = r10.ref;
      for (let r11 = i10; r11--; ) {
        var n2;
        if ((null == (n2 = e10[r11]) ? void 0 : n2.sn) < t10.startSN)
          break;
        let i11 = function(e11, t11, i12, r12, s3) {
          let a3 = i12[r12];
          if (a3) {
            let l3 = a3.programDateTime;
            if (t11 >= l3 || 0 === r12) {
              var n3;
              if (t11 <= l3 + 1e3 * (((null == (n3 = i12[r12 + 1]) ? void 0 : n3.start) || s3) - a3.start)) {
                let s4 = a3.sn - e11.startSN, n4 = e11.fragments;
                if (s4 >= 0 && s4 < n4.length) {
                  if (n4.length > i12.length) {
                    let a4 = Math.min((i12[r12 + 1] || n4[n4.length - 1]).sn - e11.startSN, n4.length - 1);
                    for (let e12 = a4; e12 > s4; e12--) {
                      let i13 = n4[e12].programDateTime;
                      if (t11 >= i13 && t11 < i13 + 1e3 * n4[e12].duration)
                        return n4[e12];
                    }
                  }
                  return n4[s4];
                }
              }
            }
          }
          return null;
        }(t10, h2, e10, r11, s2);
        if (i11) {
          o2.tagAnchor = i11.ref;
          break;
        }
      }
    }
  }
  function ic(e10, t10, i10) {
    var r10, s2;
    let a2 = new t4(e10, i10), n2 = null != (r10 = a2.METHOD) ? r10 : "", l2 = a2.URI, o2 = a2.hexadecimalInteger("IV"), h2 = a2.KEYFORMATVERSIONS, d2 = null != (s2 = a2.KEYFORMAT) ? s2 : "identity";
    return l2 && a2.IV && !o2 && eh.error(`Invalid IV: ${a2.IV}`), new ii(n2, l2 ? ih.resolve(l2, t10) : "", d2, (h2 || "1").split("/").map(Number).filter(Number.isFinite), o2, a2.KEYID);
  }
  function ig(e10) {
    let t10 = new t4(e10).decimalFloatingPoint("TIME-OFFSET");
    return o(t10) ? t10 : null;
  }
  function im(e10, t10) {
    let i10 = (e10 || "").split(/[ ,]+/).filter((e11) => e11);
    ["video", "audio", "text", "image"].forEach((e11) => {
      let r10 = i10.filter((t11) => t_(t11, e11));
      r10.length && (t10[`${e11}Codec`] = r10.map((e12) => e12.split("/")[0]).join(","), i10 = i10.filter((e12) => -1 === r10.indexOf(e12)));
    }), t10.unknownCodecs = i10;
  }
  function ip(e10, t10, i10) {
    let r10 = t10[i10];
    r10 && (e10[i10] = r10);
  }
  function iv(e10, t10, i10) {
    e10.rawProgramDateTime ? i10.push(e10) : null != t10 && t10.programDateTime && (e10.programDateTime = t10.endProgramDateTime);
  }
  function iE(e10, t10, i10, r10) {
    e10.relurl = t10.URI, t10.BYTERANGE && e10.setByteRange(t10.BYTERANGE), e10.level = i10, e10.sn = "initSegment", r10 && (e10.levelkeys = r10), e10.initSegment = null;
  }
  function iy(e10, t10, i10) {
    e10.levelkeys = t10;
    let { encryptedFragments: r10 } = i10;
    (!r10.length || r10[r10.length - 1].levelkeys !== t10) && Object.keys(t10).some((e11) => t10[e11].isCommonEncryption) && r10.push(e10);
  }
  function iT(e10, t10, i10) {
    e10.playlistParsingError = Error(`#EXT-X-${t10} must not appear more than once (${i10[0]})`);
  }
  function iS(e10, t10) {
    let i10 = t10.startPTS;
    if (o(i10)) {
      let r10, s2 = 0;
      t10.sn > e10.sn ? (s2 = i10 - e10.start, r10 = e10) : (s2 = e10.start - i10, r10 = t10), r10.duration !== s2 && r10.setDuration(s2);
    } else
      t10.sn > e10.sn ? e10.cc === t10.cc && e10.minEndPTS ? t10.setStart(e10.start + (e10.minEndPTS - e10.start)) : t10.setStart(e10.start + e10.duration) : t10.setStart(Math.max(e10.start - t10.duration, 0));
  }
  function iL(e10, t10, i10, r10, s2, a2, n2, l2) {
    r10 - i10 <= 0 && (l2.warn("Fragment should have a positive duration", t10), r10 = i10 + t10.duration, a2 = s2 + t10.duration);
    let h2 = i10, d2 = r10, u2 = t10.startPTS, f2 = t10.endPTS;
    if (o(u2)) {
      let n3 = Math.abs(u2 - i10);
      e10 && n3 > e10.totalduration ? l2.warn(`media timestamps and playlist times differ by ${n3}s for level ${t10.level} ${e10.url}`) : o(t10.deltaPTS) ? t10.deltaPTS = Math.max(n3, t10.deltaPTS) : t10.deltaPTS = n3, h2 = Math.max(i10, u2), i10 = Math.min(i10, u2), s2 = void 0 !== t10.startDTS ? Math.min(s2, t10.startDTS) : s2, d2 = Math.min(r10, f2), r10 = Math.max(r10, f2), a2 = void 0 !== t10.endDTS ? Math.max(a2, t10.endDTS) : a2;
    }
    let c2 = i10 - t10.start;
    return 0 !== t10.start && t10.setStart(i10), t10.setDuration(r10 - t10.start), t10.startPTS = i10, t10.maxStartPTS = h2, t10.startDTS = s2, t10.endPTS = r10, t10.minEndPTS = d2, t10.endDTS = a2, iA(e10, t10, c2);
  }
  function iA(e10, t10, i10) {
    var r10;
    let s2, a2 = t10.sn;
    if (!e10 || a2 < e10.startSN || a2 > ((null == (r10 = e10.fragmentHint) ? void 0 : r10.sn) || e10.endSN))
      return 0;
    let n2 = a2 - e10.startSN, l2 = e10.fragments;
    for (l2[n2] = t10, s2 = n2; s2 > 0; s2--)
      iS(l2[s2], l2[s2 - 1]);
    for (s2 = n2; s2 < l2.length - 1; s2++)
      iS(l2[s2], l2[s2 + 1]);
    return e10.fragmentHint && iS(l2[l2.length - 1], e10.fragmentHint), e10.PTSKnown = e10.alignedSliding = true, i10;
  }
  function iR(e10, t10, i10, r10, s2) {
    return Error(`${e10} ${s2.url}
Playlist starting @${t10.startSN}
${t10.m3u8}

Playlist starting @${i10.startSN}
${i10.m3u8}`);
  }
  function ib(e10, t10) {
    let i10 = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2], r10 = arguments.length > 3 ? arguments[3] : void 0, s2 = t10.startSN + t10.skippedSegments - e10.startSN, a2 = e10.fragments, n2 = s2 >= 0, l2 = 0;
    if (n2 && s2 < a2.length)
      l2 = a2[s2].start, null == r10 || r10.log(`Aligning playlists based on SN ${t10.startSN} (diff: ${l2})`);
    else if (n2 && t10.startSN === e10.endSN + 1)
      l2 = e10.fragmentEnd, null == r10 || r10.log(`Aligning playlists based on first/last SN ${t10.startSN} (diff: ${l2})`);
    else if (n2 && i10)
      l2 = e10.fragmentStart + s2 * t10.levelTargetDuration;
    else {
      if (t10.skippedSegments || 0 !== t10.fragmentStart)
        return l2;
      l2 = e10.fragmentStart, null == r10 || r10.log(`Aligning playlists based on first SN ${t10.startSN} (diff: ${l2})`);
    }
    return function(e11, t11) {
      if (t11) {
        let i11 = e11.fragments;
        for (let r11 = e11.skippedSegments; r11 < i11.length; r11++)
          i11[r11].addStart(t11);
        e11.fragmentHint && e11.fragmentHint.addStart(t11);
      }
    }(t10, l2), l2;
  }
  function iD(e10) {
    let t10 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0, i10 = 1e3 * e10.targetduration;
    if (e10.updated) {
      let r10 = e10.fragments;
      if (r10.length && 4 * i10 > t10) {
        let e11 = 1e3 * r10[r10.length - 1].duration;
        e11 > 0 && e11 < i10 && (i10 = e11);
      }
    } else
      i10 /= 2;
    return Math.round(i10);
  }
  function i_(e10, t10, i10) {
    var r10;
    if (!e10)
      return null;
    let s2 = e10.fragments[t10 - e10.startSN];
    return s2 || (null == (r10 = s2 = e10.fragmentHint) ? void 0 : r10.sn) === t10 ? s2 : i10 && t10 < e10.startSN && i10.sn === t10 ? i10 : null;
  }
  function ik(e10, t10, i10) {
    return e10 ? iI(e10.partList, t10, i10) : null;
  }
  function iI(e10, t10, i10) {
    if (e10)
      for (let r10 = e10.length; r10--; ) {
        let s2 = e10[r10];
        if (s2.index === i10 && s2.fragment.sn === t10)
          return s2;
      }
    return null;
  }
  function ix(e10) {
    e10.forEach((e11, t10) => {
      var i10;
      null == (i10 = e11.details) || i10.fragments.forEach((e12) => {
        e12.level = t10, e12.initSegment && (e12.initSegment.level = t10);
      });
    });
  }
  function iC(e10) {
    return e10.replace(/\?[^?]*$/, "");
  }
  class iP extends es {
    constructor(e10, t10) {
      super(t10, e10.logger), this.hls = void 0, this.canLoad = false, this.timer = -1, this.loadingSync = false, this.hls = e10;
    }
    destroy() {
      this.clearTimer(), this.hls = null;
    }
    clearTimer() {
      -1 !== this.timer && (self.clearTimeout(this.timer), this.timer = -1);
    }
    startLoad() {
      this.canLoad = true, this.loadPlaylist();
    }
    stopLoad() {
      this.canLoad = false, this.clearTimer();
    }
    switchParams(e10, t10, i10) {
      let r10 = null == t10 ? void 0 : t10.renditionReports;
      if (r10) {
        let s2 = -1;
        for (let i11 = 0; i11 < r10.length; i11++) {
          let a2, n2 = r10[i11];
          try {
            a2 = new self.URL(n2.URI, t10.url).href;
          } catch (e11) {
            this.warn(`Could not construct new URL for Rendition Report: ${e11}`), a2 = n2.URI || "";
          }
          if (a2 === e10) {
            s2 = i11;
            break;
          }
          a2 === e10.substring(0, a2.length) && (s2 = i11);
        }
        if (-1 !== s2) {
          let e11 = r10[s2], a2 = parseInt(e11["LAST-MSN"]) || t10.lastPartSn, n2 = parseInt(e11["LAST-PART"]) || t10.lastPartIndex;
          if (this.hls.config.lowLatencyMode) {
            let e12 = Math.min(t10.age - t10.partTarget, t10.targetduration);
            n2 >= 0 && e12 > t10.partTarget && (n2 += 1);
          }
          return new tH(a2, n2 >= 0 ? n2 : void 0, i10 && tV(i10));
        }
      }
    }
    loadPlaylist(e10) {
      this.clearTimer();
    }
    loadingPlaylist(e10, t10) {
      this.clearTimer();
    }
    shouldLoadPlaylist(e10) {
      return this.canLoad && !!e10 && !!e10.url && (!e10.details || e10.details.live);
    }
    getUrlWithDirectives(e10, t10) {
      if (t10)
        try {
          return t10.addDirectives(e10);
        } catch (e11) {
          this.warn(`Could not construct new URL with HLS Delivery Directives: ${e11}`);
        }
      return e10;
    }
    playlistLoaded(e10, t10, i10) {
      let { details: r10, stats: s2 } = t10, a2 = r10.fragments, n2 = self.performance.now(), l2 = s2.loading.first ? Math.max(0, Math.floor(n2 - s2.loading.first)) : 0;
      r10.advancedDateTime = Date.now() - l2;
      let h2 = this.hls.config.timelineOffset;
      if (h2 !== r10.appliedTimelineOffset) {
        let e11 = Math.max(h2 || 0, 0);
        r10.appliedTimelineOffset = e11, a2.forEach((t11) => {
          null == t11 || t11.setStart(t11.playlistOffset + e11);
        });
      }
      if (r10.live || null != i10 && i10.live) {
        var d2;
        let h3, g2, m2, p2 = "levelInfo" in t10 ? t10.levelInfo : t10.track;
        r10.reloaded(i10);
        let v2 = null == (d2 = a2[a2.length - 1]) ? void 0 : d2.type;
        if (r10.misses >= this.hls.config.liveMaxUnchangedPlaylistRefresh) {
          let e11 = Error(`${v2} playlist ${p2.id} hit max allowed unchanged reloads.`);
          this.warn(e11);
          let { networkDetails: i11, context: a3 } = t10;
          this.hls.trigger(c.ERROR, { type: u.NETWORK_ERROR, details: f.PLAYLIST_UNCHANGED_ERROR, fatal: false, url: r10.url, error: e11, reason: e11.message, level: t10.level, parent: v2, context: a3, networkDetails: i11, stats: s2 });
          return;
        }
        if (i10) {
          !function(e12, t11, i11) {
            let r11;
            if (e12 === t11)
              return;
            let s3 = null, a3 = e12.fragments;
            for (let e13 = a3.length - 1; e13 >= 0; e13--) {
              let t12 = a3[e13].initSegment;
              if (t12) {
                s3 = t12;
                break;
              }
            }
            e12.fragmentHint && delete e12.fragmentHint.endPTS, function(e13, t12, i12) {
              var r12, s4, a4;
              let n4 = t12.skippedSegments, l4 = Math.max(e13.startSN, t12.startSN) - t12.startSN, o2 = +!!e13.fragmentHint + (n4 ? t12.endSN : Math.min(e13.endSN, t12.endSN)) - t12.startSN, h5 = t12.startSN - e13.startSN, d4 = t12.fragmentHint ? t12.fragments.concat(t12.fragmentHint) : t12.fragments, u2 = null != (r12 = e13.fragmentHint) && r12.duration ? e13.fragments.concat(e13.fragmentHint) : e13.fragments;
              for (let r13 = l4; r13 <= o2; r13++) {
                let l5 = u2[h5 + r13], o3 = d4[r13];
                if (n4 && !o3 && l5 && (o3 = t12.fragments[r13] = l5), l5 && o3) {
                  i12(l5, o3, r13, d4);
                  let n5 = l5.relurl, h6 = o3.relurl;
                  if (n5 && (s4 = n5) !== (a4 = h6) && a4 && iC(s4) !== iC(a4)) {
                    t12.playlistParsingError = iR(`media sequence mismatch ${o3.sn}:`, e13, t12, l5, o3);
                    return;
                  }
                  if (l5.cc !== o3.cc) {
                    t12.playlistParsingError = iR(`discontinuity sequence mismatch (${l5.cc}!=${o3.cc})`, e13, t12, l5, o3);
                    return;
                  }
                }
              }
            }(e12, t11, (e13, i12, a4, n4) => {
              if (i12.cc !== e13.cc && (e13.cc > i12.cc || t11.skippedSegments)) {
                let r12 = e13.cc - i12.cc;
                for (let e14 = a4; e14 < n4.length; e14++)
                  n4[e14].cc += r12;
                t11.endCC = n4[n4.length - 1].cc;
              }
              o(e13.startPTS) && o(e13.endPTS) && (i12.setStart(i12.startPTS = e13.startPTS), i12.startDTS = e13.startDTS, i12.maxStartPTS = e13.maxStartPTS, i12.endPTS = e13.endPTS, i12.endDTS = e13.endDTS, i12.minEndPTS = e13.minEndPTS, i12.setDuration(e13.endPTS - e13.startPTS), i12.duration && (r11 = i12), t11.PTSKnown = t11.alignedSliding = true), e13.hasStreams && (i12.elementaryStreams = e13.elementaryStreams), i12.loader = e13.loader, i12.gap = e13.gap || i12.gap, e13.hasStats && (i12.stats = e13.stats), e13.initSegment && (i12.initSegment = e13.initSegment, s3 = e13.initSegment);
            });
            let n3 = t11.fragments, l3 = t11.fragmentHint ? n3.concat(t11.fragmentHint) : n3;
            if (s3 && l3.forEach((e13) => {
              var t12;
              e13 && (!e13.initSegment || e13.initSegment.relurl === (null == (t12 = s3) ? void 0 : t12.relurl)) && (e13.initSegment = s3);
            }), t11.skippedSegments) {
              if (t11.deltaUpdateFailed = n3.some((e13) => !e13), t11.deltaUpdateFailed) {
                i11.warn("[level-helper] Previous playlist missing segments skipped in delta playlist");
                for (let e13 = t11.skippedSegments; e13--; )
                  n3.shift();
                t11.startSN = n3[0].sn;
              } else {
                t11.canSkipDateRanges && (t11.dateRanges = function(e13, t12, i12) {
                  let { dateRanges: r13, recentlyRemovedDateranges: s4 } = t12, a4 = K({}, e13);
                  s4 && s4.forEach((e14) => {
                    delete a4[e14];
                  });
                  let n4 = Object.keys(a4).length;
                  return n4 ? (Object.keys(r13).forEach((e14) => {
                    let t13 = a4[e14], s5 = new t5(r13[e14].attr, t13);
                    s5.isValid ? (a4[e14] = s5, t13 || (s5.tagOrder += n4)) : i12.warn(`Ignoring invalid Playlist Delta Update DATERANGE tag: "${tj(r13[e14].attr)}"`);
                  }), a4) : r13;
                }(e12.dateRanges, t11, i11));
                let r12 = e12.fragments.filter((e13) => e13.rawProgramDateTime);
                if (e12.hasProgramDateTime && !t11.hasProgramDateTime)
                  for (let e13 = 1; e13 < l3.length; e13++)
                    null === l3[e13].programDateTime && iv(l3[e13], l3[e13 - 1], r12);
                iu(r12, t11);
              }
              t11.endCC = n3[n3.length - 1].cc;
            } else if (t11.startSN > e12.endSN && n3[0].cc < e12.endCC) {
              let i12 = e12.endCC - n3[0].cc;
              l3.forEach((e13) => {
                e13.cc += i12;
              }), t11.endCC += i12;
            }
            if (!t11.startCC) {
              var h4;
              let i12 = i_(e12, t11.startSN - 1);
              t11.startCC = null != (h4 = null == i12 ? void 0 : i12.cc) ? h4 : n3[0].cc;
            }
            if (function(e13, t12, i12) {
              if (e13 && t12) {
                let r12 = 0;
                for (let s4 = 0, a4 = e13.length; s4 < a4; s4++) {
                  let a5 = e13[s4], n4 = t12[s4 + r12];
                  a5 && n4 && a5.index === n4.index && a5.fragment.sn === n4.fragment.sn ? i12(a5, n4) : r12--;
                }
              }
            }(e12.partList, t11.partList, (e13, t12) => {
              t12.elementaryStreams = e13.elementaryStreams, t12.stats = e13.stats, t12.gap = e13.gap || t12.gap;
            }), r11) {
              let e13 = t11.iframesOnly && r11.type === O.MAIN;
              iL(t11, r11, r11.startPTS, r11.endPTS, r11.startDTS, r11.endDTS, e13, i11);
            } else
              ib(e12, t11);
            n3.length && (t11.totalduration = t11.edge - n3[0].start), t11.driftStartTime = e12.driftStartTime, t11.driftStart = e12.driftStart;
            let d3 = t11.advancedDateTime;
            if (t11.advanced && d3) {
              let e13 = t11.edge;
              t11.driftStart || (t11.driftStartTime = d3, t11.driftStart = e13), t11.driftEndTime = d3, t11.driftEnd = e13;
            } else
              t11.driftEndTime = e12.driftEndTime, t11.driftEnd = e12.driftEnd, t11.advancedDateTime = e12.advancedDateTime;
            -1 === t11.requestScheduled && (t11.requestScheduled = e12.requestScheduled);
          }(i10, r10, this);
          let e11 = r10.playlistParsingError;
          if (e11) {
            this.warn(e11);
            let i11 = this.hls;
            if (!i11.config.ignorePlaylistParsingErrors) {
              let { networkDetails: a3 } = t10;
              i11.trigger(c.ERROR, { type: u.NETWORK_ERROR, details: f.LEVEL_PARSING_ERROR, fatal: false, url: r10.url, error: e11, reason: e11.message, level: t10.level, parent: v2, networkDetails: a3, stats: s2 });
              return;
            }
            r10.playlistParsingError = null;
          }
        }
        -1 === r10.requestScheduled && (r10.requestScheduled = s2.loading.start);
        let E2 = this.hls.mainForwardBufferInfo, y2 = E2 ? E2.end - E2.len : 0, T2 = (r10.edge - y2) * 1e3, S2 = iD(r10, T2);
        r10.requestScheduled + S2 < n2 ? r10.requestScheduled = n2 : r10.requestScheduled <= n2 && (r10.requestScheduled += S2);
        let L2 = t10.deliveryDirectives;
        if (this.log(`live playlist ${e10} ${r10.advanced ? `REFRESHED ${r10.lastPartSn} - ${r10.lastPartIndex}` : r10.updated ? "UPDATED" : `MISSED (received ${r10.lastPartSn} - ${r10.lastPartIndex}${L2 ? ` | requested ${L2.msn} - ${L2.part}` : ""})`}`), !this.canLoad || !r10.live)
          return;
        if (r10.canBlockReload && r10.advanced) {
          let e11 = this.hls.config.lowLatencyMode, s3 = r10.lastPartSn, a3 = r10.endSN, l3 = r10.lastPartIndex, o2 = s3 === a3;
          -1 !== l3 ? o2 ? (g2 = a3 + 1, m2 = e11 ? 0 : l3) : (g2 = s3, m2 = e11 ? l3 + 1 : r10.maxPartIndex) : g2 = a3 + 1;
          let d3 = r10.age, u2 = d3 + r10.ageHeader, f2 = Math.min(u2 - r10.partTarget, 1.5 * r10.targetduration);
          if (f2 > 0) {
            if (u2 > 3 * r10.targetduration)
              this.log(`Playlist last advanced ${d3.toFixed(2)}s ago. Omitting segment and part directives.`), g2 = void 0, m2 = void 0;
            else if (null != i10 && i10.tuneInGoal && u2 - r10.partTarget > i10.tuneInGoal)
              this.warn(`CDN Tune-in goal increased from: ${i10.tuneInGoal} to: ${f2} with playlist age: ${r10.age}`), f2 = 0;
            else {
              let e12 = Math.floor(f2 / r10.targetduration);
              g2 += e12, void 0 !== m2 && (m2 += Math.round(f2 % r10.targetduration / r10.partTarget)), this.log(`CDN Tune-in age: ${r10.ageHeader}s last advanced ${d3.toFixed(2)}s goal: ${f2} skip sn ${e12} to part ${m2}`);
            }
            r10.tuneInGoal = f2;
          }
          if (h3 = this.getDeliveryDirectives(r10, t10.deliveryDirectives, g2, m2), e11 || !o2) {
            r10.requestScheduled = n2, this.loadingPlaylist(p2, h3);
            return;
          }
        } else
          (r10.canBlockReload || r10.canSkipUntil) && (h3 = this.getDeliveryDirectives(r10, t10.deliveryDirectives, g2, m2));
        h3 && void 0 !== g2 && r10.canBlockReload && (r10.requestScheduled = s2.loading.first + Math.max(S2 - 2 * l2, S2 / 2)), this.scheduleLoading(p2, h3, r10);
      } else
        this.clearTimer();
    }
    scheduleLoading(e10, t10, i10) {
      let r10 = i10 || e10.details;
      if (!r10)
        return void this.loadingPlaylist(e10, t10);
      let s2 = self.performance.now(), a2 = r10.requestScheduled;
      if (s2 >= a2 && !this.loadingSync) {
        this.loadingSync = true, this.loadingPlaylist(e10, t10), this.loadingSync = false;
        return;
      }
      let n2 = Math.max(a2 - s2, 0);
      this.log(`reload live playlist ${e10.name || e10.bitrate + "bps"} in ${Math.round(n2)} ms`), this.clearTimer(), this.timer = self.setTimeout(() => this.loadingPlaylist(e10, t10), n2);
    }
    getDeliveryDirectives(e10, t10, i10, r10) {
      let s2 = tV(e10);
      return null != t10 && t10.skip && e10.deltaUpdateFailed && (i10 = t10.msn, r10 = t10.part, s2 = ""), new tH(i10, r10, s2);
    }
    checkRetry(e10) {
      let t10 = e10.details, i10 = Y(e10), r10 = e10.errorAction, { action: s2, retryCount: a2 = 0, retryConfig: n2 } = r10 || {}, l2 = !!r10 && !!n2 && (5 === s2 || !r10.resolved && 2 === s2);
      if (l2) {
        var o2, h2;
        if (a2 >= n2.maxNumRetry)
          return false;
        if (i10 && null != (o2 = e10.context) && o2.deliveryDirectives)
          this.warn(`Retrying playlist loading ${a2 + 1}/${n2.maxNumRetry} after "${t10}" without delivery-directives`), this.loadPlaylist();
        else {
          let i11 = ee(null == (h2 = e10.response) ? void 0 : h2.code);
          if (this.clearTimer(), i11)
            this.log("Waiting for connection (offline)"), e10.reason = "offline", this.timer = self.setTimeout(() => this.checkOfflineStatus(), 1e3);
          else {
            let e11 = Q(n2, a2);
            this.warn(`Retrying playlist loading ${a2 + 1}/${n2.maxNumRetry} after "${t10}" in ${e11}ms`), this.timer = self.setTimeout(() => this.loadPlaylist(), e11);
          }
        }
        e10.levelRetry = true, r10.resolved = true;
      }
      return l2;
    }
    checkOfflineStatus() {
      this.clearTimer(), ee(0) ? this.timer = self.setTimeout(() => this.checkOfflineStatus(), 1e3) : (this.log("Connection restored (online)"), this.loadPlaylist());
    }
  }
  class iM {
    constructor(e10) {
      this.tracks = void 0, this.queues = { video: [], audio: [], audiovideo: [] }, this.tracks = e10;
    }
    destroy() {
      this.tracks = this.queues = null;
    }
    append(e10, t10, i10) {
      if (null === this.queues || null === this.tracks)
        return;
      let r10 = this.queues[t10];
      r10.push(e10), 1 !== r10.length || i10 || this.executeNext(t10);
    }
    appendBlocker(e10) {
      return new Promise((t10) => {
        this.append({ label: "async-blocker", execute: t10, onStart: () => {
        }, onComplete: () => {
        }, onError: () => {
        } }, e10);
      });
    }
    prependBlocker(e10) {
      return new Promise((t10) => {
        this.queues && this.queues[e10].unshift({ label: "async-blocker-prepend", execute: t10, onStart: () => {
        }, onComplete: () => {
        }, onError: () => {
        } });
      });
    }
    removeBlockers() {
      null !== this.queues && [this.queues.video, this.queues.audio, this.queues.audiovideo].forEach((e10) => {
        var t10;
        let i10 = null == (t10 = e10[0]) ? void 0 : t10.label;
        "async-blocker" === i10 || "async-blocker-prepend" === i10 ? (e10[0].execute(), e10.splice(0, 1)) : "block-audio" === i10 && e10.splice(0, 1);
      });
    }
    insertNext(e10, t10) {
      null !== this.queues && this.queues[t10].splice(1, 0, ...e10);
    }
    unblockAudio() {
      var e10;
      null !== this.queues && (null == (e10 = this.current("audio")) ? void 0 : e10.label) === "block-audio" && this.shiftAndExecuteNext("audio");
    }
    audioBlocking() {
      return null !== this.queues && this.queues.audio.some((e10) => "block-audio" === e10.label);
    }
    executeNext(e10) {
      if (null === this.queues || null === this.tracks)
        return;
      let t10 = this.queues[e10];
      if (t10.length) {
        let r10 = t10[0];
        try {
          r10.execute();
        } catch (s2) {
          var i10;
          if (r10.onError(s2), null === this.queues || null === this.tracks)
            return;
          let t11 = null == (i10 = this.tracks[e10]) ? void 0 : i10.buffer;
          null != t11 && t11.updating || this.shiftAndExecuteNext(e10);
        }
      }
    }
    shiftAndExecuteNext(e10) {
      null !== this.queues && (this.queues[e10].shift(), this.executeNext(e10));
    }
    current(e10) {
      var t10;
      return (null == (t10 = this.queues) ? void 0 : t10[e10][0]) || null;
    }
    toString() {
      let { queues: e10, tracks: t10 } = this;
      return null === e10 || null === t10 ? "<destroyed>" : `
${this.list("video")}
${this.list("audio")}
${this.list("audiovideo")}}`;
    }
    list(e10) {
      var t10, i10;
      return null != (t10 = this.queues) && t10[e10] || null != (i10 = this.tracks) && i10[e10] ? `${e10}: (${this.listSbInfo(e10)}) ${this.listOps(e10)}` : "";
    }
    listSbInfo(e10) {
      var t10;
      let i10 = null == (t10 = this.tracks) ? void 0 : t10[e10], r10 = null == i10 ? void 0 : i10.buffer;
      return r10 ? `SourceBuffer${r10.updating ? " updating" : ""}${i10.ended ? " ended" : ""}${i10.ending ? " ending" : ""}` : "none";
    }
    listOps(e10) {
      var t10;
      return (null == (t10 = this.queues) ? void 0 : t10[e10].map((e11) => e11.label).join(", ")) || "";
    }
  }
  let iO = { length: 0, start: () => 0, end: () => 0 };
  class iw {
    static isBuffered(e10, t10) {
      if (e10) {
        let i10 = iw.getBuffered(e10);
        for (let e11 = i10.length; e11--; )
          if (t10 >= i10.start(e11) && t10 <= i10.end(e11))
            return true;
      }
      return false;
    }
    static bufferedRanges(e10) {
      if (e10) {
        let t10 = iw.getBuffered(e10);
        return iw.timeRangesToArray(t10);
      }
      return [];
    }
    static timeRangesToArray(e10) {
      let t10 = [];
      for (let i10 = 0; i10 < e10.length; i10++)
        t10.push({ start: e10.start(i10), end: e10.end(i10) });
      return t10;
    }
    static bufferInfo(e10, t10, i10) {
      if (e10) {
        let r10 = iw.bufferedRanges(e10);
        if (r10.length)
          return iw.bufferedInfo(r10, t10, i10);
      }
      return { len: 0, start: t10, end: t10, bufferedIndex: -1 };
    }
    static bufferedInfo(e10, t10, i10) {
      let r10;
      t10 = Math.max(0, t10), e10.length > 1 && e10.sort((e11, t11) => e11.start - t11.start || t11.end - e11.end);
      let s2 = -1, a2 = [];
      if (i10)
        for (let r11 = 0; r11 < e10.length; r11++) {
          t10 >= e10[r11].start && t10 <= e10[r11].end && (s2 = r11);
          let n3 = a2.length;
          if (n3) {
            let t11 = a2[n3 - 1].end;
            e10[r11].start - t11 < i10 ? e10[r11].end > t11 && (a2[n3 - 1].end = e10[r11].end) : a2.push(e10[r11]);
          } else
            a2.push(e10[r11]);
        }
      else
        a2 = e10;
      let n2 = 0, l2 = t10, o2 = t10;
      for (let e11 = 0; e11 < a2.length; e11++) {
        let h2 = a2[e11].start, d2 = a2[e11].end;
        if (-1 === s2 && t10 >= h2 && t10 <= d2 && (s2 = e11), t10 + i10 >= h2 && t10 < d2)
          l2 = h2, n2 = (o2 = d2) - t10;
        else if (t10 + i10 < h2) {
          r10 = h2;
          break;
        }
      }
      return { len: n2, start: l2 || 0, end: o2 || 0, nextStart: r10, buffered: e10, bufferedIndex: s2 };
    }
    static getBuffered(e10) {
      try {
        return e10.buffered || iO;
      } catch (e11) {
        return eh.log("failed to get media.buffered", e11), iO;
      }
    }
  }
  function iF(e10, t10, i10) {
    i$(e10, t10, i10), e10.addEventListener(t10, i10);
  }
  function i$(e10, t10, i10) {
    e10.removeEventListener(t10, i10);
  }
  function iN(e10) {
    let t10 = "", i10 = e10.length;
    for (let r10 = 0; r10 < i10; r10++)
      t10 += `[${e10.start(r10).toFixed(3)}-${e10.end(r10).toFixed(3)}]`;
    return t10;
  }
  let iB = /(avc[1234]|hvc1|hev1|dvh[1e]|vp09|av01)(?:\.[^.,]+)+/, iU = "HlsJsTrackRemovedError", iG = "HlsJsSourceBufferError";
  class iV extends Error {
    constructor(e10) {
      super(e10), this.name = iU;
    }
  }
  function iH(e10) {
    let t10 = e10.querySelectorAll("source");
    [].slice.call(t10).forEach((t11) => {
      e10.removeChild(t11);
    });
  }
  function iK(e10) {
    return +("audio" === e10);
  }
  function iW(e10, t10) {
    return `${e10 ? "" : " - triggering recovery"}${t10 ? " with HTMLMediaElement Error: " + t10.message : ""}`;
  }
  function ij(e10) {
    return `${e10.type}_${e10.sn}_${e10.level}`;
  }
  function iY(e10, t10) {
    let { start: i10, end: r10 } = t10, s2 = 0;
    for (let t11 = 0; t11 < e10.length; t11++) {
      let a2 = e10[t11];
      if (a2.start >= r10)
        break;
      let n2 = Math.max(i10, a2.start), l2 = Math.min(r10, a2.end);
      l2 > n2 && (s2 += l2 - n2);
    }
    return s2;
  }
  function iq(e10, t10) {
    return t10.duration - e10 <= 0.05;
  }
  var iX = "NOT_LOADED", iz = "APPENDING", iQ = "PARTIAL";
  class iZ {
    constructor(e10) {
      this.activePartLists = /* @__PURE__ */ Object.create(null), this.endListFragments = /* @__PURE__ */ Object.create(null), this.fragments = /* @__PURE__ */ Object.create(null), this.timeRanges = /* @__PURE__ */ Object.create(null), this.bufferPadding = 0.2, this.hls = void 0, this.hasGaps = false, this.hls = e10, this._registerListeners();
    }
    _registerListeners() {
      let { hls: e10 } = this;
      e10 && (e10.on(c.MANIFEST_LOADING, this.onManifestLoading, this), e10.on(c.BUFFER_APPENDED, this.onBufferAppended, this), e10.on(c.FRAG_BUFFERED, this.onFragBuffered, this), e10.on(c.FRAG_LOADED, this.onFragLoaded, this));
    }
    _unregisterListeners() {
      let { hls: e10 } = this;
      e10 && (e10.off(c.MANIFEST_LOADING, this.onManifestLoading, this), e10.off(c.BUFFER_APPENDED, this.onBufferAppended, this), e10.off(c.FRAG_BUFFERED, this.onFragBuffered, this), e10.off(c.FRAG_LOADED, this.onFragLoaded, this));
    }
    destroy() {
      this._unregisterListeners(), this.hls = this.fragments = this.activePartLists = this.endListFragments = this.timeRanges = null;
    }
    getAppendedFrag(e10, t10) {
      let i10 = this.activePartLists[t10];
      if (i10)
        for (let t11 = i10.length; t11--; ) {
          let r10 = i10[t11];
          if (!r10)
            break;
          if (r10.start <= e10 && e10 <= r10.end && r10.loaded)
            return r10;
        }
      return this.getBufferedFrag(e10, t10);
    }
    getBufferedFrag(e10, t10) {
      return this.getFragAtPos(e10, t10, true);
    }
    getFragAtPos(e10, t10, i10) {
      let { fragments: r10 } = this, s2 = Object.keys(r10);
      for (let a2 = s2.length; a2--; ) {
        let n2 = r10[s2[a2]];
        if ((null == n2 ? void 0 : n2.body.type) === t10 && (!i10 || n2.buffered)) {
          let t11 = n2.body;
          if (t11.start <= e10 && e10 <= t11.end)
            return t11;
        }
      }
      return null;
    }
    detectEvictedFragments(e10, t10, i10, r10, s2, a2) {
      this.timeRanges && (this.timeRanges[e10] = t10);
      let n2 = (null == s2 ? void 0 : s2.fragment.sn) || -1;
      Object.keys(this.fragments).forEach((s3) => {
        let l2 = this.fragments[s3];
        if (!l2 || !this.hls)
          return;
        let o2 = l2.body;
        if (n2 >= o2.sn)
          return;
        if (!l2.buffered && (!l2.loaded || a2)) {
          o2.type === i10 && this.removeFragment(o2);
          return;
        }
        let h2 = l2.range[e10];
        if (h2) {
          if (0 === h2.time.length)
            return void this.removeFragment(o2);
          if (h2.time.some((e11) => {
            let i11 = !this.isTimeBuffered(e11.startPTS, e11.endPTS, t10);
            return i11 && this.removeFragment(o2), i11;
          }), r10 && r10 !== o2 && tb()) {
            let e11 = r10.endPTS, t11 = o2.startPTS;
            if (e11 && t11 && l2.range.video) {
              let i11 = t11 - e11;
              i11 < 0 && i11 > -0.1 && (this.removeFragment(o2), this.hls.trigger(c.BUFFER_FLUSHING, { startOffset: e11 + 4e-3, endOffset: 1 / 0, type: "video" }));
            }
          }
        }
      });
    }
    detectPartialFragments(e10) {
      let t10 = this.timeRanges, { frag: i10, part: r10, id: s2 } = e10;
      if (!t10 || !B(i10))
        return;
      let a2 = i0(i10), n2 = this.fragments[a2];
      if (!n2 || n2.buffered && i10.gap)
        return;
      let l2 = !i10.relurl;
      Object.keys(t10).forEach((e11) => {
        let a3 = i10.elementaryStreams[e11];
        if (!a3)
          return;
        let o3 = t10[e11], h2 = l2 || true === a3.partial;
        n2.range[e11] = this.getBufferedTimes(i10, r10, h2, o3), this.detectEvictedFragments(e11, o3, s2, i10, r10);
      }), n2.loaded = null;
      let o2 = Object.keys(n2.range);
      if (o2.length) {
        if (this.bufferedEnd(n2, i10), iJ(n2) || this.removeParts(i10.sn - 1, i10.type), !r10) {
          let e11 = Math.min(4e-3, i10.duration);
          o2.some((t11) => {
            var r11;
            let s3 = null == (r11 = n2.range[t11]) ? void 0 : r11.time, a3 = 0 === s3.length || 1 === s3.length && s3[0].endPTS - s3[0].startPTS < e11;
            return a3 && this.addAsGap(i10), a3;
          });
        }
      } else
        this.removeFragment(i10);
    }
    addAsGap(e10) {
      e10.gap = true, this.removeFragment(e10), this.fragBuffered(e10, true);
    }
    bufferedEnd(e10, t10) {
      e10.buffered = true, (e10.body.endList = t10.endList || e10.body.endList) && !t10.gap && (this.endListFragments[e10.body.type] = e10);
    }
    removeParts(e10, t10) {
      let i10 = this.activePartLists[t10];
      i10 && (this.activePartLists[t10] = i1(i10, (t11) => t11.fragment.sn >= e10));
    }
    fragBuffered(e10, t10) {
      let i10 = i0(e10), r10 = this.fragments[i10];
      return !r10 && t10 && (r10 = this.fragments[i10] = { body: e10, appendedPTS: null, loaded: null, buffered: false, range: /* @__PURE__ */ Object.create(null) }, e10.gap && (this.hasGaps = true)), r10 && (r10.loaded = null, this.bufferedEnd(r10, e10)), r10;
    }
    getBufferedTimes(e10, t10, i10, r10) {
      let s2 = { time: [], partial: i10 }, a2 = e10.start, n2 = e10.end, l2 = e10.minEndPTS || n2, o2 = e10.maxStartPTS || a2;
      for (let e11 = 0; e11 < r10.length; e11++) {
        let t11 = r10.start(e11) - this.bufferPadding, i11 = r10.end(e11) + this.bufferPadding;
        if (o2 >= t11 && l2 <= i11) {
          s2.time.push({ startPTS: Math.max(a2, r10.start(e11)), endPTS: Math.min(n2, r10.end(e11)) });
          break;
        }
        if (a2 < i11 && n2 > t11) {
          let t12 = Math.max(a2, r10.start(e11)), i12 = Math.min(n2, r10.end(e11));
          i12 > t12 && (s2.partial = true, s2.time.push({ startPTS: t12, endPTS: i12 }));
        } else if (n2 <= t11)
          break;
      }
      return s2;
    }
    getPartialFragment(e10) {
      let t10, i10, r10, s2 = null, a2 = 0, { bufferPadding: n2, fragments: l2 } = this;
      return Object.keys(l2).forEach((o2) => {
        let h2 = l2[o2];
        h2 && iJ(h2) && (i10 = h2.body.start - n2, r10 = h2.body.end + n2, e10 >= i10 && e10 <= r10 && a2 <= (t10 = Math.min(e10 - i10, r10 - e10)) && (s2 = h2.body, a2 = t10));
      }), s2;
    }
    isEndListAppended(e10) {
      let t10 = this.endListFragments[e10];
      return void 0 !== t10 && (t10.buffered || iJ(t10));
    }
    getState(e10) {
      let t10 = i0(e10), i10 = this.fragments[t10];
      if (i10)
        if (!i10.buffered)
          return iz;
        else if (iJ(i10))
          return iQ;
        else
          return "OK";
      return iX;
    }
    isTimeBuffered(e10, t10, i10) {
      let r10, s2;
      for (let a2 = 0; a2 < i10.length; a2++) {
        if (r10 = i10.start(a2) - this.bufferPadding, s2 = i10.end(a2) + this.bufferPadding, e10 >= r10 && t10 <= s2)
          return true;
        if (t10 <= r10)
          break;
      }
      return false;
    }
    onManifestLoading() {
      this.removeAllFragments();
    }
    onFragLoaded(e10, t10) {
      if (!B(t10.frag) || t10.frag.bitrateTest)
        return;
      let i10 = t10.frag, r10 = t10.part ? null : t10, s2 = i0(i10);
      this.fragments[s2] = { body: i10, appendedPTS: null, loaded: r10, buffered: false, range: /* @__PURE__ */ Object.create(null) };
    }
    onBufferAppended(e10, t10) {
      let { frag: i10, part: r10, timeRanges: s2 } = t10;
      if (!B(i10))
        return;
      let a2 = i10.type;
      if (r10) {
        let e11 = this.activePartLists[a2];
        e11 || (this.activePartLists[a2] = e11 = []), e11.push(r10);
      }
      this.timeRanges = s2;
    }
    onFragBuffered(e10, t10) {
      this.detectPartialFragments(t10);
    }
    hasFragment(e10) {
      let t10 = i0(e10);
      return !!this.fragments[t10];
    }
    hasFragments(e10) {
      let { fragments: t10 } = this, i10 = Object.keys(t10);
      if (!e10)
        return i10.length > 0;
      for (let r10 = i10.length; r10--; ) {
        let s2 = t10[i10[r10]];
        if ((null == s2 ? void 0 : s2.body.type) === e10)
          return true;
      }
      return false;
    }
    hasParts(e10) {
      var t10;
      return !!(null != (t10 = this.activePartLists[e10]) && t10.length);
    }
    getBackBufferEvictionEnd(e10, t10, i10) {
      let { fragments: r10 } = this, s2 = 0, a2 = 0, n2 = Object.keys(r10);
      for (let l2 = 0; l2 < n2.length; l2++) {
        let o2 = r10[n2[l2]];
        if (!o2 || !o2.buffered || o2.body.type !== t10)
          continue;
        let h2 = o2.body;
        if (h2.gap)
          return 0;
        let d2 = h2.hasStats && h2.stats.loaded || h2.byteLength || h2.bitrate && 8 * h2.bitrate * h2.duration;
        if (h2.end <= e10 && d2 && (s2 += d2, a2 = Math.max(a2, h2.end), s2 >= i10))
          return a2;
      }
      return a2 > 0 ? a2 : 0;
    }
    removeFragmentsInRange(e10, t10, i10, r10, s2) {
      (!r10 || this.hasGaps) && Object.keys(this.fragments).forEach((a2) => {
        let n2 = this.fragments[a2];
        if (!n2)
          return;
        let l2 = n2.body;
        l2.type === i10 && (!r10 || l2.gap) && l2.start < t10 && l2.end > e10 && (n2.buffered || s2) && this.removeFragment(l2);
      });
    }
    removeFragment(e10) {
      let t10 = i0(e10);
      e10.clearElementaryStreamInfo();
      let i10 = this.activePartLists[e10.type];
      if (i10) {
        let t11 = e10.sn;
        this.activePartLists[e10.type] = i1(i10, (e11) => e11.fragment.sn !== t11);
      }
      delete this.fragments[t10], e10.endList && delete this.endListFragments[e10.type];
    }
    gapFragments() {
      return this.hasGaps ? Object.keys(this.fragments).map((e10) => {
        var t10;
        return null == (t10 = this.fragments[e10]) ? void 0 : t10.body;
      }).filter((e10) => !!(null != e10 && e10.gap)) : [];
    }
    removeAllFragments() {
      var e10;
      this.fragments = /* @__PURE__ */ Object.create(null), this.endListFragments = /* @__PURE__ */ Object.create(null), this.activePartLists = /* @__PURE__ */ Object.create(null), this.hasGaps = false;
      let t10 = null == (e10 = this.hls) || null == (e10 = e10.latestLevelDetails) ? void 0 : e10.partList;
      t10 && t10.forEach((e11) => e11.clearElementaryStreamInfo());
    }
  }
  function iJ(e10) {
    var t10, i10, r10, s2;
    return e10.buffered && !!(e10.body.gap || null != (t10 = e10.range.video) && t10.partial || null != (i10 = e10.range.audio) && i10.partial || null != (r10 = e10.range.audiovideo) && r10.partial || null != (s2 = e10.range.subs) && s2.partial);
  }
  function i0(e10) {
    return `${e10.type}_${e10.level}_${e10.sn}`;
  }
  function i1(e10, t10) {
    return e10.filter((e11) => {
      let i10 = t10(e11);
      return i10 || e11.clearElementaryStreamInfo(), i10;
    });
  }
  class i2 {
    constructor(e10, t10, i10) {
      this.subtle = void 0, this.aesIV = void 0, this.aesMode = void 0, this.subtle = e10, this.aesIV = t10, this.aesMode = i10;
    }
    decrypt(e10, t10) {
      switch (this.aesMode) {
        case 0:
          return this.subtle.decrypt({ name: "AES-CBC", iv: this.aesIV }, t10, e10);
        case 1:
          return this.subtle.decrypt({ name: "AES-CTR", counter: this.aesIV, length: 64 }, t10, e10);
        default:
          throw Error(`[AESCrypto] invalid aes mode ${this.aesMode}`);
      }
    }
  }
  class i3 {
    constructor() {
      this.rcon = [0, 1, 2, 4, 8, 16, 32, 64, 128, 27, 54], this.subMix = [new Uint32Array(256), new Uint32Array(256), new Uint32Array(256), new Uint32Array(256)], this.invSubMix = [new Uint32Array(256), new Uint32Array(256), new Uint32Array(256), new Uint32Array(256)], this.sBox = new Uint32Array(256), this.invSBox = new Uint32Array(256), this.key = new Uint32Array(0), this.ksRows = 0, this.keySize = 0, this.keySchedule = void 0, this.invKeySchedule = void 0, this.initTable();
    }
    uint8ArrayToUint32Array_(e10) {
      let t10 = new DataView(e10), i10 = new Uint32Array(4);
      for (let e11 = 0; e11 < 4; e11++)
        i10[e11] = t10.getUint32(4 * e11);
      return i10;
    }
    initTable() {
      let e10 = this.sBox, t10 = this.invSBox, i10 = this.subMix, r10 = i10[0], s2 = i10[1], a2 = i10[2], n2 = i10[3], l2 = this.invSubMix, o2 = l2[0], h2 = l2[1], d2 = l2[2], u2 = l2[3], f2 = new Uint32Array(256), c2 = 0, g2 = 0, m2 = 0;
      for (m2 = 0; m2 < 256; m2++)
        m2 < 128 ? f2[m2] = m2 << 1 : f2[m2] = m2 << 1 ^ 283;
      for (m2 = 0; m2 < 256; m2++) {
        let i11 = g2 ^ g2 << 1 ^ g2 << 2 ^ g2 << 3 ^ g2 << 4;
        i11 = i11 >>> 8 ^ 255 & i11 ^ 99, e10[c2] = i11, t10[i11] = c2;
        let l3 = f2[c2], m3 = f2[l3], p2 = f2[m3], v2 = 257 * f2[i11] ^ 16843008 * i11;
        r10[c2] = v2 << 24 | v2 >>> 8, s2[c2] = v2 << 16 | v2 >>> 16, a2[c2] = v2 << 8 | v2 >>> 24, n2[c2] = v2, v2 = 16843009 * p2 ^ 65537 * m3 ^ 257 * l3 ^ 16843008 * c2, o2[i11] = v2 << 24 | v2 >>> 8, h2[i11] = v2 << 16 | v2 >>> 16, d2[i11] = v2 << 8 | v2 >>> 24, u2[i11] = v2, c2 ? (c2 = l3 ^ f2[f2[f2[p2 ^ l3]]], g2 ^= f2[f2[g2]]) : c2 = g2 = 1;
      }
    }
    expandKey(e10) {
      let t10, i10, r10, s2, a2 = this.uint8ArrayToUint32Array_(e10), n2 = true, l2 = 0;
      for (; l2 < a2.length && n2; )
        n2 = a2[l2] === this.key[l2], l2++;
      if (n2)
        return;
      this.key = a2;
      let o2 = this.keySize = a2.length;
      if (4 !== o2 && 6 !== o2 && 8 !== o2)
        throw Error("Invalid aes key size=" + o2);
      let h2 = this.ksRows = (o2 + 6 + 1) * 4, d2 = this.keySchedule = new Uint32Array(h2), u2 = this.invKeySchedule = new Uint32Array(h2), f2 = this.sBox, c2 = this.rcon, g2 = this.invSubMix, m2 = g2[0], p2 = g2[1], v2 = g2[2], E2 = g2[3];
      for (t10 = 0; t10 < h2; t10++) {
        if (t10 < o2) {
          r10 = d2[t10] = a2[t10];
          continue;
        }
        s2 = r10, t10 % o2 == 0 ? s2 = (f2[(s2 = s2 << 8 | s2 >>> 24) >>> 24] << 24 | f2[s2 >>> 16 & 255] << 16 | f2[s2 >>> 8 & 255] << 8 | f2[255 & s2]) ^ c2[t10 / o2 | 0] << 24 : o2 > 6 && t10 % o2 == 4 && (s2 = f2[s2 >>> 24] << 24 | f2[s2 >>> 16 & 255] << 16 | f2[s2 >>> 8 & 255] << 8 | f2[255 & s2]), d2[t10] = r10 = (d2[t10 - o2] ^ s2) >>> 0;
      }
      for (i10 = 0; i10 < h2; i10++)
        t10 = h2 - i10, s2 = 3 & i10 ? d2[t10] : d2[t10 - 4], i10 < 4 || t10 <= 4 ? u2[i10] = s2 : u2[i10] = m2[f2[s2 >>> 24]] ^ p2[f2[s2 >>> 16 & 255]] ^ v2[f2[s2 >>> 8 & 255]] ^ E2[f2[255 & s2]], u2[i10] = u2[i10] >>> 0;
    }
    networkToHostOrderSwap(e10) {
      return e10 << 24 | (65280 & e10) << 8 | (16711680 & e10) >> 8 | e10 >>> 24;
    }
    decrypt(e10, t10, i10) {
      let r10, s2, a2, n2, l2, o2, h2, d2, u2, f2, c2, g2, m2, p2, v2 = this.keySize + 6, E2 = this.invKeySchedule, y2 = this.invSBox, T2 = this.invSubMix, S2 = T2[0], L2 = T2[1], A2 = T2[2], R2 = T2[3], b2 = this.uint8ArrayToUint32Array_(i10), D2 = b2[0], _2 = b2[1], k2 = b2[2], I2 = b2[3], x2 = new Int32Array(e10), C2 = new Int32Array(x2.length), P2 = this.networkToHostOrderSwap;
      for (; t10 < x2.length; ) {
        for (u2 = P2(x2[t10]), f2 = P2(x2[t10 + 1]), c2 = P2(x2[t10 + 2]), g2 = P2(x2[t10 + 3]), l2 = u2 ^ E2[0], o2 = g2 ^ E2[1], h2 = c2 ^ E2[2], d2 = f2 ^ E2[3], m2 = 4, p2 = 1; p2 < v2; p2++)
          r10 = S2[l2 >>> 24] ^ L2[o2 >> 16 & 255] ^ A2[h2 >> 8 & 255] ^ R2[255 & d2] ^ E2[m2], s2 = S2[o2 >>> 24] ^ L2[h2 >> 16 & 255] ^ A2[d2 >> 8 & 255] ^ R2[255 & l2] ^ E2[m2 + 1], a2 = S2[h2 >>> 24] ^ L2[d2 >> 16 & 255] ^ A2[l2 >> 8 & 255] ^ R2[255 & o2] ^ E2[m2 + 2], n2 = S2[d2 >>> 24] ^ L2[l2 >> 16 & 255] ^ A2[o2 >> 8 & 255] ^ R2[255 & h2] ^ E2[m2 + 3], l2 = r10, o2 = s2, h2 = a2, d2 = n2, m2 += 4;
        r10 = y2[l2 >>> 24] << 24 ^ y2[o2 >> 16 & 255] << 16 ^ y2[h2 >> 8 & 255] << 8 ^ y2[255 & d2] ^ E2[m2], s2 = y2[o2 >>> 24] << 24 ^ y2[h2 >> 16 & 255] << 16 ^ y2[d2 >> 8 & 255] << 8 ^ y2[255 & l2] ^ E2[m2 + 1], a2 = y2[h2 >>> 24] << 24 ^ y2[d2 >> 16 & 255] << 16 ^ y2[l2 >> 8 & 255] << 8 ^ y2[255 & o2] ^ E2[m2 + 2], n2 = y2[d2 >>> 24] << 24 ^ y2[l2 >> 16 & 255] << 16 ^ y2[o2 >> 8 & 255] << 8 ^ y2[255 & h2] ^ E2[m2 + 3], C2[t10] = P2(r10 ^ D2), C2[t10 + 1] = P2(n2 ^ _2), C2[t10 + 2] = P2(a2 ^ k2), C2[t10 + 3] = P2(s2 ^ I2), D2 = u2, _2 = f2, k2 = c2, I2 = g2, t10 += 4;
      }
      return C2.buffer;
    }
  }
  class i4 {
    constructor(e10, t10, i10) {
      this.subtle = void 0, this.key = void 0, this.aesMode = void 0, this.subtle = e10, this.key = t10, this.aesMode = i10;
    }
    expandKey() {
      let e10 = function(e11) {
        switch (e11) {
          case 0:
            return "AES-CBC";
          case 1:
            return "AES-CTR";
          default:
            throw Error(`[FastAESKey] invalid aes mode ${e11}`);
        }
      }(this.aesMode);
      return this.subtle.importKey("raw", this.key, { name: e10 }, false, ["encrypt", "decrypt"]);
    }
  }
  class i5 {
    constructor(e10, t10) {
      if (this.logEnabled = true, this.decryptRange = void 0, this.subtle = null, this.softwareDecrypter = null, this.key = null, this.fastAesKey = null, this.remainderData = null, this.currentIV = null, this.currentResult = null, this.useSoftware = void 0, this.enableSoftwareAES = void 0, this.enableSoftwareAES = e10.enableSoftwareAES, true !== t10)
        try {
          let e11 = self.crypto;
          e11 && (this.subtle = e11.subtle || e11.webkitSubtle);
        } catch (e11) {
        }
      this.useSoftware = !this.subtle;
    }
    destroy() {
      this.subtle = null, this.softwareDecrypter = null, this.key = null, this.fastAesKey = null, this.remainderData = null, this.currentIV = null, this.currentResult = null;
    }
    isSync() {
      return this.useSoftware;
    }
    flush() {
      let e10, t10, { currentResult: i10, remainderData: r10 } = this;
      if (!i10 || r10)
        return this.reset(), null;
      let s2 = new Uint8Array(i10);
      this.reset();
      let a2 = this.decryptRange;
      return a2 ? 0 === a2.start && a2.end >= s2.length ? s2 : s2.slice(a2.start, a2.end) : (t10 = (e10 = s2.byteLength) && new DataView(s2.buffer).getUint8(e10 - 1)) ? s2.slice(0, e10 - t10) : s2;
    }
    reset() {
      this.currentResult = null, this.currentIV = null, this.remainderData = null, this.softwareDecrypter && (this.softwareDecrypter = null);
    }
    decrypt(e10, t10, i10, r10, s2) {
      return (this.decryptRange = s2, this.useSoftware || s2) ? new Promise((s3, a2) => {
        let n2 = ArrayBuffer.isView(e10) ? e10 : new Uint8Array(e10);
        this.softwareDecrypt(n2, t10, i10, r10);
        let l2 = this.flush();
        l2 ? s3(l2.buffer) : a2(Error("[softwareDecrypt] Failed to decrypt data"));
      }) : this.webCryptoDecrypt(new Uint8Array(e10), t10, i10, r10);
    }
    softwareDecrypt(e10, t10, i10, r10) {
      let { currentIV: s2, currentResult: a2, remainderData: n2 } = this;
      if (0 !== r10 || 16 !== t10.byteLength)
        return eh.warn("SoftwareDecrypt: can only handle AES-128-CBC"), null;
      this.logOnce("JS AES decrypt"), n2 && (e10 = tE(n2, e10), this.remainderData = null);
      let l2 = this.getValidChunk(e10);
      if (!l2.length)
        return null;
      s2 && (i10 = s2);
      let o2 = this.softwareDecrypter;
      return (o2 || (o2 = this.softwareDecrypter = new i3()), o2.expandKey(t10), this.currentResult = o2.decrypt(l2.buffer, 0, i10), this.currentIV = l2.slice(-16).buffer, a2) ? a2 : null;
    }
    webCryptoDecrypt(e10, t10, i10, r10) {
      if (this.key !== t10 || !this.fastAesKey) {
        if (!this.subtle)
          return Promise.resolve(this.onWebCryptoError(e10, t10, i10, r10));
        this.key = t10, this.fastAesKey = new i4(this.subtle, t10, r10);
      }
      return this.fastAesKey.expandKey().then((t11) => this.subtle ? (this.logOnce("WebCrypto AES decrypt"), new i2(this.subtle, new Uint8Array(i10), r10).decrypt(e10.buffer, t11)) : Promise.reject(Error("web crypto not initialized"))).catch((s2) => (eh.warn(`[decrypter]: WebCrypto Error, disable WebCrypto API, ${s2.name}: ${s2.message}`), this.onWebCryptoError(e10, t10, i10, r10)));
    }
    onWebCryptoError(e10, t10, i10, r10) {
      let s2 = this.enableSoftwareAES;
      if (s2) {
        this.useSoftware = true, this.logEnabled = true, this.softwareDecrypt(e10, t10, i10, r10);
        let s3 = this.flush();
        if (s3)
          return s3.buffer;
      }
      throw Error("WebCrypto" + (s2 ? " and softwareDecrypt" : "") + ": failed to decrypt data");
    }
    getValidChunk(e10) {
      let t10 = e10, i10 = e10.length - e10.length % 16;
      return i10 !== e10.length && (t10 = e10.slice(0, i10), this.remainderData = e10.slice(i10)), t10;
    }
    logOnce(e10) {
      this.logEnabled && (eh.log(`[decrypter]: ${e10}`), this.logEnabled = false);
    }
  }
  class i8 {
    constructor(e10) {
      this.config = void 0, this.loader = null, this.partLoadTimeout = -1, this.config = e10;
    }
    destroy() {
      this.loader && (this.loader.destroy(), this.loader = null);
    }
    abort() {
      this.loader && this.loader.abort();
    }
    load(e10, t10, i10, r10) {
      let s2 = e10.url;
      if (!s2)
        return Promise.reject(new re({ type: u.NETWORK_ERROR, details: f.FRAG_LOAD_ERROR, fatal: false, frag: e10, error: Error(`Fragment does not have a ${s2 ? "part list" : "url"}`), networkDetails: null }));
      this.abort();
      let a2 = this.config, n2 = a2.fLoader, l2 = a2.loader;
      return new Promise((o2, h2) => {
        if (this.loader && this.loader.destroy(), e10.gap)
          if (e10.tagList.some((e11) => "GAP" === e11[0]))
            return void h2(i7(e10));
          else
            e10.gap = false;
        let d2 = this.loader = n2 ? new n2(a2) : new l2(a2), c2 = i6(e10, null, t10);
        e10.loader = d2;
        let g2 = Z(a2.fragLoadPolicy.default), m2 = { loadPolicy: g2, timeout: g2.maxLoadTimeMs, maxRetry: 0, retryDelay: 0, maxRetryDelay: 0, highWaterMark: "initSegment" === e10.sn ? 1 / 0 : 131072 };
        d2.stats.retry = e10.stats.retry, e10.stats = d2.stats;
        let p2 = { onSuccess: (t11, i11, r11, s3) => {
          this.resetLoader(e10, d2);
          let a3 = t11.data;
          r11.resetIV && e10.decryptdata && (e10.decryptdata.iv = new Uint8Array(a3.slice(0, 16)), a3 = a3.slice(16)), o2({ frag: e10, part: null, payload: a3, networkDetails: s3 });
        }, onError: (t11, i11, r11, a3) => {
          this.resetLoader(e10, d2), h2(new re({ type: u.NETWORK_ERROR, details: f.FRAG_LOAD_ERROR, fatal: false, frag: e10, response: j({ url: s2, data: void 0 }, t11), error: Error(`HTTP Error ${t11.code} ${t11.text}`), networkDetails: r11, stats: a3 }));
        }, onAbort: (t11, i11, r11) => {
          this.resetLoader(e10, d2), h2(new re({ type: u.NETWORK_ERROR, details: f.INTERNAL_ABORTED, fatal: false, frag: e10, error: Error("Aborted"), networkDetails: r11, stats: t11 }));
        }, onTimeout: (t11, i11, r11) => {
          this.resetLoader(e10, d2), h2(new re({ type: u.NETWORK_ERROR, details: f.FRAG_LOAD_TIMEOUT, fatal: false, frag: e10, error: Error(`Timeout after ${m2.timeout}ms`), networkDetails: r11, stats: t11 }));
        } };
        if (i10) {
          let t11 = this.gateProgress(i10, r10);
          p2.onProgress = (i11, r11, s3, a3) => t11({ frag: e10, part: null, payload: s3, networkDetails: a3 });
        }
        d2.load(c2, m2, p2);
      });
    }
    gateProgress(e10, t10) {
      let i10 = e10;
      if (t10) {
        let r10 = [], s2 = false;
        t10.then(() => {
          s2 = true, r10.forEach((t11) => e10(t11)), r10.length = 0;
        }).catch(() => {
        }), i10 = (t11) => {
          s2 ? e10(t11) : r10.push(t11);
        };
      }
      return i10;
    }
    loadPart(e10, t10, i10) {
      this.abort();
      let r10 = this.config, s2 = r10.fLoader, a2 = r10.loader;
      return new Promise((n2, l2) => {
        if (this.loader && this.loader.destroy(), e10.gap || t10.gap)
          return void l2(i7(e10, t10));
        let o2 = this.loader = s2 ? new s2(r10) : new a2(r10), h2 = i6(e10, t10);
        e10.loader = o2;
        let d2 = Z(r10.fragLoadPolicy.default), c2 = { loadPolicy: d2, timeout: d2.maxLoadTimeMs, maxRetry: 0, retryDelay: 0, maxRetryDelay: 0, highWaterMark: 131072 };
        t10.stats = o2.stats, o2.load(h2, c2, { onSuccess: (r11, s3, a3, l3) => {
          this.resetLoader(e10, o2), this.updateStatsFromPart(e10, t10);
          let h3 = { frag: e10, part: t10, payload: r11.data, networkDetails: l3 };
          i10(h3), n2(h3);
        }, onError: (i11, r11, s3, a3) => {
          this.resetLoader(e10, o2), l2(new re({ type: u.NETWORK_ERROR, details: f.FRAG_LOAD_ERROR, fatal: false, frag: e10, part: t10, response: j({ url: h2.url, data: void 0 }, i11), error: Error(`HTTP Error ${i11.code} ${i11.text}`), networkDetails: s3, stats: a3 }));
        }, onAbort: (i11, r11, s3) => {
          e10.stats.aborted = t10.stats.aborted, this.resetLoader(e10, o2), l2(new re({ type: u.NETWORK_ERROR, details: f.INTERNAL_ABORTED, fatal: false, frag: e10, part: t10, error: Error("Aborted"), networkDetails: s3, stats: i11 }));
        }, onTimeout: (i11, r11, s3) => {
          this.resetLoader(e10, o2), l2(new re({ type: u.NETWORK_ERROR, details: f.FRAG_LOAD_TIMEOUT, fatal: false, frag: e10, part: t10, error: Error(`Timeout after ${c2.timeout}ms`), networkDetails: s3, stats: i11 }));
        } });
      });
    }
    updateStatsFromPart(e10, t10) {
      let i10 = e10.stats, r10 = t10.stats, s2 = r10.total;
      if (i10.loaded += r10.loaded, s2) {
        let r11 = Math.round(e10.duration / t10.duration), a3 = Math.min(Math.round(i10.loaded / s2), r11), n3 = (r11 - a3) * Math.round(i10.loaded / a3);
        i10.total = i10.loaded + n3;
      } else
        i10.total = Math.max(i10.loaded, i10.total);
      let a2 = i10.loading, n2 = r10.loading;
      a2.start ? a2.first += n2.first - n2.start : (a2.start = n2.start, a2.first = n2.first), a2.end = n2.end;
    }
    resetLoader(e10, t10) {
      e10.loader = null, e10.url = null, this.loader === t10 && (self.clearTimeout(this.partLoadTimeout), this.loader = null), t10.destroy();
    }
  }
  function i6(e10) {
    let t10 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, i10 = arguments.length > 2 ? arguments[2] : void 0, r10 = t10 || e10, s2 = { type: M.MEDIA_FRAGMENT, frag: e10, part: t10, responseType: "arraybuffer", url: r10.url, headers: {}, rangeStart: 0, rangeEnd: 0 }, a2 = i9(e10, t10, i10);
    return a2.resetIV && (s2.resetIV = true), a2.byteRange && (s2.rangeStart = a2.byteRange.start, s2.rangeEnd = a2.byteRange.end), s2;
  }
  function i9(e10) {
    let t10 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, i10 = arguments.length > 2 ? arguments[2] : void 0, r10 = {}, s2 = t10 || e10, a2 = s2.byteRangeStartOffset, n2 = s2.byteRangeEndOffset;
    if (o(a2) && o(n2)) {
      var l2, h2;
      if (("initSegment" === e10.sn || i10) && ("AES-128" === (h2 = null == (l2 = e10.decryptdata) ? void 0 : l2.method) || "AES-256" === h2)) {
        let e11 = 16 * Math.floor(a2 / 16), t11 = 16 * Math.ceil(n2 / 16);
        r10.decryptRange = { start: a2 - e11, end: n2 - e11 }, e11 >= 16 && (r10.resetIV = true, e11 -= 16), r10.byteRange = { start: e11, end: t11 };
      } else
        r10.byteRange = { start: a2, end: n2 };
    }
    return r10;
  }
  function i7(e10, t10) {
    let i10 = Error(`GAP ${e10.gap ? "tag" : "attribute"} found`), r10 = { type: u.MEDIA_ERROR, details: f.FRAG_GAP, fatal: false, frag: e10, error: i10, networkDetails: null };
    return t10 && (r10.part = t10), (t10 || e10).stats.aborted = true, new re(r10);
  }
  class re extends Error {
    constructor(e10) {
      super(e10.error.message), this.data = void 0, this.data = e10;
    }
  }
  class rt extends es {
    constructor(e10, t10) {
      super(e10, t10), this._boundTick = void 0, this._tickTimer = null, this._tickInterval = null, this._tickCallCount = 0, this._boundTick = this.tick.bind(this);
    }
    destroy() {
      this.onHandlerDestroying(), this.onHandlerDestroyed();
    }
    onHandlerDestroying() {
      this.clearNextTick(), this.clearInterval();
    }
    onHandlerDestroyed() {
    }
    hasInterval() {
      return !!this._tickInterval;
    }
    hasNextTick() {
      return !!this._tickTimer;
    }
    setInterval(e10) {
      return !this._tickInterval && (this._tickCallCount = 0, this._tickInterval = self.setInterval(this._boundTick, e10), true);
    }
    clearInterval() {
      return !!this._tickInterval && (self.clearInterval(this._tickInterval), this._tickInterval = null, true);
    }
    clearNextTick() {
      return !!this._tickTimer && (self.clearTimeout(this._tickTimer), this._tickTimer = null, true);
    }
    tick() {
      this._tickCallCount++, 1 === this._tickCallCount ? (this.doTick(), this._tickCallCount > 1 && this.tickImmediate()) : this.log(`possible exception thrown in task-loop (${this.constructor.name}.doTick)`), this._tickCallCount = 0;
    }
    tickImmediate() {
      this.clearNextTick(), this._tickTimer = self.setTimeout(this._boundTick, 0);
    }
    doTick() {
    }
  }
  class ri {
    constructor(e10, t10, i10, r10 = 0, s2 = -1, a2 = false, n2, l2, o2) {
      this.level = void 0, this.sn = void 0, this.part = void 0, this.id = void 0, this.size = void 0, this.partial = void 0, this.iframe = void 0, this.duration = void 0, this.decryptRange = void 0, this.transmuxing = rr(), this.buffering = { audio: rr(), video: rr(), audiovideo: rr() }, this.level = e10, this.sn = t10, this.id = i10, this.size = r10, this.part = s2, this.partial = a2, this.duration = n2 || 0, this.decryptRange = o2, this.iframe = l2 || false;
    }
  }
  function rr() {
    return { start: 0, executeStart: 0, executeEnd: 0, end: 0 };
  }
  function rs(e10, t10) {
    for (let r10 = 0, s2 = e10.length; r10 < s2; r10++) {
      var i10;
      if ((null == (i10 = e10[r10]) ? void 0 : i10.cc) === t10)
        return e10[r10];
    }
    return null;
  }
  function ra(e10, t10) {
    let i10 = e10.start + t10;
    e10.setStart(i10);
  }
  function rn(e10, t10) {
    let i10 = t10.fragments;
    for (let t11 = 0, r10 = i10.length; t11 < r10; t11++)
      ra(i10[t11], e10);
    t10.fragmentHint && ra(t10.fragmentHint, e10), t10.alignedSliding = true;
  }
  let rl = "STOPPED", ro = "IDLE", rh = "KEY_LOADING", rd = "FRAG_LOADING", ru = "FRAG_LOADING_WAITING_RETRY", rf = "PARSING", rc = "PARSED", rg = "ENDED", rm = "ERROR", rp = "WAITING_LEVEL";
  class rv extends rt {
    constructor(e10, t10, i10, r10, s2) {
      super(r10, e10.logger), this.hls = void 0, this.fragPrevious = null, this.fragCurrent = null, this.fragPlaying = null, this.fragmentTracker = void 0, this.transmuxer = null, this._state = rl, this.playlistType = void 0, this.media = null, this.mediaBuffer = null, this.config = void 0, this.bitrateTest = false, this.lastCurrentTime = 0, this.nextLoadPosition = 0, this.startPosition = -1, this.startTimeOffset = null, this.retryDate = 0, this.levels = null, this.fragmentLoader = void 0, this.initFragmentLoader = void 0, this.keyLoader = void 0, this.levelLastLoaded = null, this.startFragRequested = false, this.decrypter = void 0, this.initPTS = [], this.buffering = true, this.loadingParts = false, this.loopSn = void 0, this.onMediaSeeking = () => {
        let { config: e11, fragCurrent: t11, media: i11, mediaBuffer: r11, state: s3 } = this, a2 = i11 ? i11.currentTime : 0, n2 = iw.bufferInfo(r11 || i11, a2, e11.maxBufferHole), l2 = n2.len;
        if (this.log(`Media seeking to ${a2}, state: ${s3}, ${!l2 ? "out of" : "in"} buffer`), this.state === rg)
          this.resetLoadingState();
        else if (t11) {
          let i12 = e11.maxFragLookUpTolerance, r12 = t11.start - i12, s4 = t11.start + t11.duration + i12;
          if (!l2 || s4 < n2.start || r12 > n2.end) {
            let e12 = a2 < r12, i13 = a2 > s4;
            (e12 || i13) && (t11.loader && (i13 || !this.isFragmentNearlyDownloaded(t11)) ? (this.log(`Cancelling fragment load for seek (sn: ${t11.sn}) - ${e12 ? "backward" : "forward"} seek`), t11.abortRequests(), this.resetLoadingState()) : this.fragPrevious = null);
          }
        }
        if (i11) {
          var o2;
          if (null != (o2 = this.hls) && o2.hasEnoughToStart && !l2 && a2 !== this.startPosition && this.fragmentTracker.removeFragmentsInRange(a2, 1 / 0, this.playlistType, true), a2 > this.lastCurrentTime && (this.lastCurrentTime = a2), !this.loadingParts) {
            let e12 = Math.max(n2.end, a2), t12 = this.shouldLoadParts(this.getLevelDetails(), e12);
            t12 && (this.log(`LL-Part loading ON after seeking to ${a2} with buffer @${e12}`), this.loadingParts = t12);
          }
        }
        let h2 = !iw.isBuffered(i11, a2);
        (!this.hls.hasEnoughToStart || h2) && (this.log(`Setting ${h2 ? "startPosition" : "nextLoadPosition"} to ${a2} for seek without enough to start`), this.nextLoadPosition = a2, h2 ? this.startPosition = a2 : this.lastCurrentTime = a2), l2 < 1 && this.state === ro && this.tickImmediate();
      }, this.onMediaEnded = () => {
        this.log("setting startPosition to 0 because media ended"), this.startPosition = this.nextLoadPosition = this.lastCurrentTime = 0;
      }, this.playlistType = s2, this.hls = e10, this.fragmentLoader = new i8(e10.config), this.initFragmentLoader = new i8(e10.config), this.keyLoader = i10, this.fragmentTracker = t10, this.config = e10.config, this.decrypter = new i5(e10.config);
    }
    registerListeners() {
      let { hls: e10 } = this;
      e10.on(c.MEDIA_ATTACHED, this.onMediaAttached, this), e10.on(c.MEDIA_DETACHING, this.onMediaDetaching, this), e10.on(c.MANIFEST_LOADING, this.onManifestLoading, this), e10.on(c.MANIFEST_LOADED, this.onManifestLoaded, this), e10.on(c.ERROR, this.onError, this);
    }
    unregisterListeners() {
      let { hls: e10 } = this;
      e10.off(c.MEDIA_ATTACHED, this.onMediaAttached, this), e10.off(c.MEDIA_DETACHING, this.onMediaDetaching, this), e10.off(c.MANIFEST_LOADING, this.onManifestLoading, this), e10.off(c.MANIFEST_LOADED, this.onManifestLoaded, this), e10.off(c.ERROR, this.onError, this);
    }
    doTick() {
    }
    onTickEnd() {
      let { media: e10 } = this;
      null != e10 && e10.readyState && false === e10.seeking && (this.lastCurrentTime = e10.currentTime);
    }
    startLoad(e10) {
    }
    stopLoad() {
      if (this.state === rl)
        return;
      this.fragmentLoader.abort(), this.initFragmentLoader.abort(), this.keyLoader.abort(this.playlistType);
      let e10 = this.fragCurrent;
      null != e10 && e10.loader && (e10.abortRequests(), this.fragmentTracker.removeFragment(e10)), this.resetTransmuxer(), this.fragCurrent = null, this.fragPrevious = null, this.clearInterval(), this.clearNextTick(), this.state = rl;
    }
    get startPositionValue() {
      let { nextLoadPosition: e10, startPosition: t10 } = this;
      if (-1 === t10 && e10) {
        let t11 = this.getLevelDetails();
        return null != t11 && t11.live ? (this.hls.liveSyncPosition || t11.fragmentStart) + this.timelineOffset : e10;
      }
      return t10;
    }
    get bufferingEnabled() {
      return this.buffering;
    }
    get backtrackFragment() {
    }
    set backtrackFragment(e10) {
    }
    get couldBacktrack() {
      return false;
    }
    set couldBacktrack(e10) {
    }
    pauseBuffering() {
      this.buffering = false;
    }
    resumeBuffering() {
      this.buffering = true;
    }
    get inFlightFrag() {
      return { frag: this.fragCurrent, state: this.state };
    }
    _streamEnded(e10, t10) {
      if (t10.live || !this.media)
        return false;
      let i10 = e10.end || 0, r10 = this.config.timelineOffset || 0;
      if (i10 <= r10)
        return false;
      let s2 = e10.buffered;
      this.config.maxBufferHole && s2 && s2.length > 1 && (e10 = iw.bufferedInfo(s2, e10.start, 0));
      let a2 = e10.nextStart;
      if (a2 && a2 > r10 && a2 < t10.edge || this.media.currentTime < e10.start)
        return false;
      let n2 = t10.partList;
      if (null != n2 && n2.length) {
        let e11 = n2[n2.length - 1];
        return iw.isBuffered(this.media, e11.start + e11.duration / 2);
      }
      let l2 = t10.fragments[t10.fragments.length - 1];
      return this.fragmentTracker.isEndListAppended(l2.type);
    }
    getLevelDetails() {
      if (this.levels && null !== this.levelLastLoaded)
        return this.levelLastLoaded.details;
    }
    get timelineOffset() {
      let e10 = this.config.timelineOffset;
      if (e10) {
        var t10;
        return (null == (t10 = this.getLevelDetails()) ? void 0 : t10.appliedTimelineOffset) || e10;
      }
      return 0;
    }
    onMediaAttached(e10, t10) {
      let i10 = this.media = this.mediaBuffer = t10.media;
      iF(i10, "seeking", this.onMediaSeeking), iF(i10, "ended", this.onMediaEnded);
      let r10 = this.config;
      this.levels && r10.autoStartLoad && this.state === rl && this.startLoad(r10.startPosition);
    }
    onMediaDetaching(e10, t10) {
      this.fragPlaying = null;
      let i10 = !!t10.transferMedia, r10 = this.media;
      if (null === r10)
        return;
      if (r10.ended && (this.log("MSE detaching and video ended, reset startPosition"), this.startPosition = this.lastCurrentTime = 0), i$(r10, "seeking", this.onMediaSeeking), i$(r10, "ended", this.onMediaEnded), this.media = this.mediaBuffer = null, this.loopSn = void 0, i10) {
        this.resetLoadingState(), this.resetTransmuxer();
        return;
      }
      this.loadingParts = false;
      let { fragmentTracker: s2 } = this, a2 = s2.gapFragments();
      s2.removeAllFragments(), a2.forEach((e11) => s2.addAsGap(e11)), this.stopLoad();
    }
    onManifestLoading() {
      this.initPTS = [], this.fragPlaying = this.levels = this.levelLastLoaded = this.fragCurrent = null, this.lastCurrentTime = this.nextLoadPosition = 0, this.startPosition = -1, this.startFragRequested = false;
    }
    onError(e10, t10) {
    }
    onManifestLoaded(e10, t10) {
      this.startTimeOffset = t10.startTimeOffset;
    }
    onHandlerDestroying() {
      this.stopLoad(), this.transmuxer && (this.transmuxer.destroy(), this.transmuxer = null), super.onHandlerDestroying(), this.hls = this.onMediaSeeking = this.onMediaEnded = null;
    }
    onHandlerDestroyed() {
      this.state = rl, this.fragmentLoader && this.fragmentLoader.destroy(), this.initFragmentLoader && this.initFragmentLoader.destroy(), this.keyLoader && this.keyLoader.destroy(), this.decrypter && this.decrypter.destroy(), this.hls = this.decrypter = this.keyLoader = null, this.fragmentLoader = this.initFragmentLoader = this.fragmentTracker = null, super.onHandlerDestroyed();
    }
    loadFragment(e10, t10, i10) {
      this.startFragRequested = true, this._loadFragForPlayback(e10, t10, i10);
    }
    _loadFragForPlayback(e10, t10, i10) {
      let r10 = (e11) => {
        let t11 = e11.frag;
        if (this.fragContextChanged(t11)) {
          this.warn(`${t11.type} sn: ${t11.sn}${e11.part ? " part: " + e11.part.index : ""} of ${this.fragInfo(t11, false, e11.part)} was dropped during download.`), this.fragmentTracker.removeFragment(t11);
          return;
        }
        let i11 = ++t11.stats.chunkCount;
        this.log(`load progress ${t11.type} sn: ${t11.sn}${e11.part ? " part: " + e11.part.index : ""} of ${this.fragInfo(t11, false, e11.part)} chunk: ${i11}`), this._handleFragmentLoadProgress(e11);
      };
      this._doFragLoad(e10, t10, i10, r10).then((e11) => {
        if (!e11)
          return;
        let t11 = this.state, i11 = e11.frag;
        if (this.fragContextChanged(i11)) {
          t11 !== rd && (this.fragCurrent || t11 !== rf) || (this.fragmentTracker.removeFragment(i11), this.state = ro);
          return;
        }
        "payload" in e11 && (this.log(`Loaded ${i11.type} sn: ${i11.sn} of ${this.playlistLabel()} ${i11.level} (bytes ${i11.stats.loaded})`), this.hls.trigger(c.FRAG_LOADED, e11)), this._handleFragmentLoadComplete(e11);
      }).catch((t11) => {
        this.state !== rl && this.state !== rm && (this.log(`Frag error ${e10.type} sn:${e10.sn} cc:${e10.cc}: ${(null == t11 ? void 0 : t11.message) || t11}`), this.resetFragmentLoading(e10));
      });
    }
    clearTrackerIfNeeded(e10) {
      var t10;
      let { fragmentTracker: i10 } = this;
      if (i10.getState(e10) === iz) {
        let t11 = e10.type, r10 = this.getFwdBufferInfo(this.mediaBuffer, t11), s2 = Math.max(e10.duration, r10 ? r10.len : this.config.maxBufferLength), a2 = this.backtrackFragment;
        (1 == (a2 ? e10.sn - a2.sn : 0) || this.reduceMaxBufferLength(s2, e10.duration)) && i10.removeFragment(e10);
      } else
        (null == (t10 = this.mediaBuffer) ? void 0 : t10.buffered.length) === 0 ? i10.removeAllFragments() : i10.hasParts(e10.type) && (i10.detectPartialFragments({ frag: e10, part: null, stats: e10.stats, id: e10.type }), i10.getState(e10) === iQ && i10.removeFragment(e10));
    }
    checkLiveUpdate(e10) {
      if (e10.updated && !e10.live) {
        let t10 = this.fragmentTracker, i10 = e10.fragments[e10.fragments.length - 1];
        if (i10.endList && !t10.isEndListAppended(this.playlistType)) {
          let e11 = t10.getPartialFragment(i10.end);
          e11 && (t10.removeFragment(e11), t10.fragBuffered(i10, true));
        }
        t10.detectPartialFragments({ frag: i10, part: null, stats: i10.stats, id: i10.type });
      }
      e10.fragments[0] || (e10.deltaUpdateFailed = true);
    }
    waitForLive(e10) {
      let t10 = e10.details;
      return (null == t10 ? void 0 : t10.live) && "EVENT" !== t10.type && void 0 !== t10.advancedDateTime && (t10.expired || this.loadingParts && t10.partsExpired || t10.misses < 3 && t10.partEnd <= this.getLoadPosition());
    }
    flushMainBuffer(e10, t10) {
      let i10 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      e10 - t10 && this.hls.trigger(c.BUFFER_FLUSHING, { startOffset: e10, endOffset: t10, type: i10 });
    }
    _loadInitSegment(e10) {
      let { hls: t10 } = this;
      return this.initFragmentLoader.abort(), t10.trigger(c.FRAG_LOADING, { frag: e10, targetBufferTime: 0 }), this.initFragmentLoader.load(e10).then((e11) => {
        var t11;
        let i10 = e11.frag;
        if (!this.levels || !G(i10, null == (t11 = this.fragCurrent) ? void 0 : t11.initSegment))
          throw new re({ type: u.NETWORK_ERROR, details: f.INTERNAL_ABORTED, error: Error("init load aborted"), fatal: false, frag: i10, networkDetails: null });
        return e11;
      }).then((e11) => {
        let { frag: i10, payload: r10 } = e11, s2 = i10.decryptdata;
        if (r10 && r10.byteLength > 0 && null != s2 && s2.key && s2.iv && t7(s2.method)) {
          let a2 = self.performance.now(), { decryptRange: n2 } = i9(i10, null, this.iframesOnly);
          return this.decrypter.decrypt(new Uint8Array(r10), s2.key.buffer, s2.iv.buffer, ie(s2.method), n2).catch((e12) => {
            throw t10.trigger(c.ERROR, { type: u.MEDIA_ERROR, details: f.FRAG_DECRYPT_ERROR, fatal: false, error: e12, reason: e12.message, frag: i10 }), this.fragmentLoader.abort(), e12;
          }).then((r11) => {
            let s3 = self.performance.now();
            return t10.trigger(c.FRAG_DECRYPTED, { frag: i10, part: null, payload: r11, stats: { tstart: a2, tdecrypt: s3 } }), e11.payload = r11, this.completeInitSegmentLoad(e11);
          });
        }
        return this.completeInitSegmentLoad(e11);
      });
    }
    completeInitSegmentLoad(e10) {
      let t10 = e10.frag.stats;
      e10.frag.data = new Uint8Array(e10.payload), t10.parsing.start = t10.buffering.start = self.performance.now(), t10.parsing.end = t10.buffering.end = self.performance.now();
    }
    loadInitSegmentIfNeeded(e10) {
      let { initSegment: t10 } = e10;
      if (!this.bitrateTest && B(e10) && t10 && !t10.data) {
        var i10;
        return (t10.encrypted && !(null != (i10 = t10.decryptdata) && i10.key) ? this.keyLoader.load(t10).then(() => this._loadInitSegment(t10)) : this._loadInitSegment(t10)).catch((t11) => {
          if (this.state === rl || this.state === rm)
            throw t11;
          throw "data" in t11 && (this.fragmentLoader.abort(), this.handleFragLoadError(t11, e10)), this.resetFragmentLoading(e10), t11;
        });
      }
    }
    unhandledEncryptionError(e10, t10) {
      var i10, r10;
      let s2 = e10.tracks;
      if (s2 && !t10.encrypted && (null != (i10 = s2.audio) && i10.encrypted || null != (r10 = s2.video) && r10.encrypted) && (!this.config.emeEnabled || !this.keyLoader.emeController)) {
        let e11 = this.media, i11 = Error("EME not supported (light build)");
        return this.warn(i11.message), !!e11 && !e11.mediaKeys && (this.hls.trigger(c.ERROR, { type: u.KEY_SYSTEM_ERROR, details: f.KEY_SYSTEM_NO_KEYS, fatal: true, error: i11, frag: t10 }), this.resetTransmuxer(), true);
      }
      return false;
    }
    fragContextChanged(e10) {
      let { fragCurrent: t10 } = this;
      return !e10 || !G(e10, t10);
    }
    fragBufferedComplete(e10, t10) {
      let i10 = this.mediaBuffer ? this.mediaBuffer : this.media;
      if (this.log(`Buffered ${e10.type} sn: ${e10.sn}${t10 ? " part: " + t10.index : ""} of ${this.fragInfo(e10, false, t10)} > buffer:${i10 ? iN(iw.getBuffered(i10)) : "(detached)"})`), B(e10)) {
        var r10;
        if (e10.type !== O.SUBTITLE) {
          let t11 = e10.elementaryStreams;
          if (!Object.keys(t11).some((e11) => !!t11[e11])) {
            this.state = ro;
            return;
          }
        }
        let i11 = null == (r10 = this.levels) ? void 0 : r10[e10.level];
        null != i11 && i11.fragmentError && (t10 || this.fragmentTracker.getState(e10) !== iQ) && (this.log(`Resetting level fragment error count of ${i11.fragmentError} on frag buffered`), i11.fragmentError = 0, e10.stats.retry = 0);
      }
      this.state = ro;
    }
    _handleFragmentLoadComplete(e10) {
      let { transmuxer: t10 } = this;
      if (!t10)
        return;
      let i10 = e10.frag, { part: r10, partsLoaded: s2 } = e10, a2 = !s2 || 0 === s2.length || s2.some((e11) => !e11), { decryptRange: n2 } = i9(i10, r10), l2 = new ri(i10.level, i10.sn, i10.stats.chunkCount + 1, 0, r10 ? r10.index : -1, !a2, i10.duration, this.iframesOnly, n2);
      this.log(`load complete ${i10.type} sn: ${i10.sn}${r10 ? " part: " + r10.index : ""} of ${this.fragInfo(i10, false, r10)}`), t10.flush(l2);
    }
    _handleFragmentLoadProgress(e10) {
    }
    loadKeyFor(e10, t10, i10) {
      var r10;
      let s2 = null;
      return e10.encrypted && !(null != (r10 = e10.decryptdata) && r10.key) ? (this.log(`Loading key for ${e10.sn} of [${t10.startSN}-${t10.endSN}], ${this.playlistLabel()} ${e10.level}`), this.state = rh, s2 = this.keyLoader.load(e10, i10).then((e11) => {
        if (!this.fragContextChanged(e11.frag))
          return this.hls.trigger(c.KEY_LOADED, e11), this.state === rh && (this.state = ro), e11;
      }), this.hls.trigger(c.KEY_LOADING, { frag: e10 })) : !e10.encrypted && (s2 = this.keyLoader.loadClear(e10, t10.encryptedFragments, this.startFragRequested)) && this.log(`[eme] blocking frag sn: ${e10.sn} load until media-keys acquired`), s2;
    }
    _doFragLoad(e10, t10) {
      var i10, r10;
      let s2, a2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, n2 = arguments.length > 3 ? arguments[3] : void 0;
      this.fragCurrent = e10;
      let l2 = t10.details;
      if (!this.levels || !l2)
        throw Error(`frag load aborted, missing level${l2 ? "" : " detail"}s`);
      let h2 = this.fragPrevious;
      if (!U(e10, h2)) {
        let i11 = this.shouldLoadParts(t10.details, e10.end);
        i11 !== this.loadingParts && (this.log(`LL-Part loading ${i11 ? "ON" : "OFF"} loading sn ${null == h2 ? void 0 : h2.sn}->${e10.sn}`), this.loadingParts = i11);
      }
      if (a2 = Math.max(e10.start, a2 || 0), this.loadingParts) {
        let i11 = l2.partList;
        if (i11 && n2) {
          a2 > l2.fragmentEnd && l2.fragmentHint && (e10 = l2.fragmentHint);
          let r11 = this.getNextPart(i11, e10, a2);
          if (r11 > -1) {
            let s3, o2 = i11[r11];
            if (!U(e10 = this.fragCurrent = o2.fragment, h2) && !this.shouldLoadParts(t10.details, e10.end))
              return this.log(`LL-Part loading OFF @${this.playhead} next part: ${this.fragInfo(e10, false, o2)}`), this.loadingParts = false, Promise.resolve(null);
            if (!this.filterReplacedPrimary(o2, t10.details))
              return Promise.resolve(null);
            let d3 = this.loadKeyFor(e10, l2);
            if (this.fragContextChanged(e10))
              return Promise.resolve(null);
            this.log(`Loading ${e10.type} sn: ${e10.sn} part: ${o2.index} (${r11}/${i11.length - 1}) of ${this.fragInfo(e10, false, o2)} cc: ${e10.cc} [${l2.startSN}-${l2.endSN}], target: ${a2}${o2.byteRange.length ? ` range:${o2.byteRange.join("-")}` : ""}`), this.nextLoadPosition = o2.start + o2.duration, this.state = rd;
            let u3 = this.loadInitSegmentIfNeeded(e10);
            if (d3 || u3) {
              let i12 = !!d3;
              s3 = Promise.all([d3, u3]).then((r12) => {
                let [s4] = r12;
                return i12 && (!s4 || this.fragContextChanged(s4.frag)) ? null : this.doFragPartsLoad(e10, o2, t10, n2);
              }).catch((t11) => this.handleFragLoadError(t11, e10));
            } else
              s3 = this.doFragPartsLoad(e10, o2, t10, n2).catch((t11) => this.handleFragLoadError(t11, e10));
            return (this.hls.trigger(c.FRAG_LOADING, { frag: e10, part: o2, targetBufferTime: a2 }), null === this.fragCurrent) ? Promise.reject(Error("frag load aborted, context changed in FRAG_LOADING parts")) : s3;
          }
          if (!e10.url || this.loadedEndOfParts(i11, a2))
            return Promise.resolve(null);
        }
      }
      if (this.loadingParts)
        this.log(`LL-Part loading OFF after next part miss @${a2} Check buffer at sn: ${e10.sn} loaded parts: ${null == (i10 = l2.partList) ? void 0 : i10.filter((e11) => e11.loaded).map((e11) => `[${e11.start}-${e11.end}]`)}`), this.loadingParts = false;
      else if (!e10.url)
        return Promise.resolve(null);
      if (!this.filterReplacedPrimary(e10, t10.details))
        return Promise.resolve(null);
      let d2 = this.loadInitSegmentIfNeeded(e10), u2 = this.loadKeyFor(e10, l2, d2);
      if (this.fragContextChanged(e10))
        return this.log(`Context changed in KEY_LOADING sn: ${e10.sn} ${e10.relurl} > ${null == (r10 = this.fragCurrent) ? void 0 : r10.relurl}`), null == d2 || d2.catch(() => null), null == u2 || u2.catch(() => null), Promise.resolve(null);
      this.log(`Loading ${e10.type} sn: ${e10.sn} of ${this.fragInfo(e10, false)} cc: ${e10.cc} ${"[" + l2.startSN + "-" + l2.endSN + "]"}, target: ${a2}${e10.byteRange.length ? ` range:${e10.byteRange.join("-")}` : ""}`), o(e10.sn) && !this.bitrateTest && (this.nextLoadPosition = e10.start + e10.duration), this.state = rd;
      let f2 = this.config.progressive && e10.type !== O.SUBTITLE;
      return (s2 = f2 && u2 ? u2.then((t11) => !t11 || this.fragContextChanged(t11.frag) ? null : this.fragmentLoader.load(e10, this.iframesOnly, n2, d2)).catch((t11) => this.handleFragLoadError(t11, e10)) : Promise.all([this.fragmentLoader.load(e10, this.iframesOnly, f2 ? n2 : void 0, f2 ? d2 : void 0), u2, d2]).then((e11) => {
        let [t11] = e11;
        return !f2 && n2 && n2(t11), t11;
      }).catch((t11) => this.handleFragLoadError(t11, e10)), this.hls.trigger(c.FRAG_LOADING, { frag: e10, targetBufferTime: a2 }), null === this.fragCurrent) ? Promise.reject(Error("frag load aborted, context changed in FRAG_LOADING")) : Promise.all([s2, d2]).then((e11) => {
        let [t11] = e11;
        return t11;
      });
    }
    doFragPartsLoad(e10, t10, i10, r10) {
      return new Promise((s2, a2) => {
        var n2;
        let l2 = [], o2 = null == (n2 = i10.details) ? void 0 : n2.partList, h2 = (t11) => {
          this.fragmentLoader.loadPart(e10, t11, r10).then((r11) => {
            l2[t11.index] = r11;
            let a3 = r11.part;
            this.hls.trigger(c.FRAG_LOADED, r11);
            let n3 = ik(i10.details, e10.sn, t11.index + 1) || iI(o2, e10.sn, t11.index + 1);
            if (!n3)
              return s2({ frag: e10, part: a3, partsLoaded: l2 });
            h2(n3);
          }).catch(a2);
        };
        h2(t10);
      });
    }
    handleFragLoadError(e10, t10) {
      if ("data" in e10) {
        let i10 = e10.data;
        i10.details === f.INTERNAL_ABORTED ? this.handleFragLoadAborted(t10, i10.part) : i10.type !== u.KEY_SYSTEM_ERROR || i10.fatal || (t10.abortRequests(), this.resetStartWhenNotLoaded(), this.resetFragmentLoading(t10)), i10.frag !== t10 ? (i10.frag && this.warn(`${i10.details} error cascading from ${this.fragInfo(i10.frag, false, i10.part)} to ${this.fragInfo(t10, false)}`), this.hls.trigger(c.ERROR, j(j({}, i10), {}, { frag: t10 }))) : this.hls.trigger(c.ERROR, i10);
      } else
        this.hls.trigger(c.ERROR, { type: u.OTHER_ERROR, details: f.INTERNAL_EXCEPTION, err: e10, error: e10, fatal: true });
      return null;
    }
    _handleTransmuxerFlush(e10) {
      let t10 = this.getCurrentContext(e10);
      if (!t10 || this.state !== rf) {
        this.fragCurrent || this.state === rl || this.state === rm || (this.state = ro);
        return;
      }
      let { frag: i10, part: r10, level: s2 } = t10, a2 = self.performance.now();
      i10.stats.parsing.end = a2, r10 && (r10.stats.parsing.end = a2);
      let n2 = this.getLevelDetails(), l2 = n2 && i10.sn > n2.endSN || this.shouldLoadParts(n2, i10.end);
      l2 !== this.loadingParts && (this.log(`LL-Part loading ${l2 ? "ON" : "OFF"} after parsing segment ending @${i10.end}`), this.loadingParts = l2), this.updateLevelTiming(i10, r10, s2, e10);
    }
    shouldLoadParts(e10, t10) {
      if (this.config.lowLatencyMode) {
        if (!e10)
          return this.loadingParts;
        if (e10.partList && !this.iframesOnly) {
          var i10;
          let r10 = e10.partList[0];
          if (t10 >= r10.end + ((null == (i10 = e10.fragmentHint) ? void 0 : i10.duration) || 0) && this.playhead > r10.start - r10.fragment.duration)
            return true;
        }
      }
      return false;
    }
    getCurrentContext(e10) {
      let { levels: t10, fragCurrent: i10 } = this, { level: r10, sn: s2, part: a2 } = e10;
      if (!(null != t10 && t10[r10]))
        return this.warn(`Levels object was unset while buffering fragment ${s2} of ${this.playlistLabel()} ${r10}. The current chunk will not be buffered.`), null;
      let n2 = t10[r10], l2 = n2.details, o2 = a2 > -1 ? ik(l2, s2, a2) : null, h2 = o2 ? o2.fragment : i_(l2, s2, i10);
      return h2 ? (i10 && i10 !== h2 && (h2.stats = i10.stats), { frag: h2, part: o2, level: n2 }) : null;
    }
    bufferFragmentData(e10, t10, i10, r10, s2) {
      if (this.state !== rf)
        return;
      B(t10) && !this.fragContextChanged(t10) && (this.fragPrevious = t10);
      let { data1: a2, data2: n2 } = e10, l2 = a2;
      if (n2 && (l2 = tE(a2, n2)), !l2.length)
        return;
      let o2 = this.initPTS[t10.cc], h2 = o2 ? -o2.baseTime / o2.timescale : void 0, d2 = { type: e10.type, frag: t10, part: i10, chunkMeta: r10, offset: h2, parent: t10.type, data: l2 };
      if (this.hls.trigger(c.BUFFER_APPENDING, d2), e10.dropped && e10.independent && !i10) {
        if (s2)
          return;
        this.flushBufferGap(t10);
      }
    }
    flushBufferGap(e10) {
      let t10 = this.media;
      if (!t10)
        return;
      if (!iw.isBuffered(t10, t10.currentTime))
        return void this.flushMainBuffer(0, e10.start);
      let i10 = t10.currentTime, r10 = iw.bufferInfo(t10, i10, 0), s2 = e10.duration, a2 = Math.min(2 * this.config.maxFragLookUpTolerance, 0.25 * s2), n2 = Math.max(Math.min(e10.start - a2, r10.end - a2), i10 + a2);
      e10.start - n2 > a2 && this.flushMainBuffer(n2, e10.start);
    }
    getFwdBufferInfo(e10, t10) {
      var i10;
      let r10 = this.playhead, s2 = this.lastCurrentTime > r10 || null != (i10 = this.media) && i10.paused ? 0 : this.config.maxBufferHole;
      return this.getFwdBufferInfoAtPos(e10, r10, t10, s2);
    }
    getFwdBufferInfoAtPos(e10, t10, i10, r10) {
      let s2 = iw.bufferInfo(e10, t10, r10);
      if (0 === s2.len && void 0 !== s2.nextStart) {
        let a2 = this.fragmentTracker.getBufferedFrag(t10, i10);
        if (a2 && (s2.nextStart <= a2.end || a2.gap)) {
          let i11 = Math.max(Math.min(s2.nextStart, a2.end) - t10, r10);
          return iw.bufferInfo(e10, t10, i11);
        }
      }
      return s2;
    }
    getMaxBufferLength(e10) {
      let { config: t10 } = this;
      return Math.min(e10 ? Math.max(8 * t10.maxBufferSize / e10, t10.maxBufferLength) : t10.maxBufferLength, t10.maxMaxBufferLength);
    }
    exceedsMaxBuffer(e10, t10, i10) {
      let r10 = e10.nextStart;
      if (r10 && i10.start > r10) {
        let r11 = e10.buffered;
        if (r11) {
          let s2 = e10.len, a2 = e10.bufferedIndex;
          for (let e11 = r11.length - 1; e11 > a2; e11--)
            r11[e11].start < i10.start && (s2 += r11[e11].end - r11[e11].start);
          return s2 >= t10;
        }
      }
      return false;
    }
    reduceMaxBufferLength(e10, t10) {
      let i10 = this.config, r10 = Math.max(Math.min(e10 - t10, i10.maxBufferLength), t10 / 2), s2 = Math.max(e10 - 3 * t10, i10.maxMaxBufferLength / 2, r10);
      return s2 >= r10 && (i10.maxMaxBufferLength = s2, this.warn(`Reduce max buffer length to ${s2}s`), true);
    }
    getAppendedFrag(e10) {
      let t10 = this.fragmentTracker ? this.fragmentTracker.getAppendedFrag(e10, this.playlistType) : null;
      return t10 && "fragment" in t10 ? t10.fragment : t10;
    }
    getNextFragment(e10, t10) {
      var i10, r10;
      let s2 = t10.fragments, a2 = s2.length;
      if (!a2)
        return null;
      let { config: n2 } = this, l2 = t10.fragmentStart, o2 = n2.lowLatencyMode && !!t10.partList, h2 = null;
      if (t10.live) {
        let r11 = n2.initialLiveManifestSize;
        if (a2 < r11)
          return this.warn(`Not enough fragments to start playback (have: ${a2}, need: ${r11})`), null;
        if (this.startFragRequested || !o2 || this.loadingParts || (this.log("LL-Part loading ON for initial live fragment"), this.loadingParts = true), !t10.PTSKnown && !this.startFragRequested && -1 === this.startPosition || e10 < l2) {
          let r12, s3;
          h2 = this.getInitialLiveFragment(t10);
          let a3 = this.config.startPosition, n3 = this.hls.startPosition, o3 = this.hls.liveSyncPosition, d3 = (null == (i10 = h2) ? void 0 : i10.start) || 0;
          if (-1 !== n3 && n3 >= l2 ? (r12 = n3, s3 = n3 === a3 ? "config" : "next load start") : o3 ? (r12 = o3, s3 = "live edge") : (r12 = e10, s3 = "buffer pos"), r12 < d3 && (r12 = d3, s3 = "live frag start"), r12 < l2 && (r12 = l2, s3 = "playlist start"), this.startPosition != r12 || this.nextLoadPosition != r12) {
            let i11 = t10.live && !this.filterReplacedPrimary(h2, t10) ? -1 : r12;
            this.log(`Setting startPosition to ${i11} next load ${r12} ${-1 === n3 ? "" : `(from ${a3}) `}based on ${s3}. live edge: ${o3} live frag start: ${d3} playlist start: ${l2} buffer pos: ${e10}`), this.startPosition = i11, this.nextLoadPosition = r12;
          }
        }
      } else
        e10 <= l2 && (h2 = s2[0]);
      if (!h2) {
        let i11 = this.loadingParts ? t10.partEnd : t10.fragmentEnd;
        h2 = this.getFragmentAtPosition(e10, i11, t10);
      }
      let d2 = this.filterReplacedPrimary(h2, t10);
      return !d2 && h2 && (d2 = (r10 = h2.sn) === t10.endSN && t10.fragmentHint ? t10.fragmentHint : t10.fragments[1 + r10 - t10.startSN] || null) && (this.nextLoadPosition = d2.start), d2;
    }
    isLoopLoading(e10, t10) {
      if (this.nextLoadPosition <= t10)
        return false;
      let i10 = this.fragmentTracker.getState(e10);
      return "OK" === i10 || i10 === iQ && (!!e10.gap || !!(e10.stats.retry > 1)) || false;
    }
    getNextFragmentLoopLoading(e10, t10, i10, r10, s2) {
      let a2 = null;
      if (e10.gap && (a2 = this.getNextFragment(this.nextLoadPosition, t10)) && !a2.gap && i10.nextStart) {
        let e11 = this.getFwdBufferInfoAtPos(this.mediaBuffer ? this.mediaBuffer : this.media, i10.nextStart, r10, 0);
        if (null !== e11 && i10.len + e11.len >= s2) {
          let e12 = a2.sn;
          return this.loopSn !== e12 && (this.log(`buffer full after gaps in "${r10}" playlist starting at sn: ${e12}`), this.loopSn = e12), null;
        }
      }
      return this.loopSn = void 0, a2;
    }
    get primaryPrefetch() {
      var e10;
      return e10 = this.config, false;
    }
    filterReplacedPrimary(e10, t10) {
      var i10;
      return e10 && (i10 = this.config), e10;
    }
    getNextPart(e10, t10, i10) {
      let r10 = -1, s2 = false, a2 = true;
      for (let n3 = 0, l2 = e10.length; n3 < l2; n3++) {
        let l3 = e10[n3];
        if (a2 = a2 && !l3.independent, r10 > -1 && i10 < l3.start)
          break;
        let o2 = l3.loaded || l3.gap;
        o2 ? r10 = -1 : (s2 || (l3.independent || a2) && l3.fragment === t10) && (r10 = n3), s2 = o2 && !l3.gap;
      }
      let n2 = e10[r10];
      return n2 && n2.fragment !== t10 && this.log(`Need buffer at ${i10} but next unloaded part starts at ${n2.start} (sn: ${t10.sn} -> ${n2.fragment.sn})`), r10;
    }
    loadedEndOfParts(e10, t10) {
      let i10;
      for (let r10 = e10.length; r10-- && (i10 = e10[r10]).loaded; )
        if (t10 > i10.start)
          return true;
      return false;
    }
    getInitialLiveFragment(e10) {
      let t10 = e10.fragments, i10 = this.fragPrevious, r10 = null;
      if (i10) {
        if (e10.hasProgramDateTime && (r10 = function(e11, t11, i11) {
          if (null === t11 || !Array.isArray(e11) || !e11.length || !o(t11) || t11 < (e11[0].programDateTime || 0) || t11 >= (e11[e11.length - 1].endProgramDateTime || 0))
            return null;
          for (let r11 = 0; r11 < e11.length; ++r11) {
            let s2 = e11[r11];
            if (function(e12, t12, i12) {
              let r12 = 1e3 * Math.min(t12, i12.duration + (i12.deltaPTS ? i12.deltaPTS : 0));
              return (i12.endProgramDateTime || 0) - r12 > e12;
            }(t11, i11, s2))
              return s2;
          }
          return null;
        }(t10, i10.endProgramDateTime, this.config.maxFragLookUpTolerance)) && this.log(`Live playlist, switching playlist, load frag with same PDT: ${i10.programDateTime}`), !r10) {
          let s2 = i10.sn + 1;
          if (s2 >= e10.startSN && s2 <= e10.endSN) {
            let a2 = t10[s2 - e10.startSN];
            i10.cc === a2.cc && (r10 = a2, this.log(`Live playlist, switching playlist, load frag with next SN: ${r10.sn}`));
          }
          !r10 && (r10 = function(e11, t11, i11) {
            if (e11 && e11.startCC <= t11 && e11.endCC >= t11) {
              let r11, s3 = e11.fragments, { fragmentHint: a2 } = e11;
              return a2 && (s3 = s3.concat(a2)), tz(s3, (e12) => e12.cc < t11 ? 1 : e12.cc > t11 ? -1 : (r11 = e12, e12.end <= i11) ? 1 : e12.start > i11 ? -1 : 0), r11 || null;
            }
            return null;
          }(e10, i10.cc, i10.end)) && this.log(`Live playlist, switching playlist, load frag with same CC: ${r10.sn}`);
        }
      } else {
        let t11 = this.hls.liveSyncPosition;
        null !== t11 && (r10 = this.getFragmentAtPosition(t11, this.bitrateTest ? e10.fragmentEnd : e10.edge, e10));
      }
      return r10;
    }
    getFragmentAtPosition(e10, t10, i10) {
      let r10, { config: s2 } = this, { fragPrevious: a2 } = this, { fragments: n2, endSN: l2 } = i10, { fragmentHint: o2 } = i10, { maxFragLookUpTolerance: h2 } = s2, d2 = i10.partList, u2 = !!(this.loadingParts && null != d2 && d2.length && o2);
      if (u2 && !this.bitrateTest && d2[d2.length - 1].fragment.sn === o2.sn && (n2 = n2.concat(o2), l2 = o2.sn), a2 && this.fragmentTracker.getState(a2) === iX && (a2 = null), e10 < t10) {
        var f2;
        let i11 = e10 < this.lastCurrentTime || e10 > t10 - h2 || null != (f2 = this.media) && f2.paused || this.loadingParts || !this.startFragRequested ? 0 : h2;
        r10 = tQ(a2, n2, e10, i11);
      } else
        r10 = n2[n2.length - 1];
      if (r10) {
        let e11 = r10.sn, t11 = e11 - i10.startSN, s3 = this.fragmentTracker.getState(r10);
        if (("OK" === s3 || s3 === iQ && r10.gap) && (a2 = r10), U(r10, a2) && (!u2 || d2[0].fragment.sn > e11 || !i10.live || !d2.some((t12) => t12.fragment.sn === e11 && !t12.loaded && !t12.gap))) {
          let e12 = n2[t11 + 1];
          r10 = r10.sn < l2 && "OK" !== this.fragmentTracker.getState(e12) ? e12 : null;
        }
      }
      return r10;
    }
    alignPlaylists(e10, t10, i10) {
      let r10 = e10.fragments.length;
      if (!r10)
        return this.warn("No fragments in live playlist"), 0;
      let s2 = e10.fragmentStart, a2 = !t10, n2 = e10.alignedSliding && o(s2);
      if (a2 || !n2 && !s2) {
        i10 && (function(e11, t11, i11) {
          if ((!t11 || !(e11.startCC < t11.endCC) || !(e11.endCC > t11.startCC)) && 1)
            return;
          let r11 = Math.min(t11.endCC, e11.endCC), s4 = rs(t11.fragments, r11), a3 = rs(e11.fragments, r11);
          if (!s4 || !a3)
            return;
          let n3 = s4.start - a3.start;
          i11.log(`Aligning playlists using dicontinuity sequence ${r11} (diff: ${n3})`), rn(n3, e11);
        }(e10, i10, this), e10.alignedSliding || function(e11, t11, i11) {
          let r11, s4;
          if (!e11.hasProgramDateTime || !t11.hasProgramDateTime)
            return;
          let a3 = e11.fragments, n3 = t11.fragments;
          if (!a3.length || !n3.length)
            return;
          let l2 = Math.min(t11.endCC, e11.endCC);
          t11.startCC < l2 && e11.startCC < l2 && (r11 = rs(n3, l2), s4 = rs(a3, l2)), r11 && s4 || (s4 = rs(a3, (r11 = n3[Math.floor(n3.length / 2)] || n3.filter((e12) => !!e12)[0]).cc) || a3[Math.floor(a3.length / 2)]);
          let o2 = r11.programDateTime, h2 = s4.programDateTime;
          if (!o2 || !h2)
            return;
          let d2 = (h2 - o2) / 1e3;
          if (Math.abs(d2) > Math.max(60, e11.totalduration))
            return i11.log(`Cannot align playlists using PDT without overlap (${Math.abs(d2)} > ${e11.totalduration})`);
          let u2 = d2 - (s4.start - r11.start);
          i11.log(`Aligning playlists using PDT (diff: ${u2})`), rn(u2, e11);
        }(e10, i10, this), e10.alignedSliding || e10.skippedSegments || ib(i10, e10, false, this));
        let s3 = e10.fragmentStart;
        return this.log(`Live playlist sliding: ${s3} start-sn: ${t10 ? t10.startSN : "na"}->${e10.startSN} fragments: ${r10}`), s3;
      }
      return s2;
    }
    waitForCdnTuneIn(e10) {
      return e10.live && e10.canBlockReload && e10.partTarget && e10.tuneInGoal > Math.max(e10.partHoldBack, 3 * e10.partTarget);
    }
    setStartPosition(e10, t10) {
      let i10 = this.startPosition;
      i10 < t10 && (i10 = -1);
      let r10 = this.timelineOffset;
      if (-1 === i10) {
        let s2 = null !== this.startTimeOffset, a2 = s2 ? this.startTimeOffset : e10.startTimeOffset;
        if (null !== a2 && o(a2))
          i10 = t10 + a2, a2 < 0 && (i10 += e10.edge), i10 = Math.min(Math.max(t10, i10), t10 + e10.totalduration), this.log(`Setting startPosition to ${i10} for start time offset ${a2} found in ${s2 ? "multivariant" : "media"} playlist`), this.startPosition = i10;
        else if (e10.live) {
          let e11 = this.hls.liveSyncPosition;
          i10 = e11 || t10, this.log(`Setting startPosition to -1 to start at ${e11 ? "live edge" : "playlist start"} ${i10}`), this.startPosition = -1;
        } else
          this.log("setting startPosition to 0 by default"), this.startPosition = i10 = 0;
        this.lastCurrentTime = i10 + r10;
      }
      this.nextLoadPosition = i10 + r10;
    }
    getLoadPosition() {
      var e10;
      let { media: t10 } = this, i10 = 0;
      return null != (e10 = this.hls) && e10.hasEnoughToStart && t10 && !this.iframesOnly ? i10 = t10.currentTime : this.nextLoadPosition >= 0 && (i10 = this.nextLoadPosition), i10;
    }
    get playhead() {
      var e10, t10;
      if (null != (e10 = this.hls) && e10.hasEnoughToStart) {
        let e11 = null == (t10 = this.media) ? void 0 : t10.currentTime;
        return o(e11) ? e11 : this.lastCurrentTime;
      }
      return this.getLoadPosition();
    }
    get iframesOnly() {
      var e10;
      if (this.playlistType !== O.MAIN)
        return false;
      let t10 = this.getLevelDetails();
      return t10 ? t10.iframesOnly : null == (e10 = this.levelLastLoaded) ? void 0 : e10.iframes;
    }
    handleFragLoadAborted(e10, t10) {
      this.transmuxer && e10.type === this.playlistType && B(e10) && e10.stats.aborted && (this.log(`Fragment ${e10.sn}${t10 ? " part " + t10.index : ""} of ${this.playlistLabel()} ${e10.level} was aborted`), this.resetFragmentLoading(e10));
    }
    resetFragmentLoading(e10) {
      this.state !== rl && (this.fragCurrent && (this.fragContextChanged(e10) || this.state === ru) || (this.state = ro));
    }
    onFragmentOrKeyLoadError(e10, t10) {
      var i10, r10;
      if (t10.chunkMeta && !t10.frag) {
        let e11 = this.getCurrentContext(t10.chunkMeta);
        e11 && (t10.frag = e11.frag);
      }
      let { frag: s2, part: a2 } = t10;
      if (!s2 || !this.levels || s2.type !== e10)
        return;
      if (this.fragContextChanged(s2))
        return void this.warn(`Frag load error must match current frag to retry ${s2.relurl} > ${null == (i10 = this.fragCurrent) ? void 0 : i10.relurl}`);
      let n2 = t10.details === f.FRAG_GAP;
      n2 && this.fragmentTracker.addAsGap(s2);
      let l2 = t10.errorAction;
      if (!l2) {
        this.state = rm;
        return;
      }
      let { action: o2, flags: h2, retryCount: d2 = 0, retryConfig: u2 } = l2, c2 = !!u2, g2 = c2 && 5 === o2, m2 = c2 && !l2.resolved && 1 & h2, p2 = this.hls.latestLevelDetails, v2 = null == p2 ? void 0 : p2.live;
      if (!g2 && m2 && B(s2) && v2 && s2.sn < p2.endSN && !X(t10))
        this.resetFragmentErrors(e10), a2 ? a2.gap = true : this.treatAsGap(s2), l2.resolved = true;
      else if ((g2 || m2) && d2 < u2.maxNumRetry) {
        let i11 = ee(null == (r10 = t10.response) ? void 0 : r10.code), a3 = Q(u2, d2);
        if (this.resetStartWhenNotLoaded(), this.retryDate = self.performance.now() + a3, this.state = ru, l2.resolved = true, i11) {
          this.log("Waiting for connection (offline)"), this.retryDate = 1 / 0, t10.reason = "offline";
          return;
        }
        this.warn(`Fragment ${s2.sn} of ${e10} ${s2.level} errored with ${t10.details}, retrying loading ${d2 + 1}/${u2.maxNumRetry} in ${a3}ms`);
      } else if (u2) {
        if (this.resetFragmentErrors(e10), !(d2 < u2.maxNumRetry))
          return void this.warn(`${t10.details} reached or exceeded max retry (${d2})`);
        n2 || 3 === o2 || (l2.resolved = true);
      } else
        2 === o2 ? this.state = rp : this.state = rm;
      this.tickImmediate();
    }
    onSourceBufferError(e10, t10) {
      var i10, r10;
      let { frag: s2, part: a2, sourceBufferName: n2 } = t10, l2 = s2 && (null == (i10 = this.levels) || null == (i10 = i10[s2.level]) ? void 0 : i10.details);
      if (t10.error.name !== iG || (null == s2 ? void 0 : s2.type) !== e10 || !B(s2) || !(null != l2 && l2.live))
        return;
      let o2 = a2 ? 0 === a2.index ? a2 : null : s2, h2 = o2 && n2 ? null == (r10 = o2.elementaryStreams[n2]) ? void 0 : r10.startPTS : void 0;
      if (this.markSourceBufferErrorGap(i_(l2, s2.sn) || s2), void 0 === h2)
        return;
      let d2 = i_(l2, s2.sn - 1);
      d2 && this.fragmentTracker.getState(d2) !== iX && !iw.isBuffered(this.mediaBuffer || this.media, h2 - this.config.maxBufferHole) && this.markSourceBufferErrorGap(d2);
    }
    markSourceBufferErrorGap(e10) {
      this.warn(`Marking fragment ${e10.sn} of ${this.playlistLabel()} ${e10.level} as a gap after a SourceBuffer error`), this.fragmentTracker.addAsGap(e10);
    }
    checkRetryDate() {
      let e10 = self.performance.now(), t10 = this.retryDate, i10 = 1 / 0 === t10;
      (!t10 || e10 >= t10 || i10 && !ee(0)) && (i10 && this.log("Connection restored (online)"), this.resetStartWhenNotLoaded(), this.state = ro);
    }
    reduceLengthAndFlushBuffer(e10) {
      if (this.state === rf || this.state === rc) {
        let t10 = e10.frag, i10 = e10.parent, r10 = this.getFwdBufferInfo(this.mediaBuffer, i10), s2 = r10 && r10.len > 0.5;
        s2 && this.reduceMaxBufferLength(r10.len, (null == t10 ? void 0 : t10.duration) || 10);
        let a2 = !s2;
        return a2 ? this.warn(`Buffer full error while media.currentTime (${this.playhead}) is not buffered, flush ${i10} buffer`) : r10.nextStart && t10 && r10.nextStart > t10.start && this.flushMainBuffer(r10.nextStart, 1 / 0, i10 === O.AUDIO ? i10 : void 0), t10 && (this.fragmentTracker.removeFragment(t10), this.nextLoadPosition = t10.start), this.resetLoadingState(), a2;
      }
      return false;
    }
    resetFragmentErrors(e10) {
      e10 === O.AUDIO && (this.fragCurrent = null), this.hls.hasEnoughToStart || (this.startFragRequested = false), this.state !== rl && (this.state = ro);
    }
    afterBufferFlushed(e10, t10) {
      if (!e10)
        return;
      let i10 = iw.getBuffered(e10);
      this.fragmentTracker.detectEvictedFragments(t10, i10, this.playlistType), this.state === rg && this.resetLoadingState();
    }
    resetLoadingState() {
      this.log("Reset loading state"), this.fragCurrent = null, this.fragPrevious = null, this.state !== rl && (this.state = ro);
    }
    resetStartWhenNotLoaded() {
      if (!this.hls.hasEnoughToStart) {
        this.startFragRequested = false;
        let e10 = this.getLevelDetails();
        null != e10 && e10.live ? (this.log("resetting startPosition for live start"), this.startPosition = -1, this.setStartPosition(e10, e10.fragmentStart), this.resetLoadingState()) : this.nextLoadPosition = this.startPosition;
      }
    }
    resetWhenMissingContext(e10) {
      this.log(`Loading context changed while buffering sn ${e10.sn} of ${this.playlistLabel()} ${-1 === e10.level ? "<removed>" : e10.level}. This chunk will not be buffered.`), this.removeUnbufferedFrags(), this.resetStartWhenNotLoaded(), this.resetLoadingState();
    }
    removeUnbufferedFrags() {
      let e10 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      this.fragmentTracker.removeFragmentsInRange(e10, 1 / 0, this.playlistType, false, true);
    }
    updateLevelTiming(e10, t10, i10, r10) {
      let s2 = i10.details;
      if (!s2)
        return void this.warn("level.details undefined");
      if (this.log(`update level timing ${e10.type} sn: ${e10.sn}${t10 ? " part: " + t10.index : ""} of ${this.fragInfo(e10, false, t10)}`), !Object.keys(e10.elementaryStreams).reduce((a3, n3) => {
        let l3 = e10.elementaryStreams[n3];
        if (l3) {
          let o3 = l3.endPTS - l3.startPTS;
          if (o3 <= 0)
            return this.warn(`Could not parse fragment ${e10.sn} ${n3} duration reliably (${o3})`), a3 || false;
          let h2 = 0;
          return r10.partial ? t10 && 0 === r10.part && (h2 = t10.start - l3.startPTS, e10.startPTS = e10.maxStartPTS = l3.startPTS, e10.startDTS = l3.startDTS, 0 !== e10.start && e10.setStart(l3.startPTS), iA(s2, e10, h2)) : h2 = iL(s2, e10, l3.startPTS, l3.endPTS, l3.startDTS, l3.endDTS, this.iframesOnly, this), this.hls.trigger(c.LEVEL_PTS_UPDATED, { details: s2, level: i10, drift: h2, type: n3, frag: e10, part: t10, start: l3.startPTS, end: l3.endPTS }), true;
        }
        return a3;
      }, false)) {
        var a2, n2, l2, o2;
        let r11 = (null == (a2 = this.transmuxer) ? void 0 : a2.error) === null, s3 = (null == (n2 = this.transmuxer) ? void 0 : n2.error) != null, h2 = (null != (l2 = null == (o2 = this.levels) ? void 0 : o2.length) ? l2 : 0) > 1;
        if ((0 === i10.fragmentError || r11 && (i10.fragmentError < 2 || e10.endList) || s3 && h2) && this.treatAsGap(e10, i10), r11) {
          let r12 = Error(`Found no media in ${this.playlistLabel()} ${e10.level} ${t10 ? `part: ${t10.index} of ` : ""}sn: ${e10.sn} at playlist time: ${e10.start}. Resetting transmuxer to fallback to playlist timing`);
          if (this.warn(r12.message), this.hls.trigger(c.ERROR, { type: u.MEDIA_ERROR, details: f.FRAG_PARSING_ERROR, fatal: false, error: r12, frag: e10, reason: `Found no media in msn ${e10.sn} of ${this.playlistLabel()} "${i10.url}"` }), !this.hls)
            return;
          this.resetTransmuxer();
        }
      }
      this.state = rc, this.log(`Parsed ${e10.type} sn: ${e10.sn}${t10 ? " part: " + t10.index : ""} of ${this.fragInfo(e10, false, t10)}`), this.hls.trigger(c.FRAG_PARSED, { frag: e10, part: t10, chunkMeta: r10 });
    }
    playlistLabel() {
      return `${this.playlistType} playlist`;
    }
    fragInfo(e10) {
      var t10, i10;
      let r10 = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1], s2 = arguments.length > 2 ? arguments[2] : void 0;
      return `${e10.type} playlist ${e10.level} (${s2 ? "part" : "frag"}:[${null != (t10 = r10 && !s2 ? e10.startPTS : (s2 || e10).start) ? t10 : 0 / 0}-${null != (i10 = r10 && !s2 ? e10.endPTS : (s2 || e10).end) ? i10 : 0 / 0}]${s2 && "main" === e10.type ? "INDEPENDENT=" + (s2.independent ? "YES" : "NO") : ""})`;
    }
    treatAsGap(e10, t10) {
      t10 && t10.fragmentError++, this.fragmentTracker.addAsGap(e10);
    }
    resetTransmuxer() {
      var e10;
      null == (e10 = this.transmuxer) || e10.reset();
    }
    isFragmentNearlyDownloaded(e10) {
      var t10;
      let i10 = null == (t10 = e10.loader) ? void 0 : t10.stats;
      if (!i10 || i10.total <= 0)
        return false;
      let r10 = i10.loading.first > 0, s2 = (i10.total - i10.loaded) * 8 / (this.hls.bandwidthEstimate || this.hls.config.abrEwmaDefaultEstimate);
      return r10 && s2 <= 0.15;
    }
    recoverWorkerError(e10) {
      "demuxerWorker" === e10.event && (this.fragmentTracker.removeAllFragments(), this.transmuxer && (this.transmuxer.destroy(), this.transmuxer = null), this.resetStartWhenNotLoaded(), this.resetLoadingState());
    }
    set state(e10) {
      let t10 = this._state;
      t10 !== e10 && (this._state = e10, this.log(`${t10}->${e10}`));
    }
    get state() {
      return this._state;
    }
    calculateOptimalSwitchPoint(e10, t10) {
      let i10 = 0, { hls: r10, media: s2, config: a2, levels: n2, playlistType: l2 } = this, o2 = this.getLevelDetails();
      if (s2 && !s2.paused && n2) {
        var h2;
        let t11 = l2 === O.AUDIO ? ed.estimatedAudioBitrate(e10.audioCodec, 128e3) : e10.maxBitrate, s3 = 1 + r10.ttfbEstimate / 1e3, n3 = r10.bandwidthEstimate * a2.abrBandWidthUpFactor;
        i10 = s3 + t11 * (o2 && (this.loadingParts ? o2.partTarget : o2.averagetargetduration) || (null == (h2 = this.fragCurrent) ? void 0 : h2.duration) || 6) / n3, e10.details || (i10 += s3);
      }
      let d2 = this.playhead, u2 = !(null != o2 && o2.live) || t10.end - d2 > 1.5 * i10;
      return { fetchdelay: i10, okToFlushForwardBuffer: u2 };
    }
    scheduleTrackSwitch(e10, t10, i10) {
      let { media: r10, playlistType: s2 } = this;
      if (!r10 || !e10)
        return;
      let a2 = i10 ? this.getBufferedFrag(this.playhead + t10) : null;
      if (a2) {
        let e11 = this.followingBufferedFrag(a2);
        if (e11) {
          var n2;
          this.abortCurrentFrag();
          let t11 = e11.maxStartPTS ? e11.maxStartPTS : e11.start, i11 = e11.duration, r11 = Math.max(a2.end, t11 + Math.min(Math.max(i11 - this.config.maxFragLookUpTolerance, i11 * (this.couldBacktrack ? 0.5 : 0.125)), i11 * (this.couldBacktrack ? 0.75 : 0.25)));
          if (((null == (n2 = this.getLevelDetails()) ? void 0 : n2.fragmentStart) || 0) > r11)
            return;
          let l2 = s2 === O.MAIN ? null : "audio";
          this.flushMainBuffer(r11, 1 / 0, l2), this.cleanupBackBuffer();
        }
      }
    }
    cleanupBackBuffer() {
      let { media: e10, playlistType: t10 } = this;
      if (!e10)
        return;
      let i10 = this.getAppendedFrag(this.playhead);
      if (i10 && i10.start > 1) {
        let e11 = t10 === O.AUDIO;
        this.flushMainBuffer(0, i10.start - !e11, e11 ? "audio" : null);
      }
    }
    getBufferedFrag(e10) {
      return this.fragmentTracker.getBufferedFrag(e10, this.playlistType);
    }
    followingBufferedFrag(e10) {
      return e10 ? this.getBufferedFrag(e10.end + 0.5) : null;
    }
    abortCurrentFrag() {
      var e10;
      let t10 = this.fragCurrent;
      switch (this.fragCurrent = null, t10 && (t10.abortRequests(), this.fragmentTracker.removeFragment(t10)), this.state) {
        case rh:
        case rd:
        case ru:
        case rf:
        case rc:
          this.state = ro;
      }
      this.nextLoadPosition = null != (e10 = this.hls) && e10.hasEnoughToStart ? this.playhead : this.lastCurrentTime;
    }
    checkFragPlaying() {
      let e10 = this.media, t10 = null;
      if (e10 && e10.readyState > 1 && false === e10.seeking) {
        let i10 = e10.currentTime;
        if (iw.isBuffered(e10, i10) ? t10 = this.getAppendedFrag(i10) : iw.isBuffered(e10, i10 + 0.1) && (t10 = this.getAppendedFrag(i10 + 0.1)), t10 && (this.backtrackFragment = void 0, !U(t10, this.fragPlaying)))
          return this.fragPlaying = t10, true;
      }
      return false;
    }
    getBufferOutput() {
      return null;
    }
    nextLevelSwitch() {
      let { levels: e10, media: t10, hls: i10, config: r10, playlistType: s2 } = this;
      if (null != t10 && t10.readyState && e10 && i10 && r10) {
        let t11 = this.getBufferOutput(), r11 = this.getFwdBufferInfo(t11, s2);
        if (!r11)
          return;
        let a2 = e10[s2 === O.AUDIO ? i10.nextAudioTrack : i10.nextLoadLevel], { fetchdelay: n2, okToFlushForwardBuffer: l2 } = this.calculateOptimalSwitchPoint(a2, r11);
        this.scheduleTrackSwitch(r11, n2, l2);
      }
      this.tickImmediate();
    }
  }
  class rE {
    constructor(e10) {
      this.hls = null, this.autoLevelCapping = void 0, this.media = void 0, this.restrictedLevels = void 0, this.timer = void 0, this.observer = void 0, this.clientRect = void 0, this.streamController = void 0, this.hls = e10, this.autoLevelCapping = 1 / 0, this.media = null, this.restrictedLevels = [], this.clientRect = null, this.registerListeners();
    }
    setStreamController(e10) {
      this.streamController = e10;
    }
    destroy() {
      this.hls && this.unregisterListener(), (this.timer || this.observer) && this.stopCapping(), this.media = this.clientRect = this.hls = null, this.streamController = void 0;
    }
    registerListeners() {
      let { hls: e10 } = this;
      e10 && (e10.on(c.FPS_DROP_LEVEL_CAPPING, this.onFpsDropLevelCapping, this), e10.on(c.MEDIA_ATTACHING, this.onMediaAttaching, this), e10.on(c.MANIFEST_PARSED, this.onManifestParsed, this), e10.on(c.LEVELS_UPDATED, this.onLevelsUpdated, this), e10.on(c.BUFFER_CODECS, this.onBufferCodecs, this), e10.on(c.MEDIA_DETACHING, this.onMediaDetaching, this));
    }
    unregisterListener() {
      let { hls: e10 } = this;
      e10 && (e10.off(c.FPS_DROP_LEVEL_CAPPING, this.onFpsDropLevelCapping, this), e10.off(c.MEDIA_ATTACHING, this.onMediaAttaching, this), e10.off(c.MANIFEST_PARSED, this.onManifestParsed, this), e10.off(c.LEVELS_UPDATED, this.onLevelsUpdated, this), e10.off(c.BUFFER_CODECS, this.onBufferCodecs, this), e10.off(c.MEDIA_DETACHING, this.onMediaDetaching, this));
    }
    onFpsDropLevelCapping(e10, t10) {
      if (!this.hls)
        return;
      let i10 = this.hls.levels[t10.droppedLevel];
      this.isLevelAllowed(i10) && this.restrictedLevels.push({ bitrate: i10.bitrate, height: i10.height, width: i10.width });
    }
    onMediaAttaching(e10, t10) {
      let i10 = t10.media;
      this.clientRect = null, this.hls && (i10 instanceof HTMLVideoElement ? (this.media = i10, this.hls.config.capLevelToPlayerSize && this.observe()) : this.media = null, (this.timer || this.observer) && this.hls.levels.length > 1 && this.detectPlayerSize());
    }
    onManifestParsed(e10, t10) {
      this.restrictedLevels = [], t10.video && this.startCapping(), this.onLevelsUpdated();
    }
    onLevelsUpdated() {
      if (this.hls) {
        if ((this.timer || this.observer) && (o(this.autoLevelCapping) || this.clientRect))
          this.detectPlayerSize();
        else if (void 0 === this.observer && void 0 === this.timer) {
          let e10 = this.hls.levels;
          e10.length > 1 && e10.some((e11) => !!e11.videoCodec) && this.startCapping();
        }
      }
    }
    onBufferCodecs(e10, t10) {
      t10.video && this.startCapping();
    }
    onMediaDetaching() {
      this.stopCapping(), this.media = null;
    }
    detectPlayerSize() {
      if (this.media) {
        if (this.mediaHeight <= 0 || this.mediaWidth <= 0 || !this.hls) {
          this.clientRect = null;
          return;
        }
        let e10 = this.hls.levels;
        if (e10.length > 1) {
          let t10 = this.hls, i10 = this.getMaxLevel(e10.length - 1);
          i10 !== this.autoLevelCapping && t10.logger.log(`Setting autoLevelCapping to ${i10}: ${e10[i10].height}p@${e10[i10].bitrate} for media ${this.mediaWidth}x${this.mediaHeight}`), t10.autoLevelCapping = i10, t10.autoLevelEnabled && t10.autoLevelCapping > this.autoLevelCapping && this.streamController && this.streamController.nextLevelSwitch(), this.autoLevelCapping = t10.autoLevelCapping;
        } else
          1 === e10.length && this.stopCapping();
      }
    }
    getMaxLevel(e10) {
      if (!this.hls)
        return -1;
      let t10 = this.hls.levels;
      if (!t10.length)
        return -1;
      let i10 = t10.filter((t11, i11) => this.isLevelAllowed(t11) && i11 <= e10);
      return this.observer || (this.clientRect = null), rE.getMaxLevelByMediaSize(i10, this.mediaWidth, this.mediaHeight);
    }
    observe() {
      let e10 = self.ResizeObserver;
      e10 && (this.observer = new e10((e11) => {
        var t10;
        let i10 = null == (t10 = e11[0]) ? void 0 : t10.contentRect;
        i10 && (this.clientRect = i10, this.detectPlayerSize());
      })), this.observer && this.media && this.observer.observe(this.media);
    }
    startCapping() {
      var e10;
      this.timer || this.observer || null == (e10 = this.hls) || !e10.config.capLevelToPlayerSize || (self.clearInterval(this.timer), this.timer = void 0, this.autoLevelCapping = 1 / 0, this.observe(), this.observer || (this.timer = self.setInterval(this.detectPlayerSize.bind(this), 1e3)), this.detectPlayerSize());
    }
    stopCapping() {
      this.restrictedLevels = [], this.autoLevelCapping = 1 / 0, this.timer && (self.clearInterval(this.timer), this.timer = void 0), this.observer && (this.observer.disconnect(), this.observer = void 0);
    }
    getDimensions() {
      if (this.clientRect)
        return this.clientRect;
      let e10 = this.media, t10 = { width: 0, height: 0 };
      if (e10) {
        let i10 = e10.getBoundingClientRect();
        t10.width = i10.width, t10.height = i10.height, t10.width || t10.height || (t10.width = i10.right - i10.left || e10.width || 0, t10.height = i10.bottom - i10.top || e10.height || 0);
      }
      return this.clientRect = t10, t10;
    }
    get mediaWidth() {
      return this.getDimensions().width * this.contentScaleFactor;
    }
    get mediaHeight() {
      return this.getDimensions().height * this.contentScaleFactor;
    }
    get contentScaleFactor() {
      let e10 = 1;
      if (!this.hls)
        return e10;
      let { ignoreDevicePixelRatio: t10, maxDevicePixelRatio: i10 } = this.hls.config;
      if (!t10)
        try {
          e10 = self.devicePixelRatio;
        } catch (e11) {
        }
      return Math.min(e10, i10);
    }
    isLevelAllowed(e10) {
      return !this.restrictedLevels.some((t10) => e10.bitrate === t10.bitrate && e10.width === t10.width && e10.height === t10.height);
    }
    static getMaxLevelByMediaSize(e10, t10, i10) {
      if (!(null != e10 && e10.length))
        return -1;
      let r10 = (e11, t11) => !t11 || e11.width !== t11.width || e11.height !== t11.height, s2 = e10.length - 1, a2 = Math.max(t10, i10);
      for (let t11 = 0; t11 < e10.length; t11 += 1) {
        let i11 = e10[t11];
        if ((i11.width >= a2 || i11.height >= a2) && r10(i11, e10[t11 + 1])) {
          s2 = t11;
          break;
        }
      }
      return s2;
    }
  }
  function ry(e10, t10, i10, r10) {
    e10 && Object.keys(t10).forEach((s2) => {
      let a2 = e10.filter((e11) => e11.groupId === s2).map((e11) => {
        let a3 = K({}, e11);
        return a3.details = void 0, a3.attrs = new t4(a3.attrs), a3.url = a3.attrs.URI = rT(e11.url, e11.attrs["STABLE-RENDITION-ID"], "PER-RENDITION-URIS", i10), a3.groupId = a3.attrs["GROUP-ID"] = t10[s2], a3.attrs["PATHWAY-ID"] = r10, a3;
      });
      e10.push(...a2);
    });
  }
  function rT(e10, t10, i10, r10) {
    if (t10) {
      let { [i10]: e11 } = r10;
      if (e11) {
        let i11 = e11[t10];
        if (i11)
          return i11;
      }
    }
    let { HOST: s2, PARAMS: a2 } = r10, n2 = new self.URL(e10);
    return s2 && (n2.hostname = s2), a2 && Object.keys(a2).sort().forEach((e11) => {
      e11 && tB(n2, e11, a2[e11]);
    }), n2.href;
  }
  var rS = { exports: {} }, rL = g((I || (I = 1, !function(e10) {
    var t10 = Object.prototype.hasOwnProperty, i10 = "~";
    function r10() {
    }
    function s2(e11, t11, i11) {
      this.fn = e11, this.context = t11, this.once = i11 || false;
    }
    function a2(e11, t11, r11, a3, n3) {
      if ("function" != typeof r11)
        throw TypeError("The listener must be a function");
      var l3 = new s2(r11, a3 || e11, n3), o2 = i10 ? i10 + t11 : t11;
      return e11._events[o2] ? e11._events[o2].fn ? e11._events[o2] = [e11._events[o2], l3] : e11._events[o2].push(l3) : (e11._events[o2] = l3, e11._eventsCount++), e11;
    }
    function n2(e11, t11) {
      0 == --e11._eventsCount ? e11._events = new r10() : delete e11._events[t11];
    }
    function l2() {
      this._events = new r10(), this._eventsCount = 0;
    }
    Object.create && (r10.prototype = /* @__PURE__ */ Object.create(null), new r10().__proto__ || (i10 = false)), l2.prototype.eventNames = function() {
      var e11, r11, s3 = [];
      if (0 === this._eventsCount)
        return s3;
      for (r11 in e11 = this._events)
        t10.call(e11, r11) && s3.push(i10 ? r11.slice(1) : r11);
      return Object.getOwnPropertySymbols ? s3.concat(Object.getOwnPropertySymbols(e11)) : s3;
    }, l2.prototype.listeners = function(e11) {
      var t11 = i10 ? i10 + e11 : e11, r11 = this._events[t11];
      if (!r11)
        return [];
      if (r11.fn)
        return [r11.fn];
      for (var s3 = 0, a3 = r11.length, n3 = Array(a3); s3 < a3; s3++)
        n3[s3] = r11[s3].fn;
      return n3;
    }, l2.prototype.listenerCount = function(e11) {
      var t11 = i10 ? i10 + e11 : e11, r11 = this._events[t11];
      return r11 ? r11.fn ? 1 : r11.length : 0;
    }, l2.prototype.emit = function(e11, t11, r11, s3, a3, n3) {
      var l3 = i10 ? i10 + e11 : e11;
      if (!this._events[l3])
        return false;
      var o2, h2, d2 = this._events[l3], u2 = arguments.length;
      if (d2.fn) {
        switch (d2.once && this.removeListener(e11, d2.fn, void 0, true), u2) {
          case 1:
            return d2.fn.call(d2.context), true;
          case 2:
            return d2.fn.call(d2.context, t11), true;
          case 3:
            return d2.fn.call(d2.context, t11, r11), true;
          case 4:
            return d2.fn.call(d2.context, t11, r11, s3), true;
          case 5:
            return d2.fn.call(d2.context, t11, r11, s3, a3), true;
          case 6:
            return d2.fn.call(d2.context, t11, r11, s3, a3, n3), true;
        }
        for (h2 = 1, o2 = Array(u2 - 1); h2 < u2; h2++)
          o2[h2 - 1] = arguments[h2];
        d2.fn.apply(d2.context, o2);
      } else {
        var f2, c2 = d2.length;
        for (h2 = 0; h2 < c2; h2++)
          switch (d2[h2].once && this.removeListener(e11, d2[h2].fn, void 0, true), u2) {
            case 1:
              d2[h2].fn.call(d2[h2].context);
              break;
            case 2:
              d2[h2].fn.call(d2[h2].context, t11);
              break;
            case 3:
              d2[h2].fn.call(d2[h2].context, t11, r11);
              break;
            case 4:
              d2[h2].fn.call(d2[h2].context, t11, r11, s3);
              break;
            default:
              if (!o2)
                for (f2 = 1, o2 = Array(u2 - 1); f2 < u2; f2++)
                  o2[f2 - 1] = arguments[f2];
              d2[h2].fn.apply(d2[h2].context, o2);
          }
      }
      return true;
    }, l2.prototype.on = function(e11, t11, i11) {
      return a2(this, e11, t11, i11, false);
    }, l2.prototype.once = function(e11, t11, i11) {
      return a2(this, e11, t11, i11, true);
    }, l2.prototype.removeListener = function(e11, t11, r11, s3) {
      var a3 = i10 ? i10 + e11 : e11;
      if (!this._events[a3])
        return this;
      if (!t11)
        return n2(this, a3), this;
      var l3 = this._events[a3];
      if (l3.fn)
        l3.fn !== t11 || s3 && !l3.once || r11 && l3.context !== r11 || n2(this, a3);
      else {
        for (var o2 = 0, h2 = [], d2 = l3.length; o2 < d2; o2++)
          (l3[o2].fn !== t11 || s3 && !l3[o2].once || r11 && l3[o2].context !== r11) && h2.push(l3[o2]);
        h2.length ? this._events[a3] = 1 === h2.length ? h2[0] : h2 : n2(this, a3);
      }
      return this;
    }, l2.prototype.removeAllListeners = function(e11) {
      var t11;
      return e11 ? (t11 = i10 ? i10 + e11 : e11, this._events[t11] && n2(this, t11)) : (this._events = new r10(), this._eventsCount = 0), this;
    }, l2.prototype.off = l2.prototype.removeListener, l2.prototype.addListener = l2.prototype.on, l2.prefixed = i10, l2.EventEmitter = l2, e10.exports = l2;
  }(rS)), rS.exports));
  function rA(e10, t10) {
    let i10 = rR(e10.main);
    if (i10 && i10.start <= t10)
      return i10;
    let r10 = rR(e10.audio);
    return r10 && r10.start <= t10 ? r10 : null;
  }
  function rR(e10) {
    if (!e10)
      return null;
    switch (e10.state) {
      case ro:
      case rl:
      case rg:
      case rm:
        return null;
    }
    return e10.frag;
  }
  function rb(e10, t10) {
    return t10.getAppendedFrag(e10, O.MAIN) || t10.getPartialFragment(e10);
  }
  function rD(e10, t10, i10, r10) {
    r10.latestLevelDetails, rb(t10, i10), r10.config;
  }
  let r_ = ((L = {}).audioId3 = "org.id3", L.dateRange = "com.apple.quicktime.HLS", L.emsg = "https://aomedia.org/emsg/ID3", L.misbklv = "urn:misb:KLV:bin:1910.1", L);
  function rk() {
    if ("u" > typeof self)
      return self.VTTCue || self.TextTrackCue;
  }
  function rI(e10, t10, i10, r10, s2) {
    let a2 = new e10(t10, i10, "");
    try {
      a2.value = r10, s2 && (a2.type = s2);
    } catch (n2) {
      a2 = new e10(t10, i10, tj(s2 ? j({ type: s2 }, r10) : r10));
    }
    return a2;
  }
  let rx = (() => {
    let e10 = rk();
    try {
      e10 && new e10(0, 1 / 0, "");
    } catch (e11) {
      return Number.MAX_VALUE;
    }
    return 1 / 0;
  })(), rC = "1.7.4", rP = {};
  function rM(e10, t10) {
    return 255 === e10[t10] && (246 & e10[t10 + 1]) == 240;
  }
  function rO(e10, t10) {
    return 1 & e10[t10 + 1] ? 7 : 9;
  }
  function rw(e10, t10) {
    return (3 & e10[t10 + 3]) << 11 | e10[t10 + 4] << 3 | (224 & e10[t10 + 5]) >>> 5;
  }
  function rF(e10, t10) {
    return t10 + 1 < e10.length && rM(e10, t10);
  }
  function r$(e10, t10, i10, r10, s2) {
    if (!e10.samplerate) {
      let a2 = function(e11, t11, i11, r11) {
        let s3, a3 = t11[i11 + 2], n2 = a3 >> 2 & 15;
        if (n2 > 12) {
          let t12 = Error(`invalid ADTS sampling index:${n2}`);
          e11.emit(c.ERROR, c.ERROR, { type: u.MEDIA_ERROR, details: f.FRAG_PARSING_ERROR, fatal: true, error: t12, reason: t12.message });
          return;
        }
        let l2 = (a3 >> 6 & 3) + 1, o2 = t11[i11 + 3] >> 6 & 3 | (1 & a3) << 2, h2 = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350][n2], d2 = n2;
        (5 === l2 || 29 === l2) && (d2 -= 3);
        let g2 = (14 & d2) >> 1, m2 = (1 & d2) << 7 | o2 << 3, p2 = 0;
        if (1 === l2 && n2 >= 6) {
          let e12 = n2 - 3;
          s3 = [(p2 = 5) << 3 | g2, m2 | (14 & e12) >> 1, (1 & e12) << 7 | 8, 0];
        } else
          s3 = [l2 << 3 | g2, m2];
        let v2 = "mp4a.40." + (p2 || l2);
        return eh.log(`manifest codec:${r11}, parsed codec:${v2}, channels:${o2}, rate:${h2} (ADTS object type:${l2} sampling index:${n2} esds config:[${s3.join(",")}])`), { config: s3, samplerate: h2, channelCount: o2, codec: v2, parsedCodec: v2, manifestCodec: r11 };
      }(t10, i10, r10, s2);
      a2 && K(e10, a2);
    }
  }
  function rN(e10, t10, i10, r10, s2) {
    let a2, n2 = r10 + s2 * (9216e4 / e10.samplerate), l2 = function(e11, t11) {
      let i11 = rO(e11, t11);
      if (t11 + i11 <= e11.length) {
        let r11 = rw(e11, t11) - i11;
        if (r11 > 0)
          return { headerLength: i11, frameLength: r11 };
      }
    }(t10, i10);
    if (l2) {
      let { frameLength: r11, headerLength: s3 } = l2, o3 = s3 + r11, h2 = Math.max(0, i10 + o3 - t10.length);
      h2 ? (a2 = new Uint8Array(o3 - s3)).set(t10.subarray(i10 + s3, t10.length), 0) : a2 = t10.subarray(i10 + s3, i10 + o3);
      let d2 = { unit: a2, pts: n2 };
      return h2 || e10.samples.push(d2), { sample: d2, length: o3, missing: h2 };
    }
    let o2 = t10.length - i10;
    return (a2 = new Uint8Array(o2)).set(t10.subarray(i10, t10.length), 0), { sample: { unit: a2, pts: n2 }, length: o2, missing: -1 };
  }
  function rB() {
    let e10 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "", t10 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 9e4;
    return { type: e10, id: -1, pid: -1, inputTimeScale: t10, sequenceNumber: -1, samples: [], dropped: 0 };
  }
  class rU {
    constructor() {
      this._audioTrack = void 0, this._id3Track = void 0, this.frameIndex = 0, this.cachedData = null, this.basePTS = null, this.initPTS = null, this.lastPTS = null;
    }
    resetInitSegment(e10, t10, i10, r10) {
      this._id3Track = { type: "id3", id: 3, pid: -1, inputTimeScale: 9e4, sequenceNumber: 0, samples: [], dropped: 0 };
    }
    resetTimeStamp(e10) {
      this.initPTS = e10, this.resetContiguity();
    }
    resetContiguity() {
      this.basePTS = null, this.lastPTS = null, this.frameIndex = 0;
    }
    canParse(e10, t10) {
      return false;
    }
    appendFrame(e10, t10, i10) {
    }
    demux(e10, t10) {
      let i10;
      this.cachedData && (e10 = tE(this.cachedData, e10), this.cachedData = null);
      let r10 = eT(e10, 0), s2 = r10 ? r10.length : 0, a2 = this._audioTrack, n2 = this._id3Track, l2 = r10 ? eb(r10) : void 0, h2 = e10.length;
      for ((null === this.basePTS || 0 === this.frameIndex && o(l2)) && (this.basePTS = rG(l2, t10, this.initPTS), this.lastPTS = this.basePTS), null === this.lastPTS && (this.lastPTS = this.basePTS), r10 && r10.length > 0 && n2.samples.push({ pts: this.lastPTS, dts: this.lastPTS, data: r10, type: r_.audioId3, duration: 1 / 0 }); s2 < h2; ) {
        if (this.canParse(e10, s2)) {
          let t11 = this.appendFrame(a2, e10, s2);
          t11 ? (this.frameIndex++, this.lastPTS = t11.sample.pts, s2 += t11.length, i10 = s2) : s2 = h2;
        } else {
          var d2, u2;
          ev(d2 = e10, u2 = s2) && eE(d2, u2 + 6) + 10 <= d2.length - u2 ? (r10 = eT(e10, s2), n2.samples.push({ pts: this.lastPTS, dts: this.lastPTS, data: r10, type: r_.audioId3, duration: 1 / 0 }), s2 += r10.length, i10 = s2) : s2++;
        }
        if (s2 === h2 && i10 !== h2) {
          let t11 = e10.slice(i10);
          this.cachedData ? this.cachedData = tE(this.cachedData, t11) : this.cachedData = t11;
        }
      }
      return { audioTrack: a2, videoTrack: rB(), id3Track: n2, textTrack: rB() };
    }
    demuxSampleAes(e10, t10, i10) {
      return Promise.reject(Error(`[${this}] This demuxer does not support Sample-AES decryption`));
    }
    flush(e10) {
      let t10 = this.cachedData;
      return t10 && (this.cachedData = null, this.demux(t10, 0)), { audioTrack: this._audioTrack, videoTrack: rB(), id3Track: this._id3Track, textTrack: rB() };
    }
    destroy() {
      this.cachedData = null, this._audioTrack = this._id3Track = void 0;
    }
  }
  let rG = (e10, t10, i10) => o(e10) ? 90 * e10 : 9e4 * t10 + (i10 ? 9e4 * i10.baseTime / i10.timescale : 0), rV = [32, 64, 96, 128, 160, 192, 224, 256, 288, 320, 352, 384, 416, 448, 32, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 384, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 32, 48, 56, 64, 80, 96, 112, 128, 144, 160, 176, 192, 224, 256, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160], rH = [44100, 48e3, 32e3, 22050, 24e3, 16e3, 11025, 12e3, 8e3], rK = [[0, 72, 144, 12], [0, 0, 0, 0], [0, 72, 144, 12], [0, 144, 144, 12]], rW = [0, 1, 1, 4];
  function rj(e10, t10, i10, r10, s2) {
    if (i10 + 24 > t10.length)
      return;
    let a2 = rY(t10, i10);
    if (a2 && i10 + a2.frameLength <= t10.length) {
      let n2 = r10 + s2 * (9e4 * a2.samplesPerFrame / a2.sampleRate), l2 = { unit: t10.subarray(i10, i10 + a2.frameLength), pts: n2, dts: n2 };
      return e10.config = [], e10.channelCount = a2.channelCount, e10.samplerate = a2.sampleRate, e10.samples.push(l2), { sample: l2, length: a2.frameLength, missing: 0 };
    }
  }
  function rY(e10, t10) {
    let i10 = e10[t10 + 1] >> 3 & 3, r10 = e10[t10 + 1] >> 1 & 3, s2 = e10[t10 + 2] >> 4 & 15, a2 = e10[t10 + 2] >> 2 & 3;
    if (1 !== i10 && 0 !== s2 && 15 !== s2 && 3 !== a2) {
      let n2 = e10[t10 + 2] >> 1 & 1, l2 = e10[t10 + 3] >> 6, o2 = 1e3 * rV[14 * (3 === i10 ? 3 - r10 : 3 === r10 ? 3 : 4) + s2 - 1], h2 = rH[3 * (3 === i10 ? 0 : 2 === i10 ? 1 : 2) + a2], d2 = rK[i10][r10], u2 = rW[r10], f2 = Math.floor(d2 * o2 / h2 + n2) * u2, c2 = tb();
      return c2 && c2 <= 87 && 2 === r10 && o2 >= 224e3 && 0 === l2 && (e10[t10 + 3] = 128 | e10[t10 + 3]), { sampleRate: h2, channelCount: 3 === l2 ? 1 : 2, frameLength: f2, samplesPerFrame: 8 * d2 * u2 };
    }
  }
  function rq(e10, t10) {
    return 255 === e10[t10] && (224 & e10[t10 + 1]) == 224 && (6 & e10[t10 + 1]) != 0;
  }
  function rX(e10, t10) {
    return t10 + 1 < e10.length && rq(e10, t10);
  }
  function rz(e10, t10) {
    if (t10 + 1 < e10.length && rq(e10, t10)) {
      let i10 = rY(e10, t10), r10 = 4;
      null != i10 && i10.frameLength && (r10 = i10.frameLength);
      let s2 = t10 + r10;
      return s2 === e10.length || rX(e10, s2);
    }
    return false;
  }
  class rQ {
    constructor(e10, t10, i10) {
      this.keyData = void 0, this.decrypter = void 0, this.keyData = i10, this.decrypter = new i5(t10, true);
    }
    decryptBuffer(e10) {
      return this.decrypter.decrypt(e10, this.keyData.key.buffer, this.keyData.iv.buffer, 0, { start: 0, end: e10.byteLength });
    }
    decryptAacSample(e10, t10, i10) {
      let r10 = e10[t10].unit;
      if (r10.length <= 16)
        return;
      let s2 = r10.subarray(16, r10.length - r10.length % 16), a2 = s2.buffer.slice(s2.byteOffset, s2.byteOffset + s2.length);
      this.decryptBuffer(a2).then((s3) => {
        let a3 = new Uint8Array(s3);
        r10.set(a3, 16), this.decrypter.isSync() || this.decryptAacSamples(e10, t10 + 1, i10);
      }).catch(i10);
    }
    decryptAacSamples(e10, t10, i10) {
      for (; ; t10++) {
        if (t10 >= e10.length)
          return void i10();
        if (!(e10[t10].unit.length < 32) && (this.decryptAacSample(e10, t10, i10), !this.decrypter.isSync()))
          return;
      }
    }
    getAvcEncryptedData(e10) {
      let t10 = new Int8Array(16 * Math.floor((e10.length - 48) / 160) + 16), i10 = 0;
      for (let r10 = 32; r10 < e10.length - 16; r10 += 160, i10 += 16)
        t10.set(e10.subarray(r10, r10 + 16), i10);
      return t10;
    }
    getAvcDecryptedUnit(e10, t10) {
      let i10 = new Uint8Array(t10), r10 = 0;
      for (let t11 = 32; t11 < e10.length - 16; t11 += 160, r10 += 16)
        e10.set(i10.subarray(r10, r10 + 16), t11);
      return e10;
    }
    decryptAvcSample(e10, t10, i10, r10, s2) {
      let a2 = tL(s2.data), n2 = this.getAvcEncryptedData(a2);
      this.decryptBuffer(n2.buffer).then((n3) => {
        s2.data = this.getAvcDecryptedUnit(a2, n3), this.decrypter.isSync() || this.decryptAvcSamples(e10, t10, i10 + 1, r10);
      }).catch(r10);
    }
    decryptAvcSamples(e10, t10, i10, r10) {
      if (e10 instanceof Uint8Array)
        throw Error("Cannot decrypt samples of type Uint8Array");
      for (; ; t10++, i10 = 0) {
        if (t10 >= e10.length)
          return void r10();
        let s2 = e10[t10].units;
        for (; !(i10 >= s2.length); i10++) {
          let a2 = s2[i10];
          if (!(a2.data.length <= 48) && (1 === a2.type || 5 === a2.type) && (this.decryptAvcSample(e10, t10, i10, r10, a2), !this.decrypter.isSync()))
            return;
        }
      }
    }
  }
  let rZ = /\/emsg[-/]ID3/i;
  function rJ(e10, t10) {
    return o(e10.presentationTime) ? e10.presentationTime / e10.timeScale : t10 + e10.presentationTimeDelta / e10.timeScale;
  }
  class r0 {
    constructor() {
      this.VideoSample = null;
    }
    createVideoSample(e10, t10, i10) {
      return { key: e10, frame: false, pts: t10, dts: i10, units: [], length: 0 };
    }
    getLastNalUnit(e10) {
      var t10;
      let i10, r10 = this.VideoSample;
      if (r10 && 0 !== r10.units.length || (r10 = e10[e10.length - 1]), null != (t10 = r10) && t10.units) {
        let e11 = r10.units;
        i10 = e11[e11.length - 1];
      }
      return i10;
    }
    pushAccessUnit(e10, t10) {
      if (e10.units.length && e10.frame) {
        if (void 0 === e10.pts) {
          let i10 = t10.samples, r10 = i10.length;
          if (!r10)
            return void t10.dropped++;
          {
            let t11 = i10[r10 - 1];
            e10.pts = t11.pts, e10.dts = t11.dts;
          }
        }
        t10.samples.push(e10);
      }
    }
    parseNALu(e10, t10, i10) {
      let r10 = t10.byteLength;
      if (0 === r10)
        return [];
      let s2 = e10.naluState || 0, a2 = -1 === s2 ? 0 : s2, n2 = [], l2 = 0, o2 = 0, h2 = -1, d2 = 0;
      for (-1 === s2 && (h2 = 0, d2 = this.getNALuType(t10, 0), o2 = 1); o2 < r10; ) {
        let i11 = t10.indexOf(1, o2);
        if (-1 === i11)
          break;
        o2 = i11 + 1;
        let s3 = i11;
        for (; s3 > 0 && 0 === t10[s3 - 1]; )
          s3--;
        let u2 = i11 - s3 + (0 === s3 ? a2 : 0);
        if (u2 < 2)
          continue;
        let f2 = Math.min(u2, 3), c2 = Math.min(i11 - s3, f2), g2 = f2 - c2;
        if (s3 = i11 - c2, h2 >= 0)
          n2.push({ data: t10.subarray(h2, s3), type: d2 });
        else {
          let i12 = this.getLastNalUnit(e10.samples);
          i12 && (s3 > 0 ? i12.data = tE(i12.data, t10.subarray(0, s3)) : g2 > 0 && (i12.data = i12.data.subarray(0, i12.data.byteLength - g2)), i12.state = 0);
        }
        if (o2 < r10)
          h2 = o2, d2 = this.getNALuType(t10, o2);
        else {
          l2 = -1, h2 = -1;
          break;
        }
      }
      if (-1 !== l2) {
        let e11 = r10;
        for (; e11 > 0 && 0 === t10[e11 - 1]; )
          e11--;
        l2 = r10 - e11 + (0 === e11 ? a2 : 0);
      }
      if (h2 >= 0)
        n2.push({ data: t10.subarray(h2), type: d2, state: l2 });
      else if (0 === n2.length && -1 !== l2) {
        let i11 = this.getLastNalUnit(e10.samples);
        i11 && (i11.data = tE(i11.data, t10), i11.state = l2);
      }
      return e10.naluState = l2, n2;
    }
  }
  class r1 {
    constructor(e10) {
      this.data = void 0, this.bytesAvailable = void 0, this.word = void 0, this.bitsAvailable = void 0, this.data = e10, this.bytesAvailable = e10.byteLength, this.word = 0, this.bitsAvailable = 0;
    }
    loadWord() {
      let e10 = this.data, t10 = this.bytesAvailable, i10 = e10.byteLength - t10, r10 = new Uint8Array(4), s2 = Math.min(4, t10);
      if (0 === s2)
        throw Error("no bytes available");
      r10.set(e10.subarray(i10, i10 + s2)), this.word = new DataView(r10.buffer).getUint32(0), this.bitsAvailable = 8 * s2, this.bytesAvailable -= s2;
    }
    skipBits(e10) {
      let t10;
      e10 = Math.min(e10, 8 * this.bytesAvailable + this.bitsAvailable), this.bitsAvailable > e10 || (e10 -= this.bitsAvailable, t10 = e10 >> 3, e10 -= t10 << 3, this.bytesAvailable -= t10, this.loadWord()), this.word <<= e10, this.bitsAvailable -= e10;
    }
    readBits(e10) {
      let t10 = Math.min(this.bitsAvailable, e10), i10 = this.word >>> 32 - t10;
      if (e10 > 32 && eh.error("Cannot read more than 32 bits at a time"), this.bitsAvailable -= t10, this.bitsAvailable > 0)
        this.word <<= t10;
      else if (this.bytesAvailable > 0)
        this.loadWord();
      else
        throw Error("no bits available");
      return (t10 = e10 - t10) > 0 && this.bitsAvailable ? i10 << t10 | this.readBits(t10) : i10;
    }
    skipLZ() {
      let e10;
      for (e10 = 0; e10 < this.bitsAvailable; ++e10)
        if ((this.word & 2147483648 >>> e10) != 0)
          return this.word <<= e10, this.bitsAvailable -= e10, e10;
      return this.loadWord(), e10 + this.skipLZ();
    }
    skipUEG() {
      this.skipBits(1 + this.skipLZ());
    }
    skipEG() {
      this.skipBits(1 + this.skipLZ());
    }
    readUEG() {
      let e10 = this.skipLZ();
      return this.readBits(e10 + 1) - 1;
    }
    readEG() {
      let e10 = this.readUEG();
      return 1 & e10 ? 1 + e10 >>> 1 : -1 * (e10 >>> 1);
    }
    readBoolean() {
      return 1 === this.readBits(1);
    }
    readUByte() {
      return this.readBits(8);
    }
  }
  class r2 extends r0 {
    parsePES(e10, t10, i10, r10, s2) {
      let a2, n2 = s2.iframe, l2 = this.parseNALu(e10, i10.data, r10), o2 = this.VideoSample, h2 = false;
      i10.data = null, o2 && l2.length && !e10.audFound && (this.pushAccessUnit(o2, e10), o2 = this.VideoSample = this.createVideoSample(false, i10.pts, i10.dts)), l2.forEach((r11) => {
        var s3, l3, d2, u2, f2;
        switch (r11.type) {
          case 1: {
            if (n2)
              break;
            let t11 = false;
            a2 = true;
            let s4 = r11.data;
            if (h2 && s4.length > 4) {
              let e11 = this.readSliceType(s4);
              (2 === e11 || 4 === e11 || 7 === e11 || 9 === e11) && (t11 = true);
            }
            t11 && null != (d2 = o2) && d2.frame && !o2.key && (this.pushAccessUnit(o2, e10), o2 = this.VideoSample = null), o2 || (o2 = this.VideoSample = this.createVideoSample(true, i10.pts, i10.dts)), o2.frame = true, o2.key = t11;
            break;
          }
          case 5:
            a2 = true, null != (s3 = o2) && s3.frame && !o2.key && (this.pushAccessUnit(o2, e10), o2 = this.VideoSample = null), o2 || (o2 = this.VideoSample = this.createVideoSample(true, i10.pts, i10.dts)), o2.key = true, o2.frame = true;
            break;
          case 6:
            if (n2)
              break;
            a2 = true, tS(r11.data, 1, i10.pts, t10.samples);
            break;
          case 7: {
            a2 = true, h2 = true;
            let t11 = r11.data, i11 = this.readSPS(t11);
            if (!e10.sps || e10.width !== i11.width || e10.height !== i11.height || (null == (u2 = e10.pixelRatio) ? void 0 : u2[0]) !== i11.pixelRatio[0] || (null == (f2 = e10.pixelRatio) ? void 0 : f2[1]) !== i11.pixelRatio[1]) {
              e10.width = i11.width, e10.height = i11.height, e10.pixelRatio = i11.pixelRatio, e10.sps = [t11];
              let r12 = t11.subarray(1, 4), s4 = "avc1.";
              for (let e11 = 0; e11 < 3; e11++) {
                let t12 = r12[e11].toString(16);
                t12.length < 2 && (t12 = "0" + t12), s4 += t12;
              }
              e10.codec = s4;
            }
            break;
          }
          case 8:
            a2 = true, e10.pps = [r11.data];
            break;
          case 9:
            a2 = true, e10.audFound = true, null != (l3 = o2) && l3.frame && (this.pushAccessUnit(o2, e10), o2 = null), o2 || (o2 = this.VideoSample = this.createVideoSample(false, i10.pts, i10.dts));
            break;
          case 12:
            a2 = true;
            break;
          default:
            a2 = false;
        }
        o2 && a2 && o2.units.push(r11);
      }), r10 && o2 && (this.pushAccessUnit(o2, e10), this.VideoSample = null);
    }
    getNALuType(e10, t10) {
      return 31 & e10[t10];
    }
    readSliceType(e10) {
      let t10 = new r1(e10);
      return t10.readUByte(), t10.readUEG(), t10.readUEG();
    }
    skipScalingList(e10, t10) {
      let i10 = 8, r10 = 8;
      for (let s2 = 0; s2 < e10; s2++)
        0 !== r10 && (r10 = (i10 + t10.readEG() + 256) % 256), i10 = 0 === r10 ? i10 : r10;
    }
    readSPS(e10) {
      let t10, i10, r10, s2 = new r1(e10), a2 = 0, n2 = 0, l2 = 0, o2 = 0, h2 = s2.readUByte.bind(s2), d2 = s2.readBits.bind(s2), u2 = s2.readUEG.bind(s2), f2 = s2.readBoolean.bind(s2), c2 = s2.skipBits.bind(s2), g2 = s2.skipEG.bind(s2), m2 = s2.skipUEG.bind(s2), p2 = this.skipScalingList.bind(this);
      h2();
      let v2 = h2();
      if (d2(5), c2(3), h2(), m2(), 100 === v2 || 110 === v2 || 122 === v2 || 244 === v2 || 44 === v2 || 83 === v2 || 86 === v2 || 118 === v2 || 128 === v2) {
        let e11 = u2();
        if (3 === e11 && c2(1), m2(), m2(), c2(1), f2())
          for (i10 = 3 !== e11 ? 8 : 12, r10 = 0; r10 < i10; r10++)
            f2() && p2(r10 < 6 ? 16 : 64, s2);
      }
      m2();
      let E2 = u2();
      if (0 === E2)
        u2();
      else if (1 === E2)
        for (c2(1), g2(), g2(), t10 = u2(), r10 = 0; r10 < t10; r10++)
          g2();
      m2(), c2(1);
      let y2 = u2(), T2 = u2(), S2 = d2(1);
      0 === S2 && c2(1), c2(1), f2() && (a2 = u2(), n2 = u2(), l2 = u2(), o2 = u2());
      let L2 = [1, 1];
      if (f2() && f2())
        switch (h2()) {
          case 1:
            L2 = [1, 1];
            break;
          case 2:
            L2 = [12, 11];
            break;
          case 3:
            L2 = [10, 11];
            break;
          case 4:
            L2 = [16, 11];
            break;
          case 5:
            L2 = [40, 33];
            break;
          case 6:
            L2 = [24, 11];
            break;
          case 7:
            L2 = [20, 11];
            break;
          case 8:
            L2 = [32, 11];
            break;
          case 9:
            L2 = [80, 33];
            break;
          case 10:
            L2 = [18, 11];
            break;
          case 11:
            L2 = [15, 11];
            break;
          case 12:
            L2 = [64, 33];
            break;
          case 13:
            L2 = [160, 99];
            break;
          case 14:
            L2 = [4, 3];
            break;
          case 15:
            L2 = [3, 2];
            break;
          case 16:
            L2 = [2, 1];
            break;
          case 255:
            L2 = [h2() << 8 | h2(), h2() << 8 | h2()];
        }
      return { width: Math.ceil((y2 + 1) * 16 - 2 * a2 - 2 * n2), height: (2 - S2) * (T2 + 1) * 16 - (S2 ? 2 : 4) * (l2 + o2), pixelRatio: L2 };
    }
  }
  class r3 {
    constructor(e10, t10, i10, r10) {
      this.logger = void 0, this.observer = void 0, this.config = void 0, this.typeSupported = void 0, this.sampleAes = null, this.pmtParsed = false, this.audioCodec = void 0, this.videoCodec = void 0, this._pmtId = -1, this._videoTrack = void 0, this._audioTrack = void 0, this._id3Track = void 0, this._txtTrack = void 0, this._klvPid = -1, this.aacOverFlow = null, this.remainderData = null, this.videoParser = void 0, this.videoIntegrityChecker = null, this.observer = e10, this.config = t10, this.typeSupported = i10, this.logger = r10, this.videoParser = null;
    }
    static probe(e10, t10) {
      let i10 = r3.syncOffset(e10);
      return i10 > 0 && t10.warn(`MPEG2-TS detected but first sync word found @ offset ${i10}`), -1 !== i10;
    }
    static syncOffset(e10) {
      let t10 = e10.length, i10 = Math.min(940, t10 - 188) + 1, r10 = 0;
      for (; r10 < i10; ) {
        let s2 = false, a2 = -1, n2 = 0;
        for (let l2 = r10; l2 < t10; l2 += 188)
          if (71 === e10[l2] && (t10 - l2 == 188 || 71 === e10[l2 + 188])) {
            if (n2++, -1 === a2 && 0 !== (a2 = l2) && (i10 = Math.min(a2 + 18612, e10.length - 188) + 1), s2 || (s2 = 0 === r4(e10, l2)), s2 && n2 > 1 && (0 === a2 && n2 > 2 || l2 + 188 > i10))
              return a2;
          } else if (n2)
            return -1;
          else
            break;
        r10++;
      }
      return -1;
    }
    static createTrack(e10, t10) {
      return { container: "video" === e10 || "audio" === e10 ? "video/mp2t" : void 0, type: e10, id: tr[e10], pid: -1, inputTimeScale: 9e4, sequenceNumber: 0, samples: [], dropped: 0, duration: "audio" === e10 ? t10 : void 0 };
    }
    resetInitSegment(e10, t10, i10, r10, s2, a2) {
      this.pmtParsed = false, this._pmtId = -1, this._videoTrack = r3.createTrack("video"), this._videoTrack.duration = r10, this.videoIntegrityChecker = "skip" === this.config.handleMpegTsVideoIntegrityErrors ? new r9(this.logger) : null, this._audioTrack = r3.createTrack("audio", r10), this._id3Track = r3.createTrack("id3"), this._txtTrack = r3.createTrack("text"), this._audioTrack.segmentCodec = "aac", this.videoParser = null, this.aacOverFlow = null, this.remainderData = null, this.audioCodec = t10, this.videoCodec = i10, e10 && this.demux(e10, 0, a2, (null == s2 ? void 0 : s2.method) === "SAMPLE-AES");
    }
    resetTimeStamp() {
    }
    resetContiguity() {
      let { _audioTrack: e10, _videoTrack: t10, _id3Track: i10 } = this;
      e10 && (e10.pesData = null), t10 && (t10.pesData = null), i10 && (i10.pesData = null), this.videoParser = null, this.aacOverFlow = null, this.remainderData = null;
    }
    demux(e10, t10, i10) {
      let r10, s2 = arguments.length > 3 && void 0 !== arguments[3] && arguments[3], a2 = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      s2 || (this.sampleAes = null);
      let n2 = this._videoTrack, l2 = this.videoIntegrityChecker, o2 = this._audioTrack, h2 = this._id3Track, d2 = this._txtTrack, u2 = i10.iframe, f2 = n2.pid, c2 = n2.pesData, g2 = o2.pid, m2 = h2.pid, p2 = this._klvPid, v2 = o2.pesData, E2 = h2.pesData, y2 = null, T2 = null, S2 = this.pmtParsed, L2 = this._pmtId, A2 = e10.length;
      if (this.remainderData && (A2 = (e10 = tE(this.remainderData, e10)).length, this.remainderData = null), A2 < 188 && !a2)
        return this.remainderData = e10, { audioTrack: o2, videoTrack: n2, id3Track: h2, textTrack: d2 };
      let R2 = Math.max(0, r3.syncOffset(e10));
      (A2 -= (A2 - R2) % 188) < e10.byteLength && !a2 && (this.remainderData = new Uint8Array(e10.buffer, A2, e10.buffer.byteLength - A2));
      let b2 = 0;
      for (let t11 = R2; t11 < A2; t11 += 188)
        if (71 === e10[t11]) {
          let a3, A3 = !!(64 & e10[t11 + 1]), b3 = r4(e10, t11);
          if ((48 & e10[t11 + 3]) >> 4 > 1) {
            if ((a3 = t11 + 5 + e10[t11 + 4]) === t11 + 188)
              continue;
          } else
            a3 = t11 + 4;
          switch (b3) {
            case f2:
              A3 && (c2 && !(null != l2 && l2.isCorrupted) && (r10 = r6(c2, this.logger)) && (this.readyVideoParser(n2.segmentCodec), null !== this.videoParser && this.videoParser.parsePES(n2, d2, r10, false, i10)), c2 = { data: [], size: 0 }, null == l2 || l2.reset(f2)), null == l2 || l2.handlePacket(e10.subarray(t11)), c2 && (c2.data.push(e10.subarray(a3, t11 + 188)), c2.size += t11 + 188 - a3);
              break;
            case g2:
              if (u2)
                break;
              if (A3) {
                if (v2 && (r10 = r6(v2, this.logger)))
                  switch (o2.segmentCodec) {
                    case "aac":
                      this.parseAACPES(o2, r10, i10);
                      break;
                    case "mp3":
                      this.parseMPEGPES(o2, r10);
                  }
                v2 = { data: [], size: 0 };
              }
              v2 && (v2.data.push(e10.subarray(a3, t11 + 188)), v2.size += t11 + 188 - a3);
              break;
            case m2:
              if (u2)
                break;
              A3 && (E2 && (r10 = r6(E2, this.logger)) && this.parseID3PES(h2, r10), E2 = { data: [], size: 0 }), E2 && (E2.data.push(e10.subarray(a3, t11 + 188)), E2.size += t11 + 188 - a3);
              break;
            case p2:
              if (u2)
                break;
              A3 && (y2 && (r10 = r6(y2, this.logger)) && this.parseKlvPES(h2, r10), y2 = { data: [], size: 0 }), y2 && (y2.data.push(e10.subarray(a3, t11 + 188)), y2.size += t11 + 188 - a3);
              break;
            case 0:
              var D2, _2;
              A3 && (a3 += e10[a3] + 1), L2 = this._pmtId = (31 & (D2 = e10)[(_2 = a3) + 10]) << 8 | D2[_2 + 11];
              break;
            case L2: {
              A3 && (a3 += e10[a3] + 1);
              let r11 = function(e11, t12, i11, r12, s3, a4, n3, l3) {
                let o3 = { audioPid: -1, videoPid: -1, id3Pid: -1, klvPid: -1, segmentVideoCodec: "avc", segmentAudioCodec: "aac" }, h3 = (15 & e11[t12 + 1]) << 8 | e11[t12 + 2], d3 = t12 + 3 + h3 - 4, u3 = (15 & e11[t12 + 10]) << 8 | e11[t12 + 11];
                for (t12 += 12 + u3; t12 < d3; ) {
                  let h4 = r4(e11, t12), d4 = (15 & e11[t12 + 3]) << 8 | e11[t12 + 4];
                  switch (e11[t12]) {
                    case 207:
                      if (!r12) {
                        r8("ADTS AAC", a4);
                        break;
                      }
                    case 15:
                      -1 === o3.audioPid && (o3.audioPid = h4);
                      break;
                    case 21:
                      -1 === o3.id3Pid && (o3.id3Pid = h4);
                      break;
                    case 219:
                      if (!r12) {
                        r8("H.264", a4);
                        break;
                      }
                    case 27:
                      -1 === o3.videoPid && (o3.videoPid = h4);
                      break;
                    case 3:
                    case 4:
                      i11.mpeg || i11.mp3 ? -1 === o3.audioPid && (o3.audioPid = h4, o3.segmentAudioCodec = "mp3") : a4.log("MPEG audio found, not supported in this browser");
                      break;
                    case 193:
                      if (!r12) {
                        r8("AC-3", a4);
                        break;
                      }
                    case 129:
                      a4.warn("AC-3 in M2TS support not included in build");
                      break;
                    case 6:
                      if (d4 > 0) {
                        let i12 = t12 + 5, r13 = d4;
                        for (; r13 > 2; ) {
                          switch (e11[i12]) {
                            case 106:
                              -1 === o3.audioPid && a4.warn("AC-3 in M2TS support not included in build");
                              break;
                            case 5:
                              -1 === o3.klvPid && n3.enableEmsgKLVMetadata && (o3.klvPid = h4, a4.log(`KLV metadata PID found: ${h4}`));
                          }
                          let t13 = e11[i12 + 1] + 2;
                          i12 += t13, r13 -= t13;
                        }
                      }
                      break;
                    case 194:
                    case 135:
                      return r5(s3, Error("Unsupported EC-3 in M2TS found"), l3, void 0, a4), o3;
                    case 36:
                      return r5(s3, Error("Unsupported HEVC in M2TS found"), l3, void 0, a4), o3;
                  }
                  t12 += d4 + 5;
                }
                return o3;
              }(e10, a3, this.typeSupported, s2, this.observer, this.logger, this.config, i10);
              (f2 = r11.videoPid) > 0 && (n2.pid = f2, n2.segmentCodec = r11.segmentVideoCodec), (g2 = r11.audioPid) > 0 && (o2.pid = g2, o2.segmentCodec = r11.segmentAudioCodec), (m2 = r11.id3Pid) > 0 && (h2.pid = m2), (p2 = r11.klvPid) > 0 && (this._klvPid = p2), null === T2 || S2 || (this.logger.warn(`MPEG-TS PMT found at ${t11} after unknown PID '${T2}'. Backtracking to sync byte @${R2} to parse all TS packets.`), T2 = null, t11 = R2 - 188), S2 = this.pmtParsed = true;
              break;
            }
            case 17:
            case 8191:
              break;
            default:
              T2 = b3;
          }
        } else
          b2++;
      b2 > 0 && r5(this.observer, Error(`Found ${b2} TS packet/s that do not start with 0x47`), i10, void 0, this.logger), n2.pesData = c2, o2.pesData = v2, h2.pesData = E2;
      let k2 = { audioTrack: o2, videoTrack: n2, id3Track: h2, textTrack: d2 };
      return a2 && this.extractRemainingSamples(k2, i10), k2;
    }
    flush(e10, t10) {
      let i10, { remainderData: r10 } = this;
      return (this.remainderData = null, i10 = r10 ? this.demux(r10, 0, t10, false, true) : { videoTrack: this._videoTrack, audioTrack: this._audioTrack, id3Track: this._id3Track, textTrack: this._txtTrack }, this.extractRemainingSamples(i10, t10), this.sampleAes) ? this.decrypt(i10, this.sampleAes) : i10;
    }
    extractRemainingSamples(e10, t10) {
      let i10, { audioTrack: r10, videoTrack: s2, id3Track: a2, textTrack: n2 } = e10, l2 = s2.pesData, o2 = r10.pesData, h2 = a2.pesData, d2 = this.videoIntegrityChecker;
      if (l2 && !(null != d2 && d2.isCorrupted) && (i10 = r6(l2, this.logger)) ? (this.readyVideoParser(s2.segmentCodec), null !== this.videoParser && (this.videoParser.parsePES(s2, n2, i10, true, t10), s2.pesData = null)) : s2.pesData = l2, o2 && (i10 = r6(o2, this.logger))) {
        switch (r10.segmentCodec) {
          case "aac":
            this.parseAACPES(r10, i10, t10);
            break;
          case "mp3":
            this.parseMPEGPES(r10, i10);
        }
        r10.pesData = null;
      } else
        null != o2 && o2.size && this.logger.log("last AAC PES packet truncated,might overlap between fragments"), r10.pesData = o2;
      h2 && (i10 = r6(h2, this.logger)) ? (this.parseID3PES(a2, i10), a2.pesData = null) : a2.pesData = h2;
    }
    demuxSampleAes(e10, t10, i10, r10) {
      let s2 = this.demux(e10, i10, r10, true, !this.config.progressive), a2 = this.sampleAes = new rQ(this.observer, this.config, t10);
      return this.decrypt(s2, a2);
    }
    readyVideoParser(e10) {
      null === this.videoParser && "avc" === e10 && (this.videoParser = new r2());
    }
    decrypt(e10, t10) {
      return new Promise((i10) => {
        let { audioTrack: r10, videoTrack: s2 } = e10;
        r10.samples && "aac" === r10.segmentCodec ? t10.decryptAacSamples(r10.samples, 0, () => {
          s2.samples ? t10.decryptAvcSamples(s2.samples, 0, 0, () => {
            i10(e10);
          }) : i10(e10);
        }) : s2.samples && t10.decryptAvcSamples(s2.samples, 0, 0, () => {
          i10(e10);
        });
      });
    }
    destroy() {
      this.observer && this.observer.removeAllListeners(), this.config = this.logger = this.observer = null, this.aacOverFlow = this.videoParser = this.remainderData = this.sampleAes = null, this._videoTrack = this._audioTrack = this._id3Track = this._txtTrack = void 0, this.videoIntegrityChecker = null;
    }
    parseAACPES(e10, t10, i10) {
      let r10, s2, a2, n2, l2 = 0, o2 = this.aacOverFlow, h2 = t10.data;
      if (o2) {
        this.aacOverFlow = null;
        let t11 = o2.missing, i11 = o2.sample.unit.byteLength;
        -1 === t11 ? h2 = tE(o2.sample.unit, h2) : (o2.sample.unit.set(h2.subarray(0, t11), i11 - t11), e10.samples.push(o2.sample), l2 = o2.missing);
      }
      for (r10 = l2, s2 = h2.length; r10 < s2 - 1 && !rF(h2, r10); r10++)
        ;
      if (r10 !== l2) {
        let e11, t11 = r10 < s2 - 1;
        if (e11 = t11 ? `AAC PES did not start with ADTS header,offset:${r10}` : "No ADTS header found in AAC PES", r5(this.observer, Error(e11), i10, t11, this.logger), !t11)
          return;
      }
      if (r$(e10, this.observer, h2, r10, this.audioCodec), void 0 !== t10.pts)
        a2 = t10.pts;
      else {
        if (!o2)
          return void this.logger.warn("[tsdemuxer]: AAC PES unknown PTS");
        let t11 = 9216e4 / e10.samplerate;
        a2 = o2.sample.pts + t11;
      }
      let d2 = 0;
      for (; r10 < s2; ) {
        if (n2 = rN(e10, h2, r10, a2, d2), r10 += n2.length, n2.missing) {
          this.aacOverFlow = n2;
          break;
        }
        for (d2++; r10 < s2 - 1 && !rF(h2, r10); r10++)
          ;
      }
    }
    parseMPEGPES(e10, t10) {
      let i10 = t10.data, r10 = i10.length, s2 = 0, a2 = 0, n2 = t10.pts;
      if (void 0 === n2)
        return void this.logger.warn("[tsdemuxer]: MPEG PES unknown PTS");
      for (; a2 < r10; )
        if (rX(i10, a2)) {
          let t11 = rj(e10, i10, a2, n2, s2);
          if (t11)
            a2 += t11.length, s2++;
          else
            break;
        } else
          a2++;
    }
    parseAC3PES(e10, t10) {
    }
    parseID3PES(e10, t10) {
      if (void 0 === t10.pts)
        return void this.logger.warn("[tsdemuxer]: ID3 PES unknown PTS");
      let i10 = K({}, t10, { type: this._videoTrack ? r_.emsg : r_.audioId3, duration: 1 / 0 });
      e10.samples.push(i10);
    }
    parseKlvPES(e10, t10) {
      var i10, r10;
      let s2 = null != (i10 = t10.pts) ? i10 : t10.dts;
      if (void 0 === s2)
        return void this.logger.warn("[tsdemuxer]: KLV PES unknown PTS and DTS");
      let a2 = t10.data;
      if (a2.length < 16)
        return void this.logger.warn("[tsdemuxer]: KLV PES payload too short");
      let n2 = 0;
      for (; n2 < a2.length && !(n2 + 16 > a2.length); ) {
        let i11 = n2;
        if ((n2 += 16) >= a2.length)
          break;
        let l2 = a2[n2];
        n2 += 1;
        let o2 = 0;
        if (128 & l2) {
          let e11 = 127 & l2;
          if (0 === e11 || e11 > 4 || n2 + e11 > a2.length) {
            this.logger.warn("[tsdemuxer]: Invalid KLV length encoding");
            break;
          }
          for (let t11 = 0; t11 < e11; t11++)
            o2 = o2 << 8 | a2[n2 + t11];
          n2 += e11;
        } else
          o2 = l2;
        if (n2 + o2 > a2.length) {
          this.logger.warn("[tsdemuxer]: KLV value extends beyond PES payload");
          break;
        }
        let h2 = n2 + o2, d2 = a2.subarray(i11, h2), u2 = { data: d2, len: d2.byteLength, pts: s2, dts: null != (r10 = t10.dts) ? r10 : s2, type: r_.misbklv, duration: 1 / 0 };
        e10.samples.push(u2), n2 = h2;
      }
    }
  }
  function r4(e10, t10) {
    return ((31 & e10[t10 + 1]) << 8) + e10[t10 + 2];
  }
  function r5(e10, t10, i10, r10, s2) {
    s2.warn(`parsing error: ${t10.message}`), e10.emit(c.ERROR, c.ERROR, { type: u.MEDIA_ERROR, details: f.FRAG_PARSING_ERROR, fatal: false, levelRetry: r10, chunkMeta: i10, error: t10, reason: t10.message });
  }
  function r8(e10, t10) {
    t10.log(`${e10} with AES-128-CBC encryption found in unencrypted stream`);
  }
  function r6(e10, t10) {
    let i10, r10, s2, a2, n2, l2 = 0, o2 = e10.data;
    if (!e10 || 0 === e10.size)
      return null;
    for (; o2[0].length < 19 && o2.length > 1; )
      o2[0] = tE(o2[0], o2[1]), o2.splice(1, 1);
    if (1 === ((i10 = o2[0])[0] << 16) + (i10[1] << 8) + i10[2]) {
      if ((r10 = (i10[4] << 8) + i10[5]) && r10 > e10.size - 6)
        return null;
      let h2 = i10[7];
      192 & h2 && (a2 = (14 & i10[9]) * 536870912 + (255 & i10[10]) * 4194304 + (254 & i10[11]) * 16384 + (255 & i10[12]) * 128 + (254 & i10[13]) / 2, 64 & h2 ? a2 - (n2 = (14 & i10[14]) * 536870912 + (255 & i10[15]) * 4194304 + (254 & i10[16]) * 16384 + (255 & i10[17]) * 128 + (254 & i10[18]) / 2) > 54e5 && (t10.warn(`${Math.round((a2 - n2) / 9e4)}s delta between PTS and DTS, align them`), a2 = n2) : n2 = a2);
      let d2 = (s2 = i10[8]) + 9;
      if (e10.size <= d2)
        return null;
      e10.size -= d2;
      let u2 = new Uint8Array(e10.size);
      for (let e11 = 0, t11 = o2.length; e11 < t11; e11++) {
        let t12 = (i10 = o2[e11]).byteLength;
        if (d2)
          if (d2 > t12) {
            d2 -= t12;
            continue;
          } else
            i10 = i10.subarray(d2), t12 -= d2, d2 = 0;
        u2.set(i10, l2), l2 += t12;
      }
      return r10 && (r10 -= s2 + 3), { data: u2, pts: a2, dts: n2, len: r10 };
    }
    return null;
  }
  class r9 {
    constructor(e10) {
      this.logger = void 0, this.pid = 0, this.lastContinuityCounter = -1, this.integrityState = "ok", this.logger = e10;
    }
    get isCorrupted() {
      return "ok" !== this.integrityState;
    }
    reset(e10) {
      this.pid = e10, this.lastContinuityCounter = -1, this.integrityState = "ok";
    }
    handlePacket(e10) {
      if (e10.byteLength < 4)
        return;
      let t10 = r4(e10, 0);
      if (t10 !== this.pid)
        return void this.logger.debug(`Packet PID mismatch, expected ${this.pid} got ${t10}`);
      let i10 = (48 & e10[3]) >> 4;
      if (0 === i10)
        return;
      let r10 = 15 & e10[3], s2 = this.lastContinuityCounter;
      if (this.lastContinuityCounter = r10, (2 & i10) != 0 && 0 != e10[4] && (128 & e10[5]) != 0 || s2 < 0)
        return;
      let a2 = (1 & i10) != 0 ? s2 + 1 & 15 : s2;
      if (r10 !== a2) {
        this.logger.warn(`MPEG-TS Continuity Counter check failed for PID='${t10}', CC=${r10}, Expected-CC=${a2} Last-CC=${s2}`), this.integrityState = "cc-failed";
        return;
      }
      if ((128 & e10[1]) != 0) {
        this.logger.warn(`MPEG-TS Packet had TEI flag set for PID='${t10}'`), this.integrityState = "tei-bit";
        return;
      }
    }
  }
  class r7 {
    static getSilentFrame(e10, t10) {
      if ("mp4a.40.2" === e10) {
        if (1 === t10)
          return new Uint8Array([0, 200, 0, 128, 35, 128]);
        if (2 === t10)
          return new Uint8Array([33, 0, 73, 144, 2, 25, 0, 35, 128]);
        if (3 === t10)
          return new Uint8Array([0, 200, 0, 128, 32, 132, 1, 38, 64, 8, 100, 0, 142]);
        else if (4 === t10)
          return new Uint8Array([0, 200, 0, 128, 32, 132, 1, 38, 64, 8, 100, 0, 128, 44, 128, 8, 2, 56]);
        else if (5 === t10)
          return new Uint8Array([0, 200, 0, 128, 32, 132, 1, 38, 64, 8, 100, 0, 130, 48, 4, 153, 0, 33, 144, 2, 56]);
        else if (6 === t10)
          return new Uint8Array([0, 200, 0, 128, 32, 132, 1, 38, 64, 8, 100, 0, 130, 48, 4, 153, 0, 33, 144, 2, 0, 178, 0, 32, 8, 224]);
      } else {
        if (1 === t10)
          return new Uint8Array([1, 64, 34, 128, 163, 78, 230, 128, 186, 8, 0, 0, 0, 28, 6, 241, 193, 10, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 94]);
        if (2 === t10)
          return new Uint8Array([1, 64, 34, 128, 163, 94, 230, 128, 186, 8, 0, 0, 0, 0, 149, 0, 6, 241, 161, 10, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 94]);
        if (3 === t10)
          return new Uint8Array([1, 64, 34, 128, 163, 94, 230, 128, 186, 8, 0, 0, 0, 0, 149, 0, 6, 241, 161, 10, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 94]);
      }
    }
  }
  let se = { video: new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 118, 105, 100, 101, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 86, 105, 100, 101, 111, 72, 97, 110, 100, 108, 101, 114, 0]), audio: new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 115, 111, 117, 110, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 83, 111, 117, 110, 100, 72, 97, 110, 100, 108, 101, 114, 0]) }, st = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0]), si = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]), sr = new Uint8Array([0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0]), ss = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0]), sa = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 1]), sn = new Uint8Array([105, 115, 111, 109]), sl = new Uint8Array([97, 118, 99, 49]), so = new Uint8Array([0, 0, 0, 1]);
  class sh {
    static box(e10) {
      for (var t10 = arguments.length, i10 = Array(t10 > 1 ? t10 - 1 : 0), r10 = 1; r10 < t10; r10++)
        i10[r10 - 1] = arguments[r10];
      let s2 = 8, a2 = i10.length, n2 = a2;
      for (; a2--; )
        s2 += i10[a2].byteLength;
      let l2 = new Uint8Array(s2);
      for (th(l2, 0, s2), th(l2, 4, e10), a2 = 0, s2 = 8; a2 < n2; a2++)
        l2.set(i10[a2], s2), s2 += i10[a2].byteLength;
      return l2;
    }
    static hdlr(e10) {
      return sh.box(eF, se[e10]);
    }
    static mdat(e10) {
      return sh.box(e$, e10);
    }
    static mdhd(e10, t10) {
      let i10 = Math.floor((t10 *= e10) / 4294967296), r10 = Math.floor(t10 % 4294967296);
      return sh.box(eN, new Uint8Array([1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 3, e10 >> 24 & 255, e10 >> 16 & 255, e10 >> 8 & 255, 255 & e10, i10 >> 24, i10 >> 16 & 255, i10 >> 8 & 255, 255 & i10, r10 >> 24, r10 >> 16 & 255, r10 >> 8 & 255, 255 & r10, 85, 196, 0, 0]));
    }
    static mdia(e10) {
      return sh.box(eB, sh.mdhd(e10.timescale || 0, e10.duration || 0), sh.hdlr(e10.type), sh.minf(e10));
    }
    static mfhd(e10) {
      return sh.box(eU, new Uint8Array([0, 0, 0, 0, e10 >> 24, e10 >> 16 & 255, e10 >> 8 & 255, 255 & e10]));
    }
    static minf(e10) {
      return "audio" === e10.type ? sh.box(eG, sh.box(ti, ss), sh.DINF, sh.stbl(e10)) : sh.box(eG, sh.box(tt, sr), sh.DINF, sh.stbl(e10));
    }
    static moof(e10, t10, i10) {
      return sh.box(eV, sh.mfhd(e10), sh.traf(i10, t10));
    }
    static moov(e10) {
      let t10 = e10.length, i10 = [];
      for (; t10--; )
        i10[t10] = sh.trak(e10[t10]);
      return sh.box.apply(null, [eH, sh.mvhd(e10[0].timescale || 0, e10[0].duration || 0)].concat(i10).concat(sh.mvex(e10)));
    }
    static mvex(e10) {
      let t10 = e10.length, i10 = [];
      for (; t10--; )
        i10[t10] = sh.trex(e10[t10]);
      return sh.box.apply(null, [eq, ...i10]);
    }
    static mvhd(e10, t10) {
      let i10 = Math.floor((t10 *= e10) / 4294967296), r10 = Math.floor(t10 % 4294967296), s2 = new Uint8Array([1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 3, e10 >> 24 & 255, e10 >> 16 & 255, e10 >> 8 & 255, 255 & e10, i10 >> 24, i10 >> 16 & 255, i10 >> 8 & 255, 255 & i10, r10 >> 24, r10 >> 16 & 255, r10 >> 8 & 255, 255 & r10, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 64, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 255, 255, 255, 255]);
      return sh.box(eX, s2);
    }
    static sdtp(e10) {
      let t10, i10, r10 = e10.samples || [], s2 = new Uint8Array(4 + r10.length);
      for (t10 = 0; t10 < r10.length; t10++)
        i10 = r10[t10].flags, s2[t10 + 4] = i10.dependsOn << 4 | i10.isDependedOn << 2 | i10.hasRedundancy;
      return sh.box(eQ, s2);
    }
    static stbl(e10) {
      return sh.box(eZ, sh.stsd(e10), sh.box(e3, st), sh.box(e0, st), sh.box(e2, si), sh.box(eJ, st));
    }
    static avc1(e10) {
      let t10, i10, r10, s2 = [], a2 = [];
      for (t10 = 0; t10 < e10.sps.length; t10++)
        r10 = (i10 = e10.sps[t10]).byteLength, s2.push(r10 >>> 8 & 255), s2.push(255 & r10), s2 = s2.concat(Array.prototype.slice.call(i10));
      for (t10 = 0; t10 < e10.pps.length; t10++)
        r10 = (i10 = e10.pps[t10]).byteLength, a2.push(r10 >>> 8 & 255), a2.push(255 & r10), a2 = a2.concat(Array.prototype.slice.call(i10));
      let n2 = sh.box(ex, new Uint8Array([1, s2[3], s2[4], s2[5], 255, 224 | e10.sps.length].concat(s2).concat([e10.pps.length]).concat(a2))), l2 = e10.width, o2 = e10.height, h2 = e10.pixelRatio[0], d2 = e10.pixelRatio[1];
      return sh.box(eI, new Uint8Array([0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, l2 >> 8 & 255, 255 & l2, o2 >> 8 & 255, 255 & o2, 0, 72, 0, 0, 0, 72, 0, 0, 0, 0, 0, 0, 0, 1, 18, 100, 97, 105, 108, 121, 109, 111, 116, 105, 111, 110, 47, 104, 108, 115, 46, 106, 115, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 24, 17, 17]), n2, sh.box(eC, new Uint8Array([0, 28, 156, 128, 0, 45, 198, 192, 0, 45, 198, 192])), sh.box(ez, new Uint8Array([h2 >> 24, h2 >> 16 & 255, h2 >> 8 & 255, 255 & h2, d2 >> 24, d2 >> 16 & 255, d2 >> 8 & 255, 255 & d2])));
    }
    static esds(e10) {
      let t10 = e10.config, i10 = t10.length;
      return new Uint8Array([0, 0, 0, 0, 3, 23 + i10, 0, 1, 0, 4, 15 + i10, 64, 21, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, i10, ...t10, 6, 1, 2]);
    }
    static audioStsd(e10) {
      let t10 = e10.samplerate || 0;
      return new Uint8Array([0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, e10.channelCount || 0, 0, 16, 0, 0, 0, 0, t10 >> 8 & 255, 255 & t10, 0, 0]);
    }
    static mp4a(e10) {
      return sh.box(eK, sh.audioStsd(e10), sh.box(eO, sh.esds(e10)));
    }
    static mp3(e10) {
      return sh.box(eW, sh.audioStsd(e10));
    }
    static ac3(e10) {
      return sh.box(eY, sh.audioStsd(e10), sh.box(ej, e10.config));
    }
    static stsd(e10) {
      let { segmentCodec: t10 } = e10;
      if ("audio" === e10.type) {
        if ("aac" === t10)
          return sh.box(e1, sa, sh.mp4a(e10));
        if ("mp3" === t10 && "mp3" === e10.codec)
          return sh.box(e1, sa, sh.mp3(e10));
      } else if (e10.pps && e10.sps) {
        if ("avc" === t10)
          return sh.box(e1, sa, sh.avc1(e10));
      } else
        throw Error("video track missing pps or sps");
      throw Error(`unsupported ${e10.type} segment codec (${t10}/${e10.codec})`);
    }
    static tkhd(e10) {
      let t10 = e10.id, i10 = (e10.duration || 0) * (e10.timescale || 0), r10 = e10.width || 0, s2 = e10.height || 0, a2 = Math.floor(i10 / 4294967296), n2 = Math.floor(i10 % 4294967296);
      return sh.box(te, new Uint8Array([1, 0, 0, 7, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 3, t10 >> 24 & 255, t10 >> 16 & 255, t10 >> 8 & 255, 255 & t10, 0, 0, 0, 0, a2 >> 24, a2 >> 16 & 255, a2 >> 8 & 255, 255 & a2, n2 >> 24, n2 >> 16 & 255, n2 >> 8 & 255, 255 & n2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 64, 0, 0, 0, r10 >> 8 & 255, 255 & r10, 0, 0, s2 >> 8 & 255, 255 & s2, 0, 0]));
    }
    static traf(e10, t10) {
      let i10 = sh.sdtp(e10), r10 = e10.id, s2 = Math.floor(t10 / 4294967296), a2 = Math.floor(t10 % 4294967296);
      return sh.box(e8, sh.box(e5, new Uint8Array([0, 0, 0, 0, r10 >> 24, r10 >> 16 & 255, r10 >> 8 & 255, 255 & r10])), sh.box(e4, new Uint8Array([1, 0, 0, 0, s2 >> 24, s2 >> 16 & 255, s2 >> 8 & 255, 255 & s2, a2 >> 24, a2 >> 16 & 255, a2 >> 8 & 255, 255 & a2])), sh.trun(e10, i10.length + 16 + 20 + 8 + 16 + 8 + 8), i10);
    }
    static trak(e10) {
      return e10.duration = e10.duration || 4294967295, sh.box(e6, sh.tkhd(e10), sh.mdia(e10));
    }
    static trex(e10) {
      let t10 = e10.id;
      return sh.box(e7, new Uint8Array([0, 0, 0, 0, t10 >> 24, t10 >> 16 & 255, t10 >> 8 & 255, 255 & t10, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1]));
    }
    static trun(e10, t10) {
      let i10, r10, s2, a2, n2, l2, o2 = e10.samples || [], h2 = o2.length, d2 = 12 + 16 * h2, u2 = new Uint8Array(d2);
      for (t10 += 8 + d2, u2.set([+("video" === e10.type), 0, 15, 1, h2 >>> 24 & 255, h2 >>> 16 & 255, h2 >>> 8 & 255, 255 & h2, t10 >>> 24 & 255, t10 >>> 16 & 255, t10 >>> 8 & 255, 255 & t10], 0), i10 = 0; i10 < h2; i10++)
        s2 = (r10 = o2[i10]).duration, a2 = r10.size, n2 = r10.flags, l2 = r10.cts, u2.set([s2 >>> 24 & 255, s2 >>> 16 & 255, s2 >>> 8 & 255, 255 & s2, a2 >>> 24 & 255, a2 >>> 16 & 255, a2 >>> 8 & 255, 255 & a2, n2.isLeading << 2 | n2.dependsOn, n2.isDependedOn << 6 | n2.hasRedundancy << 4 | n2.paddingValue << 1 | n2.isNonSync, 61440 & n2.degradPrio, 15 & n2.degradPrio, l2 >>> 24 & 255, l2 >>> 16 & 255, l2 >>> 8 & 255, 255 & l2], 12 + 16 * i10);
      return sh.box(e9, u2);
    }
    static initSegment(e10) {
      let t10 = sh.moov(e10);
      return tE(sh.FTYP, t10);
    }
    static hvc1(e10) {
      return new Uint8Array();
    }
  }
  function sd(e10) {
    let t10 = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    return function(e11, t11) {
      let i10 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, r10 = arguments.length > 3 && void 0 !== arguments[3] && arguments[3], s2 = e11 * t11 * i10;
      return r10 ? Math.round(s2) : s2;
    }(e10, 1e3, 1 / 9e4, t10);
  }
  function su(e10) {
    let { baseTime: t10, timescale: i10, trackId: r10 } = e10;
    return `${t10 / i10} (${t10}/${i10}) trackId: ${r10}`;
  }
  function sf(e10, t10, i10, r10) {
    return { duration: t10, size: i10, cts: r10, flags: { isLeading: 0, isDependedOn: 0, hasRedundancy: 0, degradPrio: 0, dependsOn: e10 ? 2 : 1, isNonSync: +!e10, paddingValue: 0 } };
  }
  sh.FTYP = sh.box(ew, sn, so, sn, sl), sh.DINF = sh.box(eP, sh.box(eM, new Uint8Array([0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 12, 117, 114, 108, 32, 0, 0, 0, 1])));
  class sc extends es {
    constructor(e10, t10, i10, r10) {
      super("mp4-remuxer", r10), this.observer = void 0, this.config = void 0, this.typeSupported = void 0, this.ISGenerated = false, this._initPTS = null, this._initDTS = null, this.nextVideoTs = null, this.nextAudioTs = null, this.videoSampleDuration = null, this.isAudioContiguous = false, this.isVideoContiguous = false, this.videoTrackConfig = void 0, this.observer = e10, this.config = t10, this.typeSupported = i10, this.ISGenerated = false;
    }
    destroy() {
      this.config = this.videoTrackConfig = this._initPTS = this._initDTS = null;
    }
    resetTimeStamp(e10) {
      let t10 = this._initPTS;
      t10 && e10 && e10.trackId === t10.trackId && e10.baseTime === t10.baseTime && e10.timescale === t10.timescale || this.log(`Reset initPTS: ${t10 ? su(t10) : t10} > ${e10 ? su(e10) : e10}`), this._initPTS = this._initDTS = e10;
    }
    resetNextTimestamp() {
      this.log("reset next timestamp"), this.isVideoContiguous = false, this.isAudioContiguous = false;
    }
    resetInitSegment() {
      this.log("ISGenerated flag reset"), this.ISGenerated = false, this.videoTrackConfig = void 0;
    }
    getVideoStartPts(e10) {
      let t10 = false, i10 = e10[0].pts, r10 = e10.reduce((e11, r11) => {
        let s2 = r11.pts, a2 = s2 - e11;
        return (a2 < -4294967296 && (t10 = true, a2 = (s2 = sg(s2, i10)) - e11), a2 > 0) ? e11 : s2;
      }, i10);
      return t10 && this.debug("PTS rollover detected"), r10;
    }
    remux(e10, t10, i10, r10, s2, a2, n2, l2, o2) {
      let h2, d2, u2, f2, c2, g2, m2 = s2, p2 = s2, v2 = !o2.iframe && e10.pid > -1, E2 = t10.pid > -1, y2 = t10.samples.length, T2 = e10.samples.length > 0, S2 = n2 && y2 > 0 || y2 > 1;
      if ((!v2 || T2) && (!E2 || S2) || this.ISGenerated || n2) {
        let i11;
        if (this.ISGenerated) {
          var L2, A2, R2, b2;
          let e11 = this.videoTrackConfig;
          (e11 && (t10.width !== e11.width || t10.height !== e11.height || (null == (L2 = t10.pixelRatio) ? void 0 : L2[0]) !== (null == (A2 = e11.pixelRatio) ? void 0 : A2[0]) || (null == (R2 = t10.pixelRatio) ? void 0 : R2[1]) !== (null == (b2 = e11.pixelRatio) ? void 0 : b2[1])) || !e11 && S2 || null === this.nextAudioTs && T2) && this.resetInitSegment();
        }
        this.ISGenerated || (u2 = this.generateIS(e10, t10, s2, a2));
        let r11 = this.isVideoContiguous, n3 = -1;
        if (S2 && (n3 = function(e11) {
          for (let t11 = 0; t11 < e11.length; t11++)
            if (e11[t11].key)
              return t11;
          return -1;
        }(t10.samples), !r11 && this.config.forceKeyFrameOnDiscontinuity))
          if (g2 = true, n3 > 0) {
            this.warn(`Dropped ${n3} out of ${y2} video samples due to a missing keyframe`);
            let e11 = this.getVideoStartPts(t10.samples);
            t10.samples = t10.samples.slice(n3), t10.dropped += n3, p2 += (t10.samples[0].pts - e11) / t10.inputTimeScale, i11 = p2;
          } else
            -1 === n3 && (this.warn(`No keyframe found out of ${y2} video samples`), g2 = false);
        if (this.ISGenerated) {
          if (T2 && S2 && s2) {
            let i12 = this.getVideoStartPts(t10.samples), r12 = (sg(e10.samples[0].pts, i12) - i12) / t10.inputTimeScale;
            m2 += Math.max(0, r12), p2 += Math.max(0, -r12);
          }
          if (T2) {
            if (e10.samplerate || (this.warn("regenerate InitSegment as audio detected"), u2 = this.generateIS(e10, t10, s2, a2)), d2 = this.remuxAudio(e10, m2, this.isAudioContiguous, a2, E2 || S2 || l2 === O.AUDIO ? p2 : void 0, o2), S2) {
              let i12 = d2 ? d2.endPTS - d2.startPTS : 0;
              t10.inputTimeScale || (this.warn("regenerate InitSegment as video detected"), u2 = this.generateIS(e10, t10, s2, a2)), h2 = this.remuxVideo(t10, p2, r11, i12, o2);
            }
          } else
            S2 && (h2 = this.remuxVideo(t10, p2, r11, 0, o2));
          h2 && (h2.firstKeyFrame = n3, h2.independent = -1 !== n3, h2.firstKeyFramePTS = i11);
        }
      }
      return this.ISGenerated && this._initPTS && this._initDTS && (i10.samples.length && (c2 = sm(i10, s2, this._initPTS, this._initDTS)), r10.samples.length && (f2 = sp(r10, s2, this._initPTS))), { audio: d2, video: h2, initSegment: u2, independent: g2, text: f2, id3: c2 };
    }
    computeInitPts(e10, t10, i10, r10) {
      let s2 = Math.round(i10 * t10), a2 = sg(e10, s2);
      if (a2 < s2)
        for (this.log(`Adjusting PTS for rollover in timeline near ${(s2 - a2) / t10} ${r10}`); a2 < s2; )
          a2 += 8589934592;
      return a2 - s2;
    }
    generateIS(e10, t10, i10, r10) {
      let s2, a2, n2, l2 = e10.samples, h2 = t10.samples, d2 = this.typeSupported, u2 = {}, f2 = this._initPTS, c2 = !f2 || r10, g2 = "audio/mp4", m2 = -1;
      if (c2 && (s2 = a2 = 1 / 0), e10.config && l2.length) {
        switch (e10.timescale = e10.samplerate, e10.segmentCodec) {
          case "mp3":
            d2.mpeg ? (g2 = "audio/mpeg", e10.codec = "") : d2.mp3 && (e10.codec = "mp3");
            break;
          case "ac3":
            e10.codec = "ac-3";
        }
        if (u2.audio = { id: "audio", container: g2, codec: e10.codec, initSegment: "mp3" === e10.segmentCodec && d2.mpeg ? new Uint8Array(0) : sh.initSegment([e10]), metadata: { channelCount: e10.channelCount } }, c2) {
          m2 = e10.id, n2 = e10.inputTimeScale;
          let t11 = this.computeInitPts(l2[0].pts, n2, i10, "audio");
          (!f2 || n2 !== f2.timescale || 0 === i10 && t11 < f2.baseTime) && (s2 = a2 = t11);
        }
      }
      if (t10.sps && t10.pps && h2.length) {
        if (t10.timescale = t10.inputTimeScale, u2.video = { id: "main", container: "video/mp4", codec: t10.codec, initSegment: sh.initSegment([t10]), metadata: { width: t10.width, height: t10.height } }, c2) {
          m2 = t10.id, n2 = t10.inputTimeScale;
          let e11 = this.getVideoStartPts(h2), r11 = sg(h2[0].dts, e11), l3 = this.computeInitPts(r11, n2, i10, "video"), d3 = this.computeInitPts(e11, n2, i10, "video");
          (!f2 || n2 !== f2.timescale || o(s2) || 0 === i10 && d3 < f2.baseTime) && (a2 = Math.min(a2, l3), s2 = Math.min(s2, !f2 && this.isVideoContiguous ? d3 : l3));
        }
        this.videoTrackConfig = { width: t10.width, height: t10.height, pixelRatio: t10.pixelRatio };
      }
      if (Object.keys(u2).length)
        return this.ISGenerated = true, c2 && o(s2) ? (f2 && this.warn(`Timestamps at playlist time: ${r10 ? "" : "~"}${i10} ${s2 / n2} != initPTS: ${f2.baseTime / f2.timescale} (${f2.baseTime}/${f2.timescale}) trackId: ${f2.trackId}`), this.log(`Found initPTS at playlist time: ${i10} offset: ${s2 / n2} (${s2}/${n2}) trackId: ${m2}`), this._initPTS = { baseTime: s2, timescale: n2, trackId: m2 }, this._initDTS = { baseTime: a2, timescale: n2, trackId: m2 }) : s2 = n2 = void 0, { tracks: u2, initPTS: s2, timescale: n2, trackId: m2 };
    }
    remuxVideo(e10, t10, i10, r10, s2) {
      let a2, l2, o2, h2 = e10.inputTimeScale, d2 = e10.samples, g2 = [], m2 = d2.length, p2 = this._initPTS, v2 = p2.baseTime * h2 / p2.timescale, E2 = this.nextVideoTs, y2 = 8, T2 = this.videoSampleDuration, S2 = 1 / 0, L2 = -1 / 0, A2 = false;
      if (!i10 || null === E2) {
        let e11 = v2 + t10 * h2, r11 = d2[0].pts - sg(d2[0].dts, d2[0].pts);
        tb() && null !== E2 && 15e3 > Math.abs(e11 - r11 - (E2 + v2)) ? i10 = true : E2 = e11 - r11 - v2;
      }
      let R2 = E2 + v2;
      for (let e11 = 0; e11 < m2; e11++) {
        let t11 = d2[e11];
        t11.pts = sg(t11.pts, R2), t11.dts = sg(t11.dts, R2), t11.dts < d2[e11 > 0 ? e11 - 1 : e11].dts && (A2 = true);
      }
      A2 && d2.sort(function(e11, t11) {
        let i11 = e11.dts - t11.dts, r11 = e11.pts - t11.pts;
        return i11 || r11;
      }), a2 = d2[0].dts;
      let b2 = (l2 = d2[d2.length - 1].dts) - a2, D2 = b2 ? Math.round(b2 / (m2 - 1)) : T2 || e10.inputTimeScale / 30;
      if (i10) {
        let i11 = a2 - R2, r11 = i11 > D2, s3 = i11 < -1;
        if ((r11 || s3) && (r11 ? this.warn(`${(e10.segmentCodec || "").toUpperCase()}: ${sd(i11, true)} ms (${i11}dts) hole between fragments detected at ${t10.toFixed(3)}`) : this.warn(`${(e10.segmentCodec || "").toUpperCase()}: ${sd(-i11, true)} ms (${i11}dts) overlapping between fragments detected at ${t10.toFixed(3)}`), !s3 || R2 >= d2[0].pts || tb())) {
          a2 = R2;
          let e11 = d2[0].pts - i11;
          if (r11)
            d2[0].dts = a2, d2[0].pts = e11;
          else {
            let t11 = true;
            for (let r12 = 0; r12 < d2.length && (!(d2[r12].dts > e11) || !t11); r12++) {
              let e12 = d2[r12].pts;
              if (d2[r12].dts -= i11, d2[r12].pts -= i11, r12 < d2.length - 1) {
                let i12 = d2[r12 + 1].pts;
                t11 = i12 <= d2[r12].pts == i12 <= e12;
              }
            }
          }
          this.log(`Video: Initial PTS/DTS adjusted: ${sd(e11, true)}/${sd(a2, true)}, delta: ${sd(i11, true)} ms`);
        }
      }
      let _2 = 0, k2 = 0, I2 = a2 = Math.max(0, a2);
      for (let e11 = 0; e11 < m2; e11++) {
        let t11 = d2[e11], i11 = t11.units, r11 = i11.length, s3 = 0;
        for (let e12 = 0; e12 < r11; e12++)
          s3 += i11[e12].data.length;
        k2 += s3, _2 += r11, t11.length = s3, t11.dts < I2 ? (t11.dts = I2, I2 += D2 / 4 | 0 || 1) : I2 = t11.dts, S2 = Math.min(t11.pts, S2), L2 = Math.max(t11.pts, L2);
      }
      l2 = d2[m2 - 1].dts;
      let x2 = k2 + 4 * _2 + 8;
      try {
        o2 = new Uint8Array(x2);
      } catch (e11) {
        this.observer.emit(c.ERROR, c.ERROR, { type: u.MUX_ERROR, details: f.REMUX_ALLOC_ERROR, fatal: false, chunkMeta: s2, error: e11, bytes: x2, reason: `fail allocating video mdat ${x2}` });
        return;
      }
      th(o2, 0, x2), th(o2, 4, e$);
      let C2 = false, P2 = 1 / 0, M2 = 1 / 0, O2 = -1 / 0, w2 = -1 / 0;
      for (let e11 = 0; e11 < m2; e11++) {
        let t11, a3 = d2[e11], n2 = a3.units, l3 = 0;
        for (let e12 = 0, t12 = n2.length; e12 < t12; e12++) {
          let t13 = n2[e12], i11 = t13.data, r11 = t13.data.byteLength;
          th(o2, y2, r11), y2 += 4, o2.set(i11, y2), y2 += r11, l3 += 4 + r11;
        }
        if (e11 < m2 - 1)
          T2 = d2[e11 + 1].dts - a3.dts, t11 = d2[e11 + 1].pts - a3.pts;
        else {
          let i11 = this.config, s3 = e11 > 0 ? a3.dts - d2[e11 - 1].dts : D2;
          if (t11 = e11 > 0 ? a3.pts - d2[e11 - 1].pts : D2, i11.stretchShortVideoTrack && null !== this.nextAudioTs) {
            let e12 = Math.floor(i11.maxBufferHole * h2), t12 = (r10 ? S2 + r10 * h2 : this.nextAudioTs + v2) - a3.pts;
            t12 > e12 ? ((T2 = t12 - s3) < 0 ? T2 = s3 : C2 = true, this.log(`It is approximately ${t12 / 90} ms to the next segment; using duration ${T2 / 90} ms for the last video frame.`)) : T2 = s3;
          } else
            T2 = s3;
        }
        let u2 = Math.round(a3.pts - a3.dts);
        if (P2 = Math.min(P2, T2), O2 = Math.max(O2, T2), M2 = Math.min(M2, t11), w2 = Math.max(w2, t11), !i10 && 0 === e11 && u2 > T2) {
          let e12 = Math.round(u2 / D2) * D2;
          e12 - u2 == 1 && (this.log(`pad first CTS ${u2} -> ${e12} of sn: ${s2.sn}`), u2 = e12);
        }
        g2.push(sf(a3.key, T2, l3, u2));
      }
      if (g2.length) {
        let e11 = tb();
        if (e11) {
          if (e11 < 70) {
            let e12 = g2[0].flags;
            e12.dependsOn = 2, e12.isNonSync = 0;
          }
        } else if (function() {
          if (void 0 === n) {
            let e12 = tA.match(/Safari\/(\d+)/i);
            n = e12 ? parseInt(e12[1]) : 0;
          }
          return n;
        }() && w2 - M2 < O2 - P2 && D2 / O2 < 0.025 && 0 === g2[0].cts) {
          this.warn("Found irregular gaps in sample duration. Using PTS instead of DTS to determine MP4 sample duration.");
          let e12 = a2;
          for (let t11 = 0, i11 = g2.length; t11 < i11; t11++) {
            let r11 = e12 + g2[t11].duration, s3 = e12 + g2[t11].cts;
            if (t11 < i11 - 1) {
              let e13 = r11 + g2[t11 + 1].cts;
              g2[t11].duration = e13 - s3;
            } else
              g2[t11].duration = t11 ? g2[t11 - 1].duration : D2;
            g2[t11].cts = 0, e12 = r11;
          }
        }
      }
      let F2 = l2 + (T2 = C2 || !T2 ? D2 : T2);
      this.nextVideoTs = E2 = F2 - v2, this.videoSampleDuration = T2, this.isVideoContiguous = true;
      let $2 = { data1: sh.moof(s2.sn, a2, K(e10, { samples: g2 })), data2: o2, startPTS: (S2 - v2) / h2, endPTS: (L2 + T2 - v2) / h2, startDTS: (a2 - v2) / h2, endDTS: E2 / h2, type: "video", hasAudio: false, hasVideo: true, nb: g2.length, dropped: e10.dropped };
      return e10.samples = [], e10.dropped = 0, $2;
    }
    getSamplesPerFrame(e10) {
      switch (e10.segmentCodec) {
        case "mp3":
          return 1152;
        case "ac3":
          return 1536;
        default:
          return 1024;
      }
    }
    remuxAudio(e10, t10, i10, r10, s2, a2) {
      let n2, l2 = e10.inputTimeScale, o2 = e10.samplerate ? e10.samplerate : l2, h2 = l2 / o2, d2 = this.getSamplesPerFrame(e10), g2 = d2 * h2, m2 = this._initPTS, p2 = "mp3" === e10.segmentCodec && this.typeSupported.mpeg, v2 = [], E2 = void 0 !== s2, y2 = e10.samples, T2 = 8 * !p2, S2 = this.nextAudioTs || -1, L2 = m2.baseTime * l2 / m2.timescale, A2 = L2 + t10 * l2;
      if (this.isAudioContiguous = i10 = i10 || y2.length && S2 > 0 && (r10 && 9e3 > Math.abs(A2 - (S2 + L2)) || Math.abs(sg(y2[0].pts, A2) - (S2 + L2)) < 20 * g2), y2.forEach(function(e11) {
        e11.pts = sg(e11.pts, A2);
      }), !i10 || S2 < 0) {
        let e11 = y2.length;
        if (e11 !== (y2 = y2.filter((e12) => e12.pts >= 0)).length && this.warn(`Removed ${y2.length - e11} of ${e11} samples (initPTS ${L2} / ${l2})`), !y2.length)
          return;
        S2 = 0 === s2 ? 0 : r10 && !E2 ? Math.max(0, A2 - L2) : y2[0].pts - L2;
      }
      if ("aac" === e10.segmentCodec) {
        let t11 = this.config.maxAudioFramesDrift;
        for (let i11 = 0, r11 = S2 + L2; i11 < y2.length; i11++) {
          let s3 = y2[i11], a3 = s3.pts, n3 = a3 - r11, o3 = Math.abs(1e3 * n3 / l2);
          if (n3 <= -t11 * g2 && E2)
            0 === i11 && (this.warn(`Audio frame @ ${(a3 / l2).toFixed(3)}s overlaps marker by ${Math.round(1e3 * n3 / l2)} ms.`), this.nextAudioTs = S2 = a3 - L2, r11 = a3);
          else if (n3 >= t11 * g2 && o3 < 1e4 && E2) {
            let t12 = Math.round(n3 / g2);
            for (r11 = a3 - t12 * g2; r11 < L2 && t12 && g2; )
              t12--, r11 += g2;
            0 === i11 && (this.nextAudioTs = S2 = r11 - L2), this.warn(`Injecting ${t12} audio frames @ ${((r11 - L2) / l2).toFixed(3)}s due to ${Math.round(1e3 * n3 / l2)} ms gap.`);
            for (let a4 = 0; a4 < t12; a4++) {
              let t13 = r7.getSilentFrame(e10.parsedCodec || e10.manifestCodec || e10.codec, e10.channelCount);
              t13 || (this.log("Unable to get silent frame for given audio codec; duplicating last frame instead."), t13 = s3.unit.subarray()), y2.splice(i11, 0, { unit: t13, pts: r11 }), r11 += g2, i11++;
            }
          }
          s3.pts = r11, r11 += g2;
        }
      }
      let R2 = null, b2 = null, D2 = 0, _2 = y2.length;
      for (; _2--; )
        D2 += y2[_2].unit.byteLength;
      for (let t11 = 0, r11 = y2.length; t11 < r11; t11++) {
        let r12 = y2[t11], s3 = r12.unit, l3 = r12.pts;
        if (null !== b2)
          v2[t11 - 1].duration = Math.round((l3 - b2) / h2);
        else {
          if (i10 && "aac" === e10.segmentCodec && (l3 = S2 + L2), R2 = l3, !(D2 > 0))
            return;
          D2 += T2;
          try {
            n2 = new Uint8Array(D2);
          } catch (e11) {
            this.observer.emit(c.ERROR, c.ERROR, { type: u.MUX_ERROR, details: f.REMUX_ALLOC_ERROR, fatal: false, chunkMeta: a2, error: e11, bytes: D2, reason: `fail allocating audio mdat ${D2}` });
            return;
          }
          p2 || (th(n2, 0, D2), th(n2, 4, e$));
        }
        n2 && n2.set(s3, T2);
        let o3 = s3.byteLength;
        T2 += o3, v2.push(sf(true, d2, o3, 0)), b2 = l3;
      }
      let k2 = v2.length;
      if (!k2)
        return;
      let I2 = v2[v2.length - 1];
      S2 = b2 - L2, this.nextAudioTs = S2 + h2 * I2.duration;
      let x2 = p2 ? new Uint8Array(0) : sh.moof(e10.sequenceNumber++, R2 / h2, K({}, e10, { samples: v2 }));
      e10.samples = [];
      let C2 = (R2 - L2) / l2, P2 = this.nextAudioTs / l2, M2 = { data1: x2, data2: n2, startPTS: C2, endPTS: P2, startDTS: C2, endDTS: P2, type: "audio", hasAudio: true, hasVideo: false, nb: k2 };
      return this.isAudioContiguous = true, M2;
    }
  }
  function sg(e10, t10) {
    let i10;
    if (null === t10)
      return e10;
    for (i10 = t10 < e10 ? -8589934592 : 8589934592; Math.abs(e10 - t10) > 4294967296; )
      e10 += i10;
    return e10;
  }
  function sm(e10, t10, i10, r10) {
    let s2 = e10.samples.length;
    if (!s2)
      return;
    let a2 = e10.inputTimeScale;
    for (let n3 = 0; n3 < s2; n3++) {
      let s3 = e10.samples[n3];
      s3.pts = sg(s3.pts - i10.baseTime * a2 / i10.timescale, t10 * a2) / a2, s3.dts = sg(s3.dts - r10.baseTime * a2 / r10.timescale, t10 * a2) / a2;
    }
    let n2 = e10.samples;
    return e10.samples = [], { samples: n2 };
  }
  function sp(e10, t10, i10) {
    let r10 = e10.samples.length;
    if (!r10)
      return;
    let s2 = e10.inputTimeScale;
    for (let a3 = 0; a3 < r10; a3++) {
      let r11 = e10.samples[a3];
      r11.pts = sg(r11.pts - i10.baseTime * s2 / i10.timescale, t10 * s2) / s2;
    }
    e10.samples.sort((e11, t11) => e11.pts - t11.pts);
    let a2 = e10.samples;
    return e10.samples = [], { samples: a2 };
  }
  function sv(e10, t10) {
    let i10 = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
    return (null == e10 ? void 0 : e10.start) !== void 0 ? (e10.start + (i10 ? e10.duration : 0)) / e10.timescale : t10;
  }
  function sE(e10, t10, i10) {
    let r10 = e10.codec;
    return r10 && r10.length > 4 ? r10 : t10 === w ? "ec-3" === r10 || "ac-3" === r10 || "alac" === r10 ? r10 : "fLaC" === r10 || "Opus" === r10 ? tw(r10, false) : (i10.warn(`Unhandled audio codec "${r10}" in mp4 MAP`), r10 || "mp4a") : "mjpg" === r10 ? r10 : (i10.warn(`Unhandled video codec "${r10}" in mp4 MAP`), r10 || "avc1");
  }
  try {
    l = self.performance.now.bind(self.performance);
  } catch (e10) {
    l = Date.now;
  }
  let sy = [{ demux: class {
    constructor(e10, t10, i10, r10 = eh) {
      this.remainderData = null, this.timeOffset = 0, this.config = void 0, this.videoTrack = void 0, this.audioTrack = void 0, this.id3Track = void 0, this.txtTrack = void 0, this.initData = void 0, this.logger = void 0, this.config = t10, this.logger = r10;
    }
    resetTimeStamp() {
    }
    resetInitSegment(e10, t10, i10, r10) {
      let s2 = this.videoTrack = rB("video", 1), a2 = this.audioTrack = rB("audio", 1), n2 = this.txtTrack = rB("text", 1);
      if (this.id3Track = rB("id3", 1), this.initData = void 0, this.timeOffset = 0, !(null != e10 && e10.byteLength))
        return;
      let l2 = this.initData = tu(e10);
      if (l2.video) {
        let { id: e11, timescale: t11, codec: i11, supplemental: r11 } = l2.video;
        s2.id = e11, s2.timescale = n2.timescale = t11, s2.codec = i11, s2.supplemental = r11;
      }
      if (l2.audio) {
        let { id: e11, timescale: t11, codec: i11 } = l2.audio;
        a2.id = e11, a2.timescale = t11, a2.codec = i11;
      }
      n2.id = tr.text, s2.sampleDuration = 0, s2.duration = a2.duration = r10;
    }
    resetContiguity() {
      this.remainderData = null;
    }
    static probe(e10) {
      let t10 = e10.byteLength;
      for (let i10 = 0; i10 < t10; ) {
        let r10 = ta(e10, i10);
        if (r10 > 8 && ta(e10, i10 + 4) === eV)
          return true;
        i10 = r10 > 1 ? i10 + r10 : t10;
      }
      return false;
    }
    demux(e10, t10, i10) {
      this.timeOffset = t10;
      let r10 = e10, s2 = this.videoTrack, a2 = this.txtTrack;
      if (this.config.progressive) {
        this.remainderData && (r10 = tE(this.remainderData, e10));
        let t11 = function(e11) {
          let t12 = { valid: null, remainder: null }, i11 = td(e11, ["moof"]);
          if (i11.length < 2)
            return t12.remainder = e11, t12;
          let r11 = i11[i11.length - 1];
          return t12.valid = e11.slice(0, r11.byteOffset - 8), t12.remainder = e11.slice(r11.byteOffset - 8), t12;
        }(r10);
        this.remainderData = t11.remainder, s2.samples = t11.valid || new Uint8Array();
      } else
        s2.samples = r10;
      let n2 = this.extractID3Track(s2, t10), l2 = this.parseFragment(s2, a2, t10, i10);
      return { videoTrack: s2, audioTrack: this.audioTrack, id3Track: n2, textTrack: this.txtTrack, initData: this.initData, sampleData: l2 };
    }
    flush(e10, t10) {
      let i10 = this.timeOffset, r10 = this.videoTrack, s2 = this.txtTrack;
      r10.samples = this.remainderData || new Uint8Array(), this.remainderData = null;
      let a2 = this.extractID3Track(r10, this.timeOffset), n2 = this.parseFragment(r10, s2, i10, t10);
      return { videoTrack: r10, audioTrack: rB(), id3Track: a2, textTrack: rB(), initData: this.initData, sampleData: n2 };
    }
    parseFragment(e10, t10, i10, r10) {
      var s2;
      let a2, n2, l2, o2, h2, d2 = this.initData;
      if (d2 && r10) {
        let { samples: r11, sampleData: s3 } = function(e11, t11, i11, r12) {
          let s4 = arguments.length > 4 && void 0 !== arguments[4] && arguments[4], a3 = [], n3 = tv(t11.samples, i11, r12, s4, { isHEVCFlavor: ty(t11.codec), samples: a3, timeOffset: e11, timescale: t11.timescale, trackId: t11.id });
          return { samples: a3, sampleData: { includeSampleDetails: s4, tracks: n3 } };
        }(i10, e10, d2, this.logger, false);
        return t10.samples = r11, s3;
      }
      s2 = i10, a2 = [], n2 = e10.samples, l2 = e10.timescale, o2 = e10.id, h2 = false, td(n2, ["moof"]).map((t11) => {
        let i11 = t11.byteOffset - 8;
        td(t11, ["traf"]).map((t12) => {
          let r11 = td(t12, ["tfdt"]).map((e11) => {
            let t13 = e11[0], i12 = ta(e11, 4);
            return 1 === t13 && (i12 *= 4294967296, i12 += ta(e11, 8)), i12 / l2;
          })[0];
          return void 0 !== r11 && (s2 = r11), td(t12, ["tfhd"]).map((r12) => {
            let d3 = ta(r12, 4), u2 = 16777215 & ta(r12, 0), f2 = (1 & u2) != 0, c2 = 0, g2 = 0, m2 = 0, p2 = 8;
            d3 === o2 && (f2 ? (c2 = ta(r12, p2), p2 += 4, c2 *= 4294967296, c2 += ta(r12, p2), p2 += 4) : f2 || (131072 & u2) == 0 || (c2 = i11), (2 & u2) != 0 && (p2 += 4), (8 & u2) != 0 && (g2 = ta(r12, p2), p2 += 4), (16 & u2) != 0 && (m2 = ta(r12, p2), p2 += 4), (32 & u2) != 0 && (p2 += 4), "video" === e10.type && (h2 = ty(e10.codec)), td(t12, ["trun"]).map((t13) => {
              let i12 = t13[0], r13 = 16777215 & ta(t13, 0), o3 = 0, d4 = (256 & r13) != 0, u3 = 0, f3 = (512 & r13) != 0, p3 = 0, v2 = (1024 & r13) != 0, E2 = (2048 & r13) != 0, y2 = 0, T2 = ta(t13, 4), S2 = 8;
              (1 & r13) != 0 && (o3 = ta(t13, S2), S2 += 4), (4 & r13) != 0 && (S2 += 4);
              let L2 = c2 + o3;
              for (let r14 = 0; r14 < T2; r14++) {
                if (d4 ? (u3 = ta(t13, S2), S2 += 4) : u3 = g2, f3 ? (p3 = ta(t13, S2), S2 += 4) : p3 = m2, v2 && (S2 += 4), E2 && (y2 = 0 === i12 ? ta(t13, S2) : to(t13, S2), S2 += 4), e10.type === F) {
                  let e11 = 0;
                  for (; e11 < p3; ) {
                    let t14 = ta(n2, L2);
                    L2 += 4, tT(h2, n2[L2]) && tS(n2.subarray(L2, L2 + t14), h2 ? 2 : 1, s2 + y2 / l2, a2), L2 += t14, e11 += t14 + 4;
                  }
                }
                s2 += u3 / l2;
              }
            }));
          });
        });
      }), t10.samples = a2;
    }
    extractID3Track(e10, t10) {
      let i10 = this.id3Track;
      if (e10.samples.length) {
        let r10 = td(e10.samples, ["emsg"]);
        r10 && r10.forEach((e11) => {
          let r11 = function(e12) {
            let t11, i11 = e12[0], r12 = "", s2 = "", a2 = 0, n2 = 0, l2 = 0, o2 = 0, d2 = 4;
            if (0 === i11) {
              let t12 = tl(e12, d2), i12 = null !== t12 ? tl(e12, d2 + t12.length) : null;
              null !== t12 && null !== i12 ? (r12 = t12, s2 = i12, d2 += t12.length + i12.length, a2 = ta(e12, d2), d2 += 4, n2 = ta(e12, d2), d2 += 4, l2 = ta(e12, d2), d2 += 4, o2 = ta(e12, d2), d2 += 4) : (eh.warn(`Unterminated ${null === t12 ? "scheme_id_uri" : "value"} in parsing emsg box: version 0 box ends inside a string, dropping all of its fields`), d2 = e12.length);
            } else if (1 === i11) {
              a2 = ta(e12, d2);
              let i12 = ta(e12, d2 += 4), n3 = ta(e12, d2 += 4);
              d2 += 4, h(t11 = 4294967296 * i12 + n3) || (t11 = Number.MAX_SAFE_INTEGER, eh.warn("Presentation time exceeds safe integer limit and wrapped to max safe integer in parsing emsg box")), l2 = ta(e12, d2), d2 += 4, o2 = ta(e12, d2);
              let u2 = tl(e12, d2 += 4), f2 = null !== u2 ? tl(e12, d2 + u2.length) : null;
              null !== u2 && (r12 = u2, d2 += u2.length), null !== f2 ? (s2 = f2, d2 += f2.length) : (eh.warn(`Unterminated ${null === u2 ? "scheme_id_uri" : "value"} in parsing emsg box: version 1 box ends inside a string, dropping its ${null === u2 ? "strings and payload" : "value and payload"}`), d2 = e12.length);
            }
            return { schemeIdUri: r12, value: s2, timeScale: a2, presentationTime: t11, presentationTimeDelta: n2, eventDuration: l2, id: o2, payload: e12.subarray(d2, e12.byteLength) };
          }(e11);
          if (rZ.test(r11.schemeIdUri)) {
            let e12 = rJ(r11, t10), s2 = 4294967295 === r11.eventDuration ? 1 / 0 : r11.eventDuration / r11.timeScale;
            s2 <= 1e-3 && (s2 = 1 / 0);
            let a2 = r11.payload;
            i10.samples.push({ data: a2, len: a2.byteLength, dts: e12, pts: e12, type: r_.emsg, duration: s2 });
          } else if (this.config.enableEmsgKLVMetadata) {
            let e12 = this.config.emsgKLVSchemaUri || r_.misbklv;
            if (r11.schemeIdUri.startsWith(e12)) {
              let e13 = rJ(r11, t10);
              i10.samples.push({ data: r11.payload, len: r11.payload.byteLength, dts: e13, pts: e13, type: r_.misbklv, duration: 1 / 0 });
            }
          }
        });
      }
      return i10;
    }
    demuxSampleAes(e10, t10, i10) {
      return Promise.reject(Error("The MP4 demuxer does not support SAMPLE-AES decryption"));
    }
    destroy() {
      this.config = null, this.remainderData = null, this.videoTrack = this.audioTrack = this.id3Track = this.txtTrack = void 0, this.initData = void 0;
    }
  }, remux: class extends es {
    constructor(e10, t10, i10, r10) {
      super("passthrough-remuxer", r10), this.observer = void 0, this.emitInitSegment = false, this.audioCodec = void 0, this.videoCodec = void 0, this.initData = void 0, this.initPTS = null, this.initTracks = void 0, this.lastEndTime = null, this.isVideoContiguous = false, this.videoOnlyRemux = false, this.decryptdata = null, this.pendingInitSegment = void 0, this.observer = e10;
    }
    destroy() {
      this.observer && this.observer.removeAllListeners(), this.observer = null;
    }
    resetTimeStamp(e10) {
      this.lastEndTime = null;
      let t10 = this.initPTS;
      t10 && e10 && t10.baseTime === e10.baseTime && t10.timescale === e10.timescale || (this.initPTS = e10);
    }
    resetNextTimestamp() {
      this.isVideoContiguous = false, this.lastEndTime = null;
    }
    resetInitSegment(e10, t10, i10, r10) {
      this.audioCodec = t10, this.videoCodec = i10, this.decryptdata = r10, this.pendingInitSegment = e10, this.videoOnlyRemux = false, this.initTracks = void 0, this.initData = void 0, this.emitInitSegment = true;
    }
    generateInitSegment(e10, t10, i10) {
      this.videoOnlyRemux = false;
      let { audioCodec: r10, videoCodec: s2 } = this;
      if (!(null != e10 && e10.byteLength)) {
        this.initTracks = void 0, this.initData = void 0;
        return;
      }
      let { audio: a2, video: n2 } = this.initData = i10 || tu(e10);
      if (t10)
        !function(e11, t11) {
          if (!e11 || !t11)
            return;
          let i11 = t11.keyId;
          (null == i11 ? void 0 : i11.byteLength) === 16 && t11.isCommonEncryption && tp(e11, (e12, t12) => {
            let r11 = e12.subarray(8, 24);
            r11.some((e13) => 0 !== e13) || (eh.log(`[eme] Patching keyId in 'enc${t12 ? "a" : "v"}>sinf>>tenc' box: ${eD(r11)} -> ${eD(i11)}`), e12.set(i11, 8));
          });
        }(e10, t10);
      else {
        let e11 = a2 || n2;
        null != e11 && e11.encrypted && this.warn(`Init segment with encrypted track with has no key ("${e11.codec}")!`);
      }
      a2 && (r10 = sE(a2, w, this)), n2 && (s2 = sE(n2, F, this));
      let l2 = {};
      a2 && n2 ? l2.audiovideo = { container: "video/mp4", codec: r10 + "," + s2, supplemental: n2.supplemental, encrypted: n2.encrypted, initSegment: e10, id: "main" } : a2 ? l2.audio = { container: "audio/mp4", codec: r10, encrypted: a2.encrypted, initSegment: e10, id: "audio" } : n2 ? l2.video = { container: "video/mp4", codec: s2, supplemental: n2.supplemental, encrypted: n2.encrypted, initSegment: e10, id: "main" } : this.warn("initSegment does not contain moov or trak boxes."), this.initTracks = l2;
    }
    remux(e10, t10, i10, r10, s2, a2, n2, l2, h2, d2, u2) {
      var f2, c2;
      let g2, { initPTS: m2, lastEndTime: p2 } = this, v2 = { audio: void 0, video: void 0, text: void 0, id3: i10, initSegment: void 0 };
      o(p2) || (p2 = this.lastEndTime = s2 || 0);
      let E2 = t10.samples;
      if (!E2.length)
        return v2;
      let y2 = this.pendingInitSegment;
      y2 && (this.pendingInitSegment = void 0, this.generateInitSegment(y2, this.decryptdata, d2));
      let T2 = { initPTS: void 0, timescale: void 0, trackId: void 0 }, S2 = this.initData;
      if (null != (f2 = S2) && f2.length || (this.generateInitSegment(E2), S2 = this.initData), !(null != (c2 = S2) && c2.length))
        return this.warn("Failed to generate initSegment."), v2;
      this.emitInitSegment && (T2.tracks = this.initTracks, v2.initSegment = T2, this.emitInitSegment = false);
      let L2 = u2 && 1 ? u2.tracks : function(e11, t11, i11, r11) {
        let s3 = !(arguments.length > 4) || void 0 === arguments[4] || arguments[4];
        return tv(e11, t11, r11, s3);
      }(E2, S2, h2, this, false), A2 = S2.audio ? L2[S2.audio.id] : null, R2 = S2.video ? L2[S2.video.id] : null, b2 = !!S2.audio, D2 = !!S2.video, _2 = "";
      b2 && (_2 += "audio"), D2 && (_2 += "video");
      let k2 = sv(R2, 1 / 0), I2 = sv(A2, 1 / 0), x2 = sv(R2, 0, true), C2 = sv(A2, 0, true), P2 = s2, M2 = 0;
      R2 && A2 && S2.audio && (I2 > x2 || k2 > C2) && this.warn(`audio and video track sample timestamps do not overlap. v: ${k2}-${x2} a: ${I2}-${C2}}`, R2, A2);
      let O2 = !!A2 && (!R2 || !m2 && I2 < k2 || !!m2 && m2.trackId === S2.audio.id), w2 = O2 ? A2 : R2;
      if (!w2)
        return this.log(`No media samples found in ${l2} ${h2.level} ${-1 === h2.part ? "" : `part: ${h2.part} of`} sn: ${h2.sn} at playlist time: ${s2}`), v2;
      M2 = O2 ? C2 - I2 : x2 - k2;
      let F2 = w2.timescale, $2 = w2.start - s2 * F2, N2 = O2 ? S2.audio.id : S2.video.id;
      if (P2 = w2.start / F2, !(m2 && h2.id > 1) && (a2 || !m2) && (function(e11, t11, i11, r11) {
        if (null === e11)
          return true;
        let s3 = Math.max(r11, 1);
        return Math.abs(t11 - e11.baseTime / e11.timescale - i11) >= s3;
      }(m2, P2, s2, M2) || F2 !== m2.timescale)) {
        let e11 = false, t11 = O2 ? "audio" : "video";
        if (m2) {
          let i11 = 0 !== s2 ? P2 / s2 : 1 + P2 / 1;
          e11 = P2 >= 0 && 1e-3 > Math.abs(1 - i11), this.log(`${t11} timestamps in track ${N2} at playlist time: ${a2 ? "" : "~"}${s2} maps to ${P2} with initPTS: ${m2.baseTime / m2.timescale} (${$2 / F2 - m2.baseTime / m2.timescale}s diff) (${_2}) drift estimate: ${i11} ${e11 ? "(ignoring drift)" : "remapping timestamps (initPTS)"}`);
        }
        e11 || (this.log(`Found initPTS in ${t11} track ${N2} at playlist time: ${s2} offset: ${P2 - s2} (${$2}/${F2})`), m2 = null, T2.initPTS = $2, T2.timescale = F2, T2.trackId = N2);
      }
      m2 ? (T2.initPTS = m2.baseTime, T2.timescale = m2.timescale, T2.trackId = m2.trackId) : (T2.timescale && void 0 !== T2.trackId && void 0 !== T2.initPTS || (this.warn("Could not set initPTS"), T2.initPTS = P2, T2.timescale = 1, T2.trackId = -1), this.initPTS = m2 = { baseTime: T2.initPTS, timescale: T2.timescale, trackId: T2.trackId });
      let B2 = P2 - m2.baseTime / m2.timescale, U2 = B2 + M2, G2 = D2 && (null == w2 ? void 0 : w2.ptsMin) !== void 0 ? w2.ptsMin / w2.timescale - m2.baseTime / m2.timescale : B2, V2 = D2 && null != w2 && w2.ptsMax ? w2.ptsMax / w2.timescale - m2.baseTime / m2.timescale : U2;
      M2 > 0 ? this.lastEndTime = U2 : (this.warn("Duration parsed from mp4 should be greater than zero"), this.resetNextTimestamp());
      let H2 = { data1: E2, data2: g2, startPTS: G2, startDTS: B2, endPTS: V2, endDTS: U2, type: _2, hasAudio: b2, hasVideo: D2, nb: 1, dropped: 0, encrypted: !!S2.audio && S2.audio.encrypted || !!S2.video && S2.video.encrypted };
      v2.audio = b2 && !D2 ? H2 : void 0, v2.video = D2 ? H2 : void 0;
      let K2 = this.isVideoContiguous, W2 = null == R2 ? void 0 : R2.sampleCount;
      if (W2) {
        let e11 = R2.keyFrameIndex, t11 = -1 !== e11;
        H2.nb = W2, H2.dropped = 0 === e11 || K2 ? 0 : t11 ? e11 : W2, H2.independent = t11, H2.firstKeyFrame = e11, t11 && R2.keyFrameStart && (H2.firstKeyFramePTS = (R2.keyFrameStart - m2.baseTime) / m2.timescale), K2 || (v2.independent = t11), this.isVideoContiguous || (this.isVideoContiguous = t11), H2.dropped && this.warn(`fmp4 does not start with IDR: firstIDR ${e11}/${W2} dropped: ${H2.dropped} start: ${H2.firstKeyFramePTS || "NA"}`);
      }
      return v2.initSegment = T2, v2.id3 = sm(i10, s2, m2, m2), r10.samples.length && (v2.text = sp(r10, s2, m2)), v2;
    }
  } }, { demux: r3, remux: sc }, { demux: class extends rU {
    constructor(e10, t10) {
      super(), this.observer = void 0, this.config = void 0, this.sampleAes = null, this.observer = e10, this.config = t10;
    }
    resetInitSegment(e10, t10, i10, r10) {
      super.resetInitSegment(e10, t10, i10, r10), this._audioTrack = { container: "audio/adts", type: "audio", id: 2, pid: -1, sequenceNumber: 0, segmentCodec: "aac", samples: [], manifestCodec: t10, duration: r10, inputTimeScale: 9e4, dropped: 0 };
    }
    static probe(e10, t10) {
      if (!e10)
        return false;
      let i10 = eT(e10, 0), r10 = (null == i10 ? void 0 : i10.length) || 0;
      if (rz(e10, r10))
        return false;
      for (let i11 = e10.length; r10 < i11; r10++)
        if (function(e11, t11) {
          if (rF(e11, t11)) {
            let i12 = rO(e11, t11);
            if (t11 + i12 >= e11.length)
              return false;
            let r11 = rw(e11, t11);
            if (r11 <= i12)
              return false;
            let s2 = t11 + r11;
            return s2 === e11.length || rF(e11, s2);
          }
          return false;
        }(e10, r10))
          return t10.log("ADTS sync word found !"), true;
      return false;
    }
    canParse(e10, t10) {
      return t10 + 5 < e10.length && rM(e10, t10) && rw(e10, t10) <= e10.length - t10;
    }
    appendFrame(e10, t10, i10) {
      r$(e10, this.observer, t10, i10, e10.manifestCodec);
      let r10 = rN(e10, t10, i10, this.basePTS, this.frameIndex);
      if ((null == r10 ? void 0 : r10.missing) === 0)
        return r10;
    }
    demuxSampleAes(e10, t10, i10) {
      let r10 = this.demux(e10, i10), s2 = this.sampleAes = new rQ(this.observer, this.config, t10);
      return new Promise((e11) => {
        s2.decryptAacSamples(r10.audioTrack.samples, 0, () => {
          e11(r10);
        });
      });
    }
  }, remux: sc }, { demux: class extends rU {
    resetInitSegment(e10, t10, i10, r10) {
      super.resetInitSegment(e10, t10, i10, r10), this._audioTrack = { container: "audio/mpeg", type: "audio", id: 2, pid: -1, sequenceNumber: 0, segmentCodec: "mp3", samples: [], manifestCodec: t10, duration: r10, inputTimeScale: 9e4, dropped: 0 };
    }
    static probe(e10) {
      if (!e10)
        return false;
      let t10 = eT(e10, 0), i10 = (null == t10 ? void 0 : t10.length) || 0;
      if (t10 && 11 === e10[i10] && 119 === e10[i10 + 1] && void 0 !== eb(t10) && 16 >= ((e11, t11) => {
        let i11 = 0, r10 = 5;
        t11 += 5;
        let s2 = new Uint32Array(1), a2 = new Uint32Array(1), n2 = new Uint8Array(1);
        for (; r10 > 0; ) {
          n2[0] = e11[t11];
          let l2 = Math.min(r10, 8), o2 = 8 - l2;
          a2[0] = 4278190080 >>> 24 + o2 << o2, s2[0] = (n2[0] & a2[0]) >> o2, i11 = i11 ? i11 << l2 | s2[0] : s2[0], t11 += 1, r10 -= l2;
        }
        return i11;
      })(e10, i10))
        return false;
      for (let t11 = e10.length; i10 < t11; i10++)
        if (rz(e10, i10))
          return eh.log("MPEG Audio sync word found !"), true;
      return false;
    }
    canParse(e10, t10) {
      return rq(e10, t10) && 4 <= e10.length - t10;
    }
    appendFrame(e10, t10, i10) {
      if (null !== this.basePTS)
        return rj(e10, t10, i10, this.basePTS, this.frameIndex);
    }
  }, remux: sc }];
  class sT {
    constructor(e10, t10, i10, r10, s2, a2) {
      this.asyncResult = false, this.logger = void 0, this.observer = void 0, this.typeSupported = void 0, this.config = void 0, this.id = void 0, this.demuxer = void 0, this.remuxer = void 0, this.decrypter = void 0, this.probe = void 0, this.decryptionPromise = null, this.transmuxConfig = void 0, this.currentTransmuxState = void 0, this.observer = e10, this.typeSupported = t10, this.config = i10, this.id = s2, this.logger = a2;
    }
    configure(e10) {
      this.transmuxConfig = e10, this.decrypter && this.decrypter.reset();
    }
    push(e10, t10, i10, r10) {
      var s2, a2;
      let n2;
      if (!this.observer)
        return sS(i10);
      let o2 = i10.transmuxing;
      o2.executeStart = l();
      let h2 = new Uint8Array(e10), { currentTransmuxState: d2, transmuxConfig: g2 } = this;
      r10 && (this.currentTransmuxState = r10);
      let { contiguous: m2, discontinuity: p2, trackSwitch: v2, accurateTimeOffset: E2, timeOffset: y2, initSegmentChange: T2 } = r10 || d2, { audioCodec: S2, videoCodec: L2, defaultInitPts: A2, duration: R2, initSegmentData: b2 } = g2, D2 = (s2 = h2, a2 = t10, n2 = null, s2.byteLength > 0 && (null == a2 ? void 0 : a2.key) != null && null !== a2.iv && null != a2.method && (n2 = a2), n2);
      if (D2 && t7(D2.method)) {
        let e11 = this.getDecrypter(), t11 = ie(D2.method);
        return this.asyncResult = true, this.decryptionPromise = e11.decrypt(h2, D2.key.buffer, D2.iv.buffer, t11, i10.decryptRange).then((e12) => {
          let t12 = this.push(e12, null, i10);
          return this.decryptionPromise = null, t12;
        }), this.decryptionPromise;
      }
      let _2 = this.needsProbing(p2, v2);
      if (_2) {
        let e11 = i10.iframe && b2 && r3.probe(b2, this.logger) ? b2 : h2, t11 = this.configureTransmuxer(e11);
        if (t11)
          return this.logger.warn(`[transmuxer] ${t11.message}`), this.observer.emit(c.ERROR, c.ERROR, { type: u.MEDIA_ERROR, details: f.FRAG_PARSING_ERROR, fatal: false, error: t11, reason: t11.message }), o2.executeEnd = l(), sS(i10);
      }
      (p2 || v2 || T2 || _2) && this.resetInitSegment(b2, S2, L2, R2, t10, i10), (p2 || T2 || _2) && this.resetInitialTimestamp(A2), m2 || this.resetContiguity();
      let k2 = this.transmux(h2, D2, y2, E2, i10);
      this.asyncResult = sL(k2);
      let I2 = this.currentTransmuxState;
      return I2.contiguous = true, I2.discontinuity = false, I2.trackSwitch = false, o2.executeEnd = l(), k2;
    }
    flush(e10) {
      let t10 = e10.transmuxing;
      t10.executeStart = l();
      let { decrypter: i10, currentTransmuxState: r10, decryptionPromise: s2 } = this;
      if (s2)
        return this.asyncResult = true, s2.then(() => this.flush(e10));
      let a2 = [], { timeOffset: n2 } = r10;
      if (i10) {
        let t11 = i10.flush();
        t11 && a2.push(this.push(t11.buffer, null, e10));
      }
      let { demuxer: o2, remuxer: h2 } = this;
      if (!o2 || !h2) {
        t10.executeEnd = l();
        let i11 = [sS(e10)];
        return this.asyncResult ? Promise.resolve(i11) : i11;
      }
      let d2 = o2.flush(n2, e10);
      return sL(d2) ? (this.asyncResult = true, d2.then((t11) => (this.flushRemux(a2, t11, e10), a2))) : (this.flushRemux(a2, d2, e10), this.asyncResult) ? Promise.resolve(a2) : a2;
    }
    flushRemux(e10, t10, i10) {
      if (!this.remuxer)
        return;
      let { audioTrack: r10, videoTrack: s2, id3Track: a2, textTrack: n2 } = t10, { accurateTimeOffset: o2, timeOffset: h2 } = this.currentTransmuxState;
      this.logger.log(`[transmuxer.ts]: Flushed ${this.id} sn: ${i10.sn}${i10.part > -1 ? " part: " + i10.part : ""} of ${this.id} playlist ${i10.level}`);
      let d2 = this.remuxer.remux(r10, s2, a2, n2, h2, o2, true, this.id, i10, t10.initData, t10.sampleData);
      e10.push({ remuxResult: d2, chunkMeta: i10 }), i10.transmuxing.executeEnd = l();
    }
    resetInitialTimestamp(e10) {
      let { demuxer: t10, remuxer: i10 } = this;
      t10 && i10 && (t10.resetTimeStamp(e10), i10.resetTimeStamp(e10));
    }
    resetContiguity() {
      let { demuxer: e10, remuxer: t10 } = this;
      e10 && t10 && (e10.resetContiguity(), t10.resetNextTimestamp());
    }
    resetInitSegment(e10, t10, i10, r10, s2, a2) {
      let { demuxer: n2, remuxer: l2 } = this;
      n2 && l2 && (n2.resetInitSegment(e10, t10, i10, r10, s2, a2), l2.resetInitSegment(e10, t10, i10, s2));
    }
    destroy() {
      this.demuxer && (this.demuxer.destroy(), this.demuxer = void 0), this.remuxer && (this.remuxer.destroy(), this.remuxer = void 0), this.observer && this.observer.removeAllListeners(), this.decryptionPromise = null, this.decrypter = this.observer = void 0, this.logger = this.config = this.probe = void 0;
    }
    transmux(e10, t10, i10, r10, s2) {
      return (null == t10 ? void 0 : t10.method) === "SAMPLE-AES" ? this.transmuxSampleAes(e10, t10, i10, r10, s2) : this.transmuxUnencrypted(e10, i10, r10, s2);
    }
    transmuxUnencrypted(e10, t10, i10, r10) {
      let { demuxer: s2, remuxer: a2 } = this;
      if (!s2 || !a2)
        return sS(r10);
      let n2 = s2.demux(e10, t10, r10, false, !this.config.progressive), { audioTrack: l2, videoTrack: o2, id3Track: h2, textTrack: d2 } = n2;
      return { remuxResult: a2.remux(l2, o2, h2, d2, t10, i10, false, this.id, r10, n2.initData, n2.sampleData), chunkMeta: r10 };
    }
    transmuxSampleAes(e10, t10, i10, r10, s2) {
      return this.demuxer ? this.demuxer.demuxSampleAes(e10, t10, i10, s2).then((e11) => ({ remuxResult: this.remuxer.remux(e11.audioTrack, e11.videoTrack, e11.id3Track, e11.textTrack, i10, r10, false, this.id, s2, e11.initData, e11.sampleData), chunkMeta: s2 })) : Promise.reject(Error("no demuxer"));
    }
    configureTransmuxer(e10) {
      let t10, { config: i10, observer: r10, typeSupported: s2 } = this;
      if (!r10)
        return;
      try {
        for (let i11 = 0, r11 = sy.length; i11 < r11; i11++) {
          var a2;
          if (null != (a2 = sy[i11].demux) && a2.probe(e10, this.logger)) {
            t10 = sy[i11];
            break;
          }
        }
      } catch (e11) {
        return e11;
      }
      if (!t10)
        return Error("Failed to find demuxer by probing fragment data");
      let n2 = this.demuxer, l2 = this.remuxer, o2 = t10.demux, h2 = t10.remux;
      n2 && n2 instanceof o2 || (this.logger.log(`Using ${o2.name}`), this.demuxer = new o2(r10, i10, s2, this.logger), this.probe = o2.probe), l2 && l2 instanceof h2 || (this.logger.log(`Using ${h2.name}`), this.remuxer = new h2(r10, i10, s2, this.logger));
    }
    needsProbing(e10, t10) {
      return !this.demuxer || !this.remuxer || e10 || t10;
    }
    getDecrypter() {
      let e10 = this.decrypter;
      return e10 || (e10 = this.decrypter = new i5(this.config)), e10;
    }
  }
  let sS = (e10) => ({ remuxResult: {}, chunkMeta: e10 });
  function sL(e10) {
    return "then" in e10 && e10.then instanceof Function;
  }
  class sA {
    constructor(e10, t10, i10, r10, s2) {
      this.audioCodec = void 0, this.videoCodec = void 0, this.initSegmentData = void 0, this.duration = void 0, this.defaultInitPts = void 0, this.audioCodec = e10, this.videoCodec = t10, this.initSegmentData = i10, this.duration = r10, this.defaultInitPts = s2 || null;
    }
  }
  class sR {
    constructor(e10, t10, i10, r10, s2, a2) {
      this.discontinuity = void 0, this.contiguous = void 0, this.accurateTimeOffset = void 0, this.trackSwitch = void 0, this.timeOffset = void 0, this.initSegmentChange = void 0, this.discontinuity = e10, this.contiguous = t10, this.accurateTimeOffset = i10, this.trackSwitch = r10, this.timeOffset = s2, this.initSegmentChange = a2;
    }
  }
  let sb = 0;
  class sD {
    constructor(e10, t10, i10, r10) {
      this.error = null, this.hls = void 0, this.id = void 0, this.instanceNo = sb++, this.observer = void 0, this.frag = null, this.part = null, this.useWorker = void 0, this.workerContext = null, this.transmuxer = null, this.onTransmuxComplete = void 0, this.onFlush = void 0, this.onWorkerMessage = (e11) => {
        let t11 = e11.data, i11 = this.hls;
        if (i11 && null != t11 && t11.event && t11.instanceNo === this.instanceNo)
          switch (t11.event) {
            case "init": {
              var r11;
              let e12 = null == (r11 = this.workerContext) ? void 0 : r11.objectURL;
              e12 && self.URL.revokeObjectURL(e12);
              break;
            }
            case "transmuxComplete":
              this.handleTransmuxComplete(t11.data);
              break;
            case "flush":
              this.onFlush(t11.data);
              break;
            case "workerLog":
              i11.logger[t11.data.logType] && i11.logger[t11.data.logType](t11.data.message);
              break;
            default:
              t11.data = t11.data || {}, t11.data.frag = this.frag, t11.data.part = this.part, t11.data.id = this.id, i11.trigger(t11.event, t11.data);
          }
      }, this.onWorkerError = (e11) => {
        if (!this.hls)
          return;
        let t11 = Error(`${e11.message}  (${e11.filename}:${e11.lineno})`);
        this.hls.config.enableWorker = false, this.hls.logger.warn(`Error in "${this.id}" Web Worker, fallback to inline`), this.hls.trigger(c.ERROR, { type: u.OTHER_ERROR, details: f.INTERNAL_EXCEPTION, fatal: false, event: "demuxerWorker", error: t11 });
      };
      let s2 = e10.config;
      this.hls = e10, this.id = t10, this.useWorker = !!s2.enableWorker, this.onTransmuxComplete = i10, this.onFlush = r10;
      let a2 = (e11, t11) => {
        (t11 = t11 || {}).frag = this.frag || void 0, e11 === c.ERROR && (t11.parent = this.id, t11.part = this.part, this.error = t11.error), this.hls.trigger(e11, t11);
      };
      this.observer = new rL(), this.observer.on(c.FRAG_DECRYPTED, a2), this.observer.on(c.ERROR, a2);
      let n2 = tN(s2.preferManagedMediaSource);
      if (this.useWorker && "u" > typeof Worker) {
        let i11 = this.hls.logger;
        if (s2.workerPath || "function" == typeof __HLS_WORKER_BUNDLE__) {
          try {
            s2.workerPath ? (i11.log(`loading Web Worker ${s2.workerPath} for "${t10}"`), this.workerContext = function(e12) {
              let t11 = rP[e12];
              if (t11)
                return t11.clientCount++, t11;
              let i12 = new self.URL(e12, self.location.href).href, r11 = { worker: new self.Worker(i12), scriptURL: i12, clientCount: 1 };
              return rP[e12] = r11, r11;
            }(s2.workerPath)) : (i11.log(`injecting Web Worker for "${t10}"`), this.workerContext = function() {
              let e12 = rP[rC];
              if (e12)
                return e12.clientCount++, e12;
              let t11 = new self.Blob([`var exports={};var module={exports:exports};function define(f){f()};define.amd=true;(${__HLS_WORKER_BUNDLE__.toString()})(true);`], { type: "text/javascript" }), i12 = self.URL.createObjectURL(t11), r11 = { worker: new self.Worker(i12), objectURL: i12, clientCount: 1 };
              return rP[rC] = r11, r11;
            }());
            let { worker: e11 } = this.workerContext;
            e11.addEventListener("message", this.onWorkerMessage), e11.addEventListener("error", this.onWorkerError), e11.postMessage({ instanceNo: this.instanceNo, cmd: "init", typeSupported: n2, id: t10, config: tj(s2) });
          } catch (r11) {
            i11.warn(`Error setting up "${t10}" Web Worker, fallback to inline`, r11), this.terminateWorker(), this.error = null, this.transmuxer = new sT(this.observer, n2, s2, "", t10, e10.logger);
          }
          return;
        }
      }
      this.transmuxer = new sT(this.observer, n2, s2, "", t10, e10.logger);
    }
    reset() {
      if (this.frag = null, this.part = null, this.workerContext) {
        let e10 = this.instanceNo;
        this.instanceNo = sb++;
        let t10 = this.hls.config, i10 = tN(t10.preferManagedMediaSource);
        this.workerContext.worker.postMessage({ instanceNo: this.instanceNo, cmd: "reset", resetNo: e10, typeSupported: i10, id: this.id, config: tj(t10) });
      }
    }
    terminateWorker() {
      if (this.workerContext) {
        let { worker: e10 } = this.workerContext;
        this.workerContext = null, e10.removeEventListener("message", this.onWorkerMessage), e10.removeEventListener("error", this.onWorkerError), function(e11) {
          let t10 = rP[e11 || rC];
          if (t10 && 1 == t10.clientCount--) {
            let { worker: i10, objectURL: r10 } = t10;
            delete rP[e11 || rC], r10 && self.URL.revokeObjectURL(r10), i10.terminate();
          }
        }(this.hls.config.workerPath);
      }
    }
    destroy() {
      if (this.workerContext)
        this.terminateWorker(), this.onWorkerMessage = this.onWorkerError = null;
      else {
        let e11 = this.transmuxer;
        e11 && (e11.destroy(), this.transmuxer = null);
      }
      let e10 = this.observer;
      e10 && e10.removeAllListeners(), this.frag = null, this.part = null, this.observer = null, this.hls = null;
    }
    push(e10, t10, i10, r10, s2, a2, n2, l2, o2, h2) {
      var d2, u2;
      o2.transmuxing.start = self.performance.now();
      let { instanceNo: f2, transmuxer: c2 } = this, g2 = a2 ? a2.start : s2.start, m2 = s2.decryptdata, p2 = this.frag, v2 = !p2 || s2.cc !== p2.cc, E2 = !p2 || o2.level !== p2.level, y2 = p2 ? o2.sn - p2.sn : -1, T2 = this.part ? o2.part - this.part.index : -1, S2 = 0 === y2 && o2.id > 1 && o2.id === (null == p2 ? void 0 : p2.stats.chunkCount), L2 = !E2 && (1 === y2 || 0 === y2 && (1 === T2 || S2 && T2 <= 0)), A2 = self.performance.now();
      (E2 || y2 || 0 === s2.stats.parsing.start) && (s2.stats.parsing.start = A2), a2 && (T2 || !L2) && (a2.stats.parsing.start = A2);
      let R2 = !(p2 && (null == (d2 = s2.initSegment) ? void 0 : d2.url) === (null == (u2 = p2.initSegment) ? void 0 : u2.url)), b2 = new sR(v2, L2, l2, E2, g2, R2);
      if (!L2 || v2 || R2) {
        this.hls.logger.log(`[transmuxer-interface]: Starting new transmux session for ${s2.type} sn: ${o2.sn}${o2.part > -1 ? " part: " + o2.part : ""} ${this.id} playlist: ${o2.level} id: ${o2.id}
        discontinuity: ${v2}
        trackSwitch: ${E2}
        contiguous: ${L2}
        accurateTimeOffset: ${l2}
        timeOffset: ${g2}
        initSegmentChange: ${R2}`);
        let e11 = new sA(i10, r10, t10, n2, h2);
        this.configureTransmuxer(e11);
      }
      if (this.frag = s2, this.part = a2, this.workerContext)
        this.workerContext.worker.postMessage({ instanceNo: f2, cmd: "demux", data: e10, decryptdata: m2, chunkMeta: o2, state: b2 }, e10 instanceof ArrayBuffer ? [e10] : []);
      else if (c2) {
        let t11 = c2.push(e10, m2, o2, b2);
        sL(t11) ? t11.then((e11) => {
          this.handleTransmuxComplete(e11);
        }).catch((e11) => {
          this.transmuxerError(e11, o2, "transmuxer-interface push error");
        }) : this.handleTransmuxComplete(t11);
      }
    }
    flush(e10) {
      e10.transmuxing.start = self.performance.now();
      let { instanceNo: t10, transmuxer: i10 } = this;
      if (this.workerContext)
        this.workerContext.worker.postMessage({ instanceNo: t10, cmd: "flush", chunkMeta: e10 });
      else if (i10) {
        let t11 = i10.flush(e10);
        sL(t11) ? t11.then((t12) => {
          this.handleFlushResult(t12, e10);
        }).catch((t12) => {
          this.transmuxerError(t12, e10, "transmuxer-interface flush error");
        }) : this.handleFlushResult(t11, e10);
      }
    }
    transmuxerError(e10, t10, i10) {
      this.hls && (this.error = e10, this.hls.trigger(c.ERROR, { type: u.MEDIA_ERROR, details: f.FRAG_PARSING_ERROR, chunkMeta: t10, frag: this.frag || void 0, part: this.part || void 0, fatal: false, error: e10, err: e10, reason: i10 }));
    }
    handleFlushResult(e10, t10) {
      e10.forEach((e11) => {
        this.handleTransmuxComplete(e11);
      }), this.onFlush(t10);
    }
    configureTransmuxer(e10) {
      let { instanceNo: t10, transmuxer: i10 } = this;
      this.workerContext ? this.workerContext.worker.postMessage({ instanceNo: t10, cmd: "configure", config: e10 }) : i10 && i10.configure(e10);
    }
    handleTransmuxComplete(e10) {
      e10.chunkMeta.transmuxing.end = self.performance.now(), this.onTransmuxComplete(e10);
    }
  }
  function s_() {
    return self.SourceBuffer || self.WebKitSourceBuffer;
  }
  function sk() {
    if (!ef())
      return false;
    let e10 = s_();
    return !e10 || e10.prototype && "function" == typeof e10.prototype.appendBuffer && "function" == typeof e10.prototype.remove;
  }
  class sI {
    constructor() {
      this.requestTimeout = void 0, this.retryTimeout = void 0, this.retryDelay = 0, this.config = null, this.callbacks = null, this.context = null, this.stats = new P();
    }
    destroy() {
      this.callbacks = this.context = this.config = null, this.abortInternal(), this.stats = null;
    }
    load(e10, t10, i10) {
      let r10 = this.stats;
      if (r10.loading.start)
        throw Error("Loader can only be used once.");
      r10.loading.start = self.performance.now(), this.context = e10, this.config = t10, this.callbacks = i10, this.loadInternal();
    }
    abort() {
      var e10;
      this.abortInternal(), null != (e10 = this.callbacks) && e10.onAbort && this.callbacks.onAbort(this.stats, this.context, this.getNetworkDetails());
    }
    loadtimeout() {
      if (!this.config)
        return;
      let e10 = this.config.loadPolicy.timeoutRetry;
      if (J(e10, this.stats.retry, true))
        this.retry(e10);
      else {
        var t10;
        eh.warn(`timeout while loading ${null == (t10 = this.context) ? void 0 : t10.url}`);
        let e11 = this.callbacks;
        e11 && (this.abortInternal(), e11.onTimeout(this.stats, this.context, this.getNetworkDetails()));
      }
    }
    retry(e10) {
      let { context: t10, stats: i10 } = this;
      this.retryDelay = Q(e10, i10.retry), i10.retry++, eh.warn(`${status ? "HTTP Status " + status : "Timeout"} while loading ${null == t10 ? void 0 : t10.url}, retrying ${i10.retry}/${e10.maxNumRetry} in ${this.retryDelay}ms`), this.abortInternal(), this.resetInternalLoader(), self.clearTimeout(this.retryTimeout), this.retryTimeout = self.setTimeout(() => this.loadInternal(), this.retryDelay);
    }
  }
  class sx {
    constructor() {
      this.chunks = [], this.dataLength = 0;
    }
    push(e10) {
      this.chunks.push(e10), this.dataLength += e10.length;
    }
    flush() {
      let e10, { chunks: t10, dataLength: i10 } = this;
      return t10.length ? (e10 = 1 === t10.length ? t10[0] : function(e11, t11) {
        let i11 = new Uint8Array(t11), r10 = 0;
        for (let t12 = 0; t12 < e11.length; t12++) {
          let s2 = e11[t12];
          i11.set(s2, r10), r10 += s2.length;
        }
        return i11;
      }(t10, i10), this.reset(), e10) : new Uint8Array(0);
    }
    reset() {
      this.chunks.length = 0, this.dataLength = 0;
    }
  }
  let sC = /(\d+)-(\d+)\/(\d+)/;
  class sP extends sI {
    constructor(e10) {
      super(), this.fetchSetup = void 0, this.request = null, this.response = null, this.controller = null, this.fetchSetup = e10.fetchSetup || sM;
    }
    destroy() {
      this.request = null, super.destroy(), this.response = null, this.controller = null, this.fetchSetup = null;
    }
    abortInternal() {
      self.clearTimeout(this.retryTimeout), this.controller && !this.stats.loading.end && (this.stats.aborted = true, this.controller.abort());
    }
    getNetworkDetails() {
      return this.response;
    }
    resetInternalLoader() {
      this.response = null;
    }
    loadInternal() {
      var e10;
      let t10, { config: i10, context: r10, stats: s2 } = this;
      if (!i10 || !r10)
        return;
      s2.loading.first = 0, s2.loaded = 0, s2.aborted = false, this.controller = new self.AbortController();
      let a2 = (e10 = r10, t10 = { method: "GET", mode: "cors", credentials: "same-origin", signal: this.controller.signal, headers: new self.Headers(K({}, e10.headers)) }, e10.rangeEnd && t10.headers.set("Range", "bytes=" + e10.rangeStart + "-" + String(e10.rangeEnd - 1)), t10), n2 = "arraybuffer" === r10.responseType, l2 = n2 ? "byteLength" : "length", { maxTimeToFirstByteMs: h2, maxLoadTimeMs: d2 } = i10.loadPolicy;
      this.request = this.fetchSetup(r10, a2), self.clearTimeout(this.requestTimeout), i10.timeout = h2 && o(h2) ? h2 : d2, this.requestTimeout = self.setTimeout(() => {
        this.loadtimeout();
      }, i10.timeout), (sL(this.request) ? this.request.then(self.fetch) : self.fetch(this.request)).then((e11) => {
        var t11;
        this.response = e11;
        let a3 = Math.max(self.performance.now(), s2.loading.start);
        if (self.clearTimeout(this.requestTimeout), i10.timeout = d2, this.requestTimeout = self.setTimeout(() => {
          this.loadtimeout();
        }, d2 - (a3 - s2.loading.start)), !e11.ok) {
          let { status: t12, statusText: i11 } = e11;
          throw new sO(i11 || "fetch, bad network response", t12, e11);
        }
        s2.loading.first = a3, s2.total = function(e12) {
          let t12 = e12.get("Content-Range");
          if (t12) {
            let e13 = function(e14) {
              let t13 = sC.exec(e14);
              if (t13)
                return parseInt(t13[2]) - parseInt(t13[1]) + 1;
            }(t12);
            if (o(e13))
              return e13;
          }
          let i11 = e12.get("Content-Length");
          if (i11)
            return parseInt(i11);
        }(e11.headers) || s2.total;
        let l3 = null == (t11 = this.callbacks) ? void 0 : t11.onProgress;
        return l3 && o(i10.highWaterMark) ? this.loadProgressively(e11, s2, r10, i10.highWaterMark, l3) : n2 ? e11.arrayBuffer() : "json" === r10.responseType ? e11.json() : e11.text();
      }).then((e11) => {
        var t11, a3;
        let n3 = this.response;
        if (!n3)
          throw Error("loader destroyed");
        self.clearTimeout(this.requestTimeout), s2.loading.end = Math.max(self.performance.now(), s2.loading.first);
        let h3 = e11[l2];
        h3 && (s2.loaded = s2.total = h3);
        let d3 = { url: n3.url, data: e11, code: n3.status }, u2 = null == (t11 = this.callbacks) ? void 0 : t11.onProgress;
        u2 && !o(i10.highWaterMark) && u2(s2, r10, e11, n3), null == (a3 = this.callbacks) || a3.onSuccess(d3, s2, r10, n3);
      }).catch((e11) => {
        if (self.clearTimeout(this.requestTimeout), s2.aborted)
          return;
        let t11 = e11 && e11.code || 0, a3 = e11 ? e11.message : null, n3 = i10.loadPolicy.errorRetry;
        if (J(n3, s2.retry, false, { url: r10.url, data: void 0, code: t11 }))
          this.retry(n3);
        else {
          var l3;
          eh.error(`${t11} while loading ${r10.url}`), null == (l3 = this.callbacks) || l3.onError({ code: t11, text: a3 }, r10, e11 ? e11.details : null, s2);
        }
      });
    }
    getCacheAge() {
      let e10 = null;
      if (this.response) {
        let t10 = this.response.headers.get("age");
        e10 = t10 ? parseFloat(t10) : null;
      }
      return e10;
    }
    getResponseHeader(e10) {
      return this.response ? this.response.headers.get(e10) : null;
    }
    loadProgressively(e10, t10, i10) {
      let r10 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0, s2 = arguments.length > 4 ? arguments[4] : void 0, a2 = new sx(), n2 = e10.body.getReader(), l2 = () => n2.read().then((n3) => {
        if (n3.done)
          return a2.dataLength && s2(t10, i10, a2.flush().buffer, e10), Promise.resolve(new ArrayBuffer(0));
        let o2 = n3.value, h2 = o2.length;
        return t10.loaded += h2, h2 < r10 || a2.dataLength ? (a2.push(o2), a2.dataLength >= r10 && s2(t10, i10, a2.flush().buffer, e10)) : s2(t10, i10, o2.buffer, e10), l2();
      }).catch(() => Promise.reject());
      return l2();
    }
  }
  function sM(e10, t10) {
    return new self.Request(e10.url, t10);
  }
  class sO extends Error {
    constructor(e10, t10, i10) {
      super(e10), this.code = void 0, this.details = void 0, this.code = t10, this.details = i10;
    }
  }
  let sw = /^age:\s*[\d.]+\s*$/im;
  class sF extends sI {
    constructor(e10) {
      super(), this.xhrSetup = void 0, this.loader = null, this.xhrSetup = e10.xhrSetup || null;
    }
    destroy() {
      super.destroy(), this.loader = null, this.xhrSetup = null;
    }
    abortInternal() {
      let e10 = this.loader;
      self.clearTimeout(this.requestTimeout), self.clearTimeout(this.retryTimeout), e10 && (e10.onreadystatechange = null, e10.onprogress = null, 4 !== e10.readyState && (this.stats.aborted = true, e10.abort()));
    }
    getNetworkDetails() {
      return this.loader;
    }
    resetInternalLoader() {
      this.loader = null;
    }
    loadInternal() {
      let { config: e10, context: t10 } = this;
      if (!e10 || !t10)
        return;
      let i10 = this.loader = new self.XMLHttpRequest(), r10 = this.stats;
      r10.loading.first = 0, r10.loaded = 0, r10.aborted = false;
      let s2 = this.xhrSetup;
      s2 ? Promise.resolve().then(() => {
        if (this.loader === i10 && !this.stats.aborted)
          return s2.call(this, i10, t10.url, t10);
      }).catch((e11) => {
        if (this.loader === i10 && !this.stats.aborted)
          return i10.open("GET", t10.url, true), s2.call(this, i10, t10.url, t10);
      }).then(() => {
        this.loader !== i10 || this.stats.aborted || this.openAndSendXhr(i10, t10, e10);
      }).catch((e11) => {
        var s3;
        null == (s3 = this.callbacks) || s3.onError({ code: i10.status, text: e11.message }, t10, i10, r10);
      }) : this.openAndSendXhr(i10, t10, e10);
    }
    openAndSendXhr(e10, t10, i10) {
      e10.readyState || e10.open("GET", t10.url, true);
      let r10 = t10.headers, { maxTimeToFirstByteMs: s2, maxLoadTimeMs: a2 } = i10.loadPolicy;
      if (r10)
        for (let t11 in r10)
          e10.setRequestHeader(t11, r10[t11]);
      t10.rangeEnd && e10.setRequestHeader("Range", `bytes=${t10.rangeStart}-${t10.rangeEnd - 1}`), e10.onreadystatechange = this.readystatechange.bind(this), e10.onprogress = this.loadprogress.bind(this), e10.responseType = t10.responseType, self.clearTimeout(this.requestTimeout), i10.timeout = s2 && o(s2) ? s2 : a2, this.requestTimeout = self.setTimeout(this.loadtimeout.bind(this), i10.timeout), e10.send();
    }
    readystatechange() {
      let { context: e10, loader: t10, stats: i10 } = this;
      if (!e10 || !t10)
        return;
      let r10 = t10.readyState, s2 = this.config;
      if (!i10.aborted && r10 >= 2 && (0 === i10.loading.first && (i10.loading.first = Math.max(self.performance.now(), i10.loading.start), s2.timeout !== s2.loadPolicy.maxLoadTimeMs && (self.clearTimeout(this.requestTimeout), s2.timeout = s2.loadPolicy.maxLoadTimeMs, this.requestTimeout = self.setTimeout(this.loadtimeout.bind(this), s2.loadPolicy.maxLoadTimeMs - (i10.loading.first - i10.loading.start)))), 4 === r10)) {
        var a2, n2, l2;
        self.clearTimeout(this.requestTimeout), t10.onreadystatechange = null, t10.onprogress = null;
        let r11 = t10.status, o2 = "text" === t10.responseType ? t10.responseText : null;
        if (r11 >= 200 && r11 < 300) {
          let s3 = null != o2 ? o2 : t10.response;
          if (null != s3) {
            i10.loading.end = Math.max(self.performance.now(), i10.loading.first);
            let l3 = "arraybuffer" === t10.responseType ? s3.byteLength : s3.length;
            i10.loaded = i10.total = l3, i10.bwEstimate = 8e3 * i10.total / (i10.loading.end - i10.loading.first);
            let o3 = null == (a2 = this.callbacks) ? void 0 : a2.onProgress;
            o3 && o3(i10, e10, s3, t10);
            let h3 = { url: t10.responseURL, data: s3, code: r11 };
            e10.rangeEnd && l3 !== e10.rangeEnd - e10.rangeStart && eh.warn(`Payload length ${l3} does not match requested Range: bytes=${e10.rangeStart}-${e10.rangeEnd - 1}`), null == (n2 = this.callbacks) || n2.onSuccess(h3, i10, e10, t10);
            return;
          }
        }
        let h2 = s2.loadPolicy.errorRetry;
        J(h2, i10.retry, false, { url: e10.url, data: void 0, code: r11 }) ? this.retry(h2) : (eh.error(`${r11} while loading ${e10.url}`), null == (l2 = this.callbacks) || l2.onError({ code: r11, text: t10.statusText }, e10, t10, i10));
      }
    }
    loadprogress(e10) {
      let t10 = this.stats;
      t10.loaded = e10.loaded, e10.lengthComputable && (t10.total = e10.total);
    }
    getCacheAge() {
      let e10 = null;
      if (this.loader && sw.test(this.loader.getAllResponseHeaders())) {
        let t10 = this.loader.getResponseHeader("age");
        e10 = t10 ? parseFloat(t10) : null;
      }
      return e10;
    }
    getResponseHeader(e10) {
      return this.loader && RegExp(`^${e10}:\\s*[\\d.]+\\s*$`, "im").test(this.loader.getAllResponseHeaders()) ? this.loader.getResponseHeader(e10) : null;
    }
  }
  let s$ = { maxTimeToFirstByteMs: 8e3, maxLoadTimeMs: 2e4, timeoutRetry: null, errorRetry: null }, sN = j(j({ autoStartLoad: true, startPosition: -1, defaultAudioCodec: void 0, debug: false, capLevelOnFPSDrop: false, capLevelToPlayerSize: false, ignoreDevicePixelRatio: false, maxDevicePixelRatio: 1 / 0, preferManagedMediaSource: false, initialLiveManifestSize: 1, maxBufferLength: 30, backBufferLength: 1 / 0, frontBufferFlushThreshold: 1 / 0, loopBackBufferFlush: void 0, startOnSegmentBoundary: false, nextAudioTrackBufferFlushForwardOffset: 0.25, maxBufferSize: 6e7, maxFragLookUpTolerance: 0.25, maxBufferHole: 0.1, detectStallWithCurrentTimeMs: 1250, highBufferWatchdogPeriod: 2, nudgeOffset: 0.1, nudgeMaxRetry: 3, nudgeOnVideoHole: true, skipBufferHolePadding: 0.1, liveSyncMode: "edge", liveSyncDurationCount: 3, liveSyncOnStallIncrease: 1, liveMaxLatencyDurationCount: 1 / 0, liveMaxUnchangedPlaylistRefresh: 1 / 0, liveSyncDuration: void 0, liveMaxLatencyDuration: void 0, maxLiveSyncPlaybackRate: 1, liveDurationInfinity: false, liveBackBufferLength: null, maxMaxBufferLength: 600, enableWorker: true, workerPath: null, enableSoftwareAES: true, startLevel: void 0, startFragPrefetch: false, fpsDroppedMonitoringPeriod: 5e3, fpsDroppedMonitoringThreshold: 0.2, appendErrorMaxRetry: 3, appendTimeout: 1 / 0, ignorePlaylistParsingErrors: false, loader: sF, fLoader: void 0, pLoader: void 0, xhrSetup: void 0, licenseXhrSetup: void 0, licenseResponseCallback: void 0, stretchShortVideoTrack: false, maxAudioFramesDrift: 1, forceKeyFrameOnDiscontinuity: true, handleMpegTsVideoIntegrityErrors: "process", abrEwmaFastLive: 3, abrEwmaSlowLive: 9, abrEwmaFastVoD: 3, abrEwmaSlowVoD: 9, abrEwmaDefaultEstimate: 5e5, abrEwmaDefaultEstimateMax: 5e6, abrBandWidthFactor: 0.95, abrBandWidthUpFactor: 0.7, abrMaxWithRealBitrate: false, abrSwitchInterval: 0, maxStarvationDelay: 4, maxLoadingDelay: 4, minAutoBitrate: 0, emeEnabled: false, widevineLicenseUrl: void 0, drmSystems: {}, drmSystemOptions: {}, requestMediaKeySystemAccessFunc: null, requireKeySystemAccessOnStart: false, reuseKeySessions: false, testBandwidth: true, progressive: false, lowLatencyMode: true, cmcd: void 0, enableDateRangeMetadataCues: true, enableEmsgMetadataCues: true, enableEmsgKLVMetadata: false, enableID3MetadataCues: true, emsgKLVSchemaUri: void 0, enableInterstitialPlayback: false, interstitialAppendInPlace: true, interstitialLiveLookAhead: 10, iframeCacheLimit: 2097152, useMediaCapabilities: false, preserveManualLevelOnError: false, errorPenaltyExpireMs: 0, certLoadPolicy: { default: s$ }, keyLoadPolicy: { default: { maxTimeToFirstByteMs: 8e3, maxLoadTimeMs: 2e4, timeoutRetry: { maxNumRetry: 1, retryDelayMs: 1e3, maxRetryDelayMs: 2e4, backoff: "linear" }, errorRetry: { maxNumRetry: 8, retryDelayMs: 1e3, maxRetryDelayMs: 2e4, backoff: "linear" } } }, manifestLoadPolicy: { default: { maxTimeToFirstByteMs: 1 / 0, maxLoadTimeMs: 2e4, timeoutRetry: { maxNumRetry: 2, retryDelayMs: 0, maxRetryDelayMs: 0 }, errorRetry: { maxNumRetry: 1, retryDelayMs: 1e3, maxRetryDelayMs: 8e3 } } }, playlistLoadPolicy: { default: { maxTimeToFirstByteMs: 1e4, maxLoadTimeMs: 2e4, timeoutRetry: { maxNumRetry: 2, retryDelayMs: 0, maxRetryDelayMs: 0 }, errorRetry: { maxNumRetry: 2, retryDelayMs: 1e3, maxRetryDelayMs: 8e3 } } }, fragLoadPolicy: { default: { maxTimeToFirstByteMs: 1e4, maxLoadTimeMs: 12e4, timeoutRetry: { maxNumRetry: 4, retryDelayMs: 0, maxRetryDelayMs: 0 }, errorRetry: { maxNumRetry: 6, retryDelayMs: 1e3, maxRetryDelayMs: 8e3 } } }, steeringManifestLoadPolicy: { default: { maxTimeToFirstByteMs: 1e4, maxLoadTimeMs: 2e4, timeoutRetry: { maxNumRetry: 2, retryDelayMs: 0, maxRetryDelayMs: 0 }, errorRetry: { maxNumRetry: 1, retryDelayMs: 1e3, maxRetryDelayMs: 8e3 } } }, interstitialAssetListLoadPolicy: { default: s$ }, manifestLoadingTimeOut: 1e4, manifestLoadingMaxRetry: 1, manifestLoadingRetryDelay: 1e3, manifestLoadingMaxRetryTimeout: 64e3, levelLoadingTimeOut: 1e4, levelLoadingMaxRetry: 4, levelLoadingRetryDelay: 1e3, levelLoadingMaxRetryTimeout: 64e3, fragLoadingTimeOut: 2e4, fragLoadingMaxRetry: 6, fragLoadingRetryDelay: 1e3, fragLoadingMaxRetryTimeout: 64e3, streamController: class extends rv {
    constructor(e10, t10, i10) {
      super(e10, t10, i10, "stream-controller", O.MAIN), this.audioCodecSwap = false, this.level = -1, this._forceStartLoad = false, this._hasEnoughToStart = false, this.altAudio = 0, this.audioOnly = false, this._couldBacktrack = false, this._backtrackFragment = void 0, this.audioCodecSwitch = false, this.videoBuffer = null, this.onMediaPlaying = () => {
        this.tick();
      }, this.onMediaSeeked = () => {
        let e11 = this.media, t11 = e11 ? e11.currentTime : null;
        if (null === t11 || !o(t11) || (this.log(`Media seeked to ${t11}`), !this.getBufferedFrag(t11)))
          return;
        let i11 = this.getFwdBufferInfoAtPos(e11, t11, O.MAIN, 0);
        i11 && 0 !== i11.len ? this.tick() : this.log(`Main buffer empty at ${t11} on "seeked" event: ${i11 ? i11.len : i11}`);
      }, this.registerListeners();
    }
    registerListeners() {
      super.registerListeners();
      let { hls: e10 } = this;
      e10.on(c.MANIFEST_PARSED, this.onManifestParsed, this), e10.on(c.LEVEL_LOADING, this.onLevelLoading, this), e10.on(c.LEVEL_LOADED, this.onLevelLoaded, this), e10.on(c.FRAG_LOAD_EMERGENCY_ABORTED, this.onFragLoadEmergencyAborted, this), e10.on(c.AUDIO_TRACK_SWITCHING, this.onAudioTrackSwitching, this), e10.on(c.AUDIO_TRACK_SWITCHED, this.onAudioTrackSwitched, this), e10.on(c.BUFFER_CREATED, this.onBufferCreated, this), e10.on(c.BUFFER_FLUSHED, this.onBufferFlushed, this), e10.on(c.LEVELS_UPDATED, this.onLevelsUpdated, this), e10.on(c.FRAG_BUFFERED, this.onFragBuffered, this);
    }
    unregisterListeners() {
      super.unregisterListeners();
      let { hls: e10 } = this;
      e10.off(c.MANIFEST_PARSED, this.onManifestParsed, this), e10.off(c.LEVEL_LOADED, this.onLevelLoaded, this), e10.off(c.FRAG_LOAD_EMERGENCY_ABORTED, this.onFragLoadEmergencyAborted, this), e10.off(c.AUDIO_TRACK_SWITCHING, this.onAudioTrackSwitching, this), e10.off(c.AUDIO_TRACK_SWITCHED, this.onAudioTrackSwitched, this), e10.off(c.BUFFER_CREATED, this.onBufferCreated, this), e10.off(c.BUFFER_FLUSHED, this.onBufferFlushed, this), e10.off(c.LEVELS_UPDATED, this.onLevelsUpdated, this), e10.off(c.FRAG_BUFFERED, this.onFragBuffered, this);
    }
    onHandlerDestroying() {
      this.onMediaPlaying = this.onMediaSeeked = null, this.unregisterListeners(), super.onHandlerDestroying();
    }
    startLoad(e10, t10) {
      if (this.levels) {
        let { lastCurrentTime: i10, hls: r10 } = this;
        if (this.stopLoad(), this.setInterval(100), this.level = -1, !this.startFragRequested) {
          let e11 = r10.startLevel;
          -1 === e11 && (r10.config.testBandwidth && this.levels.length > 1 ? (e11 = 0, this.bitrateTest = true) : e11 = r10.firstAutoLevel), r10.nextLoadLevel = e11, this.level = r10.loadLevel, this._hasEnoughToStart = !!t10;
        }
        i10 > 0 && -1 === e10 && !t10 && this.initPTS.length && (this.log(`Override startPosition with lastCurrentTime @${i10}`), e10 = i10), this.state = ro, this.nextLoadPosition = this.lastCurrentTime = e10 + this.timelineOffset, this.startPosition = t10 ? -1 : e10, t10 || this.fragmentTracker.hasFragments(this.playlistType) || (this._hasEnoughToStart = this.startFragRequested = false), this.tick();
      } else
        this._forceStartLoad = true, this.state = rl;
    }
    stopLoad() {
      this._forceStartLoad = false, super.stopLoad();
    }
    doTick() {
      switch (this.state) {
        case rp: {
          let { levels: e10, level: t10 } = this, i10 = null == e10 ? void 0 : e10[t10], r10 = null == i10 ? void 0 : i10.details;
          if (!r10 || r10.live && (this.levelLastLoaded !== i10 || this.waitForLive(i10)))
            this.hls.nextLoadLevel !== this.level && (this.state = ro);
          else {
            if (this.waitForCdnTuneIn(r10))
              break;
            this.state = ro;
          }
          break;
        }
        case ru:
          this.checkRetryDate();
      }
      this.state === ro && this.doTickIdle(), this.onTickEnd();
    }
    onTickEnd() {
      super.onTickEnd(), this.checkFragmentChanged();
    }
    doTickIdle() {
      let { hls: e10, levelLastLoaded: t10, levels: i10, media: r10 } = this;
      if (null === t10 || !r10 && !this.primaryPrefetch && (this.startFragRequested || !e10.config.startFragPrefetch) || this.altAudio && this.audioOnly)
        return;
      let s2 = this.buffering ? e10.nextLoadLevel : e10.loadLevel;
      if (!(null != i10 && i10[s2]))
        return;
      let a2 = i10[s2], n2 = this.getMainFwdBufferInfo();
      if (null === n2)
        return;
      let l2 = this.getLevelDetails();
      if (l2 && this._streamEnded(n2, l2) && 1 !== this.altAudio) {
        let e11 = { type: this.targetBufferType() };
        this.hls.trigger(c.BUFFER_EOS, e11), this.state = rg;
        return;
      }
      if (!this.buffering)
        return;
      e10.loadLevel !== s2 && -1 === e10.manualLevel && this.log(`Adapting to level ${s2} from level ${this.level}`), this.level = e10.nextLoadLevel = s2;
      let o2 = a2.details;
      if (!o2 || this.state === rp || this.waitForLive(a2)) {
        this.level = s2, this.state = rp, this.startFragRequested = false;
        return;
      }
      let h2 = n2.len, d2 = this.getMaxBufferLength(a2.maxBitrate);
      if (h2 >= d2)
        return;
      this.backtrackFragment && this.backtrackFragment.start > n2.end && (this.backtrackFragment = void 0);
      let u2 = this.backtrackFragment ? this.backtrackFragment.start : n2.end, f2 = this.getNextFragment(u2, o2);
      if (this.couldBacktrack && !this.fragPrevious && f2 && B(f2) && "OK" !== this.fragmentTracker.getState(f2)) {
        var g2;
        let e11 = (null != (g2 = this.backtrackFragment) ? g2 : f2).sn - o2.startSN, t11 = o2.fragments[e11 - 1];
        t11 && f2.cc === t11.cc && (f2 = t11, this.fragmentTracker.removeFragment(t11));
      } else
        this.backtrackFragment && n2.len && (this.backtrackFragment = void 0);
      if (f2 && this.isLoopLoading(f2, u2)) {
        if (!f2.gap) {
          let e11 = this.audioOnly && !this.altAudio ? w : F, t11 = (e11 === F ? this.videoBuffer : this.mediaBuffer) || this.media;
          t11 && this.afterBufferFlushed(t11, e11);
        }
        f2 = this.getNextFragmentLoopLoading(f2, o2, n2, O.MAIN, d2);
      }
      !f2 || this.exceedsMaxBuffer(n2, d2, f2) || this.loadFragment(f2, a2, u2);
    }
    loadFragment(e10, t10, i10) {
      let r10 = this.fragmentTracker.getState(e10);
      r10 === iX || r10 === iQ ? this.bitrateTest ? (this.log(`Fragment ${e10.sn} of level ${e10.level} is being downloaded to test bitrate and will not be buffered`), this._loadBitrateTestFrag(e10, t10)) : super.loadFragment(e10, t10, i10) : this.clearTrackerIfNeeded(e10);
    }
    immediateLevelSwitch() {
      if (this.abortCurrentFrag(), this.flushMainBuffer(0, 1 / 0), 0 !== this.altAudio) {
        var e10;
        ((null == (e10 = this.getLevelDetails()) ? void 0 : e10.fragmentStart) || 0) > this.lastCurrentTime && super.flushMainBuffer(0, 1 / 0, "audio");
      }
    }
    getBufferOutput() {
      return this.mediaBuffer && 2 === this.altAudio ? this.mediaBuffer : this.media;
    }
    checkFragmentChanged() {
      let e10 = this.fragPlaying;
      if (!this.checkFragPlaying())
        return false;
      let t10 = this.fragPlaying;
      if (t10) {
        let i10 = t10.level;
        this.hls.trigger(c.FRAG_CHANGED, { frag: t10, previousFrag: e10 }), (null == e10 ? void 0 : e10.level) !== i10 && this.hls.trigger(c.LEVEL_SWITCHED, { level: i10 });
      }
      return true;
    }
    get backtrackFragment() {
      return this._backtrackFragment;
    }
    set backtrackFragment(e10) {
      this._backtrackFragment = e10;
    }
    get couldBacktrack() {
      return this._couldBacktrack;
    }
    set couldBacktrack(e10) {
      this._couldBacktrack = e10;
    }
    abortCurrentFrag() {
      this.backtrackFragment = void 0, super.abortCurrentFrag();
    }
    flushMainBuffer(e10, t10) {
      super.flushMainBuffer(e10, t10, this.targetBufferType());
    }
    targetBufferType() {
      return 2 !== this.altAudio || this.audioOnly ? null : "video";
    }
    onMediaAttached(e10, t10) {
      super.onMediaAttached(e10, t10);
      let i10 = t10.media;
      iF(i10, "playing", this.onMediaPlaying), iF(i10, "seeked", this.onMediaSeeked);
    }
    onMediaDetaching(e10, t10) {
      let { media: i10 } = this;
      i10 && (i$(i10, "playing", this.onMediaPlaying), i$(i10, "seeked", this.onMediaSeeked)), this.videoBuffer = null, super.onMediaDetaching(e10, t10), t10.transferMedia || (this._hasEnoughToStart = false);
    }
    onManifestLoading() {
      super.onManifestLoading(), this.log("Trigger BUFFER_RESET"), this.hls.trigger(c.BUFFER_RESET, void 0), this.couldBacktrack = false, this.backtrackFragment = void 0, this.altAudio = 0, this.audioOnly = false;
    }
    onManifestParsed(e10, t10) {
      var i10;
      let r10, s2 = false, a2 = false;
      for (let e11 = 0; e11 < t10.levels.length; e11++) {
        let i11 = t10.levels[e11].audioCodec;
        i11 && (s2 = s2 || -1 !== i11.indexOf("mp4a.40.2"), a2 = a2 || -1 !== i11.indexOf("mp4a.40.5"));
      }
      this.audioCodecSwitch = s2 && a2 && "function" != typeof (null == (r10 = s_()) || null == (i10 = r10.prototype) ? void 0 : i10.changeType), this.audioCodecSwitch && this.log("Both AAC/HE-AAC audio found in levels; declaring level codec as HE-AAC"), this.levels = t10.levels, this.startFragRequested = false;
    }
    onLevelLoading(e10, t10) {
      let { levels: i10 } = this;
      if (!i10 || this.state !== ro)
        return;
      let r10 = t10.levelInfo;
      (!r10.details || r10.details.live && (this.levelLastLoaded !== r10 || r10.details.expired) || this.waitForCdnTuneIn(r10.details)) && (this.state = rp);
    }
    onLevelLoaded(e10, t10) {
      var i10, r10;
      let { levels: s2, startFragRequested: a2 } = this, n2 = t10.level, l2 = t10.details, o2 = l2.totalduration;
      if (!s2)
        return void this.warn(`Levels were reset while loading level ${n2}`);
      this.log(`Level ${n2} loaded [${l2.startSN},${l2.endSN}]${l2.lastPartSn ? `[part-${l2.lastPartSn}-${l2.lastPartIndex}]` : ""}, cc [${l2.startCC}, ${l2.endCC}] duration:${o2}`);
      let h2 = t10.levelInfo, d2 = this.fragCurrent;
      d2 && (this.state === rd || this.state === ru) && d2.level !== t10.level && d2.loader && this.abortCurrentFrag();
      let u2 = 0;
      if (l2.live || null != (i10 = h2.details) && i10.live) {
        if (this.checkLiveUpdate(l2), l2.deltaUpdateFailed)
          return;
        u2 = this.alignPlaylists(l2, h2.details, null == (r10 = this.levelLastLoaded) ? void 0 : r10.details);
      }
      if (h2.details = l2, this.levelLastLoaded = h2, a2 || this.setStartPosition(l2, u2), this.hls.trigger(c.LEVEL_UPDATED, { details: l2, level: n2 }), this.state === rp) {
        if (this.waitForCdnTuneIn(l2))
          return;
        this.state = ro;
      }
      a2 && l2.live && this.synchronizeToLiveEdge(l2), this.initPTS.some((e11, t11) => {
        if (t11 >= l2.startCC)
          return true;
        delete this.initPTS[t11];
      }), this.tick();
    }
    synchronizeToLiveEdge(e10) {
      let { config: t10, media: i10 } = this;
      if (!i10)
        return;
      let r10 = this.hls.liveSyncPosition, s2 = this.playhead, a2 = e10.fragmentStart, n2 = e10.edge, l2 = s2 >= a2 - t10.maxFragLookUpTolerance && s2 <= n2;
      if (null !== r10 && i10.duration > r10 && (s2 < r10 || !l2)) {
        let a3 = void 0 !== t10.liveMaxLatencyDuration ? t10.liveMaxLatencyDuration : t10.liveMaxLatencyDurationCount * e10.targetduration;
        if ((!l2 && i10.readyState < 4 || s2 < n2 - a3) && (this._hasEnoughToStart || (this.nextLoadPosition = r10), i10.readyState))
          if (this.warn(`Playback: ${s2} is located too far from the end of live sliding playlist: ${n2}, reset currentTime to : ${r10}`), "buffered" === this.config.liveSyncMode) {
            var o2;
            let e11 = iw.bufferInfo(i10, r10, 0);
            if (!(null != (o2 = e11.buffered) && o2.length) || e11.start <= s2) {
              i10.currentTime = r10;
              return;
            }
            let { nextStart: t11 } = iw.bufferedInfo(e11.buffered, s2, 0);
            t11 && (i10.currentTime = t11);
          } else
            i10.currentTime = r10;
      }
    }
    _handleFragmentLoadProgress(e10) {
      var t10;
      let i10 = e10.frag, { part: r10, payload: s2 } = e10, { levels: a2 } = this;
      if (!a2)
        return void this.warn(`Levels were reset while fragment load was in progress. Fragment ${i10.sn} of level ${i10.level} will not be buffered`);
      let n2 = a2[i10.level];
      if (!n2)
        return void this.warn(`Level ${i10.level} not found on progress`);
      let l2 = n2.details;
      if (!l2) {
        this.warn(`Dropping fragment ${i10.sn} of level ${i10.level} after level details were reset`), this.fragmentTracker.removeFragment(i10);
        return;
      }
      let o2 = n2.videoCodec, h2 = l2.PTSKnown || !l2.live, d2 = null == (t10 = i10.initSegment) ? void 0 : t10.data, u2 = this._getAudioCodec(n2), f2 = this.transmuxer = this.transmuxer || new sD(this.hls, O.MAIN, this._handleTransmuxComplete.bind(this), this._handleTransmuxerFlush.bind(this)), c2 = r10 ? r10.index : -1, { decryptRange: g2, byteRange: m2 } = i9(i10, r10, this.iframesOnly), p2 = new ri(i10.level, i10.sn, i10.stats.chunkCount, m2 ? m2.end - m2.start : s2.byteLength, c2, -1 !== c2, i10.duration, this.iframesOnly, g2), v2 = this.initPTS[i10.cc];
      f2.push(s2, d2, u2, o2, i10, r10, l2.totalduration, h2, p2, v2);
    }
    onAudioTrackSwitching(e10, t10) {
      let i10 = this.hls, r10 = 0 !== this.altAudio;
      if (tX(t10.url, i10))
        this.altAudio = 1;
      else {
        if (this.mediaBuffer !== this.media) {
          this.log("Switching on main audio, use media.buffered to schedule main fragment loading"), this.mediaBuffer = this.media;
          let e11 = this.fragCurrent;
          e11 && (this.log("Switching to main audio track, cancel main fragment load"), e11.abortRequests(), this.fragmentTracker.removeFragment(e11)), this.resetTransmuxer(), this.resetLoadingState();
        } else
          this.audioOnly && this.resetTransmuxer();
        if (r10) {
          this.altAudio = 0, this.fragmentTracker.removeAllFragments(), i10.once(c.BUFFER_FLUSHED, () => {
            this.hls && this.hls.trigger(c.AUDIO_TRACK_SWITCHED, t10);
          }), i10.trigger(c.BUFFER_FLUSHING, { startOffset: 0, endOffset: 1 / 0, type: null });
          return;
        }
        i10.trigger(c.AUDIO_TRACK_SWITCHED, t10);
      }
    }
    onAudioTrackSwitched(e10, t10) {
      let i10 = tX(t10.url, this.hls);
      if (i10) {
        let e11 = this.videoBuffer;
        e11 && this.mediaBuffer !== e11 && (this.log("Switching on alternate audio, use video.buffered to schedule main fragment loading"), this.mediaBuffer = e11);
      }
      this.altAudio = 2 * !!i10, this.tick();
    }
    onBufferCreated(e10, t10) {
      let i10, r10, s2 = t10.tracks, a2 = false;
      for (let e11 in s2) {
        let t11 = s2[e11];
        if ("main" === t11.id) {
          if (r10 = e11, i10 = t11, "video" === e11) {
            let t12 = s2[e11];
            t12 && (this.videoBuffer = t12.buffer);
          }
        } else
          a2 = true;
      }
      a2 && i10 ? (this.log(`Alternate track found, use ${r10}.buffered to schedule main fragment loading`), this.mediaBuffer = i10.buffer) : this.mediaBuffer = this.media;
    }
    onFragBuffered(e10, t10) {
      let { frag: i10, part: r10 } = t10, s2 = i10.type === O.MAIN;
      if (s2) {
        if (this.fragContextChanged(i10)) {
          this.warn(`Fragment ${i10.sn}${r10 ? " p: " + r10.index : ""} of level ${i10.level} finished buffering, but was aborted. state: ${this.state}`), this.state === rc && (this.state = ro);
          return;
        }
        let e11 = false;
        if (B(i10) && (e11 = !!i10.gap && !i10.tagList.some((e12) => "GAP" === e12[0])), this.fragBufferedComplete(i10, r10), e11) {
          var a2;
          i10.stats.retry++;
          let e12 = null == (a2 = this.levels) ? void 0 : a2[i10.level];
          e12 && e12.fragmentError++;
        }
      }
      let n2 = this.media;
      n2 && (!this._hasEnoughToStart && iw.getBuffered(n2).length && (this.seekToStartPos(), this._hasEnoughToStart = true), s2 && this.tick());
    }
    get hasEnoughToStart() {
      return this._hasEnoughToStart;
    }
    onError(e10, t10) {
      var i10;
      if (t10.fatal) {
        this.state = rm;
        return;
      }
      switch (t10.details) {
        case f.FRAG_GAP:
        case f.FRAG_PARSING_ERROR:
        case f.FRAG_DECRYPT_ERROR:
        case f.FRAG_LOAD_ERROR:
        case f.FRAG_LOAD_TIMEOUT:
        case f.KEY_LOAD_ERROR:
        case f.KEY_LOAD_TIMEOUT:
          this.onFragmentOrKeyLoadError(O.MAIN, t10);
          break;
        case f.LEVEL_LOAD_ERROR:
        case f.LEVEL_LOAD_TIMEOUT:
        case f.LEVEL_PARSING_ERROR:
          t10.levelRetry || this.state !== rp || (null == (i10 = t10.context) ? void 0 : i10.type) !== M.LEVEL || (this.state = ro);
          break;
        case f.BUFFER_APPEND_NO_PROGRESS:
          if ("main" !== t10.parent)
            return;
          t10.frag && (t10.appendsWithoutProgress || 0) >= this.config.appendErrorMaxRetry && (this.warn(`Marking fragment ${t10.frag.sn} of level ${t10.frag.level} as a gap after ${t10.appendsWithoutProgress} appends without buffered range growth, to prevent loop loading`), this.fragmentTracker.addAsGap(t10.frag));
          break;
        case f.MEDIA_SOURCE_REQUIRES_RESET:
          this.onSourceBufferError(O.MAIN, t10);
          break;
        case f.BUFFER_ADD_CODEC_ERROR:
        case f.BUFFER_APPEND_ERROR:
          if ("main" !== t10.parent)
            return;
          this.reduceLengthAndFlushBuffer(t10) && this.resetLoadingState();
          break;
        case f.BUFFER_FULL_ERROR:
          if ("main" !== t10.parent)
            return;
          this.reduceLengthAndFlushBuffer(t10) && (!this.config.interstitialsController && this.config.assetPlayerId ? this._hasEnoughToStart = true : this.flushMainBuffer(0, 1 / 0));
          break;
        case f.INTERNAL_EXCEPTION:
          this.recoverWorkerError(t10);
      }
    }
    onFragLoadEmergencyAborted() {
      this.state = ro, this._hasEnoughToStart || (this.startFragRequested = false, this.nextLoadPosition = this.lastCurrentTime), this.tickImmediate();
    }
    onBufferFlushed(e10, t10) {
      let { type: i10 } = t10;
      if (i10 !== w || !this.altAudio) {
        let e11 = (i10 === F ? this.videoBuffer : this.mediaBuffer) || this.media;
        e11 && (this.afterBufferFlushed(e11, i10), this.tick());
      }
    }
    onLevelsUpdated(e10, t10) {
      this.level > -1 && this.fragCurrent && (this.level = this.fragCurrent.level, -1 === this.level && this.resetWhenMissingContext(this.fragCurrent)), this.levels = t10.levels;
    }
    swapAudioCodec() {
      this.audioCodecSwap = !this.audioCodecSwap;
    }
    seekToStartPos() {
      let { media: e10 } = this;
      if (!e10)
        return;
      let t10 = e10.currentTime, i10 = this.startPosition;
      if (i10 >= 0 && t10 < i10) {
        if (e10.seeking)
          return void this.log(`could not seek to ${i10}, already seeking at ${t10}`);
        let r10 = this.timelineOffset;
        r10 && i10 && (i10 += r10);
        let s2 = this.getLevelDetails(), a2 = iw.getBuffered(e10), n2 = a2.length ? a2.start(0) : 0, l2 = n2 - i10, o2 = Math.max(this.config.maxBufferHole, this.config.maxFragLookUpTolerance);
        (this.config.startOnSegmentBoundary || l2 > 0 && (l2 < o2 || this.loadingParts && l2 < 2 * ((null == s2 ? void 0 : s2.partTarget) || 0))) && (this.log(`adjusting start position by ${l2} to match buffer start`), i10 += l2, this.startPosition = i10), t10 < i10 && (this.log(`seek to target start position ${i10} from current time ${t10} buffer start ${n2}`), e10.currentTime = i10);
      }
    }
    _getAudioCodec(e10) {
      let t10 = this.config.defaultAudioCodec || e10.audioCodec;
      return this.audioCodecSwap && t10 && (this.log("Swapping audio codec"), t10 = -1 !== t10.indexOf("mp4a.40.5") ? "mp4a.40.2" : "mp4a.40.5"), t10;
    }
    _loadBitrateTestFrag(e10, t10) {
      e10.bitrateTest = true, this._doFragLoad(e10, t10).then((e11) => {
        let { hls: i10 } = this, r10 = null == e11 ? void 0 : e11.frag;
        if (!r10 || this.fragContextChanged(r10))
          return;
        t10.fragmentError = 0, this.state = ro, this.startFragRequested = false, this.bitrateTest = false;
        let s2 = r10.stats;
        s2.parsing.start = s2.parsing.end = s2.buffering.start = s2.buffering.end = self.performance.now(), i10.trigger(c.FRAG_LOADED, e11), r10.bitrateTest = false;
      }).catch((t11) => {
        this.state !== rl && this.state !== rm && (this.warn(t11), this.resetFragmentLoading(e10));
      });
    }
    _handleTransmuxComplete(e10) {
      let t10 = this.playlistType, { hls: i10 } = this, { remuxResult: r10, chunkMeta: s2 } = e10, a2 = this.getCurrentContext(s2);
      if (!a2)
        return void this.resetWhenMissingContext(s2);
      let { frag: n2, part: l2, level: h2 } = a2, { video: d2, text: u2, id3: f2, initSegment: g2 } = r10, { details: m2 } = h2, p2 = this.altAudio ? void 0 : r10.audio;
      if (this.fragContextChanged(n2))
        return void this.fragmentTracker.removeFragment(n2);
      if (this.state = rf, g2) {
        let e11 = g2.tracks;
        if (e11) {
          let r12 = n2.initSegment || n2;
          if (this.unhandledEncryptionError(g2, n2))
            return;
          this._bufferInitSegment(h2, e11, r12, s2), i10.trigger(c.FRAG_PARSING_INIT_SEGMENT, { frag: r12, id: t10, tracks: e11 });
        }
        let r11 = g2.initPTS, a3 = g2.timescale, l3 = this.initPTS[n2.cc];
        if (o(r11) && (!l3 || l3.baseTime !== r11 || l3.timescale !== a3)) {
          let e12 = g2.trackId;
          this.initPTS[n2.cc] = { baseTime: r11, timescale: a3, trackId: e12 };
          let s3 = this.initPTS.slice(0);
          i10.trigger(c.INIT_PTS_FOUND, { timestampOffsets: s3, frag: n2, id: t10, initPTS: r11, timescale: a3, trackId: e12 });
        }
      }
      if (d2 && m2) {
        p2 && "audiovideo" === d2.type && this.logMuxedErr(n2);
        let e11 = m2.fragments[n2.sn - 1 - m2.startSN], t11 = n2.sn === m2.startSN, i11 = !e11 || n2.cc > e11.cc;
        if (false !== r10.independent) {
          let { startPTS: e12, endPTS: r11, startDTS: a3, endDTS: o2 } = d2;
          if (l2)
            l2.elementaryStreams[d2.type] = { startPTS: e12, endPTS: r11, startDTS: a3, endDTS: o2 };
          else if (d2.firstKeyFrame && d2.independent && 1 === s2.id && !i11 && (this.couldBacktrack = true), d2.dropped && d2.independent) {
            let s3 = this.getMainFwdBufferInfo(), a4 = (s3 ? s3.end : this.getLoadPosition()) + this.config.maxBufferHole, l3 = d2.firstKeyFramePTS ? d2.firstKeyFramePTS : e12;
            if (!t11 && a4 < l3 - this.config.maxBufferHole && !i11)
              return void this.backtrack(n2);
            i11 && (n2.gap = true), n2.setElementaryStreamInfo(d2.type, n2.start, r11, n2.start, o2, true);
          } else
            t11 && e12 - (m2.appliedTimelineOffset || 0) > 2 && (n2.gap = true);
          n2.setElementaryStreamInfo(d2.type, e12, r11, a3, o2), this.backtrackFragment && (this.backtrackFragment = n2), this.bufferFragmentData(d2, n2, l2, s2, t11 || i11);
        } else {
          if (!t11 && !i11)
            return void this.backtrack(n2);
          n2.gap = true;
        }
      }
      if (p2) {
        let { startPTS: e11, endPTS: t11, startDTS: i11, endDTS: r11 } = p2;
        l2 && (l2.elementaryStreams[w] = { startPTS: e11, endPTS: t11, startDTS: i11, endDTS: r11 }), n2.setElementaryStreamInfo(w, e11, t11, i11, r11), this.bufferFragmentData(p2, n2, l2, s2);
      }
      if (m2 && null != f2 && f2.samples.length) {
        let e11 = { id: t10, frag: n2, details: m2, samples: f2.samples };
        i10.trigger(c.FRAG_PARSING_METADATA, e11);
      }
      if (m2 && u2) {
        let e11 = { id: t10, frag: n2, details: m2, samples: u2.samples };
        i10.trigger(c.FRAG_PARSING_USERDATA, e11);
      }
    }
    logMuxedErr(e10) {
      this.warn(`${B(e10) ? "Media" : "Init"} segment with muxed audiovideo where only video expected: ${e10.url}`);
    }
    _bufferInitSegment(e10, t10, i10, r10) {
      if (this.state !== rf)
        return;
      this.audioOnly = !!t10.audio && !t10.video, this.altAudio && !this.audioOnly && (delete t10.audio, t10.audiovideo && this.logMuxedErr(i10));
      let { audio: s2, video: n2, audiovideo: l2 } = t10;
      if (s2) {
        let i11 = e10.audioCodec, r11 = tF(s2.codec, i11);
        if ("mp4a" === r11 && (r11 = "mp4a.40.5"), this.audioCodecSwitch) {
          r11 && (r11 = -1 !== r11.indexOf("mp4a.40.5") ? "mp4a.40.2" : "mp4a.40.5");
          let e11 = s2.metadata;
          e11 && "channelCount" in e11 && 1 !== (e11.channelCount || 1) && !function() {
            if (void 0 === a) {
              let e12 = tA.match(/Firefox\/(\d+)/i);
              a = e12 ? parseInt(e12[1]) : 0;
            }
            return a;
          }() && (r11 = "mp4a.40.5");
        }
        r11 && -1 !== r11.indexOf("mp4a.40.5") && /Android/.test(tA) && "audio/mpeg" !== s2.container && (r11 = "mp4a.40.2", this.log(`Android: force audio codec to ${r11}`)), i11 && i11 !== r11 && this.log(`Swapping manifest audio codec "${i11}" for "${r11}"`), s2.levelCodec = r11, s2.id = O.MAIN, this.log(`Init audio buffer, container:${s2.container}, codecs[selected/level/parsed]=[${r11 || ""}/${i11 || ""}/${s2.codec}]`), delete t10.audiovideo;
      }
      if (n2) {
        n2.levelCodec = e10.videoCodec, n2.id = O.MAIN;
        let i11 = n2.codec;
        if ((null == i11 ? void 0 : i11.length) === 4)
          switch (i11) {
            case "hvc1":
            case "hev1":
              n2.codec = "hvc1.1.6.L120.90";
              break;
            case "av01":
              n2.codec = "av01.0.04M.08";
              break;
            case "avc1":
              n2.codec = "avc1.42e01e";
          }
        this.log(`Init video buffer, container:${n2.container}, codecs[level/parsed]=[${e10.videoCodec || ""}/${i11}]${n2.codec !== i11 ? " parsed-corrected=" + n2.codec : ""}${n2.supplemental ? " supplemental=" + n2.supplemental : ""}`), delete t10.audiovideo;
      }
      l2 && (this.iframesOnly && this.logMuxedErr(i10), this.log(`Init audiovideo buffer, container:${l2.container}, codecs[level/parsed]=[${e10.codecs}/${l2.codec}]`), delete t10.video, delete t10.audio);
      let o2 = Object.keys(t10);
      if (o2.length) {
        if (this.hls.trigger(c.BUFFER_CODECS, t10), !this.hls)
          return;
        o2.forEach((e11) => {
          let s3 = t10[e11].initSegment;
          null != s3 && s3.byteLength && this.hls.trigger(c.BUFFER_APPENDING, { type: e11, data: s3, frag: i10, part: null, chunkMeta: r10, parent: i10.type });
        });
      }
      this.tickImmediate();
    }
    getMainFwdBufferInfo() {
      let e10 = this.getBufferOutput();
      return this.getFwdBufferInfo(e10, O.MAIN);
    }
    get maxBufferLength() {
      let { levels: e10, level: t10 } = this, i10 = null == e10 ? void 0 : e10[t10];
      return i10 ? this.getMaxBufferLength(i10.maxBitrate) : this.config.maxBufferLength;
    }
    backtrack(e10) {
      this.couldBacktrack = true, this.backtrackFragment = e10, this.resetTransmuxer(), this.flushBufferGap(e10), this.fragmentTracker.removeFragment(e10), this.fragPrevious = null, this.nextLoadPosition = e10.start, this.state = ro;
    }
    get nextLevel() {
      let e10 = this.nextBufferedFrag;
      return e10 ? e10.level : -1;
    }
    get currentFrag() {
      var e10;
      if (this.fragPlaying)
        return this.fragPlaying;
      let t10 = (null == (e10 = this.media) ? void 0 : e10.currentTime) || this.lastCurrentTime;
      return o(t10) ? this.getAppendedFrag(t10) : null;
    }
    get currentProgramDateTime() {
      var e10;
      let t10 = (null == (e10 = this.media) ? void 0 : e10.currentTime) || this.lastCurrentTime;
      if (o(t10)) {
        let e11 = this.getLevelDetails(), i10 = this.currentFrag || (e11 ? tQ(null, e11.fragments, t10) : null);
        if (i10) {
          let e12 = i10.programDateTime;
          if (null !== e12)
            return new Date(e12 + (t10 - i10.start) * 1e3);
        }
      }
      return null;
    }
    get currentLevel() {
      let e10 = this.currentFrag;
      return e10 ? e10.level : -1;
    }
    get nextBufferedFrag() {
      let e10 = this.currentFrag;
      return e10 ? this.followingBufferedFrag(e10) : null;
    }
    get forceStartLoad() {
      return this._forceStartLoad;
    }
  }, abrController: class extends es {
    constructor(e10) {
      super("abr", e10.logger), this.hls = void 0, this.lastLevelLoadSec = 0, this.lastLoadedFragLevel = -1, this.firstSelection = -1, this.firstAutoFloor = -1, this._nextAutoLevel = -1, this.nextAutoLevelKey = "", this.audioTracksByGroup = null, this.codecTiers = null, this.timer = -1, this.fragCurrent = null, this.partCurrent = null, this.bitrateTestDelay = 0, this.rebufferNotice = -1, this.supportedCache = {}, this.bwEstimator = void 0, this._abandonRulesCheck = (e11) => {
        var t10;
        let i10, { fragCurrent: r10, partCurrent: s2, hls: a2 } = this;
        if (!a2)
          return;
        let { autoLevelEnabled: n2, media: l2 } = a2;
        if (!r10 || !l2)
          return;
        let h2 = performance.now(), d2 = s2 ? s2.stats : r10.stats, u2 = s2 ? s2.duration : r10.duration, f2 = h2 - d2.loading.start, g2 = a2.minAutoLevel, m2 = r10.level, p2 = this._nextAutoLevel;
        if (d2.aborted || d2.loaded && d2.loaded === d2.total || m2 <= g2) {
          this.clearTimer(), this._nextAutoLevel = -1;
          return;
        }
        if (!n2)
          return;
        let v2 = p2 > -1 && p2 !== m2, E2 = !!e11 || v2;
        if (!E2 && (l2.paused || !l2.playbackRate || !l2.readyState))
          return;
        let y2 = a2.mainForwardBufferInfo;
        if (!E2 && null === y2)
          return;
        let T2 = this.bwEstimator.getEstimateTTFB(), S2 = Math.abs(l2.playbackRate);
        if (f2 <= Math.max(T2, u2 / (2 * S2) * 1e3))
          return;
        let L2 = y2 ? y2.len / S2 : 0, A2 = d2.loading.first ? d2.loading.first - d2.loading.start : -1, R2 = d2.loaded && A2 > -1, b2 = this.getBwEstimate(), D2 = a2.levels, _2 = D2[m2], k2 = Math.max(d2.loaded, Math.round(u2 * (r10.bitrate || _2.averageBitrate) / 8)), I2 = R2 ? f2 - A2 : f2;
        I2 < 1 && R2 && (I2 = Math.min(f2, 8 * d2.loaded / b2));
        let x2 = R2 ? 1e3 * d2.loaded / I2 : 0, C2 = T2 / 1e3, P2 = x2 ? (k2 - d2.loaded) / x2 : 8 * k2 / b2 + C2;
        if (P2 <= L2)
          return;
        let M2 = x2 ? 8 * x2 : b2, O2 = (null == (t10 = (null == e11 ? void 0 : e11.details) || a2.latestLevelDetails) ? void 0 : t10.live) === true, w2 = a2.config.abrBandWidthUpFactor, F2 = 1 / 0;
        for (i10 = m2 - 1; i10 > g2; i10--) {
          let e12 = D2[i10].maxBitrate, t11 = !D2[i10].details || O2;
          if ((F2 = this.getTimeToLoadFrag(C2, M2, u2 * e12, t11)) < Math.min(L2, u2 + C2))
            break;
        }
        if (F2 >= P2 || F2 > 10 * u2)
          return;
        R2 ? this.bwEstimator.sample(f2 - Math.min(T2, A2), d2.loaded) : this.bwEstimator.sampleTTFB(f2);
        let $2 = D2[i10].maxBitrate;
        this.getBwEstimate() * w2 > $2 && (this.firstAutoFloor = Math.min(i10, a2.firstLevel), this.resetEstimator($2));
        let N2 = this.findBestLevel($2, g2, i10, 0, L2, 1, 1);
        N2 > -1 && (i10 = N2), this.warn(`Fragment ${r10.sn}${s2 ? " part " + s2.index : ""} of level ${m2} is loading too slowly;
      Fragment duration: ${r10.duration.toFixed(3)}
      Time to underbuffer: ${L2.toFixed(3)} s
      Estimated load time for current fragment: ${P2.toFixed(3)} s
      Estimated load time for down switch fragment: ${F2.toFixed(3)} s
      TTFB estimate: ${0 | A2} ms
      Current BW estimate: ${o(b2) ? 0 | b2 : "Unknown"} bps
      New BW estimate: ${0 | this.getBwEstimate()} bps
      Switching to level ${i10} @ ${0 | $2} bps`), a2.nextLoadLevel = a2.nextAutoLevel = i10, this.clearTimer();
        let B2 = () => {
          this.clearTimer();
          let e12 = this.hls;
          if (this.fragCurrent === r10 && e12.loadLevel === i10 && i10 > 0) {
            let t11 = this.getStarvationDelay();
            if (this.warn(`Aborting inflight request ${i10 > 0 ? "and switching down" : ""}
      Fragment duration: ${r10.duration.toFixed(3)} s
      Time to underbuffer: ${t11.toFixed(3)} s`), r10.abortRequests(), this.fragCurrent = this.partCurrent = null, i10 > g2) {
              let r11 = this.findBestLevel(e12.levels[g2].bitrate, g2, i10, 0, t11, 1, 1);
              -1 === r11 && (r11 = g2), e12.nextLoadLevel = e12.nextAutoLevel = r11, this.firstAutoFloor = Math.min(r11, e12.firstLevel), this.resetEstimator(e12.levels[r11].bitrate);
            }
          }
        };
        v2 || P2 > 2 * F2 ? B2() : this.timer = self.setInterval(B2, 1e3 * F2), a2.trigger(c.FRAG_LOAD_EMERGENCY_ABORTED, { frag: r10, part: s2, stats: d2 });
      }, this.hls = e10, this.bwEstimator = this.initEstimator(), this.registerListeners();
    }
    resetEstimator(e10) {
      this.hls && (e10 && (this.log(`setting initial bwe to ${e10}`), this.hls.config.abrEwmaDefaultEstimate = e10), this.firstSelection = -1, this.bwEstimator = this.initEstimator());
    }
    initEstimator() {
      let e10 = this.hls.config;
      return new er(e10.abrEwmaSlowVoD, e10.abrEwmaFastVoD, e10.abrEwmaDefaultEstimate);
    }
    registerListeners() {
      let e10 = this.hls;
      e10.on(c.MANIFEST_LOADING, this.onManifestLoading, this), e10.on(c.FRAG_LOADING, this.onFragLoading, this), e10.on(c.FRAG_LOADED, this.onFragLoaded, this), e10.on(c.FRAG_BUFFERED, this.onFragBuffered, this), e10.on(c.LEVEL_SWITCHING, this.onLevelSwitching, this), e10.on(c.LEVEL_LOADED, this.onLevelLoaded, this), e10.on(c.LEVELS_UPDATED, this.onLevelsUpdated, this), e10.on(c.MAX_AUTO_LEVEL_UPDATED, this.onMaxAutoLevelUpdated, this), e10.on(c.ERROR, this.onError, this);
    }
    unregisterListeners() {
      let { hls: e10 } = this;
      e10 && (e10.off(c.MANIFEST_LOADING, this.onManifestLoading, this), e10.off(c.FRAG_LOADING, this.onFragLoading, this), e10.off(c.FRAG_LOADED, this.onFragLoaded, this), e10.off(c.FRAG_BUFFERED, this.onFragBuffered, this), e10.off(c.LEVEL_SWITCHING, this.onLevelSwitching, this), e10.off(c.LEVEL_LOADED, this.onLevelLoaded, this), e10.off(c.LEVELS_UPDATED, this.onLevelsUpdated, this), e10.off(c.MAX_AUTO_LEVEL_UPDATED, this.onMaxAutoLevelUpdated, this), e10.off(c.ERROR, this.onError, this));
    }
    destroy() {
      this.unregisterListeners(), this.clearTimer(), this.hls = this._abandonRulesCheck = this.supportedCache = null, this.audioTracksByGroup = this.codecTiers = this.fragCurrent = this.partCurrent = null;
    }
    onManifestLoading(e10, t10) {
      this.lastLoadedFragLevel = -1, this.firstSelection = -1, this.firstAutoFloor = -1, this.lastLevelLoadSec = 0, this.supportedCache = {}, this.fragCurrent = this.partCurrent = null, this.onLevelsUpdated(), this.clearTimer();
    }
    onLevelsUpdated() {
      this.lastLoadedFragLevel > -1 && this.fragCurrent && (this.lastLoadedFragLevel = this.fragCurrent.level), this._nextAutoLevel = -1, this.onMaxAutoLevelUpdated(), this.codecTiers = null, this.audioTracksByGroup = null;
    }
    onMaxAutoLevelUpdated() {
      this.firstSelection = -1, this.nextAutoLevelKey = "";
    }
    onFragLoading(e10, t10) {
      let i10 = t10.frag;
      if (!this.ignoreFragment(i10)) {
        if (!i10.bitrateTest) {
          var r10;
          this.fragCurrent = i10, this.partCurrent = null != (r10 = t10.part) ? r10 : null;
        }
        this.clearTimer(), this.timer = self.setInterval(this._abandonRulesCheck, 100);
      }
    }
    onLevelSwitching(e10, t10) {
      this.clearTimer();
    }
    onError(e10, t10) {
      if (!t10.fatal)
        switch (t10.details) {
          case f.BUFFER_ADD_CODEC_ERROR:
          case f.BUFFER_APPEND_ERROR:
            this.lastLoadedFragLevel = -1, this.firstSelection = -1;
            break;
          case f.FRAG_LOAD_TIMEOUT: {
            let e11 = t10.frag, { fragCurrent: i10, partCurrent: r10 } = this;
            if (e11 && G(e11, i10)) {
              let t11 = performance.now(), i11 = r10 ? r10.stats : e11.stats, s2 = t11 - i11.loading.start, a2 = i11.loading.first ? i11.loading.first - i11.loading.start : -1;
              if (i11.loaded && a2 > -1) {
                let e12 = this.bwEstimator.getEstimateTTFB();
                this.bwEstimator.sample(s2 - Math.min(e12, a2), i11.loaded);
              } else
                this.bwEstimator.sampleTTFB(s2);
            }
          }
        }
    }
    getTimeToLoadFrag(e10, t10, i10, r10) {
      let s2 = r10 ? e10 + this.lastLevelLoadSec : 0;
      return e10 + i10 / t10 + s2;
    }
    onLevelLoaded(e10, t10) {
      let i10 = this.hls.config, { loading: r10 } = t10.stats, s2 = r10.end - r10.first;
      o(s2) && (this.lastLevelLoadSec = s2 / 1e3), t10.details.live ? this.bwEstimator.update(i10.abrEwmaSlowLive, i10.abrEwmaFastLive) : this.bwEstimator.update(i10.abrEwmaSlowVoD, i10.abrEwmaFastVoD), this.timer > -1 && this._abandonRulesCheck(t10.levelInfo);
    }
    onFragLoaded(e10, t10) {
      var i10;
      let { frag: r10, part: s2 } = t10, a2 = s2 ? s2.stats : r10.stats;
      if (r10.type === O.MAIN && this.bwEstimator.sampleTTFB(a2.loading.first - a2.loading.start), !this.ignoreFragment(r10)) {
        if (this.clearTimer(), r10.level === this._nextAutoLevel && (this._nextAutoLevel = -1), this.firstSelection = -1, null != (i10 = this.hls) && i10.config.abrMaxWithRealBitrate) {
          let e11 = s2 ? s2.duration : r10.duration, t11 = this.hls.levels[r10.level], i11 = (t11.loaded ? t11.loaded.bytes : 0) + a2.loaded, n2 = (t11.loaded ? t11.loaded.duration : 0) + e11;
          t11.loaded = { bytes: i11, duration: n2 }, t11.realBitrate = Math.round(8 * i11 / n2);
        }
        if (r10.bitrateTest) {
          let e11 = { stats: a2, frag: r10, part: s2, id: r10.type };
          this.onFragBuffered(c.FRAG_BUFFERED, e11), r10.bitrateTest = false;
        } else
          this.lastLoadedFragLevel = r10.level;
      }
    }
    onFragBuffered(e10, t10) {
      let { frag: i10, part: r10 } = t10, s2 = null != r10 && r10.stats.loaded ? r10.stats : i10.stats;
      if (s2.aborted || this.ignoreFragment(i10))
        return;
      let a2 = ((i10.bitrate || 0) >= 1e5 ? s2.parsing.end : s2.loading.end) - s2.loading.start - Math.min(s2.loading.first - s2.loading.start, this.bwEstimator.getEstimateTTFB());
      this.bwEstimator.sample(a2, s2.loaded), s2.bwEstimate = this.getBwEstimate(), i10.bitrateTest ? this.bitrateTestDelay = a2 / 1e3 : (this.bitrateTestDelay = 0, this.firstAutoFloor > -1 && this.bwEstimator.canEstimate() && (this.firstAutoFloor = -1));
    }
    ignoreFragment(e10) {
      return e10.type !== O.MAIN || "initSegment" === e10.sn;
    }
    clearTimer() {
      this.timer > -1 && (self.clearInterval(this.timer), this.timer = -1);
    }
    get firstAutoLevel() {
      let { hls: e10 } = this;
      if (!e10)
        return 0;
      let { maxAutoLevel: t10, minAutoLevel: i10 } = e10, r10 = this.getBwEstimate(), s2 = this.getStarvationDelay(), a2 = e10.config.maxStarvationDelay, n2 = this.findBestLevel(r10, i10, t10, s2 / 2, a2, 1, 1);
      if (n2 > -1)
        return n2;
      let l2 = e10.firstLevel, o2 = Math.min(Math.max(l2, i10), t10, -1 === this.firstAutoFloor ? 1 / 0 : this.firstAutoFloor);
      return this.warn(`Could not find best starting auto level. Defaulting to first in playlist ${l2} clamped to ${o2}`), o2;
    }
    get forcedAutoLevel() {
      return this.nextAutoLevelKey ? -1 : this._nextAutoLevel;
    }
    get nextAutoLevel() {
      if (!this.hls)
        return -1;
      let e10 = this.forcedAutoLevel, t10 = this.bwEstimator.canEstimate(), i10 = this.lastLoadedFragLevel > -1;
      if (-1 !== e10 && (!t10 || !i10 || this.nextAutoLevelKey === this.getAutoLevelKey()))
        return e10;
      let r10 = t10 && i10 ? this.getNextABRAutoLevel() : this.firstAutoLevel;
      if (-1 !== e10) {
        let t11 = this.hls.levels;
        if (t11.length > Math.max(e10, r10) && t11[e10].loadError <= t11[r10].loadError)
          return e10;
      }
      return this._nextAutoLevel = r10, this.nextAutoLevelKey = this.getAutoLevelKey(), r10;
    }
    getAutoLevelKey() {
      return `${this.getBwEstimate()}_${this.getStarvationDelay().toFixed(2)}`;
    }
    getNextABRAutoLevel() {
      let { fragCurrent: e10, partCurrent: t10, hls: i10 } = this;
      if (!i10)
        return -1;
      if (i10.levels.length <= 1)
        return i10.loadLevel;
      let { maxAutoLevel: r10, config: s2, minAutoLevel: a2 } = i10, n2 = t10 ? t10.duration : e10 ? e10.duration : 0, l2 = this.getBwEstimate(), o2 = this.getStarvationDelay(), h2 = s2.abrBandWidthFactor, d2 = s2.abrBandWidthUpFactor;
      if (o2) {
        let e11 = this.findBestLevel(l2, a2, r10, o2, 0, h2, d2);
        if (e11 >= 0)
          return this.rebufferNotice = -1, e11;
      }
      let u2 = n2 ? Math.min(n2, s2.maxStarvationDelay) : s2.maxStarvationDelay;
      if (!o2) {
        let e11 = this.bitrateTestDelay;
        e11 && (u2 = (n2 ? Math.min(n2, s2.maxLoadingDelay) : s2.maxLoadingDelay) - e11, this.info(`bitrate test took ${Math.round(1e3 * e11)}ms, set first fragment max fetchDuration to ${Math.round(1e3 * u2)} ms`), h2 = d2 = 1);
      }
      let f2 = this.findBestLevel(l2, a2, r10, o2, u2, h2, d2);
      if (this.rebufferNotice !== f2 && (this.rebufferNotice = f2, this.info(`${o2 ? "rebuffering expected" : "buffer is empty"}, optimal quality level ${f2}`)), f2 > -1)
        return f2;
      let c2 = i10.levels[a2], g2 = i10.loadLevelObj;
      return g2 && (null == c2 ? void 0 : c2.bitrate) < g2.bitrate ? a2 : i10.loadLevel;
    }
    getStarvationDelay() {
      let e10 = this.hls, t10 = null == e10 ? void 0 : e10.media;
      if (!t10)
        return 1 / 0;
      let i10 = t10 && 0 !== t10.playbackRate ? Math.abs(t10.playbackRate) : 1, r10 = e10.mainForwardBufferInfo;
      return (r10 ? r10.len : 0) / i10;
    }
    getBwEstimate() {
      return this.bwEstimator.getEstimate();
    }
    findBestLevel(e10, t10, i10, r10, s2, a2, n2) {
      var l2;
      let h2, { hls: d2, lastLoadedFragLevel: u2, fragCurrent: f2, partCurrent: c2 } = this;
      if (!d2)
        return -1;
      let g2 = r10 + s2, m2 = -1 === u2 ? d2.firstLevel : u2, { levels: p2, allAudioTracks: v2, loadLevel: E2, latestLevelDetails: y2, config: T2 } = d2;
      if (1 === p2.length)
        return 0;
      let S2 = p2[m2], L2 = !!(null != y2 && y2.live), A2 = -1 === E2 || -1 === u2, R2 = "SDR", b2 = (null == S2 ? void 0 : S2.frameRate) || 0, { audioPreference: D2, videoPreference: _2 } = T2, k2 = (this.audioTracksByGroup || (this.audioTracksByGroup = tq(v2)), -1);
      if (A2) {
        if (-1 !== this.firstSelection)
          return this.firstSelection;
        let r11 = function(e11, t11, i11, r12, s4) {
          let a4 = Object.keys(e11), n4 = null == r12 ? void 0 : r12.channels, l4 = null == r12 ? void 0 : r12.audioCodec, h3 = null == s4 ? void 0 : s4.videoCodec, d4 = n4 && 2 === parseInt(n4), u4 = false, f3 = false, c3 = 1 / 0, g3 = 1 / 0, m3 = 1 / 0, p3 = 1 / 0, v3 = 0, E3 = [], { preferHDR: y3, allowedVideoRanges: T3 } = function(e12, t12) {
            let i12 = false, r13 = [];
            if (e12 && (i12 = "SDR" !== e12, r13 = [e12]), t12) {
              let e13 = "SDR" !== (r13 = t12.allowedVideoRanges || tG.slice(0)).join("") && !t12.videoCodec;
              (i12 = void 0 !== t12.preferHDR ? t12.preferHDR : e13 && function() {
                if ("function" == typeof matchMedia) {
                  let e14 = matchMedia("(dynamic-range: high)"), t13 = matchMedia("bad query");
                  if (e14.media !== t13.media)
                    return true === e14.matches;
                }
                return false;
              }()) || (r13 = ["SDR"]);
            }
            return { preferHDR: i12, allowedVideoRanges: r13 };
          }(t11, s4);
          for (let t12 = a4.length; t12--; ) {
            let i12 = e11[a4[t12]];
            u4 || (u4 = i12.channels[2] > 0), c3 = Math.min(c3, i12.minHeight), g3 = Math.min(g3, i12.minFramerate), m3 = Math.min(m3, i12.minBitrate), T3.filter((e12) => i12.videoRanges[e12] > 0).length > 0 && (f3 = true);
          }
          c3 = o(c3) ? c3 : 0, g3 = o(g3) ? g3 : 0;
          let S3 = Math.max(1080, c3), L3 = Math.max(30, g3);
          i11 = Math.max(m3 = o(m3) ? m3 : i11, i11), f3 || (t11 = void 0);
          let A3 = a4.length > 1;
          return { codecSet: a4.reduce((t12, r13) => {
            let s5 = e11[r13];
            if (r13 === t12)
              return t12;
            if (E3 = f3 ? T3.filter((e12) => s5.videoRanges[e12] > 0) : [], A3) {
              if (s5.minBitrate > i11)
                return tY(r13, `min bitrate of ${s5.minBitrate} > current estimate of ${i11}`), t12;
              if (!s5.hasDefaultAudio)
                return tY(r13, "no renditions with default or auto-select sound found"), t12;
              if (l4 && r13.indexOf(l4.substring(0, 4)) % 5 != 0)
                return tY(r13, `audio codec preference "${l4}" not found`), t12;
              if (n4 && !d4) {
                if (!s5.channels[n4])
                  return tY(r13, `no renditions with ${n4} channel sound found (channels options: ${Object.keys(s5.channels)})`), t12;
              } else if ((!l4 || d4) && u4 && 0 === s5.channels["2"])
                return tY(r13, "no renditions with stereo sound found"), t12;
              if (s5.minHeight > S3)
                return tY(r13, `min resolution of ${s5.minHeight} > maximum of ${S3}`), t12;
              if (s5.minFramerate > L3)
                return tY(r13, `min framerate of ${s5.minFramerate} > maximum of ${L3}`), t12;
              if (!E3.some((e12) => s5.videoRanges[e12] > 0))
                return tY(r13, `no variants with VIDEO-RANGE of ${tj(E3)} found`), t12;
              if (h3 && r13.indexOf(h3.substring(0, 4)) % 5 != 0)
                return tY(r13, `video codec preference "${h3}" not found`), t12;
              if (s5.maxScore < v3)
                return tY(r13, `max score of ${s5.maxScore} < selected max of ${v3}`), t12;
            }
            return t12 && (tP(r13) >= tP(t12) || s5.fragmentError > e11[t12].fragmentError) ? t12 : (p3 = s5.minIndex, v3 = s5.maxScore, r13);
          }, void 0), videoRanges: E3, preferHDR: y3, minFramerate: g3, minBitrate: m3, minIndex: p3 };
        }(this.codecTiers || (this.codecTiers = p2.slice(t10, i10 + 1).reduce((e11, t11, i11) => {
          if (!t11.codecSet)
            return e11;
          let r12 = t11.audioGroups, s4 = e11[t11.codecSet];
          s4 || (e11[t11.codecSet] = s4 = { minBitrate: 1 / 0, minHeight: 1 / 0, minFramerate: 1 / 0, minIndex: i11, maxScore: 0, videoRanges: { SDR: 0 }, channels: { 2: 0 }, hasDefaultAudio: !r12, fragmentError: 0 }), s4.minBitrate = Math.min(s4.minBitrate, t11.bitrate);
          let a4 = Math.min(t11.height, t11.width);
          return s4.minHeight = Math.min(s4.minHeight, a4), s4.minFramerate = Math.min(s4.minFramerate, t11.frameRate), s4.minIndex = Math.min(s4.minIndex, i11), s4.maxScore = Math.max(s4.maxScore, t11.score), s4.fragmentError += t11.fragmentError, s4.videoRanges[t11.videoRange] = (s4.videoRanges[t11.videoRange] || 0) + 1, e11;
        }, {})), R2, e10, D2, _2), { codecSet: s3, videoRanges: a3, minFramerate: n3, minBitrate: l3, minIndex: d3, preferHDR: u3 } = r11;
        k2 = d3, h2 = s3, R2 = u3 ? a3[a3.length - 1] : a3[0], b2 = n3, e10 = Math.max(e10, l3), this.log(`picked start tier ${tj(r11)}`);
      } else
        h2 = null == S2 ? void 0 : S2.codecSet, R2 = null == S2 ? void 0 : S2.videoRange;
      let I2 = c2 ? c2.duration : f2 ? f2.duration : 0, x2 = this.bwEstimator.getEstimateTTFB() / 1e3, C2 = [];
      for (let d3 = i10; d3 >= t10; d3--) {
        let t11, f3 = p2[d3], v3 = d3 > m2;
        if (!f3)
          continue;
        if ((h2 && f3.codecSet !== h2 || R2 && f3.videoRange !== R2 || v3 && b2 > f3.frameRate || !v3 && b2 > 0 && b2 < f3.frameRate || null != (l2 = f3.supportedResult) && null != (l2 = l2.decodingInfoResults) && l2.some((e11) => false === e11.smooth)) && (!A2 || d3 !== k2)) {
          C2.push(d3);
          continue;
        }
        let y3 = f3.details, S3 = (c2 ? null == y3 ? void 0 : y3.partTarget : null == y3 ? void 0 : y3.averagetargetduration) || I2 || 1;
        t11 = v3 ? n2 * e10 : a2 * e10;
        let D3 = I2 && r10 >= 2 * I2 && 0 === s2 ? f3.averageBitrate : f3.maxBitrate, _3 = this.getTimeToLoadFrag(x2, t11, D3 * S3, !y3 || y3.live);
        if (t11 >= D3 && (d3 === u2 || 0 === f3.loadError && 0 === f3.fragmentError || et(f3, T2.errorPenaltyExpireMs)) && (_3 <= x2 || !o(_3) || L2 && !this.bitrateTestDelay || _3 < g2)) {
          let e11 = this.forcedAutoLevel;
          return d3 !== E2 && (-1 === e11 || e11 !== E2) && (C2.length && this.trace(`Skipped level(s) ${C2.join(",")} of ${i10} max with CODECS and VIDEO-RANGE:"${p2[C2[0]].codecs}" ${p2[C2[0]].videoRange}; not compatible with "${h2}" ${R2}`), this.info(`switch candidate:${m2}->${d3} adjustedbw(${Math.round(t11)})-bitrate=${Math.round(t11 - D3)} ttfb:${x2.toFixed(1)} avgDuration:${S3.toFixed(1)} maxFetchDuration:${g2.toFixed(1)} fetchDuration:${_3.toFixed(1)} firstSelection:${A2} codecSet:${f3.codecSet} videoRange:${f3.videoRange} hls.loadLevel:${E2}`)), A2 && (this.firstSelection = d3), d3;
        }
      }
      return -1;
    }
    set nextAutoLevel(e10) {
      let t10 = this.deriveNextAutoLevel(e10);
      this._nextAutoLevel !== t10 && (this.nextAutoLevelKey = "", this._nextAutoLevel = t10);
    }
    deriveNextAutoLevel(e10) {
      if (!this.hls)
        return -1;
      let { maxAutoLevel: t10, minAutoLevel: i10 } = this.hls;
      return Math.min(Math.max(e10, i10), t10);
    }
  }, bufferController: class extends es {
    constructor(e10, t10) {
      var i10;
      super("buffer-controller", e10.logger), this.hls = void 0, this.fragmentTracker = void 0, this.fragmentAppendProgress = /* @__PURE__ */ Object.create(null), this.appendsWithoutProgress = /* @__PURE__ */ Object.create(null), this.details = null, this._objectUrl = null, this.operationQueue = null, this.bufferCodecEventsTotal = 0, this.media = null, this.mediaSource = null, this.lastMpegAudioChunk = null, this.lastVideoAppendEnd = 0, this.appendSource = void 0, this.transferData = void 0, this.overrides = void 0, this.appendErrors = { audio: 0, video: 0, audiovideo: 0 }, this.appendError = void 0, this._quotaEvictionPending = {}, this.tracks = {}, this.sourceBuffers = [[null, null], [null, null]], this._onEndStreaming = (e11) => {
        var t11;
        this.hls && (null == (t11 = this.mediaSource) ? void 0 : t11.readyState) === "open" && this.media && !this.media.seeking && this.hls.pauseBuffering();
      }, this._onStartStreaming = (e11) => {
        this.hls && this.hls.resumeBuffering();
      }, this._onMediaSourceOpen = (e11) => {
        let { media: t11, mediaSource: i11 } = this;
        e11 && this.log("Media source opened"), t11 && i11 && (i$(i11, "sourceopen", this._onMediaSourceOpen), i$(t11, "emptied", this._onMediaEmptied), this.updateDuration(), this.hls.trigger(c.MEDIA_ATTACHED, { media: t11, mediaSource: i11 }), null !== this.mediaSource && this.checkPendingTracks());
      }, this._onMediaSourceClose = () => {
        if (this.log("Media source closed"), this.media) {
          if (this.isMediaSourceReplaced()) {
            let { currentSrc: e12 } = this.media, t12 = e12 && e12 !== this._objectUrl ? e12 : this.mediaSrc;
            this.warn(`MediaSource closed after media element switched to another source (${this._objectUrl} > ${t12}) - detaching media`), this.hls.detachMedia();
            return;
          }
          let e11 = this.media.error, { appendError: t11, appendErrors: i11 } = this, r10 = false;
          !t11 && e11 && (r10 = Math.max(++i11.audio, ++i11.video, ++i11.audiovideo) >= this.hls.config.appendErrorMaxRetry);
          let s2 = Error(`MediaSource closed while media attached${iW(r10, e11)}`);
          this.warn(s2), this.hls.trigger(c.ERROR, K({ fatal: r10 }, t11, { type: u.MEDIA_ERROR, details: f.MEDIA_SOURCE_REQUIRES_RESET, error: s2 }));
        }
      }, this._onMediaSourceEnded = () => {
        this.log("Media source ended");
      }, this._onMediaEmptied = () => {
        let { mediaSrc: e11, _objectUrl: t11 } = this;
        e11 !== t11 && this.error(`Media element src was set while attaching MediaSource (${t11} > ${e11})`);
      }, this._onMediaError = () => {
        let { media: e11 } = this;
        if (e11) {
          var t11, i11;
          this.log(`Media error (code: ${null == (t11 = e11.error) ? void 0 : t11.code}): ${null == (i11 = e11.error) ? void 0 : i11.message}`);
        }
      }, this.hls = e10, this.fragmentTracker = t10, this.appendSource = (i10 = ef(e10.config.preferManagedMediaSource), "u" > typeof self && i10 === self.ManagedMediaSource), this.initTracks(), this.registerListeners();
    }
    hasSourceTypes() {
      return Object.keys(this.tracks).length > 0;
    }
    destroy() {
      this.unregisterListeners(), this.details = null, this.lastMpegAudioChunk = null, this.transferData = this.overrides = void 0, this.operationQueue && (this.operationQueue.destroy(), this.operationQueue = null), this.hls = this.fragmentTracker = null, this._onMediaSourceOpen = this._onMediaSourceClose = null, this._onMediaSourceEnded = null, this._onStartStreaming = this._onEndStreaming = null, this._onMediaEmptied = this._onMediaError = null;
    }
    registerListeners() {
      let { hls: e10 } = this;
      e10.on(c.MEDIA_ATTACHING, this.onMediaAttaching, this), e10.on(c.MEDIA_DETACHING, this.onMediaDetaching, this), e10.on(c.MANIFEST_LOADING, this.onManifestLoading, this), e10.on(c.MANIFEST_PARSED, this.onManifestParsed, this), e10.on(c.BUFFER_RESET, this.onBufferReset, this), e10.on(c.BUFFER_APPENDING, this.onBufferAppending, this), e10.on(c.BUFFER_CODECS, this.onBufferCodecs, this), e10.on(c.BUFFER_EOS, this.onBufferEos, this), e10.on(c.BUFFER_FLUSHING, this.onBufferFlushing, this), e10.on(c.LEVEL_UPDATED, this.onLevelUpdated, this), e10.on(c.FRAG_PARSED, this.onFragParsed, this), e10.on(c.FRAG_CHANGED, this.onFragChanged, this), e10.on(c.ERROR, this.onError, this);
    }
    unregisterListeners() {
      let { hls: e10 } = this;
      e10.off(c.MEDIA_ATTACHING, this.onMediaAttaching, this), e10.off(c.MEDIA_DETACHING, this.onMediaDetaching, this), e10.off(c.MANIFEST_LOADING, this.onManifestLoading, this), e10.off(c.MANIFEST_PARSED, this.onManifestParsed, this), e10.off(c.BUFFER_RESET, this.onBufferReset, this), e10.off(c.BUFFER_APPENDING, this.onBufferAppending, this), e10.off(c.BUFFER_CODECS, this.onBufferCodecs, this), e10.off(c.BUFFER_EOS, this.onBufferEos, this), e10.off(c.BUFFER_FLUSHING, this.onBufferFlushing, this), e10.off(c.LEVEL_UPDATED, this.onLevelUpdated, this), e10.off(c.FRAG_PARSED, this.onFragParsed, this), e10.off(c.FRAG_CHANGED, this.onFragChanged, this), e10.off(c.ERROR, this.onError, this);
    }
    transferMedia() {
      let { media: e10, mediaSource: t10 } = this;
      if (!e10)
        return null;
      let i10 = {};
      if (this.operationQueue) {
        let e11 = this.isUpdating();
        e11 || this.operationQueue.removeBlockers();
        let t11 = this.isQueued();
        (e11 || t11) && this.warn(`Transfering MediaSource with${t11 ? " operations in queue" : ""}${e11 ? " updating SourceBuffer(s)" : ""} ${this.operationQueue}`), this.operationQueue.destroy();
      }
      let r10 = this.transferData;
      return r10 && !this.sourceBufferCount && r10.mediaSource === t10 ? K(i10, r10.tracks) : this.sourceBuffers.forEach((e11) => {
        let [t11] = e11;
        t11 && (i10[t11] = K({}, this.tracks[t11]), this.removeBuffer(t11)), e11[0] = e11[1] = null;
      }), { media: e10, mediaSource: t10, tracks: i10 };
    }
    initTracks() {
      this.resetAppendProgress(), this.sourceBuffers = [[null, null], [null, null]], this.tracks = {}, this.resetQueue(), this.lastMpegAudioChunk = null, this.lastVideoAppendEnd = 0;
    }
    onManifestLoading() {
      this.bufferCodecEventsTotal = 0, this.details = null, this.resetAppendErrors(), this.resetAppendProgress();
    }
    onManifestParsed(e10, t10) {
      var i10;
      let r10 = 2;
      (!t10.audio || t10.video) && t10.altAudio || (r10 = 1), this.bufferCodecEventsTotal = r10, this.log(`${r10} bufferCodec event(s) expected.`), null != (i10 = this.transferData) && i10.mediaSource && this.sourceBufferCount && r10 && this.bufferCreated();
    }
    onMediaAttaching(e10, t10) {
      let i10 = this.media = t10.media;
      this.transferData = this.overrides = void 0;
      let r10 = ef(this.appendSource);
      if (r10) {
        let e11 = !!t10.mediaSource;
        (e11 || t10.overrides) && (this.transferData = t10, this.overrides = t10.overrides);
        let a2 = this.mediaSource = t10.mediaSource || new r10();
        if (this.assignMediaSource(a2), e11)
          this._objectUrl = i10.src, this.attachTransferred();
        else {
          var s2;
          let e12 = this._objectUrl = self.URL.createObjectURL(a2), t11 = this.hls.config, r11 = t11.emeEnabled && i10.mediaKeys ? null == (s2 = t11.emeController) ? void 0 : s2.CDMCleanupPromise : null;
          r11 ? r11.then(() => {
            this.hls && this.setSource(i10, a2, e12);
          }).catch(() => {
          }) : this.setSource(i10, a2, e12);
        }
        iF(i10, "emptied", this._onMediaEmptied), iF(i10, "error", this._onMediaError), this.appendSource && iF(i10, "seeking", this._onStartStreaming);
      }
    }
    setSource(e10, t10, i10) {
      if (this.appendSource)
        try {
          var r10, s2;
          let a2;
          e10.removeAttribute("src");
          let n2 = self.ManagedMediaSource;
          e10.disableRemotePlayback = e10.disableRemotePlayback || n2 && t10 instanceof n2, iH(e10), r10 = e10, s2 = i10, (a2 = self.document.createElement("source")).type = "video/mp4", a2.src = s2, r10.appendChild(a2), e10.load();
        } catch (t11) {
          e10.src = i10;
        }
      else
        e10.src = i10;
    }
    assignMediaSource(e10) {
      var t10, i10;
      this.log(`${(null == (t10 = this.transferData) ? void 0 : t10.mediaSource) === e10 ? "transferred" : "created"} media source: ${null == (i10 = e10.constructor) ? void 0 : i10.name}`), iF(e10, "sourceopen", this._onMediaSourceOpen), iF(e10, "sourceended", this._onMediaSourceEnded), iF(e10, "sourceclose", this._onMediaSourceClose), this.appendSource && (iF(e10, "startstreaming", this._onStartStreaming), iF(e10, "endstreaming", this._onEndStreaming));
    }
    attachTransferred() {
      let e10 = this.media, t10 = this.transferData;
      if (!t10 || !e10)
        return;
      let i10 = this.tracks, r10 = t10.tracks, s2 = r10 ? Object.keys(r10) : null, a2 = s2 ? s2.length : 0, n2 = () => {
        Promise.resolve().then(() => {
          this.media && this.mediaSourceOpenOrEnded && this._onMediaSourceOpen();
        });
      };
      if (r10 && s2 && a2) {
        let a3, l2, o2, h2;
        if (!this.tracksReady) {
          this.hls.config.startFragPrefetch = true, this.log("attachTransferred: waiting for SourceBuffer track info");
          return;
        }
        if (this.log(`attachTransferred: (bufferCodecEventsTotal ${this.bufferCodecEventsTotal})
required tracks: ${tj(i10, (e11, t11) => "initSegment" === e11 ? void 0 : t11)};
transfer tracks: ${tj(r10, (e11, t11) => "initSegment" === e11 ? void 0 : t11)}}`), a3 = Object.keys(r10), l2 = Object.keys(i10), o2 = a3.length, h2 = l2.length, o2 && h2 && (o2 !== h2 || a3.some((e11) => -1 === l2.indexOf(e11)))) {
          t10.mediaSource = null, t10.tracks = void 0;
          let s3 = e10.currentTime, a4 = this.details, n3 = Math.max(s3, (null == a4 ? void 0 : a4.fragments[0].start) || 0);
          return n3 - s3 > 1 ? void this.log(`attachTransferred: waiting for playback to reach new tracks start time ${s3} -> ${n3}`) : (this.warn(`attachTransferred: resetting MediaSource for incompatible tracks ("${Object.keys(r10)}"->"${Object.keys(i10)}") start time: ${n3} currentTime: ${s3}`), this.onMediaDetaching(c.MEDIA_DETACHING, {}), this.onMediaAttaching(c.MEDIA_ATTACHING, t10), void (e10.currentTime = n3));
        }
        this.transferData = void 0, s2.forEach((e11) => {
          let t11 = r10[e11];
          if (t11) {
            let i11 = t11.buffer;
            if (i11) {
              let r11 = this.fragmentTracker, s3 = t11.id;
              if (r11.hasFragments(s3) || r11.hasParts(s3)) {
                let t12 = iw.getBuffered(i11);
                r11.detectEvictedFragments(e11, t12, s3, null, null, true);
              }
              let a4 = iK(e11), n3 = [e11, i11];
              this.sourceBuffers[a4] = n3, i11.updating && this.operationQueue && this.operationQueue.prependBlocker(e11), this.trackSourceBuffer(e11, t11);
            }
          }
        }), n2(), this.bufferCreated();
      } else
        this.log("attachTransferred: MediaSource w/o SourceBuffers"), n2();
    }
    get mediaSourceOpenOrEnded() {
      var e10;
      let t10 = null == (e10 = this.mediaSource) ? void 0 : e10.readyState;
      return "open" === t10 || "ended" === t10;
    }
    onMediaDetaching(e10, t10) {
      let i10 = !!t10.transferMedia;
      this.transferData = this.overrides = void 0;
      let { media: r10, mediaSource: s2, _objectUrl: a2 } = this;
      if (s2) {
        if (this.log(`media source ${i10 ? "transferring" : "detaching"}`), i10)
          this.sourceBuffers.forEach((e11) => {
            let [t11] = e11;
            t11 && this.removeBuffer(t11);
          }), this.resetQueue();
        else {
          if (this.mediaSourceOpenOrEnded) {
            let e11 = "open" === s2.readyState;
            try {
              let t11 = s2.sourceBuffers;
              for (let i11 = t11.length; i11--; )
                e11 && t11[i11].abort(), s2.removeSourceBuffer(t11[i11]);
              e11 && s2.endOfStream();
            } catch (e12) {
              this.warn(`onMediaDetaching: ${e12.message} while calling endOfStream`);
            }
          }
          this.sourceBufferCount && this.onBufferReset();
        }
        i$(s2, "sourceopen", this._onMediaSourceOpen), i$(s2, "sourceended", this._onMediaSourceEnded), i$(s2, "sourceclose", this._onMediaSourceClose), this.appendSource && (i$(s2, "startstreaming", this._onStartStreaming), i$(s2, "endstreaming", this._onEndStreaming)), this.mediaSource = null, this._objectUrl = null;
      }
      r10 && (i$(r10, "emptied", this._onMediaEmptied), i$(r10, "error", this._onMediaError), i$(r10, "seeking", this._onStartStreaming), i10 || (a2 && self.URL.revokeObjectURL(a2), this.mediaSrc !== a2 || this.isMediaSourceReplaced(a2) ? this.warn("media|source.src was changed by a third party - skip cleanup") : (r10.removeAttribute("src"), this.appendSource && iH(r10), r10.load())), this.media = null);
    }
    onBufferReset() {
      this.sourceBuffers.forEach((e10) => {
        let [t10] = e10;
        t10 && this.resetBuffer(t10);
      }), this.initTracks();
    }
    resetBuffer(e10) {
      var t10, i10;
      let r10 = null == (t10 = this.tracks[e10]) ? void 0 : t10.buffer;
      if (this.removeBuffer(e10), r10)
        try {
          null != (i10 = this.mediaSource) && i10.sourceBuffers.length && this.mediaSource.removeSourceBuffer(r10);
        } catch (t11) {
          this.warn(`onBufferReset ${e10}`, t11);
        }
      delete this.tracks[e10];
    }
    removeBuffer(e10) {
      this.removeBufferListeners(e10), this.sourceBuffers[iK(e10)] = [null, null];
      let t10 = this.tracks[e10];
      t10 && (this.clearBufferAppendTimeoutId(t10), t10.buffer = void 0);
    }
    resetQueue() {
      this.operationQueue && this.operationQueue.destroy(), this.operationQueue = new iM(this.tracks);
    }
    onBufferCodecs(e10, t10) {
      var i10;
      let r10 = this.tracks, s2 = Object.keys(t10);
      this.log(`BUFFER_CODECS: "${s2}" (current SB count ${this.sourceBufferCount})`);
      let a2 = "audiovideo" in t10 && (r10.audio || r10.video) || r10.audiovideo && ("audio" in t10 || "video" in t10), n2 = !a2 && this.sourceBufferCount && this.media && s2.some((e11) => !r10[e11]);
      a2 || n2 ? this.warn(`Unsupported transition between "${Object.keys(r10)}" and "${s2}" SourceBuffers`) : (s2.forEach((e11) => {
        var i11, s3;
        let { id: a3, codec: n3, levelCodec: l2, container: o2, metadata: h2, supplemental: d2 } = t10[e11], u2 = r10[e11], f2 = null == (i11 = this.transferData) || null == (i11 = i11.tracks) ? void 0 : i11[e11], c2 = null != f2 && f2.buffer ? f2 : u2, g2 = (null == c2 ? void 0 : c2.pendingCodec) || (null == c2 ? void 0 : c2.codec), m2 = null == c2 ? void 0 : c2.levelCodec;
        u2 || (u2 = r10[e11] = { buffer: void 0, listeners: [], codec: n3, supplemental: d2, container: o2, levelCodec: l2, metadata: h2, id: a3 });
        let p2 = tF(g2, m2), v2 = null == p2 ? void 0 : p2.replace(iB, "$1"), E2 = tF(n3, l2), y2 = null == (s3 = E2) ? void 0 : s3.replace(iB, "$1");
        E2 && p2 && v2 !== y2 && ("audio" === e11.slice(0, 5) && (E2 = tw(E2, this.appendSource)), this.log(`switching codec ${g2} to ${E2}`), E2 !== (u2.pendingCodec || u2.codec) && (u2.pendingCodec = E2), u2.container = o2, this.appendChangeType(e11, o2, E2));
      }), (this.tracksReady || this.sourceBufferCount) && (t10.tracks = this.sourceBufferTracks), !this.sourceBufferCount && (!(this.bufferCodecEventsTotal > 1) || this.tracks.video || t10.video || (null == (i10 = t10.audio) ? void 0 : i10.id) !== "main" || (this.log("Main audio-only"), this.bufferCodecEventsTotal = 1), this.mediaSourceOpenOrEnded && this.checkPendingTracks()));
    }
    get sourceBufferTracks() {
      return Object.keys(this.tracks).reduce((e10, t10) => {
        let i10 = this.tracks[t10];
        return e10[t10] = { id: i10.id, container: i10.container, codec: i10.codec, levelCodec: i10.levelCodec }, e10;
      }, {});
    }
    appendChangeType(e10, t10, i10) {
      let r10 = `${t10};codecs=${i10}`, s2 = { label: `change-type=${r10}`, execute: () => {
        let s3 = this.tracks[e10];
        if (s3) {
          let a2 = s3.buffer;
          null != a2 && a2.changeType && (this.log(`changing ${e10} sourceBuffer type to ${r10}`), a2.changeType(r10), s3.codec = i10, s3.container = t10);
        }
        this.shiftAndExecuteNext(e10);
      }, onStart: () => {
      }, onComplete: () => {
      }, onError: (t11) => {
        this.warn(`Failed to change ${e10} SourceBuffer type`, t11);
      } };
      this.append(s2, e10, this.isPending(this.tracks[e10]));
    }
    blockAudio(e10) {
      var t10;
      let i10 = e10.start, r10 = i10 + 0.05 * e10.duration;
      (null == (t10 = this.fragmentTracker.getAppendedFrag(i10, O.MAIN)) ? void 0 : t10.gap) === true || this.append({ label: "block-audio", execute: () => {
        var e11, t11;
        (this.lastVideoAppendEnd > r10 || iw.isBuffered(null == (e11 = this.tracks.video) ? void 0 : e11.buffer, r10) || (null == (t11 = this.fragmentTracker.getAppendedFrag(r10, O.MAIN)) ? void 0 : t11.gap) === true) && this.unblockAudio();
      }, onStart: () => {
      }, onComplete: () => {
      }, onError: (e11) => {
        this.warn("Error executing block-audio operation", e11);
      } }, "audio", true);
    }
    unblockAudio() {
      this.operationQueue && this.operationQueue.unblockAudio();
    }
    onBufferAppending(e10, t10) {
      let { tracks: i10 } = this, { data: r10, type: s2, parent: a2, frag: n2, part: l2, chunkMeta: h2, offset: d2 } = t10, g2 = h2.buffering[s2], m2 = B(n2) && !l2 && !n2.gap && !h2.partial && !h2.iframe, p2 = null, v2 = false, { sn: E2, cc: y2 } = n2, T2 = self.performance.now();
      g2.start = T2;
      let S2 = n2.stats.buffering, L2 = l2 ? l2.stats.buffering : null;
      0 === S2.start && (S2.start = T2), (null == L2 ? void 0 : L2.start) === 0 && (L2.start = T2);
      let A2 = i10.audio, R2 = false;
      "audio" === s2 && (null == A2 ? void 0 : A2.container) === "audio/mpeg" && (R2 = !this.lastMpegAudioChunk || 1 === h2.id || this.lastMpegAudioChunk.sn !== h2.sn, this.lastMpegAudioChunk = h2);
      let b2 = i10.video, D2 = null == b2 ? void 0 : b2.buffer;
      if (D2 && "initSegment" !== E2 && void 0 !== d2) {
        let e11 = null == A2 ? void 0 : A2.buffer, t11 = l2 || n2;
        if ("audio" === s2 && "main" !== a2 && !(b2.ending || b2.ended) && e11 && iw.getBuffered(e11).length) {
          let e12 = t11.start + 0.05 * t11.duration, i11 = iw.getBuffered(D2), r11 = this.currentOp("video");
          i11.length || r11 ? !iw.isBuffered(D2, e12) && this.lastVideoAppendEnd < e12 && this.blockAudio(t11) : this.blockAudio(t11);
        } else if ("video" === s2) {
          let e12 = t11.end, i11 = this.lastVideoAppendEnd - e12;
          this.lastVideoAppendEnd = e12, i11 < 0 || i11 > t11.duration ? this.unblockAudio() : this.isAudioBlocked() && this.executeNext("audio");
        }
      }
      let _2 = (l2 || n2).start, k2 = { label: `append-${s2}`, execute: () => {
        var e11;
        g2.executeStart = self.performance.now();
        let t11 = null == (e11 = this.tracks[s2]) ? void 0 : e11.buffer;
        t11 && (m2 && (v2 = iq(iY(p2 = iw.timeRangesToArray(iw.getBuffered(t11)), n2), n2)), R2 ? this.updateTimestampOffset(t11, _2, 0.1, s2, E2, y2) : void 0 !== d2 && o(d2) && this.updateTimestampOffset(t11, d2, 1e-6, s2, E2, y2)), this.appendExecutor(r10, s2);
      }, onStart: () => {
      }, onComplete: () => {
        this.clearBufferAppendTimeoutId(this.tracks[s2]);
        let e11 = self.performance.now();
        g2.executeEnd = g2.end = e11, 0 === S2.first && (S2.first = e11), (null == L2 ? void 0 : L2.first) === 0 && (L2.first = e11);
        let t11 = {};
        if (this.sourceBuffers.forEach((e12) => {
          let [i11, r11] = e12;
          i11 && (t11[i11] = iw.getBuffered(r11));
        }), m2) {
          let e12 = this.getFragmentAppendProgress(n2), i11 = t11[s2];
          if (i11 && p2) {
            let t12 = iY(iw.timeRangesToArray(i11), n2);
            e12.progressed || (e12.progressed = t12 - iY(p2, n2) > 1e-3);
            let r11 = v2 && iq(t12, n2);
            e12.fullyBuffered[s2] = void 0 === e12.fullyBuffered[s2] ? r11 : e12.fullyBuffered[s2] && r11;
          }
        }
        this.hls.trigger(c.BUFFER_APPENDED, { type: s2, frag: n2, part: l2, chunkMeta: h2, parent: a2, timeRanges: t11 });
      }, onError: (e11) => {
        var t11, i11;
        this.clearBufferAppendTimeoutId(this.tracks[s2]);
        let o2 = e11.code === DOMException.QUOTA_EXCEEDED_ERR || "QuotaExceededError" == e11.name || "quota" in e11;
        if (o2 && !this._quotaEvictionPending[s2]) {
          let e12 = this.getBackBufferEvictionTarget(s2, r10.byteLength, n2.type);
          if (e12 > 0) {
            this._quotaEvictionPending[s2] = true, this.log(`QuotaExceededError on "${s2}" append sn: ${E2} - evicting back buffer to ${e12.toFixed(3)}s and retrying`);
            let t12 = this.getFlushOp(s2, 0, e12), i12 = this.getClearEvictionPendingOp(s2);
            this.insertNext([t12, k2, i12], s2);
            return;
          }
          this.warn(`QuotaExceededError on "${s2}" sn: ${E2} - no back buffer available to evict`);
        }
        m2 && (this.getFragmentAppendProgress(n2).errored = true);
        let d3 = { type: u.MEDIA_ERROR, parent: a2, details: f.BUFFER_APPEND_ERROR, sourceBufferName: s2, frag: n2, part: l2, chunkMeta: h2, error: e11, err: e11, fatal: false }, g3 = null == (t11 = this.media) ? void 0 : t11.error;
        if (e11.name !== iU || 0 !== this.sourceBufferCount || this.media && 0 !== this.pendingTrackCount) {
          o2 && (d3.details = f.BUFFER_FULL_ERROR);
          let t12 = ++this.appendErrors[s2], r11 = this.hls.config.appendErrorMaxRetry;
          this.warn(`Failed ${t12}/${r11 + 1} times to append segment in "${s2}" sourceBuffer with error: ${e11.message}`), t12 >= r11 && (d3.fatal = !o2);
          let a3 = null == (i11 = this.mediaSource) ? void 0 : i11.readyState;
          ("ended" === a3 || "closed" === a3 || g3) && !this.isMediaSourceReplaced() && (this.warn(`MediaSource readyState "${a3}" during SourceBuffer${iW(d3.fatal, g3)}`), d3.details = f.MEDIA_SOURCE_REQUIRES_RESET);
        } else
          d3.errorAction = t1(true);
        this.appendError = d3, this.hls.trigger(c.ERROR, d3), o2 && this.hls && this.trimBuffers(n2.start, 1);
      } };
      this.log(`queuing "${s2}" append sn: ${E2}${l2 ? " p: " + l2.index : ""} of ${a2} playlist ${n2.level} cc: ${y2} offset: ${d2} bytes: ${r10.byteLength}`), this.append(k2, s2, this.isPending(this.tracks[s2]));
    }
    getClearEvictionPendingOp(e10) {
      return { label: "clear", execute: () => {
        this._quotaEvictionPending[e10] = false, this.shiftAndExecuteNext(e10);
      }, onStart: () => {
      }, onComplete: () => {
      }, onError: () => {
      } };
    }
    getFlushOp(e10, t10, i10) {
      return this.log(`queuing "${e10}" remove ${t10}-${i10}`), { label: "remove", execute: () => {
        this.removeExecutor(e10, t10, i10);
      }, onStart: () => {
      }, onComplete: () => {
        var r10;
        let s2 = null == (r10 = this.tracks[e10]) ? void 0 : r10.buffer;
        this.log(`Remove request ${t10}-${i10} from ${e10} Source Buffer complete > buffer: ${s2 ? iN(iw.getBuffered(s2)) : "(detached)"}`), this.hls.trigger(c.BUFFER_FLUSHED, { type: e10, start: t10, end: i10 });
      }, onError: (r10) => {
        this.warn(`Failed to remove ${t10}-${i10} from "${e10}" SourceBuffer`, r10), this.hls.trigger(c.BUFFER_FLUSHED, { type: e10, start: 0, end: 0, error: r10 });
      } };
    }
    onBufferFlushing(e10, t10) {
      let { type: i10, startOffset: r10, endOffset: s2 } = t10;
      i10 && "audio" !== i10 || this.unblockAudio(), i10 ? this.append(this.getFlushOp(i10, r10, s2), i10) : this.sourceBuffers.forEach((e11) => {
        let [t11] = e11;
        t11 && this.append(this.getFlushOp(t11, r10, s2), t11);
      });
    }
    onFragParsed(e10, t10) {
      let { frag: i10, part: r10, chunkMeta: s2 } = t10, a2 = [], n2 = r10 ? r10.elementaryStreams : i10.elementaryStreams;
      n2[$] ? a2.push("audiovideo") : (n2[w] && a2.push("audio"), n2[F] && a2.push("video"));
      let l2 = () => {
        let e11 = self.performance.now();
        i10.stats.buffering.end = e11, r10 && (r10.stats.buffering.end = e11);
        let t11 = r10 ? r10.stats : i10.stats;
        this.checkAppendProgress(i10, r10, s2, a2), this.hls && (this.hls.trigger(c.FRAG_BUFFERED, { frag: i10, part: r10, stats: t11, id: i10.type, chunkMeta: s2 }), !r10 && i10.gap && t11.retry && this.log(`Nothing buffered for ${i10.type} level: ${i10.level} sn: ${i10.sn} retries ${t11.retry}`));
      };
      0 === a2.length && this.log(`Fragments must have at least one ElementaryStreamType set. ${i10.type} ${i10.level} ${r10 ? `part: ${r10.index} of ` : ""}sn: ${i10.sn}`), this.blockBuffers(l2, a2).catch((e11) => {
        this.warn(`Fragment buffered callback ${e11.message}`), this.stepOperationQueue(this.sourceBufferTypes);
      });
    }
    onFragChanged(e10, t10) {
      var i10, r10;
      let s2 = null == (i10 = this.hls) ? void 0 : i10.config;
      if (!s2)
        return;
      let { backBufferLength: a2, frontBufferFlushThreshold: n2 } = s2;
      this.trimBuffers(n2, a2, t10.frag, t10.previousFrag);
      let l2 = t10.frag.elementaryStreams, { appendErrors: o2 } = this, h2 = null == (r10 = this.appendError) ? void 0 : r10.sourceBufferName;
      Object.keys(l2).forEach((e11) => {
        l2[e11] && (o2[e11] = 0, e11 === h2 && (this.appendError = void 0), "audio" === e11 || "video" === e11 ? (o2.audiovideo = 0, "audiovideo" === h2 && (this.appendError = void 0)) : (o2.audio = 0, o2.video = 0, "audiovideo" !== h2 && (this.appendError = void 0)));
      });
    }
    get bufferedToEnd() {
      return this.sourceBufferCount > 0 && !this.sourceBuffers.some((e10) => {
        let [t10] = e10;
        if (t10) {
          let e11 = this.tracks[t10];
          if (e11)
            return !e11.ended || e11.ending;
        }
        return false;
      });
    }
    onBufferEos(e10, t10) {
      var i10;
      this.sourceBuffers.forEach((e11) => {
        let [i11] = e11;
        if (i11) {
          let e12 = this.tracks[i11];
          (!t10.type || t10.type === i11) && (e12.ending = true, e12.ended || (e12.ended = true, this.log(`${i11} buffer reached EOS`)));
        }
      });
      let r10 = (null == (i10 = this.overrides) ? void 0 : i10.endOfStream) !== false;
      this.allTracksEnding ? (this.unblockAudio(), r10 ? (this.log("Queueing EOS"), this.blockUntilOpen(() => {
        if (this.tracksEnded(), !this.allTracksEnding)
          return void this.log("EOS cancelled");
        let { mediaSource: e11 } = this;
        if ((null == e11 ? void 0 : e11.readyState) !== "open") {
          e11 && this.log(`Could not call mediaSource.endOfStream(). mediaSource.readyState: ${e11.readyState}`);
          return;
        }
        this.log("Calling mediaSource.endOfStream()"), e11.endOfStream(), this.hls.trigger(c.BUFFERED_TO_END, void 0);
      })) : (this.tracksEnded(), this.hls.trigger(c.BUFFERED_TO_END, void 0))) : "video" === t10.type && this.unblockAudio();
    }
    get allTracksEnding() {
      return this.sourceBufferCount > 0 && !this.sourceBuffers.some((e10) => {
        var t10;
        let [i10] = e10;
        return i10 && !(null != (t10 = this.tracks[i10]) && t10.ended);
      });
    }
    tracksEnded() {
      this.sourceBuffers.forEach((e10) => {
        let [t10] = e10;
        if (null !== t10) {
          let e11 = this.tracks[t10];
          e11 && (e11.ending = false);
        }
      });
    }
    onLevelUpdated(e10, t10) {
      let { details: i10 } = t10;
      i10.fragments.length && (this.details = i10, this.updateDuration());
    }
    updateDuration() {
      this.blockUntilOpen(() => {
        let e10 = this.getDurationAndRange();
        e10 && this.updateMediaSource(e10);
      });
    }
    onError(e10, t10) {
      if (t10.details === f.BUFFER_APPEND_ERROR && t10.frag) {
        var i10;
        let e11 = null == (i10 = t10.errorAction) ? void 0 : i10.nextAutoLevel;
        o(e11) && e11 !== t10.frag.level && this.resetAppendErrors();
      }
    }
    getBackBufferEvictionTarget(e10, t10, i10) {
      let { media: r10 } = this;
      return r10 ? this.fragmentTracker.getBackBufferEvictionEnd(r10.currentTime, i10, t10) : 0;
    }
    getFragmentAppendProgress(e10) {
      var t10;
      let i10 = ij(e10), r10 = this.fragmentAppendProgress[i10];
      return (null == (t10 = r10) ? void 0 : t10.stats) !== e10.stats && (r10 = { stats: e10.stats, progressed: false, errored: false, fullyBuffered: /* @__PURE__ */ Object.create(null) }, this.fragmentAppendProgress[i10] = r10), r10;
    }
    checkAppendProgress(e10, t10, i10, r10) {
      if (t10 || !B(e10) || e10.gap || i10.iframe || i10.partial)
        return;
      let s2 = ij(e10), a2 = this.fragmentAppendProgress[s2];
      delete this.fragmentAppendProgress[s2];
      let n2 = e10.stats.buffering;
      if (n2.start && !n2.first)
        return;
      let l2 = (null == a2 ? void 0 : a2.stats) === e10.stats ? a2 : void 0;
      if (null != l2 && l2.errored)
        return;
      let o2 = r10.length > 0 && r10.every((e11) => (null == l2 ? void 0 : l2.fullyBuffered[e11]) === true);
      if (null != l2 && l2.progressed || o2)
        return void delete this.appendsWithoutProgress[s2];
      if (!l2 && 0 === r10.length)
        return;
      let h2 = (this.appendsWithoutProgress[s2] || 0) + 1, d2 = this.hls;
      h2 >= d2.config.appendErrorMaxRetry ? delete this.appendsWithoutProgress[s2] : this.appendsWithoutProgress[s2] = h2, this.warn(`Fragment ${e10.sn} of ${e10.type} playlist ${e10.level} appended ${h2} time${h2 > 1 ? "s" : ""} without buffered range growth`), d2.trigger(c.ERROR, { type: u.MEDIA_ERROR, details: f.BUFFER_APPEND_NO_PROGRESS, fatal: false, frag: e10, chunkMeta: i10, parent: e10.type, appendsWithoutProgress: h2, error: Error(`Fragment append did not increase buffered coverage (${h2})`) });
    }
    resetAppendProgress() {
      this.fragmentAppendProgress = /* @__PURE__ */ Object.create(null), this.appendsWithoutProgress = /* @__PURE__ */ Object.create(null);
    }
    resetAppendErrors() {
      this.appendErrors = { audio: 0, video: 0, audiovideo: 0 }, this.appendError = void 0;
    }
    trimBuffers(e10, t10, i10, r10) {
      let { hls: s2, details: a2, media: n2 } = this;
      if (!n2 || null === a2 || !this.sourceBufferCount)
        return;
      let l2 = s2.config, h2 = n2.currentTime, d2 = a2.levelTargetDuration;
      t10 = a2.live && null !== l2.liveBackBufferLength ? l2.liveBackBufferLength : t10;
      let u2 = -1 / 0;
      if (o(t10) && t10 >= 0) {
        let e11 = Math.max(t10, d2);
        u2 = Math.floor(h2 / d2) * d2 - e11;
      }
      if (i10) {
        let e11 = this.getLoopBackBufferFlushEnd(i10, null != r10 ? r10 : null);
        e11 > 0 && (u2 = Math.max(u2, e11));
      }
      if (u2 > 0 && this.flushBackBuffer(h2, d2, u2), o(e10) && e10 > 0) {
        let t11 = Math.max(Math.max(l2.maxBufferLength, e10), d2), i11 = Math.floor(h2 / d2) * d2 + t11;
        this.flushFrontBuffer(h2, d2, i11);
      }
    }
    getLoopBackBufferFlushEnd(e10, t10) {
      var i10;
      let { media: r10 } = this;
      if ((null == (i10 = this.hls) ? void 0 : i10.config.loopBackBufferFlush) === false || !(null != r10 && r10.loop) || !t10 || e10.level <= t10.level)
        return 0;
      let { video: s2, audiovideo: a2 } = e10.elementaryStreams;
      if (null != s2 && s2.partial || null != a2 && a2.partial)
        return 0;
      let n2 = this.getEarliestElementaryStreamStart(e10) - 0.25;
      return n2 <= 0 ? 0 : (this.log(`Flushing lower quality back buffer for loop: level ${e10.level}, range [0-${n2.toFixed(3)}]`), n2);
    }
    getEarliestElementaryStreamStart(e10) {
      let { audio: t10, video: i10, audiovideo: r10 } = e10.elementaryStreams, s2 = e10.start;
      return r10 ? s2 = Math.min(s2, r10.startDTS) : (t10 && (s2 = Math.min(s2, t10.startDTS)), i10 && (s2 = Math.min(s2, i10.startDTS))), s2;
    }
    flushBackBuffer(e10, t10, i10) {
      this.sourceBuffers.forEach((e11) => {
        let [t11, r10] = e11;
        if (r10) {
          let e12 = iw.getBuffered(r10);
          if (e12.length > 0 && i10 > e12.start(0)) {
            var s2, a2, n2;
            this.hls.trigger(c.BACK_BUFFER_REACHED, { bufferEnd: i10 });
            let e13 = this.tracks[t11];
            if (null != (s2 = this.details) && s2.live)
              this.hls.trigger(c.LIVE_BACK_BUFFER_REACHED, { bufferEnd: i10 });
            else if (null != e13 && e13.ended && !(null != (a2 = this.media) && a2.loop && (null == (n2 = this.hls) ? void 0 : n2.config.loopBackBufferFlush) !== false))
              return void this.log(`Cannot flush ${t11} back buffer while SourceBuffer is in ended state`);
            this.hls.trigger(c.BUFFER_FLUSHING, { startOffset: 0, endOffset: i10, type: t11 });
          }
        }
      });
    }
    flushFrontBuffer(e10, t10, i10) {
      this.sourceBuffers.forEach((t11) => {
        let [r10, s2] = t11;
        if (s2) {
          let t12 = iw.getBuffered(s2), a2 = t12.length;
          if (a2 < 2)
            return;
          let n2 = t12.start(a2 - 1), l2 = t12.end(a2 - 1);
          if (i10 > n2 || e10 >= n2 && e10 <= l2)
            return;
          this.hls.trigger(c.BUFFER_FLUSHING, { startOffset: n2, endOffset: 1 / 0, type: r10 });
        }
      });
    }
    getDurationAndRange() {
      var e10;
      let { details: t10, mediaSource: i10 } = this;
      if (!t10 || !this.media || (null == i10 ? void 0 : i10.readyState) !== "open")
        return null;
      let r10 = t10.edge;
      if (t10.live && this.hls.config.liveDurationInfinity) {
        if (t10.fragments.length && i10.setLiveSeekableRange) {
          let e11 = Math.max(0, t10.fragmentStart), i11 = Math.max(e11, r10);
          return { duration: 1 / 0, start: e11, end: i11 };
        }
        return { duration: 1 / 0 };
      }
      let s2 = null == (e10 = this.overrides) ? void 0 : e10.duration;
      if (s2)
        return o(s2) ? { duration: s2 } : null;
      let a2 = this.media.duration;
      return r10 > (o(i10.duration) ? i10.duration : 0) && r10 > a2 || !o(a2) ? { duration: r10 } : null;
    }
    updateMediaSource(e10) {
      let { duration: t10, start: i10, end: r10 } = e10, s2 = this.mediaSource;
      s2 && this.media && "open" === s2.readyState && (s2.duration !== t10 && (o(t10) && this.log(`Updating MediaSource duration to ${t10.toFixed(3)}`), s2.duration = t10), void 0 !== i10 && void 0 !== r10 && (this.log(`MediaSource duration is set to ${s2.duration}. Setting seekable range to ${i10}-${r10}.`), s2.setLiveSeekableRange(i10, r10)));
    }
    get tracksReady() {
      let e10 = this.pendingTrackCount;
      return e10 > 0 && (e10 >= this.bufferCodecEventsTotal || this.isPending(this.tracks.audiovideo));
    }
    checkPendingTracks() {
      let { bufferCodecEventsTotal: e10, pendingTrackCount: t10, tracks: i10 } = this;
      if (this.log(`checkPendingTracks (pending: ${t10} codec events expected: ${e10}) ${tj(i10)}`), this.tracksReady) {
        var r10;
        let e11 = null == (r10 = this.transferData) ? void 0 : r10.tracks;
        e11 && Object.keys(e11).length ? this.attachTransferred() : this.createSourceBuffers();
      }
    }
    bufferCreated() {
      if (this.sourceBufferCount) {
        let e10 = {};
        this.sourceBuffers.forEach((t10) => {
          let [i10, r10] = t10;
          if (i10) {
            let t11 = this.tracks[i10];
            e10[i10] = { buffer: r10, container: t11.container, codec: t11.codec, supplemental: t11.supplemental, levelCodec: t11.levelCodec, id: t11.id, metadata: t11.metadata };
          }
        }), this.hls.trigger(c.BUFFER_CREATED, { tracks: e10 }), this.log(`SourceBuffers created. Running queue: ${this.operationQueue}`), this.sourceBuffers.forEach((e11) => {
          let [t10] = e11;
          this.executeNext(t10);
        });
      } else {
        let e10 = Error("could not create source buffer for media codec(s)");
        this.hls.trigger(c.ERROR, { type: u.MEDIA_ERROR, details: f.BUFFER_INCOMPATIBLE_CODECS_ERROR, fatal: true, error: e10, reason: e10.message });
      }
    }
    createSourceBuffers() {
      let { tracks: e10, sourceBuffers: t10, mediaSource: i10 } = this;
      if (!i10)
        throw Error("createSourceBuffers called when mediaSource was null");
      for (let s2 in e10) {
        let a2 = e10[s2];
        if (this.isPending(a2)) {
          let e11 = this.getTrackCodec(a2, s2), n2 = `${a2.container};codecs=${e11}`;
          a2.codec = e11, this.log(`creating sourceBuffer(${n2})${this.currentOp(s2) ? " Queued" : ""} ${tj(a2)}`);
          try {
            let e12 = i10.addSourceBuffer(n2), r11 = iK(s2), l2 = [s2, e12];
            t10[r11] = l2, a2.buffer = e12;
          } catch (e12) {
            var r10;
            this.error(`error while trying to add sourceBuffer: ${e12.message}`), this.shiftAndExecuteNext(s2), null == (r10 = this.operationQueue) || r10.removeBlockers(), delete this.tracks[s2], this.hls.trigger(c.ERROR, { type: u.MEDIA_ERROR, details: f.BUFFER_ADD_CODEC_ERROR, fatal: false, error: e12, sourceBufferName: s2, mimeType: n2, parent: a2.id });
            return;
          }
          this.trackSourceBuffer(s2, a2);
        }
      }
      this.bufferCreated();
    }
    clearBufferAppendTimeoutId(e10) {
      e10 && (self.clearTimeout(e10.bufferAppendTimeoutId), e10.bufferAppendTimeoutId = void 0);
    }
    getTrackCodec(e10, t10) {
      let i10 = e10.supplemental, r10 = e10.codec;
      i10 && ("video" === t10 || "audiovideo" === t10) && tk(i10, "video") && (r10 = function(e11, t11) {
        let i11 = [];
        if (e11) {
          let t12 = e11.split(",");
          for (let e12 = 0; e12 < t12.length; e12++)
            t_(t12[e12], "video") || i11.push(t12[e12]);
        }
        return t11 && i11.push(t11), i11.join(",");
      }(r10, i10));
      let s2 = tF(r10, e10.levelCodec);
      return s2 ? "audio" === t10.slice(0, 5) ? tw(s2, this.appendSource) : s2 : "";
    }
    trackSourceBuffer(e10, t10) {
      let i10 = t10.buffer;
      if (!i10)
        return;
      let r10 = this.getTrackCodec(t10, e10);
      this.tracks[e10] = { buffer: i10, codec: r10, container: t10.container, levelCodec: t10.levelCodec, supplemental: t10.supplemental, metadata: t10.metadata, id: t10.id, listeners: [] }, this.removeBufferListeners(e10), this.addBufferListener(e10, "updatestart", this.onSBUpdateStart), this.addBufferListener(e10, "updateend", this.onSBUpdateEnd), this.addBufferListener(e10, "error", this.onSBUpdateError), this.appendSource && this.addBufferListener(e10, "bufferedchange", (e11, t11) => {
        let i11 = t11.removedRanges;
        null != i11 && i11.length && (this.log(`${e11} buffer removed ${iN(i11)}`), this.hls.trigger(c.BUFFER_FLUSHED, { type: e11, start: i11.start(0), end: i11.end(i11.length - 1) }));
      });
    }
    get mediaSrc() {
      var e10;
      let t10 = this.media;
      if (t10)
        return (t10.src ? t10 : (null == (e10 = t10.querySelector) ? void 0 : e10.call(t10, "source")) || t10).src;
    }
    isMediaSourceReplaced() {
      var e10;
      let t10 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._objectUrl;
      if (!t10)
        return false;
      let i10 = null == (e10 = this.media) ? void 0 : e10.currentSrc, r10 = this.mediaSrc;
      return !!i10 && i10 !== t10 || !!r10 && r10 !== t10;
    }
    onSBUpdateStart(e10) {
      let t10 = this.currentOp(e10);
      t10 && t10.onStart();
    }
    onSBUpdateEnd(e10) {
      var t10, i10;
      if ((null == (t10 = this.mediaSource) ? void 0 : t10.readyState) === "closed")
        return void this.resetBuffer(e10);
      let r10 = this.currentOp(e10);
      if (r10) {
        if (r10.onComplete(), null == (i10 = this.tracks[e10]) || null == (i10 = i10.buffer) ? void 0 : i10.updating) {
          this.log(`${e10} SourceBuffer updating on "updateend"`), this.blockUntilOpen(() => {
            this.shiftAndExecuteNext(e10);
          });
          return;
        }
        this.shiftAndExecuteNext(e10);
      }
    }
    onSBUpdateError(e10, t10) {
      var i10;
      let r10 = null == (i10 = this.mediaSource) ? void 0 : i10.readyState, s2 = Error(`${e10} SourceBuffer error. MediaSource readyState: ${r10}`);
      s2.name = iG, this.error(`${s2.message}`, t10), this.hls.trigger(c.ERROR, { type: u.MEDIA_ERROR, details: f.BUFFER_APPENDING_ERROR, sourceBufferName: e10, error: s2, fatal: false });
      let a2 = this.currentOp(e10);
      a2 && a2.onError(s2);
    }
    updateTimestampOffset(e10, t10, i10, r10, s2, a2) {
      Math.abs(t10 - e10.timestampOffset) >= i10 && (this.log(`Updating ${r10} SourceBuffer timestampOffset to ${t10} (sn: ${s2} cc: ${a2})`), e10.timestampOffset = t10);
    }
    removeExecutor(e10, t10, i10) {
      let { media: r10, mediaSource: s2 } = this, a2 = this.tracks[e10], n2 = null == a2 ? void 0 : a2.buffer;
      if (!r10 || !s2 || !n2)
        throw Error(`Attempting to remove from the ${e10} SourceBuffer, but it does not exist`);
      let l2 = o(r10.duration) ? r10.duration : 1 / 0, h2 = o(s2.duration) ? s2.duration : 1 / 0, d2 = Math.max(0, t10);
      if (d2 >= h2) {
        var u2;
        null == (u2 = this.currentOp(e10)) || u2.onComplete(), this.shiftAndExecuteNext(e10);
        return;
      }
      let f2 = Math.min(i10, l2, h2);
      if (f2 > d2 && (!a2.ending || a2.ended))
        a2.ended = false, this.log(`Removing [${d2},${f2}] from the ${e10} SourceBuffer`), n2.remove(d2, f2);
      else
        throw Error(`Cannot remove ${f2 <= d2 ? `invalid range (${d2} >= ${f2}) ` : ""}from the ${e10} SourceBuffer${a2.ending ? " while track ending" : ""}`);
    }
    appendExecutor(e10, t10) {
      let i10 = this.tracks[t10], r10 = null == i10 ? void 0 : i10.buffer;
      if (!r10)
        throw new iV(`Attempting to append to the ${t10} SourceBuffer, but it does not exist`);
      if (i10.ending = false, i10.ended = false, 1 / 0 !== this.hls.config.appendTimeout) {
        let e11 = this.calculateAppendTimeoutTime(r10);
        i10.bufferAppendTimeoutId = self.setTimeout(() => this.appendTimeoutHandler(t10, r10, e11), e11);
      }
      r10.appendBuffer(e10);
    }
    appendTimeoutHandler(e10, t10, i10) {
      this.log(`Received timeout after ${i10}ms for append on ${e10} source buffer. Aborting and triggering error.`);
      try {
        t10.abort();
      } catch (t11) {
        this.log(`Failed to abort append on ${e10} source buffer after timeout.`);
      }
      let r10 = this.currentOp(e10);
      r10 && r10.onError(Error(`${e10}-append-timeout`));
    }
    calculateAppendTimeoutTime(e10) {
      let t10 = 10;
      this.details && (t10 = this.details.levelTargetDuration);
      let i10 = 2 * t10 * 1e3;
      if (null === this.media)
        return i10;
      let r10 = iw.bufferInfo(e10, this.media.currentTime, 0);
      return r10.len ? (i10 = Math.max(1e3 * r10.len, i10), Math.max(this.hls.config.appendTimeout, i10)) : i10;
    }
    blockUntilOpen(e10) {
      if (this.isUpdating() || this.isQueued())
        this.blockBuffers(e10).catch((e11) => {
          this.warn(`SourceBuffer blocked callback ${e11}`), this.stepOperationQueue(this.sourceBufferTypes);
        });
      else
        try {
          e10();
        } catch (e11) {
          this.warn(`Callback run without blocking ${this.operationQueue} ${e11}`);
        }
    }
    isUpdating() {
      return this.sourceBuffers.some((e10) => {
        let [t10, i10] = e10;
        return t10 && i10.updating;
      });
    }
    isQueued() {
      return this.sourceBuffers.some((e10) => {
        let [t10] = e10;
        return t10 && !!this.currentOp(t10);
      });
    }
    isPending(e10) {
      return !!e10 && !e10.buffer;
    }
    isAudioBlocked() {
      var e10;
      return (null == (e10 = this.currentOp("audio")) ? void 0 : e10.label) === "block-audio";
    }
    isAudioBlocking() {
      return !!this.operationQueue && this.operationQueue.audioBlocking();
    }
    blockBuffers(e10) {
      let t10 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sourceBufferTypes;
      if (!t10.length)
        return this.log("Blocking operation requested, but no SourceBuffers exist"), Promise.resolve().then(e10);
      let { operationQueue: i10 } = this;
      return Promise.all(2 === t10.length && this.isAudioBlocking() ? [this.appendBlocker("video")] : t10.map((e11) => this.appendBlocker(e11))).then((t11) => {
        i10 === this.operationQueue && (e10(), this.stepOperationQueue(this.sourceBufferTypes));
      });
    }
    stepOperationQueue(e10) {
      e10.forEach((e11) => {
        var t10;
        let i10 = null == (t10 = this.tracks[e11]) ? void 0 : t10.buffer;
        !i10 || i10.updating || "audio" === e11 && this.isAudioBlocked() || this.shiftAndExecuteNext(e11);
      });
    }
    append(e10, t10, i10) {
      this.operationQueue && this.operationQueue.append(e10, t10, i10);
    }
    insertNext(e10, t10) {
      this.operationQueue && this.operationQueue.insertNext(e10, t10);
    }
    appendBlocker(e10) {
      if (this.operationQueue)
        return this.operationQueue.appendBlocker(e10);
    }
    currentOp(e10) {
      return this.operationQueue ? this.operationQueue.current(e10) : null;
    }
    executeNext(e10) {
      e10 && this.operationQueue && this.operationQueue.executeNext(e10);
    }
    shiftAndExecuteNext(e10) {
      this.operationQueue && this.operationQueue.shiftAndExecuteNext(e10);
    }
    get pendingTrackCount() {
      return Object.keys(this.tracks).reduce((e10, t10) => e10 + +!!this.isPending(this.tracks[t10]), 0);
    }
    get sourceBufferCount() {
      return this.sourceBuffers.reduce((e10, t10) => {
        let [i10] = t10;
        return e10 + +!!i10;
      }, 0);
    }
    get sourceBufferTypes() {
      return this.sourceBuffers.map((e10) => {
        let [t10] = e10;
        return t10;
      }).filter((e10) => !!e10);
    }
    addBufferListener(e10, t10, i10) {
      let r10 = this.tracks[e10];
      if (!r10)
        return;
      let s2 = r10.buffer;
      if (!s2)
        return;
      let a2 = i10.bind(this, e10);
      r10.listeners.push({ event: t10, listener: a2 }), iF(s2, t10, a2);
    }
    removeBufferListeners(e10) {
      let t10 = this.tracks[e10];
      if (!t10)
        return;
      let i10 = t10.buffer;
      i10 && (t10.listeners.forEach((e11) => {
        i$(i10, e11.event, e11.listener);
      }), t10.listeners.length = 0);
    }
  }, capLevelController: rE, errorController: class extends es {
    constructor(e10) {
      super("error-controller", e10.logger), this.hls = void 0, this.playlistError = 0, this.hls = e10, this.registerListeners();
    }
    registerListeners() {
      let e10 = this.hls;
      e10.on(c.ERROR, this.onError, this), e10.on(c.MANIFEST_LOADING, this.onManifestLoading, this), e10.on(c.LEVEL_UPDATED, this.onLevelUpdated, this);
    }
    unregisterListeners() {
      let e10 = this.hls;
      e10 && (e10.off(c.ERROR, this.onError, this), e10.off(c.ERROR, this.onErrorOut, this), e10.off(c.MANIFEST_LOADING, this.onManifestLoading, this), e10.off(c.LEVEL_UPDATED, this.onLevelUpdated, this));
    }
    destroy() {
      this.unregisterListeners(), this.hls = null;
    }
    startLoad(e10) {
    }
    stopLoad() {
      this.playlistError = 0;
    }
    getVariantLevelIndex(e10) {
      return (null == e10 ? void 0 : e10.type) === O.MAIN ? e10.level : this.getVariantIndex();
    }
    getVariantIndex() {
      var e10;
      let t10 = this.hls, i10 = t10.currentLevel;
      return null != (e10 = t10.loadLevelObj) && e10.details || -1 === i10 ? t10.loadLevel : i10;
    }
    variantHasKey(e10, t10) {
      if (e10) {
        var i10;
        if (null != (i10 = e10.details) && i10.hasKey(t10))
          return true;
        let r10 = e10.audioGroups;
        if (r10)
          return this.hls.allAudioTracks.filter((e11) => r10.indexOf(e11.groupId) >= 0).some((e11) => {
            var i11;
            return null == (i11 = e11.details) ? void 0 : i11.hasKey(t10);
          });
      }
      return false;
    }
    onManifestLoading() {
      this.playlistError = 0;
    }
    onLevelUpdated() {
      this.playlistError = 0;
    }
    onError(e10, t10) {
      var i10, r10;
      if (t10.fatal)
        return;
      let s2 = this.hls, a2 = t10.context;
      switch (t10.details) {
        case f.FRAG_LOAD_ERROR:
        case f.FRAG_LOAD_TIMEOUT:
        case f.KEY_LOAD_ERROR:
        case f.KEY_LOAD_TIMEOUT:
          t10.errorAction = this.getFragRetryOrSwitchAction(t10);
          return;
        case f.FRAG_PARSING_ERROR:
          if (null != (i10 = t10.frag) && i10.gap) {
            t10.errorAction = t1();
            return;
          }
        case f.FRAG_GAP:
        case f.FRAG_DECRYPT_ERROR:
          t10.errorAction = this.getFragRetryOrSwitchAction(t10), t10.errorAction.action = 2;
          return;
        case f.PLAYLIST_UNCHANGED_ERROR:
        case f.LEVEL_EMPTY_ERROR:
        case f.LEVEL_PARSING_ERROR:
          {
            let e11 = t10.parent === O.MAIN ? t10.level : s2.loadLevel;
            t10.details === f.LEVEL_EMPTY_ERROR && null != (r10 = t10.context) && null != (r10 = r10.levelDetails) && r10.live ? t10.errorAction = this.getPlaylistRetryOrSwitchAction(t10, e11) : (t10.levelRetry = false, t10.errorAction = this.getLevelSwitchAction(t10, e11));
          }
          return;
        case f.LEVEL_LOAD_ERROR:
        case f.LEVEL_LOAD_TIMEOUT:
          "number" == typeof (null == a2 ? void 0 : a2.level) && (t10.errorAction = this.getPlaylistRetryOrSwitchAction(t10, a2.level));
          return;
        case f.AUDIO_TRACK_LOAD_ERROR:
        case f.AUDIO_TRACK_LOAD_TIMEOUT:
        case f.SUBTITLE_LOAD_ERROR:
        case f.SUBTITLE_TRACK_LOAD_TIMEOUT:
          if (a2) {
            let e11 = s2.loadLevelObj;
            e11 && (a2.type === M.AUDIO_TRACK && e11.hasAudioGroup(a2.groupId) || a2.type === M.SUBTITLE_TRACK && e11.hasSubtitleGroup(a2.groupId)) && (t10.errorAction = this.getPlaylistRetryOrSwitchAction(t10, s2.loadLevel), t10.errorAction.action = 2, t10.errorAction.flags = 1);
          }
          return;
        case f.KEY_SYSTEM_STATUS_OUTPUT_RESTRICTED:
          t10.errorAction = { action: 2, flags: 2 };
          return;
        case f.KEY_SYSTEM_SESSION_UPDATE_FAILED:
        case f.KEY_SYSTEM_STATUS_INTERNAL_ERROR:
        case f.KEY_SYSTEM_NO_SESSION:
          t10.errorAction = { action: 2, flags: 4 };
          return;
        case f.BUFFER_ADD_CODEC_ERROR:
        case f.REMUX_ALLOC_ERROR:
        case f.BUFFER_APPEND_ERROR:
          t10.errorAction || (t10.errorAction = this.getLevelSwitchAction(t10, t10.level));
          return;
        case f.MEDIA_SOURCE_REQUIRES_RESET:
          t10.errorAction || (t10.errorAction = this.getLevelSwitchAction(t10, t10.level)), t10.errorAction.flags |= 24;
          return;
        case f.INTERNAL_EXCEPTION:
        case f.BUFFER_APPENDING_ERROR:
        case f.BUFFER_APPEND_NO_PROGRESS:
        case f.BUFFER_FULL_ERROR:
        case f.LEVEL_SWITCH_ERROR:
        case f.BUFFER_STALLED_ERROR:
        case f.BUFFER_SEEK_OVER_HOLE:
        case f.BUFFER_NUDGE_ON_STALL:
          t10.errorAction = t1();
          return;
      }
      t10.type === u.KEY_SYSTEM_ERROR && (t10.levelRetry = false, t10.errorAction = t1());
    }
    getPlaylistRetryOrSwitchAction(e10, t10) {
      let i10 = z(this.hls.config.playlistLoadPolicy, e10), r10 = this.playlistError++;
      if (J(i10, r10, Y(e10), e10.response))
        return { action: 5, flags: 0, retryConfig: i10, retryCount: r10 };
      let s2 = this.getLevelSwitchAction(e10, t10);
      return i10 && (s2.retryConfig = i10, s2.retryCount = r10), s2;
    }
    getFragRetryOrSwitchAction(e10) {
      let t10 = this.hls, i10 = this.getVariantLevelIndex(e10.frag), r10 = t10.levels[i10], { fragLoadPolicy: s2, keyLoadPolicy: a2 } = t10.config, n2 = z(q(e10) ? a2 : s2, e10), l2 = t10.levels.reduce((e11, t11) => e11 + t11.fragmentError, 0);
      if (r10 && (e10.details !== f.FRAG_GAP && r10.fragmentError++, !X(e10)) && J(n2, l2, Y(e10), e10.response))
        return { action: 5, flags: 0, retryConfig: n2, retryCount: l2 };
      let o2 = this.getLevelSwitchAction(e10, i10);
      return n2 && (o2.retryConfig = n2, o2.retryCount = l2), o2;
    }
    getLevelSwitchAction(e10, t10) {
      let i10 = this.hls;
      null == t10 && (t10 = i10.loadLevel);
      let r10 = this.hls.levels[t10];
      if (r10) {
        var s2, a2, n2, l2;
        let t11 = e10.details;
        r10.loadError++, r10.loadErrorTime = self.performance.now(), t11 === f.BUFFER_APPEND_ERROR && r10.fragmentError++;
        let o2 = -1, { levels: h2, loadLevel: d2, minAutoLevel: u2, maxAutoLevel: c2 } = i10;
        i10.autoLevelEnabled || i10.config.preserveManualLevelOnError || (i10.loadLevel = -1);
        let g2 = null == (s2 = e10.frag) ? void 0 : s2.type, m2 = (g2 === O.AUDIO && t11 === f.FRAG_PARSING_ERROR || "audio" === e10.sourceBufferName && tJ(e10)) && h2.some((e11) => {
          let { audioCodec: t12 } = e11;
          return r10.audioCodec !== t12;
        }), p2 = "video" === e10.sourceBufferName && tJ(e10) && h2.some((e11) => {
          let { codecSet: t12, audioCodec: i11 } = e11;
          return r10.codecSet !== t12 && r10.audioCodec === i11;
        }), { type: v2, groupId: E2 } = null != (a2 = e10.context) ? a2 : {};
        for (let s3 = h2.length; s3--; ) {
          let a3 = (s3 + d2) % h2.length;
          if (a3 !== d2 && a3 >= u2 && a3 <= c2 && (0 === h2[a3].loadError || et(h2[a3], i10.config.errorPenaltyExpireMs))) {
            let i11 = h2[a3];
            if (t11 === f.FRAG_GAP && g2 === O.MAIN && e10.frag) {
              let t12 = h2[a3].details;
              if (t12) {
                let i12 = tQ(e10.frag, t12.fragments, e10.frag.start);
                if (null != i12 && i12.gap)
                  continue;
              }
            } else if (v2 === M.AUDIO_TRACK && i11.hasAudioGroup(E2) || v2 === M.SUBTITLE_TRACK && i11.hasSubtitleGroup(E2))
              continue;
            else if (g2 === O.AUDIO && null != (n2 = r10.audioGroups) && n2.some((e11) => i11.hasAudioGroup(e11)) || g2 === O.SUBTITLE && null != (l2 = r10.subtitleGroups) && l2.some((e11) => i11.hasSubtitleGroup(e11)) || m2 && r10.audioCodec === i11.audioCodec || p2 && r10.codecSet === i11.codecSet || !m2 && r10.audioCodec !== i11.audioCodec)
              continue;
            o2 = a3;
            break;
          }
        }
        if (o2 > -1 && i10.loadLevel !== o2)
          return e10.levelRetry = true, this.playlistError = 0, { action: 2, flags: 0, nextAutoLevel: o2 };
      }
      return { action: 2, flags: 1 };
    }
    onErrorOut(e10, t10) {
      var i10, r10;
      switch (null == (i10 = t10.errorAction) ? void 0 : i10.action) {
        case 0:
          break;
        case 2:
          this.sendAlternateToPenaltyBox(t10), t10.errorAction.resolved || t10.details === f.FRAG_GAP || t10.details === f.PLAYLIST_UNCHANGED_ERROR || t0(t10) || (t10.fatal = true);
      }
      if (16 & ((null == (r10 = t10.errorAction) ? void 0 : r10.flags) || 0) && this.hls.recoverMediaError(), t10.fatal)
        return void this.hls.stopLoad();
    }
    sendAlternateToPenaltyBox(e10) {
      let t10 = this.hls, i10 = e10.errorAction;
      if (!i10)
        return;
      let r10 = i10.nextAutoLevel;
      if (0 === i10.flags)
        this.switchLevel(e10, r10);
      else if (8 & i10.flags) {
        let e11 = this.hls.levels, t11 = e11.length;
        for (let i11 = t11; i11--; )
          "SDR" !== e11[i11].videoRange ? (e11[i11].fragmentError++, e11[i11].loadError++) : void 0 === r10 && (r10 = i11);
      } else if (2 & i10.flags) {
        let r11 = this.getVariantLevelIndex(e10.frag), s3 = t10.levels[r11], a3 = null == s3 ? void 0 : s3.attrs["HDCP-LEVEL"];
        i10.hdcpLevel = a3;
        let n2 = "NONE" === a3;
        a3 && !n2 ? (t10.maxHdcpLevel = tU[tU.indexOf(a3) - 1], i10.resolved = true, this.warn(`Restricting playback to HDCP-LEVEL of "${t10.maxHdcpLevel}" or lower`)) : (n2 && this.warn("HDCP policy resticted output with HDCP-LEVEL=NONE"), i10.flags |= 4);
      }
      if (4 & i10.flags) {
        let t11 = e10.decryptdata;
        if (t11) {
          let r11 = this.hls.levels, n2 = r11.length;
          for (let i11 = n2; i11--; )
            if (this.variantHasKey(r11[i11], t11)) {
              var s2, a2;
              this.log(`Banned key found in level ${i11} (${r11[i11].bitrate}bps) or audio group "${null == (s2 = r11[i11].audioGroups) ? void 0 : s2.join(",")}" (${null == (a2 = e10.frag) ? void 0 : a2.type} fragment) ${eD(t11.keyId || [])}`), r11[i11].fragmentError++, r11[i11].loadError++, this.log(`Removing level ${i11} with key error (${e10.error})`), this.hls.removeLevel(i11);
            }
          let l2 = e10.frag;
          if (this.hls.levels.length < n2)
            i10.resolved = true;
          else if (l2 && l2.type !== O.MAIN) {
            let e11 = l2.decryptdata;
            e11 && !t11.matches(e11) && (i10.resolved = true);
          }
        }
      }
      i10.resolved || this.switchLevel(e10, r10);
    }
    switchLevel(e10, t10) {
      if (void 0 !== t10 && e10.errorAction && (this.warn(`switching to level ${t10} after ${e10.details}`), this.hls.nextAutoLevel = t10, e10.errorAction.resolved = true, this.hls.nextLoadLevel = this.hls.nextAutoLevel, e10.details === f.BUFFER_ADD_CODEC_ERROR && e10.mimeType && "audiovideo" !== e10.sourceBufferName)) {
        let t11 = e10.mimeType.replace(/^.+codecs=["']?([^"']+).*$/, "$1"), i10 = this.hls.levels;
        for (let r10 = i10.length; r10--; )
          i10[r10][`${e10.sourceBufferName}Codec`] === t11 && (this.log(`Removing level ${r10} for ${e10.details} ("${t11}" not supported)`), this.hls.removeLevel(r10));
      }
    }
  }, fpsController: class {
    constructor(e10) {
      this.hls = void 0, this.isVideoPlaybackQualityAvailable = false, this.timer = void 0, this.media = null, this.lastTime = void 0, this.lastDroppedFrames = 0, this.lastDecodedFrames = 0, this.streamController = void 0, this.hls = e10, this.registerListeners();
    }
    setStreamController(e10) {
      this.streamController = e10;
    }
    registerListeners() {
      this.hls.on(c.MEDIA_ATTACHING, this.onMediaAttaching, this), this.hls.on(c.MEDIA_DETACHING, this.onMediaDetaching, this);
    }
    unregisterListeners() {
      this.hls.off(c.MEDIA_ATTACHING, this.onMediaAttaching, this), this.hls.off(c.MEDIA_DETACHING, this.onMediaDetaching, this);
    }
    destroy() {
      this.timer && clearInterval(this.timer), this.unregisterListeners(), this.isVideoPlaybackQualityAvailable = false, this.media = null;
    }
    onMediaAttaching(e10, t10) {
      let i10 = this.hls.config;
      if (i10.capLevelOnFPSDrop) {
        let e11 = t10.media instanceof self.HTMLVideoElement ? t10.media : null;
        this.media = e11, e11 && "function" == typeof e11.getVideoPlaybackQuality && (this.isVideoPlaybackQualityAvailable = true), self.clearInterval(this.timer), this.timer = self.setInterval(this.checkFPSInterval.bind(this), i10.fpsDroppedMonitoringPeriod);
      }
    }
    onMediaDetaching() {
      this.media = null;
    }
    checkFPS(e10, t10, i10) {
      let r10 = performance.now();
      if (t10) {
        if (this.lastTime) {
          let e11 = r10 - this.lastTime, s2 = i10 - this.lastDroppedFrames, a2 = t10 - this.lastDecodedFrames, n2 = 1e3 * s2 / e11, l2 = this.hls;
          if (l2.trigger(c.FPS_DROP, { currentDropped: s2, currentDecoded: a2, totalDroppedFrames: i10 }), n2 > 0 && s2 > l2.config.fpsDroppedMonitoringThreshold * a2) {
            let e12 = l2.currentLevel;
            l2.logger.warn("drop FPS ratio greater than max allowed value for currentLevel: " + e12), e12 > 0 && (-1 === l2.autoLevelCapping || l2.autoLevelCapping >= e12) && (e12 -= 1, l2.trigger(c.FPS_DROP_LEVEL_CAPPING, { level: e12, droppedLevel: l2.currentLevel }), l2.autoLevelCapping = e12, this.streamController.nextLevelSwitch());
          }
        }
        this.lastTime = r10, this.lastDroppedFrames = i10, this.lastDecodedFrames = t10;
      }
    }
    checkFPSInterval() {
      let e10 = this.media;
      if (e10)
        if (this.isVideoPlaybackQualityAvailable) {
          let t10 = e10.getVideoPlaybackQuality();
          this.checkFPS(e10, t10.totalVideoFrames, t10.droppedVideoFrames);
        } else
          this.checkFPS(e10, e10.webkitDecodedFrameCount, e10.webkitDroppedFrameCount);
    }
  }, id3TrackController: class {
    constructor(e10) {
      this.hls = void 0, this.id3Track = null, this.media = null, this.dateRangeCuesAppended = {}, this.removeCues = true, this.assetCue = void 0, this.onEventCueEnter = () => {
        this.hls && this.hls.trigger(c.EVENT_CUE_ENTER, {});
      }, this.hls = e10, this._registerListeners();
    }
    destroy() {
      this._unregisterListeners(), this.id3Track = null, this.media = null, this.dateRangeCuesAppended = {}, this.hls = this.onEventCueEnter = null;
    }
    _registerListeners() {
      let { hls: e10 } = this;
      e10 && (e10.on(c.MEDIA_ATTACHING, this.onMediaAttaching, this), e10.on(c.MEDIA_ATTACHED, this.onMediaAttached, this), e10.on(c.MEDIA_DETACHING, this.onMediaDetaching, this), e10.on(c.MANIFEST_LOADING, this.onManifestLoading, this), e10.on(c.FRAG_PARSING_METADATA, this.onFragParsingMetadata, this), e10.on(c.BUFFER_FLUSHING, this.onBufferFlushing, this), e10.on(c.LEVEL_UPDATED, this.onLevelUpdated, this), e10.on(c.LEVEL_PTS_UPDATED, this.onLevelPtsUpdated, this));
    }
    _unregisterListeners() {
      let { hls: e10 } = this;
      e10 && (e10.off(c.MEDIA_ATTACHING, this.onMediaAttaching, this), e10.off(c.MEDIA_ATTACHED, this.onMediaAttached, this), e10.off(c.MEDIA_DETACHING, this.onMediaDetaching, this), e10.off(c.MANIFEST_LOADING, this.onManifestLoading, this), e10.off(c.FRAG_PARSING_METADATA, this.onFragParsingMetadata, this), e10.off(c.BUFFER_FLUSHING, this.onBufferFlushing, this), e10.off(c.LEVEL_UPDATED, this.onLevelUpdated, this), e10.off(c.LEVEL_PTS_UPDATED, this.onLevelPtsUpdated, this));
    }
    onMediaAttaching(e10, t10) {
      this.media = t10.media;
    }
    onMediaAttached() {
      var e10;
      let t10 = null == (e10 = this.hls) ? void 0 : e10.latestLevelDetails;
      t10 && this.updateDateRangeCues(t10);
    }
    onMediaDetaching(e10, t10) {
      this.media = null, t10.transferMedia || (this.id3Track && (this.id3Track.remove(), this.id3Track = null), this.dateRangeCuesAppended = {});
    }
    onManifestLoading() {
      this.dateRangeCuesAppended = {};
    }
    createTrack(e10) {
      return function(e11, t10, i10) {
        let r10 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "", s2 = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "disabled", a2 = e11.ownerDocument.createElement("track");
        return a2.kind = t10, a2.label = i10, r10 && (a2.srclang = r10), a2.src = "data:,WEBVTT", a2.track.mode = s2, e11.appendChild(a2), a2;
      }(e10, "metadata", "id3", "", "hidden");
    }
    onFragParsingMetadata(e10, t10) {
      if (!this.media || !this.hls)
        return;
      let { enableEmsgMetadataCues: i10, enableID3MetadataCues: r10 } = this.hls.config;
      if (!i10 && !r10)
        return;
      let { samples: s2 } = t10;
      this.id3Track || (this.id3Track = this.createTrack(this.media));
      let a2 = rk();
      if (a2)
        for (let e11 = 0; e11 < s2.length; e11++) {
          let t11 = s2[e11].type;
          if (t11 === r_.emsg && !i10 || !r10)
            continue;
          let n2 = eA(s2[e11].data), l2 = s2[e11].pts, o2 = l2 + s2[e11].duration;
          o2 > rx && (o2 = rx), o2 - l2 <= 0 && (o2 = l2 + 0.25);
          for (let e12 = 0; e12 < n2.length; e12++) {
            let i11 = n2[e12];
            if (!eR(i11)) {
              this.updateId3CueEnds(l2, t11);
              let e13 = rI(a2, l2, o2, i11, t11);
              e13 && this.id3Track.track.addCue(e13);
            }
          }
        }
    }
    updateId3CueEnds(e10, t10) {
      var i10;
      let r10 = null == (i10 = this.id3Track) ? void 0 : i10.track.cues;
      if (r10)
        for (let i11 = r10.length; i11--; ) {
          let s2 = r10[i11];
          s2.type === t10 && s2.startTime < e10 && s2.endTime === rx && (s2.endTime = e10);
        }
    }
    onBufferFlushing(e10, t10) {
      let { startOffset: i10, endOffset: r10, type: s2 } = t10, { id3Track: a2, hls: n2 } = this;
      if (!n2)
        return;
      let { config: { enableEmsgMetadataCues: l2, enableID3MetadataCues: o2 } } = n2;
      if (a2 && (l2 || o2)) {
        let e11;
        e11 = "audio" === s2 ? (e12) => e12.type === r_.audioId3 && o2 : "video" === s2 ? (e12) => e12.type === r_.emsg && l2 : (e12) => e12.type === r_.audioId3 && o2 || e12.type === r_.emsg && l2, function(e12, t11, i11, r11) {
          let s3 = e12.mode;
          if ("disabled" === s3 && (e12.mode = "hidden"), e12.cues && e12.cues.length > 0) {
            let s4 = function(e13, t12, i12) {
              let r12 = [], s5 = function(e14, t13) {
                let i13;
                if (t13 <= e14[0].startTime)
                  return 0;
                let r13 = e14.length - 1;
                if (t13 > e14[r13].endTime)
                  return -1;
                let s6 = 0, a3 = r13;
                for (; s6 <= a3; )
                  if (t13 < e14[i13 = Math.floor((a3 + s6) / 2)].startTime)
                    a3 = i13 - 1;
                  else {
                    if (!(t13 > e14[i13].startTime) || !(s6 < r13))
                      return i13;
                    s6 = i13 + 1;
                  }
                return e14[s6].startTime - t13 < t13 - e14[a3].startTime ? s6 : a3;
              }(e13, t12);
              if (s5 > -1)
                for (let a3 = s5, n3 = e13.length; a3 < n3; a3++) {
                  let s6 = e13[a3];
                  if (s6.startTime >= t12 && s6.endTime <= i12)
                    r12.push(s6);
                  else if (s6.startTime > i12)
                    break;
                }
              return r12;
            }(e12.cues, t11, i11);
            for (let t12 = 0; t12 < s4.length; t12++)
              (!r11 || r11(s4[t12])) && e12.removeCue(s4[t12]);
          }
          "disabled" === s3 && (e12.mode = s3);
        }(a2.track, i10, r10, e11);
      }
    }
    onLevelUpdated(e10, t10) {
      let { details: i10 } = t10;
      this.updateDateRangeCues(i10, true);
    }
    onLevelPtsUpdated(e10, t10) {
      Math.abs(t10.drift) > 0.01 && this.updateDateRangeCues(t10.details);
    }
    updateDateRangeCues(e10, t10) {
      var i10, r10;
      if (!this.hls || !this.media)
        return;
      let { assetPlayerId: s2, timelineOffset: a2, enableDateRangeMetadataCues: n2, interstitialsController: l2 } = this.hls.config;
      if (!n2)
        return;
      let h2 = rk();
      if (!e10.hasProgramDateTime)
        return;
      let { id3Track: d2 } = this, { dateRanges: u2 } = e10, f2 = Object.keys(u2), c2 = this.dateRangeCuesAppended;
      if (d2 && t10)
        if (null != (i10 = d2.track.cues) && i10.length) {
          let e11 = Object.keys(c2).filter((e12) => -1 === f2.indexOf(e12));
          for (let t11 = e11.length; t11--; ) {
            let i11 = e11[t11], s3 = null == (r10 = c2[i11]) ? void 0 : r10.cues;
            delete c2[i11], s3 && Object.keys(s3).forEach((e12) => {
              let t12 = s3[e12];
              if (t12) {
                t12.removeEventListener("enter", this.onEventCueEnter);
                try {
                  d2.track.removeCue(t12);
                } catch (e13) {
                }
              }
            });
          }
        } else
          c2 = this.dateRangeCuesAppended = {};
      let g2 = e10.fragments[e10.fragments.length - 1];
      if (0 !== f2.length && o(null == g2 ? void 0 : g2.programDateTime)) {
        this.id3Track || (this.id3Track = this.createTrack(this.media));
        for (let e11 = 0; e11 < f2.length; e11++) {
          let t11 = f2[e11], i11 = u2[t11], r11 = i11.startTime, s3 = c2[t11], a3 = (null == s3 ? void 0 : s3.cues) || {}, n3 = (null == s3 ? void 0 : s3.durationKnown) || false, l3 = rx, { duration: o2, endDate: d3 } = i11;
          if (d3 && null !== o2)
            l3 = r11 + o2, n3 = true;
          else if (i11.endOnNext && !n3) {
            let e12 = f2.reduce((e13, t12) => {
              if (t12 !== i11.id) {
                let r12 = u2[t12];
                if (r12.class === i11.class && r12.startDate > i11.startDate && (!e13 || i11.startDate < e13.startDate))
                  return r12;
              }
              return e13;
            }, null);
            e12 && (l3 = e12.startTime, n3 = true);
          }
          let g3 = Object.keys(i11.attr);
          for (let e12 = 0; e12 < g3.length; e12++) {
            let o3 = g3[e12];
            if ("ID" === o3 || "CLASS" === o3 || "CUE" === o3 || "START-DATE" === o3 || "DURATION" === o3 || "END-DATE" === o3 || "END-ON-NEXT" === o3)
              continue;
            let d4 = a3[o3];
            if (d4)
              n3 && !(null != s3 && s3.durationKnown) ? d4.endTime = l3 : Math.abs(d4.startTime - r11) > 0.01 && (d4.startTime = r11, d4.endTime = l3);
            else if (h2) {
              let e13 = i11.attr[o3];
              ("SCTE35-OUT" === o3 || "SCTE35-IN" === o3 || "SCTE35-CMD" === o3) && (e13 = e_(e13));
              let s4 = rI(h2, r11, l3, { key: o3, data: e13 }, r_.dateRange);
              s4 && (s4.id = t11, this.id3Track.track.addCue(s4), a3[o3] = s4);
            }
          }
          c2[t11] = { cues: a3, dateRange: i11, durationKnown: n3 };
        }
      }
    }
  }, gapController: class extends rt {
    constructor(e10, t10) {
      super("gap-controller", e10.logger), this.hls = void 0, this.fragmentTracker = void 0, this.media = null, this.mediaSource = void 0, this.nudgeRetry = 0, this.skipRetry = 0, this.stallReported = false, this.stalled = null, this.moved = false, this.seeking = false, this.buffered = {}, this.lastCurrentTime = void 0, this.ended = 0, this.waiting = 0, this.onMediaPlaying = () => {
        this.ended = 0, this.waiting = 0;
      }, this.onMediaWaiting = () => {
        var e11;
        null != (e11 = this.media) && e11.seeking || (this.waiting = self.performance.now(), this.tick());
      }, this.onMediaEnded = () => {
        if (this.hls) {
          var e11;
          this.ended = (null == (e11 = this.media) ? void 0 : e11.currentTime) || 1, this.hls.trigger(c.MEDIA_ENDED, { stalled: false });
        }
      }, this.hls = e10, this.fragmentTracker = t10, this.lastCurrentTime = this.getCurrentTime(), this.registerListeners();
    }
    registerListeners() {
      let { hls: e10 } = this;
      e10 && (e10.on(c.MEDIA_ATTACHED, this.onMediaAttached, this), e10.on(c.MEDIA_DETACHING, this.onMediaDetaching, this), e10.on(c.BUFFER_APPENDED, this.onBufferAppended, this));
    }
    unregisterListeners() {
      let { hls: e10 } = this;
      e10 && (e10.off(c.MEDIA_ATTACHED, this.onMediaAttached, this), e10.off(c.MEDIA_DETACHING, this.onMediaDetaching, this), e10.off(c.BUFFER_APPENDED, this.onBufferAppended, this));
    }
    destroy() {
      super.destroy(), this.unregisterListeners(), this.media = this.hls = this.fragmentTracker = null, this.mediaSource = void 0;
    }
    onMediaAttached(e10, t10) {
      this.setInterval(100), this.mediaSource = t10.mediaSource;
      let i10 = this.media = t10.media;
      iF(i10, "playing", this.onMediaPlaying), iF(i10, "waiting", this.onMediaWaiting), iF(i10, "ended", this.onMediaEnded);
    }
    onMediaDetaching(e10, t10) {
      this.clearInterval();
      let { media: i10 } = this;
      i10 && (i$(i10, "playing", this.onMediaPlaying), i$(i10, "waiting", this.onMediaWaiting), i$(i10, "ended", this.onMediaEnded), this.media = null), this.mediaSource = void 0;
    }
    onBufferAppended(e10, t10) {
      this.buffered = t10.timeRanges;
    }
    get hasBuffered() {
      return Object.keys(this.buffered).length > 0;
    }
    getCurrentTime() {
      var e10;
      let t10 = (null == (e10 = this.hls) ? void 0 : e10.config.timelineOffset) || 0;
      return this.media ? Math.max(this.media.currentTime, t10) : t10;
    }
    tick() {
      var e10;
      if (!(null != (e10 = this.media) && e10.readyState) || !this.hasBuffered)
        return;
      let t10 = this.getCurrentTime();
      this.media.currentTime < t10 || (this.poll(t10, this.lastCurrentTime), this.lastCurrentTime = t10);
    }
    poll(e10, t10) {
      var i10, r10, s2;
      let a2 = null == (i10 = this.hls) ? void 0 : i10.config;
      if (!a2)
        return;
      let n2 = this.media;
      if (!n2)
        return;
      let { seeking: l2 } = n2, o2 = this.seeking && !l2, h2 = !this.seeking && l2, d2 = n2.paused && !l2 || n2.ended || 0 === n2.playbackRate;
      if (this.seeking = l2, e10 !== t10) {
        t10 && (this.ended = 0), this.moved = true, !l2 && (this.skipRetry = this.nudgeRetry = 0, a2.nudgeOnVideoHole && !d2 && e10 > t10 && this.nudgeOnVideoHole(e10, t10)), 0 === this.waiting && this.stallResolved(e10);
        return;
      }
      if (h2 || o2) {
        o2 && this.stallResolved(e10);
        return;
      }
      if (d2) {
        this.skipRetry = this.nudgeRetry = 0, this.stallResolved(e10), !this.ended && n2.ended && this.hls && (this.ended = e10 || 1, this.hls.trigger(c.MEDIA_ENDED, { stalled: false }));
        return;
      }
      if (!iw.getBuffered(n2).length) {
        this.skipRetry = this.nudgeRetry = 0;
        return;
      }
      let u2 = iw.bufferInfo(n2, e10, 0), f2 = this.fragmentTracker;
      f2 && this.hls && rD(u2, e10, f2, this.hls);
      let g2 = u2.nextStart || 0;
      if (l2 && f2 && this.hls) {
        let t11 = rA(this.hls.inFlightFragments, e10), i11 = u2.len > 2, r11 = !g2 || t11 || g2 - e10 > 2 && !f2.getPartialFragment(e10);
        if (i11 || r11)
          return;
        this.moved = false;
      }
      let m2 = null == (r10 = this.hls) ? void 0 : r10.latestLevelDetails;
      if (!this.moved && null !== this.stalled && f2) {
        if (!(u2.len > 0) && !g2)
          return;
        let t11 = Math.max(g2, u2.start || 0) - e10, i11 = null != m2 && m2.live ? 2 * m2.targetduration : 2, r11 = rb(e10, f2);
        if (t11 > 0 && (t11 <= i11 || r11)) {
          n2.paused || this._trySkipBufferHole(r11);
          return;
        }
      }
      let p2 = a2.detectStallWithCurrentTimeMs, v2 = self.performance.now(), E2 = this.waiting, y2 = this.stalled;
      if (null === y2)
        if (E2 > 0 && v2 - E2 < p2)
          y2 = this.stalled = E2;
        else {
          this.stalled = v2;
          return;
        }
      let T2 = v2 - y2;
      if (!l2 && (T2 >= p2 || E2 && this.moved) && this.hls) {
        if ((null == (s2 = this.mediaSource) ? void 0 : s2.readyState) === "ended" && !(null != m2 && m2.live) && 1 > Math.abs(e10 - ((null == m2 ? void 0 : m2.edge) || 0))) {
          if (this.ended)
            return;
          this.ended = e10 || 1, this.hls.trigger(c.MEDIA_ENDED, { stalled: true });
          return;
        }
        if (this._reportStall(u2), !this.media || !this.hls)
          return;
        if (n2.currentTime !== e10) {
          let t11 = e10;
          e10 = n2.currentTime, this.moved = true, this.log(`currentTime changed ${t11} > ${e10}`);
          return;
        }
      }
      let S2 = iw.bufferInfo(n2, e10, a2.maxBufferHole);
      this._tryFixBufferStall(S2, T2, e10);
    }
    stallResolved(e10) {
      let t10 = this.stalled;
      if (t10 && this.hls && (this.stalled = null, this.stallReported)) {
        let i10 = self.performance.now() - t10;
        this.log(`playback not stuck anymore @${e10}, after ${Math.round(i10)}ms`), this.stallReported = false, this.waiting = 0, this.hls.trigger(c.STALL_RESOLVED, {});
      }
    }
    nudgeOnVideoHole(e10, t10) {
      var i10;
      let r10 = this.buffered.video;
      if (this.hls && this.media && this.fragmentTracker && null != (i10 = this.buffered.audio) && i10.length && r10 && r10.length > 1 && e10 > r10.end(0)) {
        let i11 = iw.bufferedInfo(iw.timeRangesToArray(this.buffered.audio), e10, 0);
        if (i11.len > 1 && t10 >= i11.start) {
          let i12 = iw.timeRangesToArray(r10), s2 = iw.bufferedInfo(i12, t10, 0).bufferedIndex;
          if (s2 > -1 && s2 < i12.length - 1) {
            let t11 = iw.bufferedInfo(i12, e10, 0).bufferedIndex, r11 = i12[s2].end, a2 = i12[s2 + 1].start;
            if ((-1 === t11 || t11 > s2) && a2 - r11 < 1 && e10 - r11 < 2) {
              let i13 = Error(`nudging playhead to flush pipeline after video hole. currentTime: ${e10} hole: ${r11} -> ${a2} buffered index: ${t11}`);
              this.warn(i13.message), this.media.currentTime += 1e-6;
              let s3 = rb(e10, this.fragmentTracker);
              s3 && "fragment" in s3 ? s3 = s3.fragment : s3 || (s3 = void 0);
              let n2 = iw.bufferInfo(this.media, e10, 0);
              this.hls.trigger(c.ERROR, { type: u.MEDIA_ERROR, details: f.BUFFER_SEEK_OVER_HOLE, fatal: false, error: i13, reason: i13.message, frag: s3, buffer: n2.len, bufferInfo: n2 });
            }
          }
        }
      }
    }
    _tryFixBufferStall(e10, t10, i10) {
      var r10, s2;
      let { fragmentTracker: a2, media: n2 } = this, l2 = null == (r10 = this.hls) ? void 0 : r10.config;
      if (!n2 || !a2 || !l2)
        return;
      let o2 = null == (s2 = this.hls) ? void 0 : s2.latestLevelDetails, h2 = rb(i10, a2);
      if ((h2 || null != o2 && o2.live && i10 < o2.fragmentStart) && (this._trySkipBufferHole(h2) || !this.media))
        return;
      let d2 = e10.buffered, u2 = this.adjacentTraversal(e10, i10);
      (d2 && d2.length > 1 && e10.len > l2.maxBufferHole || e10.nextStart && (e10.nextStart - i10 < l2.maxBufferHole || u2)) && (t10 > 1e3 * l2.highBufferWatchdogPeriod || this.waiting) && (this.warn("Trying to nudge playhead over buffer-hole"), this._tryNudgeBuffer(e10));
    }
    adjacentTraversal(e10, t10) {
      let i10 = this.fragmentTracker, r10 = e10.nextStart;
      if (i10 && r10) {
        let e11 = i10.getFragAtPos(t10, O.MAIN), s2 = i10.getFragAtPos(r10, O.MAIN);
        if (e11 && s2)
          return s2.sn - e11.sn < 2;
      }
      return false;
    }
    _reportStall(e10) {
      let { hls: t10, media: i10, stallReported: r10, stalled: s2 } = this;
      if (!r10 && null !== s2 && i10 && t10) {
        this.stallReported = true;
        let r11 = Error(`Playback stalling at @${i10.currentTime} due to low buffer (${tj(e10)})`);
        this.warn(r11.message), t10.trigger(c.ERROR, { type: u.MEDIA_ERROR, details: f.BUFFER_STALLED_ERROR, fatal: false, error: r11, buffer: e10.len, bufferInfo: e10, stalled: { start: s2 } });
      }
    }
    _trySkipBufferHole(e10) {
      let { fragmentTracker: t10, media: i10, hls: r10 } = this, s2 = null == r10 ? void 0 : r10.config;
      if (!i10 || !t10 || !s2)
        return 0;
      let a2 = i10.currentTime, n2 = iw.bufferInfo(i10, a2, 0);
      rD(n2, a2, t10, r10);
      let l2 = a2 < n2.start ? n2.start : n2.nextStart;
      if (l2) {
        let h2 = n2.len <= s2.maxBufferHole, d2 = n2.len > 0 && n2.len < 1 && i10.readyState < 3, g2 = l2 - a2;
        if (g2 > 0 && (h2 || d2)) {
          if (g2 > s2.maxBufferHole) {
            let i11 = false;
            if (0 === a2) {
              let e11 = t10.getAppendedFrag(0, O.MAIN);
              e11 && l2 < e11.end && (i11 = true);
            }
            if (!i11 && e10) {
              var o2;
              if (!(null != (o2 = r10.loadLevelObj) && o2.details) || rA(r10.inFlightFragments, l2))
                return 0;
              let i12 = false, s3 = e10.end;
              for (; s3 < l2; ) {
                let e11 = rb(s3, t10), r11 = e11 ? e11.duration : 0;
                if (r11 > 0)
                  s3 += r11;
                else {
                  i12 = true;
                  break;
                }
              }
              if (i12)
                return 0;
            }
          }
          let { nudgeMaxRetry: h3, skipBufferHolePadding: d3 } = s2, m2 = ++this.skipRetry > h3, p2 = Math.max(l2, a2) + d3;
          if (m2 || (this.warn(`skipping hole, adjusting currentTime from ${a2} to ${p2}`), this.moved = true, i10.currentTime = p2), !(null != e10 && e10.gap) || m2) {
            let t11 = Error(m2 ? `Playhead still not moving after seeking over buffer hole from ${a2} to ${p2} after ${s2.nudgeMaxRetry} attempts.` : `fragment loaded with buffer holes, seeking from ${a2} to ${p2}`), i11 = { type: u.MEDIA_ERROR, details: f.BUFFER_SEEK_OVER_HOLE, fatal: m2, error: t11, reason: t11.message, buffer: n2.len, bufferInfo: n2 };
            e10 && ("fragment" in e10 ? i11.part = e10 : i11.frag = e10), r10.trigger(c.ERROR, i11);
          }
          return p2;
        }
      }
      return 0;
    }
    _tryNudgeBuffer(e10) {
      let { hls: t10, media: i10, nudgeRetry: r10 } = this, s2 = null == t10 ? void 0 : t10.config;
      if (!i10 || !s2)
        return 0;
      let a2 = i10.currentTime;
      if (this.nudgeRetry++, r10 < s2.nudgeMaxRetry) {
        let n2 = a2 + (r10 + 1) * s2.nudgeOffset, l2 = Error(`Nudging 'currentTime' from ${a2} to ${n2}`);
        this.warn(l2.message), i10.currentTime = n2, t10.trigger(c.ERROR, { type: u.MEDIA_ERROR, details: f.BUFFER_NUDGE_ON_STALL, error: l2, fatal: false, buffer: e10.len, bufferInfo: e10 });
      } else {
        let i11 = Error(`Playhead still not moving while enough data buffered @${a2} after ${s2.nudgeMaxRetry} nudges`);
        this.error(i11.message), t10.trigger(c.ERROR, { type: u.MEDIA_ERROR, details: f.BUFFER_STALLED_ERROR, error: i11, fatal: true, buffer: e10.len, bufferInfo: e10 });
      }
    }
  }, latencyController: class {
    constructor(e10) {
      this.hls = void 0, this.media = null, this.currentTime = 0, this.stallCount = 0, this._latency = null, this._targetLatencyUpdated = false, this.onTimeupdate = () => {
        let { media: e11 } = this, t10 = this.levelDetails;
        if (!e11 || !t10 || !this.hls)
          return;
        this.currentTime = e11.currentTime;
        let i10 = this.hls.config, r10 = this.computeLatency();
        if (null === r10)
          return;
        this._latency = r10;
        let { lowLatencyMode: s2, maxLiveSyncPlaybackRate: a2 } = i10;
        if (!s2 || 1 === a2 || !t10.live)
          return;
        let n2 = this.targetLatency;
        if (null === n2)
          return;
        let l2 = r10 - n2;
        if (l2 < Math.min(this.maxLatency, n2 + t10.targetduration) && l2 > 0.05 && this.forwardBufferLength > 1) {
          let t11 = Math.min(Math.min(2, Math.max(1, a2)), Math.max(1, Math.round(2 / (1 + Math.exp(-0.75 * l2 - this.edgeStalled)) * 20) / 20));
          this.changeMediaPlaybackRate(e11, t11);
        } else
          1 !== e11.playbackRate && 0 !== e11.playbackRate && this.changeMediaPlaybackRate(e11, 1);
      }, this.hls = e10, this.registerListeners();
    }
    get levelDetails() {
      var e10;
      return (null == (e10 = this.hls) ? void 0 : e10.latestLevelDetails) || null;
    }
    get latency() {
      return this._latency || 0;
    }
    get maxLatency() {
      var e10;
      let t10 = null == (e10 = this.hls) ? void 0 : e10.config;
      if (!t10)
        return 0;
      if (void 0 !== t10.liveMaxLatencyDuration)
        return t10.liveMaxLatencyDuration;
      let i10 = this.levelDetails;
      return i10 ? t10.liveMaxLatencyDurationCount * i10.targetduration : 0;
    }
    get targetLatency() {
      let e10 = this.levelDetails;
      if (null === e10 || !this.hls)
        return null;
      let t10 = this.hls.config, { holdBack: i10, partHoldBack: r10, targetduration: s2 } = e10, { liveSyncDuration: a2, liveSyncDurationCount: n2, lowLatencyMode: l2 } = t10, o2 = this.hls.userConfig, h2 = l2 && r10 || i10;
      return (this._targetLatencyUpdated || o2.liveSyncDuration || o2.liveSyncDurationCount || 0 === h2) && (h2 = void 0 !== a2 ? a2 : n2 * s2), h2 + Math.min(this.stallCount * t10.liveSyncOnStallIncrease, s2);
    }
    set targetLatency(e10) {
      this.hls && (this.stallCount = 0, this.hls.config.liveSyncDuration = e10, this._targetLatencyUpdated = true);
    }
    get liveSyncPosition() {
      let e10 = this.estimateLiveEdge(), t10 = this.targetLatency;
      if (null === e10 || null === t10 || !this.hls)
        return null;
      let i10 = this.levelDetails;
      if (null === i10)
        return null;
      let r10 = i10.edge, s2 = e10 - t10 - this.edgeStalled;
      return Math.min(Math.max(r10 - i10.totalduration, s2), r10 - (this.hls.config.lowLatencyMode && i10.partTarget || i10.targetduration));
    }
    get drift() {
      let e10 = this.levelDetails;
      return null === e10 ? 1 : e10.drift;
    }
    get edgeStalled() {
      let e10 = this.levelDetails;
      if (null === e10 || !this.hls)
        return 0;
      let t10 = 3 * (this.hls.config.lowLatencyMode && e10.partTarget || e10.targetduration);
      return Math.max(e10.age - t10, 0);
    }
    get forwardBufferLength() {
      let { media: e10 } = this, t10 = this.levelDetails;
      if (!e10 || !t10)
        return 0;
      let i10 = e10.buffered.length;
      return (i10 ? e10.buffered.end(i10 - 1) : t10.edge) - this.currentTime;
    }
    destroy() {
      this.unregisterListeners(), this.onMediaDetaching(), this.hls = null;
    }
    registerListeners() {
      let { hls: e10 } = this;
      e10 && (e10.on(c.MEDIA_ATTACHED, this.onMediaAttached, this), e10.on(c.MEDIA_DETACHING, this.onMediaDetaching, this), e10.on(c.MANIFEST_LOADING, this.onManifestLoading, this), e10.on(c.LEVEL_UPDATED, this.onLevelUpdated, this), e10.on(c.ERROR, this.onError, this), e10.on(c.INTERSTITIAL_ASSET_STARTED, this.onAssetStarted, this));
    }
    unregisterListeners() {
      let { hls: e10 } = this;
      e10 && (e10.off(c.MEDIA_ATTACHED, this.onMediaAttached, this), e10.off(c.MEDIA_DETACHING, this.onMediaDetaching, this), e10.off(c.MANIFEST_LOADING, this.onManifestLoading, this), e10.off(c.LEVEL_UPDATED, this.onLevelUpdated, this), e10.off(c.ERROR, this.onError, this), e10.off(c.INTERSTITIAL_ASSET_STARTED, this.onAssetStarted, this));
    }
    onMediaAttached(e10, t10) {
      this.media = t10.media, this.media.addEventListener("timeupdate", this.onTimeupdate);
    }
    onMediaDetaching() {
      this.media && (this.media.removeEventListener("timeupdate", this.onTimeupdate), this.media = null);
    }
    onManifestLoading() {
      this._latency = null, this.stallCount = 0;
    }
    onLevelUpdated(e10, t10) {
      let { details: i10 } = t10;
      i10.advanced && this.onTimeupdate(), !i10.live && this.media && this.media.removeEventListener("timeupdate", this.onTimeupdate);
    }
    onAssetStarted(e10, t10) {
      var i10;
      let r10 = this.hls, s2 = this.media || t10.event.appendInPlace && (null == r10 || null == (i10 = r10.interstitialsManager) ? void 0 : i10.playerQueue.reduce((e11, t11) => e11 || t11.media, null));
      r10 && s2 && s2.playbackRate > 1 && s2.playbackRate <= r10.config.maxLiveSyncPlaybackRate && this.changeMediaPlaybackRate(s2, 1);
    }
    onError(e10, t10) {
      var i10;
      t10.details === f.BUFFER_STALLED_ERROR && (this.stallCount++, this.hls && null != (i10 = this.levelDetails) && i10.live && this.hls.logger.warn("[latency-controller]: Stall detected, adjusting target latency"));
    }
    changeMediaPlaybackRate(e10, t10) {
      var i10, r10;
      e10.playbackRate !== t10 && (null == (i10 = this.hls) || i10.logger.debug(`[latency-controller]: latency=${this.latency.toFixed(3)}, targetLatency=${null == (r10 = this.targetLatency) ? void 0 : r10.toFixed(3)}, forwardBufferLength=${this.forwardBufferLength.toFixed(3)}: adjusting playback rate from ${e10.playbackRate} to ${t10}`), e10.playbackRate = t10);
    }
    estimateLiveEdge() {
      let e10 = this.levelDetails;
      return null === e10 ? null : e10.edge + e10.age;
    }
    computeLatency() {
      let e10 = this.estimateLiveEdge();
      return null === e10 ? null : e10 - this.currentTime;
    }
  } }, { cueHandler: eu, enableWebVTT: false, enableIMSC1: false, enableCEA708Captions: false, captionsTextTrack1Label: "English", captionsTextTrack1LanguageCode: "en", captionsTextTrack2Label: "Spanish", captionsTextTrack2LanguageCode: "es", captionsTextTrack3Label: "Unknown CC", captionsTextTrack3LanguageCode: "", captionsTextTrack4Label: "Unknown CC", captionsTextTrack4LanguageCode: "", renderTextTracksNatively: true }), {}, { subtitleStreamController: void 0, subtitleTrackController: void 0, timelineController: void 0, audioStreamController: void 0, audioTrackController: void 0, emeController: void 0, cmcdController: void 0, contentSteeringController: class extends es {
    constructor(e10) {
      super("content-steering", e10.logger), this.hls = void 0, this.loader = null, this.uri = null, this.pathwayId = ".", this._pathwayPriority = null, this.timeToLoad = 300, this.reloadTimer = -1, this.updated = 0, this.started = false, this.enabled = true, this.levels = null, this.audioTracks = null, this.subtitleTracks = null, this.penalizedPathways = {}, this.hls = e10, this.registerListeners();
    }
    registerListeners() {
      let e10 = this.hls;
      e10.on(c.MANIFEST_LOADING, this.onManifestLoading, this), e10.on(c.MANIFEST_LOADED, this.onManifestLoaded, this), e10.on(c.MANIFEST_PARSED, this.onManifestParsed, this), e10.on(c.ERROR, this.onError, this);
    }
    unregisterListeners() {
      let e10 = this.hls;
      e10 && (e10.off(c.MANIFEST_LOADING, this.onManifestLoading, this), e10.off(c.MANIFEST_LOADED, this.onManifestLoaded, this), e10.off(c.MANIFEST_PARSED, this.onManifestParsed, this), e10.off(c.ERROR, this.onError, this));
    }
    pathways() {
      return (this.levels || []).reduce((e10, t10) => (-1 === e10.indexOf(t10.pathwayId) && e10.push(t10.pathwayId), e10), []);
    }
    get pathwayPriority() {
      return this._pathwayPriority;
    }
    set pathwayPriority(e10) {
      this.updatePathwayPriority(e10);
    }
    startLoad() {
      if (this.started = true, this.clearTimeout(), this.enabled && this.uri) {
        if (this.updated) {
          let e10 = 1e3 * this.timeToLoad - (performance.now() - this.updated);
          if (e10 > 0)
            return void this.scheduleRefresh(this.uri, e10);
        }
        this.loadSteeringManifest(this.uri);
      }
    }
    stopLoad() {
      this.started = false, this.loader && (this.loader.destroy(), this.loader = null), this.clearTimeout();
    }
    clearTimeout() {
      -1 !== this.reloadTimer && (self.clearTimeout(this.reloadTimer), this.reloadTimer = -1);
    }
    destroy() {
      this.unregisterListeners(), this.stopLoad(), this.hls = null, this.levels = this.audioTracks = this.subtitleTracks = null;
    }
    removeLevel(e10) {
      let t10 = this.levels;
      t10 && (this.levels = t10.filter((t11) => t11 !== e10));
    }
    onManifestLoading() {
      this.stopLoad(), this.enabled = true, this.timeToLoad = 300, this.updated = 0, this.uri = null, this.pathwayId = ".", this.levels = this.audioTracks = this.subtitleTracks = null;
    }
    onManifestLoaded(e10, t10) {
      let { contentSteering: i10 } = t10;
      null !== i10 && (this.pathwayId = i10.pathwayId, this.uri = i10.uri, this.started && this.startLoad());
    }
    onManifestParsed(e10, t10) {
      this.audioTracks = t10.audioTracks, this.subtitleTracks = t10.subtitleTracks;
    }
    onError(e10, t10) {
      let { errorAction: i10 } = t10;
      if ((null == i10 ? void 0 : i10.action) === 2 && 1 & i10.flags) {
        let e11 = this.levels, r10 = this._pathwayPriority, s2 = this.pathwayId;
        if (t10.context) {
          let { groupId: i11, pathwayId: r11, type: a2 } = t10.context;
          i11 && e11 ? s2 = this.getPathwayForGroupId(i11, a2, s2) : r11 && (s2 = r11);
        }
        s2 in this.penalizedPathways || (this.penalizedPathways[s2] = performance.now()), !r10 && e11 && (r10 = this.pathways()), r10 && r10.length > 1 && (this.updatePathwayPriority(r10), i10.resolved = this.pathwayId !== s2, !i10.resolved && (t10.details !== f.BUFFER_APPEND_ERROR || t10.fatal) && this.warn(`Could not resolve ${t10.details} ("${t10.error.message}") with content-steering for Pathway: ${s2} levels: ${e11 ? e11.length : e11} priorities: ${tj(r10)} penalized: ${tj(this.penalizedPathways)}`));
      }
    }
    filterParsedLevels(e10) {
      this.levels = e10;
      let t10 = this.getLevelsForPathway(this.pathwayId);
      if (0 === t10.length) {
        let i10 = e10[0].pathwayId;
        this.log(`No levels found in Pathway ${this.pathwayId}. Setting initial Pathway to "${i10}"`), t10 = this.getLevelsForPathway(i10), this.pathwayId = i10;
      }
      return t10.length !== e10.length && this.log(`Found ${t10.length}/${e10.length} levels in Pathway "${this.pathwayId}"`), t10;
    }
    getLevelsForPathway(e10) {
      return null === this.levels ? [] : this.levels.filter((t10) => e10 === t10.pathwayId);
    }
    updatePathwayPriority(e10) {
      let t10;
      this._pathwayPriority = e10;
      let i10 = this.penalizedPathways, r10 = performance.now();
      Object.keys(i10).forEach((e11) => {
        r10 - i10[e11] > 3e5 && delete i10[e11];
      });
      for (let r11 = 0; r11 < e10.length; r11++) {
        let s2 = e10[r11];
        if (s2 in i10)
          continue;
        if (s2 === this.pathwayId)
          return;
        let a2 = this.hls.nextLoadLevel, n2 = this.hls.levels[a2];
        if ((t10 = this.getLevelsForPathway(s2)).length > 0) {
          this.log(`Setting Pathway to "${s2}"`), this.pathwayId = s2, ix(t10), this.hls.trigger(c.LEVELS_UPDATED, { levels: t10 });
          let e11 = this.hls.levels[a2];
          n2 && e11 && this.levels && (e11.attrs["STABLE-VARIANT-ID"] !== n2.attrs["STABLE-VARIANT-ID"] && e11.bitrate !== n2.bitrate && this.log(`Unstable Pathways change from bitrate ${n2.bitrate} to ${e11.bitrate}`), this.hls.nextLoadLevel = a2);
          break;
        }
      }
    }
    getPathwayForGroupId(e10, t10, i10) {
      let r10 = this.getLevelsForPathway(i10).concat(this.levels || []);
      for (let i11 = 0; i11 < r10.length; i11++)
        if (t10 === M.AUDIO_TRACK && r10[i11].hasAudioGroup(e10) || t10 === M.SUBTITLE_TRACK && r10[i11].hasSubtitleGroup(e10))
          return r10[i11].pathwayId;
      return i10;
    }
    clonePathways(e10) {
      let t10 = this.levels;
      if (!t10)
        return;
      let i10 = {}, r10 = {};
      e10.forEach((e11) => {
        let { ID: s2, "BASE-ID": a2, "URI-REPLACEMENT": n2 } = e11;
        if (t10.some((e12) => e12.pathwayId === s2))
          return;
        let l2 = this.getLevelsForPathway(a2).map((e12) => {
          let t11 = new t4(e12.attrs);
          t11["PATHWAY-ID"] = s2;
          let a3 = t11.AUDIO && `${t11.AUDIO}_clone_${s2}`, l3 = t11.SUBTITLES && `${t11.SUBTITLES}_clone_${s2}`;
          a3 && (i10[t11.AUDIO] = a3, t11.AUDIO = a3), l3 && (r10[t11.SUBTITLES] = l3, t11.SUBTITLES = l3);
          let o2 = rT(e12.uri, t11["STABLE-VARIANT-ID"], "PER-VARIANT-URIS", n2), h2 = new tK({ attrs: t11, audioCodec: e12.audioCodec, bitrate: e12.bitrate, height: e12.height, name: e12.name, url: o2, videoCodec: e12.videoCodec, width: e12.width });
          if (e12.audioGroups)
            for (let t12 = 1; t12 < e12.audioGroups.length; t12++)
              h2.addGroupId("audio", `${e12.audioGroups[t12]}_clone_${s2}`);
          if (e12.subtitleGroups)
            for (let t12 = 1; t12 < e12.subtitleGroups.length; t12++)
              h2.addGroupId("text", `${e12.subtitleGroups[t12]}_clone_${s2}`);
          return h2;
        });
        t10.push(...l2), ry(this.audioTracks, i10, n2, s2), ry(this.subtitleTracks, r10, n2, s2);
      });
    }
    loadSteeringManifest(e10) {
      let t10, i10 = this.hls.config, r10 = i10.loader;
      this.loader && this.loader.destroy(), this.loader = new r10(i10);
      try {
        t10 = new self.URL(e10);
      } catch (t11) {
        this.enabled = false, this.log(`Failed to parse Steering Manifest URI: ${e10}`);
        return;
      }
      if ("data:" !== t10.protocol) {
        let e11 = 0 | (this.hls.bandwidthEstimate || i10.abrEwmaDefaultEstimate);
        tB(t10, "_HLS_pathway", this.pathwayId), tB(t10, "_HLS_throughput", "" + e11);
      }
      let s2 = { type: M.STEERING_MANIFEST, responseType: "json", url: t10.href }, a2 = i10.steeringManifestLoadPolicy.default, n2 = a2.errorRetry || a2.timeoutRetry || {}, l2 = { loadPolicy: a2, timeout: a2.maxLoadTimeMs, maxRetry: n2.maxNumRetry || 0, retryDelay: n2.retryDelayMs || 0, maxRetryDelay: n2.maxRetryDelayMs || 0 };
      this.log(`Requesting steering manifest: ${t10}`), this.loader.load(s2, l2, { onSuccess: (e11, i11, r11, s3) => {
        this.log(`Loaded steering manifest: "${t10}"`);
        let a3 = e11.data;
        if ((null == a3 ? void 0 : a3.VERSION) !== 1)
          return void this.log(`Steering VERSION ${a3.VERSION} not supported!`);
        this.updated = performance.now(), this.timeToLoad = a3.TTL;
        let { "RELOAD-URI": n3, "PATHWAY-CLONES": l3, "PATHWAY-PRIORITY": o2 } = a3;
        if (n3)
          try {
            this.uri = new self.URL(n3, t10).href;
          } catch (e12) {
            this.enabled = false, this.log(`Failed to parse Steering Manifest RELOAD-URI: ${n3}`);
            return;
          }
        this.scheduleRefresh(this.uri || r11.url), l3 && this.clonePathways(l3);
        let h2 = { steeringManifest: a3, url: t10.toString() };
        this.hls.trigger(c.STEERING_MANIFEST_LOADED, h2), o2 && this.updatePathwayPriority(o2);
      }, onError: (e11, t11, i11, r11) => {
        if (this.log(`Error loading steering manifest: ${e11.code} ${e11.text} (${t11.url})`), this.stopLoad(), 410 === e11.code) {
          this.enabled = false, this.log(`Steering manifest ${t11.url} no longer available`);
          return;
        }
        let s3 = 1e3 * this.timeToLoad;
        if (429 === e11.code) {
          let e12 = this.loader;
          if ("function" == typeof (null == e12 ? void 0 : e12.getResponseHeader)) {
            let t12 = e12.getResponseHeader("Retry-After");
            t12 && (s3 = 1e3 * parseFloat(t12));
          }
          this.log(`Steering manifest ${t11.url} rate limited`);
          return;
        }
        this.scheduleRefresh(this.uri || t11.url, s3);
      }, onTimeout: (e11, t11, i11) => {
        this.log(`Timeout loading steering manifest (${t11.url})`), this.scheduleRefresh(this.uri || t11.url);
      } });
    }
    scheduleRefresh(e10) {
      let t10 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3 * this.timeToLoad;
      this.clearTimeout(), this.reloadTimer = self.setTimeout(() => {
        var t11;
        let i10 = null == (t11 = this.hls) ? void 0 : t11.media;
        i10 && !i10.ended ? this.loadSteeringManifest(e10) : this.scheduleRefresh(e10, 1e3 * this.timeToLoad);
      }, t10);
    }
  }, iframeController: void 0, interstitialsController: void 0 });
  class sB extends iP {
    constructor(e10, t10) {
      super(e10, "level-controller"), this._levels = [], this._firstLevel = -1, this._maxAutoLevel = -1, this._startLevel = void 0, this.currentLevel = null, this.currentLevelIndex = -1, this.manualLevelIndex = -1, this.steering = void 0, this.lastABRSwitchTime = -1, this._iframeVariants = [], this.onParsedComplete = void 0, this.steering = t10, this._registerListeners();
    }
    _registerListeners() {
      let { hls: e10 } = this;
      e10.on(c.MANIFEST_LOADING, this.onManifestLoading, this), e10.on(c.MANIFEST_LOADED, this.onManifestLoaded, this), e10.on(c.LEVEL_LOADED, this.onLevelLoaded, this), e10.on(c.LEVELS_UPDATED, this.onLevelsUpdated, this), e10.on(c.FRAG_BUFFERED, this.onFragBuffered, this), e10.on(c.ERROR, this.onError, this);
    }
    _unregisterListeners() {
      let { hls: e10 } = this;
      e10.off(c.MANIFEST_LOADING, this.onManifestLoading, this), e10.off(c.MANIFEST_LOADED, this.onManifestLoaded, this), e10.off(c.LEVEL_LOADED, this.onLevelLoaded, this), e10.off(c.LEVELS_UPDATED, this.onLevelsUpdated, this), e10.off(c.FRAG_BUFFERED, this.onFragBuffered, this), e10.off(c.ERROR, this.onError, this);
    }
    destroy() {
      this._unregisterListeners(), this.steering = null, this.resetLevels(), super.destroy();
    }
    stopLoad() {
      this._levels.forEach((e10) => {
        e10.loadError = 0, e10.fragmentError = 0;
      }), super.stopLoad();
    }
    resetLevels() {
      this._startLevel = void 0, this.manualLevelIndex = -1, this.currentLevelIndex = -1, this.currentLevel = null, this._levels = [], this._maxAutoLevel = -1, this._iframeVariants = [];
    }
    onManifestLoading(e10, t10) {
      this.resetLevels();
    }
    onManifestLoaded(e10, t10) {
      let i10 = this.hls.config.preferManagedMediaSource, r10 = [], s2 = {}, a2 = {}, n2 = false, l2 = false, o2 = false, h2 = false;
      t10.levels.forEach((e11) => {
        let t11 = e11.attrs, d2 = sV(e11, i10), { audioCodec: u2, videoCodec: f2, imageCodec: c2, width: g2, height: m2 } = e11;
        if (!d2)
          return void this.log(`Some or all CODECS not supported "${t11.CODECS}"`);
        n2 || (n2 = !!(g2 && m2)), l2 || (l2 = !!f2), o2 || (o2 = !!u2), h2 || (h2 = !!c2);
        let { CODECS: p2, "FRAME-RATE": v2, "HDCP-LEVEL": E2, "PATHWAY-ID": y2, RESOLUTION: T2, "VIDEO-RANGE": S2 } = t11, L2 = `${y2 || "."}-`, A2 = `${L2}${e11.bitrate}-${T2}-${v2}-${p2}-${S2}-${E2}`;
        if (s2[A2])
          if (s2[A2].uri === e11.url || e11.attrs["PATHWAY-ID"])
            e11.iframes || (s2[A2].addGroupId("audio", t11.AUDIO), s2[A2].addGroupId("text", t11.SUBTITLES));
          else {
            let t12 = a2[A2] += 1;
            e11.attrs["PATHWAY-ID"] = Array(t12 + 1).join(".");
            let i11 = this.createLevel(e11);
            s2[A2] = i11, r10.push(i11);
          }
        else {
          let t12 = this.createLevel(e11);
          s2[A2] = t12, a2[A2] = 1, r10.push(t12);
        }
      }), this.filterAndSortMediaOptions(r10, t10, n2, l2, o2, h2);
    }
    createLevel(e10) {
      let t10 = new tK(e10), i10 = e10.supplemental;
      if (null != i10 && i10.videoCodec && !sG(i10.videoCodec, this.hls.config.preferManagedMediaSource)) {
        let e11 = Error(`SUPPLEMENTAL-CODECS not supported "${i10.videoCodec}"`);
        this.log(e11.message), t10.supportedResult = ed.getUnsupportedResult(e11, []);
      }
      return t10;
    }
    filterAndSortMediaOptions(e10, t10, i10, r10, s2, a2) {
      var n2, l2;
      let o2 = [], h2 = [], d2 = e10, g2 = (null == (n2 = t10.stats) ? void 0 : n2.parsing) || {}, m2 = this.hls.config.preferManagedMediaSource;
      if ((i10 || r10) && s2 && (d2 = d2.filter((e11) => {
        var t11;
        let { videoCodec: i11, videoRange: r11, width: s3, height: a3 } = e11;
        return (!!i11 || !!(s3 && a3)) && !!(t11 = r11) && tG.indexOf(t11) > -1;
      })), r10 && a2 && (d2 = d2.filter((e11) => !e11.imageCodec)), 0 === d2.length) {
        Promise.resolve().then(() => {
          if (this.hls) {
            let e11 = "no level with compatible codecs found in manifest", i11 = e11;
            t10.levels.length && (i11 = `one or more CODECS in variant not supported: ${tj(t10.levels.map((e12) => e12.attrs.CODECS).filter((e12, t11, i12) => i12.indexOf(e12) === t11))}`, this.warn(i11), e11 += ` (${i11})`);
            let r11 = Error(e11);
            this.hls.trigger(c.ERROR, { type: u.MEDIA_ERROR, details: f.MANIFEST_INCOMPATIBLE_CODECS_ERROR, fatal: true, url: t10.url, error: r11, reason: i11 });
          }
        }), g2.end = performance.now();
        return;
      }
      t10.audioTracks && sH(o2 = t10.audioTracks.filter((e11) => !e11.audioCodec || sU(e11.audioCodec, m2))), t10.subtitles && sH(h2 = t10.subtitles);
      let p2 = d2.slice(0);
      d2.sort((e11, t11) => {
        if (e11.attrs["HDCP-LEVEL"] !== t11.attrs["HDCP-LEVEL"])
          return (e11.attrs["HDCP-LEVEL"] || "") > (t11.attrs["HDCP-LEVEL"] || "") ? 1 : -1;
        if (i10 && e11.height !== t11.height)
          return e11.height - t11.height;
        if (e11.frameRate !== t11.frameRate)
          return e11.frameRate - t11.frameRate;
        if (e11.videoRange !== t11.videoRange)
          return tG.indexOf(e11.videoRange) - tG.indexOf(t11.videoRange);
        if (e11.videoCodec !== t11.videoCodec) {
          let i11 = tC(e11.videoCodec), r11 = tC(t11.videoCodec);
          if (i11 !== r11)
            return r11 - i11;
        }
        if (e11.uri === t11.uri && e11.codecSet !== t11.codecSet) {
          let i11 = tP(e11.codecSet), r11 = tP(t11.codecSet);
          if (i11 !== r11)
            return r11 - i11;
        }
        return e11.averageBitrate !== t11.averageBitrate ? e11.averageBitrate - t11.averageBitrate : 0;
      });
      let v2 = p2[0];
      if (this.steering && (d2 = this.steering.filterParsedLevels(d2)).length !== p2.length) {
        for (let e11 = 0; e11 < p2.length; e11++)
          if (p2[e11].pathwayId === d2[0].pathwayId) {
            v2 = p2[e11];
            break;
          }
      }
      this._levels = d2;
      for (let e11 = 0; e11 < d2.length; e11++)
        if (d2[e11] === v2) {
          this._firstLevel = e11;
          let t11 = v2.bitrate, i11 = this.hls.bandwidthEstimate;
          if (this.log(`manifest loaded, ${d2.length} level(s) found, first bitrate: ${t11}`), (null == (l2 = this.hls.userConfig) ? void 0 : l2.abrEwmaDefaultEstimate) === void 0) {
            let e12 = Math.min(t11, this.hls.config.abrEwmaDefaultEstimateMax);
            e12 > i11 && i11 === this.hls.abrEwmaDefaultEstimate && (this.hls.bandwidthEstimate = e12);
          }
          break;
        }
      let E2 = t10.iframeVariants.filter((e11) => sV(e11, m2));
      this._iframeVariants = E2;
      let y2 = s2 && !r10, T2 = this.hls.config, S2 = !!(T2.audioStreamController && T2.audioTrackController), L2 = { levels: d2, audioTracks: o2, subtitleTracks: h2, iframeVariants: E2, sessionData: t10.sessionData, sessionKeys: t10.sessionKeys, firstLevel: this._firstLevel, stats: t10.stats, audio: s2, video: r10, altAudio: S2 && !y2 && o2.some((e11) => !!e11.url) };
      g2.end = performance.now(), this.hls.trigger(c.MANIFEST_PARSED, L2);
    }
    get iframeVariants() {
      return 0 === this._iframeVariants.length ? null : this._iframeVariants;
    }
    get levels() {
      return 0 === this._levels.length ? null : this._levels;
    }
    get loadLevelObj() {
      return this.currentLevel;
    }
    get level() {
      return this.currentLevelIndex;
    }
    set level(e10) {
      let t10 = this._levels;
      if (0 === t10.length)
        return;
      if (e10 < 0 || e10 >= t10.length) {
        let i11 = Error("invalid level idx"), r11 = e10 < 0;
        if (this.hls.trigger(c.ERROR, { type: u.OTHER_ERROR, details: f.LEVEL_SWITCH_ERROR, level: e10, fatal: r11, error: i11, reason: i11.message }), r11)
          return;
        e10 = Math.min(e10, t10.length - 1);
      }
      let i10 = this.currentLevelIndex, r10 = this.currentLevel, s2 = r10 ? r10.attrs["PATHWAY-ID"] : void 0, a2 = t10[e10], n2 = a2.attrs["PATHWAY-ID"];
      if (this.currentLevelIndex = e10, this.currentLevel = a2, i10 === e10 && r10 && s2 === n2)
        return;
      this.log(`Switching to level ${e10} (${a2.height ? a2.height + "p " : ""}${a2.videoRange ? a2.videoRange + " " : ""}${a2.codecSet ? a2.codecSet + " " : ""}@${a2.bitrate})${n2 ? " with Pathway " + n2 : ""} from level ${i10}${s2 ? " with Pathway " + s2 : ""}`);
      let l2 = { level: e10, attrs: a2.attrs, details: a2.details, bitrate: a2.bitrate, averageBitrate: a2.averageBitrate, maxBitrate: a2.maxBitrate, realBitrate: a2.realBitrate, width: a2.width, height: a2.height, codecSet: a2.codecSet, audioCodec: a2.audioCodec, videoCodec: a2.videoCodec, audioGroups: a2.audioGroups, subtitleGroups: a2.subtitleGroups, loaded: a2.loaded, loadError: a2.loadError, fragmentError: a2.fragmentError, name: a2.name, id: a2.id, uri: a2.uri, url: a2.url, urlId: 0, audioGroupIds: a2.audioGroupIds, textGroupIds: a2.textGroupIds };
      this.hls.trigger(c.LEVEL_SWITCHING, l2);
      let o2 = a2.details;
      if (!o2 || o2.live) {
        let e11 = this.switchParams(a2.uri, null == r10 ? void 0 : r10.details, o2);
        this.loadPlaylist(e11);
      }
    }
    get manualLevel() {
      return this.manualLevelIndex;
    }
    set manualLevel(e10) {
      this.manualLevelIndex = e10, void 0 === this._startLevel && (this._startLevel = e10), -1 !== e10 && (this.level = e10);
    }
    get firstLevel() {
      return this._firstLevel;
    }
    set firstLevel(e10) {
      this._firstLevel = e10;
    }
    get startLevel() {
      if (void 0 === this._startLevel) {
        let e10 = this.hls.config.startLevel;
        return void 0 !== e10 ? e10 : this.hls.firstAutoLevel;
      }
      return this._startLevel;
    }
    set startLevel(e10) {
      this._startLevel = e10;
    }
    get pathways() {
      return this.steering ? this.steering.pathways() : [];
    }
    get pathwayPriority() {
      return this.steering ? this.steering.pathwayPriority : null;
    }
    set pathwayPriority(e10) {
      if (this.steering) {
        let t10 = this.steering.pathways(), i10 = e10.filter((e11) => -1 !== t10.indexOf(e11));
        if (e10.length < 1)
          return void this.warn(`pathwayPriority ${e10} should contain at least one pathway from list: ${t10}`);
        this.steering.pathwayPriority = i10;
      }
    }
    onError(e10, t10) {
      !t10.fatal && t10.context && t10.context.type === M.LEVEL && t10.context.level === this.level && this.checkRetry(t10);
    }
    onFragBuffered(e10, t10) {
      let { frag: i10 } = t10;
      if (i10.type === O.MAIN) {
        let e11 = i10.elementaryStreams;
        if (!Object.keys(e11).some((t12) => !!e11[t12]))
          return;
        let t11 = this._levels[i10.level];
        null != t11 && t11.loadError && (this.log(`Resetting level error count of ${t11.loadError} on frag buffered`), t11.loadError = 0);
      }
    }
    onLevelLoaded(e10, t10) {
      var i10, r10;
      let { level: s2, details: a2 } = t10, n2 = t10.levelInfo;
      if (!n2) {
        this.warn(`Invalid level index ${s2}`), null != (r10 = t10.deliveryDirectives) && r10.skip && (a2.deltaUpdateFailed = true);
        return;
      }
      if (n2 === this.currentLevel || t10.withoutMultiVariant) {
        0 === n2.fragmentError && (n2.loadError = 0);
        let e11 = n2.details;
        e11 === t10.details && e11.advanced && (e11 = void 0), this.playlistLoaded(s2, t10, e11);
      } else
        null != (i10 = t10.deliveryDirectives) && i10.skip && (a2.deltaUpdateFailed = true);
    }
    loadPlaylist(e10) {
      super.loadPlaylist(), this.shouldLoadPlaylist(this.currentLevel) && this.scheduleLoading(this.currentLevel, e10);
    }
    loadingPlaylist(e10, t10) {
      super.loadingPlaylist(e10, t10);
      let i10 = this.getUrlWithDirectives(e10.uri, t10), r10 = this.currentLevelIndex, s2 = e10.attrs["PATHWAY-ID"], a2 = e10.details, n2 = null == a2 ? void 0 : a2.age;
      this.log(`Loading level index ${r10}${(null == t10 ? void 0 : t10.msn) !== void 0 ? " at sn " + t10.msn + " part " + t10.part : ""}${s2 ? " Pathway " + s2 : ""}${n2 && a2.live ? " age " + n2.toFixed(1) + (a2.type ? " " + a2.type : "") : ""} ${i10}`), this.hls.trigger(c.LEVEL_LOADING, { url: i10, level: r10, levelInfo: e10, pathwayId: e10.attrs["PATHWAY-ID"], id: 0, deliveryDirectives: t10 || null });
    }
    get nextLoadLevel() {
      return -1 !== this.manualLevelIndex ? this.manualLevelIndex : this.hls.nextAutoLevel;
    }
    set nextLoadLevel(e10) {
      let t10 = this.currentLevelIndex;
      if (-1 === this.manualLevelIndex && e10 !== t10 && -1 !== e10) {
        let i10 = this.hls.config.abrSwitchInterval;
        if (i10 > 0) {
          let r10 = performance.now(), s2 = r10 - this.lastABRSwitchTime, a2 = 1e3 * i10;
          if (this.lastABRSwitchTime > -1 && s2 < a2)
            return void this.warn(`Preventing ABR level switch: ${t10} -> ${e10} (${Math.round(s2)}ms < ${a2}ms / ${i10}s)`);
          this.lastABRSwitchTime = r10, this.log(`Allowing ABR level switch: ${t10} -> ${e10} (${Math.round(s2)}ms >= ${a2}ms / ${i10}s)`);
        }
      }
      this.level = e10, -1 === this.manualLevelIndex && (this.hls.nextAutoLevel = e10);
    }
    removeLevel(e10) {
      var t10;
      if (1 === this._levels.length)
        return;
      let i10 = this._levels.filter((t11, i11) => i11 !== e10 || (this.steering && this.steering.removeLevel(t11), t11 === this.currentLevel && (this.currentLevel = null, this.currentLevelIndex = -1, t11.details && t11.details.fragments.forEach((e11) => e11.level = -1)), false));
      ix(i10), this._levels = i10, this.currentLevelIndex > -1 && null != (t10 = this.currentLevel) && t10.details && (this.currentLevelIndex = this.currentLevel.details.fragments[0].level), this.manualLevelIndex > -1 && (this.manualLevelIndex = this.currentLevelIndex);
      let r10 = i10.length - 1;
      this._firstLevel = Math.min(this._firstLevel, r10), this._startLevel && (this._startLevel = Math.min(this._startLevel, r10)), this.hls.trigger(c.LEVELS_UPDATED, { levels: i10 });
    }
    onLevelsUpdated(e10, t10) {
      let { levels: i10 } = t10;
      this._levels = i10;
    }
    checkMaxAutoUpdated() {
      let { autoLevelCapping: e10, maxAutoLevel: t10, maxHdcpLevel: i10 } = this.hls;
      this._maxAutoLevel !== t10 && (this._maxAutoLevel = t10, this.hls.trigger(c.MAX_AUTO_LEVEL_UPDATED, { autoLevelCapping: e10, levels: this.levels, maxAutoLevel: t10, minAutoLevel: this.hls.minAutoLevel, maxHdcpLevel: i10 }));
    }
  }
  function sU(e10, t10) {
    return tk(e10, "audio", t10);
  }
  function sG(e10, t10) {
    return tk(e10, "video", t10);
  }
  function sV(e10, t10) {
    let { audioCodec: i10, videoCodec: r10 } = e10;
    i10 && (e10.audioCodec = i10 = tw(i10, t10) || void 0), r10 && (r10 = e10.videoCodec = function(e11) {
      let t11 = e11.split(",");
      for (let e12 = 0; e12 < t11.length; e12++) {
        let i11 = t11[e12].split(".");
        i11.length > 2 && "avc1" === i11[0] && (t11[e12] = `avc1.${parseInt(i11[1]).toString(16)}${("000" + parseInt(i11[2]).toString(16)).slice(-4)}`);
      }
      return t11.join(",");
    }(r10));
    let { unknownCodecs: s2 } = e10;
    return (null == s2 || !s2.length) && (!i10 || !!sU(i10, t10)) && (!r10 || !!sG(r10, t10));
  }
  function sH(e10) {
    let t10 = {};
    e10.forEach((e11) => {
      let i10 = e11.groupId || "";
      e11.id = t10[i10] = t10[i10] || 0, t10[i10]++;
    });
  }
  class sK extends es {
    constructor(e10, t10) {
      super("key-loader", t10), this.config = void 0, this.keyLoaderInfo = {}, this.emeController = null, this.config = e10;
    }
    abort(e10) {
      for (let i10 in this.keyLoaderInfo) {
        let r10 = this.keyLoaderInfo[i10].loader;
        if (r10) {
          var t10;
          if (e10 && e10 !== (null == (t10 = r10.context) ? void 0 : t10.frag.type))
            return;
          r10.abort();
        }
      }
    }
    destroy() {
      for (let e10 in this.keyLoaderInfo) {
        let t10 = this.keyLoaderInfo[e10].loader;
        t10 && t10.destroy();
      }
      this.emeController = null, this.keyLoaderInfo = {};
    }
    loadClear(e10, t10, i10) {
      return this.emeController ? this.emeController.loadClear(e10, t10, i10) : null;
    }
    load(e10, t10) {
      return !e10.decryptdata && e10.encrypted && this.emeController && this.config.emeEnabled ? this.emeController.selectKeySystemFormat(e10).then((i10) => this.loadInternal(e10, t10, i10)) : this.loadInternal(e10, t10);
    }
    loadInternal(e10, t10, i10) {
      let r10 = e10.decryptdata;
      if (!r10) {
        let t11 = Error(i10 ? `Expected frag.decryptdata to be defined after setting format ${i10}` : `Missing decryption data on fragment in onKeyLoading (emeEnabled with controller: ${this.emeController && this.config.emeEnabled})`);
        return Promise.reject(sW(e10, f.KEY_LOAD_ERROR, t11));
      }
      switch (r10.method) {
        case "SAMPLE-AES":
        case "SAMPLE-AES-CENC":
        case "SAMPLE-AES-CTR":
          if ("identity" === r10.keyFormat)
            return this.loadKeyHTTP(e10);
          return t10 ? t10.then(() => this.loadKeyEME(e10)) : this.loadKeyEME(e10);
        case "AES-128":
        case "AES-256":
        case "AES-256-CTR":
          return this.loadKeyHTTP(e10);
        default:
          return Promise.reject(sW(e10, f.KEY_LOAD_ERROR, Error(`Key supplied with unsupported METHOD: "${r10.method}"`)));
      }
    }
    loadKeyEME(e10) {
      if (this.emeController && this.config.emeEnabled) {
        var t10, i10;
        if (!e10.decryptdata.keyId && null != (t10 = e10.initSegment) && t10.data) {
          let t11, r10 = (i10 = e10.initSegment.data, t11 = [], tp(i10, (e11) => t11.push(e11.subarray(8, 24))), t11);
          if (r10.length) {
            let t12 = r10[0], i11 = e10.decryptdata.uri;
            if (t12.some((e11) => 0 !== e11))
              this.log(`Using keyId found in init segment ${eD(t12)} keyUri: ${i11}`), ii.setKeyIdForUri(i11, t12);
            else {
              let e11 = ii.addKeyIdForUri(i11);
              this.log(`Patching empty keyId with ${eD(e11)} keyUri: ${i11}`), t12 = e11;
            }
            e10.decryptdata.keyId = t12;
          }
        }
        return this.emeController.loadKey(e10).then(() => ({ frag: e10, keyInfo: { decryptdata: e10.decryptdata } }));
      }
      return Promise.reject(sW(e10, f.KEY_LOAD_ERROR, Error(`emeEnabled with controller: ${this.emeController && this.config.emeEnabled})`)));
    }
    loadKeyHTTP(e10) {
      let t10 = e10.decryptdata, i10 = t10.uri;
      if (!i10)
        return Promise.reject(sW(e10, f.KEY_LOAD_ERROR, Error(`Invalid key URI: "${i10}"`)));
      let r10 = this.keyLoaderInfo[i10];
      if (r10) {
        if (r10.decryptdata.key)
          return t10.key = r10.decryptdata.key, r10.keyLoadPromise = null, Promise.resolve({ frag: e10, keyInfo: r10 });
        if (r10.keyLoadPromise)
          return r10.keyLoadPromise.then((i11) => (t10.key = r10.decryptdata.key, j(j({}, i11), {}, { frag: e10 })));
      }
      this.log(`Loading${t10.keyId ? " keyId: " + eD(t10.keyId) : ""} URI: ${t10.uri} from ${e10.type} ${e10.level}`);
      let s2 = this.config, a2 = new s2.loader(s2);
      e10.keyLoader = a2;
      let n2 = this.keyLoaderInfo[i10] = { decryptdata: t10, keyLoadPromise: null, loader: a2 };
      return n2.keyLoadPromise = new Promise((t11, r11) => {
        let l2 = { type: M.KEY, keyInfo: n2, frag: e10, responseType: "arraybuffer", url: i10 }, o2 = s2.keyLoadPolicy.default, h2 = { loadPolicy: o2, timeout: o2.maxLoadTimeMs, maxRetry: 0, retryDelay: 0, maxRetryDelay: 0 };
        a2.load(l2, h2, { onSuccess: (e11, i11, s3, a3) => {
          let { frag: n3, keyInfo: l3, url: o3 } = s3;
          if (!n3.decryptdata || l3 !== this.keyLoaderInfo[o3])
            return this.resetLoader(s3), r11(sW(n3, f.KEY_LOAD_ERROR, Error("after key load, decryptdata unset or changed"), a3));
          l3.decryptdata.key = n3.decryptdata.key = new Uint8Array(e11.data), n3.keyLoader = l3.loader = l3.keyLoadPromise = null, t11({ frag: n3, keyInfo: l3 });
        }, onError: (t12, s3, a3, n3) => {
          this.resetLoader(s3), r11(sW(e10, f.KEY_LOAD_ERROR, Error(`HTTP Error ${t12.code} loading key ${t12.text}`), a3, j({ url: i10, data: void 0 }, t12)));
        }, onTimeout: (t12, i11, s3) => {
          this.resetLoader(i11), r11(sW(e10, f.KEY_LOAD_TIMEOUT, Error("key loading timed out"), s3));
        }, onAbort: (t12, i11, s3) => {
          this.resetLoader(i11), r11(sW(e10, f.INTERNAL_ABORTED, Error("key loading aborted"), s3));
        } });
      });
    }
    resetLoader(e10) {
      let { frag: t10, keyInfo: i10, url: r10 } = e10, s2 = i10.loader;
      t10.keyLoader === s2 && (t10.keyLoader = i10.loader = i10.keyLoadPromise = null), delete this.keyLoaderInfo[r10], s2 && s2.destroy();
    }
  }
  function sW(e10) {
    let t10 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : f.KEY_LOAD_ERROR, i10 = arguments.length > 2 ? arguments[2] : void 0, r10 = arguments.length > 3 ? arguments[3] : void 0, s2 = arguments.length > 4 ? arguments[4] : void 0;
    return new re({ type: u.NETWORK_ERROR, details: t10, fatal: false, frag: e10, response: s2, error: i10, networkDetails: r10 || null });
  }
  function sj(e10) {
    let { type: t10 } = e10;
    switch (t10) {
      case M.AUDIO_TRACK:
        return O.AUDIO;
      case M.SUBTITLE_TRACK:
        return O.SUBTITLE;
      default:
        return O.MAIN;
    }
  }
  function sY(e10, t10) {
    let i10 = e10.url;
    return (void 0 === i10 || 0 === i10.indexOf("data:")) && (i10 = t10.url), i10;
  }
  class sq {
    constructor(e10) {
      this.hls = void 0, this.loaders = /* @__PURE__ */ Object.create(null), this.variableList = null, this.onManifestLoaded = this.checkAutostartLoad, this.hls = e10, this.registerListeners();
    }
    startLoad(e10) {
    }
    stopLoad() {
      this.destroyInternalLoaders();
    }
    registerListeners() {
      let { hls: e10 } = this;
      e10.on(c.MANIFEST_LOADING, this.onManifestLoading, this), e10.on(c.LEVEL_LOADING, this.onLevelLoading, this), e10.on(c.AUDIO_TRACK_LOADING, this.onAudioTrackLoading, this), e10.on(c.SUBTITLE_TRACK_LOADING, this.onSubtitleTrackLoading, this), e10.on(c.LEVELS_UPDATED, this.onLevelsUpdated, this);
    }
    unregisterListeners() {
      let { hls: e10 } = this;
      e10.off(c.MANIFEST_LOADING, this.onManifestLoading, this), e10.off(c.LEVEL_LOADING, this.onLevelLoading, this), e10.off(c.AUDIO_TRACK_LOADING, this.onAudioTrackLoading, this), e10.off(c.SUBTITLE_TRACK_LOADING, this.onSubtitleTrackLoading, this), e10.off(c.LEVELS_UPDATED, this.onLevelsUpdated, this);
    }
    createInternalLoader(e10) {
      let t10 = this.hls.config, i10 = t10.pLoader, r10 = t10.loader, s2 = new (i10 || r10)(t10);
      return this.loaders[e10.type] = s2, s2;
    }
    getInternalLoader(e10) {
      return this.loaders[e10.type];
    }
    resetInternalLoader(e10) {
      this.loaders[e10] && delete this.loaders[e10];
    }
    destroyInternalLoaders() {
      for (let e10 in this.loaders) {
        let t10 = this.loaders[e10];
        t10 && t10.destroy(), this.resetInternalLoader(e10);
      }
    }
    destroy() {
      this.variableList = null, this.unregisterListeners(), this.destroyInternalLoaders();
    }
    onManifestLoading(e10, t10) {
      let { url: i10 } = t10;
      this.variableList = null, this.load({ id: null, level: 0, responseType: "text", type: M.MANIFEST, url: i10, deliveryDirectives: null, levelOrTrack: null });
    }
    onLevelLoading(e10, t10) {
      let { id: i10, level: r10, pathwayId: s2, url: a2, deliveryDirectives: n2, levelInfo: l2 } = t10;
      this.load({ id: i10, level: r10, pathwayId: s2, responseType: "text", type: M.LEVEL, url: a2, deliveryDirectives: n2, levelOrTrack: l2 });
    }
    onAudioTrackLoading(e10, t10) {
      let { id: i10, groupId: r10, url: s2, deliveryDirectives: a2, track: n2 } = t10;
      this.load({ id: i10, groupId: r10, level: null, responseType: "text", type: M.AUDIO_TRACK, url: s2, deliveryDirectives: a2, levelOrTrack: n2 });
    }
    onSubtitleTrackLoading(e10, t10) {
      let { id: i10, groupId: r10, url: s2, deliveryDirectives: a2, track: n2 } = t10;
      this.load({ id: i10, groupId: r10, level: null, responseType: "text", type: M.SUBTITLE_TRACK, url: s2, deliveryDirectives: a2, levelOrTrack: n2 });
    }
    onLevelsUpdated(e10, t10) {
      let i10 = this.loaders[M.LEVEL];
      if (i10) {
        let e11 = i10.context;
        e11 && !t10.levels.some((t11) => t11 === e11.levelOrTrack) && (i10.abort(), delete this.loaders[M.LEVEL]);
      }
    }
    load(e10) {
      var t10;
      let i10, r10 = this.hls.config, s2 = this.getInternalLoader(e10);
      if (s2) {
        let t11 = this.hls.logger, i11 = s2.context;
        if ((null == i11 ? void 0 : i11.levelOrTrack) === e10.levelOrTrack && (i11.url === e10.url || i11.deliveryDirectives && !e10.deliveryDirectives))
          return void (i11.url === e10.url ? t11.log(`[playlist-loader]: ignore ${e10.url} ongoing request`) : t11.log(`[playlist-loader]: ignore ${e10.url} in favor of ${i11.url}`));
        t11.log(`[playlist-loader]: aborting previous loader for type: ${e10.type}`), s2.abort();
      }
      if (i10 = e10.type === M.MANIFEST ? r10.manifestLoadPolicy.default : K({}, r10.playlistLoadPolicy.default, { timeoutRetry: null, errorRetry: null }), s2 = this.createInternalLoader(e10), o(null == (t10 = e10.deliveryDirectives) ? void 0 : t10.part)) {
        let t11;
        if (e10.type === M.LEVEL && null !== e10.level ? t11 = this.hls.levels[e10.level].details : e10.type === M.AUDIO_TRACK && null !== e10.id ? t11 = this.hls.audioTracks[e10.id].details : e10.type === M.SUBTITLE_TRACK && null !== e10.id && (t11 = this.hls.subtitleTracks[e10.id].details), t11) {
          let e11 = t11.partTarget, r11 = t11.targetduration;
          if (e11 && r11) {
            let t12 = 1e3 * Math.max(3 * e11, 0.8 * r11);
            i10 = K({}, i10, { maxTimeToFirstByteMs: Math.min(t12, i10.maxTimeToFirstByteMs), maxLoadTimeMs: Math.min(t12, i10.maxTimeToFirstByteMs) });
          }
        }
      }
      let a2 = i10.errorRetry || i10.timeoutRetry || {}, n2 = { loadPolicy: i10, timeout: i10.maxLoadTimeMs, maxRetry: a2.maxNumRetry || 0, retryDelay: a2.retryDelayMs || 0, maxRetryDelay: a2.maxRetryDelayMs || 0 };
      s2.load(e10, n2, { onSuccess: (e11, t11, i11, r11) => {
        let s3 = this.getInternalLoader(i11);
        this.resetInternalLoader(i11.type);
        let a3 = e11.data;
        t11.parsing.start = performance.now(), ih.isMediaPlaylist(a3) || i11.type !== M.MANIFEST ? this.handleTrackOrLevelPlaylist(e11, t11, i11, r11 || null, s3) : this.handleMasterPlaylist(e11, t11, i11, r11);
      }, onError: (e11, t11, i11, r11) => {
        this.handleNetworkError(t11, i11, false, e11, r11);
      }, onTimeout: (e11, t11, i11) => {
        this.handleNetworkError(t11, i11, true, void 0, e11);
      } });
    }
    checkAutostartLoad() {
      if (!this.hls)
        return;
      let { config: { autoStartLoad: e10, startPosition: t10 }, forceStartLoad: i10 } = this.hls;
      (e10 || i10) && (this.hls.logger.log(`${e10 ? "auto" : "force"} startLoad with configured startPosition ${t10}`), this.hls.startLoad(t10));
    }
    handleMasterPlaylist(e10, t10, i10, r10) {
      let s2 = this.hls, a2 = e10.data, n2 = sY(e10, i10), l2 = ih.parseMasterPlaylist(a2, n2);
      if (l2.playlistParsingError) {
        t10.parsing.end = performance.now(), this.handleManifestParsingError(e10, i10, l2.playlistParsingError, r10, t10);
        return;
      }
      let { contentSteering: o2, levels: h2, iframeVariants: d2, sessionData: u2, sessionKeys: f2, startTimeOffset: g2, variableList: m2 } = l2;
      this.variableList = m2, h2.forEach((e11) => {
        let { unknownCodecs: t11 } = e11;
        if (t11) {
          let { preferManagedMediaSource: i11 } = this.hls.config, { audioCodec: r11, videoCodec: s3 } = e11;
          for (let a3 = t11.length; a3--; ) {
            let n3 = t11[a3];
            tk(n3, "audio", i11) ? (e11.audioCodec = r11 = r11 ? `${r11},${n3}` : n3, tD.audio[r11.substring(0, 4)] = 2, t11.splice(a3, 1)) : tk(n3, "video", i11) && (e11.videoCodec = s3 = s3 ? `${s3},${n3}` : n3, tD.video[s3.substring(0, 4)] = 2, t11.splice(a3, 1));
          }
        }
      });
      let { AUDIO: p2 = [], SUBTITLES: v2, "CLOSED-CAPTIONS": E2 } = ih.parseMasterPlaylistMedia(a2, n2, l2);
      p2.length && (p2.some((e11) => !e11.url) || !h2[0].audioCodec || h2[0].attrs.AUDIO || (this.hls.logger.log("[playlist-loader]: audio codec signaled in quality level, but no embedded audio track signaled, create one"), p2.unshift({ type: "main", name: "main", groupId: "main", default: false, autoselect: false, forced: false, id: -1, attrs: new t4({}), bitrate: 0, url: "" }))), s2.trigger(c.MANIFEST_LOADED, { levels: h2, audioTracks: p2, subtitles: v2, iframeVariants: d2, captions: E2, contentSteering: o2, url: n2, stats: t10, networkDetails: r10, sessionData: u2, sessionKeys: f2, startTimeOffset: g2, variableList: m2 });
    }
    handleTrackOrLevelPlaylist(e10, t10, i10, r10, s2) {
      let a2 = this.hls, { id: n2, level: l2, type: h2 } = i10, d2 = sY(e10, i10), u2 = o(l2) ? l2 : o(n2) ? n2 : 0, f2 = sj(i10), g2 = ih.parseLevelPlaylist(e10.data, d2, u2, f2, 0, this.variableList);
      if (h2 === M.MANIFEST) {
        let e11 = { attrs: new t4({}), bitrate: 0, details: g2, name: "", url: d2 };
        g2.requestScheduled = t10.loading.start + iD(g2, 0), a2.trigger(c.MANIFEST_LOADED, { levels: [e11], audioTracks: [], iframeVariants: [], url: d2, stats: t10, networkDetails: r10, sessionData: null, sessionKeys: null, contentSteering: null, startTimeOffset: null, variableList: null });
      }
      t10.parsing.end = performance.now(), i10.levelDetails = g2, this.handlePlaylistLoaded(g2, e10, t10, i10, r10, s2);
    }
    handleManifestParsingError(e10, t10, i10, r10, s2) {
      this.hls.trigger(c.ERROR, { type: u.NETWORK_ERROR, details: f.MANIFEST_PARSING_ERROR, fatal: t10.type === M.MANIFEST, url: e10.url, err: i10, error: i10, reason: i10.message, response: e10, context: t10, networkDetails: r10, stats: s2 });
    }
    handleNetworkError(e10, t10) {
      let i10 = arguments.length > 2 && void 0 !== arguments[2] && arguments[2], r10 = arguments.length > 3 ? arguments[3] : void 0, s2 = arguments.length > 4 ? arguments[4] : void 0, a2 = `A network ${i10 ? "timeout" : "error" + (r10 ? " (status " + r10.code + ")" : "")} occurred while loading ${e10.type}`;
      e10.type === M.LEVEL ? a2 += `: ${e10.level} id: ${e10.id}` : (e10.type === M.AUDIO_TRACK || e10.type === M.SUBTITLE_TRACK) && (a2 += ` id: ${e10.id} group-id: "${e10.groupId}"`);
      let n2 = Error(a2);
      this.hls.logger.warn(`[playlist-loader]: ${a2}`);
      let l2 = f.UNKNOWN, o2 = false, h2 = this.getInternalLoader(e10);
      switch (e10.type) {
        case M.MANIFEST:
          l2 = i10 ? f.MANIFEST_LOAD_TIMEOUT : f.MANIFEST_LOAD_ERROR, o2 = true;
          break;
        case M.LEVEL:
          l2 = i10 ? f.LEVEL_LOAD_TIMEOUT : f.LEVEL_LOAD_ERROR, o2 = false;
          break;
        case M.AUDIO_TRACK:
          l2 = i10 ? f.AUDIO_TRACK_LOAD_TIMEOUT : f.AUDIO_TRACK_LOAD_ERROR, o2 = false;
          break;
        case M.SUBTITLE_TRACK:
          l2 = i10 ? f.SUBTITLE_TRACK_LOAD_TIMEOUT : f.SUBTITLE_LOAD_ERROR, o2 = false;
      }
      h2 && this.resetInternalLoader(e10.type);
      let d2 = { type: u.NETWORK_ERROR, details: l2, fatal: o2, url: e10.url, loader: h2, context: e10, error: n2, networkDetails: t10, stats: s2 };
      if (r10) {
        let i11 = e10.url;
        t10 && "url" in t10 && (i11 = t10.url), d2.response = j({ url: i11, data: void 0 }, r10);
      }
      this.hls.trigger(c.ERROR, d2);
    }
    handlePlaylistLoaded(e10, t10, i10, r10, s2, a2) {
      let n2 = this.hls, { type: l2, level: o2, levelOrTrack: h2, id: d2, groupId: g2, deliveryDirectives: m2 } = r10, p2 = sY(t10, r10), v2 = sj(r10), E2 = "number" == typeof r10.level && v2 === O.MAIN ? o2 : void 0, y2 = e10.playlistParsingError;
      if (y2) {
        if (this.hls.logger.warn(`${y2} ${e10.url}`), !n2.config.ignorePlaylistParsingErrors)
          return void n2.trigger(c.ERROR, { type: u.NETWORK_ERROR, details: f.LEVEL_PARSING_ERROR, fatal: false, url: p2, error: y2, reason: y2.message, response: t10, context: r10, level: E2, parent: v2, networkDetails: s2, stats: i10 });
        e10.playlistParsingError = null;
      }
      if (!e10.fragments.length) {
        let a3 = e10.playlistParsingError = Error("No Segments found in Playlist");
        n2.trigger(c.ERROR, { type: u.NETWORK_ERROR, details: f.LEVEL_EMPTY_ERROR, fatal: false, url: p2, error: a3, reason: a3.message, response: t10, context: r10, level: E2, parent: v2, networkDetails: s2, stats: i10 });
        return;
      }
      switch (e10.live && a2 && (a2.getCacheAge && (e10.ageHeader = a2.getCacheAge() || 0), (!a2.getCacheAge || isNaN(e10.ageHeader)) && (e10.ageHeader = 0)), l2) {
        case M.MANIFEST:
        case M.LEVEL:
          if (E2)
            if (h2) {
              if (h2 !== n2.levels[E2]) {
                let e11 = n2.levels.indexOf(h2);
                e11 > -1 && (E2 = e11);
              }
            } else
              E2 = 0;
          n2.trigger(c.LEVEL_LOADED, { details: e10, levelInfo: h2 || n2.levels[0], level: E2 || 0, id: d2 || 0, stats: i10, networkDetails: s2, deliveryDirectives: m2, withoutMultiVariant: l2 === M.MANIFEST, context: r10 });
          break;
        case M.AUDIO_TRACK:
          n2.trigger(c.AUDIO_TRACK_LOADED, { details: e10, track: h2, id: d2 || 0, groupId: g2 || "", stats: i10, networkDetails: s2, deliveryDirectives: m2, context: r10 });
          break;
        case M.SUBTITLE_TRACK:
          n2.trigger(c.SUBTITLE_TRACK_LOADED, { details: e10, track: h2, id: d2 || 0, groupId: g2 || "", stats: i10, networkDetails: s2, deliveryDirectives: m2, context: r10 });
      }
    }
  }
  class sX {
    static get version() {
      return rC;
    }
    static isMSESupported() {
      return sk();
    }
    static isSupported() {
      if (!sk())
        return false;
      let e10 = ef();
      return "function" == typeof (null == e10 ? void 0 : e10.isTypeSupported) && (["avc1.42E01E,mp4a.40.2", "av01.0.01M.08", "vp09.00.50.08"].some((t10) => e10.isTypeSupported(tx(t10, "video"))) || ["mp4a.40.2", "fLaC"].some((t10) => e10.isTypeSupported(tx(t10, "audio"))));
    }
    static getMediaSource() {
      return ef();
    }
    static get Events() {
      return c;
    }
    static get MetadataSchema() {
      return r_;
    }
    static get ErrorTypes() {
      return u;
    }
    static get ErrorDetails() {
      return f;
    }
    static get DefaultConfig() {
      return sX.defaultConfig ? sX.defaultConfig : sN;
    }
    static set DefaultConfig(e10) {
      sX.defaultConfig = e10;
    }
    constructor(e10 = {}) {
      let t10;
      this.config = void 0, this.userConfig = void 0, this.logger = void 0, this._url = null, this.streamController = void 0, this.coreComponents = void 0, this.networkControllers = void 0, this._emitter = new rL(), this._autoLevelCapping = -1, this._maxHdcpLevel = null, this.abrController = void 0, this.bufferController = void 0, this.capLevelController = void 0, this.latencyController = void 0, this.levelController = void 0, this.audioStreamController = void 0, this.subtititleStreamController = void 0, this.audioTrackController = void 0, this.subtitleTrackController = void 0, this.interstitialsController = void 0, this.iframeController = void 0, this.gapController = void 0, this.emeController = void 0, this.cmcdController = void 0, this._media = null, this._sessionId = void 0, this.triggeringException = void 0, this.started = false;
      let i10 = this.logger = function(e11, t11, i11) {
        let r11 = el();
        if ("object" == typeof console && true === e11 || "object" == typeof e11) {
          let s3 = ["debug", "log", "info", "warn", "error"];
          s3.forEach((t12) => {
            r11[t12] = eo(t12, e11, i11);
          });
          try {
            r11.log(`Debug logs enabled for "${t11}" in hls.js version 1.7.4`);
          } catch (e12) {
            return el();
          }
          s3.forEach((t12) => {
            eh[t12] = eo(t12, e11);
          });
        } else
          K(eh, r11);
        return r11;
      }(e10.debug || false, "Hls instance", e10.loggerId || e10.assetPlayerId), r10 = this.config = function(e11, t11, i11) {
        if ((t11.liveSyncDurationCount || t11.liveMaxLatencyDurationCount) && (t11.liveSyncDuration || t11.liveMaxLatencyDuration))
          throw Error("Illegal hls.js config: don't mix up liveSyncDurationCount/liveMaxLatencyDurationCount and liveSyncDuration/liveMaxLatencyDuration");
        if (void 0 !== t11.liveMaxLatencyDurationCount && (void 0 === t11.liveSyncDurationCount || t11.liveMaxLatencyDurationCount <= t11.liveSyncDurationCount))
          throw Error('Illegal hls.js config: "liveMaxLatencyDurationCount" must be greater than "liveSyncDurationCount"');
        if (void 0 !== t11.liveMaxLatencyDuration && (void 0 === t11.liveSyncDuration || t11.liveMaxLatencyDuration <= t11.liveSyncDuration))
          throw Error('Illegal hls.js config: "liveMaxLatencyDuration" must be greater than "liveSyncDuration"');
        if (void 0 !== t11.liveMaxUnchangedPlaylistRefresh) {
          let e12 = t11.liveMaxUnchangedPlaylistRefresh, r12 = Math.max(2, Math.min(e12, 1 / 0));
          r12 !== e12 && i11.warn(`hls.js config: "liveMaxUnchangedPlaylistRefresh" clamped from ${e12} to ${r12}.`), t11.liveMaxUnchangedPlaylistRefresh = r12;
        }
        let r11 = function e12(t12) {
          return t12 && "object" == typeof t12 ? Array.isArray(t12) ? t12.map(e12) : Object.keys(t12).reduce((i12, r12) => (i12[r12] = e12(t12[r12]), i12), {}) : t12;
        }(e11), s3 = ["TimeOut", "MaxRetry", "RetryDelay", "MaxRetryTimeout"];
        return ["manifest", "level", "frag"].forEach((e12) => {
          let a3 = `${"level" === e12 ? "playlist" : e12}LoadPolicy`, n3 = void 0 === t11[a3], l3 = [];
          s3.forEach((i12) => {
            let s4 = `${e12}Loading${i12}`, o3 = t11[s4];
            if (void 0 !== o3 && n3) {
              l3.push(s4);
              let e13 = r11[a3].default;
              switch (t11[a3] = { default: e13 }, i12) {
                case "TimeOut":
                  e13.maxLoadTimeMs = o3, e13.maxTimeToFirstByteMs = o3;
                  break;
                case "MaxRetry":
                  e13.errorRetry.maxNumRetry = o3, e13.timeoutRetry.maxNumRetry = o3;
                  break;
                case "RetryDelay":
                  e13.errorRetry.retryDelayMs = o3, e13.timeoutRetry.retryDelayMs = o3;
                  break;
                case "MaxRetryTimeout":
                  e13.errorRetry.maxRetryDelayMs = o3, e13.timeoutRetry.maxRetryDelayMs = o3;
              }
            }
          }), l3.length && i11.warn(`hls.js config: "${l3.join('", "')}" setting(s) are deprecated, use "${a3}": ${tj(t11[a3])}`);
        }), j(j({}, r11), t11);
      }(sX.DefaultConfig, e10, i10);
      this.userConfig = e10, r10.progressive && ((t10 = r10.loader) !== sP && t10 !== sF ? (i10.log("[config]: Custom loader detected, cannot enable progressive streaming"), r10.progressive = false) : function() {
        if (self.fetch && self.AbortController && self.ReadableStream && self.Request)
          try {
            return new self.ReadableStream({}), true;
          } catch (e11) {
          }
        return false;
      }() && (r10.loader = sP, r10.progressive = true, r10.enableSoftwareAES = true, i10.log("[config]: Progressive streaming enabled, using FetchLoader")));
      let { streamController: s2, abrController: a2, bufferController: n2, capLevelController: l2, errorController: o2, fpsController: h2, id3TrackController: d2, iframeController: u2, gapController: f2 } = r10, g2 = new o2(this), m2 = this.abrController = new a2(this), p2 = new iZ(this), v2 = r10.interstitialsController, E2 = v2 ? this.interstitialsController = new v2(this, sX) : null, y2 = n2 ? this.bufferController = new n2(this, p2) : null, T2 = l2 ? this.capLevelController = new l2(this) : null, S2 = h2 ? new h2(this) : null, L2 = r10.cmcdController, A2 = L2 ? this.cmcdController = new L2(this) : null, R2 = new sq(this), b2 = r10.contentSteeringController, D2 = b2 ? new b2(this) : null, _2 = this.levelController = new sB(this, D2), k2 = d2 ? new d2(this) : void 0, I2 = new sK(this.config, this.logger), x2 = this.streamController = new s2(this, p2, I2), C2 = this.gapController = f2 ? new f2(this, p2) : void 0;
      T2 && T2.setStreamController(x2);
      let P2 = [R2, _2, x2];
      E2 && P2.splice(1, 0, E2), D2 && P2.splice(1, 0, D2), this.networkControllers = P2;
      let M2 = [m2];
      y2 && M2.push(y2), C2 && M2.push(C2), T2 && M2.push(T2), S2 && (S2.setStreamController(x2), M2.push(S2)), k2 && M2.push(k2), M2.push(p2), this.audioTrackController = this.createController(r10.audioTrackController, P2);
      let O2 = r10.audioStreamController;
      O2 && P2.push(this.audioStreamController = new O2(this, p2, I2)), this.subtitleTrackController = this.createController(r10.subtitleTrackController, P2);
      let w2 = r10.subtitleStreamController;
      w2 && P2.push(this.subtititleStreamController = new w2(this, p2, I2)), this.createController(r10.timelineController, M2), I2.emeController = this.emeController = this.createController(r10.emeController, M2), A2 && M2.push(A2), this.latencyController = this.createController(r10.latencyController, M2), this.coreComponents = M2, this.iframeController = u2 ? new u2(this, sX) : void 0, P2.push(g2);
      let F2 = g2.onErrorOut;
      "function" == typeof F2 && this.on(c.ERROR, F2, g2), this.on(c.MANIFEST_LOADED, R2.onManifestLoaded, R2);
    }
    createController(e10, t10) {
      if (e10) {
        let i10 = new e10(this);
        return t10 && t10.push(i10), i10;
      }
      return null;
    }
    on(e10, t10) {
      let i10 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this;
      this._emitter.on(e10, t10, i10);
    }
    once(e10, t10) {
      let i10 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this;
      this._emitter.once(e10, t10, i10);
    }
    removeAllListeners(e10) {
      this._emitter.removeAllListeners(e10);
    }
    off(e10, t10) {
      let i10 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this, r10 = arguments.length > 3 ? arguments[3] : void 0;
      this._emitter.off(e10, t10, i10, r10);
    }
    listeners(e10) {
      return this._emitter.listeners(e10);
    }
    emit(e10, t10, i10) {
      return this._emitter.emit(e10, t10, i10);
    }
    trigger(e10, t10) {
      if (this.config.debug)
        return this.emit(e10, e10, t10);
      try {
        return this.emit(e10, e10, t10);
      } catch (t11) {
        if (this.logger.error("An internal error happened while handling event " + e10 + '. Error message: "' + t11.message + '". Here is a stacktrace:', t11), !this.triggeringException) {
          this.triggeringException = true;
          let i10 = e10 === c.ERROR;
          this.trigger(c.ERROR, { type: u.OTHER_ERROR, details: f.INTERNAL_EXCEPTION, fatal: i10, event: e10, error: t11 }), this.triggeringException = false;
        }
      }
      return false;
    }
    listenerCount(e10) {
      return this._emitter.listenerCount(e10);
    }
    destroy() {
      this.logger.log("destroy"), this.trigger(c.DESTROYING, void 0), this.detachMedia(), this.removeAllListeners(), this._autoLevelCapping = -1, this._url = null, this.networkControllers.forEach((e11) => e11.destroy()), this.networkControllers.length = 0, this.coreComponents.forEach((e11) => e11.destroy()), this.coreComponents.length = 0, this.iframeController = void 0;
      let e10 = this.config;
      e10.xhrSetup = e10.fetchSetup = void 0, this.userConfig = null;
    }
    attachMedia(e10) {
      if (!e10 || "media" in e10 && !e10.media) {
        let t11 = Error(`attachMedia failed: invalid argument (${e10})`);
        this.trigger(c.ERROR, { type: u.OTHER_ERROR, details: f.ATTACH_MEDIA_ERROR, fatal: true, error: t11 });
        return;
      }
      this.logger.log("attachMedia"), this._media && (this.logger.warn("media must be detached before attaching"), this.detachMedia());
      let t10 = "media" in e10, i10 = t10 ? e10.media : e10, r10 = t10 ? e10 : { media: i10 };
      this._media = i10, this.trigger(c.MEDIA_ATTACHING, r10);
    }
    detachMedia() {
      this.logger.log("detachMedia");
      let e10 = {};
      this.trigger(c.MEDIA_DETACHING, e10), this._media = null, this.trigger(c.MEDIA_DETACHED, e10);
    }
    transferMedia() {
      var e10;
      this._media = null;
      let t10 = (null == (e10 = this.bufferController) ? void 0 : e10.transferMedia()) || null, i10 = { transferMedia: t10 };
      return this.trigger(c.MEDIA_DETACHING, i10), this.trigger(c.MEDIA_DETACHED, i10), t10;
    }
    loadSource(e10) {
      var t10;
      this.stopLoad();
      let i10 = this.media, r10 = this._url, s2 = this._url = C.buildAbsoluteURL(self.location.href, e10, { alwaysNormalize: true });
      this._autoLevelCapping = -1, this._maxHdcpLevel = null, this.logger.log(`loadSource:${s2}`), i10 && r10 && (r10 !== s2 || null != (t10 = this.bufferController) && t10.hasSourceTypes()) && (this.detachMedia(), this.attachMedia(i10)), this.trigger(c.MANIFEST_LOADING, { url: e10 });
    }
    get url() {
      return this._url;
    }
    get hasEnoughToStart() {
      return this.streamController.hasEnoughToStart;
    }
    get startPosition() {
      return this.streamController.startPositionValue;
    }
    startLoad() {
      let e10 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1, t10 = arguments.length > 1 ? arguments[1] : void 0;
      this.logger.log(`startLoad(${e10 + (t10 ? ", <skip seek to start>" : "")})`), this.started = true, this.resumeBuffering();
      for (let i10 = 0; i10 < this.networkControllers.length && (this.networkControllers[i10].startLoad(e10, t10), this.started && this.networkControllers); i10++)
        ;
    }
    stopLoad() {
      this.logger.log("stopLoad"), this.started = false;
      for (let e10 = 0; e10 < this.networkControllers.length && (this.networkControllers[e10].stopLoad(), !this.started && this.networkControllers); e10++)
        ;
    }
    get loadingEnabled() {
      return this.started && this.streamController.state !== rl;
    }
    get bufferingEnabled() {
      return this.streamController.bufferingEnabled;
    }
    resumeBuffering() {
      this.bufferingEnabled || (this.logger.log("resume buffering"), this.networkControllers.forEach((e10) => {
        e10.resumeBuffering && e10.resumeBuffering();
      }));
    }
    pauseBuffering() {
      this.bufferingEnabled && (this.logger.log("pause buffering"), this.networkControllers.forEach((e10) => {
        e10.pauseBuffering && e10.pauseBuffering();
      }));
    }
    get inFlightFragments() {
      let e10 = { [O.MAIN]: this.streamController.inFlightFrag };
      return this.audioStreamController && (e10[O.AUDIO] = this.audioStreamController.inFlightFrag), this.subtititleStreamController && (e10[O.SUBTITLE] = this.subtititleStreamController.inFlightFrag), e10;
    }
    swapAudioCodec() {
      this.logger.log("swapAudioCodec"), this.streamController.swapAudioCodec();
    }
    recoverMediaError() {
      this.logger.log("recoverMediaError");
      let e10 = this._media, t10 = this.started, i10 = null == e10 ? void 0 : e10.currentTime;
      this.detachMedia(), e10 && (this.attachMedia(e10), t10 && (i10 ? this.startLoad(i10) : this.config.autoStartLoad || this.startLoad()));
    }
    removeLevel(e10) {
      this.levelController.removeLevel(e10);
    }
    get sessionId() {
      let e10 = this._sessionId;
      return e10 || (e10 = this._sessionId = function() {
        try {
          return crypto.randomUUID();
        } catch (e11) {
          try {
            let e12 = URL.createObjectURL(new Blob()), t10 = e12.toString();
            return URL.revokeObjectURL(e12), t10.slice(t10.lastIndexOf("/") + 1);
          } catch (t10) {
            let e12 = (/* @__PURE__ */ new Date()).getTime();
            return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (t11) => {
              let i10 = (e12 + 16 * Math.random()) % 16 | 0;
              return e12 = Math.floor(e12 / 16), ("x" == t11 ? i10 : 3 & i10 | 8).toString(16);
            });
          }
        }
      }()), e10;
    }
    get levels() {
      return this.levelController.levels || [];
    }
    get latestLevelDetails() {
      return this.streamController.getLevelDetails() || null;
    }
    get loadLevelObj() {
      return this.levelController.loadLevelObj;
    }
    get currentLevel() {
      return this.streamController.currentLevel;
    }
    set currentLevel(e10) {
      this.logger.log(`set currentLevel:${e10}`), this.levelController.manualLevel = e10, this.streamController.immediateLevelSwitch();
    }
    get nextLevel() {
      return this.streamController.nextLevel;
    }
    set nextLevel(e10) {
      this.logger.log(`set nextLevel:${e10}`), this.levelController.manualLevel = e10, this.streamController.nextLevelSwitch();
    }
    get loadLevel() {
      return this.levelController.level;
    }
    set loadLevel(e10) {
      this.logger.log(`set loadLevel:${e10}`), this.levelController.manualLevel = e10;
    }
    get nextLoadLevel() {
      return this.levelController.nextLoadLevel;
    }
    set nextLoadLevel(e10) {
      this.levelController.nextLoadLevel = e10;
    }
    get firstLevel() {
      return Math.max(this.levelController.firstLevel, this.minAutoLevel);
    }
    set firstLevel(e10) {
      this.logger.log(`set firstLevel:${e10}`), this.levelController.firstLevel = e10;
    }
    get startLevel() {
      let e10 = this.levelController.startLevel;
      return -1 === e10 && this.abrController.forcedAutoLevel > -1 ? this.abrController.forcedAutoLevel : e10;
    }
    set startLevel(e10) {
      this.logger.log(`set startLevel:${e10}`), -1 !== e10 && (e10 = Math.max(e10, this.minAutoLevel)), this.levelController.startLevel = e10;
    }
    get capLevelToPlayerSize() {
      return this.config.capLevelToPlayerSize;
    }
    set capLevelToPlayerSize(e10) {
      let t10 = this.capLevelController, i10 = !!e10;
      t10 && i10 !== this.config.capLevelToPlayerSize && (i10 ? t10.startCapping() : (t10.stopCapping(), this.autoLevelCapping = -1, this.streamController.nextLevelSwitch()), this.config.capLevelToPlayerSize = i10);
    }
    get autoLevelCapping() {
      return this._autoLevelCapping;
    }
    get bandwidthEstimate() {
      let { bwEstimator: e10 } = this.abrController;
      return e10 ? e10.getEstimate() : 0 / 0;
    }
    set bandwidthEstimate(e10) {
      this.abrController.resetEstimator(e10);
    }
    get abrEwmaDefaultEstimate() {
      let { bwEstimator: e10 } = this.abrController;
      return e10 ? e10.defaultEstimate : 0 / 0;
    }
    get ttfbEstimate() {
      let { bwEstimator: e10 } = this.abrController;
      return e10 ? e10.getEstimateTTFB() : 0 / 0;
    }
    set autoLevelCapping(e10) {
      this._autoLevelCapping !== e10 && (this.logger.log(`set autoLevelCapping:${e10}`), this._autoLevelCapping = e10, this.levelController.checkMaxAutoUpdated());
    }
    get maxHdcpLevel() {
      return this._maxHdcpLevel;
    }
    set maxHdcpLevel(e10) {
      tU.indexOf(e10) > -1 && this._maxHdcpLevel !== e10 && (this._maxHdcpLevel = e10, this.levelController.checkMaxAutoUpdated());
    }
    get autoLevelEnabled() {
      return -1 === this.levelController.manualLevel;
    }
    get manualLevel() {
      return this.levelController.manualLevel;
    }
    get minAutoLevel() {
      let { levels: e10, config: { minAutoBitrate: t10 } } = this;
      if (!e10)
        return 0;
      let i10 = e10.length;
      for (let r10 = 0; r10 < i10; r10++)
        if (e10[r10].maxBitrate >= t10)
          return r10;
      return 0;
    }
    get maxAutoLevel() {
      let e10, { levels: t10, autoLevelCapping: i10, maxHdcpLevel: r10 } = this;
      if (e10 = -1 === i10 && null != t10 && t10.length ? t10.length - 1 : i10, r10)
        for (let i11 = e10; i11--; ) {
          let e11 = t10[i11].attrs["HDCP-LEVEL"];
          if (e11 && e11 <= r10)
            return i11;
        }
      return e10;
    }
    get firstAutoLevel() {
      return this.abrController.firstAutoLevel;
    }
    get nextAutoLevel() {
      return this.abrController.nextAutoLevel;
    }
    set nextAutoLevel(e10) {
      this.abrController.nextAutoLevel = e10;
    }
    get playingDate() {
      return this.streamController.currentProgramDateTime;
    }
    get mainForwardBufferInfo() {
      return this.streamController.getMainFwdBufferInfo();
    }
    get audioForwardBufferInfo() {
      var e10;
      return (null == (e10 = this.audioStreamController) ? void 0 : e10.getFwdBufferInfo()) || null;
    }
    get maxBufferLength() {
      return this.streamController.maxBufferLength;
    }
    setAudioOption(e10) {
      var t10;
      return (null == (t10 = this.audioTrackController) ? void 0 : t10.setAudioOption(e10)) || null;
    }
    setSubtitleOption(e10) {
      var t10;
      return (null == (t10 = this.subtitleTrackController) ? void 0 : t10.setSubtitleOption(e10)) || null;
    }
    get allAudioTracks() {
      let e10 = this.audioTrackController;
      return e10 ? e10.allAudioTracks : [];
    }
    get audioTracks() {
      let e10 = this.audioTrackController;
      return e10 ? e10.audioTracks : [];
    }
    get audioTrack() {
      let e10 = this.audioTrackController;
      return e10 ? e10.audioTrack : -1;
    }
    set audioTrack(e10) {
      let t10 = this.audioTrackController;
      t10 && (t10.audioTrack = e10);
    }
    get nextAudioTrack() {
      var e10, t10;
      return null != (e10 = null == (t10 = this.audioStreamController) ? void 0 : t10.nextAudioTrack) ? e10 : -1;
    }
    set nextAudioTrack(e10) {
      let { audioTrackController: t10 } = this;
      t10 && (t10.nextAudioTrack = e10);
    }
    get allSubtitleTracks() {
      let e10 = this.subtitleTrackController;
      return e10 ? e10.allSubtitleTracks : [];
    }
    get subtitleTracks() {
      let e10 = this.subtitleTrackController;
      return e10 ? e10.subtitleTracks : [];
    }
    get subtitleTrack() {
      let e10 = this.subtitleTrackController;
      return e10 ? e10.subtitleTrack : -1;
    }
    get media() {
      return this._media;
    }
    set subtitleTrack(e10) {
      let t10 = this.subtitleTrackController;
      t10 && (t10.subtitleTrack = e10);
    }
    get subtitleDisplay() {
      let e10 = this.subtitleTrackController;
      return !!e10 && e10.subtitleDisplay;
    }
    set subtitleDisplay(e10) {
      let t10 = this.subtitleTrackController;
      t10 && (t10.subtitleDisplay = e10);
    }
    get lowLatencyMode() {
      return this.config.lowLatencyMode;
    }
    set lowLatencyMode(e10) {
      this.config.lowLatencyMode = e10;
    }
    get liveSyncPosition() {
      var e10, t10;
      return null != (e10 = null == (t10 = this.latencyController) ? void 0 : t10.liveSyncPosition) ? e10 : null;
    }
    get latency() {
      var e10;
      return (null == (e10 = this.latencyController) ? void 0 : e10.latency) || 0;
    }
    get maxLatency() {
      var e10;
      return (null == (e10 = this.latencyController) ? void 0 : e10.maxLatency) || 0;
    }
    get targetLatency() {
      var e10;
      return (null == (e10 = this.latencyController) ? void 0 : e10.targetLatency) || null;
    }
    set targetLatency(e10) {
      this.latencyController && (this.latencyController.targetLatency = e10);
    }
    get drift() {
      var e10;
      return (null == (e10 = this.latencyController) ? void 0 : e10.drift) || null;
    }
    get forceStartLoad() {
      return this.streamController.forceStartLoad;
    }
    get pathways() {
      return this.levelController.pathways;
    }
    get pathwayPriority() {
      return this.levelController.pathwayPriority;
    }
    set pathwayPriority(e10) {
      this.levelController.pathwayPriority = e10;
    }
    get bufferedToEnd() {
      var e10;
      return !!(null != (e10 = this.bufferController) && e10.bufferedToEnd);
    }
    get interstitialsManager() {
      return null;
    }
    get iframeVariants() {
      return this.levelController.iframeVariants || [];
    }
    createIFramePlayer(e10) {
      return null;
    }
    createImageIFramePlayer(e10) {
      return null;
    }
    getMediaDecodingInfo(e10) {
      let t10 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.allAudioTracks, i10 = tq(t10);
      return ed.getMediaDecodingInfoPromise(e10, i10, navigator.mediaCapabilities);
    }
  }
  sX.defaultConfig = void 0, ed.KeySystemFormats, ed.KeySystems, ed.SubtitleStreamController, ed.TimelineController, ed.requestMediaKeySystemAccess, i.d(t, { default: () => sX });
} }]);
