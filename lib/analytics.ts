/**
 * Statistics: self-hosted Umami (cookieless), reached first-party under /stats/
 * on this domain. The browser only ever talks to flinkform.de; the route
 * handlers in app/stats/ forward to the Umami server.
 *
 * Moving Umami to another host only means changing UMAMI_HOST.
 */
export const UMAMI_HOST = "https://stats.e-mail-check.de";
export const UMAMI_WEBSITE_ID = "a387146b-54d6-4ce2-8d30-1f93eedf878c";

/** Only these hosts count, so Vercel previews and localhost stay out of the numbers. */
export const UMAMI_DOMAINS = "flinkform.de,www.flinkform.de";

type EventData = Record<string, string | number | boolean>;
type Umami = { track: (name: string, data?: EventData) => void };

/**
 * Sends a named event. Never pass personal data. Statistics must never break
 * the page. If the tracker is still loading, it retries for a few seconds.
 */
export function track(name: string, data?: EventData, attempt = 0): void {
  try {
    const umami = (window as unknown as { umami?: Umami }).umami;
    if (umami) umami.track(name, data);
    else if (attempt < 20) window.setTimeout(() => track(name, data, attempt + 1), 250);
  } catch {
    // ignore
  }
}
