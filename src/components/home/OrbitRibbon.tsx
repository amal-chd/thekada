import { useEffect, useRef } from 'react'
import { compiled } from './gl'
import { DEPTH, LEAN } from './orbit'

/**
 * The orbit from the KadaVerse logo, drawn as a slow ribbon of light threads.
 *
 * Plain WebGL, no library. Its size and place come from the [data-orbit] element beside
 * it (width = half-width, height = half-height, top left = centre). It only draws while on screen, holds still for visitors who ask for less motion, and
 * where WebGL is missing the section simply keeps its plain colour.
 */

const COLUMNS = 300
const ROWS = 20

const VERTEX = `
attribute vec2 a;
uniform float t;
uniform vec2 size;
uniform vec2 orbit;
uniform vec2 centre;
varying float vU;
varying float vV;
varying float vNear;
varying float vFace;
const float TAU = 6.2831853;
void main() {
  float q = a.x * TAU;
  float v = a.y;
  // One full turn of twist per lap, so the ends always meet.
  float twist = q + .55 * sin(q * 2. + t * .22) + t * .10;
  float wide = .15 + .06 * sin(q * 3. - t * .18) + .03 * sin(q * 2. + t * .13);
  vec3 outward = vec3(sin(q), 0., cos(q));
  vec3 p = outward + (outward * cos(twist) + vec3(0., 1., 0.) * sin(twist)) * v * wide;
  p.y += .04 * sin(q * 2. - t * .25);
  float depth = 1. / (1. - ${DEPTH} * p.z);
  vec2 px = vec2(p.x * orbit.x, -p.z * orbit.y + (p.y * .8 + p.x * ${LEAN}) * orbit.x) * depth;
  gl_Position = vec4((px + centre) / (size * .5), 0., 1.);
  vU = a.x;
  vV = v;
  vNear = p.z * .5 + .5;
  vFace = abs(sin(twist));
}`

const FRAGMENT = `
precision highp float;
uniform float t;
uniform float power;
varying float vU;
varying float vV;
varying float vNear;
varying float vFace;
const float TAU = 6.2831853;
void main() {
  float q = vU * TAU;
  float near = clamp(vNear, 0., 1.);
  float thread = .5 + .5 * sin(vV * 46. + sin(q * 2. + t * .2) * 5.);
  thread = pow(thread, 2.2);
  float sheen = pow(.5 + .5 * sin(q * 2. - t * .35 + vV * 1.6), 3.);
  vec3 deep = vec3(.36, .55, 1.);
  vec3 sky = vec3(.66, .82, 1.);
  vec3 ember = vec3(1., .66, .42);
  vec3 c = mix(deep, sky, near);
  c = mix(c, vec3(1.), sheen * .75 * near);
  float warm = smoothstep(.55, 1., .5 + .5 * sin(q - t * .16 + vV)) * smoothstep(.25, .8, near);
  c = mix(c, ember, warm * .72);
  float edge = smoothstep(1., .55, abs(vV));
  float body = .14 + .62 * thread + .40 * sheen;
  // Faint where it passes behind the headline, bright where it comes forward.
  float alpha = edge * body * mix(.30, 1., near) * mix(.55, 1., vFace) * power;
  gl_FragColor = vec4(c * alpha, alpha);
}`

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  return shader
}

/** Columns are drawn far to near, so the front of the orbit lands over the back. */
function buildMesh() {
  const columns = Array.from({ length: COLUMNS }, (_, i) => i)
    .sort((a, b) => Math.cos(((a + 0.5) / COLUMNS) * Math.PI * 2) - Math.cos(((b + 0.5) / COLUMNS) * Math.PI * 2))
  const data = new Float32Array(COLUMNS * ROWS * 12)
  let n = 0
  for (const c of columns) {
    const u0 = c / COLUMNS
    const u1 = (c + 1) / COLUMNS
    for (let r = 0; r < ROWS; r++) {
      const v0 = (r / ROWS) * 2 - 1
      const v1 = ((r + 1) / ROWS) * 2 - 1
      data.set([u0, v0, u1, v0, u0, v1, u0, v1, u1, v0, u1, v1], n)
      n += 12
    }
  }
  return data
}

/** Draws the ribbon while it is on screen. Resolves to the function that stops it. */
async function start(canvas: HTMLCanvasElement, power: number): Promise<(() => void) | undefined> {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: 'low-power' })
  if (!gl) return

  const vs = compile(gl, gl.VERTEX_SHADER, VERTEX)
  const fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT)
  const program = gl.createProgram()
  if (!vs || !fs || !program) return
  gl.attachShader(program, vs)
  gl.attachShader(program, fs)
  gl.linkProgram(program)
  await compiled(gl, [program])
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return
  gl.useProgram(program)

  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, buildMesh(), gl.STATIC_DRAW)
  const a = gl.getAttribLocation(program, 'a')
  gl.enableVertexAttribArray(a)
  gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0)
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
  gl.clearColor(0, 0, 0, 0)

  const at = (name: string) => gl.getUniformLocation(program, name)
  const u = { t: at('t'), size: at('size'), orbit: at('orbit'), centre: at('centre'), power: at('power') }
  const still = window.matchMedia('(prefers-reduced-motion: reduce)')
  let frame = 0
  let visible = false
  let clock = 14
  let last = 0
  const guide = canvas.parentElement?.querySelector<HTMLElement>('[data-orbit]')
  let shape = { w: 600, h: 220, x: 0, y: 0 }

  const draw = () => {
    const { clientWidth: w, clientHeight: h } = canvas
    if (!w || !h) return
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.uniform1f(u.t, clock)
    gl.uniform2f(u.size, w, h)
    gl.uniform2f(u.orbit, shape.w, shape.h)
    gl.uniform2f(u.centre, shape.x, shape.y)
    gl.uniform1f(u.power, power)
    gl.drawArrays(gl.TRIANGLES, 0, COLUMNS * ROWS * 6)
  }
  const loop = (now: number) => {
    clock += Math.min((now - last) / 1000, 0.05)
    last = now
    draw()
    frame = requestAnimationFrame(loop)
  }
  const update = () => {
    cancelAnimationFrame(frame)
    if (!visible) return
    if (still.matches) { draw(); return }
    last = performance.now()
    frame = requestAnimationFrame(loop)
  }
  const resize = new ResizeObserver(() => {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.75)
    canvas.width = Math.round(canvas.clientWidth * ratio)
    canvas.height = Math.round(canvas.clientHeight * ratio)
    if (guide) shape = { w: guide.offsetWidth, h: guide.offsetHeight, x: guide.offsetLeft - canvas.clientWidth / 2, y: canvas.clientHeight / 2 - guide.offsetTop }
    draw()
  })
  const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update() })
  resize.observe(canvas)
  seen.observe(canvas)
  still.addEventListener('change', update)

  return () => {
    cancelAnimationFrame(frame)
    resize.disconnect()
    seen.disconnect()
    still.removeEventListener('change', update)
    gl.deleteBuffer(buffer)
    gl.deleteProgram(program)
    gl.deleteShader(vs)
    gl.deleteShader(fs)
  }
}

export default function OrbitRibbon({ className = '', power = 1 }: { className?: string; power?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    // Nothing is built until the ribbon is nearly on screen.
    let stop: (() => void) | undefined
    let gone = false
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      near.disconnect()
      start(canvas, power).then((end) => { if (gone) end?.(); else stop = end })
    }, { rootMargin: '900px' })
    near.observe(canvas)
    return () => { gone = true; near.disconnect(); stop?.() }
  }, [power])

  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute ${className}`} />
}
