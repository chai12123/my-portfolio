import { useEffect, useRef, type ReactNode } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function LenisProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
    })
    lenisRef.current = lenis

    // Sync Lenis scroll position to ScrollTrigger on every scroll event
    lenis.on('scroll', ScrollTrigger.update)

    // Drive Lenis from GSAP's ticker (single shared RAF loop)
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000) // GSAP ticker gives seconds, Lenis expects ms
    })
    gsap.ticker.lagSmoothing(0)

    // Refresh ScrollTrigger after Lenis is ready
    ScrollTrigger.refresh()

    return () => {
      gsap.ticker.remove(lenis.raf as any)
      lenis.destroy()
    }
  }, [])

  return <>{children}</>
}
