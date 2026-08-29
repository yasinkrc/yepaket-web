export function Logo({ className = '' }: { className?: string }) {
  return (
    <a href="#top" className={`flex items-center gap-2.5 font-display text-lg font-bold text-cream ${className}`}>
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-pine-800 ring-1 ring-cream/10">
        <svg width="22" height="22" viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <path
            d="M16 24.5 32 16l16 8.5v15L32 48l-16-8.5v-15Z"
            stroke="#C7F04B"
            strokeWidth="3.6"
            strokeLinejoin="round"
          />
          <path d="M16 24.5 32 33l16-8.5M32 33v15" stroke="#C7F04B" strokeWidth="3.6" strokeLinejoin="round" />
          <circle cx="32" cy="24.5" r="4" fill="#FFD24E" />
        </svg>
      </span>
      YePaket
    </a>
  )
}
