import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView, useMotionValue, useMotionValueEvent, useSpring, AnimatePresence } from 'motion/react'

// Плавное появление блока при прокрутке
export function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

// Кнопка с бегущим бликом
export function ShimmerButton({ to, children, variant = 'primary' }) {
  const base =
    'relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-transform hover:scale-[1.03] active:scale-95'
  const styles =
    variant === 'primary'
      ? 'text-white bg-[linear-gradient(110deg,#7c3aed,45%,#c4b5fd,55%,#7c3aed)] bg-[length:200%_100%] animate-shimmer shadow-[0_0_40px_-8px_#8b5cf6]'
      : 'text-zinc-200 border border-white/15 bg-white/5 hover:bg-white/10'
  return (
    <Link to={to} className={`${base} ${styles}`}>
      {children}
    </Link>
  )
}

// Бесконечная бегущая строка
export function Marquee({ items }) {
  const row = [...items, ...items]
  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
      <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]">
        {row.map((t, i) => (
          <span key={i} className="rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm text-zinc-300 whitespace-nowrap">
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

// Карточка с подсветкой за курсором
export function SpotlightCard({ children, className = '' }) {
  const ref = useRef(null)
  const [pos, setPos] = useState({ x: 0, y: 0, on: false })
  return (
    <div
      ref={ref}
      onMouseMove={(e) => {
        const r = ref.current.getBoundingClientRect()
        setPos({ x: e.clientX - r.left, y: e.clientY - r.top, on: true })
      }}
      onMouseLeave={() => setPos((p) => ({ ...p, on: false }))}
      className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-white/20 ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pos.on ? 1 : 0,
          background: `radial-gradient(400px circle at ${pos.x}px ${pos.y}px, rgb(139 92 246 / 0.18), transparent 60%)`,
        }}
      />
      <div className="relative">{children}</div>
    </div>
  )
}

// Слово, которое меняется по кругу
export function RotatingWord({ words, interval = 2200 }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % words.length), interval)
    return () => clearInterval(id)
  }, [words.length, interval])
  return (
    <span className="relative inline-grid align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={words[i]}
          className="text-gradient"
          initial={{ y: '60%', opacity: 0, filter: 'blur(8px)' }}
          animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: '-60%', opacity: 0, filter: 'blur(8px)' }}
          transition={{ duration: 0.45 }}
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
  const spring = useSpring(mv, { duration: 1800, bounce: 0 })
  const [val, setVal] = useState(0)
  useEffect(() => { if (inView) mv.set(to) }, [inView, to, mv])
  useMotionValueEvent(spring, 'change', (v) => setVal(Math.round(v)))
  return <span ref={ref}>{val}{suffix}</span>
}

// Фон: сетка + плавающие цветные пятна
export function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-grid" />
      <div className="absolute -top-40 left-1/4 h-[28rem] w-[28rem] rounded-full bg-violet-600/25 blur-[120px] animate-blob" />
      <div className="absolute top-1/3 -right-20 h-[24rem] w-[24rem] rounded-full bg-cyan-500/20 blur-[120px] animate-blob [animation-delay:-5s]" />
      <div className="absolute bottom-0 left-0 h-[20rem] w-[20rem] rounded-full bg-fuchsia-600/15 blur-[120px] animate-blob [animation-delay:-9s]" />
    </div>
  )
}

export function SectionTitle({ eyebrow, title, text }) {
  return (
    <Reveal className="mx-auto mb-12 max-w-2xl text-center">
      {eyebrow && <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">{eyebrow}</p>}
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-zinc-400">{text}</p>}
    </Reveal>
  )
}

export function Page({ children }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35 }}
      className="mx-auto w-full max-w-6xl px-5 pt-28 pb-24 sm:px-8"
    >
      {children}
    </motion.main>
  )
}
