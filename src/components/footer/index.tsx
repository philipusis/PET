import shared from '../../styles/shared.module.scss'
import { Button } from '../../ui/components/button'
import styles from './styles.module.scss'

export function Footer() {
  return (
    <footer className={styles.root} id="contacts">
      <div className={shared.container}>
        <div className={styles.cols}>
          <div className={styles.brand}>
            <a className={styles.logo} href="#top" aria-label="ЛОГО — на главную">
              <span className={styles.logoText}>ЛОГО</span>
            </a>
            <p>Производство ПЭТ-бутылок. Серийные модели в наличии и изготовление на заказ.</p>
            <Button variant="pill">Оставить заявку</Button>
          </div>

          <div>
            <h3>Навигация</h3>
            <ul>
              <li>
                <a href="#catalog">В наличии</a>
              </li>
              <li>
                <a href="#catalog">На заказ</a>
              </li>
              <li>
                <a href="#series">Для святой воды</a>
              </li>
              <li>
                <a href="#how">Как мы работаем</a>
              </li>
              <li>
                <a href="#contacts">Контакты</a>
              </li>
            </ul>
          </div>

          <div>
            <h3>Контакты</h3>
            <p className={styles.muted}>Поддержка клиентов и партнёров</p>
            <a className={styles.phone} href="tel:88003338633">
              8 (800) 333-86-33
            </a>
            <a href="mailto:info@plavno.ru">info@plavno.ru</a>
          </div>

          <div>
            <h3>Информация</h3>
            <ul>
              <li>
                <a href="#top">Блог</a>
              </li>
              <li>
                <a href="#top">Юридические документы</a>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <div>
            <p>© ЛОГО — ПРОИЗВОДСТВО ПЭТ-БУТЫЛОК, 2021–2026. ВСЕ ПРАВА ЗАЩИЩЕНЫ</p>
            <p className={styles.legal}>
              ООО «ИФС». Юридический адрес: 119270, Москва, Лужники, 24 стр. 24. ОГРН 1217800074678,
              ИНН/КПП 7842192225 / 770401001
            </p>
          </div>
          <a className={styles.up} href="#top">
            Наверх ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
