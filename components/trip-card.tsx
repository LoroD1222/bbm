import "./trip-card.css";
import { ArrowUpRight, Clock3 } from "lucide-react";
import Link from "next/link";
import {journeyCardFallback} from "@/lib/journey-card-images";
import type { Journey } from "@/lib/journeys";
import {tripTypeLabel} from "@/lib/trip-options";
import {FallbackImage} from "./fallback-image";
import {TripTypeIcon} from "./trip-type-icon";

export function TripCard({ journey, priority = false }: Readonly<{ journey: Journey; priority?: boolean }>) {
  const href = `/tours/${journey.slug}`;
  const fallbackImage = journeyCardFallback(journey);
  const image = journey.image || fallbackImage;
  return (
    <article className="trip-card" data-reveal>
      <Link className="trip-card__image" href={href} aria-label={`View ${journey.title}`}>
        <FallbackImage src={image} fallbackSrc={fallbackImage} alt="" fill sizes="(max-width: 42.5rem) 92vw, (max-width: 63.75rem) 46vw, 30vw" priority={priority} />
        <span className="trip-card__category"><TripTypeIcon tripType={journey.category} aria-hidden="true" />{tripTypeLabel[journey.category]}</span>
        {journey.tag && <span className="trip-card__tag">{journey.tag}</span>}
      </Link>
      <div className="trip-card__body">
        <p className="trip-card__duration"><Clock3 aria-hidden="true" />{journey.duration}</p>
        <div><h3>{journey.title}</h3><p>{journey.description}</p></div>
        <footer><span><small>From</small><strong>{journey.price}</strong></span><Link href={href}>View Trip <ArrowUpRight aria-hidden="true" /></Link></footer>
      </div>
    </article>
  );
}
