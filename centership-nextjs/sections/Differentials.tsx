import { DIFFERENTIALS, DIFF_METRICS } from '@/data'
import styles from './Differentials.module.css'

export default function Differentials() {
  return (
    <section className={styles.section} id="differentials">
      <div className={styles.layout}>
        {/* Left — list */}
        <div>
          <div className="section-label">Por que a CenterShip</div>
          <h2 className="section-title">
            Diferenciais que<br /><em>fazem a diferença</em>
          </h2>

          <ul className={styles.list}>
            {DIFFERENTIALS.map((d) => (
              <li key={d.title} className={styles.item}>
                <div className={styles.check} aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div className={styles.diffText}>
                  <div className={styles.dt}>{d.title}</div>
                  <div className={styles.dd}>{d.description}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Right — metrics */}
        <div className={styles.visual}>
          {DIFF_METRICS.map((m) => (
            <div key={m.label} className={styles.metric}>
              <div className={styles.metricNum}>
                {m.num}<span>{m.unit}</span>
              </div>
              <div className={styles.metricLabel}>{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
