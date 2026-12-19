import Image, {type ImageProps} from 'next/image'

export default function SiteImage({alt, quality = 90, ...props}: ImageProps) {
  return <Image {...props} alt={alt} quality={quality} />
}
