import { CHIPS } from '@/lib/finder';
import { kostentraeger } from '@/lib/content';

/**
 * Signature-Element. Es dreht die härteste Hürde des Geschäftsmodells um:
 * statt „Therapie ohne Rezept kostet Geld, das ich nicht habe" liest der Nutzer
 * „hier liegen Töpfe, die mir zustehen und die ich nicht abrufe".
 *
 * Progressive Enhancement: Ohne JavaScript stehen alle sieben Finanzierungswege
 * als vollständige Liste da. Erst site.js setzt data-filter="on" und blendet aus.
 * Zustand über aria-pressed, Bedienung über native Buttons.
 */
export default function KostentraegerFinder() {
  return (
    <div className="finder on-deep">
      <div className="finder__q">
        <h3 id="finder-frage">Was trifft auf Sie oder Ihre Angehörige zu?</h3>
        <p className="finder__hint">Mehrfachauswahl · 7 Möglichkeiten</p>

        <div className="chips" id="finder-chips" role="group" aria-labelledby="finder-frage">
          {CHIPS.map((c) => (
            <button key={c.k} className="chip" type="button" aria-pressed="false" data-k={c.k}>
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div className="finder__out" id="finder-out" aria-live="polite">
        <p className="finder__empty" id="finder-empty">
          Wählen Sie oben aus, was zutrifft — dann bleiben nur die Wege stehen, die für Sie infrage kommen.
        </p>

        {kostentraeger.map((k) => (
          <article
            key={k.slug}
            className={`src${k.selbstzahlung ? ' src--pay' : ''}`}
            data-for={k.trifftZu.join(' ')}
          >
            <div className="src__top">
              <h4 className="src__name">{k.name}</h4>
              <span className="src__amt">{k.betrag}</span>
            </div>
            {k.body.split('\n\n').map((absatz, i) => (
              <p key={i}>{absatz.replace(/\n/g, ' ')}</p>
            ))}
            {k.paragraph ? <span className="src__law">{k.paragraph}</span> : null}
          </article>
        ))}
      </div>

      <p className="finder__foot">
        Diese Übersicht ersetzt keine verbindliche Auskunft Ihres Kostenträgers. Beträge Stand 2026.
        Welcher Weg in Ihrem Fall trägt, klären wir im Erstgespräch mit Ihnen — das kostet nichts.
      </p>
    </div>
  );
}
