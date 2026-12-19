export const SITE_URL = 'https://www.bbmsafaris.com'

export const GOOGLE_REVIEWS_URL =
  'https://www.google.com/search?q=bbm+safari&lrd=0x183705f4f40797d7:0x7b384d4dfe15f2ca,1'

export const DEFAULT_SOCIAL_IMAGE = '/assets/og/serengeti-elephants.jpg'

export const siteOrganization = {
  '@context': 'https://schema.org',
  '@type': ['TravelAgency', 'LocalBusiness'],
  name: 'BBM Safaris',
  url: SITE_URL,
  logo: `${SITE_URL}/assets/fav-icon-bbm.png`,
  image: `${SITE_URL}${DEFAULT_SOCIAL_IMAGE}`,
  email: 'info@bbmsafaris.com',
  telephone: '+255757662052',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Arusha',
    addressCountry: 'TZ',
  },
  areaServed: {
    '@type': 'Country',
    name: 'Tanzania',
  },
} as const
