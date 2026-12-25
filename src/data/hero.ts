import card025 from '../assets/hero/card-025.png'
import card05 from '../assets/hero/card-05.png'
import card1 from '../assets/hero/card-1.png'
import card15 from '../assets/hero/card-15.png'
import card5 from '../assets/hero/card-5.png'

export type HeroSlide = {
  id: string
  image: string
  hasSidePadding?: boolean
  volume: string
  captionTitle: string
  captionMeta: string
  indexLabel: string
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: '025',
    image: card025,
    volume: '0,25 Л',
    captionTitle: 'БУТЫЛКИ 0,25 Л',
    captionMeta: 'МОДЕЛЕЙ: 2 · В НАЛИЧИИ И НА ЗАКАЗ',
    indexLabel: '01 / 05',
  },
  {
    id: '05',
    image: card05,
    hasSidePadding: true,
    volume: '0,5 Л',
    captionTitle: 'БУТЫЛКИ 0,5 Л',
    captionMeta: 'МОДЕЛЕЙ: 1 · В НАЛИЧИИ И НА ЗАКАЗ',
    indexLabel: '02 / 05',
  },
  {
    id: '1',
    image: card1,
    hasSidePadding: true,
    volume: '1 Л',
    captionTitle: 'БУТЫЛКИ 1 Л',
    captionMeta: 'МОДЕЛЕЙ: 5 · В НАЛИЧИИ И НА ЗАКАЗ',
    indexLabel: '03 / 05',
  },
  {
    id: '15',
    image: card15,
    hasSidePadding: true,
    volume: '1,5 Л',
    captionTitle: 'БУТЫЛКИ 1,5 Л',
    captionMeta: 'МОДЕЛЕЙ: 4 · В НАЛИЧИИ И НА ЗАКАЗ',
    indexLabel: '04 / 05',
  },
  {
    id: '5',
    image: card5,
    volume: '5 Л',
    captionTitle: 'БУТЫЛКИ 5 Л',
    captionMeta: 'МОДЕЛЕЙ: 1 · В НАЛИЧИИ И НА ЗАКАЗ',
    indexLabel: '05 / 05',
  },
]
