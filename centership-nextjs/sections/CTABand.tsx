import Link from 'next/link'
import styles from './CTABand.module.css'

export default function CTABand() {
  return (
    <div className={styles.band}>
      <div className={styles.content}>
        <h2 className={styles.title}>
          Tem um projeto<br />em mente?
        </h2>
        <p className={styles.sub}>
          Fale com nossa equipe técnica e receba uma proposta personalizada em 48h.
        </p>
        <Link href="#contact" className="btn-dark">
          <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          Solicitar Vistoria Gratuita
        </Link>
      </div>
    </div>
  )
}
