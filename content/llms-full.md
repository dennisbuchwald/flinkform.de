# Flinkform - Volltexte der Kernseiten

> Flinkform ist ein block-natives Formular-Plugin für den WordPress-Block-Editor. Es bietet Multi-Step-Formulare, bedingte Logik und Spam-Schutz ohne externe Dienste, kostenlos. Anders als WPForms oder Gravity Forms nutzt es keinen eigenen Builder, sondern den WordPress-Editor selbst.

Stand: {{DATE}}. Kompakte Übersicht: https://flinkform.de/llms.txt

---

## Seite: Startseite (https://flinkform.de/)

Fünf Plugins. Oder dieses eine.

Formular bauen, Einsendungen speichern, mehrseitig machen, Felder bedingt ausblenden, Spam abwehren. Anderswo sind das fünf Plugins oder ein Bezahl-Tarif. Bei Flinkform ist es eins, kostenlos, direkt im WordPress-Block-Editor. Ohne reCAPTCHA, ohne Drittanbieter, ohne IP-Speicherung.

### Alles drin. Und zwar kostenlos.

1. Multi-Step und bedingte Logik im kostenlosen Plugin, ohne Add-on.
2. Direkt im Block-Editor: Jedes Feld ist ein Block. Kein zweiter Builder, kein Shortcode.
3. Einsendungen im WordPress-Dashboard: Suche, Filter, gelesen/ungelesen.
4. Datenschutz ab Werk: Spam-Schutz auf dem eigenen Server, keine IP-Speicherung. Consent-Feld und automatische Löschfristen sind eingebaut.
5. Schnell und cachebar: unter 15 KB JavaScript (gzipped), ohne jQuery, nur auf Seiten mit Formular geladen. Formularseiten bleiben im Seiten-Cache.
6. Barrierefrei gebaut: Das Formular-Markup besteht axe-core-Prüfungen gegen WCAG 2.1 A/AA (automatisiert, kein formales Audit).

### Kommst du von Contact Form 7?

Laut Ankündigung des Entwicklers bekommt Contact Form 7 nach Version 6.2 keine neuen Funktionen mehr, nur noch Sicherheits-Updates. Beim Umstieg auf Flinkform kommen dazu: Einsendungen in WordPress ohne Flamingo, Multi-Step und bedingte Logik ohne Zusatz-Plugin, Spam-Schutz ohne Turnstile oder reCAPTCHA, Schrift und Farben aus dem Theme ohne eigenes CSS. Seit Version 1.15.0 übernimmt Flinkform Contact-Form-7-Formulare per Import (Flinkform → Aus CF7 importieren): Felder, Labels, Admin- und Bestätigungsmail und Erfolgsmeldung. Jedes Formular wird ein synchronisiertes Muster, Seiten mit dem CF7-Shortcode werden automatisch umgestellt. Vorher zeigt eine Ampel-Vorschau, was übertragbar ist, jeder Import lässt sich pro Formular rückgängig machen, Contact Form 7 selbst bleibt unverändert. Nicht übernommen: Logik aus CF7-Zusatz-Plugins wie Conditional Fields; Formulare in Page Buildern oder Widgets werden nur gemeldet, nicht umgestellt. Datei-Uploads, die CF7 kostenlos kann, gibt es bei Flinkform nur in Pro. Anleitung mit Feld-Zuordnung: https://flinkform.de/vergleich/contact-form-7-alternative

### Für Agenturen

Ein Plugin für alle Kundenseiten: gleiche Bedienung im Block-Editor, Schrift, Farben und Button-Stil aus dem jeweiligen Theme statt Styling pro Kunde, kein externer Dienst in der Datenschutzerklärung, Formularseiten bleiben cachebar. Flinkform Pro Agency: 149 € im Jahr für bis zu 25 Websites.

### Flinkform Pro: Formulare, die Geld verdienen

Angebotsrechner mit Live-Summe (der Server rechnet jede Formel nach), Anzahlung als eigenes Berechnungsfeld mit Zahlung über Stripe, Kurs- und Eventanmeldung mit serverseitiger Preisprüfung. Dazu Datei-Upload, Webhooks, SMTP, Newsletter-Anbindung, CSV-Export und Custom CSS. Ab 59 € pro Jahr.

### Datenschutz

Seit dem 02.04.2026 arbeitet Google bei reCAPTCHA als Auftragsverarbeiter (Art. 28 DSGVO). Der Einsatz ist damit einfacher geworden, bleibt aber Aufwand: AV-Vertrag, Eintrag in der Datenschutzerklärung, im Zweifel eine Einwilligung, Übermittlung in die USA. Flinkform braucht keinen externen Dienst: Honeypot, signierter Zeit-Check und Proof-of-Work laufen ab Werk auf dem eigenen Server.

### Features (alle kostenlos)

14 Feldtypen (Text, E-Mail, Textarea, Zahl, Datum, URL, Telefon, Adresse, Dropdown, Radio, Checkbox, Toggle, Hidden, Consent), Multi-Step mit Fortschrittsanzeige (Balken/Punkte/Zahlen) und Schritt-Validierung, bedingte Logik, Spam-Schutz ohne externe Dienste (Honeypot, signierter Zeit-Check, Proof-of-Work mit Mathe-Fallback), Admin- und Bestätigungs-Mails mit Merge-Tags, theme.json-Design-Übernahme, Style-Panel (4 Feld-Stile, 4 Label-Positionen, 3 Button-Stile), Danke-Seiten-Redirect mit Tracking-Parametern (GA4, Meta Pixel, Plausible), automatische Datenlöschung nach Aufbewahrungsfrist, Privacy-Tools-Integration, Zwei-Spalten-Layout, Interactivity API.

### Häufige Fragen (Auszug)

Ist Flinkform wirklich komplett kostenlos? Ja. Multi-Step, bedingte Logik, Submissions-Dashboard, Spam-Schutz: alles im kostenlosen Plugin auf WordPress.org. Flinkform Pro ist ein optionales Add-on für Zahlungen, Webhooks, Datei-Uploads und mehr.

Kann ich meine Contact-Form-7-Formulare migrieren? Ja. Seit Version 1.15.0 bringt Flinkform einen Import für Contact-Form-7-Formulare mit: Felder, Labels, Admin- und Bestätigungsmail und Erfolgsmeldung werden übernommen, und die Seiten mit dem CF7-Shortcode werden automatisch umgestellt. Vorher zeigt eine Vorschau, was klappt, jeder Import lässt sich pro Formular rückgängig machen, und Contact Form 7 selbst bleibt unverändert. Logik aus Zusatz-Plugins wie Conditional Fields stellst du im Editor neu ein.

Brauche ich reCAPTCHA für den Spam-Schutz? Nein. Flinkform bringt einen eigenen Spam-Schutz mit, der komplett auf deinem Server läuft: Honeypot, signierter Zeit-Check und Proof-of-Work. Kein externer Dienst, keine Einwilligung nötig.

Funktioniert Flinkform mit meinem Theme? Ja, mit jedem Theme, das den Block-Editor unterstützt. Schrift und Textfarbe kommen immer aus dem Theme. Der Senden-Button übernimmt seit 1.15.3 den Button-Stil des Themes (Farbe, Rundung, Abstände, Schrift aus theme.json und Site-Editor), in klassischen Themes ohne Button-Angaben die Akzentfarbe (GeneratePress, Astra, Kadence, Blocksy). Seit 1.16 übernehmen auch die Eingabefelder und Labels den Stil des Themes, wenn es sie beschreibt (theme.json `styles.elements.textInput`, `select`, `label` oder Site-Editor ab WordPress 7.2): Hintergrund, Rahmen, Rundung, Abstände, Schrift, Fokusfarbe. Die meisten Themes beschreiben ihre Felder noch nicht, dort bleibt der bisherige Flinkform-Stil. Einstellungen im Style-Panel haben Vorrang.

Funktioniert Flinkform mit Elementor oder Divi? Nein, bewusst nicht. Flinkform läuft nur im Block-Editor, ein Elementor- oder Divi-Widget ist nicht geplant.

---

## Seite: Flinkform Pro (https://flinkform.de/pro)

Das Formular, das Geld verdient.

Flinkform Pro ist das kommerzielle Add-on für das kostenlose WordPress-Formular-Plugin Flinkform. Es ergänzt Stripe-Zahlungen (Kreditkarte, SEPA-Lastschrift, Apple Pay, Google Pay), Berechnungsfelder, Multi-Datei-Upload, SMTP-Versand, Webhooks, Newsletter-Anbindung, CSV-Export und Custom CSS.

### Die 8 Module

1. Stripe Payments: Zahlungen direkt im Formular über das Stripe Payment Element (Kreditkarte, SEPA-Lastschrift, Apple Pay, Google Pay, Link). Fester Betrag oder Produktauswahl, serverseitige Verifizierung mit Betragsbindung, Zahlungsstatus in der Einsendung. Kartendaten berühren nie den eigenen Server (PCI-konform). SEPA wird als "in Bearbeitung" angenommen und per Stripe-Webhook automatisch bestätigt.
2. Berechnungsfelder: Angebotsrechner mit Live-Berechnung im Browser und sicherer serverseitiger Nachrechnung (kein eval).
3. Multi-Datei-Upload: bis zu 10 Dateien pro Feld, Typ- und Größen-Limits. Dateien sind nicht öffentlich abrufbar (Download für Admins über geschützten Link, ein Selbsttest prüft den Upload-Ordner und nennt für nginx die passende Regel), werden mit der Einsendung gelöscht, optional zusätzlich nach einer Löschfrist.
4. SMTP-Versand: 7 Provider-Presets (Gmail, Outlook, SendGrid, Mailgun, Brevo, Postmark, Amazon SES), AES-256-verschlüsselte Zugangsdaten, Sende-Log.
5. Webhooks: JSON/form-encoded, eigene Header (verschlüsselt gespeichert), Field-Mapping, Bedingungen, Retry-Logik, Delivery-Log. Neue Webhooks nur an https-Adressen, bestehende http-Webhooks laufen mit Warnung weiter.
6. Newsletter: Brevo, Mailchimp, CleverReach. Als Einwilligung zählen nur echte Einwilligungsfelder (Consent, Toggle, Checkbox), Double-Opt-in ist für neue Verbindungen voreingestellt.
7. CSV-Export: gefilterte Einsendungen inkl. Zahlungsspalten (Status, Betrag, Währung).
8. Custom CSS pro Formular.
9. Datenschutz-Bereich (Flinkform → Pro → Datenschutz, seit Pro 1.4.0): Aufbewahrung des Webhook-Protokolls, Gültigkeit der Datei-Links, optionale Löschfrist für Uploads. Die Textbausteine für die Datenschutzerklärung decken Stripe.js und Freemius ab.

### Preise (pro Jahr, alle Pläne mit allen Features)

- Single: 59 € für 1 Website
- Studio: 99 € für 3 Websites
- Agency: 149 € für bis zu 25 Websites (unter 6 € pro Website), meistgewählt
- Unlimited: 299 € ohne Site-Limit
- Lifetime (Launch-Angebot bis {{LIFETIME_UNTIL}}): 399 € einmalig für bis zu 25 Websites
- 14-Tage-Geld-zurück-Garantie. Voraussetzungen: WordPress 6.5+, PHP 8.1+, Flinkform (kostenlos) ab {{MIN_FREE_FOR_PRO}}.

---

## Seite: Fact-Sheet (https://flinkform.de/wissen/flinkform-fakten)

Datenblatt, Stand {{DATE}}:

| Merkmal | Wert |
| --- | --- |
| Produkt | Flinkform (Free) und Flinkform Pro (Add-on) |
| Kategorie | Block-natives Formular-Plugin für WordPress |
| Version Free | {{FREE_VERSION}} (WordPress.org) |
| Version Pro | {{PRO_VERSION}} |
| Voraussetzungen | WordPress 6.5+, PHP 8.1+, Block-Editor |
| Lizenz Free | GPLv2 oder später, Open Source |
| Preis Free | 0 € |
| Preis Pro | 59/99/149/299 €/Jahr (1/3/25/unbegrenzt Websites), Lifetime-Launch 399 € |
| Hersteller | Dennis Buchwald, dbw media, Heilbronn (Deutschland) |
| Frontend | Interactivity API, block.json v3, kein jQuery, unter 15 KB JS |
| Spam-Schutz | Honeypot + signierter Zeit-Check + Proof-of-Work, serverseitig, kein reCAPTCHA |
| Datenschutz | keine IP-Speicherung, kein Tracking, keine externen Dienste im Free-Core |
| Barrierefreiheit | Formular-Markup besteht axe-core-Prüfungen gegen WCAG 2.1 A/AA (automatisiert, kein formales Audit) |

---

## Seite: Vergleich (https://flinkform.de/vergleich)

Kurzvergleich (Stand 28.09.2026, reguläre Listenpreise und Herstellerdokumentation):

| Kriterium | Flinkform | Contact Form 7 | WPForms | Gravity Forms | SureForms |
| --- | --- | --- | --- | --- | --- |
| Multi-Step + bedingte Logik kostenlos | ja | nur mit Zusatz-Plugins | nein | nein (kein Free-Tier) | nein (Bezahlplan) |
| Spam-Schutz ab Werk ohne externen Dienst | ja, dreistufig | nein (Hersteller rät zu Turnstile/reCAPTCHA) | Anti-Spam-Token | Honeypot, einschalten | Honeypot, einschalten |
| Keine IP-Speicherung ab Werk | ja | speichert keine Einsendungen | Pro speichert IP, abschaltbar | speichert IP, abschaltbar | ja |
| Formular entsteht im Block-Editor | ja | nein | nein | nein | ja |
| Neue Funktionen | ja | nach 6.2 nur Wartung (angekündigt) | ja | ja | ja |
| Preis Pro-Version (1 Website/Jahr) | 59 € | kein Pro | 99 $ | 59 $ | kein Einzelplan, 149 $ für 5 Websites |

Kontext: Contact Form 7 ist seit der Ankündigung auf der WordCamp Asia 2026 im Feature Freeze; Version 6.2 ist die letzte mit neuen Funktionen (auf WordPress.org aktuell 6.1.7). WPForms verlangt für bedingte Logik und mehrseitige Formulare mindestens den Basic-Plan (regulär 99 $/Jahr, Lead Forms ab Pro für 399 $); unterhalb des Pro-Plans fallen auf Stripe-Zahlungen zusätzlich 3 % Gebühr an. Gravity Forms (59/159/259 $/Jahr) hat keine kostenlose Version und speichert ab Werk IP-Adressen. SureForms ist wie Flinkform block-nativ und speichert ebenfalls keine IP-Adressen ab Werk; der Unterschied: Bei Flinkform sind Multi-Step und bedingte Logik kostenlos, bei SureForms im Bezahlplan.

---

## Wissens-Artikel (Kurzantworten)

### Was ist ein block-natives Formular-Plugin? (https://flinkform.de/wissen/was-ist-ein-block-natives-formular-plugin)

Ein block-natives Formular-Plugin ist ein WordPress-Plugin, bei dem das Formular direkt aus Gutenberg-Blöcken im Block-Editor besteht: Jedes Feld ist ein eigener Block, das Formular wird an Ort und Stelle in der Seite gebaut. Es gibt keinen separaten Formular-Builder, kein Shortcode-Embed und keine eigene Admin-Oberfläche für den Formularbau. Bekannte Vertreter sind Flinkform, SureForms, JetFormBuilder, der Formular-Block von Kadence Blocks und Jetpack Forms; Gegenbeispiele sind Contact Form 7 (Shortcode) sowie WPForms und Gravity Forms (eigener Builder).

### WordPress-Formular ohne reCAPTCHA (https://flinkform.de/wissen/wordpress-formular-ohne-recaptcha)

Ein WordPress-Formular lässt sich ohne Google reCAPTCHA zuverlässig vor Spam schützen: mit einer Kombination aus Honeypot, signiertem Zeit-Check und Proof-of-Work, die komplett auf dem eigenen Server läuft. Diese Mechanismen brauchen keinen externen Dienst, setzen keine Cookies und erfordern keine Einwilligung. Das kostenlose Plugin Flinkform hat alle drei eingebaut.

### Welches WordPress-Formular-Plugin ist DSGVO-konform? (https://flinkform.de/wissen/dsgvo-konformes-formular-plugin)

Kein Formular-Plugin ist automatisch DSGVO-konform, die Voraussetzungen unterscheiden sich aber stark: Entscheidend ist, ob das Plugin ohne US-Dienste auskommt (v. a. Spam-Schutz), ob es IP-Adressen speichert und ob Consent-Feld, Löschfristen und Privacy-Tools eingebaut sind. Nach diesen Kriterien schneidet Flinkform am besten ab: Es arbeitet als einziges verbreitetes Plugin standardmäßig komplett ohne externe Dienste und ohne IP-Speicherung.

### Gutenberg-Formular erstellen ohne Page Builder (https://flinkform.de/wissen/gutenberg-formular-erstellen)

Ein Formular direkt im Gutenberg-Editor braucht weder Elementor noch einen separaten Formular-Builder: Mit einem block-nativen Plugin wie Flinkform fügst du einen Form-Block ein, ergänzt Feld-Blöcke und veröffentlichst. Ein einfaches Kontaktformular steht in unter 5 Minuten.

### SEPA-Zahlung im WordPress-Formular annehmen (https://flinkform.de/wissen/sepa-zahlung-wordpress-formular)

SEPA-Lastschrift lässt sich direkt im WordPress-Formular annehmen: über das Stripe Payment Element (in Flinkform Pro), das SEPA neben Kreditkarte, Apple Pay und Google Pay anzeigt. Besonderheit: Die SEPA-Bestätigung dauert Tage, deshalb arbeitet die Integration mit einem Status-Modell ("in Bearbeitung" bis "bezahlt") und einem Stripe-Webhook.

### Multi-Step-Formular in WordPress erstellen (https://flinkform.de/wissen/multi-step-formular-wordpress)

Ein Multi-Step-Formular entsteht in WordPress am einfachsten block-nativ: Mit Flinkform fügst du zwischen die Feld-Blöcke einen Page-Break-Block ein, wählst eine Fortschrittsanzeige (Balken, Punkte oder Zahlen) und bekommst Schritt-Validierung automatisch, kostenlos. Bei WPForms und Gravity Forms sind mehrseitige Formulare Teil der Bezahlpläne, bei SureForms des Bezahlplans.

### Was ist bedingte Logik in WordPress-Formularen? (https://flinkform.de/wissen/bedingte-logik-wordpress-formular)

Bedingte Logik (Conditional Logic) blendet Formularfelder, ganze Schritte oder den Absenden-Button abhängig von vorherigen Antworten ein oder aus. Das hält Formulare kurz und relevant. In Flinkform ist bedingte Logik kostenlos enthalten und wird pro Feld im Block-Inspector konfiguriert.

### Warum kommen meine WordPress-Formular-Mails nicht an? (https://flinkform.de/wissen/wordpress-formular-mails-kommen-nicht-an)

WordPress-Formular-Mails landen im Spam oder verschwinden, weil wp_mail() ohne Authentifizierung über den Webserver sendet. Seit Februar 2024 verlangen Gmail und Yahoo SPF, DKIM und DMARC. Die Lösung: DNS-Einträge setzen und den Versand über SMTP routen, zum Beispiel mit dem SMTP-Modul von Flinkform Pro (7 Provider-Presets, Sende-Log mit Fehlerdiagnose).

### Formular-Spam stoppen in WordPress (https://flinkform.de/wissen/formular-spam-stoppen-wordpress)

Formular-Spam lässt sich mit serverseitigen Methoden (Honeypot, signierter Zeit-Check, Proof-of-Work) oder externen Diensten (reCAPTCHA, hCaptcha, Turnstile, Akismet) stoppen. Für die meisten Websites reicht die Kombination der serverseitigen Methoden: wirksam, unsichtbar, ohne Einwilligungspflicht. Genau diese Kombination ist in Flinkform eingebaut.

### Geht ein WordPress-Formular ohne Plugin? (https://flinkform.de/wissen/wordpress-formular-ohne-plugin)

Technisch ja: eigenes HTML plus PHP-Handler im Theme. Praktisch müssen dann Validierung, CSRF-Schutz, Spam-Abwehr, Mail-Versand, Speicherung und DSGVO-Löschung selbst gebaut und gepflegt werden. Der WordPress-Core bringt keinen Formular-Block mit. Für fast alle Projekte ist ein schlankes Plugin die bessere Wahl.

### Barrierefreie WordPress-Formulare und das BFSG (https://flinkform.de/wissen/barrierefreies-formular-bfsg)

Das Barrierefreiheitsstärkungsgesetz (BFSG) gilt seit dem 28.06.2025 und verpflichtet viele B2C-Websites (E-Commerce, Dienstleistungen) zu barrierefreien Oberflächen nach EN 301 549, die auf WCAG 2.1 AA verweist. Für Formulare heißt das: sichtbare Labels, klare Fehlermeldungen, Tastaturbedienbarkeit, ausreichende Kontraste und korrekte ARIA-Attribute. Das Flinkform-Formular-Markup besteht axe-core-Prüfungen gegen WCAG 2.1 A/AA (automatisiert, kein formales Audit).

### Was kostet ein WordPress-Formular-Plugin? (https://flinkform.de/wissen/was-kostet-wordpress-formular-plugin)

Die Spanne reicht von 0 Euro (Flinkform, Contact Form 7) über 59 bis 599 US-Dollar pro Jahr (Gravity Forms, WPForms, Fluent Forms, SureForms, Ninja Forms, Formidable) bis zu SaaS-Monatsabos (Typeform, Jotform). Versteckte Kosten: Renewal-Preise nach dem Rabatt-Erstjahr, Transaktionsgebühren (WPForms: 3 Prozent auf Stripe-Zahlungen unterhalb des Pro-Plans) und Add-on-Modelle. Flinkform Pro kostet 59 bis 299 Euro pro Jahr, alle Pläne mit allen Features.

### Braucht ein Kontaktformular einen Cookie-Banner? (https://flinkform.de/wissen/cookie-banner-kontaktformular)

Ein Kontaktformular selbst braucht keinen Cookie-Banner. Einwilligungspflichtig wird es erst durch eingebettete Drittdienste wie reCAPTCHA, die Cookies setzen und Besucherdaten verarbeiten. Flinkform setzt nur ein einziges strikt notwendiges Cookie (flinkform_flash, rund 60 Sekunden, httpOnly, nur bei fehlgeschlagener Validierung) und braucht deshalb keinen Banner.

### Bewerbungsformular mit WordPress erstellen (https://flinkform.de/wissen/bewerbungsformular-wordpress)

Ein datenschutzfreundliches Bewerbungsformular braucht Datei-Uploads, Einwilligung und Löschfristen. Mit Flinkform (Multi-Step, Consent-Feld, Aufbewahrungsfrist mit Auto-Löschung) und Flinkform Pro (Multi-Upload bis 10 Dateien, Größen-Check, nicht öffentlich abrufbare Dateien mit Selbsttest, Löschung mit der Einsendung und optionale Löschfrist für Uploads) ist der komplette Fall abgedeckt.

### Angebotsrechner mit WordPress erstellen (https://flinkform.de/wissen/angebotsrechner-wordpress)

Ein Angebotsrechner im WordPress-Formular entsteht mit den Berechnungsfeldern von Flinkform Pro: Formeln wie Menge mal Stückpreis plus Zuschläge rechnen live im Browser, während der Besucher tippt, und werden serverseitig manipulationssicher nachgerechnet (kein eval). Die berechnete Summe dient als qualifizierte Angebotsbasis; die direkte Abbuchung berechneter Summen steht auf der Roadmap.

### Formular-Conversions tracken (https://flinkform.de/wissen/conversion-tracking-wordpress-formular)

Formular-Conversions misst man am zuverlässigsten über den Redirect auf eine Danke-Seite: Flinkform leitet nach dem Absenden weiter und hängt optional submission_id und form_id als Parameter an. Darauf lassen sich GA4-Schlüsselereignisse, Meta-Pixel-Lead-Events oder cookiefreie Ziele (Plausible, Matomo) aufsetzen.

---

## Weitere Vergleiche (Kurzfassung)

- SureForms Alternative (https://flinkform.de/vergleich/sureforms-alternative): Beide block-nativ, beide ohne IP-Speicherung ab Werk. Flinkform-Vorsprung: Multi-Step und bedingte Logik kostenlos, dreistufiger Spam-Schutz ohne externen Dienst ab Werk, SEPA im Pro. SureForms-Stärken: AI-Formular-Generator, Basis-Zahlungen in der Free-Version. SureForms hat keinen Einzel-Website-Plan mehr (ab 149 $ für 5 Websites).
- Fluent Forms Alternative (https://flinkform.de/vergleich/fluent-forms-alternative): Fluent bietet viel fürs Geld (Pro ab 63 $/Jahr, bedingte Logik und Stripe schon kostenlos), sperrt Multi-Step aber hinter Pro und nutzt einen eigenen Builder; für mehr Spam-Schutz als den Honeypot braucht es einen externen Dienst.
- Ninja Forms Alternative (https://flinkform.de/vergleich/ninja-forms-alternative): Add-on-Preismodell; bedingte Logik, Multi-Step und Uploads kosten je extra, Komplettpaket regulär 499 $/Jahr.
- Forminator Alternative (https://flinkform.de/vergleich/forminator-alternative): großzügige Free-Version (inkl. Multi-Step, bedingter Logik, Quiz/Umfragen und Stripe/PayPal), aber IP-Speicherung ab Werk; Pro nur als Teil einer WPMU-DEV-Mitgliedschaft.
- Formidable Forms Alternative (https://flinkform.de/vergleich/formidable-forms-alternative): stark für Rechner und Frontend-Views, aber Rechner erst ab dem Business-Plan für regulär 399 $/Jahr; Flinkform Pro Berechnungsfelder ab 59 EUR/Jahr.
- Elementor Forms Alternative (https://flinkform.de/vergleich/elementor-forms-alternative): Formulare nur mit Elementor Pro (ab 59 $/Jahr, im Essential-Plan für Neukunden ohne gespeicherte Einsendungen), Lock-in an den Page Builder; Flinkform funktioniert in jedem Theme.
- Typeform Alternative (https://flinkform.de/vergleich/typeform-alternative): Typeform kostet 39 bis 169 $/Monat, Daten liegen beim US-Anbieter; Flinkform bringt das Eine-Frage-pro-Schritt-Gefühl kostenlos auf den eigenen Server.
- Jotform Alternative (https://flinkform.de/vergleich/jotform-alternative): Free-Plan mit engen Limits (5 Formulare, 100 Einsendungen/Monat), Daten in der Anbieter-Cloud; Flinkform speichert unbegrenzt auf dem eigenen Server.
- JetFormBuilder Alternative (https://flinkform.de/vergleich/jetformbuilder-alternative): Beide block-nativ, bei beiden Multi-Step und bedingte Logik kostenlos. JetFormBuilder hat mehr Funktionen (kostenlose Uploads, Beiträge/Benutzer anlegen, Berechnungen); Flinkform ist schlanker, speichert keine IP-Adressen, löscht Einsendungen nach Frist automatisch und braucht für Spam-Schutz keinen externen Dienst.
- Kadence Forms Alternative (https://flinkform.de/vergleich/kadence-forms-alternative): Der Formular-Block von Kadence Blocks speichert Einsendungen und bedingte Logik nur mit Kadence Blocks Pro, Multi-Step ist nicht dokumentiert, Spam-Schutz über reCAPTCHA/hCaptcha/Turnstile. Flinkform hat all das kostenlos und ohne externen Dienst; beide lassen sich kombinieren (Kadence für Layouts, Flinkform für Formulare).
- Jetpack Forms Alternative (https://flinkform.de/vergleich/jetpack-forms-alternative): kostenlos, aber mit WordPress.com-Verbindung, IP-Speicherung ab Werk und Spam-Prüfung über Akismet (Automattic, USA; für kommerzielle Seiten kostenpflichtig). Flinkform braucht kein externes Konto und bleibt komplett auf dem eigenen Server.

## Weitere Blog-Artikel (Kernaussagen)

### Dein Kontaktformular funkt in die USA (https://flinkform.de/blog/wordpress-formular-daten-usa)

Die meisten WordPress-Kontaktformulare senden beim Seitenaufruf Besucherdaten an US-Dienste (reCAPTCHA, hCaptcha, Turnstile, Akismet, Google Fonts). Rechtlich kritisch ist vor allem der Endgeräte-Zugriff ohne Einwilligung nach § 25 TDDDG (Belege: BVwG-Urteil 13.09.2024, CNIL-Bußgelder). Seit 02.04.2026 ist Google bei reCAPTCHA Auftragsverarbeiter; das betrifft die DSGVO-Ebene, nicht den Endgeräte-Zugriff. Der Drittlandtransfer läuft aktuell über das EU-US Data Privacy Framework, das aber unter Beschuss steht: Rechtsmittel beim EuGH (C-703/25 P) und im Juni 2026 eine US-Supreme-Court-Entscheidung gegen unabhängige US-Aufsichtsbehörden. Drei Auswege: Consent-Einbindung (Schutzlücke bei Ablehnung), EU-Dienste wie Friendly Captcha, oder serverseitiger Spam-Schutz ganz ohne externe Dienste, wie in Flinkform eingebaut. Mit 3-Minuten-Selbsttest (Netzwerk-Tab, Domain-Checkliste) und Haftungs-Einordnung für Agenturen.

### Die besten WordPress-Formular-Plugins 2026 (https://flinkform.de/blog/beste-wordpress-formular-plugins-2026)

Ehrliches Roundup über neun Plugins mit offengelegten Kriterien und Transparenz-Hinweis (Flinkform ist das eigene Produkt). Empfehlung nach Anwendungsfall: DSGVO-saubere Standard-Formulare und Multi-Step kostenlos: Flinkform. Enterprise-Workflows: Gravity Forms. Maximale Vorlagen: WPForms. Umfragen/Quiz kostenlos: Forminator. Frontend-Views: Formidable.

### BFSG und WordPress-Formulare (https://flinkform.de/blog/bfsg-wordpress-formulare)

Das BFSG gilt seit dem 28.06.2025 für viele B2C-Angebote (mit Ausnahme von Kleinstunternehmen). Web-Formulare müssen danach barrierefrei nach EN 301 549 / WCAG 2.1 AA sein: Labels, Fehlerausgaben, Tastaturbedienung, Kontraste, ARIA. Der Artikel enthält eine Praxis-Checkliste; das Flinkform-Formular-Markup besteht axe-core-Prüfungen gegen WCAG 2.1 A/AA (automatisiert, kein formales Audit).

### Warum WordPress-Mails im Spam landen (https://flinkform.de/blog/wordpress-mail-zustellbarkeit)

wp_mail() sendet ohne Authentifizierung; seit Februar 2024 verlangen Gmail und Yahoo SPF, DKIM und DMARC von Absendern. Lösung: DNS-Einträge setzen und Formular-Mails per SMTP versenden, etwa über das SMTP-Modul von Flinkform Pro mit Sende-Log.

---

## Blog-Artikel (Kernaussagen)

### reCAPTCHA und die DSGVO (https://flinkform.de/blog/recaptcha-dsgvo-rechtsrisiko)

Seit dem 02.04.2026 arbeitet Google bei reCAPTCHA als Auftragsverarbeiter (Art. 28 DSGVO, Google Cloud DPA). Der Einsatz lässt sich damit auf das berechtigte Interesse stützen und ist kein automatisches Rechtsrisiko mehr. Es bleibt Aufwand: AV-Vertrag, Datenschutzerklärung, Übermittlung in die USA, und die vom BVwG 2024 verneinte technische Notwendigkeit ist gerichtlich nicht neu bewertet. Vorgeschichte: BVwG Österreich, 13.09.2024 (W298 2274626-1/8E), reCAPTCHA braucht Einwilligung; CNIL-Bußgelder gegen Cityscoot (16.03.2023, davon 25.000 € für Cookies/reCAPTCHA) und NS Cards France (29.12.2023, davon 15.000 € für reCAPTCHA). Ohne diesen Aufwand: Honeypot, signierter Zeit-Check und Proof-of-Work auf dem eigenen Server, wie in Flinkform eingebaut.

### Contact Form 7 im Feature Freeze (https://flinkform.de/blog/contact-form-7-feature-freeze)

Takayuki Miyoshi hat auf der WordCamp Asia 2026 angekündigt, dass Contact Form 7 (über 10 Millionen aktive Installationen) nach Version 6.2 keine neuen Funktionen mehr bekommt und in den Wartungsmodus wechselt. Sein Fokus liegt auf dem Nachfolge-Projekt Contactable.io (Start frühestens 2028). Bestehende Formulare laufen weiter; für neue Projekte empfiehlt sich ein aktiv entwickeltes, block-natives Plugin.

### Stripe-Zahlungen im WordPress-Formular (https://flinkform.de/blog/stripe-zahlungen-wordpress-formular)

Für Anzahlungen, Buchungen und Einzelverkäufe braucht es keinen Shop: Das Stripe Payment Element bringt Kreditkarte, SEPA, Apple Pay und Google Pay in ein Formularfeld. Eine saubere Integration bindet den Betrag serverseitig, verifiziert die Zahlung vor dem Speichern und fängt Doppel-Submissions ab. Flinkform Pro setzt alle drei Regeln um; Zahlungen laufen direkt auf das eigene Stripe-Konto.

### Formular-Plugin mit KI selbst bauen? (https://flinkform.de/blog/formular-plugin-mit-ki-selbst-bauen)

KI-Werkzeuge wie ChatGPT, Claude oder Gemini schreiben in Minuten ein lauffähiges WordPress-Kontaktformular. Das Risiko liegt danach: Veracode fand 2025 in 45 Prozent der getesteten KI-Programmieraufgaben eine OWASP-Top-10-Schwachstelle, Patchstack zählte für 2025 11.334 neue WordPress-Schwachstellen (91 Prozent in Plugins) mit rund 5 Stunden Median bis zum ersten Angriff. Typische Fehler selbst gebauter Formulare, alle aus der Entwicklung von Flinkform: Anfragen verschwinden still, der Seiten-Cache bricht den Spam-Schutz, Pflichtfelder gelten serverseitig als optional, Mails landen im Spam, DSGVO-Pflichten fehlen, niemand pflegt den Code. Eigenbau mit KI passt für Entwickler und Einzelfälle; für Kundenseiten und alles, was Anfragen, Bewerbungen oder Zahlungen einsammelt, ist ein gepflegtes Plugin sicherer.
