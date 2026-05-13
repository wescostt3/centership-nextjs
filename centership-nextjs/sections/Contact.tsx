'use client'

import { useState, type FormEvent } from 'react'
import { CONTACT_INFO, SERVICE_OPTIONS } from '@/data'
import styles from './Contact.module.css'

interface FormState {
  name: string
  phone: string
  email: string
  service: string
  message: string
}

const INITIAL_STATE: FormState = {
  name: '', phone: '', email: '', service: '', message: '',
}

export default function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
    setForm(INITIAL_STATE)
  }

  const contactItems = [
    {
      label: 'WhatsApp / Telefone',
      value: CONTACT_INFO.phone,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
    },
    {
      label: 'E-mail',
      value: CONTACT_INFO.email,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      label: 'Localização',
      value: CONTACT_INFO.location,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
  ]

  return (
    <section className={styles.section} id="contact">
      <div className={styles.layout}>
        {/* Left — info */}
        <div>
          <div className="section-label">Fale conosco</div>
          <h2 className="section-title">
            Solicite seu<br /><em>Orçamento</em>
          </h2>
          <p className={styles.intro}>
            Nossa equipe técnica está pronta para analisar seu projeto e apresentar a melhor
            solução. Atendimento de segunda a sábado.
          </p>

          <div className={styles.contactList}>
            {contactItems.map((c) => (
              <div key={c.label} className={styles.contactItem}>
                <div className={styles.contactIcon}>{c.icon}</div>
                <div>
                  <div className={styles.contactLabel}>{c.label}</div>
                  <div className={styles.contactValue}>{c.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — form */}
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <div className={styles.row}>
            <div className={styles.group}>
              <label className={styles.label} htmlFor="name">Nome completo</label>
              <input
                id="name" name="name" type="text"
                className={styles.input} placeholder="Seu nome"
                value={form.name} onChange={handleChange} required
              />
            </div>
            <div className={styles.group}>
              <label className={styles.label} htmlFor="phone">WhatsApp</label>
              <input
                id="phone" name="phone" type="tel"
                className={styles.input} placeholder="(21) 00000-0000"
                value={form.phone} onChange={handleChange} required
              />
            </div>
          </div>

          <div className={styles.group}>
            <label className={styles.label} htmlFor="email">E-mail</label>
            <input
              id="email" name="email" type="email"
              className={styles.input} placeholder="seu@email.com"
              value={form.email} onChange={handleChange} required
            />
          </div>

          <div className={styles.group}>
            <label className={styles.label} htmlFor="service">Tipo de serviço</label>
            <select
              id="service" name="service"
              className={styles.input}
              value={form.service} onChange={handleChange} required
            >
              <option value="" disabled>Selecione o serviço</option>
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>

          <div className={styles.group}>
            <label className={styles.label} htmlFor="message">Descreva seu projeto</label>
            <textarea
              id="message" name="message"
              className={`${styles.input} ${styles.textarea}`}
              placeholder="Descreva brevemente o projeto, localização e urgência..."
              value={form.message} onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            className={`${styles.submit} ${submitted ? styles.success : ''}`}
          >
            {submitted ? 'Enviado! ✓ Nossa equipe entrará em contato.' : 'Enviar Solicitação →'}
          </button>
        </form>
      </div>
    </section>
  )
}
