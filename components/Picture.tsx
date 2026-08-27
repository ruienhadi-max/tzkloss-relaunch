import manifest from '@/public/img/manifest.json';

type Entry = { width: number; height: number; ratio: number; widths: { w: number; h: number }[] };
const M = manifest as Record<string, Entry>;

type Props = {
  /** Pfad ohne Breite und Endung, z. B. "/img/team/uta-kloss" */
  src: string;
  alt: string;
  /** sizes-Attribut. Ohne Angabe: volle Viewportbreite. */
  sizes?: string;
  /** Nur für das Hero-Bild. Alles andere lädt lazy. */
  priority?: boolean;
  className?: string;
};

/**
 * AVIF mit WebP-Fallback, feste width/height gegen Layout-Shift.
 * Bei `output: 'export'` gibt es keinen Image-Optimizer zur Laufzeit —
 * die Varianten kommen aus scripts/build-images.mjs.
 */
export default function Picture({ src, alt, sizes = '100vw', priority = false, className }: Props) {
  const entry = M[src];
  if (!entry) throw new Error(`Kein Bild im Manifest: ${src}. Läuft "npm run images"?`);

  const set = (fmt: string) => entry.widths.map(({ w }) => `${src}-${w}.${fmt} ${w}w`).join(', ');
  const largest = entry.widths[entry.widths.length - 1];

  return (
    <picture className={className}>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
      <img
        src={`${src}-${largest.w}.webp`}
        alt={alt}
        width={largest.w}
        height={largest.h}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
      />
    </picture>
  );
}
