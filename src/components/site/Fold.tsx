import type { ReactNode } from 'react'

/**
 * Content that opens to its own height. Always in the page, so search engines and
 * find-in-page can read it; `inert` keeps the closed part out of reach.
 */
export default function Fold({ open, id, children, className = '' }: { open: boolean; id?: string; children: ReactNode; className?: string }) {
  return (
    <div id={id} className={`kv-fold ${className}`} data-open={open} inert={!open}>
      <div>{children}</div>
    </div>
  )
}
