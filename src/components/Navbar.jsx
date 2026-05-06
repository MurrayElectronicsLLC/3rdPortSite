import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import styles from './Navbar.module.css'

const links = [
  { href: '#product', label: 'Product' },
  { href: '#features', label: 'Features' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#', label: 'Docs' },
  { href: '#', label: 'Blog' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header
        className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}
      >
        <div className={styles.inner}>
          <a href="#" className={styles.brand} onClick={closeMenu}>
            <span className={styles.logoMark} aria-hidden="true">
              {Array.from({ length: 9 }).map((_, i) => (
                <span key={i} />
              ))}
            </span>
            Nexus
          </a>

          <nav aria-label="Primary">
            <ul className={styles.navLinks}>
              {links.map(({ href, label }) => (
                <li key={label}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.actions}>
            <button type="button" className={styles.ghost}>
              Log In
            </button>
            <button type="button" className={styles.primary}>
              Get Started Free
            </button>
          </div>

          <button
            type="button"
            className={`${styles.hamburger} ${menuOpen ? styles.open : ''}`}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      {menuOpen &&
        createPortal(
          <div
            id="mobile-nav"
            className={styles.overlay}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <nav>
              <ul className={styles.overlayNav}>
                {links.map(({ href, label }) => (
                  <li key={label}>
                    <a href={href} onClick={closeMenu}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className={styles.overlayActions}>
              <button type="button" className={styles.ghost}>
                Log In
              </button>
              <button type="button" className={styles.primary}>
                Get Started Free
              </button>
            </div>
          </div>,
          document.body
        )}
    </>
  )
}
