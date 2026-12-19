'use client'

import {useEffect, useRef, useState, type FormEvent, type MouseEvent} from 'react'
import {ArrowUpRight} from 'lucide-react'
import {ArrowLink} from '@/components/arrow-link'
import {hasAnalyticsConsent} from '@/lib/analytics-consent'
import styles from './campaign.module.css'

function trackWhatsApp(event: MouseEvent<HTMLAnchorElement>) {
  if (hasAnalyticsConsent()) window.fbq?.('trackCustom', 'WhatsAppClick', {content_name: event.currentTarget.dataset.trip})
}

export function WhatsAppLink({href, title, cta}: Readonly<{href: string; title: string; cta?: 'primary' | 'secondary'}>) {
  const className = cta === 'secondary' ? 'cta-link cta-link--secondary' : cta ? 'cta-link' : 'underlined-link'

  return <a href={href} target="_blank" rel="noopener noreferrer" className={cta ? `${className} ${styles.whatsappButton}` : className} data-trip={title} onClick={trackWhatsApp}>
    {cta && <span className={styles.whatsappMark} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="currentColor" focusable="false">
        <path d="M20.52 3.45A11.83 11.83 0 0 0 12.07 0C5.5 0 .15 5.34.15 11.91c0 2.1.55 4.15 1.6 5.96L.05 24l6.32-1.66a11.9 11.9 0 0 0 5.7 1.45h.01c6.57 0 11.92-5.34 11.92-11.91 0-3.18-1.24-6.17-3.48-8.43ZM12.08 21.8a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.75.98 1-3.65-.24-.38a9.87 9.87 0 0 1-1.52-5.25C2.17 6.45 6.61 2 12.08 2c2.64 0 5.13 1.03 7 2.9a9.86 9.86 0 0 1 2.9 7c0 5.46-4.44 9.9-9.9 9.9Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.08c.15.2 2.09 3.19 5.07 4.48.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.56-.35Z" />
      </svg>
    </span>}
    <span>WhatsApp BBM</span>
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
