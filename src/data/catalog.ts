import m02501 from '../assets/catalog/m025-01.png'
import m02502 from '../assets/catalog/m025-02.png'
import m0501 from '../assets/catalog/m05-01.png'
import m101 from '../assets/catalog/m1-01.png'
import m102 from '../assets/catalog/m1-02.png'
import m103 from '../assets/catalog/m1-03.png'
import m104 from '../assets/catalog/m1-04.png'
import m105 from '../assets/catalog/m1-05.png'
import m1501 from '../assets/catalog/m15-01.png'
import m1502 from '../assets/catalog/m15-02.png'
import m1503 from '../assets/catalog/m15-03.png'
import m1504 from '../assets/catalog/m15-04.png'
import m301 from '../assets/catalog/m3-01.png'
import m501 from '../assets/catalog/m5-01.png'

export type VolumeKey = 'all' | '0.25' | '0.5' | '1' | '1.5' | '2' | '3' | '5'

export type CatalogModel = {
  id: string
  volume: Exclude<VolumeKey, 'all'>
  volumeLabel: string
  name: string
  image?: string
  soon?: boolean
  color?: string
  neck?: string
  preformWeight?: string
  availability?: string
  description?: string
}

export const VOLUME_FILTERS: { key: VolumeKey; label: string; count: number | 'скоро' }[] = [
  { key: 'all', label: 'Все объёмы', count: 14 },
  { key: '0.25', label: '0,25 л', count: 2 },
  { key: '0.5', label: '0,5 л', count: 1 },
  { key: '1', label: '1 л', count: 5 },
  { key: '1.5', label: '1,5 л', count: 4 },
  { key: '2', label: '2 л', count: 'скоро' },
  { key: '3', label: '3 л', count: 1 },
  { key: '5', label: '5 л', count: 1 },
]

export const CATALOG_MODELS: CatalogModel[] = [
  { id: 'm025-01', volume: '0.25', volumeLabel: '0,25 л', name: 'Модель 01', image: m02501, color: 'прозрачный' },
  { id: 'm025-02', volume: '0.25', volumeLabel: '0,25 л', name: 'Модель 02', image: m02502, color: 'коричневый' },
  { id: 'm05-01', volume: '0.5', volumeLabel: '0,5 л', name: 'Модель 01', image: m0501, color: 'прозрачный' },
  { id: 'm1-01', volume: '1', volumeLabel: '1 л', name: 'Модель 01', image: m101, color: 'прозрачный' },
  { id: 'm1-02', volume: '1', volumeLabel: '1 л', name: 'Модель 02', image: m102, color: 'прозрачный' },
  { id: 'm1-03', volume: '1', volumeLabel: '1 л', name: 'Модель 03', image: m103, color: 'прозрачный' },
  { id: 'm1-04', volume: '1', volumeLabel: '1 л', name: 'Модель 04', image: m104, color: 'коричневый' },
  { id: 'm1-05', volume: '1', volumeLabel: '1 л', name: 'Модель 05', image: m105, color: 'прозрачный' },
  { id: 'm15-01', volume: '1.5', volumeLabel: '1,5 л', name: 'Модель 01', image: m1501, color: 'прозрачный' },
  { id: 'm15-02', volume: '1.5', volumeLabel: '1,5 л', name: 'Модель 02', image: m1502, color: 'прозрачный' },
  { id: 'm15-03', volume: '1.5', volumeLabel: '1,5 л', name: 'Модель 03', image: m1503, color: 'коричневый' },
  { id: 'm15-04', volume: '1.5', volumeLabel: '1,5 л', name: 'Модель 04', image: m1504, color: 'коричневый' },
  { id: 'm3-01', volume: '3', volumeLabel: '3 л', name: 'Модель 01', image: m301, color: 'прозрачный' },
  { id: 'm5-01', volume: '5', volumeLabel: '5 л', name: 'Модель 01', image: m501, color: 'прозрачный' },
  { id: 'm2-soon', volume: '2', volumeLabel: '2 л', name: 'Скоро в каталоге', soon: true },
]
