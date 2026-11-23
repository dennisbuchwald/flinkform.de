import type { NextRequest } from "next/server";
import { UMAMI_HOST } from "@/lib/analytics";

/**
 * Forwards tracker hits to Umami. A plain rewrite would make every visitor look
 * like a Vercel server, so the visitor's IP goes along in True-Client-IP (the
 * first header Umami reads). Umami only derives the coarse location and a
 * rotating visit hash from it and does not store the IP.
 */
export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "";
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "User-Agent": request.headers.get("user-agent") ?? "",
  };
  if (ip) headers["True-Client-IP"] = ip;
  const cache = request.headers.get("x-umami-cache");
  if (cache) headers["x-umami-cache"] = cache;
  const lang = request.headers.get("accept-language");
  if (lang) headers["Accept-Language"] = lang;

  try {
    const upstream = await fetch(`${UMAMI_HOST}/api/send`, {
      method: "POST",
      headers,
      body: await request.text(),
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    return new Response(await upstream.text(), {
      status: upstream.status,
      headers: {
        "Content-Type": upstream.headers.get("content-type") ?? "application/json",
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return new Response("", { status: 502 });
  }
}
