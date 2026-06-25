/**
 * App.jsx — Root component
 *
 * Responsibilities:
 *  1. Import all static data (single source of truth)
 *  2. Set up React Router
 *  3. Drill data down to page components via props
 *  4. Render persistent Navbar and Footer on every route
 *
 * Props Drilling chain:
 *   App
 *     → Home       (featuredDestinations, featuredPackages, testimonials, stats)
 *     → Destinations (destinations)
 *     → Packages   (packages)
 *     → About      (teamMembers, pillars)
 *     → Contact    (no data — fully self-contained)
 *
 *   Page → Section → Card
 *   e.g. Home → DestinationCard (destination prop)
 *        Home → PackageCard (pkg prop)
 *        Home → TestimonialCard (testimonial prop)
 */

import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

// Layout components
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';

// Pages
import Home         from './pages/Home';
import Destinations from './pages/Destinations';
import Packages     from './pages/Packages';
import About        from './pages/About';
import Contact      from './pages/Contact';

// Static data
import { destinations, featuredDestinations } from './data/destinations';
import { packages, featuredPackages }         from './data/packages';
import { testimonials, stats, teamMembers, pillars } from './data/testimonials';

// Global styles
import './styles/global.css';

// Scroll to top on every route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />

      <Routes>
        {/* Home — receives featured subsets of data */}
        <Route
          path="/"
          element={
            <Home
              featuredDestinations={featuredDestinations}
              featuredPackages={featuredPackages}
              testimonials={testimonials}
              stats={stats}
            />
          }
        />

        {/* Destinations — receives the full destinations list */}
        <Route
          path="/destinations"
          element={<Destinations destinations={destinations} />}
        />

        {/* Packages — receives the full packages list */}
        <Route
          path="/packages"
          element={<Packages packages={packages} />}
        />

        {/* About — receives team members and brand pillars */}
        <Route
          path="/about"
          element={<About teamMembers={teamMembers} pillars={pillars} />}
        />

        {/* Contact — self-contained, no data props needed */}
        <Route path="/contact" element={<Contact />} />

        {/* 404 fallback */}
        <Route
          path="*"
          element={
            <div
              style={{
                minHeight: '60vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 16,
                fontFamily: 'var(--font-display)',
                color: 'var(--color-primary)',
              }}
            >
              <h1 style={{ fontSize: 64, fontWeight: 700 }}>404</h1>
              <p style={{ fontSize: 20, color: 'var(--color-on-surface-variant)' }}>
                Page not found
              </p>
              <a
                href="/"
                style={{
                  background: 'var(--color-primary)',
                  color: 'white',
                  padding: '12px 32px',
                  borderRadius: 999,
                  fontFamily: 'var(--font-body)',
                  fontWeight: 600,
                  fontSize: 14,
                }}
              >
                Back to Home
              </a>
            </div>
          }
        />
      </Routes>

      {/* Footer uses 'full' variant on all pages */}
      <Footer variant="full" />
    </>
  );
}

export default App;
