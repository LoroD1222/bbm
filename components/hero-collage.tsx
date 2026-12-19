import Image from "./site-image";
import { LogoMark } from "./logo-mark";

type CollageImage = { src: string; alt: string };

export function HeroCollage({
  left, center, right, className,
}: Readonly<{ left: CollageImage; center: CollageImage; right: CollageImage; className?: string }>) {
  return (
    <div className={className ? `hero-collage ${className}` : "hero-collage"} data-reveal>
      <div className="hero-collage__left image-frame">
        <Image src={left.src} alt={left.alt} fill loading="eager" quality={95} sizes="(max-width: 38.75rem) 26rem, (max-width: 61.25rem) 38rem, min(46rem, 42vw)" />
      </div>
      <div className="hero-collage__center image-frame">
        <Image src={center.src} alt={center.alt} fill loading="eager" quality={95} sizes="(max-width: 38.75rem) 29rem, (max-width: 61.25rem) 43rem, min(43rem, 40vw)" />
        <div className="hero-collage__logo">
          <LogoMark eager sizes="(max-width: 38.75rem) 7rem, (max-width: 61.25rem) 9.0625rem, min(12.625rem, 11.7vw)" />
        </div>
      </div>
      <div className="hero-collage__right image-frame">
        <Image src={right.src} alt={right.alt} fill loading="eager" quality={95} sizes="(max-width: 38.75rem) 19rem, (max-width: 61.25rem) 28rem, min(28rem, 26vw)" />
      </div>
    </div>
  );
}
