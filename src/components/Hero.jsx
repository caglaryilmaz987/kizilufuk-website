import { useEffect, useRef } from 'react'
import { ChevronDown } from 'lucide-react'

function Stars() {
  const stars = Array.from({ length: 80 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    duration: `${2 + Math.random() * 4}s`,
    delay: `${Math.random() * 5}s`,
    size: Math.random() > 0.8 ? 3 : 2,
  }))

  return (
    <div className="stars">
      {stars.map((s) => (
        <div
          key={s.id}
          className="star"
          style={{
            left: s.left,
            top: s.top,
            '--duration': s.duration,
            '--delay': s.delay,
            width: s.size,
            height: s.size,
          }}
        />
      ))}
    </div>
  )
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen hero-gradient grid-overlay flex flex-col items-center justify-center overflow-hidden"
    >
      <Stars />

      {/* Background mountain silhouette */}
      <div className="absolute bottom-0 left-0 right-0 h-64 opacity-20 pointer-events-none">
        <svg viewBox="0 0 1440 300" preserveAspectRatio="none" className="w-full h-full">
          <path
            d="M0 300 L0 200 L120 100 L240 170 L380 70 L480 140 L600 50 L720 130 L860 40 L1000 120 L1120 60 L1250 150 L1360 90 L1440 140 L1440 300 Z"
            fill="#1a0a04"
          />
          <path
            d="M0 300 L0 240 L180 160 L320 210 L450 140 L580 190 L700 100 L820 170 L960 110 L1100 180 L1220 120 L1360 180 L1440 150 L1440 300 Z"
            fill="#0d0603"
          />
        </svg>
      </div>

      {/* Crimson glow orb */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-crimson-600/10 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />

      {/* UAV SVG floating */}
      <div className="relative z-10 mb-10 animate-float">
        <div className="relative">
          <div className="absolute inset-0 bg-crimson-500/20 blur-2xl rounded-full scale-150" />
          <svg viewBox="0 0 200 100" className="relative w-64 md:w-80 drop-shadow-2xl">
            {/* Main body */}
            <ellipse cx="100" cy="50" rx="30" ry="8" fill="#e63e1c" opacity="0.9"/>
            {/* Wings */}
            <path d="M85 50 L10 30 L10 40 L80 55 Z" fill="#ff6b4a" opacity="0.85"/>
            <path d="M115 50 L190 30 L190 40 L120 55 Z" fill="#ff6b4a" opacity="0.85"/>
            {/* Tail fins */}
            <path d="M75 50 L40 65 L50 68 L80 54 Z" fill="#c73015" opacity="0.8"/>
            <path d="M75 50 L50 35 L60 33 L80 48 Z" fill="#c73015" opacity="0.6"/>
            {/* Cockpit */}
            <ellipse cx="115" cy="47" rx="12" ry="5" fill="#1a3a6b" opacity="0.7"/>
            <ellipse cx="115" cy="47" rx="10" ry="4" fill="#2a5aa0" opacity="0.5"/>
            {/* Engine pods */}
            <ellipse cx="60" cy="52" rx="8" ry="3" fill="#a02510" opacity="0.7"/>
            <ellipse cx="140" cy="52" rx="8" ry="3" fill="#a02510" opacity="0.7"/>
            {/* Exhaust glow */}
            <ellipse cx="45" cy="52" rx="5" ry="2" fill="#ff9d4a" opacity="0.4"/>
            <ellipse cx="155" cy="52" rx="5" ry="2" fill="#ff9d4a" opacity="0.4"/>
          </svg>
        </div>
      </div>

      {/* Text content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-crimson-600/20 border border-crimson-500/30 rounded-full px-4 py-1.5 mb-6">
          <span className="w-2 h-2 bg-crimson-400 rounded-full animate-pulse" />
          <span className="text-crimson-300 text-xs font-mono tracking-widest uppercase">
            TEKNOFEST 2026 — Sabit Kanat İHA
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-4 leading-none">
          <span className="block text-white">KIZILUFUK</span>
          <span className="block gradient-text animate-glow">İHA TAKIMI</span>
        </h1>

        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Havacılık ve otonom sistemler alanında yenilikçi çözümler üreten
          mühendislik ekibi. Tasarımdan üretime, aviyonikten yazılıma —
          <span className="text-crimson-400"> tamamen yerli ve özgün.</span>
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#about" className="btn-primary">
            Takımı Keşfet
          </a>
          <a href="#contact" className="btn-secondary">
            Sponsor Ol
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-500 hover:text-crimson-400 transition-colors duration-300 animate-bounce"
      >
        <ChevronDown size={28} />
      </a>
    </section>
  )
}
