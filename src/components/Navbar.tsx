import { useEffect, useState } from 'react'

const NAV_LINKS = ['Home', 'Work', 'Resume']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className="fixed top-0 z-50 flex justify-center w-full pt-4 md:pt-6 px-4">
      <div
        className={`inline-flex items-center rounded-full backdrop-blur-md border border-white/10 bg-surface px-2 py-2 transition-shadow duration-300 ${
          scrolled ? 'shadow-lg shadow-black/30' : ''
        }`}
      >
        {/* Logo */}
        <div className="w-9 h-9 rounded-full accent-gradient flex items-center justify-center flex-shrink-0">
          <span className="font-display italic text-sm text-white leading-none">
            JA
          </span>
        </div>

        {/* Divider */}
        <div className="w-px h-5 bg-white/10 mx-3" />

        {/* Nav links */}
        <div className="hidden sm:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="px-3 py-1.5 text-sm text-muted hover:text-text-primary transition-colors rounded-full"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Divider */}
        <div className="w-px h-5 bg-white/10 mx-3 hidden sm:block" />

        {/* CTA */}
        <a
          href="#contact"
          className="inline-flex items-center gap-1.5 px-4 py-1.5 text-sm text-bg bg-text-primary rounded-full hover:opacity-90 transition-opacity"
        >
          Say hi
          <span className="text-xs">&#x2197;</span>
        </a>
      </div>
    </nav>
  )
}
