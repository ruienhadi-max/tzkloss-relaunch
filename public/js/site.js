/* ============================================================================
   site.js — die gesamte Interaktion dieser Website.
   Vanilla, kein Framework, keine Hydration. Alles hier ist Zutat, nicht Zutritt:
   ohne JavaScript funktioniert jede Seite vollständig.
   ========================================================================= */
(function () {
  'use strict';

  document.documentElement.classList.remove('no-js');

  var reduziert = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Kostenträger-Finder ---------------------------------------------- */
  (function finder() {
    var out = document.getElementById('finder-out');
    var chips = document.querySelectorAll('#finder-chips .chip');
    if (!out || !chips.length) return;

    var quellen = out.querySelectorAll('.src');
    var leer = document.getElementById('finder-empty');
    var aktiv = Object.create(null);

    // Erst jetzt filtern. Bis hierher standen alle Wege sichtbar in der Seite.
    out.setAttribute('data-filter', 'on');

    function zeichnen() {
      var anzahl = 0;
      Object.keys(aktiv).forEach(function (k) { if (aktiv[k]) anzahl++; });

      for (var i = 0; i < quellen.length; i++) {
        var keys = (quellen[i].getAttribute('data-for') || '').split(' ');
        var treffer = false;
        for (var j = 0; j < keys.length; j++) { if (aktiv[keys[j]]) { treffer = true; break; } }
        quellen[i].classList.toggle('is-on', treffer);
      }
      if (leer) leer.hidden = anzahl > 0;
    }

    for (var i = 0; i < chips.length; i++) {
      chips[i].addEventListener('click', function () {
        var an = this.getAttribute('aria-pressed') === 'true';
        this.setAttribute('aria-pressed', an ? 'false' : 'true');
        aktiv[this.getAttribute('data-k')] = !an;
        zeichnen();
      });
    }
    zeichnen();
  })();

  /* ---- Scroll-Reveal und der eine einlaufende Balken --------------------- */
  (function reveal() {
    var ziele = document.querySelectorAll('.rv, .gapbar');
    if (!ziele.length) return;

    if (reduziert || !('IntersectionObserver' in window)) {
      for (var i = 0; i < ziele.length; i++) ziele[i].classList.add('is-on');
      return;
    }

    var io = new IntersectionObserver(function (eintraege) {
      eintraege.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-on');
        io.unobserve(e.target);
      });
    }, { threshold: 0.25, rootMargin: '0px 0px -8% 0px' });

    for (var k = 0; k < ziele.length; k++) io.observe(ziele[k]);
  })();

  /* ---- Mobiles Menü schließen, wenn ein Anker angesteuert wird ----------- */
  (function menu() {
    var panel = document.querySelector('.mnav');
    if (!panel) return;
    panel.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a');
      if (a) panel.removeAttribute('open');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && panel.hasAttribute('open')) {
        panel.removeAttribute('open');
        var s = panel.querySelector('summary');
        if (s) s.focus();
      }
    });
  })();

  /* ---- Klick-um-zu-laden für externe Einbettungen ------------------------ *
   * Vor dem Klick liegt der Einbettungscode in einem <template> und lädt
   * nichts. Erst der Klick schreibt ihn ins DOM. Solange kein Drittanbieter
   * eingebunden ist, findet diese Funktion nichts vor und tut nichts.        */
  (function gates() {
    var gates = document.querySelectorAll('.gate');
    for (var i = 0; i < gates.length; i++) {
      (function (gate) {
        var knopf = gate.querySelector('[data-gate-laden]');
        var vorlage = gate.querySelector('[data-gate-inhalt]');
        if (!knopf || !vorlage) return;
        knopf.addEventListener('click', function () {
          var box = gate.querySelector('.gate__box');
          gate.appendChild(vorlage.content.cloneNode(true));
          if (box) box.remove();
        });
      })(gates[i]);
    }
  })();

  /* ---- Teamfilter (nur Anzeige, Inhalt bleibt im DOM) ------------------- */
  (function teamfilter() {
    var leiste = document.getElementById('team-filter');
    if (!leiste) return;
    var karten = document.querySelectorAll('#team-liste [data-fach]');
    var knoepfe = leiste.querySelectorAll('.chip');

    leiste.hidden = false;

    for (var i = 0; i < knoepfe.length; i++) {
      knoepfe[i].addEventListener('click', function () {
        var wahl = this.getAttribute('data-fach');
        for (var j = 0; j < knoepfe.length; j++) {
          knoepfe[j].setAttribute('aria-pressed', knoepfe[j] === this ? 'true' : 'false');
        }
        for (var k = 0; k < karten.length; k++) {
          var faecher = karten[k].getAttribute('data-fach');
          karten[k].hidden = !(wahl === 'alle' || faecher.indexOf(wahl) > -1);
        }
      }.bind(knoepfe[i]));
    }
  })();
})();
