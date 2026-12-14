import { useEffect, useRef, useState } from 'react'
import shared from '../../styles/shared.module.scss'
import { Kicker } from '../../ui/components/kicker'
import styles from './styles.module.scss'

const STEPS = [
  {
    n: '01',
    title: 'Обсуждаем',
    text: 'Подбираем подходящую модель под ваш продукт.',
  },
  {
    n: '02',
    title: 'Согласуем',
    text: 'Объём, тираж и сроки производства.',
  },
  {
    n: '03',
    title: 'Производим',
    text: 'Популярные модели в наличии, остальное на заказ.',
  },
  {
    n: '04',
    title: 'Доставляем',
    text: 'Договариваемся о сроках и способе доставки.',
  },
]

const STEP_MS = 1800

export function Steps() {
  const rootRef = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    const el = rootRef.current
    if (!el) return

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setRunning(true)
      },
      { threshold: 0.35 },
    )

    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!running) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setActive(4)
      return
    }

    setActive(1)
    const id = window.setInterval(() => {
      setActive((prev) => (prev >= 4 ? 1 : prev + 1))
    }, STEP_MS)

    return () => window.clearInterval(id)
  }, [running])

  return (
    <section className={styles.root} id="how" ref={rootRef}>
      <div className={`${shared.container} ${styles.inner}`}>
        <div>
          <Kicker>Как мы работаем</Kicker>
          <h2 className={shared.sectionTitle}>
            От идеи
            <br />
            до доставки
          </h2>
        </div>

        <ol className={styles.list}>
          {STEPS.map((step, index) => {
            const stepNum = index + 1
            const state =
              active === 0
                ? 'idle'
                : stepNum < active
                  ? 'done'
                  : stepNum === active
                    ? 'active'
                    : 'todo'

            return (
              <li
                key={step.n}
                className={[styles.item, styles[`item_${state}`]].join(' ')}
              >
                <div className={styles.track} aria-hidden>
                  <span className={styles.progress} />
                </div>

                <div className={styles.top}>
                  <span className={styles.badge} aria-hidden>
                    <span className={styles.icon}>
                      <span className={styles.sq} />
                      <span className={styles.sq} />
                      <span className={styles.sq} />
                      <span className={styles.sq} />
                      <span className={styles.sq} />
                    </span>
                    <span className={styles.num}>{step.n}</span>
                  </span>
                  <span className={styles.title}>{step.title}</span>
                </div>
                <p className={styles.text}>{step.text}</p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
