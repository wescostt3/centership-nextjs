import Link from 'next/link'
import { HERO_STATS } from '@/data'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero} id="home">
      {/* Background layers */}
      <div className={styles.bg} aria-hidden="true">
        <div className={styles.grid} />
        <div className={styles.vignette} />
        <div className={styles.diag} />
        <div className={styles.accentBar} />
      </div>

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.badge}>
          <div className={styles.badgeDot} />
          <span>Especialistas em Remoção Industrial — Rio de Janeiro</span>
        </div>

        <h1 className={styles.headline}>
          <span className={styles.line1}>Desmontamos</span>
          <span className={styles.line2}>o que outros</span>
          <span className={styles.line2}>não conseguem.</span>
          <span className={styles.line3}>Elevadores · Estruturas Metálicas · Equipamentos Industriais</span>
        </h1>

        <p className={styles.sub}>
          A CenterShip executa projetos de alta complexidade com equipe técnica
          especializada, equipamentos pesados próprios e zero improviso. Do planejamento
          à entrega, cada operação com segurança máxima.
        </p>

        <div className={styles.actions}>
          <Link href="#contact" className="btn-primary">
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
            Solicitar Orçamento Gratuito
          </Link>
          <Link href="#portfolio" className="btn-ghost">
            Ver Projetos Executados →
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className={styles.stats} aria-label="Números CenterShip">
        {HERO_STATS.map((stat) => (
          <div key={stat.label} className={styles.stat}>
            <div className={styles.num}>
              {stat.num}<span className={styles.unit}>{stat.unit}</span>
            </div>
            <div className={styles.label}>{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
