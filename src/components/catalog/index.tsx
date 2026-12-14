import { useEffect, useMemo, useRef, useState } from "react";
import drawing from "../../assets/catalog/drawing.png";
import soonBottle from "../../assets/catalog/soon-bottle.svg";
import {
  CATALOG_MODELS,
  VOLUME_FILTERS,
  type CatalogModel,
  type VolumeKey,
} from "../../data/catalog";
import shared from "../../styles/shared.module.scss";
import { Kicker } from "../../ui/components/kicker";
import { ModelModal } from "./model-modal";
import styles from "./styles.module.scss";

export function Catalog() {
  const [volume, setVolume] = useState<VolumeKey>("all");
  const [collapsed, setCollapsed] = useState(false);
  const [drawingActive, setDrawingActive] = useState(false);
  const [selectedModel, setSelectedModel] = useState<CatalogModel | null>(null);
  const drawingRef = useRef<HTMLDivElement>(null);

  const models = useMemo(() => {
    if (volume === "all") return CATALOG_MODELS.filter((m) => !m.soon);
    return CATALOG_MODELS.filter((m) => m.volume === volume);
  }, [volume]);

  const visibleCount = models.length;

  useEffect(() => {
    const el = drawingRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setDrawingActive(true);
      },
      { threshold: 0.35 },
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className={styles.root} id="catalog">
      <div className={shared.container}>
        <h2 className={`${shared.sectionTitle} ${styles.heading}`}>
          Все модели
        </h2>

        <div className={styles.panel}>
          <div className={styles.head}>
            <div>
              <Kicker>Каталог</Kicker>
              <p className={styles.count}>14 моделей</p>
              <p className={styles.range}>
                от 0,25 до 5 л в наличии и на заказ
              </p>
            </div>

            <div
              ref={drawingRef}
              className={[
                styles.drawing,
                drawingActive ? styles.drawingActive : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <img src={drawing} alt="" />
            </div>

            <button
              type="button"
              className={styles.toggle}
              onClick={() => setCollapsed((v) => !v)}
              aria-expanded={!collapsed}
            >
              <span className={styles.toggleLabel}>
                {collapsed ? "Развернуть" : "Свернуть"}
              </span>
              <span
                className={[
                  styles.toggleKnob,
                  collapsed ? styles.toggleKnobDown : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                aria-hidden
              >
                <span className={styles.pixelArrow}>
                  <span className={`${styles.pixel} ${styles.pixelTip}`} />
                  <span className={`${styles.pixel} ${styles.pixelMidA}`} />
                  <span className={`${styles.pixel} ${styles.pixelMidB}`} />
                  <span className={`${styles.pixel} ${styles.pixelTailA}`} />
                  <span className={`${styles.pixel} ${styles.pixelTailB}`} />
                </span>
              </span>
            </button>
          </div>

          {!collapsed ? (
            <div className={styles.body}>
              <aside aria-label="Фильтр по объёму">
                <p className={styles.filtersLabel}>ОБЪЕМ</p>
                <ul className={styles.filtersList}>
                  {VOLUME_FILTERS.map((item) => (
                    <li key={item.key}>
                      <button
                        type="button"
                        className={[
                          styles.filter,
                          volume === item.key ? styles.filterActive : "",
                        ]
                          .filter(Boolean)
                          .join(" ")}
                        onClick={() => setVolume(item.key)}
                      >
                        <span>{item.label}</span>
                        <span className={styles.filterCount}>{item.count}</span>
                      </button>
                    </li>
                  ))}
                </ul>
                <p className={styles.hint}>
                  Выберите объём, чтобы показать подходящие модели.
                </p>
              </aside>

              <div>
                <div className={styles.gridHead}>
                  <h3>Все модели</h3>
                  <span>{visibleCount}</span>
                </div>
                <div className={styles.grid}>
                  {models.map((model) => (
                    <article
                      key={model.id}
                      className={[
                        styles.card,
                        model.soon ? styles.cardSoon : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                      role={model.soon ? undefined : "button"}
                      tabIndex={model.soon ? undefined : 0}
                      onClick={
                        model.soon
                          ? undefined
                          : () => setSelectedModel(model)
                      }
                      onKeyDown={
                        model.soon
                          ? undefined
                          : (e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                setSelectedModel(model);
                              }
                            }
                      }
                    >
                      {!model.soon ? (
                        <div className={styles.cropMarks} aria-hidden>
                          <span
                            className={`${styles.cropMark} ${styles.cropMarkTl}`}
                          />
                          <span
                            className={`${styles.cropMark} ${styles.cropMarkTr}`}
                          />
                          <span
                            className={`${styles.cropMark} ${styles.cropMarkBl}`}
                          />
                          <span
                            className={`${styles.cropMark} ${styles.cropMarkBr}`}
                          />
                        </div>
                      ) : null}

                      {model.soon ? (
                        <div className={styles.soonPlaceholder}>
                          <img
                            className={styles.soonBottle}
                            src={soonBottle}
                            alt=""
                          />
                          <p className={styles.soonHint}>Фото готовится</p>
                        </div>
                      ) : (
                        <div className={styles.cardPhoto}>
                          <img src={model.image} alt="" />
                        </div>
                      )}

                      <div className={styles.cardCaption}>
                        <span className={styles.cardVolume}>
                          {model.volumeLabel}
                        </span>
                        <span className={styles.cardName}>
                          {model.soon ? "Скоро в каталоге" : model.name}
                        </span>
                        <span className={styles.cardMore}>
                          Подробнее
                          <svg
                            className={styles.cardMoreIcon}
                            width="20"
                            height="20"
                            viewBox="0 0 20 20"
                            fill="none"
                            aria-hidden
                          >
                            <path
                              d="M7.5 5l5 5-5 5"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <ModelModal
        model={selectedModel}
        onClose={() => setSelectedModel(null)}
      />
    </section>
  );
}
