import { useRef, useState, useEffect } from 'react'
import { Trophy, Flag, Rocket, Star } from 'lucide-react'

function useInView(ref) {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true) },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref])
  return inView
}

const phases = [
  {
    phase: '01',
    title: 'Tasarım & Planlama',
    desc: 'Aerodinamik analizler, sistem mimarisi ve teknik dokümanların hazırlanması.',
    icon: Rocket,
    done: false,
  },
  {
    phase: '02',
    title: 'İmalat & Üretim',
    desc: 'Karbon fiber gövde üretimi, elektronik entegrasyon ve montaj süreçleri.',
    icon: Star,
    done: false,
  },
  {
    phase: '03',
    title: 'Test & Doğrulama',
    desc: 'Yer testleri, HIL simülasyonları ve saha uçuş testlerinin yürütülmesi.',
    icon: Flag,
    done: false,
  },
  {
    phase: '04',
    title: 'TEKNOFEST Yarışması',
    desc: 'Nihai yarışma performansı ve otonom görev tamamlama hedefi.',
    icon: Trophy,
    done: false,
  },
]

const requirements = [
  { label: 'Otonom Takeoff & Landing', desc: 'Tamamen bağımsız kalkış ve iniş görevleri' },
  { label: 'Hedef Tespiti', desc: 'Hava görüntüsünden nesne tespit ve sınıflandırma' },
  { label: 'Hassas Yük Bırakma', desc: 'Koordinat bazlı hassas yük bırakma görevi' },
  { label: 'Raporlama', desc: 'Teknik tasarım raporu ve sunum değerlendirmesi' },
]

export default function Teknofest() {
  const ref = useRef()
  const inView = useInView(ref)

  return (
    <section id="teknofest" className="section-padding bg-dark-800 relative overflow-hidden">
      <div className="absolute inset-0 grid-overlay opacity-40 pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-gradient-to-t from-crimson-900/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="text-crimson-400 font-mono text-sm tracking-widest uppercase">— Mücadele Alanımız —</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-5">
            <span className="gradient-text">TEKNOFEST</span> Uluslararası<br />İHA Yarışması
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Türkiye'nin en büyük teknoloji yarışması TEKNOFEST'te Sabit Kanat İHA
            kategorisinde Türkiye'yi ve mühendisliğimizi temsil ediyoruz.
          </p>
        </div>

        <div ref={ref} className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          {/* Timeline */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-8">Yol Haritamız</h3>
            <div className="space-y-6">
              {phases.map((p, i) => (
                <div
                  key={p.phase}
                  className={`flex gap-5 transition-all duration-700 ${
                    inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                  }`}
                  style={{ transitionDelay: `${i * 120}ms` }}
                >
                  {/* Line + dot */}
                  <div className="flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                      p.done
                        ? 'bg-crimson-600 shadow-lg shadow-crimson-600/40'
                        : 'bg-dark-600 border border-white/10'
                    }`}>
                      <p.icon size={18} className={p.done ? 'text-white' : 'text-gray-500'} />
                    </div>
                    {i < phases.length - 1 && (
                      <div className={`w-px flex-1 mt-2 ${p.done ? 'bg-crimson-600/40' : 'bg-white/5'}`} style={{ minHeight: '2rem' }} />
                    )}
                  </div>
                  {/* Content */}
                  <div className="pb-6">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-crimson-400 font-mono text-xs">{p.phase}</span>
                      {p.done && (
                        <span className="text-xs bg-crimson-600/20 text-crimson-300 border border-crimson-500/30 px-2 py-0.5 rounded-full">
                          Tamamlandı
                        </span>
                      )}
                    </div>
                    <h4 className="text-white font-semibold mb-1">{p.title}</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Requirements */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-8">Yarışma Gereklilikleri</h3>
            <div className="space-y-4">
              {requirements.map((r, i) => (
                <div
                  key={r.label}
                  className={`glass-card p-5 flex items-start gap-4 card-hover transition-all duration-700 ${
                    inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                  }`}
                  style={{ transitionDelay: `${i * 100 + 200}ms` }}
                >
                  <div className="w-8 h-8 bg-crimson-600/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-crimson-400 rounded-full" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-sm mb-1">{r.label}</h4>
                    <p className="text-gray-400 text-xs leading-relaxed">{r.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* TEKNOFEST badge */}
            <div className="mt-8 glass-card p-6 border border-crimson-500/20 text-center">
              <div className="text-4xl mb-3">🏆</div>
              <div className="text-white font-bold text-lg mb-1">TEKNOFEST 2026</div>
              <div className="text-crimson-400 text-sm mb-3">Sabit Kanat İHA Kategorisi</div>
              <div className="text-gray-400 text-xs leading-relaxed">
                Türkiye'nin Havacılık, Uzay ve Teknoloji Festivali'nde
                binlerce mühendis öğrenciyle rekabete giriyoruz.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
