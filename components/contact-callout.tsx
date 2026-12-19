import Image from './site-image'
import type {ReactNode} from 'react'
import {ArrowLink} from './arrow-link'

export function ContactCallout({
  id, className, label, title, description, image, imageAlt, href, buttonLabel, showLogo = true,
}: Readonly<{
  id?: string
  className?: string
  label: string
  title: ReactNode
  description: ReactNode
  image: string
  imageAlt: string
  href: string
  buttonLabel: string
  showLogo?: boolean
}>) {
  return <section className={className ? `contact ${className}` : 'contact'} id={id}>
    <div className="contact__layout">
      <div className="contact__content" data-reveal>
        <p className="section-label">{label}</p>
        <h2>{title}</h2>
        <p>{description}</p>
        <ArrowLink href={href}>{buttonLabel}</ArrowLink>
      </div>
      <div className="contact__visual" data-reveal>
        <Image src={image} alt={imageAlt} fill sizes="(max-width: 56.25rem) 100vw, 53rem" />
        {showLogo && <div className="contact__logo">
          <Image src="/assets/figma/reference/contact-logo.png" alt="BBM Tours Company Limited" fill sizes="25rem" />
        </div>}
      </div>
    </div>
  </section>
}
