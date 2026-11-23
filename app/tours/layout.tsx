import type { Metadata } from "next";
import { DEFAULT_SOCIAL_IMAGE } from "@/lib/site";
import "./tours.css";

export const metadata: Metadata = {
  title: "Tanzania Tours | BBM Safaris",
  description: "Explore tailor-made Tanzania safaris, Kilimanjaro treks, and Zanzibar beach escapes.",
  alternates: { canonical: "/tours" },
  openGraph: { url: "/tours", title: "Tailor-made Tanzania Tours | BBM Safaris", description: "Explore tailor-made Tanzania safaris, Kilimanjaro treks, and Zanzibar beach escapes.", images: [{url: DEFAULT_SOCIAL_IMAGE, width: 1200, height: 630, alt: "Tailor-made Tanzania journeys"}] },
};

export default function ToursLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
