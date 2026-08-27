import Link from 'next/link';
import { meta } from '@/lib/seo';
import { praxis } from '@/lib/content';
import Page from '@/components/layout/Page';
import Section from '@/components/layout/Section';

export const metadata = meta({
  title: 'Anfrage eingegangen',
  description: 'Ihre Anfrage ist bei uns angekommen. Wir melden uns innerhalb eines Werktages.',
  path: '/danke/',
  noindex: true,
});

export default function Danke() {
  return (
    <Page path="/danke/">
      <Section flaeche="paper" narrow>
        <p className="tag">Eingegangen · Antwort binnen 1 Werktag</p>
        <h1>Ihre Anfrage ist da.</h1>

        <div className="stack head__after">
          <p className="lede">
            Wir haben Ihre Nachricht erhalten und melden uns innerhalb eines Werktages bei Ihnen —
            zu der Zeit, die Sie angegeben haben.
          </p>
          <h2>Was jetzt passiert</h2>
          <div className="grid grid--3">
            <div className="step">
              <p className="step__k">Schritt 1 · heute</p>
              <h3>Wir lesen mit</h3>
              <p>Ihre Anfrage landet direkt bei der Anmeldung, nicht in einem Sammelpostfach.</p>
            </div>
            <div className="step">
              <p className="step__k">Schritt 2 · 1 Werktag</p>
              <h3>Wir rufen an</h3>
              <p>Kurzes Gespräch: worum es geht, was möglich ist und welcher Kostenträger greift.</p>
            </div>
            <div className="step">
              <p className="step__k">Schritt 3 · danach</p>
              <h3>Termin oder Rat</h3>
              <p>Entweder wir vereinbaren einen Termin — oder wir sagen Ihnen, wer besser passt.</p>
            </div>
          </div>
          <p className="muted">
            Dringend? Rufen Sie an: <a href={`tel:${praxis.telefonE164}`} className="num">{praxis.telefon}</a>
          </p>
          <p><Link className="btn btn--ghost" href="/">Zurück zur Startseite</Link></p>
        </div>
      </Section>
    </Page>
  );
}
