import { CATEGORIES } from '../data/content'

export function Marquee() {
  const row = [...CATEGORIES, ...CATEGORIES]
  return (
    <div className="border-y border-cream/10 bg-pine-900/40 py-4">
      <div className="mask-fade-x overflow-hidden">
        <div className="flex w-max animate-marquee gap-3 pr-3">
          {row.map((c, i) => (
            <span
              key={i}
              className="flex items-center gap-2 whitespace-nowrap rounded-full border border-cream/10 bg-pine-800/50 px-4 py-2 text-sm font-medium text-cream/75"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-sprout/80" />
              {c}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
