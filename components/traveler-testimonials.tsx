import Image from "./site-image";
import { Star } from "lucide-react";
import { GOOGLE_REVIEWS_URL } from "@/lib/site";
import { travelerReviews } from "@/lib/traveler-reviews";

export function TravelerTestimonials({ id }: Readonly<{ id?: string }>) {
  return (
    <section className="section testimonials" id={id} aria-labelledby="reviews-title">
      <div className="shell">
        <div className="center-heading center-heading--dark" data-reveal>
          <p className="yellow-label">Reviews</p>
          <h2 id="reviews-title">What Our Travelers Say</h2>
          <a className="verified" href={GOOGLE_REVIEWS_URL} target="_blank" rel="noreferrer">
            <Image src="/assets/google-icon.svg" alt="" width={24} height={24} aria-hidden="true" />
            Read BBM reviews on Google
          </a>
        </div>
        <div className="review-grid">
          {travelerReviews.map((review, index) => (
            <article className="review-card" key={review.name} data-reveal style={{ transitionDelay: `${index * 75}ms` }}>
              <div className="review-card__image image-frame"><Image src={review.image} alt={review.alt} fill sizes="(max-width: 47.5rem) 88vw, 31vw" /></div>
              <div className="review-card__content">
                <div className="stars" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, star) => <Star key={star} aria-hidden="true" />)}</div>
                <blockquote>“{review.quote}”</blockquote>
                <footer><strong>{review.name}</strong><span>{review.trip}</span></footer>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
