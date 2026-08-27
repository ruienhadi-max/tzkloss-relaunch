import Link from 'next/link';
import { meta } from '@/lib/seo';
import { praxis, team } from '@/lib/content';
import { personenSchema } from '@/lib/schema';
import Page from '@/components/layout/Page';
import Section from '@/components/layout/Section';
import JsonLd from '@/components/JsonLd';
import Picture from '@/components/Picture';

export const metadata = meta({
  title: 'Das Team — Physio- und Ergotherapie Mühlhausen',
  description:
    'Die Therapeutinnen und Therapeuten des Therapiezentrums Uta Kloss in Mühlhausen mit Namen, Funktion und Zusatzqualifikationen — Bobath, Handtherapie, Manuelle Therapie, Lymphdrainage, Graphomotorik.',
  path: '/team/',
});

const FILTER = [
  { k: 'alle', label: 'Alle' },
  { k: 'Neurologie', label: 'Neurologie' },
  { k: 'Handtherapie', label: 'Handtherapie' },
  { k: 'Pädiatrie', label: 'Pädiatrie' },
  { k: 'Orthopädie und Schmerz', label: 'Orthopädie & Schmerz' },
  { k: 'Lymphdrainage', label: 'Lymphdrainage' },
];

export default function Team() {
  const behandelnde = team.filter((m) => m.fach !== 'verwaltung');
  const verwaltung = team.filter((m) => m.fach === 'verwaltung');

  return (
    <Page path="/team/">
      <Section flaeche="paper">
        <div className="hero__top">
          <div>
            <p className="tag">{behandelnde.length} Behandelnde · seit {praxis.gegruendet}</p>
            <h1>Sie behandelt ein Mensch, keine Praxis.</h1>
          </div>
          <p className="lede">
            Wer Sie behandelt, welche Zusatzqualifikation sie mitbringt und worauf sie
            spezialisiert ist, steht hier — nicht erst im Wartezimmer. In den Programmen bleibt
            die Zuständigkeit über die gesamte Laufzeit bei einer Person.
          </p>
        </div>

        {/* Der Filter erscheint nur mit JavaScript. Ohne ihn steht das vollständige
            Team in der Seite — sichtbar, durchsuchbar, vollständig. */}
        <div className="chips chips--light hero__doors" id="team-filter" role="group" aria-label="Nach Fachbereich filtern" hidden>
          {FILTER.map((f, i) => (
            <button
              key={f.k}
              className="chip chip--light"
              type="button"
              data-fach={f.k}
              aria-pressed={i === 0 ? 'true' : 'false'}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid grid--3 head__after" id="team-liste">
          {behandelnde.map((m) => (
            <article
              className="mem mem--gross"
              key={m.slug}
              id={m.slug}
              data-fach={[m.fach, ...m.schwerpunkte].join('|')}
            >
              {m.foto ? (
                <Picture
                  src={m.foto}
                  alt={`${m.name}, ${m.rolle}`}
                  sizes="(min-width: 64em) 30vw, (min-width: 40em) 45vw, 90vw"
                />
              ) : (
                <div className="mem__leer" aria-hidden="true" />
              )}
              <h2>{m.name}</h2>
              <p className="mem__role">{m.rolle}</p>

              {m.schwerpunkte.length ? (
                <p className="mem__fokus">
                  <span className="sr">Behandlungsschwerpunkte: </span>
                  {m.schwerpunkte.join(' · ')}
                </p>
              ) : null}

              {m.qualifikationen.length ? (
                <div className="quals">
                  {m.qualifikationen.map((q) => <span className="qual" key={q}>{q}</span>)}
                </div>
              ) : null}

              {/* TODO Praxis: ein Satz in Ich-Form je Person. Kann nicht geschrieben
                  werden, ohne die Person gefragt zu haben — Feld `zitat` in
                  content/team/*.md. Bis dahin bleibt die Karte ohne Zitat. */}
              {m.zitat ? <blockquote className="mem__zitat">{m.zitat}</blockquote> : null}
            </article>
          ))}
        </div>

        {verwaltung.length ? (
          <div className="head__after">
            <p className="tag">Anmeldung und Organisation</p>
            <div className="grid grid--4">
              {verwaltung.map((m) => (
                <article className="mem" key={m.slug} id={m.slug}>
                  {m.foto ? (
                    <Picture src={m.foto} alt={`${m.name}, ${m.rolle}`} sizes="(min-width: 64em) 22vw, 45vw" />
                  ) : null}
                  <h2>{m.name}</h2>
                  <p className="mem__role">{m.rolle}</p>
                </article>
              ))}
            </div>
          </div>
        ) : null}
      </Section>

      <Section flaeche="chalk" labelledBy="qual-h">
        <div className="split">
          <div className="stack">
            <p className="tag">Fortbildung · zu 100 % bezahlt</p>
            <h2 id="qual-h">Was hinter den Kürzeln steht.</h2>
            <p className="lede">
              Zusatzqualifikationen sind keine Dekoration. Sie entscheiden darüber, wer welchen
              Fall übernehmen kann — und sie sind der Grund, warum wir bestimmte Behandlungen
              überhaupt anbieten.
            </p>
          </div>
          <div className="stack">
            <p>
              <strong>Bobath.</strong> Behandlungskonzept für Menschen mit Schädigungen des
              zentralen Nervensystems. Grundlage unserer neurologischen Arbeit in beiden
              Fachbereichen.
            </p>
            <p>
              <strong>Manuelle Therapie.</strong> Gezielte Untersuchungs- und Behandlungstechniken
              an Gelenken, Muskeln und Nerven. Voraussetzung für die entsprechende
              Verordnungsposition.
            </p>
            <p>
              <strong>Manuelle Lymphdrainage.</strong> Technik zur Entstauung bei Lymph- und
              Lipödem, in der Regel kombiniert mit Kompressionsbandagierung.
            </p>
            <p>
              <strong>Handtherapie.</strong> Spezialisierung auf Hand und Unterarm nach Operation,
              Verletzung und bei Rheuma, einschließlich Schienenversorgung.
            </p>
            <p>
              <strong>Graphomotorik und Marburger Konzentrationstraining.</strong> Verfahren aus
              der Kinderergotherapie für Schreiben, Aufmerksamkeit und Arbeitsorganisation.
            </p>
          </div>
        </div>
      </Section>

      <Section flaeche="pine" labelledBy="cta-h">
        <div className="split">
          <div className="stack">
            <p className="tag">{praxis.telefon} · Wunschtherapeutin</p>
            <h2 id="cta-h">Sie möchten zu einer bestimmten Person?</h2>
            <p className="lede">
              Sagen Sie es bei der Terminvergabe. Wir können es nicht immer einrichten, aber wir
              sagen Ihnen ehrlich, wann es geht und wann nicht.
            </p>
            <div className="btn-row">
              <a className="btn btn--primary" href={`tel:${praxis.telefonE164}`}>{praxis.telefon}</a>
              <Link className="btn btn--onDeep" href="/kontakt/#termin">Rückruf anfragen</Link>
            </div>
          </div>
          <div className="card card--onDeep">
            <p className="tag">Wir suchen Verstärkung</p>
            <p>
              Wir stellen laufend Ergo- und Physiotherapeut:innen ein. Wenn du dir das hier
              ansiehst, weil du überlegst, bei uns zu arbeiten: Die Seite dafür ist die
              Karriereseite.
            </p>
            <p><Link href="/karriere/">Offene Stellen ansehen →</Link></p>
          </div>
        </div>
      </Section>

      <JsonLd data={personenSchema} />
    </Page>
  );
}
