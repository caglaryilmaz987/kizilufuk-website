import { useEffect, useRef, useState } from 'react'
import { Target, Cpu, Settings, Users } from 'lucide-react'

function useInView(ref) {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true) },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref])
  return inView
}

const stats = [
  { label: 'Kuruluş Yılı', value: '2026' },
  { label: 'Yarışma', value: 'TEKNOFEST' },
  { label: 'Kategori', value: 'Sabit Kanat' },
  { label: 'Yaklaşım', value: 'Yerli & Özgün' },
]

const pillars = [
  {
    icon: Target,
    title: 'Yüksek Aerodinamik Verimlilik',
    desc: 'Optimize edilmiş kanat geometrisi ve aerodinamik tasarımla maksimum uçuş performansı.',
  },
  {
    icon: Cpu,
    title: 'Otonom Uçuş Kontrolü',
    desc: 'Gelişmiş otomasyon algoritmaları ile güvenilir ve bağımsız uçuş sistemi.',
  },
  {
    icon: Settings,
    title: 'Görüntü İşleme',
    desc: 'Gerçek zamanlı bilgisayarlı görü ve nesne tespiti ile hassas görev yürütme.',
  },
  {
    icon: Users,
    title: 'Yerli Mühendislik',
    desc: 'Tasarım, üretim, aviyonik ve yazılımın tamamı özgün mühendislik yaklaşımıyla.',
  },
]

export default function About() {
  const ref = useRef()
  const inView = useInView(ref)

  return (
    <section id="about" className="section-padding bg-dark-800 relative overflow-hidden">
      {/* Decorative grid */}
      <div className="absolute inset-0 grid-overlay opacity-50 pointer-events-none" />

      {/* Side glow */}
      <div className="absolute top-1/2 right-0 w-72 h-72 bg-crimson-700/10 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-crimson-400 font-mono text-sm tracking-widest uppercase">— Hakkımızda —</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-5">
            Bizi <span className="gradient-text">Tanıyın</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Kızılufuk İHA Takımı; havacılık ve otonom sistemler alanında yenilikçi
            çözümler üretmek amacıyla bir araya gelmiş dinamik bir mühendislik ekibidir.
          </p>
        </div>

        {/* Stats row */}
        <div
          ref={ref}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20"
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`glass-card p-4 md:p-6 text-center card-hover transition-all duration-700 ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="text-lg sm:text-2xl md:text-3xl font-black gradient-text mb-1 break-words leading-tight">{stat.value}</div>
              <div className="text-gray-400 text-xs sm:text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Two column layout */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: text */}
          <div>
            <h3 className="text-3xl font-bold text-white mb-5">
              TEKNOFEST <span className="gradient-text">Sabit Kanat</span> Kategorisi
            </h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              TEKNOFEST Uluslararası İnsansız Hava Araçları (İHA) Yarışması'nın Sabit Kanat
              kategorisinde mücadele eden takımımız; yüksek aerodinamik verimlilik,
              otonom uçuş kontrolü, görüntü işleme ve hassas yük taşıma/bırakma görevleri
              üzerine odaklanmaktadır.
            </p>
            <p className="text-gray-300 leading-relaxed mb-8">
              Ar-Ge çalışmalarımızı desteklemek, sponsorluk görüşmeleri gerçekleştirmek
              veya projelerimiz hakkında detaylı bilgi almak için bizimle iletişime geçebilirsiniz.
            </p>
            <div className="flex gap-4">
              <a href="#contact" className="btn-primary text-sm py-2.5 px-6">İletişime Geç</a>
              <a href="#teknofest" className="btn-secondary text-sm py-2.5 px-6">TEKNOFEST Hakkında</a>
            </div>
          </div>

          {/* Right: pillar cards */}
          <div className="grid grid-cols-2 gap-4">
            {pillars.map((p, i) => (
              <div
                key={p.title}
                className={`glass-card p-5 card-hover transition-all duration-700 ${
                  inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${200 + i * 100}ms` }}
              >
                <div className="w-10 h-10 bg-crimson-600/20 rounded-xl flex items-center justify-center mb-3">
                  <p.icon size={20} className="text-crimson-400" />
                </div>
                <h4 className="text-white font-semibold text-sm mb-2">{p.title}</h4>
                <p className="text-gray-400 text-xs leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
