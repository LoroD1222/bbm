"use client";

import { hasAnalyticsConsent } from "@/lib/analytics-consent";

import { ArrowLeft, ArrowRight, CheckCircle2, LoaderCircle, ShieldCheck } from "lucide-react";
import { FormEvent, ReactNode, useState } from "react";

type FormValues = { name: string; email: string; whatsapp: string; tripInterest: string; travelMonth: string; flexibleDates: boolean; duration: string; adults: string; children: string; budget: string; requests: string; website: string };
type FormErrors = Partial<Record<keyof FormValues, string>>;
type TripEnquiryFormProps = { title: string; buttonLabel: string; className: string; successClassName: string; finalButtonContent?: ReactNode };

const initialValues: FormValues = { name: "", email: "", whatsapp: "", tripInterest: "", travelMonth: "", flexibleDates: false, duration: "", adults: "", children: "", budget: "", requests: "", website: "" };
const steps = ["Your details", "Travel plans", "Your group"];

declare global { interface Window { fbq?: (...args: unknown[]) => void } }

export function TripEnquiryForm({ title, buttonLabel, className, successClassName, finalButtonContent }: Readonly<TripEnquiryFormProps>) {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const update = <K extends keyof FormValues>(field: K, value: FormValues[K]) => { setValues((current) => ({ ...current, [field]: value })); setErrors((current) => ({ ...current, [field]: undefined })); };
  const validateStep = (stepToValidate: number) => {
    const nextErrors: FormErrors = {};
    if (stepToValidate === 0) { if (!values.name.trim()) nextErrors.name = "Please enter your full name."; if (!/^\S+@\S+\.\S+$/.test(values.email)) nextErrors.email = "Enter a valid email address."; if (!/^\+?[0-9\s()\-]{7,}$/.test(values.whatsapp)) nextErrors.whatsapp = "Enter your WhatsApp number with country code."; }
    if (stepToValidate === 1) { if (!values.tripInterest) nextErrors.tripInterest = "Choose the kind of trip you have in mind."; if (!values.flexibleDates && !values.travelMonth) nextErrors.travelMonth = "Choose a travel month or select flexible dates."; if (!values.duration) nextErrors.duration = "Choose an approximate trip length."; }
    if (stepToValidate === 2) { if (!values.adults || Number(values.adults) < 1) nextErrors.adults = "At least one adult is required."; if (!values.budget) nextErrors.budget = "Choose an approximate budget."; }
    setErrors(nextErrors); return Object.keys(nextErrors).length === 0;
  };
  const continueToNextStep = () => { if (validateStep(step)) setStep((current) => Math.min(current + 1, steps.length - 1)); };
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (step < steps.length - 1) { continueToNextStep(); return; }
    if (!validateStep(2)) return;
    setStatus("loading");
    const query = new URLSearchParams(window.location.search);
    const attribution = Object.fromEntries(["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid"].flatMap((key) => { const value = query.get(key); return value ? [[key, value]] : []; }));
    try {
      const response = await fetch("/api/inquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ values, analyticsConsent: hasAnalyticsConsent(), source: "website-inquiry", pageTitle: title, attribution: { ...attribution, landingPageUrl: window.location.href } }) });
      if (!response.ok) throw new Error("Submission failed");
      setStatus("success");
      const { metaEventId } = await response.json().catch(() => ({}));
      if (metaEventId && typeof window.fbq === "function") window.fbq("track", "Lead", { content_name: values.tripInterest || "General Tanzania enquiry", value: 0, currency: "USD" }, { eventID: metaEventId });
    } catch { setStatus("error"); }
  };

  const errorId = (field: keyof FormValues) => `trip-enquiry-${field}-error`;
  const invalidProps = (field: keyof FormValues) => ({
    "aria-invalid": Boolean(errors[field]) as true | false,
    "aria-describedby": errors[field] ? errorId(field) : undefined,
  });

  if (status === "success") return <div className={`${successClassName} trip-enquiry-form__success`} role="status" aria-live="polite"><CheckCircle2 aria-hidden="true" /><strong>Your Tanzania adventure starts here!</strong><p>Thanks for sharing your plans. Our local team will review your request and get in touch to help shape your personalized itinerary.</p><button type="button" onClick={() => { setValues(initialValues); setErrors({}); setStep(0); setStatus("idle"); }}>Send another enquiry</button></div>;
  return <form className={`${className} trip-enquiry-form`} noValidate onSubmit={handleSubmit} aria-label={title}>
    <h3>{title}</h3>
    <div className="trip-enquiry-form__progress" aria-label={`Step ${step + 1} of ${steps.length}: ${steps[step]}`}>{steps.map((stepName, index) => <span className={index <= step ? "is-active" : undefined} key={stepName}><i>{index + 1}</i><b>{stepName}</b></span>)}</div>

    {step === 0 && <div className="trip-enquiry-form__step">
      <p className="trip-enquiry-form__heading">How can our trip planners reach you?</p>
      <label><span>Full name</span><input value={values.name} onChange={(event) => update("name", event.target.value)} placeholder="Your name" autoComplete="name" {...invalidProps("name")} autoFocus />{errors.name && <em id={errorId("name")}>{errors.name}</em>}</label>
      <label><span>Email address</span><input value={values.email} onChange={(event) => update("email", event.target.value)} placeholder="you@example.com" type="email" autoComplete="email" {...invalidProps("email")} />{errors.email && <em id={errorId("email")}>{errors.email}</em>}</label>
      <label><span>WhatsApp number <small>Include country code</small></span><input value={values.whatsapp} onChange={(event) => update("whatsapp", event.target.value)} placeholder="+1 555 123 4567" type="tel" autoComplete="tel" {...invalidProps("whatsapp")} />{errors.whatsapp && <em id={errorId("whatsapp")}>{errors.whatsapp}</em>}</label>
    </div>}

    {step === 1 && <div className="trip-enquiry-form__step">
      <p className="trip-enquiry-form__heading">Tell us what you are dreaming of.</p>
      <label><span>What are you interested in?</span><select value={values.tripInterest} onChange={(event) => update("tripInterest", event.target.value)} {...invalidProps("tripInterest")}><option value="">Select an option</option><option>Wildlife safari</option><option>Kilimanjaro adventure</option><option>Zanzibar beach escape</option><option>Safari + Kilimanjaro + Zanzibar</option><option>Not sure yet</option></select>{errors.tripInterest && <em id={errorId("tripInterest")}>{errors.tripInterest}</em>}</label>
      <div className="trip-enquiry-form__split-fields">
        <label><span>When would you like to travel?</span><input value={values.travelMonth} onChange={(event) => update("travelMonth", event.target.value)} disabled={values.flexibleDates} type="month" {...invalidProps("travelMonth")} />{errors.travelMonth && <em id={errorId("travelMonth")}>{errors.travelMonth}</em>}</label>
        <label><span>How long would you like to stay?</span><select value={values.duration} onChange={(event) => update("duration", event.target.value)} {...invalidProps("duration")}><option value="">Select duration</option>{["5–7 days", "8–10 days", "11–14 days", "15+ days", "Not sure yet"].map((option) => <option key={option}>{option}</option>)}</select>{errors.duration && <em id={errorId("duration")}>{errors.duration}</em>}</label>
      </div>
      <label className="trip-enquiry-form__checkbox"><input type="checkbox" checked={values.flexibleDates} onChange={(event) => update("flexibleDates", event.target.checked)} /> My dates are flexible</label>
    </div>}

    {step === 2 && <div className="trip-enquiry-form__step">
      <p className="trip-enquiry-form__heading">A few details to help us plan well.</p>
      <div className="trip-enquiry-form__split-fields">
        <label><span>Adults</span><input value={values.adults} onChange={(event) => update("adults", event.target.value)} type="number" min="1" inputMode="numeric" placeholder="2" {...invalidProps("adults")} />{errors.adults && <em id={errorId("adults")}>{errors.adults}</em>}</label>
        <label><span>Children <small>If applicable</small></span><input value={values.children} onChange={(event) => update("children", event.target.value)} type="number" min="0" inputMode="numeric" placeholder="0" /></label>
      </div>
      <label><span>Approximate budget per person <small>USD, excluding international flights</small></span><select value={values.budget} onChange={(event) => update("budget", event.target.value)} {...invalidProps("budget")}><option value="">Select a budget</option>{["Under $2,500", "$2,500–$4,000", "$4,000–$6,000", "$6,000+", "Not sure yet"].map((option) => <option key={option}>{option}</option>)}</select>{errors.budget && <em id={errorId("budget")}>{errors.budget}</em>}</label>
      <label><span>Anything else we should know? <small>Optional</small></span><textarea value={values.requests} onChange={(event) => update("requests", event.target.value)} rows={3} placeholder="Travel style, special occasion, or places you would love to include…" /></label>
      <label className="trip-enquiry-form__honeypot" aria-hidden="true"><span>Website</span><input tabIndex={-1} autoComplete="off" value={values.website} onChange={(event) => update("website", event.target.value)} /></label>
    </div>}

    {status === "error" && <p className="trip-enquiry-form__error" role="alert">We couldn&apos;t send your request just now. Please try again, or email info@bbmsafaris.com.</p>}
    <div className="trip-enquiry-form__actions">{step > 0 && <button className="trip-enquiry-form__back" type="button" onClick={() => setStep((current) => current - 1)}><ArrowLeft aria-hidden="true" /> Back</button>}<button className={`${className}__submit`} type={step === steps.length - 1 ? "submit" : "button"} onClick={step === steps.length - 1 ? undefined : continueToNextStep} disabled={status === "loading"}>{status === "loading" ? <><LoaderCircle className="spinner" aria-hidden="true" /> Sending…</> : step === steps.length - 1 ? finalButtonContent ?? buttonLabel : <>Continue <ArrowRight aria-hidden="true" /></>}</button></div>
    <p className="trip-enquiry-form__note"><ShieldCheck aria-hidden="true" /> No booking commitment. Our local team will help you plan your trip.</p>
  </form>;
}
