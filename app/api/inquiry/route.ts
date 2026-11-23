import { NextResponse } from "next/server";

export const runtime = "nodejs";

const MAX_BODY_SIZE = 12_000;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT = 5;
const recentSubmissions = new Map<string, number[]>();

type Payload = { values?: Record<string, unknown>; source?: unknown; pageTitle?: unknown; attribution?: Record<string, unknown> };

function text(value: unknown, limit = 400) { return typeof value === "string" ? value.trim().slice(0, limit) : ""; }
function validEmail(value: string) { return /^\S+@\S+\.\S+$/.test(value); }

export async function POST(request: Request) {
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_SIZE) return NextResponse.json({ error: "Request is too large." }, { status: 413 });
  let payload: Payload;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("Invalid payload");
    payload = parsed as Payload;
  } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }

  const values = payload.values && typeof payload.values === "object" && !Array.isArray(payload.values) ? payload.values : {};
  const name = text(values.name); const email = text(values.email); const whatsapp = text(values.whatsapp);
  if (text(values.website)) return NextResponse.json({ ok: true });
  if (!name || !validEmail(email) || !/^\+?[0-9\s()\-]{7,}$/.test(whatsapp)) return NextResponse.json({ error: "Please complete the required fields." }, { status: 422 });

  const clientAddress = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now(); const recent = (recentSubmissions.get(clientAddress) ?? []).filter((timestamp) => now - timestamp < RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) return NextResponse.json({ error: "Too many requests. Please try again shortly." }, { status: 429 });
  recent.push(now); recentSubmissions.set(clientAddress, recent);

  const webhookUrl = process.env.BBM_LEADS_WEBHOOK_URL;
  if (!webhookUrl) { console.error("Website enquiry was not delivered: BBM_LEADS_WEBHOOK_URL is not configured."); return NextResponse.json({ error: "Lead delivery is not configured." }, { status: 503 }); }

  const lead = {
    source: text(payload.source) || "website-inquiry", pageTitle: text(payload.pageTitle), submittedAt: new Date().toISOString(),
    contact: { name, email, whatsapp },
    travelPlans: { tripInterest: text(values.tripInterest), travelMonth: text(values.travelMonth), flexibleDates: values.flexibleDates === true, duration: text(values.duration), adults: text(values.adults, 10), children: text(values.children, 10), budgetPerPersonUsdExcludingInternationalFlights: text(values.budget), additionalRequests: text(values.requests, 2_000) },
    attribution: Object.fromEntries(Object.entries(payload.attribution ?? {}).map(([key, value]) => [key, text(value, 1_000)])),
  };
  try {
    const response = await fetch(webhookUrl, { method: "POST", headers: { "Content-Type": "application/json", "User-Agent": "BBM-Safaris-Lead-Endpoint/1.0" }, body: JSON.stringify(lead), signal: AbortSignal.timeout(10_000) });
    if (!response.ok) throw new Error(`Webhook returned ${response.status}`);
  } catch (error) { console.error("Website enquiry delivery failed", error); return NextResponse.json({ error: "Lead delivery failed." }, { status: 502 }); }
  return NextResponse.json({ ok: true });
}
