import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useReducedMotion } from '../site/hooks'
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react'
import { PhoneFrame } from '../site/kit'
import OrbitRibbon from './OrbitRibbon'
import { FRONT, orbitPoint } from './orbit'

export type OrbitScreen = { name: string; note: string; to: string; src: string; alt: string }

const TAU = Math.PI * 2
const CRUISE = -0.085 // rad/s, slow enough to read each screen as it comes round
const REST = 2600 // ms the orbit waits after someone picks a screen

const smooth = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

/** Phones in the back half pass behind the headline (z 10), faint enough to read over. */
function place(angle: number): CSSProperties {
  const p = orbitPoint(angle)
  return {
    transform: `translate(-50%, -50%) translate(calc(var(--u) * ${p.x.toFixed(4)}), calc(var(--v) * ${p.y.toFixed(4)} - var(--u) * ${p.rise.toFixed(4)})) scale(${p.scale.toFixed(4)}) perspective(1100px) rotateY(${(-Math.sin(angle) * 22).toFixed(2)}deg)`,
    opacity: Number((0.13 + 0.87 * smooth(-0.55, 0.12, p.z)).toFixed(3)),
    zIndex: p.z < 0 ? 2 + Math.round((p.z + 1) * 6) : 12 + Math.round(p.z * 12),
  }
}

const control = 'flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[var(--kv-ink)] transition-colors hover:bg-[var(--kv-band-2)] focus-visible:outline-2 focus-visible:outline-blue-600'

/**
 * The hero as the KadaVerse logo: the headline stands where the V does, and real screens
 * orbit it. Drag or swipe anywhere to spin it, or use the dock. It drifts by itself until
 * paused, and stands still for visitors who ask for less motion.
 */
export default function OrbitStage({ screens, children }: { screens: OrbitScreen[]; children: ReactNode }) {
  const reduce = useReducedMotion()
  const n = screens.length
  const gap = TAU / n
  const [front, setFront] = useState(0)
  const [playing, setPlaying] = useState(true)
  const stage = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLUListElement>(null)
  const items = useRef<(HTMLLIElement | null)[]>([])
  const s = useRef({
    turn: 0, speed: CRUISE, goal: null as number | null, restUntil: 0, hover: false, playing: true,
    drag: null as null | { id: number; x: number; last: number; time: number; moved: boolean },
  })

  const paint = useCallback(() => {
    const { turn } = s.current
    items.current.forEach((el, i) => { if (el) Object.assign(el.style, place(i * gap + turn), { zIndex: String(place(i * gap + turn).zIndex) }) })
    setFront((((Math.round(-turn / gap)) % n) + n) % n)
  }, [gap, n])

  useEffect(() => { s.current.playing = playing }, [playing])

  useEffect(() => {
    const el = stage.current
    if (!el || reduce) return
    const st = s.current
    let frame = 0
    let last = 0
    let scrolled = window.scrollY
    st.speed = -1.5 // arrives spinning, then settles

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      // Scrolling nudges the orbit round, so it answers the visitor.
      const y = window.scrollY
      const push = Math.max(-60, Math.min(60, y - scrolled))
      scrolled = y
      const before = st.turn
      if (st.goal !== null) {
        st.turn += (st.goal - st.turn) * (1 - Math.exp(-dt * 5))
        if (Math.abs(st.goal - st.turn) < 0.002) { st.turn = st.goal; st.goal = null; st.speed = 0; st.restUntil = now + REST }
      } else if (!st.drag) {
        const cruise = st.playing && !st.hover && now > st.restUntil ? CRUISE : 0
        st.speed += (cruise - st.speed) * (1 - Math.exp(-dt * 1.9))
        st.turn += st.speed * dt - (st.playing ? push * 0.0009 : 0)
      }
      if (Math.abs(st.turn - before) > 0.00005 || st.drag) paint()
      frame = requestAnimationFrame(tick)
    }
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame)
      if (!e.isIntersecting) return
      last = performance.now()
      scrolled = window.scrollY
      frame = requestAnimationFrame(tick)
    })
    seen.observe(el)
    return () => { seen.disconnect(); cancelAnimationFrame(frame) }
  }, [paint, reduce])

  const turnTo = (angle: number) => {
    const st = s.current
    if (reduce) { st.turn = angle; paint() } else st.goal = angle
  }
  const step = (by: number) => {
    const st = s.current
    turnTo((Math.round((st.goal ?? st.turn) / gap) - by) * gap)
  }

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.pointerType === 'mouse' && e.button !== 0) || (e.target as HTMLElement).closest('a, button')) return
    s.current.drag = { id: e.pointerId, x: e.clientX, last: e.clientX, time: e.timeStamp, moved: false }
    s.current.goal = null
    s.current.speed = 0
  }
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const st = s.current
    const d = st.drag
    if (!d || d.id !== e.pointerId) return
    if (!d.moved) {
      if (Math.abs(e.clientX - d.x) < 6) return
      d.moved = true
      e.currentTarget.setPointerCapture(e.pointerId)
    }
    // The front of the orbit stays under the finger.
    const delta = (e.clientX - d.last) / ((track.current?.offsetWidth || 600) * FRONT)
    st.turn += delta
    st.speed = st.speed * 0.7 + (delta / Math.max(e.timeStamp - d.time, 8)) * 1000 * 0.3
    d.last = e.clientX
    d.time = e.timeStamp
    if (reduce) paint()
  }
  const onUp = (e: PointerEvent<HTMLDivElement>) => {
    const st = s.current
    const d = st.drag
    if (!d || d.id !== e.pointerId) return
    st.drag = null
    if (d.moved) {
      if (reduce) turnTo(Math.round(st.turn / gap) * gap)
      else st.speed = Math.max(-5, Math.min(5, st.speed))
      return
    }
    // A plain tap brings that screen to the front.
    const hit = e.type === 'pointerup' ? document.elementsFromPoint(e.clientX, e.clientY).map((x) => x.closest<HTMLElement>('[data-orbit-item]')).find(Boolean) : null
    if (!hit) return
    const want = -Number(hit.dataset.orbitItem) * gap
    turnTo(want + Math.round((st.turn - want) / TAU) * TAU)
  }
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    e.preventDefault()
    step(e.key === 'ArrowRight' ? 1 : -1)
  }

  const now = screens[front]
  return (
    <div ref={stage} className="kv-orbit" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
      <OrbitRibbon className="inset-0 h-full w-full" />
      {children}
      <ul ref={track} data-orbit aria-label="Software we have built" className="kv-orbit-track">
        {screens.map((x, i) => (
          <li key={x.name} ref={(el) => { items.current[i] = el }} data-orbit-item={i} aria-hidden={i !== front} className="kv-orbit-item" style={place(i * gap)}>
            <PhoneFrame src={x.src} alt={x.alt} eager={i < 3 || i > n - 3} className="pointer-events-none select-none" />
          </li>
        ))}
      </ul>

      <div
        role="group"
        aria-label="Choose a screen"
        className="kv-orbit-dock"
        onKeyDown={onKey}
        onPointerEnter={(e) => { if (e.pointerType === 'mouse') s.current.hover = true }}
        onPointerLeave={() => { s.current.hover = false }}
      >
        <button type="button" aria-label="Previous screen" className={control} onClick={() => step(-1)}><ArrowLeft className="h-4 w-4" /></button>
        <Link to={now.to} className="group min-w-0 flex-1 rounded-[10px] px-1 py-1 text-center focus-visible:outline-2 focus-visible:outline-blue-600">
          <span key={front} className="kv-orbit-caption block">
            <span className="block truncate text-[0.9375rem] font-semibold leading-tight tracking-[-0.01em] text-[var(--kv-ink)] group-hover:text-blue-600">{now.name}</span>
            <span className="block truncate text-[0.8125rem] leading-snug text-slate-600">{now.note}</span>
          </span>
        </Link>
        {!reduce && (
          <button type="button" aria-label={playing ? 'Pause the orbit' : 'Play the orbit'} className={control} onClick={() => setPlaying((v) => !v)}>
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>
        )}
        <button type="button" aria-label="Next screen" className={control} onClick={() => step(1)}><ArrowRight className="h-4 w-4" /></button>
      </div>
    </div>
  )
}
