/* Handzeichen: ein Strich, ein Punkt, ein Foto.
   Jede Seite bringt Platzhalter in ihrer Technik mit (data-technik am <html>).
   Eigene Zeichen kommen vom Stilvergleich (index.html) per Nachricht oder aus
   dem Browserspeicher. Es sind PNG mit Transparenz; die Farbe gibt die Seite. */
var HAND = (function(){
  var w = document.documentElement, t = w.dataset.technik, rufe = [];
  var VORGABE = {
    stift:  {strich:'hand/strich-stift.png',  punkt:'hand/punkt-stift.png'},
    schnitt:{strich:'hand/strich-schnitt.png',punkt:'hand/punkt-schnitt.png'},
    tinte:  {strich:'hand/strich-tinte.png',  punkt:'hand/punkt-tinte.png'},
    druck:  {strich:'hand/strich-druck.png',  punkt:'hand/punkt-druck.png'}
  }[t];
  var lauf = 0, ich = {strich:null, punkt:null, foto:null, eigen:{}, bei:function(f){ rufe.push(f); if(ich.bereit) f(ich); }};
  function quelle(src){ if(src.slice(0,5) === 'data:') return Promise.resolve(src);
    return fetch(src).then(function(a){ if(!a.ok) throw 0; return a.blob(); }).then(function(b){ return new Promise(function(ok, weh){ var l = new FileReader(); l.onload = function(){ ok(l.result); }; l.onerror = weh; l.readAsDataURL(b); }); }).catch(function(){ return new URL(src, location.href).href; }); }
  function lade(src){ return quelle(src).then(bild); }
  function bild(src){ return new Promise(function(ok){ var i = new Image(); i.onload = function(){ ok(i); }; i.onerror = function(){ ok(null); }; i.src = src; }); }
  ich.setzen = function(neu){
    ich.eigen = neu || {}; var nr = ++lauf;
    return Promise.all([lade(ich.eigen.strich || VORGABE.strich), lade(ich.eigen.punkt || VORGABE.punkt), ich.eigen.foto ? lade(ich.eigen.foto) : null]).then(function(b){
      if(nr !== lauf) return;
      ['strich','punkt','foto'].forEach(function(n,k){
        ich[n] = b[k];
        w.style.setProperty('--' + n, b[k] ? 'url("' + b[k].src + '")' : 'none');
        if(b[k]) w.style.setProperty('--' + n + '-r', (b[k].width / b[k].height).toFixed(4));
      });
      w.classList.toggle('hat-foto', !!b[2]); w.classList.toggle('eigener-punkt', !!ich.eigen.punkt);
      ich.bereit = true; rufe.forEach(function(f){ f(ich); });
    });
  };
  addEventListener('message', function(e){ if(e.data && e.data.hand) ich.setzen(e.data.hand); });
  var gemerkt = null; try{ gemerkt = JSON.parse(localStorage.getItem('qs-hand')); }catch(e){}
  addEventListener('DOMContentLoaded', function(){
    document.querySelectorAll('[data-maske]').forEach(function(e){ quelle(e.dataset.maske).then(function(u){ e.style.setProperty('--b', 'url("'+u+'")'); }); });
    ich.setzen(gemerkt).then(function(){ w.classList.add('da'); });
    if(parent !== window) parent.postMessage({bereit:t}, '*');
  });
  return ich;
})();
var RUHIG = matchMedia('(prefers-reduced-motion: reduce)').matches;
