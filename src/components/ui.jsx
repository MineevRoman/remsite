import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowRight, MoveHorizontal } from 'lucide-react'

// Плавное появление блока при прокрутке
export function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

// Кнопка-«таблетка»
export function Button({ to, href, children, variant = 'primary', className = '', ...rest }) {
  const styles = {
    primary: 'bg-ink text-white hover:bg-accent',
    accent: 'bg-accent text-white hover:bg-ink',
    light: 'bg-white text-ink shadow-soft hover:bg-ink hover:text-white',
  }[variant]
  const cls = `group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold transition-colors duration-300 ${styles} ${className}`
  const inner = (
    <>
      {children}
      <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
    </>
  )
  if (href) return <a href={href} className={cls} {...rest}>{inner}</a>
  if (to) return <Link to={to} className={cls} {...rest}>{inner}</Link>
  return <button className={cls} {...rest}>{inner}</button>
}

// Белая карточка с мягкой тенью (или цветная через className)
export function Card({ children, className = '' }) {
  return <div className={`rounded-4xl bg-white p-6 shadow-soft sm:p-8 ${className}`}>{children}</div>
}

export function Tag({ children, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-medium text-muted shadow-soft ${className}`}>
      {children}
    </span>
  )
}

// Слово, которое меняется по кругу
export function RotatingWord({ words, interval = 2400 }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % words.length), interval)
    return () => clearInterval(id)
  }, [words.length, interval])
  // Все слова лежат в одной ячейке сетки невидимыми — блок всегда шириной с самое длинное слово,
  // поэтому заголовок не переносится по-разному и контент ниже не прыгает
  return (
    <span className="relative inline-grid overflow-hidden pb-[0.1em] align-bottom">
      {words.map((w) => (
        <span key={w} aria-hidden className="invisible col-start-1 row-start-1">{w}</span>
      ))}
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={words[i]}
          className="col-start-1 row-start-1 text-accent"
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

// Ползунок «было / стало» поверх двух скриншотов
export function BeforeAfter({ before, after, alt, start = 50, className = '' }) {
  const [pos, setPos] = useState(start)
  return (
    <div className={`relative aspect-[1440/1000] select-none overflow-hidden rounded-3xl bg-white shadow-soft ${className}`}>
      <img src={after} alt={`${alt} — стало`} className="absolute inset-0 h-full w-full object-cover" draggable="false" />
      <img
        src={before}
        alt={`${alt} — было`}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        draggable="false"
      />
      <div className="pointer-events-none absolute inset-y-0" style={{ left: `${pos}%` }}>
        <div className="absolute inset-y-0 -ml-px w-0.5 bg-white shadow-[0_0_12px_rgb(0_0_0/0.35)]" />
        <div className="absolute top-1/2 -ml-5 -mt-5 grid h-10 w-10 place-items-center rounded-full bg-white text-ink shadow-soft">
          <MoveHorizontal size={18} />
        </div>
      </div>
      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-ink/80 px-3 py-1 text-xs font-semibold text-white">Было</span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">Стало</span>
      <input
        type="range"
        min="0"
        max="100"
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Сравнить было и стало"
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  )
}

export function SectionHead({ eyebrow, title, text, center = false }) {
  return (
    <Reveal className={`mb-10 max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <Tag className="mb-4">{eyebrow}</Tag>}
      <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl">{title}</h2>
      {text && <p className="mt-4 text-lg text-muted">{text}</p>}
    </Reveal>
  )
}

export function Page({ children }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="flex-1 pt-24"
    >
      {children}
    </motion.main>
  )
}

export function Container({ children, className = '' }) {
  return <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 ${className}`}>{children}</div>
}
