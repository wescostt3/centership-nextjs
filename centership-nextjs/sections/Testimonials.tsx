import { TESTIMONIALS } from '@/data'
import styles from './Testimonials.module.css'

function StarRating({ count }: { count: number }) {
  return (
    <div className={styles.stars} aria-label={`${count} de 5 estrelas`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d="M8 1l1.9 3.8 4.2.6-3 2.9.7 4.2L8 10.4l-3.8 2 .7-4.2-3-2.9 4.2-.6z" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section className={styles.section} id="testimonials">
      <div className="section-label">O que dizem nossos clientes</div>
      <h2 className="section-title">
        Resultados que<br /><em>falam por si</em>
      </h2>

      <div className={styles.grid}>
        {TESTIMONIALS.map((t) => (
          <article key={t.author} className={styles.card}>
            <div className={styles.cardQuoteMark} aria-hidden="true">"</div>
            <StarRating count={t.rating} />
            <p className={styles.quote}>{t.quote}</p>
            <div className={styles.author}>
              <div className={styles.authorAvatar} aria-hidden="true">
                <svg viewBox="0 0 32 32" fill="none">
                  <circle cx="16" cy="10" r="7" fill="#f5a623" opacity="0.3" />
                  <path
                    d="M4 28 C4 22 9 18 16 18 C23 18 28 22 28 28"
                    stroke="#f5a623"
                    strokeWidth="2"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </div>
              <div>
                <div className={styles.authorName}>{t.author}</div>
                <div className={styles.authorRole}>
                  {t.role} — <span>{t.company}</span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
