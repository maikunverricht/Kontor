/* ═══ Werkbank-Himmel · eine Quelle für Kontor und alle Werkzeuge (seit 23.12.2026) ═══
   Fotografischer Himmel im Kopfband, passend zur Tageszeit. Einbinden mit einer Zeile vor </head>:
     <script src="../Kontor/himmel/himmel.js" defer></script>
   Drei Fälle:
   1. Kontor selbst (html[data-himmel-traeger]): legt den Himmel in .bg, Stil steht im Kontor.
   2. Werkzeug im Kontor: Grund wird durchsichtig, der Himmel des Kontors läuft dahinter weiter.
   3. Werkzeug allein: bekommt denselben Himmel im eigenen Kopfband.
   Fehlt diese Datei (Werkzeug lokal geöffnet), bleibt der helle Verlauf des Werkzeugs stehen. */
(function(){
  'use strict';
  var root = document.documentElement, quelle = document.currentScript && document.currentScript.src || '';
  var DUNKEL = { tag:1, abend:1, nacht:1 };                          // Bilder, auf denen Schrift hell sein muss

  /* Sonnenauf- und -untergang grob für Mitteldeutschland (51° N) nach Jahreszeit berechnet.
     Morgen: rund um Sonnenaufgang, Abend: rund um Sonnenuntergang, dazwischen Tag, sonst Nacht. */
  function phase(d){
    var start = new Date(d.getFullYear(), 0, 0), tag = Math.floor((d - start) / 864e5);
    var laenge = 12.2 + 4.3 * Math.sin(2 * Math.PI * (tag - 80) / 365);   // Taglänge in Stunden
    var mittag = 12.25 + (-d.getTimezoneOffset() / 60 - 1);              // Sonnenmittag in Ortszeit (Sommerzeit berücksichtigt)
    var auf = mittag - laenge / 2, unter = mittag + laenge / 2, h = d.getHours() + d.getMinutes() / 60;
    if (h < auf - 0.75 || h >= unter + 0.9) return 'nacht';
    if (h < auf + 1.5) return 'morgen';
    if (h >= unter - 1.25) return 'abend';
    return 'tag';
  }
  function merken(p){
    if (DUNKEL[p]) root.setAttribute('data-himmel-dunkel', ''); else root.removeAttribute('data-himmel-dunkel');
    root.setAttribute('data-himmel', p);
  }
  function stil(css){ var s = document.createElement('style'); s.id = 'wb-himmel-stil'; s.textContent = css; document.head.appendChild(s); }

  var HELL = '{color:#F4F7FB!important;text-shadow:0 1px 12px rgba(0,10,30,.35)}';
  /* Gilt im Kontor und allein: Flächen, die direkt auf dem Himmel liegen, sind deckend. */
  var GEMEINSAM =
    'html .wbl-band.wbl-still{background:color-mix(in srgb,#E0A21F 13%,var(--k-karte,#fff))!important}'
  + 'html .wrap .kopf{align-items:center}html .kopf+.unter{max-width:none;margin:12px 0 14px;padding:12px 16px;border-radius:14px;background:var(--k-karte,#fff)}'
  /* Stempeluhr: Marken im Kopf deckend, Inhalt beginnt unter dem Kopf */
  + 'html .nav .pill,html .nav .filechip,html .nav .warnbanner{background-color:var(--k-karte,#fff)}'
  + 'html[data-theme="light"] .nav .pill.bereich{color:#8A5A00!important}'
  /* Prozessbuch und Contribution am Handy: Titel und Knöpfe oben, Umschalter darunter über die ganze Breite */
  + '@media (max-width:640px){html .wrap .nav{gap:8px}html .wrap .nav .brand{margin-right:auto}html .wrap .nav .brand .bt{display:inline}'
  +   'html .wrap .nav .seg{order:9;flex:1 0 100%;display:flex}html .wrap .nav .seg button{flex:1}}';

  /* ── Fall 2: im Kontor ── */
  var eltern = null;
  try { if (window.self !== window.top && window.parent.document.documentElement.hasAttribute('data-himmel-traeger')) eltern = window.parent.document.documentElement; } catch (e) {}
  if (eltern) {
    stil(GEMEINSAM
    + 'html[data-theme="light"].auf-himmel{color-scheme:light}html[data-theme="dark"].auf-himmel{color-scheme:dark}'
    + '@media screen{html.auf-himmel,html.auf-himmel body{background:transparent!important}}html.auf-himmel .bg{display:none!important}'
    /* Hell/Dunkel und der Werkzeugname stehen schon im Kopf des Kontors */
    + 'html.auf-himmel #themeBtn,html.auf-himmel #bTheme{display:none!important}'
    + 'html.auf-himmel .wrap .nav:not(.x){background:none;box-shadow:none;padding:0;border-radius:0}html.auf-himmel .wrap .nav .brand{display:none}'
    /* Dialoge: Abdunkelung läuft nach oben aus, damit der Kopf nicht wie abgeschnitten wirkt */
    + 'html.auf-himmel dialog::backdrop{background:linear-gradient(180deg,transparent 0,rgba(18,26,38,.38) 120px)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}'
    + 'html.auf-himmel .kopf h1{display:none}'
    + 'html.auf-himmel .nav{padding-top:4px}html.auf-himmel .nav-in{height:44px}');
    root.classList.add('auf-himmel');
    /* Hell/Dunkel gibt der Kopf vor: sonst stünde ein dunkles Werkzeug unter einem hellen Himmel */
    var folgen = function(){
      var p = eltern.getAttribute('data-himmel'), t = eltern.getAttribute('data-theme');
      if (p) merken(p);
      if (t && root.getAttribute('data-theme') !== t) root.setAttribute('data-theme', t);
    };
    folgen(); new MutationObserver(folgen).observe(eltern, { attributes:true, attributeFilter:['data-himmel', 'data-theme'] });
    new MutationObserver(folgen).observe(root, { attributes:true, attributeFilter:['data-theme'] });
    return;
  }
  /* Woanders eingebettet: nichts ändern */
  var kontor = root.hasAttribute('data-himmel-traeger');
  if (window.self !== window.top && !kontor) return;

  /* ── Fall 1 und 3: Himmel zeichnen ── */
  if (!kontor) stil(GEMEINSAM
    + '@media screen{html .bg{display:block;position:absolute;left:0;right:0;top:0;bottom:auto;height:calc(320px + env(safe-area-inset-top));overflow:hidden;pointer-events:none}'
    + 'html .bg.neu{z-index:-1}html:has(.bg.neu) body{background:var(--k-grund,var(--grund,var(--bg,#EEF1F6)))}'
    + 'html .bg i.himmel{display:block;position:absolute;inset:0;width:auto;height:auto;margin:0;border-radius:0;filter:none;animation:none;transform:none;background:center 42%/cover no-repeat;opacity:0;transition:opacity 1.2s ease}'
    + 'html .bg i.himmel.an{opacity:1}html[data-theme="dark"] .bg i.himmel{filter:brightness(.55) saturate(.9)}'
    + 'html .bg::after{display:block;content:"";position:absolute;inset:0;opacity:1;-webkit-mask-image:none;mask-image:none;'
    +   '--s:transparent;--g:var(--k-grund,var(--grund,var(--bg,#EEF1F6)));background:linear-gradient(180deg,var(--s) 0,var(--s) 36%,transparent 68%),linear-gradient(180deg,transparent 0,transparent 36%,color-mix(in srgb,var(--g) 70%,transparent) 70%,var(--g) 100%)}}'
    /* Etwas Schatten oben, damit weiße Schrift am hellen Tag lesbar bleibt */
    + 'html[data-himmel-dunkel] .bg::after{--s:rgba(6,38,98,.42)!important}'
    + '@media (prefers-reduced-motion:reduce){html .bg i.himmel{transition:none}}'
    + 'html[data-himmel-dunkel]:not(.gescrollt) .nav .brand,html[data-himmel-dunkel] .kopf h1,html[data-himmel-dunkel] .kopf h1 em,html[data-himmel-dunkel] #inhalt>h2:first-child' + HELL
    + 'html[data-himmel-dunkel]:not(.gescrollt) .nav .brand .mark{color:#121A26;text-shadow:none}'
    + 'html .wrap:has(>.kopf),html .wrap:has(>.nav),html main:has(>.kopf){padding-top:calc(14px + env(safe-area-inset-top))}'
    + 'html:not(.gescrollt) .wrap .nav:not(.x){background:none;box-shadow:none;padding-left:0;padding-right:0}');
  function start(){
    var bg = document.querySelector('.bg');
    if (!bg) { bg = document.createElement('div'); bg.className = 'bg neu'; bg.setAttribute('aria-hidden', 'true'); document.body.prepend(bg); }
    var a = document.createElement('i'), b = document.createElement('i'), vorn = a, jetzt = null;
    a.className = b.className = 'himmel'; bg.appendChild(a); bg.appendChild(b);
    function setzen(){
      var p = phase(new Date()); if (p === jetzt) return; jetzt = p;
      var neu = vorn.classList.contains('an') ? (vorn === a ? b : a) : vorn, alt = neu === a ? b : a;
      var img = new Image();
      img.onload = function(){
        neu.style.backgroundImage = 'url("' + img.src + '")'; neu.classList.add('an'); alt.classList.remove('an'); vorn = neu; merken(p);
        root.style.setProperty('--himmel-bild', neu.style.backgroundImage);   // für den festen Kopf beim Scrollen im Kontor
      };
      img.onerror = function(){ jetzt = null; };                       // ohne Netz bleibt der Verlauf, später neuer Versuch
      img.src = new URL(p + '.webp', quelle || location.href).href;
    }
    setzen(); setInterval(setzen, 5 * 60 * 1000);
    document.addEventListener('visibilitychange', function(){ if (!document.hidden) setzen(); });
    var kopf = function(){ root.classList.toggle('gescrollt', window.scrollY > 8); };
    addEventListener('scroll', kopf, { passive:true }); kopf();
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
