import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { Pause, Play } from 'lucide-react'
import { useReducedMotion } from '../site/hooks'
import type { March } from './march/scene'

/** The ages, kept here as well as in figures.ts so the page reads without the animation code. */
const AGES = [
  ['Stone', '3.3 million years ago'],
  ['Fire', '1 million years ago'],
  ['Wheel', '3500 BC'],
  ['Light', '1879'],
  ['Phone', '2007'],
  ['Software', 'Now'],
]

/** Where the timeline's fill ends, age by age: ember in the past, blue now. */
const TIPS = ['#D9480F', '#EA580C', '#D97706', '#8A6A78', '#3B5BDB', '#2563EB']

/**
 * The hero: people walking through time, each carrying the tool of their age, up to
 * someone made of light who is building software. The drawing code loads after the page is
 * readable; without WebGL the headline and the timeline stand on their own.
 */
export default function EvolutionStage({ title, children }: { title: ReactNode; children: ReactNode }) {
  const reduce = useReducedMotion()
  const copy = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const ages = useRef<HTMLOListElement>(null)
  const line = useRef<HTMLSpanElement>(null)
  const march = useRef<March | null>(null)
  // The line under the walkers fills as far as the age being shown.
  const fill = useRef({ x: [] as number[], now: 0 })
  const drawLine = () => {
    const el = line.current
    if (!el) return
    el.style.transform = `translateX(${(fill.current.x[fill.current.now] ?? 0).toFixed(1)}px)`
    el.style.setProperty('--tip', TIPS[fill.current.now])
  }
  const [now, setNow] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [state, setState] = useState<'loading' | 'ready' | 'off'>('loading')
  const ready = state === 'ready'

  useEffect(() => {
    let gone = false
    const begin = async () => {
      const { startMarch, loadFigures } = await import('./march/scene')
      const figures = await loadFigures()
      const list = ages.current
      if (gone || !canvas.current || !list) return
      const started = await startMarch({
        figures,
        canvas: canvas.current,
        still: reduce,
        layout: () => {
          const floor = list.offsetTop - 14
          return { floor, room: floor - (copy.current!.offsetTop + copy.current!.offsetHeight) - 10 }
        },
        onStage: (i) => { setNow(i); fill.current.now = i; drawLine() },
        onPlace: (x, follow) => {
          list.dataset.follow = String(follow)
          // Too close together for every date: show only the current one.
          list.dataset.tight = String(follow || x[1] - x[0] < 142)
          fill.current.x = x
          drawLine()
          ;[...list.children].forEach((label, i) => {
            // With every age on screen, no label may touch the edge.
            // While the view follows a walker, only the first can sit that close to it; its label
            // eases back over the walker as they both leave the screen.
            const pull = !follow ? 1 : i ? 0 : Math.min(1, Math.max(0, (x[0] + 40) / 70))
            const at = x[i] + Math.max(0, 76 - x[i]) * pull
            ;(label as HTMLElement).style.transform = `translateX(${at.toFixed(1)}px) translateX(-50%)`
          })
        },
      })
      if (gone) { started?.destroy(); return }
      march.current = started
      setState(started ? 'ready' : 'off')
    }
    begin().catch(() => { if (!gone) setState('off') })
    return () => { gone = true; march.current?.destroy(); march.current = null }
  }, [reduce])

  // On a phone, a swipe steps from one age to the next.
  const from = useRef<number | null>(null)
  const onDown = (e: PointerEvent) => { from.current = e.pointerType === 'touch' ? e.clientX : null }
  const onUp = (e: PointerEvent) => {
    if (from.current === null) return
    const moved = e.clientX - from.current
    from.current = null
    const next = now + (moved < 0 ? 1 : -1)
    if (Math.abs(moved) > 44 && AGES[next]) march.current?.show(next)
  }

  return (
    <div className="kv-evo" data-state={state} onPointerDown={onDown} onPointerUp={onUp} onPointerCancel={() => { from.current = null }}>
      <canvas ref={canvas} className="kv-evo-canvas" role="img" aria-label="Six people walk in a line through time. The first carries a stone tool, then come a torch, a wheel, a light bulb and a phone. The last is drawn in blue points and is building software. Behind them, mountains turn into houses and then a city." />
      <div ref={copy} className="kv-evo-copy">
        <h1 className="kv-evo-title">{title}</h1>
        <div className="kv-evo-aside">
          {children}
          {ready && !reduce && (
            <button type="button" className="kv-evo-pause" aria-label={playing ? 'Pause the animation' : 'Play the animation'} onClick={() => { march.current?.play(!playing); setPlaying(!playing) }}>
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
          )}
        </div>
      </div>
      <div aria-hidden className="kv-evo-line"><span ref={line} /></div>
      <ol ref={ages} className="kv-evo-ages" aria-label="The tool of each age">
        {AGES.map(([name, when], i) => (
          <li key={name}>
            <button type="button" aria-current={now === i ? 'step' : undefined} onClick={() => march.current?.show(i)}>
              <span>{name}</span>
              <small>{when}</small>
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}
