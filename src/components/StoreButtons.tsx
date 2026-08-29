import { LINKS } from '../data/content'
import { IconApple, IconPlay } from './Icon'

type Props = { className?: string; variant?: 'solid' | 'outline' }

export function StoreButtons({ className = '', variant = 'solid' }: Props) {
  const cls =
    variant === 'solid'
      ? 'bg-pine-950 text-cream hover:bg-pine-900 border border-cream/10'
      : 'border border-cream/25 text-cream hover:bg-cream/5'

  return (
    <div className={`flex flex-col gap-3 sm:flex-row ${className}`}>
      <a
        href={LINKS.appStore}
        className={`group flex items-center gap-3 rounded-2xl px-5 py-3 transition ${cls}`}
      >
        <IconApple size={22} />
        <span className="text-left leading-tight">
          <span className="block text-[10px] uppercase tracking-widest text-cream/60">İndir</span>
          <span className="block text-sm font-semibold">App Store</span>
        </span>
      </a>
      <a
        href={LINKS.googlePlay}
        className={`group flex items-center gap-3 rounded-2xl px-5 py-3 transition ${cls}`}
      >
        <IconPlay size={20} />
        <span className="text-left leading-tight">
          <span className="block text-[10px] uppercase tracking-widest text-cream/60">İndir</span>
          <span className="block text-sm font-semibold">Google Play</span>
        </span>
      </a>
    </div>
  )
}
