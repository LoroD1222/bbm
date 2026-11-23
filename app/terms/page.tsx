import type {Metadata} from 'next'
import Link from 'next/link'
import {JourneyFooter} from '@/components/journey-footer'
import styles from '../legal.module.css'

export const metadata: Metadata = {
  title: 'Website Terms | BBM Safaris',
  description: 'Terms for using the BBM Safaris website and requesting a tailor-made itinerary.',
  alternates: {canonical: '/terms'},
}

export default function TermsPage() {
  return <><main className={styles.page}><article className={styles.article}>
    <p className={styles.eyebrow}>Website terms</p><h1>Terms of Use</h1><p className={styles.updated}>Last updated: 23 November 2026</p>
    <section><h2>Using this website</h2><p>This website provides general destination and sample itinerary information. You may use it for personal trip research and to contact BBM Safaris. You must not misuse the site, interfere with its security, submit unlawful material or attempt unauthorised access.</p></section>
    <section><h2>Sample itineraries and prices</h2><p>Routes, availability, timings, images and starting prices are illustrative until BBM provides a written, personalised quotation. Wildlife, weather, park conditions, permits, accommodation and supplier availability may require changes.</p></section>
    <section><h2>Enquiries are not bookings</h2><p>Submitting an enquiry does not create a booking or payment obligation. A booking becomes binding only under the booking terms supplied with your final proposal and after the required confirmation and payment steps are completed.</p></section>
    <section><h2>Content and third-party services</h2><p>BBM owns or licenses the site content unless stated otherwise. Third-party maps, accommodation, transport and activity services may have their own terms. Links to external websites are provided for convenience and do not place those sites under BBM’s control.</p></section>
    <section><h2>Accuracy and liability</h2><p>We work to keep this website accurate and available, but it may contain errors or be temporarily unavailable. Nothing on this site replaces travel insurance, health advice, visa guidance or a confirmed booking document. Liability is limited to the extent permitted by applicable law.</p></section>
    <section><h2>Contact</h2><p>Questions about these website terms can be sent to <a href="mailto:info@bbmsafaris.com">info@bbmsafaris.com</a>.</p></section>
    <Link className={styles.back} href="/">Return to BBM Safaris</Link>
  </article></main><JourneyFooter /></>
}
