import { useNavigate } from 'react-router-dom';
import './DestinationCard.css';

/**
 * DestinationCard — displays a single destination
 * Supports two visual variants:
 *   'grid'   — vertical card used on Destinations page
 *   'strip'  — tall narrow card used on Home page destination strip
 *
 * Props (passed via props drilling from page → section → card):
 *   destination: {
 *     id, name, region, description, price, duration,
 *     badge, badgeIcon, image, alt
 *   }
 *   variant: 'grid' | 'strip'
 */
function DestinationCard({ destination, variant = 'grid' }) {
  const navigate = useNavigate();
  const {
    name, region, description, price,
    duration, badge, badgeIcon, image, alt,
  } = destination;

  if (variant === 'strip') {
    /* Tall narrow card for the Home page featured row */
    return (
      <div className="dest-card dest-card--strip img-zoom">
        <img src={image} alt={alt} />
        <div className="dest-card__strip-overlay" />
        <div className="dest-card__strip-info">
          <h4 className="dest-card__strip-name">{name}</h4>
          <p className="dest-card__strip-region">{region}</p>
        </div>
      </div>
    );
  }

  /* Default grid card */
  return (
    <div className="dest-card dest-card--grid img-zoom">
      {/* Image */}
      <div className="dest-card__img-wrap">
        <img src={image} alt={alt} />
        <div className="dest-card__price-badge">{price}</div>
      </div>

      {/* Body */}
      <div className="dest-card__body">
        <h3 className="dest-card__name">{name}</h3>
        <p className="dest-card__desc">{description}</p>

        {/* Meta row */}
        <div className="dest-card__meta">
          <div className="dest-card__meta-item">
            <span className="material-symbols-outlined dest-card__meta-icon">schedule</span>
            <span className="dest-card__meta-text">{duration}</span>
          </div>
          <div className="dest-card__meta-item">
            <span className="material-symbols-outlined dest-card__meta-icon">
              {badgeIcon || 'grade'}
            </span>
            <span className="dest-card__meta-text">{badge}</span>
          </div>
        </div>

        <button
          className="btn btn--primary btn--rounded dest-card__cta"
          onClick={() => navigate('/contact')}
        >
          Explore Destination
          <span className="material-symbols-outlined btn__icon">arrow_forward</span>
        </button>
      </div>
    </div>
  );
}

export default DestinationCard;
