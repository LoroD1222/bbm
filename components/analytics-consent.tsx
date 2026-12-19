'use client'

import Script from 'next/script'
import {useSyncExternalStore} from 'react'
import {ANALYTICS_CONSENT_KEY, hasAnalyticsConsent} from '@/lib/analytics-consent'

function subscribe(onChange: () => void) {
  window.addEventListener('storage', onChange)
  return () => window.removeEventListener('storage', onChange)
}

function useAnalyticsEnabled() {
  return useSyncExternalStore(subscribe, hasAnalyticsConsent, () => false)
}

export function AnalyticsPreferences() {
  const enabled = useAnalyticsEnabled()

  return <label>
    <input type="checkbox" checked={enabled} onChange={(event) => {
      window.localStorage.setItem(ANALYTICS_CONSENT_KEY, event.target.checked ? 'granted' : 'denied')
      window.location.reload()
    }} /> Allow optional analytics on this browser
  </label>
}

export function AnalyticsConsent({gaId, metaPixelId}: Readonly<{gaId?: string; metaPixelId?: string}>) {
  const enabled = useAnalyticsEnabled()
  if (!enabled) return null

  return (
    <>
      {gaId && <>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`} strategy="afterInteractive" />
        <Script id="bbm-google-analytics" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId.replace(/[^A-Za-z0-9_-]/g, '')}', {anonymize_ip: true});
        `}</Script>
      </>}
      {metaPixelId && <Script id="bbm-meta-pixel" strategy="afterInteractive">{`
        !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
        n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}
        (window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '${metaPixelId.replace(/[^0-9]/g, '')}');fbq('track', 'PageView');
      `}</Script>}
    </>
  )
}
