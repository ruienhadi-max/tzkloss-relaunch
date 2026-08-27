/**
 * Auswahloptionen des Kostenträger-Finders.
 * Die Schlüssel müssen mit `trifftZu` in content/kostentraeger/*.md übereinstimmen.
 */
export const CHIPS: { k: string; label: string }[] = [
  { k: 'pflege',        label: 'Es liegt ein Pflegegrad vor' },
  { k: 'ausgelaufen',   label: 'Das Rezept ist ausgelaufen' },
  { k: 'kassenpatient', label: 'Ich bin gesetzlich versichert' },
  { k: 'privat',        label: 'Ich bin privat versichert' },
  { k: 'praevention',   label: 'Ich möchte vorbeugen, nicht behandeln' },
  { k: 'arbeit',        label: 'Es hängt mit meiner Arbeit zusammen' },
  { k: 'unfall',        label: 'Es war ein Arbeits- oder Wegeunfall' },
];
