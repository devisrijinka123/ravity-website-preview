import * as T from 'three'
import { makeCar } from './car.mjs'

// The platform shows the same sampled Swift as the connected app.
export function vehicleView(canvas, capture = false) {
  const gl = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: capture,
  })
  gl.setClearColor(0, 0)
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(21, 1, 0.06, 95)
  const car = makeCar(T)
  car.update(0, 0, 1)
  const skin = new T.MeshBasicMaterial({ colorWrite: false, side: T.DoubleSide })
  const pulse = { value: 3 }
  const cloud = new T.ShaderMaterial({
    uniforms: { pulse, pixels: { value: 900 } },
    transparent: true,
    depthWrite: false,
    vertexShader: `
    uniform float pixels,pulse;
    attribute vec3 sampleStyle;
    varying vec4 tint;
    void main(){
       vec4 v=modelViewMatrix*vec4(position,1.);
       float scale=pixels*projectionMatrix[1][1]/max(.05,-v.z);
       float ring=exp(-abs((modelMatrix*vec4(position,1.)).x-pulse)*9.);
       v.xyz-=normalize(v.xyz)*.045;
       gl_Position=projectionMatrix*v;
       gl_PointSize=clamp(.0057*scale*sampleStyle.z*(1.+.46*ring),1.38,6.1);
       vec3 base=mix(vec3(.832,.892,.921),vec3(1.,.298,.186),sampleStyle.y);
       tint=vec4(mix(base,vec3(1.),ring*.55),(.27+1.13*sampleStyle.x)*(.86+ring));
    }`,
    fragmentShader: `
      varying vec4 tint;
      void main(){
        vec2 uv=gl_PointCoord*2.-1.;
        gl_FragColor=vec4(tint.rgb,tint.a*(1.-smoothstep(.16,1.,dot(uv,uv))));
      }`,
  })
  car.group.traverse((o) => {
    if (o.isMesh) o.material = skin
    if (o.isPoints) {
      if (o.geometry.attributes.sampleStyle) o.material = cloud
      else o.visible = false
    }
  })
  scene.add(car.group)
  return (yaw = 0.94, elev = 0.285, scan = 3) => {
    const width = canvas.clientWidth,
      height = canvas.clientHeight
    if (width < 4 || height < 4) return
    const ratio = Math.min(2.25, Math.max(1.65, devicePixelRatio || 1), 1790 / width, 1360 / height)
    const w = Math.round(width * ratio),
      h = Math.round(height * ratio)
    if (canvas.width !== w || canvas.height !== h) gl.setSize(w, h, false)
    const aspect = w / h
    camera.aspect = aspect
    const r = Math.max((4.3 + 0.28 * Math.abs(Math.cos(yaw))) / (aspect * 0.338), 8)
    const aim = 0.73
    camera.position.set(
      -r * Math.cos(yaw) * Math.cos(elev),
      aim + r * Math.sin(elev),
      -r * Math.sin(yaw) * Math.cos(elev),
    )
    camera.lookAt(0, aim, 0)
    camera.setViewOffset(w, h, 0, h * 0.023, w, h)
    camera.updateProjectionMatrix()
    cloud.uniforms.pixels.value = h
    pulse.value = scan
    gl.render(scene, camera)
  }
}

export function watchVehicle(canvas) {
  if (!canvas) return
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let draw,
    raf,
    visible = false,
    lost = false,
    then = 0,
    elapsed = 0
  let az = 0.982,
    el = 0.303,
    x = az,
    y = el,
    drag
  function schedule() {
    if (!raf && visible && !lost && !document.hidden) raf = requestAnimationFrame(frame)
  }
  function frame(now) {
    raf = 0
    if (!visible || lost || document.hidden) return
    if (!draw) {
      try {
        draw = vehicleView(canvas)
      } catch {
        lost = true
        return
      }
    }
    let dt = then ? Math.min(50, now - then) : 16
    then = now
    elapsed = reduced.matches ? 2400 : Math.min(2400, elapsed + dt)
    const ease = reduced.matches ? 1 : 1 - Math.exp(-dt * 0.018)
    az += (x - az) * ease
    el += (y - el) * ease
    const progress = elapsed / 2400
    draw(az + 0.27 * (1 - progress) ** 3, el + 0.04 * (1 - progress), 2.65 - progress * 5.3)
    if (canvas.style.backgroundImage !== 'none') canvas.style.backgroundImage = 'none'
    if (elapsed < 2400 || Math.abs(az - x) > 0.0004 || Math.abs(el - y) > 0.001) schedule()
  }
  canvas.style.touchAction = 'pan-y pinch-zoom'
  canvas.addEventListener('keydown', (event) => {
    if (!['ArrowRight', 'ArrowLeft', 'Home'].includes(event.key)) return
    event.preventDefault()
    if (event.key === 'Home') {
      x = 0.982
      y = 0.303
    } else x += event.key === 'ArrowRight' ? 0.269 : -0.269
    schedule()
  })
  canvas.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary || e.button !== 0) return
    canvas.setPointerCapture(e.pointerId)
    drag = { i: e.pointerId, x: e.clientX, y: e.clientY, az: x, el: y }
  })
  canvas.addEventListener('pointermove', (e) => {
    if (!drag || drag.i !== e.pointerId) return
    x = drag.az + ((e.clientX - drag.x) * 5.8) / canvas.clientWidth
    y = Math.min(0.82, Math.max(0.005, drag.el + ((e.clientY - drag.y) * 1.14) / canvas.clientHeight))
    schedule()
  })
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'])
    canvas.addEventListener(type, () => {
      drag = null
    })
  canvas.addEventListener('webglcontextlost', () => {
    lost = true
    canvas.style.backgroundImage = ''
  })
  document.addEventListener('visibilitychange', schedule)
  new ResizeObserver(schedule).observe(canvas)
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    schedule()
  }).observe(canvas)
}
