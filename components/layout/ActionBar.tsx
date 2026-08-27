import Link from 'next/link';
import { praxis } from '@/lib/content';

/**
 * Wiederkehrende Handlungsleiste, mobil als Sticky Bar am unteren Rand.
 * Selbstzahler-Nachfrage entsteht abends und am Wochenende — Telefon allein
 * kostet den Großteil der Anfragen, deshalb steht der zweite Weg gleichwertig daneben.
 */
export default function ActionBar() {
  return (
    /* <nav> statt <div role="group">: Die Leiste liegt außerhalb von header,
       main und footer. Als Landmark gehört ihr Inhalt zu einer Region — sonst
       meldet axe "All page content should be contained by landmarks". */
    <nav className="actionbar" aria-label="Schnell Kontakt aufnehmen">
      <a className="actionbar__tel" href={`tel:${praxis.telefonE164}`}>
        Anrufen
      </a>
      <Link className="actionbar__cta" href="/kontakt/#termin">
        Rückruf anfragen
      </Link>
    </nav>
  );
}
