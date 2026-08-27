/**
 * Die Versorgungslücke. Zwei Balken, ein Verhältnis, kein Schmuck:
 * sechs verordnete Einheiten gegen rund 28 Wochen therapeutischen Bedarf.
 * Ersetzt drei Absätze Text und ist auf Startseite und Schlaganfallseite dasselbe Bild.
 */
export default function CareGap() {
  return (
    <div className="gapbar">
      <div className="gapbar__row">
        <p className="gapbar__lab">
          <span>Was die Verordnung deckt</span>
          <span>6 Einheiten</span>
        </p>
        <div className="gapbar__track">
          <div className="gapbar__fill gapbar__fill--rx" />
        </div>
      </div>

      <div className="gapbar__row">
        <p className="gapbar__lab">
          <span>Wie lange die Erholung läuft</span>
          <span>ca. 28 Wochen</span>
        </p>
        <div className="gapbar__track">
          <div className="gapbar__fill gapbar__fill--need" />
        </div>
      </div>

      <p className="gapbar__note">
        Der <b>amberfarbene Bereich</b> ist die Versorgungslücke. Sie lässt sich schließen — und
        in vielen Fällen zahlt sie nicht die Patientin selbst. Wie das geht, steht im nächsten Abschnitt.
      </p>
    </div>
  );
}
