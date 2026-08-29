import { STEPS } from '../data/content'
import { Reveal } from './Reveal'

export function Steps() {
  return (
    <section id="nasil-calisir" className="container-x py-24 sm:py-32">
      <Reveal>
        <p className="eyebrow">Nasıl çalışır</p>
        <h2 className="mt-4 max-w-2xl text-balance text-4xl sm:text-5xl">
          Aç, seç, al. Hepsi birkaç dokunuşta.
        </h2>
        <p className="mt-4 max-w-xl text-lg text-cream/65">
          YePaket, iyi gıdayı yakınındaki kişiyle buluşturan basit bir günlük rutin sunar.
        </p>
      </Reveal>

      <div className="relative mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {/* bağlantı çizgisi (geniş ekran) */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-9 hidden w-full lg:block"
          height="40"
          viewBox="0 0 1000 40"
          preserveAspectRatio="none"
        >
          <path
            d="M20 20C180 -6 260 46 420 20s260-46 420-20 140 40 160 20"
            stroke="url(#g)"
            strokeWidth="2"
            strokeDasharray="4 6"
            fill="none"
          />
          <defs>
            <linearGradient id="g" x1="0" y1="0" x2="1000" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="#C7F04B" stopOpacity="0.1" />
              <stop offset="0.5" stopColor="#C7F04B" stopOpacity="0.5" />
              <stop offset="1" stopColor="#C7F04B" stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>

        {STEPS.map((step, i) => (
          <Reveal key={step.n} delay={i * 0.06}>
            <div className="card relative h-full p-6">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-sprout font-display text-sm font-extrabold text-pine-950">
                {step.n}
              </span>
              <h3 className="mt-5 text-xl">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cream/65">{step.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
