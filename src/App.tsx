import { Catalog } from './components/catalog'
import { Cta } from './components/cta'
import { Footer } from './components/footer'
import { Header } from './components/header'
import { Hero } from './components/hero'
import { Series } from './components/series'
import { Steps } from './components/steps'
import styles from './App.module.scss'

function App() {
  return (
    <div className={styles.page}>
      <Header />
      <main>
        <Hero />
        <Catalog />
        <Steps />
        <Series />
        <Cta />
      </main>
      <Footer />
    </div>
  )
}

export default App
