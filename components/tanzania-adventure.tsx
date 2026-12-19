"use client";

import { hasAnalyticsConsent } from "@/lib/analytics-consent";

import Image from "./site-image";
import { Check, CheckCircle2, ChevronDown, ChevronUp, Compass, LoaderCircle, MapPin, Mountain, Palmtree, PawPrint, ShieldCheck, SlidersHorizontal, Users } from "lucide-react";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { JourneyFooter } from "./journey-footer";

type ExperienceKey = "bush" | "beach" | "mountain";
type Step = 1 | 2 | 3;

type FormValues = {
  mountainInterest: string;
  travelMonth: string;
  flexibleDates: boolean;
  adults: string;
  children: string;
  duration: string;
  budget: string;
  name: string;
  email: string;
  whatsapp: string;
  country: string;
  requests: string;
  website: string;
};

const experiences: Record<ExperienceKey, { label: string; title: string; description: string; image: string; icon: typeof PawPrint }> = {
  bush: { label: "Bush", title: "Wildlife Safari", description: "Experience incredible wildlife, from lions and elephants to the breathtaking landscapes of Tanzania's national parks.", image: "/assets/envato/serengeti-river-crossing.webp", icon: PawPrint },
  beach: { label: "Beach", title: "Zanzibar", description: "Slow down, enjoy the Indian Ocean, and discover Zanzibar's incredible beaches and island experiences.", image: "/assets/envato/zanzibar-shore-aerial.webp", icon: Palmtree },
  mountain: { label: "Mountain", title: "Kilimanjaro", description: "Take on Africa's highest mountain with experienced local guides and unforgettable scenery.", image: "/assets/envato/kilimanjaro-landscape.webp", icon: Mountain },
};

// Keep proposed bonuses in one place so they can be adjusted once operational terms are approved.
const combinationOffers: Record<string, { title: string; bonus: string }> = {
  "beach|bush": { title: "Safari + Zanzibar", bonus: "One complimentary Zanzibar accommodation night" },
  "bush|mountain": { title: "Safari + Kilimanjaro", bonus: "One complimentary Arusha accommodation night" },
  "beach|mountain": { title: "Kilimanjaro + Zanzibar", bonus: "One complimentary Zanzibar accommodation night" },
  "beach|bush|mountain": { title: "Safari + Kilimanjaro + Zanzibar", bonus: "One complimentary Zanzibar accommodation night" },
};

const initialValues: FormValues = { mountainInterest: "", travelMonth: "", flexibleDates: false, adults: "", children: "", duration: "", budget: "", name: "", email: "", whatsapp: "", country: "", requests: "", website: "" };

declare global {
  interface Window { fbq?: (...args: unknown[]) => void }
}

function combinationKey(selected: ExperienceKey[]) {
  return [...selected].sort().join("|");
}

function formatSelection(selected: ExperienceKey[]) {
  return selected.map((key) => experiences[key].title).join(" + ");
}

function track(event: string, data?: Record<string, unknown>) {
  if (typeof window !== "undefined" && typeof window.fbq === "function") window.fbq("trackCustom", event, data);
}

export function TanzaniaAdventure() {
  const [selected, setSelected] = useState<ExperienceKey[]>([]);
  const [step, setStep] = useState<Step>(1);
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [started, setStarted] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const builderRef = useRef<HTMLElement>(null);
  const offer = combinationOffers[combinationKey(selected)];
  const canContinue = selected.length >= 2;
  const selectedNames = useMemo(() => formatSelection(selected), [selected]);

  useEffect(() => {
    if (typeof window !== "undefined" && typeof window.fbq === "function") window.fbq("track", "ViewContent", { content_name: "Tanzania Adventure Landing Page" });
  }, []);

  const selectExperience = (key: ExperienceKey) => {
    setSelected((current) => {
      const next = current.includes(key) ? current.filter((item) => item !== key) : [...current, key];
      if (next.length >= 2 && current.length < 2) track("AdventureSelectionCompleted", { content_name: formatSelection(next), experience_count: next.length });
      return next;
    });
  };

  const beginForm = () => {
    if (!canContinue) return;
    setStep(1);
    if (!started) {
      setStarted(true);
      track("AdventureInquiryStarted", { content_name: selectedNames, experience_count: selected.length });
    }
    document.getElementById("inquiry")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const update = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: "" }));
  };

  const validate = (stepToValidate: Step) => {
    const next: Record<string, string> = {};
    if (selected.length < 2) next.experiences = "Please choose at least two adventures.";
    if (stepToValidate === 1 && selected.includes("mountain") && !values.mountainInterest) next.mountainInterest = "Please choose the kind of mountain adventure that interests you.";
    if (stepToValidate === 2) {
      if (!values.flexibleDates && !values.travelMonth) next.travelMonth = "Choose a travel month or select flexible dates.";
      if (!values.adults || Number(values.adults) < 1) next.adults = "At least one adult is required.";
      if (!values.duration) next.duration = "Choose an approximate trip length.";
      if (!values.budget) next.budget = "Choose an approximate budget.";
    }
    if (stepToValidate === 3) {
      if (!values.name.trim()) next.name = "Please enter your full name.";
      if (!/^\S+@\S+\.\S+$/.test(values.email)) next.email = "Enter a valid email address.";
      if (!/^\+?[0-9\s()\-]{7,}$/.test(values.whatsapp)) next.whatsapp = "Enter a WhatsApp number with country code.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const nextStep = () => {
    if (validate(step) && step < 3) setStep((current) => (current + 1) as Step);
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate(3) || !offer) return;
    setStatus("sending");
    const query = new URLSearchParams(window.location.search);
    const attribution = Object.fromEntries(["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid"].flatMap((key) => {
      const value = query.get(key);
      return value ? [[key, value]] : [];
    }));
    try {
      const response = await fetch("/api/tanzania-adventure", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ values, analyticsConsent: hasAnalyticsConsent(), selectedExperiences: selected, selectedExperienceLabel: selectedNames, proposedOffer: offer, attribution: { ...attribution, landingPageUrl: window.location.href } }),
      });
      if (!response.ok) throw new Error("Unable to submit enquiry");
      setStatus("success");
      const { metaEventId } = await response.json().catch(() => ({}));
      if (metaEventId && typeof window.fbq === "function") window.fbq("track", "Lead", { content_name: selectedNames, value: 0, currency: "USD" }, { eventID: metaEventId });
    } catch {
      setStatus("error");
    }
  };

  const tooShortForSummit = selected.includes("mountain") && values.mountainInterest === "Full Kilimanjaro summit climb" && ["5–7 days", "8–10 days"].includes(values.duration);

  return (
    <main className="adventure-page">
      <section className="adventure-hero" aria-labelledby="adventure-title">
        <div className="adventure-hero__images" aria-hidden="true">
          <Image src="/assets/envato/serengeti-elephants.webp" alt="" fill priority sizes="(max-width: 700px) 100vw, 34vw" />
          <Image src="/assets/envato/zanzibar-shore-aerial.webp" alt="" fill priority sizes="(max-width: 700px) 100vw, 33vw" />
          <Image src="/assets/envato/kilimanjaro-horombo.webp" alt="" fill priority sizes="(max-width: 700px) 100vw, 33vw" />
        </div>
        <div className="adventure-shell adventure-hero__content">
          <p className="adventure-eyebrow">Bush <span /> Beach <span /> Mountain</p>
          <h1 id="adventure-title">One Trip. Two Adventures. Or All Three.</h1>
          <p>From unforgettable wildlife safaris and Kilimanjaro adventures to the white-sand beaches of Zanzibar. Choose your experiences, and we&apos;ll create the perfect Tanzania holiday for you.</p>
          <div className="adventure-hero__offer"><Check aria-hidden="true" /> <span><b>Special offer:</b> Get an extra night in Zanzibar or Arusha on eligible combination packages.</span></div>
          <a className="adventure-button adventure-button--yellow" href="#builder">Build My Tanzania Adventure <span aria-hidden="true">↘</span></a>
        </div>
      </section>

      <section className="adventure-trust" aria-label="BBM Safaris benefits"><div className="adventure-shell adventure-trust__grid">
        <p><MapPin aria-hidden="true" /><span>Local team</span>Based in Arusha, Tanzania</p>
        <p><SlidersHorizontal aria-hidden="true" /><span>Made for you</span>Tailor-made itineraries</p>
        <p><Compass aria-hidden="true" /><span>One journey</span>Safari, mountain &amp; coast together</p>
      </div></section>

      <section className="adventure-builder" id="builder" ref={builderRef} aria-labelledby="builder-title">
        <div className="adventure-shell">
          <div className="adventure-heading"><p className="adventure-eyebrow adventure-eyebrow--dark">Start with your dream trip</p><h2 id="builder-title">Choose Your Tanzania Adventure</h2><p>Pick any two experiences, or go for all three. We&apos;ll take care of the planning.</p></div>
          <div className="experience-grid">
            {(Object.entries(experiences) as [ExperienceKey, typeof experiences.bush][]).map(([key, experience]) => {
              const Icon = experience.icon;
              const active = selected.includes(key);
              return <button className={`experience-card${active ? " is-selected" : ""}`} key={key} type="button" aria-pressed={active} onClick={() => selectExperience(key)}>
                <Image src={experience.image} alt="" fill sizes="(max-width: 700px) 100vw, 33vw" />
                <span className="experience-card__shade" aria-hidden="true" />
                <span className="experience-card__check" aria-hidden="true">{active && <Check />}</span>
                <span className="experience-card__content"><span className="experience-card__label"><Icon aria-hidden="true" /> {experience.label}</span><strong>{experience.title}</strong><small>{experience.description}</small></span>
              </button>;
            })}
          </div>
          {errors.experiences && <p className="adventure-error" role="alert">{errors.experiences}</p>}
          <div className={`offer-summary${offer ? " is-visible" : ""}`} aria-live="polite">
            {offer ? <><div><span>Your adventure</span><strong>{offer.title}</strong></div><div><span>Your proposed bonus</span><strong>{offer.bonus}</strong></div><p>Bonus eligibility and accommodation are subject to itinerary details and availability.</p><button className="adventure-button adventure-button--dark" type="button" onClick={beginForm}>Continue to Plan My Trip <span aria-hidden="true">↘</span></button></> : <p><b>Choose at least two experiences</b> to see your proposed combination offer.</p>}
          </div>
        </div>
      </section>

      <section className="adventure-form-section" id="inquiry" aria-labelledby="inquiry-title">
        <div className="adventure-shell adventure-form-section__layout"><div className="adventure-form-section__intro"><p className="adventure-eyebrow">Your tailor-made itinerary</p><h2 id="inquiry-title">Tell us a little about your trip.</h2><p>Short, simple, and entirely without booking commitment. Our local team will use these details to shape a fitting route.</p><div className="adventure-form-section__image"><Image src="/assets/envato/ngorongoro-lakeshore.webp" alt="Zebras and wildebeest beside the lake in Ngorongoro Crater" fill sizes="(max-width: 800px) 100vw, 38vw" /></div></div>
          {status === "success" ? <div className="adventure-success" role="status" aria-live="polite"><CheckCircle2 aria-hidden="true" /><h3>Your Tanzania adventure starts here!</h3><p>Thanks for sharing your plans. Our team will review your request and get in touch to help you create your personalized itinerary.</p><button type="button" onClick={() => { setStatus("idle"); setStep(1); setValues(initialValues); }}>Plan another adventure</button></div> : <form className="adventure-form" noValidate onSubmit={submit}>
            <div className="form-progress" aria-label={`Step ${step} of 3`}><b>Step {step} of 3</b><div>{[1, 2, 3].map((item) => <i className={item <= step ? "is-active" : ""} key={item} />)}</div></div>
            {step === 1 && <div className="form-step"><h3>Your Adventure</h3><div className="selected-summary"><span>{selectedNames || "Choose your adventures above"}</span>{offer && <b>{offer.bonus}</b>}</div>{selected.includes("mountain") && <label>What kind of mountain adventure interests you?<select value={values.mountainInterest} onChange={(event) => update("mountainInterest", event.target.value)} aria-invalid={Boolean(errors.mountainInterest)}><option value="">Select an option</option><option>Full Kilimanjaro summit climb</option><option>Shorter Kilimanjaro hiking experience</option><option>Not sure yet</option></select>{errors.mountainInterest && <em>{errors.mountainInterest}</em>}</label>}</div>}
            {step === 2 && <div className="form-step"><h3>Your Travel Plans</h3><div className="form-grid"><label>When are you planning to travel?<input type="month" value={values.travelMonth} disabled={values.flexibleDates} onChange={(event) => update("travelMonth", event.target.value)} aria-invalid={Boolean(errors.travelMonth)} />{errors.travelMonth && <em>{errors.travelMonth}</em>}</label><label>How many adults are traveling?<input type="number" min="1" inputMode="numeric" placeholder="2" value={values.adults} onChange={(event) => update("adults", event.target.value)} aria-invalid={Boolean(errors.adults)} />{errors.adults && <em>{errors.adults}</em>}</label><label>Children, if applicable<input type="number" min="0" inputMode="numeric" placeholder="0" value={values.children} onChange={(event) => update("children", event.target.value)} /></label><label>How long would you like to stay?<select value={values.duration} onChange={(event) => update("duration", event.target.value)} aria-invalid={Boolean(errors.duration)}><option value="">Select a trip length</option>{["5–7 days", "8–10 days", "11–14 days", "15+ days", "Not sure yet"].map((option) => <option key={option}>{option}</option>)}</select>{errors.duration && <em>{errors.duration}</em>}</label></div><label className="form-full">What&apos;s your approximate budget per person?<small>USD, excluding international flights</small><select value={values.budget} onChange={(event) => update("budget", event.target.value)} aria-invalid={Boolean(errors.budget)}><option value="">Select a budget</option>{["Under $2,500", "$2,500–$4,000", "$4,000–$6,000", "$6,000+", "Not sure yet"].map((option) => <option key={option}>{option}</option>)}</select>{errors.budget && <em>{errors.budget}</em>}</label><label className="checkbox-label"><input type="checkbox" checked={values.flexibleDates} onChange={(event) => update("flexibleDates", event.target.checked)} /> My dates are flexible</label>{tooShortForSummit && <p className="form-note">A full Kilimanjaro summit climb typically needs more time when paired with other experiences. Our team can help shape a comfortable itinerary.</p>}</div>}
            {step === 3 && <div className="form-step"><h3>Contact Details</h3><div className="form-grid"><label>Full name<input autoComplete="name" value={values.name} onChange={(event) => update("name", event.target.value)} aria-invalid={Boolean(errors.name)} />{errors.name && <em>{errors.name}</em>}</label><label>Email address<input type="email" autoComplete="email" value={values.email} onChange={(event) => update("email", event.target.value)} aria-invalid={Boolean(errors.email)} />{errors.email && <em>{errors.email}</em>}</label><label>WhatsApp number <small>Include country code</small><input type="tel" autoComplete="tel" placeholder="+1 555 123 4567" value={values.whatsapp} onChange={(event) => update("whatsapp", event.target.value)} aria-invalid={Boolean(errors.whatsapp)} />{errors.whatsapp && <em>{errors.whatsapp}</em>}</label><label>Country of residence <small>Optional</small><input autoComplete="country-name" value={values.country} onChange={(event) => update("country", event.target.value)} /></label></div><label>Anything else we should know? <small>Optional</small><textarea rows={4} value={values.requests} onChange={(event) => update("requests", event.target.value)} placeholder="Travel style, special occasions, interests…" /></label><label className="honeypot" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" value={values.website} onChange={(event) => update("website", event.target.value)} /></label></div>}
            {status === "error" && <p className="adventure-error" role="alert">We couldn&apos;t send your request just now. Please try again, or email info@bbmsafaris.com.</p>}
            <div className="form-actions">{step > 1 && <button className="text-button" type="button" onClick={() => setStep((current) => (current - 1) as Step)}>Back</button>}{step < 3 ? <button className="adventure-button adventure-button--yellow" type="button" onClick={nextStep}>Continue <span aria-hidden="true">↘</span></button> : <button className="adventure-button adventure-button--yellow" type="submit" disabled={status === "sending"}>{status === "sending" ? <><LoaderCircle className="spinner" /> Sending…</> : <>Get My Free Tanzania Itinerary <span aria-hidden="true">↘</span></>}</button>}</div>
            <p className="form-reassurance"><ShieldCheck aria-hidden="true" /> No booking commitment. Our local team will help you plan your trip.</p>
          </form>}
        </div>
      </section>

      <section className="adventure-why"><div className="adventure-shell adventure-why__layout"><div><p className="adventure-eyebrow adventure-eyebrow--dark">Why BBM Safaris</p><h2>One local team for every part of Tanzania.</h2><p>We plan safari, Kilimanjaro and Zanzibar together from our base in Arusha, with your route, pace and priorities at the centre.</p></div><ul><li><MapPin /> Local Tanzania-based team in Arusha</li><li><SlidersHorizontal /> Tailor-made itineraries built around you</li><li><Mountain /> Safari, Kilimanjaro and Zanzibar organized together</li><li><Users /> One point of contact throughout planning</li></ul></div></section>

      <section className="adventure-how"><div className="adventure-shell"><div className="adventure-heading"><p className="adventure-eyebrow adventure-eyebrow--dark">How it works</p><h2>Easy from first idea to itinerary.</h2></div><ol><li><b>01</b><h3>Choose Your Adventures</h3><p>Select two or all three experiences.</p></li><li><b>02</b><h3>Tell Us Your Plans</h3><p>Share your travel dates, group size and budget.</p></li><li><b>03</b><h3>Get Your Personal Itinerary</h3><p>The BBM team prepares a tailored trip proposal.</p></li></ol></div></section>

      <section className="adventure-faq"><div className="adventure-shell adventure-faq__layout"><div><p className="adventure-eyebrow adventure-eyebrow--dark">FAQs</p><h2>Questions, answered simply.</h2></div><div>{[["Can I combine all three experiences in one trip?", "Yes. Choose Bush, Beach and Mountain and our team will help you create a route that brings the three together at the right pace."], ["Can I customize the number of days?", "Absolutely. Your itinerary is tailor-made, so you can tell us the time you have and what matters most to you."], ["How does the complimentary hotel night work?", "On eligible combination packages, a proposed bonus night is included in Zanzibar or Arusha as noted. Eligibility and accommodation depend on the final itinerary and availability."], ["Can I travel as a couple, family, or group?", "Yes. Share your group details in the inquiry and we will shape the itinerary around the people travelling."], ["Do I need to know my exact travel dates?", "No. You can choose flexible dates and the team will discuss suitable options with you."], ["Is requesting an itinerary free?", "Yes. Requesting a tailored itinerary has no booking commitment."]].map(([question, answer], index) => <div className="faq-item" key={question}><button type="button" aria-expanded={openFaq === index} onClick={() => setOpenFaq((current) => current === index ? null : index)}>{question}{openFaq === index ? <ChevronUp /> : <ChevronDown />}</button>{openFaq === index && <p>{answer}</p>}</div>)}</div></div></section>
      <a className="mobile-builder-cta" href="#builder">Build My Adventure <span>↘</span></a>
      <JourneyFooter />
    </main>
  );
}
