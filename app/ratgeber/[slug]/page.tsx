import Link from 'next/link';
import { notFound } from 'next/navigation';
import { meta, SITE } from '@/lib/seo';
import { praxis, ratgeber } from '@/lib/content';
import Page from '@/components/layout/Page';
import Section from '@/components/layout/Section';
import JsonLd from '@/components/JsonLd';
import Prose from '@/components/content/Prose';

export function generateStaticParams() {
  return ratgeber.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = ratgeber.find((x) => x.slug === slug);
  if (!a) return {};
  return meta({ title: a.metaTitle, description: a.metaBeschreibung, path: `/ratgeber/${a.slug}/` });
}

export default async function Artikel({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = ratgeber.find((x) => x.slug === slug);
  if (!a) notFound();

  const verwandt = ratgeber.filter((x) => a.verwandt.includes(x.slug));

  return (
    <Page path={`/ratgeber/${a.slug}/`}>
      <Section flaeche="paper" narrow>
        <nav aria-label="Brotkrumen" className="crumbs">
          <Link href="/ratgeber/">Ratgeber</Link> <span aria-hidden="true">/</span> {a.titel}
        </nav>

        <p className="tag">
          {a.lesezeit} Minuten Lesezeit · für {a.fuerWen}
        </p>
        <h1 className="artikel__h1">{a.titel}</h1>
        <p className="lede head__after">{a.kurz}</p>

        <p className="artikel__datum">
          <time dateTime={a.datum}>
            Stand {new Date(a.datum).toLocaleDateString('de-DE', { month: 'long', year: 'numeric' })}
          </time>
          {a.aktualisiert ? (
            <>
              {' · '}
              <time dateTime={a.aktualisiert}>
                aktualisiert{' '}
                {new Date(a.aktualisiert).toLocaleDateString('de-DE', { month: 'long', year: 'numeric' })}
              </time>
            </>
          ) : null}
        </p>
      </Section>

      <Section flaeche="paper" narrow tight>
        <Prose md={a.body} />
      </Section>

      {/* Jeder Artikel endet mit dem Bezug zum Kostenträger-Finder, nicht mit
          einem Verkaufsblock. Wer hier ankommt, sucht Orientierung, kein Angebot. */}
      <Section flaeche="pine" narrow labelledBy="ktf-h">
        <div className="stack">
          <p className="tag">7 Finanzierungswege · Stand 2026</p>
          <h2 id="ktf-h">Wer würde das in Ihrem Fall bezahlen?</h2>
          <p className="lede">
            Die meisten Menschen zahlen Therapie nicht selbst — sie wissen nur nicht, welcher Topf
            für sie infrage kommt. Zwei Minuten, sieben Möglichkeiten, kein Formular.
          </p>
          <div className="btn-row">
            <Link className="btn btn--primary" href="/#kostentraeger">Kostenträger prüfen</Link>
            <a className="btn btn--onDeep" href={`tel:${praxis.telefonE164}`}>{praxis.telefon}</a>
          </div>
        </div>
      </Section>

      {verwandt.length ? (
        <Section flaeche="paper" narrow tight labelledBy="verwandt-h">
          <div className="head">
            <p className="tag">{verwandt.length} weitere Beiträge</p>
            <h2 id="verwandt-h">Das passt dazu.</h2>
          </div>
          <div className="grid grid--2 head__after">
            {verwandt.map((v) => (
              <Link className="cell" href={`/ratgeber/${v.slug}/`} key={v.slug}>
                <p className="tag tag--plain">{v.lesezeit} Minuten</p>
                <h3>{v.titel}</h3>
              </Link>
            ))}
          </div>
        </Section>
      ) : null}

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: a.titel,
          description: a.metaBeschreibung,
          datePublished: a.datum,
          ...(a.aktualisiert ? { dateModified: a.aktualisiert } : {}),
          author: { '@id': `${SITE}/#praxis` },
          publisher: { '@id': `${SITE}/#praxis` },
          mainEntityOfPage: `${SITE}/ratgeber/${a.slug}/`,
          inLanguage: 'de-DE',
        }}
      />
    </Page>
  );
}
