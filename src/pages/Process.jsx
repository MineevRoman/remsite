import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Plus } from 'lucide-react'
import { Page, Container, Reveal, SectionHead } from '../components/ui.jsx'
import { steps, faq } from '../data.js'

export default function Process() {
  const [open, setOpen] = useState(0)
  return (
    <Page>
      <Container className="py-20">
        <SectionHead index="01" label="Как работаю" title="Прозрачно, по шагам" text="Вы всегда знаете, что происходит с проектом." />

        {/* Шаги: номер — обычная колонка сетки, без absolute, поэтому не прыгает */}
        <ol className="grid gap-px border-2 border-ink bg-ink sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="bg-paper">
              <Reveal delay={(i % 3) * 0.08} className="flex h-full flex-col p-7">
                <span className="font-display text-6xl font-bold text-accent">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-8 font-display text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-ink/70">{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-28">
          <SectionHead index="02" label="FAQ" title="Частые вопросы" />
          <div className="border-b-2 border-ink">
            {faq.map((f, i) => (
              <div key={f.q} className="border-t-2 border-ink">
                <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-lg font-bold sm:text-xl">
                  {f.q}
                  <motion.span animate={{ rotate: open === i ? 45 : 0 }} className={open === i ? 'text-accent' : ''}>
                    <Plus size={26} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                      <p className="max-w-2xl pb-6 text-lg text-ink/70">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Page>
  )
}
