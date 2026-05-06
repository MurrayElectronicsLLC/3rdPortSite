import { useInView } from '../hooks/useInView'
import styles from './CTA.module.css'

export function CTA() {
  const [ref, visible] = useInView({ threshold: 0.2 })

  return (
    <section
      className={`${styles.section} sectionReveal ${visible ? 'visible' : ''}`}
      ref={ref}
    >
      <div className={styles.bg} aria-hidden="true" />
      <div className={styles.inner}>
        <h2 className={styles.title}>Ready to bring your team into focus?</h2>
        <p className={styles.sub}>
          Join 12,000+ teams already using Nexus.
        </p>
        <button type="button" className={styles.btn}>
          Get Started Free →
        </button>
      </div>
    </section>
  )
}
