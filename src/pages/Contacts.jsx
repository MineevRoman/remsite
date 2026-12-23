import { useState } from 'react'
import { motion } from 'motion/react'
import { Mail, Send, CheckCircle2 } from 'lucide-react'
import { Page, Reveal, SectionTitle } from '../components/ui.jsx'
import { brand } from '../data.js'

const input = 'w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:bg-white/10'

export default function Contacts() {
  const [sent, setSent] = useState(false)
  return (
    <Page>
      <SectionTitle eyebrow="Контакты" title="Расскажите о проекте" text="Отвечу в течение дня, оценю задачу бесплатно." />
      <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-5">
        <Reveal className="space-y-4 md:col-span-2">
          <a href={`mailto:${brand.email}`} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:border-white/20">
            <Mail className="text-violet-400" /> <span>{brand.email}</span>
          </a>
          <a href="#" className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:border-white/20">
            <Send className="text-cyan-400" /> <span>Telegram {brand.telegram}</span>
          </a>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-3">
          <form
            onSubmit={(e) => { e.preventDefault(); setSent(true) }}
            className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6"
          >
            {sent ? (
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex flex-col items-center py-10 text-center">
                <CheckCircle2 size={48} className="text-emerald-400" />
                <p className="mt-4 text-lg font-semibold">Заявка отправлена</p>
                <p className="mt-1 text-sm text-zinc-400">(Пока демо — отправка ещё не подключена.)</p>
              </motion.div>
            ) : (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <input required placeholder="Имя" className={input} />
                  <input required placeholder="Email или телефон" className={input} />
                </div>
                <select className={input} defaultValue="">
                  <option value="" disabled>Что нужно?</option>
                  <option>Новый сайт</option>
                  <option>Переезд на новый движок</option>
                  <option>Администрирование</option>
                  <option>Пока не знаю</option>
                </select>
                <input placeholder="Адрес текущего сайта (если есть)" className={input} />
                <textarea rows={4} placeholder="Коротко о задаче" className={input} />
                <button className="w-full rounded-xl bg-white py-3 font-semibold text-black transition hover:bg-zinc-200 active:scale-[0.99]">Отправить</button>
              </>
            )}
          </form>
        </Reveal>
      </div>
    </Page>
  )
}
