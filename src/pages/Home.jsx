import { useNavigate } from 'react-router-dom';
import Hero from '../components/Hero/Hero';
import StatsBar from '../components/StatsBar/StatsBar';
import SectionTitle from '../components/SectionTitle/SectionTitle';
import DestinationCard from '../components/DestinationCard/DestinationCard';
import PackageCard from '../components/PackageCard/PackageCard';
import TestimonialCard from '../components/TestimonialCard/TestimonialCard';
import rakaposhiImage from '../assets/images/rakaposhi.png';
import './Home.css';

/**
 * Home page
 * Receives all static data via props (drilled from App.jsx)
 * Props:
 *   featuredDestinations: array
 *   featuredPackages:     array
 *   testimonials:         array
 *   stats:                array
 */
function Home({ featuredDestinations, featuredPackages, testimonials, stats }) {
  const navigate = useNavigate();

  return (
    <main className="home">
      {/* ── Hero ── */}
      <Hero
        title="Discover the Majestic <br />North of Pakistan"
        subtitle="Experience the ultimate adventure in Hunza, Skardu, and beyond with premium curated tours designed for the discerning traveler."
        image={rakaposhiImage}
        imageAlt="Hunza Valley panoramic landscape"
        overlay="gradient-bottom"
        height="100vh"
        primaryCta={{ label: 'Book Your Adventure', path: '/packages' }}
        secondaryCta={{ label: 'Inquire Now', path: '/contact' }}
      >
        {/* Search Bar */}
        <div className="home-search">
          <div className="home-search__field">
            <span className="home-search__label">Destination</span>
            <div className="home-search__value">
              <span className="material-symbols-outlined home-search__icon">location_on</span>
              <span>Where to go?</span>
            </div>
          </div>
          <div className="home-search__divider" />
          <div className="home-search__field">
            <span className="home-search__label">Travel Date</span>
            <div className="home-search__value">
              <span className="material-symbols-outlined home-search__icon">calendar_today</span>
              <span>Add dates</span>
            </div>
          </div>
          <div className="home-search__divider" />
          <div className="home-search__field home-search__field--grow">
            <span className="home-search__label">Travelers</span>
            <div className="home-search__value">
              <span className="material-symbols-outlined home-search__icon">group</span>
              <span>2 Adults, 1 Room</span>
            </div>
          </div>
          <button
            className="btn btn--primary btn--round home-search__btn"
            onClick={() => navigate('/packages')}
          >
            <span className="material-symbols-outlined">search</span>
            Search
          </button>
        </div>
      </Hero>

      {/* ── Stats ── */}
      <StatsBar stats={stats} />

      {/* ── Popular Destinations ── */}
      <section className="home-destinations section-gap">
        <div className="container">
          <div className="home-destinations__header">
            <SectionTitle
              eyebrow="Top Picks"
              title="Popular Destinations"
              subtitle="Explore the most breathtaking corners of Pakistan, from high-altitude deserts to lush alpine valleys."
            />
            <button
              className="home__view-all"
              onClick={() => navigate('/destinations')}
            >
              View All Destinations
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>

          {/* Destination strip grid */}
          <div className="home-destinations__grid">
            {featuredDestinations.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} variant="strip" />
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Packages ── */}
      <section className="home-packages section-gap" style={{ background: 'var(--color-surface-container-low)' }}>
        <div className="container">
          <SectionTitle
            eyebrow="Curated Experiences"
            title="Featured Tour Packages"
            align="center"
          />
          <div className="home-packages__grid">
            {featuredPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} variant="vertical" />
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="home-testimonials section-gap" style={{ background: 'white' }}>
        <div className="container">
          <SectionTitle
            title="Voices of the Mountains"
            align="center"
          />
          <div className="home-testimonials__scroll scrollbar-hide">
            {testimonials.map((t) => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="home-cta">
        <div className="home-cta__inner container">
          <div className="home-cta__bg">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNAA9a3OPsbZY6ugEPFqoSEq1lTjNTvDo3P7YptL75cOhj38ymqWhmaHt-UQ42l0L0mv4lDZHqC1SmP3ew5KSg0rYHyIBq6OQJ4-aRx_mzEdr97zIvvhVuSIZoO8TufXq59h4LkQdu940L5bAhgNm7yFUTFWXjsTFS59b7q2kaeIMpl-5bXJA9drBv9mTnstVPaiLIbz1znl09yELR-V11L0yFzXsygZW0gK7itCCaKBwESf1iUTs0rPUzp3B0MH6KsD-wJpZ0l2o"
              alt="CTA Background"
            />
            <div className="home-cta__overlay" />
          </div>
          <div className="home-cta__content">
            <h2 className="home-cta__title">Ready for your Himalayan Story?</h2>
            <p className="home-cta__sub">
              Book your adventure today and explore the majestic landscapes of Pakistan with our expert team.
            </p>
            <div className="home-cta__btns">
              <button
                className="btn btn--secondary btn--round btn--lg"
                onClick={() => navigate('/packages')}
              >
                Book Your Adventure
              </button>
              <button
                className="btn btn--ghost btn--round btn--lg"
                onClick={() => navigate('/contact')}
              >
                Inquire Now
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
