import { useEffect, useState } from 'react'
import { useInView } from '../hooks/useInView'
import styles from './Metrics.module.css'

function useCountUp(target, options = {}) {
  const { duration = 1600, decimals = 0, enabled } = options
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!enabled) return

    let raf
    const start = performance.now()

    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1)
      const eased = 1 - (1 - p) ** 3
      const current = target * eased
      setValue(decimals > 0 ? Number(current.toFixed(decimals)) : Math.round(current))
      if (p < 1) raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [enabled, target, duration, decimals])

  return value
}

export function Metrics() {
  const [ref, visible] = useInView({ threshold: 0.25 })

  const m1 = useCountUp(2.4, { decimals: 1, enabled: visible })
  const m2 = useCountUp(98, { enabled: visible })
  const m3 = useCountUp(40, { enabled: visible })
  const m4 = useCountUp(180, { enabled: visible })

  return (
    <section
      className={`${styles.section} sectionReveal ${visible ? 'visible' : ''}`}
      ref={ref}
    >
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.stat}>
            <div className={styles.number}>{m1}M+</div>
            <p className={styles.label}>Tasks automated monthly</p>
          </div>
          <div className={styles.stat}>
            <div className={styles.number}>{m2}%</div>
            <p className={styles.label}>Customer satisfaction score</p>
          </div>
          <div className={styles.stat}>
            <div className={styles.number}>{m3}hrs</div>
            <p className={styles.label}>Saved per team per month</p>
          </div>
          <div className={styles.stat}>
            <div className={styles.number}>{m4}+</div>
            <p className={styles.label}>Countries using Nexus</p>
          </div>
        </div>
      </div>
    </section>
  )
}
