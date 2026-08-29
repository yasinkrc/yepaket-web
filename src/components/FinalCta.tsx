import { Reveal } from './Reveal'
import { StoreButtons } from './StoreButtons'

export function FinalCta() {
  return (
    <section className="container-x py-24 sm:py-32">
      <Reveal>
        <div className="relative overflow-hidden rounded-5xl border border-cream/10 bg-gradient-to-br from-pine-800 to-pine-950 p-10 text-center sm:p-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[560px] -translate-x-1/2 rounded-full bg-sprout/15 blur-[110px]"
          />
          <p className="eyebrow relative justify-center">Uygulamayı indir</p>
          <h2 className="relative mx-auto mt-4 max-w-2xl text-balance text-4xl sm:text-5xl">
            İyi fırsatlar yakınında. YePaket cebinde olsun.
          </h2>
          <p className="relative mx-auto mt-4 max-w-md text-lg text-cream/65">
            Yakınındaki paketleri keşfetmek için uygulamayı indir, ilk sürpriz paketini bugün ayır.
          </p>
          <div className="relative mt-8 flex justify-center">
            <StoreButtons variant="outline" />
          </div>
        </div>
      </Reveal>
    </section>
  )
}
