import { NextResponse, type NextRequest } from "next/server";
import { deliverLead } from "@/lib/lead-delivery";
import { recordMetaLead } from "@/lib/meta-conversions";
import { inquirySchema } from "@/lib/planner/inquiry";
import { forwardPortalEnquiry } from "@/lib/portal-inquiries";
import { isRateLimited, readJsonBody, requestAddress } from "@/lib/request-security";

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host") || request.nextUrl.host;
  if (origin && origin !== request.nextUrl.protocol + "//" + host) {
    return NextResponse.json({ message: "Open the enquiry page and submit again." }, { status: 403 });
  }
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    return NextResponse.json({ message: "Send the enquiry as JSON." }, { status: 415 });
  }
  let body: Record<string, unknown>;
  try {
    body = await readJsonBody(request, 16_384);
  } catch (error) {
    const tooLarge = error instanceof Error && error.message === "PAYLOAD_TOO_LARGE";
    return NextResponse.json({ message: tooLarge ? "Your enquiry is too long." : "Invalid enquiry." }, { status: tooLarge ? 413 : 400 });
  }
  if (body.website) return NextResponse.json({ message: "The enquiry could not be accepted." }, { status: 400 });
  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: "Check the marked fields.", fields: parsed.error.flatten().fieldErrors }, { status: 422 });
  }
  if (isRateLimited("inquiry:" + requestAddress(request))) {
    return NextResponse.json({ message: "Too many requests. Please try again shortly." }, { status: 429 });
  }
  const input = parsed.data;
  const plan = input.planning;
  const experiences = plan?.experiences.join(", ") || input.type;
  const additionalRequests = [
    input.message,
    input.destinations && "Destinations: " + input.destinations,
    "Experiences: " + experiences,
    plan?.party && "Travel group: " + plan.party,
    plan?.durations.length && "Days by experience: " + plan.durations.map(d => d.experience + " " + d.days).join(", "),
    plan?.climb && "Kilimanjaro climb: " + plan.climb,
    plan?.flexibility !== undefined && "Date flexibility: " + (plan.flexibility ? "±" + plan.flexibility + " days" : "Exact dates"),
    plan?.contact && "Preferred contact: " + plan.contact,
  ].filter(Boolean).join("\n");
  const lead = {
    source: "plan-your-trip",
    pageTitle: "Plan Your Tanzania Trip",
    submittedAt: new Date().toISOString(),
    contact: { name: input.name, email: input.email, whatsapp: input.phone, country: input.country },
    travelPlans: {
      tripInterest: input.packageName || experiences,
      travelDate: [input.arrival, plan?.departure].filter(Boolean).join(" to "),
      travelMonth: plan?.timing || "",
      flexibleDates: plan?.timing === "Flexible",
      duration: input.days + " days",
      adults: String(input.adults),
      children: String(input.children),
      accommodation: input.lodge,
      budgetPerPersonUsdExcludingInternationalFlights: plan?.budget?.toString() || plan?.budgetRange || "",
      additionalRequests,
      contactConsent: input.consent,
    },
    attribution: Object.fromEntries(Object.entries(input.attribution ?? {}).filter((entry): entry is [string, string] => typeof entry[1] === "string")),
  };
  const status = await deliverLead(lead, "bbm-planner/" + input.submissionId);
  if (status !== 200) return NextResponse.json({ message: "Your enquiry could not be sent. Try again or contact our Arusha team." }, { status });
  forwardPortalEnquiry(request, lead);
  const metaEventId = recordMetaLead(request, body.analyticsConsent);
  return NextResponse.json({ sent: true, metaEventId }, { status: 201 });
}
