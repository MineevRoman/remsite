import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Plus } from 'lucide-react'
import { Page, Container, Reveal, SectionHead } from '../components/ui.jsx'
import { steps, faq } from '../data.js'

const tints = ['bg-peach', 'bg-mint', 'bg-lilac', 'bg-sky', 'bg-butter', 'bg-peach']

export default function Process() {
  const [open, setOpen] = useState(0)
  return (
    <Page>
      <Container className="py-12">
        <SectionHead eyebrow="Как работаю" title="Шесть шагов от «надо бы обновить» до запуска" text="Вы всегда знаете, что происходит с проектом." />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <div className="h-full rounded-4xl bg-white p-6 shadow-soft">
                  <span className={`grid h-12 w-12 place-items-center rounded-2xl ${tints[i]} text-lg font-bold`}>{i + 1}</span>
                  <h3 className="mt-6 text-xl font-bold">{s.title}</h3>
                  <p className="mt-2 text-muted">{s.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-24">
          <SectionHead eyebrow="FAQ" title="Частые вопросы" />
          <div className="space-y-3">
            {faq.map((f, i) => (
              <div key={f.q} className="rounded-3xl bg-white shadow-soft">
                <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-6 p-5 text-left text-lg font-semibold sm:p-6">
                  {f.q}
                  <motion.span animate={{ rotate: open === i ? 45 : 0 }} className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${open === i ? 'bg-accent text-white' : 'bg-bg'}`}>
                    <Plus size={18} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                      <p className="max-w-3xl px-5 pb-6 text-muted sm:px-6">{f.a}</p>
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
