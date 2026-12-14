import type { ButtonHTMLAttributes, ReactNode } from 'react'
import styles from './styles.module.scss'

type Variant = 'primary' | 'secondary' | 'pill'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  withDot?: boolean
  children: ReactNode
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
  ...rest
}: Props) {
  return (
    <button
      type="button"
      className={[styles.root, variantClass[variant], className].filter(Boolean).join(' ')}
      {...rest}
    >
      {withDot ? <span className={styles.dot} aria-hidden /> : null}
      <span className={styles.label}>{children}</span>
    </button>
  )
}
