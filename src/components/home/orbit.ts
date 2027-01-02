/**
 * The one shape shared by the orbiting phones and the ribbon they travel on: the ring
 * around the V in the KadaVerse logo, seen from slightly above and leaning up to the right.
 *
 * Angles are in radians, 0 at the front. Results are in units of the orbit's half-width
 * (--u) and half-height (--v), so CSS can size it for any screen. Keep in step with the
 * vertex shader in OrbitRibbon.
 */
export const DEPTH = 0.42 // perspective: how much bigger the front is than the back
export const LEAN = 0.13 // rise per unit across
export const FRONT = 1 / (1 - DEPTH)

export function orbitPoint(angle: number) {
  const x = Math.sin(angle)
  const z = Math.cos(angle)
  const size = 1 / (1 - DEPTH * z)
  return { x: x * size, y: z * size, rise: x * size * LEAN, z, scale: size / FRONT }
}
