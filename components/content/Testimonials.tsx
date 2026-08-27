import { praxis, testimonials } from '@/lib/content';

/* ============================================================================
 * TODO: Rechtsprüfung HWG § 11
 *
 * § 11 Abs. 1 Satz 1 Nr. 11 HWG begrenzt Werbung mit Äußerungen Dritter. Zulässig
 * ist sie nur, soweit sie nicht in missbräuchlicher, abstoßender oder
 * irreführender Weise erfolgt. Superlative über die Behandlungsqualität
 * („beste Ergotherapie") sind der Punkt, an dem es kritisch wird.
 *
 * Zusätzlich ungeklärt: Für beide Zitate liegt keine dokumentierte
 * Veröffentlichungsfreigabe der genannten Personen vor (Feld `freigabe` ist
 * leer). Ohne diese Freigabe fehlt die datenschutzrechtliche Grundlage,
 * unabhängig vom HWG.
 *
 * ABSCHALTEN IN FÜNF MINUTEN:
 *   content/praxis.yaml → testimonialsAnzeigen: false
 * VOLLSTÄNDIG ENTFERNEN:
 *   diese Datei, content/testimonials/ und den Aufruf in app/page.tsx löschen.
 * ========================================================================== */

export default function Testimonials() {
  if (!praxis.testimonialsAnzeigen || testimonials.length === 0) return null;

  return (
    <div className="grid grid--2 head__after">
      {testimonials.map((t) => (
        <figure className="stimme" key={t.slug}>
          <blockquote>
            <p>{t.body}</p>
          </blockquote>
          <figcaption>
            <span className="stimme__name">{t.name}</span>
            <span className="stimme__quelle">{t.quelle}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
