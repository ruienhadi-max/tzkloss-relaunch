import Link from 'next/link';
import { meta } from '@/lib/seo';
import { praxis, programme, faqFuer, team } from '@/lib/content';
import { faqSchema, alleProgrammSchemata } from '@/lib/schema';
import Page from '@/components/layout/Page';
import Section from '@/components/layout/Section';
import JsonLd from '@/components/JsonLd';
import Picture from '@/components/Picture';
import Doors from '@/components/content/Doors';
import ProgramCard from '@/components/content/ProgramCard';
import Gegenleistung from '@/components/content/Gegenleistung';
import Faq from '@/components/content/Faq';
import Testimonials from '@/components/content/Testimonials';
import CareGap from '@/components/signature/CareGap';
import KostentraegerFinder from '@/components/signature/KostentraegerFinder';

export const metadata = meta({
  title: 'Therapiezentrum Uta Kloss — Physio- und Ergotherapie in Mühlhausen',
  description:
    'Physiotherapie und Ergotherapie in Mühlhausen mit Schwerpunkt Neurologie. Behandlung nach Schlaganfall, bei MS und Parkinson — mit ärztlicher Verordnung oder ohne. Seit 1998.',
  path: '/',
});

const LEISTUNGEN = [
  { href: '/leistungen/neurologie/', k: 'Schwerpunkt seit 1998', h: 'Neurologie',
    p: 'Schlaganfall, Multiple Sklerose, Parkinson, Schädel-Hirn-Trauma. Bobath-zertifiziert, Physio- und Ergotherapie am selben Fall.' },
  { href: '/leistungen/handtherapie/', k: '12 Wochen nach OP', h: 'Handtherapie',
    p: 'Nach Verletzung, Operation oder bei Rheuma. Beweglichkeit, Kraft und Feinmotorik gezielt wiederherstellen.' },
  { href: '/leistungen/orthopaedie-schmerz/', k: '30 bis 45 Minuten', h: 'Orthopädie & Schmerz',
    p: 'Manuelle Therapie, Krankengymnastik und aktives Training bei Rücken-, Gelenk- und chronischen Schmerzen.' },
  { href: '/leistungen/paediatrie/', k: 'Ab 3 Jahren', h: 'Pädiatrie',
    p: 'Entwicklungsverzögerung, AD(H)S, Wahrnehmungs- und Graphomotorikstörungen. Kindgerecht und mit den Eltern zusammen.' },
  { href: '/leistungen/lymphdrainage/', k: '30, 45 oder 60 Minuten', h: 'Lymphdrainage',
    p: 'Manuelle Lymphdrainage und Kompressionsbandagierung bei Lymph- und Lipödem, nach Operation oder Bestrahlung.' },
  { href: '/fuer-unternehmen/', k: '600 € je Kopf und Jahr', h: 'Betriebliche Gesundheit',
    p: 'Rückenprogramme, Arbeitsplatzanalyse und Gesundheitstage — bei Ihnen im Betrieb im Unstrut-Hainich-Kreis.' },
];

const ABLAUF = [
  { k: 'Schritt 1 · 5 Minuten', h: 'Melden',
    p: 'Anrufen oder Rückruf anfragen. Sagen Sie kurz, worum es geht. Ob mit oder ohne Rezept spielt an dieser Stelle keine Rolle.' },
  { k: 'Schritt 2 · kostenfrei', h: 'Kosten klären',
    p: 'Wir prüfen mit Ihnen, welcher Kostenträger greift. Wenn eine Verordnung für Sie günstiger ist als ein Programm, sagen wir Ihnen das.' },
  { k: 'Schritt 3 · 45 Minuten', h: 'Befund',
    p: 'Erstgespräch mit Untersuchung und Messung. Am Ende steht ein Therapieplan mit Zielen, Frequenz und Dauer — schriftlich.' },
  { k: 'Schritt 4 · alle 6 Wochen', h: 'Behandeln und messen',
    p: 'Wir behandeln und prüfen den Fortschritt an festen Punkten gegen den Eingangsbefund. Wirkt etwas nicht, ändern wir es, statt es zu wiederholen.' },
];

export default function Startseite() {
  const faqs = faqFuer('start');
  const behandelnde = team.filter((m) => m.fach !== 'verwaltung');
  const vorschau = behandelnde.slice(0, 4);

  return (
    <Page path="/">
      {/* ---- Hero: die zwei Wege ------------------------------------------ */}
      <Section flaeche="paper">
        <div className="hero__top">
          <div>
            <p className="tag">Seit {praxis.gegruendet} in Mühlhausen</p>
            <h1>Die Reha endet. Die Genesung nicht.</h1>
          </div>
          <p className="lede">
            Wir behandeln seit {new Date().getFullYear() - praxis.gegruendet} Jahren Menschen nach
            Schlaganfall, mit Multipler Sklerose und Parkinson — und alles, was Bewegung und Alltag
            sonst einschränkt. Mit ärztlicher Verordnung. Oder ohne.
          </p>
        </div>

        <div className="hero__doors">
          <Doors />
        </div>

        {/*
          TODO Praxis bestätigen: Terminzusage in Werktagen und Zahl der
          Therapeut:innen stehen in content/praxis.yaml. Die Terminzusage ist eine
          Leistungszusage — sie muss operativ gehalten werden können.
        */}
        <div className="proof hero__proof">
          <div>
            <p className="proof__n">45 Minuten</p>
            <p className="proof__l">Behandlungszeit je Programmeinheit</p>
          </div>
          <div>
            <p className="proof__n">{praxis.terminzusageWerktage} Werktage</p>
            <p className="proof__l">bis zum ersten Termin im Programm</p>
          </div>
          <div>
            <p className="proof__n">{praxis.therapeutinnen}</p>
            <p className="proof__l">Therapeut:innen, Physio und Ergo im selben Haus</p>
          </div>
          <div>
            <p className="proof__n">{praxis.gegruendet}</p>
            <p className="proof__l">in Mühlhausen gegründet</p>
          </div>
        </div>
      </Section>

      {/* ---- Versorgungslücke -------------------------------------------- */}
      <Section flaeche="pine" labelledBy="luecke-h">
        <div className="split split--40">
          <div className="stack">
            <p className="tag">6 Einheiten gegen 28 Wochen</p>
            <h2 id="luecke-h">Sechs Einheiten decken nicht, was Ihr Nervensystem braucht.</h2>
            <p className="lede">
              Eine Heilmittelverordnung umfasst in der Regel sechs Behandlungen. Die funktionelle
              Erholung nach einem Schlaganfall läuft über Monate und reagiert auf Wiederholung und
              Intensität — nicht auf Termine im Quartalsrhythmus.
            </p>
            <p className="muted">
              Wir sagen Ihnen offen, wo die verordnete Menge endet und der Bedarf weitergeht.
              Was Sie damit machen, entscheiden Sie.
            </p>
          </div>
          <CareGap />
        </div>
      </Section>

      {/* ---- Signature: Kostenträger-Finder ------------------------------- */}
      <Section flaeche="paper" id="kostentraeger" labelledBy="ktf-h">
        <div className="head">
          <p className="tag">7 Finanzierungswege · Stand 2026</p>
          <h2 id="ktf-h">Wer zahlt Ihre Therapie?</h2>
          <p className="lede">
            „Ohne Rezept" heißt in Deutschland fast nie „aus eigener Tasche". Kreuzen Sie an, was
            auf Sie zutrifft. Wir zeigen Ihnen, welche Töpfe für Sie infrage kommen — bevor
            irgendwo ein Preis steht.
          </p>
        </div>

        <div className="head__after">
          <KostentraegerFinder />
        </div>
      </Section>

      {/* ---- Programme ---------------------------------------------------- */}
      <Section flaeche="chalk" labelledBy="prog-h">
        <div className="head">
          <p className="tag">3 Programme · 8 bis 12 Wochen</p>
          <h2 id="prog-h">Therapie als Weg, nicht als Einzeltermin.</h2>
          <p className="lede">
            Wer ein Ziel hat, braucht mehr als eine Behandlung. Unsere Programme haben einen Anfang,
            ein Ende und ein gemessenes Ergebnis. Sie wissen vom ersten Tag an, was passiert und was
            es kostet.
          </p>
        </div>

        <div className="grid grid--3 head__after">
          {programme.map((p) => <ProgramCard key={p.slug} p={p} />)}
        </div>

        {/* Der Preis steht nie allein — die Gegenleistung gehört daneben. */}
        <div className="head__after">
          <Gegenleistung />
        </div>

        {/* Die Praxis sagt an sichtbarer Stelle, wann Selbstzahlung NICHT sinnvoll
            ist. In einer Region, in der Geld zweimal umgedreht wird, ist das der
            stärkste Vertrauensbeweis — und der klarste Unterschied zur Konkurrenz. */}
        <div className="note honest head__after">
          <p><strong>Wann ein Programm für Sie nicht das Richtige ist.</strong></p>
          <p>
            Wenn Ihre Beschwerden neu sind und ärztlich noch nicht abgeklärt wurden, gehören Sie
            zuerst zum Arzt und nicht zu uns. Wenn eine Folgeverordnung möglich ist und fachlich
            ausreicht, ist sie der günstigere Weg — den Bericht dafür stellen wir Ihnen aus.
            Und wenn Sie eine einzelne Massage suchen, sind wir die falsche Adresse: Passive
            Anwendungen gibt es bei uns innerhalb einer Behandlung, nicht als Einzeltermin.
          </p>
          <p><Link href="/preise/">Alle Preise und die Herleitung dahinter ansehen →</Link></p>
        </div>
      </Section>

      {/* ---- Leistungsraster ---------------------------------------------- */}
      <Section flaeche="paper" id="leistungen" labelledBy="leist-h">
        <div className="head">
          <p className="tag">2 Fachbereiche · 1 Behandlungsplan</p>
          <h2 id="leist-h">Zwei Disziplinen, ein Plan.</h2>
          <p className="lede">
            Physiotherapie stellt Beweglichkeit, Kraft und Belastbarkeit wieder her. Ergotherapie
            bringt diese Fähigkeiten zurück in Ihren Alltag. Bei uns arbeiten beide Teams am selben
            Fall, ohne dass Sie zwischen zwei Praxen pendeln.
          </p>
        </div>

        <div className="grid grid--3 head__after">
          {LEISTUNGEN.map((l) => (
            <Link className="cell" href={l.href} key={l.href}>
              <p className="tag tag--plain">{l.k}</p>
              <h3>{l.h}</h3>
              <p>{l.p}</p>
            </Link>
          ))}
        </div>
      </Section>

      {/* ---- Ablauf -------------------------------------------------------- */}
      <Section flaeche="chalk" id="ablauf" labelledBy="ablauf-h">
        <div className="split split--60">
          <div className="stack">
            <p className="tag">4 Schritte · vom Anruf zum Termin</p>
            <h2 id="ablauf-h">So läuft es ab.</h2>
            <p className="lede">
              Sie müssen nicht wissen, welche Therapie Sie brauchen oder wer sie zahlt. Das ist
              unsere Aufgabe, nicht Ihre.
            </p>
            <div className="grid grid--2">
              {ABLAUF.map((s) => (
                <div className="step" key={s.h}>
                  <p className="step__k">{s.k}</p>
                  <h3>{s.h}</h3>
                  <p>{s.p}</p>
                </div>
              ))}
            </div>
          </div>
          <Picture
            src="/img/praxis/praxis-02"
            alt="Ergotherapeutin und Patientin arbeiten gemeinsam an einer Tischaufgabe"
            sizes="(min-width: 64em) 35vw, 100vw"
            className="figure figure--portrait"
          />
        </div>
      </Section>

      {/* ---- Team ---------------------------------------------------------- */}
      <Section flaeche="paper" id="team" labelledBy="team-h">
        <div className="head">
          <p className="tag">{behandelnde.length} Behandelnde · mit Namen</p>
          <h2 id="team-h">Sie behandelt ein Mensch, keine Praxis.</h2>
          <p className="lede">
            Im Programm bleiben Sie bei derselben Therapeutin. Wer Sie behandelt und welche
            Zusatzqualifikation sie mitbringt, sehen Sie hier — nicht erst im Wartezimmer.
          </p>
        </div>

        <div className="grid grid--4 head__after">
          {vorschau.map((m) => (
            <article className="mem" key={m.slug}>
              {m.foto ? (
                <Picture src={m.foto} alt={`${m.name}, ${m.rolle}`} sizes="(min-width: 64em) 22vw, 45vw" />
              ) : null}
              <h3>{m.name}</h3>
              <p className="mem__role">{m.rolle}</p>
              <div className="quals">
                {m.qualifikationen.slice(0, 3).map((q) => <span className="qual" key={q}>{q}</span>)}
              </div>
            </article>
          ))}
        </div>

        <p className="head__after">
          <Link className="btn btn--ghost" href="/team/">Das ganze Team ansehen</Link>
        </p>

        {/* TODO: Rechtsprüfung HWG § 11. Rendert nichts, solange
            content/praxis.yaml → testimonialsAnzeigen auf false steht.
            Siehe components/content/Testimonials.tsx. */}
        <Testimonials />
      </Section>

      {/* ---- FAQ ------------------------------------------------------------ */}
      <Section flaeche="chalk" labelledBy="faq-h">
        <div className="head">
          <p className="tag">{faqs.length} Fragen · aus dem Telefonalltag</p>
          <h2 id="faq-h">Was Patienten uns am Telefon fragen.</h2>
        </div>
        <div className="head__after">
          <Faq items={faqs} />
        </div>
      </Section>

      {/* ---- Abschluss ------------------------------------------------------ */}
      <Section flaeche="pine" id="termin" labelledBy="cta-h">
        <div className="split">
          <div className="stack">
            <p className="tag">{praxis.telefon} · MO–DO 07–18 · FR 07–14</p>
            <h2 id="cta-h">Rufen Sie an. Wir sortieren das mit Ihnen.</h2>
            <p className="lede">
              Sprechen Sie zuerst mit uns. Nicht mit dem Internet. Sagen Sie uns, was los ist —
              den Rest klären wir gemeinsam, bevor Sie irgendetwas buchen.
            </p>
            <div className="btn-row">
              <a className="btn btn--primary" href={`tel:${praxis.telefonE164}`}>{praxis.telefon}</a>
              <Link className="btn btn--onDeep" href="/kontakt/#termin">Rückruf anfragen</Link>
            </div>
          </div>

          <div className="card card--onDeep">
            <p className="tag">Goetheweg 130 · 99974 Mühlhausen</p>
            <p>{praxis.parkplaetze}</p>
            <p>{praxis.oepnv}</p>
            <p>Barrierefreier Zugang</p>
            <p><a href={`mailto:${praxis.email}`}>{praxis.email}</a></p>
          </div>
        </div>
      </Section>

      <JsonLd data={[faqSchema(faqs), ...alleProgrammSchemata]} />
    </Page>
  );
}
