import type { Metadata } from "next";
import Link from "next/link";
import VergleichArticle from "@/components/VergleichArticle";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Jetpack Forms Alternative: Flinkform im ehrlichen Vergleich",
  description:
    "Jetpack Forms ist kostenlos, braucht aber eine WordPress.com-Verbindung, speichert IP-Adressen ab Werk und schickt Einsendungen zur Spam-Prüfung an Akismet. Flinkform bleibt komplett auf deinem Server.",
  alternates: { canonical: `${SITE_URL}/vergleich/jetpack-forms-alternative` },
};

const tldrRows = [
  { feature: "Formular-Aufbau", cells: ["Blöcke im Editor", "Blöcke im Editor"] },
  { feature: "Preis Grundfunktion", cells: ["kostenlos", "kostenlos"] },
  { feature: "Verbindung zu externem Konto nötig", cells: [false, "WordPress.com"] },
  { feature: "Keine IP-Speicherung ab Werk", cells: [true, false] },
  {
    feature: "Spam-Schutz",
    cells: [
      "Honeypot, Zeit-Check, Proof-of-Work, auf deinem Server",
      "Akismet (Automattic, USA), für kommerzielle Seiten kostenpflichtig",
    ],
  },
  { feature: "Automatische Löschfrist für Einsendungen", cells: [true, "nicht dokumentiert"] },
  { feature: "Datei-Upload", cells: ["Pro", "Bezahlplan"] },
  { feature: "Plugin-Umfang", cells: ["nur Formulare", "Sammel-Plugin mit vielen Modulen"] },
] as const;

const faqs = [
  {
    q: "Braucht Jetpack Forms eine WordPress.com-Verbindung?",
    a: "Ja. Laut Jetpack ist der Formular-Block auf allen mit Jetpack verbundenen Seiten verfügbar, und die Einrichtung verlangt ein WordPress.com-Konto. Einsendungen werden zusätzlich mit WordPress.com synchronisiert. Flinkform braucht kein externes Konto.",
  },
  {
    q: "Speichert Jetpack Forms IP-Adressen?",
    a: "Ja, ab Werk. Die IP-Adresse steht in der gespeicherten Einsendung und in der Benachrichtigungsmail. Abschalten lässt sie sich nur per Code-Filter (jetpack_contact_form_forget_ip_address). Flinkform speichert keine IP-Adressen, ohne dass du etwas einstellen musst.",
  },
  {
    q: "Ist Akismet DSGVO-konform?",
    a: "Akismet ist ein Dienst von Automattic mit Sitz in den USA. Ist Akismet aktiv, gehen Name, E-Mail, Nachricht, IP-Adresse und Browserkennung zur Prüfung dorthin. Das ist nicht automatisch unzulässig, braucht aber einen Auftragsverarbeitungsvertrag, einen Eintrag in der Datenschutzerklärung und eine Rechtsgrundlage für die Übermittlung in die USA. Für kommerzielle Seiten ist Akismet außerdem kostenpflichtig.",
  },
  {
    q: "Wann ist Jetpack Forms die bessere Wahl?",
    a: "Wenn Jetpack ohnehin installiert und verbunden ist, du die anderen Jetpack-Module nutzt und ein einfaches Formular ohne weiteres Plugin willst. Akismet ist ein sehr wirksamer Spam-Filter, und die Grundfunktion kostet nichts.",
  },
];

export default function Page() {
  return (
    <VergleichArticle
      slug="jetpack-forms-alternative"
      competitor="Jetpack Forms"
      h1="Jetpack Forms Alternative: Formulare ohne WordPress.com-Verbindung"
      answerFirst="Flinkform ist eine Alternative zu Jetpack Forms. Beide bauen Formulare kostenlos im WordPress-Block-Editor. Jetpack Forms braucht dafür eine Verbindung zu WordPress.com, speichert IP-Adressen ab Werk, synchronisiert Einsendungen mit WordPress.com und prüft sie mit Akismet auf Spam, einem Dienst von Automattic in den USA. Flinkform braucht kein externes Konto, speichert keine IP-Adressen und erledigt den Spam-Schutz komplett auf deinem Server."
      tldrColumns={["Flinkform", "Jetpack Forms"]}
      tldrRows={tldrRows}
      tldrNote="Stand 7. Dezember 2026. Jetpack-Angaben laut jetpack.com/support/contact-form, jetpack.com/support/for-your-privacy-policy und developer.jetpack.com."
      sections={[
        {
          heading: "Was Jetpack Forms gut macht",
          body: (
            <p>
              Jetpack läuft auf über 3 Millionen Seiten und kommt von
              Automattic, dem Unternehmen hinter WordPress.com. Der
              Formular-Block ist kostenlos, ohne Limit bei der Zahl der
              Einsendungen, und kann inzwischen auch mehrstufige Formulare
              und bedingte Felder. Mit Akismet steht einer der wirksamsten
              Spam-Filter überhaupt dahinter.
            </p>
          ),
        },
        {
          heading: "Der Unterschied: Wohin die Daten gehen",
          body: (
            <>
              <p>
                Jetpack ist ein Cloud-Plugin. Damit der Formular-Block
                verfügbar ist, muss die Seite mit WordPress.com verbunden
                sein. Einsendungen werden mit WordPress.com synchronisiert,
                und mit aktivem Akismet gehen Name, E-Mail, Nachricht,
                IP-Adresse und Browserkennung zur Spam-Prüfung an Automattic.
                Die IP-Adresse speichert Jetpack ab Werk und schreibt sie in
                die Benachrichtigungsmail.
              </p>
              <p>
                Flinkform hat keinen dieser Wege: kein externes Konto, keine
                Synchronisierung, keine IP-Speicherung, Spam-Schutz per
                Honeypot, Zeit-Check und Proof-of-Work direkt auf deinem
                Server. Welche Formular-Dienste Daten in die USA schicken,
                zeigt unser Guide{" "}
                <Link href="/blog/wordpress-formular-daten-usa">
                  Dein Kontaktformular funkt in die USA
                </Link>
                .
              </p>
            </>
          ),
        },
        {
          heading: "Ein Plugin für Formulare statt eines für alles",
          body: (
            <p>
              Jetpack bündelt Statistiken, Backups, Sicherheit, Social Media,
              Newsletter und Formulare in einem Plugin. Wer nur ein Formular
              braucht, installiert viel mehr als nötig. Flinkform macht nur
              Formulare und lädt seine Skripte nur auf Seiten, die eins
              enthalten, mit unter 15 KB JavaScript.
            </p>
          ),
        },
        {
          heading: "Wann du NICHT wechseln solltest",
          body: (
            <ul>
              <li>Jetpack ist verbunden und du nutzt mehrere seiner Module.</li>
              <li>Du willst Akismet als Spam-Filter und hast die Datenschutz-Fragen dafür geklärt.</li>
              <li>Deine Seite läuft auf WordPress.com statt auf eigenem Hosting.</li>
            </ul>
          ),
        },
        {
          heading: "Fazit",
          body: (
            <p>
              Jetpack Forms ist eine bequeme Lösung für Seiten, die ohnehin
              im Automattic-Kosmos laufen. Für Websites, bei denen
              Formulardaten das eigene Hosting nicht verlassen sollen, ist
              Flinkform die direktere Wahl: kostenlos, ohne externes Konto
              und ohne Datenübertragung an Dritte. Für Zahlungen, Uploads und
              Webhooks gibt es <Link href="/pro">Flinkform Pro</Link>.
              Weitere Vergleiche stehen unter{" "}
              <Link href="/vergleich">allen Vergleichen</Link>.
            </p>
          ),
        },
      ]}
      faqs={faqs}
    />
  );
}
