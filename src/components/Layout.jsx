import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { brand, nav } from '../data.js'

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [pathname])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 10)
    on()
    window.addEventListener('scroll', on)
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border px-5 py-3 backdrop-blur-xl transition-colors ${
          scrolled ? 'border-white/10 bg-black/50' : 'border-transparent bg-transparent'
        }`}
      >
        <Link to="/" className="flex items-center gap-2 font-bold tracking-tight">
          <img src="/favicon.svg" alt="" className="h-7 w-7" />
          {brand.name}
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} end className="relative px-4 py-2 text-sm text-zinc-300 hover:text-white">
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-white/10" transition={{ type: 'spring', bounce: 0.25, duration: 0.5 }} />
                  )}
                  <span className="relative">{n.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <Link to="/contacts" className="hidden rounded-full bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-zinc-200 md:inline-block">
          Обсудить проект
        </Link>

        <button className="md:hidden" onClick={() => setOpen((v) => !v)} aria-label="Меню">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mx-auto mt-2 flex max-w-6xl flex-col gap-1 rounded-3xl border border-white/10 bg-black/80 p-3 backdrop-blur-xl md:hidden"
          >
            {[...nav, { to: '/contacts', label: 'Обсудить проект' }].map((n) => (
              <NavLink key={n.to + n.label} to={n.to} end className={({ isActive }) => `rounded-2xl px-4 py-3 ${isActive ? 'bg-white/10 text-white' : 'text-zinc-300'}`}>
                {n.label}
              </NavLink>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© {new Date().getFullYear()} {brand.name}. {brand.tagline}</p>
        <div className="flex gap-5">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="hover:text-zinc-200">{n.label}</Link>
          ))}
        </div>
      </div>
    </footer>
  )
}
