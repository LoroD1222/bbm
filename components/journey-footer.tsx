import { Mail, Phone } from "lucide-react";
import Link from "next/link";
import { LogoMark } from "./logo-mark";
import styles from "./journey-footer.module.css";

export function JourneyFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`${styles.shell} ${styles.grid}`}>
        <div className={styles.brand}>
          <LogoMark />
          <p>Based in Arusha, Tanzania. We specialize in tailor-made private tours combining the legendary northern circuit parks, mountain climbing, and idyllic Indian Ocean islands.</p>
        </div>
        <div className={styles.column}><h2>Tours</h2><Link href="/tours">Classic Safari</Link><Link href="/tours">Kilimanjaro Routes</Link><Link href="/tours">Zanzibar Getaway</Link><Link href="/#contact">Custom Itineraries</Link></div>
        <div className={styles.column}><h2>Destinations</h2><Link href="/destinations/serengeti-national-park">Serengeti</Link><Link href="/destinations/ngorongoro-crater">Ngorongoro Crater</Link><Link href="/destinations/kilimanjaro-national-park">Mount Kilimanjaro</Link><Link href="/destinations/zanzibar-island">Zanzibar &amp; Stone Town</Link></div>
        <div className={styles.column}><h2>Contact Us</h2><a href="mailto:info@bbmsafaris.com"><Mail aria-hidden="true" />info@bbmsafaris.com</a><a href="https://wa.me/255757662052" target="_blank" rel="noreferrer"><Phone aria-hidden="true" />+255 757 662 052</a><p>Arusha, Tanzania — Gateway to Safari</p></div>
      </div>
      <div className={`${styles.shell} ${styles.bottom}`}><span>© 2026 BBM Safaris Limited. All rights reserved. Registered Operator in Tanzania.</span><nav aria-label="Social media"><a href="#top">Facebook</a><a href="#top">Instagram</a><a href="https://www.google.com/search?q=bbm+safari&lrd=0x183705f4f40797d7:0x7b384d4dfe15f2ca,1" target="_blank" rel="noreferrer">Google Reviews</a></nav></div>
    </footer>
  );
}
