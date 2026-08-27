import type { Metadata } from 'next';

export const SITE = 'https://therapiezentrum-kloss.de';

/**
 * Titel und Description werden je Seite von Hand geschrieben.
 * Diese Funktion setzt nur die Rahmenfelder, sie generiert keinen Text.
 */
export function meta({
  title, description, path, noindex = false,
}: { title: string; description: string; path: string; noindex?: boolean }): Metadata {
  const url = `${SITE}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      type: 'website',
      locale: 'de_DE',
      url,
      title,
      description,
      siteName: 'Therapiezentrum Uta Kloss GbR',
    },
  };
}
