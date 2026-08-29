import type { ReactNode } from 'react'
import { IconBell, IconCompass, IconHeart, IconPin, IconSearch, IconStar } from './Icon'

type Screen = 'discover' | 'detail' | 'impact'

export function PhoneMockup({ screen = 'discover', className = '' }: { screen?: Screen; className?: string }) {
  return (
    <div
      className={`relative mx-auto w-[264px] shrink-0 rounded-[2.6rem] border border-cream/15 bg-pine-950 p-2.5 shadow-2xl shadow-black/40 ${className}`}
    >
      <div className="absolute left-1/2 top-2 z-20 h-5 w-24 -translate-x-1/2 rounded-full bg-pine-950" />
      <div className="relative h-[534px] overflow-hidden rounded-[2.1rem] bg-cream text-ink">
        <StatusBar />
        {screen === 'discover' && <DiscoverScreen />}
        {screen === 'detail' && <DetailScreen />}
        {screen === 'impact' && <ImpactScreen />}
        {screen !== 'detail' && <TabBar active={screen} />}
      </div>
    </div>
  )
}

function StatusBar() {
  return (
    <div className="flex items-center justify-between px-5 pt-3 text-[11px] font-semibold text-ink/80">
      <span>9:30</span>
      <span className="flex items-center gap-1">
        <span className="h-2.5 w-4 rounded-sm border border-ink/40" />
        <span className="h-2.5 w-2.5 rounded-full border border-ink/40" />
      </span>
    </div>
  )
}

function Chip({ children, active = false }: { children: ReactNode; active?: boolean }) {
  return (
    <span
      className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-semibold ${
        active ? 'bg-pine-800 text-cream' : 'bg-pine-800/10 text-pine-800'
      }`}
    >
      {children}
    </span>
  )
}

function BagCard({
  name,
  type,
  time,
  dist,
  old,
  now,
  rating,
  tone = 'a',
}: {
  name: string
  type: string
  time: string
  dist: string
  old: string
  now: string
  rating: string
  tone?: 'a' | 'b' | 'c'
}) {
  const tones = {
    a: 'from-[#F6C453] to-[#E88B4B]',
    b: 'from-[#8FCf6b] to-[#3f9f6e]',
    c: 'from-[#E8956b] to-[#c85b52]',
  }
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-ink/5">
      <div className={`relative h-20 bg-gradient-to-br ${tones[tone]}`}>
        <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-bold text-pine-800">
          Bugün · {time}
        </span>
        <span className="absolute right-2 top-2 grid h-6 w-6 place-items-center rounded-full bg-white/90 text-pine-800">
          <IconHeart size={13} />
        </span>
      </div>
      <div className="space-y-1.5 p-3">
        <div className="flex items-center justify-between">
          <p className="text-[13px] font-bold leading-tight">{name}</p>
          <span className="flex items-center gap-0.5 text-[11px] font-semibold text-pine-700">
            <IconStar size={11} className="text-sun-500" />
            {rating}
          </span>
        </div>
        <p className="text-[11px] text-ink/55">
          {type} · {dist}
        </p>
        <div className="flex items-center gap-2 pt-0.5">
          <span className="text-[11px] text-ink/40 line-through">{old}</span>
          <span className="text-[13px] font-extrabold text-pine-700">{now}</span>
        </div>
      </div>
    </div>
  )
}

function DiscoverScreen() {
  return (
    <div className="flex h-[calc(100%-2rem)] flex-col">
      <div className="px-5 pb-2 pt-3">
        <p className="flex items-center gap-1 text-[11px] font-semibold text-ink/50">
          <IconPin size={13} /> Konum · Kadıköy
        </p>
        <h4 className="mt-1 font-display text-lg font-extrabold leading-tight">Bugün yakınında</h4>
        <div className="mt-2.5 flex items-center gap-2 rounded-xl bg-pine-800/8 px-3 py-2 text-[11px] text-ink/50">
          <IconSearch size={13} /> Fırın, kafe, market ara…
        </div>
        <div className="mt-2.5 flex gap-1.5 overflow-hidden">
          <Chip active>Tümü</Chip>
          <Chip>Fırın</Chip>
          <Chip>Kafe</Chip>
          <Chip>Market</Chip>
        </div>
      </div>
      <div className="flex-1 space-y-2.5 overflow-hidden px-5 pb-3">
        <BagCard
          name="Günaydın Fırını"
          type="Unlu mamul"
          time="18:30–19:30"
          dist="400 m"
          old="₺140"
          now="₺59"
          rating="4.7"
          tone="a"
        />
        <BagCard
          name="Yeşil Sepet Market"
          type="Manav & şarküteri"
          time="19:00–20:00"
          dist="850 m"
          old="₺180"
          now="₺75"
          rating="4.8"
          tone="b"
        />
        <BagCard
          name="Mola Kahve"
          type="Kahve yanı & tatlı"
          time="17:45–18:30"
          dist="1,1 km"
          old="₺120"
          now="₺49"
          rating="4.6"
          tone="c"
        />
      </div>
    </div>
  )
}

function DetailScreen() {
  return (
    <div className="h-[calc(100%-2rem)] overflow-hidden">
      <div className="relative h-32 bg-gradient-to-br from-[#8FCf6b] to-[#2f8e77]">
        <span className="absolute left-3 top-3 grid h-7 w-7 place-items-center rounded-full bg-white/90 text-pine-800">
          ‹
        </span>
        <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-pine-800">
          Yeşil Sepet Market
        </span>
      </div>
      <div className="space-y-3 p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[13px] font-bold">Akşam sürpriz paketi</p>
            <p className="text-[11px] text-ink/55">Manav & şarküteri karışık</p>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-pine-800/10 px-2 py-1 text-[11px] font-semibold text-pine-800">
            <IconStar size={11} className="text-sun-500" /> 4.8
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 text-[11px]">
          <InfoBox label="Teslim aralığı" value="19:00 – 20:00" />
          <InfoBox label="Tahmini değer" value="₺180" />
          <InfoBox label="Mesafe" value="850 m" />
          <InfoBox label="Kalan paket" value="3 adet" />
        </div>

        <div className="rounded-xl bg-pine-800/6 p-3 text-[11px] leading-relaxed text-ink/65">
          İçindekiler günün fazlasına göre değişir: mevsim sebzesi, meyve ve paketli
          şarküteri ürünleri beklenir.
        </div>

        <div className="flex items-center justify-between rounded-xl bg-pine-800 px-4 py-3 text-cream">
          <span className="text-[11px] opacity-80">Bugün öde</span>
          <span className="text-base font-extrabold">₺75,00</span>
        </div>
        <button className="w-full rounded-xl bg-sprout py-3 text-[13px] font-extrabold text-pine-950">
          Paketi ayır
        </button>
      </div>
    </div>
  )
}

function InfoBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-white p-2.5 ring-1 ring-ink/5">
      <p className="text-[10px] uppercase tracking-wide text-ink/45">{label}</p>
      <p className="mt-0.5 text-[12px] font-bold text-ink">{value}</p>
    </div>
  )
}

function ImpactScreen() {
  return (
    <div className="h-[calc(100%-2rem)] px-5 pt-3">
      <h4 className="font-display text-lg font-extrabold leading-tight">Etkim</h4>
      <p className="text-[11px] text-ink/55">Mart’tan bu yana</p>

      <div className="mt-3 grid grid-cols-2 gap-2.5">
        <StatTile big="34" small="kurtarılan paket" tone="green" />
        <StatTile big="₺2.480" small="tasarruf" tone="sun" />
      </div>

      <div className="mt-2.5 rounded-2xl bg-white p-3.5 ring-1 ring-ink/5">
        <p className="text-[11px] font-semibold text-ink/55">Önlenen israf</p>
        <p className="mt-1 font-display text-xl font-extrabold text-pine-700">18,6 kg</p>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-pine-800/10">
          <div className="h-full w-[72%] rounded-full bg-sprout" />
        </div>
        <p className="mt-1.5 text-[10px] text-ink/45">Yıllık hedefinin %72’si</p>
      </div>

      <div className="mt-2.5 rounded-2xl bg-pine-800 p-3.5 text-cream">
        <p className="text-[11px] opacity-80">Sıradaki teslim</p>
        <p className="mt-0.5 text-[12px] font-bold">Günaydın Fırını · 18:30–19:30</p>
      </div>
    </div>
  )
}

function StatTile({ big, small, tone }: { big: string; small: string; tone: 'green' | 'sun' }) {
  return (
    <div
      className={`rounded-2xl p-3 ${
        tone === 'green' ? 'bg-pine-800 text-cream' : 'bg-sun-400 text-pine-950'
      }`}
    >
      <p className="font-display text-xl font-extrabold leading-none">{big}</p>
      <p className="mt-1 text-[10px] font-semibold opacity-80">{small}</p>
    </div>
  )
}

function TabBar({ active }: { active: Screen }) {
  const items: { key: Screen; label: string; icon: ReactNode }[] = [
    { key: 'discover', label: 'Keşfet', icon: <IconCompass size={16} /> },
    { key: 'detail', label: 'Ara', icon: <IconSearch size={16} /> },
    { key: 'impact', label: 'Etkim', icon: <IconHeart size={16} /> },
    { key: 'discover', label: 'Uyarılar', icon: <IconBell size={16} /> },
  ]
  return (
    <div className="absolute inset-x-0 bottom-0 flex items-center justify-around border-t border-ink/5 bg-white/95 px-2 py-2.5 backdrop-blur">
      {items.map((it, i) => (
        <span
          key={i}
          className={`flex flex-col items-center gap-0.5 text-[9px] font-semibold ${
            it.label === labelFor(active) ? 'text-pine-700' : 'text-ink/35'
          }`}
        >
          {it.icon}
          {it.label}
        </span>
      ))}
    </div>
  )
}

function labelFor(active: Screen) {
  if (active === 'discover') return 'Keşfet'
  if (active === 'impact') return 'Etkim'
  return 'Ara'
}
