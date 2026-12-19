'use client'

import {useEffect, useRef, useState, useSyncExternalStore, type FormEvent, type MouseEvent} from 'react'
import {createPortal} from 'react-dom'
import {ArrowLeft, ArrowRight, ArrowUpRight} from 'lucide-react'
import {ArrowLink} from '@/components/arrow-link'
import {hasAnalyticsConsent} from '@/lib/analytics-consent'
import styles from './campaign.module.css'

const subscribeToHydration = () => () => {}

function trackWhatsApp(event: MouseEvent<HTMLAnchorElement>) {
  if (hasAnalyticsConsent()) window.fbq?.('trackCustom', 'WhatsAppClick', {content_name: event.currentTarget.dataset.trip})
}

export function WhatsAppLink({href, title, cta}: Readonly<{href: string; title: string; cta?: 'primary' | 'secondary'}>) {
  const className = cta
    ? `cta-link ${styles.whatsappCta}${cta === 'secondary' ? ' cta-link--secondary' : ''}`
    : 'underlined-link'

  return <a href={href} target="_blank" rel="noopener noreferrer" className={className} data-trip={title} onClick={trackWhatsApp}>
    <span>WhatsApp BBM</span>
    {cta && <span className="cta-link__icon" aria-hidden="true">
      {/* WhatsApp by PrimeFaces, via SVG Repo. MIT.
          https://www.svgrepo.com/svg/506628/whatsapp/
          https://www.primefaces.org/diamond/icons.xhtml
          https://www.svgrepo.com/page/licensing/#MIT */}
      <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
        <path d="M17.6 6.31999C16.8669 5.58141 15.9943 4.99596 15.033 4.59767C14.0716 4.19938 13.0406 3.99622 12 3.99999C10.6089 4.00135 9.24248 4.36819 8.03771 5.06377C6.83294 5.75935 5.83208 6.75926 5.13534 7.96335C4.4386 9.16745 4.07046 10.5335 4.06776 11.9246C4.06507 13.3158 4.42793 14.6832 5.12 15.89L4 20L8.2 18.9C9.35975 19.5452 10.6629 19.8891 11.99 19.9C14.0997 19.9001 16.124 19.0668 17.6222 17.5816C19.1205 16.0965 19.9715 14.0796 19.99 11.97C19.983 10.9173 19.7682 9.87634 19.3581 8.9068C18.948 7.93725 18.3505 7.05819 17.6 6.31999ZM12 18.53C10.8177 18.5308 9.65701 18.213 8.64 17.61L8.4 17.46L5.91 18.12L6.57 15.69L6.41 15.44C5.55925 14.0667 5.24174 12.429 5.51762 10.8372C5.7935 9.24545 6.64361 7.81015 7.9069 6.80322C9.1702 5.79628 10.7589 5.28765 12.3721 5.37368C13.9853 5.4597 15.511 6.13441 16.66 7.26999C17.916 8.49818 18.635 10.1735 18.66 11.93C18.6442 13.6859 17.9355 15.3645 16.6882 16.6006C15.441 17.8366 13.756 18.5301 12 18.53ZM15.61 13.59C15.41 13.49 14.44 13.01 14.26 12.95C14.08 12.89 13.94 12.85 13.81 13.05C13.6144 13.3181 13.404 13.5751 13.18 13.82C13.07 13.96 12.95 13.97 12.75 13.82C11.6097 13.3694 10.6597 12.5394 10.06 11.47C9.85 11.12 10.26 11.14 10.64 10.39C10.6681 10.3359 10.6827 10.2759 10.6827 10.215C10.6827 10.1541 10.6681 10.0941 10.64 10.04C10.64 9.93999 10.19 8.95999 10.03 8.56999C9.87 8.17999 9.71 8.23999 9.58 8.22999H9.19C9.08895 8.23154 8.9894 8.25465 8.898 8.29776C8.8066 8.34087 8.72546 8.403 8.66 8.47999C8.43562 8.69817 8.26061 8.96191 8.14676 9.25343C8.03291 9.54495 7.98287 9.85749 8 10.17C8.0627 10.9181 8.34443 11.6311 8.81 12.22C9.6622 13.4958 10.8301 14.5293 12.2 15.22C12.9185 15.6394 13.7535 15.8148 14.58 15.72C14.8552 15.6654 15.1159 15.5535 15.345 15.3915C15.5742 15.2296 15.7667 15.0212 15.91 14.78C16.0428 14.4856 16.0846 14.1583 16.03 13.84C15.94 13.74 15.81 13.69 15.61 13.59Z" />
      </svg>
    </span>}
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

  return <><section ref={quoteRef} className={`inquiry-form ${styles.quote}`} id="quote" aria-labelledby="quote-title" tabIndex={-1}>
    <h2 id="quote-title">Request a trip quote</h2>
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
        <label>Trip notes <small>(optional)</small><textarea name="requests" rows={3} maxLength={2000} /></label>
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
  {showDock && createPortal(<nav className={styles.dock} aria-label="Trip enquiry shortcuts">
    <ArrowLink href="#quote">Plan My Trip</ArrowLink>
    <WhatsAppLink href={whatsapp} title={title} />
  </nav>, document.body)}
  </>
}
