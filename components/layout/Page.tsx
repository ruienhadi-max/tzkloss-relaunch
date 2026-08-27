import type { ReactNode } from 'react';
import Header from './Header';

/**
 * Rahmen für jede Seite. `path` wird bewusst als Prop durchgereicht statt über
 * usePathname gelesen — das würde eine Client Component erzwingen und für ein
 * aria-current den React-Runtime auf jede Seite ziehen.
 */
export default function Page({ path, children }: { path: string; children: ReactNode }) {
  return (
    <>
      <Header path={path} />
      <main id="inhalt">{children}</main>
    </>
  );
}
