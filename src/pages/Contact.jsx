import { useState } from 'react';
import './Contact.css';

/**
 * Contact page — fully static form with simulated submission state
 * No props required (all content is local to this page)
 */
function Contact() {
  const [formState, setFormState] = useState('idle'); // idle | sending | sent
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', message: '',
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormState('sending');
    setTimeout(() => {
      setFormState('sent');
      setTimeout(() => {
        setFormState('idle');
        setFormData({ name: '', email: '', phone: '', message: '' });
      }, 3000);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: 'location_on',
      heading: 'Office Address',
      detail: 'Alpine Plaza, River View Road, Gilgit, Pakistan',
    },
    {
      icon: 'phone_in_talk',
      heading: 'Phone Number',
      detail: '+92 5811 455678',
    },
    {
      icon: 'mail',
      heading: 'Email Address',
      detail: 'hello@highpeaks.pk',
    },
  ];

  return (
    <main className="contact-page">
      {/* ── Hero ── */}
      <header className="contact-hero">
        <div className="contact-hero__bg">
          <div
            className="contact-hero__img"
            style={{
              backgroundImage:
                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC5XlPUY5YXRv4JzMpPAbu4_BA6ky-oLJgN9S2ufrXZLsB8EisN5wPu-DH2QXwuMyvjAKmRYg2QVHQg17IZy-oJstxF3AXyfhitMCVRt1zCUmYDPJpNkjregBCVub6S2Uv0bw7PTMfzHGuF9qMLJ1Q_5T9uX8CC3IHNGBI6nEbVcZ1RQaGzuK2WN1Ysv2-W67u0ymWmkjh9ODLJS8EZbVo1eWXsa7z9Un0MlBkxwob1gCTjMse-2iVb50GJuVyuqmcnVSnEkpr8hU0')",
            }}
          />
          <div className="contact-hero__overlay" />
        </div>
        <div className="container contact-hero__content">
          <h1 className="contact-hero__title">
            Get in <span>Touch</span>
          </h1>
          <p className="contact-hero__sub">
            Whether you're planning a summit or a serene valley retreat, our
            alpine experts are here to guide your journey through Northern Pakistan.
          </p>
        </div>
      </header>

      {/* ── Form + Info ── */}
      <section className="contact-main container">
        <div className="contact-grid">
          {/* ── Left: Form ── */}
          <div className="contact-form-card glass">
            <h2 className="contact-form-card__heading">Send us a Message</h2>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form__row">
                <div className="contact-form__field">
                  <label className="contact-form__label">Full Name</label>
                  <input
                    className="contact-form__input"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. John Doe"
                    required
                  />
                </div>
                <div className="contact-form__field">
                  <label className="contact-form__label">Email Address</label>
                  <input
                    className="contact-form__input"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="hello@example.com"
                    required
                  />
                </div>
              </div>

              <div className="contact-form__field">
                <label className="contact-form__label">Phone Number</label>
                <input
                  className="contact-form__input"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+92 XXX XXXXXXX"
                />
              </div>

              <div className="contact-form__field">
                <label className="contact-form__label">Message</label>
                <textarea
                  className="contact-form__textarea"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can we help you plan your expedition?"
                  rows={5}
                  required
                />
              </div>

              <button
                type="submit"
                disabled={formState === 'sending'}
                className={`btn contact-form__submit btn--round ${
                  formState === 'sent' ? 'contact-form__submit--sent' : 'btn--primary'
                }`}
              >
                {formState === 'idle'    && 'Send Inquiry'}
                {formState === 'sending' && 'Sending…'}
                {formState === 'sent'    && (
                  <>
                    <span className="material-symbols-outlined">check_circle</span>
                    Message Sent!
                  </>
                )}
              </button>
            </form>
          </div>

          {/* ── Right: Info card ── */}
          <div className="contact-info-card">
            <div className="contact-info-card__inner">
              <h2 className="contact-info-card__heading">Information</h2>

              <ul className="contact-info-list">
                {contactInfo.map((item) => (
                  <li key={item.heading} className="contact-info-item">
                    <span className="material-symbols-outlined contact-info-item__icon">
                      {item.icon}
                    </span>
                    <div>
                      <h4 className="contact-info-item__heading">{item.heading}</h4>
                      <p className="contact-info-item__detail">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="contact-info-card__socials">
                <h4 className="contact-info-card__socials-heading">
                  Follow Our Trails
                </h4>
                <div className="contact-info-card__socials-row">
                  {['face_nod', 'photo_camera', 'alternate_email'].map((icon) => (
                    <a
                      key={icon}
                      href="#"
                      className="contact-social-btn"
                      aria-label={icon}
                    >
                      <span className="material-symbols-outlined">{icon}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Visit Our Base / Map placeholder ── */}
      <section className="contact-map-section section-gap" style={{ background: 'var(--color-surface-container)' }}>
        <div className="container">
          <div className="contact-map-header">
            <div>
              <h2 className="contact-map-header__title">Visit Our Base</h2>
              <p className="contact-map-header__sub">
                Located at the heart of Gilgit-Baltistan, our headquarters
                serves as the central hub for all expeditions. Drop by for a
                cup of mountain tea and expert travel planning.
              </p>
            </div>
            <a href="#" className="contact-map-directions">
              Get Directions
              <span className="material-symbols-outlined">arrow_forward</span>
            </a>
          </div>

          <div className="contact-map">
            <div
              className="contact-map__img"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBJLZGAz-nmacNh4nW4D-duq0ibEJ3NNBp1JqnDo6CnP7caz9a37iLyP1l_UOUZ_wbC8Sb6XXt-O4GhKNLxqsOPmSX-bm0mez_TOndmL3lWa4JEtZdoCqW1NKUfyKRdi85S9TTGORU8YE__IXrxdZlH_KC2ryYNKmSkUPUY8x9UFwTyjsTXWI-m2TLstbJew3eufGmkjmF_nuhPA4wlYlkKnU0-MrFs_GIHndVa-INM_SSIPO8rhUCIKeC-UgQ3WOGf8U7AOFxCRY4')",
              }}
            />
            {/* Map overlay pin */}
            <div className="contact-map__pin glass">
              <div className="contact-map__pin-icon">
                <span className="material-symbols-outlined">explore</span>
              </div>
              <div>
                <p className="contact-map__pin-title">HighPeaks Headquarters</p>
                <p className="contact-map__pin-coords">35.9208° N, 74.3081° E</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;
