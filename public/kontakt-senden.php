<?php
/**
 * kontakt-senden.php — Formularempfang für therapiezentrum-kloss.de
 *
 * Die Website ist statisch. Dieser Handler ist das einzige serverseitige Stück
 * und läuft auf dem vorhandenen Webspace (Apache/PHP, all-inkl).
 *
 * Grundsätze:
 *  - Serverseitige Validierung. Die HTML-Attribute sind Komfort, keine Prüfung.
 *  - Honeypot statt Captcha. Ein Rätsel würde genau die Nutzer aussperren,
 *    für die diese Website gebaut ist.
 *  - Keine Gesundheitsdaten. Das Formular fragt keine ab; falls doch welche im
 *    Freitext landen, werden sie unverändert übernommen und NICHT gespeichert.
 *  - Keine Datei- oder Datenbankablage. Die Anfrage geht per Mail und sonst nirgends hin.
 *
 * TODO Praxis: EMPFAENGER prüfen und, falls gewünscht, auf eine Adresse ändern,
 * die im Praxisalltag tatsächlich gelesen wird.
 */

declare(strict_types=1);

const EMPFAENGER   = 'info@therapiezentrum-kloss.de';
const ABSENDER     = 'website@therapiezentrum-kloss.de';
const ZIEL_OK      = '/danke/';
const ZIEL_FEHLER  = '/kontakt/?fehler=1#formular';

function feld(string $name, int $max = 500): string
{
    $wert = $_POST[$name] ?? '';
    if (!is_string($wert)) {
        return '';
    }
    $wert = trim($wert);
    $wert = str_replace(["\r", "\0"], '', $wert);
    return mb_substr($wert, 0, $max);
}

function weiter(string $ziel): never
{
    header('Location: ' . $ziel, true, 303);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    weiter(ZIEL_FEHLER);
}

// Honeypot: ausgefüllt heißt Bot. Wir antworten wie bei Erfolg, damit der
// Absender keine Rückmeldung über die Erkennung bekommt.
if (feld('website') !== '') {
    weiter(ZIEL_OK);
}

$art      = feld('art', 20) === 'firma' ? 'firma' : 'rueckruf';
$name     = feld('name', 120);
$telefon  = feld('telefon', 60);
$email    = feld('email', 160);
$thema    = feld('thema', 120);
$zeit     = feld('zeit', 160);
$nachricht = feld('nachricht', 2000);
$dsgvo    = feld('dsgvo', 10);

$fehler = [];
if ($name === '')     { $fehler[] = 'name'; }
if ($telefon === '')  { $fehler[] = 'telefon'; }
if ($thema === '')    { $fehler[] = 'thema'; }
if ($dsgvo !== 'ja')  { $fehler[] = 'dsgvo'; }
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) { $fehler[] = 'email'; }
// Header-Injection: mehrzeilige Eingaben in Kopffeldern ausschließen.
if (preg_match('/[\r\n]/', $name . $telefon . $email)) { $fehler[] = 'format'; }

if ($fehler !== []) {
    weiter(ZIEL_FEHLER);
}

$zeilen = ["Anfrage über die Website", str_repeat('-', 40), ''];

if ($art === 'firma') {
    $zeilen[] = 'Unternehmen:     ' . feld('firma', 160);
    $zeilen[] = 'Ansprechpartner: ' . $name;
    $zeilen[] = 'Funktion:        ' . feld('rolle', 120);
    $zeilen[] = 'Mitarbeitende:   ' . feld('mitarbeitende', 10);
    $zeilen[] = 'Standort:        ' . feld('ort', 120);
} else {
    $zeilen[] = 'Name:            ' . $name;
    $zeilen[] = 'Rückruf für:     ' . (feld('fuer', 40) === 'angehoerige' ? 'eine angehörige Person' : 'sich selbst');
}

$zeilen[] = 'Telefon:         ' . $telefon;
$zeilen[] = 'E-Mail:          ' . ($email !== '' ? $email : '—');
$zeilen[] = 'Thema:           ' . $thema;
$zeilen[] = 'Erreichbar:      ' . ($zeit !== '' ? $zeit : '—');
$zeilen[] = '';
$zeilen[] = 'Nachricht:';
$zeilen[] = $nachricht !== '' ? $nachricht : '—';
$zeilen[] = '';
$zeilen[] = str_repeat('-', 40);
$zeilen[] = 'Eingegangen: ' . date('d.m.Y H:i');

$betreff = $art === 'firma'
    ? 'Firmenanfrage über die Website'
    : 'Rückrufwunsch über die Website';

$kopf = [
    'From: Website <' . ABSENDER . '>',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'X-Mailer: therapiezentrum-kloss.de',
];
if ($email !== '') {
    $kopf[] = 'Reply-To: ' . $email;
}

$gesendet = mail(
    EMPFAENGER,
    '=?UTF-8?B?' . base64_encode($betreff) . '?=',
    implode("\n", $zeilen),
    implode("\r\n", $kopf),
    '-f' . ABSENDER
);

weiter($gesendet ? ZIEL_OK : ZIEL_FEHLER);
