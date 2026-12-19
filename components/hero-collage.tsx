import Image from "next/image";
import { LogoMark } from "./logo-mark";

type CollageImage = { src: string; alt: string };

export function HeroCollage({
  left, center, right, className,
}: Readonly<{ left: CollageImage; center: CollageImage; right: CollageImage; className?: string }>) {
  return (
    <div className={className ? `hero-collage ${className}` : "hero-collage"} data-reveal>
      <div className="hero-collage__left image-frame">
        <Image src={left.src} alt={left.alt} fill loading="eager" sizes="25.75rem" />
      </div>
      <div className="hero-collage__center image-frame">
        <Image src={center.src} alt={center.alt} fill loading="eager" sizes="26.5rem" />
      </div>
      <div className="hero-collage__right image-frame">
        <Image src={right.src} alt={right.alt} fill loading="eager" sizes="27.625rem" />
      </div>
      <div className="hero-collage__logo"><LogoMark eager /></div>
    </div>
  );
}
