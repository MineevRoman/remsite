import { Check } from 'lucide-react'
import { Page, Container, Reveal, SectionHead, Button, Label } from '../components/ui.jsx'
import { services } from '../data.js'

export default function Services() {
  return (
    <Page>
      <Container className="py-20">
        <SectionHead index="01" label="Услуги" title="Чем могу помочь" text="Стоимость обсуждается под задачу — после короткого знакомства." />
        <div className="border-b-2 border-ink">
          {services.map((s, i) => (
            <Reveal key={s.title}>
              <article className="grid gap-8 border-t-2 border-ink py-12 md:grid-cols-12">
                <div className="md:col-span-5">
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-sm text-accent">0{i + 1}</span>
                    <s.icon size={26} strokeWidth={1.5} />
                  </div>
                  <h3 className="mt-6 font-display text-3xl font-bold sm:text-4xl">{s.title}</h3>
                  <p className="mt-4 text-lg text-ink/70">{s.short}</p>
                </div>
                <ul className="grid gap-px self-start bg-ink/15 sm:grid-cols-2 md:col-span-7">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-3 bg-paper p-5">
                      <Check size={18} className="mt-0.5 shrink-0 text-accent" /> {p}
                    </li>
                  ))}
                  <li className="bg-ink p-5 text-paper sm:col-span-2">
                    <Label className="text-paper/60">Стоимость</Label>
                    <p className="mt-1 font-display text-lg font-bold">По договорённости</p>
                  </li>
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-14">
          <Button to="/contacts">Обсудить задачу</Button>
        </Reveal>
      </Container>
    </Page>
  )
}
