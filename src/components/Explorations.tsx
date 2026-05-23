import { useEffect, useRef, useState } from 'react'
import type { SyntheticEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const IMAGES = [
  '/images/explore-1.png',
  '/images/explore-2.png',
  '/images/explore-3.png',
  '/images/explore-4.png',
  '/images/explore-5.png',
  '/images/explore-6.png',
]

const handleImgError = (e: SyntheticEvent<HTMLImageElement>) => {
  e.currentTarget.style.display = 'none'
}

const ROTATIONS = [-2, 1.5, -1, 2, -1.5, 1]

export default function Explorations() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const pinnedRef = useRef<HTMLDivElement>(null)
  const col1Ref = useRef<HTMLDivElement>(null)
  const col2Ref = useRef<HTMLDivElement>(null)
  const [lightbox, setLightbox] = useState<string | null>(null)

  useEffect(() => {
    const section = sectionRef.current
    const pinned = pinnedRef.current
    const col1 = col1Ref.current
    const col2 = col2Ref.current
    if (!section || !pinned || !col1 || !col2) return

    // Pin the text layer
    ScrollTrigger.create({
      trigger: pinned,
      start: 'top top',
      endTrigger: section,
      end: 'bottom bottom',
      pin: true,
      pinSpacing: false,
    })

    // Add will-change for GPU-accelerated parallax
    col1.style.willChange = 'transform'
    col2.style.willChange = 'transform'

    // Parallax columns at different speeds (scrub 1.5 for smoother feel)
    gsap.to(col1, {
      y: -200,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.5,
      },
    })

    gsap.to(col2, {
      y: -400,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.5,
      },
    })

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  const leftImages = IMAGES.filter((_, i) => i % 2 === 0)
  const rightImages = IMAGES.filter((_, i) => i % 2 === 1)

  return (
    <section ref={sectionRef} className="relative bg-bg" style={{ minHeight: '300vh' }}>
      {/* Layer 1: Pinned text */}
      <div ref={pinnedRef} className="relative z-10 h-screen flex items-center justify-center">
        <div className="text-center px-6">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-muted" />
            <span className="text-xs text-muted uppercase tracking-[0.3em]">
              Explorations
            </span>
            <div className="w-8 h-px bg-muted" />
          </div>
          <h2 className="text-3xl md:text-5xl lg:text-6xl text-text-primary font-body font-light mb-4">
            Visual{' '}
            <span className="font-display italic">playground</span>
          </h2>
          <p className="text-sm text-muted max-w-md mx-auto mb-8">
            Experiments, side quests, and visual explorations that keep the creative muscle sharp.
          </p>
          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm border border-stroke text-text-primary hover:border-white/30 transition-colors"
          >
            Dribbble
            <span>&#x2197;</span>
          </a>
        </div>
      </div>

      {/* Layer 2: Parallax gallery */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        <div className="max-w-[1400px] mx-auto h-full px-6 md:px-10">
          <div className="grid grid-cols-2 gap-8 md:gap-16 pt-[50vh]">
            {/* Left column */}
            <div ref={col1Ref} className="flex flex-col gap-8 md:gap-14">
              {leftImages.map((src, i) => (
                <div
                  key={i}
                  className="aspect-square max-w-[320px] rounded-2xl overflow-hidden border border-stroke pointer-events-auto cursor-pointer"
                  style={{ transform: `rotate(${ROTATIONS[i * 2]}deg)` }}
                  onClick={() => setLightbox(src)}
                >
                  <img
                    src={src}
                    alt={`Exploration ${i * 2 + 1}`}
                    loading="lazy"
                    onError={handleImgError}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 bg-surface"
                  />
                </div>
              ))}
            </div>

            {/* Right column — offset down */}
            <div ref={col2Ref} className="flex flex-col gap-8 md:gap-14 mt-40">
              {rightImages.map((src, i) => (
                <div
                  key={i}
                  className="aspect-square max-w-[320px] rounded-2xl overflow-hidden border border-stroke pointer-events-auto cursor-pointer ml-auto"
                  style={{ transform: `rotate(${ROTATIONS[i * 2 + 1]}deg)` }}
                  onClick={() => setLightbox(src)}
                >
                  <img
                    src={src}
                    alt={`Exploration ${i * 2 + 2}`}
                    loading="lazy"
                    onError={handleImgError}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 bg-surface"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-8 cursor-pointer"
            onClick={() => setLightbox(null)}
          >
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              src={lightbox}
              alt="Exploration detail"
              className="max-w-full max-h-[80vh] rounded-2xl object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
