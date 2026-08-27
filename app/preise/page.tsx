import Link from 'next/link';
import { meta } from '@/lib/seo';
import { praxis, programme, preisePhysio, preiseErgo, faqFuer, euro, proStunde } from '@/lib/content';
import { faqSchema, alleProgrammSchemata } from '@/lib/schema';
import Page from '@/components/layout/Page';
import Section from '@/components/layout/Section';
import JsonLd from '@/components/JsonLd';
import ProgramCard from '@/components/content/ProgramCard';
import Gegenleistung from '@/components/content/Gegenleistung';
import PriceTable from '@/components/content/PriceTable';
import Faq from '@/components/content/Faq';
import KostentraegerFinder from '@/components/signature/KostentraegerFinder';

export const metadata = meta({
  title: 'Preise und Programme — Physio- und Ergotherapie Mühlhausen',
  description:
    'Was Therapie im Therapiezentrum Kloss kostet: Programme mit festem Umfang und Abschlussbefund, Privatpreise je Leistung und die Zuzahlung bei ärztlicher Verordnung. Stand 2026.',
  path: '/preise/',
});

export default function Preise() {
  const faqs = faqFuer('preise');

  return (
    <Page path="/preise/">
      {/* ---- Hero ---------------------------------------------------------- */}
      <Section flaeche="paper">
        <div className="hero__top">
          <div>
            <p className="tag">Stand 2026 · alle Beträge in Euro</p>
            <h1>Was Therapie bei uns kostet.</h1>
          </div>
          <p className="lede">
            Diese Seite beginnt nicht mit einer Zahl, sondern mit der Frage, wer zahlt. In den
            meisten Fällen ist das nicht die Patientin selbst — und diese Prüfung dauert zwei
            Minuten.
          </p>
        </div>
      </Section>

      {/* ---- Kostenträger zuerst. Kein Preis ohne diese Prüfung davor. ----- */}
      <Section flaeche="paper" id="kostentraeger" tight labelledBy="ktf-h">
        <div className="head">
          <p className="tag">Schritt 1 · 7 Finanzierungswege</p>
          <h2 id="ktf-h">Erst prüfen, wer zahlt.</h2>
        </div>
        <div className="head__after">
          <KostentraegerFinder />
        </div>
      </Section>

      {/* ---- Programme ------------------------------------------------------ */}
      <Section flaeche="chalk" id="programme" labelledBy="prog-h">
        <div className="head">
          <p className="tag">Schritt 2 · 3 Programme · 8 bis 12 Wochen</p>
          <h2 id="prog-h">Programme statt Einzelstunden.</h2>
          <p className="lede">
            Niemand kauft eine Krankengymnastik-Einheit. Menschen kaufen ein Ergebnis über einen
            Zeitraum. Deshalb gibt es Selbstzahlung bei uns als Programm mit Anfang, Ende und
            Abschlussbefund — nicht als lose Stunde.
          </p>
        </div>

        <div className="grid grid--3 head__after">
          {programme.map((p) => <ProgramCard key={p.slug} p={p} detail />)}
        </div>

        {/* Regel: Der Preis steht nie allein. Die Gegenleistung gehört in
            Sichtweite — sonst liest sich der Betrag als Aufschlag. */}
        <div className="head__after">
          <Gegenleistung />
        </div>

        <div className="note head__after">
          <p><strong>Warum die Preisbildung offen dasteht.</strong></p>
          <p>
            Jeder Programmpreis ist aus der Privatpreisliste dieser Praxis hochgerechnet, nicht
            frei gegriffen. Sie können jede Zahl auf dieser Seite nachrechnen — die Grundlage
            steht unter jeder Karte und die Positionsliste weiter unten.
          </p>
        </div>
      </Section>

      {/* ---- Selbstzahlung ehrlich einordnen -------------------------------- */}
      <Section flaeche="paper" labelledBy="ehrlich-h">
        <div className="split">
          <div className="stack">
            <p className="tag">Vor der Buchung · kostenfrei</p>
            <h2 id="ehrlich-h">Wann Selbstzahlung nicht das Richtige ist.</h2>
            <p className="lede">
              Ein Programm ist teurer als eine Behandlung auf Verordnung. In diesen Fällen raten
              wir davon ab — und sagen es Ihnen, bevor Sie etwas buchen.
            </p>
          </div>
          <div className="stack">
            <p>
              <strong>Wenn eine Verordnung möglich ist und fachlich ausreicht.</strong> Dann ist
              sie der günstigere Weg. Wir stellen Ihrer Ärztin den Bericht aus, mit dem sie eine
              Folgeverordnung begründen kann.
            </p>
            <p>
              <strong>Wenn Ihre Beschwerden neu und nicht abgeklärt sind.</strong> Dann gehören
              Sie zuerst zum Arzt. Wir behandeln nicht an einer offenen Diagnose vorbei.
            </p>
            <p>
              <strong>Wenn Sie eine einzelne passive Anwendung suchen.</strong> Massage, Fango und
              Wärme gibt es bei uns innerhalb einer Behandlung, nicht als eigenen Termin. Für eine
              Wohlfühlmassage sind wir die falsche Adresse — das ist keine Bewertung, sondern eine
              Zuständigkeitsfrage.
            </p>
            <p>
              <strong>Wenn das Geld knapp ist.</strong> Sagen Sie es uns. Es gibt fast immer einen
              Weg über einen Kostenträger, und wenn nicht, ist ein kürzerer Block besser als ein
              abgebrochenes Programm.
            </p>
          </div>
        </div>
      </Section>

      {/* ---- Mit Verordnung -------------------------------------------------- */}
      <Section flaeche="chalk" id="verordnung" labelledBy="verordnung-h">
        <div className="head">
          <p className="tag">Gesetzlich versichert · § 32 SGB V</p>
          <h2 id="verordnung-h">Was Sie mit Verordnung zahlen.</h2>
          <p className="lede">
            Wir sind zugelassener Heilmittelerbringer und rechnen direkt mit Ihrer Krankenkasse ab.
            Sie zahlen nur die gesetzliche Zuzahlung.
          </p>
        </div>

        <div className="grid grid--3 head__after">
          <div className="step">
            <p className="step__k">Zuzahlung · 10 %</p>
            <h3>Anteil je Behandlung</h3>
            <p>Zehn Prozent der Behandlungskosten je Einheit, gesetzlich festgelegt und für alle Praxen gleich.</p>
          </div>
          <div className="step">
            <p className="step__k">Zuzahlung · 10 €</p>
            <h3>Pauschale je Verordnung</h3>
            <p>Einmalig je Verordnungsblatt, unabhängig davon, wie viele Einheiten darauf stehen.</p>
          </div>
          <div className="step">
            <p className="step__k">Befreiung · 0 €</p>
            <h3>Wenn Sie befreit sind</h3>
            <p>Mit gültiger Befreiungsbescheinigung Ihrer Krankenkasse entfällt beides. Bringen Sie sie zum ersten Termin mit.</p>
          </div>
        </div>

        <div className="note honest head__after">
          <p>
            Die Behandlung auf Verordnung ist seit {praxis.gegruendet} die Grundlage dieser Praxis
            und bleibt es. Sie erhalten dieselben Therapeut:innen und dieselben fachlichen
            Maßstäbe wie alle anderen. Der Unterschied liegt in der Zeit und im Umfang, die Ihre
            Krankenkasse vergütet — nicht in der Sorgfalt.
          </p>
        </div>
      </Section>

      {/* ---- Einzelleistungen ------------------------------------------------ */}
      <Section flaeche="paper" id="einzelleistungen" labelledBy="einzel-h">
        <div className="head">
          <p className="tag">Privatpreise · Stand {preisePhysio.stand}</p>
          <h2 id="einzel-h">Einzelleistungen für Privatversicherte und Beihilfe.</h2>
          <p className="lede">
            Für privat Versicherte rechnen wir je Position ab. Sie erhalten eine Rechnung zur
            Einreichung bei Versicherung und Beihilfe. Vor Therapiebeginn nennen wir Ihnen die zu
            erwartende Gesamtsumme.
          </p>
        </div>

        <div className="head__after">
          <PriceTable liste={preisePhysio} titel="Physiotherapie — Preise je Leistung" />
          <PriceTable liste={preiseErgo} titel="Ergotherapie — Preise je Leistung" />
        </div>

        {/* TODO Steuerberatung: Abgrenzung Heilbehandlung / Prävention prüfen. */}
        <div className="note head__after">
          <p><strong>Umsatzsteuer.</strong></p>
          <p>
            Heilbehandlungen sind nach § 4 Nr. 14 UStG umsatzsteuerfrei. Für Leistungen ohne
            therapeutisches Ziel — Prävention, Firmenangebote, Wellness — gilt das nicht; dort
            enthalten die Preise 19 Prozent Umsatzsteuer. Betroffen ist auf dieser Seite das
            Programm „{programme.find((p) => p.umsatzsteuer)?.titel}".
          </p>
        </div>
      </Section>

      {/* ---- Rechenweg ------------------------------------------------------- */}
      <Section flaeche="pine" labelledBy="rechnung-h">
        <div className="split split--60">
          <div className="stack">
            <p className="tag">Nachrechnen · je Therapiestunde</p>
            <h2 id="rechnung-h">Was eine Stunde tatsächlich kostet.</h2>
            <p className="lede">
              Programmpreise lassen sich schwer vergleichen, Stundenpreise nicht. Deshalb stehen
              sie hier — auch wenn das nicht üblich ist.
            </p>
            <p className="muted">
              Ein Programm ist gegenüber der Einzelposition kein Rabatt. Es enthält zusätzlich
              Assessment, Verlaufsbericht und Angehörigenanleitung, die einzeln gesondert
              berechnet würden.
            </p>
          </div>
          <div className="card card--onDeep">
            <table className="preis preis--deep">
              <caption className="sr">Preis je Therapiestunde nach Programm</caption>
              <thead>
                <tr>
                  <th scope="col">Programm</th>
                  <th scope="col">je Stunde</th>
                </tr>
              </thead>
              <tbody>
                {programme.map((p) => (
                  <tr key={p.slug}>
                    <th scope="row">{p.titel}</th>
                    <td className="num preis__wert">
                      {euro(Math.round(proStunde(p.preis, p.einheiten, p.minuten)))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      {/* ---- FAQ -------------------------------------------------------------- */}
      <Section flaeche="chalk" labelledBy="faq-h">
        <div className="head">
          <p className="tag">{faqs.length} Fragen · zu Kosten und Abrechnung</p>
          <h2 id="faq-h">Häufige Fragen zum Geld.</h2>
        </div>
        <div className="head__after">
          <Faq items={faqs} />
        </div>
      </Section>

      {/* ---- CTA --------------------------------------------------------------- */}
      <Section flaeche="paper" id="termin" labelledBy="cta-h">
        <div className="split">
          <div className="stack">
            <p className="tag">Erstgespräch · kostenfrei</p>
            <h2 id="cta-h">Erst rechnen, dann buchen.</h2>
            <p className="lede">
              Rufen Sie an und schildern Sie Ihren Fall. Wir sagen Ihnen, welcher Weg für Sie
              der günstigste ist — auch wenn das für uns der schlechtere ist.
            </p>
            <div className="btn-row">
              <a className="btn btn--primary" href={`tel:${praxis.telefonE164}`}>{praxis.telefon}</a>
              <Link className="btn btn--ghost" href="/kontakt/#termin">Rückruf anfragen</Link>
            </div>
          </div>
        </div>
      </Section>

      <JsonLd data={[faqSchema(faqs), ...alleProgrammSchemata]} />
    </Page>
  );
}
