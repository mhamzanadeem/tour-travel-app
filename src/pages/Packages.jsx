import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle/SectionTitle';
import PackageCard from '../components/PackageCard/PackageCard';
import './Packages.css';

/**
 * Packages page
 * Props (drilled from App → Packages):
 *   packages: array — full list of packages
 */
function Packages({ packages }) {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('All Packages');

  const filters = ['All Packages', 'Family', 'Adventure', 'Romantic'];

  const filtered =
    activeFilter === 'All Packages'
      ? packages
      : packages.filter((p) => p.category === activeFilter);

  return (
    <main className="packages-page">
      {/* ── Hero / Page Header ── */}
      <section className="pkg-page-hero">
        <div className="pkg-page-hero__bg-icon">
          <span className="material-symbols-outlined">landscape</span>
        </div>
        <div className="container pkg-page-hero__content">
          <h1 className="pkg-page-hero__title">Curated Alpine Journeys</h1>
          <p className="pkg-page-hero__sub">
            Discover the raw power of Northern Pakistan with our meticulously
            planned luxury expeditions. From serene valleys to high-altitude
            plateaus, find your perfect escape.
          </p>

          {/* Filter chips */}
          <div className="pkg-page-hero__chips">
            {filters.map((f) => (
              <button
                key={f}
                className={`pkg-chip ${activeFilter === f ? 'pkg-chip--active' : ''}`}
                onClick={() => setActiveFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Packages Grid ── */}
      <section className="pkg-grid-section section-gap-sm">
        <div className="container">
          <div className="pkg-grid">
            {filtered.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} variant="horizontal" />
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="pkg-empty">No packages match this filter.</p>
          )}
        </div>
      </section>

      {/* ── Newsletter Section ── */}
      <section className="pkg-newsletter section-gap-sm">
        <div className="container">
          <div className="pkg-newsletter__inner">
            {/* Dot grid texture */}
            <div className="pkg-newsletter__dots" />
            <div className="pkg-newsletter__content">
              <h2 className="pkg-newsletter__title">
                Stay Informed on High-Peak Conditions
              </h2>
              <p className="pkg-newsletter__sub">
                Receive monthly updates on weather windows, new trails, and
                early-bird package discounts.
              </p>
              <div className="pkg-newsletter__form">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="pkg-newsletter__input"
                  aria-label="Email for newsletter"
                />
                <button className="btn btn--secondary btn--rounded pkg-newsletter__btn cta-glow">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Packages;
