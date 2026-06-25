import { useNavigate } from 'react-router-dom';
import Hero from '../components/Hero/Hero';
import SectionTitle from '../components/SectionTitle/SectionTitle';
import './About.css';

/**
 * About page
 * Props (drilled from App → About):
 *   teamMembers: array
 *   pillars:     array
 */
function About({ teamMembers, pillars }) {
  const navigate = useNavigate();

  const aboutStats = [
    { value: '15+',  label: 'Years Experience' },
    { value: '500+', label: 'Expeditions' },
    { value: '98%',  label: 'Happy Travelers' },
    { value: '50+',  label: 'Communities Supported' },
  ];

  return (
    <main className="about-page">
      {/* ── Hero ── */}
      <Hero
        title="Pioneering Himalayan Adventures"
        subtitle="We bridge the gap between untamed wilderness and curated comfort, offering the definitive gateway to the world's most dramatic landscapes."
        image="https://lh3.googleusercontent.com/aida-public/AB6AXuCiiQN4QwpY2WI5ZBGlTGgMxWerX7vzWlc5iZ3jHlBRZp_ETyheCm6fQ4dpKEtSuV-GXpmMCJgg5qtNcasZ046JJgjVxODclSfL92AXFcSIR7crnJ_7LuvrrGnez4CZJNbK8UV8t_VdrREezqT72HId-AIrhShGyGbBbpEkq5YFM3TiaWoGiaZGJBL6CyY9KtFVu8fR0icVIe0qHbusBknB5lSu4pXyeG_lmXFNPmro9QjIDcQYIdiMMMo6WyRn_XZkyXj1KHTukiM"
        imageAlt="Karakoram mountain range panorama"
        eyebrow="Established 2009"
        overlay="gradient-right"
        height="820px"
        primaryCta={{ label: 'Explore Expeditions', path: '/packages' }}
      />

      {/* ── Company Story ── */}
      <section className="about-story section-gap">
        <div className="container about-story__grid">
          {/* Text side */}
          <div className="about-story__text">
            <SectionTitle
              eyebrow="Our Heritage"
              title="Born in the Heart of the Karakoram"
            />
            <div className="about-story__paras">
              <p>
                HighPeaks Pakistan began as a whisper among the apricot orchards
                of Karimabad. Our founder, a seasoned local mountaineer, saw the
                need for an agency that didn't just show visitors the mountains,
                but shared the soul of the Hunza Valley.
              </p>
              <p>
                What started as a small group of passionate guides has evolved
                into the region's premier alpine tour operator. Today, we
                maintain our boutique approach, ensuring every expedition honors
                the traditions of our ancestors while utilizing world-class
                modern safety protocols.
              </p>
            </div>
            <blockquote className="about-story__quote">
              <span className="material-symbols-outlined about-story__quote-icon">
                mountain_flag
              </span>
              <p>
                "The mountains don't just call us; they sustain us. We are their
                stewards first, and your hosts second."
              </p>
            </blockquote>
          </div>

          {/* Image side */}
          <div className="about-story__img-wrap">
            <div className="about-story__img img-zoom">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAUstLVVaCqsZ0y1OMw-ZogY7WaIjUTLiltx-nJCUtAKLXkVWOj7-Jl9EUPJ5ucnREm2USP1Awcniauz5Ewe-xCdeCkydxh4pdOkRy_0pL7uTMMZq8AkS1Xb6XpoKGcyvsM33_6_WM0udTdlWs-TW8dFJ-Do4sgUkNFz3rX1MoUqr3Pz3EVxgjnsh97hIxHU0mLqxPn67ztpskMmXarYikH2CKJg-_mCbZn_ic6SvJJGnYLvonX9Y8lfuGZAbWbkptjP8LSCpwjRY"
                alt="Alpine cabin at sunset in Northern Pakistan"
              />
            </div>
            <div className="about-story__glow" />
          </div>
        </div>
      </section>

      {/* ── Mission & Vision ── */}
      <section className="about-mv section-gap-sm">
        <div className="container about-mv__grid">
          <div className="about-mv__card about-mv__card--mission">
            <div className="about-mv__card-glow" />
            <div className="about-mv__card-content">
              <span className="material-symbols-outlined about-mv__icon">rocket_launch</span>
              <h3 className="about-mv__card-title">Our Mission</h3>
              <p className="about-mv__card-text">
                To facilitate sustainable, world-class alpine experiences that
                empower local communities while providing our guests with
                life-changing connections to nature's most formidable wonders.
              </p>
            </div>
          </div>
          <div className="about-mv__card about-mv__card--vision">
            <div className="about-mv__card-glow" />
            <div className="about-mv__card-content">
              <span className="material-symbols-outlined about-mv__icon">visibility</span>
              <h3 className="about-mv__card-title">Our Vision</h3>
              <p className="about-mv__card-text">
                To remain the definitive global gateway to Pakistan's majestic
                north, setting the gold standard for adventure travel through
                innovation, safety, and deep cultural reverence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Pillars / Why Choose Us ── */}
      <section className="about-pillars section-gap" style={{ background: 'var(--color-surface-container-lowest)' }}>
        <div className="container">
          <SectionTitle
            title="What Defines HighPeaks"
            subtitle="We don't just sell tours; we curate transformative journeys built on four foundational pillars."
            align="center"
          />
          <div className="about-pillars__grid">
            {pillars.map((p) => (
              <div key={p.id} className={`about-pillar about-pillar--${p.colorClass}`}>
                <div className="about-pillar__icon-wrap">
                  <span className="material-symbols-outlined about-pillar__icon">{p.icon}</span>
                </div>
                <h4 className="about-pillar__title">{p.title}</h4>
                <p className="about-pillar__desc">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats Band ── */}
      <section className="about-stats">
        <div className="container about-stats__grid">
          {aboutStats.map((s) => (
            <div key={s.label} className="about-stats__item">
              <div className="about-stats__value">{s.value}</div>
              <div className="about-stats__label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Team ── */}
      <section className="about-team section-gap" style={{ background: 'var(--color-surface)' }}>
        <div className="container">
          <div className="about-team__header">
            <SectionTitle
              eyebrow="Our People"
              title="The Souls Behind the Summits"
            />
            <button className="about-team__view-all" onClick={() => navigate('/contact')}>
              View Full Team
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>

          <div className="about-team__grid">
            {teamMembers.map((member) => (
              <div key={member.id} className="about-team-card img-zoom">
                <div className="about-team-card__img">
                  <img src={member.image} alt={member.alt} />
                  <div className="about-team-card__overlay" />
                </div>
                <h5 className="about-team-card__name">{member.name}</h5>
                <p className="about-team-card__role">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;
