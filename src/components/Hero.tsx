import { HERO_STATS } from '../data/content'
import { PhoneMockup } from './PhoneMockup'
import { StoreButtons } from './StoreButtons'

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 sm:pt-40">
      {/* arka plan ışıması */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-pine-600/25 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-40 h-72 w-72 rounded-full bg-sun-400/10 blur-[90px]"
      />

      <div className="container-x relative grid items-center gap-14 pb-20 lg:grid-cols-[1.05fr_0.95fr] lg:pb-28">
        <div>
          <span className="hero-anim eyebrow" style={{ animationDelay: '0s' }}>
            <span className="h-1.5 w-1.5 rounded-full bg-sprout" />
            Yakınındaki iyi gıda
          </span>

          <h1
            className="hero-anim mt-5 text-balance text-5xl leading-[1.02] sm:text-6xl lg:text-[4.4rem]"
            style={{ animationDelay: '0.06s' }}
          >
            Bugünün lezzeti,{' '}
            <span className="relative whitespace-nowrap text-sprout">
              çöpe değil
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 300 12"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 8c60-6 130-7 296-3"
                  stroke="#FFD24E"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>{' '}
            sofraya.
          </h1>

          <p
            className="hero-anim mt-6 max-w-md text-lg leading-relaxed text-cream/70"
            style={{ animationDelay: '0.12s' }}
          >
            Çevrendeki fırın, kafe ve marketlerin gün sonunda kalan taze ürünlerini sürpriz
            paketlerle keşfet. Uygun fiyata al, uygun saatte teslim al, israfı azalt.
          </p>

          <div className="hero-anim" style={{ animationDelay: '0.18s' }}>
            <StoreButtons className="mt-8" />
          </div>

          <dl className="hero-anim mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-cream/10 pt-6" style={{ animationDelay: '0.26s' }}>
            {HERO_STATS.map((s) => (
              <div key={s.label}>
                <dt className="font-display text-2xl font-extrabold text-cream">{s.value}</dt>
                <dd className="mt-1 text-xs leading-snug text-cream/55">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero-anim relative flex justify-center lg:justify-end" style={{ animationDelay: '0.2s' }}>
          <div className="animate-floaty">
            <PhoneMockup screen="discover" />
          </div>
          <div className="absolute -left-2 top-16 hidden rounded-2xl border border-cream/10 bg-pine-900/90 px-3 py-2 text-xs font-semibold text-cream shadow-xl backdrop-blur sm:block">
            <span className="text-sprout">₺59</span> · Günaydın Fırını
          </div>
          <div className="absolute -bottom-3 right-2 hidden rounded-2xl border border-cream/10 bg-pine-900/90 px-3 py-2 text-xs font-semibold text-cream shadow-xl backdrop-blur sm:block">
            18,6 kg israf önlendi
          </div>
        </div>
      </div>
    </section>
  )
}
