import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/seo';
import { leistungen, ratgeber } from '@/lib/content';

export const dynamic = 'force-static';

/**
 * Prioritäten bilden ab, was diese Website verdienen soll — nicht, was am
 * meisten Text hat. Die Schlaganfallseite ist die wichtigste Seite des Projekts.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const jetzt = new Date();

  const feste: [string, number, MetadataRoute.Sitemap[number]['changeFrequency']][] = [
    ['/', 1.0, 'monthly'],
    ['/nach-dem-schlaganfall/', 1.0, 'monthly'],
    ['/preise/', 0.9, 'monthly'],
    ['/leistungen/', 0.8, 'monthly'],
    ['/team/', 0.8, 'monthly'],
    ['/fuer-unternehmen/', 0.7, 'monthly'],
    ['/kontakt/', 0.7, 'yearly'],
    ['/ratgeber/', 0.6, 'monthly'],
    ['/karriere/', 0.5, 'monthly'],
    ['/impressum/', 0.1, 'yearly'],
    ['/datenschutz/', 0.1, 'yearly'],
  ];

  return [
    ...feste.map(([pfad, priority, changeFrequency]) => ({
      url: `${SITE}${pfad}`,
      lastModified: jetzt,
      changeFrequency,
      priority,
    })),
    ...leistungen.map((l) => ({
      url: `${SITE}/leistungen/${l.slug}/`,
      lastModified: jetzt,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...ratgeber.map((a) => ({
      url: `${SITE}/ratgeber/${a.slug}/`,
      lastModified: new Date(a.aktualisiert ?? a.datum),
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    })),
  ];
}
