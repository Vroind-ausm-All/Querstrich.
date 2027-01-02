# querstrich.

> **Quer**verbindung finden. **Strich** ziehen. **Punkt.**

Webauftritt der Einzelagentur **querstrich** — Marke, Website und Technik aus einer Hand.

Kein Build, kein Framework, **keine einzige Verbindung nach außen**. Auf einen Webspace
mit PHP legen, fertig.

**Vorschau:** https://vroind-ausm-all.github.io/Querstrich./

```
index.html          Startseite (Stil und Skript inline)
arbeiten.html       Neun Arbeiten in derselben Reihe, mit je zwei bis vier Sätzen
website-check.html  Selbst-Check für Besucher, acht Prüfungen
404.html            Seite für falsche Adressen
datenschutz.html    Datenschutzerklärung
impressum.html      Gerüst, noch auszufüllen
kontakt.php         Empfänger des Formulars
robots.txt          sitemap.xml
.nojekyll           schaltet Jekyll auf GitHub Pages ab
.github/workflows/  Pages-Veröffentlichung
assets/
  druck.js          Setzkasten: Wände, Steine, Plakat, Filme der Arbeiten
  hand/             strich.webp, punkt.webp, korn.webp: die handgemachten Zeichen
  bild/             je Arbeit ein Standbild und sein Druck in Petrol (-druck.webp)
  bild/selbst/      je Branche ein Beispielfoto (CC0) für „Oder gestalten Sie selbst“ bei den Preisen
  recht.css         Stil aller Unterseiten
  fonts/            zwei Schriften mit Lizenztexten, 44 KB
  consent.js        Einwilligung, Consent Mode, Werkzeug-Lader
  consent.css       Einwilligungsbanner
  mailschutz.js     E-Mail erst im Browser zusammensetzen
  attribution.js    Herkunft der Anfrage, ohne Speicherung
  vorschau.png      Vorschaubild für geteilte Links (1200 × 630)
  touch-icon.png    Symbol für den Startbildschirm am Handy
entwuerfe/          Werkbank für eigene Zeichen, wird nicht veröffentlicht
```

## Veröffentlichung

Die Seite liegt doppelt: als **Vorschau auf GitHub Pages** (zum Herzeigen) und später auf
dem eigenen Webspace (produktiv). Der Unterschied ist bewusst:

| | GitHub Pages | Eigener Webspace |
|---|---|---|
| Kontaktformular | öffnet das Mailprogramm mit fertiger Nachricht | `kontakt.php` verschickt die Mail |
| Suchmaschinen | `noindex` — konkurriert nicht mit der echten Domain | `index, follow` |
| Adressen | `vroind-ausm-all.github.io/Querstrich.` | `www.querstrich.de` |

`.github/workflows/pages.yml` veröffentlicht bei jedem Push auf `main`. Dafür muss unter
**Settings → Pages → Source** einmalig *GitHub Actions* ausgewählt sein.

**Wenn das Repository umbenannt wird**, ändert sich die Pages-Adresse mit — sie besteht
aus Kontoname und Repositoryname. Dieselben Stellen wie beim Domainumzug sind dann
anzupassen; ein `sed -i 's|Querstrich\.|NeuerName|g'` über die unten genannten Dateien
erledigt es in einem Zug.

**Beim Umzug auf die eigene Domain** die Pages-Adresse in `index.html`,
`datenschutz.html`, `impressum.html`, `arbeiten.html`, `sitemap.xml` und `robots.txt`
ersetzen und `noindex, follow` auf `index, follow` stellen. Ein Kommentarblock im Kopf
von `index.html` benennt alle Stellen.

---

## Datenschutz

Die Seite ruft **nichts** von fremden Servern ab — geprüft über den Netzwerkmitschnitt
des Browsers: null externe Requests.

- **Schriften liegen lokal** unter `assets/fonts/`, zwei Dateien mit zusammen 44 KB, beide
  unter der SIL Open Font License. Die Schrift der Überschrift wird vorab geladen.
- **Der Firmenname auf der Startseite** bleibt im Browser. Muster und Plakat entstehen dort;
  übertragen wird er erst mit dem Kontaktformular.
- **Keine Cookies.** Gespeichert wird nur `qs-thema` (helle oder dunkle Ansicht) und
  `qs-hinweis` (Hinweis weggeklickt) im `localStorage` — beides vom Nutzer selbst
  ausgelöst und damit nach § 25 Abs. 2 Nr. 2 TDDDG einwilligungsfrei.
- **Kein Einwilligungsbanner**, weil es nichts einzuwilligen gibt. Stattdessen eine
  Hinweisleiste, die genau das sagt, sich merken lässt und über den Fußzeilen-Link
  „cookies & speicherung" jederzeit wieder aufgeht. Sobald in `assets/consent.js` ein
  Werkzeug eingeschaltet wird, das eine Einwilligung braucht, tritt die Hinweisleiste
  zurück und das Banner übernimmt — siehe „Einwilligung, Messung und Werbung".
- **Das Formular** sendet an `kontakt.php` auf dem eigenen Server. Kein Formulardienst,
  keine Drittübermittlung. Spamabwehr über Honigtopf-Feld, Mindest-Ausfülldauer und eine
  Ratenbegrenzung, deren Kennung ein SHA-256 über IP und Stunde ist — die IP selbst wird
  nicht gespeichert, der Eintrag verfällt nach zwei Stunden. In der
  Datenschutzerklärung unter „Kontaktformular" benannt.

## Gestaltung

Mischung aus Handdruck und Baukasten. Es gibt genau zwei handgemachte Zeichen, einen Strich
und einen Punkt. Daraus baut `assets/druck.js` zwölf Drucksteine. Jeder Buchstabe hat seinen
festen Stein, ein Firmenname setzt daraus eine Wand.

**Farben.** Petrol, Rot und Gelb wie Druckfarben. Übereinander ergeben sie Tinte, Orange und
Grün (`multiply`, in der dunklen Ansicht `screen`). Die Werte stehen als Variablen oben in
`index.html` und noch einmal in `assets/recht.css`.

**Schriften.** Special Gothic Expanded One für Überschriften und Preise, Familjen Grotesk für
alles, was man liest und bedient.

**Was sich bewegt**

| Wo | Was |
|---|---|
| Einstieg | Firmenname eintippen: Die Wand setzt sich neu und lässt sich als Plakat speichern. Der Name steht danach auch im Feld „Betrieb". |
| Wände | Die Maus druckt Steine neu. Am Telefon übernimmt das Scrollen, der zweite Druckgang verschiebt sich dabei leicht. |
| Arbeiten | Der rote Strich läuft beim Scrollen durch die Reihe. Wo er ankommt, öffnet sich der Punkt und zeigt den Film. Maus, Tippen oder Eingabetaste öffnen die ganze Platte. |
| Ablauf | Drei Druckgänge: erste Farbe, zweite Farbe, fertiger Abzug. |
| Fragen, Rechner, Selbst-Check | Jede Auswahl druckt einen Stein. |

Bei *Bewegung reduzieren* steht alles still und bleibt vollständig sichtbar.

### Eigene Zeichen einsetzen

1. Strich und Punkt auf weißes Papier drucken, malen oder schneiden und fotografieren.
   `entwuerfe/zeichenbogen.pdf` ist eine Vorlage dafür.
2. `entwuerfe/index.html` über einen lokalen Webserver öffnen und die Fotos laden. Die
   Werkbank stellt das Zeichen frei und zeigt die ganze Website damit.
3. Das Ergebnis als `assets/hand/strich.webp` und `assets/hand/punkt.webp` ablegen: nur
   Deckkraft, die Farbe kommt von der Seite. Der Strich liegt waagerecht, etwa 5:1, der Punkt
   ist quadratisch.

Mehr ist nicht nötig. Wände, Balken im Titel, Schalter und Plakat ziehen mit.

**Porträt.** In `index.html` steht im Abschnitt „Ich höre hin." die Wand „Vasco Rieker". Der
Kommentar darüber enthält die Zeile, mit der dort ein Foto erscheint.

**Eine Arbeit ergänzen.** Alle Arbeiten folgen derselben Regel: ein Quadrat, ein Druck in Petrol,
ein roter Strich auf halber Höhe, in der Mitte der Punkt mit dem echten Projekt. Deshalb gehört die
wichtigste Bewegung einer Aufnahme in die Bildmitte. Drei bis fünf Sekunden reichen.

```bash
pip install numpy scipy pillow     # einmalig, dazu ffmpeg
python3 werkzeug/platte.py aufnahme.mp4 name 2.5
```

Die Zahl ist die Sekunde, aus der Standbild und Druck entstehen. Danach in `arbeiten.html` einen
`<article class="platte">` kopieren, Dateinamen und Text ändern. Die Überschrift nennt immer, was der
Punkt in diesem Projekt macht: „Der Punkt hakt ab.“

Geladen wird ein Film erst, wenn er ins Bild kommt. Es läuft immer nur einer, danach ist der
nächste dran. „Filme anhalten“ stoppt die Reihe. Bei reduzierter Bewegung oder im Datensparmodus
läuft ein Film erst, wenn jemand die Platte öffnet.

Vor der Veröffentlichung jedes Bild auf Namen, Adressen und Kundendaten prüfen.

**Nicht mehr verwendet:** `assets/film/` und `.github/workflows/filme.yml`. Die Materialfilme
passen nicht zu einer Seite aus eigenen Zeichen.

## Suchmaschinen

`canonical`, `robots`, Open Graph mit echtem `vorschau.png` (1200 × 630, aus der Seite
selbst gerendert), Twitter-Card, `sitemap.xml`, `robots.txt`.

Dazu **JSON-LD** — `ProfessionalService` mit Angebotskatalog (check / business /
individuell), `Person` und `WebSite`. Das schließt die Lücke zwischen Anspruch und Beleg:
„strukturierte Daten" steht als Kompetenz auf der Seite, jetzt hat sie selbst welche.

## Bedienbarkeit

- Sprungmarke zum Inhalt, sichtbarer Fokusrahmen auf allem Bedienbaren
- Platten per Tastatur öffnen, Filme anhalten, Akkordeons, Fragen und Filter mit `aria-expanded` / `aria-pressed`,
  vollständig per Tastatur bedienbar
- FAQ als echtes `<dialog>` — Escape schließt, Fokus wandert hinein
- Dekoration durchgehend `aria-hidden`
- Auf Orangeflächen steht **dunkle** Schrift (`--auf-akzent`). Weiß auf `#FF4A0F` ergibt
  nur 3,4:1 — zu wenig für Fließtext; dunkel sind es 5,7:1.
- Ohne JavaScript bleibt die Seite lesbar (`<noscript>`-Rückfall)

---

## Selbst-Check und Weg zur Anfrage

**`website-check.html`** gibt Besuchern etwas in die Hand, bevor sie sich melden: acht
Prüfungen ihrer eigenen Website, jede mit Anleitung zum Beheben. Am Ende steht eine
Reihenfolge, zuerst das, was Anfragen kostet oder abhängig macht. Sind alle acht bestanden,
sagt die Seite das und bietet nichts an. Die Antworten stehen nur hinter der Raute in der
Adresszeile (`#a=jnw…`). So überstehen sie einen App-Wechsel am Handy, ohne dass etwas
gespeichert oder übertragen wird.

**Ein Weg, ein Formular.** Selbst-Check, Baukasten und Fragen übergeben ihre Auswahl über
`inAnfrage()` an das Kontaktformular. Vorher öffneten sie das Mailprogramm. Wer seine Post
im Browser liest, hat keins eingerichtet.

**Beim Umzug auf die eigene Domain** gelten für `website-check.html` dieselben Stellen wie
für `arbeiten.html`: `canonical`, `og:url`, `og:image`, `robots`.

## Geprüft

Stand der Gestaltung „Handdruck und Baukasten":

- axe-core: 0 Verstöße auf allen sechs Seiten, hell und dunkel, 1280 und 390 Pixel
- Kontrast an den gerenderten Pixeln: kein Text unter 4,5:1 (große Schrift 3:1)
- kein Querscrollen zwischen 320 und 1920 Pixel
- Klickwege: Rechner, Fragen, Selbst-Check, Firmenname, Plakat, Formularfehler, 404
- Startseite auf gedrosselter Verbindung (1,6 Mbit/s, CPU vierfach gebremst): größtes Element
  nach 0,9 Sekunden, keine Layoutverschiebung
- keine Anfrage an fremde Server

## Schriften lokal einbinden

Die Schriften dieser Seite liegen **bereits lokal** unter `assets/fonts/`. Nachgewiesen
über den Netzwerkmitschnitt des Browsers: 19 Anfragen über alle vier Seiten, davon
**null an fremde Server**. Wer es selbst prüfen will — Entwicklertools, Reiter *Netzwerk*,
Seite neu laden: Es darf dort kein `fonts.googleapis.com` und kein `fonts.gstatic.com`
auftauchen.

### Warum das nötig ist

Bindet man Google Fonts über `<link href="fonts.googleapis.com/…">` ein, baut der **Browser
des Besuchers** eine Verbindung zu Google auf und überträgt dabei dessen IP-Adresse in die
USA. Das LG München I hat das am 20.01.2022 (Az. 3 O 17493/20) als Verstoß gegen das
Persönlichkeitsrecht gewertet und 100 € Schadensersatz zugesprochen. Danach folgte eine
Abmahnwelle. Eine Einwilligung würde das heilen — nur müsste sie vor dem ersten
Seitenaufbau eingeholt werden, was ein Banner erzwingt. Lokal eingebunden entsteht die
Frage gar nicht: Es gibt nichts einzuwilligen.

### So sind sie eingebunden

```
assets/fonts/
  special-gothic-expanded.woff2   Überschriften, 25 KB
  familjen-grotesk.woff2          Text, variabel 400 bis 700, 19 KB
  OFL-*.txt                       Lizenztexte, gehören dazu
```

Im Stylesheet steht je Schnitt ein `@font-face`, das auf die lokale Datei zeigt:

```css
@font-face{
  font-family:'Familjen Grotesk';
  font-weight:400 700;            /* variable Schrift: Bereich statt Einzelwert */
  font-display:swap;
  src:url(assets/fonts/familjen-grotesk.woff2) format('woff2');
}
```

### Eine weitere Schrift ergänzen — in fünf Schritten

1. **Lizenz prüfen.** Nur Schriften, deren Lizenz das Hosting auf dem eigenen Server
   erlaubt. Die beiden hier verwendeten stehen unter der **SIL Open Font License 1.1** — die
   erlaubt es ausdrücklich. Bei gekauften Schriften steht es in der Webfont-Lizenz; manche
   Foundries verkaufen Desktop- und Webfont-Rechte getrennt.
2. **Als woff2 besorgen.** Bei Google Fonts über *Download family* und anschließend
   konvertieren, oder bequemer über den *google-webfonts-helper*
   (`gwfh.mranftl.com`) — dort Schrift, Schnitte und Zeichensatz wählen und die fertigen
   woff2 mit passendem CSS herunterladen. woff2 reicht; jeder Browser der letzten zehn
   Jahre versteht es, ältere Formate sind nur Ballast.
3. **Nach `assets/fonts/` legen** und das `@font-face` nach obigem Muster ergänzen. Den
   `unicode-range`-Block mitnehmen: Er sorgt dafür, dass der osteuropäische Zeichensatz
   nur geladen wird, wenn er tatsächlich vorkommt.
4. **Prüfen, dass nichts nach außen geht.** Entwicklertools → Netzwerk → Filter `fonts.` —
   die Liste muss leer bleiben. Dieser Schritt fällt am häufigsten aus: Oft bleibt der alte
   `<link>` auf Google stehen, während die lokale Datei schon daneben liegt. Dann lädt die
   Seite beides, und rechtlich hat sich nichts geändert.
5. **Datenschutzerklärung nachziehen.** Abschnitt 7 nennt die Schriften namentlich. Eine
   neue Schrift gehört dort ergänzt.

### Was sonst noch dranhängt

- **`font-display: swap`** zeigt zuerst eine Ersatzschrift und tauscht sie aus, der Text ist
  nie unsichtbar. Die Ersatzschrift der Überschrift ist über `size-adjust` in der Breite
  angeglichen, damit dabei nichts springt.
- **Ein `preload`** auf `special-gothic-expanded.woff2`. Schrift-Preloads brauchen das
  Attribut `crossorigin`, sonst lädt der Browser die Datei ein zweites Mal.
- **Kein CDN.** Auch ein Schrift-CDN ist eine Drittübermittlung. Die Dateien liegen auf
  demselben Server wie die Seite — das ist der ganze Punkt.
- **Cache.** Die `.htaccess` setzt ein Jahr Cache-Dauer auf `assets/fonts/`. Schriftdateien
  ändern sich nicht; ein neuer Dateiname erzwingt bei Bedarf das Neuladen.

---

## Einwilligung, Messung und Werbung

Die Seite ist für Messung vorbereitet, aber **im Auslieferungszustand ist nichts
eingeschaltet**. In `assets/consent.js` steht eine Liste von Werkzeugen mit leeren
Kennungsfeldern. Leer heißt aus. Solange dort nichts steht, setzt die Seite weiterhin keine
Cookies, zeigt kein Banner und lädt nichts von fremden Servern — nachgemessen: null externe
Anfragen. Sobald die erste Kennung eingetragen ist, schaltet die Seite von allein auf das
Einwilligungsbanner um.

### Was eine Einwilligung tatsächlich ändert

Sie hebelt keine Regel aus. Einwilligung ist eine von sechs Rechtsgrundlagen des Art. 6
DSGVO und bringt eigene Bedingungen mit: freiwillig, informiert, vorher, so leicht
widerruflich wie erteilt. Was sie freischaltet, sind **Einbettungen** — und die kosten
dafür an anderer Stelle:

| Bisher nicht möglich | Mit Einwilligung möglich | Preis |
| --- | --- | --- |
| Video im Layout | YouTube/Vimeo direkt eingebettet | Banner vor dem ersten Bild |
| Karte zum Standort | Google Maps interaktiv | dito |
| Terminbuchung auf der Seite | Calendly, Cal.com eingebettet | dito |
| Instagram-Feed | Feed-Widget | dito |
| Live-Chat | Chat-Widget | dito |

Alle fünf gehen **auch ohne** Einwilligung, nur anders gebaut: Vorschaubild mit
Klick-zum-Laden (die sogenannte Zwei-Klick-Lösung), statische Karte mit Link, Link statt
Einbettung. Das ist ein bis zwei Klicks unbequemer und gestalterisch kein Verlust.

Und der Punkt, der in der Frage steckt: **Ein Einwilligungsbanner macht das Design nicht
schöner, sondern schlechter.** Es ist das Erste, was jeder Besucher sieht, es verdeckt den
Einstieg, und es kostet erfahrungsgemäß einen guten Teil der Besucher, bevor sie die erste
Zeile gelesen haben. Gewonnen wird nicht Gestaltung, sondern **Daten**. Das ist ein
legitimer Tausch — aber er läuft in die andere Richtung als die Frage vermutet.

### Dunkle Muster sind nicht eingebaut, und das ist eine Entscheidung

Im Banner stehen „Nur notwendige" und „Alle annehmen" gleich groß, gleich kontrastreich und
nebeneinander. Das ist kein Übereifer. Eine Einwilligung, die durch Gestaltung erschlichen
wurde, ist nach Art. 4 Nr. 11 und Art. 7 DSGVO keine wirksame Einwilligung — und damit ist
auch die Verarbeitung rechtswidrig, die darauf aufbaut. Die EDSA-Leitlinien 03/2022 zu
irreführenden Gestaltungsmustern beschreiben genau die Variante mit dem blassen
Ablehnen-Link. Praktisch heißt das: Wer sich die Zustimmungsquote hochgestaltet, baut seine
Auswertung auf Daten, die im Streitfall nicht tragen. Für eine Agenturseite, die
Handwerkskunst verkauft, wäre das zudem die falsche Visitenkarte.

### Aufbau

```
assets/consent.js       Einwilligung, Consent Mode, Werkzeug-Lader
assets/consent.css      Banner (nutzt die Token der Seite)
assets/attribution.js   Herkunft der Anfrage, ohne Speicherung
```

Der Ablauf bei jedem Seitenaufruf:

1. `consent.js` setzt **Google Consent Mode v2** auf „alles verweigert" — vor allem
   anderen. Seit März 2024 Pflicht für Ads und GA4 im EWR; ohne diese Vorgabe wertet Google
   den ersten Aufruf als fehlende Einwilligung und modelliert nicht nach.
2. Es prüft, ob überhaupt eine Kennung eingetragen ist, die eine Einwilligung braucht.
   Wenn nein: kein Banner, der bisherige ehrliche Hinweis bleibt stehen.
3. Wenn ja: Banner. Vorher lädt **nichts**.
4. Nach der Entscheidung wird der Consent Mode aktualisiert, die freigegebenen Werkzeuge
   werden nachgeladen, und die Wahl wird mit Zeitpunkt und Fassungsnummer abgelegt
   (Nachweispflicht, Art. 7 Abs. 1 DSGVO).
5. Widerruf über „cookies & speicherung" in der Fußzeile — derselbe Knopf wie bisher.

Wer ein Werkzeug ergänzt oder entfernt, zählt `FASSUNG` in `consent.js` hoch. Dann wird
jeder Besucher neu gefragt, statt auf einer Einwilligung zu sitzen, die etwas anderes meinte.

### Ein Werkzeug einschalten — drei Schritte

1. **Kennung eintragen** in `assets/consent.js`, Abschnitt 1.
2. **CSP erweitern.** Die Richtlinie erlaubt nichts von außen. Über dem
   `Content-Security-Policy`-Block in `index.html` steht die vollständige Liste, welche
   Zeile welches Werkzeug braucht; dieselbe Änderung gehört in die `.htaccess` und die drei
   anderen HTML-Seiten. **Das ist der Schritt, der übersehen wird:** Der Browser blockiert
   sonst lautlos. In der Konsole steht es, im Analytics-Konto kommen einfach keine Daten an
   — und man sucht die Ursache tagelang beim Tag.
3. **Datenschutzerklärung aktivieren.** Abschnitt 5 ist vorbereitet, aber mit einem
   Warnkasten versehen. Absatz prüfen, nicht genutzte Dienste streichen, Kasten entfernen.

Nachgemessen mit Testkennungen für GTM, GA4, Meta und Plausible:

| Zustand | Fremde Anfragen | Consent Mode |
| --- | --- | --- |
| vor der Entscheidung | keine (alles von der CSP blockiert) | `default`: alles `denied` |
| „Nur notwendige" | keine | `update`: alles `denied` |
| „Alle annehmen" | GTM, GA4, Meta angefordert | `update`: alles `granted` |

### Zur Liste der Werkzeuge

**Plausible oder Matomo — die eigentliche Empfehlung.** Beide setzen richtig konfiguriert
keine Cookies und lesen nichts vom Gerät. Damit greift § 25 TDDDG nicht, und sie dürfen
**ohne** Einwilligung laufen. Das ist der Grund, sie zu wählen: Sie messen *alle* Besucher,
während GA4 nur die misst, die zugestimmt haben — je nach Seite ein Drittel bis die Hälfte.
Für die Frage „welche Inhalte werden gelesen, woher kommen die Leute" sind sie damit
**genauer** als GA4, nicht ungenauer. In `consent.js` steht bei beiden
`ohneEinwilligung: true`; wer strenger fahren will, setzt es auf `false`.

**GA4** lohnt sich, wenn Google-Ads-Kampagnen laufen — dort ist die Verzahnung der Grund,
nicht die Analyse. Ohne Anzeigen bringt GA4 gegenüber Plausible vor allem Komplexität.

**Microsoft Clarity** zeichnet Sitzungen auf, inklusive Mausbewegung und Scrollverhalten.
Das ist die datenintensivste Position der ganzen Liste. Im Clarity-Konto muss die Maskierung
zusätzlich auf **„Mask all"** stehen — die Voreinstellung maskiert weniger, und dann landen
Formulareingaben in der Aufzeichnung. Empfehlung: befristet einschalten, Frage beantworten,
wieder ausschalten. Ein dauerhaft mitlaufender Session-Recorder auf einer Seite mit fünf
Unterseiten steht in keinem Verhältnis.

**Meta Conversions API, HubSpot, Pipedrive, Brevo-Automationen** sind **keine Website-Skripte**,
sondern serverseitige Anbindungen. Sie brauchen einen Server, der Ereignisse
entgegennimmt, Zugangsdaten verwahrt und weiterleitet — auf einer statischen Seite gibt es
den nicht. Der Pixel und der Brevo-Tracker sind eingebaut; die API-Hälfte ist ein eigenes
Projekt. Wichtig dabei: Die Conversions API darf die Einwilligung **nicht umgehen**. Wer
serverseitig sendet, was der Besucher im Banner abgelehnt hat, verstößt genauso — das
Einwilligungssignal muss mitgereicht werden.

**Google Search Console und Bing Webmaster Tools** brauchen gar nichts davon. Sie messen
nichts auf der Seite, sondern lesen aus dem Index. Der Nachweis läuft über einen
DNS-Eintrag oder eine Datei — kein Skript, kein Cookie, keine Einwilligung. **Das sind die
beiden, die sofort und ohne jede Nebenwirkung eingerichtet gehören.** Die `sitemap.xml`
liegt bereit.

**A/B-Tests (GrowthBook, VWO, Optimizely)** sind für eine Seite mit dieser Besucherzahl
verfrüht. Ein belastbarer Test braucht je Variante einige hundert Conversions; bei einer
Handvoll Anfragen im Monat dauert das Jahre, und was vorher herauskommt, ist Rauschen. Die
ehrlichere Reihenfolge: erst messen, was überhaupt passiert, dann testen.

### Consent-Werkzeug: eigenes oder Usercentrics?

Eingebaut ist ein eigenes, weil es für diese Seite schlicht besser passt:

| | eingebaut | Usercentrics |
| --- | --- | --- |
| Kosten | keine | ab rund 50 €/Monat für die brauchbaren Stufen |
| Externe Verbindung vor der Einwilligung | keine | lädt vom eigenen CDN |
| Gestaltung | die Token der Seite | Baukasten, nur teilweise anpassbar |
| Ladezeit | rund 12 KB | deutlich mehr |
| Nachweisprotokoll | lokal im Browser | serverseitig, revisionssicher |
| Pflege der Dienstebeschreibungen | von Hand | automatisch gepflegt |

Die letzten beiden Zeilen sind das Argument für Usercentrics, und sie zählen ab dem Moment,
in dem viele Dienste laufen oder jemand einen Nachweis verlangt. Für eine Seite mit
Plausible und vielleicht Google Ads ist das eingebaute die richtige Wahl. Der Tausch ist
später eine überschaubare Sache: Die Ereignisschnittstelle (`qs:consent`, `window.qsConsent`)
bleibt, nur die Oberfläche wird ersetzt.

### Herkunft einer Anfrage — ohne Einwilligung

`attribution.js` liest UTM-Parameter und Klick-Kennungen (`gclid`, `fbclid`, `msclkid` …)
aus der Adresszeile, dazu die verweisende Seite, und legt sie in ein verborgenes Feld des
Kontaktformulars. In der Anfrage-Mail steht damit, welche Kampagne sie gebracht hat.

Der entscheidende Punkt ist, was dabei **nicht** passiert: Es wird nichts auf dem Gerät
abgelegt — kein Cookie, kein `localStorage`, kein `sessionStorage`. § 25 TDDDG regelt den
Zugriff auf das Endgerät; findet keiner statt, ist auch keine Einwilligung nötig. Die
Angaben leben im Seitenspeicher und reisen mit dem Formular mit.

Der Preis: Die Herkunft überlebt keinen Seitenwechsel. Wer über eine Anzeige kommt, zur
Datenschutzerklärung abbiegt und erst danach absendet, erscheint als Direktzugriff. Auf
einer einseitigen Website ist das der seltene Fall — und ihn zu schließen kostet
`sessionStorage` und damit genau die Einwilligung, die man gerade vermieden hat.

### Empfohlene Reihenfolge

1. **Sofort, ohne Nebenwirkung:** Search Console, Bing Webmaster Tools, Plausible oder
   Matomo. Damit läuft die Messung ab Tag eins und über alle Besucher.
2. **Wenn Anzeigen starten:** GTM, Google Ads Conversion Tracking, GA4. Ab hier braucht es
   das Banner — vorher nicht.
3. **Wenn genug Verkehr da ist:** Clarity befristet für eine konkrete Frage.
4. **Zuletzt, wenn Volumen da ist:** CRM-Anbindung, Conversions API, A/B-Tests.

Der Fehler, den die meisten machen, ist Stufe 2 vor Stufe 1 — Banner und Datenverlust
einkaufen, bevor überhaupt etwas zu messen ist.

---

## Anbieterkennzeichnung und Schutz vor Absammlern

Name und Anschrift stehen nur auf der Website, nicht hier — im Impressum (§ 5 DDG) und
als Verantwortlicher in der Datenschutzerklärung. Daraus ergibt sich die zuständige
Aufsichtsbehörde: der Landesbeauftragte für den Datenschutz und die Informationsfreiheit
Baden-Württemberg, Lautenschlagerstraße 20, 70173 Stuttgart.

### Wo Verschleierung wirkt — und wo sie schadet

Die beiden Angaben sind unterschiedlich zu behandeln, weil sie unterschiedlich bedroht und
unterschiedlich geschützt sind.

**Die E-Mail-Adresse ist verschleiert.** Im ausgelieferten Quelltext steht kein einziges
`hallo@querstrich.de` und kein einziges `href="mailto:"` — nachgemessen über alle vier
Seiten. Die Adresse liegt in zwei Attributen und wird erst im Browser zusammengesetzt.
Sichtbar steht im HTML `hallo(at)querstrich.de`: Ohne JavaScript liest ein Mensch sie und
kann sie abtippen, ein Screenreader liest sie vor, und § 5 DDG ist gewahrt — die Angabe ist
ständig verfügbar. Mit JavaScript entsteht ein normaler klickbarer Link, samt der
vorausgefüllten Mails aus Baukasten und Bilanz.

**Die Anschrift steht im Klartext, und das ist Absicht.** Sie zu verstecken wäre der Fehler,
den die Frage nahelegt:

- **JavaScript-only oder als Bild** — dann fehlt sie ohne JavaScript ganz. Genau das
  verlangt § 5 DDG aber: leicht erkennbar, unmittelbar erreichbar, ständig verfügbar. Eine
  Anbieterkennzeichnung, die an einer Browsereinstellung hängt, erfüllt das nicht, und ein
  unvollständiges Impressum ist eine Ordnungswidrigkeit und abmahnfähig.
- **CSS-Tricks** (Zeichen umdrehen, in Fragmente zerlegen) — der Text steht trotzdem im
  DOM. Wer ihn absammeln will, liest ihn. Das kostet Barrierefreiheit und bringt nichts.

Dazu kommt: Das reale Absammeln zielt auf E-Mail-Adressen, nicht auf Postanschriften. Der
Aufwand, sich für die Anschrift ein rechtliches Risiko einzuhandeln, steht in keinem
Verhältnis zum Gewinn.

### Was stattdessen wirkt

Drei Maßnahmen, die die Anschrift aus den Datenbanken halten, ohne die Pflicht zu verletzen:

1. **Kein Suchindex.** `impressum.html` trägt `noindex, follow` im Kopf und zusätzlich
   `X-Robots-Tag: noindex, follow, noarchive, nosnippet` aus der `.htaccess`. Die Seite ist
   auf der Website erreichbar, taucht aber nicht in Suchergebnissen auf — und über
   Suchmaschinen laufen die meisten Adress-Aggregatoren.
   Wichtig dabei: Das Impressum ist **nicht** per `robots.txt` gesperrt, obwohl das
   naheliegt. Wer es sperrt, verhindert, dass der Crawler das `noindex` überhaupt liest;
   die URL landet dann nackt im Index und geht nicht mehr heraus. Crawlen erlaubt,
   indexieren verboten — in dieser Reihenfolge.
   Aus demselben Grund steht das Impressum nicht mehr in der `sitemap.xml`: Eine Seite
   anzumelden und gleichzeitig auf `noindex` zu setzen, sind widersprüchliche Signale.
2. **Keine strukturierten Daten zur Person.** Aus dem JSON-LD sind `address`, `telephone`
   und `email` entfernt. Das war die maschinenlesbarste Form der Angaben überhaupt — ein
   `PostalAddress`-Block ist für einen Aggregator geschenkt.
3. **Absammler abgewiesen.** Die `.htaccess` weist bekannte Harvester und Datenbank-Crawler
   ab (EmailCollector, ExtractorPro, HTTrack, MJ12bot, AhrefsBot, SemrushBot, DataForSeoBot
   …); die `robots.txt` sperrt zusätzlich Crawler für Trainingsdaten (GPTBot, CCBot,
   ClaudeBot, Google-Extended, Bytespider …). Antwortdienste mit Quellenangabe
   (ChatGPT-Suche, Perplexity, Claude) dürfen die Seite lesen, nur Impressum und
   Datenschutz nicht. Auf GitHub Pages wirkt die `robots.txt` nicht, weil sie dort in
   einem Unterordner liegt. Suchmaschinen sind bewusst **nicht**
   dabei — die Seite soll gefunden werden.

### Der Preis, den Punkt 2 kostet

Ein gefüllter `PostalAddress`-Block im JSON-LD ist eines der stärksten Signale für lokale
Suchergebnisse — „Webdesign Stuttgart" und Ähnliches. Den gibt die Seite jetzt bewusst nicht
mehr ab. Als Ausgleich steht im JSON-LD `areaServed: Stuttgart`, was ortsbezogen wirkt, ohne
eine Anschrift zu veröffentlichen.

Der saubere Weg, beides zu bekommen: **ein Google-Unternehmensprofil**. Dort hinterlegt man
die Anschrift zur Verifizierung und stellt das Profil als *Dienstleistung vor Ort* ein —
dann prüft Google die Adresse, zeigt sie aber öffentlich nicht an. Lokale Sichtbarkeit ohne
veröffentlichte Anschrift, und die Website bleibt außen vor. Für ein Einzelunternehmen im
Homeoffice ist das ohnehin die richtige Einstellung.

Wer die Local-SEO-Wirkung doch auf der Seite haben will, sagt Bescheid — der JSON-LD-Block
ist in zwei Minuten wieder drin.

### Nachgemessen

| | Ergebnis |
| --- | --- |
| `hallo@querstrich.de` im Quelltext, alle vier Seiten | **0×** |
| `href="mailto:"` im Quelltext | **0×** |
| Adresse ohne JavaScript lesbar | **ja** (`hallo(at)querstrich.de`) |
| Klickbare `mailto:`-Links mit JavaScript | ja, inklusive der vorausgefüllten Mails |
| Anschrift ohne JavaScript im Impressum | **ja** |
| Kontaktfelder im JSON-LD | keine |
| axe-core | weiterhin 0 Verstöße auf allen vier Seiten |

Zur Ehrlichkeit gehört die Grenze: Ein Absammler, der die Seite in einem echten Browser
rendert, sieht die E-Mail-Adresse. Das lässt sich nicht verhindern, solange ein Mensch sie
auch sehen soll. Gegen die große Mehrheit, die nur den Quelltext durchsucht, wirkt es.

---

## Vor dem Livegang

1. **Domain eintragen.** `https://www.querstrich.de` steht als Platzhalter in
   `canonical`, Open Graph, JSON-LD, `robots.txt`, `sitemap.xml` und `kontakt.php`.
2. **`kontakt.php` einstellen:** Empfänger, Absender (Postfach auf *derselben* Domain,
   sonst verwirft SPF/DMARC die Mail) und Seiten-URL. Braucht PHP 8.1 oder neuer.
3. **Impressum ausfüllen** (`impressum.html`) und dort `robots` von `noindex` auf
   `index, follow` stellen. Eine unfertige Pflichtseite gehört nicht in den Index.
4. **Datenschutzerklärung prüfen lassen** und die Hinweiskästen in beiden Rechtsseiten
   entfernen. Die Vorlage beschreibt den tatsächlichen technischen Stand, ersetzt aber
   keine Rechtsberatung.
5. **Verbliebene Platzhalter ersetzen.** Name, Anschrift und Aufsichtsbehörde stehen;
   offen sind noch Telefonnummer, Umsatzsteuer-Angabe beziehungsweise Kleinunternehmer-Hinweis,
   Hoster mit Anschrift und Serverstandort, die Löschfristen (Server-Protokolle, Anfragen),
   das Stand-Datum, `[Vorname]` und das Porträtfoto.
6. **Einverständnis einholen.** Wer eine Arbeit beauftragt hat oder darin vorkommt, stimmt der
   Darstellung zu, bevor sie öffentlich gezeigt wird.
7. Die Ergebniszeilen der Projekte beschreiben, **was gebaut wurde** — keine erfundenen
   Kennzahlen. Sobald echte Zahlen vorliegen, gehören sie an diese Stelle.
8. **Preise prüfen.** Baukasten, Pakete und die 9.500-€-Schwelle sind aufeinander
   abgestimmt — wer eine Zahl ändert, sollte die anderen mitziehen.

