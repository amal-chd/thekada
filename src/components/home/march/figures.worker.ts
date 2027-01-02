/** Builds the walkers away from the page's own thread, so nothing stutters while it loads. */
import { STAGES, buildFigure } from './figures'

const scope = self as unknown as { onmessage: ((e: MessageEvent<number>) => void) | null; postMessage: (data: unknown, transfer: Transferable[]) => void }
scope.onmessage = ({ data: detail }) => {
  const figures = STAGES.map((_, i) => buildFigure(i, detail))
  scope.postMessage(figures, figures.flatMap((f) => [f.points.buffer, f.lines.buffer]))
}
