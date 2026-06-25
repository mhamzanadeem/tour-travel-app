import './TestimonialCard.css';

/**
 * TestimonialCard — customer quote card
 * Props (drilled from Home → TestimonialsSection → TestimonialCard):
 *   testimonial: {
 *     id, quote, name, location, tour, avatar, alt
 *   }
 */
function TestimonialCard({ testimonial }) {
  const { quote, name, location, tour, avatar, alt } = testimonial;

  return (
    <div className="tcard">
      {/* Decorative quote mark */}
      <span className="material-symbols-outlined tcard__quote-icon">format_quote</span>

      <p className="tcard__quote">"{quote}"</p>

      <div className="tcard__author">
        <div className="tcard__avatar">
          <img src={avatar} alt={alt} />
        </div>
        <div className="tcard__info">
          <h5 className="tcard__name">{name}</h5>
          <p className="tcard__meta">
            {location} &bull; {tour}
          </p>
        </div>
      </div>
    </div>
  );
}

export default TestimonialCard;
