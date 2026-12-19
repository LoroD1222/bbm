'use client'

import {useEffect, useRef, useState, type FormEvent, type MouseEvent} from 'react'
import {ArrowUpRight, MessageCircle} from 'lucide-react'
import {ArrowLink} from '@/components/arrow-link'
import {hasAnalyticsConsent} from '@/lib/analytics-consent'
import styles from './campaign.module.css'

function trackWhatsApp(event: MouseEvent<HTMLAnchorElement>) {
  if (hasAnalyticsConsent()) window.fbq?.('trackCustom', 'WhatsAppClick', {content_name: event.currentTarget.dataset.trip})
}

export function WhatsAppLink({href, title, cta}: Readonly<{href: string; title: string; cta?: 'primary' | 'secondary'}>) {
  const className = cta === 'secondary' ? 'cta-link cta-link--secondary' : cta ? 'cta-link' : 'underlined-link'

  return <a href={href} target="_blank" rel="noopener noreferrer" className={className} data-trip={title} onClick={trackWhatsApp}>
    <span>WhatsApp BBM</span>
    {cta && <span className="cta-link__icon" aria-hidden="true"><MessageCircle /></span>}
  </a>
}

export function QuoteForm({title, duration, whatsapp}: Readonly<{title: string; duration: string; whatsapp: string}>) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const quoteRef = useRef<HTMLElement>(null)
  const [showDock, setShowDock] = useState(false)

  useEffect(() => {
    const quote = quoteRef.current
    if (!quote) return
    const footer = quote.closest('main')?.querySelector(':scope > footer')
    const visible = new Set<Element>()
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target)
        else visible.delete(entry.target)
      }
      setShowDock(visible.size === 0)
    })
    if (footer) observer.observe(footer)
    observer.observe(quote)
    return () => observer.disconnect()
  }, [])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    const values = Object.fromEntries(new FormData(event.currentTarget))
    const query = new URLSearchParams(window.location.search)
    const attribution = Object.fromEntries(['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'utm_id', 'fbclid'].map((key) => [key, query.get(key) ?? '']))
    const analyticsConsent = hasAnalyticsConsent()
    setStatus('sending')

    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          values: {...values, contactConsent: values.contactConsent === 'on', tripInterest: title, duration},
          source: 'safari-and-zanzibar',
          pageTitle: title,
          analyticsConsent,
          attribution: {...attribution, landingPageUrl: window.location.href},
        }),
      })
      if (!response.ok) throw new Error('Enquiry failed')
      const {metaEventId} = await response.json()
      setStatus('sent')
      if (metaEventId && analyticsConsent) window.fbq?.('track', 'Lead', {content_name: title}, {eventID: metaEventId})
    } catch {
      setStatus('error')
    }
  }

  return <><section ref={quoteRef} className={`inquiry-form ${styles.quote}`} id="quote" aria-labelledby="quote-title">
    <h2 id="quote-title">Get a free quote</h2>
    <p>{title}</p>
    {status === 'sent' ? <div role="status">
      <strong>Your request is in.</strong>
      <p>Our Arusha team will get in touch to discuss your dates and prepare a quote.</p>
      <button className="text-button" type="button" onClick={() => setStatus('idle')}>Send another enquiry</button>
      <p><WhatsAppLink href={whatsapp} title={title} /></p>
    </div> : <form onSubmit={submit} className={styles.form}>
      <label>Full name<input name="name" autoComplete="name" maxLength={150} required /></label>
      <label>Email address<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
      <div className={styles.fields}>
        <label>Adults<input name="adults" type="number" min="1" max="99" defaultValue="2" required /></label>
        <label>Children<input name="children" type="number" min="0" max="99" defaultValue="0" required /></label>
      </div>
      <label>Preferred travel date <span>(optional)</span><input name="travelDate" type="date" /></label>
      <details>
        <summary>Add a WhatsApp number or trip notes</summary>
        <label>WhatsApp number<input name="whatsapp" type="tel" autoComplete="tel" maxLength={32} /></label>
        <label>Trip notes<textarea name="requests" rows={3} maxLength={2000} /></label>
      </details>
      <label hidden>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <label className={styles.consent}><input name="contactConsent" type="checkbox" required /> BBM Safaris may contact me about this enquiry.</label>
      <button type="submit" className="inquiry-form__submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Request my quote'} <ArrowUpRight aria-hidden="true" /></button>
      {status === 'error' && <p role="alert">We couldn’t send your request. Try again or <WhatsAppLink href={whatsapp} title={title} />.</p>}
      <a className={styles.privacy} href="/privacy">Privacy policy</a>
    </form>}
  </section>
  {showDock && <nav className={styles.dock} aria-label="Trip enquiry shortcuts">
    <ArrowLink href="#quote">Plan My Trip</ArrowLink>
    <WhatsAppLink href={whatsapp} title={title} />
  </nav>}
  </>
}
