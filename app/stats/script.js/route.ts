import { UMAMI_HOST } from "@/lib/analytics";

/** The Umami tracker, served from this domain (no third-party request in the browser). */
export async function GET() {
  const upstream = await fetch(`${UMAMI_HOST}/script.js`, { next: { revalidate: 86400 } });
  if (!upstream.ok) {
    return new Response("", { status: 502 });
  }
  return new Response(await upstream.text(), {
    headers: {
      "Content-Type": "application/javascript; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
