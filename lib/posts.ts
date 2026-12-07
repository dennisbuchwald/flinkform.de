export type Post = {
  slug: string;
  title: string;
  description: string;
  /** Erstveröffentlichung, wird zu datePublished. */
  date: string;
  /** Letzte inhaltliche Änderung. Fehlt sie, gilt das Veröffentlichungsdatum. */
  updated?: string;
  tag: string;
  readingMinutes: number;
};

export const posts: Post[] = [
  {
    slug: "formular-plugin-mit-ki-selbst-bauen",
    title: "Formular-Plugin mit KI selbst bauen? Was beim Vibe Coding schiefgeht",
    description:
      "ChatGPT oder Claude schreiben dir in zehn Minuten ein WordPress-Kontaktformular. Warum das Formular danach trotzdem kaputtgehen kann, welche Fehler wir selbst gemacht haben und wann der Eigenbau mit KI wirklich passt.",
    date: "2026-12-07",
    tag: "WordPress",
    readingMinutes: 7,
  },
  {
    slug: "wordpress-formular-daten-usa",
    title:
      "Dein Kontaktformular funkt in die USA: Der komplette DSGVO-Guide für WordPress-Formulare",
    description:
      "Welche Daten WordPress-Formulare an US-Dienste senden, wie du es in 3 Minuten selbst prüfst, was die Rechtslage 2026 wirklich sagt (TDDDG, DSGVO, Data Privacy Framework) und die drei sauberen Auswege.",
    date: "2026-07-03",
    updated: "2026-09-28",
    tag: "DSGVO",
    readingMinutes: 12,
  },
  {
    slug: "beste-wordpress-formular-plugins-2026",
    title:
      "Die besten WordPress-Formular-Plugins 2026: der ehrliche Vergleich",
    description:
      "Neun Formular-Plugins im ehrlichen Vergleich: Flinkform, Contact Form 7, WPForms, Gravity Forms, Fluent Forms, SureForms, Ninja Forms, Forminator und Formidable. Mit klarer Empfehlung pro Anwendungsfall.",
    date: "2026-07-03",
    updated: "2026-10-05",
    tag: "WordPress",
    readingMinutes: 10,
  },
  {
    slug: "bfsg-wordpress-formulare",
    title: "BFSG und WordPress: Sind deine Formulare schon barrierefrei?",
    description:
      "Das Barrierefreiheitsstärkungsgesetz gilt seit dem 28.06.2025. Wer betroffen ist, was WCAG 2.1 AA für Kontakt- und Bestellformulare konkret verlangt, Praxis-Checkliste, mit Quellen.",
    date: "2026-07-03",
    updated: "2026-09-30",
    tag: "Barrierefreiheit",
    readingMinutes: 8,
  },
  {
    slug: "wordpress-mail-zustellbarkeit",
    title: "Warum WordPress-Mails im Spam landen und wie du es behebst",
    description:
      "wp_mail() versendet ohne Authentifizierung, seit Februar 2024 verlangen Gmail und Yahoo SPF, DKIM und DMARC. Schritt-für-Schritt: DNS-Einträge setzen und auf SMTP-Versand umstellen.",
    date: "2026-07-03",
    updated: "2026-10-22",
    tag: "E-Mail",
    readingMinutes: 7,
  },
  {
    slug: "recaptcha-dsgvo-rechtsrisiko",
    title: "reCAPTCHA und die DSGVO: Was seit April 2026 gilt",
    description:
      "Seit dem 02.04.2026 ist Google bei reCAPTCHA Auftragsverarbeiter. Was sich geändert hat, was vom BVwG-Urteil 2024 und den CNIL-Bußgeldern bleibt und welcher Aufwand übrig ist, mit Quellen.",
    date: "2026-07-03",
    updated: "2026-09-28",
    tag: "DSGVO",
    readingMinutes: 8,
  },
  {
    slug: "contact-form-7-feature-freeze",
    title:
      "Contact Form 7 im Feature Freeze: Was WordPress-Nutzer jetzt wissen müssen",
    description:
      "Version 6.2 ist die letzte mit neuen Funktionen. Was der Wartungsmodus für über 10 Millionen Websites bedeutet, welche Optionen es gibt und wann ein Wechsel sinnvoll ist.",
    date: "2026-07-03",
    updated: "2026-10-05",
    tag: "WordPress",
    readingMinutes: 6,
  },
  {
    slug: "stripe-zahlungen-wordpress-formular",
    title:
      "Stripe-Zahlungen im WordPress-Formular: Kreditkarte, SEPA und Apple Pay ohne Shop-System",
    description:
      "Anzahlungen, Buchungen und Verkäufe direkt im Formular abwickeln, ohne WooCommerce. Wie das Stripe Payment Element funktioniert, was bei SEPA zu beachten ist und wie du es in WordPress einbaust.",
    date: "2026-07-03",
    tag: "Payments",
    readingMinutes: 7,
  },
];

export function getPost(slug: string): Post {
  const post = posts.find((p) => p.slug === slug);
  if (!post) throw new Error(`Unbekannter Blog-Post: ${slug}`);
  return post;
}
