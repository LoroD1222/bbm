import type {Metadata} from 'next'
import Link from 'next/link'
import {JourneyFooter} from '@/components/journey-footer'
import {AnalyticsPreferences} from '@/components/analytics-consent'
import styles from '../legal.module.css'

export const metadata: Metadata = {
  title: 'Privacy Policy | BBM Safaris',
  description: 'How BBM Safaris collects, uses and protects information submitted through this website.',
  alternates: {canonical: '/privacy'},
}

export default function PrivacyPage() {
  return <><main className={styles.page}><article className={styles.article}>
    <p className={styles.eyebrow}>Your information</p><h1>Privacy Policy</h1><p className={styles.updated}>Last updated: 23 November 2026</p>
    <section><h2>Who we are</h2><p>BBM Safaris Limited is a Tanzania-based travel company in Arusha. Questions about this policy or your information can be sent to <a href="mailto:info@bbmsafaris.com">info@bbmsafaris.com</a>.</p></section>
    <section><h2>Information we collect</h2><p>When you request a trip, we collect the contact and travel details you choose to provide, such as your name, email address, WhatsApp number, intended dates, group size, budget range and trip preferences. We also receive basic technical information needed to operate and secure the website.</p></section>
    <section><h2>How we use it</h2><ul><li>To respond to your enquiry and prepare a proposed itinerary.</li><li>To arrange services you ask us to book and communicate about your journey.</li><li>To protect the website from spam, abuse and security incidents.</li><li>To understand site use through optional analytics only when you consent.</li></ul></section>
    <section><h2>Sharing and retention</h2><p>To answer or fulfil your request, we share relevant information with service providers, such as accommodation, transport, activity and technology providers. With your analytics consent, we also share enquiry completion events, browser and network information, and Meta cookie identifiers with Meta to measure ad performance. We do not sell personal information. We keep enquiry and booking records only as long as reasonably needed for service, legal, accounting and safety purposes.</p></section>
    <section><h2>Your choices</h2><p>You may ask us to access, correct or delete information we hold about you, subject to legal record-keeping requirements. You can change your optional analytics preference here at any time.</p><AnalyticsPreferences /></section>
    <section><h2>International services and security</h2><p>Some providers may process information outside your country. We use reasonable technical and organisational safeguards, but no internet transmission can be guaranteed completely secure.</p></section>
    <Link className={styles.back} href="/">Return to BBM Safaris</Link>
  </article></main><JourneyFooter /></>
}
