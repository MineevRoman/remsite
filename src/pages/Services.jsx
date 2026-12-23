import { Check, Clock } from 'lucide-react'
import { Page, Container, Reveal, SectionHead } from '../components/ui.jsx'
import { services } from '../data.js'

export default function Services() {
  return (
    <Page>
      <Container className="py-12">
        <SectionHead eyebrow="Услуги" title="С чем ко мне приходят" text="Стоимость — по договорённости, назову после короткого знакомства. Оценка бесплатная." />
        <div className="grid gap-4 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <article className="flex h-full flex-col rounded-4xl bg-white p-3 shadow-soft">
                <div className={`rounded-3xl ${s.color} p-6`}>
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/70"><s.icon size={22} /></span>
                  <h3 className="mt-6 text-2xl font-bold tracking-tight">{s.title}</h3>
                  <p className="mt-2 text-ink/70">{s.short}</p>
                </div>
                <ul className="space-y-3 p-5">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-3"><Check size={18} className="mt-0.5 shrink-0 text-emerald-600" /> {p}</li>
                  ))}
                </ul>
                <p className="mx-5 mt-auto mb-5 flex items-center gap-2 rounded-2xl bg-bg px-4 py-3 text-sm font-medium">
                  <Clock size={16} className="shrink-0 text-accent" /> {s.timing}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Page>
  )
}
