import { NextResponse } from "next/server";

export const runtime = "nodejs";

const VALID_EXPERIENCES = new Set(["bush", "beach", "mountain"]);
const MAX_BODY_SIZE = 12_000;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT = 5;
const recentSubmissions = new Map<string, number[]>();

type LeadPayload = {
  values?: Record<string, unknown>;
  selectedExperiences?: unknown;
  selectedExperienceLabel?: unknown;
  proposedOffer?: { title?: unknown; bonus?: unknown };
  attribution?: Record<string, unknown>;
};

function text(value: unknown, limit = 400) {
  return typeof value === "string" ? value.trim().slice(0, limit) : "";
}

function isValidEmail(value: string) {
  return /^\S+@\S+\.\S+$/.test(value);
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_SIZE) return NextResponse.json({ error: "Request is too large." }, { status: 413 });

  let payload: LeadPayload;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("Invalid payload");
    payload = parsed as LeadPayload;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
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

  const clientAddress = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const recent = (recentSubmissions.get(clientAddress) ?? []).filter((timestamp) => now - timestamp < RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) return NextResponse.json({ error: "Too many requests. Please try again shortly." }, { status: 429 });
  recent.push(now);
  recentSubmissions.set(clientAddress, recent);

  const webhookUrl = process.env.BBM_LEADS_WEBHOOK_URL;
  if (!webhookUrl) {
    console.error("Tanzania adventure lead was not delivered: BBM_LEADS_WEBHOOK_URL is not configured.");
    return NextResponse.json({ error: "Lead delivery is not configured." }, { status: 503 });
  }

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

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json", "User-Agent": "BBM-Safaris-Lead-Endpoint/1.0" },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`Webhook returned ${response.status}`);
  } catch (error) {
    console.error("Tanzania adventure lead delivery failed", error);
    return NextResponse.json({ error: "Lead delivery failed." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
