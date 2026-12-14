import { NextResponse, type NextRequest } from "next/server";
import { isRateLimited, readJsonBody, requestAddress } from "@/lib/request-security";

import { deliverLead } from "@/lib/lead-delivery";
import { recordMetaLead } from "@/lib/meta-conversions";
import { forwardPortalEnquiry } from "@/lib/portal-inquiries";

export const runtime = "nodejs";

const VALID_EXPERIENCES = new Set(["bush", "beach", "mountain"]);
const MAX_BODY_SIZE = 12_000;

type LeadPayload = {
  values?: Record<string, unknown>;
  selectedExperiences?: unknown;
  selectedExperienceLabel?: unknown;
  proposedOffer?: { title?: unknown; bonus?: unknown };
  attribution?: Record<string, unknown>;
  analyticsConsent?: unknown;
};

function text(value: unknown, limit = 400) {
  return typeof value === "string" ? value.trim().slice(0, limit) : "";
}

function isValidEmail(value: string) {
  return /^\S+@\S+\.\S+$/.test(value);
}

export async function POST(request: NextRequest) {
  let payload: LeadPayload;
  try {
    payload = await readJsonBody<LeadPayload>(request, MAX_BODY_SIZE);
  } catch (error) {
    const tooLarge = error instanceof Error && error.message === "PAYLOAD_TOO_LARGE";
    return NextResponse.json({ error: tooLarge ? "Request is too large." : "Invalid request." }, { status: tooLarge ? 413 : 400 });
  }

  const values = payload.values && typeof payload.values === "object" && !Array.isArray(payload.values) ? payload.values : {};
  const selected = Array.from(new Set(Array.isArray(payload.selectedExperiences) ? payload.selectedExperiences.filter((item): item is string => typeof item === "string" && VALID_EXPERIENCES.has(item)) : []));
  const name = text(values.name);
  const email = text(values.email);
  const whatsapp = text(values.whatsapp);

  // Quietly accept bot submissions without sending a lead.
  if (text(values.website)) return NextResponse.json({ ok: true });
  if (selected.length < 2 || !name || !isValidEmail(email) || !/^\+?[0-9\s()\-]{7,}$/.test(whatsapp)) {
    return NextResponse.json({ error: "Please complete the required fields." }, { status: 422 });
  }

  if (isRateLimited(`adventure:${requestAddress(request)}`)) return NextResponse.json({ error: "Too many requests. Please try again shortly." }, { status: 429 });

  const lead = {
    source: "tanzania-adventure",
    submittedAt: new Date().toISOString(),
    contact: { name, email, whatsapp, country: text(values.country) || undefined },
    adventure: {
      selectedExperiences: selected,
      selectedExperienceLabel: text(payload.selectedExperienceLabel),
      proposedOffer: { title: text(payload.proposedOffer?.title), bonus: text(payload.proposedOffer?.bonus) },
      mountainInterest: text(values.mountainInterest),
    },
    travelPlans: {
      travelMonth: text(values.travelMonth),
      flexibleDates: values.flexibleDates === true,
      adults: text(values.adults, 10),
      children: text(values.children, 10),
      duration: text(values.duration),
      budgetPerPersonUsdExcludingInternationalFlights: text(values.budget),
      additionalRequests: text(values.requests, 2_000),
    },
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
