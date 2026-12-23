import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView, useMotionValue, useMotionValueEvent, useSpring, AnimatePresence } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'

// Плавное появление блока при прокрутке
export function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

// Кнопка: стрелка уезжает вправо-вверх, фон заливается акцентом
export function Button({ to, href, children, variant = 'primary', className = '', ...rest }) {
  const styles =
    variant === 'primary'
      ? 'bg-ink text-paper border-ink'
      : 'bg-transparent text-ink border-ink'
  const inner = (
    <>
      <span className="absolute inset-0 translate-y-full bg-accent transition-transform duration-300 ease-out group-hover:translate-y-0" />
      <span className="relative">{children}</span>
      <ArrowUpRight size={18} className="relative transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </>
  )
  const cls = `group relative inline-flex items-center gap-2 overflow-hidden border-2 px-6 py-3.5 text-sm font-semibold uppercase tracking-wide transition-colors hover:border-accent hover:text-ink ${styles} ${className}`
  if (href) return <a href={href} className={cls} {...rest}>{inner}</a>
  if (to) return <Link to={to} className={cls} {...rest}>{inner}</Link>
  return <button className={cls} {...rest}>{inner}</button>
}

// Бесконечная бегущая строка
export function Marquee({ items }) {
  const row = [...items, ...items]
  return (
    <div className="overflow-hidden border-y-2 border-ink bg-ink py-5 text-paper">
      <div className="flex w-max animate-marquee items-center gap-10 hover:[animation-play-state:paused]">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap font-display text-2xl font-medium uppercase sm:text-3xl">
            {t}
            <span className="h-3 w-3 rounded-full bg-accent" />
          </span>
        ))}
      </div>
    </div>
  )
}

// Слово, которое меняется по кругу
export function RotatingWord({ words, interval = 2400 }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % words.length), interval)
    return () => clearInterval(id)
  }, [words.length, interval])
  return (
    <span className="relative inline-flex overflow-hidden align-bottom pb-[0.08em]">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={words[i]}
          className="text-accent"
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

// Счётчик, который докручивается при появлении
export function Counter({ to, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const mv = useMotionValue(0)
  const spring = useSpring(mv, { duration: 1600, bounce: 0 })
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (inView) mv.set(to)
  }, [inView, to, mv])
  useMotionValueEvent(spring, 'change', (v) => setVal(Math.round(v)))
  return <span ref={ref}>{val}{suffix}</span>
}

// Подпись раздела: «01 — Услуги»
export function Label({ children, className = '' }) {
  return <p className={`font-mono text-xs uppercase tracking-[0.18em] text-ink/60 ${className}`}>{children}</p>
}

// Шапка раздела: номер, крупный заголовок, пояснение
export function SectionHead({ index, label, title, text }) {
  return (
    <Reveal className="mb-12 grid gap-6 border-t-2 border-ink pt-6 md:grid-cols-12">
      <Label className="md:col-span-3">{index} — {label}</Label>
      <div className="md:col-span-9">
        <h2 className="font-display text-3xl font-bold leading-[1.05] tracking-tight sm:text-5xl">{title}</h2>
        {text && <p className="mt-5 max-w-xl text-lg text-ink/70">{text}</p>}
      </div>
    </Reveal>
  )
}

export function Page({ children }) {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="flex-1 pt-20"
    >
      {children}
    </motion.main>
  )
}

export function Container({ children, className = '' }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>{children}</div>
}
