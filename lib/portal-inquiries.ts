import { isIP } from "node:net";
import { after, type NextRequest } from "next/server";
import { requestAddress } from "@/lib/request-security";

const PORTAL_INQUIRIES_URL = "https://safari-digital-portal.vercel.app/api/inquiries";

type Enquiry = {
  contact: { name: string; email: string; whatsapp: string; country?: string };
  travelPlans: {
    tripInterest?: string;
    travelDate?: string;
    travelMonth: string;
    flexibleDates: boolean;
    adults: string;
    children: string;
    additionalRequests: string;
  };
  adventure?: { proposedOffer: { title: string }; selectedExperienceLabel: string };
  attribution: Record<string, string>;
};

export function forwardPortalEnquiry(request: NextRequest, enquiry: Enquiry) {
  const key = process.env.PORTAL_FORM_KEY?.trim();
  if (!key) {
    console.warn("Safari Digital portal delivery is missing PORTAL_FORM_KEY.");
    return;
  }

  const { name, email, whatsapp, country } = enquiry.contact;
  const { tripInterest, travelDate, travelMonth, flexibleDates, adults, children, additionalRequests } = enquiry.travelPlans;
  const { utm_source, utm_medium, utm_campaign, fbclid } = enquiry.attribution;
  const forwardedIp = request.headers.get("x-vercel-forwarded-for")?.split(",", 1)[0]?.trim();
  const ip = forwardedIp && isIP(forwardedIp) ? forwardedIp : requestAddress(request);
  const travellers = [
    adults && `${adults} ${adults === "1" ? "adult" : "adults"}`,
    children && `${children} ${children === "1" ? "child" : "children"}`,
  ].filter(Boolean).join(", ");

  const body = JSON.stringify({
    name,
    email,
    phone: whatsapp || undefined,
    country: country || undefined,
    interested_in: enquiry.adventure?.proposedOffer.title || enquiry.adventure?.selectedExperienceLabel || tripInterest || undefined,
    travel_dates: travelDate || (flexibleDates ? "Flexible dates" : travelMonth) || undefined,
    travellers: travellers || undefined,
    message: additionalRequests || undefined,
    utm_source: utm_source || undefined,
    utm_medium: utm_medium || undefined,
    utm_campaign: utm_campaign || undefined,
    fbclid: fbclid || undefined,
    fbc: request.cookies.get("_fbc")?.value.slice(0, 512) || undefined,
    fbp: request.cookies.get("_fbp")?.value.slice(0, 512) || undefined,
    client_ip_address: isIP(ip) ? ip : undefined,
    client_user_agent: request.headers.get("user-agent")?.slice(0, 1_000) || undefined,
  });

  after(async () => {
    try {
      const response = await fetch(PORTAL_INQUIRIES_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Portal-Key": key },
        body,
        redirect: "error",
        signal: AbortSignal.timeout(5_000),
      });
      if (!response.ok) console.error("Safari Digital portal rejected the enquiry", response.status);
    } catch {
      console.error("Safari Digital portal request failed.");
    }
  });
}
