import localFont from 'next/font/local';

/**
 * Selbst gehostet, WOFF2, font-display: swap.
 * Kein Request an fonts.googleapis.com oder fonts.gstatic.com beim Seitenaufruf
 * (DSGVO — in Deutschland ein Abmahnthema, keine Geschmacksfrage).
 *
 * Nur der latin-Subset ist eingebunden. Er deckt Deutsch vollständig ab:
 * äöüÄÖÜß liegen in U+0000–00FF, die typografischen Anführungszeichen „ "
 * und die Gedankenstriche in U+2000–206F, das Eurozeichen in U+20AC.
 *
 * Die Dateien sind zusätzlich auf den deutschen Zeichensatz und die tatsächlich
 * genutzten Schnittbereiche verkleinert: 153 KB → 67 KB. Siehe scripts/subset-fonts.py.
 *
 * next/font/local erzeugt zusätzlich eine metrisch angeglichene Fallback-Schrift
 * (size-adjust / ascent-override). Das hält den Layout-Shift beim Font-Swap
 * unter der CLS-Grenze, ohne dass wir die Metriken von Hand pflegen.
 */

export const display = localFont({
  src: '../assets/fonts/bricolage-grotesque-latin.woff2',
  variable: '--font-display',
  display: 'swap',
  // Die Datei ist auf 700–800 eingekocht (scripts/subset-fonts.py) — mehr
  // braucht die Display-Schrift auf dieser Seite nicht.
  weight: '700 800',
  preload: true,
  fallback: ['ui-sans-serif', 'system-ui', 'Segoe UI', 'sans-serif'],
});

export const sans = localFont({
  src: '../assets/fonts/inter-tight-latin.woff2',
  variable: '--font-sans',
  display: 'swap',
  weight: '400 600',
  preload: true,
  fallback: ['ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'sans-serif'],
});

export const mono = localFont({
  src: '../assets/fonts/jetbrains-mono-latin.woff2',
  variable: '--font-mono',
  display: 'swap',
  weight: '400 500',
  // Nach dem Subsetting nur noch 23 KB. Wird preloadet, weil die Mono-Zeile im
  // Kopf und das erste Kleinlabel über dem Falz stehen — ohne Preload schaltet
  // die Schrift dort spät um und schiebt den gesamten Seiteninhalt (CLS 0,06).
  preload: true,
  fallback: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
});

export const fontVars = `${display.variable} ${sans.variable} ${mono.variable}`;
