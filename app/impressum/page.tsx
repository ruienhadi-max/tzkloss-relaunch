import { meta } from '@/lib/seo';
import { praxis } from '@/lib/content';
import Page from '@/components/layout/Page';
import Section from '@/components/layout/Section';

export const metadata = meta({
  title: 'Impressum',
  description: 'Anbieterkennzeichnung nach § 5 DDG für therapiezentrum-kloss.de.',
  path: '/impressum/',
});

/*
 * TODO Rechtsprüfung — vor dem Livegang durch den Anwalt ergänzen und freigeben:
 *
 *  1. Firmierung. Das bisherige Impressum nennt „Ergotherapie Uta Kloss GbR",
 *     die Website und die Beschilderung „Therapiezentrum Uta Kloss GbR".
 *     Eine der beiden Angaben ist zu korrigieren.
 *  2. Vertretungsberechtigte Gesellschafterinnen mit vollständigen Namen.
 *  3. Umsatzsteuer-Identifikationsnummer, falls vorhanden (§ 5 Abs. 1 Nr. 6 DDG).
 *  4. Gesetzliche Berufsbezeichnung, Staat der Verleihung und die maßgeblichen
 *     berufsrechtlichen Regelungen mit Fundstelle (§ 5 Abs. 1 Nr. 5 DDG) —
 *     für Physiotherapie und Ergotherapie gesondert.
 *  5. Zuständige Aufsichtsbehörde.
 *  6. Angaben zur Berufshaftpflichtversicherung mit Geltungsraum.
 *  7. Hinweis zur Verbraucherstreitbeilegung (§ 36 VSBG).
 *  8. Inhaltlich Verantwortliche für die redaktionellen Inhalte.
 */

export default function Impressum() {
  return (
    <Page path="/impressum/">
      <Section flaeche="paper" narrow>
        <p className="tag">Anbieterkennzeichnung · § 5 DDG</p>
        <h1>Impressum</h1>

        <div className="prose head__after">
          <div className="note">
            <p>
              <strong>Entwurf.</strong> Diese Seite trägt die Struktur und die Angaben, die aus
              den bisherigen Veröffentlichungen der Praxis bekannt sind. Die vollständigen und
              verbindlichen Angaben kommen von der Rechtsberatung. Die offenen Punkte stehen als
              Kommentar im Quelltext dieser Seite und in der README.
            </p>
          </div>

          <h2>Anbieter</h2>
          <p>
            {praxis.name}
            <br />
            {praxis.strasse}
            <br />
            {praxis.plz} {praxis.ort}
          </p>

          <h2>Vertreten durch</h2>
          <p>Uta Kloss und Sabrina Kloss, Gesellschafterinnen</p>

          <h2>Kontakt</h2>
          <p>
            Telefon: <a href={`tel:${praxis.telefonE164}`}>{praxis.telefon}</a>
            <br />
            E-Mail: <a href={`mailto:${praxis.email}`}>{praxis.email}</a>
          </p>

          <h2>Rechtsform und Registerangaben</h2>
          <p>
            Gesellschaft bürgerlichen Rechts. Gerichtsstand Mühlhausen. Zugelassener
            Heilmittelerbringer nach § 124 SGB V für Physiotherapie und Ergotherapie.
          </p>

          <h2>Umsatzsteuer</h2>
          <p>
            Heilbehandlungen im Bereich der Humanmedizin sind nach § 4 Nr. 14 UStG von der
            Umsatzsteuer befreit. Für Leistungen ohne therapeutisches Ziel wird Umsatzsteuer
            ausgewiesen.
          </p>

          <h2>Berufsbezeichnung und berufsrechtliche Regelungen</h2>
          <p>
            <em>Wird von der Rechtsberatung ergänzt: gesetzliche Berufsbezeichnungen, Staat der
            Verleihung, maßgebliche berufsrechtliche Regelungen und Fundstelle sowie die
            zuständige Aufsichtsbehörde.</em>
          </p>

          <h2>Berufshaftpflichtversicherung</h2>
          <p><em>Wird von der Rechtsberatung ergänzt: Versicherer, Anschrift, räumlicher Geltungsbereich.</em></p>

          <h2>Verbraucherstreitbeilegung</h2>
          <p><em>Wird von der Rechtsberatung ergänzt (§ 36 VSBG).</em></p>

          <h2>Haftung für Inhalte und Links</h2>
          <p>
            Für die Inhalte dieser Website sind wir als Diensteanbieter nach den allgemeinen
            Gesetzen verantwortlich. Für die Inhalte verlinkter externer Seiten ist deren
            jeweiliger Anbieter verantwortlich. Zum Zeitpunkt der Verlinkung waren keine
            Rechtsverstöße erkennbar. Bei Bekanntwerden entfernen wir entsprechende Links
            umgehend.
          </p>

          <h2>Medizinischer Hinweis</h2>
          <p>
            Die Inhalte dieser Website dienen der allgemeinen Information. Sie ersetzen weder
            eine ärztliche Diagnose noch eine individuelle therapeutische Beratung und begründen
            keine Zusage eines Behandlungserfolgs.
          </p>
        </div>
      </Section>
    </Page>
  );
}
