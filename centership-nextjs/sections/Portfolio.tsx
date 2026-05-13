import { PORTFOLIO_ITEMS } from '@/data'
import styles from './Portfolio.module.css'

export default function Portfolio() {
  return (
    <section className={styles.portfolio} id="portfolio">
      <div className={styles.header}>
        <div>
          <div className="section-label">Projetos Executados</div>
          <h2 className="section-title">
            Nosso<br /><em>Portfólio</em>
          </h2>
        </div>
        <a href="#contact" className="btn-ghost">
          Ver todos os projetos →
        </a>
      </div>

      <div className={styles.grid}>
        {PORTFOLIO_ITEMS.map((item) => (
          <div
            key={item.id}
            className={`${styles.item} ${item.featured ? styles.featured : ''}`}
          >
            {/* Placeholder visual */}
            <div className={styles.placeholder} aria-label={item.title}>
              <svg
                className={styles.portIcon}
                width="64"
                height="64"
                viewBox="0 0 48 48"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                aria-hidden="true"
              >
                <rect x="14" y="4" width="20" height="40" rx="2" strokeWidth={2} />
                <line x1="20" y1="12" x2="28" y2="12" />
                <line x1="20" y1="20" x2="28" y2="20" />
                <rect x="20" y="32" width="8" height="10" rx="1" />
              </svg>
            </div>

            <span className={styles.badge}>{item.badge}</span>

            <div className={styles.overlay}>
              <div className={styles.overlayTitle}>{item.title}</div>
              <div className={styles.overlaySub}>{item.subtitle}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
