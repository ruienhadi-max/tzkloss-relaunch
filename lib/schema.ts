import { praxis, team, programme, type Faq, type Programm } from './content';
import { SITE } from './seo';

const adresse = {
  '@type': 'PostalAddress',
  streetAddress: praxis.strasse,
  postalCode: praxis.plz,
  addressLocality: praxis.ort,
  addressRegion: praxis.region,
  addressCountry: praxis.land,
};

const oeffnungszeiten = praxis.oeffnungszeiten.map((z) => ({
  '@type': 'OpeningHoursSpecification',
  dayOfWeek: z.tage.map((t) => `https://schema.org/${t}`),
  opens: z.von,
  closes: z.bis,
}));

/** MedicalBusiness — das Basisobjekt, auf das alle Seiten verweisen. */
export const praxisSchema = {
  '@context': 'https://schema.org',
  '@type': ['MedicalBusiness', 'MedicalClinic'],
  '@id': `${SITE}/#praxis`,
  name: praxis.name,
  alternateName: praxis.kurzname,
  description: praxis.claim,
  url: SITE,
  telephone: praxis.telefonE164,
  email: praxis.email,
  foundingDate: String(praxis.gegruendet),
  address: adresse,
  geo: { '@type': 'GeoCoordinates', latitude: praxis.geo.lat, longitude: praxis.geo.lng },
  openingHoursSpecification: oeffnungszeiten,
  isAcceptingNewPatients: true,
  currenciesAccepted: 'EUR',
  medicalSpecialty: [
    'https://schema.org/PhysicalTherapy',
    'https://schema.org/Neurologic',
    'https://schema.org/Pediatric',
    'https://schema.org/Rheumatologic',
  ],
  availableService: [
    { '@type': 'MedicalTherapy', name: 'Physiotherapie' },
    { '@type': 'MedicalTherapy', name: 'Ergotherapie' },
    { '@type': 'MedicalTherapy', name: 'Neurologische Rehabilitation' },
    { '@type': 'MedicalTherapy', name: 'Handtherapie' },
    { '@type': 'MedicalTherapy', name: 'Manuelle Lymphdrainage' },
  ],
  areaServed: [
    { '@type': 'City', name: 'Mühlhausen' },
    { '@type': 'AdministrativeArea', name: 'Unstrut-Hainich-Kreis' },
  ],
  publicAccess: praxis.barrierefrei,
  ...(praxis.barrierefrei
    ? { amenityFeature: [{ '@type': 'LocationFeatureSpecification', name: 'Barrierefreier Zugang', value: true }] }
    : {}),
};

/** Physician je Teammitglied. Verwaltung bleibt außen vor. */
export const personenSchema = team
  .filter((m) => m.fach !== 'verwaltung')
  .map((m) => ({
    '@context': 'https://schema.org',
    '@type': 'Physician',
    '@id': `${SITE}/team/#${m.slug}`,
    name: m.name,
    jobTitle: m.rolle,
    worksFor: { '@id': `${SITE}/#praxis` },
    address: adresse,
    telephone: praxis.telefonE164,
    medicalSpecialty: m.schwerpunkte,
    ...(m.qualifikationen.length ? { knowsAbout: m.qualifikationen } : {}),
    ...(m.foto ? { image: `${SITE}${m.foto}-640.webp` } : {}),
  }));

export function faqSchema(items: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.frage,
      acceptedAnswer: { '@type': 'Answer', text: f.body.replace(/\s+/g, ' ').trim() },
    })),
  };
}

export function programmSchema(p: Programm) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE}/preise/#${p.slug}`,
    name: p.titel,
    description: p.kurz,
    serviceType: p.fach,
    provider: { '@id': `${SITE}/#praxis` },
    areaServed: { '@type': 'City', name: praxis.ort },
    offers: {
      '@type': 'Offer',
      price: p.preis,
      priceCurrency: 'EUR',
      url: `${SITE}/preise/`,
      availability: 'https://schema.org/InStock',
      description: `${p.einheiten} Einheiten à ${p.minuten} Minuten über ${p.wochen} Wochen`,
      priceSpecification: {
        '@type': 'PriceSpecification',
        price: p.preis,
        priceCurrency: 'EUR',
        valueAddedTaxIncluded: p.umsatzsteuer,
      },
    },
  };
}

export const alleProgrammSchemata = programme.map(programmSchema);
