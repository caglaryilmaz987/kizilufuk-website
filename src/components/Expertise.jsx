import { useRef, useState, useEffect } from 'react'
import {
  Wind, Eye, Radio, Wrench, Code2, Layers,
  Zap, Shield, Navigation, Camera, Cpu, GitBranch
} from 'lucide-react'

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

const expertise = [
  {
    icon: Wind,
    title: 'Aerodinamik Tasarım',
    desc: 'Yüksek verimli kanat profili, gövde optimizasyonu ve uçuş dinamikleri analizi.',
    tags: ['CFD', 'CAD', 'Kompozit'],
    color: 'from-blue-600/20 to-blue-800/10',
    iconColor: 'text-blue-400',
    iconBg: 'bg-blue-500/20',
  },
  {
    icon: Cpu,
    title: 'Otonom Uçuş Kontrol',
    desc: 'Autopilot sistemleri, PID kontrol döngüleri ve görev planlama algoritmaları.',
    tags: ['ArduPilot', 'ROS', 'PID'],
    color: 'from-green-600/20 to-green-800/10',
    iconColor: 'text-green-400',
    iconBg: 'bg-green-500/20',
  },
  {
    icon: Eye,
    title: 'Görüntü İşleme & Bilgisayarlı Görü',
    desc: 'Gerçek zamanlı nesne tespiti, hedef takibi ve sınıflandırma sistemleri.',
    tags: ['OpenCV', 'YOLO', 'Python'],
    color: 'from-purple-600/20 to-purple-800/10',
    iconColor: 'text-purple-400',
    iconBg: 'bg-purple-500/20',
  },
  {
    icon: Radio,
    title: 'Aviyonik Sistemler',
    desc: 'Sensör entegrasyonu, telemetri, iletişim protokolleri ve güç yönetimi.',
    tags: ['IMU', 'GPS', 'MAVLink'],
    color: 'from-orange-600/20 to-orange-800/10',
    iconColor: 'text-orange-400',
    iconBg: 'bg-orange-500/20',
  },
  {
    icon: Navigation,
    title: 'Hassas Yük Bırakma',
    desc: 'Hedef koordinatına hassas yük taşıma ve bırakma görev sistemi tasarımı.',
    tags: ['Servo', 'Koordinat', 'Görev'],
    color: 'from-red-600/20 to-red-800/10',
    iconColor: 'text-crimson-400',
    iconBg: 'bg-crimson-500/20',
  },
  {
    icon: Wrench,
    title: 'İmalat & Üretim',
    desc: 'Karbon fiber kompozit yapı üretimi, 3D baskı ve prototipleme süreçleri.',
    tags: ['Karbon Fiber', '3D Baskı', 'Kompozit'],
    color: 'from-yellow-600/20 to-yellow-800/10',
    iconColor: 'text-yellow-400',
    iconBg: 'bg-yellow-500/20',
  },
  {
    icon: Code2,
    title: 'Yazılım Geliştirme',
    desc: 'Gömülü sistemler, yer kontrol yazılımı ve veri analiz uygulamaları.',
    tags: ['Python', 'C/C++', 'Embedded'],
    color: 'from-cyan-600/20 to-cyan-800/10',
    iconColor: 'text-cyan-400',
    iconBg: 'bg-cyan-500/20',
  },
  {
    icon: Shield,
    title: 'Güvenlik & Testler',
    desc: 'Kapsamlı uçuş testleri, güvenlik prosedürleri ve sistem doğrulama süreçleri.',
    tags: ['SIL/HIL', 'Test', 'Doğrulama'],
    color: 'from-indigo-600/20 to-indigo-800/10',
    iconColor: 'text-indigo-400',
    iconBg: 'bg-indigo-500/20',
  },
]

export default function Expertise() {
  const ref = useRef()
  const inView = useInView(ref)

  return (
    <section id="expertise" className="section-padding bg-dark-900 relative overflow-hidden">
      <div className="absolute inset-0 grid-overlay opacity-30 pointer-events-none" />
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-crimson-700/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="text-crimson-400 font-mono text-sm tracking-widest uppercase">— Yeteneklerimiz —</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-5">
            Uzmanlık <span className="gradient-text">Alanlarımız</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
            İHA tasarım ve üretim sürecinin her aşamasında uzman kadromuzla
            yenilikçi çözümler sunuyoruz.
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {expertise.map((item, i) => (
            <div
              key={item.title}
              className={`relative glass-card p-6 card-hover group overflow-hidden transition-all duration-700 ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              {/* Gradient bg on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl`} />

              <div className="relative z-10">
                <div className={`w-12 h-12 ${item.iconBg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <item.icon size={22} className={item.iconColor} />
                </div>
                <h3 className="text-white font-semibold text-sm mb-2 leading-snug">{item.title}</h3>
                <p className="text-gray-400 text-xs leading-relaxed mb-4">{item.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-white/5 border border-white/10 text-gray-400 rounded-full px-2.5 py-0.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
