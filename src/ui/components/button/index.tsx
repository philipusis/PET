import type { ReactNode } from 'react'
import styles from './styles.module.scss'
import { isMobile, scrollToContacts } from '../../../shared/utils'

type Variant = 'primary' | 'secondary' | 'pill'

type Props = {
  variant?: Variant
  withDot?: boolean
  children: ReactNode
  className?: string
  onClick?: () => void
}

const variantClass: Record<Variant, string> = {
  primary: styles.primary,
  secondary: styles.secondary,
  pill: styles.pill,
}

export function Button({
  variant = 'primary',
  withDot = variant === 'primary' || variant === 'pill',
  children,
  className = '',
  onClick
}: Props) {
  if (!isMobile()) {
    return (
      <button
        onClick={onClick ? onClick : scrollToContacts}
        className={[styles.root, variantClass[variant], className].filter(Boolean).join(' ')}
      >
        {withDot ? <span className={styles.dot} aria-hidden /> : null}
        <span className={styles.label}>{children}</span>
      </button>
    )
  } else {
    return (
      <a className={[styles.root, variantClass[variant], className].filter(Boolean).join(' ')} onClick={onClick} href="tel:89258269853">
        {withDot ? <span className={styles.dot} aria-hidden /> : null}
        <span className={styles.label}>{children}</span>
      </a>
    )
  }
}
