import Link from 'next/link';
import { notFound } from 'next/navigation';
import { meta } from '@/lib/seo';
import { praxis, leistungen, programme, team, faqFuer } from '@/lib/content';
import { faqSchema, programmSchema } from '@/lib/schema';
import Page from '@/components/layout/Page';
import Section from '@/components/layout/Section';
import JsonLd from '@/components/JsonLd';
import Picture from '@/components/Picture';
import Prose from '@/components/content/Prose';
import ProgramCard from '@/components/content/ProgramCard';
import Faq from '@/components/content/Faq';

export function generateStaticParams() {
  return leistungen.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = leistungen.find((x) => x.slug === slug);
  if (!l) return {};
  return meta({ title: l.metaTitle, description: l.metaBeschreibung, path: `/leistungen/${l.slug}/` });
}

export default async function LeistungSeite({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = leistungen.find((x) => x.slug === slug);
  if (!l) notFound();

  const programm = l.programm ? programme.find((p) => p.slug === l.programm) : undefined;
  const behandelnde = team.filter((m) => m.schwerpunkte.includes(l.schwerpunkt));
  const faqs = faqFuer('leistungen');
  const weitere = leistungen.filter((x) => x.slug !== l.slug);

  return (
    <Page path={`/leistungen/${l.slug}/`}>
      {/* ---- Kopf ---------------------------------------------------------- */}
      <Section flaeche="paper">
        <nav aria-label="Brotkrumen" className="crumbs">
          <Link href="/leistungen/">Leistungen</Link> <span aria-hidden="true">/</span> {l.titel}
        </nav>

        <div className="hero__top">
          <div>
            <p className="tag">{l.fach} · {l.dauer}</p>
            <h1>{l.titel}</h1>
          </div>
          <p className="lede">{l.kurz}</p>
        </div>

        <div className="split split--60 hero__doors">
          <div className="card">
            <p className="tag">Für wen · {l.fuerWen.length} Anlässe</p>
            <ul className="ticks">
              {l.fuerWen.map((f) => <li key={f}>{f}</li>)}
            </ul>
          </div>
          <div className="stack">
            <div className="step">
              <p className="step__k">Weg 1 · mit Verordnung</p>
              <p>{l.mitRezept}</p>
            </div>
            <div className="step step--accent">
              <p className="step__k">Weg 2 · ohne Verordnung</p>
              <p>{l.ohneRezept}</p>
            </div>
            <Link className="btn btn--ghost" href="/#kostentraeger">Kostenübernahme prüfen</Link>
          </div>
        </div>
      </Section>

      {/* ---- Inhalt --------------------------------------------------------- */}
      <Section flaeche="paper" tight>
        <div className="wrap--narrow" style={{ marginInline: 'auto', paddingInline: 0 }}>
          <Prose md={l.body} />
        </div>
      </Section>

      {/* ---- Wer behandelt --------------------------------------------------- */}
      {behandelnde.length > 0 ? (
        <Section flaeche="chalk" labelledBy="wer-h">
          <div className="head">
            <p className="tag">{behandelnde.length} Behandelnde · mit Zusatzqualifikation</p>
            <h2 id="wer-h">Wer Sie in diesem Bereich behandelt.</h2>
          </div>
          <div className="grid grid--4 head__after">
            {behandelnde.map((m) => (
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
      ) : null}

      {/* ---- Programm --------------------------------------------------------- */}
      {programm ? (
        <Section flaeche="paper" labelledBy="prog-h">
          <div className="head">
            <p className="tag">{programm.wochen} Wochen · {programm.einheiten} Einheiten</p>
            <h2 id="prog-h">Ohne Verordnung: das Programm.</h2>
            <p className="lede">
              Bevor Sie hier weiterlesen: Prüfen Sie zuerst, ob ein Kostenträger greift. In vielen
              Fällen zahlen Sie deutlich weniger als den Programmpreis oder gar nichts.
            </p>
          </div>
          <div className="split split--40 head__after">
            <ProgramCard p={programm} detail />
            <div className="stack">
              <h3>Warum ein Programm und keine Einzelstunde</h3>
              <p>
                Eine einzelne Behandlung verändert selten etwas, das über den Tag hinaus hält.
                Wirksam wird die Therapie über Wiederholung in ausreichender Frequenz — und das
                lässt sich nur planen, wenn Umfang und Zeitraum von Anfang an feststehen.
              </p>
              <p>
                Im Programm enthalten sind Eingangsbefund, Zwischen- und Abschlussmessung sowie der
                schriftliche Verlaufsbericht. Einzeln berechnet würden allein die Berichte einen
                erheblichen Teil des Unterschieds ausmachen.
              </p>
              <Link className="btn btn--ghost" href="/preise/">Alle Preise und die Herleitung</Link>
            </div>
          </div>
        </Section>
      ) : (
        <Section flaeche="paper" labelledBy="kosten-h">
          <div className="split">
            <div className="stack">
              <p className="tag">Kosten · Stand 2026</p>
              <h2 id="kosten-h">Was das kostet.</h2>
            </div>
            <div className="stack">
              <p>{l.ohneRezept}</p>
              <p className="muted">
                Die vollständige Preisliste mit allen Positionen steht auf der Preisseite. Vor
                Behandlungsbeginn nennen wir Ihnen die zu erwartende Gesamtsumme.
              </p>
              <div className="btn-row">
                <Link className="btn btn--ghost" href="/preise/">Preise ansehen</Link>
                <Link className="btn btn--ghost" href="/#kostentraeger">Kostenübernahme prüfen</Link>
              </div>
            </div>
          </div>
        </Section>
      )}

      {/* ---- FAQ ---------------------------------------------------------------- */}
      <Section flaeche="chalk" labelledBy="faq-h">
        <div className="head">
          <p className="tag">{faqs.length} Fragen · kurz beantwortet</p>
          <h2 id="faq-h">Häufige Fragen.</h2>
        </div>
        <div className="head__after">
          <Faq items={faqs} />
        </div>
      </Section>

      {/* ---- Weitere Bereiche ---------------------------------------------------- */}
      <Section flaeche="paper" tight labelledBy="weitere-h">
        <div className="head">
          <p className="tag">{weitere.length} weitere Bereiche</p>
          <h2 id="weitere-h">Das behandeln wir außerdem.</h2>
        </div>
        <div className="grid grid--4 head__after">
          {weitere.map((w) => (
            <Link className="cell" href={`/leistungen/${w.slug}/`} key={w.slug}>
              <p className="tag tag--plain">{w.fach}</p>
              <h3>{w.titel}</h3>
            </Link>
          ))}
        </div>
      </Section>

      {/* ---- CTA ------------------------------------------------------------------ */}
      <Section flaeche="pine" id="termin" labelledBy="cta-h">
        <div className="stack">
          <p className="tag">{praxis.telefon} · Termin</p>
          <h2 id="cta-h">Sprechen Sie zuerst mit uns.</h2>
          <p className="lede">
            Nicht mit dem Internet. Schildern Sie Ihren Fall am Telefon — wir sagen Ihnen, ob und
            wie wir helfen können und was der günstigste Weg dorthin ist.
          </p>
          <div className="btn-row">
            <a className="btn btn--primary" href={`tel:${praxis.telefonE164}`}>{praxis.telefon}</a>
            <Link className="btn btn--onDeep" href="/kontakt/#termin">Rückruf anfragen</Link>
          </div>
        </div>
      </Section>

      <JsonLd
        data={[
          faqSchema(faqs),
          ...(programm ? [programmSchema(programm)] : []),
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Leistungen', item: 'https://therapiezentrum-kloss.de/leistungen/' },
              { '@type': 'ListItem', position: 2, name: l.titel, item: `https://therapiezentrum-kloss.de/leistungen/${l.slug}/` },
            ],
          },
        ]}
      />
    </Page>
  );
}
