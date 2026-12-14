import { useCallback, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Intro from './components/Intro.jsx'
import Featured from './components/Featured.jsx'
import Menu from './components/Menu.jsx'
import Fridge from './components/Fridge.jsx'
import Discover from './components/Discover.jsx'
import Visit from './components/Visit.jsx'
import Footer from './components/Footer.jsx'
import ProductSheet from './components/ProductSheet.jsx'
import SearchOverlay from './components/SearchOverlay.jsx'
import PicksSheet from './components/PicksSheet.jsx'
import QRModal from './components/QRModal.jsx'
import BottomNav from './components/BottomNav.jsx'
import ConceptBanner from './components/ConceptBanner.jsx'
import { PicksContext, usePicksState } from './hooks/usePicks.js'
import { useReveal } from './hooks/useReveal.js'
import { site } from './data/site.js'

export default function App() {
  const picks = usePicksState()
  const [product, setProduct] = useState(null)
  const [search, setSearch] = useState(false)
  const [picksOpen, setPicksOpen] = useState(false)
  const [qr, setQr] = useState(false)
  useReveal()

  const open = useCallback((p) => { setSearch(false); setProduct(p) }, [])
  const close = useCallback(() => setProduct(null), [])
  const closeSearch = useCallback(() => setSearch(false), [])

  return (
    <PicksContext.Provider value={picks}>
      <Header onSearch={() => setSearch(true)} onPicks={() => setPicksOpen(true)} onQR={() => setQr(true)} />
      <main>
        <Hero />
        <Intro />
        <Featured onOpen={open} />
        <Menu onOpen={open} onSearch={() => setSearch(true)} />
        <Fridge onOpen={open} />
        <Discover onOpen={open} />
        <Visit />
      </main>
      <Footer onQR={() => setQr(true)} />
      <BottomNav />
      {site.showConceptBanner && <ConceptBanner />}

      <ProductSheet product={product} onClose={close} />
      <SearchOverlay open={search} onClose={closeSearch} onOpen={open} />
      <PicksSheet open={picksOpen} onClose={() => setPicksOpen(false)} onBrowse={() => setTimeout(() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' }), 60)} />
      <QRModal open={qr} onClose={() => setQr(false)} />
    </PicksContext.Provider>
  )
}
