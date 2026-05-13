'use client'

import { useState } from 'react'
import { FAQ_ITEMS } from '@/data'
import styles from './FAQ.module.css'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i)

  return (
    <section className={styles.section} id="faq">
      <div className={styles.header}>
        <div className="section-label">Perguntas Frequentes</div>
        <h2 className="section-title">
          Tire suas<br /><em>Dúvidas</em>
        </h2>
      </div>

      <div className={styles.list}>
        {FAQ_ITEMS.map((item, i) => (
          <div
            key={i}
            className={`${styles.item} ${openIndex === i ? styles.open : ''}`}
          >
            <button
              className={styles.question}
              onClick={() => toggle(i)}
              aria-expanded={openIndex === i}
            >
              {item.question}
              <span className={styles.arrow} aria-hidden="true">
                {openIndex === i ? '−' : '+'}
              </span>
            </button>
            {openIndex === i && (
              <div className={styles.answer}>{item.answer}</div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
