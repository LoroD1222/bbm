import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { JourneyFooter } from "@/components/journey-footer";
import { isBookingMonth, todayInArusha } from "@/lib/planner/booking-date";
import { destinationsMaxLength, lodgeTypes, tripTypes, type Prefill } from "@/lib/planner/inquiry";
import { siteOrganization } from "@/lib/site";
import { getTripBySlug } from "@/lib/trip-data";
import { safariDays, safariTitle } from "../safari-and-zanzibar/campaign-content";
import { InquiryForm } from "./inquiry-form";
import "./inquiry.css";

const title = "Plan Your Tanzania Trip | BBM Safaris";
const description = "Tell our Arusha team your travel dates, interests and budget for a tailor-made Tanzania safari, Kilimanjaro trek or Zanzibar holiday.";
export const metadata: Metadata = {
  title, description, alternates: { canonical: "/inquiry" },
  openGraph: { title, description, url: "/inquiry", siteName: "BBM Safaris" },
};

const nextSteps = [
  ["We read your request", "A local planner in Arusha reviews your dates, group and budget."],
  ["You get a free quote", "We put together an itinerary around your dates and interests."],
  ["We fine-tune it together", "Adjust parks, lodges and days with your planner."],
  ["Pack your bags", "Your planner coordinates the parks, permits, lodges and transfers in your itinerary."],
];
const contactRows = [
  { label: "Phone", Icon: Phone, text: "+255 757 662 052", href: "tel:" + siteOrganization.telephone },
  { label: "Email", Icon: Mail, text: siteOrganization.email, href: "mailto:" + siteOrganization.email },
  { label: "Based in", Icon: MapPin, text: "Arusha, Tanzania" },
];

export default async function InquiryPage({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  const get = (key: string) => typeof query[key] === "string" ? query[key] : "";
  const number = (key: string, max: number) => {
    const n = Number(get(key));
    return Number.isInteger(n) && n > 0 && n <= max ? n : undefined;
  };
  const slug = get("trip");
  const trip = slug === "safari-and-zanzibar"
    ? { title: safariTitle, days: safariDays, tripType: "safari-plus-beach" }
    : /^[a-z0-9-]{1,120}$/.test(slug) ? await getTripBySlug(slug) : null;
  const today = todayInArusha();
  const month = get("month");
  const preferredMonth = isBookingMonth(month) && month >= today.slice(0, 7) ? month : undefined;
  const initial: Prefill = {
    packageName: trip?.title,
    type: tripTypes.find((type) => type === get("type")) ??
      (trip?.tripType === "mountain-trekking" ? "Kilimanjaro trek" : trip?.tripType === "beach" ? "Beach holiday" : trip ? "Wildlife safari" : undefined),
    includeBeach: !get("type") && trip?.tripType === "safari-plus-beach",
    days: number("days", 60) ?? trip?.days,
    adults: number("adults", 30),
    lodge: lodgeTypes.find((type) => type === get("lodge")),
    destinations: get("parks").replace(/\s+/g, " ").trim().slice(0, destinationsMaxLength),
    message: trip ? "Trip: " + trip.title : undefined,
  };
  return (
    <>
      <main className="bbm-planner">
        <section className="inquiry-section" aria-labelledby="form-title">
          <div className="shell inquiry-layout">
            <InquiryForm initial={initial} today={today} preferredMonth={preferredMonth} />
            <aside className="inquiry-aside">
              <div className="inquiry-chat-card">
                <div className="inquiry-chat-heading">
                  <span className="inquiry-chat-icon"><MessageCircle size={18} /></span>
                  <div><h2>Prefer to chat?</h2><p>Message our Arusha team</p></div>
                </div>
                <Link className="action primary" href="https://wa.me/255757662052">WhatsApp +255 757 662 052</Link>
              </div>
              <div>
                <h2>Visit or call us</h2>
                <dl>{contactRows.map(({ label, Icon, text, href }) => (
                  <div className="inquiry-contact-row" key={label}>
                    <dt><span><Icon size={18} /></span>{label}</dt>
                    <dd>{href ? <a href={href}>{text}</a> : text}</dd>
                  </div>
                ))}</dl>
              </div>
              <figure className="photo-box">
                <Image src="/assets/team/winfried.jpg" alt="Winfried, a BBM safari guide" fill sizes="(max-width: 660px) 90vw, 30vw" />
                <figcaption>Your local guide in Arusha</figcaption>
              </figure>
            </aside>
          </div>
        </section>
        <section className="next-steps" aria-labelledby="next-steps-title">
          <div className="shell">
            <h2 id="next-steps-title">What happens next</h2>
            <div className="cards-four">{nextSteps.map(([heading, text], index) => (
              <article className="fact-card" key={heading}>
                <span className="step-number">{index + 1}</span><h3>{heading}</h3><p>{text}</p>
              </article>
            ))}</div>
          </div>
        </section>
      </main>
      <JourneyFooter />
    </>
  );
}
