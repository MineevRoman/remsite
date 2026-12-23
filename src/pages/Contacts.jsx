import { useState } from 'react'
import { motion } from 'motion/react'
import { Mail, Send, ArrowUpRight } from 'lucide-react'
import { Page, Container, Reveal, SectionHead, Button, Label } from '../components/ui.jsx'
import { brand, services } from '../data.js'

const field = 'w-full border-0 border-b-2 border-ink/25 bg-transparent px-0 py-3 text-lg outline-none transition-colors placeholder:text-ink/40 focus:border-accent'

export default function Contacts() {
  const [sent, setSent] = useState(false)

  // Пока без сервера: собираем письмо и открываем почтовый клиент
  const submit = (e) => {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.currentTarget))
    const body = `Имя: ${d.name}\nКонтакт: ${d.contact}\nЗадача: ${d.kind || '—'}\nТекущий сайт: ${d.site || '—'}\n\n${d.text || ''}`
    window.location.href = `mailto:${brand.email}?subject=${encodeURIComponent('Заявка с сайта')}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const links = [
    { icon: Mail, label: 'Почта', value: brand.email, href: `mailto:${brand.email}` },
    { icon: Send, label: 'Telegram', value: brand.telegramHandle, href: brand.telegram, external: true },
  ]

  return (
    <Page>
      <Container className="py-20">
        <SectionHead index="01" label="Контакты" title="Расскажите о проекте" text="Отвечу в течение дня, оценю задачу бесплатно." />
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Label>Связаться напрямую</Label>
            <p className="mt-3 font-display text-2xl font-bold">{brand.name}</p>
            <div className="mt-6 border-b-2 border-ink">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  {...(l.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  className="group flex items-center gap-4 border-t-2 border-ink py-5 hover:text-accent"
                >
                  <l.icon size={22} strokeWidth={1.5} />
                  <span className="flex-1">
                    <span className="block font-mono text-xs uppercase tracking-[0.15em] text-ink/50">{l.label}</span>
                    <span className="text-lg sm:text-xl">{l.value}</span>
                  </span>
                  <ArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            {sent ? (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="border-2 border-ink p-8">
                <p className="font-display text-2xl font-bold">Письмо готово к отправке</p>
                <p className="mt-2 text-ink/70">Должен был открыться почтовый клиент с заполненной заявкой. Если не открылся — напишите на {brand.email} или в Telegram.</p>
                <button onClick={() => setSent(false)} className="mt-6 font-mono text-sm underline underline-offset-4 hover:text-accent">Заполнить заново</button>
              </motion.div>
            ) : (
              <form onSubmit={submit} className="space-y-6 border-2 border-ink bg-white/50 p-6 sm:p-8">
                <div className="grid gap-6 sm:grid-cols-2">
                  <input name="name" required placeholder="Имя" className={field} />
                  <input name="contact" required placeholder="Email или Telegram" className={field} />
                </div>
                <select name="kind" className={field} defaultValue="">
                  <option value="" disabled>Что нужно?</option>
                  {services.map((s) => <option key={s.title}>{s.title}</option>)}
                  <option>Пока не знаю</option>
                </select>
                <input name="site" placeholder="Адрес текущего сайта (если есть)" className={field} />
                <textarea name="text" rows={4} placeholder="Коротко о задаче" className={`${field} resize-none`} />
                <Button type="submit" className="w-full justify-center sm:w-auto">Отправить заявку</Button>
              </form>
            )}
          </Reveal>
        </div>
      </Container>
    </Page>
  )
}
