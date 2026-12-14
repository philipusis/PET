import { useEffect } from "react";
import { createPortal } from "react-dom";
import type { CatalogModel } from "../../../data/catalog";
import { Button } from "../../../ui/components/button";
import { Kicker } from "../../../ui/components/kicker";
import styles from "./styles.module.scss";

type Props = {
  model: CatalogModel | null;
  onClose: () => void;
};

const DEFAULT_DESCRIPTION =
  "Короткое описание: для каких продуктов подходит модель, варианты крышек и цвета";

export function ModelModal({ model, onClose }: Props) {
  useEffect(() => {
    if (!model) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [model, onClose]);

  if (!model) return null;

  const specs = [
    { label: "Объём", value: model.volumeLabel },
    { label: "Цвет", value: model.color ?? "прозрачный" },
    { label: "Горловина", value: model.neck ?? "—" },
    { label: "Вес преформы", value: model.preformWeight ?? "—" },
    { label: "Наличие", value: model.availability ?? "в наличии / на заказ" },
  ];

  return createPortal(
    <div
      className={styles.overlay}
      onClick={onClose}
      role="presentation"
    >
      <div
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="model-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className={styles.close}
          onClick={onClose}
          aria-label="Закрыть"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden
          >
            <path
              d="M5 5l10 10M15 5L5 15"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <div className={styles.photo}>
          {model.image ? (
            <img
              className={styles.photoImg}
              src={model.image}
              alt={`ПЭТ-бутылка ${model.volumeLabel}, ${model.name}`}
            />
          ) : null}
        </div>

        <div className={styles.content}>
          <Kicker className={styles.kicker}>{model.name}</Kicker>

          <h2 id="model-modal-title" className={styles.title}>
            ПЭТ-бутылка {model.volumeLabel}
          </h2>

          <dl className={styles.specs}>
            {specs.map((row) => (
              <div key={row.label} className={styles.specRow}>
                <dt className={styles.specLabel}>{row.label}</dt>
                <dd className={styles.specValue}>{row.value}</dd>
              </div>
            ))}
          </dl>

          <p className={styles.description}>
            {model.description ?? DEFAULT_DESCRIPTION}
          </p>

          <div className={styles.actions}>
            <Button variant="primary" className={styles.actionBtn}>
              Запросить цену
            </Button>
            <Button variant="secondary" className={styles.actionBtn}>
              Позвонить
            </Button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
