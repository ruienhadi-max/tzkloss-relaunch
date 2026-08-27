import Link from 'next/link';
import { praxis } from '@/lib/content';

export default function Footer() {
  return (
    <footer className="ftr on-deep">
      <div className="wrap">
        <div className="ftr__grid">
          <div>
            <p className="ftr__brand">{praxis.name}</p>
            <p style={{ marginTop: '0.7em' }}>
              {praxis.claim}. {praxis.strasse}, {praxis.plz} {praxis.ort}.
            </p>
            <p style={{ marginTop: '0.7em' }}>
              <a href={`tel:${praxis.telefonE164}`} className="num">{praxis.telefon}</a>
              <br />
              <a href={`mailto:${praxis.email}`}>{praxis.email}</a>
            </p>
          </div>

          <div>
            <h2 className="ftr__h">Behandlung</h2>
            <ul>
              <li><Link href="/nach-dem-schlaganfall/">Nach dem Schlaganfall</Link></li>
              <li><Link href="/leistungen/neurologie/">Neurologie</Link></li>
              <li><Link href="/leistungen/handtherapie/">Handtherapie</Link></li>
              <li><Link href="/leistungen/orthopaedie-schmerz/">Orthopädie &amp; Schmerz</Link></li>
              <li><Link href="/leistungen/paediatrie/">Pädiatrie</Link></li>
              <li><Link href="/leistungen/lymphdrainage/">Lymphdrainage</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="ftr__h">Kosten</h2>
            <ul>
              <li><Link href="/preise/">Programme</Link></li>
              <li><Link href="/preise/#einzelleistungen">Privatpreise</Link></li>
              <li><Link href="/#kostentraeger">Kostenträger-Finder</Link></li>
              <li><Link href="/fuer-unternehmen/">Für Unternehmen</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="ftr__h">Praxis</h2>
            <ul>
              <li><Link href="/team/">Team</Link></li>
              <li><Link href="/kontakt/">Kontakt &amp; Anfahrt</Link></li>
              <li><Link href="/ratgeber/">Ratgeber</Link></li>
              <li><Link href="/karriere/">Karriere</Link></li>
              <li><Link href="/impressum/">Impressum</Link></li>
              <li><Link href="/datenschutz/">Datenschutz</Link></li>
            </ul>
          </div>
        </div>

        <div className="ftr__base">
          <span>© {new Date().getFullYear()} {praxis.name}</span>
          <span className="num">
            {praxis.oeffnungszeiten
              .map((z) => `${kurz(z.tage)} ${z.von}–${z.bis}`)
              .join(' · ')}
          </span>
        </div>
      </div>
    </footer>
  );
}

const TAG: Record<string, string> = {
  Monday: 'MO', Tuesday: 'DI', Wednesday: 'MI', Thursday: 'DO',
  Friday: 'FR', Saturday: 'SA', Sunday: 'SO',
};

function kurz(tage: string[]): string {
  if (tage.length === 1) return TAG[tage[0]];
  return `${TAG[tage[0]]}–${TAG[tage[tage.length - 1]]}`;
}
