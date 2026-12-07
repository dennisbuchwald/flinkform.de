import type { Metadata } from "next";
import Link from "next/link";
import VergleichArticle from "@/components/VergleichArticle";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "JetFormBuilder Alternative: Flinkform im ehrlichen Vergleich",
  description:
    "JetFormBuilder und Flinkform bauen Formulare beide im Block-Editor, Multi-Step und bedingte Logik sind bei beiden kostenlos. Wo die Unterschiede liegen: Datenschutz-Standards, Gewicht, Funktionsumfang.",
  alternates: { canonical: `${SITE_URL}/vergleich/jetformbuilder-alternative` },
};

const tldrRows = [
  { feature: "Formular-Aufbau", cells: ["Blöcke im Editor", "Blöcke im Editor"] },
  { feature: "Multi-Step-Formulare", cells: ["kostenlos", "kostenlos"] },
  { feature: "Bedingte Logik", cells: ["kostenlos", "kostenlos"] },
  {
    feature: "Spam-Schutz",
    cells: [
      "Honeypot, Zeit-Check, Proof-of-Work, kein externer Dienst",
      "Honeypot, dazu reCAPTCHA, hCaptcha, Turnstile, Friendly Captcha",
    ],
  },
  { feature: "Keine IP-Speicherung ab Werk", cells: [true, "nicht dokumentiert"] },
  { feature: "Automatische Löschfrist für Einsendungen", cells: [true, "nicht dokumentiert"] },
  { feature: "Datei-Upload kostenlos", cells: [false, true] },
  { feature: "Zahlungen", cells: ["Pro: Stripe inkl. SEPA", "Pro-Add-ons: Stripe, PayPal"] },
  { feature: "Bezahlversion (1 Website/Jahr)", cells: ["59 €", "49 $"] },
] as const;

const faqs = [
  {
    q: "Ist JetFormBuilder kostenlos?",
    a: "Ja, das Grund-Plugin ist kostenlos auf WordPress.org und schon sehr umfangreich: Multi-Step mit Fortschrittsanzeige, bedingte Logik, Datei-Upload und gespeicherte Einsendungen. Kostenpflichtig sind Add-ons wie Stripe, wiederkehrende PayPal-Zahlungen, Newsletter-Anbindungen oder das Speichern des Ausfüll-Fortschritts. Laut jetformbuilder.com kostet Site PRO 49 $ pro Jahr für eine Website und Agency PRO 129 $ pro Jahr für unbegrenzte Websites (Stand Dezember 2026).",
  },
  {
    q: "Was kann JetFormBuilder, das Flinkform nicht kann?",
    a: "Eine Menge: kostenlose Datei-Uploads, Berechnungen, Formulare, die Beiträge oder Benutzer anlegen, und viele Anbindungen an Newsletter- und CRM-Dienste. Mit über 80.000 aktiven Installationen und dem Team von Crocoblock dahinter ist es außerdem deutlich verbreiteter als Flinkform.",
  },
  {
    q: "Warum dann Flinkform statt JetFormBuilder?",
    a: "Wenn dir schlanke Bedienung und Datenschutz-Standards wichtiger sind als der Funktionsumfang: Flinkform speichert keine IP-Adressen, löscht Einsendungen nach einer einstellbaren Frist automatisch und braucht für den Spam-Schutz keinen externen Dienst. Das Frontend bleibt unter 15 KB JavaScript.",
  },
  {
    q: "Brauchen beide Plugins ein CAPTCHA?",
    a: "Nein. JetFormBuilder bietet einen Honeypot und optional externe Dienste wie reCAPTCHA, hCaptcha oder Turnstile. Flinkform kombiniert Honeypot, signierten Zeit-Check und Proof-of-Work im Browser, alles auf deinem Server, und bietet bewusst keine Anbindung an externe CAPTCHA-Dienste.",
  },
];

export default function Page() {
  return (
    <VergleichArticle
      slug="jetformbuilder-alternative"
      competitor="JetFormBuilder"
      h1="JetFormBuilder Alternative: Viel Funktion gegen wenig Ballast"
      answerFirst="Flinkform ist eine JetFormBuilder-Alternative aus Deutschland. Beide Plugins bauen Formulare direkt im WordPress-Block-Editor, und bei beiden sind Multi-Step-Formulare und bedingte Logik kostenlos. JetFormBuilder bietet deutlich mehr Funktionen, etwa kostenlose Datei-Uploads und Formulare, die Beiträge oder Benutzer anlegen. Flinkform ist schlanker, speichert keine IP-Adressen, löscht Einsendungen nach einer Frist automatisch und schützt ohne externen Dienst vor Spam."
      tldrColumns={["Flinkform", "JetFormBuilder"]}
      tldrRows={tldrRows}
      tldrNote="Stand 7. Dezember 2026. JetFormBuilder-Angaben laut wordpress.org/plugins/jetformbuilder und jetformbuilder.com/pricing. „Nicht dokumentiert“ heißt: Wir haben dazu keine Angabe des Herstellers gefunden."
      sections={[
        {
          heading: "Was JetFormBuilder gut macht",
          body: (
            <>
              <p>
                JetFormBuilder kommt von Crocoblock, bekannt durch die
                JetPlugins für Elementor, und hat über 80.000 aktive
                Installationen. Es ist wie Flinkform block-nativ: Jedes Feld
                ist ein Block, Multi-Step läuft über Seitenumbruch-Blöcke mit
                Fortschrittsanzeige, bedingte Logik über einen eigenen
                Bedingungs-Block. Das alles ist kostenlos.
              </p>
              <p>
                Darüber hinaus kann JetFormBuilder Dinge, die weit über ein
                Kontaktformular hinausgehen: Beiträge und Benutzer anlegen,
                Berechnungen, viele Aktionen nach dem Absenden. Wer
                WordPress als kleine Anwendung nutzt, findet hier ein
                mächtiges Werkzeug.
              </p>
            </>
          ),
        },
        {
          heading: "Der Unterschied: Datenschutz-Standards und Gewicht",
          body: (
            <>
              <p>
                Flinkform ist bewusst kleiner. Es ist für Kontakt-, Anfrage-
                und Bewerbungsformulare gebaut und setzt die
                Datenschutz-Einstellungen so, dass du nichts nachstellen
                musst: keine IP-Speicherung, kein User-Agent-Logging,
                Aufbewahrungsfrist pro Formular mit automatischer Löschung,
                Anbindung an die Auskunfts- und Löschwerkzeuge von
                WordPress. Für JetFormBuilder haben wir zu IP-Speicherung
                und automatischer Löschung keine Angaben des Herstellers
                gefunden. Was ein Formular dafür können muss, steht unter{" "}
                <Link href="/wissen/dsgvo-konformes-formular-plugin">
                  DSGVO-konformes Formular-Plugin
                </Link>
                .
              </p>
              <p>
                Beim Spam-Schutz haben beide einen Honeypot. JetFormBuilder
                ergänzt ihn um externe Dienste wie reCAPTCHA oder Turnstile,
                Flinkform um einen signierten Zeit-Check und Proof-of-Work im
                Browser, ohne Drittanbieter. Wie das funktioniert:{" "}
                <Link href="/wissen/wordpress-formular-ohne-recaptcha">
                  WordPress-Formular ohne reCAPTCHA
                </Link>
                .
              </p>
            </>
          ),
        },
        {
          heading: "Wann du NICHT wechseln solltest",
          body: (
            <ul>
              <li>Du brauchst kostenlose Datei-Uploads. Bei Flinkform gehören sie zu Pro.</li>
              <li>
                Deine Formulare legen Beiträge oder Benutzer an oder
                steuern andere WordPress-Abläufe.
              </li>
              <li>Du nutzt ohnehin Crocoblock-Plugins und willst alles aus einer Hand.</li>
            </ul>
          ),
        },
        {
          heading: "Fazit",
          body: (
            <p>
              JetFormBuilder ist das funktionsreichere Plugin, Flinkform das
              schlankere mit strengeren Datenschutz-Standards ab Werk. Für
              ein Kontakt- oder Anfrageformular auf einer deutschen Website
              ist Flinkform die einfachere Wahl. Wer mehr braucht, ergänzt
              mit <Link href="/pro">Flinkform Pro</Link> Zahlungen inklusive
              SEPA, Datei-Uploads und Webhooks. Weitere Vergleiche stehen
              unter <Link href="/vergleich">allen Vergleichen</Link>.
            </p>
          ),
        },
      ]}
      faqs={faqs}
    />
  );
}
