/**
 * Draws the hero's walkers with plain WebGL: no library, no video, no images.
 * Everything is points and lines, moved on the graphics card from 21 bones per walker.
 */
import { BONES, CYCLE, PANEL, SPEED, STAGES, STRIDE, newPose, walk, type Figure, type Vec } from './figures'
import { compiled } from '../gl'

const COUNT = STAGES.length
const LAST = COUNT - 1
const DISTANCE = 11 // camera, metres
const SPAN = 6.95 // metres the full line-up needs
const MIDDLE = 0.08

const PROJECT = `
uniform vec2 uView;
uniform vec4 uCam; // x, turn, tilt, floor (px from top)
uniform float uScale; // px per metre
uniform vec3 uPointer; // px x, px y, strength
vec3 project(vec3 w) {
  vec3 q = w - vec3(uCam.x, 0., 0.);
  float c = cos(uCam.y), s = sin(uCam.y);
  q = vec3(q.x * c + q.z * s, q.y, q.z * c - q.x * s);
  float ct = cos(uCam.z), st = sin(uCam.z);
  q = vec3(q.x, q.y * ct - q.z * st, q.z * ct + q.y * st);
  float near = ${DISTANCE.toFixed(1)} / (${DISTANCE.toFixed(1)} - q.z);
  return vec3(uView.x * .5 + q.x * uScale * near, uCam.w - q.y * uScale * near, near);
}
vec4 clip(vec2 px) { return vec4(px.x / uView.x * 2. - 1., 1. - px.y / uView.y * 2., 0., 1.); }
vec2 part(vec2 px, float seed) {
  vec2 d = px - uPointer.xy;
  float r = length(d) + .01;
  float f = exp(-r * r / 5200.) * uPointer.z;
  return px + d / r * f * (10. + 34. * seed);
}`

const FIGURE_V = `
attribute vec4 a; // bone, place
attribute vec4 b; // facing, seed
attribute float k; // kind
uniform vec3 uA[${BONES}];
uniform vec3 uB[${BONES}];
uniform float uTime, uForm, uLit, uLeave, uRatio, uMirror, uIsLine;
uniform vec3 uAt;
uniform vec4 uGrain; // size, rough, grid, square
uniform vec3 uSkin, uCloth, uObject, uLight, uLamp;
varying vec4 vColour;
varying float vSquare;
${PROJECT}
float rnd(float n) { return fract(sin(n * 91.345) * 47453.5453); }
void main() {
  int i = int(a.x + .5);
  vec3 from = uA[i];
  vec3 d = uB[i] - from;
  float len = length(d);
  vec3 y = d / len;
  vec3 z = normalize(vec3(0., 0., 1.) - y * y.z);
  vec3 x = cross(y, z);
  vec3 p = from + d * a.z + x * a.y + z * a.w;
  vec3 n = normalize(x * b.x + y * b.y + z * b.z);
  float seed = b.w;
  float s2 = rnd(seed + 1.7), s3 = rnd(seed + 4.1);

  // Early ages are drawn by hand: the grain shifts a few times a second.
  float beat = floor(uTime * 7. + seed * 3.);
  p += n * (rnd(seed * 31. + beat) - .35) * uGrain.y;

  // Drawn like ink on paper: dense at the outline and in shade, warm where their lamp falls.
  vec3 l = uLamp - p;
  float dd = dot(l, l);
  float lamp = max(dot(n, l / sqrt(dd + .0001)), 0.) / (1. + dd * 5.5);
  float rim = pow(1. - abs(n.z), 1.6);
  float facing = smoothstep(-.35, .25, n.z);
  float farSide = mix(.5, 1., smoothstep(-.16, .03, p.z));
  vec3 colour = k < .5 ? uSkin : k < 1.5 ? uCloth : uObject;
  float ink = (.34 + .66 * rim + .22 * max(-n.y, 0.)) * mix(.45, 1., facing) * farSide * mix(.62, 1.1, uLit);
  float warm = clamp(lamp * mix(.35, 1., facing) * mix(.7, 2.2, uLit), 0., .9);
  colour = mix(colour, uLight, warm);
  ink = max(ink, warm * .9);
  float size = uGrain.x * (.72 + .56 * s2);
  if (k > 2.5) { colour = mix(uObject, uLight, .55); ink = mix(.6, 1., uLit) * mix(.75, 1., .5 + .5 * sin(uTime * 2.3 + seed * 40.)); size *= 1.25; }
  if (i == ${PANEL}) ink *= .55 + .45 * uLit;

  // Each walker rises out of the dust the last one left.
  float f = clamp(uForm * 1.7 - s3 * .7, 0., 1.);
  f = 1. - pow(1. - f, 3.);
  vec3 dust = vec3(p.x - .55 - 1.1 * seed, .015 + .05 * s2, p.z * 2.4 + (s2 - .5) * .5);
  p = mix(dust, p, f);
  p.y += sin(f * 3.14159) * .16 * s2;
  ink *= mix(.2, 1., f);

  // Scrolling away blows them forward, into the next section.
  float e = smoothstep(s2 * .45, s2 * .45 + .55, uLeave);
  p += vec3(1.7 * e * (.4 + seed), e * (.25 + 1.1 * s3), (s2 - .5) * e);
  ink *= 1. - e;

  vec3 w = p + uAt;
  if (uMirror > .5) { ink *= .15 * exp(-w.y * 2.6); w.y = -w.y; }
  vec3 s = project(w);
  vec2 px = part(s.xy, s2);
  if (uGrain.z > 0. && uIsLine < .5) px = (floor(px / uGrain.z) + .5) * uGrain.z;
  gl_Position = clip(px);
  gl_PointSize = max(1., size * uRatio * s.z * clamp(uScale / 205., .72, 1.5));
  vColour = vec4(colour, clamp(ink, 0., 1.) * (uIsLine > .5 ? (i == ${PANEL} ? .9 : .4) * (1. - smoothstep(0., .16, uLeave)) * f * f : 1.));
  vSquare = uGrain.w;
}`

const POINT_F = `
precision highp float;
varying vec4 vColour;
varying float vSquare;
uniform float uIsLine;
void main() {
  float a = 1.;
  if (uIsLine < .5 && vSquare < .5) a = smoothstep(.5, .28, length(gl_PointCoord - .5));
  a *= vColour.a;
  gl_FragColor = vec4(vColour.rgb * a, a);
}`

/** Ground, drifting dust, flames, the passing spark and the orbit: one shader, `mode` picks. */
const AIR_V = `
attribute vec4 a; // four random numbers
uniform float uTime, uRatio, uLeave, uMode, uWake, uTravel;
uniform vec3 uLamps[${COUNT}];
uniform vec3 uTints[${COUNT}];
uniform float uPower[${COUNT}];
uniform vec3 uFrom, uTo, uTint, uTint2;
varying vec4 vColour;
varying float vSquare;
${PROJECT}
void main() {
  vec3 p; vec3 colour; float ink = 1.; float size = 1.5;
  if (uMode < .5) { // ground
    float x = mod(a.x * 12. - uTime * ${SPEED.toFixed(2)}, 12.) - 6. + uCam.x;
    p = vec3(x, 0., (a.y * a.y) * -3.4 + a.z * 1.15);
    float age = smoothstep(-2.6, 2.4, x);
    colour = mix(vec3(.62, .30, .16), vec3(.16, .34, .80), age);
    ink = .16;
    for (int i = 0; i < ${COUNT}; i++) {
      vec3 d = p - vec3(uLamps[i].x, 0., uLamps[i].z * .3);
      float h = max(uLamps[i].y, .25);
      float near = uPower[i] / (1. + dot(d, d) * 5. / h);
      colour = mix(colour, uTints[i], clamp(near, 0., .8));
      ink += near * .5;
    }
    ink *= (.35 + .9 * a.w) * smoothstep(6., 4.2, abs(x - uCam.x)) * uWake;
    size = 1.2 + .9 * a.w;
  } else if (uMode < 1.5) { // dust carried forward through time
    float speed = .25 + .5 * a.w;
    float x = mod(a.x * 9. + uTime * speed, 9.) - 4.5;
    float wave = sin(x * 1.7 + a.y * 6.28 + uTime * .5);
    p = vec3(x, .15 + a.y * 1.75 + wave * .14, (a.z - .5) * 1.8 + cos(x * 1.3 + a.w * 6.28) * .25);
    float age = smoothstep(-2.9, 2.9, x);
    colour = mix(vec3(.93, .38, .12), mix(vec3(.90, .58, .20), vec3(.15, .40, .96), smoothstep(.45, .9, age)), smoothstep(0., .5, age));
    ink = (.14 + .6 * pow(a.w, 4.)) * smoothstep(4.5, 3.4, abs(x)) * uWake;
    size = 1.3 + 1.5 * pow(a.w, 5.);
  } else if (uMode < 2.5) { // flame
    float life = fract(a.x + uTime * (.75 + .6 * a.y));
    float spread = (1. - life) * .05 + .012;
    p = uFrom + vec3((a.z - .5) * spread * 2., -.06 + life * (.2 + .2 * a.w), (a.y - .5) * spread * 2.);
    p.x += -life * life * .16 + sin(uTime * 7. + life * 6. + a.w * 2.) * .022 * life;
    colour = mix(vec3(1., .78, .20), vec3(.96, .27, .03), smoothstep(.05, .6, life));
    ink = (1. - life) * .42;
    size = mix(15., 2., life);
    if (a.w > .9) { p.y += life * .5; p.x -= life * .25; size = 2.; ink = 1. - life; }
    ink *= uWake;
  } else if (uMode < 3.5) { // the idea, passed from hand to hand
    float lag = a.x * .34;
    float t = clamp(uTravel * 1.34 - lag, 0., 1.);
    t = t * t * (3. - 2. * t);
    vec3 top = mix(uFrom, uTo, .5) + vec3(0., .62, .2);
    p = mix(mix(uFrom, top, t), mix(top, uTo, t), t);
    p += (vec3(a.y, a.z, a.w) - .5) * (.02 + .16 * a.x);
    float on = smoothstep(0., .06, t) * smoothstep(1., .94, t);
    colour = mix(uTint, uTint2, t);
    ink = on * (1. - a.x * .8);
    size = mix(4.2, 1.3, a.x);
  } else { // the orbit around the last figure
    float q = a.x * 6.28318;
    float thread = floor(a.y * 5.) / 5.;
    float r = .78 + thread * .07 + .012 * sin(q * 3. + uTime);
    p = vec3(cos(q) * r, sin(q) * r * .34 + .02 * sin(q * 2. - uTime * .7 + thread * 4.), sin(q) * r * -.94);
    float lean = .32; 
    p = vec3(p.x * cos(lean) - p.y * sin(lean), p.y * cos(lean) + p.x * sin(lean), p.z) + uTo;
    float head = fract((q / 6.28318) - uTime * .16 - thread * .05);
    colour = mix(vec3(.20, .46, 1.), vec3(.04, .20, .86), pow(head, 6.));
    ink = (.3 + .7 * pow(head, 5.) * smoothstep(1., .985, head)) * uTravel;
    size = 1.3 + 1.7 * pow(head, 10.);
  }
  p.x += uLeave * (.5 + 1.6 * a.w);
  p.y += uLeave * .5 * a.z;
  ink *= 1. - uLeave;
  vec3 s = project(p);
  gl_Position = clip(part(s.xy, a.w));
  gl_PointSize = max(1., size * uRatio * s.z * clamp(uScale / 205., .72, 1.5));
  vColour = vec4(colour, clamp(ink, 0., 1.));
  vSquare = 0.;
}`

/** Soft pools of light: the backdrop and the halo round each lamp. */
const GLOW_V = `
attribute vec2 c;
uniform vec3 uFrom;
uniform float uSize, uFlat, uFull;
varying vec2 vAt;
${PROJECT}
void main() {
  vAt = c;
  if (uFull > .5) { gl_Position = vec4(c, 0., 1.); return; }
  vec3 s = project(uFrom);
  gl_Position = clip(s.xy + c * vec2(1., uFlat) * uSize * uScale);
}`
const GLOW_F = `
precision highp float;
varying vec2 vAt;
uniform vec3 uTint;
uniform float uFull, uGlow, uWarm, uCool, uFloor;
float grain(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  float g = (grain(gl_FragCoord.xy) - .5) / 255. * 1.6;
  if (uFull > .5) {
    // Sunrise over the past, clear sky over the present, and white where the next section starts.
    vec2 p = vAt * .5 + .5;
    float low = exp(-pow((p.y - uFloor - .08) * 2.7, 2.));
    vec3 c = mix(vec3(1.), vec3(.875, .935, 1.), smoothstep(uFloor, 1., p.y));
    c = mix(c, vec3(1., .745, .545), uWarm * low * exp(-pow((p.x - .04) * 1.9, 2.)));
    c = mix(c, vec3(.545, .765, 1.), uCool * low * exp(-pow((p.x - 1.) * 2., 2.)));
    c = mix(c, vec3(1., .975, .950), uWarm * low * .95 * exp(-pow((p.x - .42) * 3.2, 2.)));
    c = mix(vec3(1.), c, smoothstep(0., uFloor * 1.15, p.y));
    gl_FragColor = vec4(c + g, 1.);
    return;
  }
  float r = length(vAt);
  float f = (pow(max(0., 1. - r), 2.2) + .4 * pow(max(0., 1. - r * 3.), 2.)) * uGlow;
  f = clamp(f, 0., 1.);
  gl_FragColor = vec4(uTint * f, f);
}`

/** The land behind them, one flat shape per distance, fading into mist at its foot. */
const LAND_V = `
attribute vec2 h; // place, height
uniform float uDeep, uRise, uDrift;
varying float vAge, vUp;
${PROJECT}
void main() {
  float up = max(h.y, 0.);
  float rise = clamp(uRise * 1.8 - (h.x + 9.) / 18. * .8, 0., 1.);
  rise = 1. - pow(1. - rise, 3.);
  vec3 s = project(vec3(h.x - uDrift, h.y < 0. ? h.y : up * rise, uDeep));
  vAge = smoothstep(-3.4, 3.2, h.x);
  vUp = h.y;
  gl_Position = clip(s.xy);
}`
const LAND_F = `
precision highp float;
varying float vAge, vUp;
uniform float uInk;
void main() {
  vec3 c = mix(vec3(.91, .47, .29), mix(vec3(.86, .62, .42), vec3(.25, .50, .95), smoothstep(.42, .72, vAge)), smoothstep(.1, .5, vAge));
  float a = uInk * smoothstep(-.25, 1.15, vUp);
  gl_FragColor = vec4(c * a, a);
}`

/** Outline of one layer, left to right: mountains, then roofs, then towers. Pairs of place, height. */
function land(seed: number, tall: number) {
  const rnd = (n: number) => { const v = Math.sin(n * 127.1 + seed * 311.7) * 43758.5453; return v - Math.floor(v) }
  const line: [number, number][] = []
  // Mountains: sharp peaks with a few smaller shoulders.
  const ridge = (x: number) => {
    const t = x * 0.62 + seed * 1.9
    const peak = 1 - Math.abs((((t % 1) + 1) % 1) * 2 - 1)
    return (0.34 + 0.62 * peak * (0.6 + 0.4 * rnd(Math.floor(t))) + 0.07 * Math.sin(x * 7 + seed) + 0.035 * Math.sin(x * 17)) * tall
  }
  const town = -1.5 + seed * 0.25, city = 0.9 + seed * 0.2
  for (let x = -11; x < town; x += 0.05) line.push([x, ridge(x) * clamp((town - x) / 1.6, 0.16, 1)])
  let x = town
  for (let i = 0; x < city; i++) { // pitched roofs, one chimney in three
    const w = 0.24 + 0.16 * rnd(i), wall = (0.24 + 0.16 * rnd(i + 20)) * tall, roof = wall + w * 0.42
    line.push([x, wall], [x + w / 2, roof])
    if (i % 3 === 1) line.push([x + w * 0.64, roof - w * 0.12], [x + w * 0.64, roof + 0.16], [x + w * 0.78, roof + 0.16], [x + w * 0.78, roof - w * 0.24])
    line.push([x + w, wall], [x + w, 0.12 * tall], [x + w + 0.05, 0.12 * tall])
    x += w + 0.05
  }
  for (let i = 0; x < 11; i++) { // towers
    const w = 0.17 + 0.22 * rnd(i + 40), h = (0.45 + 0.85 * Math.pow(rnd(i + 60), 1.5)) * tall * clamp((x - city) / 1.4 + 0.45, 0, 1)
    line.push([x, h])
    if (i % 4 === 2) line.push([x + w * 0.2, h], [x + w * 0.2, h + 0.1], [x + w * 0.47, h + 0.1], [x + w * 0.47, h + 0.26], [x + w * 0.53, h + 0.26], [x + w * 0.53, h + 0.1], [x + w * 0.8, h + 0.1], [x + w * 0.8, h])
    line.push([x + w, h], [x + w, 0.18 * tall], [x + w + 0.04, 0.18 * tall])
    x += w + 0.04
  }
  return new Float32Array(line.flatMap(([px, h]) => [px, -0.5, px, h]))
}
const LAND = [{ seed: 1, tall: 1.5, deep: -6, ink: 0.2 }, { seed: 2, tall: 1.05, deep: -3.4, ink: 0.3 }]

/** Phones draw the same walkers with fewer points. */
const small = Math.min(window.innerWidth, window.innerHeight) < 700

export function loadFigures() {
  return new Promise<Figure[]>((resolve, reject) => {
    const worker = new Worker(new URL('./figures.worker.ts', import.meta.url), { type: 'module' })
    worker.onmessage = (e: MessageEvent<Figure[]>) => { resolve(e.data); worker.terminate() }
    worker.onerror = (e) => { reject(new Error(e.message)); worker.terminate() }
    worker.postMessage(small ? 0.62 : 1)
  })
}

type Program = { handle: WebGLProgram; linked: () => boolean; use: () => void; u: (name: string) => WebGLUniformLocation | null; a: (name: string) => number; free: () => void }

function program(gl: WebGLRenderingContext, vertex: string, fragment: string): Program | null {
  const handle = gl.createProgram()
  if (!handle) return null
  const shaders = ([[gl.VERTEX_SHADER, `precision highp float;${vertex}`], [gl.FRAGMENT_SHADER, fragment]] as const).map(([type, source]) => {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(handle, shader)
    return shader
  })
  gl.linkProgram(handle)
  const free = () => { shaders.forEach((s) => gl.deleteShader(s)); gl.deleteProgram(handle) }
  const places = new Map<string, WebGLUniformLocation | null>()
  return {
    handle,
    linked: () => {
      if (gl.getProgramParameter(handle, gl.LINK_STATUS)) return true
      if (import.meta.env.DEV) console.error(gl.getProgramInfoLog(handle), ...shaders.map((s) => gl.getShaderInfoLog(s)))
      return false
    },
    use: () => gl.useProgram(handle),
    u: (name) => { if (!places.has(name)) places.set(name, gl.getUniformLocation(handle, name)); return places.get(name)! },
    a: (name) => gl.getAttribLocation(handle, name),
    free,
  }
}

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const toward = (from: number, to: number, rate: number, dt: number) => from + (to - from) * (1 - Math.exp(-rate * dt))

export type Layout = { floor: number; room: number }
export type March = { show: (stage: number) => void; play: (on: boolean) => void; resize: () => void; destroy: () => void }

type Options = {
  figures: Figure[]
  canvas: HTMLCanvasElement
  still: boolean
  /** Where the ground line is and how tall the walkers may be, in px. */
  layout: () => Layout
  onStage: (stage: number) => void
  /** Label positions follow the walkers. */
  onPlace: (x: number[], follow: boolean) => void
}

export async function startMarch({ figures, canvas, still, layout, onStage, onPlace }: Options): Promise<March | null> {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, powerPreference: 'high-performance' })
  if (!gl) return null
  const figure = program(gl, FIGURE_V, POINT_F)
  const air = program(gl, AIR_V, POINT_F)
  const glow = program(gl, GLOW_V, GLOW_F)
  const ground = program(gl, LAND_V, LAND_F)
  if (!figure || !air || !glow || !ground) return null
  const programs = [figure, air, glow, ground]
  await compiled(gl, programs.map((p) => p.handle))
  if (!programs.every((p) => p.linked())) { programs.forEach((p) => p.free()); return null }

  const store = (data: Float32Array) => { const b = gl.createBuffer()!; gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); return b }
  const walkers = STAGES.map((stage, i) => {
    const { points, lines } = figures[i]
    return { stage, points: store(points), count: points.length / STRIDE, lines: lines.length ? store(lines) : null, lineCount: lines.length / STRIDE, pose: newPose(), lit: 0.4, form: 0 }
  })
  const noise = new Float32Array(9000 * 4).map(() => Math.random())
  const air4 = store(noise)
  const layers = LAND.map((l) => { const shape = land(l.seed, l.tall); return { ...l, buffer: store(shape), count: shape.length / 2 } })
  const quad = store(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]))

  let view = { w: 1, h: 1, ratio: 1, scale: 200, floor: 600, span: 7 }
  let quality = 1
  let time = still ? CYCLE * 0.36 : 0
  let age = still ? 99 : 0
  let active = still ? LAST : 0
  let before = active
  let travel = 1
  let dwell = 0
  let first = true
  let playing = true
  let cameraX = STAGES[0].x
  let turn = 0
  let leave = 0
  const pointer = { x: -999, y: -999, power: 0, want: 0, turn: 0 }

  gl.enable(gl.BLEND)
  gl.disable(gl.DEPTH_TEST)

  const follows = () => view.span < SPAN - 0.01 // the margin absorbs rounding
  const cameraGoal = () => {
    if (!follows()) return MIDDLE
    const edge = Math.max(0, SPAN / 2 - view.span / 2)
    const lead = active === LAST ? 0.16 : active === 2 ? 0.3 : 0.1
    return clamp(STAGES[active].x + lead, MIDDLE - edge, MIDDLE + edge)
  }

  const common = (p: Program) => {
    gl.uniform2f(p.u('uView'), view.w, view.h)
    gl.uniform4f(p.u('uCam'), cameraX, turn, 0.1, view.floor)
    gl.uniform1f(p.u('uScale'), view.scale)
    gl.uniform3f(p.u('uPointer'), pointer.x, pointer.y, pointer.power)
  }
  const lampOf = (i: number): Vec => { const w = walkers[i]; return [w.pose.tool[0] + w.stage.x, w.pose.tool[1], w.pose.tool[2]] }
  const LAMP = [0.16, 1, 0.3, 1, 0.62, 0.9]
  const HALO: Vec[] = [[1, 0.8, 0.62], [1, 0.8, 0.4], [1, 0.91, 0.76], [1, 0.87, 0.6], [1, 1, 1], [1, 1, 1]]

  const draw = () => {
    walkers.forEach((w, i) => walk(i, time, w.pose))
    const flicker = 0.86 + 0.14 * Math.sin(time * 13) * Math.sin(time * 7.3)
    const wake = clamp(age / 1.4)
    const power = walkers.map((w, i) => LAMP[i] * w.lit * clamp(w.form * 1.3 - 0.3) * (i === 1 ? flicker : 1))

    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.blendFunc(gl.ONE, gl.ZERO)
    glow.use()
    common(glow)
    gl.bindBuffer(gl.ARRAY_BUFFER, quad)
    const c = glow.a('c')
    gl.enableVertexAttribArray(c)
    gl.vertexAttribPointer(c, 2, gl.FLOAT, false, 0, 0)
    gl.uniform1f(glow.u('uFull'), 1)
    // Backdrop leans warm in the past and blue in the present, wherever the camera is.
    const past = follows() ? clamp(0.5 - cameraX / 5) : 1
    gl.uniform1f(glow.u('uWarm'), wake * (0.35 + 0.65 * past) * (0.75 + 0.25 * flicker))
    gl.uniform1f(glow.u('uCool'), wake * (0.35 + 0.65 * (follows() ? 1 - past : 1)))
    gl.uniform1f(glow.u('uFloor'), 1 - view.floor / view.h + 0.06)
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)

    // Everything from here on is laid over the sky, colour already multiplied by its own cover.
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    ground.use()
    common(ground)
    const h = ground.a('h')
    gl.enableVertexAttribArray(h)
    gl.uniform1f(ground.u('uRise'), wake)
    layers.forEach((l) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, l.buffer)
      gl.vertexAttribPointer(h, 2, gl.FLOAT, false, 0, 0)
      gl.uniform1f(ground.u('uDeep'), l.deep)
      gl.uniform1f(ground.u('uDrift'), leave * -l.deep * 0.12)
      gl.uniform1f(ground.u('uInk'), l.ink * wake)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, l.count)
    })
    gl.disableVertexAttribArray(h)

    glow.use()
    gl.bindBuffer(gl.ARRAY_BUFFER, quad)
    gl.enableVertexAttribArray(c)
    gl.vertexAttribPointer(c, 2, gl.FLOAT, false, 0, 0)
    gl.uniform1f(glow.u('uFull'), 0)
    const SIZE = [0.5, 1.15, 0.7, 1.15, 0.75, 1.1]
    walkers.forEach((w, i) => {
      const at = lampOf(i)
      gl.uniform3f(glow.u('uFrom'), at[0], at[1], at[2])
      gl.uniform1f(glow.u('uSize'), SIZE[i])
      gl.uniform1f(glow.u('uFlat'), 1)
      gl.uniform3fv(glow.u('uTint'), HALO[i])
      gl.uniform1f(glow.u('uGlow'), power[i] * (1 - leave) * 1.1)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      // A soft shadow where they stand
      gl.uniform3f(glow.u('uFrom'), w.stage.x, 0, 0)
      gl.uniform1f(glow.u('uSize'), 0.62)
      gl.uniform1f(glow.u('uFlat'), 0.1)
      gl.uniform3f(glow.u('uTint'), w.stage.cloth[0] * 0.7, w.stage.cloth[1] * 0.7, w.stage.cloth[2] * 0.7)
      gl.uniform1f(glow.u('uGlow'), 0.34 * w.form * (1 - leave))
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    })
    gl.disableVertexAttribArray(c)

    // Ground and dust
    air.use()
    common(air)
    const a4 = air.a('a')
    const bindAir = () => { gl.bindBuffer(gl.ARRAY_BUFFER, air4); gl.enableVertexAttribArray(a4); gl.vertexAttribPointer(a4, 4, gl.FLOAT, false, 0, 0) }
    bindAir()
    gl.uniform1f(air.u('uIsLine'), 0)
    gl.uniform1f(air.u('uTime'), time)
    gl.uniform1f(air.u('uRatio'), view.ratio)
    gl.uniform1f(air.u('uLeave'), leave)
    gl.uniform1f(air.u('uWake'), wake)
    gl.uniform3fv(air.u('uLamps'), new Float32Array(walkers.flatMap((_, i) => lampOf(i))))
    gl.uniform3fv(air.u('uTints'), new Float32Array(walkers.flatMap((w) => w.stage.light)))
    gl.uniform1fv(air.u('uPower'), new Float32Array(power))
    gl.uniform1f(air.u('uMode'), 0)
    gl.drawArrays(gl.POINTS, 0, Math.round(9000 * quality))
    gl.uniform1f(air.u('uMode'), 1)
    gl.drawArrays(gl.POINTS, 0, Math.round(1500 * quality))

    // Walkers, and their reflection on the ground
    figure.use()
    common(figure)
    gl.uniform1f(figure.u('uTime'), time)
    gl.uniform1f(figure.u('uRatio'), view.ratio)
    gl.uniform1f(figure.u('uLeave'), leave)
    const at = [figure.a('a'), figure.a('b'), figure.a('k')]
    at.forEach((n) => gl.enableVertexAttribArray(n))
    const bind = (buffer: WebGLBuffer) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
      gl.vertexAttribPointer(at[0], 4, gl.FLOAT, false, STRIDE * 4, 0)
      gl.vertexAttribPointer(at[1], 4, gl.FLOAT, false, STRIDE * 4, 16)
      gl.vertexAttribPointer(at[2], 1, gl.FLOAT, false, STRIDE * 4, 32)
    }
    walkers.forEach((w, i) => {
      const screen = view.w / 2 + (w.stage.x - cameraX) * view.scale
      if (screen < -view.scale * 1.3 || screen > view.w + view.scale * 1.3) return
      const s = w.stage
      gl.uniform3fv(figure.u('uA'), w.pose.a)
      gl.uniform3fv(figure.u('uB'), w.pose.b)
      gl.uniform3f(figure.u('uAt'), s.x, 0, 0)
      gl.uniform1f(figure.u('uForm'), w.form)
      gl.uniform1f(figure.u('uLit'), w.lit)
      gl.uniform4f(figure.u('uGrain'), s.grain, s.rough, s.grid, s.square)
      gl.uniform3fv(figure.u('uSkin'), s.skin)
      gl.uniform3fv(figure.u('uCloth'), s.cloth)
      gl.uniform3fv(figure.u('uObject'), s.object)
      const f = i === 1 ? flicker : 1
      gl.uniform3f(figure.u('uLight'), s.light[0] * f * LAMP[i], s.light[1] * f * LAMP[i], s.light[2] * f * LAMP[i])
      gl.uniform3fv(figure.u('uLamp'), w.pose.tool)
      gl.uniform1f(figure.u('uIsLine'), 0)
      bind(w.points)
      const n = Math.round(w.count * quality)
      gl.uniform1f(figure.u('uMirror'), 1)
      gl.drawArrays(gl.POINTS, 0, n >> 1)
      gl.uniform1f(figure.u('uMirror'), 0)
      gl.drawArrays(gl.POINTS, 0, n)
      if (w.lines) {
        gl.uniform1f(figure.u('uIsLine'), 1)
        bind(w.lines)
        gl.drawArrays(gl.LINES, 0, w.lineCount)
      }
    })
    at.forEach((n) => gl.disableVertexAttribArray(n))

    // Fire, the passing spark, the orbit
    air.use()
    bindAir()
    const tint = (name: string, v: Vec) => gl.uniform3f(air.u(name), v[0], v[1], v[2])
    gl.uniform1f(air.u('uMode'), 2)
    gl.uniform1f(air.u('uWake'), clamp(walkers[1].form * 2 - 1) * (0.5 + 0.5 * walkers[1].lit))
    tint('uFrom', lampOf(1))
    gl.drawArrays(gl.POINTS, 0, 230)
    if (travel < 1 && before !== active) {
      gl.uniform1f(air.u('uMode'), 3)
      gl.uniform1f(air.u('uTravel'), travel)
      tint('uFrom', lampOf(before)); tint('uTo', lampOf(active))
      tint('uTint', walkers[before].stage.light); tint('uTint2', walkers[active].stage.light)
      gl.drawArrays(gl.POINTS, 0, 260)
    }
    const end = walkers[LAST]
    gl.uniform1f(air.u('uMode'), 4)
    gl.uniform1f(air.u('uTravel'), clamp(end.form * 2 - 1) * (0.45 + 0.55 * end.lit))
    tint('uTo', [end.stage.x, 1.02, 0])
    gl.drawArrays(gl.POINTS, 0, 2600)
    gl.disableVertexAttribArray(a4)
  }

  const place = () => onPlace(STAGES.map((s) => view.w / 2 + (s.x - cameraX + (s === STAGES[2] ? 0.36 : 0)) * view.scale), follows())

  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight
    if (!w || !h) return
    const { floor, room } = layout()
    const ratio = Math.min(window.devicePixelRatio || 1, small ? 2 : 1.75) * (quality < 0.8 ? 0.8 : 1)
    canvas.width = Math.round(w * ratio)
    canvas.height = Math.round(h * ratio)
    // As large as the room above allows; if the whole line then no longer fits, the camera follows.
    const wide = w / SPAN
    const tall = room / 2.24 // the torch and the windows need the headroom
    const scale = wide > 130 ? Math.min(wide, tall) : tall
    view = { w, h, ratio, scale, floor, span: w / scale }
    if (still || age === 0 || !follows()) cameraX = cameraGoal()
    place()
    if (still || !frame) draw()
  }

  const go = (stage: number, hold: number) => {
    before = active
    active = stage
    travel = before === stage ? 1 : 0
    dwell = hold
    onStage(stage)
  }

  let frame = 0
  let last = 0
  let visible = false
  let slow = 0
  let frames = 0
  const tick = (now: number) => {
    const gap = (now - last) / 1000
    const dt = Math.min(gap, 0.05)
    last = now
    frames++
    // If this device can't keep up, draw fewer points rather than drop frames.
    if (frames > 90 && quality > 0.45) {
      slow = slow * 0.97 + (gap > 0.0215 ? 0.03 : 0)
      if (slow > 0.4) { quality = Math.max(0.45, quality * 0.8); slow = 0; frames = 0; resize() }
    }
    if (playing) { time += dt; age += dt }
    walkers.forEach((w, i) => {
      w.form = clamp((age - 0.15 - i * 0.24) / 1.5)
      const rest = follows() ? 0.3 : i === LAST ? 0.72 : 0.42
      w.lit = toward(w.lit, i === active && travel > 0.75 ? 1 : rest, 4.5, dt)
    })
    if (playing && age > 1.7) {
      travel = Math.min(1, travel + dt / 0.85)
      dwell += dt
      const hold = active === LAST ? 5.5 : follows() ? 2.5 : first ? 1.25 : 2.4
      if (dwell > hold) { if (active === LAST) first = false; go((active + 1) % COUNT, 0) }
    } else if (!playing) travel = Math.min(1, travel + dt / 0.85)
    const goal = cameraGoal()
    if (Math.abs(goal - cameraX) > 0.0005) { cameraX = toward(cameraX, goal, 2.6, dt); if (follows()) place() }
    turn = toward(turn, pointer.turn, 3, dt)
    pointer.power = toward(pointer.power, pointer.want, 6, dt)
    const box = canvas.getBoundingClientRect()
    leave = clamp((-box.top / box.height - 0.12) / 0.62)
    draw()
    frame = requestAnimationFrame(tick)
  }
  const run = () => {
    cancelAnimationFrame(frame)
    frame = 0
    if (!visible || document.hidden) return
    if (still) { draw(); return }
    last = performance.now()
    frame = requestAnimationFrame(tick)
  }

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    const box = canvas.getBoundingClientRect()
    pointer.x = e.clientX - box.left
    pointer.y = e.clientY - box.top
    pointer.want = pointer.y > 0 && pointer.y < box.height ? 1 : 0
    pointer.turn = (pointer.x / box.width - 0.5) * 0.14
  }
  const onLeave = () => { pointer.want = 0; pointer.turn = 0 }
  const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run() })
  const size = new ResizeObserver(resize)
  if (still) walkers.forEach((w, i) => { w.form = 1; w.lit = i === LAST ? 1 : 0.8 })
  else {
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
  }
  document.addEventListener('visibilitychange', run)
  seen.observe(canvas)
  size.observe(canvas)
  onStage(active)

  return {
    show: (stage) => {
      go(stage, -3.5)
      first = false
      if (still) { walkers.forEach((w, i) => { w.lit = i === stage ? 1 : 0.6 }); travel = 1; cameraX = cameraGoal(); place(); draw() }
    },
    play: (on) => { playing = on },
    resize,
    destroy: () => {
      cancelAnimationFrame(frame)
      seen.disconnect()
      size.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('visibilitychange', run)
      walkers.forEach((w) => { gl.deleteBuffer(w.points); if (w.lines) gl.deleteBuffer(w.lines) })
      gl.deleteBuffer(air4)
      gl.deleteBuffer(quad)
      layers.forEach((l) => gl.deleteBuffer(l.buffer))
      programs.forEach((p) => p.free())
    },
  }
}
