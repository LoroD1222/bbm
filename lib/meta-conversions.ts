import { randomUUID } from "node:crypto";
import { isIP } from "node:net";
import { after, type NextRequest } from "next/server";
import { requestAddress } from "@/lib/request-security";
import { SITE_URL } from "@/lib/site";

export function recordMetaLead(request: NextRequest, analyticsConsent: unknown) {
  if (analyticsConsent !== true) return undefined;

  const eventId = randomUUID();
  const accessToken = process.env.META_CONVERSIONS_ACCESS_TOKEN;
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  if (!accessToken || !pixelId || !/^\d+$/.test(pixelId)) return eventId;

  const referer = request.headers.get("referer") ?? "";
  const referrer = URL.canParse(referer) ? new URL(referer) : null;
  const requestUrl = new URL(request.url);
  const sourceUrl = new URL(SITE_URL);
  if (referrer && (referrer.origin === requestUrl.origin || referrer.origin === sourceUrl.origin)) {
    sourceUrl.pathname = referrer.pathname;
  }

  const address = requestAddress(request);
  const event = {
    event_name: "Lead",
    event_id: eventId,
    event_time: Math.floor(Date.now() / 1000),
    action_source: "website",
    event_source_url: sourceUrl.href,
    user_data: {
      client_ip_address: isIP(address) ? address : undefined,
      client_user_agent: request.headers.get("user-agent") ?? undefined,
      fbp: request.cookies.get("_fbp")?.value.slice(0, 512),
      fbc: request.cookies.get("_fbc")?.value.slice(0, 512),
    },
  };

  after(async () => {
    try {
      const response = await fetch(`https://graph.facebook.com/v25.0/${pixelId}/events`, {
        method: "POST",
        headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
        body: JSON.stringify({ data: [event], test_event_code: process.env.META_CONVERSIONS_TEST_EVENT_CODE || undefined }),
        signal: AbortSignal.timeout(5000),
      });
      if (!response.ok) console.error("Meta Conversions API rejected Lead", response.status);
    } catch {
      console.error("Meta Conversions API Lead request failed");
    }
  });

  return eventId;
}
