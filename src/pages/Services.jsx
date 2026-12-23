import { Check, ArrowRight } from 'lucide-react'
import { Page, Reveal, SpotlightCard, SectionTitle, ShimmerButton } from '../components/ui.jsx'
import { services } from '../data.js'

export default function Services() {
  return (
    <Page>
      <SectionTitle eyebrow="Услуги" title="Чем могу помочь" text="Стоимость обсуждается под задачу — после короткого знакомства." />
      <div className="grid gap-5 lg:grid-cols-3">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.1}>
            <SpotlightCard className="flex h-full flex-col">
              <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500">
                <s.icon size={22} />
              </div>
              <h3 className="text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-zinc-400">{s.short}</p>
              <ul className="mt-6 space-y-3 text-sm">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-2 text-zinc-300">
                    <Check size={16} className="mt-0.5 shrink-0 text-emerald-400" /> {p}
                  </li>
                ))}
              </ul>
              <p className="mt-auto pt-8 text-sm font-medium text-violet-300">Цена — по договорённости</p>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-16 text-center">
        <ShimmerButton to="/contacts">Обсудить задачу <ArrowRight size={16} /></ShimmerButton>
      </Reveal>
    </Page>
  )
}
