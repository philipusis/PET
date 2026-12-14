import kupola01 from '../../assets/series/kupola-01.png'
import kupola02 from '../../assets/series/kupola-02.png'
import kupola03 from '../../assets/series/kupola-03.png'
import shared from '../../styles/shared.module.scss'
import { Button } from '../../ui/components/button'
import { Kicker } from '../../ui/components/kicker'
import styles from './styles.module.scss'

const SPECS = [
  { label: 'Объём', value: '1 л · 2 л' },
  { label: 'Рельеф', value: 'купола на корпусе' },
  { label: 'Материал', value: 'прозрачный ПЭТ' },
  { label: 'Крышка', value: 'белая или синяя' },
  { label: 'Ручка', value: 'у 2 л — переноска' },
  { label: 'Тираж', value: 'к Крещению и Пасхе' },
]

const MODELS = [
  { image: kupola01, volume: '1 л', name: 'Купола 01' },
  { image: kupola02, volume: '2 л', name: 'Купола 02' },
  { image: kupola03, volume: '1 л', name: 'Купола 03' },
]

export function Series() {
  return (
    <section className={styles.root} id="series">
      <div className={shared.container}>
        <div className={styles.intro}>
          <div>
            <Kicker>Спецсерия</Kicker>
            <h2 className={shared.sectionTitle}>Для святой воды</h2>
          </div>
          <p className={styles.lead}>
            Серия «Купола»: образ храма выдавлен прямо на корпусе — без этикетки и краски. Выпустим
            партию к Крещению и Пасхе.
          </p>
        </div>

        <div className={styles.panel}>
          <div className={styles.info}>
            <div className={styles.infoHead}>
              <h3>Серия «Купола»</h3>
              <span>3 формы</span>
            </div>
            <dl className={styles.specs}>
              {SPECS.map((row) => (
                <div key={row.label} className={styles.spec}>
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
            <div className={styles.actions}>
              <Button variant="primary">Обсудить тираж</Button>
              <Button variant="secondary" withDot={false}>
                Позвонить нам
              </Button>
            </div>
          </div>

          <div className={styles.models}>
            {MODELS.map((model) => (
              <article key={model.name} className={styles.card}>
                <img src={model.image} alt={`${model.name}, ${model.volume}`} />
                <div className={styles.cardCaption}>
                  <span>{model.volume}</span>
                  <span>{model.name}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
