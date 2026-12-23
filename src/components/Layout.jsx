import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { brand, nav } from '../data.js'
import { Container, Label } from './ui.jsx'

export function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b-2 border-ink bg-paper/90 backdrop-blur-md">
      <Container className="flex h-[72px] items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center bg-ink font-display text-sm font-bold text-paper">РМ</span>
          <span className="leading-tight">
            <span className="block font-display text-sm font-bold">{brand.name}</span>
            <span className="block font-mono text-[10px] uppercase tracking-[0.15em] text-ink/60">{brand.role}</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.slice(1).map((n) => (
            <NavLink key={n.to} to={n.to} className="relative py-1 text-sm font-medium">
              {({ isActive }) => (
                <>
                  {n.label}
                  {isActive && <motion.span layoutId="nav-line" className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-accent" />}
                </>
              )}
            </NavLink>
          ))}
          <a href={brand.telegram} target="_blank" rel="noreferrer" className="font-mono text-sm hover:text-accent">Telegram {brand.telegramHandle}</a>
        </nav>

        <button className="md:hidden" onClick={() => setOpen((v) => !v)} aria-label="Меню">
          {open ? <X /> : <Menu />}
        </button>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            className="overflow-hidden border-t-2 border-ink bg-paper md:hidden"
          >
            <Container className="flex flex-col py-4">
              {nav.map((n) => (
                <NavLink key={n.to} to={n.to} end className={({ isActive }) => `border-b border-ink/15 py-4 font-display text-xl font-bold ${isActive ? 'text-accent' : ''}`}>
                  {n.label}
                </NavLink>
              ))}
              <a href={brand.telegram} target="_blank" rel="noreferrer" className="pt-4 font-mono">Telegram {brand.telegramHandle}</a>
            </Container>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <Container className="py-16 sm:py-24">
        <Label className="text-paper/50">Связаться</Label>
        <p className="mt-6 max-w-4xl font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
          Есть сайт, который пора обновить? <span className="text-accent">Напишите.</span>
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          <a href={`mailto:${brand.email}`} className="group flex items-center justify-between border-t border-paper/25 pt-5 text-xl hover:text-accent sm:text-2xl">
            {brand.email} <ArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
          <a href={brand.telegram} target="_blank" rel="noreferrer" className="group flex items-center justify-between border-t border-paper/25 pt-5 text-xl hover:text-accent sm:text-2xl">
            Telegram {brand.telegramHandle} <ArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </div>
      </Container>
      <Container className="flex flex-col gap-4 border-t border-paper/15 py-6 font-mono text-xs uppercase tracking-[0.12em] text-paper/50 sm:flex-row sm:justify-between">
        <span>© {new Date().getFullYear()} {brand.name}</span>
        <div className="flex gap-6">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="hover:text-paper">{n.label}</Link>
          ))}
        </div>
      </Container>
    </footer>
  )
}
