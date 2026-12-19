"use client";

import { ArrowUpRight, Mail, Menu, MessageCircle, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LogoMark } from "./logo-mark";
import styles from "./site-header.module.css";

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
  const planTripHref = isSafariCampaign ? "#quote" : pathname === "/tanzania-adventure" ? "#builder" : "/inquiry";
  const planTripLabel = isSafariCampaign ? "Get a free quote" : "Plan My Tanzania Trip";

  useEffect(() => {
    const close = () => setIsOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  return (
    <header className={`site-header${usesOverlayHeader ? "" : " site-header--solid"} ${isSafariCampaign || pathname === "/inquiry" ? styles.plannerHeader : ""}`}>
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
          {isSafariCampaign && <a href="/inquiry?trip=safari-and-zanzibar" onClick={(event) => {
            const url = new URL(event.currentTarget.href);
            const campaign = new URLSearchParams(window.location.search);
            for (const key of ["utm_source", "utm_medium", "utm_campaign", "fbclid"]) {
              const value = campaign.get(key);
              if (value) url.searchParams.set(key, value);
            }
            event.currentTarget.href = url.href;
            setIsOpen(false);
          }}>Plan your trip</a>}
          <Link className="site-header__mobile-cta" href={planTripHref} onClick={() => setIsOpen(false)}>{planTripLabel}</Link>
        </nav>

        <div className="site-header__contact">
          <a href="mailto:info@bbmsafaris.com"><Mail aria-hidden="true" />info@bbmsafaris.com</a>
          <a href="https://wa.me/255757662052" target="_blank" rel="noreferrer"><MessageCircle aria-hidden="true" />+255 757 662 052</a>
          <Link className="site-header__desktop-cta" href={planTripHref}>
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
