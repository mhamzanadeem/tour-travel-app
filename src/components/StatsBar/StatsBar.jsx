import './StatsBar.css';

/**
 * StatsBar — row of achievement statistics
 * Props (drilled from Home → StatsBar):
 *   stats: Array<{ id, value, label, icon }>
 */
function StatsBar({ stats }) {
  return (
    <section className="stats-bar">
      <div className="container">
        <div className="stats-bar__grid">
          {stats.map((stat) => (
            <div key={stat.id} className="stats-bar__item">
              <div className="stats-bar__icon-wrap">
                <span className="material-symbols-outlined stats-bar__icon">
                  {stat.icon}
                </span>
              </div>
              <h3 className="stats-bar__value">{stat.value}</h3>
              <p className="stats-bar__label">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default StatsBar;
