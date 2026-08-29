<div align="center">

# 🥗 YePaket — Web

**Bugünün lezzeti, çöpe değil sofraya.**

Çevrendeki fırın, kafe ve marketlerin gün sonunda kalan taze ürünlerini
sürpriz paketlerle keşfettiren YePaket uygulamasının tanıtım sitesi.

![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38BDF8?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-0055FF?logo=framer&logoColor=white)

</div>

---

## ✨ Öne çıkanlar

- **Tek sayfa, koyu yeşil tema** — YePaket marka kimliğiyle tasarlanmış modern landing page.
- **Gerçekçi uygulama maketleri** — telefon içi ekranlar (Keşfet / Paket detayı / Etkim)
  düz görsel değil, gerçek bileşenlerle kodlandı.
- **Hareketli kategori şeridi**, adım adım "nasıl çalışır" akışı, bento düzeninde
  "neden YePaket" bölümü, sayaç animasyonlu etki metrikleri ve açılır-kapanır SSS.
- **Erişilebilirlik** — `prefers-reduced-motion` desteği, klavye odak halkaları,
  anlamlı `aria` etiketleri.
- **Bağımlılık minimum** — ikonlar dahil her şey elde yazıldı; ağır UI kütüphanesi yok.
- **Tamamen Türkçe içerik.**

## 🧱 Teknoloji yığını

| Katman | Seçim |
|---|---|
| Framework | React 19 + TypeScript |
| Build aracı | Vite 6 |
| Stil | Tailwind CSS 3 (özel tema token'ları) |
| Animasyon | Framer Motion 11 |
| İkonlar | Elle yazılmış inline SVG seti (`src/components/Icon.tsx`) |
| Fontlar | Bricolage Grotesque (başlık) + Inter (metin) — Google Fonts |
| Dağıtım | Netlify (statik) |

## 🚀 Başlangıç

Gereksinim: **Node.js 20+** (öneri: 22).

```bash
# bağımlılıkları kur
npm install

# geliştirme sunucusu — http://localhost:5173
npm run dev

# üretim derlemesi — çıktı: dist/
npm run build

# derlemeyi yerelde önizle
npm run preview
```

## 📁 Proje yapısı

```
yepaket-web/
├─ index.html                # meta etiketleri, font bağlantıları
├─ netlify.toml              # Netlify build + SPA yönlendirme
├─ tailwind.config.js        # renk paleti, fontlar, animasyonlar
├─ src/
│  ├─ main.tsx               # giriş noktası
│  ├─ App.tsx                # bölümlerin sıralandığı yer
│  ├─ index.css              # Tailwind katmanları + temel stiller
│  ├─ data/
│  │  └─ content.ts          # TÜM metinler ve bağlantılar burada
│  ├─ lib/
│  │  └─ useCountUp.ts       # görünürlükte sayaç animasyonu
│  └─ components/
│     ├─ Header.tsx          # yapışkan menü + mobil panel
│     ├─ Hero.tsx            # üst bölüm + telefon maketi
│     ├─ Marquee.tsx         # kayan kategori şeridi
│     ├─ Steps.tsx           # nasıl çalışır (4 adım)
│     ├─ WhyGrid.tsx         # neden YePaket (bento düzeni)
│     ├─ AppShowcase.tsx     # 3 uygulama ekranı
│     ├─ Impact.tsx          # etki metrikleri (sayaçlar)
│     ├─ Business.tsx        # işletmeler için bölüm
│     ├─ Faq.tsx             # açılır-kapanır SSS
│     ├─ FinalCta.tsx        # kapanış çağrısı
│     ├─ Footer.tsx          # alt bilgi
│     ├─ PhoneMockup.tsx     # telefon çerçevesi + ekranlar
│     ├─ StoreButtons.tsx    # App Store / Google Play düğmeleri
│     ├─ Logo.tsx
│     └─ Icon.tsx            # inline SVG ikon seti
```

## ✏️ İçeriği düzenleme

Neredeyse tüm metinler, kategoriler, SSS ve bağlantılar tek dosyada:
**[`src/data/content.ts`](src/data/content.ts)**.

Uygulama mağaza bağlantıları şu an yer tutucudur (`#`). Gerçek bağlantıları
`LINKS` nesnesinde güncelle:

```ts
export const LINKS = {
  appStore: 'https://apps.apple.com/...',
  googlePlay: 'https://play.google.com/store/apps/details?id=...',
  businessLogin: 'https://panel.yepaket.app',
  instagram: 'https://instagram.com/...',
  linkedin: 'https://linkedin.com/company/...',
}
```

Renk paletini değiştirmek için: `tailwind.config.js` → `theme.extend.colors`.

## 🌐 Netlify'a dağıtım

**Yöntem 1 — Git ile (önerilen):**

1. Netlify panelinde **Add new site → Import an existing project**.
2. Bu GitHub reposunu seç.
3. Ayarlar `netlify.toml` dosyasından otomatik okunur:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. **Deploy** de. Her `main` push'unda otomatik yayınlanır.

**Yöntem 2 — Netlify CLI:**

```bash
npm run build
npx netlify-cli deploy --prod --dir=dist
```

**Yöntem 3 — Sürükle-bırak:** `npm run build` sonrası `dist/` klasörünü
[app.netlify.com/drop](https://app.netlify.com/drop) sayfasına bırak.

## 📌 Notlar

- Bu depo yalnızca **tanıtım sitesidir**; mobil uygulamanın kendisi ayrıdır.
- Tasarım, gün sonu gıda kurtarma uygulamalarının genel görsel diline aşinadır;
  tüm metin, logo ve görseller YePaket'e özgü ve özgündür.
- Etki bölümündeki sayılar lansman hedefleridir, bölümde dipnotla belirtilmiştir.

## 📄 Lisans

Özel proje — tüm hakları saklıdır © YePaket.
