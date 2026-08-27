import Link from 'next/link';
import { euro, proStunde, type Programm } from '@/lib/content';

export default function ProgramCard({ p, detail = false }: { p: Programm; detail?: boolean }) {
  return (
    <article className={`prog${p.lead ? ' prog--lead' : ''}`} id={p.slug}>
      <p className="tag">{p.wochen} Wochen · {p.frequenz}</p>
      <h3>{p.titel}</h3>
      <p className="prog__price">{euro(p.preis)}</p>
      <p className="prog__unit">{p.einheiten} Einheiten à {p.minuten} Min</p>
      {/* TODO Steuerberatung: Abgrenzung Heilbehandlung / Prävention je Programm
          bestätigen lassen. Siehe README, Offene Punkte. */}
      <p className="prog__ust">
        {p.umsatzsteuer ? 'Preis inkl. 19 % Umsatzsteuer' : 'Umsatzsteuerfrei nach § 4 Nr. 14 UStG'}
      </p>
      <p>{p.kurz}</p>

      <ul>
        {p.enthalten.map((e) => <li key={e}>{e}</li>)}
      </ul>

      {detail ? (
        <p className="prog__foot">
          Preisbildung: {p.herleitung} Das entspricht {euro(Math.round(proStunde(p.preis, p.einheiten, p.minuten)))} je Therapiestunde.
        </p>
      ) : null}

      <Link className={`btn ${p.lead ? 'btn--primary' : 'btn--ghost'}`} href={p.href}>
        {p.lead ? 'Programm ansehen' : 'Details ansehen'}
      </Link>
    </article>
  );
}
