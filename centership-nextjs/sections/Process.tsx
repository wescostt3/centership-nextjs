import Link from 'next/link'
import { PROCESS_STEPS } from '@/data'
import styles from './Process.module.css'

export default function Process() {
  return (
    <section className={styles.process} id="process">
      <div className={styles.header}>
        <div>
          <div className="section-label">Como trabalhamos</div>
          <h2 className="section-title">
            Do primeiro contato<br />à <em>entrega final</em>
          </h2>
        </div>
        <Link href="#contact" className="btn-primary">
          Iniciar Projeto
        </Link>
      </div>

      <div className={styles.steps}>
        {PROCESS_STEPS.map((step) => (
          <div key={step.num} className={styles.step}>
            <div className={styles.circle}>
              <span className={styles.stepNum}>{step.num}</span>
            </div>
            <h3 className={styles.stepTitle}>{step.title}</h3>
            <p className={styles.stepDesc}>{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
