import logo from '../../../assets/logo/PET_SP_full.svg'
import styles from './styles.module.scss'

export function Logo() {
  return (
    <a className={styles.root} href="#top" aria-label="ПЭТ СП — на главную">
      <img src={logo} alt="ПЭТ СП" width={563} height={215} />
    </a>
  )
}
