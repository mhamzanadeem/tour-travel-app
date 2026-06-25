import './SectionTitle.css';

/**
 * SectionTitle — consistent section heading with optional eyebrow & subtitle
 * Props:
 *   eyebrow: string     — small label above heading (e.g. "Top Picks")
 *   title:   string     — main heading
 *   subtitle: string    — optional paragraph below heading
 *   align:   'left' | 'center'
 *   light:   boolean    — white text (for dark backgrounds)
 */
function SectionTitle({ eyebrow, title, subtitle, align = 'left', light = false }) {
  return (
    <div className={`section-title section-title--${align} ${light ? 'section-title--light' : ''}`}>
      {eyebrow && (
        <span className="section-title__eyebrow">{eyebrow}</span>
      )}
      <h2 className="section-title__heading">{title}</h2>
      {subtitle && (
        <p className="section-title__subtitle">{subtitle}</p>
      )}
    </div>
  );
}

export default SectionTitle;
