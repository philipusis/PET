import type { ReactNode } from 'react'
import styles from './styles.module.scss'

type Props = {
  children: ReactNode
  className?: string
}

export function Kicker({ children, className = '' }: Props) {
  return (
    <p className={[styles.root, className].filter(Boolean).join(' ')}>
      <span className={styles.dot} aria-hidden />
      {children}
    </p>
  )
}
