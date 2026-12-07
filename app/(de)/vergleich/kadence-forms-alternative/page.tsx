import type { Metadata } from "next";
import Link from "next/link";
import VergleichArticle from "@/components/VergleichArticle";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kadence Forms Alternative: Flinkform im ehrlichen Vergleich",
  description:
    "Der Formular-Block von Kadence Blocks speichert Einsendungen und bedingte Logik nur in Pro, Multi-Step gibt es nicht. Flinkform hat beides kostenlos. Der Vergleich.",
  alternates: { canonical: `${SITE_URL}/vergleich/kadence-forms-alternative` },
};

const tldrRows = [
  { feature: "Formular-Aufbau", cells: ["Blöcke im Editor", "Blöcke im Editor"] },
  { feature: "Einsendungen in WordPress speichern", cells: ["kostenlos", "nur Kadence Blocks Pro"] },
  { feature: "Bedingte Logik", cells: ["kostenlos", "nur Kadence Blocks Pro"] },
  { feature: "Multi-Step-Formulare", cells: ["kostenlos", "nicht enthalten"] },
  {
    feature: "Spam-Schutz",
    cells: [
      "Honeypot, Zeit-Check, Proof-of-Work, kein externer Dienst",
      "reCAPTCHA, hCaptcha oder Turnstile (extern)",
    ],
  },
  { feature: "Webhooks", cells: ["Pro", "Pro"] },
  { feature: "Abhängigkeit", cells: ["eigenständiges Plugin", "Teil von Kadence Blocks"] },
] as const;

const faqs = [
  {
    q: "Kann Kadence Blocks Formulare speichern?",
    a: "Nur mit Kadence Blocks Pro. In der kostenlosen Version schickt der Formular-Block Einsendungen per Mail, leitet weiter oder übergibt an MailerLite oder FluentCRM. Das Speichern in der Datenbank ist eine Pro-Aktion. Geht eine Mail verloren, ist die Anfrage in der Gratis-Version also weg.",
  },
  {
    q: "Hat Kadence Forms mehrstufige Formulare?",
    a: "In der Dokumentation des Formular-Blocks taucht Multi-Step nicht auf (Stand Dezember 2026). Flinkform hat Multi-Step mit Fortschrittsanzeige, Schritt-Validierung und Überspringen von Schritten kostenlos.",
  },
  {
    q: "Funktioniert Flinkform mit dem Kadence-Theme?",
    a: "Ja. Flinkform läuft in jedem Theme, das den Block-Editor unterstützt, auch in Kadence. Der Senden-Button übernimmt die Akzentfarbe deines Kadence-Themes, Schrift und Textfarbe kommen ebenfalls aus dem Theme, Feinheiten stellst du im Style-Panel ein. Du kannst Kadence Blocks für Layouts behalten und nur die Formulare mit Flinkform bauen.",
  },
  {
    q: "Wann ist der Kadence-Formular-Block die bessere Wahl?",
    a: "Wenn du Kadence Blocks Pro ohnehin bezahlst, nur ein einfaches Kontaktformular brauchst und kein weiteres Plugin installieren willst. Die Gestaltungsmöglichkeiten von Kadence sind ausgezeichnet.",
  },
];

export default function Page() {
  return (
    <VergleichArticle
      slug="kadence-forms-alternative"
      competitor="Kadence Forms"
      h1="Kadence Forms Alternative: Wenn der Formular-Block nicht mehr reicht"
      answerFirst="Flinkform ist eine Alternative zum Formular-Block von Kadence Blocks. Beide bauen Formulare im WordPress-Block-Editor. Bei Kadence speichert der Block Einsendungen nur mit Kadence Blocks Pro, bedingte Logik ist ebenfalls Pro, mehrstufige Formulare gibt es nicht, und der Spam-Schutz läuft über externe Dienste wie reCAPTCHA. Flinkform hat gespeicherte Einsendungen, bedingte Logik und Multi-Step kostenlos und schützt ohne externen Dienst vor Spam."
      tldrColumns={["Flinkform", "Kadence Forms"]}
      tldrRows={tldrRows}
      tldrNote="Stand 7. Dezember 2026. Kadence-Angaben laut wordpress.org/plugins/kadence-blocks und der Dokumentation des Advanced Form Blocks (docs.nexcess.com)."
      sections={[
        {
          heading: "Was Kadence gut macht",
          body: (
            <p>
              Kadence Blocks ist mit über 600.000 aktiven Installationen und
              einer Bewertung von 4,8 von 5 eine der beliebtesten
              Block-Sammlungen für WordPress. Der Formular-Block fügt sich
              nahtlos in die übrigen Kadence-Blöcke ein, und die
              Gestaltungsoptionen sind ausgezeichnet. Für ein schlichtes
              Kontaktformular, das nur eine Mail verschickt, reicht er in
              vielen Fällen aus.
            </p>
          ),
        },
        {
          heading: "Wo der Formular-Block an Grenzen kommt",
          body: (
            <>
              <p>
                Kadence ist eine Block-Bibliothek mit einem Formular-Block,
                kein Formular-Plugin. Das merkst du, sobald es mehr als ein
                Kontaktformular sein soll: Einsendungen in WordPress
                speichern, bedingte Felder und Webhooks gehören zu Kadence
                Blocks Pro. Mehrstufige Formulare stehen nicht in der
                Dokumentation.
              </p>
              <p>
                Flinkform ist nur für Formulare gebaut. Kostenlos sind{" "}
                <Link href="/wissen/multi-step-formular-wordpress">
                  Multi-Step-Formulare
                </Link>
                ,{" "}
                <Link href="/wissen/bedingte-logik-wordpress-formular">
                  bedingte Logik
                </Link>
                , ein Dashboard für alle Einsendungen und eine
                Aufbewahrungsfrist mit automatischer Löschung.
              </p>
            </>
          ),
        },
        {
          heading: "Spam-Schutz ohne externen Dienst",
          body: (
            <p>
              Kadence bietet reCAPTCHA v2 und v3, hCaptcha oder Cloudflare
              Turnstile. Das sind externe Dienste, die in die
              Datenschutzerklärung gehören und oft eine Einwilligung
              brauchen. Flinkform kombiniert Honeypot, signierten
              Zeit-Check und Proof-of-Work im Browser, alles auf deinem
              Server. Details:{" "}
              <Link href="/wissen/wordpress-formular-ohne-recaptcha">
                WordPress-Formular ohne reCAPTCHA
              </Link>
              .
            </p>
          ),
        },
        {
          heading: "Wann du NICHT wechseln solltest",
          body: (
            <ul>
              <li>Du hast Kadence Blocks Pro und brauchst nur ein einfaches Kontaktformular.</li>
              <li>Du willst die Zahl der Plugins so klein wie möglich halten.</li>
              <li>
                Du nutzt die Gestaltungsoptionen des Kadence-Blocks intensiv
                und brauchst keine gespeicherten Einsendungen.
              </li>
            </ul>
          ),
        },
        {
          heading: "Fazit",
          body: (
            <p>
              Kadence Blocks und Flinkform schließen sich nicht aus: Kadence
              für Layouts, Flinkform für Formulare. Sobald ein Formular
              Einsendungen speichern, Felder bedingt zeigen oder über mehrere
              Schritte laufen soll, bekommst du das bei Flinkform kostenlos.
              Für Zahlungen, Uploads und Webhooks gibt es{" "}
              <Link href="/pro">Flinkform Pro</Link>. Weitere Vergleiche
              stehen unter <Link href="/vergleich">allen Vergleichen</Link>.
            </p>
          ),
        },
      ]}
      faqs={faqs}
    />
  );
}
