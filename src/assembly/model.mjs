import * as T from 'three'

// A rotor in units of its outside radius. The wheel axis is local +Z.
// Bake the fixed pieces of each moving group into one indexed mesh.
const { sin, cos, sqrt, min, max, hypot, PI } = Math
const tau = 2 * PI
const mix = (a, b, t) => a + (b - a) * t

// Base reflectance, roughness, metalness, and direction of the tool marks.
const steel = [0xc5c9c9, 0.29, 0.93, 0.48]
const track = [0xb1b2ad, 0.325, 0.97, 1]
const edge = [0xe0e4e4, 0.2, 0.98, 0.19]
const satin = [0x8b9090, 0.325, 0.905, 0.52]
const iron = [0x515552, 0.52, 0.68, 0.23]
const graphite = [0x383c3c, 0.33, 0.79, 0.26]
const enamel = [0xf23910, 0.28, 0.19, 0]
const lacquer = [0xc62b0b, 0.24, 0.23, 0]
const black = [0x17191a, 0.56, 0.29, 0]
const recess = [0x090b0c, 0.8, 0.08, 0]
const chrome = [0xdbe0de, 0.155, 0.98, 0]
const brass = [0x9d8056, 0.39, 0.88, 0.26]
const race = [0x747a79, 0.26, 0.96, 0.64]
const bolt = [0x797b7b, 0.26, 0.91, 0.31]

function parts() {
  const positions = [],
    normals = [],
    indices = [],
    alloys = [],
    finishes = []
  const color = new T.Color()
  const add = (x, y, z, nx, ny, nz, mat) => {
    positions.push(x, y, z)
    normals.push(nx, ny, nz)
    color.setHex(mat[0])
    alloys.push(color.r, color.g, color.b)
    finishes.push(mat[1], mat[2], mat[3])
  }
  const quad = (a, b, c, d) => indices.push(a, b, c, a, c, d)

  // A closed radial section with hard shoulders and separate chamfers.
  function turn(mat, path, n = 84, x = 0, y = 0, phase = 0) {
    for (let k = 0; k < path.length; k++) {
      const [r0, z0] = path[k],
        [r1, z1] = path[(k + 1) % path.length]
      const len = hypot(r1 - r0, z1 - z0)
      if (len < 1e-7) continue
      const radial = (z1 - z0) / len,
        axial = (r0 - r1) / len
      const start = positions.length / 3
      for (let i = 0; i < n; i++) {
        const a = phase + (i * tau) / n,
          c = cos(a),
          s = sin(a)
        add(x + c * r0, y + s * r0, z0, c * radial, s * radial, axial, mat)
        add(x + c * r1, y + s * r1, z1, c * radial, s * radial, axial, mat)
        const v = start + 2 * i,
          w = start + 2 * ((i + 1) % n)
        quad(v, w, w + 1, v + 1)
      }
    }
  }
  function ring(mat, ri, ro, z0, z1, bevel = 0.003, n = 64, x = 0, y = 0) {
    const b = min(bevel, (ro - ri) * 0.46, (z1 - z0) * 0.46)
    turn(
      mat,
      [
        [ri + b, z0],
        [ro - b, z0],
        [ro, z0 + b],
        [ro, z1 - b],
        [ro - b, z1],
        [ri + b, z1],
        [ri, z1 - b],
        [ri, z0 + b],
      ],
      n,
      x,
      y,
    )
  }

  function stamp(g, mat, z = 0, phase = 0, x = 0, y = 0) {
    const offset = positions.length / 3
    const p = g.getAttribute('position'),
      r = g.getAttribute('normal')
    const c = cos(phase),
      s = sin(phase)
    for (let i = 0; i < p.count; i++) {
      add(
        x + c * p.getX(i) - s * p.getY(i),
        y + s * p.getX(i) + c * p.getY(i),
        z + p.getZ(i),
        c * r.getX(i) - s * r.getY(i),
        s * r.getX(i) + c * r.getY(i),
        r.getZ(i),
        mat,
      )
    }
    if (g.index) {
      for (const i of g.index.array) indices.push(offset + i)
    } else {
      for (let i = 0; i < p.count; i++) indices.push(offset + i)
    }
  }
  function slab(mat, shape, z0, z1, b = 0.002, segments = 1, phase = 0, x = 0, y = 0) {
    const g = new T.ExtrudeGeometry(shape, {
      depth: z1 - z0 - 2 * b,
      bevelEnabled: !!b,
      bevelSegments: segments,
      bevelSize: b,
      bevelThickness: b,
      curveSegments: 4,
    })
    stamp(g, mat, z0 + b, phase, x, y)
    g.dispose()
  }

  // The raised thread is a helical ridge, with a crest and tapered runout.
  function thread(mat, x, y, radius, z0, z1, pitch, rise, n = 20) {
    const m = Math.round(((z1 - z0) * n) / pitch),
      start = positions.length / 3
    for (let i = 0; i <= m; i++) {
      const t = (tau * i) / n,
        z = z0 + ((z1 - z0) * i) / m,
        c = cos(t),
        s = sin(t)
      const height = rise * min(1, i / n, (m - i) / n)
      for (const [f, h, tilt] of [
        [-0.48, 0, -0.77],
        [-0.09, 1, -0.32],
        [0.09, 1, 0.32],
        [0.48, 0, 0.77],
      ]) {
        const r = radius + h * height
        add(x + c * r, y + s * r, z + f * pitch, c * cos(tilt), s * cos(tilt), sin(tilt), mat)
      }
      if (i < m) {
        const b = start + 4 * i
        for (let j = b; j < b + 3; j++) quad(j, j + 4, j + 5, j + 1)
      }
    }
  }

  function cap(x, y, z, r, phase, mat = steel) {
    ring(graphite, 0.42 * r, r * 1.19, z - 0.085 * r, z + 0.12 * r, 0.05 * r, 22, x, y)
    ring(mat, 0.51 * r, r, z + 0.105 * r, z + 0.955 * r, 0.09 * r, 21, x, y)
    const rim = circle(r * 0.919, 21)
    rim.holes.push(circle(0.518 * r, 6))
    slab(mat, rim, z + 0.94 * r, z + r, r * 0.021, 1, phase, x, y)
    const inner = circle(0.506 * r, 6)
    slab(recess, inner, z + 0.54 * r, z + 0.799 * r, r * 0.015, 1, phase, x, y)
  }
  function geometry() {
    const g = new T.BufferGeometry()
    for (const [key, arr] of [
      ['position', positions],
      ['normal', normals],
      ['alloy', alloys],
      ['finish', finishes],
    ])
      g.setAttribute(key, new T.Float32BufferAttribute(arr, 3))
    g.setIndex(indices)
    g.computeBoundingSphere()
    return g
  }
  return { turn, ring, slab, stamp, cap, thread, geometry }
}

function circle(r, n, x = 0, y = 0) {
  const p = new T.Shape()
  for (let i = 0; i < n; i++) {
    const a = (tau * i) / n
    p[i ? 'lineTo' : 'moveTo'](x + r * cos(a), y + r * sin(a))
  }
  p.closePath()
  return p
}

function sector(ri, ro, a, b, round = 0, n = 16) {
  const p = new T.Shape()
  const point = (r, t) => p.lineTo(r * cos(t), r * sin(t))
  const corner = (r, t, r1, t1) => p.quadraticCurveTo(r * cos(t), r * sin(t), r1 * cos(t1), r1 * sin(t1))
  const di = round / ri,
    do_ = round / ro
  p.moveTo((ri + round) * cos(a), (ri + round) * sin(a))
  point(ro - round, a)
  if (round) corner(ro, a, ro, a + do_)
  for (let i = 1; i <= n; i++) point(ro, mix(a + do_, b - do_, i / n))
  if (round) corner(ro, b, ro - round, b)
  point(ri + round, b)
  if (round) corner(ri, b, ri, b - di)
  for (let i = 1; i <= n; i++) point(ri, mix(b - di, a + di, i / n))
  if (round) corner(ri, a, ri + round, a)
  p.closePath()
  return p
}
function radial(n, fn, phase = 0) {
  for (let i = 0; i < n; i++) {
    const t = phase + (i * tau) / n
    fn(t, cos(t), sin(t), i)
  }
}
function flange(outer, inner, count, radius, hole, phase = 0) {
  const s = circle(outer, 96)
  s.holes.push(circle(inner, 80))
  radial(count, (_, c, sn) => s.holes.push(circle(hole, 24, c * radius, sn * radius)), phase)
  return s
}
function bearing(b, ri, ro, depth, count) {
  const r = (ri + ro) * 0.5,
    w = (ro - ri) * 0.5
  b.ring(graphite, ri + 0.001, ro - 0.001, 0, depth * 0.84, 0.004)
  b.ring(race, ri, ri + w * 0.372, -0.003, depth, 0.004)
  b.ring(race, ro - w * 0.37, ro, -0.003, depth, 0.004)
  b.ring(edge, ro - w * 0.192, ro - w * 0.06, depth - 0.001, depth + 0.002, 0.0007)
  b.ring(edge, ri + w * 0.077, ri + w * 0.21, depth - 0.001, depth + 0.002, 0.0007)
  b.ring(black, ri + 0.34 * w, ro - 0.34 * w, depth * 0.62, depth - w * 0.56, 0.001)
  b.ring(recess, r - 0.63 * w, r + 0.63 * w, depth - w * 0.41, depth - w * 0.31, 0.001)
  b.ring(brass, r - 0.58 * w, r - 0.49 * w, depth - w * 0.41, depth - w * 0.112, 0.0007)
  b.ring(brass, r + 0.49 * w, r + 0.58 * w, depth - w * 0.41, depth - w * 0.112, 0.0007)
  const ball = new T.SphereGeometry(0.462 * w, 14, 9)
  radial(count, (a, c, s) => b.stamp(ball, chrome, depth - 0.281 * w, 0, c * r, s * r))
  ball.dispose()
  b.ring(black, ro - 0.001, ro + 0.0003, depth * 0.345, depth * 0.526, 0.0004)
  b.ring(edge, ro - 0.001, ro + 0.0008, depth * 0.246, depth * 0.285, 0.0004)
}

function rotor(b) {
  // The iron friction faces have radial drillings and swept grooves.
  const s = circle(0.993, 160)
  s.holes.push(circle(0.481, 100))
  radial(16, (a) => {
    for (let j = 0; j < 3; j++) {
      const r = 0.638 + j * 0.13,
        t = a + 0.059 * j
      s.holes.push(circle(0.0216, 11, r * cos(t), r * sin(t)))
    }
    const slot = new T.Path()
    const at = (u, v) => {
      const r = 0.583 + u * 0.352,
        t = a + 0.128 + 0.18 * u + 0.064 * u * u + (v * 0.0105) / r
      return new T.Vector2(r * cos(t), r * sin(t))
    }
    const first = at(0, 1)
    slot.moveTo(first.x, first.y)
    for (let i = 1; i <= 7; i++) {
      const p = at(i / 7, 1)
      slot.lineTo(p.x, p.y)
    }
    for (let i = 7; i >= 0; i--) {
      const p = at(i / 7, -1)
      slot.lineTo(p.x, p.y)
    }
    slot.closePath()
    s.holes.push(slot)
  })
  const face = new T.ExtrudeGeometry(s, {
    depth: 0.032,
    bevelEnabled: true,
    bevelSegments: 1,
    bevelSize: 0.0029,
    bevelThickness: 0.0029,
  })
  b.stamp(face, track, 0.032)
  b.stamp(face, track, -0.064)
  face.dispose()
  // Individual cooling vanes connect the two faces.
  const vane = new T.Shape()
  vane.moveTo(0.487, -0.017)
  vane.quadraticCurveTo(0.75, -0.049, 0.967, 0.032)
  vane.lineTo(0.967, 0.065)
  vane.quadraticCurveTo(0.75, -0.016, 0.487, 0.018)
  vane.closePath()
  const vg = new T.ExtrudeGeometry(vane, { depth: 0.066, bevelEnabled: false, curveSegments: 5 })
  radial(56, (a) => b.stamp(vg, iron, -0.033, a))
  vg.dispose()
  b.ring(graphite, 0.46, 0.508, -0.062, 0.062, 0.003, 128)
  b.ring(satin, 0.491, 0.568, -0.07, 0.07, 0.004, 140)
  b.ring(iron, 0.495, 0.558, 0.069, 0.074, 0.002, 124)
  b.ring(edge, 0.548, 0.554, 0.073, 0.075, 0.0005, 140)
  b.ring(steel, 0.951, 0.98, 0.066, 0.0677, 0.00054, 158)
  b.ring(iron, 0.962, 0.9636, 0.067, 0.0684, 0.00025, 158)
  b.turn(
    satin,
    [
      [0.41, -0.059],
      [0.51, -0.059],
      [0.534, -0.048],
      [0.534, 0.082],
      [0.449, 0.154],
      [0.441, 0.156],
      [0.42, 0.155],
      [0.41, 0.132],
    ],
    124,
  )
  b.ring(edge, 0.508, 0.533, 0.076, 0.085, 0.003, 126)
  b.ring(graphite, 0.439, 0.456, 0.135, 0.149, 0.002, 126)
  const mount = flange(0.435, 0.204, 5, 0.326, 0.046)
  b.slab(steel, mount, -0.052, 0.17, 0.004)
  b.ring(edge, 0.422, 0.435, 0.166, 0.172, 0.002, 116)
  b.ring(graphite, 0.414, 0.418, 0.168, 0.171, 0.0005, 116)
  b.ring(graphite, 0.209, 0.221, 0.168, 0.172, 0.001, 88)
  radial(5, (_, c, sn) => b.ring(graphite, 0.04, 0.046, 0.166, 0.171, 0.001, 24, 0.326 * c, 0.326 * sn))
}
function axle(b) {
  b.turn(
    steel,
    [
      [0.03, -0.69],
      [0.114, -0.69],
      [0.129, -0.677],
      [0.129, -0.191],
      [0.161, -0.159],
      [0.161, -0.118],
      [0.218, -0.098],
      [0.233, -0.084],
      [0.233, 0.006],
      [0.144, 0.014],
      [0.144, 0.04],
      [0.03, 0.04],
    ],
    78,
  )
  b.thread(satin, 0, 0, 0.1285, -0.67, -0.375, 0.021, 0.0078, 32)
  b.ring(graphite, 0.096, 0.13, -0.369, -0.356, 0.0014)
  b.ring(satin, 0.179, 0.251, -0.082, -0.036, 0.006)
  b.ring(edge, 0.121, 0.173, -0.14, -0.12, 0.004)
  b.ring(black, 0, 0.115, -0.658, -0.641, 0.003, 32)
}
function carrier(b) {
  b.ring(graphite, 0.145, 0.356, -0.24, -0.034, 0.013, 96)
  b.ring(satin, 0.147, 0.383, -0.037, 0.044, 0.008, 92)
  b.ring(iron, 0.152, 0.361, -0.258, -0.224, 0.006)
  b.ring(edge, 0.152, 0.312, -0.274, -0.255, 0.004)
  b.ring(race, 0.135, 0.213, 0.035, 0.167, 0.006, 68)
  b.ring(edge, 0.125, 0.209, 0.158, 0.184, 0.003, 68)
  b.ring(graphite, 0.09, 0.136, 0.148, 0.17)
  b.ring(black, 0.368, 0.381, -0.006, 0.002, 0.001)
  radial(8, (a, c, s) => b.cap(0.294 * c, 0.294 * s, 0.045, 0.026, a))
}
function hub(b) {
  const plate = flange(0.413, 0.208, 5, 0.326, 0.046)
  b.slab(satin, plate, 0, 0.094, 0.006, 2)
  b.ring(steel, 0.21, 0.278, 0.087, 0.15, 0.006)
  b.ring(edge, 0.207, 0.272, 0.148, 0.16, 0.003)
  b.ring(edge, 0.394, 0.41, 0.092, 0.097, 0.001)
  b.ring(iron, 0.382, 0.39, 0.093, 0.096, 0.0006)
  b.ring(black, 0.211, 0.239, 0.16, 0.165, 0.002)
  b.ring(graphite, 0.245, 0.25, 0.159, 0.162, 0.001)
  radial(5, (_, c, s) => b.ring(graphite, 0.044, 0.056, 0.093, 0.097, 0.001, 28, c * 0.326, s * 0.326))
}
function bolts(b) {
  radial(5, (a, c, s) => {
    const x = c * 0.326,
      y = s * 0.326
    b.ring(bolt, 0, 0.0355, -0.356, 0.031, 0.004, 24, x, y)
    b.thread(bolt, x, y, 0.0349, -0.344, -0.152, 0.015, 0.0055, 18)
    b.ring(bolt, 0.019, 0.048, -0.022, 0.006, 0.002, 32, x, y)
    b.cap(x, y, 0.006, 0.062, a + 0.137)
    b.ring(edge, 0.061, 0.0625, 0.02, 0.038, 0.0005, 24, x, y)
  })
}

function caliper(b) {
  // A cast bridge around the pads. Local zero is the centreline of the bridge.
  for (const side of [-1, 1]) {
    const rear = side < 0
    b.slab(
      black,
      sector(0.621, 0.979, -0.535, 0.535, 0.028, 28),
      rear ? -0.111 : 0.068,
      rear ? -0.068 : 0.111,
      0.004,
    )
    b.slab(
      iron,
      sector(0.595, 0.979, -0.548, 0.548, 0.048, 28),
      rear ? -0.123 : 0.103,
      rear ? -0.103 : 0.123,
      0.004,
    )
    b.slab(
      lacquer,
      sector(0.594, 1.078, -0.568, 0.568, 0.064, 30),
      rear ? -0.222 : 0.122,
      rear ? -0.122 : 0.222,
      0.024,
      4,
    )
    b.slab(
      enamel,
      sector(0.637, 1.034, -0.525, 0.525, 0.051, 36),
      rear ? -0.256 : 0.201,
      rear ? -0.201 : 0.256,
      0.015,
      4,
    )
    b.slab(
      lacquer,
      sector(0.684, 1.002, -0.492, 0.492, 0.042, 30),
      rear ? -0.261 : 0.246,
      rear ? -0.246 : 0.261,
      0.004,
    )
    for (let i = -2; i <= 2; i++) {
      const t = 0.092 * i
      b.slab(
        lacquer,
        sector(0.701, 0.963, t - 0.025, t + 0.025, 0.008, 4),
        rear ? -0.27 : 0.24,
        rear ? -0.24 : 0.27,
        0.005,
        2,
      )
      b.slab(
        graphite,
        sector(0.739, 0.932, t - 0.01, t + 0.01, 0.005, 4),
        rear ? -0.271 : 0.269,
        rear ? -0.269 : 0.271,
        0.0006,
      )
    }
  }
  for (const a of [-0.39, 0.39]) {
    const x = 0.819 * cos(a),
      y = 0.819 * sin(a)
    b.ring(black, 0.04, 0.081, 0.252, 0.27, 0.004, 36, x, y)
    b.ring(edge, 0.04, 0.07, 0.268, 0.278, 0.003, 36, x, y)
    b.cap(x, y, 0.277, 0.045, a)
    b.ring(iron, 0.041, 0.086, -0.277, -0.257, 0.004, 36, x, y)
    b.slab(enamel, sector(1.015, 1.102, a - 0.126, a + 0.126, 0.026, 10), -0.212, 0.212, 0.018, 3)
  }
  b.slab(lacquer, sector(1.013, 1.091, -0.195, 0.195, 0.021, 16), -0.2, 0.2, 0.012, 2)
  b.slab(enamel, sector(1.055, 1.119, -0.092, 0.092, 0.011, 6), -0.195, 0.195, 0.009, 2)
  b.slab(steel, sector(1.081, 1.096, -0.487, 0.487, 0.004, 30), -0.111, -0.081, 0.004)
  b.slab(steel, sector(1.081, 1.096, -0.487, 0.487, 0.004, 30), 0.081, 0.111, 0.004)
}

const vertexShader = `
  attribute vec3 alloy;
  attribute vec3 finish;
  varying vec3 base,params,N,axisV,axisN;
  #ifdef SPIN_SOCKETS
    uniform float turns;
  #endif
  void main(){
    base=alloy;
    params=finish;
    axisV=position;
    axisN=normal;
    #ifdef SPIN_SOCKETS
      // Each bolt turns around its own shank in addition to the wheel rotation.
      float axisAngle=floor(atan(position.y,position.x)/1.25663706+.5)*1.25663706;
      vec2 pivot=.326*vec2(cos(axisAngle),sin(axisAngle));
      float angle=turns*(1.+.1*cos(axisAngle));
      float c=cos(angle),s=sin(angle);
      mat2 wind=mat2(c,s,-s,c);
      axisV.xy=pivot+wind*(position.xy-pivot);
      axisN.xy=wind*normal.xy;
    #endif
    N=normalMatrix*axisN;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(axisV,1.);
  }
`

// The reflection field is fixed in the studio. Its broad panels, edge lights
// and dark flags stay in place as the components move across them.
const fragmentShader = `
  varying vec3 base,params,N,axisV,axisN;
  uniform float partZ, spin, caliperAngle, screwZ;
  uniform vec4 sections;
  float sq(float x){return x*x;}
  float cap(vec3 r,vec3 d,float width){return exp((dot(r,normalize(d))-1.)/sq(width));}
  float band(float x,float centre,float span,float rough){
    return 1.-smoothstep(span-rough,span+rough,abs(x-centre));
  }
  vec3 studio(vec3 r,float rough){
    vec3 alabaster=vec3(1.0,.985,.939);
    vec3 blue=vec3(.872,.932,1.);
    float y=r.y;
    float soft=.028+.45*rough;
    vec3 light=mix(alabaster*.62,blue*.155,smoothstep(-.75,-.04,y));
    light+=.34*blue*max(0.,y);
    light+=alabaster*(3.75*cap(r,vec3(-.5,.74,.67),.22+.19*rough));
    light+=blue*(3.8*cap(r,vec3(.36,.72,-.76),.26+.16*rough));
    light+=alabaster*(.36*cap(r,vec3(.08,.25,1.),.67));
    light*=1.-.88*band(y,-.21,.115,.64*soft);
    light+=blue*1.89*band(y,.068,.085,soft)*(.08+abs(r.z)*.72);
    light+=alabaster*.79*band(y,-.55,.077,soft)*max(0.,r.z);
    light+=alabaster*(2.76*band(r.x,.812,.155,soft)*smoothstep(-.35,.49,r.y));
    light+=blue*(1.39*band(r.x,-.908,.079,soft)*smoothstep(-.53,.04,r.y));
    light*=1.-.79*band(r.x,-.542,.071,.6*soft)*smoothstep(-.82,-.15,y);
    return light;
  }
  float grain(vec3 p) {
    p=fract(p*vec3(.1031,.103,.0973));
    p+=dot(p,p.zyx+33.33);
    return fract((p.x+p.y)*p.z);
  }
  // Approximate the occlusion cast by an adjacent coaxial cylinder.
  float occlusion(float radial,float axial,float r,float z,float depth,float strength){
    float d=length(max(vec2(radial-r,abs(axial-z)-depth),vec2(0.)));
    return strength*exp(-d*(8./(1.+r)));
  }
  void main(){
    vec3 n=normalize(N);
    vec3 v=vec3(0.,0.,1.);
    float rough=params.x,metal=params.y,brush=params.z;
    vec3 reflection=reflect(-v,n);
    float facing=max(0.,n.z);
    float angle=atan(axisV.y,axisV.x)+spin;
    float r=length(axisV.xy);
    float grainStrength=.023+.047*brush;
    vec3 key=normalize(vec3(-.45,.85,.697));
    float direct=max(.0,dot(n,key));
    float rim=max(0.,dot(n,normalize(vec3(.46,.71,-.52))));
    float ambient=.42+.19*n.y;
    vec3 illum=studio(reflection,rough);
    // Circular grinding on the disc scatters the highlights into fans.
    float face=smoothstep(.8,.99,abs(axisN.z));
    float fine=sin(1813.*r+2.3*sin(135.*r))*(1.-smoothstep(.001,.006,fwidth(r)));
    float circles=(.36*sin(296.*r+1.4)+.52*sin(611.*r)+.7*fine);
    float phi=angle+.55*n.x-.26*n.y;
    float lobe=sq(sq(abs(cos(phi+.83))));
    float streak=pow(abs(cos(phi-.24)),16.);
    float flash=pow(abs(sin(phi+.11)),13.);
    float brushGain=brush*face;
    vec3 hairline=vec3(.214,.219,.224)*(.71+.32*n.y);
    hairline+=vec3(.91,.964,1.)*(lobe*1.38+flash*.48);
    hairline+=vec3(1.,.978,.916)*(streak*.67);
    illum=mix(illum,hairline,.9*brushGain);
    float f=pow(1.-facing,4.);
    vec3 surface=mix(base,vec3(.84,.88,.895),.05*f);
    vec3 diffuse=surface*(ambient+1.27*direct+.61*rim);
    vec3 spec=mix(vec3(.04),surface,metal);
    spec=mix(spec,vec3(.91),.59*f);
    vec3 c=(1.-metal)*diffuse+spec*illum;
    c+=surface*(.097+.103*direct)*metal;
    c*=1.+.076*brushGain*circles+grainStrength*(grain(floor(axisV*1024.))-.5);
    float z=partZ+axisV.z;
    float ao=0.;
    ao+=occlusion(r,z,.434,sections.x,.13,.51);
    ao+=occlusion(r,z,.38,sections.y,.14,.46);
    ao+=occlusion(r,z,.37,sections.z,.085,.312);
    ao+=occlusion(r,z,.24,sections.w,.073,.32);
    ao+=occlusion(r,z,.536,.028,.12,.51);
    ao+=occlusion(r,z,.992,0.,.06,.18);
    // Cut grooves and bores receive only diffuse spill inside their walls.
    float liner=smoothstep(.56,.571,r)*(1.-smoothstep(.941,.959,r));
    float bore=1.-smoothstep(.041,.054,abs(r-.326));
    float opening=liner*smoothstep(.81,.99,brush)+bore*step(.47,brush)*step(brush,.54);
    float sidewall=1.-smoothstep(.072,.794,abs(axisN.z));
    c*=1.-.972*sidewall*opening;
    c*=1.-.277*sidewall*step(.625,brush)*step(brush,.67);
    float lug=mod(angle-spin+.62831853,1.25663706)-.62831853;
    float seating=length(vec2(r-.326,.326*lug));
    float seatShadow=exp(-6.5*abs(z-screwZ)-8.*max(0.,seating-.072));
    ao+=.861*seatShadow*step(z,screwZ-.004);
    float align=cos(angle-spin-caliperAngle);
    float nearPad=smoothstep(.758,.89,align)*smoothstep(.527,.715,r);
    ao+=1.47*nearPad*step(.91,brush)*exp(-abs(z)*1.82);
    ao+=.51*exp(-sq((r-.561)*16.))*step(.91,brush);
    ao+=.26*exp(-sq((r-.973)*38.))*step(.91,brush);
    c*=exp(-ao*.95);
    float metalScale=mix(.86,.838,metal);
    c*=metalScale;
    // The specular shoulder rolls into the studio white without clipping.
    c=max(vec3(0),c);
    c=mix(c, .677+(1.-exp(-3.*(c-.677)))*.323,step(vec3(.677),c));
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
  }
`

function backdrop(scene) {
  const uniforms = {
    aspect: { value: 1 },
    shadow: { value: new T.Vector4() },
    spans: { value: Array.from({ length: 4 }, () => new T.Vector3()) },
  }
  const set = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      uniforms,
      depthWrite: false,
      depthTest: false,
      vertexShader: `
      varying vec2 v;
      void main(){v=position.xy*.5;gl_Position=vec4(position.xy,1.,1.);}
    `,
      fragmentShader: `
      varying vec2 v;
      uniform float aspect;
      uniform vec4 shadow;
      uniform vec3 spans[4];
      float grain(vec2 p){
        vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
        q+=dot(q,q.zyx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      float pad(vec2 p,float w,float h){
        vec2 d=p/vec2(w,h);
        return exp(-dot(d,d));
      }
      void main(){
        vec2 q=vec2(v.x*aspect,v.y);
        vec3 c=vec3(.962,.961,.948)+.035*v.y-.024*length(v);
        c+=vec3(.009,.006,.002)*exp(-dot(q+.21,q+.21)*2.);
        vec2 s=q-shadow.xy;
        float d=.159*pad(s,shadow.z,.059)+.237*pad(s,shadow.w,.022);
        for(int i=0;i<4;++i) d+=.079*pad(q-spans[i].xy,spans[i].z,.052);
        c*=exp(-d);
        c+=.012*(grain(gl_FragCoord.xy)-.5);
        gl_FragColor=vec4(c,1.);
      }
    `,
    }),
  )
  set.frustumCulled = false
  set.renderOrder = -5
  scene.add(set)
  return uniforms
}

export function makeAssembly(canvas, { capture = false } = {}) {
  const gl = new T.WebGLRenderer({ canvas, antialias: true, alpha: false, preserveDrawingBuffer: capture })
  const scene = new T.Scene()
  const camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 80)
  camera.position.z = 18
  const bg = backdrop(scene)
  const assembly = new T.Group()
  scene.add(assembly)
  const sections = new T.Vector4()
  const pieces = []
  function piece(name, build, r, z0, z1, at, apart) {
    const b = parts()
    build(b)
    const uniforms = {
      partZ: { value: 0 },
      spin: { value: 0 },
      caliperAngle: { value: 0 },
      screwZ: { value: 0 },
      sections: { value: sections },
    }
    const m = new T.ShaderMaterial({ vertexShader, fragmentShader, uniforms })
    const mesh = new T.Mesh(b.geometry(), m)
    mesh.name = name
    assembly.add(mesh)
    const node = { mesh, uniforms, r, z0, z1, at, apart }
    pieces.push(node)
    return node
  }
  const axleStem = piece('Spindle', axle, 0.251, -0.69, 0.04, -0.6, -1.935)
  const back = piece('Carrier', carrier, 0.38, -0.275, 0.184, -0.312, -1.579)
  const rear = piece(
    'Rear bearing',
    (b) => bearing(b, 0.219, 0.371, 0.154, 20),
    0.371,
    0,
    0.17,
    -0.218,
    -1.001,
  )
  piece('Vented rotor', rotor, 1, -0.069, 0.172, 0, 0)
  const crown = piece('Hub flange', hub, 0.416, 0, 0.165, 0.174, 0.932)
  const front = piece(
    'Outer bearing',
    (b) => bearing(b, 0.075, 0.202, 0.137, 12),
    0.202,
    -0.004,
    0.154,
    0.194,
    1.541,
  )
  const fasteners = piece('Socket bolts', bolts, 0.408, -0.36, 0.069, 0.28, 2.499)
  fasteners.mesh.material.defines = { SPIN_SOCKETS: 1 }
  fasteners.uniforms.turns = { value: 0 }
  const clamp = piece('Caliper', caliper, 1.133, -0.274, 0.341, 0, 0)
  const axis = new T.Vector3(),
    up = new T.Vector3(),
    upright = new T.Quaternion()
  const zAxis = new T.Vector3(0, 0, 1),
    xAxis = new T.Vector3(1, 0, 0),
    yAxis = new T.Vector3(0, 1, 0)
  const q = new T.Quaternion()
  let width = 1,
    height = 1
  function resize(w, h) {
    if (w === width && h === height) return
    width = Math.max(1, Math.round(w))
    height = Math.max(1, Math.round(h))
    gl.setSize(width, height, false)
    bg.aspect.value = width / height
  }
  function draw(amount = 0, yaw = 0, pitch = 0) {
    const t = min(1, max(0, amount))
    const ease = t * t * (3 - 2 * t)
    const swell = sin(t * PI)
    // In a tall full-screen view, open along the longer diagonal so the
    // spindle, rolling elements and fasteners remain legible on a phone.
    const aspect = width / height
    const portrait = min(1, max(0, (1.16 - aspect) / 0.65))
    const tilt = 0.303 + 0.84 * portrait * portrait * (3 - 2 * portrait)
    upright.setFromAxisAngle(zAxis, mix(0.032, tilt, t))
    upright.multiply(q.setFromAxisAngle(yAxis, mix(0.591, 1.014, t) + 0.032 * swell))
    upright.premultiply(q.setFromAxisAngle(yAxis, yaw))
    upright.premultiply(q.setFromAxisAngle(xAxis, pitch))
    assembly.quaternion.copy(upright)
    axis.copy(zAxis).applyQuaternion(upright)
    up.copy(xAxis).applyQuaternion(upright)
    const spin = 0.245 + 2.742 * t + 0.428 * swell
    fasteners.uniforms.turns.value = 2.375 * tau * (1 - (1 - t) ** 1.6)
    for (const part of pieces) {
      const { mesh, uniforms } = part
      const z = mix(part.at, part.apart, t)
      const angle =
        part === clamp
          ? 1.898 + 0.187 * (1 - t)
          : part === front
            ? spin + 1.07 * t
            : part === rear
              ? spin - 0.964 * t
              : part === back
                ? -0.58 * t
                : part === axleStem
                  ? spin * 0.51
                  : spin
      const radial = part === clamp ? 0.139 * ease : 0
      mesh.position.set(radial * cos(angle), radial * sin(angle), z)
      mesh.rotation.z = angle
      uniforms.partZ.value = z
      uniforms.spin.value = Math.atan2(up.y, up.x)
      uniforms.caliperAngle.value = 1.898 + 0.187 * (1 - t) - angle
      uniforms.screwZ.value = mix(fasteners.at, fasteners.apart, t)
    }
    sections.set(
      crown.mesh.position.z + 0.045,
      back.mesh.position.z - 0.11,
      rear.mesh.position.z + 0.077,
      front.mesh.position.z + 0.068,
    )
    // Project cylindrical envelopes to fit any viewport or user rotation.
    let left = 0,
      right = 0,
      bottom = 0,
      top = 0
    const dx = sqrt(max(0, 1 - axis.x * axis.x)),
      dy = sqrt(max(0, 1 - axis.y * axis.y))
    for (const node of pieces) {
      if (node === clamp) continue
      const start = node.mesh.position.z + node.z0,
        end = node.mesh.position.z + node.z1
      left = min(left, min(axis.x * start, axis.x * end) - dx * node.r)
      right = max(right, max(axis.x * start, axis.x * end) + dx * node.r)
      bottom = min(bottom, min(axis.y * start, axis.y * end) - dy * node.r)
      top = max(top, max(axis.y * start, axis.y * end) + dy * node.r)
    }
    // Include just the occupied sector of the caliper in the fit.
    for (const sign of [-1, 1]) {
      for (let j = 0; j < 10; j++) {
        const a = clamp.mesh.rotation.z + 0.591 * ((2 * j) / 9 - 1)
        up.set(cos(a) * 1.15, sin(a) * 1.15, sign * 0.355)
          .add(clamp.mesh.position)
          .applyQuaternion(upright)
        left = min(left, up.x)
        right = max(right, up.x)
        top = max(top, up.y)
        bottom = min(bottom, up.y)
      }
    }
    const tall = (top - bottom) / 0.796
    const wide = (right - left) / (aspect * 0.897)
    const span = 0.5 * (tall + wide + sqrt((tall - wide) ** 2 + 0.12))
    const centre = (left + right) * 0.5
    const datum = (bottom + top) * 0.5 + 0.014 * span
    assembly.position.set(-centre, -datum, 0)
    camera.left = -span * aspect * 0.5
    camera.right = -camera.left
    camera.top = 0.5 * span
    camera.bottom = -camera.top
    camera.updateProjectionMatrix()
    bg.shadow.value.set(-centre / span + 0.045, (bottom - datum) / span - 0.014, 0.822 / span, 0.376 / span)
    for (const [i, p] of [back, rear, crown, front].entries()) {
      const u = (p.mesh.position.z + 0.5 * (p.z0 + p.z1)) * axis.x
      bg.spans.value[i].set(
        (u - centre) / span + 0.04,
        (bottom - datum) / span - 0.012 + u * 0.017,
        0.55 / span,
      )
    }
    gl.render(scene, camera)
  }
  function dispose() {
    scene.traverse((o) => {
      if (!o.isMesh) return
      o.geometry.dispose()
      o.material.dispose()
    })
    gl.dispose()
  }
  return { resize, draw, dispose }
}
