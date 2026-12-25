import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react'
import { HERO_SLIDES, type HeroSlide } from '../../../data/hero'
import styles from './styles.module.scss'

/** 10 slots like Figma Ring — 5 unique models duplicated around the circle */
const UNIQUE = HERO_SLIDES.length
const SLOT_COUNT = UNIQUE * 2
const STEP = 360 / SLOT_COUNT // 36°
const DRAG_THRESHOLD = 40
// const AUTOPLAY_MS = 5000
const AUTOPLAY_MS = -1

type Props = {
  active: number
  onChange: (index: number) => void
  autoplayMs?: number
}

function wrap(index: number, count: number) {
  return ((index % count) + count) % count
}

/** Nearest unbounded ring slot whose content matches unique index */
function nearestSlotForUnique(uniqueIndex: number, fromSlot: number) {
  const period = UNIQUE
  const k = Math.round((fromSlot - uniqueIndex) / period)
  let best = uniqueIndex + k * period
  for (const kk of [k - 1, k + 1]) {
    const slot = uniqueIndex + kk * period
    if (Math.abs(slot - fromSlot) < Math.abs(best - fromSlot)) best = slot
  }
  return best
}

export function RingCarousel({
  active,
  onChange,
  autoplayMs = AUTOPLAY_MS,
}: Props) {
  const slots = useMemo(
    () =>
      Array.from({ length: SLOT_COUNT }, (_, slot) => ({
        slot,
        item: HERO_SLIDES[slot % UNIQUE] as HeroSlide,
      })),
    [],
  )

  const [rotation, setRotation] = useState(-active * STEP)
  const [dragging, setDragging] = useState(false)
  const dragOrigin = useRef<{ x: number; rot: number } | null>(null)
  const slotRef = useRef(active)
  const onChangeRef = useRef(onChange)

  useEffect(() => {
    onChangeRef.current = onChange
  }, [onChange])

  useEffect(() => {
    const currentUnique = wrap(slotRef.current, UNIQUE)
    if (currentUnique === active) return
    const targetSlot = nearestSlotForUnique(active, slotRef.current)
    slotRef.current = targetSlot
    setRotation(-targetSlot * STEP)
  }, [active])

  const stepBy = (dir: -1 | 1) => {
    const nextSlot = slotRef.current + dir
    slotRef.current = nextSlot
    setRotation(-nextSlot * STEP)
    onChangeRef.current(wrap(nextSlot, UNIQUE))
  }

  useEffect(() => {
    console.log(autoplayMs) 
    if (autoplayMs <= 0 || dragging) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const id = window.setInterval(() => {
      stepBy(1)
    }, autoplayMs)

    return () => window.clearInterval(id)
  }, [autoplayMs, dragging, active])

  const goToUnique = (uniqueIndex: number) => {
    const targetSlot = nearestSlotForUnique(uniqueIndex, slotRef.current)
    slotRef.current = targetSlot
    setRotation(-targetSlot * STEP)
    onChange(wrap(uniqueIndex, UNIQUE))
  }

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    setDragging(true)
    dragOrigin.current = { x: e.clientX, rot: rotation }
  }

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging || !dragOrigin.current) return
    const dx = e.clientX - dragOrigin.current.x
    setRotation(dragOrigin.current.rot + dx * 0.22)
  }

  const endDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging || !dragOrigin.current) return
    setDragging(false)
    const dx = e.clientX - dragOrigin.current.x
    dragOrigin.current = null

    const nearest = Math.round(-rotation / STEP)
    if (nearest !== slotRef.current) {
      slotRef.current = nearest
      setRotation(-nearest * STEP)
      onChange(wrap(nearest, UNIQUE))
      return
    }

    if (Math.abs(dx) > DRAG_THRESHOLD) {
      stepBy(dx < 0 ? 1 : -1)
      return
    }

    setRotation(-slotRef.current * STEP)
  }


  return (
    <div
      className={[styles.root, dragging ? styles.dragging : ''].filter(Boolean).join(' ')}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      <div className={styles.stage}>
        <div className={styles.ring} style={{ transform: `rotateY(${rotation}deg)` }}>
          {slots.map(({ slot, item }) => {
            const frontSlot = wrap(Math.round(-rotation / STEP), SLOT_COUNT)
            const dist = Math.min(
              Math.abs(slot - frontSlot),
              SLOT_COUNT - Math.abs(slot - frontSlot),
            )

            const visible = dist <= 2
            const isFace = dist <= 1

            return (
              <button
                key={`${item.id}-${slot}`}
                type="button"
                className={[
                  styles.card,
                  item.hasSidePadding ? styles.extendEdges : '',
                  dist === 0 ? styles.active : '',
                  isFace ? styles.face : styles.side,
                  visible ? '' : styles.back,
                ]
                  .filter(Boolean)
                  .join(' ')}
                style={{
                  transform: `rotateY(${slot * STEP}deg) translateZ(var(--ring-radius)) scale(calc(1 / var(--oversample)))`,
                  backgroundImage: item.hasSidePadding ? `url("${item.image}")` : undefined,
                }}
                tabIndex={visible ? 0 : -1}
                aria-hidden={!visible}
                onClick={(e) => {
                  e.stopPropagation()
                  if (!visible) return
                  goToUnique(slot % UNIQUE)
                }}
                aria-current={active === slot % UNIQUE && dist === 0 ? 'true' : undefined}
                aria-label={`ПЭТ-бутылка ${item.volume}`}
              >
                <img src={item.image} alt="" draggable={false} />
                <div className={`${styles.meta} ${styles.metaTop}`}>
                  <span>ПЭТ-БУТЫЛКА</span>
                  <span>{item.indexLabel}</span>
                </div>
                <div className={`${styles.meta} ${styles.metaBottom}`}>
                  <span className={styles.volume}>{item.volume}</span>
                  <span className={styles.cardDot} aria-hidden />
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
