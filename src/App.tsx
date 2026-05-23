import { useState } from 'react'
import LenisProvider from './components/LenisProvider'
import LoadingScreen from './components/LoadingScreen'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import SelectedWorks from './components/SelectedWorks'
import Journal from './components/Journal'
import Explorations from './components/Explorations'
import Stats from './components/Stats'
import Contact from './components/Contact'

export default function App() {
  const [loading, setLoading] = useState(true)

  return (
    <>
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      {!loading && (
        <LenisProvider>
          <Navbar />
          <Hero />
          <SelectedWorks />
          <Journal />
          <Explorations />
          <Stats />
          <Contact />
        </LenisProvider>
      )}
    </>
  )
}
