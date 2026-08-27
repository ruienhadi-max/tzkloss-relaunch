import Link from 'next/link';
import { meta } from '@/lib/seo';
import { praxis, team } from '@/lib/content';
import { SITE } from '@/lib/seo';
import Page from '@/components/layout/Page';
import Section from '@/components/layout/Section';
import JsonLd from '@/components/JsonLd';
import Picture from '@/components/Picture';

export const metadata = meta({
  title: 'Karriere — Ergotherapeut:in und Physiotherapeut:in in Mühlhausen',
  description:
    'Offene Stellen im Therapiezentrum Uta Kloss in Mühlhausen: Ergotherapie und Physiotherapie in Voll- oder Teilzeit. 30 Tage Urlaub, bezahlte Fortbildungen, Kita-Zuschuss.',
  path: '/karriere/',
});

/* Im Karrierebereich wird geduzt — so macht es die Praxis schon.
   Patienteninhalte und Recruiting sind vollständig getrennt: Auf dieser Seite
   steht nichts über Behandlung, und im Patientenbereich steht nichts über
   Bewerbungen. Die Bestandsseite hatte den Bewerbungs-FAQ mitsamt jobs@-Adresse
   auf der Leistungs- und auf der Kontaktseite stehen. */

const STELLEN = [
  {
    titel: 'Ergotherapeut:in (m/w/d)',
    art: 'Festanstellung · Voll- oder Teilzeit',
    text: 'Schwerpunkt Neurologie, Handtherapie oder Pädiatrie — je nachdem, wo du hinwillst. Einarbeitung im Team, keine Zeitvorgaben, die fachlich nicht zu halten sind.',
  },
  {
    titel: 'Physiotherapeut:in (m/w/d)',
    art: 'Festanstellung · Voll- oder Teilzeit',
    text: 'Orthopädie, Neurologie und Lymphdrainage. Wenn du Manuelle Therapie oder Bobath machen willst und noch nicht hast: Wir bezahlen die Fortbildung.',
  },
];

const BENEFITS = [
  { k: '30 Tage', h: 'Urlaub und flexible Zeiten', p: 'Arbeitszeitmodelle, die zu deiner Lebenssituation passen — auch wenn sie sich ändert.' },
  { k: '100 %', h: 'Bezahlte Fortbildungen', p: 'Kosten und Arbeitszeit. Wir haben ein Interesse daran, dass du mehr kannst als heute.' },
  { k: 'monatlich', h: 'Kita-Zuschuss', p: 'Damit Familie und Beruf nicht jeden Monat neu verhandelt werden müssen.' },
  { k: 'zusätzlich', h: 'Bonuszahlungen', p: 'Gute Arbeit soll sich auch auf dem Konto zeigen, nicht nur im Feedbackgespräch.' },
  { k: 'intern', h: 'Aufstieg möglich', p: 'Fachliche Leitungen kommen bei uns aus dem Team. Beide aktuellen Leitungen haben hier angefangen.' },
  { k: '2 Bereiche', h: 'Ergo und Physio im Haus', p: 'Du lernst am Fall vom anderen Fachbereich mit — das gibt es in getrennten Praxen nicht.' },
];

const FRAGEN = [
  {
    f: 'Muss ich eine klassische Bewerbung schreiben?',
    a: 'Nein. Eine kurze Mail mit deinem Namen, was du machst und wann du erreichbar bist, reicht völlig. Lebenslauf und Zeugnisse können später kommen.',
  },
  {
    f: 'Kann ich vorher hospitieren?',
    a: 'Ja, jederzeit. Du verbringst hier viel Zeit — es sollte passen. Melde dich, dann suchen wir einen Tag, an dem was los ist, nicht einen, an dem alles ruhig aussieht.',
  },
  {
    f: 'Bleibt meine Anfrage vertraulich?',
    a: 'Ja. Deine Anfrage geht an jobs@therapiezentrum-kloss.de und bleibt bei den Inhaberinnen. Du entscheidest, wie es weitergeht und wann.',
  },
  {
    f: 'Ich bin Berufseinsteiger:in. Lohnt sich das?',
    a: 'Ja. Du bekommst eine Einarbeitung mit fester Ansprechperson und übernimmst nicht am zweiten Tag einen vollen Terminplan. Sag uns, wo du unsicher bist — das ist eine Information, kein Makel.',
  },
];

export default function Karriere() {
  const behandelnde = team.filter((m) => m.fach !== 'verwaltung');

  return (
    <Page path="/karriere/">
      <Section flaeche="paper">
        <div className="hero__top">
          <div>
            <p className="tag">{STELLEN.length} offene Stellen · Mühlhausen</p>
            <h1>Arbeiten, wo Therapie noch Zeit hat.</h1>
          </div>
          <p className="lede">
            Wir sind {behandelnde.length} Behandelnde, Ergo- und Physiotherapie unter einem Dach,
            seit {praxis.gegruendet} in Mühlhausen. Wir suchen laufend Verstärkung — und wir sagen
            dir vorher, worauf du dich einlässt.
          </p>
        </div>

        <div className="grid grid--2 hero__doors">
          {STELLEN.map((s) => (
            <article className="door" key={s.titel}>
              <p className="tag tag--plain">{s.art}</p>
              <h2>{s.titel}</h2>
              <p>{s.text}</p>
              <a className="door__go" href={`mailto:${praxis.emailJobs}?subject=${encodeURIComponent(s.titel)}`}>
                Kurze Mail schreiben →
              </a>
            </article>
          ))}
        </div>
      </Section>

      <Section flaeche="chalk" labelledBy="benefits-h">
        <div className="head">
          <p className="tag">{BENEFITS.length} Punkte · konkret</p>
          <h2 id="benefits-h">Was du bekommst.</h2>
          <p className="lede">
            Keine Obstkörbe. Die Dinge, nach denen im Vorstellungsgespräch tatsächlich gefragt
            wird.
          </p>
        </div>
        <div className="grid grid--3 head__after">
          {BENEFITS.map((b) => (
            <div className="step" key={b.h}>
              <p className="step__k">{b.k}</p>
              <h3>{b.h}</h3>
              <p>{b.p}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section flaeche="paper" labelledBy="ehrlich-h">
        <div className="split">
          <div className="stack">
            <p className="tag">Ehrlich · vor der Bewerbung</p>
            <h2 id="ehrlich-h">Was du wissen solltest, bevor du dich meldest.</h2>
          </div>
          <div className="stack">
            <p>
              <strong>Mühlhausen ist eine Kleinstadt.</strong> 35.000 Einwohner, günstige Mieten,
              der Nationalpark Hainich vor der Tür. Wenn du Großstadt brauchst, wirst du hier
              nicht glücklich — das ist keine Frage von Eingewöhnung.
            </p>
            <p>
              <strong>Wir haben Wartelisten.</strong> Der Terminkalender ist voll, und das bleibt
              er. Was wir dir zusagen können, ist die Zeit je Behandlung — nicht ein leerer Tag.
            </p>
            <p>
              <strong>Neurologie ist anspruchsvoll.</strong> Ein großer Teil unserer Fälle ist
              neurologisch. Wenn dich das interessiert, lernst du hier viel. Wenn nicht, sag es
              früh — wir teilen dann anders ein.
            </p>
            <p>
              <strong>Wir sind eine GbR, kein Konzern.</strong> Entscheidungen fallen schnell und
              direkt, aber es gibt keine Personalabteilung, hinter der man sich verstecken kann.
            </p>
          </div>
        </div>
      </Section>

      <Section flaeche="chalk" labelledBy="weg-h">
        <div className="head">
          <p className="tag">4 Schritte · ohne Assessment-Center</p>
          <h2 id="weg-h">Dein Weg zu uns.</h2>
        </div>
        <div className="grid grid--4 head__after">
          <div className="step">
            <p className="step__k">Schritt 1 · unverbindlich</p>
            <h3>Melden</h3>
            <p>Kurze Mail oder Anruf. Mehr braucht es für den Anfang nicht.</p>
          </div>
          <div className="step">
            <p className="step__k">Schritt 2 · 1 Werktag</p>
            <h3>Rückruf</h3>
            <p>Wir melden uns und klären am Telefon, ob es grundsätzlich passt.</p>
          </div>
          <div className="step">
            <p className="step__k">Schritt 3 · vor Ort</p>
            <h3>Kennenlernen</h3>
            <p>Du siehst die Räume, das Team und den Alltag. Mit allen Fragen, die du hast.</p>
          </div>
          <div className="step">
            <p className="step__k">Schritt 4 · gerne</p>
            <h3>Hospitieren</h3>
            <p>Ein Tag mitlaufen, bevor du dich entscheidest. Bezahlt, versteht sich.</p>
          </div>
        </div>
      </Section>

      <Section flaeche="paper" labelledBy="team-h">
        <div className="head">
          <p className="tag">{behandelnde.length} Kolleg:innen</p>
          <h2 id="team-h">Mit denen arbeitest du.</h2>
        </div>
        <div className="grid grid--4 head__after">
          {behandelnde.slice(0, 8).map((m) => (
            <article className="mem" key={m.slug}>
              {m.foto ? (
                <Picture src={m.foto} alt={`${m.name}, ${m.rolle}`} sizes="(min-width: 64em) 22vw, 45vw" />
              ) : null}
              <h3>{m.name}</h3>
              <p className="mem__role">{m.rolle}</p>
            </article>
          ))}
        </div>
        <p className="head__after"><Link className="btn btn--ghost" href="/team/">Ganzes Team ansehen</Link></p>
      </Section>

      <Section flaeche="chalk" labelledBy="faq-h">
        <div className="head">
          <p className="tag">{FRAGEN.length} Fragen · von Bewerber:innen</p>
          <h2 id="faq-h">Häufige Fragen.</h2>
        </div>
        <div className="head__after">
          {FRAGEN.map((q) => (
            <details className="acc" key={q.f}>
              <summary>{q.f}</summary>
              <div><p>{q.a}</p></div>
            </details>
          ))}
        </div>
      </Section>

      <Section flaeche="pine" labelledBy="cta-h">
        <div className="stack">
          <p className="tag">{praxis.emailJobs}</p>
          <h2 id="cta-h">Schreib uns einfach.</h2>
          <p className="lede">
            Ein kurzes Hallo reicht. Wenn du lieber anrufst: {praxis.telefon}, montags bis
            donnerstags von 7 bis 18 Uhr.
          </p>
          <div className="btn-row">
            <a className="btn btn--primary" href={`mailto:${praxis.emailJobs}`}>{praxis.emailJobs}</a>
            <a className="btn btn--onDeep" href={`tel:${praxis.telefonE164}`}>{praxis.telefon}</a>
          </div>
        </div>
      </Section>

      <JsonLd
        data={STELLEN.map((s) => ({
          '@context': 'https://schema.org',
          '@type': 'JobPosting',
          title: s.titel,
          description: s.text,
          employmentType: ['FULL_TIME', 'PART_TIME'],
          hiringOrganization: { '@id': `${SITE}/#praxis` },
          jobLocation: {
            '@type': 'Place',
            address: {
              '@type': 'PostalAddress',
              streetAddress: praxis.strasse,
              postalCode: praxis.plz,
              addressLocality: praxis.ort,
              addressRegion: praxis.region,
              addressCountry: praxis.land,
            },
          },
          applicantLocationRequirements: { '@type': 'Country', name: 'DE' },
          directApply: false,
        }))}
      />
    </Page>
  );
}
