import { WHY } from '../data/content'
import { IconBag, IconBell, IconClock, IconPin, IconShield } from './Icon'
import { Reveal } from './Reveal'

const ICONS = [IconBag, IconPin, IconClock, IconBell, IconShield]

export function WhyGrid() {
  const [featured, ...rest] = WHY

  return (
    <section id="neden" className="border-y border-cream/10 bg-pine-900/30 py-24 sm:py-32">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Neden YePaket</p>
          <h2 className="mt-4 max-w-2xl text-balance text-4xl sm:text-5xl">
            Daha iyi fiyat, daha yakın keşif, daha az israf.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          <Reveal className="lg:row-span-2">
            <article className="card flex h-full flex-col justify-between overflow-hidden p-8">
              <div>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sprout text-pine-950">
                  <IconBag size={22} />
                </span>
                <h3 className="mt-6 text-2xl">{featured.title}</h3>
                <p className="mt-3 text-cream/70">{featured.body}</p>
              </div>
              <div className="mt-8 rounded-2xl border border-cream/10 bg-pine-950/50 p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-cream/60">Tahmini değer</span>
                  <span className="font-semibold text-cream/40 line-through">₺180</span>
                </div>
                <div className="mt-1 flex items-center justify-between">
                  <span className="text-sm text-cream/60">Bugün öde</span>
                  <span className="font-display text-2xl font-extrabold text-sprout">₺75</span>
                </div>
              </div>
            </article>
          </Reveal>

          {rest.map((item, i) => {
            const Icon = ICONS[(i + 1) % ICONS.length]
            return (
              <Reveal key={item.title} delay={i * 0.05}>
                <article className="card h-full p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-pine-800 text-sprout">
                    <Icon size={20} />
                  </span>
                  <h3 className="mt-5 text-lg">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream/65">{item.body}</p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
