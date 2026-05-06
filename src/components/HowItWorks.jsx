import { useInView } from '../hooks/useInView'
import styles from './HowItWorks.module.css'

const steps = [
  {
    n: 1,
    icon: '🔌',
    title: 'Connect Your Tools',
    desc: 'Plug in your existing stack with one-click integrations and secure OAuth.',
  },
  {
    n: 2,
    icon: '✦',
    title: 'Map Your Workflows',
    desc: 'Drag, drop, and automate — from intake to approval without brittle scripts.',
  },
  {
    n: 3,
    icon: '👥',
    title: 'Invite Your Team',
    desc: 'Roles, permissions, and audit trails are ready on day one.',
  },
  {
    n: 4,
    icon: '🚀',
    title: 'Ship Faster',
    desc: 'Focus on the work that matters; Nexus handles the operational glue.',
  },
]

export function HowItWorks() {
  const [ref, visible] = useInView({ threshold: 0.12 })

  return (
    <section
      className={`${styles.section} sectionReveal ${visible ? 'visible' : ''}`}
      ref={ref}
    >
      <div className={styles.inner}>
        <h2 className={styles.title}>Up and running in minutes.</h2>

        <div className={styles.flow}>
          <div className={styles.connector} aria-hidden="true" />
          {steps.map((s, i) => (
            <div
              key={s.n}
              className={`${styles.step} ${visible ? styles.visible : ''}`}
              style={{
                transitionDelay: visible ? `${i * 0.12}s` : '0s',
              }}
            >
              <div className={styles.badge}>{s.n}</div>
              <h3>
                <span className={styles.titleIcon} aria-hidden="true">
                  {s.icon}
                </span>{' '}
                {s.title}
              </h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
