import Link from 'next/link';
import { NAV } from '@/lib/nav';
import { praxis } from '@/lib/content';

/**
 * Die mobile Navigation ist ein <details>-Element. Sie funktioniert ohne
 * JavaScript, ist von Haus aus tastaturbedienbar und braucht keine Hydration.
 */
export default function Header({ path }: { path: string }) {
  const aktuell = (href: string) => (path === href ? 'page' : undefined);

  return (
    <header className="hdr">
      <div className="wrap hdr__in">
        <Link className="hdr__logo" href="/">
          Therapiezentrum Kloss
          <span>Physio &amp; Ergo · Mühlhausen</span>
        </Link>

        <nav className="hdr__nav" aria-label="Hauptnavigation">
          {NAV.filter((i) => !i.imPanel).map((i) => (
            <Link key={i.href} href={i.href} aria-current={aktuell(i.href)}>
              {i.label}
            </Link>
          ))}
        </nav>

        <a className="hdr__tel" href={`tel:${praxis.telefonE164}`}>
          {praxis.telefon}
        </a>
        <Link className="btn btn--primary hdr__cta" href="/kontakt/#termin">
          Termin anfragen
        </Link>

        <details className="mnav">
          <summary aria-label="Menü öffnen">
            <span className="mnav__bars" aria-hidden="true">
              <i /><i /><i />
            </span>
            Menü
          </summary>
          <div className="mnav__panel">
            <nav aria-label="Navigation">
              {NAV.map((i) => (
                <Link key={i.href} href={i.href} aria-current={aktuell(i.href)}>
                  {i.label}
                </Link>
              ))}
            </nav>
            <Link className="btn btn--primary btn--wide" href="/kontakt/#termin">
              Termin anfragen
            </Link>
          </div>
        </details>
      </div>
    </header>
  );
}
