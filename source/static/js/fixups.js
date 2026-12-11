(function () {
  var KNOWN = { 'aspect-square': 1, 'aspect-video': 16 / 9 };
  function ratioOf(el) {
    var c = el.className;
    if (typeof c !== 'string') c = el.getAttribute('class') || '';
    var m = c.match(/aspect-\[?(\d+(?:\.\d+)?)(?:\/(\d+(?:\.\d+)?))?\]?/);
    if (m) return m[2] ? (+m[1] / +m[2]) : +m[1];
    for (var k in KNOWN) if (c.indexOf(k) > -1) return KNOWN[k];
    return 0;
  }
  function fix() {
    var els = document.querySelectorAll('[class*="aspect"]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i], r = ratioOf(el);
      if (!r || el.closest('[data-open],[data-opening]')) continue;
      var w = el.clientWidth;
      if (w > 0 && el.clientHeight < Math.max(2, w / r * 0.5)) {
        el.style.height = Math.round(w / r) + 'px';
      }
    }
  }
  setInterval(fix, 1000);
  document.addEventListener('DOMContentLoaded', function () {
    fix(); setTimeout(fix, 1500);
  });
})();
(function () {
  try {
    var K = 'aiostreams-web-interface-rail-names';
    if (!localStorage.getItem(K)) localStorage.setItem(K, JSON.stringify('always'));
  } catch (e) {}
})();

(function () {
  function fixAspect() {
    var els = document.querySelectorAll('.aspect-video,.aspect-square');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.closest('[data-open],[data-opening]')) continue;
      var w = el.offsetWidth;
      if (!w) { el.style.height = ''; el.__aspectH = 0; continue; }
      var want = Math.round((el.classList.contains('aspect-square') ? w : w * 9 / 16) * 100) / 100;
      if (el.__aspectH !== want) {
        el.__aspectH = want;
        el.style.height = want + 'px';
      }
    }
  }
  setInterval(fixAspect, 150);
})();
(function () {
  try {
    ['cards', 'hero', 'item'].forEach(function (c) {
      localStorage.setItem('aiostreams-web-interface-trailers-' + c, 'false');
    });
  } catch (e) {}
})();

(function(){
  var el=null, origTop=null, scheduled=false;
  function findEl(){
    var e=document.querySelector('div[class*="grid-cols-[240px,1fr]"] > [data-sticky]');
    if(e!==el){el=e;origTop=null;}
    return el;
  }
  function apply(){
    scheduled=false;
    if(!findEl())return;
    if(origTop==null)origTop=el.getBoundingClientRect().top+window.scrollY;
    var par=el.parentElement;
    var parBottom=par?par.getBoundingClientRect().bottom+window.scrollY:1e9;
    var ty=Math.max(0,window.scrollY-origTop+24);
    var maxTy=parBottom-origTop-el.offsetHeight;
    if(maxTy<0)maxTy=0;
    if(ty>maxTy)ty=maxTy;
    el.style.transform=ty>0?'translateY('+Math.round(ty)+'px)':'';
  }
  window.addEventListener('scroll',function(){if(!scheduled){scheduled=true;requestAnimationFrame(apply);}},{passive:true});
  setInterval(apply,500);
})();
(function () {
  try {
    var dbi = window.indexedDB;
    if (!dbi || !dbi.webkitGetDatabaseNames) return;
    var q = function (cb) {
      try {
        if (window.webkitStorageInfo && webkitStorageInfo.queryUsageAndQuota)
          return webkitStorageInfo.queryUsageAndQuota(webkitStorageInfo.TEMPORARY, function (u, qo) { cb(u, qo); });
        if (navigator.webkitTemporaryStorage && navigator.webkitTemporaryStorage.queryUsageAndQuota)
          return navigator.webkitTemporaryStorage.queryUsageAndQuota(function (u, qo) { cb(u, qo); });
      } catch (e) {}
      cb(-1, -1);
    };
    q(function (used, quota) {
      var over = used >= 64 * 1024 * 1024 || (quota > 0 && used >= quota * 0.85);
      if (!over || used < 0) return;
      try { localStorage.setItem('aio-idb-purge', String(Date.now())); } catch (e) {}
      var r = dbi.webkitGetDatabaseNames();
      r.onsuccess = function (e) {
        var names = e.target.result || [];
        for (var i = 0; i < names.length; i++) {
          try { dbi.deleteDatabase(names[i]); } catch (x) {}
        }
      };
    });
  } catch (e) {}
})();
