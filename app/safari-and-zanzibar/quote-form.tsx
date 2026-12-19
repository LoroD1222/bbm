'use client'

import {useEffect, useRef, useState, useSyncExternalStore, type FormEvent, type MouseEvent} from 'react'
import {ArrowLeft, ArrowRight, ArrowUpRight, MessageCircle} from 'lucide-react'
import {ArrowLink} from '@/components/arrow-link'
import {hasAnalyticsConsent} from '@/lib/analytics-consent'
import styles from './campaign.module.css'

const subscribeToHydration = () => () => {}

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
  const [step, setStep] = useState<'trip' | 'contact'>('trip')

  const quoteRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const focusHeading = useRef(false)
  const [showDock, setShowDock] = useState(false)
  const isContactStep = step === 'contact'
  const canSubmit = useSyncExternalStore(subscribeToHydration, () => true, () => false)

  useEffect(() => {
    if (!focusHeading.current) return
    focusHeading.current = false
    headingRef.current?.focus()
  }, [step, status])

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

  function changeStep(nextStep: 'trip' | 'contact') {
    focusHeading.current = true
    setStatus('idle')
    setStep(nextStep)
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    const form = event.currentTarget
    const invalidField = form.querySelector<HTMLInputElement | HTMLTextAreaElement>('fieldset:not([hidden]) :invalid')
    if (invalidField) {
      invalidField.reportValidity()
      return
    }
    if (!isContactStep) {
      changeStep('contact')
      return
    }

    const values = Object.fromEntries(new FormData(form))
    const query = new URLSearchParams(window.location.search)
    const attribution = Object.fromEntries(['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'utm_id', 'fbclid'].map((key) => [key, query.get(key) ?? '']))
    const analyticsConsent = hasAnalyticsConsent()
    setStatus('sending')

    let metaEventId: string | undefined
    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          values: {
            ...values,
            adults: String(Number(values.adults)),
            children: String(Number(values.children)),
            contactConsent: values.contactConsent === 'on',
            tripInterest: title,
            duration,
          },
          source: 'safari-and-zanzibar',
          pageTitle: title,
          analyticsConsent,
          attribution: {...attribution, landingPageUrl: window.location.href},
        }),
      })
      if (!response.ok) throw new Error('Enquiry failed')
      const result = await response.json()
      metaEventId = result.metaEventId
    } catch {
      setStatus('error')
      return
    }

    focusHeading.current = true
    setStatus('sent')
    if (metaEventId && analyticsConsent) {
      window.fbq?.('track', 'Lead', {content_name: title}, {eventID: metaEventId})
    }
  }

  return <><section ref={quoteRef} className={`inquiry-form ${styles.quote}`} id="quote" aria-labelledby="quote-title">
    <h2 id="quote-title">Get a free quote</h2>
    <p>{title}</p>
    {status === 'sent' ? <div className={styles.quoteSuccess} role="status">
      <h3 ref={headingRef} tabIndex={-1}>Your request is in.</h3>
      <p>Our Arusha team will get in touch to discuss your dates and prepare a quote.</p>
      <button className="text-button" type="button" onClick={() => changeStep('trip')}>Send another enquiry</button>
      <p><WhatsAppLink href={whatsapp} title={title} /></p>
    </div> : <form method="post" onSubmit={submit} className={styles.form} noValidate>
      <div className={styles.quoteProgress}>
        <span>Step {isContactStep ? 2 : 1} of 2</span>
        <progress aria-label="Quote form progress" max={2} value={isContactStep ? 2 : 1} />
      </div>
      <fieldset className={styles.quoteStep} hidden={isContactStep} aria-labelledby="quote-trip-step">
        <h3 id="quote-trip-step" ref={isContactStep ? null : headingRef} tabIndex={-1}>Your trip</h3>
        <div className={styles.fields}>
          <label>Adults<input name="adults" type="number" min="1" max="99" defaultValue="2" required /></label>
          <label>Children<input name="children" type="number" min="0" max="99" defaultValue="0" required /></label>
        </div>
        <label>Preferred travel date <small>(optional)</small><input name="travelDate" type="date" /></label>
        <details>
          <summary>Add trip notes (optional)</summary>
          <label>Trip notes<textarea name="requests" rows={3} maxLength={2000} /></label>
        </details>
      </fieldset>
      <fieldset className={styles.quoteStep} hidden={!isContactStep} disabled={status === 'sending'} aria-labelledby="quote-contact-step">
        <h3 id="quote-contact-step" ref={isContactStep ? headingRef : null} tabIndex={-1}>Your contact details</h3>
        <label>Full name<input name="name" autoComplete="name" maxLength={150} pattern={String.raw`.*\S.*`} required /></label>
        <label>Email address<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
        <label>WhatsApp number <small>(optional)</small><input name="whatsapp" type="tel" autoComplete="tel" maxLength={32} pattern={String.raw`\+?[0-9\s\(\)\-]{7,}`} title="Use digits, spaces, parentheses or hyphens, with an optional leading +" /></label>
        <label className={styles.consent}><input name="contactConsent" type="checkbox" required /> BBM Safaris may contact me about this enquiry.</label>
      </fieldset>
      <label hidden>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <div className={styles.quoteActions}>
        {isContactStep && <button className={styles.quoteBack} type="button" onClick={() => changeStep('trip')} disabled={status === 'sending'}>
          <ArrowLeft aria-hidden="true" /> Back
        </button>}
        <button type="submit" className="inquiry-form__submit" disabled={!canSubmit || status === 'sending'}>
          {isContactStep ? <>{status === 'sending' ? 'Sending…' : 'Request my quote'} <ArrowUpRight aria-hidden="true" /></> : <>Continue <ArrowRight aria-hidden="true" /></>}
        </button>
      </div>
      {status === 'error' && <p role="alert">We couldn’t send your request. Try again or <WhatsAppLink href={whatsapp} title={title} />.</p>}
    </form>}
  </section>
  {showDock && <nav className={styles.dock} aria-label="Trip enquiry shortcuts">
    <ArrowLink href="#quote">Plan My Trip</ArrowLink>
    <WhatsAppLink href={whatsapp} title={title} />
  </nav>}
  </>
}
