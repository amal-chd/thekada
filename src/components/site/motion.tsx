import { Children, cloneElement, isValidElement, type CSSProperties, type ReactElement, type ReactNode } from 'react'

const vars = (v: Record<string, string | number>) => v as CSSProperties

/**
 * Headline whose words rise into place when the page loads. Pure CSS (see motion.css),
 * so it runs before React does. Keeps nested elements such as a coloured span.
 */
export function RiseText({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const count = { n: 0 }
  const walk = (node: ReactNode): ReactNode =>
    Children.map(node, (child) => {
      if (typeof child === 'string' || typeof child === 'number') {
        return String(child).split(/(\s+)/).map((part, k) =>
          part.trim() ? <span key={k} className="kv-rise" style={vars({ '--i': count.n++, '--d': `${delay}ms` })}><span>{part}</span></span> : part,
        )
      }
      if (isValidElement(child)) {
        const el = child as ReactElement<{ children?: ReactNode }>
        return el.props.children ? cloneElement(el, undefined, walk(el.props.children)) : el
      }
      return child
    })
  return <>{walk(children)}</>
}

/** A statement that lights up word by word as it crosses the screen. */
export function ScrubText({ text, className = '' }: { text: string; className?: string }) {
  const words = text.split(' ')
  return (
    <p className={`kv-scrub ${className}`}>
      {words.map((w, i) => <span key={i} style={vars({ '--p': (i / words.length).toFixed(3) })}>{w}{i < words.length - 1 ? ' ' : ''}</span>)}
    </p>
  )
}

/** Full-height cards that pin under the header and stack as the page scrolls (touch.css). */
export function StackCards({ children, label }: { children: ReactNode; label: string }) {
  const cards = Children.toArray(children)
  return (
    <ul aria-label={label} className="kv-stack relative" style={vars({ '--n': cards.length })}>
      {cards.map((c, i) => <li key={i} className="kv-stack-card" style={vars({ '--i': i })}><div className="h-full">{c}</div></li>)}
    </ul>
  )
}
