import bottle from "../../assets/cta/bottle-neck.png";
import glow from "../../assets/cta/glow.png";
import shared from "../../styles/shared.module.scss";
import { Button } from "../../ui/components/button";
import styles from "./styles.module.scss";

export function Cta() {
  return (
    <section className={styles.root}>
      <div className={shared.container}>
        <div className={styles.panel}>
          <img className={styles.glow} src={glow} alt="" aria-hidden />

          <div className={styles.content}>
            <h2 className={styles.title}>
              Ваш продукт достоин превосходной формы.
              <br />
              Обсудим*, какой она будет.
            </h2>
            <p className={styles.note}>
              *Популярные модели в наличии. Ассортимент и объёмы уточняйте у
              менеджеров. Изготовление на заказ — в согласованные сроки.
            </p>
            <Button variant="pill">Позвонить нам</Button>
          </div>

          <div className={styles.visual} aria-hidden>
            <img src={bottle} alt="" />
          </div>
        </div>
      </div>
    </section>
  );
}
