/* Setzkasten: Jeder Buchstabe hat seinen Druckstein. Alle Steine bestehen aus
   zwei handgemachten Zeichen, assets/hand/strich.webp und assets/hand/punkt.webp.
   Wer diese beiden Dateien ersetzt, druckt die ganze Website neu.

   <canvas data-wand="Firmenname">            Wand aus Steinen, setzt sich aus dem Namen
   <canvas data-stein="A">                    ein einzelner Stein
   data-feld="7"                              Spalten der Wand auf breiten Flächen
   data-gang="a"                              nur der erste (a) oder zweite (b) Druckgang
   <button data-film><video><img druck>       kurzer Clip hinter seinem Zweifarbdruck
   data-blind                                 blass vorgeprägt, bis stempeln() ihn druckt  */
window.Druck = (function(){
  'use strict';
  var wurzel = document.documentElement, ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var basis = (document.currentScript && document.currentScript.src || '').replace(/druck\.js.*$/, '') + 'hand/';
  var strich, punkt, waende = [], steine = [], lager = {}, bereit = false;
  function dunkel(){ return wurzel.dataset.thema === 'dunkel'; }
  function farben(){
    var s = getComputedStyle(wurzel), f = function(n){ return s.getPropertyValue(n).trim(); };
    return [f('--petrol'), f('--rot'), f('--gelb')];
  }

  /* ── Zwölf Formen. a und b sind die beiden Druckgänge ── */
  function S(g,s,x,y,w,l,d){ g.save(); g.translate(x*s,y*s); g.rotate(w); g.drawImage(strich,-l*s/2,-d*s/2,l*s,d*s); g.restore(); }
  function P(g,s,x,y,d){ g.drawImage(punkt,(x-d/2)*s,(y-d/2)*s,d*s,d*s); }
  function F(g,s,y0,y1){ var n = 3, h = (y1-y0)/n; for(var i=0;i<n;i++) S(g,s,0,y0+h*(i+.5),i%2?Math.PI:0,1.22,h*1.34); }
  function weg(g,f){ g.globalCompositeOperation = 'destination-out'; f(); g.globalCompositeOperation = 'source-over'; }
  var Q = Math.PI/4, FORMEN = [
    {a:function(g,s){ S(g,s,0,0,-Q,1.7,.36); },                                      b:function(g,s){ P(g,s,.2,.2,.5); }},
    {a:function(g,s){ P(g,s,-.5,.5,1.94); },                                         b:function(g,s){ P(g,s,-.5,.5,.98); }},
    {a:function(g,s){ S(g,s,0,0,0,1.24,.36); },                                      b:function(g,s){ S(g,s,0,0,Math.PI/2,1.24,.36); }},
    {a:function(g,s){ P(g,s,-.17,0,.64); },                                          b:function(g,s){ P(g,s,.17,0,.64); }},
    {a:function(g,s){ F(g,s,-.5,.5); weg(g,function(){ P(g,s,0,0,.66); }); },        b:function(g,s){ P(g,s,0,0,.34); }},
    {a:function(g,s){ for(var i=-1;i<2;i++) S(g,s,0,i*.335,i?Math.PI:0,1.24,.225); }, b:function(g,s){ P(g,s,0,0,.56); }},
    {a:function(g,s){ P(g,s,-.5,0,.98); },                                           b:function(g,s){ P(g,s,.5,0,.98); }},
    {a:function(g,s){ F(g,s,0,.5); },                                                b:function(g,s){ P(g,s,0,0,.74); }},
    {a:function(g,s){ for(var i=-1;i<2;i++) S(g,s,i*.36,i*.36,-Q,2,.24); },          b:function(g,s){ P(g,s,-.5,-.5,.9); }},
    {a:function(g,s){ [-1,1].forEach(function(x){ [-1,1].forEach(function(y){ P(g,s,x*.25,y*.25,.4); }); }); }, b:function(g,s){ S(g,s,0,0,-Q,1.7,.17); }},
    {a:function(g,s){ F(g,s,-.5,.5); },                                              b:function(g,s){ P(g,s,.5,-.5,1.5); }},
    {a:function(g,s){ P(g,s,0,0,.88); },                                             b:function(g,s){ S(g,s,0,0,0,1.24,.2); }}
  ];
  var PAARE = [[0,1],[1,2],[2,0],[1,0],[0,2],[2,1]];

  /* Buchstabe → Form und Drehung. Ein A ist immer derselbe Stein. */
  function stein(z){ var c = z.toLowerCase().normalize('NFD').charCodeAt(0), n = c >= 97 && c <= 122 ? c-97 : 26+c%10; return {form:(n*5+4)%12, dreh:(n/3|0)%4}; }
  function saat(t){ var h = 2166136261; for(var i=0;i<t.length;i++) h = Math.imul(h^t.charCodeAt(i), 16777619); return function(){ h = Math.imul(h^(h>>>15), 2246822507); h = Math.imul(h^(h>>>13), 3266489909); return ((h ^= h>>>16)>>>0)/4294967296; }; }

  function platte(form, gang, px, farbe){
    var k = form+gang+px+farbe; if(lager[k]) return lager[k];
    var c = document.createElement('canvas'); c.width = c.height = px; var g = c.getContext('2d');
    g.save(); g.translate(px/2,px/2); FORMEN[form][gang](g,px); g.restore();
    g.globalCompositeOperation = 'source-in'; g.fillStyle = farbe; g.fillRect(0,0,px,px);
    return lager[k] = c;
  }
  var weich = function(t){ return t<=0?0:t>=1?1:1-Math.pow(1-t,3); };
  /* Druckt einen Stein. t: Millisekunden seit dem Anlegen, vx/vy: Versatz des zweiten Gangs */
  function drucken(g, k, x, y, px, F, t, vx, vy, mischen){
    [['a',0,0,0],['b',110,vx,vy]].forEach(function(p){
      if(k.nur && k.nur !== p[0]) return;
      var u = weich((t-(k.nur ? 0 : p[1]))/240); if(!u) return;
      var bild = platte(k.form, p[0], px, F[PAARE[k.paar][p[0]==='a'?0:1]]), z = 1+(1-u)*.14;
      g.save(); g.beginPath(); g.rect(x,y,px,px); g.clip(); g.globalCompositeOperation = mischen; g.globalAlpha = u;
      g.translate(x+px/2+p[2], y+px/2+p[3]); g.rotate(k.dreh*Math.PI/2); g.scale(z,z); g.drawImage(bild,-px/2,-px/2); g.restore();
    });
  }
  function mischung(){ return dunkel() ? 'screen' : 'multiply'; }

  /* ── Wand ── */
  function setzen(name, sp, zl){
    var n = name.replace(/[^\p{L}\d]/gu,'') || 'querstrich', z = saat(n.toLowerCase()), belegt = [], feld = [], i = 0;
    for(var y=0;y<zl;y++) for(var x=0;x<sp;x++){
      if(belegt[y*sp+x]) continue;
      var erster = i%n.length === 0, w = z(), g = (erster || w<.13) && x+1<sp && y+1<zl && !belegt[y*sp+x+1] ? 2 : 1;
      if(erster && i===0 && sp>=5 && zl>=5) g = 3;
      for(var j=0;j<g;j++) for(var k=0;k<g;k++) belegt[(y+j)*sp+x+k] = 1;
      var s = stein(n[i%n.length]); feld.push({x:x,y:y,g:g,form:s.form,dreh:s.dreh,paar:z()*6|0,t:0}); i++;
    }
    return feld;
  }
  function Wand(c){
    var w = {c:c, name:c.dataset.wand, sicht:false, vx:0, vy:0, laeuft:false}, g = c.getContext('2d');
    w.neu = function(anlegen){
      var r = c.getBoundingClientRect(); if(r.width<4 || r.height<4 || !bereit) return;
      var d = Math.min(2, devicePixelRatio||1), W = Math.round(r.width*d), H = Math.round(r.height*d), sp = +c.dataset.feld || 6;
      if(r.width < 460) sp = Math.min(sp, +c.dataset.feldKlein || 5);
      w.d = d; w.px = Math.ceil(W/sp); w.zl = Math.ceil(H/w.px); if(c.width!==W||c.height!==H){ c.width=W; c.height=H; }
      w.sp = sp; w.feld = setzen(w.name, sp, w.zl); var jetzt = performance.now();
      w.feld.forEach(function(k){ k.t = anlegen && !ruhig ? jetzt + (k.x+k.y)*46 : -1e4; }); w.los();
    };
    w.bild = function(jetzt){
      var F = farben(), M = mischung(), offen = false; g.clearRect(0,0,c.width,c.height);
      w.feld.forEach(function(k){ var t = jetzt-k.t; if(t<420) offen = true; drucken(g,k,k.x*w.px,k.y*w.px,w.px*k.g,F,t,w.vx*w.d,w.vy*w.d,M); });
      return offen;
    };
    w.los = function(){ if(w.laeuft || !w.feld) return; w.laeuft = true; requestAnimationFrame(function takt(t){ if(w.bild(Math.max(t,performance.now())) && w.sicht!==0) requestAnimationFrame(takt); else w.laeuft = false; }); };
    w.anstossen = function(k){ if(performance.now()-k.t < 380) return; k.dreh = (k.dreh+1)%4; k.paar = (k.paar+1)%6; k.t = performance.now(); w.los(); };
    w.setze = function(n){ w.name = n || 'querstrich'; w.neu(true); };
    if(!ruhig){
      c.addEventListener('pointermove', function(e){ if(!w.feld) return; var r = c.getBoundingClientRect(), x = (e.clientX-r.left)*w.d/w.px|0, y = (e.clientY-r.top)*w.d/w.px|0;
        var k = w.feld.filter(function(q){ return x>=q.x&&x<q.x+q.g&&y>=q.y&&y<q.y+q.g; })[0]; if(k && k!==w.letzter){ w.letzter = k; w.anstossen(k); } });
      c.addEventListener('pointerleave', function(){ w.letzter = null; });
    }
    if('ResizeObserver' in window) new ResizeObserver(function(){ var r = c.getBoundingClientRect(); if(w.breit !== Math.round(r.width)+'/'+Math.round(r.height)){ w.breit = Math.round(r.width)+'/'+Math.round(r.height); w.neu(!w.war); w.war = true; } }).observe(c);
    waende.push(w); c.wand = w; return w;
  }

  /* ── Einzelner Stein. data-blind: noch nicht eingefärbt ── */
  function Stein(c){
    var w = {c:c, t:-1e4, blind:'blind' in c.dataset}, g = c.getContext('2d');
    w.male = function(){ if(!bereit) return; var r = c.getBoundingClientRect(); if(r.width<2) return; var d = Math.min(2,devicePixelRatio||1), px = Math.round(r.width*d); if(c.width!==px){ c.width = c.height = px; }
      var s = stein(c.dataset.stein), k = {form:s.form, dreh:s.dreh, paar:+(c.dataset.paar||0), nur:c.dataset.gang}, F = farben(), t = performance.now()-w.t; g.clearRect(0,0,px,px); if(!w.blind) drucken(g,k,0,0,px,F,t,px*.012,-px*.008,mischung()); c.style.opacity = ''; if(w.blind){ drucken(g,k,0,0,px,[F[0],F[0],F[0]],1e4,0,0,mischung()); c.style.opacity = .16; } if(t<420) requestAnimationFrame(w.male); };
    w.stempeln = function(){ w.blind = false; w.t = ruhig ? -1e4 : performance.now(); w.male(); };
    w.loesen = function(){ w.blind = true; w.t = -1e4; w.male(); };
    if('ResizeObserver' in window) new ResizeObserver(w.male).observe(c);
    steine.push(w); c.stein = w; return w;
  }

  /* Am Telefon übernimmt das Scrollen, was am Rechner die Maus macht:
     Der zweite Druckgang verschiebt sich, und Stein für Stein wird neu gedruckt. */
  function titel(){ return document.querySelector('.satz'); }
  var ohneMaus = matchMedia('(hover: none)').matches, stand = 0, dran = false;
  if(!ruhig) addEventListener('scroll', function(){ if(dran) return; dran = true; requestAnimationFrame(function(){ dran = false; var y = scrollY, h = Math.abs(y-stand) > 64;
    waende.forEach(function(w){ if(!w.feld) return; var r = w.c.getBoundingClientRect(); if(r.bottom<0||r.top>innerHeight) return; var m = (r.top+r.height/2-innerHeight/2)/innerHeight; w.vx = m*9; w.vy = -m*5; if(ohneMaus && h){ var n = w.feld.length; w.anstossen(w.feld[(y/64|0)*7%n]); w.anstossen(w.feld[(y/64|0)*11%n]); } w.los(); }); if(h) stand = y; }); }, {passive:true});
  if(!ruhig && !ohneMaus) addEventListener('pointermove', function(e){ var t = titel(); if(!t || scrollY > innerHeight) return; t.style.setProperty('--mx', (e.clientX/innerWidth-.5).toFixed(3)); t.style.setProperty('--my', (e.clientY/innerHeight-.5).toFixed(3)); }, {passive:true});
  if(!ruhig) addEventListener('scroll', function(){ var t = titel(); if(t && scrollY < innerHeight*1.2) t.style.setProperty('--sy', Math.min(1, scrollY/innerHeight).toFixed(4)); }, {passive:true});

  /* ── Film: Zweifarbdruck vor einem kurzen Clip. Beim Scrollen gibt die Kante den
     Film frei, am Rechner holt eine Lupe den Druck zurück. Geladen und abgespielt
     wird nur, was im Bild ist. Ein Klick hält an. ── */
  var filme = [], filmDran = false, sparen = ruhig || !!(navigator.connection && navigator.connection.saveData);
  function Film(k){
    var v = k.querySelector('video'), wort = k.querySelector('.nur-sr span'), halt = sparen, da = false;
    v.muted = true;
    function stellen(){ k.classList.toggle('steht', halt); wort.textContent = halt ? 'Film abspielen:' : 'Film anhalten:';
      if(da && !halt){ var p = v.play(); if(p) p.catch(function(e){ if(e.name === 'NotAllowedError'){ halt = true; stellen(); } }); } else v.pause(); }
    k.takt = function(){ var r = k.getBoundingClientRect(); if(r.bottom < 0 || r.top > innerHeight) return;
      k.auf = ruhig ? 1 : Math.max(0, Math.min(1, (innerHeight*.96 - r.top - Math.min(r.height, innerHeight)/2)/(innerHeight*.4))); k.style.setProperty('--auf', k.auf.toFixed(4)); };
    k.addEventListener('click', function(){ halt = !halt; stellen(); });
    k.addEventListener('pointermove', function(e){ if(e.pointerType !== 'mouse' || k.auf < 1) return k.classList.remove('lupe'); var r = k.getBoundingClientRect(); k.classList.add('lupe');
      k.style.setProperty('--lx', (e.clientX-r.left)+'px'); k.style.setProperty('--ly', (e.clientY-r.top)+'px'); k.style.setProperty('--lr', Math.max(60, Math.min(120, r.width*.13))+'px'); });
    k.addEventListener('pointerleave', function(){ k.classList.remove('lupe'); });
    new IntersectionObserver(function(e){ da = e[e.length-1].isIntersecting; stellen(); }, {threshold:.2}).observe(k);
    stellen(); k.takt();
  }
  function filmTakt(){ if(filmDran) return; filmDran = true; requestAnimationFrame(function(){ filmDran = false; filme.forEach(function(k){ k.takt(); }); }); }
  addEventListener('scroll', filmTakt, {passive:true}); addEventListener('resize', filmTakt);

  function alles(){ lager = {}; waende.forEach(function(w){ w.neu(false); }); steine.forEach(function(s){ s.male(); }); }
  new MutationObserver(alles).observe(wurzel, {attributes:true, attributeFilter:['data-thema']});

  function lade(src){ return new Promise(function(ok,weh){ var i = new Image(); i.onload = function(){ ok(i); }; i.onerror = weh; i.src = src; }); }
  function zeichen(s, p){
    return Promise.all([lade(s||basis+'strich.webp'), lade(p||basis+'punkt.webp')]).then(function(b){ strich = b[0]; punkt = b[1]; var war = bereit; bereit = true; lager = {}; waende.forEach(function(w){ w.neu(true); w.war = true; }); steine.forEach(function(x){ x.male(); });
      if(war){ wurzel.style.setProperty('--strich','url("'+strich.src+'")'); wurzel.style.setProperty('--punkt','url("'+punkt.src+'")'); wurzel.style.setProperty('--strich-r', strich.width/strich.height); } });
  }
  function suchen(e){ [].forEach.call((e||document).querySelectorAll('canvas[data-wand]'), function(c){ if(!c.wand) Wand(c); }); [].forEach.call((e||document).querySelectorAll('canvas[data-stein]'), function(c){ if(!c.stein) Stein(c); }); steine = steine.filter(function(s){ return s.c.isConnected; }); steine.forEach(function(s){ s.male(); }); }

  /* Plakat zum Mitnehmen: Name, Wand und Absender auf einem Blatt */
  function plakat(name){
    var W = 1600, H = 2000, r = 100, c = document.createElement('canvas'), g = c.getContext('2d'), F = farben(), s = getComputedStyle(wurzel); c.width = W; c.height = H;
    g.fillStyle = s.getPropertyValue('--papier'); g.fillRect(0,0,W,H); var px = (W-2*r)/7, w = document.createElement('canvas'); w.width = W-2*r; w.height = px*7; var q = w.getContext('2d');
    setzen(name,7,7).forEach(function(k){ drucken(q,k,k.x*px,k.y*px,Math.round(px*k.g),F,1e4,4,-3,mischung()); }); g.globalCompositeOperation = mischung(); g.drawImage(w,r,r); g.globalCompositeOperation = 'source-over';
    g.fillStyle = s.getPropertyValue('--tinte'); g.textBaseline = 'alphabetic'; var gr = 190; do{ gr -= 4; g.font = gr+'px "Special Gothic Expanded One"'; }while(g.measureText(name).width > W-2*r && gr > 40);
    g.fillText(name, r-gr*.04, 1735); g.font = '600 38px "Familjen Grotesk"'; g.fillText('Gesetzt aus einem Strich und einem Punkt.', r, 1890); g.textAlign = 'right'; g.fillText('querstrich', W-r, 1890); return c;
  }
  function start(){ suchen(); filme = [].slice.call(document.querySelectorAll('[data-film]')); filme.forEach(Film); zeichen().catch(function(){}); lade(basis+'korn.webp').then(masken, function(){}); }
  /* Browser verweigern Masken aus fremder Herkunft, auch beim Öffnen per Doppelklick
     (file://). Der maskierte Text wäre dann unsichtbar. Deshalb erst prüfen. */
  function masken(bild){
    var g = document.createElement('canvas').getContext('2d'); g.drawImage(bild,0,0);
    try{ g.getImageData(0,0,1,1); wurzel.classList.add('korn'); }catch(e){ wurzel.classList.add('ohne-masken'); }
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  return {suchen:suchen, zeichen:zeichen, plakat:plakat, waende:waende};
})();
