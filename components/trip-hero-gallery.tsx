'use client'

import {ChevronLeft, ChevronRight, Maximize2, X} from 'lucide-react'
import {useEffect, useId, useRef, useState} from 'react'
import {FallbackImage} from './fallback-image'
import './gallery-lightbox.css'

export type TripHeroGalleryItem = {
  src: string
  fallbackSrc: string
  alt: string
}

export function TripHeroGallery({items, variant = 'panel'}: Readonly<{items: readonly TripHeroGalleryItem[]; variant?: 'background' | 'panel'}>) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isExpanded, setIsExpanded] = useState(false)
  const captionId = useId()
  const closeButtonRef = useRef<HTMLButtonElement | null>(null)
  const dialogRef = useRef<HTMLDivElement | null>(null)
  const expandButtonRef = useRef<HTMLButtonElement | null>(null)
  const activeItem = items[activeIndex]
  const hasMultipleImages = items.length > 1
  const isBackground = variant === 'background'

  const showPrevious = () => setActiveIndex((index) => (index - 1 + items.length) % items.length)
  const showNext = () => setActiveIndex((index) => (index + 1) % items.length)

  useEffect(() => {
    if (!isExpanded) return

    const previousOverflow = document.body.style.overflow
    const expandButton = expandButtonRef.current
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setIsExpanded(false)
      } else if (event.key === 'ArrowLeft' && hasMultipleImages) {
        event.preventDefault()
        setActiveIndex((index) => (index - 1 + items.length) % items.length)
      } else if (event.key === 'ArrowRight' && hasMultipleImages) {
        event.preventDefault()
        setActiveIndex((index) => (index + 1) % items.length)
      } else if (event.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLButtonElement>('button:not([disabled])'))
        const first = focusable[0]
        const last = focusable.at(-1)
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last?.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first?.focus()
        }
      }
    }

    document.body.style.overflow = 'hidden'
    window.setTimeout(() => closeButtonRef.current?.focus(), 0)
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
      expandButton?.focus()
    }
  }, [hasMultipleImages, isExpanded, items.length])

  if (!activeItem) return null

  return (
    <>
      <div className={`${isBackground ? 'detail-hero__background-gallery' : 'detail-hero__image'} detail-media-slot`} data-reveal={isBackground ? undefined : true} aria-roledescription="carousel" aria-label="Trip photo gallery">
        <div className="detail-hero__slide" aria-live="polite">
          <FallbackImage
            key={activeItem.src}
            src={activeItem.src}
            fallbackSrc={activeItem.fallbackSrc}
            alt={activeItem.alt}
            fill
            sizes={isBackground ? '100vw' : '(max-width: 42.5rem) calc(100vw - 2rem), 43rem'}
            priority={activeIndex === 0}
            quality={90}
          />
        </div>

        <button
          ref={expandButtonRef}
          className="detail-hero__expand"
          type="button"
          onClick={() => setIsExpanded(true)}
          aria-label={`View ${activeItem.alt || 'trip image'} fullscreen`}
        >
          <Maximize2 aria-hidden="true" />
        </button>

        {hasMultipleImages && (
          <div className="detail-hero__carousel-controls" aria-label="Trip gallery controls">
            <button type="button" onClick={showPrevious} aria-label="Previous trip image"><ChevronLeft aria-hidden="true" /></button>
            <span aria-live="polite">{activeIndex + 1} / {items.length}</span>
            <button type="button" onClick={showNext} aria-label="Next trip image"><ChevronRight aria-hidden="true" /></button>
          </div>
        )}
      </div>

      {isExpanded && (
        <div className="gallery-lightbox" role="presentation" onMouseDown={() => setIsExpanded(false)}>
          <div ref={dialogRef} className="gallery-lightbox__panel" role="dialog" aria-modal="true" aria-labelledby={captionId} onMouseDown={(event) => event.stopPropagation()}>
            <button ref={closeButtonRef} className="gallery-lightbox__close" type="button" onClick={() => setIsExpanded(false)} aria-label="Close fullscreen gallery"><X aria-hidden="true" /></button>
            {hasMultipleImages && <button className="gallery-lightbox__nav gallery-lightbox__nav--prev" type="button" onClick={showPrevious} aria-label="Previous trip image"><ChevronLeft aria-hidden="true" /></button>}
            <div className="gallery-lightbox__image"><FallbackImage key={`expanded-${activeItem.src}`} src={activeItem.src} fallbackSrc={activeItem.fallbackSrc} alt={activeItem.alt} fill sizes="90vw" priority quality={90} /></div>
            {hasMultipleImages && <button className="gallery-lightbox__nav gallery-lightbox__nav--next" type="button" onClick={showNext} aria-label="Next trip image"><ChevronRight aria-hidden="true" /></button>}
            <p id={captionId} aria-live="polite">{activeItem.alt}<span>{activeIndex + 1} / {items.length}</span></p>
          </div>
        </div>
      )}
    </>
  )
}
