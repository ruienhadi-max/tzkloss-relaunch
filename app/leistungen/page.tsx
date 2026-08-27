import Link from 'next/link';
import { meta } from '@/lib/seo';
import { praxis, leistungen } from '@/lib/content';
import Page from '@/components/layout/Page';
import Section from '@/components/layout/Section';

export const metadata = meta({
  title: 'Leistungen — Physiotherapie und Ergotherapie in Mühlhausen',
  description:
    'Neurologie, Handtherapie, Orthopädie und Schmerz, Pädiatrie und Lymphdrainage. Physio- und Ergotherapie unter einem Dach in Mühlhausen — mit ärztlicher Verordnung oder ohne.',
  path: '/leistungen/',
});

export default function Leistungen() {
  return (
    <Page path="/leistungen/">
      <Section flaeche="paper">
        <div className="hero__top">
          <div>
            <p className="tag">{leistungen.length} Fachbereiche · 2 Disziplinen</p>
            <h1>Zwei Disziplinen, ein Behandlungsplan.</h1>
          </div>
          <p className="lede">
            Physiotherapie stellt Beweglichkeit, Kraft und Belastbarkeit wieder her. Ergotherapie
            bringt diese Fähigkeiten zurück in Ihren Alltag. Bei uns arbeiten beide Teams am
            selben Fall, in einem Haus, mit einem Plan.
          </p>
        </div>

        <div className="grid grid--3 hero__doors">
          {leistungen.map((l) => (
            <Link className="cell" href={`/leistungen/${l.slug}/`} key={l.slug}>
              <p className="tag tag--plain">{l.fach}</p>
              <h2>{l.titel}</h2>
              <p>{l.kurz}</p>
              <p className="cell__go">Mehr dazu →</p>
            </Link>
          ))}
          <Link className="cell" href="/fuer-unternehmen/">
            <p className="tag tag--plain">600 € je Kopf und Jahr</p>
            <h2>Betriebliche Gesundheit</h2>
            <p>Rückenprogramme, Arbeitsplatzanalyse und Gesundheitstage — bei Ihnen im Betrieb im Unstrut-Hainich-Kreis.</p>
            <p className="cell__go">Mehr dazu →</p>
          </Link>
        </div>
      </Section>

      <Section flaeche="chalk" labelledBy="wege-h">
        <div className="split">
          <div className="stack">
            <p className="tag">2 gleichwertige Wege</p>
            <h2 id="wege-h">Mit Rezept oder ohne.</h2>
            <p className="lede">
              Für keinen unserer Fachbereiche ist eine ärztliche Verordnung Voraussetzung dafür,
              dass wir mit Ihnen sprechen. Was sie ändert, ist die Abrechnung — nicht der Zugang.
            </p>
          </div>
          <div className="stack">
            <p>
              <strong>Mit Verordnung</strong> rechnen wir direkt mit Ihrer Krankenkasse ab. Sie
              zahlen zehn Prozent Zuzahlung je Behandlung und zehn Euro je Verordnung, sofern Sie
              nicht befreit sind.
            </p>
            <p>
              <strong>Ohne Verordnung</strong> prüfen wir zuerst, ob ein anderer Kostenträger
              greift — Pflegekasse, Unfallversicherung, Präventionsbudget der Krankenkasse oder
              der Arbeitgeber. Bleibt Selbstzahlung, gibt es sie als Programm mit festem Umfang.
            </p>
            <div className="btn-row">
              <Link className="btn btn--primary" href="/#kostentraeger">Kostenübernahme prüfen</Link>
              <Link className="btn btn--ghost" href="/preise/">Preise ansehen</Link>
            </div>
          </div>
        </div>
      </Section>

      <Section flaeche="pine" labelledBy="cta-h">
        <div className="stack">
          <p className="tag">{praxis.telefon} · MO–DO 07–18 · FR 07–14</p>
          <h2 id="cta-h">Nicht sicher, was Sie brauchen?</h2>
          <p className="lede">
            Das müssen Sie auch nicht sein. Sagen Sie uns, was los ist — die Zuordnung ist unsere
            Aufgabe.
          </p>
          <div className="btn-row">
            <a className="btn btn--primary" href={`tel:${praxis.telefonE164}`}>{praxis.telefon}</a>
            <Link className="btn btn--onDeep" href="/kontakt/#termin">Rückruf anfragen</Link>
          </div>
        </div>
      </Section>
    </Page>
  );
}
