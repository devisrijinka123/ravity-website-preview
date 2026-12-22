// Procedural fourth-generation Maruti Suzuki Swift ZXi+. All dimensions are metres.
// Wheelbase 2.450. Body envelope 3.860 long × 1.735 wide × 1.520 high.
export function makeCar(THREE) {
  const T = THREE,
    group = new T.Group(),
    wheels = []
  group.name = 'Ravity • Maruti Suzuki Swift ZXi+'
  const { sin, cos, pow, sqrt, abs, max, min, exp, PI, hypot } = Math,
    tau = PI * 2
  const clamp = (x) => Math.max(0, Math.min(1, x))
  const mix = (a, b, t) => a + (b - a) * t,
    smooth = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x)),
    bell = (x) => exp(-x * x)
  const vec = (a, b, t) => a.map((x, i) => mix(x, b[i], t))
  let seed = 423573
  const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  const inv = { value: new T.Matrix4() },
    split = { value: 2.7 },
    pixels = { value: 600 }
  function scanShader(shader) {
    shader.uniforms.toCar = inv
    shader.uniforms.split = split
    shader.vertexShader =
      'uniform mat4 toCar; varying vec3 surfacePt;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\nsurfacePt=(toCar*modelMatrix*vec4(position,1.)).xyz;',
      )
    shader.fragmentShader =
      'uniform float split; varying vec3 surfacePt;\n' +
      shader.fragmentShader.replace(
        '#include <opaque_fragment>',
        `#include <opaque_fragment>
      float carX=surfacePt.x;
      float heightFalloff=.43+.57*smoothstep(.095,.94,surfacePt.y);
      float wheelDistance=distance(vec2(abs(carX+.090)-1.225,surfacePt.y-.311),vec2(0.));
      float underArch=1.-.83*smoothstep(.01,.32,surfacePt.y)*smoothstep(.212,.319,wheelDistance)*(1.-smoothstep(.315,.372,wheelDistance));
      vec3 grainSeed=fract(gl_FragCoord.xyx*vec3(.1031,.1030,.0973));
      grainSeed+=dot(grainSeed,grainSeed.yzx+33.33);
      float grain=fract((grainSeed.x+grainSeed.y)*grainSeed.z)-.5;
      gl_FragColor.rgb*=heightFalloff*underArch*(1.+.089*grain);
      if(carX > split)gl_FragColor=vec4(.0025,.0045,.0075,1.);
      float line=exp(-abs(carX-split)*146.);
      gl_FragColor.rgb+=vec3(1.15,1.7,2.05)*line;`,
      )
  }
  const mat = (color, metalness, roughness, extra = {}) =>
    new T.MeshStandardMaterial({ color, metalness, roughness, ...extra })
  const materials = {
    paint: new T.MeshPhysicalMaterial({
      color: 0xa4a7aa,
      metalness: 0.649,
      roughness: 0.246,
      clearcoat: 0.905,
      clearcoatRoughness: 0.129,
    }),
    glass: mat(0x0c1119, 0.32, 0.08, { envMapIntensity: 0.57 }),
    lettering: new T.MeshBasicMaterial({ color: 0xf2f2ec, toneMapped: false }),
    obsidian: mat(0x0a0b0e, 0.48, 0.202, { envMapIntensity: 0.558 }),
    shadow: mat(0x07090c, 0.07, 0.71, { envMapIntensity: 0.15 }),
    rubber: mat(0x242427, 0.039, 0.477, { envMapIntensity: 0.453 }),
    carbon: mat(0x28292b, 0.52, 0.35, { envMapIntensity: 0.63 }),
    steel: mat(0xd7dce1, 0.74, 0.232, { emissive: 0x434950 }),
    rotor: mat(0x787c81, 0.71, 0.407, { emissive: 0x161920 }),
    brake: mat(0x46494e, 0.47, 0.27, { emissive: 0x191a1d }),
    lens: mat(0x6b0605, 0.13, 0.19, { emissive: 0x6c0401 }),
    chrome: mat(0xf2f5ff, 0.926, 0.125, { emissive: 0x63666b }),
    enamel: mat(0x252730, 0.18, 0.25, { envMapIntensity: 0.59 }),
    red: new T.MeshBasicMaterial({ color: new T.Color(2.4, 0.026, 0.003), toneMapped: false }),
    hot: new T.MeshBasicMaterial({ color: new T.Color(3, 0.42, 0.19), toneMapped: false }),
    white: new T.MeshBasicMaterial({ color: new T.Color(1.85, 2.1, 2.5), toneMapped: false }),
  }
  for (const m of Object.values(materials)) {
    m.side = T.DoubleSide
    m.onBeforeCompile = scanShader
    m.customProgramCacheKey = () => 'ravity-swift-1'
  }
  // Local contact darkening below both handles, the mirrors and lamp bezels.
  materials.paint.onBeforeCompile = (shader) => {
    scanShader(shader)
    shader.fragmentShader = shader.fragmentShader.replace(
      'float carX=surfacePt.x;',
      `
      float rearCut=1.-smoothstep(.0,.061,abs(surfacePt.y-.73));
      float side=smoothstep(.668,.79,abs(surfacePt.z));
      float handleX=abs(abs(surfacePt.x+.62)-.454);
      float handleY=surfacePt.y-.842+.039*surfacePt.x;
      float mirror=length((surfacePt.xy-vec2(.601,.99))*vec2(3.1,7.));
      float shadow=.24*exp(-mirror*mirror*2.6);
      shadow+=.45*exp(-handleX*handleX*140.-handleY*handleY*1300.);
      shadow+=.233*rearCut*smoothstep(1.56,1.71,-surfacePt.x);
      gl_FragColor.rgb*=1.-shadow*side;
      float carX=surfacePt.x;`,
    )
  }
  materials.paint.customProgramCacheKey = () => 'ravity-swift-clearcoat'
  // Smoked laminated glazing. Reflect a gradient toward the horizon.
  materials.glass.onBeforeCompile = (shader) => {
    scanShader(shader)
    shader.fragmentShader =
      'uniform mat4 toCar;\n' +
      shader.fragmentShader.replace(
        'float carX=surfacePt.x;',
        `
      float hi=smoothstep(1.05,1.43,surfacePt.y);
      vec3 g=surfacePt;
      vec3 ray=normalize(g-(toCar*vec4(cameraPosition,1.)).xyz);
      vec3 secondRow=g+ray*.38/max(.415,ray.x);
      vec3 cabin=g+ray*.34/max(.423,abs(ray.z));
      vec3 opposite=g+ray*.948/max(.36,abs(ray.z));
      float span=abs(g.z);
      float back=smoothstep(1.32,1.57,-g.x)*(1.-smoothstep(.576,.637,span));
      float edge=(1.-smoothstep(.365,.49,span))*smoothstep(1.088,1.141,g.y)*(1.-smoothstep(1.325,1.381,g.y));
      float headrestA=length(max(abs(vec2(abs(secondRow.z)-.333,secondRow.y-1.192))-vec2(.078,.069),vec2(0.)));
      float headrestB=length(max(abs(vec2(secondRow.z-.021,secondRow.y-1.113))-vec2(.063,.035),vec2(0.)));
      float seat=1.-smoothstep(.023,.04,min(headrestA,headrestB));
      gl_FragColor.rgb+=back*edge*(1.-seat*.862)*vec3(.026,.032,.039);
      float side=smoothstep(.54,.65,span)*smoothstep(-1.2,-.86,g.x)*(1.-smoothstep(.57,.72,g.x));
      float seatSide=length(max(abs(vec2(cabin.x+.225-.254*(cabin.y-1.2),cabin.y-1.225))-vec2(.056,.071),vec2(0.)));
      float chair=1.-smoothstep(.015,.04,seatSide);
      float seatBase=length(max(abs(vec2(cabin.x+.205,cabin.y-.922))-vec2(.067,.149),vec2(0.)));
      chair=max(chair,1.-smoothstep(.021,.075,seatBase));
      float sidePass=smoothstep(1.01,1.06,opposite.y)*(1.-smoothstep(1.31,1.36,opposite.y));
      sidePass*=smoothstep(.018,.136,abs(opposite.x+.427));
      vec3 cabinLight=mix(vec3(.006,.007,.009),vec3(.019,.023,.028),sidePass);
      gl_FragColor.rgb+=side*(1.-.75*chair)*cabinLight;
      float sky=max(0.,1.-dot(normal,normalize(vViewPosition)));
      vec3 tint=mix(vec3(.0031,.0062,.01),vec3(.006,.009,.013),hi);
      gl_FragColor.rgb+=tint + pow(sky,2.)*vec3(.067,.048,.032);
      float carX=surfacePt.x;`,
      )
  }
  materials.glass.customProgramCacheKey = () => 'ravity-swift-glass'
  // Integrate the visible fraction of each polished spoke over one shutter
  // exposure. The actual rims underneath still turn at road speed.
  const shutter = { value: 0 }
  materials.shutter = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    toneMapped: false,
    uniforms: { shutter, split, toCar: inv },
    vertexShader: `
      uniform mat4 toCar;
      varying vec3 localPt,carPt;
      void main(){
        localPt=position;
        carPt=(toCar*modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader: `
      uniform float shutter,split;
      varying vec3 localPt,carPt;
      void main(){
        if(carPt.x>split || shutter<.001)discard;
        float r=length(localPt.xy),u=clamp((r-.044)/.148,0.,1.);
        float x=atan(localPt.y,localPt.x)*sign(localPt.z)-.102-.146*u+.167*pow(u,7.);
        float phase=abs(mod(x+.62831853,1.25663706)-.62831853);
        float sweep=.514*shutter, width=.312+.23*u*u*u;
        float lit=max(0.,min(phase+.5*sweep,.5*width)-max(phase-.5*sweep,-.5*width))/sweep;
        float y=carPt.y-.311;
        float center=1.-smoothstep(.033,.075,r);
        float rotor=(1.-smoothstep(.127,.138,r))*smoothstep(.063,.087,r);
        float light=.375+.229*smoothstep(-.19,.21,y)+.105*smoothstep(.13,.19,r);
        float metal=.067+.097*rotor+.071*center;
        float value=sqrt(mix(metal*metal,light*light,lit*(1.-.869*center)));
        value*=.922+.084*cos(r*104.);
        vec3 rgb=vec3(.977,.982,1.019)*value;
        gl_FragColor=vec4(rgb,smoothstep(.015,.731,shutter)*.776);
      }`,
  })
  materials.shutter.forceSinglePass = true
  // Batch by finish. Independent wheel groups preserve real angular motion.
  const buckets = new Map(),
    dataFor = (parent = group) => {
      if (!buckets.has(parent)) buckets.set(parent, { parts: {}, dots: [], attrs: [] })
      return buckets.get(parent)
    }
  function patch(f, U, V, material = 'paint', parent = group, optNormal) {
    const parts = dataFor(parent).parts,
      part = (parts[material] ??= { positions: [], idx: [], custom: [] })
    const n = part.positions.length / 3
    for (let i = 0; i <= U; i++)
      for (let j = 0; j <= V; j++) {
        const p = f(i / U, j / V)
        if (optNormal) part.custom.push([part.positions.length / 3, optNormal(i / U, j / V)])
        part.positions.push(...p)
        if (i < U && j < V) {
          const a = n + i * (V + 1) + j,
            b = a + V + 1
          part.idx.push(a, b, b + 1, a, b + 1, a + 1)
        }
      }
  }
  function dots(f, U, V, alpha = 0.7, parent = group, warm = 0, r = 1) {
    const d = dataFor(parent)
    for (let i = 0; i < U; i++)
      for (let j = 0; j < V; j++) {
        const u = (i + 0.5 + (V > 2 ? (rand() - 0.5) * 0.66 : 0)) / U,
          v = (j + 0.5 + (rand() - 0.5) * 0.69) / V,
          p = f(u, v)
        const a = typeof alpha === 'function' ? alpha(u, v, p) : alpha
        if (a <= 0) continue
        d.dots.push(
          p[0] + (rand() - 0.5) * 0.005,
          p[1] + (rand() - 0.5) * 0.003,
          p[2] + (rand() - 0.5) * 0.003,
        )
        d.attrs.push(a * (0.44 + rand() * 0.66), warm, r * (0.79 + rand() * 0.43))
      }
  }
  function trace(f, n = 30, a = 0.85, parent = group, warm = 0, r = 1.18) {
    dots((t) => f(t), n, 1, a, parent, warm, r)
  }
  function tube(fn, r, material = 'shadow', n = 32, sides = 5, parent = group) {
    // Thin trim only projects a few pixels, retain more segments on circles.
    if (typeof r === 'number') {
      if (r <= 0.0036) sides = min(sides, 3)
      else if (r < 0.012) sides = min(sides, 4)
      if (n > 12) n = Math.round(n * (r < 0.004 ? 0.64 : 0.827))
    }
    const rings = []
    let last
    for (let i = 0; i <= n; i++) {
      const p = fn(i / n),
        q = fn(min(1, (i + 0.24) / n)),
        a = fn(max(0, (i - 0.24) / n))
      const tangent = new T.Vector3(...q).sub(new T.Vector3(...a)).normalize()
      if (!last) last = abs(tangent.y) < 0.9 ? new T.Vector3(0, 1, 0) : new T.Vector3(0, 0, 1)
      const side = new T.Vector3().crossVectors(last, tangent).normalize()
      last = new T.Vector3().crossVectors(tangent, side).normalize()
      const up = last
      const radius = typeof r === 'function' ? r(i / n) : r
      rings.push((v) =>
        p.map(
          (k, j) =>
            k + radius * (cos(v * tau) * side.getComponent(j) + sin(v * tau) * up.getComponent(j)),
        ),
      )
    }
    patch((u, v) => rings[Math.round(u * n)](v), n, sides, material, parent)
  }
  function sphere(c, scale, material, parent = group, n = 24, m = 10) {
    patch(
      (u, v) => [
        c[0] + scale[0] * cos(tau * u) * sin(v * PI),
        c[1] + scale[1] * cos(v * PI),
        c[2] + scale[2] * sin(tau * u) * sin(v * PI),
      ],
      n,
      m,
      material,
      parent,
    )
  }
  function box(c, size, material, parent = group) {
    for (let axis = 0; axis < 3; axis++)
      for (let s of [-1, 1]) {
        patch(
          (u, v) =>
            c.map(
              (x, i) => x + size[i] * (axis === i ? 0.5 * s : (axis + 1) % 3 === i ? u - 0.5 : v - 0.5),
            ),
          1,
          1,
          material,
          parent,
        )
      }
  }
  // Natural cubic splines preserve reflection continuity in the clear coat.
  function spline(knots) {
    const n = knots.length,
      d = Array(n).fill(0),
      m = d.slice()
    for (let i = 1; i < n - 1; i++) {
      const a = knots[i - 1],
        b = knots[i],
        c = knots[i + 1],
        h = b[0] - a[0],
        k = c[0] - b[0],
        p = 2 * (h + k) - h * d[i - 1]
      d[i] = k / p
      m[i] = (6 * ((c[1] - b[1]) / k - (b[1] - a[1]) / h) - h * m[i - 1]) / p
    }
    for (let i = n - 2; i >= 0; i--) m[i] -= d[i] * m[i + 1]
    return (x) => {
      let i = 0
      while (i < n - 2 && x > knots[i + 1][0]) i++
      const a = knots[i],
        b = knots[i + 1],
        h = b[0] - a[0],
        v = clamp((x - a[0]) / h),
        u = 1 - v
      return a[1] * u + b[1] * v + (((u * u - 1) * u * m[i] + (v * v - 1) * v * m[i + 1]) * h * h) / 6
    }
  }
  // Shoulder line, wheel arches and rocker stamping.
  const tail = -1.712,
    nose = 1.555,
    cy = 0.311,
    ar = 0.364,
    axles = [-1.315, 1.135]
  const archX = (x) => abs(abs(x + 0.09) - 1.225)
  const width = spline([
    [tail, 0.81],
    [-1.57, 0.847],
    [-1.315, 0.859],
    [-1.08, 0.853],
    [-0.79, 0.839],
    [-0.22, 0.832],
    [0.38, 0.833],
    [0.806, 0.844],
    [1.135, 0.858],
    [1.36, 0.85],
    [nose, 0.793],
  ])
  const shoulder = spline([
    [tail, 0.992],
    [-1.365, 0.984],
    [-0.78, 0.96],
    [0.08, 0.928],
    [0.782, 0.899],
    [1.193, 0.889],
    [nose, 0.865],
  ])
  const belt = spline([
    [tail, 1.069],
    [-1.33, 1.063],
    [-0.49, 1.034],
    [0.1, 1.017],
    [0.799, 1.004],
  ])
  const sill = spline([
    [tail, 0.277],
    [-1.46, 0.237],
    [-0.926, 0.208],
    [-0.2, 0.204],
    [0.71, 0.199],
    [1.32, 0.195],
    [nose, 0.216],
  ])
  const fender = spline([
    [0, -0.039],
    [0.04, -0.013],
    [0.08, -0.004],
    [0.18, -0.001],
    [0.31, 0.002],
    [0.46, 0.003],
    [0.57, 0.003],
    [0.7, 0.002],
    [0.81, -0.001],
    [0.95, -0.004],
    [1, -0.01],
  ])
  const panel = spline([
    [0, -0.076],
    [0.032, -0.036],
    [0.075, -0.021],
    [0.113, -0.018],
    [0.143, -0.016],
    [0.186, -0.013],
    [0.351, -0.004],
    [0.52, 0.002],
    [0.715, 0.002],
    [0.83, -0.004],
    [0.942, -0.015],
    [0.988, -0.031],
    [1, -0.038],
  ])
  const heights = [
    0, 0.012, 0.027, 0.045, 0.066, 0.083, 0.101, 0.114, 0.134, 0.148, 0.175, 0.208, 0.248, 0.295, 0.35,
    0.42, 0.5, 0.57, 0.63, 0.69, 0.75, 0.79, 0.83, 0.866, 0.89, 0.915, 0.936, 0.958, 0.973, 0.988, 1,
  ]
  const table = (values, t) => {
    const n = values.length - 1,
      v = clamp(t) * n,
      i = min(n - 1, Math.floor(v))
    return mix(values[i], values[i + 1], v - i)
  }
  function flank(x, y, s, off = 0) {
    const floor = sill(x),
      top = shoulder(x),
      v = (y - floor) / (top - floor)
    const gap = hypot(archX(x), max(0, y - cy)) - ar
    const skirt = smooth((x + 0.963) / 0.425) * smooth((0.827 - x) / 0.426)
    const cut = 0.021 * smooth((y - floor - 0.078) / 0.06) * bell((y - floor - 0.137) / 0.079) * skirt
    const accent = 0.003 * bell((y - top + 0.07) / 0.043) - 0.005 * bell((y - top + 0.018) / 0.021)
    const base = panel(v) - cut - accent + 0.009 * bell((v - 0.46) / 0.28) * skirt
    const z =
      width(x) +
      mix(base, fender(v), 1 - smooth((gap - 0.047) / 0.12)) +
      0.004 * bell((gap - 0.031) / 0.048) +
      off
    return [x, y, s * z]
  }
  function lowerLimit(x) {
    const d = archX(x)
    if (d < ar) return cy + sqrt(max(0, ar * ar - d * d))
    return mix(cy, sill(x), sqrt(clamp((d - ar) / 0.012)))
  }
  const edge = (x, s) => flank(x, shoulder(x), s)
  const anchors = [tail, nose]
  for (let i = 1; i < 82; i++) {
    const x = mix(tail, nose, i / 82)
    if (archX(x) > ar) anchors.push(x)
  }
  for (const cx of axles) {
    for (let i = 0; i <= 32; i++) anchors.push(cx + ar * cos((PI * i) / 32))
    for (const s of [-1, 1])
      for (let i = 1; i <= 4; i++) anchors.push(cx + s * (ar + 0.012 * (i / 4) ** 2))
  }
  anchors.sort((a, b) => a - b)
  for (const s of [-1, 1]) {
    const xy = (u, v) => {
      const x = table(anchors, u)
      return [x, max(lowerLimit(x), mix(sill(x), shoulder(x), table(heights, v)))]
    }
    const normal = (x, y) => {
      const a = flank(x - 0.0006, y, s),
        b = flank(x + 0.0006, y, s),
        c = flank(x, y - 0.0006, s),
        d = flank(x, y + 0.0006, s)
      return new T.Vector3(a[2] - b[2], c[2] - d[2], 0.0012).normalize()
    }
    patch(
      (u, v) => flank(...xy(u, v), s),
      anchors.length - 1,
      heights.length - 1,
      'paint',
      group,
      (u, v) => normal(...xy(u, v)),
    )
    dots(
      (u, v) => {
        const x = mix(tail, nose, u)
        return flank(x, mix(sill(x), shoulder(x), v), s, 0.002)
      },
      216,
      49,
      (u, v, p) => (p[1] < lowerLimit(p[0]) ? 0 : 0.44 + 0.312 * v + 0.22 * bell((v - 0.1) / 0.06)),
    )
    for (const cx of axles) {
      const arch = (u, off = 0, r = ar) => flank(cx + r * cos(u * PI), cy + r * sin(u * PI), s, off)
      patch(
        (u, v) => {
          const p = arch(u)
          return [p[0], p[1] - 0.005 * v, mix(p[2], s * 0.5, v)]
        },
        48,
        3,
        'shadow',
      )
      patch(
        (u, v) => [cx + ar * cos(PI * u), mix(0.207, cy + ar * sin(PI * u), v), s * 0.505],
        48,
        2,
        'shadow',
      )
      for (const sign of [-1, 1]) {
        const post = (u) => flank(cx + sign * (ar + 0.012 * u * u), mix(cy, sill(cx + sign * ar), u), s)
        patch(
          (u, v) => {
            const p = post(u)
            return [p[0], p[1], mix(p[2], s * 0.5, v)]
          },
          8,
          1,
          'shadow',
        )
        tube(post, 0.004, 'paint', 8, 4)
      }
      tube((t) => arch(t, -0.005), 0.008, 'shadow', 54, 5)
      tube((t) => arch(t, 0.001), 0.0034, 'paint', 64, 5)
      trace((t) => arch(t, 0.004), 103, 0.86)
      trace((t) => arch(t, 0.003, ar + 0.064), 103, 0.58)
    }
    const beltCut = (t) => {
      const x = mix(tail, nose, t)
      return flank(x, shoulder(x) - 0.006, s, 0.004)
    }
    trace(beltCut, 255, 0.75)
    const sillCut = (t) => {
      const x = mix(-0.949, 0.767, t)
      return flank(x, sill(x) + 0.086, s, 0.002)
    }
    tube(sillCut, 0.00252, 'shadow', 54, 4)
    trace(sillCut, 123, 0.67)
  }
  box([-0.013, 0.2, 0], [2.914, 0.072, 1.151], 'shadow')
  box([-1.31, 0.265, 0], [0.558, 0.118, 1.134], 'shadow')
  tube((t) => [-1.308, 0.231, mix(-0.662, 0.662, t)], 0.048, 'shadow', 5, 9)
  sphere([-1.534, 0.245, 0.273], [0.18, 0.059, 0.158], 'carbon', group, 24, 9)
  tube((t) => [-1.573 - 0.163 * t, 0.239 - 0.042 * t, 0.392], 0.022, 'carbon', 5, 9)
  box([-0.09, 0.226, 0], [1.715, 0.068, 1.525], 'shadow')
  // The floating roof connects both glazing planes to a slim black C pillar.
  const roofH = spline([
    [-1.515, 1.446],
    [-1.206, 1.479],
    [-0.815, 1.504],
    [-0.496, 1.517],
    [-0.171, 1.514],
    [0.074, 1.491],
    [0.245, 1.448],
    [0.451, 1.392],
  ])
  const rearX = (v) => mix(-1.582, -1.277, v) + 0.026 * v * (1 - v)
  const frontX = (v) => mix(0.796, 0.172, v) - 0.011 * v * (1 - v)
  const glassZ = (x, v) =>
    mix(0.751 - 0.019 * (x + 0.33) ** 2, 0.584 - 0.025 * (x + 0.22) ** 2, v) + 0.028 * sin(PI * v)
  const sideGlass = (x, v, s, off = 0) => [
    x,
    mix(belt(x), roofH(x) - 0.09, v),
    s * (glassZ(x, v) + off),
  ]
  function endGlass(back, q, v, off = 0) {
    const corner = (back ? rearX : frontX)(v),
      k = back ? -1 : 1
    const depth = back ? mix(0.16, 0.158, v) : mix(0.236, 0.226, v)
    const x = corner + k * (depth * (1 - 0.62 * q * q - 0.38 * q ** 8) + off)
    const dy = back ? mix(0.001, 0.038, v) : mix(0.013, 0.042, v)
    return [
      x,
      mix(belt(corner), roofH(corner) - 0.09, v) + dy * (1 - q * q) + off * 0.5,
      q * glassZ(corner, v),
    ]
  }
  const topGlass = (u, v, s) => sideGlass(mix(rearX(v), frontX(v), u), v, s)
  const wind = (q, v, off) => endGlass(false, q, v, off)
  const rear = (q, v, off) => endGlass(true, q, v, off)
  const lowerRoof = (q, v, off = 0) => {
    const p = vec(rear(q, 1), wind(q, 1), v)
    p[1] +=
      (roofH(p[0]) - mix(roofH(rear(q, 1)[0]), roofH(wind(q, 1)[0]), v)) * 0.98 +
      0.013 * sin(v * PI) * (1 - q * q) +
      off
    return p
  }
  for (const s of [-1, 1]) {
    const glazing = (u, v) => topGlass(u, v, s)
    patch(glazing, 32, 11, 'glass')
    dots(glazing, 151, 24, 0.147)
    for (const v of [0, 1]) {
      const seal = (t) => glazing(t, v)
      tube(seal, v ? 0.009 : 0.008, 'obsidian', 44)
      trace(seal, 161, 0.76)
    }
    for (const [x, y, w, z] of [
      [-1.582, -1.277, 0.373, 0.205],
      [-1.053, -1.082, 0.021, 0.021],
      [-0.448, -0.532, 0.169, 0.186],
      [0.706, 0.075, 0.09, 0.097],
    ]) {
      const pillar = (u, v) => sideGlass(mix(x, y, v) + mix(w, z, v) * u, v, s, 0.003)
      patch(pillar, 8, 13, 'obsidian')
      for (const k of [0, 1]) {
        tube((t) => pillar(k, t), 0.004, 'shadow', 12, 4)
        trace((t) => pillar(k, t), 35, 0.52)
      }
    }
    const bPillar = (t) => sideGlass(mix(-0.369, -0.443, t), t, s, 0.008)
    tube(bPillar, 0.002, 'shadow', 14, 4)
    // Quarterlight in deep black trim follows the rear glass to its edge.
    const quarter = (u, v) => rear(s * (1 - 0.093 * u), v, 0.003)
    patch(quarter, 9, 10, 'obsidian')
    for (const fn of [wind, rear]) {
      const sheet = (u, v) => fn(s * u, v)
      patch(sheet, 26, 12, 'glass')
      dots(sheet, 52, 29, 0.177)
      const post = (t) => sheet(1, t)
      tube(post, 0.009, 'obsidian', 14)
      trace(post, 38, 0.72)
      for (const v of [0, 1]) {
        const edge = (t) => sheet(t, v)
        tube(edge, 0.008, 'obsidian', 31)
        trace(edge, 55, 0.76)
      }
    }
    // Wraparound upper body line. The upper door skins close against the glass.
    const shoulderPanel = (u, v, off = 0) => {
      const x = mix(tail, frontX(0), u),
        p = edge(x, s),
        q = glazing(u, 0)
      const b = vec(p, q, v)
      b[2] += s * (0.008 * sin(v * PI) * (1 - u ** 12) + off)
      b[0] -= 0.012 * sin(PI * v) * (1 - u) ** 9
      return b
    }
    patch(shoulderPanel, 45, 6)
    dots(shoulderPanel, 156, 7, 0.74)
    // Body colour roof rail with underside bevel.
    const rail = (u, v) => {
      const p = glazing(u, 1),
        q = lowerRoof(s, u),
        r = vec(p, q, v)
      r[1] += v * (0.059 - 0.022 * (1 - u) ** 6 - 0.024 * u ** 6)
      r[2] += s * (0.004 - 0.042 * v ** 2.5)
      return r
    }
    patch(rail, 29, 6)
    dots(rail, 109, 6, 0.62)
    const rain = (t) => rail(t, 0.61)
    tube(rain, 0.0019, 'shadow', 38, 4)
    trace(rain, 124, 0.57)
    const cap = (u, v) => {
      const a = rail(u, 1),
        b = lowerRoof(0, u)
      const r = vec(a, b, v)
      r[1] = mix(a[1], b[1] - 0.003, 1 - (1 - v) ** 2.45)
      return r
    }
    patch(cap, 34, 14)
    dots(cap, 119, 36, 0.62)
    const gutter = (t) => cap(t, 0.139)
    tube(gutter, 0.004, 'obsidian', 41, 4)
    trace(gutter, 113, 0.77)
    // Windscreen header and spoiler close each end of the roof.
    for (const j of [0, 1]) {
      const header = (u, v) => {
        const a = endGlass(!j, s * (1 - u), 1)
        const p = vec(a, cap(j, u), v)
        p[0] += (j ? 1 : -1) * sin(PI * v) * 0.005
        return p
      }
      patch(header, 31, 5)
      patch((u, v) => vec(header(0, v), rail(j, v), u), 2, 8)
    }
    const ctrim = (u, v) => sideGlass(mix(rearX(v), rearX(v) + 0.37 - 0.12 * v, u), v, s, 0.006)
    patch(ctrim, 9, 10, 'obsidian')
    const aperture = (u, v) => {
      const a = glazing(u, 1),
        b = rail(u, 0)
      return vec(a, b, v)
    }
    patch(aperture, 30, 1, 'obsidian')
    const doorA = spline([
      [0, -0.813],
      [0.075, -0.894],
      [0.31, -1.002],
      [0.482, -1.118],
      [0.78, -1.271],
      [0.93, -1.304],
      [1, -1.29],
    ])
    const doorB = spline([
      [0, -0.31],
      [0.16, -0.321],
      [0.69, -0.323],
      [1, -0.37],
    ])
    const doorC = spline([
      [0, 0.641],
      [0.109, 0.699],
      [0.54, 0.745],
      [0.82, 0.72],
      [1, 0.667],
    ])
    for (const [index, curve] of [doorA, doorB, doorC].entries()) {
      const below = (t) => {
        const x = curve(t)
        return flank(x, mix(sill(x) + 0.086, shoulder(x), t), s, 0.0018)
      }
      const oo = (curve(1) - tail) / (frontX(0) - tail)
      const q = [-1.278, -0.369, 0.739][index],
        oo2 = (q - rearX(0)) / (frontX(0) - rearX(0))
      const above = (t) => shoulderPanel(mix(oo, oo2, t), t, 0.002)
      tube(below, 0.00265, 'shadow', 54, 4)
      tube(above, 0.0026, 'shadow', 12, 4)
      trace(below, 54, 0.61)
      trace(above, 12, 0.59)
    }
    for (const x of [-1.074, -0.167]) {
      const y = shoulder(x) - 0.073
      const cup = (u, v) =>
        flank(
          x + 0.052 * v * cos(u * tau),
          y + 0.04 * v * sin(u * tau),
          s,
          0.0018 + 0.003 * (1 - v) ** 2,
        )
      patch(cup, 19, 3, 'rotor')
      const grip = (u, v) =>
        flank(
          x + 0.123 * cos(u * PI),
          y + 0.019 * sin(PI * u) ** 0.44 * sin(v * tau),
          s,
          0.004 + 0.023 * sin(PI * u) ** 0.56 * (0.67 + cos(v * tau)),
        )
      patch(grip, 14, 7)
      dots(grip, 27, 7, 0.85)
      tube((t) => grip(t, 0.422), 0.0023, 'shadow', 22, 4)
      if (x > -0.4)
        sphere(flank(x - 0.074, y, s, 0.034), [0.007, 0.006, 0.005], 'obsidian', group, 8, 5)
    }
    if (s === -1) {
      const filler = (t) =>
        flank(-1.504 + 0.097 * cos(t * tau), 0.818 + 0.097 * sin(t * tau), s, 0.0017)
      tube(filler, 0.0026, 'shadow', 41, 5)
      trace(filler, 52, 0.81)
    }
    // Body-colour mirrors with integrated turn indicators.
    const mirror = (u, v, off = 0) => {
      const a = u * tau,
        b = v * PI
      const curve = (x) => Math.sign(x) * pow(abs(x), 0.773)
      return [
        0.616 + 0.076 * curve(cos(a)) * curve(sin(b)) - 0.039 * cos(b),
        1.076 + 0.062 * curve(sin(a)) * curve(sin(b)) + 0.011 * cos(b) + off,
        s * (0.862 + 0.109 * curve(cos(b))),
      ]
    }
    tube((t) => vec(sideGlass(0.706, 0.036, s), mirror(0.722, 0.61), t), 0.019, 'obsidian', 3, 7)
    patch(mirror, 24, 12)
    dots(mirror, 27, 13, 0.61)
    patch((u, v) => mirror(0.516 + u * 0.468, v, -0.004), 12, 12, 'obsidian')
    const pane = (u, v, d = 0) => [
      0.534 - 0.036 * cos(tau * u) * v - d,
      1.075 + 0.044 * sin(tau * u) * v,
      s * (0.866 + 0.089 * cos(tau * u) * v),
    ]
    patch(pane, 19, 3, 'glass')
    tube((t) => pane(t, 1), 0.0046, 'obsidian', 27, 6)
    tube((t) => mirror(0.983, t * 0.61, 0.001), 0.0047, 'steel', 17, 5)
  }
  const antenna = lowerRoof(0, 0.16, 0.02)
  sphere(antenna, [0.051, 0.026, 0.035], 'obsidian')
  const whip = (t) => [antenna[0] - 0.211 * t, antenna[1] + 0.24 * t, 0]
  tube(whip, (t) => 0.0026 + 0.0045 * (1 - t) ** 3, 'obsidian', 12, 6)
  trace(whip, 20, 0.63)
  // Each end is a single sculpted sheet. Side returns share the door profile.
  const rearProfile = spline([
    [0.23, 0.082],
    [0.275, 0.112],
    [0.307, 0.139],
    [0.35, 0.161],
    [0.398, 0.181],
    [0.436, 0.191],
    [0.48, 0.207],
    [0.552, 0.218],
    [0.595, 0.216],
    [0.627, 0.213],
    [0.652, 0.202],
    [0.667, 0.183],
    [0.679, 0.175],
    [0.723, 0.18],
    [0.799, 0.188],
    [0.839, 0.194],
    [0.899, 0.198],
    [0.944, 0.19],
    [0.974, 0.194],
    [0.993, 0.182],
  ])
  const noseProfile = spline([
    [0.204, 0.221],
    [0.264, 0.279],
    [0.303, 0.311],
    [0.354, 0.304],
    [0.404, 0.316],
    [0.489, 0.342],
    [0.56, 0.354],
    [0.657, 0.351],
    [0.709, 0.353],
    [0.777, 0.348],
    [0.812, 0.321],
    [0.857, 0.264],
    [0.882, 0.223],
  ])
  const archTop = (back, q) => shoulder(back ? tail : nose) + (back ? -0.012 : -0.014) * (1 - q * q)
  function face(back, q, y, off = 0) {
    const x = back ? tail : nose,
      k = back ? -1 : 1,
      s = Math.sign(q) || 1
    const a = abs(q)
    if (a > 1) {
      const v = (a - 1) * 0.812
      return flank(x - k * v, y, s, off)
    }
    const W = flank(x, y, 1)[2]
    let d = (back ? rearProfile : noseProfile)(y)
    const t = back ? 0.37 : 0.53
    d *= 1 - t * q * q - (1 - t) * q ** 8
    if (back) {
      const inset = 0.433 - (0.068 * abs(y - 0.438)) / 0.111
      const plateDent =
        smooth((inset - a) / 0.051) * smooth((y - 0.329) / 0.019) * smooth((0.548 - y) / 0.017)
      const cut =
        smooth((a - 0.54) / 0.113) *
        smooth((0.978 - a) / 0.057) *
        smooth((y - 0.328) / 0.021) *
        smooth((0.42 - y) / 0.02)
      const step =
        smooth((0.641 - a) / 0.137) * smooth((y - 0.613) / 0.025) * smooth((0.678 - y) / 0.024)
      d -= 0.033 * plateDent + 0.02 * cut + 0.013 * step
    }
    const target = (back ? rearProfile : noseProfile)(y) * (8 - 6 * t)
    const slope = ((flank(x - k * 0.013, y, 1)[2] - W) * target) / 0.013
    const taper = (W - slope) * (1 - a) * a ** 10
    const c = a ** 6 * (back ? 1.336 : 1.196)
    return [x + k * (d + off * cos(c)), y, q * W + s * (taper + off * sin(c))]
  }
  const backAt = (q, y, off) => face(true, q, y, off)
  const frontAt = (q, y, off) => face(false, q, y, off)
  const rearZ = (z, y, off) => backAt(z / flank(tail, y, 1)[2], y, off)
  const frontZ = (z, y, off) => frontAt(z / flank(nose, y, 1)[2], y, off)
  for (const back of [true, false]) {
    const x = back ? tail : nose,
      f = back ? backAt : frontAt
    const skin = (u, v) => {
      const q = 2 * u - 1
      return f(q, mix(sill(x), archTop(back, q), v))
    }
    patch(skin, back ? 76 : 55, back ? 52 : 31)
    dots(skin, 112, 49, (u, v, p) =>
      v < 0.05 ? 0.295 : v > 0.63 && abs(u - 0.5) > 0.31 ? 0.19 : 0.567,
    )
    const under = (u, v) => {
      const q = 2 * u - 1,
        p = skin(u, 0)
      p[0] += (back ? 1 : -1) * (0.19 * v ** 2 + 0.05 * v)
      p[1] -= (back ? 0.056 : 0.03) * (1 - (1 - v) ** 3)
      p[2] *= 1 - 0.17 * v * v
      return p
    }
    patch(under, 32, 8)
    for (const k of [0, 1]) {
      const c = back ? axles[0] : axles[1],
        s = k * 2 - 1,
        sign = back ? -1 : 1
      const archFoot = flank(c + sign * (ar + 0.012), sill(c + sign * (ar + 0.012)), s)
      const fill = (u, v) => {
        const a = under(k, u),
          b = vec(archFoot, [archFoot[0], a[1], s * 0.71], u ** 3)
        return vec(a, b, v)
      }
      patch(fill, 7, 4)
      patch(
        (u, v) => {
          const p = fill(u, 1)
          p[1] += 0.078 * v
          p[2] -= 0.109 * v * s
          return p
        },
        8,
        1,
        'shadow',
      )
    }
    const skirt = (u, v) => {
      const p = under(u, 1)
      p[1] += 0.152 * v
      return p
    }
    patch(skirt, 21, 1, 'shadow')
    const lip = (t) => skin(t, 1)
    tube(lip, 0.004, 'paint', 74, 5)
    trace(lip, 135, 0.915)
    const upper = (u, v) => {
      const q = 2 * u - 1
      const a = lip(u),
        b = endGlass(back, q, 0)
      const p = vec(a, b, v)
      if (back) {
        p[0] -= 0.012 * sin(PI * v) * (1 - q ** 6)
        p[2] += 0.008 * q * sin(PI * v)
      } else {
        p[1] += (0.021 + 0.027 * bell((abs(q) - 0.697) / 0.16)) * sin(PI * v)
        p[1] += 0.012 * (1 - q ** 4) * sin(v * PI)
      }
      return p
    }
    patch(upper, 45, back ? 6 : 18)
    dots(upper, 114, back ? 8 : 54, 0.71)
    if (!back) {
      for (const s of [-1, 1]) {
        // Fender fillets connect the bonnet and upper front wings.
        const wing = (u, v) => {
          const a = upper(s === 1 ? 1 : 0, u),
            b = edge(mix(nose, frontX(0), u), s)
          return vec(a, b, v)
        }
        patch(wing, 18, 4)
        dots(wing, 56, 7, 0.606)
        const line = (t) => wing(t, 0.41)
        tube(line, 0.0024, 'shadow', 26, 4)
        trace(line, 44, 0.71)
        const outer = (t) => upper(s === 1 ? 0.909 : 0.091, t)
        trace(outer, 49, 0.63)
      }
      tube((t) => upper(t, 0), 0.0038, 'shadow', 65, 4)
    }
  }
  // Liftgate, spoiler, centre brake lamp, defroster and articulated wiper.
  for (let i = 0; i < 7; i++) {
    const v = 0.177 + i * 0.101
    tube((t) => rear((2 * t - 1) * (0.84 - 0.039 * v), v, 0.0022), 0.00068, 'enamel', 29, 3)
  }
  const spoiler = (q, v, h) => {
    const p = rear(q, 1)
    const reach = 0.001 + 0.102 * (1 - q ** 6)
    p[0] += mix(0.119, -reach, v)
    p[1] +=
      0.003 + 0.015 * (1 - v) - 0.009 * v ** 2 + (0.017 + 0.017 * (1 - v * v)) * h - 0.012 * q ** 8 * v
    p[2] -= q ** 9 * 0.004 + q * 0.004 * v
    return p
  }
  for (const h of [0, 1]) patch((u, v) => spoiler(2 * u - 1, v, h), 40, 9, h ? 'paint' : 'obsidian')
  for (const s of [-1, 1]) patch((u, v) => spoiler(s, u, v), 9, 3)
  patch((u, v) => spoiler(2 * u - 1, 1, v), 40, 3)
  trace((t) => spoiler(2 * t - 1, 1, 0.85), 89, 0.78)
  const stop = (q, v) => {
    const p = spoiler(q * 0.185, 1, v)
    return [p[0] - 0.004, p[1] - 0.003, p[2] * (1 - 0.115 * v)]
  }
  patch((u, v) => stop(2 * u - 1, v), 24, 2, 'lens')
  tube((t) => stop(2 * t - 1, 0.5), 0.0037, 'red', 15, 5)
  trace((t) => stop(2 * t - 1, 0.5), 29, 0.59, group, 1)
  const wiper = (t) => rear(0.013 - 0.467 * t, 0.087 + 0.039 * t + 0.027 * sin(PI * t), 0.024)
  const blade = (t) => rear(-0.094 - t * 0.606, 0.106 + 0.031 * sin(PI * t), 0.018)
  sphere(wiper(0), [0.019, 0.017, 0.022], 'obsidian', group, 13, 8)
  tube(wiper, (t) => 0.011 - 0.006 * t, 'obsidian', 18, 6)
  tube(blade, 0.007, 'obsidian', 19, 5)
  trace(blade, 32, 0.58)
  for (const s of [-1, 1]) {
    const lip = (t) => rearZ(0.34 * s * t, 0.673 - 0.003 * t, 0.002)
    const seam = (t) => {
      const y = 0.67 + 0.077 * t ** 3
      return rearZ(s * (0.34 + 0.203 * (1 - (1 - t) ** 1.265)), y, 0.002)
    }
    const rise = (t) => {
      const q = s * (0.783 + 0.103 * t)
      const p = vec(backAt(q, archTop(true, q)), rear(q, 0), t)
      p[0] -= 0.012 * sin(PI * t) * (1 - q ** 6) + 0.001
      p[1] += 0.002
      p[2] += 0.008 * q * sin(PI * t)
      return p
    }
    for (const f of [lip, seam, rise]) {
      tube(f, 0.0036, 'shadow', 22, 5)
      trace(f, 41, 0.75)
    }
    const sensor = (x, y) => {
      const ring = (t) => rearZ(x + 0.009 * cos(tau * t), y + 0.009 * sin(tau * t), 0.0015)
      tube(ring, 0.0018, 'shadow', 14, 4)
    }
    sensor(s * 0.344, 0.573)
    sensor(s * 0.697, 0.699)
    const reflect = (u, v) => rearZ(s * (0.583 + 0.174 * u), 0.36 + 0.024 * v + 0.004 * u, 0.007)
    patch(reflect, 23, 3, 'lens')
    for (const i of [0, 1]) tube((t) => reflect(t, i), 0.003, 'shadow', 22, 4)
    trace((t) => reflect(t, 0.5), 35, 0.467, group, 1)
  }
  const handle = (u, v) => rearZ((2 * u - 1) * (0.049 + 0.022 * v), 0.645 + 0.03 * v, 0.003)
  patch(handle, 13, 4, 'shadow')
  sphere(backAt(0, 0.791, 0.004), [0.018, 0.027, 0.024], 'paint', group, 18, 8)
  sphere(backAt(0, 0.784, 0.021), [0.008, 0.012, 0.015], 'obsidian', group, 14, 6)
  // Folded leading edges and a raised central ridge form the chrome S.
  function emblem(f, half, y0, off) {
    const at = (a, b, h) => f(a * half, y0 + b * half, off + h)
    for (const sign of [-1, 1]) {
      const ribbon = (u, v) => {
        const a = vec([-1, 0.366], [0, 1], u)
        const b = vec([-0.26, 0.481], [-0.209, 0.534], u)
        const p = vec(a, b, v)
        p[1] -= 0.027 * sin(PI * u) * (1 - v)
        return at(sign * p[0], sign * p[1], 0.002 + 0.008 * sin(PI * v))
      }
      patch(ribbon, 7, 5, 'chrome')
      const wing = (u, v) => {
        const a = vec([0, 1], [1, 0.355], u)
        const b = vec([-0.209, 0.534], [1, 0.355], u)
        b[1] -= 0.245 * sin(PI * pow(u, 1.124))
        const p = vec(a, b, v)
        return at(sign * p[0], sign * p[1], 0.002 + 0.008 * sin(PI * v) * (1 - u ** 4))
      }
      patch(wing, 13, 6, 'chrome')
      for (const p of [wing, ribbon]) {
        for (const v of [0, 1]) tube((t) => p(t, v), 0.0014, 'rotor', 16, 4)
        trace((t) => p(t, 0.42), 8, 0.97)
      }
    }
    const slash = (u, v) => {
      const a = vec([-1, 0.366], [0.26, -0.481], u)
      const b = vec([-0.26, 0.481], [1, -0.366], u)
      return at(...vec(a, b, v), 0.002 + 0.008 * sin(PI * v))
    }
    patch(slash, 6, 5, 'chrome')
    for (const v of [0, 1]) tube((t) => slash(t, v), 0.0013, 'rotor', 15, 4)
    trace((t) => slash(t, 0.485), 15, 1)
  }
  // Plain car: logos and badges removed.
  // Italic SWIFT lettering cut into the front and rear show plates.
  const word = [
    [
      0,
      1,
      [
        [0.966, 0.884],
        [0.835, 1],
        [0.184, 1],
        [0.05, 0.888],
        [0.03, 0.643],
        [0.168, 0.531],
        [0.825, 0.462],
        [0.955, 0.342],
        [0.935, 0.119],
        [0.825, 0.014],
        [0.021, 0.014],
      ],
    ],
    [
      1.19,
      1.265,
      [
        [0, 1],
        [0.103, 0.014],
        [0.309, 0.014],
        [0.662, 0.834],
        [0.792, 0.014],
        [0.994, 0.014],
        [1.414, 1],
      ],
    ],
    [
      2.808,
      0.162,
      [
        [0, 0],
        [0, 1],
      ],
    ],
    [
      3.127,
      1,
      [
        [0, 0],
        [0, 1],
        [0.995, 1],
      ],
    ],
    [
      3.127,
      1,
      [
        [0, 0.548],
        [0.843, 0.548],
      ],
    ],
    [
      4.276,
      1,
      [
        [0, 1],
        [1.095, 1],
      ],
    ],
    [
      4.276,
      1,
      [
        [0.551, 1],
        [0.551, 0],
      ],
    ],
  ]
  function swift(f, x, y, w, h, off, finish, weight = 0.136) {
    for (const [start, _, path] of word) {
      const at = (a, b) => f(x + ((start + a + 0.368 * b) / 5.736 - 0.5) * w, y + (b - 0.5) * h, off)
      for (let n = 1; n < path.length; n++) {
        const [a, b] = path[n - 1],
          [c, d] = path[n]
        const dx = c - a,
          dy = d - b,
          l = hypot(dx, dy)
        patch(
          (u, v) => {
            const m = mix(-0.058, l + 0.058, u),
              r = (v - 0.5) * weight
            return at(a + (dx * m - dy * r) / l, b + (dy * m + dx * r) / l)
          },
          3,
          2,
          finish,
        )
      }
    }
  }
 
  for (const back of [true, false]) {
    const f = back ? rearZ : (z, y, d) => frontZ(-z, y, d)
    const yy = back ? 0.449 : 0.458,
      base = back ? 0.008 : 0.022
    const plate = (u, v) => f((u - 0.5) * 0.519, yy + 0.116 * (v - 0.5), base)
    patch(plate, 22, 8, 'shadow')
    for (const k of [0, 1]) {
      tube((t) => plate(t, k), 0.004, 'obsidian', 31, 5)
      tube((t) => plate(k, t), 0.004, 'obsidian', 11, 5)
      trace((t) => plate(t, k), 43, 0.72)
    }
  }
  // Smoked lens returns wrap onto each quarter panel. C-shaped light guides
  // sit in front of a ribbed reflector and individual LED optics.
  const lampAt = (s, u, v, off = 0.011) => {
    const q = mix(0.667 + 0.117 * v, 1.014 + 0.211 * v - 0.012 * abs(2 * v - 1) ** 7, u)
    const y = mix(0.747 - 0.019 * u + 0.027 * u ** 5, 0.989 + 0.005 * u, v)
    return backAt(s * q, y, off)
  }
  for (const s of [-1, 1]) {
    const lamp = (u, v, d) => lampAt(s, u, v, d)
    for (const k of [0, 1]) {
      patch((u, v) => lamp(u, k, mix(-0.001, 0.012, v)), 32, 1, 'obsidian')
      patch((u, v) => lamp(k, u, mix(-0.001, 0.012, v)), 12, 1, 'obsidian')
    }
    patch(lamp, 36, 10, 'obsidian')
    for (const i of [0, 1]) {
      tube((t) => lamp(t, i), 0.0066, 'shadow', 37, 5)
      tube((t) => lamp(i, t), 0.0063, 'shadow', 18, 5)
      trace((t) => lamp(t, i), 57, 0.69)
      trace((t) => lamp(i, t), 31, 0.68)
    }
    patch((u, v) => lamp(0.111 + 0.687 * u, 0.141 + 0.077 * v, 0.019), 19, 2, 'rotor')
    for (let j = 0; j < 8; j++) {
      const a = 0.182 + j * 0.072
      patch((u, v) => lamp(a + 0.068 * u, 0.349 + 0.158 * v, 0.018), 3, 2, 'rotor')
      patch((u, v) => lamp(a + 0.011 * u, 0.356 + 0.124 * v, 0.021), 1, 2, 'carbon')
      if (j % 2 === 0) {
        const led = (u, v, d) =>
          lamp(a + 0.038 + 0.047 * cos(tau * u) * v, 0.623 + 0.058 * sin(tau * u) * v, d)
        patch((u, v) => led(u, v, 0.018), 11, 2, 'carbon')
        tube((t) => led(t, 0.85, 0.019), 0.0014, 'rotor', 14, 4)
        sphere(lamp(a + 0.039, 0.625, 0.018), [0.006, 0.006, 0.006], 'rotor', group, 9, 5)
      }
    }
    const channels = [
      (u, v, d) => lamp(0.081 + 0.739 * u, 0.245 + 0.116 * v + 0.031 * u, d),
      (u, v, d) => lamp(0.078 + 0.091 * v, 0.26 + 0.603 * u, d),
      (u, v, d) => lamp(0.081 + 0.776 * u, 0.775 + 0.092 * v - 0.017 * u, d),
    ]
    for (const [k, F] of channels.entries()) {
      patch((u, v) => F(u, mix(-0.31, 1.31, v), 0.023), 33, 3, 'lens')
      patch((u, v) => F(u, v, 0.025), 33, 3, 'red')
      patch(
        (u, v) => F(k === 1 ? 0.058 + 0.854 * u : 0.063 + 0.934 * u, 0.476 + 0.181 * v, 0.026),
        33,
        1,
        'hot',
      )
      trace((t) => F(t, 0.45, 0.031), 47, 1, group, 1, 1.61)
    }
    const seam = (t) => flank(mix(-1.709, -1.549, t), mix(0.752, 0.61, t), s, 0.0014)
    tube(seam, 0.0021, 'shadow', 17, 4)
  }
  // Gloss black grille, diamond bars, LED projectors and lower fog lamps.
  const grille = (u, v, off = 0.008) => {
    const q = 2 * u - 1
    const z = q * (0.443 + 0.028 * sin(PI * v))
    return frontZ(z, mix(0.425 + 0.089 * q ** 6, 0.727 - 0.052 * q ** 4, v), off)
  }
  patch(grille, 33, 12, 'shadow')
  for (const i of [0, 1]) {
    tube((t) => grille(t, i), 0.009, 'obsidian', 50, 5)
    tube((t) => grille(i, t), 0.009, 'obsidian', 15, 5)
    trace((t) => grille(t, i), 64, 0.72)
  }
  for (let i = 0; i < 5; i++) {
    const h = 0.091 + 0.196 * i
    tube((t) => grille(t, h, 0.011), 0.0049, 'obsidian', 29, 4)
    for (let j = 0; j < 9; j++) {
      const x = (j + 0.053) / 9
      tube(
        (t) => grille(x + 0.095 * t, h + 0.059 * min(1, min(t, 1 - t) * 3.1), 0.016),
        0.0039,
        'carbon',
        4,
        3,
      )
      tube((t) => grille(x + 0.047, h - 0.119 * t, 0.013), 0.0036, 'obsidian', 2, 3)
    }
  }
  const lowerGate = (u, v) =>
    frontZ((2 * u - 1) * (0.628 - 0.211 * v), mix(0.259, 0.345, v) - 0.012 * abs(2 * u - 1) ** 6, 0.007)
  patch(lowerGate, 50, 5, 'obsidian')
  tube((t) => lowerGate(t, 0.39), 0.005, 'carbon', 31, 5)
  for (const s of [-1, 1]) {
    const fog = (u, v) =>
      frontZ(
        s * (0.473 + 0.239 * u),
        0.365 +
          0.114 * v +
          0.021 * u +
          0.048 * (1 - u) ** 3 * (1 - 2 * v) -
          0.018 * u ** 7 * (2 * v - 1),
        0.009,
      )
    patch(fog, 18, 7, 'obsidian')
    for (const v of [0, 1]) tube((t) => fog(t, v), 0.0061, 'carbon', 21, 4)
    sphere(fog(0.61, 0.4), [0.021, 0.035, 0.047], 'carbon', group, 20, 7)
    sphere(fog(0.597, 0.4), [0.023, 0.019, 0.021], 'white', group, 17, 8)
    const lamp = (u, v, off = 0.009) => {
      const q = mix(
        0.599 + 0.199 * v + 0.032 * (1 - v) ** 5,
        1.036 + 0.249 * v - 0.071 * (1 - v) ** 3,
        u,
      )
      return frontAt(
        s * q,
        0.595 +
          0.025 * u +
          (0.248 - 0.025 * u) * v +
          0.021 * (1 - u) ** 6 * (1 - v) +
          0.013 * u ** 5 * (1 - v),
        off,
      )
    }
    patch(lamp, 29, 10, 'obsidian')
    for (const i of [0, 1]) {
      tube((t) => lamp(t, i), 0.005, 'shadow', 27, 5)
      tube((t) => lamp(i, t), 0.005, 'shadow', 19, 5)
      trace((t) => lamp(t, i), 46, 0.74)
    }
    const optic = (u, v, off) => {
      const y = 0.737 + 0.046 * v * sin(tau * u)
      const q = 0.848 + 0.041 * v * cos(tau * u) + 0.117 * (y - 0.737)
      return frontAt(s * q, y, off)
    }
    patch((u, v) => optic(u, v, 0.013), 24, 4, 'rotor')
    patch((u, v) => optic(u, v * 0.768, 0.016), 24, 4, 'obsidian')
    patch((u, v) => optic(u, v * 0.52, 0.018), 24, 3, 'white')
    tube((t) => optic(t, 0.873, 0.016), 0.0037, 'steel', 23, 5)
    const led = (u, v) => {
      const q = 0.087 + 0.52 * u + 0.141 * v - 0.117 * u * v
      return lamp(q, 0.168 + 0.068 * u + 0.541 * v, 0.015)
    }
    for (const g of [(t) => led(t, 0), (t) => led(1, t)]) {
      tube(g, 0.0089, 'white', 19, 5)
      trace(g, 38, 0.98)
    }
    for (const i of [0, 1]) patch((u, v) => lamp(i, u, v * 0.011), 14, 1, 'obsidian')
  }
  // ZXi+ precision-cut 15-inch alloys and 185/65 R15 tyres.
  for (const cx of axles) {
    const wheel = new T.Group(),
      cz = cx < 0 ? 0.76 : 0.7575
    wheel.position.set(cx, cy, 0)
    wheel.name = (cx < 0 ? 'rear' : 'front') + ' axle'
    wheels.push(wheel)
    group.add(wheel)
    for (const s of [-1, 1]) {
      const W = (a, r, z) => [r * cos(a), r * sin(a), s * (cz + z)]
      const disk = (r, z, finish, inner = 0.001, n = 38) =>
        patch((u, v) => W(tau * u, mix(inner, r, v), z), n, 1, finish, wheel)
      const rim = (r, z, d, finish, n = 56) => {
        const p = (t) => W(t * tau, r, z)
        tube(p, d, finish, n, 4, wheel)
        if (finish !== 'shadow') trace(p, 78, 0.68, wheel)
      }
      const sidewall = (u, v) => {
        const a = v * PI
        return W(
          tau * u,
          0.19 + 0.121 * pow(sin(a), 0.534),
          0.0925 * Math.sign(cos(a)) * pow(abs(cos(a)), 0.501),
        )
      }
      patch(sidewall, 56, 14, 'rubber', wheel)
      dots(sidewall, 91, 23, 0.345, wheel)
      for (const r of [0.211, 0.267]) {
        const a = Math.asin(pow((r - 0.19) / 0.121, 1 / 0.534))
        rim(r, 0.0925 * pow(cos(a), 0.501), 0.0017, 'rubber', 52)
      }
      for (let i = 0; i < 3; i++) rim(0.31, 0.039 * (i - 1), 0.0021, 'shadow', 53)
      disk(0.199, 0.011, 'shadow')
      disk(0.186, 0.096, 'shutter', 0.027, 46)
      disk(0.133, 0.038, 'rotor')
      disk(0.079, 0.046, 'carbon')
      rim(0.191, 0.089, 0.008, 'steel')
      rim(0.184, 0.086, 0.005, 'carbon')
      rim(0.131, 0.044, 0.002, 'rotor')
      rim(0.053, 0.09, 0.003, 'obsidian', 22)
      disk(0.061, 0.084, 'obsidian')
      disk(0.026, 0.089, 'carbon')
      rim(0.026, 0.09, 0.0018, 'rotor', 19)
      for (let j = 0; j < 5; j++) {
        const angle = (j * tau) / 5
        const nut = W(angle + 0.521, 0.041, 0.09)
        sphere(nut, [0.008, 0.008, 0.006], 'steel', wheel, 7, 4)
        const spoke = (u, v, z = 0) =>
          W(
            angle + s * (0.102 + 0.146 * u - 0.167 * u ** 7 + (v - 0.5) * (0.312 + 0.23 * u ** 3)),
            mix(0.044, 0.192, u),
            0.086 + 0.005 * sin(u * PI) + z,
          )
        patch(spoke, 9, 2, 'steel', wheel)
        patch((u, v) => spoke(u, 0.099 + 0.101 * v, 0.0015), 10, 1, 'carbon', wheel)
        dots(spoke, 16, 5, 0.91, wheel)
        const returnSpoke = (u, v) =>
          W(
            angle + s * (0.222 + 0.31 * u + 0.271 * v),
            mix(0.056, 0.187, u),
            0.074 + 0.004 * sin(u * PI),
          )
        patch(returnSpoke, 5, 1, 'obsidian', wheel)
        for (const v of [0, 1]) patch((u, t) => spoke(u, v, -0.029 * t), 10, 1, 'carbon', wheel)
      }
      const caliper = (u, v) =>
        W(0.725 * (u - 0.5) + (cx > 0 ? PI : 0), mix(0.084, 0.138, v), 0.061).map(
          (p, i) => p + wheel.position.getComponent(i),
        )
      patch(caliper, 8, 2, 'brake')
      dots(caliper, 11, 6, 0.52)
    }
  }
  const lidar = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: T.NormalBlending,
    toneMapped: false,
    uniforms: { split, toCar: inv, pixels },
    vertexShader: `
      attribute vec3 sampleStyle;
      uniform mat4 toCar;
      uniform float split, pixels;
      varying vec4 pointColor;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        float x=(toCar*modelMatrix*vec4(position,1.)).x;
        float size=pixels*projectionMatrix[1][1]*.00587/max(.01,-p.z);
        float wave=exp(-abs(x-split)*8.);
        p.xyz-=normalize(p.xyz)*.041;
        gl_Position=projectionMatrix*p;
        if(x<split-.01)gl_Position.w=-1.;
        gl_PointSize=clamp(size*sampleStyle.z*(1.+.45*wave),1.47,9.);
        vec3 pearl=mix(vec3(.815,.89,.97),vec3(1.,.3,.135),sampleStyle.y);
        pointColor=vec4(pearl,sampleStyle.x*(1.35+1.71*wave));
      }`,
    fragmentShader: `
      varying vec4 pointColor;
      void main(){
        vec2 uv=gl_PointCoord*2.-1.;
        float falloff=1.-smoothstep(.21,1.,dot(uv,uv));
        gl_FragColor=vec4(pointColor.rgb,pointColor.a*falloff);
      }`,
  })
  const cloud = [],
    lights = []
  const dims = new T.Vector2()
  const setUniforms = (renderer) => {
    inv.value.copy(group.matrixWorld).invert()
    if (renderer.getDrawingBufferSize) pixels.value = renderer.getDrawingBufferSize(dims).y
  }
  for (const [parent, entry] of buckets) {
    for (const [name, { positions, idx, custom }] of Object.entries(entry.parts)) {
      const g = new T.BufferGeometry()
      g.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
      g.setIndex(idx)
      g.computeVertexNormals()
      const normal = g.attributes.normal
      for (const [j, n] of custom) normal.setXYZ(j, n.x, n.y, n.z)
      g.computeBoundingSphere()
      const obj = new T.Mesh(g, materials[name])
      obj.name = name
      obj.onBeforeRender = setUniforms
      parent.add(obj)
    }
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(entry.dots, 3))
    geo.setAttribute('sampleStyle', new T.Float32BufferAttribute(entry.attrs, 3))
    const points = new T.Points(geo, lidar)
    points.renderOrder = 3
    points.visible = false
    points.onBeforeRender = setUniforms
    cloud.push(points)
    parent.add(points)
  }
  // Red light scatter and two asymmetrical ground reflections.
  const field = 128,
    arr = new Uint8Array(field * field * 4)
  for (let i = 0; i < field; i++)
    for (let j = 0; j < field; j++) {
      const d = hypot(i - (field - 1) / 2, j - (field - 1) / 2) / (field * 0.5),
        idx = (i * field + j) * 4
      arr[idx] = arr[idx + 1] = arr[idx + 2] = 255
      arr[idx + 3] = Math.round(
        255 * clamp(0.515 * exp(-d * d * 6) + 0.485 * exp(-d * d * 24) - 0.0015),
      )
    }
  const texture = new T.DataTexture(arr, field, field, T.RGBAFormat)
  texture.magFilter = T.LinearFilter
  texture.minFilter = T.LinearFilter
  texture.needsUpdate = true
  // Compact point sprites model the camera's light diffusion. Their apparent
  // radii scale in metres and the beam attenuates as it turns away.
  const flares = [],
    sides = [],
    intensity = []
  function flare(p, n, r, a, temp) {
    flares.push(...p)
    sides.push(...n)
    intensity.push(r, a, temp)
  }
  for (const s of [-1, 1]) {
    flare(lampAt(s, 0.12, 0.59, 0.032), [-1, 0, s * 0.06], 0.462, 0.647, 0)
    flare(lampAt(s, 0.45, 0.295, 0.032), [-1, 0, s * 0.14], 0.41, 0.391, 0)
    flare(lampAt(s, 0.57, 0.82, 0.032), [-0.67, 0, s * 0.65], 0.326, 0.449, 0)
    flare(lampAt(s, 0.735, 0.796, 0.032), [-0.37, 0, s], 0.299, 0.38, 0)
    flare(frontAt(s * 0.817, 0.731, 0.042), [1, 0, s * 0.56], 0.54, 0.69, 1)
    flare(frontAt(s * 1.057, 0.703, 0.037), [0.49, 0, s], 0.412, 0.51, 1)
    const m = new T.MeshBasicMaterial({
      map: texture,
      color: 0xf72402,
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
      side: T.DoubleSide,
    })
    const glow = new T.Mesh(new T.PlaneGeometry(2.55, 0.693), m)
    glow.rotation.x = -PI / 2
    glow.position.set(-2.27, 0.016, s * 0.654)
    group.add(glow)
    lights.push([m, 0.368])
  }
  const scatterGeo = new T.BufferGeometry()
  scatterGeo.setAttribute('position', new T.Float32BufferAttribute(flares, 3))
  scatterGeo.setAttribute('direction', new T.Float32BufferAttribute(sides, 3))
  scatterGeo.setAttribute('intensity', new T.Float32BufferAttribute(intensity, 3))
  const scatter = new T.Points(
    scatterGeo,
    new T.ShaderMaterial({
      uniforms: { split, pixels },
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      toneMapped: false,
      vertexShader: `
      attribute vec3 direction, intensity;
      uniform float split,pixels;
      varying vec3 fcolor;
      void main(){
        vec4 eye=modelViewMatrix*vec4(position,1.);
        vec3 toEye=normalize(-eye.xyz);
        float facing=smoothstep(-.14,.72,dot(normalize(normalMatrix*direction),toEye));
        float body=position.x>split?.29:1.;
        float gain=intensity.y*facing*body;
        fcolor=mix(vec3(1.,.17,.027),vec3(.84,.89,1.),intensity.z)*gain;
        gl_PointSize=max(1.,.5*intensity.x*pixels*projectionMatrix[1][1]/max(.05,-eye.z));
        eye.xyz+=toEye*.195;
        gl_Position=projectionMatrix*eye;
      }`,
      fragmentShader: `
      varying vec3 fcolor;
      void main(){
        vec2 p=(gl_PointCoord-.5)*2.;
        float f=1.-smoothstep(.19,.97,length(p));
        float glow=exp(-dot(p,p)*7.)*.64+exp(-p.x*p.x*4.-p.y*p.y*180.)*.64;
        gl_FragColor=vec4(fcolor,glow*f);
      }`,
    }),
  )
  scatter.renderOrder = 5
  scatter.onBeforeRender = setUniforms
  group.add(scatter)
  buckets.clear()
  let previousTime = null,
    rotation = 0
  function update(time = 0, speed = 0, scan = 0) {
    const elapsed = previousTime === null ? 0 : time - previousTime
    previousTime = time
    shutter.value = scan > 0.999 ? 0 : clamp(abs(speed) / 18)
    rotation = (rotation - (speed * elapsed) / cy) % tau
    for (const w of wheels) w.rotation.z = rotation
    split.value = mix(2.132, -2.132, clamp(scan))
    for (const p of cloud) p.visible = scan > 0.0001
    for (const [m, a] of lights) m.opacity = a * (1 - 0.54 * smooth((scan - 0.893) / 0.097))
  }
  update()
  return { group, update }
}
