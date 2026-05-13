'use client'

import Link from 'next/link'
import { NAV_LINKS } from '@/data'
import styles from './Navbar.module.css'

export default function Navbar() {
  return (
    <nav className={styles.nav}>
      {/* Logo */}
      <Link href="#" className={styles.logo}>
        <svg className={styles.logoMark} viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="2" y="6"  width="4" height="4" fill="#f5a623" />
          <rect x="2" y="13" width="4" height="4" fill="#f5a623" opacity="0.6" />
          <rect x="2" y="20" width="4" height="4" fill="#f5a623" opacity="0.3" />
          <rect x="2" y="27" width="4" height="4" fill="#f5a623" />
          <rect x="2" y="34" width="4" height="4" fill="#f5a623" opacity="0.6" />
          <rect x="9" y="2" width="30" height="38" rx="8" stroke="#f0f2f6" strokeWidth="2.5" fill="none" />
          <path d="M28 16 C28 12 24 10 21 12 C18 14 18 18 21 20 C24 22 24 26 21 28 C18 30 14 28 14 24"
            stroke="#f5a623" strokeWidth="3" strokeLinecap="round" fill="none" />
          <path d="M32 8 L38 2 M38 2 L32 2 M38 2 L38 8"
            stroke="#f5a623" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div className={styles.logoText}>
          <span className={styles.brand}>CENTERSHIP</span>
          <span className={styles.sub}>Elevadores</span>
        </div>
      </Link>

      {/* Links */}
      <ul className={styles.links}>
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className={link.isCTA ? styles.cta : styles.link}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
