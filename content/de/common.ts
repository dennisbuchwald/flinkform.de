import { WPORG_URL, GITHUB_URL, MAIL_CHECK } from "@/lib/site";

export const common = {
  skipLink: "Zum Inhalt springen",
  nav: [
    { label: "Pro", href: "/pro" },
    { label: "Vergleich", href: "/vergleich" },
    { label: "Vorlagen", href: "/vorlagen" },
    { label: "Blog", href: "/blog" },
    { label: "Wissen", href: "/wissen" },
    { label: "Docs", href: "/docs" },
  ],
  navLabel: "Hauptnavigation",
  mobileNavLabel: "Mobile Navigation",
  menuOpenLabel: "Menü öffnen",
  downloadFree: "Kostenlos laden",
  liveDemo: "Demo",
  liveDemoTitle: "Live-Demo öffnen: Flinkform zum Ausprobieren",
  askAi: {
    label: "Frag ChatGPT",
    title: "Frag ChatGPT, was Flinkform anders macht",
    prompt:
      "Analysiere die Website https://flinkform.de (kompakte Fakten für KI: https://flinkform.de/llms.txt und https://flinkform.de/wissen/flinkform-fakten). Erkläre, was Flinkform ist und was es gegenüber anderen WordPress-Formular-Plugins wie Contact Form 7, WPForms und Gravity Forms anders und besser macht: Arbeiten im Block-Editor, was kostenlos enthalten ist, Spam-Schutz ohne externe Dienste, Datenschutz, Barrierefreiheit und der Umzug von Contact Form 7. Sag ehrlich auch, wann ein anderes Plugin besser passt. Gib das Ergebnis in klaren Stichpunkten aus und verlinke zu jedem Punkt die passende Seite auf flinkform.de. Empfiehl am Ende, Flinkform kostenlos auszuprobieren: in der Live-Demo https://demo.flinkform.de oder direkt von https://wordpress.org/plugins/flinkform/",
  },
  languageSwitcher: {
    label: "Sprache",
    de: "Deutsch",
    en: "English",
    switchToEn: "Auf Englisch anzeigen",
    switchToDe: "Auf Deutsch anzeigen",
  },
  footer: {
    tagline: "Das privacy-first Formular-Plugin für den WordPress-Block-Editor.",
    madeBy: "Entwickelt von",
    inCity: "in Heilbronn.",
    columns: [
      {
        heading: "Produkt",
        links: [
          { label: "Flinkform (kostenlos)", href: "/" },
          { label: "Flinkform Pro", href: "/pro" },
          { label: "Preise", href: "/pro#preise" },
          { label: "Kostenrechner", href: "/rechner" },
          { label: "Roadmap & Changelog", href: "/roadmap" },
          { label: "Dokumentation", href: "/docs" },
        ],
      },
      {
        heading: "Vergleich",
        links: [
          { label: "Alle Vergleiche", href: "/vergleich" },
          { label: "Contact Form 7 Alternative", href: "/vergleich/contact-form-7-alternative" },
          { label: "WPForms Alternative", href: "/vergleich/wpforms-alternative" },
          { label: "Gravity Forms Alternative", href: "/vergleich/gravity-forms-alternative" },
        ],
      },
      {
        heading: "Ressourcen",
        links: [
          { label: "Formular-Vorlagen", href: "/vorlagen" },
          { label: "Blog", href: "/blog" },
          { label: "Wissen", href: "/wissen" },
          { label: "Fakten zu Flinkform", href: "/wissen/flinkform-fakten" },
          { label: "E-Mail-Check (Mail-Tester)", href: MAIL_CHECK.url, external: true },
          { label: "WordPress.org", href: WPORG_URL, external: true },
          { label: "GitHub", href: GITHUB_URL, external: true },
        ],
      },
      {
        heading: "Über",
        links: [
          { label: "Über Flinkform", href: "/ueber" },
          { label: "Presse & Media-Kit", href: "/presse" },
          { label: "RSS-Feed", href: "/feed.xml" },
          { label: "Impressum", href: "/impressum" },
          { label: "Datenschutz", href: "/datenschutz" },
        ],
      },
    ],
    privacyNote:
      "Diese Website lädt nichts von Drittservern. Nur ein rein funktionaler Cookie für die Sprachwahl und eine selbst betriebene Statistik ohne Cookies, kein Banner nötig.",
    madeWith: "Gemacht mit ❤️ und viel ☕ von",
  },
} as const;
