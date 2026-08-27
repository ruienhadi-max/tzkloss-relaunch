import type { Faq as FaqItem } from '@/lib/content';

/** details/summary — tastaturbedienbar und ohne JavaScript vollständig nutzbar. */
export default function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div>
      {items.map((f) => (
        <details className="acc" key={f.slug}>
          <summary>{f.frage}</summary>
          <div>
            {f.body.split('\n\n').map((absatz, i) => (
              <p key={i}>{absatz.replace(/\n/g, ' ')}</p>
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}
