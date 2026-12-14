import type { ButtonHTMLAttributes } from 'react'
import styles from './styles.module.scss'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  direction: 'prev' | 'next'
}

export function PixelArrow({ direction, className = '', ...rest }: Props) {
  return (
    <button
      type="button"
      className={[styles.root, styles[direction], className].filter(Boolean).join(' ')}
      {...rest}
    >
      <span className={styles.icon} aria-hidden>
        <span className={`${styles.dot} ${styles.dotTip}`} />
        <span className={`${styles.dot} ${styles.dotMidA}`} />
        <span className={`${styles.dot} ${styles.dotMidB}`} />
        <span className={`${styles.dot} ${styles.dotTailA}`} />
        <span className={`${styles.dot} ${styles.dotTailB}`} />
      </span>
    </button>
  )
}
