import Link from 'next/link';
import { praxis } from '@/lib/content';
import Page from '@/components/layout/Page';
import Section from '@/components/layout/Section';

export const metadata = {
  title: 'Seite nicht gefunden',
  description:
    'Diese Adresse gibt es nicht mehr. Hier finden Sie die Seiten zu Therapie nach Schlaganfall, Preisen, Leistungen und Kontakt des Therapiezentrums Uta Kloss in Mühlhausen.',
  // robots wird hier bewusst nicht gesetzt: Next gibt für die Fehlerseite
  // bereits noindex aus, ein zweites Meta-Tag wäre doppelt.
};

export default function NichtGefunden() {
  return (
    <Page path="/404/">
      <Section flaeche="paper" narrow>
        <p className="tag">Fehler 404</p>
        <h1>Diese Seite gibt es nicht mehr.</h1>

        <div className="stack head__after">
          <p className="lede">
            Wahrscheinlich haben wir sie beim Umbau der Website umbenannt. Hier sind die Seiten,
            auf denen die meisten Menschen landen wollten:
          </p>

          <div className="grid grid--2">
            <Link className="cell" href="/nach-dem-schlaganfall/">
              <p className="tag tag--plain">Für Angehörige</p>
              <h2>Nach dem Schlaganfall</h2>
            </Link>
            <Link className="cell" href="/preise/">
              <p className="tag tag--plain">Stand 2026</p>
              <h2>Preise und Programme</h2>
            </Link>
            <Link className="cell" href="/leistungen/">
              <p className="tag tag--plain">5 Fachbereiche</p>
              <h2>Leistungen</h2>
            </Link>
            <Link className="cell" href="/kontakt/">
              <p className="tag tag--plain">{praxis.telefon}</p>
              <h2>Kontakt und Anfahrt</h2>
            </Link>
          </div>

          <p className="muted">
            Oder rufen Sie einfach an:{' '}
            <a href={`tel:${praxis.telefonE164}`} className="num">{praxis.telefon}</a>
          </p>
        </div>
      </Section>
    </Page>
  );
}
