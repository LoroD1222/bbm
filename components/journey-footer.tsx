import { Mail, Phone } from "lucide-react";
import Link from "next/link";
import { LogoMark } from "./logo-mark";
import styles from "./journey-footer.module.css";
import { GOOGLE_REVIEWS_URL } from "@/lib/site";

export function JourneyFooter({revealOnScroll = false}: Readonly<{revealOnScroll?: boolean}>) {
  return (
    <footer className={styles.footer}>
      <div className={`${styles.shell} ${styles.grid}`} data-reveal={revealOnScroll ? '' : undefined}>
        <div className={styles.brand}>
          <LogoMark />
          <p>Based in Arusha, Tanzania. We specialize in tailor-made private tours combining the legendary northern circuit parks, mountain climbing, and idyllic Indian Ocean islands.</p>
        </div>
        <div className={styles.column}><h2>Tours</h2><Link href="/tours">Classic Safari</Link><Link href="/tours">Kilimanjaro Routes</Link><Link href="/tours">Zanzibar Getaway</Link><Link href="/#contact">Custom Itineraries</Link></div>
        <div className={styles.column}><h2>Destinations</h2><Link href="/destinations/serengeti-national-park">Serengeti</Link><Link href="/destinations/ngorongoro-crater">Ngorongoro Crater</Link><Link href="/destinations/kilimanjaro-national-park">Mount Kilimanjaro</Link><Link href="/destinations/zanzibar-island">Zanzibar &amp; Stone Town</Link></div>
        <div className={styles.column}><h2>Contact Us</h2><a href="mailto:info@bbmsafaris.com"><Mail aria-hidden="true" />info@bbmsafaris.com</a><a href="https://wa.me/255757662052" target="_blank" rel="noreferrer"><Phone aria-hidden="true" />+255 757 662 052</a><p>Arusha, Tanzania — Gateway to Safari</p></div>
      </div>
      <div className={`${styles.shell} ${styles.bottom}`}>
        <div className={styles.meta}>
          <span>© 2026 BBM Safaris Limited. All rights reserved. Based in Arusha, Tanzania.</span>
          <a className={styles.credit} href="https://www.safaridigital.co.tz/" target="_blank" rel="noopener noreferrer" aria-label="Website by Safari Digital">
            <span>Website by</span>
            <span className={styles.safariMark} aria-hidden="true" />
          </a>
        </div>
        <nav aria-label="Legal and reviews"><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noreferrer">Google Reviews</a></nav>
      </div>
    </footer>
  );
}
