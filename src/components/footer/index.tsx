import shared from '../../styles/shared.module.scss'
import { Button } from '../../ui/components/button'
import { Logo } from '../../ui/components/logo'
import styles from './styles.module.scss'

export function Footer() {
  return (
    <footer className={styles.root} id="contacts">
      <div className={shared.container}>
        <div className={styles.cols}>
          <div className={styles.brand}>
            <Logo />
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
            <a className={styles.phone} href="tel:89258269853">
              8 (925) 826-98-53
            </a>
            <a className={styles.phone} href="tel:89165635396">
              8 (916) 563-53-96
            </a>  
            {/* <a href="mailto:info@plavno.ru">info@plavno.ru</a> */}
          </div>

          {/* <div>
            <h3>Информация</h3>
            <ul>
              <li>
                <a href="#top">Блог</a>
              </li>
              <li>
                <a href="#top">Юридические документы</a>
              </li>
            </ul>
          </div> */}
        </div>

        <div className={styles.bottom}>
          <div>
            <p>© ПЭТ СП — ПРОИЗВОДСТВО ПЭТ-БУТЫЛОК, 2021–2026. ВСЕ ПРАВА ЗАЩИЩЕНЫ</p>
            <p className={styles.legal}>
              ОИП Пономарев Сергей Валерьевич. Юридический адрес: 141320, Московская обл., Сергиево-Посадский р-н, г. Пересвет, ул. Королева, дом 14, кв 86.
              ОГРНИП 318500700034771
              ИНН 504203876411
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
