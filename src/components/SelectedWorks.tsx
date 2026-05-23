import { motion } from 'framer-motion'
import type { SyntheticEvent } from 'react'

const PROJECTS = [
  {
    title: 'Northwind Dashboard',
    span: 'md:col-span-7',
    image: '/images/work-1.png',
  },
  {
    title: 'Atlas Mobile App',
    span: 'md:col-span-5',
    image: '/images/work-2.png',
  },
  {
    title: 'Verdant Brand System',
    span: 'md:col-span-5',
    image: '/images/work-3.png',
  },
  {
    title: 'Echo Music Player',
    span: 'md:col-span-7',
    image: '/images/work-4.png',
  },
]

const handleImgError = (e: SyntheticEvent<HTMLImageElement>) => {
  e.currentTarget.style.display = 'none'
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 1 } },
}

export default function SelectedWorks() {
  return (
    <section id="work" className="bg-bg py-12 md:py-16">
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
              Selected Work
            </span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <h2 className="text-3xl md:text-5xl text-text-primary font-body font-light">
                Featured{' '}
                <span className="font-display italic">projects</span>
              </h2>
              <p className="text-sm text-muted mt-2 max-w-md">
                A collection of work I've shipped, from first sketch to final launch.
              </p>
            </div>
            <a
              href="#"
              className="hidden md:inline-flex items-center gap-2 text-sm text-muted hover:text-text-primary transition-colors"
            >
              View all work
              <span>&#x2192;</span>
            </a>
          </div>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {PROJECTS.map((project) => (
            <motion.div
              key={project.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              className={`${project.span} group relative bg-surface border border-stroke rounded-3xl overflow-hidden cursor-pointer aspect-[4/3] md:aspect-auto md:min-h-[340px]`}
            >
              {/* Background image */}
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                onError={handleImgError}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 bg-surface"
              />

              {/* Halftone overlay */}
              <div
                className="absolute inset-0 opacity-20 mix-blend-multiply pointer-events-none"
                style={{
                  backgroundImage:
                    'radial-gradient(circle, #000 1px, transparent 1px)',
                  backgroundSize: '4px 4px',
                }}
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-bg/0 group-hover:bg-bg/70 backdrop-blur-0 group-hover:backdrop-blur-lg transition-all duration-500 flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-surface/80 border border-stroke rounded-full px-5 py-2.5 text-sm text-text-primary">
                  View &mdash;{' '}
                  <span className="font-display italic">{project.title}</span>
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
