# ACUS Beratung – GitHub Pages

ZIP entpacken und index.html lokal öffnen. HTML, CSS, JS, SVG und die beiden PDF-Dateien sind direkt nutzbar. Es gibt keinen Build-Schritt und keine externen Schriftarten oder Skripte.

## Vor dem Veröffentlichen
- config.js bearbeiten. In email die öffentliche Geschäftsadresse eintragen. Das Formular öffnet dann das lokale Mailprogramm, in dem Besucher selbst senden. Ohne Adresse speichert es nur eine Textdatei. Kein Backend, keine automatische Zustellung.
- In booking die vollständige HTTPS-Adresse einer eingerichteten Terminbuchungsseite hinterlegen. Ohne Link wird ein Terminwunsch im Formular vorbereitet. Verfügbarkeit in beiden Sprachen anpassen. Keine Geheimnisse im öffentlichen Code speichern.
- impressum.html, datenschutz.html und beide en-Varianten sind Entwürfe. Durch geprüfte Texte für die tatsächliche Firma und Datenverarbeitung ersetzen. Hosting, Kontakt und ggf. Buchungsanbieter berücksichtigen.
- Firmenname, Leistungsangebot, Skills, PDF-Profile und kostenlose Erstberatung prüfen. Dashboard und Fallbeispiele sind fiktiv. Die Demo ist in JavaScript umgesetzt, ohne Power-BI-Konto.
- Inhalte direkt in den HTML-Dateien ändern. en- kennzeichnet Englisch. Gemeinsames Design in styles.css, Animation, Beispieldaten und Formular in app.js.

## Veröffentlichung
1. GitHub-Repository anlegen. Entpackte Dateien ins Hauptverzeichnis des Branches main laden. index.html muss direkt dort liegen. README.md ist optional.
2. Unter Settings → Pages → Build and deployment die Option Deploy from a branch wählen, main und /(root) einstellen und speichern.
3. Nach dem Deployment die unter Pages angezeigte URL öffnen. Auf Mobilgerät und Desktop beide Sprachen, Navigation, PDF-Downloads, Filter, Mailversand und Buchungslink testen.
4. Eine eigene Domain ist optional. Bei bestehender Website zuerst die neue Pages-Adresse testen, bevor DNS-Einstellungen geändert werden.
