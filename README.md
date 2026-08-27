# therapiezentrum-kloss.de

Relaunch der Website des Therapiezentrums Uta Kloss GbR, Mühlhausen.
Statische Website, gebaut mit Next.js, ausgeliefert als reines HTML.

---

## Inhalt

1. [Was hier anders ist als bei der alten Seite](#1--was-hier-anders-ist)
2. [Schnellstart für Entwickler:innen](#2--schnellstart)
3. [Inhalte pflegen ohne Programmierkenntnisse](#3--inhalte-pflegen)
4. [Veröffentlichen](#4--veröffentlichen)
5. [Technische Entscheidungen und warum](#5--technische-entscheidungen)
6. [Gemessene Werte](#6--gemessene-werte)
7. [Offene Punkte — bitte vor dem Livegang klären](#7--offene-punkte)

---

## 1 · Was hier anders ist

Die alte Seite führte jeden Besucher über „Schritt 01: Rezept vom Arzt einholen".
Damit war jeder Mensch ohne Verordnung in der ersten Sekunde abgewiesen.

Die neue Seite hat **zwei gleich große Türen** — mit Rezept und ohne — und ein Modul,
das die eigentliche Hürde auflöst: den **Kostenträger-Finder**. Er zeigt, welche Kassen
und Töpfe im konkreten Fall zahlen, *bevor* irgendwo ein Preis steht. Das ist die
zentrale These dieser Website; wenn etwas daran geändert wird, sollte der Grund gut sein.

Zwei weitere Grundsätze stecken überall im Code:

- **Selbstzahlung ist nie die billigere Variante.** Die alte Preisliste verlangte von
  Selbstzahlern *weniger* als von Privatversicherten. Auf der neuen Seite gibt es
  Selbstzahlung nur noch als Programm mit Anfang, Ende und Abschlussbefund.
- **Passive Anwendungen sind kein eigenes Produkt.** Massage, Fango und Wärme stehen in
  der Preisliste unter „Ergänzende Anwendungen" und nicht als buchbarer Einzeltermin.

---

## 2 · Schnellstart

Voraussetzung: Node.js 20 oder neuer.

```bash
npm install
npm run dev      # Entwicklungsserver auf http://localhost:4321
npm run build    # Bilder + statischer Export nach out/
npm start        # den fertigen Export lokal ansehen
```

`npm run build` erzeugt das Verzeichnis `out/`. Genau dieses Verzeichnis wird
hochgeladen — mehr braucht der Server nicht.

### Verzeichnisse

| Ordner | Inhalt |
|---|---|
| `content/` | **Alle Texte, Preise, Teamdaten.** Hier wird gepflegt. |
| `app/` | Die Seiten. Eine Datei je Route. |
| `components/` | Bausteine, aus denen die Seiten bestehen. |
| `styles/` | Gestaltung. `tokens.css` ist die einzige Datei mit Farbwerten. |
| `assets/img/` | Originalbilder. Werden beim Build umgewandelt. |
| `public/` | Wird unverändert ausgeliefert: `.htaccess`, PHP-Handler, Skript. |
| `scripts/` | Build-Hilfsprogramme. |

### Bildrechte

Die Team- und Praxisaufnahmen in `assets/img/` stammen aus der bisherigen Website der
Praxis (`therapiezentrum-kloss.de`), wo sie von der Praxis selbst veröffentlicht wurden.
Sie liegen hier für den Relaunch derselben Website. Eine Weiterverwendung außerhalb
dieses Projekts ist davon nicht gedeckt — die abgebildeten Personen haben der
Veröffentlichung auf der Praxiswebsite zugestimmt, nicht darüber hinaus.

Die erzeugten AVIF- und WebP-Varianten unter `public/img/` liegen bewusst nicht im
Repository. Sie entstehen bei jedem Build neu aus den Originalen.

---

## 3 · Inhalte pflegen

Alles unter `content/` lässt sich mit einem normalen Texteditor bearbeiten. Nach jeder
Änderung einmal `npm run build` ausführen und `out/` hochladen.

### Die wichtigsten Dateien

**`content/praxis.yaml`** — Adresse, Telefon, Öffnungszeiten, Gründungsjahr, Zahl der
Therapeut:innen, Terminzusage. Diese Werte erscheinen an vielen Stellen gleichzeitig
und gehen als strukturierte Daten an Suchmaschinen. Hier ändern, nicht im Code.

**`content/preise/physiotherapie.yaml` und `ergotherapie.yaml`** — die Privatpreisliste.
Aufbau je Zeile:

```yaml
- { leistung: Manuelle Therapie, privat: 60, minuten: 30, passiv: false }
```

`passiv: true` bedeutet: Die Leistung erscheint unter „Ergänzende Anwendungen" und wird
nicht als eigener Termin beworben. Bitte so lassen — sie zieht sonst das Preisniveau der
ganzen Praxis auf Massagestudio-Niveau.

**`content/programme/*.md`** — die drei Selbstzahlerprogramme. Wichtig ist das Feld
`herleitung`: Es erklärt auf der Preisseite, wie der Preis zustande kommt. Wenn der
Preis geändert wird, muss die Herleitung mitgeändert werden, sonst stimmt die Seite
nicht mehr.

**`content/team/*.md`** — je Person eine Datei. Das Feld `zitat` ist überall leer und
soll einen Satz in Ich-Form der jeweiligen Person enthalten. Beispiel:

```yaml
zitat: Am liebsten arbeite ich mit Menschen, die schon aufgegeben hatten.
```

Wer nicht mehr in der Praxis ist: Datei löschen und einmal neu bauen. Reihenfolge über
das Feld `reihenfolge`.

**`content/faq/*.md`** — Fragen und Antworten. Über `seiten:` wird gesteuert, auf welchen
Seiten eine Frage erscheint: `start`, `schlaganfall`, `preise`, `leistungen`, `kontakt`.

**`content/leistungen/*.md` und `content/ratgeber/*.md`** — Langtexte in Markdown.
`##` erzeugt eine Zwischenüberschrift, `**fett**` macht fett, eine Leerzeile trennt
Absätze.

### Neuen Ratgeberartikel anlegen

1. Datei in `content/ratgeber/` anlegen, z. B. `70-mein-thema.md`.
2. Den Kopf einer bestehenden Datei kopieren und die Felder anpassen.
3. Text schreiben. Kein Abschluss-Verkaufsblock nötig — der Verweis auf den
   Kostenträger-Finder steht automatisch unter jedem Artikel.
4. `npm run build`, hochladen. Sitemap und Übersichtsseite aktualisieren sich selbst.

### Was nicht in `content/` gehört

Neue Seiten, neue Sektionen und Änderungen am Aufbau brauchen Entwicklungsarbeit.

---

## 4 · Veröffentlichen

1. `npm run build`
2. Den **Inhalt** von `out/` in das Wurzelverzeichnis des Webspace laden.
3. Prüfen, dass `.htaccess` mit übertragen wurde — viele FTP-Programme blenden Dateien
   mit führendem Punkt aus. Ohne sie greifen weder die Weiterleitungen der alten
   URLs noch die Sicherheits-Header.
4. `kontakt-senden.php` muss ausführbar sein und PHP 8.1 oder neuer vorfinden.

Nach dem ersten Livegang stichprobenartig prüfen, ob die alten Adressen weiterleiten,
zum Beispiel `/leistungen-3/`, `/preise-physio/` und `/karrierev2/`.

---

## 5 · Technische Entscheidungen

**Next.js im statischen Export, ohne React im Browser.** Die Seiten werden zur Bauzeit
zu HTML gerendert. Es gibt keine einzige Client Component. `scripts/strip-runtime.mjs`
entfernt nach dem Build den React-Runtime und den RSC-Payload aus dem HTML und zieht das
Stylesheet inline. Gemessen an der Startseite: 96,8 KB HTML auf 38 KB, rund 176 KB
JavaScript (gzip) auf null. Der Preis dafür: kein clientseitiges Routing, jeder Klick ist
ein vollständiger Seitenaufruf — wie bei der WordPress-Seite vorher auch. Rückgängig
machen: den letzten Schritt aus `"build"` in `package.json` entfernen.

**Die gesamte Interaktion liegt in `public/js/site.js`**, rund 4 KB Vanilla-JavaScript:
Kostenträger-Finder, Teamfilter, mobiles Menü, Scroll-Reveal, Klick-um-zu-laden-Schranke.
Alles funktioniert auch ohne JavaScript — der Finder zeigt dann alle sieben
Finanzierungswege vollständig an, das Menü ist ein `<details>`-Element, die
Aufklappbereiche sind `<details>`.

**Kein Cookie-Banner, weil es nichts einzuwilligen gibt.** Diese Seite lädt beim Aufruf
nichts von Dritten: Schriften liegen lokal, keine Karte, keine Analyse, kein Tracking,
keine Cookies außer technisch notwendigen. Ein Banner, das um Zustimmung zu nichts bittet,
kostet Conversion und stumpft die Aufmerksamkeit für echte Einwilligungen ab. Der
Mechanismus für den Fall, dass ein Buchungstool oder eine Karte dazukommt, ist fertig:
`components/content/ConsentGate.tsx` lädt eingebettete Inhalte erst nach ausdrücklichem
Klick. Kommt ein Dienst hinzu, der ohne Interaktion lädt, braucht es zusätzlich ein
Banner — und eine Erweiterung der CSP in `public/.htaccess`.

**Schriften selbst gehostet und verkleinert.** Kein Request an Google beim Seitenaufruf.
`scripts/subset-fonts.py` hat die drei Schriften auf den deutschen Zeichensatz und die
tatsächlich genutzten Schnittbereiche reduziert: 153 KB auf 67 KB. Das Skript läuft
nicht bei jedem Build; nur erneut ausführen, wenn eine Schrift ausgetauscht wird.

**Bilder** werden von `scripts/build-images.mjs` in AVIF und WebP in mehreren Breiten
erzeugt, mit festen Abmessungen im HTML gegen Layout-Sprünge.

**Farben.** Zwei Werte weichen bewusst vom Briefing ab, beide aus gemessenen
Kontrastgründen: `--gray` ist von `#5F7269` auf `#55665E` abgedunkelt, weil der
Ausgangswert auf der Kreidefläche nur 4,42 : 1 erreichte und damit für Sekundärtext
durchfiel. Und der primäre Handlungsknopf trägt ein dunkles Label auf Amber, kein
weißes — Weiß auf `#D08A16` erreicht nur 2,87 : 1. Die Begründungen stehen als
Kommentar in `styles/tokens.css`.

---

## 6 · Gemessene Werte

Lighthouse mobil, Startseite, lokal gegen den fertigen Export:

| | Ergebnis | Ziel |
|---|---|---|
| Performance | 100 | ≥ 95 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | — |
| SEO | 100 | 100 |
| LCP | 1,5 s | < 2,0 s |
| CLS | 0 | < 0,05 |
| Total Blocking Time | 0 ms | — |

Dieselben Werte auf `/nach-dem-schlaganfall/`, `/preise/`, `/leistungen/neurologie/`,
`/team/`, `/kontakt/`, `/fuer-unternehmen/` und den Ratgeberseiten. LCP zwischen
1,4 s und 1,8 s, CLS überall 0.

**axe-core 4.10, vollständiger Regelsatz** (WCAG 2.0/2.1/2.2 AA plus Best Practices),
24 Seiten je bei 390 px und 1440 px geprüft: **0 Verstöße**.

**Weitere Prüfungen**

| Prüfung | Ergebnis |
|---|---|
| Interne Links und Sprungmarken | 1.325 geprüft, 0 kaputt |
| Ohne JavaScript | Finder zeigt alle sieben Wege vollständig, Menü und Aufklappbereiche funktionieren, Formular absendbar, Balken ausgefahren |
| `prefers-reduced-motion: reduce` | Übergänge auf 1 ms, keine Einblendungen |
| Überschriftenhierarchie | 26 Seiten, je genau ein `h1`, keine übersprungenen Ebenen |
| JSON-LD | 69 Objekte, alle valide (MedicalBusiness, Physician, Service, FAQPage, Article, BreadcrumbList, JobPosting) |
| Verbotene Formulierungen | 0 Treffer |
| Ausrufezeichen im Fließtext | 0 |

Nachmessen: `npm run build`, dann `npm start` und

```bash
npx lighthouse http://localhost:4321/ --chrome-flags="--headless=new" --view
```

---

## 7 · Offene Punkte

Nichts davon ist erfunden worden. Wo Daten fehlten, stehen Platzhalter oder Kommentare
im Code. Diese Liste ist die vollständige Aufstellung.

### Von der Praxis zu bestätigen

| Punkt | Wo | Warum offen |
|---|---|---|
| **Öffnungszeiten** | `content/praxis.yaml` | Stehen auf der bisherigen Website nirgends. Die aktuellen Werte stammen aus dem Entwurf und gehen als strukturierte Daten an Google. |
| **Terminzusage „5 Werktage"** | `content/praxis.yaml` | Nicht belegt und eine Leistungszusage, die operativ gehalten werden muss. Wenn sie nicht haltbar ist: Wert entfernen. |
| **Zahl der Therapeut:innen** | `content/praxis.yaml` | Aus der Karriereseite gezählt (10 Behandelnde + 1 Verwaltung). Bitte prüfen. |
| **Ein Satz in Ich-Form je Person** | `content/team/*.md`, Feld `zitat` | Kann nicht geschrieben werden, ohne die Person gefragt zu haben. Stärkster Einzelhebel für Selbstzahler. |
| **Foto-zu-Person-Zuordnung** | `assets/img/team/` | Aus der Reihenfolge der Karriereseite abgeleitet. Einmal durchsehen, ob jedes Bild zur richtigen Person gehört. |
| **Firmierung** | Impressum | Bisheriges Impressum nennt „Ergotherapie Uta Kloss GbR", Website und Beschilderung „Therapiezentrum Uta Kloss GbR". |
| **Empfängeradresse der Formulare** | `public/kontakt-senden.php` | Steht auf `info@`. Bitte auf die Adresse ändern, die im Praxisalltag gelesen wird. |

### Preise und Steuern

| Punkt | Wo | Warum offen |
|---|---|---|
| **Programmpreise final** | `content/programme/*.md` | Abgeleitet aus der veröffentlichten Privatpreisliste 2026 (Herleitung steht in jeder Datei und auf der Preisseite). Vor Livegang gegen eine Deckungsbeitragsrechnung prüfen. |
| **Umsatzsteuer je Programm** | `content/programme/*.md`, Feld `umsatzsteuer` | Steuerberatung muss die Abgrenzung Heilbehandlung / Prävention nach § 4 Nr. 14 UStG je Programm bestätigen. Derzeit ist nur „Rücken wieder belastbar" als steuerpflichtig eingestuft. |
| **Firmenleistungen** | `/fuer-unternehmen` | Angebote ohne therapeutisches Ziel sind nicht befreit. Ausweisung bestätigen lassen. |

### Recht

| Punkt | Wo | Warum offen |
|---|---|---|
| **HWG § 11 — Patientenstimmen** | `components/content/Testimonials.tsx` | Steht auf `false` in `content/praxis.yaml` und rendert derzeit nichts. Zwei Gründe: Superlative über die Behandlungsqualität, und für beide Zitate fehlt eine dokumentierte Veröffentlichungsfreigabe. Anwaltlich prüfen, dann Schalter umlegen oder Komponente löschen. |
| **Qualifikationsstand Direktzugang** | `content/leistungen/30-orthopaedie-schmerz.md`, `content/ratgeber/30-therapie-ohne-rezept.md` | Behandlung ohne ärztliche Verordnung setzt eine tragfähige Grundlage voraus, in der Regel den sektoralen Heilpraktiker. Die betroffenen Stellen sind mit `TODO: Qualifikationsstand prüfen` markiert und müssen an den tatsächlichen Stand angepasst werden. |
| **Impressum vollständig** | `app/impressum/page.tsx` | Acht offene Angaben, als Kommentar im Quelltext aufgelistet: Berufsbezeichnung, Aufsichtsbehörde, Haftpflicht, VSBG-Hinweis, USt-IdNr. und weitere. |
| **Datenschutzerklärung** | `app/datenschutz/page.tsx` | Speicher- und Löschfristen stehen aus, ebenso die Prüfung der Bestellpflicht für eine:n Datenschutzbeauftragte:n nach § 38 BDSG. AV-Vertrag mit dem Hoster muss vorliegen. |
| **Beträge im Sozialrecht** | `content/kostentraeger/*.md`, `content/ratgeber/*.md` | Entlastungsbetrag, Präventionserstattung und die Regelungen der Heilmittel-Richtlinie ändern sich. Vor Livegang einmal prüfen und danach jährlich. |
| **Entlastungsbetrag § 45b** | `content/kostentraeger/10-entlastungsbetrag.md` | Der Text sagt bewusst, dass Heilmittel damit *nicht* abgedeckt sind, sondern nur nach Landesrecht anerkannte Angebote zur Unterstützung im Alltag. Falls die Praxis eine solche Anerkennung besitzt, kann der Text deutlich stärker formuliert werden — bitte klären. |

### Technik und Inhalt

| Punkt | Wo | Warum offen |
|---|---|---|
| **Buchungstool** | `components/content/ConsentGate.tsx` | Doctolib oder TerMed ist nicht entschieden. Bis dahin führt jeder Termin-Knopf auf das Rückrufformular. Der höchste Conversion-Hebel der Seite. |
| **PHP-Handler ungetestet** | `public/kontakt-senden.php` | Konnte lokal nicht ausgeführt werden. Nach dem Upload einmal ein Testformular absenden und prüfen, ob die Mail ankommt und `/danke/` erscheint. |
| **Statisches Kartenbild** | `app/kontakt/page.tsx` | Derzeit steht dort ein Textblock mit Link. Ein statisches Kartenbild mit passender Lizenz wäre besser — es fehlt eine Quelle mit geklärten Nutzungsrechten. |
| **Geokoordinaten** | `content/praxis.yaml` | Näherungswerte für Mühlhausen. Exakte Koordinaten für Goetheweg 130 eintragen. |
| **Fehlendes Bildmaterial** | `assets/img/praxis/` | Vorhanden sind ein Gruppenbild, zwei Innenaufnahmen und eine echte Behandlungssituation. Es fehlen: Behandlungsräume einzeln, Physiotherapie in Behandlung, Handtherapie, Pädiatrie, Lymphdrainage, Außenansicht mit Parkplatz. Keine Stockfotos verwenden. |
