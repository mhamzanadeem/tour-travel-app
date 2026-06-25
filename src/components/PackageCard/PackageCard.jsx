import { useNavigate } from 'react-router-dom';
import './PackageCard.css';

/**
 * PackageCard — displays a tour package
 * Two visual variants:
 *   'horizontal' — used on Packages page (image left, details right)
 *   'vertical'   — used on Home page featured packages section
 *
 * Props (drilled from App → Page → Section → PackageCard):
 *   pkg: {
 *     id, title, category, badge, badgeVariant, location,
 *     price, priceUnit, duration, groupInfo, groupIcon,
 *     image, alt, features, buttonVariant,
 *     // for vertical variant:
 *     rating, reviews, description, difficulty, difficultyIcon
 *   }
 *   variant: 'horizontal' | 'vertical'
 */
function PackageCard({ pkg, variant = 'vertical' }) {
  const navigate = useNavigate();
  const {
    title, badge, badgeVariant, location, price, priceUnit,
    duration, groupInfo, groupIcon, image, alt,
    features, buttonVariant,
    rating, reviews, description, difficulty, difficultyIcon,
  } = pkg;

  if (variant === 'horizontal') {
    return (
      <div className="pkg-card pkg-card--horizontal">
        {/* Image */}
        <div className="pkg-card__img-wrap img-zoom">
          <img src={image} alt={alt} />
          <div className={`pkg-card__badge pkg-card__badge--${badgeVariant}`}>
            {badge}
          </div>
        </div>

        {/* Details */}
        <div className="pkg-card__details">
          <div className="pkg-card__header">
            <div>
              <h3 className="pkg-card__title">{title}</h3>
              <p className="pkg-card__location">
                <span className="material-symbols-outlined pkg-card__location-icon">location_on</span>
                {location}
              </p>
            </div>
            <div className="pkg-card__pricing">
              <span className="pkg-card__price">{price}</span>
              <span className="pkg-card__price-unit">{priceUnit}</span>
            </div>
          </div>

          {/* Duration / group */}
          <div className="pkg-card__meta">
            <div className="pkg-card__meta-item">
              <span className="material-symbols-outlined">schedule</span>
              {duration}
            </div>
            <div className="pkg-card__meta-divider" />
            <div className="pkg-card__meta-item">
              <span className="material-symbols-outlined">{groupIcon}</span>
              {groupInfo}
            </div>
          </div>

          {/* Features */}
          <ul className="pkg-card__features">
            {features.map((f) => (
              <li key={f.label} className="pkg-card__feature">
                <span
                  className="material-symbols-outlined pkg-card__feature-icon"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  {f.icon}
                </span>
                {f.label}
              </li>
            ))}
          </ul>

          <button
            className={`btn btn--${buttonVariant} btn--rounded pkg-card__cta ${buttonVariant === 'secondary' ? 'cta-glow' : ''}`}
            onClick={() => navigate('/contact')}
          >
            Book Now
            <span className="material-symbols-outlined btn__icon">arrow_forward</span>
          </button>
        </div>
      </div>
    );
  }

  /* Vertical card (Home featured packages) */
  return (
    <div className="pkg-card pkg-card--vertical">
      <div className="pkg-card__vert-img img-zoom">
        <img src={image} alt={alt} />
        <div className="pkg-card__vert-price">{price}</div>
      </div>

      <div className="pkg-card__vert-body">
        {rating && (
          <div className="pkg-card__rating">
            <span
              className="material-symbols-outlined pkg-card__star"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              star
            </span>
            <span className="pkg-card__rating-text">
              {rating} ({reviews} reviews)
            </span>
          </div>
        )}

        <h4 className="pkg-card__vert-title">{title}</h4>
        <p className="pkg-card__vert-desc">{description}</p>

        <div className="pkg-card__vert-footer">
          <div className="pkg-card__vert-meta">
            <div className="pkg-card__meta-item">
              <span className="material-symbols-outlined">schedule</span>
              {duration}
            </div>
            <div className="pkg-card__meta-item">
              <span className="material-symbols-outlined">{difficultyIcon}</span>
              {difficulty}
            </div>
          </div>
          <button
            className="pkg-card__details-btn"
            onClick={() => navigate('/packages')}
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}

export default PackageCard;
