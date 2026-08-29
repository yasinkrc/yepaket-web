import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FAQ } from '../data/content'
import { IconChevron } from './Icon'
import { Reveal } from './Reveal'

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="sss" className="border-t border-cream/10 bg-pine-900/30 py-24 sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal>
          <p className="eyebrow">SSS</p>
          <h2 className="mt-4 text-balance text-4xl sm:text-5xl">Merak edilenler, kısa ve açık.</h2>
          <p className="mt-4 text-lg text-cream/65">
            YePaket’i kullanmadan önce bilmek isteyeceğin temel soruları topladık.
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <ul className="divide-y divide-cream/10 border-y border-cream/10">
            {FAQ.map((item, i) => {
              const isOpen = open === i
              return (
                <li key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="text-lg font-medium text-cream">{item.q}</span>
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border border-cream/15 text-cream/70 transition ${
                        isOpen ? 'rotate-180 bg-cream/10' : ''
                      }`}
                    >
                      <IconChevron size={16} />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-xl pb-6 text-cream/65">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
