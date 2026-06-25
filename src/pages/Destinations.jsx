import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle/SectionTitle';
import DestinationCard from '../components/DestinationCard/DestinationCard';
import './Destinations.css';

/**
 * Destinations page
 * Props (drilled from App → Destinations):
 *   destinations: array — full list of destinations
 */
function Destinations({ destinations }) {
  const navigate = useNavigate();
  const [region, setRegion] = useState('All Pakistan');
  const [activity, setActivity] = useState('Any');
  const [sort, setSort] = useState('Recommended');

  /* Filter by region */
  const filtered = destinations.filter((d) => {
    if (region === 'All Pakistan') return true;
    return d.region.toLowerCase().includes(region.toLowerCase().split('-')[0]);
  });

  return (
    <main className="destinations-page">
      {/* ── Hero / Page Header ── */}
      <section className="dest-page-hero">
        <div className="dest-page-hero__glow" />
        <div className="container dest-page-hero__content">
          <span className="dest-page-hero__eyebrow">Curated Adventures</span>
          <h1 className="dest-page-hero__title">
            Explore Our <span>Destinations</span>
          </h1>
          <p className="dest-page-hero__sub">
            Embark on a journey to the heart of the Karakoram and Himalayas.
            Discover pristine valleys, azure lakes, and the world's most
            dramatic mountain landscapes.
          </p>
        </div>
      </section>

      {/* ── Filter Bar ── */}
      <div className="dest-filter">
        <div className="container dest-filter__inner">
          <div className="dest-filter__left">
            <div className="dest-filter__select-group">
              <span className="material-symbols-outlined dest-filter__select-icon">location_on</span>
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="dest-filter__select"
              >
                <option>All Pakistan</option>
                <option>Gilgit-Baltistan</option>
                <option>Kashmir</option>
                <option>Khyber Pakhtunkhwa</option>
              </select>
            </div>
            <div className="dest-filter__divider" />
            <div className="dest-filter__select-group">
              <span className="material-symbols-outlined dest-filter__select-icon">hiking</span>
              <select
                value={activity}
                onChange={(e) => setActivity(e.target.value)}
                className="dest-filter__select"
              >
                <option>Any</option>
                <option>Trekking</option>
                <option>Sightseeing</option>
                <option>Adventure</option>
              </select>
            </div>
          </div>
          <div className="dest-filter__right">
            <span className="dest-filter__sort-label">Sort by:</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="dest-filter__sort-select"
            >
              <option>Recommended</option>
              <option>Price: Low to High</option>
              <option>Duration</option>
            </select>
          </div>
        </div>
      </div>

      {/* ── Destination Grid ── */}
      <section className="dest-grid-section section-gap">
        <div className="container">
          <div className="dest-grid">
            {filtered.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} variant="grid" />
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="dest-empty">No destinations match your filters.</p>
          )}
        </div>
      </section>

      {/* ── CTA Section ── */}
      <section className="dest-cta-section">
        <div className="container">
          <div className="dest-cta">
            <div className="dest-cta__bg" />
            <div className="dest-cta__content">
              <h2 className="dest-cta__title">Can't decide where to go?</h2>
              <p className="dest-cta__sub">
                Let our expert adventure planners craft the perfect itinerary
                tailored to your preferences and experience level.
              </p>
              <div className="dest-cta__btns">
                <button
                  className="btn btn--secondary btn--rounded btn--lg"
                  onClick={() => navigate('/contact')}
                >
                  Get Custom Quote
                </button>
                <button
                  className="btn btn--outline btn--rounded btn--lg"
                  onClick={() => navigate('/contact')}
                >
                  Speak to an Expert
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Destinations;
