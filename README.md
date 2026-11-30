# Kızılufuk İHA Takımı — Web Sitesi

TEKNOFEST Sabit Kanat İHA kategorisinde mücadele eden Kızılufuk İHA Takımı'nın resmi web sitesi.

## 🚀 Tech Stack
- **Framework:** React 18 + Vite
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Deploy:** Vercel (ücretsiz)

## 🏃 Yerel Çalıştırma

```bash
npm install
npm run dev
```

Tarayıcınızda: http://localhost:5173

## 📦 Build

```bash
npm run build
```

## 🌐 Vercel Deploy (Ücretsiz)

### Yöntem 1: GitHub üzerinden (Önerilen)
1. Bu repoyu GitHub'ınıza push edin
2. [vercel.com](https://vercel.com) → **New Project** → GitHub reponuzu seçin
3. Framework: **Vite** otomatik algılanır
4. **Deploy** butonuna tıklayın — bitti! 🎉

### Yöntem 2: Vercel CLI
```bash
npm install -g vercel
vercel
```

## 📁 Proje Yapısı

```
src/
├── App.jsx              # Ana uygulama
├── index.css            # Tailwind + özel stiller
├── main.jsx             # Entry point
└── components/
    ├── Navbar.jsx        # Navigasyon çubuğu
    ├── Hero.jsx          # Ana sayfa hero section
    ├── About.jsx         # Hakkımızda
    ├── Expertise.jsx     # Uzmanlık alanları
    ├── Teknofest.jsx     # TEKNOFEST bilgisi
    └── Contact.jsx       # İletişim formu + footer
```

## ✏️ Özelleştirme

- **Takım üyeleri ekle:** `src/components/Team.jsx` bileşeni oluştur
- **Galeri/Fotoğraf ekle:** `public/` klasörüne fotoğrafları koy, `Gallery.jsx` bileşeni yaz
- **İletişim:** `kizilufukiha@gmail.com`
- **LinkedIn:** [Kızılufuk İHA Takımı](https://www.linkedin.com/company/kizilufuk-iha-takimi)
