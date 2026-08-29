import { BUSINESS_POINTS, LINKS } from '../data/content'
import { IconArrow, IconStore } from './Icon'
import { Reveal } from './Reveal'

export function Business() {
  return (
    <section id="isletmeler" className="container-x py-24 sm:py-32">
      <div className="card overflow-hidden p-8 sm:p-12">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <Reveal>
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-pine-800 text-sprout">
              <IconStore size={22} />
            </span>
            <p className="eyebrow mt-6">İşletmeler için</p>
            <h2 className="mt-4 text-balance text-4xl sm:text-[2.75rem]">
              Fazla ürününüz yeni müşterilerle buluşsun.
            </h2>
            <p className="mt-4 text-lg text-cream/65">
              Günün sonunda kalan satışa uygun ürünleri YePaket kullanıcılarına sunarak gelir
              yaratın, israfı azaltan markalar arasında yer alın.
            </p>
            <a href={LINKS.businessLogin} className="btn-primary mt-8">
              İşletme başvurusu
              <IconArrow size={16} />
            </a>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="grid gap-4">
              {BUSINESS_POINTS.map((point, i) => (
                <li
                  key={point.title}
                  className="rounded-2xl border border-cream/10 bg-pine-950/40 p-5"
                >
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-sprout font-display text-xs font-extrabold text-pine-950">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-lg">{point.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-cream/65">{point.body}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
