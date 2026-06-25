import { useNavigate } from 'react-router-dom';
import Button from '../Button/Button';
import './Hero.css';

/**
 * Hero — full-viewport hero section
 * Props:
 *   title:       string
 *   subtitle:    string
 *   image:       string  — background image URL
 *   imageAlt:    string
 *   eyebrow:     string  — optional small pill label above title
 *   primaryCta:  { label, path }
 *   secondaryCta:{ label, path }
 *   overlay:     'gradient-bottom' | 'gradient-right' | 'dark'
 *   height:      string  — CSS height value
 *   children:    node    — optional slot for search bar etc.
 */
function Hero({
  title,
  subtitle,
  image,
  imageAlt = 'Hero background',
  eyebrow,
  primaryCta,
  secondaryCta,
  overlay = 'gradient-bottom',
  height = '100vh',
  children,
}) {
  const navigate = useNavigate();

  return (
    <header className="hero" style={{ minHeight: height }}>
      {/* Background image */}
      <div className="hero__bg">
        <img src={image} alt={imageAlt} className="hero__img" />
        <div className={`hero__overlay hero__overlay--${overlay}`} />
      </div>

      {/* Content */}
      <div className="hero__content container">
        <div className="hero__text">
          {eyebrow && (
            <span className="hero__eyebrow">{eyebrow}</span>
          )}
          <h1 className="hero__title" dangerouslySetInnerHTML={{ __html: title }} />
          {subtitle && (
            <p className="hero__subtitle">{subtitle}</p>
          )}

          {(primaryCta || secondaryCta) && (
            <div className="hero__ctas">
              {primaryCta && (
                <Button
                  variant="secondary"
                  size="lg"
                  rounded
                  onClick={() => navigate(primaryCta.path)}
                >
                  {primaryCta.label}
                </Button>
              )}
              {secondaryCta && (
                <Button
                  variant="ghost"
                  size="lg"
                  rounded
                  onClick={() => navigate(secondaryCta.path)}
                >
                  {secondaryCta.label}
                </Button>
              )}
            </div>
          )}
        </div>

        {/* Optional slot (e.g. search bar) */}
        {children && (
          <div className="hero__slot">{children}</div>
        )}
      </div>
    </header>
  );
}

export default Hero;
