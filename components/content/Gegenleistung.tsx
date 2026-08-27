import { praxis } from '@/lib/content';

/**
 * Was der höhere Preis konkret einbringt.
 *
 * Muss auf jeder Seite in Sichtweite eines Selbstzahlerpreises stehen. Ein Preis
 * ohne die Gegenleistung daneben liest sich als Aufschlag; mit ihr als anderes
 * Produkt. Die Terminzusage ist dabei keine Fußnote, sondern selbst eine
 * Leistung — Kassenpatienten warten Wochen.
 *
 * TODO Praxis: `terminzusageWerktage` in content/praxis.yaml bestätigen.
 * Es ist eine Leistungszusage und muss operativ gehalten werden können.
 */
export default function Gegenleistung() {
  return (
    <div className="proof">
      <div>
        <p className="proof__n">45 Minuten</p>
        <p className="proof__l">je Einheit statt 15 bis 25 auf Verordnung</p>
      </div>
      <div>
        <p className="proof__n">{praxis.terminzusageWerktage} Werktage</p>
        <p className="proof__l">bis zum ersten Termin, ohne Warteliste</p>
      </div>
      <div>
        <p className="proof__n">1 Person</p>
        <p className="proof__l">dieselbe Therapeutin über die gesamte Laufzeit</p>
      </div>
      <div>
        <p className="proof__n">3 Befunde</p>
        <p className="proof__l">Therapieplan und Verlauf schriftlich, Anfang, Mitte, Ende</p>
      </div>
    </div>
  );
}
