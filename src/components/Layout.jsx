import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { Menu, X, Send, Mail } from 'lucide-react'
import { brand, nav } from '../data.js'
import { Container, Button } from './ui.jsx'

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5">
      <img src="/favicon.svg" alt="" className="h-9 w-9" />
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
  return (
    <footer className="px-3 pb-3">
      {pathname !== '/contacts' && (
        <Container className="mb-3">
          <div className="relative overflow-hidden rounded-4xl bg-ink px-6 py-12 text-white sm:px-12 sm:py-16">
            <div className="absolute -right-16 -top-16 hidden h-64 w-64 rounded-full bg-accent/90 sm:block" />
            <div className="relative max-w-xl">
              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl">Расскажите, что не так с вашим сайтом</h2>
              <p className="mt-4 text-lg text-white/70">Отвечу в течение 10 минут. Оценка задачи — бесплатно.</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href={brand.telegram} target="_blank" rel="noreferrer" variant="accent">Написать в Telegram</Button>
                <Button to="/contacts" variant="light">Оставить заявку</Button>
              </div>
            </div>
          </div>
        </Container>
      )}
      <Container className="flex flex-col gap-5 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} {brand.title} — {brand.role}</span>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <a href={`mailto:${brand.email}`} className="inline-flex items-center gap-1.5 hover:text-ink"><Mail size={15} /> {brand.email}</a>
          <a href={brand.telegram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-ink"><Send size={15} /> {brand.telegramHandle}</a>
        </div>
      </Container>
    </footer>
  )
}
