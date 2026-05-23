import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const ROLES = ['Designer', 'Developer', 'Maker', 'Thinker']

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const scrollIndicatorRef = useRef<HTMLDivElement>(null)
  const [roleIndex, setRoleIndex] = useState(0)

  // Rotate roles every 2s
  useEffect(() => {
    const iv = setInterval(() => setRoleIndex((i) => (i + 1) % ROLES.length), 2000)
    return () => clearInterval(iv)
  }, [])

  useEffect(() => {
    const video = videoRef.current
    const section = sectionRef.current
    const content = contentRef.current
    const overlay = overlayRef.current
    const indicator = scrollIndicatorRef.current
    if (!video || !section || !content || !overlay || !indicator) return

    // Wait for video to be sufficiently loaded before creating ScrollTrigger
    const setup = () => {
      const duration = video.duration
      if (!duration || isNaN(duration)) return

      // Scroll-scrub: tween currentTime for smooth frame seeking
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
        onUpdate: (self) => {
          gsap.to(video, {
            currentTime: self.progress * duration,
            duration: 0.15,
            ease: 'none',
            overwrite: true,
          })

          // Fade content out as user scrolls (0→0.4 progress)
          const fadeProgress = Math.min(self.progress / 0.4, 1)
          gsap.set(content, {
            opacity: 1 - fadeProgress,
            y: -40 * fadeProgress,
          })

          // Reduce overlay opacity near end
          const overlayOpacity = 0.5 - 0.3 * self.progress
          gsap.set(overlay, { opacity: Math.max(overlayOpacity, 0.15) })

          // Hide scroll indicator
          gsap.set(indicator, { opacity: self.progress > 0.02 ? 0 : 1 })
        },
      })
    }

    // Wait for metadata before creating ScrollTrigger
    if (video.readyState >= 1) {
      setup()
    } else {
      video.addEventListener('loadedmetadata', setup, { once: true })
    }

    // GSAP entrance animations
    gsap.fromTo(
      '.name-reveal',
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1.2, delay: 0.1, ease: 'power3.out' }
    )
    gsap.fromTo(
      '.blur-in',
      { opacity: 0, filter: 'blur(10px)', y: 20 },
      {
        opacity: 1,
        filter: 'blur(0px)',
        y: 0,
        duration: 1,
        stagger: 0.1,
        delay: 0.3,
        ease: 'power2.out',
      }
    )

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  return (
    <section ref={sectionRef} id="home" className="relative" style={{ height: '300vh' }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Video */}
        <video
          ref={videoRef}
          src="/entry-scrub.mp4#t=0.001"
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Dark overlay — heavier to ensure text readability */}
        <div
          ref={overlayRef}
          className="absolute inset-0 bg-black/50 pointer-events-none"
        />

        {/* Hero content */}
        <div
          ref={contentRef}
          className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6"
          style={{ textShadow: '0 2px 20px rgba(0,0,0,0.9), 0 4px 40px rgba(0,0,0,0.6)' }}
        >
          {/* Eyebrow */}
          <span className="blur-in text-xs text-muted uppercase tracking-[0.3em] mb-6">
            COLLECTION '26
          </span>

          {/* Name */}
          <h1 className="name-reveal text-6xl md:text-8xl lg:text-9xl font-display italic leading-[0.9] text-text-primary mb-4">
            Kru Chai
          </h1>

          {/* Role line */}
          <p className="blur-in text-lg md:text-xl text-text-primary mb-4">
            A{' '}
            <AnimatePresence mode="wait">
              <motion.span
                key={roleIndex}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="inline-block font-display italic text-text-primary"
              >
                {ROLES[roleIndex]}
              </motion.span>
            </AnimatePresence>{' '}
            based in Bangkok.
          </p>

          {/* Description */}
          <p className="blur-in text-sm md:text-base text-muted max-w-md mb-8">
            Crafting digital experiences where design meets engineering, one detail at a time.
          </p>

          {/* CTA Buttons */}
          <div className="blur-in flex gap-4">
            <a
              href="#work"
              className="rounded-full px-7 py-3.5 text-sm font-medium bg-text-primary text-bg hover:opacity-90 transition-opacity"
            >
              See Works
            </a>
            <a
              href="#contact"
              className="rounded-full px-7 py-3.5 text-sm font-medium border border-white/20 text-text-primary hover:border-white/40 transition-colors"
            >
              Get in touch
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          ref={scrollIndicatorRef}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3 transition-opacity duration-500"
        >
          <span className="text-[10px] text-muted uppercase tracking-[0.3em]">
            Scroll
          </span>
          <div className="relative w-px h-10 bg-white/10 overflow-hidden">
            <div className="absolute w-full h-3 bg-text-primary animate-scroll-down" />
          </div>
        </div>
      </div>
    </section>
  )
}
