'use client'

import type {ImageProps} from 'next/image'
import Image from './site-image'
import {useState} from 'react'

type FallbackImageProps = Omit<ImageProps, 'src' | 'onError'> & {
  src: string
  fallbackSrc: string
}

/** Keeps image-led cards complete when a remote Sanity asset is temporarily unavailable. */
export function FallbackImage({src, fallbackSrc, alt, ...props}: Readonly<FallbackImageProps>) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const currentSrc = failedSrc === src ? fallbackSrc : src

  return <Image {...props} src={currentSrc} alt={alt} onError={() => setFailedSrc(src)} />
}
