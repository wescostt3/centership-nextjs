import { SERVICES } from '@/data'
import styles from './Services.module.css'

// Inline SVG icons keyed by service index
const SERVICE_ICONS: React.FC<{ className?: string }>[] = [
  // 01 – Elevator
  ({ className }) => (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <rect x="14" y="4" width="20" height="40" rx="2" strokeWidth={2} />
      <line x1="20" y1="12" x2="28" y2="12" /><line x1="20" y1="20" x2="28" y2="20" />
      <line x1="20" y1="28" x2="28" y2="28" /><rect x="20" y="32" width="8" height="10" rx="1" />
      <line x1="4" y1="4" x2="14" y2="4" /><line x1="4" y1="44" x2="14" y2="44" />
      <path d="M8 4 L8 44" strokeDasharray="3 3" />
    </svg>
  ),
  // 02 – Industrial
  ({ className }) => (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <path d="M8 36 L8 20 L24 8 L40 20 L40 36 Z" strokeWidth={2} />
      <rect x="18" y="28" width="12" height="12" />
      <line x1="4" y1="36" x2="44" y2="36" strokeWidth={2} />
      <path d="M24 8 L24 2 M20 2 L28 2" strokeWidth={2} />
    </svg>
  ),
  // 03 – Metal structures
  ({ className }) => (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <rect x="4" y="8" width="40" height="6" rx="1" strokeWidth={2} />
      <rect x="4" y="22" width="40" height="6" rx="1" strokeWidth={2} />
      <rect x="4" y="36" width="40" height="6" rx="1" strokeWidth={2} />
      <line x1="14" y1="14" x2="14" y2="22" /><line x1="34" y1="14" x2="34" y2="22" />
      <line x1="14" y1="28" x2="14" y2="36" /><line x1="34" y1="28" x2="34" y2="36" />
    </svg>
  ),
  // 04 – Cables
  ({ className }) => (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <path d="M8 8 Q8 24 24 24 Q40 24 40 40" strokeWidth={2.5} strokeLinecap="round" />
      <circle cx="8" cy="8" r="4" strokeWidth={2} /><circle cx="40" cy="40" r="4" strokeWidth={2} />
      <path d="M16 16 Q16 28 28 28" strokeDasharray="3 3" /><path d="M20 20 Q20 32 32 32" strokeDasharray="3 3" />
    </svg>
  ),
  // 05 – Cleaning
  ({ className }) => (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <path d="M12 40 L8 16 L24 12 L40 16 L36 40 Z" strokeWidth={2} />
      <path d="M8 16 Q24 20 40 16" /><path d="M10 24 Q24 28 38 24" /><path d="M11 32 Q24 36 37 32" />
      <path d="M24 12 L24 4 M20 6 Q24 2 28 6" strokeWidth={2} strokeLinecap="round" />
    </svg>
  ),
  // 06 – Commerce
  ({ className }) => (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <path d="M4 12 L12 4 L36 4 L44 12 L44 16 Q44 20 40 20 Q36 20 36 16 Q36 20 32 20 Q28 20 28 16 Q28 20 24 20 Q20 20 20 16 Q20 20 16 20 Q12 20 12 16 Q12 20 8 20 Q4 20 4 16 Z" strokeWidth={2} />
      <path d="M12 20 L12 44 L36 44 L36 20" strokeWidth={2} />
      <rect x="20" y="30" width="8" height="14" rx="1" />
    </svg>
  ),
]

export default function Services() {
  return (
    <section className={styles.services} id="services">
      <div className={styles.header}>
        <div className="section-label">O que fazemos</div>
        <h2 className="section-title">
          Serviços de<br /><em>Alta Complexidade</em>
        </h2>
      </div>

      <div className={styles.grid}>
        {SERVICES.map((service, i) => {
          const Icon = SERVICE_ICONS[i]
          return (
            <div key={service.num} className={styles.card}>
              <span className={styles.num}>{service.num}</span>
              {Icon && <Icon className={styles.icon} />}
              <h3 className={styles.title}>{service.title}</h3>
              <p className={styles.desc}>{service.description}</p>
              <span className={styles.arrow} aria-hidden="true">↗</span>
            </div>
          )
        })}
      </div>
    </section>
  )
}
