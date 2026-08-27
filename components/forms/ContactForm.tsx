import { praxis } from '@/lib/content';

type Props = {
  /** Welches Formular: bestimmt Betreff und Felder. */
  art: 'rueckruf' | 'firma';
  id?: string;
};

/**
 * Formulare laufen ohne JavaScript. Abgesendet wird an /kontakt-senden.php,
 * einen kleinen PHP-Handler auf dem Webspace (all-inkl/Apache), der
 * serverseitig validiert, den Honeypot auswertet und die Mail versendet.
 *
 * Bewusst NICHT abgefragt: Diagnosen, Befunde, Gesundheitsdaten im Freitext.
 * Das Formular fragt nach Rückrufwunsch und Thema — mehr braucht es nicht,
 * und mehr wäre Verarbeitung besonderer Kategorien nach Art. 9 DSGVO.
 */
export default function ContactForm({ art, id = 'formular' }: Props) {
  const firma = art === 'firma';

  return (
    <form
      className="form"
      id={id}
      action="/kontakt-senden.php"
      method="post"
      acceptCharset="utf-8"
    >
      <input type="hidden" name="art" value={art} />

      {/* Honeypot statt Captcha: für Menschen unsichtbar, für Bots verlockend.
          Kein Rätsel, das Nutzer mit kognitiven Einschränkungen ausschließt. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor={`${id}-website`}>Website (bitte frei lassen)</label>
        <input type="text" id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="form__grid">
        {firma ? (
          <>
            <p className="feld feld--voll">
              <label htmlFor={`${id}-firma`}>Unternehmen <abbr title="Pflichtfeld">*</abbr></label>
              <input type="text" id={`${id}-firma`} name="firma" required autoComplete="organization" />
            </p>
            <p className="feld">
              <label htmlFor={`${id}-name`}>Ihr Name <abbr title="Pflichtfeld">*</abbr></label>
              <input type="text" id={`${id}-name`} name="name" required autoComplete="name" />
            </p>
            <p className="feld">
              <label htmlFor={`${id}-rolle`}>Funktion</label>
              <input type="text" id={`${id}-rolle`} name="rolle" autoComplete="organization-title" />
            </p>
            <p className="feld">
              <label htmlFor={`${id}-mitarbeitende`}>Zahl der Mitarbeitenden</label>
              <input type="number" inputMode="numeric" min={1} id={`${id}-mitarbeitende`} name="mitarbeitende" />
            </p>
            <p className="feld">
              <label htmlFor={`${id}-ort`}>Standort</label>
              <input type="text" id={`${id}-ort`} name="ort" autoComplete="address-level2" />
            </p>
          </>
        ) : (
          <>
            <p className="feld">
              <label htmlFor={`${id}-name`}>Name <abbr title="Pflichtfeld">*</abbr></label>
              <input type="text" id={`${id}-name`} name="name" required autoComplete="name" />
            </p>
            <p className="feld">
              <label htmlFor={`${id}-fuer`}>Rückruf für</label>
              <select id={`${id}-fuer`} name="fuer" defaultValue="mich">
                <option value="mich">mich selbst</option>
                <option value="angehoerige">eine angehörige Person</option>
              </select>
            </p>
          </>
        )}

        <p className="feld">
          <label htmlFor={`${id}-telefon`}>Telefon <abbr title="Pflichtfeld">*</abbr></label>
          <input type="tel" id={`${id}-telefon`} name="telefon" required autoComplete="tel" />
        </p>
        <p className="feld">
          <label htmlFor={`${id}-email`}>E-Mail</label>
          <input type="email" id={`${id}-email`} name="email" autoComplete="email" />
        </p>

        <p className="feld feld--voll">
          <label htmlFor={`${id}-thema`}>Worum geht es? <abbr title="Pflichtfeld">*</abbr></label>
          <select id={`${id}-thema`} name="thema" required defaultValue="">
            <option value="" disabled>Bitte wählen</option>
            {firma ? (
              <>
                <option>Rückenprogramm im Betrieb</option>
                <option>Arbeitsplatzanalyse</option>
                <option>Gesundheitstag</option>
                <option>Noch unklar — Beratung gewünscht</option>
              </>
            ) : (
              <>
                <option>Termin mit ärztlicher Verordnung</option>
                <option>Termin ohne Verordnung</option>
                <option>Nach einem Schlaganfall</option>
                <option>Frage zu Kosten und Kostenübernahme</option>
                <option>Etwas anderes</option>
              </>
            )}
          </select>
        </p>

        <p className="feld feld--voll">
          <label htmlFor={`${id}-zeit`}>Wann erreichen wir Sie am besten?</label>
          <input
            type="text"
            id={`${id}-zeit`}
            name="zeit"
            placeholder="z. B. vormittags, oder ab 16 Uhr"
          />
        </p>

        <p className="feld feld--voll">
          <label htmlFor={`${id}-nachricht`}>Ihre Nachricht</label>
          <textarea id={`${id}-nachricht`} name="nachricht" rows={4} />
          <span className="feld__hilfe">
            Bitte keine Diagnosen, Befunde oder Angaben zu Ihrer Gesundheit in dieses Feld —
            das besprechen wir am Telefon.
          </span>
        </p>
      </div>

      <p className="feld feld--check">
        <input type="checkbox" id={`${id}-dsgvo`} name="dsgvo" value="ja" required />
        <label htmlFor={`${id}-dsgvo`}>
          Ich bin damit einverstanden, dass meine Angaben zur Bearbeitung meiner Anfrage
          gespeichert und verwendet werden. Hinweise dazu in der{' '}
          <a href="/datenschutz/">Datenschutzerklärung</a>. <abbr title="Pflichtfeld">*</abbr>
        </label>
      </p>

      <div className="form__fuss">
        <button className="btn btn--primary" type="submit">Rückruf anfragen</button>
        <p className="muted">
          Oder direkt anrufen: <a href={`tel:${praxis.telefonE164}`} className="num">{praxis.telefon}</a>.
          Wir melden uns innerhalb eines Werktages.
        </p>
      </div>
    </form>
  );
}
