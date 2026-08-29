import { SHOWCASE } from '../data/content'
import { PhoneMockup } from './PhoneMockup'
import { Reveal } from './Reveal'

export function AppShowcase() {
  return (
    <section className="container-x py-24 sm:py-32">
      <Reveal>
        <p className="eyebrow">Uygulama deneyimi</p>
        <h2 className="mt-4 max-w-2xl text-balance text-4xl sm:text-5xl">
          Yakınındaki lezzetler ekranda canlanır.
        </h2>
      </Reveal>

      <div className="mt-16 space-y-20 lg:space-y-28">
        {SHOWCASE.map((item, i) => (
          <div
            key={item.screen}
            className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
              i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
            }`}
          >
            <Reveal>
              <div className="flex justify-center">
                <PhoneMockup screen={item.screen} />
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="max-w-md">
                <span className="eyebrow">{item.kicker}</span>
                <h3 className="mt-3 text-3xl sm:text-4xl">{item.title}</h3>
                <p className="mt-4 text-lg leading-relaxed text-cream/65">{item.body}</p>
              </div>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  )
}
