import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Plus } from 'lucide-react'
import { Page, Reveal, SectionTitle } from '../components/ui.jsx'
import { steps, faq } from '../data.js'

export default function Process() {
  const [open, setOpen] = useState(0)
  return (
    <Page>
      <SectionTitle eyebrow="Как работаю" title="Прозрачно, по шагам" text="Вы всегда знаете, что происходит с проектом." />

      <ol className="relative mx-auto max-w-3xl border-l border-white/10 pl-8">
        {steps.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.05} className="mb-10 last:mb-0">
            <li>
              <span className="absolute -left-4 grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-violet-600 to-cyan-500 text-sm font-bold">
                {i + 1}
              </span>
              <h3 className="text-lg font-semibold">{s.title}</h3>
              <p className="mt-1 text-zinc-400">{s.text}</p>
            </li>
          </Reveal>
        ))}
      </ol>

      <div className="mt-28">
        <SectionTitle eyebrow="FAQ" title="Частые вопросы" />
        <div className="mx-auto max-w-3xl space-y-3">
          {faq.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.05}>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03]">
                <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 p-5 text-left font-medium">
                  {f.q}
                  <motion.span animate={{ rotate: open === i ? 45 : 0 }}><Plus size={18} /></motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                      <p className="px-5 pb-5 text-zinc-400">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Page>
  )
}
