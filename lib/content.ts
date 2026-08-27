import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';
import matter from 'gray-matter';
import { z } from 'zod';

const ROOT = path.join(process.cwd(), 'content');

function readYaml<S extends z.ZodTypeAny>(file: string, schema: S): z.output<S> {
  const raw = fs.readFileSync(path.join(ROOT, file), 'utf8');
  const parsed = yaml.load(raw);
  const result = schema.safeParse(parsed);
  if (!result.success) {
    throw new Error(`content/${file} ist ungültig:\n${result.error.toString()}`);
  }
  return result.data;
}

/** Alle Markdown-Dateien eines Ordners, sortiert nach `reihenfolge`. */
function readCollection<S extends z.ZodTypeAny>(
  dir: string,
  schema: S,
): (z.output<S> & { slug: string; body: string })[] {
  const abs = path.join(ROOT, dir);
  if (!fs.existsSync(abs)) return [];
  return fs
    .readdirSync(abs)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const { data, content } = matter(fs.readFileSync(path.join(abs, f), 'utf8'));
      const result = schema.safeParse(data);
      if (!result.success) {
        throw new Error(`content/${dir}/${f} ist ungültig:\n${result.error.toString()}`);
      }
      return { ...result.data, slug: f.replace(/\.md$/, ''), body: content.trim() };
    })
    .sort((a, b) => (a as { reihenfolge?: number }).reihenfolge! - (b as { reihenfolge?: number }).reihenfolge!);
}

/* -------------------------------------------------------------------------- */
/* Praxis                                                                     */
/* -------------------------------------------------------------------------- */

const OeffnungszeitSchema = z.object({
  tage: z.array(z.string()),
  von: z.string(),
  bis: z.string(),
});

const PraxisSchema = z.object({
  name: z.string(),
  kurzname: z.string(),
  claim: z.string(),
  gegruendet: z.number(),
  strasse: z.string(),
  plz: z.string(),
  ort: z.string(),
  region: z.string(),
  land: z.string(),
  geo: z.object({ lat: z.number(), lng: z.number() }),
  telefon: z.string(),
  telefonE164: z.string(),
  email: z.string(),
  emailJobs: z.string(),
  oeffnungszeiten: z.array(OeffnungszeitSchema),
  terminzusageWerktage: z.number(),
  therapeutinnen: z.number(),
  behandlungsraeume: z.number(),
  testimonialsAnzeigen: z.boolean().default(false),
  barrierefrei: z.boolean(),
  parkplaetze: z.string(),
  oepnv: z.string(),
});

export type Praxis = z.output<typeof PraxisSchema>;
export const praxis: Praxis = readYaml('praxis.yaml', PraxisSchema);

/* -------------------------------------------------------------------------- */
/* Kostenträger                                                               */
/* -------------------------------------------------------------------------- */

const KostentraegerSchema = z.object({
  reihenfolge: z.number(),
  name: z.string(),
  betrag: z.string(),
  paragraph: z.string().optional(),
  trifftZu: z.array(z.string()),
  selbstzahlung: z.boolean().optional(),
});

export type Kostentraeger = z.output<typeof KostentraegerSchema> & { slug: string; body: string };
export const kostentraeger = readCollection('kostentraeger', KostentraegerSchema) as Kostentraeger[];

/* -------------------------------------------------------------------------- */
/* Team                                                                       */
/* -------------------------------------------------------------------------- */

const TeamSchema = z.object({
  reihenfolge: z.number(),
  name: z.string(),
  rolle: z.string(),
  fach: z.enum(['physiotherapie', 'ergotherapie', 'verwaltung']),
  schwerpunkte: z.array(z.string()).default([]),
  qualifikationen: z.array(z.string()).default([]),
  foto: z.string().nullable().default(null),
  // Ein Satz in Ich-Form. Kann nicht erfunden werden — kommt von der Person.
  zitat: z.string().nullable().default(null),
});

export type Mitglied = z.output<typeof TeamSchema> & { slug: string; body: string };
export const team = readCollection('team', TeamSchema) as Mitglied[];

/* -------------------------------------------------------------------------- */
/* Programme                                                                  */
/* -------------------------------------------------------------------------- */

const ProgrammSchema = z.object({
  reihenfolge: z.number(),
  titel: z.string(),
  kurz: z.string(),
  wochen: z.number(),
  frequenz: z.string(),
  einheiten: z.number(),
  minuten: z.number(),
  preis: z.number(),
  herleitung: z.string(),
  umsatzsteuer: z.boolean().default(false),
  fach: z.string(),
  enthalten: z.array(z.string()),
  lead: z.boolean().default(false),
  href: z.string(),
});

export type Programm = z.output<typeof ProgrammSchema> & { slug: string; body: string };
export const programme = readCollection('programme', ProgrammSchema) as Programm[];

/* -------------------------------------------------------------------------- */
/* Leistungen                                                                 */
/* -------------------------------------------------------------------------- */

const LeistungSchema = z.object({
  reihenfolge: z.number(),
  titel: z.string(),
  kurz: z.string(),
  fach: z.string(),
  schwerpunkt: z.string(),
  dauer: z.string(),
  programm: z.string().nullable(),
  metaTitle: z.string(),
  metaBeschreibung: z.string(),
  fuerWen: z.array(z.string()),
  mitRezept: z.string(),
  ohneRezept: z.string(),
});

export type Leistung = z.output<typeof LeistungSchema> & { slug: string; body: string };

/** Slug ohne die führende Sortiernummer: "10-neurologie" -> "neurologie". */
export const leistungen: Leistung[] = readCollection('leistungen', LeistungSchema).map((l) => ({
  ...l,
  slug: l.slug.replace(/^\d+-/, ''),
}));

/* -------------------------------------------------------------------------- */
/* Preise (Einzelleistungen, Bestandsliste)                                   */
/* -------------------------------------------------------------------------- */

const PositionSchema = z.object({
  leistung: z.string(),
  privat: z.number().nullable(),
  minuten: z.number().nullable(),
  passiv: z.boolean().default(false),
});

const PreislisteSchema = z.object({
  stand: z.string(),
  quelle: z.string(),
  gruppen: z.array(
    z.object({
      titel: z.string(),
      hinweis: z.string().optional(),
      positionen: z.array(PositionSchema),
    }),
  ),
});

export type Preisliste = z.output<typeof PreislisteSchema>;
export const preisePhysio = readYaml('preise/physiotherapie.yaml', PreislisteSchema);
export const preiseErgo = readYaml('preise/ergotherapie.yaml', PreislisteSchema);

/* -------------------------------------------------------------------------- */
/* Ratgeber                                                                   */
/* -------------------------------------------------------------------------- */

const ArtikelSchema = z.object({
  reihenfolge: z.number(),
  titel: z.string(),
  kurz: z.string(),
  metaTitle: z.string(),
  metaBeschreibung: z.string(),
  datum: z.string(),
  aktualisiert: z.string().nullable().default(null),
  lesezeit: z.number(),
  fuerWen: z.string(),
  verwandt: z.array(z.string()).default([]),
});

export type Artikel = z.output<typeof ArtikelSchema> & { slug: string; body: string };

export const ratgeber: Artikel[] = readCollection('ratgeber', ArtikelSchema).map((a) => ({
  ...a,
  slug: a.slug.replace(/^\d+-/, ''),
}));

/* -------------------------------------------------------------------------- */
/* FAQ                                                                        */
/* -------------------------------------------------------------------------- */

const FaqSchema = z.object({
  reihenfolge: z.number(),
  frage: z.string(),
  seiten: z.array(z.string()),
});

export type Faq = z.output<typeof FaqSchema> & { slug: string; body: string };
export const faqs = readCollection('faq', FaqSchema) as Faq[];

export function faqFuer(seite: string): Faq[] {
  return faqs.filter((f) => f.seiten.includes(seite));
}

/* -------------------------------------------------------------------------- */
/* Testimonials — HWG-kritisch, siehe components/content/Testimonials.tsx      */
/* -------------------------------------------------------------------------- */

const TestimonialSchema = z.object({
  reihenfolge: z.number(),
  name: z.string(),
  quelle: z.string(),
  /** Datum der schriftlichen Veröffentlichungsfreigabe. Fehlt sie, fehlt die Grundlage. */
  freigabe: z.string().nullable().default(null),
});

export type Testimonial = z.output<typeof TestimonialSchema> & { slug: string; body: string };
export const testimonials = readCollection('testimonials', TestimonialSchema) as Testimonial[];

/* -------------------------------------------------------------------------- */
/* Helfer                                                                     */
/* -------------------------------------------------------------------------- */

export const euro = (n: number): string =>
  new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(n);

export const euroExakt = (n: number): string =>
  new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2 }).format(n);

/** Preis je Therapeutenstunde — die Leitkennzahl dieses Projekts. */
export const proStunde = (preis: number, einheiten: number, minuten: number): number =>
  preis / ((einheiten * minuten) / 60);
