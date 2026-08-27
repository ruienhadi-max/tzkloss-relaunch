import Link from 'next/link';
import { meta } from '@/lib/seo';
import { praxis, ratgeber } from '@/lib/content';
import Page from '@/components/layout/Page';
import Section from '@/components/layout/Section';

export const metadata = meta({
  title: 'Ratgeber — Therapie, Kostenübernahme und Alltag nach der Reha',
  description:
    'Verständlich erklärt: Was Angehörige nach der Reha regeln sollten, wie der Entlastungsbetrag der Pflegekasse funktioniert, was Therapie ohne Rezept kann und wie eine Folgeverordnung begründet wird.',
  path: '/ratgeber/',
});

export default function Ratgeber() {
  return (
    <Page path="/ratgeber/">
      <Section flaeche="paper">
        <div className="hero__top">
          <div>
            <p className="tag">{ratgeber.length} Beiträge · 6 bis 10 Minuten Lesezeit</p>
            <h1>Was wir sonst am Telefon erklären.</h1>
          </div>
          <p className="lede">
            Kein Blog und keine Neuigkeiten aus der Praxis. Sechs Texte zu den Fragen, die am
            häufigsten kommen — geschrieben, damit Sie sie ohne uns beantworten können.
          </p>
        </div>

        <div className="grid grid--2 hero__doors">
          {ratgeber.map((a) => (
            <Link className="cell" href={`/ratgeber/${a.slug}/`} key={a.slug}>
              <p className="tag tag--plain">{a.lesezeit} Minuten · für {a.fuerWen}</p>
              <h2>{a.titel}</h2>
              <p>{a.kurz}</p>
              <p className="cell__go">Lesen →</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section flaeche="pine" labelledBy="cta-h">
        <div className="stack">
          <p className="tag">{praxis.telefon} · kostenfrei</p>
          <h2 id="cta-h">Ihre Frage steht nicht dabei?</h2>
          <p className="lede">
            Rufen Sie an. Wir beantworten auch Fragen von Menschen, die nicht bei uns in
            Behandlung sind — das gehört zum Beruf.
          </p>
          <div className="btn-row">
            <a className="btn btn--primary" href={`tel:${praxis.telefonE164}`}>{praxis.telefon}</a>
            <Link className="btn btn--onDeep" href="/#kostentraeger">Kostenübernahme prüfen</Link>
          </div>
        </div>
      </Section>
    </Page>
  );
}
