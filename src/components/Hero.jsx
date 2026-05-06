import { useInView } from '../hooks/useInView'
import styles from './Hero.module.css'

export function Hero() {
  const [ref, visible] = useInView({ threshold: 0.08 })

  return (
    <section id="product" className={styles.hero} ref={ref}>
      <div className={styles.orbWrap} aria-hidden="true">
        <div className={`${styles.orb} ${styles.orb1}`} />
        <div className={`${styles.orb} ${styles.orb2}`} />
      </div>

      <div
        className={`${styles.inner} sectionReveal ${visible ? 'visible' : ''}`}
      >
        <div className={styles.badge}>✦ Now with AI-powered automation</div>

        <h1 className={styles.headline}>
          The Operating System
          <br />
          for <span className="gradientText">Modern Teams</span>.
        </h1>

        <p className={styles.subhead}>
          Nexus connects your tools, automates your processes, and gives every
          team member a single source of truth.
        </p>

        <div className={styles.ctaRow}>
          <button type="button" className={styles.ctaPrimary}>
            Start for Free →
          </button>
          <button type="button" className={styles.ctaGhost}>
            <span className={styles.play} aria-hidden="true">
              ▶
            </span>
            Watch Demo
          </button>
        </div>

        <p className={styles.finePrint}>
          No credit card required · Free 14-day trial · Cancel anytime
        </p>

        <div className={styles.mockWrap}>
          <div className={styles.mock}>
            <div className={styles.mockTop}>
              <span className={styles.dot} />
              <span className={styles.dot} />
              <span className={styles.dot} />
              <span className={styles.mockTitle}>
                Nexus · Command Center — acme.nexus.app
              </span>
            </div>
            <div className={styles.mockBody}>
              <nav className={styles.sidebar} aria-label="Demo sidebar">
                {[
                  { label: 'Overview', active: true },
                  { label: 'Automations', active: false },
                  { label: 'Team', active: false },
                  { label: 'Insights', active: false },
                ].map(({ label, active }) => (
                  <div
                    key={label}
                    className={`${styles.sideItem} ${active ? styles.active : ''}`}
                  >
                    <span className={styles.sideDot} aria-hidden="true" />
                    {label}
                  </div>
                ))}
              </nav>
              <div className={styles.main}>
                <div className={styles.metricRow}>
                  <div className={styles.metric}>
                    <p className={styles.metricLabel}>Active workflows</p>
                    <p className={styles.metricVal}>2,847</p>
                    <p className={styles.metricSub}>+12% vs last week</p>
                  </div>
                  <div className={styles.metric}>
                    <p className={styles.metricLabel}>Avg. cycle time</p>
                    <p className={styles.metricVal}>4.2h</p>
                    <p className={styles.metricSub}>Goal under 5h</p>
                  </div>
                  <div className={styles.metric}>
                    <p className={styles.metricLabel}>Teams in sync</p>
                    <p className={styles.metricVal}>128</p>
                    <p className={styles.metricSub}>Across 14 departments</p>
                  </div>
                </div>
                <div className={styles.chartSection}>
                  <div className={styles.chartHeader}>
                    <span className={styles.chartTitle}>
                      Throughput · last 7 days
                    </span>
                    <span className={styles.chartMeta}>Live</span>
                  </div>
                  <div className={styles.chart} aria-hidden="true">
                    {[40, 65, 45, 80, 55, 90, 72].map((h, i) => (
                      <div
                        key={i}
                        className={styles.bar}
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                  <div className={styles.chartAxis}>
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(
                      (d) => (
                        <span key={d} className={styles.axisLabel}>
                          {d}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
