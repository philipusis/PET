import { useEffect, useState } from 'react'
import styles from './styles.module.scss'

const NAV = [
  { href: '#catalog', label: 'В наличии' },
  { href: '#catalog', label: 'На заказ' },
  { href: '#series', label: 'Для святой воды' },
]

const MOBILE_NAV = [
  ...NAV,
  { href: '#how', label: 'Как мы работаем' },
  { href: '#contacts', label: 'Контакты' },
]

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  return (
    <header className={styles.root}>
      <div className={styles.inner}>
        <div className={styles.rowLogo}>
          <a className={styles.logo} href="#top" aria-label="ЛОГО — на главную">
            <span className={styles.logoText}>ЛОГО</span>
          </a>

          <div className={styles.mobileRight}>
            <a className={styles.mobileCta} href="#contacts">
              <span className={styles.mobileCtaDot} aria-hidden />
              Оставить заявку
            </a>
            <button
              type="button"
              className={[styles.burger, menuOpen ? styles.burgerOpen : '']
                .filter(Boolean)
                .join(' ')}
              aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>

        <div className={styles.rowNav}>
          <p className={styles.tagline}>Производство ПЭТ-бутылок</p>

          <nav className={styles.nav} aria-label="Основная навигация">
            <ul className={styles.links}>
              {NAV.map((item) => (
                <li key={item.label}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <a className={styles.cta} href="#contacts">
            <span className={styles.ctaDot} aria-hidden />
            Оставить заявку
          </a>
        </div>
      </div>

      {menuOpen ? (
        <nav className={styles.mobileMenu} aria-label="Мобильная навигация">
          <ul className={styles.mobileLinks}>
            {MOBILE_NAV.map((item) => (
              <li key={item.label}>
                <a href={item.href} onClick={() => setMenuOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  )
}
