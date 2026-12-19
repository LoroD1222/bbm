import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { journeyCardFallback } from "@/lib/journey-card-images";
import type { Journey } from "@/lib/journeys";
import { tripTypeLabel } from "@/lib/trip-options";
import { FallbackImage } from "./fallback-image";
import { TripTypeIcon } from "./trip-type-icon";

type FeaturedTour = Pick<Journey, "slug" | "title" | "image" | "category" | "duration" | "price">;

export function FeaturedTourCard({ tour, priority = false }: Readonly<{ tour: FeaturedTour; priority?: boolean }>) {
  const fallback = journeyCardFallback(tour);
  return <Link className="tour-card" href={`/tours/${tour.slug}`} aria-label={`View ${tour.title}`}>
    <div className="tour-card__image">
      <FallbackImage src={tour.image || fallback} fallbackSrc={fallback} alt="" fill priority={priority} sizes="(max-width: 47.5rem) 92vw, (max-width: 90rem) 31vw, 30rem" />
      <span><TripTypeIcon tripType={tour.category} aria-hidden="true" />{tripTypeLabel[tour.category]}</span>
    </div>
    <div className="tour-card__body">
      <p><CalendarDays aria-hidden="true" />{tour.duration}</p>
      <h3>{tour.title}</h3>
      {tour.price && <strong><span>From</span>{' '}{tour.price}</strong>}
    </div>
  </Link>;
}
