import { useState } from 'react'
import { useInView } from '../hooks/useInView'
import styles from './Pricing.module.css'

const plans = [
  {
    id: 'starter',
    name: 'Starter',
    monthlyPrice: 0,
    annualPrice: 0,
    period: '/mo',
    blurb: 'For small teams getting organized.',
    features: [
      'Up to 5 users',
      'Core workspace & tasks',
      '5GB storage',
      'Community support',
    ],
    cta: 'Start free',
    popular: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    monthlyPrice: 29,
    annualPrice: 23,
    period: '/mo',
    blurb: 'For growing teams that need speed and scale.',
    features: [
      'Unlimited users',
      'Advanced automations',
      '100GB storage',
      'Priority support',
      'SSO-ready (SAML)',
    ],
    cta: 'Start Pro trial',
    popular: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    monthlyPrice: null,
    annualPrice: null,
    period: '',
    blurb: 'Security, control, and white-glove onboarding.',
    features: [
      'Dedicated success manager',
      'Custom integrations',
      '99.99% SLA',
      'Advanced audit logs',
      'Volume pricing',
    ],
    cta: 'Talk to sales',
    popular: false,
  },
]

export function Pricing() {
  const [billing, setBilling] = useState('monthly')
  const [ref, visible] = useInView({ threshold: 0.1 })
  const annual = billing === 'annually'

  return (
    <section
      id="pricing"
      className={`${styles.section} sectionReveal ${visible ? 'visible' : ''}`}
      ref={ref}
    >
      <div className={styles.inner}>
        <h2 className={styles.title}>Simple, transparent pricing.</h2>

        <div className={styles.toggleWrap}>
          <span
            className={`${styles.toggleLabel} ${!annual ? styles.active : ''}`}
          >
            Monthly
          </span>
          <button
            type="button"
            className={styles.switch}
            role="switch"
            aria-checked={annual}
            onClick={() => setBilling(annual ? 'monthly' : 'annually')}
          >
            <span
              className={`${styles.knob} ${annual ? styles.on : ''}`}
              aria-hidden="true"
            />
            <span className="sr-only">Toggle annual billing</span>
          </button>
          <span
            className={`${styles.toggleLabel} ${annual ? styles.active : ''}`}
          >
            Annually
          </span>
          {annual && <span className={styles.save}>Save ~20%</span>}
        </div>

        <div className={styles.grid}>
          {plans.map((plan) => {
            const price =
              plan.monthlyPrice === null
                ? null
                : annual
                  ? plan.annualPrice
                  : plan.monthlyPrice

            return (
              <article
                key={plan.id}
                className={`${styles.card} ${plan.popular ? styles.popular : ''}`}
              >
                {plan.popular && (
                  <span className={styles.badge}>Most Popular</span>
                )}
                <h3 className={styles.tier}>{plan.name}</h3>
                <div className={styles.priceRow}>
                  {price === null ? (
                    <span className={styles.price}>Custom</span>
                  ) : (
                    <>
                      <span className={styles.price}>
                        {price === 0 ? '$0' : `$${price}`}
                      </span>
                      {plan.period && (
                        <span className={styles.period}>{plan.period}</span>
                      )}
                    </>
                  )}
                </div>
                <p className={styles.sub}>{plan.blurb}</p>
                <ul className={styles.list}>
                  {plan.features.map((f) => (
                    <li key={f}>
                      <span className={styles.check} aria-hidden="true">
                        ✓
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  className={plan.popular ? styles.btnPrimary : styles.btn}
                >
                  {plan.cta}
                </button>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
