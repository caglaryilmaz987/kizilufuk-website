import { Mail, Linkedin, Github, Heart } from 'lucide-react'

const contactReasons = [
  { emoji: '💰', title: 'Sponsorluk', desc: 'Takımımıza sponsor olmak ve AR-GE çalışmalarımızı desteklemek için.' },
  { emoji: '🤝', title: 'İş Birliği', desc: 'Ortak proje geliştirme ve teknik iş birliği teklifleri için.' },
  { emoji: '📋', title: 'Bilgi Alma', desc: 'Projelerimiz ve yarışma sürecimiz hakkında detaylı bilgi için.' },
  { emoji: '🎓', title: 'Katılım', desc: 'Takımımıza katılmak isteyen öğrenci mühendisler için.' },
]

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-dark-900 relative overflow-hidden">
      <div className="absolute inset-0 grid-overlay opacity-30 pointer-events-none" />

      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-crimson-700/8 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="text-crimson-400 font-mono text-sm tracking-widest uppercase">— Bize Ulaşın —</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-5">
            İletişime <span className="gradient-text">Geçin</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto leading-relaxed">
            Sponsorluk, iş birliği veya takımımız hakkında bilgi almak için
            her zaman buradayız.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left: reasons */}
          <div>
            <h3 className="text-xl font-bold text-white mb-6">Neden İletişime Geçmelisiniz?</h3>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {contactReasons.map((r) => (
                <div key={r.title} className="glass-card p-4 card-hover">
                  <div className="text-2xl mb-2">{r.emoji}</div>
                  <h4 className="text-white font-semibold text-sm mb-1">{r.title}</h4>
                  <p className="text-gray-400 text-xs leading-relaxed">{r.desc}</p>
                </div>
              ))}
            </div>

            {/* Social links */}
            <div className="flex flex-col gap-3">
              <a
                href="mailto:kizilufukiha@gmail.com"
                className="flex items-center gap-4 glass-card p-4 hover:border-crimson-500/40 transition-all duration-300 group"
              >
                <div className="w-10 h-10 bg-crimson-600/20 rounded-xl flex items-center justify-center group-hover:bg-crimson-600/40 transition-colors">
                  <Mail size={18} className="text-crimson-400" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-0.5">E-posta</div>
                  <div className="text-white text-sm font-medium">kizilufukiha@gmail.com</div>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/company/kizilufuk-iha-takimi"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 glass-card p-4 hover:border-blue-500/40 transition-all duration-300 group"
              >
                <div className="w-10 h-10 bg-blue-600/20 rounded-xl flex items-center justify-center group-hover:bg-blue-600/40 transition-colors">
                  <Linkedin size={18} className="text-blue-400" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-0.5">LinkedIn</div>
                  <div className="text-white text-sm font-medium">Kızılufuk İHA Takımı</div>
                </div>
              </a>
            </div>
          </div>

          {/* Right: contact form */}
          <div className="glass-card p-8 border border-white/8">
            <h3 className="text-xl font-bold text-white mb-6">Mesaj Gönderin</h3>
            <form
              action="mailto:kizilufukiha@gmail.com"
              method="GET"
              encType="text/plain"
              className="space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-400 text-xs mb-2 font-medium">Ad Soyad</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Adınız"
                    className="w-full bg-dark-600 border border-white/10 rounded-xl px-4 py-3 text-white text-sm
                               placeholder-gray-600 focus:outline-none focus:border-crimson-500/60 focus:ring-1 focus:ring-crimson-500/30
                               transition-all duration-200"
                  />
                </div>
                <div>
                  <label className="block text-gray-400 text-xs mb-2 font-medium">Kurum / Şirket</label>
                  <input
                    type="text"
                    name="company"
                    placeholder="İsteğe bağlı"
                    className="w-full bg-dark-600 border border-white/10 rounded-xl px-4 py-3 text-white text-sm
                               placeholder-gray-600 focus:outline-none focus:border-crimson-500/60 focus:ring-1 focus:ring-crimson-500/30
                               transition-all duration-200"
                  />
                </div>
              </div>
              <div>
                <label className="block text-gray-400 text-xs mb-2 font-medium">E-posta Adresi</label>
                <input
                  type="email"
                  name="email"
                  placeholder="ornek@email.com"
                  className="w-full bg-dark-600 border border-white/10 rounded-xl px-4 py-3 text-white text-sm
                             placeholder-gray-600 focus:outline-none focus:border-crimson-500/60 focus:ring-1 focus:ring-crimson-500/30
                             transition-all duration-200"
                />
              </div>
              <div>
                <label className="block text-gray-400 text-xs mb-2 font-medium">Konu</label>
                <select
                  name="subject"
                  className="w-full bg-dark-600 border border-white/10 rounded-xl px-4 py-3 text-white text-sm
                             focus:outline-none focus:border-crimson-500/60 focus:ring-1 focus:ring-crimson-500/30
                             transition-all duration-200 appearance-none cursor-pointer"
                >
                  <option value="sponsorluk">Sponsorluk Talebi</option>
                  <option value="isbirligi">İş Birliği Önerisi</option>
                  <option value="bilgi">Bilgi Alma</option>
                  <option value="katilim">Takıma Katılım</option>
                  <option value="diger">Diğer</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-400 text-xs mb-2 font-medium">Mesajınız</label>
                <textarea
                  name="body"
                  rows={4}
                  placeholder="Mesajınızı buraya yazın..."
                  className="w-full bg-dark-600 border border-white/10 rounded-xl px-4 py-3 text-white text-sm
                             placeholder-gray-600 focus:outline-none focus:border-crimson-500/60 focus:ring-1 focus:ring-crimson-500/30
                             transition-all duration-200 resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full btn-primary py-3.5"
              >
                Mesaj Gönder ✈️
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-24 pt-8 border-t border-white/5 text-center">
        <div className="flex items-center justify-center gap-2 mb-3">
          <svg viewBox="0 0 100 100" className="w-6 h-6">
            <circle cx="50" cy="50" r="48" fill="none" stroke="#e63e1c" strokeWidth="3"/>
            <path d="M50 25 L80 55 L68 55 L68 68 L57 68 L57 62 L43 62 L43 68 L32 68 L32 55 L20 55 Z" fill="#e63e1c"/>
            <ellipse cx="50" cy="50" rx="5" ry="10" fill="#ff6b4a"/>
          </svg>
          <span className="font-bold text-white tracking-widest uppercase text-sm">Kızılufuk İHA Takımı</span>
        </div>
        <p className="text-gray-600 text-xs flex items-center justify-center gap-1">
          © 2026 Kızılufuk İHA Takımı. Tüm hakları saklıdır. TEKNOFEST Sabit Kanat Kategorisi.
        </p>
        <p className="text-gray-700 text-xs mt-2 flex items-center justify-center gap-1">
          Made with <Heart size={10} className="text-crimson-600" /> by the team
        </p>
      </div>
    </section>
  )
}
