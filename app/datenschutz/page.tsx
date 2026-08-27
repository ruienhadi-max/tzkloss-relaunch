import Link from 'next/link';
import { meta } from '@/lib/seo';
import { praxis } from '@/lib/content';
import Page from '@/components/layout/Page';
import Section from '@/components/layout/Section';

export const metadata = meta({
  title: 'Datenschutzerklärung',
  description: 'Wie diese Website mit personenbezogenen Daten umgeht: Server-Logs, Kontaktformular, keine Analyse, keine externen Schriften.',
  path: '/datenschutz/',
});

/*
 * TODO Rechtsprüfung — vor dem Livegang durch die Rechtsberatung prüfen und ergänzen:
 *
 *  1. Verantwortliche Stelle mit vollständiger Vertretung.
 *  2. Datenschutzbeauftragte:r — Bestellpflicht prüfen. Bei einer Praxis mit
 *     10 bis 14 Beschäftigten, die in erheblichem Umfang Gesundheitsdaten
 *     verarbeitet, ist das nach § 38 BDSG ernsthaft zu prüfen.
 *  3. Speicherfristen der Server-Logfiles beim Hoster, aus dem AV-Vertrag.
 *  4. Auftragsverarbeitungsvertrag mit dem Hoster (all-inkl).
 *  5. Rechtsgrundlagen und Löschfristen für Formularanfragen.
 *  6. Ergänzung, sobald ein Online-Buchungstool eingebunden wird.
 *  7. Die Verarbeitung von Patientendaten IN DER PRAXIS ist nicht Gegenstand
 *     dieser Erklärung — dafür braucht es eine eigene Patienteninformation
 *     nach Art. 13 DSGVO in Papierform.
 */

export default function Datenschutz() {
  return (
    <Page path="/datenschutz/">
      <Section flaeche="paper" narrow>
        <p className="tag">Art. 13 DSGVO · Stand August 2026</p>
        <h1>Datenschutz</h1>

        <div className="prose head__after">
          <div className="note">
            <p>
              <strong>Entwurf.</strong> Diese Erklärung beschreibt, was diese Website technisch
              tatsächlich tut. Die rechtliche Formulierung und die Fristen kommen von der
              Rechtsberatung. Offene Punkte stehen als Kommentar im Quelltext und in der README.
            </p>
          </div>

          <h2>Das Wichtigste zuerst</h2>
          <p>
            Diese Website lädt beim Aufruf nichts von Dritten. Keine Schriften von Google, keine
            Karten, keine Analyse, keine Werbenetzwerke, keine Social-Media-Elemente. Es werden
            keine Cookies gesetzt, die nicht technisch erforderlich sind, und es findet kein
            Tracking statt. Deshalb erscheint auf dieser Website auch kein Einwilligungsbanner —
            es gäbe nichts, worin Sie einwilligen könnten.
          </p>

          <h2>Verantwortliche Stelle</h2>
          <p>
            {praxis.name}
            <br />
            {praxis.strasse}, {praxis.plz} {praxis.ort}
            <br />
            <a href={`tel:${praxis.telefonE164}`}>{praxis.telefon}</a> ·{' '}
            <a href={`mailto:${praxis.email}`}>{praxis.email}</a>
          </p>

          <h2>Aufruf der Website (Server-Logfiles)</h2>
          <p>
            Beim Aufruf werden von unserem Hoster automatisch Daten verarbeitet, die Ihr Browser
            übermittelt: IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, übertragene Datenmenge,
            Browsertyp und Betriebssystem sowie die zuvor besuchte Seite. Diese Daten sind für
            den Betrieb und die Sicherheit der Website erforderlich.
          </p>
          <p>
            Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse liegt im
            technisch fehlerfreien und sicheren Betrieb.{' '}
            <em>Speicherfrist wird nach Vorlage des Auftragsverarbeitungsvertrags ergänzt.</em>
          </p>

          <h2>Schriften und Bilder</h2>
          <p>
            Alle Schriften werden von unserem eigenen Server ausgeliefert. Beim Aufruf dieser
            Website wird keine Verbindung zu Google Fonts oder einem anderen externen
            Schriftendienst hergestellt. Dasselbe gilt für alle Bilder.
          </p>

          <h2>Kontakt- und Rückrufformular</h2>
          <p>
            Wenn Sie das Formular nutzen, verarbeiten wir die von Ihnen angegebenen Daten — Name,
            Telefonnummer, gegebenenfalls E-Mail-Adresse, Thema und Ihre Nachricht — um Ihre
            Anfrage zu bearbeiten. Die Daten werden per E-Mail an uns übermittelt und nicht in
            einer Datenbank auf dem Webserver gespeichert.
          </p>
          <p>
            Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, soweit die Anfrage auf einen Vertrag
            gerichtet ist, im Übrigen Art. 6 Abs. 1 lit. f DSGVO.{' '}
            <em>Löschfrist wird von der Rechtsberatung ergänzt.</em>
          </p>
          <p>
            <strong>Bitte geben Sie im Formular keine Gesundheitsdaten an.</strong> Wir fragen
            bewusst weder nach Diagnosen noch nach Befunden. Diagnosen, Beschwerden und
            Behandlungsverläufe besprechen wir am Telefon oder in der Praxis, nicht über ein
            Webformular.
          </p>

          <h2>Spamschutz</h2>
          <p>
            Das Formular enthält ein für Sie unsichtbares Zusatzfeld, das automatisierte
            Einsendungen erkennt. Es werden dabei keine Daten an Dritte übermittelt und kein
            Captcha-Dienst eingebunden.
          </p>

          <h2>Externe Links</h2>
          <p>
            An einzelnen Stellen verlinken wir auf externe Angebote, etwa für eine Wegbeschreibung.
            Diese Links laden nichts automatisch. Erst wenn Sie sie anklicken, werden Daten an den
            jeweiligen Anbieter übertragen; dann gilt dessen Datenschutzerklärung.
          </p>

          <h2>Bewerbungen</h2>
          <p>
            Bewerbungen, die Sie an{' '}
            <a href={`mailto:${praxis.emailJobs}`}>{praxis.emailJobs}</a> senden, verarbeiten wir
            zur Durchführung des Bewerbungsverfahrens nach § 26 BDSG.{' '}
            <em>Aufbewahrungsfrist wird ergänzt.</em>
          </p>

          <h2>Ihre Rechte</h2>
          <p>
            Sie haben das Recht auf Auskunft (Art. 15), Berichtigung (Art. 16), Löschung
            (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20)
            und Widerspruch (Art. 21 DSGVO). Wenden Sie sich dafür an die oben genannte
            verantwortliche Stelle.
          </p>
          <p>
            Sie haben außerdem das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu
            beschweren. Zuständig ist der Thüringer Landesbeauftragte für den Datenschutz und
            die Informationsfreiheit.
          </p>

          <h2>Behandlung in der Praxis</h2>
          <p>
            Diese Erklärung betrifft ausschließlich die Website. Wie wir Ihre Daten im Rahmen
            einer Behandlung verarbeiten, erfahren Sie in der gesonderten Patienteninformation,
            die Sie beim ersten Termin erhalten.
          </p>

          <p>
            <Link href="/impressum/">Zum Impressum</Link>
          </p>
        </div>
      </Section>
    </Page>
  );
}
