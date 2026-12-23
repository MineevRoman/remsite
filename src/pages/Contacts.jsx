import { useState } from 'react'
import { motion } from 'motion/react'
import { Mail, Send, ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { Page, Container, Reveal, SectionHead, Button } from '../components/ui.jsx'
import { brand, services, team } from '../data.js'

const field = 'w-full rounded-2xl bg-bg px-4 py-3.5 outline-none ring-2 ring-transparent transition placeholder:text-muted focus:bg-white focus:ring-accent'
const kinds = [...services.map((s) => s.title), 'Пока не знаю']

export default function Contacts() {
  const [sent, setSent] = useState(false)
  const [kind, setKind] = useState(kinds[0])

  // Пока без сервера: собираем письмо и открываем почтовый клиент
  const submit = (e) => {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.currentTarget))
    const body = `Имя: ${d.name}\nКонтакт: ${d.contact}\nЗадача: ${kind}\nТекущий сайт: ${d.site || '—'}\n\n${d.text || ''}`
    window.location.href = `mailto:${brand.email}?subject=${encodeURIComponent('Заявка с сайта')}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const links = [
    { icon: Send, label: 'Telegram — быстрее всего', value: brand.telegramHandle, href: brand.telegram, color: 'bg-sky', external: true },
    { icon: Mail, label: 'Почта', value: brand.email, href: `mailto:${brand.email}`, color: 'bg-peach' },
  ]

  return (
    <Page>
      <Container className="py-12">
        <SectionHead eyebrow="Контакты" title="Расскажите о проекте" text="Ответим в течение 10 минут. Оценка задачи — бесплатно." />
        <div className="grid gap-4 lg:grid-cols-5">
          <Reveal className="space-y-4 lg:col-span-2">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                {...(l.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                className={`group flex items-center gap-4 rounded-4xl ${l.color} p-6 transition-transform hover:-translate-y-1`}
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/70"><l.icon size={20} /></span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm text-ink/60">{l.label}</span>
                  <span className="block truncate text-lg font-semibold">{l.value}</span>
                </span>
                <ArrowUpRight className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ))}
            <div className="rounded-4xl bg-white p-6 shadow-soft"><p className="text-sm text-muted">Вам ответит один из нас</p><ul className="mt-3 space-y-3">{team.map((m) => (<li key={m.name} className="flex items-center gap-3"><span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${m.color} text-sm font-bold`}>{m.initials}</span><span><span className="block font-semibold leading-tight">{m.name}</span><span className="block text-sm text-muted">{m.role}</span></span></li>))}</ul></div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-3">
            <div className="rounded-4xl bg-white p-6 shadow-soft sm:p-8">
              {sent ? (
                <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="py-8 text-center">
                  <CheckCircle2 size={48} className="mx-auto text-emerald-500" />
                  <p className="mt-4 text-2xl font-bold">Письмо готово к отправке</p>
                  <p className="mx-auto mt-2 max-w-sm text-muted">Должен был открыться почтовый клиент с заполненной заявкой. Если не открылся — напишите в Telegram {brand.telegramHandle}.</p>
                  <button onClick={() => setSent(false)} className="mt-6 text-sm font-semibold text-accent">Заполнить заново</button>
                </motion.div>
              ) : (
                <form onSubmit={submit} className="space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block text-sm font-medium">Имя<input name="name" required className={`${field} mt-1.5`} placeholder="Как к вам обращаться" /></label>
                    <label className="block text-sm font-medium">Как связаться<input name="contact" required className={`${field} mt-1.5`} placeholder="Telegram или почта" /></label>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Что нужно</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {kinds.map((k) => (
                        <button type="button" key={k} onClick={() => setKind(k)} className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${kind === k ? 'bg-ink text-white' : 'bg-bg hover:bg-ink/10'}`}>
                          {k}
                        </button>
                      ))}
                    </div>
                  </div>
                  <label className="block text-sm font-medium">Текущий сайт<input name="site" className={`${field} mt-1.5`} placeholder="Если есть — адрес" /></label>
                  <label className="block text-sm font-medium">О задаче<textarea name="text" rows={4} className={`${field} mt-1.5 resize-none`} placeholder="Пара предложений о том, что нужно" /></label>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <Button type="submit" variant="accent">Отправить заявку</Button>
                    <span className="text-sm text-muted">Без спама и звонков без спроса.</span>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </Container>
    </Page>
  )
}
