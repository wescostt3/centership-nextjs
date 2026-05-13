import { VALUES } from '@/data'
import styles from './About.module.css'

export default function About() {
  return (
    <section className={styles.about} id="about">
      {/* Text column */}
      <div className={styles.text}>
        <div className="section-label">Sobre a CenterShip</div>
        <h2 className="section-title">
          Força operacional<br />
          com <em>inteligência</em><br />
          técnica
        </h2>
        <p>
          A <strong>CenterShip</strong> nasceu da união entre experiência de campo e visão
          empresarial. Atuamos em projetos de grande porte que exigem planejamento preciso,
          equipe qualificada e equipamentos robustos — entregando resultados que superam as
          expectativas dos nossos clientes.
        </p>
        <p>
          Sob a liderança de <strong>Flávio Luiz</strong>, a empresa consolidou sua presença
          no mercado industrial do Rio de Janeiro, tornando-se referência em desmontagem de
          elevadores e remoção de estruturas de alta complexidade.
        </p>

        <div className={styles.valuesGrid}>
          {VALUES.map((v) => (
            <div key={v.title} className={styles.valueItem}>
              <div className={styles.vTitle}>{v.title}</div>
              <div className={styles.vDesc}>{v.description}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Visual column */}
      <div className={styles.visual}>
        <div className={styles.card}>
          <p className={styles.cardQuote}>
            "Cada projeto é tratado como <em>único</em>. Planejamos cada detalhe antes de
            colocar o primeiro operador em campo."
          </p>
          <div className={styles.founderRow}>
            <div className={styles.founderAvatar} aria-hidden="true">
              <svg viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="10" r="7" fill="#f5a623" opacity="0.4" />
                <path
                  d="M4 28 C4 22 9 18 16 18 C23 18 28 22 28 28"
                  stroke="#f5a623"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </div>
            <div className={styles.founderInfo}>
              <div className={styles.founderName}>Flávio Luiz</div>
              <div className={styles.founderTitle}>Fundador & Diretor Técnico</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
