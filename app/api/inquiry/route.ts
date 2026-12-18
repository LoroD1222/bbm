import { NextResponse, type NextRequest } from "next/server";
import { isRateLimited, readJsonBody, requestAddress } from "@/lib/request-security";

import { deliverLead } from "@/lib/lead-delivery";
import { recordMetaLead } from "@/lib/meta-conversions";
import { forwardPortalEnquiry } from "@/lib/portal-inquiries";

export const runtime = "nodejs";

const MAX_BODY_SIZE = 12_000;

type Payload = {
  values?: Record<string, unknown>;
  source?: unknown;
  pageTitle?: unknown;
  attribution?: Record<string, unknown>;
  analyticsConsent?: unknown;
};

function text(value: unknown, limit = 400) { return typeof value === "string" ? value.trim().slice(0, limit) : ""; }
function validEmail(value: string) { return /^\S+@\S+\.\S+$/.test(value); }

export async function POST(request: NextRequest) {
  let payload: Payload;
  try {
    payload = await readJsonBody<Payload>(request, MAX_BODY_SIZE);
  } catch (error) { return NextResponse.json({ error: error instanceof Error && error.message === "PAYLOAD_TOO_LARGE" ? "Request is too large." : "Invalid request." }, { status: error instanceof Error && error.message === "PAYLOAD_TOO_LARGE" ? 413 : 400 }); }

  const values = payload.values && typeof payload.values === "object" && !Array.isArray(payload.values) ? payload.values : {};
  const name = text(values.name); const email = text(values.email); const whatsapp = text(values.whatsapp);
  if (text(values.website)) return NextResponse.json({ ok: true });
  const campaign = payload.source === "safari-and-zanzibar";
  const validWhatsApp = /^\+?[0-9\s()\-]{7,}$/.test(whatsapp);
  const validParty = /^[1-9]\d?$/.test(text(values.adults)) && /^(0|[1-9]\d?)$/.test(text(values.children));
  if (!name || !validEmail(email) || (campaign
    ? (Boolean(whatsapp) && !validWhatsApp) || values.contactConsent !== true || !validParty
    : !validWhatsApp)) return NextResponse.json({ error: "Please complete the required fields." }, { status: 422 });

  if (isRateLimited(`inquiry:${requestAddress(request)}`)) return NextResponse.json({ error: "Too many requests. Please try again shortly." }, { status: 429 });

  const lead = {
    source: text(payload.source) || "website-inquiry", pageTitle: text(payload.pageTitle), submittedAt: new Date().toISOString(),
    contact: { name, email, whatsapp },
    travelPlans: { tripInterest: text(values.tripInterest), travelMonth: text(values.travelMonth), travelDate: text(values.travelDate, 10), flexibleDates: values.flexibleDates === true, duration: text(values.duration), adults: text(values.adults, 10), children: text(values.children, 10), budgetPerPersonUsdExcludingInternationalFlights: text(values.budget), additionalRequests: text(values.requests, 2_000) },
    attribution: Object.fromEntries(Object.entries(payload.attribution ?? {}).map(([key, value]) => [key, text(value, 1_000)])),
  };
  const deliveryStatus = await deliverLead(lead);
  if (deliveryStatus !== 200) {
    const error = deliveryStatus === 503 ? "Lead delivery is not configured." : "Lead delivery failed.";
    return NextResponse.json({ error }, { status: deliveryStatus });
  }

  forwardPortalEnquiry(request, lead);
  const metaEventId = recordMetaLead(request, payload.analyticsConsent);
  return NextResponse.json({ ok: true, metaEventId });
}
