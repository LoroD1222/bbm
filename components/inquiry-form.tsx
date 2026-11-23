import { TripEnquiryForm } from "./trip-enquiry-form";

export function InquiryForm({ title = "Plan Your Trip", buttonLabel = "Get Started" }: Readonly<{ title?: string; buttonLabel?: string }>) {
  return <TripEnquiryForm title={title} buttonLabel={buttonLabel} className="inquiry-form" successClassName="form-success" />;
}
