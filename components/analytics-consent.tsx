'use client'

import Script from 'next/script'
import {useEffect, useState} from 'react'

import { ANALYTICS_CONSENT_KEY } from '@/lib/analytics-consent'

type Consent = 'granted' | 'denied' | null

export function AnalyticsConsent({gaId, metaPixelId}: Readonly<{gaId?: string; metaPixelId?: string}>) {
  const [consent, setConsent] = useState<Consent>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const stored = window.localStorage.getItem(ANALYTICS_CONSENT_KEY)
      setConsent(stored === 'granted' || stored === 'denied' ? stored : null)
      setReady(true)
    }, 0)
    return () => window.clearTimeout(timer)
  }, [])

  if (!ready || (!gaId && !metaPixelId)) return null

  const choose = (choice: Exclude<Consent, null>) => {
    window.localStorage.setItem(ANALYTICS_CONSENT_KEY, choice)
    setConsent(choice)
  }

  return (
    <>
      {consent === 'granted' && gaId && <>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`} strategy="afterInteractive" />
        <Script id="bbm-google-analytics" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId.replace(/[^A-Za-z0-9_-]/g, '')}', {anonymize_ip: true});
        `}</Script>
      </>}
      {consent === 'granted' && metaPixelId && <Script id="bbm-meta-pixel" strategy="afterInteractive">{`
        !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
        n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}
        (window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '${metaPixelId.replace(/[^0-9]/g, '')}');fbq('track', 'PageView');
      `}</Script>}
      {consent === null && <section className="analytics-consent" aria-label="Analytics preferences">
        <div><strong>Your privacy choices</strong><p>BBM uses optional analytics to understand which pages help travellers and measure enquiries from ads. Necessary site features work without them.</p></div>
        <div><button type="button" onClick={() => choose('denied')}>Only necessary</button><button type="button" onClick={() => choose('granted')}>Allow analytics</button></div>
      </section>}
    </>
  )
}
