import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Ana Sayfa', href: '#hero' },
  { label: 'Hakkımızda', href: '#about' },
  { label: 'Uzmanlık', href: '#expertise' },
  { label: 'TEKNOFEST', href: '#teknofest' },
  { label: 'İletişim', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled
        ? 'bg-dark-900/90 backdrop-blur-lg border-b border-white/5 py-3'
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">

        {/* Logo + Name */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 flex-shrink-0">
            <div className="absolute inset-0 bg-crimson-600/30 rounded-full blur-md group-hover:bg-crimson-500/50 transition-all duration-300" />
            <svg viewBox="0 0 100 100" className="relative w-full h-full">
              <circle cx="50" cy="50" r="48" fill="#060810" stroke="#e63e1c" strokeWidth="2"/>
              {/* UAV top view */}
              <path d="M50 25 L80 55 L68 55 L68 68 L57 68 L57 62 L43 62 L43 68 L32 68 L32 55 L20 55 Z" fill="#e63e1c"/>
              {/* center body */}
              <ellipse cx="50" cy="50" rx="6" ry="12" fill="#ff6b4a"/>
              {/* glow rings */}
              <circle cx="50" cy="50" r="30" fill="none" stroke="#e63e1c" strokeWidth="0.8" opacity="0.4"/>
              <circle cx="50" cy="50" r="40" fill="none" stroke="#e63e1c" strokeWidth="0.5" opacity="0.2"/>
            </svg>
          </div>
          <div>
            <div className="font-bold text-white text-sm leading-tight tracking-widest uppercase">
              Kızılufuk
            </div>
            <div className="text-crimson-400 text-xs font-mono tracking-widest">İHA TAKIMI</div>
          </div>
        </a>

        {/* Desktop Nav */}
        <ul className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-gray-400 hover:text-white transition-colors duration-200 relative group whitespace-nowrap"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-crimson-500 group-hover:w-full transition-all duration-300" />
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="#contact"
          className="hidden lg:block btn-primary text-sm py-2 px-5 whitespace-nowrap"
        >
          Bizimle İletişime Geç
        </a>

        {/* Mobile Menu */}
        <button
          className="lg:hidden text-gray-300 hover:text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-dark-800/95 backdrop-blur-lg border-t border-white/5 px-4 py-6 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block text-gray-300 hover:text-white hover:pl-2 transition-all duration-200 py-2"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a href="#contact" className="block btn-primary text-center mt-4" onClick={() => setMenuOpen(false)}>
            İletişime Geç
          </a>
        </div>
      )}
    </nav>
  )
}
