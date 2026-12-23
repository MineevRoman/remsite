import { ArrowRight } from 'lucide-react'
import { motion } from 'motion/react'
import { Page, Reveal, ShimmerButton, Marquee, SpotlightCard, RotatingWord, Counter, SectionTitle } from '../components/ui.jsx'
import { services, perks, stack } from '../data.js'

export default function Home() {
  return (
    <Page>
      {/* Hero */}
      <section className="flex min-h-[70vh] flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-zinc-300"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Беру новые проекты
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="max-w-4xl text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl md:text-7xl"
        >
          Делаю сайты,
          <br />
          которые <RotatingWord words={['работают', 'продают', 'летают', 'не стыдно показать']} />
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-6 max-w-xl text-lg text-zinc-400"
        >
          Создание, поддержка и переезд старых сайтов на современный движок. Для компаний, которым нужен результат, а не головная боль.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-10 flex flex-col gap-3 sm:flex-row"
        >
          <ShimmerButton to="/contacts">Обсудить проект <ArrowRight size={16} /></ShimmerButton>
          <ShimmerButton to="/services" variant="ghost">Что я делаю</ShimmerButton>
        </motion.div>
      </section>

      {/* Stack marquee */}
      <section className="my-16">
        <Marquee items={stack} />
      </section>

      {/* Numbers */}
      <section className="my-24 grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { n: 50, s: '+', l: 'сайтов запущено' },
          { n: 30, s: '+', l: 'переездов на новый стек' },
          { n: 99, s: '%', l: 'аптайм на поддержке' },
          { n: 24, s: 'ч', l: 'ответ на заявку' },
        ].map((x, i) => (
          <Reveal key={x.l} delay={i * 0.08}>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center">
              <div className="text-4xl font-bold text-gradient sm:text-5xl"><Counter to={x.n} suffix={x.s} /></div>
              <div className="mt-2 text-sm text-zinc-400">{x.l}</div>
            </div>
          </Reveal>
        ))}
      </section>

      {/* Services preview */}
      <section className="my-24">
        <SectionTitle eyebrow="Услуги" title="Три направления — одна точка входа" text="От нуля до работающего сайта, от старого движка до современного." />
        <div className="grid gap-4 md:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.1}>
              <SpotlightCard className="h-full">
                <s.icon className="mb-4 text-violet-400" />
                <h3 className="text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-zinc-400">{s.short}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Perks */}
      <section className="my-24 grid gap-8 md:grid-cols-3">
        {perks.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.1}>
            <div className="flex gap-4">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500">
                <p.icon size={20} />
              </div>
              <div>
                <h3 className="font-semibold">{p.title}</h3>
                <p className="mt-1 text-sm text-zinc-400">{p.text}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </section>

      {/* CTA */}
      <Reveal>
        <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-violet-600/30 via-transparent to-cyan-500/20 p-10 text-center sm:p-16">
          <h2 className="text-3xl font-bold sm:text-4xl">Есть сайт, который пора обновить?</h2>
          <p className="mx-auto mt-4 max-w-lg text-zinc-300">Расскажите о задаче — оценю бесплатно и предложу варианты.</p>
          <div className="mt-8"><ShimmerButton to="/contacts">Написать <ArrowRight size={16} /></ShimmerButton></div>
        </section>
      </Reveal>
    </Page>
  )
}
