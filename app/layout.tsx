import "@fontsource-variable/urbanist";
import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { PlanTripModal } from "@/components/plan-trip-modal";
import { AnalyticsConsent } from "@/components/analytics-consent";
import { SiteHeader } from "@/components/site-header";
import { DEFAULT_SOCIAL_IMAGE, SITE_URL, siteOrganization } from "@/lib/site";
import "./globals.css";
import "./tanzania-adventure.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "BBM Safaris | Tailor-made Tanzania journeys",
  description:
    "Tailor-made Tanzania safaris, Kilimanjaro climbs, and Zanzibar escapes with BBM Safaris.",
  icons: {
    icon: "/assets/fav-icon-bbm.png",
  },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "BBM Safaris",
    title: "BBM Safaris | Tailor-made Tanzania journeys",
    description: "Tailor-made Tanzania safaris, Kilimanjaro climbs, and Zanzibar escapes with a local Arusha team.",
    url: "/",
    images: [{ url: DEFAULT_SOCIAL_IMAGE, width: 1200, height: 630, alt: "A tailor-made Tanzania journey with BBM Safaris" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "BBM Safaris | Tailor-made Tanzania journeys",
    description: "Tailor-made Tanzania safaris, Kilimanjaro climbs, and Zanzibar escapes with a local Arusha team.",
    images: [DEFAULT_SOCIAL_IMAGE],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteOrganization).replace(/</g, "\\u003c") }} />
        <PlanTripModal><SiteHeader /><div id="main-content" tabIndex={-1}>{children}</div></PlanTripModal>
        <AnalyticsConsent gaId={process.env.NEXT_PUBLIC_GA_ID} metaPixelId={process.env.NEXT_PUBLIC_META_PIXEL_ID} />
        <Analytics />
      </body>
    </html>
  );
}
