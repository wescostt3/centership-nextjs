import Link from 'next/link'
import {
  FOOTER_SERVICES,
  FOOTER_COMPANY,
  FOOTER_CONTACT,
  CERT_BADGES,
} from '@/data'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        {/* Brand */}
        <div className={styles.brand}>
          <div className={styles.brandName}>
            CENTER<span>SHIP</span>
          </div>
          <p>
            Especialistas em desmontagem de elevadores e remoção industrial. Operações
            seguras, equipe técnica e resultado garantido no Rio de Janeiro e região.
          </p>
        </div>

        {/* Serviços */}
        <div className={styles.col}>
          <h4>Serviços</h4>
          <ul className={styles.links}>
            {FOOTER_SERVICES.map((l) => (
              <li key={l.label}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Empresa */}
        <div className={styles.col}>
          <h4>Empresa</h4>
          <ul className={styles.links}>
            {FOOTER_COMPANY.map((l) => (
              <li key={l.label}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contato */}
        <div className={styles.col}>
          <h4>Contato</h4>
          <ul className={styles.links}>
            {FOOTER_CONTACT.map((l) => (
              <li key={l.label}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={styles.copy}>
          © 2025 <span>CenterShip Elevadores</span>. Todos os direitos reservados.
        </div>
        <div className={styles.certs} aria-label="Certificações">
          {CERT_BADGES.map((badge) => (
            <span key={badge} className={styles.certBadge}>{badge}</span>
          ))}
        </div>
      </div>
    </footer>
  )
}
