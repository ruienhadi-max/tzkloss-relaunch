/**
 * strip-runtime.mjs — läuft nach `next build` über den statischen Export.
 *
 * WARUM:
 * Diese Website enthält keine einzige Client Component. Die gesamte Interaktion
 * (Kostenträger-Finder, Accordions, Menü, Teamfilter) liegt in public/js/site.js,
 * rund 4 KB Vanilla. Next liefert trotzdem den React-Runtime und den kompletten
 * RSC-Payload aus, damit eine Hydration stattfinden könnte, die hier nichts tut.
 *
 * Gemessen an der Startseite:
 *   HTML  96,8 KB → 37,4 KB   (61 % des Dokuments waren RSC-Payload)
 *   JS   ~176 KB gzip → 0     (7 Chunks, ausschließlich Framework)
 *
 * Zusätzlich wird das Stylesheet inline gezogen — ein render-blockierender
 * Roundtrip weniger vor dem ersten Pixel.
 *
 * WAS DAS KOSTET:
 * Kein Client-seitiges Routing und kein Link-Prefetching mehr. Jeder Klick ist
 * ein vollständiger Seitenaufruf — wie bei der WordPress-Bestandsseite auch.
 * Für eine Inhaltsseite ohne Anwendungszustand ist das der richtige Tausch.
 *
 * WENN DAS RÜCKGÄNGIG SOLL: diesen Schritt aus package.json "build" entfernen.
 */
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const OUT = 'out';

async function* htmlFiles(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) yield* htmlFiles(full);
    else if (e.name.endsWith('.html')) yield full;
  }
}

const MUSTER = [
  // Inline-RSC-Payload in allen Schreibweisen
  /<script>\(self\.__next_f=self\.__next_f\|\|\[\]\)\.push\([\s\S]*?\)<\/script>/g,
  /<script>self\.__next_f\.push\([\s\S]*?\)<\/script>/g,
  // Framework-Chunks
  /<script[^>]*src="\/_next\/static\/[^"]*\.js"[^>]*><\/script>/g,
  // Preloads auf ebendiese Chunks, in beliebiger Attributreihenfolge.
  // ACHTUNG: nur .js treffen. Next legt das Stylesheet im selben Ordner ab
  // (/_next/static/chunks/*.css) — wird es mitentfernt, ist die Seite ungestylt
  // und Lighthouse meldet trotzdem 100. Genau so ist es beim ersten Versuch passiert.
  /<link\b[^>]*\/_next\/static\/chunks\/[^"']*\.js[^>]*>/g,
];

let vorher = 0;
let nachher = 0;
let dateien = 0;
const cssCache = new Map();

/**
 * Das Stylesheet ist render-blockierend und knapp 6 KB brotli. Als eigener
 * Request kostet es unter simuliertem Mobilfunk einen vollen Roundtrip vor dem
 * ersten Pixel. Inline gespart: rund 300 ms LCP.
 */
async function css(href) {
  if (!cssCache.has(href)) {
    let text = await readFile(path.join(OUT, href.replace(/^\//, '')), 'utf8');
    // Relative url(...) im Stylesheet beziehen sich auf den Ort der CSS-Datei.
    // Inline im HTML würden sie gegen das Dokument aufgelöst und liefen ins Leere
    // (die Schriften kamen dadurch mit 404 zurück). Deshalb absolut umschreiben.
    const basis = path.posix.dirname(href);
    text = text.replace(/url\((['"]?)(?!data:|https?:|\/)([^'")]+)\1\)/g,
      (_, q, rel) => `url(${q}${path.posix.normalize(path.posix.join(basis, rel))}${q})`);
    cssCache.set(href, text);
  }
  return cssCache.get(href);
}

for await (const file of htmlFiles(OUT)) {
  const roh = await readFile(file, 'utf8');
  let html = roh;

  for (const m of MUSTER) html = html.replace(m, '');

  const stylesheets = [...html.matchAll(/<link rel="stylesheet" href="([^"]+\.css)"[^>]*>/g)];
  for (const [tag, href] of stylesheets) {
    html = html.replace(tag, `<style>${await css(href)}</style>`);
  }

  if (html === roh) continue;
  await writeFile(file, html);
  vorher += roh.length;
  nachher += html.length;
  dateien++;
}

const kb = (n) => (n / 1024).toFixed(1) + ' KB';
console.log(
  `Runtime entfernt und CSS inline: ${dateien} Seiten, ${kb(vorher)} → ${kb(nachher)} ` +
  `(${Math.round((1 - nachher / vorher) * 100)} % weniger HTML).`,
);
