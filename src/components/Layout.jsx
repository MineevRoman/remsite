import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { Menu, X, Send, Mail } from 'lucide-react'
import { brand, nav } from '../data.js'
import { Container } from './ui.jsx'

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5">
      <img src={import.meta.env.BASE_URL + "favicon.svg"} alt="" className="h-9 w-9" />
      <span className="leading-tight">
        <span className="block text-[15px] font-bold">{brand.title}</span>
        <span className="block text-xs text-muted">{brand.role}</span>
      </span>
    </Link>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3">
      <Container className="flex h-16 items-center justify-between rounded-full bg-white/80 shadow-soft backdrop-blur-xl sm:px-4">
        <Logo />
        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} className="relative rounded-full px-4 py-2 text-sm font-medium">
              {({ isActive }) => (
                <>
                  {isActive && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-bg" transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }} />}
                  <span className="relative">{n.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <a href={brand.telegram} target="_blank" rel="noreferrer" className="hidden items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent md:inline-flex">
          <Send size={15} /> Написать
        </a>
        <button className="grid h-10 w-10 place-items-center rounded-full bg-bg md:hidden" onClick={() => setOpen((v) => !v)} aria-label="Меню">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            className="mx-auto mt-2 flex max-w-6xl flex-col gap-1 rounded-4xl bg-white p-3 shadow-soft md:hidden"
          >
            {nav.map((n) => (
              <NavLink key={n.to} to={n.to} className={({ isActive }) => `rounded-2xl px-4 py-3.5 text-lg font-semibold ${isActive ? 'bg-bg text-accent' : ''}`}>
                {n.label}
              </NavLink>
            ))}
            <a href={brand.telegram} target="_blank" rel="noreferrer" className="mt-1 flex items-center justify-center gap-2 rounded-2xl bg-ink px-4 py-3.5 font-semibold text-white">
              <Send size={17} /> Написать в Telegram
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

export function Footer() {
  const { pathname } = useLocation()
  const contacts = [
    { icon: Send, label: 'Telegram — быстрее всего', value: brand.telegramHandle, href: brand.telegram, external: true },
    { icon: Mail, label: 'Почта', value: brand.email, href: `mailto:${brand.email}` },
  ]
  return (
    <footer className="px-3 pb-3">
      {pathname !== '/contacts' && (
        <Container className="mb-3">
          <div className="grid gap-6 rounded-4xl bg-peach p-6 sm:p-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">Обсудим ваш сайт?</h2>
              <p className="mt-3 max-w-md text-lg text-ink/70">Напишите пару слов о задаче — ответим в течение 10 минут и бесплатно оценим работу.</p>
              <Link to="/contacts" className="mt-5 inline-block text-sm font-semibold underline underline-offset-4 hover:text-accent">или оставьте заявку на сайте</Link>
            </div>
            <div className="grid gap-3">
              {contacts.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  {...(c.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  className="group flex items-center gap-4 rounded-3xl bg-white p-4 shadow-soft transition-transform hover:-translate-y-0.5 sm:p-5"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-ink text-white transition-colors group-hover:bg-accent"><c.icon size={20} /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm text-muted">{c.label}</span>
                    <span className="block truncate text-lg font-semibold">{c.value}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </Container>
      )}
      <Container className="flex flex-col gap-2 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} {brand.title} — {brand.role}</span>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {nav.map((n) => <Link key={n.to} to={n.to} className="hover:text-ink">{n.label}</Link>)}
        </div>
      </Container>
    </footer>
  )
}
