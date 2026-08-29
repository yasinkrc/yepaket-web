import { BRAND, LINKS, NAV } from '../data/content'
import { Logo } from './Logo'

const LEGAL = [
  { label: 'Gizlilik Politikası', href: '#' },
  { label: 'Kullanım Koşulları', href: '#' },
  { label: 'KVKK Aydınlatma Metni', href: '#' },
  { label: 'Çerez Tercihleri', href: '#' },
]

export function Footer() {
  return (
    <footer className="border-t border-cream/10 bg-pine-950">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="max-w-xs">
          <Logo />
          <p className="mt-4 text-sm leading-relaxed text-cream/55">
            {BRAND.tagline} Yakınındaki iyi gıdayı keşfetmeni sağlayan mobil uygulama.
          </p>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-cream/40">Keşfet</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-cream/70">
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition hover:text-cream">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-cream/40">Bağlantılar</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-cream/70">
            <li>
              <a href={LINKS.businessLogin} className="transition hover:text-cream">
                İşletme paneli
              </a>
            </li>
            <li>
              <a href={LINKS.instagram} className="transition hover:text-cream">
                Instagram
              </a>
            </li>
            <li>
              <a href={LINKS.linkedin} className="transition hover:text-cream">
                LinkedIn
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-cream/40">Yasal</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-cream/70">
            {LEGAL.map((item) => (
              <li key={item.label}>
                <a href={item.href} className="transition hover:text-cream">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-cream/50">
            {BRAND.email} · {BRAND.city}
          </p>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-6 text-xs text-cream/45 sm:flex-row">
          <span>
            © {new Date().getFullYear()} {BRAND.name}. Tüm hakları saklıdır.
          </span>
          <span>İyi gıda için, sevgiyle yapıldı.</span>
        </div>
      </div>
    </footer>
  )
}
