import Link from 'next/link';
import { meta } from '@/lib/seo';
import { praxis, programme, faqFuer, team, euro } from '@/lib/content';
import { faqSchema, programmSchema } from '@/lib/schema';
import Page from '@/components/layout/Page';
import Section from '@/components/layout/Section';
import JsonLd from '@/components/JsonLd';
import Picture from '@/components/Picture';
import ProgramCard from '@/components/content/ProgramCard';
import Faq from '@/components/content/Faq';
import CareGap from '@/components/signature/CareGap';
import KostentraegerFinder from '@/components/signature/KostentraegerFinder';

export const metadata = meta({
  title: 'Nach dem Schlaganfall — Therapie in Mühlhausen, wenn die Reha endet',
  description:
    'Für Angehörige: Was nach der Reha zu Hause zu regeln ist, wie es weitergeht, wenn die Verordnung ausläuft, und wer die Weiterbehandlung bezahlt. Physio- und Ergotherapie in Mühlhausen.',
  path: '/nach-dem-schlaganfall/',
});

/* Die vier Fragen, die Angehörige tatsächlich stellen. Nicht die Fragen nach
   Behandlungsmethoden — die stellt in diesem Gespräch niemand. */
const FRAGEN = [
  {
    k: 'Frage 1',
    frage: '„Er will nicht mehr."',
    text: [
      'Das ist der häufigste Satz, den wir am Telefon hören, und er wird fast immer als Charakterfrage missverstanden. Antriebsminderung nach einem Schlaganfall ist in vielen Fällen ein neurologisches Symptom — je nach betroffener Region gehört sie unmittelbar zum Krankheitsbild. Daneben ist eine Depression nach Schlaganfall häufig und wird selten erkannt.',
      'Beides ist ein Fall für die Ärztin, nicht für gutes Zureden. Rufen Sie uns trotzdem an: Wir sagen Ihnen, was wir beobachten, worauf Sie achten können und wie ein Einstieg aussieht, der nicht nach Anstrengung aussieht.',
    ],
  },
  {
    k: 'Frage 2',
    frage: '„Ich wohne 300 Kilometer weg."',
    text: [
      'Das ist bei uns der Normalfall. Die meisten Angehörigen, mit denen wir sprechen, wohnen nicht in Mühlhausen und können nicht jede Woche kommen.',
      'Deshalb läuft die Organisation über uns und nicht über Sie: Terminplanung, Erinnerungen, Verlaufsbericht schriftlich per Post oder Mail. Das Erstgespräch können Sie telefonisch führen. Die Anleitung für Angehörige legen wir auf einen Termin, an dem Sie ohnehin vor Ort sind — auch zusammengelegt an einem Tag.',
    ],
  },
  {
    k: 'Frage 3',
    frage: '„Ist es zu spät?"',
    text: [
      'Die Vorstellung, nach sechs oder zwölf Monaten sei ein Endzustand erreicht, hält sich hartnäckig und ist in dieser Form überholt. Richtig ist: Die schnellsten Veränderungen liegen in den ersten Monaten. Ebenfalls richtig ist, dass das Nervensystem auch später auf gezielte, ausreichend häufige Übung reagiert.',
      'Wir versprechen Ihnen kein Ergebnis. Wir messen zu Beginn, wir messen nach sechs Wochen, und wenn sich in den Zielbereichen nichts bewegt, sagen wir Ihnen das und beenden das Programm. Das ist der Unterschied zwischen Behandlung und Beschäftigung.',
    ],
  },
  {
    k: 'Frage 4',
    frage: '„Was passiert, wenn die Verordnung ausläuft?"',
    text: [
      'Zuerst prüfen wir, ob eine Folgeverordnung möglich ist. Das ist in vielen Fällen der günstigere Weg, und wir stellen Ihrer Ärztin dafür einen schriftlichen Bericht mit Befund und Verlauf aus.',
      'Trägt die Verordnung nicht weiter, gibt es andere Töpfe — Pflegekasse, Unfallversicherung, private Zusatzversicherung. Welche für Ihren Fall infrage kommen, sehen Sie weiter unten, bevor irgendwo ein Preis steht.',
    ],
  },
];

const BEHANDLUNG = [
  {
    k: 'Physiotherapie · 45 Minuten',
    h: 'Bewegung und Gleichgewicht',
    p: 'Arbeit an Rumpfkontrolle, Stand und Gang, an der Belastung der betroffenen Seite und am Umgang mit Spastik. Behandelt wird nach dem Bobath-Konzept, in der Praxis oder in der Wohnung.',
  },
  {
    k: 'Ergotherapie · 45 Minuten',
    h: 'Arm, Hand und Alltag',
    p: 'Einsatz der betroffenen Hand im Alltag statt isolierter Übung. Je nach Befund mit Forced-Use-Ansätzen, Spiegeltherapie und konkreten Alltagsaufgaben: anziehen, schneiden, schreiben, Tasse halten.',
  },
  {
    k: 'Ergotherapie · 30 Minuten',
    h: 'Aufmerksamkeit und Gedächtnis',
    p: 'Hirnleistungstraining bei Konzentrations-, Gedächtnis- und Planungsstörungen. Diese Einschränkungen fallen Angehörigen oft später auf als die körperlichen — und behindern die Rückkehr in den Alltag stärker.',
  },
  {
    k: 'Angehörige · je Block',
    h: 'Anleitung für zu Hause',
    p: 'Sie lernen, wie Sie unterstützen, ohne abzunehmen — beim Transfer, beim Anziehen, beim Üben. Falsch gemeinte Hilfe ist der häufigste Grund, warum Fortschritte zu Hause wieder verloren gehen.',
  },
];

export default function Schlaganfall() {
  const faqs = faqFuer('schlaganfall');
  const neuro = programme.find((p) => p.slug === '10-neuro-nachsorge')!;
  const neuroTeam = team.filter((m) => m.schwerpunkte.includes('Neurologie'));

  return (
    <Page path="/nach-dem-schlaganfall/">
      {/* ---- Hero ---------------------------------------------------------- */}
      <Section flaeche="paper">
        <div className="hero__top">
          <div>
            <p className="tag">Für Angehörige · Lesezeit 6 Minuten</p>
            <h1>Die Klinik entlässt. Und dann stehen Sie da.</h1>
          </div>
          <p className="lede">
            Diese Seite ist nicht für Ihre Mutter oder Ihren Vater geschrieben, sondern für Sie.
            Für die Person, die die Anrufe macht, die Termine organisiert und am Ende entscheidet,
            ob und wie es weitergeht.
          </p>
        </div>

        <div className="hero__doors">
          <div className="split split--60">
            <div className="stack">
              <p>
                Nach einer neurologischen Rehabilitation bricht die Versorgungsdichte von einem Tag
                auf den anderen ein. In der Klinik gab es Therapie an fünf oder sechs Tagen die
                Woche. Zu Hause bleiben sechs Einheiten je Verordnung, verteilt über Wochen — und
                die Wartezeit bis zur nächsten.
              </p>
              <p>
                Wir behandeln in Mühlhausen seit {new Date().getFullYear() - praxis.gegruendet}{' '}
                Jahren Menschen nach Schlaganfall, mit Physio- und Ergotherapie unter einem Dach.
                Was auf dieser Seite steht, ist das, was wir Angehörigen am Telefon erklären —
                nur ausführlicher.
              </p>
              <div className="btn-row">
                <a className="btn btn--primary" href={`tel:${praxis.telefonE164}`}>
                  {praxis.telefon} anrufen
                </a>
                <Link className="btn btn--ghost" href="#kostentraeger">
                  Erst prüfen, wer zahlt
                </Link>
              </div>
            </div>
            <Picture
              src="/img/praxis/praxis-02"
              alt="Ergotherapeutin und Patientin arbeiten gemeinsam an einer Tischaufgabe"
              sizes="(min-width: 64em) 35vw, 100vw"
              className="figure figure--portrait"
              priority
            />
          </div>
        </div>
      </Section>

      {/* ---- Versorgungslücke --------------------------------------------- */}
      <Section flaeche="pine" labelledBy="luecke-h">
        <div className="split split--40">
          <div className="stack">
            <p className="tag">6 Einheiten gegen 28 Wochen</p>
            <h2 id="luecke-h">Sechs Einheiten decken nicht, was ein Nervensystem braucht.</h2>
            <p className="lede">
              Eine Heilmittelverordnung umfasst in der Regel sechs Behandlungen. Die funktionelle
              Erholung nach einem Schlaganfall läuft über Monate und reagiert auf Wiederholung und
              Intensität, nicht auf Termine im Quartalsrhythmus.
            </p>
            <p className="muted">
              Diese Lücke ist kein Vorwurf an die Krankenkassen und kein Verkaufsargument. Sie ist
              der Grund, warum wir mit Ihnen über Alternativen sprechen, bevor die Verordnung
              ausläuft — und nicht erst danach.
            </p>
          </div>
          <CareGap />
        </div>
      </Section>

      {/* ---- Die vier Fragen ------------------------------------------------ */}
      <Section flaeche="paper" labelledBy="fragen-h">
        <div className="head">
          <p className="tag">4 Fragen · aus dem Telefonalltag</p>
          <h2 id="fragen-h">Was Angehörige uns wirklich fragen.</h2>
          <p className="lede">
            In fast dreißig Jahren hat uns niemand am Telefon nach einem Behandlungskonzept
            gefragt. Gefragt wird immer dasselbe — und zwar das hier.
          </p>
        </div>

        <div className="grid grid--2 head__after">
          {FRAGEN.map((f) => (
            <article className="qa" key={f.k}>
              <p className="tag tag--plain">{f.k}</p>
              <h3>{f.frage}</h3>
              {f.text.map((t, i) => <p key={i}>{t}</p>)}
            </article>
          ))}
        </div>
      </Section>

      {/* ---- Was wir tun ---------------------------------------------------- */}
      <Section flaeche="chalk" labelledBy="tun-h">
        <div className="head">
          <p className="tag">2 Fachbereiche · 1 Behandlungsplan</p>
          <h2 id="tun-h">Was in der Behandlung konkret passiert.</h2>
          <p className="lede">
            Physio- und Ergotherapie arbeiten bei uns am selben Fall und stimmen sich ab. Sie
            müssen nicht zwischen zwei Praxen pendeln und nicht zweimal dasselbe erzählen.
          </p>
        </div>

        <div className="grid grid--2 head__after">
          {BEHANDLUNG.map((b) => (
            <div className="step" key={b.h}>
              <p className="step__k">{b.k}</p>
              <h3>{b.h}</h3>
              <p>{b.p}</p>
            </div>
          ))}
        </div>

        {/* TODO Rechtsprüfung: Wirkaussagen bleiben Möglichkeit und Messung,
            keine Zusage (§ 3 HWG). Diese Formulierung nicht ohne Prüfung ändern. */}
        <div className="note honest head__after">
          <p><strong>Wir versprechen kein Ergebnis. Wir messen es.</strong></p>
          <p>
            Zu Beginn steht ein Befund mit standardisierten Messwerten. Nach sechs Wochen messen
            wir erneut, am Ende ein drittes Mal. Sie bekommen die Zahlen schriftlich — auch dann,
            wenn sie sich nicht verändert haben. Wenn eine Behandlung nicht wirkt, ändern wir sie
            oder beenden sie. Was wir nicht tun: sie fortsetzen, weil sie gebucht ist.
          </p>
        </div>
      </Section>

      {/* ---- Kostenträger VOR dem Preis ------------------------------------ */}
      <Section flaeche="paper" id="kostentraeger" labelledBy="ktf-h">
        <div className="head">
          <p className="tag">7 Finanzierungswege · Stand 2026</p>
          <h2 id="ktf-h">Wer zahlt die Weiterbehandlung?</h2>
          <p className="lede">
            Bevor wir über Kosten sprechen: In den meisten Fällen zahlt die Familie nicht alles
            selbst. Kreuzen Sie an, was zutrifft — auch stellvertretend für Ihre Angehörige.
          </p>
        </div>
        <div className="head__after">
          <KostentraegerFinder />
        </div>
      </Section>

      {/* ---- Programm ------------------------------------------------------- */}
      <Section flaeche="chalk" id="programm" labelledBy="prog-h">
        <div className="head">
          <p className="tag">12 Wochen · 24 Einheiten · {euro(neuro.preis)}</p>
          <h2 id="prog-h">Das Programm für die Zeit danach.</h2>
          <p className="lede">
            Wenn keine Verordnung mehr trägt und ein Kostenträger nicht greift, gibt es die
            Weiterbehandlung als festes Programm — mit Anfang, Ende und Abschlussbefund.
          </p>
        </div>

        <div className="split split--40 head__after">
          <ProgramCard p={neuro} detail />
          <div className="stack">
            <h3>Was Sie dafür bekommen</h3>
            <p>
              45 statt 20 Minuten je Termin. Dieselbe Therapeutin über die gesamten zwölf Wochen,
              nicht wechselnde Zuständigkeiten. Zwei Fachbereiche, ein Plan. Termine innerhalb von{' '}
              {praxis.terminzusageWerktage} Werktagen statt auf der Warteliste.
            </p>
            <p>
              Und einen schriftlichen Verlaufsbericht, den Sie der Hausärztin vorlegen können —
              er ist regelmäßig die Grundlage, auf der eine Folgeverordnung doch noch bewilligt wird.
            </p>
            <p className="muted">
              Das Programm lässt sich in zwei Blöcke à sechs Wochen teilen, wenn Sie die Entscheidung
              nicht auf einmal treffen möchten. Sprechen Sie uns darauf an.
            </p>
          </div>
        </div>
      </Section>

      {/* ---- Team ------------------------------------------------------------ */}
      <Section flaeche="paper" labelledBy="team-h">
        <div className="head">
          <p className="tag">{neuroTeam.length} Behandelnde mit neurologischem Schwerpunkt</p>
          <h2 id="team-h">Wer Ihre Angehörige behandelt.</h2>
          <p className="lede">
            Im Programm bleibt die Zuständigkeit bei einer Person. Sie wissen, wen Sie anrufen,
            und Sie müssen die Geschichte nicht jedes Mal neu erzählen.
          </p>
        </div>

        <div className="grid grid--4 head__after">
          {neuroTeam.map((m) => (
            <article className="mem" key={m.slug}>
              {m.foto ? (
                <Picture src={m.foto} alt={`${m.name}, ${m.rolle}`} sizes="(min-width: 64em) 22vw, 45vw" />
              ) : null}
              <h3>{m.name}</h3>
              <p className="mem__role">{m.rolle}</p>
              <div className="quals">
                {m.qualifikationen.map((q) => <span className="qual" key={q}>{q}</span>)}
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* ---- Grenzen --------------------------------------------------------- */}
      <Section flaeche="chalk" labelledBy="grenzen-h">
        <div className="split">
          <div className="stack">
            <p className="tag">Ehrlich · vor der Buchung</p>
            <h2 id="grenzen-h">Wann wir Ihnen abraten.</h2>
          </div>
          <div className="stack">
            <p>
              <strong>Wenn eine Folgeverordnung möglich ist.</strong> Dann ist sie fast immer der
              günstigere Weg. Wir schreiben den Bericht, mit dem Ihre Ärztin sie begründen kann.
            </p>
            <p>
              <strong>Wenn die Belastbarkeit noch nicht reicht.</strong> Direkt nach der Entlassung
              ist manchmal weniger mehr. Wir sagen Ihnen, wenn ein späterer Start sinnvoller ist.
            </p>
            <p>
              <strong>Wenn der Betroffene nicht will.</strong> Therapie gegen den ausdrücklichen
              Willen funktioniert nicht. Dann führen wir zuerst ein Gespräch — mit Ihnen, dann
              gemeinsam — und buchen nichts.
            </p>
            <p>
              <strong>Wenn ein anderer Anbieter näher ist.</strong> Bei zweimal wöchentlich über
              zwölf Wochen ist die Fahrzeit ein echter Faktor. Wir nennen Ihnen offen, wann sich
              der Weg nach Mühlhausen nicht lohnt.
            </p>
          </div>
        </div>
      </Section>

      {/* ---- FAQ ------------------------------------------------------------- */}
      <Section flaeche="paper" labelledBy="faq-h">
        <div className="head">
          <p className="tag">{faqs.length} Fragen · kurz beantwortet</p>
          <h2 id="faq-h">Häufige Fragen von Angehörigen.</h2>
        </div>
        <div className="head__after">
          <Faq items={faqs} />
        </div>
      </Section>

      {/* ---- CTA -------------------------------------------------------------- */}
      <Section flaeche="pine" id="termin" labelledBy="cta-h">
        <div className="split">
          <div className="stack">
            <p className="tag">{praxis.telefon} · MO–DO 07–18 · FR 07–14</p>
            <h2 id="cta-h">Rufen Sie an. Auch ohne den Betroffenen.</h2>
            <p className="lede">
              Sprechen Sie zuerst mit uns. Nicht mit dem Internet. Ein erstes Gespräch kostet
              nichts und verpflichtet zu nichts — auch nicht dazu, dass jemand mitkommt.
            </p>
            <div className="btn-row">
              <a className="btn btn--primary" href={`tel:${praxis.telefonE164}`}>{praxis.telefon}</a>
              <Link className="btn btn--onDeep" href="/kontakt/#termin">Rückruf anfragen</Link>
            </div>
          </div>
          <div className="card card--onDeep">
            <p className="tag">Was Sie bereithalten sollten</p>
            <p>Entlassungsbericht der Reha oder der Klinik, falls vorhanden</p>
            <p>Datum des Ereignisses</p>
            <p>Wer bisher behandelt hat und wie oft</p>
            <p>Ob ein Pflegegrad besteht oder beantragt ist</p>
            <p className="muted">
              Wenn Sie nichts davon zur Hand haben, rufen Sie trotzdem an. Wir sortieren das mit Ihnen.
            </p>
          </div>
        </div>
      </Section>

      <JsonLd data={[faqSchema(faqs), programmSchema(neuro)]} />
    </Page>
  );
}
