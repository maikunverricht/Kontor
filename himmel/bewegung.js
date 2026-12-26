/* ═══ Werkbank-Bewegung · Rückmeldung an Knöpfen, eine Quelle für Kontor und alle Werkzeuge (seit 23.12.2026) ═══
   1. Halten zum Löschen: Tippen löscht nicht mehr, der Knopf füllt sich beim Halten und löst erst dann aus.
      Fragen mit Folgen („samt 3 Aufträgen“, „Verknüpfungen …“) kommen danach weiterhin. Tastatur und
      Vorlesehilfen lösen wie bisher aus und bekommen die gewohnte Rückfrage. Löschen mit „Rückgängig“ bleibt ein Tipp.
   2. Knopf mit Fortschritt: WBBewegung.fortschritt(knopf) – setze(0…100), fertig(), abbruch().
   3. Gleitende Auswahl in Umschaltern und in der Navigation.
   4. Menüs wachsen aus dem Knopf, der sie öffnet.
   5. Esc in einem Formular mit Eingaben fragt erst nach, statt sie still zu verwerfen.
   Nachgebende Schalter stehen als reiner Stil in form.css. „Bewegung reduzieren“ wird beachtet.
   Einbinden vor </head>: <script src="../Kontor/himmel/bewegung.js" defer></script> */
(function(){
  'use strict';
  var ruhig = function(){ return matchMedia('(prefers-reduced-motion:reduce)').matches; };
  var FEDER = 'cubic-bezier(.3,1.35,.5,1)';

  /* ── 1. Halten zum Löschen ── */
  var HALTEN = '#delClient,#delOrder,#delTodo,#delMs,#delTerm,#einDel,#postenDel,#delPos,#delBtn,#pWeg,#bWeg,#bLeeren,button.gefahr[onclick*="oeschen("]';
  var DAUER = 900, halt = null, frei = null, tip = null, tipT = 0;
  function folgen(t){ return /samt |Verknüpf|Trotzdem|gehen verloren|\n/.test(t); }   // hier hat die Rückfrage etwas zu sagen
  function hinweis(b){
    if (!tip) { tip = document.createElement('div'); tip.className = 'wb-tip'; tip.setAttribute('role', 'status'); }
    (b.closest('dialog[open]') || document.body).appendChild(tip);
    tip.textContent = 'Zum Löschen halten';
    var r = b.getBoundingClientRect(), w = tip.offsetWidth;
    tip.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px';
    tip.style.top = (r.top > 48 ? r.top - tip.offsetHeight - 10 : r.bottom + 10) + 'px';
    tip.classList.add('an'); clearTimeout(tipT); tipT = setTimeout(function(){ tip.classList.remove('an'); }, 1500);
  }
  function loslassen(){ if (!halt) return; clearTimeout(halt.t); halt.b.classList.remove('wb-haelt'); halt = null; }
  function ausloesen(b){
    var alt = window.confirm;
    window.confirm = function(t){ return folgen(String(t)) ? alt.call(window, t) : true; };
    frei = b;
    try {
      b.click();
      if (b.isConnected && /^Wirklich/.test(b.textContent)) b.click();                 // Knöpfe, die selbst ein zweites Mal fragen
    } finally { window.confirm = alt; frei = null; }
  }
  addEventListener('pointerdown', function(e){
    var b = e.target.closest && e.target.closest(HALTEN);
    if (!b || b.disabled || e.button) return;
    loslassen(); b.classList.add('wb-haelt');
    halt = { b:b, x:e.clientX, y:e.clientY, t:setTimeout(function(){
      var k = halt && halt.b; if (!k) return;
      loslassen(); if (navigator.vibrate) try { navigator.vibrate(12); } catch (x) {}
      k.dataset.wbGerade = '1'; setTimeout(function(){ delete k.dataset.wbGerade; }, 600);
      if (k.isConnected) ausloesen(k);
    }, DAUER) };
  }, true);
  addEventListener('pointermove', function(e){ if (halt && Math.hypot(e.clientX - halt.x, e.clientY - halt.y) > 24) loslassen(); }, true);
  ['pointerup', 'pointercancel'].forEach(function(n){ addEventListener(n, loslassen, true); });
  addEventListener('blur', loslassen);                                                // nur das Fenster selbst, nicht ein Feld im Dialog
  addEventListener('contextmenu', function(e){ if (e.target.closest && e.target.closest(HALTEN)) e.preventDefault(); }, true);
  addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest(HALTEN);
    if (!b || frei === b || e.detail === 0) return;                                     // detail 0: Tastatur oder Vorlesehilfe
    e.preventDefault(); e.stopImmediatePropagation();
    if (!b.dataset.wbGerade) hinweis(b);
  }, true);

  /* ── 5. Esc verwirft Eingaben nicht still ── */
  function dialogVon(e){ var d = e.target.closest && e.target.closest('dialog[open]'); return d && d.querySelector('form [type="submit"],form button.primary,.dfuss .primaer') ? d : null; }
  ['input', 'change'].forEach(function(n){ addEventListener(n, function(e){ var d = e.isTrusted && dialogVon(e); if (d) d.dataset.wbEingabe = '1'; }, true); });
  addEventListener('close', function(e){ if (e.target.dataset) delete e.target.dataset.wbEingabe; }, true);
  addEventListener('cancel', function(e){
    if (e.target.nodeName === 'DIALOG' && e.target.dataset.wbEingabe && !window.confirm('Eingaben verwerfen?')) e.preventDefault();
  }, true);

  /* ── 2. Knopf mit Fortschritt ── */
  function fortschritt(b){
    b.classList.remove('wb-fertig'); b.classList.add('wb-laeuft'); b.style.setProperty('--p', '4%'); b.setAttribute('aria-busy', 'true');
    var ende = function(){ b.classList.remove('wb-laeuft', 'wb-fertig'); b.style.removeProperty('--p'); b.removeAttribute('aria-busy'); };
    return {
      setze:function(p){ b.style.setProperty('--p', Math.max(4, Math.min(100, p)) + '%'); },
      fertig:function(){
        b.style.setProperty('--p', '100%'); b.removeAttribute('aria-busy');
        return new Promise(function(ok){ setTimeout(function(){ b.classList.add('wb-fertig'); setTimeout(function(){ ende(); ok(); }, 900); }, ruhig() ? 0 : 320); });
      },
      abbruch:ende
    };
  }
  window.WBBewegung = { fortschritt:fortschritt };

  /* ── 3. Gleitende Auswahl ── */
  var LEISTEN = '.seg,.tb-seg,.ofilter,.bereich-wahl,.pv-wahl,.su-seg,.rb-richtung,.dock-row';
  var AKTIV = '[aria-pressed="true"],[aria-selected="true"],.an,.is-active';
  function aktiv(l){ return [].find.call(l.querySelectorAll('button'), function(b){ return b.matches(AKTIV) && b.offsetWidth; }); }
  function lage(l, b){ var a = l.getBoundingClientRect(), r = b.getBoundingClientRect(); return { x:r.left - a.left - l.clientLeft + l.scrollLeft, y:r.top - a.top - l.clientTop + l.scrollTop, w:r.width, h:r.height }; }
  function gleiten(l, von, b){
    var s = getComputedStyle(b), zu = lage(l, b);
    if (Math.abs(von.x - zu.x) < 2 && Math.abs(von.y - zu.y) < 2) return;
    [].forEach.call(l.querySelectorAll('.wb-gleiter'), function(g){ g.remove(); });
    var g = document.createElement('span'); g.className = 'wb-gleiter'; g.setAttribute('aria-hidden', 'true');
    g.style.cssText = 'left:' + zu.x + 'px;top:' + zu.y + 'px;width:' + zu.w + 'px;height:' + zu.h + 'px;border-radius:' + s.borderRadius + ';background:' + s.background + ';box-shadow:' + s.boxShadow;
    l.appendChild(g); l.classList.add('wb-gleitet'); b.classList.add('wb-ziel');
    var fertig = function(){ g.remove(); b.classList.remove('wb-ziel'); if (!l.querySelector('.wb-gleiter')) l.classList.remove('wb-gleitet'); };
    var an = g.animate([{ transform:'translate(' + (von.x - zu.x) + 'px,' + (von.y - zu.y) + 'px)', width:von.w + 'px' }, { transform:'none', width:zu.w + 'px' }], { duration:320, easing:FEDER });
    an.onfinish = an.oncancel = fertig;
  }
  /* Viele Werkzeuge bauen die Leiste nach dem Tippen neu auf: dann zählt die Leiste an derselben Stelle der Seite. */
  addEventListener('click', function(e){
    if (ruhig() || !e.target.closest) return;
    var b = e.target.closest('button'), l = b && b.closest(LEISTEN); if (!l) return;
    var alt = aktiv(l); if (!alt || alt === b) return;
    var von = lage(l, alt), nr = [].indexOf.call(document.querySelectorAll(LEISTEN), l), art = l.className.replace(/\s*wb-gleitet/, '');
    requestAnimationFrame(function(){
      var n = l.isConnected ? l : document.querySelectorAll(LEISTEN)[nr];
      if (!n || !n.offsetWidth) n = [].find.call(document.querySelectorAll(LEISTEN), function(x){ return x.offsetWidth && x.className === art; });   // andere Ansicht mit derselben Leiste
      if (!n || n !== l && n.className !== art) return;
      var neu = aktiv(n); if (neu && neu !== alt && (n === l || neu.textContent !== alt.textContent)) gleiten(n, von, neu);
    });
  }, true);

  /* ── 4. Menüs wachsen aus ihrem Knopf ── */
  var MENUES = '.menu-pop';
  function offen(){ return [].filter.call(document.querySelectorAll(MENUES), function(m){ return m.offsetWidth > 0; }); }
  addEventListener('click', function(e){
    if (ruhig() || !e.target.closest) return;
    var b = e.target.closest('button'); if (!b) return;
    var vorher = offen(), k = b.getBoundingClientRect();
    setTimeout(function(){
      offen().forEach(function(m){
        if (vorher.indexOf(m) >= 0) return;
        var r = m.getBoundingClientRect();
        m.style.transformOrigin = (k.left + k.width / 2 - r.left) + 'px ' + (k.top + k.height / 2 - r.top) + 'px';
        m.animate([{ transform:'scale(.25)', opacity:0 }, { opacity:1, offset:.45 }, { transform:'none', opacity:1 }], { duration:260, easing:'cubic-bezier(.2,1.1,.4,1)' });
      });
    }, 0);
  }, true);
})();
