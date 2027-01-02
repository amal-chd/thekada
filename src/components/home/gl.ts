/**
 * Resolves once the browser has finished building these WebGL programs. Asking for the
 * result sooner would freeze the page while it waits, for up to a second on a first visit.
 */
export function compiled(gl: WebGLRenderingContext, programs: WebGLProgram[]) {
  const parallel = gl.getExtension('KHR_parallel_shader_compile')
  return new Promise<void>((resolve) => {
    const check = () => {
      if (!parallel || gl.isContextLost() || programs.every((p) => gl.getProgramParameter(p, parallel.COMPLETION_STATUS_KHR))) resolve()
      else setTimeout(check, 16)
    }
    check()
  })
}
