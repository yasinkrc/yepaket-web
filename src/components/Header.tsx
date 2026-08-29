import { useEffect, useState } from 'react'
import { LINKS, NAV } from '../data/content'
import { IconClose, IconMenu } from './Icon'
import { Logo } from './Logo'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`container-x mt-3 flex items-center justify-between rounded-full border px-4 py-2.5 transition ${
          scrolled
            ? 'border-cream/10 bg-pine-900/80 backdrop-blur-lg'
            : 'border-transparent bg-transparent'
        }`}
      >
        <Logo />

        <nav className="hidden items-center gap-7 text-sm font-medium text-cream/75 md:flex">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-cream">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a href={LINKS.businessLogin} className="text-sm font-medium text-cream/75 transition hover:text-cream">
            İşletme girişi
          </a>
          <a href={LINKS.googlePlay} className="btn-primary">
            Uygulamayı indir
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-full bg-pine-800 text-cream md:hidden"
        >
          {open ? <IconClose size={20} /> : <IconMenu size={20} />}
        </button>
      </div>

      {open && (
        <div className="container-x md:hidden">
          <div className="mt-2 rounded-3xl border border-cream/10 bg-pine-900/95 p-5 backdrop-blur-lg">
            <nav className="flex flex-col divide-y divide-cream/10">
              {NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="py-3 text-base font-medium text-cream/85"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={LINKS.businessLogin}
                onClick={() => setOpen(false)}
                className="py-3 text-base font-medium text-cream/85"
              >
                İşletme girişi
              </a>
            </nav>
            <a href={LINKS.googlePlay} onClick={() => setOpen(false)} className="btn-primary mt-4 w-full">
              Uygulamayı indir
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
