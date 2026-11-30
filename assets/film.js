/* Hintergrundfilme — Materialien, die auf die Maus reagieren.

   Jeder Bereich mit <video class="film"> bekommt:
   · Licht unter dem Zeiger: das Material ist überall leise sichtbar,
     unter dem Mauszeiger klar (CSS-Maske über --mx / --my / --r).
   · Es „wacht auf“: beim Hovern wird der Film schneller, kräftiger und
     weicht dem Zeiger leicht aus (Tiefe). Über Links, Knöpfen und Karten
     noch etwas mehr.
   · Ruhe, wenn man nicht hinsieht: lädt erst in Sichtweite, pausiert
     außerhalb und im Hintergrund-Tab.
   „Bewegung reduzieren“ → Standbild. Datensparmodus → gar nichts.
   Alles vom eigenen Server. */
(function () {
  var filme = [].slice.call(document.querySelectorAll('video.film'));
  if (!filme.length) return;

  var sanft = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var sparen = navigator.connection && navigator.connection.saveData;
  var maus = matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (sanft || sparen || !('IntersectionObserver' in window)) {
    if (!sparen) filme.forEach(function (v) {
      if (v.dataset.poster) { v.poster = v.dataset.poster; v.classList.add('laeuft'); }
    });
    return;
  }

  /* ── Laden und Abspielen ─────────────────────────────── */
  function laden(v) {
    if (v.dataset.geladen) return;
    v.dataset.geladen = '1';
    v.src = v.dataset.src;
    v.addEventListener('playing', function () { v.classList.add('laeuft'); }, { once: true });
  }

  var vorlauf = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { laden(e.target); vorlauf.unobserve(e.target); } });
  }, { rootMargin: '100% 0px' });

  var sicht = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) { laden(v); var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      else v.pause();
    });
  }, { threshold: 0.05 });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) filme.forEach(function (v) { v.pause(); });
  });

  /* ── Reaktion auf den Zeiger ─────────────────────────── */
  var RUHE = 0.55;      // Tempo ohne Hover
  var WACH = 1.0;       // Tempo beim Hovern
  var AKTIV = 'a,button,.knopf,[role="button"],article,li,label,input,select,textarea,summary';

  var zustaende = filme.map(function (v) {
    var bereich = v.parentElement;
    var z = {
      v: v, b: bereich,
      x: 50, y: 50, zx: 50, zy: 50,   // Zeiger in %, aktuell und Ziel
      n: 0, zn: 0                      // Nähe 0..1(+), aktuell und Ziel
    };
    if (maus) {
      bereich.addEventListener('pointermove', function (e) {
        var r = bereich.getBoundingClientRect();
        z.zx = (e.clientX - r.left) / r.width * 100;
        z.zy = (e.clientY - r.top) / r.height * 100;
        z.zn = e.target.closest && e.target.closest(AKTIV) ? 1.35 : 1;
        wecken();
      });
      bereich.addEventListener('pointerleave', function () { z.zn = 0; wecken(); });
    } else {
      z.zn = z.n = 0.35;   // Touch: ruhig, mittig, etwas sichtbar
    }
    setzen(z);
    return z;
  });

  function setzen(z) {
    var s = z.b.style;
    s.setProperty('--mx', z.x.toFixed(2) + '%');
    s.setProperty('--my', z.y.toFixed(2) + '%');
    s.setProperty('--nah', z.n.toFixed(3));
    s.setProperty('--dx', ((50 - z.x) * 0.18).toFixed(2) + 'px');
    s.setProperty('--dy', ((50 - z.y) * 0.12).toFixed(2) + 'px');
    var tempo = RUHE + (WACH - RUHE) * Math.min(z.n, 1.35);
    if (Math.abs(z.v.playbackRate - tempo) > 0.01) z.v.playbackRate = tempo;
  }

  var laeuft = false;
  function wecken() { if (!laeuft) { laeuft = true; requestAnimationFrame(schritt); } }

  function schritt() {
    var unruhig = false;
    zustaende.forEach(function (z) {
      var dx = z.zx - z.x, dy = z.zy - z.y, dn = z.zn - z.n;
      if (Math.abs(dx) + Math.abs(dy) + Math.abs(dn) < 0.02) return;
      z.x += dx * 0.12; z.y += dy * 0.12; z.n += dn * 0.06;   // Material ist träge
      setzen(z);
      unruhig = true;
    });
    if (unruhig) requestAnimationFrame(schritt); else laeuft = false;
  }

  filme.forEach(function (v) { v.muted = true; vorlauf.observe(v); sicht.observe(v); });
})();
