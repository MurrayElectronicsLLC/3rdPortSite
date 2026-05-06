import { useInView } from '../hooks/useInView'
import styles from './LogoBar.module.css'

const companies = [
  'Arcova',
  'Driftline',
  'Vantiq',
  'Pallora',
  'Zenstack',
  'Cuberon',
  'Fluxio',
  'Morph Labs',
]

export function LogoBar() {
  const [ref, visible] = useInView({ threshold: 0.2 })

  return (
    <div
      className={`${styles.wrap} sectionReveal ${visible ? 'visible' : ''}`}
      ref={ref}
    >
      <p className={styles.label}>Trusted by teams at:</p>
      <div className={styles.track} aria-hidden="false">
        <div className={styles.group}>
          {companies.map((name) => (
            <span key={name} className={styles.name}>
              {name}
            </span>
          ))}
        </div>
        <div className={styles.group}>
          {companies.map((name) => (
            <span key={`${name}-dup`} className={styles.name}>
              {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
