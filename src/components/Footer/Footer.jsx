import { NavLink } from 'react-router-dom';
import './Footer.css';

/**
 * Footer — site-wide footer
 * Props:
 *   variant: 'full' | 'simple'  — full has 4-column layout, simple is centered
 */
function Footer({ variant = 'full' }) {
  const year = new Date().getFullYear();

  const destinationLinks = [
    'Hunza Valley', 'Skardu Valley', 'Kashmir', 'Swat Valley',
  ];

  const quickLinks = [
    { label: 'Tours',           path: '/packages' },
    { label: 'Destinations',    path: '/destinations' },
    { label: 'About Us',        path: '/about' },
    { label: 'Contact',         path: '/contact' },
    { label: 'Privacy Policy',  path: '#' },
    { label: 'Terms of Service',path: '#' },
  ];

  if (variant === 'simple') {
    return (
      <footer className="footer footer--simple">
        <div className="footer__inner container">
          <span className="footer__logo">HighPeaks Pakistan</span>
          <div className="footer__simple-links">
            {quickLinks.slice(0, 4).map((l) => (
              <NavLink key={l.label} to={l.path} className="footer__simple-link">
                {l.label}
              </NavLink>
            ))}
          </div>
          <p className="footer__copyright">© {year} HighPeaks Pakistan. All rights reserved.</p>
        </div>
      </footer>
    );
  }

  return (
    <footer className="footer footer--full">
      <div className="footer__grid container">
        {/* Brand column */}
        <div className="footer__brand">
          <div className="footer__logo">HighPeaks Pakistan</div>
          <p className="footer__tagline">
            Crafting unforgettable, premium journeys across the towering peaks
            and hidden valleys of Northern Pakistan.
          </p>
          <div className="footer__socials">
            <a href="#" className="footer__social-btn" aria-label="Website">
              <span className="material-symbols-outlined">language</span>
            </a>
            <a href="#" className="footer__social-btn" aria-label="Share">
              <span className="material-symbols-outlined">share</span>
            </a>
            <a href="#" className="footer__social-btn" aria-label="Email">
              <span className="material-symbols-outlined">mail</span>
            </a>
          </div>
        </div>

        {/* Destinations */}
        <div className="footer__col">
          <h6 className="footer__col-heading">Destinations</h6>
          <ul className="footer__col-list">
            {destinationLinks.map((d) => (
              <li key={d}>
                <NavLink to="/destinations" className="footer__col-link">{d}</NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick links */}
        <div className="footer__col">
          <h6 className="footer__col-heading">Quick Links</h6>
          <ul className="footer__col-list">
            {quickLinks.map((l) => (
              <li key={l.label}>
                <NavLink to={l.path} className="footer__col-link">{l.label}</NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div className="footer__col">
          <h6 className="footer__col-heading">Newsletter</h6>
          <p className="footer__newsletter-text">
            Join our community for travel tips and exclusive early-bird offers.
          </p>
          <div className="footer__newsletter-form">
            <input
              type="email"
              placeholder="Email address"
              className="footer__newsletter-input"
              aria-label="Email for newsletter"
            />
            <button className="footer__newsletter-btn" aria-label="Subscribe">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <p className="footer__copyright">
          © {year} HighPeaks Pakistan. Curated Himalayan Adventures.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
