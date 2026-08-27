import Link from 'next/link';
import { meta } from '@/lib/seo';
import { praxis, programme, euro } from '@/lib/content';
import Page from '@/components/layout/Page';
import Section from '@/components/layout/Section';
import ContactForm from '@/components/forms/ContactForm';

export const metadata = meta({
  title: 'Betriebliche Gesundheitsförderung im Unstrut-Hainich-Kreis',
  description:
    'Rückenprogramme, Arbeitsplatzanalyse und Gesundheitstage für Unternehmen in Mühlhausen und Umgebung. 600 € je Mitarbeitendem und Jahr steuerfrei, Förderung nach § 20b SGB V.',
  path: '/fuer-unternehmen/',
});

const ANGEBOTE = [
  {
    k: '8 Wochen · 2× wöchentlich',
    h: 'Rückenprogramm im Betrieb',
    p: 'Feste Gruppe, fester Termin, feste Therapeutin. Funktionsanalyse zu Beginn, aktives Training statt passiver Anwendung, Belastungstest am Ende. Wir kommen zu Ihnen, wenn ein geeigneter Raum vorhanden ist.',
  },
  {
    k: 'je Arbeitsplatz · 45 Minuten',
    h: 'Arbeitsplatzanalyse',
    p: 'Wir sehen uns den Arbeitsplatz an, an dem tatsächlich gearbeitet wird — nicht das Datenblatt des Bürostuhls. Ergebnis ist eine schriftliche Empfehlung mit konkreten Änderungen, sortiert nach Aufwand.',
  },
  {
    k: 'halber oder ganzer Tag',
    h: 'Gesundheitstag',
    p: 'Kurzchecks, Beratung und Übungsanleitung für die Belegschaft. Sinnvoll als Einstieg, wenn Sie noch nicht wissen, wo der Bedarf im Betrieb liegt — aber kein Ersatz für ein Programm.',
  },
  {
    k: 'nach Bedarf',
    h: 'Schulung für Führungskräfte',
    p: 'Wie Sie Belastungsspitzen erkennen, wie Sie Wiedereingliederung nach längerer Krankheit begleiten und wo betriebliche Maßnahmen an ihre Grenze kommen.',
  },
];

export default function FuerUnternehmen() {
  const ruecken = programme.find((p) => p.slug === '30-ruecken');

  return (
    <Page path="/fuer-unternehmen/">
      <Section flaeche="paper">
        <div className="hero__top">
          <div>
            <p className="tag">§ 3 Nr. 34 EStG · 600 € je Kopf und Jahr</p>
            <h1>Gesundheit im Betrieb ist eine Rechenaufgabe.</h1>
          </div>
          <p className="lede">
            Diese Seite ist für Geschäftsführung und Personalleitung geschrieben. Es geht um
            Ausfalltage, um steuerfreie Budgets und um die Frage, ob eine Maßnahme etwas ändert
            oder nur stattfindet.
          </p>
        </div>

        <div className="grid grid--3 hero__doors">
          <div className="step">
            <p className="step__k">Steuerfrei · 600 €</p>
            <h2>Je Mitarbeitendem und Jahr</h2>
            <p>
              Nach § 3 Nr. 34 EStG können Sie 600 Euro je Mitarbeitendem und Jahr steuer- und
              sozialabgabenfrei in Gesundheitsleistungen investieren, sofern die Maßnahme die
              Anforderungen erfüllt.
            </p>
          </div>
          <div className="step">
            <p className="step__k">Förderung · § 20b SGB V</p>
            <h2>Beteiligung der Krankenkassen</h2>
            <p>
              Gesetzliche Krankenkassen fördern betriebliche Gesundheitsförderung. Umfang und
              Verfahren legt die jeweilige Kasse fest — wir unterstützen bei der Abstimmung.
            </p>
          </div>
          <div className="step">
            <p className="step__k">Region · Unstrut-Hainich</p>
            <h2>Wir kommen zu Ihnen</h2>
            <p>
              Für Betriebe in Mühlhausen und Umgebung kommen wir in den Betrieb. Das spart Ihren
              Leuten die Fahrzeit und erhöht die Teilnahmequote deutlich.
            </p>
          </div>
        </div>
      </Section>

      {/* ---- Warum überhaupt -------------------------------------------------- */}
      <Section flaeche="pine" labelledBy="warum-h">
        <div className="split">
          <div className="stack">
            <p className="tag">Vor der Buchung · Ihre Zahlen</p>
            <h2 id="warum-h">Rechnen Sie zuerst mit Ihren eigenen Daten.</h2>
            <p className="lede">
              Muskel-Skelett-Erkrankungen gehören bundesweit zu den häufigsten Ursachen für
              Arbeitsunfähigkeit. Ob das auf Ihren Betrieb zutrifft, steht in Ihrem
              Gesundheitsbericht — nicht in einer Broschüre.
            </p>
          </div>
          <div className="stack">
            <p>
              Fordern Sie den Gesundheitsbericht bei Ihrer Krankenkasse an. Er zeigt, welche
              Diagnosegruppen bei Ihnen tatsächlich Fehltage verursachen und in welchen
              Abteilungen.
            </p>
            <p>
              Wenn Muskel-Skelett-Beschwerden dort keine Rolle spielen, ist ein Rückenprogramm bei
              Ihnen die falsche Maßnahme. Wir sagen Ihnen das im Erstgespräch, statt Ihnen einen
              Gesundheitstag zu verkaufen, der nichts verändert.
            </p>
            <p className="muted">
              Was wir nicht leisten: arbeitsmedizinische Vorsorge, Gefährdungsbeurteilung nach
              ArbSchG und betriebsärztliche Betreuung. Das ist Sache Ihres Betriebsarztes.
            </p>
          </div>
        </div>
      </Section>

      {/* ---- Angebote ---------------------------------------------------------- */}
      <Section flaeche="paper" labelledBy="angebote-h">
        <div className="head">
          <p className="tag">{ANGEBOTE.length} Bausteine · einzeln oder kombiniert</p>
          <h2 id="angebote-h">Was wir anbieten.</h2>
          <p className="lede">
            Ein einzelner Aktionstag verändert erfahrungsgemäß wenig. Wirkung entsteht über
            Wiederholung — deshalb steht das Programm an erster Stelle und der Gesundheitstag an
            dritter.
          </p>
        </div>

        <div className="grid grid--2 head__after">
          {ANGEBOTE.map((a) => (
            <div className="step" key={a.h}>
              <p className="step__k">{a.k}</p>
              <h3>{a.h}</h3>
              <p>{a.p}</p>
            </div>
          ))}
        </div>

        {ruecken ? (
          <div className="note head__after">
            <p><strong>Preisbeispiel.</strong></p>
            <p>
              Das Programm „{ruecken.titel}" kostet als Einzelbuchung {euro(ruecken.preis)} für{' '}
              {ruecken.einheiten} Einheiten à {ruecken.minuten} Minuten. Für Gruppen im Betrieb
              erstellen wir ein Angebot nach Teilnehmerzahl und Aufwand.
            </p>
            <p>
              {/* TODO Steuerberatung: Abgrenzung Heilbehandlung / Prävention und die
                  Behandlung von Firmenleistungen bestätigen lassen. */}
              Leistungen ohne therapeutisches Ziel sind nicht nach § 4 Nr. 14 UStG befreit.
              Angebote für Unternehmen weisen wir deshalb zuzüglich 19 Prozent Umsatzsteuer aus.
            </p>
          </div>
        ) : null}
      </Section>

      {/* ---- Ablauf ------------------------------------------------------------- */}
      <Section flaeche="chalk" labelledBy="ablauf-h">
        <div className="head">
          <p className="tag">4 Schritte · vom Erstgespräch zum Start</p>
          <h2 id="ablauf-h">Wie eine Zusammenarbeit beginnt.</h2>
        </div>
        <div className="grid grid--4 head__after">
          <div className="step">
            <p className="step__k">Schritt 1 · 30 Minuten</p>
            <h3>Erstgespräch</h3>
            <p>Telefonisch oder bei Ihnen. Was ist die Ausgangslage, welche Zahlen liegen vor, was ist das Ziel.</p>
          </div>
          <div className="step">
            <p className="step__k">Schritt 2 · schriftlich</p>
            <h3>Angebot</h3>
            <p>Umfang, Termine, Teilnehmerzahl, Preis, Umsatzsteuer. Keine Pauschalen ohne Leistungsbeschreibung.</p>
          </div>
          <div className="step">
            <p className="step__k">Schritt 3 · Ihre Kasse</p>
            <h3>Förderung klären</h3>
            <p>Wir liefern die Unterlagen, die Ihre Krankenkasse für die Förderzusage benötigt.</p>
          </div>
          <div className="step">
            <p className="step__k">Schritt 4 · Start</p>
            <h3>Durchführung</h3>
            <p>Feste Termine, feste Therapeutin, schriftliche Rückmeldung nach Abschluss — anonymisiert.</p>
          </div>
        </div>
      </Section>

      {/* ---- Formular ------------------------------------------------------------ */}
      <Section flaeche="paper" id="anfrage" labelledBy="form-h">
        <div className="split split--40">
          <div className="stack">
            <p className="tag">Anfrage · Antwort binnen 1 Werktag</p>
            <h2 id="form-h">Angebot anfordern.</h2>
            <p className="lede">
              Schildern Sie kurz die Ausgangslage. Wir melden uns mit Rückfragen oder direkt mit
              einem Vorschlag — und sagen Ihnen offen, wenn wir für Ihren Fall nicht die richtige
              Adresse sind.
            </p>
            <p className="muted">
              Lieber direkt sprechen?{' '}
              <a href={`tel:${praxis.telefonE164}`} className="num">{praxis.telefon}</a>
            </p>
            <p><Link className="btn btn--ghost" href="/preise/">Preise ansehen</Link></p>
          </div>
          <ContactForm art="firma" id="firmenanfrage" />
        </div>
      </Section>
    </Page>
  );
}
