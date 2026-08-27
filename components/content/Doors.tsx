import Link from 'next/link';

/**
 * Zwei gleich große, gleich prominente Türen. Keine ist die Hauptvariante.
 * Die Bestandsseite begann ihren Nutzerpfad mit „Schritt 01: Rezept vom Arzt
 * einholen" — damit war jeder Selbstzahler in der ersten Sekunde abgewiesen.
 */
export default function Doors() {
  return (
    <div className="doors">
      <Link className="door" href="/#ablauf">
        <p className="tag tag--plain">Weg 1 · mit Verordnung</p>
        <h2>Ich habe ein Rezept</h2>
        <p>
          Heilmittelverordnung vom Haus- oder Facharzt. Wir rechnen direkt mit Ihrer
          Krankenkasse ab, Sie zahlen die gesetzliche Zuzahlung von zehn Prozent plus
          zehn Euro je Verordnung.
        </p>
        <span className="door__go">Ablauf ansehen →</span>
      </Link>

      <Link className="door door--accent" href="/#kostentraeger">
        <p className="tag tag--plain">Weg 2 · ohne Verordnung</p>
        <h2>Ich habe kein Rezept</h2>
        <p>
          Rezept ausgelaufen, kein Arzttermin in Sicht oder Bedarf, für den es keine
          Verordnung gibt. Sie können direkt starten — und häufig zahlt trotzdem
          eine Kasse mit.
        </p>
        <span className="door__go">Kostenübernahme prüfen →</span>
      </Link>
    </div>
  );
}
