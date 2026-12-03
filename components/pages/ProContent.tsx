import Link from "next/link";
import Image from "next/image";
import CompareTable from "@/components/CompareTable";
import PluginStrike from "@/components/PluginStrike";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import ProInquiryForm from "@/components/ProInquiryForm";
import PromoTicket from "@/components/PromoTicket";
import PromoScroll from "@/components/PromoScroll";
import { PROMO, fillPromoPrice, formatPrice, promoPrice } from "@/lib/promo";
import { Section, SectionHeading, Eyebrow } from "@/components/Section";
import { LIFETIME, PRICING } from "@/lib/site";
import { PRESS_TEST } from "@/lib/reviews";
import {
  LIFETIME_CHECKOUT_URL,
  PRO_SALES_ENABLED,
  isLifetimeOffered,
  planCheckoutUrl,
  planPromoCheckoutUrl,
} from "@/lib/pro-checkout";
import { breadcrumbNode, flinkformProNode, graph } from "@/lib/schema";
import { localizedHref, type Locale } from "@/lib/i18n/routes";
import type { ProDict } from "@/content/de/pro";

const i18n = {
  de: { faqHeading: "Häufige Fragen", yes: "Ja", no: "Nein" },
  en: { faqHeading: "Frequently Asked Questions", yes: "Yes", no: "No" },
} as const;

export default function ProContent({ locale, t }: { locale: Locale; t: ProDict }) {
  const ui = i18n[locale];
  const proHref = localizedHref(locale, "/pro");
  const homeHref = localizedHref(locale, "/");
  // Solange nicht verkauft wird, führt jeder Kauf-Weg ins Vormerk-Formular.
  const showLifetime = isLifetimeOffered();
  const faqItems = [
    ...t.faq.items,
    PRO_SALES_ENABLED ? t.faq.expiry : t.faq.soon,
  ];

  return (
    <>
      <JsonLd
        data={graph([
          flinkformProNode(locale),
          breadcrumbNode([
            { name: t.breadcrumb.home, path: homeHref },
            { name: t.breadcrumb.pro, path: proHref },
          ]),
        ])}
      />

      {/* ── HERO ── */}
      <div className="border-b border-line bg-white">
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-14 sm:px-8 lg:pb-20 lg:pt-20">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <Image src="/icons/flinkform-app.svg" alt="" width={44} height={44} priority />
              <Eyebrow variant="pro">
                <span className="hidden sm:inline">{t.hero.eyebrowPrefix}</span>
                {t.hero.eyebrow}
              </Eyebrow>
            </div>
            <PluginStrike words={t.hero.replaces} variant="pro" className="mt-6" />
            <h1 className="mt-3 font-(family-name:--font-display) text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
              {t.hero.titlePre}
              <span className="text-gradient-pro">{t.hero.titleHighlight}</span>
              {t.hero.titlePost}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">{t.hero.entity}</p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted">{t.hero.sub}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={PRO_SALES_ENABLED ? "#preise" : "#anfrage"}
                className="rounded-full bg-gradient-pro px-7 py-3.5 text-[0.95rem] font-semibold text-white transition-[color,background-color,border-color,opacity] hover:opacity-90"
              >
                {PRO_SALES_ENABLED ? t.hero.ctaBuy : t.hero.ctaPrimary}
              </a>
              <a
                href={PRO_SALES_ENABLED ? t.hero.demoUrl : "#preise"}
                {...(PRO_SALES_ENABLED ? { target: "_blank", rel: "noopener" } : {})}
                className="rounded-full border border-line bg-white px-7 py-3.5 text-[0.95rem] font-semibold text-ink transition-[color,background-color,border-color,opacity] hover:border-ink-muted/40"
              >
                {PRO_SALES_ENABLED ? t.hero.ctaDemo : t.hero.ctaSecondary}
              </a>
            </div>
            <p className="mt-4 text-sm text-ink-muted">{t.hero.versionLine}</p>
          </div>
        </div>
        <div aria-hidden="true" className="h-2 bg-gradient-pro" />
      </div>

      {/* ── NEEDS ── */}
      <Section>
        <SectionHeading sub={t.needs.sub}>{t.needs.heading}</SectionHeading>
        <ul className="grid gap-4 sm:grid-cols-2">
          {t.needs.items.map((need) => (
            <li key={need} className="card flex items-start gap-3 p-5 text-[0.95rem] leading-relaxed text-ink-soft">
              <span
                aria-hidden="true"
                className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-gradient-pro text-xs font-semibold text-white"
              >
                !
              </span>
              {need}
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-2xl text-[1.02rem] leading-relaxed text-ink-soft">
          {t.needs.outroPre}
          <strong className="text-ink">{t.needs.outroStrong}</strong>
          {t.needs.outroPost}
        </p>
      </Section>

      {/* ── 8 MODULE ── */}
      <Section>
        <SectionHeading>{t.modules.heading}</SectionHeading>
        <div className="grid gap-5 sm:grid-cols-2">
          {t.modules.items.map((m) => (
            <div key={m.title} className="card card-hover p-7">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-gradient-pro" />
                <h3 className="text-[1.05rem] font-semibold">{m.title}</h3>
              </div>
              <p className="mt-3 text-[0.9rem] leading-relaxed text-ink-soft">{m.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── HIGHLIGHTS ── */}
      <Section>
        <SectionHeading sub={t.highlights.sub}>{t.highlights.heading}</SectionHeading>
        <ul className="grid gap-x-10 gap-y-4 sm:grid-cols-2">
          {t.highlights.items.map((item) => (
            <li key={item} className="flex items-start gap-3 text-[0.95rem] leading-relaxed text-ink-soft">
              <span
                aria-hidden="true"
                className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-pro text-white"
              >
                <svg width="9" height="9" viewBox="0 0 12 12" fill="none">
                  <path
                    d="M2 6.5 4.8 9 10 3.5"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              {item}
            </li>
          ))}
        </ul>
      </Section>

      {/* ── VERGLEICH ── */}
      <Section>
        <SectionHeading>{t.compare.heading}</SectionHeading>
        <CompareTable
          accent="pro"
          caption={t.compare.caption}
          columns={t.compare.columns}
          rows={t.compare.rows}
          note={t.compare.note}
          yesLabel={ui.yes}
          noLabel={ui.no}
        />
      </Section>

      {/* ── SO FUNKTIONIERT ES ── */}
      <Section>
        <SectionHeading>{t.steps.heading}</SectionHeading>
        <div className="grid gap-5 sm:grid-cols-3">
          {t.steps.items.map((step, i) => (
            <div key={step.title} className="card p-7">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-pro font-(family-name:--font-display) text-lg font-semibold text-white"
              >
                {i + 1}
              </span>
              <h3 className="mt-4 text-[1.05rem] font-semibold">{step.title}</h3>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-soft">{step.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── PREISE ── */}
      <Section id="preise" className="scroll-mt-16">
        <PromoScroll campaign="blackweek" target="preise" />
        <SectionHeading sub={t.pricing.sub}>{t.pricing.heading}</SectionHeading>
        {/* ── AKTION (lib/promo.ts) ── */}
        <PromoTicket
          locale={locale}
          className="mb-10"
          t={{
            ...t.pricing.promo,
            price: fillPromoPrice(t.pricing.promo.price, PRICING[0].price, locale),
            note: t.pricing.promo.lifetimeNote,
          }}
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {PRICING.map((plan, i) => (
            <div
              key={plan.name}
              // Anker für Links wie /pro#agency (z. B. aus der Agentur-Sektion der Startseite)
              id={plan.name.toLowerCase()}
              className={`card relative flex scroll-mt-24 flex-col p-7 ${
                plan.featured
                  ? "border-transparent shadow-[0_0_0_2px_#7e56ff,0_24px_48px_-24px_rgba(17,17,20,0.18)]"
                  : ""
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-pro px-4 py-1 text-xs font-semibold text-white">
                  {t.pricing.bestseller}
                </span>
              )}
              <h3 className="text-sm font-semibold text-ink-muted">{plan.name}</h3>
              <p className="promo-off mt-3 font-(family-name:--font-display) text-4xl font-semibold">
                {plan.price} €<span className="text-base font-medium text-ink-muted"> {t.pricing.perYear}</span>
              </p>
              <div className="promo-on mt-3">
                <p className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-sm font-semibold text-ink-muted">
                  <s className="decoration-ink-muted/70 decoration-[1.5px]">
                    <span className="sr-only">{t.pricing.promo.regular} </span>
                    {plan.price} € {t.pricing.perYear}
                  </s>
                  <span className="rounded-full bg-gradient-pro px-2 py-0.5 text-xs font-semibold text-white">
                    {t.pricing.promo.badge.replace("{code}", PROMO.coupon)}
                  </span>
                </p>
                <p className="whitespace-nowrap font-(family-name:--font-display) text-4xl font-semibold">
                  {formatPrice(promoPrice(plan.price), locale)} €
                </p>
                <p className="mt-1 text-xs font-semibold text-brand-violet">
                  {t.pricing.promo.firstYear.replace("{price}", String(plan.price))}
                </p>
              </div>
              <p className="mt-2 text-[0.95rem] font-semibold text-ink">{t.pricing.plans[i].sites}</p>
              <p
                className={`mt-1 inline-block self-start rounded-full px-2.5 py-1 text-xs font-semibold ${
                  plan.featured ? "bg-gradient-pro text-white" : "bg-line/60 text-ink-soft"
                }`}
              >
                {t.pricing.plans[i].perSite}
              </p>
              <p className="mt-3 grow text-[0.85rem] leading-relaxed text-ink-soft">{t.pricing.plans[i].desc}</p>
              <ul className="mt-5 space-y-2 border-t border-line pt-5 text-[0.85rem] text-ink-soft">
                <li>{t.pricing.includedModules}</li>
                <li>{t.pricing.includedSupport}</li>
              </ul>
              {[
                { cls: "promo-off", href: planCheckoutUrl(plan) },
                { cls: "promo-on", href: planPromoCheckoutUrl(plan) },
              ].map((cta) => (
                <a
                  key={cta.cls}
                  href={PRO_SALES_ENABLED ? cta.href : "#anfrage"}
                  {...(PRO_SALES_ENABLED ? { rel: "noopener nofollow" } : {})}
                  className={`${cta.cls} mt-6 rounded-full py-3 text-center text-[0.9rem] font-semibold transition-[color,background-color,border-color,opacity] ${
                    plan.featured
                      ? "bg-gradient-pro text-white hover:opacity-90"
                      : "border border-line bg-white text-ink hover:border-ink-muted/40"
                  }`}
                >
                  {PRO_SALES_ENABLED ? t.pricing.ctaBuy : t.pricing.ctaSoon}
                </a>
              ))}
            </div>
          ))}
        </div>
        {/* ── GARANTIE ── */}
        <div className="card mx-auto mt-8 flex max-w-3xl flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:gap-6 sm:p-7">
          <span
            aria-hidden="true"
            className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-brand text-white"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-6">
              <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3Z" />
              <path d="m8.75 12 2.25 2.25 4.25-4.5" />
            </svg>
          </span>
          <div>
            <h3 className="font-(family-name:--font-display) text-lg font-semibold tracking-tight">
              {t.pricing.guarantee.title}
            </h3>
            <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink-soft">{t.pricing.guarantee.desc}</p>
            <p className="mt-2 text-xs text-ink-muted">{t.pricing.guarantee.note}</p>
          </div>
        </div>
        <figure className="mx-auto mt-6 max-w-3xl text-center">
          <blockquote lang="de" cite={PRESS_TEST.href} className="text-[1.05rem] leading-relaxed text-ink">
            <p>„{PRESS_TEST.quotePricing}“</p>
          </blockquote>
          <figcaption className="mt-2 text-sm text-ink-muted">
            {t.pricing.press.source}{" "}
            <a
              href={PRESS_TEST.href}
              className="font-semibold text-brand-violet underline decoration-brand-violet/30 underline-offset-4 hover:decoration-brand-violet"
            >
              {t.pricing.press.link}
            </a>
          </figcaption>
        </figure>
        <ul className="mt-6 flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm font-medium text-ink-soft">
          {t.pricing.footNotes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
        <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-relaxed text-ink-muted">
          {t.pricing.vatNote} {t.pricing.termsPre}
          <a href={t.pricing.termsUrl} rel="noopener" className="underline underline-offset-2 hover:text-ink">
            {t.pricing.termsLink}
          </a>
          {t.pricing.termsPost}
        </p>

        {/* ── LIFETIME (dunkel, Scarcity) ── */}
        {showLifetime && (
        <div className="mt-12 overflow-hidden rounded-3xl border border-ink bg-ink text-white">
          <div aria-hidden="true" className="h-1.5 bg-gradient-scarcity" />
          <div className="grid gap-8 p-8 sm:p-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <span className="inline-block rounded-full bg-gradient-scarcity px-3.5 py-1.5 text-xs font-semibold text-white">
                {t.pricing.lifetime.badge}
              </span>
              <h3 className="mt-5 font-(family-name:--font-display) text-3xl font-semibold tracking-tight">
                {t.pricing.lifetime.title}
              </h3>
              <p className="mt-4 max-w-xl leading-relaxed text-white/70">{t.pricing.lifetime.desc}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-7 text-center">
              <p className="font-(family-name:--font-display) text-5xl font-semibold">
                {LIFETIME.price} €
                <span className="block text-sm font-medium text-white/50">{t.pricing.lifetime.once}</span>
              </p>
              <p className="mt-3 text-sm font-semibold">{t.pricing.lifetime.sites}</p>
              <a
                href={PRO_SALES_ENABLED ? LIFETIME_CHECKOUT_URL : "#anfrage"}
                {...(PRO_SALES_ENABLED ? { rel: "noopener nofollow" } : {})}
                className="mt-5 block rounded-full bg-white py-3 text-[0.9rem] font-semibold text-ink transition-[color,background-color,border-color,opacity]"
              >
                {PRO_SALES_ENABLED
                  ? t.pricing.lifetime.ctaBuy
                  : t.pricing.lifetime.ctaSoon}
              </a>
              <p className="mt-3 text-xs text-white/50">
                {PRO_SALES_ENABLED
                  ? t.pricing.lifetime.noteBuy
                  : t.pricing.lifetime.noteSoon}
              </p>
            </div>
          </div>
        </div>
        )}
      </Section>

      {/* ── ANFRAGE ── */}
      <Section id="anfrage" className="scroll-mt-16">
        {PRO_SALES_ENABLED ? (
          <div className="card mx-auto flex max-w-3xl flex-col items-start gap-6 !rounded-3xl p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div>
              <h2 className="font-(family-name:--font-display) text-2xl font-semibold tracking-tight sm:text-3xl">
                {t.inquiry.salesTitle}
              </h2>
              <p className="mt-3 max-w-xl text-[1.02rem] leading-relaxed text-ink-soft">{t.inquiry.salesDesc}</p>
            </div>
            <a
              href={`mailto:${t.inquiry.salesMail}?subject=${encodeURIComponent(t.inquiry.salesSubject)}`}
              className="shrink-0 rounded-full border border-line bg-white px-7 py-3.5 text-[0.95rem] font-semibold text-ink transition-[color,background-color,border-color,opacity] hover:border-ink-muted/40"
            >
              {t.inquiry.salesCta}
            </a>
          </div>
        ) : (
          <div className="card mx-auto max-w-3xl !rounded-3xl p-8 sm:p-10">
            <h2 className="font-(family-name:--font-display) text-3xl font-semibold tracking-tight">
              {t.inquiry.title}
            </h2>
            <p className="mt-3 text-[1.02rem] leading-relaxed text-ink-soft">{t.inquiry.desc}</p>
            <div className="mt-8">
              <ProInquiryForm locale={locale} />
            </div>
          </div>
        )}
      </Section>

      {/* ── FAQ ── */}
      <Section>
        <Faq items={faqItems} heading={ui.faqHeading} />
      </Section>

      {/* ── VORAUSSETZUNGEN ── */}
      <Section className="pb-8">
        <SectionHeading>{t.requirements.heading}</SectionHeading>
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {t.requirements.items.map((req) => (
            <div key={req.label} className="card p-6 text-center">
              <p className="text-xs font-semibold text-ink-muted">{req.label}</p>
              <p className="mt-1.5 font-(family-name:--font-display) text-2xl font-semibold">{req.value}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm text-ink-muted">
          {t.requirements.noFlinkformPre}
          <Link
            href={homeHref}
            className="font-semibold text-brand-violet underline decoration-brand-violet/30 underline-offset-4 hover:decoration-brand-violet"
          >
            {t.requirements.noFlinkformLink}
          </Link>
        </p>
      </Section>
    </>
  );
}
