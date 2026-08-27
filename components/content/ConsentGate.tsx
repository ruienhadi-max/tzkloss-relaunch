import type { ReactNode } from 'react';

type Props = {
  /** Anbietername, wie er dem Nutzer genannt wird. */
  dienst: string;
  /** Was dabei an den Anbieter übertragen wird — konkret, nicht floskelhaft. */
  hinweis: string;
  /** Link zur Datenschutzerklärung des Anbieters. */
  anbieterDatenschutz?: string;
  /** Der Einbettungscode. Wird erst nach Klick in das DOM geschrieben. */
  children: ReactNode;
};

/**
 * Klick-um-zu-laden-Schranke für eingebettete Drittinhalte.
 *
 * Diese Website lädt derzeit NICHTS von Dritten — keine Karte, keine Schriften,
 * kein Tracking, kein Buchungstool. Deshalb gibt es auch kein Einwilligungsbanner:
 * Ein Banner, das um Zustimmung zu nichts bittet, ist Theater, kostet Conversion
 * und schwächt die Aufmerksamkeit für echte Einwilligungen.
 *
 * Sobald Doctolib, TerMed oder eine Karte eingebunden wird, ist dies der
 * vorgesehene Weg: Der eingebettete Inhalt liegt in einem <template> und wird
 * erst nach ausdrücklichem Klick aktiviert (siehe public/js/site.js). Vorher
 * verlässt kein einziges Byte den eigenen Server.
 *
 * Erst wenn ein Dienst eingebunden wird, der ohne Nutzerinteraktion lädt,
 * braucht es zusätzlich ein Banner — dann ist auch die CSP in public/.htaccess
 * zu erweitern.
 */
export default function ConsentGate({ dienst, hinweis, anbieterDatenschutz, children }: Props) {
  return (
    <div className="gate" data-dienst={dienst}>
      <div className="gate__box">
        <p className="tag">Externer Inhalt · {dienst}</p>
        <p>{hinweis}</p>
        <p>
          <button className="btn btn--primary" type="button" data-gate-laden>
            {dienst} laden
          </button>
        </p>
        <p className="muted">
          Ihre Entscheidung gilt für diesen Seitenaufruf.
          {anbieterDatenschutz ? (
            <>
              {' '}
              <a href={anbieterDatenschutz} target="_blank" rel="noreferrer noopener">
                Datenschutzhinweise von {dienst}
              </a>
            </>
          ) : null}
        </p>
      </div>
      {/* Inhalt eines <template> wird vom Browser nicht ausgeführt und lädt nichts. */}
      <template data-gate-inhalt>{children}</template>
      <noscript>
        <p className="muted">
          Für diesen Inhalt wird JavaScript benötigt. Rufen Sie uns stattdessen an — wir
          vereinbaren den Termin am Telefon.
        </p>
      </noscript>
    </div>
  );
}
