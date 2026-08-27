import { euroExakt, type Preisliste } from '@/lib/content';

/**
 * Einzelleistungen als Privatpreisliste. Steht auf /preise bewusst unter den
 * Programmen und in aufklappbaren Bereichen: Niemand kauft eine
 * Abrechnungsposition, und eine Positionsliste ganz oben würde die Seite
 * wieder in eine GKV-Preisliste in Zivilkleidung verwandeln.
 */
export default function PriceTable({ liste, titel }: { liste: Preisliste; titel: string }) {
  return (
    <details className="acc">
      <summary>{titel}</summary>
      <div>
        <p className="muted">
          {liste.quelle}. Preise je Behandlungseinheit, Angaben in Euro.
        </p>

        {liste.gruppen.map((g) => (
          <div key={g.titel} className="preis__gruppe">
            <p className="tag">{g.titel} · {g.positionen.length} Positionen</p>
            {g.hinweis ? <p className="preis__hinweis">{g.hinweis}</p> : null}

            <table className="preis">
              <caption className="sr">{titel} — {g.titel}</caption>
              <thead>
                <tr>
                  <th scope="col">Leistung</th>
                  <th scope="col">Dauer</th>
                  <th scope="col">Preis</th>
                </tr>
              </thead>
              <tbody>
                {g.positionen.map((p, i) => (
                  <tr key={`${p.leistung}-${i}`}>
                    <th scope="row">{p.leistung}</th>
                    <td className="num">{p.minuten ? `${p.minuten} Min` : '—'}</td>
                    <td className="num preis__wert">
                      {p.privat === null ? 'auf Anfrage' : euroExakt(p.privat)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </details>
  );
}
