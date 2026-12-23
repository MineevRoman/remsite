import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Page, Container, Reveal, Button, Card, Tag, RotatingWord, BeforeAfter, SectionHead } from '../components/ui.jsx'
import { brand, services, facts, cases, steps, team } from '../data.js'

const rise = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
})

export default function Home() {
  return (
    <Page>
      {/* Hero */}
      <Container className="grid items-center gap-10 pt-10 pb-16 sm:pt-16 lg:grid-cols-2">
        <div>
          <motion.div {...rise(0)}>
            <Tag><span className="h-2 w-2 rounded-full bg-emerald-500" /> Открыт к проектам</Tag>
          </motion.div>
          <motion.h1 {...rise(0.08)} className="mt-6 text-[2.5rem] font-bold leading-[1.05] tracking-tight sm:text-6xl">
            Сделаем вашему сайту <RotatingWord words={['ремонт', 'переезд', 'апгрейд', 'перезагрузку']} />
          </motion.h1>
          <motion.p {...rise(0.16)} className="mt-6 max-w-lg text-lg text-muted">
            Делаем новые сайты, переносим старые на современный движок и берём на поддержку. Вы пишете напрямую разработчику — без менеджеров и посредников.
          </motion.p>
          <motion.div {...rise(0.24)} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button to="/contacts">Обсудить проект</Button>
            <Button href={brand.telegram} target="_blank" rel="noreferrer" variant="light">Telegram</Button>
          </motion.div>
        </div>
        <motion.div {...rise(0.3)}>
          <BeforeAfter before={cases[1].before} after={cases[1].after} alt={cases[1].title} start={55} />
          <p className="mt-3 text-center text-sm text-muted">← Потяните ползунок · концепт редизайна</p>
        </motion.div>
      </Container>

      {/* Bento: услуги + факты */}
      <Container className="pb-24">
        <div className="grid gap-4 md:grid-cols-6">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06} className={i === 0 ? 'md:col-span-3 md:row-span-2' : 'md:col-span-3'}>
              <Link to="/services" className={`group flex h-full flex-col rounded-4xl ${s.color} p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-8`}>
                <div className="flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/70"><s.icon size={22} /></span>
                  <ArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <h3 className={`mt-8 font-bold tracking-tight ${i === 0 ? 'text-3xl sm:text-4xl' : 'text-2xl'}`}>{s.title}</h3>
                <p className="mt-2 text-ink/70">{s.short}</p>
                {i === 0 && (
                  <ul className="mt-6 space-y-2 text-ink/80">
                    {s.points.map((p) => <li key={p}>• {p}</li>)}
                  </ul>
                )}
                <p className="mt-auto pt-6 text-sm font-semibold">{s.timing}</p>
              </Link>
            </Reveal>
          ))}
          {facts.map((f, i) => (
            <Reveal key={f.label} delay={0.1 + i * 0.05} className="md:col-span-3 lg:col-span-3 xl:col-span-3">
              <Card className="flex h-full items-center gap-5">
                <span className={`shrink-0 rounded-2xl ${f.color} px-4 py-3 text-xl font-bold sm:text-2xl`}>{f.value}</span>
                <span className="text-muted">{f.label}</span>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>

      {/* Работы */}
      <Container className="pb-24">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHead eyebrow="Работы" title="Было → стало" text="Концепты редизайна: как мы переделываем устаревшие сайты." />
          <Reveal className="mb-10"><Button to="/work" variant="light">Все работы</Button></Reveal>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {cases.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.08}>
              <Link to={`/work#${c.id}`} className="group block rounded-4xl bg-white p-3 shadow-soft transition-transform duration-300 hover:-translate-y-1">
                <div className="relative overflow-hidden rounded-3xl">
                  <img src={c.after} alt={c.title} className="aspect-[1440/1000] w-full object-cover transition-opacity duration-500 group-hover:opacity-0" />
                  <img src={c.before} alt="" className="absolute inset-0 aspect-[1440/1000] w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </div>
                <div className="flex items-center justify-between px-3 pt-4 pb-2">
                  <div>
                    <p className="text-sm text-muted">{c.industry}</p>
                    <p className="font-semibold">{c.title}</p>
                  </div>
                  <span className="rounded-full bg-bg px-3 py-1 text-xs text-muted">наведите — было</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>

      {/* Команда */}
      <Container className="pb-24">
        <SectionHead
          eyebrow="Команда"
          title="Пишете напрямую разработчику"
          text="Без менеджеров и испорченного телефона: задачу сразу получает тот, кто будет её делать. В работе используем ИИ-инструменты — они берут на себя рутину, поэтому сайты выходят быстрее, а вы не платите за лишние часы."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.08}>
              <Card className="h-full">
                <div className="flex items-center gap-4">
                  <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl ${m.color} text-lg font-bold`}>{m.initials}</span>
                  <div>
                    <p className="text-lg font-bold leading-tight">{m.name}</p>
                    <p className="text-sm text-muted">{m.role}</p>
                  </div>
                </div>
                <p className="mt-5 text-sm text-muted">Опыт в разработке — <span className="font-semibold text-ink">{m.experience}</span></p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {m.stack.map((t) => <span key={t} className="rounded-full bg-bg px-3 py-1 text-sm">{t}</span>)}
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>

      {/* Процесс */}
      <Container className="pb-16">
        <Reveal>
          <Card>
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold">Как работаем</h3>
              <Link to="/process" className="text-sm font-semibold text-muted hover:text-ink">Подробнее →</Link>
            </div>
            <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {steps.map((s, i) => (
                <li key={s.title} className="flex items-center gap-3 rounded-2xl bg-bg p-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-sm font-bold text-accent shadow-soft">{i + 1}</span>
                  <span className="font-medium">{s.title}</span>
                </li>
              ))}
            </ol>
          </Card>
        </Reveal>
      </Container>
    </Page>
  )
}
