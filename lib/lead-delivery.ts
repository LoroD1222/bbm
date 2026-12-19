type Lead = {
  source: string;
  submittedAt: string;
  pageTitle?: string;
  contact: { email: string };
  travelPlans: Record<string, string | boolean>;
  attribution?: Record<string, string>;
  adventure?: {
    selectedExperienceLabel: string;
    mountainInterest: string;
    proposedOffer: { title: string; bonus: string };
  };
};

function formatDetails(details: Record<string, string | boolean | undefined>) {
  return Object.entries(details)
    .filter(([, value]) => value !== "" && value !== undefined)
    .map(([key, value]) => {
      const label = key.replace(/([A-Z])/g, " $1").replace(/^./, (letter) => letter.toUpperCase());
      return `${label}: ${typeof value === "boolean" ? (value ? "Yes" : "No") : value}`;
    })
    .join("\n");
}

export async function deliverLead(lead: Lead, idempotencyKey?: string): Promise<200 | 502 | 503> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const sender = process.env.BBM_LEADS_FROM_EMAIL?.trim();
  const webhookUrl = process.env.BBM_LEADS_WEBHOOK_URL?.trim();

  if ((!apiKey && !webhookUrl) || (apiKey && !sender)) {
    console.error("BBM lead delivery is missing its provider configuration.");
    return 503;
  }

  try {
    const response = apiKey
      ? await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json", ...(idempotencyKey && { "Idempotency-Key": idempotencyKey }) },
          body: JSON.stringify({
            from: sender,
            to: ["info@bbmsafaris.com"],
            reply_to: lead.contact.email,
            subject: lead.adventure ? "New Tanzania Adventure enquiry" : "New BBM Safaris enquiry",
            text: [
              formatDetails({ source: lead.source, pageTitle: lead.pageTitle, submittedAt: idempotencyKey ? undefined : lead.submittedAt }),
              formatDetails(lead.contact),
              formatDetails(lead.travelPlans),
              lead.attribution && formatDetails(lead.attribution),
              lead.adventure && formatDetails({
                experiences: lead.adventure.selectedExperienceLabel,
                mountainInterest: lead.adventure.mountainInterest,
                offer: lead.adventure.proposedOffer.title,
                bonus: lead.adventure.proposedOffer.bonus,
              }),
            ].filter(Boolean).join("\n\n"),
          }),
          signal: AbortSignal.timeout(10_000),
        })
      : await fetch(webhookUrl!, {
          method: "POST",
          headers: { "Content-Type": "application/json", "User-Agent": "BBM-Safaris-Lead-Endpoint/1.0" },
          body: JSON.stringify(lead),
          signal: AbortSignal.timeout(10_000),
        });

    if (response.ok) return 200;
    console.error("BBM lead delivery provider rejected the enquiry", response.status);
  } catch {
    console.error("BBM lead delivery request failed.");
  }

  return 502;
}
