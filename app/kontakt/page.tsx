import Link from 'next/link';
import { meta } from '@/lib/seo';
import { praxis, faqFuer } from '@/lib/content';
import { faqSchema, praxisSchema } from '@/lib/schema';
import Page from '@/components/layout/Page';
import Section from '@/components/layout/Section';
import JsonLd from '@/components/JsonLd';
import Faq from '@/components/content/Faq';
import ContactForm from '@/components/forms/ContactForm';

export const metadata = meta({
  title: 'Kontakt, Anfahrt und Öffnungszeiten — Therapiezentrum Kloss Mühlhausen',
  description:
    'Therapiezentrum Uta Kloss, Goetheweg 130 in Mühlhausen. Telefon 03601 472425, Rückrufformular, Anfahrt, Parken und barrierefreier Zugang.',
  path: '/kontakt/',
});

const TAG: Record<string, string> = {
  Monday: 'Montag', Tuesday: 'Dienstag', Wednesday: 'Mittwoch', Thursday: 'Donnerstag',
  Friday: 'Freitag', Saturday: 'Samstag', Sunday: 'Sonntag',
};

export default function Kontakt() {
  const faqs = faqFuer('kontakt');

  return (
    <Page path="/kontakt/">
      <Section flaeche="paper">
        <div className="hero__top">
          <div>
            <p className="tag">{praxis.telefon} · Antwort binnen 1 Werktag</p>
            <h1>Sprechen Sie zuerst mit uns.</h1>
          </div>
          <p className="lede">
            Sie müssen nicht wissen, welche Therapie Sie brauchen oder wer sie zahlt. Sagen Sie
            uns, was los ist — die Zuordnung ist unsere Aufgabe, nicht Ihre.
          </p>
        </div>

        <div className="split split--40 hero__doors">
          <div className="stack">
            <div className="card">
              <p className="tag">Anrufen · schnellster Weg</p>
              <p className="kontakt__gross">
                <a href={`tel:${praxis.telefonE164}`} className="num">{praxis.telefon}</a>
              </p>
              <dl className="zeiten">
                {praxis.oeffnungszeiten.map((z) => (
                  <div key={z.tage.join()}>
                    <dt>
                      {z.tage.length > 1
                        ? `${TAG[z.tage[0]]} bis ${TAG[z.tage[z.tage.length - 1]]}`
                        : TAG[z.tage[0]]}
                    </dt>
                    <dd className="num">{z.von}–{z.bis} Uhr</dd>
                  </div>
                ))}
              </dl>
              {/* TODO Praxis bestätigen: Öffnungszeiten stehen auf der bisherigen
                  Website nirgends. Werte in content/praxis.yaml prüfen — sie gehen
                  als strukturierte Daten an Suchmaschinen. */}
            </div>

            <div className="card">
              <p className="tag">Schreiben · Antwort binnen 1 Werktag</p>
              <p><a href={`mailto:${praxis.email}`}>{praxis.email}</a></p>
              <p className="muted">
                Bewerbungen bitte an <a href={`mailto:${praxis.emailJobs}`}>{praxis.emailJobs}</a>{' '}
                oder über die <Link href="/karriere/">Karriereseite</Link>.
              </p>
            </div>

            <div className="card">
              <p className="tag">Vorbeikommen · Goetheweg 130</p>
              <p>
                {praxis.name}<br />
                {praxis.strasse}<br />
                {praxis.plz} {praxis.ort}
              </p>
              <ul className="ticks">
                <li>{praxis.parkplaetze}</li>
                <li>{praxis.oepnv}</li>
                <li>Barrierefreier Zugang</li>
              </ul>
            </div>
          </div>

          <div>
            <div className="head">
              <p className="tag">Rückruf · 6 Felder</p>
              <h2 id="termin">Rückruf anfragen</h2>
              <p className="lede">
                Wenn Ihnen ein Anruf gerade nicht passt: Wir rufen zurück, zu einer Zeit, die
                Ihnen passt.
              </p>
            </div>
            <div className="head__after">
              <ContactForm art="rueckruf" id="rueckruf" />
            </div>
          </div>
        </div>
      </Section>

      {/* ---- Anfahrt --------------------------------------------------------- */}
      <Section flaeche="chalk" labelledBy="anfahrt-h">
        <div className="split">
          <div className="stack">
            <p className="tag">Anfahrt · Mühlhausen</p>
            <h2 id="anfahrt-h">So finden Sie uns.</h2>
            <p>
              Der Goetheweg liegt im Süden von Mühlhausen. Parkplätze gibt es direkt am Haus, Sie
              müssen nicht in den Innenstadtbereich. Aus Richtung Eisenach und Bad Langensalza
              erreichen Sie uns über die B247 beziehungsweise die B249.
            </p>
            <p>
              Der Zugang ist barrierefrei und ohne Stufen. Wenn Sie mit Rollstuhl oder Rollator
              kommen, sagen Sie uns bei der Terminvergabe kurz Bescheid — dann planen wir den
              Behandlungsraum entsprechend.
            </p>
            <p className="muted">
              Wenn Ihnen der Weg zu uns nicht möglich ist: Im Umkreis behandeln wir auch zu Hause,
              mit Verordnung wie auch privat.
            </p>
          </div>

          {/* Keine Karte vor Einwilligung. Statisches Bild plus Link, damit ohne
              Zustimmung kein Request an Google oder OpenStreetMap läuft.
              TODO: statisches Kartenbild aus einer Quelle mit passender Lizenz
              erzeugen und in assets/img/ ablegen. Siehe README. */}
          <div className="card karte">
            <p className="tag">Karte · lädt erst auf Klick</p>
            <p>
              Wir binden hier keine Karte ein, die beim Seitenaufruf Daten an Dritte überträgt.
              Wenn Sie eine Route möchten, öffnen Sie sie bewusst:
            </p>
            <p>
              <a
                className="btn btn--ghost"
                href={`https://www.openstreetmap.org/search?query=${encodeURIComponent(
                  `${praxis.strasse}, ${praxis.plz} ${praxis.ort}`,
                )}`}
                target="_blank"
                rel="noreferrer noopener"
              >
                Route bei OpenStreetMap öffnen
              </a>
            </p>
            <p className="muted">
              Der Link führt zu einem externen Anbieter. Dabei werden Daten an dessen Server
              übertragen.
            </p>
          </div>
        </div>
      </Section>

      <Section flaeche="paper" labelledBy="faq-h">
        <div className="head">
          <p className="tag">{faqs.length} Fragen · vor dem ersten Termin</p>
          <h2 id="faq-h">Häufige Fragen.</h2>
        </div>
        <div className="head__after">
          <Faq items={faqs} />
        </div>
      </Section>

      <JsonLd data={[praxisSchema, faqSchema(faqs)]} />
    </Page>
  );
}
