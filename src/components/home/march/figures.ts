/**
 * The walkers in the home page hero: who they are, how they move, and the points and
 * lines they are drawn with. Side view, metres: x is forward, y up, z towards the viewer.
 */

export type Vec = [number, number, number]
type RGB = Vec

/** One ring of a body part: how far along it, then reach forward, back and to each side. */
type Ring = [t: number, front: number, back: number, side: number]

export const BONES = 21
const PELVIS = 0, CHEST = 1, NECK = 2, HEAD = 3
// Pairs: [near side, far side]
const UPPER = [4, 5], FORE = [6, 7], HAND = [8, 9], THIGH = [10, 11], SHIN = [12, 13], FOOT = [14, 15]
const TAIL = 16, SKIRT = 17, PACK = 18, TOOL = 19
export const PANEL = 20

/** What a point belongs to. The shader colours each kind differently. */
const SKIN = 0, CLOTH = 1, OBJECT = 2, LIT = 3

type Arm = { shoulder: number; elbow: number; wrist: number }

export type Stage = {
  name: string
  when: string
  /** Place in the line, in metres. */
  x: number
  lean: number
  neck: number
  gaze: number
  crouch: number
  stride: number
  swing: number
  bulk: number
  len: { thigh: number; shin: number; pelvis: number; chest: number; neck: number; head: number; upper: number; fore: number; hand: number; foot: number; hip: number; shoulder: number }
  near?: Arm
  far?: Arm
  /** How this age draws: colours, grain size, roughness, pixel grid and dot shape. */
  skin: RGB
  cloth: RGB
  object: RGB
  light: RGB
  grain: number
  rough: number
  grid: number
  square: number
}

const body = (k: number, over: Partial<Stage['len']> = {}): Stage['len'] => ({
  thigh: 0.45 * k, shin: 0.44 * k, pelvis: 0.2 * k, chest: 0.42 * k, neck: 0.1 * k, head: 0.232 * k,
  upper: 0.3 * k, fore: 0.26 * k, hand: 0.17 * k, foot: 0.24 * k, hip: 0.088 * k, shoulder: 0.188 * k, ...over,
})

export const STAGES: Stage[] = [
  {
    name: 'Stone', when: '3.3 million years ago', x: -2.98,
    lean: 0.62, neck: 0.9, gaze: 0.28, crouch: 0.56, stride: 0.36, swing: 0.55, bulk: 1.06,
    len: body(0.78, { thigh: 0.3, shin: 0.28, upper: 0.29, fore: 0.27, head: 0.2 }),
    near: { shoulder: 0.75, elbow: 0.85, wrist: 0.1 },
    skin: [0.66, 0.2, 0.07], cloth: [0.42, 0.14, 0.06], object: [0.3, 0.2, 0.18], light: [0.95, 0.4, 0.1],
    grain: 2.1, rough: 0.02, grid: 0, square: 0,
  },
  {
    name: 'Fire', when: '1 million years ago', x: -2.09,
    lean: 0.26, neck: 0.42, gaze: 0.1, crouch: 0.2, stride: 0.44, swing: 0.5, bulk: 1.06,
    len: body(0.92),
    near: { shoulder: 1.3, elbow: 0.72, wrist: 0.1 },
    skin: [0.68, 0.24, 0.06], cloth: [0.4, 0.14, 0.05], object: [0.38, 0.17, 0.08], light: [0.98, 0.45, 0.06],
    grain: 1.9, rough: 0.011, grid: 0, square: 0,
  },
  {
    name: 'Wheel', when: '3500 BC', x: -1.2,
    lean: 0.44, neck: 0.1, gaze: -0.02, crouch: 0.2, stride: 0.46, swing: 0.1, bulk: 1,
    len: body(0.95),
    near: { shoulder: 0.5, elbow: 0.22, wrist: 0.55 }, far: { shoulder: 0.62, elbow: 0.2, wrist: 0.55 },
    skin: [0.58, 0.28, 0.1], cloth: [0.74, 0.4, 0.06], object: [0.46, 0.24, 0.08], light: [0.92, 0.55, 0.14],
    grain: 1.75, rough: 0.005, grid: 0, square: 0,
  },
  {
    name: 'Light', when: '1879', x: 0.44,
    lean: 0.04, neck: 0.1, gaze: 0, crouch: 0.06, stride: 0.42, swing: 0.42, bulk: 1,
    len: body(0.99),
    near: { shoulder: 0.98, elbow: 0.98, wrist: 0.2 },
    skin: [0.52, 0.28, 0.2], cloth: [0.24, 0.18, 0.32], object: [0.86, 0.5, 0.04], light: [0.96, 0.62, 0.08],
    grain: 1.65, rough: 0.001, grid: 0, square: 0,
  },
  {
    name: 'Phone', when: '2007', x: 1.47,
    lean: 0.07, neck: 0.5, gaze: 0.52, crouch: 0.07, stride: 0.42, swing: 0.36, bulk: 0.9,
    len: body(0.95),
    near: { shoulder: 0.5, elbow: 1.72, wrist: 0.2 },
    skin: [0.2, 0.3, 0.66], cloth: [0.12, 0.2, 0.56], object: [0.05, 0.1, 0.32], light: [0.22, 0.46, 1],
    grain: 2.3, rough: 0, grid: 3.2, square: 1,
  },
  {
    name: 'Software', when: 'Now', x: 2.36,
    lean: 0.02, neck: 0.06, gaze: -0.12, crouch: 0.05, stride: 0.5, swing: 0.5, bulk: 0.96,
    len: body(1.03),
    near: { shoulder: 1.1, elbow: 0.5, wrist: 0.15 },
    skin: [0.06, 0.27, 0.92], cloth: [0.06, 0.27, 0.92], object: [0.04, 0.18, 0.66], light: [0.1, 0.42, 1],
    grain: 1.7, rough: 0, grid: 0, square: 0,
  },
]

export const WHEEL = 0.43
/** One full stride, seconds. Everyone keeps the same time. */
export const CYCLE = 1.72
export const SPEED = 0.78 // metres per second the ground moves

/* ─────────────── How they walk ─────────────── */

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const ease = (v: number) => v * v * (3 - 2 * v)
const TAU = Math.PI * 2

/** Foot pitch through a stride: heel lands, sole flat, toe pushes off, toe lifts. */
function footPitch(phase: number) {
  const u = (((phase % TAU) + TAU) % TAU) / Math.PI
  if (u < 0.22) return 0.3 * (1 - u / 0.22)
  if (u < 0.62) return 0
  if (u < 1.05) return -0.85 * ease((u - 0.62) / 0.43)
  return -0.85 + 1.15 * ease(clamp((u - 1.05) / 0.75))
}

export type Pose = { a: Float32Array; b: Float32Array; tool: Vec; chest: Vec; hand: Vec }
export const newPose = (): Pose => ({ a: new Float32Array(BONES * 3), b: new Float32Array(BONES * 3), tool: [0, 0, 0], chest: [0, 0, 0], hand: [0, 0, 0] })

/** Work out every joint of one walker at a moment of the stride. */
export function walk(index: number, time: number, out: Pose, standing = false) {
  const s = standing ? { ...STAGES[index], stride: 0, swing: 0, crouch: 0.02 } : STAGES[index]
  const L = s.len
  const phase = (time / CYCLE) * TAU - index * 0.9
  const set = (bone: number, a: Vec, b: Vec) => { out.a.set(a, bone * 3); out.b.set(b, bone * 3) }
  // A step from `from`, `angle` radians from straight down, swinging forward.
  const down = (from: Vec, angle: number, length: number, z = 0): Vec => [from[0] + Math.sin(angle) * length, from[1] - Math.cos(angle) * length, from[2] + z]
  const up = (from: Vec, angle: number, length: number): Vec => [from[0] + Math.sin(angle) * length, from[1] + Math.cos(angle) * length, from[2]]

  const legs = [0, 1].map((side) => {
    const p = phase + side * Math.PI
    const lift = standing ? 0 : Math.pow(Math.max(0, -Math.sin(p + 0.42)), 1.35)
    const thigh = s.stride * Math.cos(p) + s.crouch * 0.55 + lift * 0.1
    const knee = s.crouch + lift * (1.05 - s.crouch * 0.5) + 0.1 * Math.max(0, Math.sin(p * 2)) * (Math.sin(p) > 0 ? 1 : 0)
    return { p, thigh, shin: thigh - knee, foot: footPitch(p) }
  })
  // Whichever foot is lower carries the weight; the hips ride above it.
  const reach = (leg: (typeof legs)[number]) => {
    const ankle = -Math.cos(leg.thigh) * L.thigh - Math.cos(leg.shin) * L.shin
    const heel = ankle - 0.052 + Math.min(0, -leg.foot * 0.05)
    const toe = ankle - 0.052 + Math.sin(leg.foot) * L.foot * 0.75
    return Math.min(heel, toe) - 0.022
  }
  const hips = -Math.min(reach(legs[0]), reach(legs[1]))
  const sway = Math.cos(phase)

  const pelvis: Vec = [0, hips, 0]
  const waist = up(pelvis, s.lean * 0.5, L.pelvis)
  const nape = up(waist, s.lean, L.chest)
  const throat = up(nape, s.lean * 0.5 + s.neck, L.neck)
  const crown = up(throat, s.gaze + s.lean * 0.15, L.head)
  set(PELVIS, up(pelvis, s.lean * 0.5, -0.06), waist)
  set(CHEST, waist, nape)
  set(NECK, up(nape, s.lean, -0.03), throat)
  set(HEAD, up(throat, s.gaze, -0.045), crown)

  legs.forEach((leg, i) => {
    const z = i ? -L.hip : L.hip
    const hip: Vec = [pelvis[0] + (i ? -1 : 1) * sway * 0.025, pelvis[1], z]
    const knee = down(hip, leg.thigh, L.thigh, i ? 0.012 : -0.012)
    const ankle = down(knee, leg.shin, L.shin)
    set(THIGH[i], hip, knee)
    set(SHIN[i], knee, ankle)
    const c = Math.cos(leg.foot), n = Math.sin(leg.foot)
    const heel: Vec = [ankle[0] - 0.05 * c + 0.03 * n, ankle[1] - 0.045 - 0.05 * n, ankle[2]]
    set(FOOT[i], heel, [heel[0] + c * L.foot, heel[1] + n * L.foot, heel[2] + (i ? -0.02 : 0.02)])
  })

  const yoke = up(waist, s.lean, L.chest * 0.86)
  const bob = Math.sin(phase * 2) * 0.03
  ;[s.near, s.far].forEach((fixed, i) => {
    const turn = (i ? -1 : 1) * sway
    const shoulder: Vec = [yoke[0] - turn * 0.045, yoke[1], i ? -L.shoulder : L.shoulder]
    const angle = fixed ? fixed.shoulder + bob + turn * 0.03 : -turn * s.swing + s.lean * 0.35
    const bend = fixed ? fixed.elbow + bob : 0.28 + 0.3 * clamp(0.5 - turn * 0.5)
    const elbow = down(shoulder, angle, L.upper, i ? -0.02 : 0.02)
    const wrist = down(elbow, angle + bend, L.fore, i ? 0.02 : -0.02)
    const tip = down(wrist, angle + bend + (fixed ? fixed.wrist : 0.12), L.hand)
    set(UPPER[i], shoulder, elbow)
    set(FORE[i], elbow, wrist)
    set(HAND[i], wrist, tip)
    if (!i) out.hand = [(wrist[0] * 0.35 + tip[0] * 0.65), (wrist[1] * 0.35 + tip[1] * 0.65), wrist[2]]
  })
  out.chest = nape

  const knees: Vec = [(out.a[SHIN[0] * 3] + out.a[SHIN[1] * 3]) / 2, (out.a[SHIN[0] * 3 + 1] + out.a[SHIN[1] * 3 + 1]) / 2, 0]
  set(SKIRT, up(waist, s.lean, -0.02), [knees[0] * 0.75 - 0.02, knees[1], 0])
  set(PACK, up(waist, s.lean, 0.02), up(waist, s.lean, L.chest * 0.9))
  const knot = up(throat, s.gaze - 0.75, L.head * 0.62)
  set(TAIL, knot, [knot[0] - 0.2 - 0.03 * Math.sin(phase * 2 + 1), knot[1] - 0.24 + 0.02 * Math.sin(phase * 2), 0])

  // What each one carries. Its light comes from `tool`.
  const h = out.hand
  const hold = (angle: number, glow: number) => {
    const base: Vec = [h[0], h[1], h[2]]
    set(TOOL, base, up(base, angle, 1))
    out.tool = up(base, angle, glow)
  }
  if (index === 0) { hold(0.5, 0.05); out.tool[0] += 0.12 }
  if (index === 1) hold(0.22 + bob, 0.52)
  if (index === 2) {
    const hub: Vec = [0.79, WHEEL + 0.005, 0]
    set(TOOL, hub, up(hub, (time * SPEED) / WHEEL, 1))
    out.tool = [hub[0], hub[1], 0.35]
  }
  if (index === 3) hold(0.06, 0.13)
  if (index === 4) { hold(-0.42, 0.06); out.tool[0] -= 0.06 }
  if (index === 5) {
    hold(0, 0.3)
    const float = Math.sin(time * 1.1) * 0.02
    const base: Vec = [h[0] - 0.14, h[1] + 0.1 + float, 0.1]
    set(PANEL, base, [base[0], base[1] + 1, 0.1])
    out.tool = [base[0] + 0.05, base[1] + 0.2, 0.25]
  }
}

/* ─────────────── What they are made of ─────────────── */

/** Per point: bone, place on it (3), direction it faces (3), random seed, kind. */
export const STRIDE = 9

const LIMB: Record<'thigh' | 'shin' | 'foot' | 'upper' | 'fore' | 'hand' | 'neck' | 'pelvis' | 'chest', Ring[]> = {
  pelvis: [[-0.12, 0.02, 0.03, 0.04], [0, 0.07, 0.085, 0.11], [0.35, 0.088, 0.118, 0.158], [0.7, 0.088, 0.1, 0.148], [1, 0.084, 0.08, 0.132]],
  chest: [[0, 0.084, 0.08, 0.132], [0.25, 0.096, 0.084, 0.142], [0.52, 0.116, 0.096, 0.16], [0.76, 0.104, 0.104, 0.178], [0.9, 0.07, 0.088, 0.15], [1, 0.046, 0.06, 0.07], [1.05, 0.01, 0.02, 0.02]],
  neck: [[0, 0.056, 0.056, 0.058], [1, 0.05, 0.05, 0.05], [1.3, 0.046, 0.046, 0.046]],
  thigh: [[-0.14, 0.03, 0.045, 0.04], [0, 0.082, 0.1, 0.084], [0.3, 0.086, 0.086, 0.08], [0.7, 0.066, 0.062, 0.062], [0.94, 0.056, 0.05, 0.052], [1.06, 0.045, 0.045, 0.045]],
  shin: [[-0.06, 0.04, 0.045, 0.044], [0.06, 0.05, 0.052, 0.05], [0.28, 0.042, 0.072, 0.054], [0.6, 0.036, 0.048, 0.042], [0.9, 0.031, 0.036, 0.031], [1.06, 0.03, 0.036, 0.03]],
  foot: [[-0.06, 0.008, 0.02, 0.016], [0.04, 0.024, 0.05, 0.03], [0.3, 0.024, 0.062, 0.036], [0.62, 0.022, 0.034, 0.045], [0.88, 0.02, 0.018, 0.042], [1, 0.006, 0.006, 0.02]],
  upper: [[-0.2, 0.012, 0.012, 0.012], [-0.1, 0.045, 0.045, 0.042], [0.06, 0.058, 0.058, 0.055], [0.45, 0.046, 0.05, 0.045], [1, 0.037, 0.039, 0.036], [1.08, 0.028, 0.03, 0.03]],
  fore: [[-0.06, 0.03, 0.032, 0.032], [0.2, 0.041, 0.043, 0.04], [0.6, 0.033, 0.034, 0.032], [1, 0.022, 0.024, 0.027]],
  hand: [[0, 0.022, 0.022, 0.024], [0.35, 0.026, 0.026, 0.038], [0.7, 0.024, 0.02, 0.034], [1, 0.006, 0.006, 0.01]],
}
const HUMAN_HEAD: Ring[] = [[0, 0.03, 0.045, 0.045], [0.14, 0.07, 0.052, 0.054], [0.26, 0.084, 0.066, 0.062], [0.44, 0.086, 0.09, 0.07], [0.62, 0.088, 0.106, 0.075], [0.8, 0.08, 0.102, 0.071], [0.93, 0.052, 0.07, 0.052], [1, 0.004, 0.006, 0.004]]
// Long muzzle, heavy brow, low skull.
const EARLY_HEAD: Ring[] = [[0, 0.04, 0.05, 0.045], [0.14, 0.1, 0.06, 0.055], [0.3, 0.128, 0.076, 0.062], [0.46, 0.108, 0.094, 0.07], [0.6, 0.098, 0.1, 0.074], [0.72, 0.074, 0.1, 0.07], [0.88, 0.04, 0.066, 0.05], [0.96, 0.004, 0.006, 0.004]]

function makeRandom(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const ringAt = (rings: Ring[], t: number): Ring => {
  let i = 1
  while (i < rings.length - 1 && rings[i][0] < t) i++
  const p = rings[i - 1], q = rings[i]
  const k = ease(clamp((t - p[0]) / (q[0] - p[0])))
  return [t, p[1] + (q[1] - p[1]) * k, p[2] + (q[2] - p[2]) * k, p[3] + (q[3] - p[3]) * k]
}

/** Parts that run into each other: points of one inside the other are never seen. */
const JOINED: [number, number][] = [
  [PELVIS, CHEST], [CHEST, NECK], [NECK, HEAD],
  ...[0, 1].flatMap((i): [number, number][] => [[PELVIS, THIGH[i]], [CHEST, UPPER[i]], [UPPER[i], FORE[i]], [FORE[i], HAND[i]], [THIGH[i], SHIN[i]], [SHIN[i], FOOT[i]]]),
]

type LoftOptions = { bone: number; length: number; rings: Ring[]; kind?: number; scale?: number; flip?: boolean; shift?: number; density?: number; keep?: (t: number, angle: number) => boolean; nose?: number; loose?: number }

export type Figure = { points: Float32Array; lines: Float32Array }

export function buildFigure(index: number, detail = 1): Figure {
  const s = STAGES[index]
  const L = s.len
  const random = makeRandom(index * 977 + 11)
  let rows: number[][] = []
  const lines: number[] = []
  const stand = newPose()
  walk(index, 0, stand, true)
  const shapes = new Map<number, { rings: Ring[]; scale: number; flip: boolean }>()
  const axes = (pose: Pose, bone: number) => {
    const b = bone * 3
    const a: Vec = [pose.a[b], pose.a[b + 1], pose.a[b + 2]]
    const d: Vec = [pose.b[b] - a[0], pose.b[b + 1] - a[1], pose.b[b + 2] - a[2]]
    const len = Math.hypot(...d), y: Vec = [d[0] / len, d[1] / len, d[2] / len]
    const zl = Math.hypot(y[0] * y[2], y[1] * y[2], 1 - y[2] * y[2])
    const z: Vec = [(-y[0] * y[2]) / zl, (-y[1] * y[2]) / zl, (1 - y[2] * y[2]) / zl]
    const x: Vec = [y[1] * z[2] - y[2] * z[1], y[2] * z[0] - y[0] * z[2], y[0] * z[1] - y[1] * z[0]]
    return { a, x, y, z, len }
  }
  /** Where a point sits with the figure in a given pose. The same sum the shader does. */
  const place = (pose: Pose, r: number[]): Vec => {
    const { a, x, y, z, len } = axes(pose, r[0])
    return [0, 1, 2].map((k) => a[k] + y[k] * r[2] * len + x[k] * r[1] + z[k] * r[3]) as Vec
  }
  const neutral = Array.from({ length: FOOT[1] + 1 }, (_, bone) => axes(stand, bone))
  const buried = (r: number[]) => JOINED.some(([p, q]) => {
    const other = r[0] === p ? q : r[0] === q ? p : -1
    const shape = shapes.get(other)
    if (!shape) return false
    const at = place(stand, r)
    const { a, x, y, z, len } = neutral[other]
    const d: Vec = [at[0] - a[0], at[1] - a[1], at[2] - a[2]]
    const dot = (v: Vec) => d[0] * v[0] + d[1] * v[1] + d[2] * v[2]
    const t = dot(y) / len
    if (t < shape.rings[0][0] || t > shape.rings[shape.rings.length - 1][0]) return false
    const ring = ringAt(shape.rings, t)
    const fx = dot(x) * (shape.flip ? -1 : 1)
    return Math.hypot(fx / ((fx > 0 ? ring[1] : ring[2]) * shape.scale), dot(z) / (ring[3] * shape.scale)) < 0.97
  })
  const put = (bone: number, p: Vec, n: Vec, kind: number) => rows.push([bone, ...p, ...n, random(), kind])

  /** Spread points evenly over a lofted surface. */
  const loft = ({ bone, length, rings, kind = SKIN, scale = s.bulk, flip = false, shift = 0, density = 1, keep, nose = 0, loose = 0 }: LoftOptions) => {
    if (bone <= FOOT[1] && !keep && !shapes.has(bone)) shapes.set(bone, { rings, scale, flip })
    const from = rings[0][0], to = rings[rings.length - 1][0]
    const at = (t: number, angle: number): Vec => {
      const r = ringAt(rings, t)
      const c = Math.cos(angle)
      let reach = (c > 0 ? r[1] : r[2]) * scale
      if (nose && c > 0) reach += nose * Math.exp(-((angle > Math.PI ? angle - TAU : angle) ** 2) / 0.07) * Math.exp(-(((t - 0.42) / 0.085) ** 2))
      return [(c * reach + shift) * (flip ? -1 : 1), t * length, Math.sin(angle) * r[3] * scale]
    }
    const steps = 48
    const sum = [0]
    for (let i = 0; i < steps; i++) {
      const r = ringAt(rings, from + ((i + 0.5) / steps) * (to - from))
      sum.push(sum[i] + Math.max(0.012, (r[1] + r[2]) / 2 + r[3]) * Math.PI * scale * ((to - from) / steps) * length)
    }
    const area = sum[steps]
    const count = Math.round(area * 7600 * density * detail)
    for (let i = 0; i < count; i++) {
      const pick = ((i * 0.7548776662 + 0.13) % 1) * area
      let k = 1
      while (sum[k] < pick) k++
      const t = from + ((k - 1 + (pick - sum[k - 1]) / (sum[k] - sum[k - 1])) / steps) * (to - from)
      const angle = ((i * 0.5698402910 + 0.37) % 1) * TAU
      if (keep && !keep(t, angle)) continue
      const p = at(t, angle)
      const along = at(Math.min(to, t + 0.02), angle), around = at(t, angle + 0.03)
      const u = [along[0] - p[0], along[1] - p[1] || 1e-5, along[2] - p[2]], v = [around[0] - p[0], around[1] - p[1], around[2] - p[2]]
      let n: Vec = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
      const size = Math.hypot(...n) || 1
      const out = (n[0] * Math.cos(angle) * (flip ? -1 : 1) + n[2] * Math.sin(angle)) < 0 ? -1 : 1
      n = [(n[0] / size) * out, (n[1] / size) * out, (n[2] / size) * out]
      if (loose) { const d = random() * loose; p[0] += n[0] * d; p[1] += n[1] * d; p[2] += n[2] * d }
      put(bone, [p[0], p[1] / length, p[2]], n, kind)
    }
  }

  const dressed = index === 3 || index === 2
  const early = index === 0
  loft({ bone: PELVIS, length: L.pelvis + 0.06, rings: LIMB.pelvis, kind: dressed || index === 4 ? CLOTH : SKIN })
  loft({ bone: CHEST, length: L.chest, rings: LIMB.chest, kind: dressed || index === 4 ? CLOTH : SKIN, scale: s.bulk * (index === 3 ? 1.1 : 1) })
  loft({ bone: NECK, length: L.neck + 0.03, rings: LIMB.neck, })
  loft({ bone: HEAD, length: L.head + 0.045, rings: early ? EARLY_HEAD : HUMAN_HEAD, scale: L.head / 0.232, nose: early ? 0 : 0.022, density: 1.5 })
  for (const i of [0, 1]) {
    const sleeve = index === 3 || index === 4 ? CLOTH : SKIN
    loft({ bone: UPPER[i], length: L.upper, rings: LIMB.upper, kind: dressed || index === 4 ? CLOTH : SKIN, flip: true })
    loft({ bone: FORE[i], length: L.fore, rings: LIMB.fore, kind: sleeve, flip: true })
    loft({ bone: HAND[i], length: L.hand, rings: LIMB.hand, flip: true, density: 1.3 })
    loft({ bone: THIGH[i], length: L.thigh, rings: LIMB.thigh, kind: index >= 3 ? CLOTH : SKIN, flip: true })
    loft({ bone: SHIN[i], length: L.shin, rings: LIMB.shin, kind: index >= 3 ? CLOTH : SKIN, flip: true })
    loft({ bone: FOOT[i], length: L.foot, rings: LIMB.foot, density: 1.25 })
  }

  const hairBack = (t: number, angle: number) => t > 0.3 && (Math.cos(angle) < 0.25 || t > 0.78)
  if (index === 1 || index === 2) loft({ bone: HEAD, length: L.head + 0.045, rings: HUMAN_HEAD, scale: 1.02, kind: CLOTH, keep: hairBack, loose: index === 1 ? 0.06 : 0.03, density: 1.6 })
  if (index === 1) loft({ bone: SKIRT, length: 0.44, rings: [[0, 0.1, 0.11, 0.15], [0.55, 0.15, 0.16, 0.17]], kind: CLOTH, loose: 0.02 })
  if (index === 2) loft({ bone: SKIRT, length: 0.46, rings: [[0, 0.1, 0.105, 0.15], [0.4, 0.14, 0.15, 0.17], [0.95, 0.19, 0.2, 0.18]], kind: CLOTH, density: 1.1 })
  if (index === 3) {
    loft({ bone: SKIRT, length: 0.47, rings: [[-0.05, 0.11, 0.11, 0.155], [0.4, 0.14, 0.16, 0.175], [1.08, 0.17, 0.235, 0.185]], kind: CLOTH, density: 1.1 })
    // Bowler hat
    loft({ bone: HEAD, length: L.head + 0.045, rings: [[0.84, 0.1, 0.118, 0.09], [1, 0.1, 0.116, 0.089], [1.14, 0.086, 0.1, 0.076], [1.24, 0.052, 0.064, 0.046], [1.3, 0.004, 0.004, 0.004]], scale: 1, kind: CLOTH, density: 1.9 })
    loft({ bone: HEAD, length: L.head + 0.045, rings: [[0.84, 0.1, 0.12, 0.09], [0.85, 0.134, 0.15, 0.12], [0.89, 0.14, 0.156, 0.126]], scale: 1, kind: CLOTH, density: 3.2 })
  }
  if (index === 4) {
    loft({ bone: HEAD, length: L.head + 0.045, rings: HUMAN_HEAD, scale: 1.08, kind: CLOTH, keep: hairBack, density: 1.7 })
    loft({ bone: TAIL, length: 0.31, rings: [[0, 0.018, 0.018, 0.018], [0.25, 0.036, 0.036, 0.034], [0.7, 0.03, 0.03, 0.028], [1, 0.004, 0.004, 0.004]], kind: CLOTH, density: 2 })
    loft({ bone: PACK, length: L.chest * 0.88, rings: [[0, 0.03, 0.05, 0.08], [0.1, 0.06, 0.1, 0.125], [0.8, 0.06, 0.09, 0.12], [1, 0.03, 0.04, 0.08]], kind: OBJECT, shift: -0.14, density: 0.8 })
  }

  rows = rows.filter((r) => r[0] > FOOT[1] || !buried(r))

  /* Tools. TOOL and PANEL are one metre long, so places on them are in metres. */
  const tool = (rings: Ring[], kind = OBJECT, density = 3) => loft({ bone: TOOL, length: 1, rings, kind, scale: 1, density })
  if (index === 0) tool([[-0.075, 0.004, 0.004, 0.004], [-0.045, 0.05, 0.046, 0.03], [0.01, 0.05, 0.05, 0.032], [0.07, 0.026, 0.026, 0.02], [0.115, 0.003, 0.003, 0.003]], OBJECT, 9)
  if (index === 1) {
    tool([[-0.16, 0.012, 0.012, 0.012], [0.36, 0.016, 0.016, 0.016]], OBJECT, 3.4)
    tool([[0.34, 0.02, 0.02, 0.02], [0.4, 0.036, 0.036, 0.036], [0.48, 0.03, 0.03, 0.03]], LIT, 3)
  }
  if (index === 2) {
    // A solid plank wheel, as the first ones were: rim, two seams, battens and a hub.
    const face = (x: number, y: number, kind: number) => { const z = random() < 0.5 ? 0.04 : -0.04; put(TOOL, [x, y, z], [0, 0, Math.sign(z)], kind) }
    const n = (k: number) => Math.round(k * detail)
    for (let i = 0; i < n(2300); i++) {
      const a = i * 2.39996, r = WHEEL * Math.sqrt((i + 0.5) / n(2300))
      face(Math.cos(a) * r, Math.sin(a) * r, CLOTH)
    }
    for (let i = 0; i < n(2100); i++) {
      const a = random() * TAU, tube = random() * TAU, r = WHEEL - 0.022 + Math.cos(tube) * 0.022
      put(TOOL, [Math.cos(a) * r, Math.sin(a) * r, Math.sin(tube) * 0.045], [Math.cos(a) * Math.cos(tube), Math.sin(a) * Math.cos(tube), Math.sin(tube)], OBJECT)
    }
    for (const x of [-0.15, 0.15]) for (let i = 0; i < n(260); i++) face(x + (random() - 0.5) * 0.008, (random() * 2 - 1) * Math.sqrt(WHEEL ** 2 - x * x), LIT)
    for (const y of [-0.17, 0.17]) for (let i = 0; i < n(420); i++) face((random() * 2 - 1) * 0.3, y + (random() - 0.5) * 0.045, OBJECT)
    for (let i = 0; i < n(420); i++) { const a = random() * TAU, r = 0.03 + random() * 0.045; put(TOOL, [Math.cos(a) * r, Math.sin(a) * r, 0.075], [0, 0, 1], LIT) }
  }
  if (index === 3) {
    tool([[-0.03, 0.018, 0.018, 0.018], [0.04, 0.022, 0.022, 0.022]], OBJECT, 5)
    tool([[0.04, 0.022, 0.022, 0.022], [0.075, 0.04, 0.04, 0.04], [0.13, 0.066, 0.066, 0.066], [0.175, 0.054, 0.054, 0.054], [0.2, 0.004, 0.004, 0.004]], LIT, 2.6)
    for (let i = 0; i < 300 * detail; i++) { const a = random() * 9.4; put(TOOL, [Math.sin(a) * 0.022, 0.09 + a * 0.006, Math.cos(a) * 0.022], [0, 0, 1], LIT) }
  }
  if (index === 4) {
    // Turned a little to the viewer, so it reads as a phone and not an edge.
    const turn = 0.85, c = Math.cos(turn), n = Math.sin(turn)
    for (let i = 0; i < 900 * detail; i++) {
      const u = (random() - 0.5) * 0.088, v = (random() - 0.5) * 0.18
      const edge = Math.abs(u) > 0.037 || Math.abs(v) > 0.083
      put(TOOL, [u * n, v + 0.06, u * c], [-c, 0, n], edge ? OBJECT : LIT)
    }
  }

  if (index === 5) {
    /* A person as a network: pick well-spaced points and join near neighbours. */
    const pose = newPose()
    walk(5, CYCLE * 0.3, pose)
    const nodes: { row: number[]; at: Vec }[] = []
    for (let i = 0; i < rows.length && nodes.length < 620; i++) {
      const row = rows[(i * 7919) % rows.length]
      const at = place(pose, row)
      if (nodes.every((n) => Math.hypot(n.at[0] - at[0], n.at[1] - at[1], n.at[2] - at[2]) > 0.05)) nodes.push({ row, at })
    }
    nodes.forEach((n, i) => {
      n.row[8] = LIT
      nodes
        .map((m, j) => ({ m, j, d: Math.hypot(n.at[0] - m.at[0], n.at[1] - m.at[1], n.at[2] - m.at[2]) }))
        .filter((o) => o.j > i && o.d < 0.105)
        .sort((a, b) => a.d - b.d)
        .slice(0, 4)
        .forEach(({ m }) => lines.push(...n.row, ...m.row))
    })

    /* What they are building: three app windows, drawn in line. */
    const seg = (x0: number, y0: number, x1: number, y1: number, z: number, kind = OBJECT) => {
      const r = random()
      lines.push(PANEL, x0, y0, z, 0, 0, 1, r, kind, PANEL, x1, y1, z, 0, 0, 1, r, kind)
    }
    const box = (x: number, y: number, w: number, h: number, z: number, kind = OBJECT) => {
      seg(x, y, x + w, y, z, kind); seg(x + w, y, x + w, y + h, z, kind); seg(x + w, y + h, x, y + h, z, kind); seg(x, y + h, x, y, z, kind)
    }
    const fill = (x: number, y: number, w: number, h: number, z: number, count: number, kind = LIT) => {
      for (let i = 0; i < count * detail; i++) put(PANEL, [x + ((i * 0.7548776662) % 1) * w, y + ((i * 0.569840291) % 1) * h, z], [0, 0, 1], kind)
    }
    box(-0.06, 0.06, 0.46, 0.34, 0.06)
    seg(-0.06, 0.35, 0.4, 0.35, 0.06)
    for (const x of [-0.035, -0.012, 0.011]) fill(x, 0.368, 0.01, 0.01, 0.06, 12)
    ;[0.07, 0.12, 0.1, 0.17, 0.21].forEach((h, i) => { box(0.15 + i * 0.045, 0.09, 0.028, h, 0.06); fill(0.15 + i * 0.045, 0.09, 0.028, h, 0.06, 60 + h * 500) })
    for (const [y, w] of [[0.3, 0.13], [0.265, 0.1], [0.23, 0.12], [0.16, 0.08], [0.125, 0.11]]) seg(-0.03, y, -0.03 + w, y, 0.06)
    box(0.25, 0.44, 0.15, 0.27, 0.12)
    seg(0.3, 0.688, 0.35, 0.688, 0.12)
    fill(0.268, 0.6, 0.114, 0.066, 0.12, 420)
    for (const y of [0.572, 0.548, 0.524]) seg(0.268, y, 0.37, y, 0.12)
    fill(0.268, 0.465, 0.114, 0.026, 0.12, 200)
    box(-0.1, 0.44, 0.31, 0.13, 0.02)
    fill(-0.082, 0.477, 0.055, 0.055, 0.02, 220)
    for (const [y, w] of [[0.525, 0.17], [0.495, 0.12], [0.47, 0.08]]) seg(-0.005, y, -0.005 + w, y, 0.02)
  }

  // Shuffled, so drawing only the first part thins the whole figure evenly.
  for (let i = rows.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [rows[i], rows[j]] = [rows[j], rows[i]] }
  const points = new Float32Array(rows.length * STRIDE)
  rows.forEach((r, i) => points.set(r, i * STRIDE))
  return { points, lines: new Float32Array(lines) }
}
