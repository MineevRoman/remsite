import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Page, Container, Reveal, Button, Marquee, RotatingWord, Counter, SectionHead, Label } from '../components/ui.jsx'
import { services, facts, perks, legacy, stack } from '../data.js'

const rise = (delay) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
})

export default function Home() {
  return (
    <Page>
      {/* Hero */}
      <Container className="grid gap-12 pt-16 pb-20 sm:pt-24 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <motion.div {...rise(0)} className="mb-8 flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-accent" />
            <Label>Фриланс · веб-разработка · открыт к проектам</Label>
          </motion.div>
          <motion.h1 {...rise(0.08)} className="font-display text-[2.6rem] font-bold leading-[1.02] tracking-tight sm:text-7xl lg:text-[5.5rem]">
            Делаю сайты,
            <br />
            которые <RotatingWord words={['работают', 'продают', 'летают', 'не стыдно']} />
          </motion.h1>
          <motion.p {...rise(0.18)} className="mt-8 max-w-xl text-lg text-ink/70 sm:text-xl">
            Создаю новые сайты, беру на поддержку старые и переношу их на современный движок. Для компаний, которым нужен результат, а не головная боль.
          </motion.p>
          <motion.div {...rise(0.28)} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button to="/contacts">Обсудить проект</Button>
            <Button to="/services" variant="ghost">Что я делаю</Button>
          </motion.div>
        </div>

        {/* Карточка «было → стало» */}
        <motion.div {...rise(0.35)} className="border-2 border-ink bg-white/60 p-6 lg:col-span-4">
          <Label>Переезд</Label>
          <ul className="mt-4 space-y-1.5 font-mono text-sm text-ink/50">
            {legacy.map((l) => (
              <li key={l} className="line-through decoration-accent decoration-2">{l}</li>
            ))}
          </ul>
          <div className="my-5 h-0.5 bg-ink" />
          <p className="font-display text-2xl font-bold leading-tight">Современный, быстрый и понятный сайт</p>
          <p className="mt-2 text-sm text-ink/60">Без потери контента и позиций в поиске.</p>
        </motion.div>
      </Container>

      <Marquee items={stack} />

      {/* Услуги */}
      <Container className="py-24">
        <SectionHead index="01" label="Услуги" title="Три направления — одна точка входа" text="От нуля до работающего сайта, от старого движка до современного." />
        <div className="grid border-2 border-ink md:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08} className="border-ink not-last:border-b-2 md:not-last:border-r-2 md:not-last:border-b-0">
              <Link to="/services" className="group relative flex h-full flex-col overflow-hidden p-7">
                <span className="absolute inset-0 translate-y-full bg-accent transition-transform duration-500 ease-out group-hover:translate-y-0" />
                <div className="relative flex items-start justify-between">
                  <span className="font-mono text-sm">0{i + 1}</span>
                  <s.icon size={28} strokeWidth={1.5} />
                </div>
                <h3 className="relative mt-16 font-display text-2xl font-bold">{s.title}</h3>
                <p className="relative mt-3 text-ink/70 group-hover:text-ink">{s.short}</p>
                <span className="relative mt-8 inline-flex items-center gap-1 text-sm font-semibold uppercase tracking-wide">
                  Подробнее <ArrowUpRight size={16} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>

      {/* Факты */}
      <Container className="pb-24">
        <SectionHead index="02" label="Условия" title="Коротко о том, как со мной работать" />
        <div className="grid grid-cols-2 gap-y-10 md:grid-cols-4">
          {facts.map((f, i) => (
            <Reveal key={f.label} delay={i * 0.06} className="border-l-2 border-ink pl-5">
              <div className="font-display text-5xl font-bold sm:text-6xl">
                <Counter to={f.value} suffix={f.suffix} />
              </div>
              <p className="mt-2 text-ink/70">{f.label}</p>
            </Reveal>
          ))}
        </div>
      </Container>

      {/* Почему */}
      <Container className="pb-24">
        <SectionHead index="03" label="Результат" title="Что получает ваш сайт" />
        <div className="divide-y-2 divide-ink border-y-2 border-ink">
          {perks.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.05}>
              <div className="grid gap-2 py-7 md:grid-cols-12 md:items-baseline">
                <span className="font-mono text-sm text-accent md:col-span-1">0{i + 1}</span>
                <h3 className="font-display text-2xl font-bold md:col-span-4">{p.title}</h3>
                <p className="text-lg text-ink/70 md:col-span-7">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Page>
  )
}
