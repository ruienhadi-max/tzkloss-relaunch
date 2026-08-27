export type NavItem = { href: string; label: string; imPanel?: boolean };

/** Hauptnavigation. `imPanel` = nur im mobilen Panel, nicht in der Desktopleiste. */
export const NAV: NavItem[] = [
  { href: '/nach-dem-schlaganfall/', label: 'Nach dem Schlaganfall' },
  { href: '/leistungen/', label: 'Leistungen' },
  { href: '/preise/', label: 'Preise & Programme' },
  { href: '/team/', label: 'Team' },
  { href: '/kontakt/', label: 'Kontakt' },
  { href: '/fuer-unternehmen/', label: 'Für Unternehmen', imPanel: true },
  { href: '/ratgeber/', label: 'Ratgeber', imPanel: true },
  { href: '/karriere/', label: 'Karriere', imPanel: true },
];
