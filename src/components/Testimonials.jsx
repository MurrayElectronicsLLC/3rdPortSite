import { useInView } from '../hooks/useInView'
import styles from './Testimonials.module.css'

const items = [
  {
    quote:
      'Nexus replaced three tools and cut our weekly ops sync from 90 minutes to fifteen. The automations feel invisible in the best way.',
    name: 'Elena Park',
    role: 'VP Operations',
    company: 'Arcova',
    featured: true,
  },
  {
    quote:
      'Finally, a workspace that matches how we actually ship. Real-time presence alone saved our design eng handoffs.',
    name: 'Marcus Chen',
    role: 'Head of Product',
    company: 'Driftline',
    featured: false,
  },
  {
    quote:
      'We spun up SSO, roles, and audit trails before lunch. Security review loved the paper trail.',
    name: 'Priya Nair',
    role: 'IT Director',
    company: 'Vantiq',
    featured: false,
  },
  {
    quote:
      'The analytics cards are executive-friendly without dumbing anything down. Rare combo.',
    name: 'Jordan Ellis',
    role: 'COO',
    company: 'Pallora',
    featured: false,
  },
  {
    quote:
      'Our SRE team lives in Nexus now. Uptime visibility plus workflow automation is a force multiplier.',
    name: 'Sam Okonkwo',
    role: 'Engineering Lead',
    company: 'Zenstack',
    featured: false,
  },
  {
    quote:
      'Onboarding new hires used to take two weeks. We got it under three days with Nexus playbooks.',
    name: 'Riley Santos',
    role: 'People Ops',
    company: 'Cuberon',
    featured: false,
  },
]

export function Testimonials() {
  const [ref, visible] = useInView({ threshold: 0.08 })

  return (
    <section
      className={`${styles.section} sectionReveal ${visible ? 'visible' : ''}`}
      ref={ref}
    >
      <div className={styles.inner}>
        <h2 className={styles.title}>Teams that ship faster with Nexus.</h2>
        <div className={styles.masonry}>
          {items.map((t) => (
            <blockquote
              key={t.name}
              className={`${styles.card} ${t.featured ? styles.featured : ''}`}
            >
              <p className={styles.quote}>&ldquo;{t.quote}&rdquo;</p>
              <footer className={styles.meta}>
                <cite className={styles.name}>{t.name}</cite>
                <span className={styles.role}>{t.role}</span>
                <span className={styles.company}>{t.company}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
