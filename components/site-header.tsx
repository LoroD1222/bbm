"use client";

import { ArrowUpRight, Mail, Menu, MessageCircle, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LogoMark } from "./logo-mark";

const links = [
  { href: "/tours", label: "Tours" },
  { href: "/destinations", label: "Destinations" },
  { href: "/#about", label: "About us" },
] as const;

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const isSafariCampaign = pathname === "/safari-and-zanzibar";
  const usesOverlayHeader = pathname === "/" || pathname.startsWith("/tours/");
  const planTripHref = isSafariCampaign ? "#quote" : pathname === "/tanzania-adventure" ? "#builder" : "/#contact";
  const planTripLabel = isSafariCampaign ? "Get a free quote" : "Plan My Tanzania Trip";

  useEffect(() => {
    const close = () => setIsOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  return (
    <header className={`site-header${usesOverlayHeader ? "" : " site-header--solid"}`}>
      <div className="shell site-header__inner">
        <Link className="site-header__logo" href="/" aria-label="BBM Safaris home" onClick={() => setIsOpen(false)}>
          <LogoMark compact />
        </Link>

        <nav id="primary-navigation" className={`site-header__nav${isOpen ? " is-open" : ""}`} aria-label="Primary navigation">
          {links.map((link) => {
            const isCurrent = link.href === "/tours"
              ? pathname.startsWith("/tours")
              : link.href === "/destinations"
                ? pathname.startsWith("/destinations")
                : false;

            return <Link key={link.href} href={link.href} aria-current={isCurrent ? "page" : undefined} onClick={() => setIsOpen(false)}>{link.label}</Link>;
          })}
          <Link className="site-header__mobile-cta" href={planTripHref} data-plan-trip={isSafariCampaign ? undefined : true} onClick={() => setIsOpen(false)}>{planTripLabel}</Link>
        </nav>

        <div className="site-header__contact">
          <a href="mailto:info@bbmsafaris.com"><Mail aria-hidden="true" />info@bbmsafaris.com</a>
          <a href="https://wa.me/255757662052" target="_blank" rel="noreferrer"><MessageCircle aria-hidden="true" />+255 757 662 052</a>
          <Link className="site-header__desktop-cta" href={planTripHref} data-plan-trip={isSafariCampaign ? undefined : true}>
            <span>{planTripLabel}</span>
            <span aria-hidden="true"><ArrowUpRight /></span>
          </Link>
        </div>

        <button className="site-header__menu" type="button" aria-controls="primary-navigation" aria-expanded={isOpen} aria-label={isOpen ? "Close navigation" : "Open navigation"} onClick={() => setIsOpen((current) => !current)}>
          {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}
