import { ArrowUpRight } from "lucide-react";
import { TripEnquiryForm } from "./trip-enquiry-form";

export function JourneyForm({ title = "Plan Your Journey", buttonLabel = "Get Started Now" }: Readonly<{ title?: string; buttonLabel?: string }>) {
  return <TripEnquiryForm title={title} buttonLabel={buttonLabel} className="journey-form" successClassName="journey-form journey-form--success" finalButtonContent={<>{buttonLabel}<ArrowUpRight aria-hidden="true" /></>} />;
}
