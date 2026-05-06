import { useInView } from '../hooks/useInView'
import styles from './Features.module.css'

export function Features() {
  const [ref, visible] = useInView({ threshold: 0.08 })

  return (
    <section
      id="features"
      className={`${styles.section} sectionReveal ${visible ? 'visible' : ''}`}
      ref={ref}
    >
      <div className={styles.inner}>
        <p className={styles.kicker}>Features</p>
        <h2 className={styles.title}>
          Everything your team needs. Nothing it doesn&apos;t.
        </h2>

        <div className={styles.grid}>
          <article className={`${styles.card} ${styles.unified}`}>
            <h3>Unified Workspace</h3>
            <p>
              All your tools in one place — docs, tasks, and context that stays
              in sync across every workflow.
            </p>
            <div className={styles.illus}>
              <div className={styles.unifiedGrid}>
                <div className={`${styles.pane} ${styles.paneSm}`}>
                  <div style={{ width: '80%' }} />
                  <div style={{ width: '55%' }} />
                  <div style={{ width: '65%' }} />
                </div>
                <div className={`${styles.pane} ${styles.paneLg}`}>
                  <div className={styles.row}>
                    <div className={styles.cell} />
                    <div className={styles.cell} />
                  </div>
                  <div className={styles.row}>
                    <div className={styles.cell} />
                    <div className={styles.cell} />
                    <div className={styles.cell} />
                  </div>
                </div>
              </div>
            </div>
          </article>

          <article className={`${styles.card} ${styles.smart}`}>
            <h3>Smart Automations</h3>
            <p>
              Trigger workflows without code. Chain apps, set guardrails, and
              let Nexus handle the handoffs.
            </p>
          </article>

          <article className={`${styles.card} ${styles.realtime}`}>
            <h3>Real-Time Collaboration</h3>
            <p>
              Live cursors, threaded comments, and presence so everyone stays
              aligned without another meeting.
            </p>
          </article>

          <article className={`${styles.card} ${styles.perm}`}>
            <h3>Role-Based Permissions</h3>
            <p>Granular access that scales from startup to enterprise.</p>
          </article>

          <article className={`${styles.card} ${styles.uptime}`}>
            <h3>99.99% Uptime SLA</h3>
            <p>Built for teams that can&apos;t afford downtime.</p>
          </article>

          <article className={`${styles.card} ${styles.analytics}`}>
            <h3>Deep Analytics &amp; Reporting</h3>
            <p>
              See throughput, bottlenecks, and ROI in dashboards your exec team
              will actually read.
            </p>
            <div className={styles.illus}>
              <div className={styles.miniBars}>
                {[35, 55, 40, 70, 50, 85, 45].map((h, i) => (
                  <div
                    key={i}
                    className={styles.miniBar}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
