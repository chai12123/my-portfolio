import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'

const SOCIALS = [
  { name: 'Twitter', href: '#' },
  { name: 'LinkedIn', href: '#' },
  { name: 'Dribbble', href: '#' },
  { name: 'GitHub', href: '#' },
]

const MARQUEE_TEXT = 'BUILDING THE FUTURE \u2022 '

export default function Contact() {
  const marqueeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = marqueeRef.current
    if (!el) return

    // Infinite marquee: translate xPercent from 0 to -50 (two copies)
    gsap.to(el, {
      xPercent: -50,
      duration: 40,
      ease: 'none',
      repeat: -1,
    })
  }, [])

  return (
    <section id="contact" className="relative bg-bg pt-16 md:pt-20 pb-8 md:pb-12 overflow-hidden">
      {/* Background video (autoplay loop) */}
      <div className="absolute inset-0 overflow-hidden">
        <video
          src="/entry.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative z-10">
        {/* Marquee */}
        <div className="overflow-hidden mb-12 md:mb-16">
          <div
            ref={marqueeRef}
            className="flex whitespace-nowrap"
          >
            {/* Two copies for seamless loop */}
            <span className="text-5xl md:text-7xl lg:text-8xl font-display italic text-white/10 flex-shrink-0">
              {MARQUEE_TEXT.repeat(10)}
            </span>
            <span className="text-5xl md:text-7xl lg:text-8xl font-display italic text-white/10 flex-shrink-0">
              {MARQUEE_TEXT.repeat(10)}
            </span>
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-16 md:mb-20 px-6"
        >
          <h2 className="text-3xl md:text-5xl lg:text-6xl text-text-primary font-body font-light mb-6">
            Let's work{' '}
            <span className="font-display italic">together</span>
          </h2>
          <p className="text-sm text-muted max-w-md mx-auto mb-8">
            Have a project in mind? Let's create something extraordinary.
          </p>
          <a
            href="mailto:kruchai@design.com"
            className="group inline-flex items-center gap-3 rounded-full px-8 py-4 text-base font-medium text-text-primary border border-stroke hover:border-transparent transition-all duration-300 relative overflow-hidden"
          >
            <span className="relative z-10">kruchai@design.com</span>
            <span className="relative z-10 text-sm">&#x2197;</span>
            {/* Gradient hover bg */}
            <div className="absolute inset-0 accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
          </a>
        </motion.div>

        {/* Footer bar */}
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="border-t border-stroke pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Social links */}
            <div className="flex items-center gap-6">
              {SOCIALS.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  className="text-xs text-muted hover:text-text-primary transition-colors uppercase tracking-wider"
                >
                  {s.name}
                </a>
              ))}
            </div>

            {/* Availability */}
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse-dot" />
              <span className="text-xs text-muted">Available for projects</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
