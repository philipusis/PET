import { useState } from 'react'
import heroBg from '../../assets/hero/bg.png'
import gridLines from '../../assets/hero/grid-lines.png'
import heroVideo from '../../assets/hero/hero.webm'
import { HERO_SLIDES } from '../../data/hero'
import shared from '../../styles/shared.module.scss'
import { Button } from '../../ui/components/button'
import { Kicker } from '../../ui/components/kicker'
import { PixelArrow } from '../../ui/components/pixel-arrow'
import { RingCarousel } from '../../ui/widgets/ring-carousel'
import styles from './styles.module.scss'

function normalizeIndex(index: number) {
  const count = HERO_SLIDES.length
  return ((index % count) + count) % count
}

export function Hero() {
  const [active, setActive] = useState(0)
  const slide = HERO_SLIDES[active] ?? HERO_SLIDES[0]

  const go = (next: number) => setActive(normalizeIndex(next))

  return (
    <section className={styles.root} id="top">
      <div className={styles.bg} aria-hidden>
        <div className={styles.bgBase} />
        <video
          className={styles.bgVideo}
          src={heroVideo}
          poster={heroBg}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
        <img className={styles.bgPoster} src={heroBg} alt="" />
        <img className={styles.grid} src={gridLines} alt="" />
        <div className={styles.glow} />
        <div className={styles.underlay} />
      </div>

      <div className={`${styles.copy} ${shared.container}`}>
        <div>
          <Kicker>Серийно и под ваш продукт</Kicker>
          <h1 className={styles.title}>
            Ваш продукт
            <br />
            в превосходной форме
          </h1>
        </div>
        <div>
          <p className={styles.text}>
            Популярные модели — в наличии. Под ваш продукт разработаем форму и выпустим тираж в
            согласованные сроки.
          </p>
          <div className={styles.actions}>
            <Button variant="primary">Позвонить нам</Button>
            <Button
              variant="secondary"
              withDot={false}
              onClick={() => {
                document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              В каталог
            </Button>
          </div>
        </div>
      </div>

      <div className={styles.carousel}>
        <RingCarousel active={active} onChange={setActive} />
      </div>

      <div className={`${styles.footer} ${shared.container}`}>
        <div className={styles.caption}>
          <p className={styles.captionTitle}>{slide.captionTitle}</p>
          <p className={styles.captionMeta}>{slide.captionMeta}</p>
        </div>
        <div className={styles.controls}>
          <PixelArrow
            direction="prev"
            aria-label="Предыдущий слайд"
            onClick={() => go(active - 1)}
          />
          <PixelArrow
            direction="next"
            aria-label="Следующий слайд"
            onClick={() => go(active + 1)}
          />
        </div>
        <div className={styles.progress} role="tablist" aria-label="Слайды hero">
          {HERO_SLIDES.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={[styles.seg, index === active ? styles.segActive : '']
                .filter(Boolean)
                .join(' ')}
              aria-label={`Слайд ${index + 1}`}
              aria-selected={index === active}
              onClick={() => go(index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
