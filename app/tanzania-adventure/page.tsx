import type { Metadata } from "next";
import { TanzaniaAdventure } from "@/components/tanzania-adventure";

export const metadata: Metadata = {
  title: "Tanzania Adventure | BBM Safaris",
  description: "Combine Tanzania safari, Kilimanjaro and Zanzibar into a tailor-made holiday with BBM Safaris.",
  openGraph: {
    title: "One Trip. Two Adventures. Or All Three. | BBM Safaris",
    description: "Choose safari, Kilimanjaro and Zanzibar. Our Arusha team will create your tailor-made Tanzania holiday.",
    images: [{ url: "/assets/figma/reference/hero-left.png", width: 1200, height: 630, alt: "Tanzania safari with BBM Safaris" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "One Trip. Two Adventures. Or All Three.",
    description: "Build a tailor-made Tanzania adventure with BBM Safaris.",
    images: ["/assets/figma/reference/hero-left.png"],
  },
};

export default function TanzaniaAdventurePage() {
  return <TanzaniaAdventure />;
}
