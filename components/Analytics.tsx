"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { track, UMAMI_DOMAINS, UMAMI_WEBSITE_ID } from "@/lib/analytics";

/**
 * Cookieless statistics (lib/analytics.ts). Page views come from the Umami
 * tracker itself; events are collected here with one delegated listener, so
 * links keep working without extra code in each component:
 *
 * - Freemius checkout links: "Checkout Black Week" (with coupon) or
 *   "Checkout geöffnet", with Staffel and Abrechnung
 * - wordpress.org and demo links, mailto links
 * - any element with data-track="<event>" (optional data-track-<key> values)
 * - copying the coupon code, reaching the price table (#preise)
 */
export default function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    function onClick(e: MouseEvent) {
      const target = e.target as Element | null;
      if (!target?.closest) return;

      const tagged = target.closest<HTMLElement>("[data-track]");
      if (tagged) {
        const data: Record<string, string> = {};
        for (const [key, value] of Object.entries(tagged.dataset)) {
          if (key.startsWith("track") && key !== "track" && value) {
            data[key.slice(5).toLowerCase()] = value;
          }
        }
        track(tagged.dataset.track!, { ...data, seite: location.pathname });
      }

      const link = target.closest<HTMLAnchorElement>("a[href]");
      if (!link) return;
      let url: URL;
      try {
        url = new URL(link.href, location.href);
      } catch {
        return;
      }
      const seite = location.pathname;

      if (url.hostname === "checkout.freemius.com") {
        const coupon = url.searchParams.get("coupon");
        track(coupon ? "Checkout Black Week" : "Checkout geöffnet", {
          staffel: url.searchParams.get("licenses") ?? "",
          abrechnung: url.searchParams.get("billing_cycle") ?? "",
          gutschein: coupon ?? "ohne",
          seite,
        });
      } else if (url.hostname === "wordpress.org" && url.pathname.startsWith("/plugins/flinkform")) {
        track("WordPress.org geöffnet", { seite });
      } else if (url.hostname === "demo.flinkform.de") {
        track("Demo geöffnet", { seite });
      } else if (url.protocol === "mailto:") {
        track("Mail geöffnet", { seite });
      }
    }

    function onCopy() {
      const node = document.getSelection()?.anchorNode;
      const el = node instanceof Element ? node : node?.parentElement;
      if (el?.closest(".promo-code")) track("Gutschein kopiert", { seite: location.pathname });
    }

    document.addEventListener("click", onClick, { capture: true });
    document.addEventListener("copy", onCopy);
    return () => {
      document.removeEventListener("click", onClick, { capture: true });
      document.removeEventListener("copy", onCopy);
    };
  }, []);

  useEffect(() => {
    // Price table in view: the step between "interested" and "checkout".
    let observer: IntersectionObserver | undefined;
    const prices = document.getElementById("preise");
    if (prices && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (!entries.some((e) => e.isIntersecting)) return;
          track("Preise gesehen", {
            aktion: document.documentElement.dataset.promo === "on" ? "Black Week" : "ohne",
            seite: location.pathname,
          });
          observer?.disconnect();
        },
        { threshold: 0.3 },
      );
      observer.observe(prices);
    }
    return () => observer?.disconnect();
  }, [pathname]);

  return (
    <Script
      src="/stats/script.js"
      strategy="afterInteractive"
      data-website-id={UMAMI_WEBSITE_ID}
      data-host-url="/stats"
      data-domains={UMAMI_DOMAINS}
      data-do-not-track="true"
    />
  );
}
