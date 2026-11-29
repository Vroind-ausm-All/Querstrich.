/* Hintergrundfilme: laden erst, wenn der Bereich in Sichtweite kommt,
   laufen nur, solange er sichtbar ist, und bleiben ganz aus bei
   „Bewegung reduzieren“ oder aktivem Datensparmodus. Alles vom eigenen Server. */
(function () {
  var filme = document.querySelectorAll('video.film');
  if (!filme.length) return;

  var sanft = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var sparen = navigator.connection && navigator.connection.saveData;
  if (sanft || sparen || !('IntersectionObserver' in window)) {
    // Statt Bewegung ein ruhiges Standbild.
    filme.forEach(function (v) {
      if (v.dataset.poster) { v.poster = v.dataset.poster; v.classList.add('laeuft'); }
    });
    return;
  }

  function laden(v) {
    if (v.dataset.geladen) return;
    v.dataset.geladen = '1';
    v.src = v.dataset.src;
    v.addEventListener('playing', function () { v.classList.add('laeuft'); }, { once: true });
  }

  // Vorlauf: eine Bildschirmhöhe vorher laden, damit der Film schon da ist.
  var vorlauf = new IntersectionObserver(function (eintraege) {
    eintraege.forEach(function (e) {
      if (e.isIntersecting) { laden(e.target); vorlauf.unobserve(e.target); }
    });
  }, { rootMargin: '100% 0px' });

  var sicht = new IntersectionObserver(function (eintraege) {
    eintraege.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) {
        laden(v);
        var p = v.play();
        if (p && p.catch) p.catch(function () {});
      } else {
        v.pause();
      }
    });
  }, { threshold: 0.05 });

  filme.forEach(function (v) {
    v.muted = true;
    vorlauf.observe(v);
    sicht.observe(v);
  });

  // Im Hintergrund-Tab nichts abspielen.
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) filme.forEach(function (v) { v.pause(); });
  });
})();
