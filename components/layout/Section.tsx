import type { ReactNode } from 'react';

type Flaeche = 'paper' | 'chalk' | 'pine';

type Props = {
  children: ReactNode;
  flaeche?: Flaeche;
  id?: string;
  tight?: boolean;
  narrow?: boolean;
  className?: string;
  labelledBy?: string;
};

/**
 * Sektionen setzen ihre Fläche und ihre vertikalen Abstände selbst.
 * Elementklassen tun das nie — damit kann keine Komponente eine Sektion überstimmen.
 */
export default function Section({
  children, flaeche = 'paper', id, tight = false, narrow = false, className = '', labelledBy,
}: Props) {
  const klassen = [
    'section',
    `section--${flaeche}`,
    tight ? 'section--tight' : '',
    flaeche === 'pine' ? 'on-deep' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <section id={id} className={klassen} aria-labelledby={labelledBy}>
      <div className={`wrap${narrow ? ' wrap--narrow' : ''}`}>{children}</div>
    </section>
  );
}
