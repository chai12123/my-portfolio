import { motion } from 'framer-motion'
import type { SyntheticEvent } from 'react'

const ENTRIES = [
  {
    title: 'Designing for the first five seconds',
    readTime: '5 min read',
    date: 'Mar 2026',
    image: '/images/journal-1.png',
  },
  {
    title: 'Why I rebuilt my workflow from scratch',
    readTime: '8 min read',
    date: 'Feb 2026',
    image: '/images/journal-2.png',
  },
  {
    title: 'The case for boring technology',
    readTime: '4 min read',
    date: 'Jan 2026',
    image: '/images/journal-3.png',
  },
  {
    title: 'Notes on shipping side projects',
    readTime: '6 min read',
    date: 'Dec 2025',
    image: '/images/journal-4.png',
  },
]

const handleImgError = (e: SyntheticEvent<HTMLImageElement>) => {
  e.currentTarget.style.display = 'none'
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
}

export default function Journal() {
  return (
    <section className="bg-bg py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="mb-10 md:mb-14"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-muted" />
            <span className="text-xs text-muted uppercase tracking-[0.3em]">
              Journal
            </span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <h2 className="text-3xl md:text-5xl text-text-primary font-body font-light">
                Recent{' '}
                <span className="font-display italic">thoughts</span>
              </h2>
              <p className="text-sm text-muted mt-2 max-w-md">
                Writing about design, code, and the space in between.
              </p>
            </div>
            <a
              href="#"
              className="hidden md:inline-flex items-center gap-2 text-sm text-muted hover:text-text-primary transition-colors"
            >
              View all
              <span>&#x2192;</span>
            </a>
          </div>
        </motion.div>

        {/* Entries */}
        <div className="flex flex-col gap-4">
          {ENTRIES.map((entry, i) => (
            <motion.a
              key={i}
              href="#"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              className="group flex items-center gap-4 sm:gap-6 p-4 rounded-[40px] sm:rounded-full bg-surface/30 hover:bg-surface border border-stroke transition-colors cursor-pointer"
            >
              {/* Thumbnail */}
              <img
                src={entry.image}
                alt={entry.title}
                loading="lazy"
                onError={handleImgError}
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover flex-shrink-0 bg-surface"
              />

              {/* Title */}
              <span className="flex-1 text-sm sm:text-base text-text-primary group-hover:text-white transition-colors line-clamp-1">
                {entry.title}
              </span>

              {/* Meta */}
              <div className="hidden sm:flex items-center gap-4 flex-shrink-0">
                <span className="text-xs text-muted">{entry.readTime}</span>
                <span className="text-xs text-muted">{entry.date}</span>
              </div>

              {/* Arrow */}
              <div className="w-10 h-10 rounded-full border border-stroke flex items-center justify-center flex-shrink-0 group-hover:border-white/30 transition-colors">
                <span className="text-muted group-hover:text-text-primary transition-colors text-sm">
                  &#x2192;
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
