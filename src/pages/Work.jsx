import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { X, Check } from 'lucide-react'
import { Page, Container, Reveal, BeforeAfter, SectionHead, Tag } from '../components/ui.jsx'
import { cases } from '../data.js'

export default function Work() {
  const { hash } = useLocation()
  useEffect(() => {
    if (!hash) return
    const t = setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 350)
    return () => clearTimeout(t)
  }, [hash])

  return (
    <Page>
      <Container className="py-12">
        <SectionHead
          eyebrow="Работы"
          title="Было → стало"
          text="Концепты редизайна для вымышленных компаний — показывают, как мы превращаем устаревший сайт в современный. Потяните ползунок."
        />
        <div className="space-y-6">
          {cases.map((c) => (
            <Reveal key={c.id}>
              <article id={c.id} className="scroll-mt-28 rounded-4xl bg-white p-3 shadow-soft sm:p-4">
                <BeforeAfter before={c.before} after={c.after} alt={c.title} className="shadow-none" />
                <div className="grid gap-4 p-3 pt-6 sm:p-5 lg:grid-cols-3">
                  <div>
                    <div className="flex flex-wrap gap-2">
                      <Tag className="shadow-none bg-bg">{c.industry}</Tag>
                      <Tag className="shadow-none bg-bg">Концепт редизайна</Tag>
                    </div>
                    <h3 className="mt-4 text-2xl font-bold">{c.title}</h3>
                  </div>
                  <div className="rounded-3xl bg-bg p-5">
                    <p className="font-semibold">Что мешало</p>
                    <ul className="mt-3 space-y-2 text-ink/75">
                      {c.problems.map((p) => (
                        <li key={p} className="flex gap-2"><X size={18} className="mt-0.5 shrink-0 text-accent" />{p}</li>
                      ))}
                    </ul>
                  </div>
                  <div className={`rounded-3xl ${c.color} p-5`}>
                    <p className="font-semibold">Что сделал</p>
                    <ul className="mt-3 space-y-2 text-ink/80">
                      {c.solutions.map((p) => (
                        <li key={p} className="flex gap-2"><Check size={18} className="mt-0.5 shrink-0 text-emerald-600" />{p}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Page>
  )
}
