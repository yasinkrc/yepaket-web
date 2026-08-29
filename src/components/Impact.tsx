import { IMPACT } from '../data/content'
import { useCountUp } from '../lib/useCountUp'
import { IconLeaf } from './Icon'
import { Reveal } from './Reveal'

function ImpactNumber({ value, suffix }: { value: number; suffix: string }) {
  const { value: n, ref } = useCountUp(value)
  return (
    <span ref={ref} className="font-display text-4xl font-extrabold text-cream sm:text-5xl">
      {n.toLocaleString('tr-TR')}
      {suffix}
    </span>
  )
}

export function Impact() {
  return (
    <section className="border-y border-cream/10 bg-pine-900/30 py-24 sm:py-32">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">
            <IconLeaf size={15} /> Etki ve misyon
          </p>
          <h2 className="mt-4 max-w-2xl text-balance text-4xl sm:text-5xl">
            İyi gıda doğru zamanda buluşunca herkes kazanır.
          </h2>
          <p className="mt-4 max-w-xl text-lg text-cream/65">
            YePaket; elde kalan kaliteli ürünlerin değerini koruyan, kullanıcı ve işletme için
            daha akıllı bir tüketim alışkanlığı öneren bir platformdur.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-3">
          {IMPACT.map((item, i) => (
            <Reveal key={item.label} delay={i * 0.08}>
              <div className="card h-full p-7">
                <ImpactNumber value={item.value} suffix={item.suffix} />
                <p className="mt-3 text-sm leading-relaxed text-cream/60">{item.label}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-xs text-cream/40">
          * Rakamlar lansman dönemi için belirlenen hedeflerdir; gerçek zamanlı veriler yayında
          güncellenecektir.
        </p>
      </div>
    </section>
  )
}
