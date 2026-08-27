/**
 * build-images.mjs
 *
 * Erzeugt AVIF und WebP in mehreren Breiten aus assets/img/**.
 * Bei `output: 'export'` läuft kein Next-Image-Optimizer, deshalb passiert das
 * zur Buildzeit und die Seiten geben <picture> mit festen width/height aus.
 *
 * Aufruf: npm run images  (läuft automatisch vor `next build`)
 */
import { readdir, mkdir, writeFile, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const SRC = 'assets/img';
const OUT = 'public/img';

const PRESETS = {
  team:   [320, 480, 640],
  praxis: [640, 960, 1440, 1920],
  _default: [640, 960, 1440],
};

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (/\.(jpe?g|png)$/i.test(entry.name)) yield full;
  }
}

const manifest = {};
let written = 0;
let skipped = 0;

for await (const file of walk(SRC)) {
  const rel = path.relative(SRC, file);
  const dir = path.dirname(rel);
  const base = path.basename(rel).replace(/\.(jpe?g|png)$/i, '');
  const group = dir.split(path.sep)[0];
  const widths = PRESETS[group] ?? PRESETS._default;

  const image = sharp(file);
  const meta = await image.metadata();
  const outDir = path.join(OUT, dir);
  if (!existsSync(outDir)) await mkdir(outDir, { recursive: true });

  const available = [];
  for (const w of widths) {
    if (w > meta.width) continue;
    const h = Math.round((meta.height / meta.width) * w);
    available.push({ w, h });
    for (const [fmt, opts] of [
      ['avif', { quality: 52, effort: 6 }],
      ['webp', { quality: 76 }],
    ]) {
      const target = path.join(outDir, `${base}-${w}.${fmt}`);
      // Nur neu erzeugen, wenn das Quellbild jünger ist als das Ergebnis.
      if (existsSync(target)) {
        const [s, t] = await Promise.all([stat(file), stat(target)]);
        if (t.mtimeMs > s.mtimeMs) { skipped++; continue; }
      }
      await sharp(file).resize(w).toFormat(fmt, opts).toFile(target);
      written++;
    }
  }

  manifest[`/img/${dir}/${base}`] = {
    width: meta.width,
    height: meta.height,
    ratio: +(meta.width / meta.height).toFixed(4),
    widths: available,
  };
}

await writeFile(path.join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 2));
console.log(`Bilder: ${written} erzeugt, ${skipped} unverändert, ${Object.keys(manifest).length} Quellen.`);
