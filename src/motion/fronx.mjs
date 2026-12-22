// Procedural Maruti Suzuki FRONX Alpha Turbo, dual-tone silver.
// 3.995 m long, 1.765 m wide, 1.550 m high. Wheelbase 2.520 m, tyres 195/60 R16.
export function makeCar(T) {
  const group = new T.Group(),
    wheels = []
  group.name = 'Ravity • Maruti Suzuki FRONX Alpha Turbo'
  const { sin, cos, pow, sqrt, abs, max, min, exp, PI, hypot } = Math,
    tau = PI * 2
  const clamp = (x) => Math.max(0, Math.min(1, x))
  const mix = (a, b, t) => a + (b - a) * t,
    smooth = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x)),
    bell = (x) => exp(-x * x)
  const vec = (a, b, t) => a.map((x, i) => mix(x, b[i], t))
  const inv = { value: new T.Matrix4() },
    pixels = { value: 600 }
  function surfaceShader(shader) {
    shader.uniforms.toCar = inv
    shader.vertexShader =
      'uniform mat4 toCar; varying vec3 surfacePt;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\nsurfacePt=(toCar*modelMatrix*vec4(position,1.)).xyz;',
      )
    shader.fragmentShader =
      'varying vec3 surfacePt;\n' +
      shader.fragmentShader.replace(
        '#include <opaque_fragment>',
        `#include <opaque_fragment>
      float carX=surfacePt.x;
      float heightFalloff=.51+.49*smoothstep(.105,.88,surfacePt.y);
      float wheelDistance=length(vec2(abs(carX+.074)-1.26,surfacePt.y-.3202));
      float underArch=1.-.69*smoothstep(.08,.35,surfacePt.y)*smoothstep(.215,.333,wheelDistance)*(1.-smoothstep(.343,.39,wheelDistance));
      gl_FragColor.rgb*=heightFalloff*underArch;`,
      )
  }
  const mat = (color, metalness, roughness, extra = {}) =>
    new T.MeshStandardMaterial({ color, metalness, roughness, ...extra })
  const materials = {
    paint: new T.MeshPhysicalMaterial({
      color: 0xb0b7bc,
      metalness: 0.677,
      roughness: 0.257,
      clearcoat: 0.91,
      clearcoatRoughness: 0.122,
    }),
    roof: mat(0x111619, 0.43, 0.186, { envMapIntensity: 0.386 }),
    cladding: mat(0x303236, 0.093, 0.508, { envMapIntensity: 0.53 }),
    glass: mat(0x080e11, 0.12, 0.119, { envMapIntensity: 0.364 }),
    lettering: new T.MeshBasicMaterial({ color: 0xe7e7df, toneMapped: false }),
    obsidian: mat(0x080a0d, 0.42, 0.177, { envMapIntensity: 0.48 }),
    shadow: mat(0x07090c, 0.07, 0.71, { envMapIntensity: 0.15 }),
    rubber: mat(0x2c2e30, 0.025, 0.526, { envMapIntensity: 0.63 }),
    carbon: mat(0x28292b, 0.52, 0.35, { envMapIntensity: 0.63 }),
    steel: mat(0xc3c6ca, 0.794, 0.294, { emissive: 0x232629 }),
    rotor: mat(0x787c81, 0.71, 0.407, { emissive: 0x161920 }),
    brake: mat(0x46494e, 0.47, 0.27, { emissive: 0x191a1d }),
    lens: mat(0x420507, 0.27, 0.18, { emissive: 0x420303 }),
    chrome: mat(0xe1e5e9, 0.91, 0.142, { emissive: 0x484a4d }),
    red: new T.MeshBasicMaterial({ color: new T.Color(1.02, 0.009, 0.007), toneMapped: false }),
    hot: new T.MeshBasicMaterial({ color: new T.Color(1.06, 0.076, 0.027), toneMapped: false }),
    white: new T.MeshBasicMaterial({ color: new T.Color(0.77, 0.835, 0.92), toneMapped: false }),
  }
  for (const m of Object.values(materials)) {
    m.side = T.DoubleSide
    m.onBeforeCompile = surfaceShader
    m.customProgramCacheKey = () => 'ravity-fronx-1'
  }
  // Local contact darkening below both handles, the mirrors and lamp bezels.
  materials.paint.onBeforeCompile = (shader) => {
    surfaceShader(shader)
    shader.fragmentShader = shader.fragmentShader.replace(
      'float carX=surfacePt.x;',
      `

      vec3 p=surfacePt;
      float side=smoothstep(.69,.825,abs(p.z));
      float handleX=abs(abs(p.x+.589)-.455);
      float handleY=p.y-.899+.069*p.x;
      float mirror=length((p.xy-vec2(.584,1.052))*vec2(3.5,7.5));
      float shade=.184*exp(-mirror*mirror*2.89);
      shade+=.42*exp(-handleX*handleX*123.-handleY*handleY*1796.);
      shade+=.29*exp(-79.*abs(p.y-.927))*smoothstep(1.58,1.71,-p.x);
      shade+=.084*exp(-abs(length(vec2(abs(p.x+.074)-1.26,p.y-.32))-.512)*35.);
      float lip=1.-smoothstep(0.,.067,abs(p.y-.721));
      float recess=.28*lip+.32*exp(-56.*abs(p.y-.989))*(1.-smoothstep(.28,.404,abs(p.z)));
      float hatch=smoothstep(1.845,1.92,-p.x);
      float overhang=smoothstep(1.1,1.153,p.y)*smoothstep(1.402,1.589,-p.x);
      gl_FragColor.rgb*=(1.-shade*side)*(1.-recess*hatch)*(1.-.18*overhang);
      float carX=surfacePt.x;`,
    )
  }
  materials.paint.customProgramCacheKey = () => 'ravity-fronx-clearcoat'

  // Laminated glass absorbs cabin light through a smoked interlayer. Project
  // the headrests and opposite apertures along the eye ray to preserve parallax.
  materials.glass.onBeforeCompile = (shader) => {
    surfaceShader(shader)
    shader.vertexShader =
      'attribute vec3 windowCoords; varying vec3 glassUV;\n' +
      shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nglassUV=windowCoords;')
    shader.fragmentShader =
      `
    uniform mat4 toCar;
    varying vec3 glassUV;
    float cabinEdge(vec2 p,vec2 halfSize,float radius,float fade){
      vec2 d=abs(p)-halfSize+radius;
      float sdf=length(max(d,0.))+min(max(d.x,d.y),0.)-radius;
      return 1.-smoothstep(-fade,fade,sdf);
    }
    ` +
      shader.fragmentShader.replace(
        'float carX=surfacePt.x;',
        `
      if(glassUV.z>2.5){
        // Convex door mirror. The outer rolled border is shaded by its housing.
        gl_FragColor.rgb*=.71+.16*(1.-smoothstep(.836,.976,glassUV.y));
        gl_FragColor.rgb+=vec3(.017,.024,.03)*(1.-smoothstep(.84,1.,glassUV.y));
      }else{
      vec3 p=surfacePt;
      vec3 ray=normalize(p-(toCar*vec4(cameraPosition,1.)).xyz);
      vec2 uv=glassUV.xy;
      float side=1.-step(.5,glassUV.z);
      float aft=step(1.5,glassUV.z);
      float front=1.-side-aft;
      float eta=clamp(dot(normal,normalize(vViewPosition)),.0,1.);
      // The opaque ceramic border narrows towards the centre of the header.
      vec2 scale=vec2(mix(1.32,1.827,side),mix(.59,.349,side));
      vec2 bounds=vec2(.458-.036*aft+.024*side,.451-.011*aft-.017*front);
      float border=cabinEdge((uv-.5)*scale,bounds*scale,.073,.012);
      float clear=border*(1.-.52*smoothstep(.846,.992,uv.y));
      vec3 nearSeat=p+ray*.319/max(.36,abs(ray.z));
      vec3 farDoor=p+ray*1.256/max(.32,abs(ray.z));
      vec3 rearSeat=p+ray*.465/max(.38,ray.x);
      vec3 dashboard=p+ray*.485/max(.38,-ray.x);
      // Headrests, shoulders and the opposing B pillar through the side glass.
      float lean=nearSeat.x+.24*(nearSeat.y-1.18);
      float fore=cabinEdge(vec2(lean+.142,nearSeat.y-1.209),vec2(.072,.092),.042,.021);
      float backSeat=cabinEdge(vec2(lean+1.008,nearSeat.y-1.182),vec2(.076,.09),.045,.022);
      float headX=min(abs(lean+.11),abs(lean+.978));
      float shoulder=cabinEdge(vec2(headX,nearSeat.y-.998),vec2(.103,.126),.059,.032);
      float seat=max(max(fore,backSeat),shoulder);
      float opposite=cabinEdge(vec2(farDoor.x+.29,farDoor.y-1.21),vec2(.844,.157),.084,.042);
      opposite*=smoothstep(.055,.132,abs(farDoor.x+.368+.188*(farDoor.y-1.205)));
      float pass=side*opposite*(1.-.89*seat);
      float head=cabinEdge(vec2(abs(rearSeat.z)-.351,rearSeat.y-1.173),vec2(.116,.082),.031,.027);
      float middle=cabinEdge(vec2(rearSeat.z,rearSeat.y-1.115),vec2(.103,.073),.034,.027);
      float hatch=clear*aft*smoothstep(1.075,1.175,rearSeat.y)*(1.-.84*max(head,middle));
      float shade=aft*(1.-smoothstep(.61,.983,uv.y));
      float dash=front*smoothstep(1.,1.129,dashboard.y)*(1.-smoothstep(.75,.981,uv.y));
      float sight=(.146+.735*pass+.671*hatch+.409*dash)*clear;
      float density=mix(.226,1.,smoothstep(.108,.823,eta));
      vec3 glow=mix(vec3(.019,.031,.032),vec3(.047,.069,.072),smoothstep(.012,.89,uv.y));
      gl_FragColor.rgb*=mix(.717,.919,border)*(1.-.41*aft*(1.-shade));
      gl_FragColor.rgb+=density*(vec3(.00186,.004,.0054)+sight*glow);
      // Screen-printed heater wires fade when they fall below a pixel.
      float thread=uv.y*10.3+.25;
      float pixel=max(.012,fwidth(thread));
      float wire=1.-smoothstep(0.,.62*pixel,abs(fract(thread+.5)-.5));
      gl_FragColor.rgb*=1.-.28*aft*border*min(1.,.039/pixel)*wire;
      }
      float carX=surfacePt.x;`,
      )
  }
  materials.glass.customProgramCacheKey = () => 'ravity-fronx-glass'
  materials.red.onBeforeCompile = (shader) => {
    surfaceShader(shader)
    shader.fragmentShader = shader.fragmentShader.replace(
      'float carX=surfacePt.x;',
      `
      gl_FragColor.rgb*=mix(.324,1.,smoothstep(.671,.769,surfacePt.y));
      float carX=surfacePt.x;`,
    )
  }
  materials.red.customProgramCacheKey = () => 'ravity-fronx-reflectors'
  materials.hot.onBeforeCompile = (shader) => {
    surfaceShader(shader)
    shader.fragmentShader = shader.fragmentShader.replace(
      'gl_FragColor.rgb*=heightFalloff*underArch;',
      `
      float z=abs(surfacePt.z);
      float strip=1.-smoothstep(.465,.512,z);
      float core=exp(-pow(abs(surfacePt.y-1.002)*93.,2.));
      float facet=sin((z+surfacePt.x*.39+surfacePt.y*.36)*508.);
      float fade=1.-smoothstep(.002,.008,fwidth(z));
      float ribs=(1.-strip)*(.93+.07*fade*facet);
      float warmth=mix(.041+.167*core,.226,strip);
      gl_FragColor.rgb=vec3(1.1,.79*warmth,.275*warmth)*max(.78,ribs+strip);`,
    )
  }
  materials.hot.customProgramCacheKey = () => 'ravity-fronx-led'
  // A satin, lightly textured arch and sill. The top catches the key light,
  // but the inner return falls into the wheel well.
  materials.cladding.onBeforeCompile = (shader) => {
    surfaceShader(shader)
    shader.fragmentShader = shader.fragmentShader.replace(
      'gl_FragColor.rgb*=heightFalloff*underArch;',
      `
      float outer=length(vec2((abs(surfacePt.x+.074)-1.26)*1.067,surfacePt.y-.3202));
      float rolled=smoothstep(.353,.476,outer);
      float clampedSide=smoothstep(.73,.809,abs(surfacePt.z));
      float falloff=heightFalloff*mix(.41,1.,rolled);
      gl_FragColor.rgb*=(.77+.93*falloff)*(.45+.55*heightFalloff);
      gl_FragColor.rgb+=vec3(.0052,.0058,.0064)*falloff*clampedSide;
      gl_FragColor.rgb*=1.-.166*smoothstep(.474,.515,outer)*clampedSide;`,
    )
  }
  materials.cladding.customProgramCacheKey = () => 'ravity-fronx-cladding'
  // The tyre reads separately from its wheel arch even in soft light. A pair
  // of fine sidewall beads catches the rim light without spinning highlights.
  materials.rubber.onBeforeCompile = (shader) => {
    surfaceShader(shader)
    shader.fragmentShader = shader.fragmentShader.replace(
      'gl_FragColor.rgb*=heightFalloff*underArch;',
      `

      float y=surfacePt.y;
      float radius=wheelDistance;
      float sideSpace=abs(surfacePt.z)-mix(.765,.76,step(.0,surfacePt.x));
      float side=smoothstep(.052,.093,abs(sideSpace));
      float tread=1.-smoothstep(.302,.32,radius);
      float occlusion=(.3+.7*smoothstep(.0,.131,y))*(1.-.62*smoothstep(.466,.637,y));
      float bead=1.-smoothstep(.002,.005,abs(radius-.219));
      float ridge=1.-smoothstep(.001,.005,abs(radius-.268));
      float shoulder=1.-smoothstep(.002,.009,abs(radius-.286));
      float grooved=1.-smoothstep(.001,.004,abs(mod(sideSpace+.0195,.039)-.0195));
      float light=.34+.66*smoothstep(.137,.46,y);
      vec3 foam=vec3(.0072,.008,.0086)*light;
      vec3 rubber=gl_FragColor.rgb*.67+foam;
      float ring=cos(radius*417.);
      float aa=1.-smoothstep(.003,.009,fwidth(radius));
      rubber*=1.+side*(.037*ring*aa+.172*ridge+.226*shoulder-.31*bead);
      rubber*=1.-.42*(1.-side)*grooved;
      gl_FragColor.rgb=rubber*occlusion*mix(.462,1.,tread)*(.68+.32*side);`,
    )
  }
  materials.rubber.customProgramCacheKey = () => 'ravity-fronx-tyres'
  // Exposure integrates five machined spokes over their true angular arc. At
  // speed the spinning wheel settles into concentric bands, with a faint sweep.
  const shutter = { value: 0 }
  materials.shutter = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    toneMapped: false,
    uniforms: { shutter, toCar: inv },
    vertexShader: `
      uniform mat4 toCar;
      varying vec3 localPt,carPt;
      void main(){
        localPt=position;
        carPt=(toCar*modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader: `
      uniform float shutter;
      varying vec3 localPt,carPt;

      float exposure(float phase,float thickness,float sweep){
        const float stepAngle=1.25663706;
        float mid=abs(mod(phase+.5*stepAngle,stepAngle)-.5*stepAngle);
        float left=max(mid-.5*sweep,-.5*thickness);
        float right=min(mid+.5*sweep,.5*thickness);
        return (max(0.,right-left)+max(0.,.5*(sweep+thickness)+mid-stepAngle))/sweep;
      }
      void main(){
        if(shutter<.001)discard;
        float r=length(localPt.xy),u=clamp((r-.044)/.16,0.,1.);
        float x=atan(localPt.y,localPt.x)*sign(localPt.z)-.128-.145*u+.229*pow(u,6.);

        float sweep=max(.001,.821*shutter);
        float width=.243-.147*u+.069*pow(u,5.);
        float fork=.066+.293*smoothstep(.18,.88,u);
        float a=exposure(x+.41*fork,width,sweep);
        float b=exposure(x-.59*fork,width*.85,sweep);
        // A second, softer shutter interval smooths the end of each spoke.
        float tail=exposure(x+.41*fork,width,1.23*sweep)+.71*exposure(x-.59*fork,width*.85,1.23*sweep);
        float cover=clamp(.61*(a+.71*b)+.39*tail,0.,1.);
        // The brake stays put behind the rotating face. Scored rotor and
        // caliper occlusion remain visible through the split spokes.
        float front=step(0.,carPt.x);
        vec2 local=carPt.xy-vec2(mix(-1.334,1.186,front),.3202);
        float phi=atan(local.y,local.x);
        float aa=clamp(fwidth(r),.0001,.018);
        float high=smoothstep(-.169,.164,local.y);
        float shade=.56+.38*high;
        float disc=smoothstep(.064,.084,r)*(1.-smoothstep(.125,.136,r));
        float caliper=1.-smoothstep(.004,.017,length(max(abs(vec2(local.x+mix(-.112,.112,front),local.y)) - vec2(.015,.042),0.)));
        float grooves=(.045*cos(r*763.)+.036*cos(r*451.))*(1.-smoothstep(.002,.006,aa));
        float polish=.34+.74*pow(abs(cos(phi-.53)),3.)+.34*pow(abs(cos(phi+1.44)),5.);
        float brushed=.88+.114*sin(.35+u*6.4)+.055*cos(128.*r);
        float seat=smoothstep(.173,.191,r);
        float lip=1.-smoothstep(.001,.006,abs(r-.192));
        float rotorEdge=1.-smoothstep(.001,.0038,abs(r-.13));
        float cap=1.-smoothstep(.039,.065,r);
        float barrel=.008+.028*disc*(1.+grooves)+.026*rotorEdge+.054*caliper;
        float spoke=.655*cover*brushed;
        float faceLight=spoke*polish*(1.-.65*seat);
        float metal=barrel*(1.-cover)+1.10*faceLight+(.062+.045*high)*lip;
        metal+=.035*exp(-abs(r-.171)*283.)+.039*exp(-abs(r-.053)*277.);
        metal=mix(metal,.075+.037*cos(r*218.),cap);
        vec3 color=vec3(.947,.98,1.)*sqrt(max(.0004,metal)*shade*(.66+.34*high));
        // wheel telemetry
        gl_FragColor=vec4(color,smoothstep(.003,.774,shutter)*(.986-.16*cap));
      }`,
  })
  materials.shutter.forceSinglePass = true
  // Batch by finish. Independent wheel groups preserve real angular motion.
  const buckets = new Map(),
    dataFor = (parent = group) => {
      if (!buckets.has(parent)) buckets.set(parent, {})
      return buckets.get(parent)
    }
  function patch(f, U, V, material = 'paint', parent = group, optNormal) {
    const parts = dataFor(parent),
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
  function tube(fn, r, material = 'shadow', n = 32, sides = 5, parent = group) {
    // Thin trim only projects a few pixels, retain more segments on circles.
    if (typeof r === 'number') {
      if (r <= 0.0036) sides = min(sides, 3)
      else if (r < 0.012) sides = min(sides, 4)
      if (n > 12) n = Math.round(n * (r < 0.004 ? 0.59 : 0.76))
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
          (k, j) => k + radius * (cos(v * tau) * side.getComponent(j) + sin(v * tau) * up.getComponent(j)),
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
            c.map((x, i) => x + size[i] * (axis === i ? 0.5 * s : (axis + 1) % 3 === i ? u - 0.5 : v - 0.5)),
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

  // Cross sections sampled along the beltline, with the nose facing +X.
  const tail = -1.773,
    nose = 1.632,
    cy = 0.3202,
    ar = 0.365,
    axles = [-1.334, 1.186]
  const archX = (x) => abs(abs(x + 0.074) - 1.26)
  const width = spline([
    [tail, 0.826],
    [-1.58, 0.852],
    [-1.334, 0.86],
    [-1, 0.853],
    [-0.72, 0.837],
    [-0.25, 0.831],
    [0.5, 0.836],
    [0.85, 0.853],
    [1.186, 0.861],
    [1.44, 0.847],
    [nose, 0.803],
  ])
  const shoulder = spline([
    [tail, 1.066],
    [-1.38, 1.052],
    [-0.85, 1.012],
    [-0.3, 0.985],
    [0.04, 0.981],
    [0.58, 0.995],
    [1.04, 1.014],
    [1.34, 0.992],
    [nose, 0.956],
  ])
  const belt = spline([
    [tail, 1.154],
    [-1.6, 1.145],
    [-1.41, 1.128],
    [-1.2, 1.104],
    [-0.376, 1.05],
    [0.47, 1.029],
    [0.805, 1.068],
  ])
  const sill = spline([
    [tail, 0.302],
    [-1.46, 0.271],
    [-0.926, 0.244],
    [-0.25, 0.241],
    [0.68, 0.24],
    [1.35, 0.252],
    [nose, 0.267],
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
    0, 0.035, 0.079, 0.118, 0.15, 0.194, 0.233, 0.275, 0.329, 0.42, 0.5, 0.57, 0.63, 0.69, 0.75, 0.79, 0.83,
    0.866, 0.89, 0.915, 0.936, 0.958, 0.973, 0.988, 1,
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
    const skirt = smooth((x + 0.962) / 0.48) * smooth((0.813 - x) / 0.45)
    const cut =
      0.021 * smooth((y - floor - 0.071) / 0.12) * bell((y - floor - 0.188 + 0.041 * x) / 0.118) * skirt
    const accent = 0.0024 * bell((y - top + 0.071) / 0.056) - 0.003 * bell((y - top + 0.022) / 0.031)
    const sculpt =
      (0.0086 * bell((y - top + 0.044) / 0.032) - 0.006 * bell((y - top + 0.175) / 0.076)) *
      smooth((abs(x + 0.12) - 0.46) / 0.76)
    const base = panel(v) - cut - accent + sculpt + 0.014 * bell((v - 0.581) / 0.334) * skirt
    const hx = abs(x + 0.589) - 0.455
    const recess = 0.0042 * bell(hx / 0.073) * bell((y - top + 0.074) / 0.047)
    const z =
      width(x) +
      mix(base, fender(v), 1 - smooth((gap - 0.036) / 0.166)) -
      recess +
      0.0035 * bell((gap - 0.038) / 0.052) +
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
  for (let i = 1; i < 72; i++) {
    const x = mix(tail, nose, i / 72)
    if (archX(x) > ar) anchors.push(x)
  }
  for (const cx of axles) {
    for (let i = 0; i <= 32; i++) anchors.push(cx + ar * cos((PI * i) / 32))
    for (const s of [-1, 1]) for (let i = 1; i <= 3; i++) anchors.push(cx + s * (ar + 0.012 * (i / 3) ** 2))
  }
  for (const handle of [-1.044, -0.134]) {
    for (let i = -5; i <= 5; i++) anchors.push(handle + 0.021 * i)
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

        tube(post, 0.005, 'cladding', 8, 4)
        patch(
          (u, v) => {
            const x = cx + sign * (ar + 0.07 * u + 0.01 * v * v)
            return flank(x, mix(cy, sill(x), v), s, 0.014 + 0.004 * sin(PI * u))
          },
          6,
          7,
          'cladding',
        )
      }
      // The FRONX carries squared, raised wheel surrounds over round inner liners.
      function surround(u, v) {
        const a = u * PI,
          c = cos(a),
          d = sin(a)
        const x = cx + mix(ar * c, 0.434 * Math.sign(c) * abs(c) ** 0.745, v)
        const y = cy + mix(ar * d, 0.496 * d ** 0.771, v)
        return flank(x, y, s, 0.011 + 0.0046 * sin(PI * v) - 0.013 * smooth((v - 0.83) / 0.17))
      }
      patch(surround, 52, 7, 'cladding')
      patch((u, v) => vec(arch(u, -0.003), surround(u, 0), v), 64, 1, 'cladding')
      tube((t) => arch(t, -0.005), 0.008, 'shadow', 54, 5)
      tube((t) => surround(t, 0.02), 0.003, 'cladding', 55, 4)
      const notch = (t) => surround(0.402 + 0.196 * t, 0.592 - 0.183 * (2 * t - 1) ** 6)
      tube(notch, 0.00203, 'shadow', 16, 3)
    }
    function rocker(u, v) {
      const x = mix(-0.964, 0.816, u),
        y = sill(x) + v * (0.161 - 0.01 * u)
      return flank(x, y, s, 0.01 + 0.008 * sin(PI * v))
    }
    patch(rocker, 39, 7, 'cladding')
    patch(
      (u, v) => {
        const p = rocker(0.071 + 0.853 * u + 0.087 * (0.5 - u) * v ** 3, 0.057 + 0.433 * v)
        p[2] += s * (0.005 + 0.007 * sin(v * PI))
        return p
      },
      38,
      7,
      'steel',
    )
    tube((t) => rocker(t, 0.677), 0.003, 'shadow', 55)
    tube((t) => rocker(t, 0.997), 0.0034, 'shadow', 54, 4)
  }
  box([-0.013, 0.2, 0], [2.914, 0.072, 1.151], 'shadow')
  box([-1.31, 0.265, 0], [0.558, 0.118, 1.134], 'shadow')
  tube((t) => [-1.308, 0.231, mix(-0.662, 0.662, t)], 0.048, 'shadow', 5, 9)
  sphere([-1.534, 0.245, 0.273], [0.18, 0.059, 0.158], 'carbon', group, 24, 9)
  tube((t) => [-1.573 - 0.163 * t, 0.239 - 0.042 * t, 0.392], 0.022, 'carbon', 5, 9)
  box([-0.09, 0.226, 0], [1.715, 0.068, 1.525], 'shadow')

  const roofH = spline([
    [-1.6, 1.408],
    [-1.31, 1.464],
    [-0.92, 1.496],
    [-0.4, 1.519],
    [-0.1, 1.508],
    [0.23, 1.455],
    [0.4, 1.399],
  ])
  const rearX = (v) => mix(-1.6, -1.273, v) + 0.024 * v * (1 - v)
  const frontX = (v) => mix(0.805, 0.276, v) - 0.012 * v * (1 - v)
  const glassZ = (x, v) =>
    mix(0.762 - 0.023 * (x + 0.33) ** 2, 0.618 - 0.028 * (x + 0.22) ** 2, v) + 0.02 * sin(PI * v)
  const sideGlass = (x, v, s, off = 0) => [x, mix(belt(x), roofH(x) - 0.09, v), s * (glassZ(x, v) + off)]
  function endGlass(back, q, v, off = 0) {
    const corner = (back ? rearX : frontX)(v),
      k = back ? -1 : 1
    const depth = back ? mix(0.19, 0.145, v) : mix(0.245, 0.172, v)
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
  const windowCoords = []
  function glaze(f, U, V, panel) {
    patch(
      (u, v) => {
        windowCoords.push(u, v, panel)
        return f(u, v)
      },
      U,
      V,
      'glass',
    )
  }
  const roofHalves = [],
    shoulders = []
  for (const s of [-1, 1]) {
    const glazing = (u, v) => topGlass(u, v, s)
    glaze(glazing, 38, 14, 0)
    for (const v of [0, 1]) {
      const seal = (t) => glazing(t, v)
      tube(seal, v ? 0.009 : 0.008, 'obsidian', 44)
    }
    for (const [x, y, w, z] of [
      [-1.601, -1.276, 0.373, 0.266],
      [-1.089, -1.042, 0.022, 0.025],
      [-0.424, -0.458, 0.17, 0.185],
      [0.72, 0.182, 0.088, 0.1],
    ]) {
      const pillar = (u, v) => sideGlass(mix(x, y, v) + mix(w, z, v) * u, v, s, 0.003)
      patch(pillar, 7, 16, 'obsidian')
      for (const k of [0, 1]) {
        tube((t) => pillar(k, t), 0.0034, 'shadow', 16, 4)
      }
    }

    // The rear quarter panel sweeps up into the contrasting floating roof.
    const wedge = (u, v) => {
      const high = 0.024 + 0.493 * smooth((1 - v) / 0.86)
      const k = u * high
      const x = mix(rearX(k) + 0.005, -1.21 + 0.121 * k, v)
      const p = sideGlass(x, k, s, 0.0068 + 0.007 * sin(u * PI) * (0.69 + 0.31 * sin(v * PI)))
      p[1] -= 0.009 * (1 - u) ** 2
      return p
    }
    patch(wedge, 12, 30, 'paint')
    tube((t) => wedge(1, t), 0.0038, 'obsidian', 42)
    tube((t) => wedge(0.953, 0.136 + 0.864 * t), 0.0036, 'chrome', 33)
    // A-pillar skin, with the turn into the windscreen formed by a radius.
    const pillar = (u, v) => {
      const p = sideGlass(mix(0.72, 0.184, v), v, s, 0.009)
      const q = wind(s * 0.968, v, 0.005)
      const edge = sideGlass(frontX(v), v, s, 0.015)
      const r = vec(vec(p, edge, u), vec(edge, q, u), u)
      r[2] += s * 0.011 * sin(u * PI)
      return r
    }
    patch(pillar, 13, 22, 'paint')
    tube((t) => pillar(0, t), 0.0046, 'obsidian', 21)
    tube((t) => pillar(1, t), 0.0042, 'obsidian', 27)
    // Close the A post against the cowl and the leading edge of the roof.
    for (const i of [0, 1]) {
      const junction = (u, v) => {
        const inner = sideGlass(mix(0.72, 0.184, i), i, s)
        const outer = wind(s * 0.968, i)
        const base =
          u < 0.5
            ? vec(inner, sideGlass(frontX(i), i, s), u * 2)
            : vec(sideGlass(frontX(i), i, s), outer, 2 * u - 1)
        return vec(base, pillar(u, i), v)
      }
      patch(junction, 16, 3, i ? 'roof' : 'paint')
    }
    tube((t) => sideGlass(mix(-1.215, 0.721, t), 0.018, s, 0.009), 0.0049, 'chrome', 48)
    const bPillar = (t) => sideGlass(mix(-0.34, -0.37, t), t, s, 0.008)
    tube(bPillar, 0.002, 'shadow', 14, 4)
    // Quarterlight in deep black trim follows the rear glass to its edge.
    const quarter = (u, v) => rear(s * (1 - 0.082 * u), v, 0.003)
    patch(quarter, 5, 9, 'obsidian')
    for (const fn of [wind, rear]) {
      const sheet = (u, v) => fn(s * u, v)
      if (s === 1) glaze((u, v) => fn(u * 2 - 1, v), 52, 16, fn === wind ? 1 : 2)
      const post = (t) => sheet(1, t)
      if (fn === rear) tube(post, 0.0066, 'obsidian', 18)
      for (const v of [0, 1]) {
        const edge = (t) => sheet(t, v)
        if (fn !== rear || !v) tube(edge, 0.008, 'obsidian', 31)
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
    shoulders.push(shoulderPanel)
    // Gloss black roof edge with underside bevel.
    const rail = (u, v) => {
      const p = glazing(u, 1),
        q = lowerRoof(s, u),
        r = vec(p, q, v)
      r[1] += v * (0.059 - 0.022 * (1 - u) ** 6 - 0.024 * u ** 6)
      r[2] += s * (0.004 - 0.042 * v ** 2.5)
      return r
    }
    patch(rail, 29, 5, 'roof')
    const rain = (t) => rail(t, 0.61)
    tube(rain, 0.0019, 'shadow', 38, 4)
    const cap = (u, v) => {
      const a = rail(u, 1),
        b = lowerRoof(0, u)
      const r = vec(a, b, v)
      r[0] = mix(a[0], b[0], 1 - (1 - v) ** 2)
      r[1] = mix(a[1], b[1] + 0.006, 1 - (1 - v) ** 2.45)
      return r
    }
    roofHalves.push(cap)

    // Integrated low-profile satin roof bars with dark rubber feet.
    function roofBar(u, v, foot = false) {
      const a = 2 * PI * v,
        taper = sin(u * PI) ** 0.43,
        end = smooth(u * 7) * smooth((1 - u) * 6)
      const p = cap(mix(0.055, 0.977, u), 0.124)
      p[1] += (foot ? 0.004 : 0.012) + (0.019 + (foot ? 0.012 : 0.018) * sin(a)) * taper + 0.00682 * end
      p[2] += s * (foot ? 0.034 : 0.029) * cos(a) * taper
      return p
    }
    patch((u, v) => roofBar(u, v, true), 28, 7, 'obsidian')
    patch(roofBar, 35, 10, 'steel')
    const gutter = (t) => cap(t, 0.139)
    tube(gutter, 0.004, 'obsidian', 41, 4)
    // Windscreen header and spoiler close each end of the roof.
    for (const j of [0, 1]) {
      const header = (u, v) => {
        const a = endGlass(!j, s * (1 - u), 1)
        const p = vec(a, cap(j, u), v)
        p[0] += (j ? 1 : -1) * sin(PI * v) * 0.005
        return p
      }
      patch(header, 27, 3, 'roof')
      patch((u, v) => vec(header(0, v), rail(j, v), u), 2, 8, 'roof')
    }
    // Rounded perimeter seal follows the top of each side aperture.
    const seal = (u, v) => {
      const width = 0.046 + 0.041 * (1 - u) ** 8 + 0.042 * u ** 6
      const height = 1 - width * v
      return sideGlass(mix(-1.237 + 0.21 * height, 0.733 - 0.531 * height, u), height, s, 0.004)
    }
    patch(seal, 42, 3, 'obsidian')
    patch((u, v) => sideGlass(mix(-1.26, 0.724, u), 0.044 * v, s, 0.004), 44, 2, 'obsidian')

    const doorA = spline([
      [0, -0.938],
      [0.1, -0.94],
      [0.324, -1.027],
      [0.49, -1.136],
      [0.78, -1.228],
      [0.91, -1.261],
      [0.978, -1.268],
      [1, -1.268],
    ])
    const doorB = spline([
      [0, -0.275],
      [0.2, -0.276],
      [0.67, -0.292],
      [1, -0.319],
    ])
    const doorC = spline([
      [0, 0.62],
      [0.136, 0.687],
      [0.542, 0.718],
      [0.84, 0.708],
      [1, 0.673],
    ])
    for (const [index, curve] of [doorA, doorB, doorC].entries()) {
      const below = (t) => {
        const x = curve(t)
        return flank(x, mix(sill(x) + 0.153 - 0.0055 * x, shoulder(x), t), s, 0.0018)
      }
      const panelStart = (curve(1) - tail) / (frontX(0) - tail)
      const q = [-1.212, -0.336, 0.718][index],
        glassStart = (q - rearX(0)) / (frontX(0) - rearX(0))
      const above = (t) => {
        const p = shoulderPanel(mix(panelStart, glassStart, t), t, 0.002)
        if (index === 0) p[0] -= 0.01 * sin(t * PI)
        return p
      }
      tube(below, 0.0023, 'carbon', 54, 4)
      tube(above, 0.00224, 'carbon', 12, 4)
    }
    for (const x of [-1.044, -0.134]) {
      const y = shoulder(x) - 0.073
      const grip = (u, v) =>
        flank(
          x + 0.114 * cos(u * PI),
          y + 0.0175 * sin(PI * u) ** 0.44 * sin(v * tau),
          s,
          0.0045 + 0.02098 * sin(PI * u) ** 0.56 * (0.69 + cos(v * tau)),
        )
      patch(grip, 14, 7)
      tube((t) => grip(0.14 + 0.733 * t, 0.114), 0.0032, 'steel', 16, 4)
      tube((t) => grip(t, 0.422), 0.0023, 'shadow', 22, 4)
      if (x > -0.4) sphere(flank(x - 0.074, y, s, 0.034), [0.007, 0.006, 0.005], 'obsidian', group, 8, 5)
    }
    if (s === -1) {
      const round = (x) => Math.sign(x) * abs(x) ** 0.535
      const filler = (t) =>
        flank(-1.457 + 0.093 * round(cos(t * tau)), 0.91 + 0.069 * round(sin(t * tau)), s, 0.002)
      tube(filler, 0.00224, 'carbon', 41, 5)
    }
    // Continuous moulded housing, inset glass and integrated indicator.
    const round = (x) => Math.sign(x) * pow(abs(x), 0.708)
    const mirror = (u, v, scale = 1) => {
      const r = scale * (1 + 0.093 * sin(PI * v)) * pow(max(0, 1 - v * v), 0.535)
      const z = r * round(cos(tau * u)),
        y = r * round(sin(tau * u))
      return [0.533 + 0.158 * v - 0.038 * z, 1.123 + 0.063 * y + 0.008 * z, s * (0.868 + 0.106 * z)]
    }
    tube((t) => vec(sideGlass(0.691, 0.038, s), mirror(0.604, 0.37), t), 0.021, 'obsidian', 4, 7)
    patch((u, v) => mirror(u * 0.5, v), 16, 12, 'roof')
    patch((u, v) => mirror(0.5 + u * 0.5, v), 16, 12, 'obsidian')
    const pane = (u, v) => {
      const p = mirror(u, 0, v * 0.883)
      p[0] -= 0.003 + 0.0057 * (1 - v * v)
      return p
    }
    patch((u, v) => vec(mirror(u, 0), pane(u, 1), v), 32, 2, 'obsidian')
    glaze(pane, 32, 7, 3)
    tube((t) => pane(t, 1), 0.0033, 'obsidian', 32, 6)
    tube((t) => mirror(0.987, 0.079 + 0.826 * t, 1.018), 0.0039, 'steel', 19, 4)
  }
  // One sheet across the entire roof for a continuous reflected highlight.
  const shell = (u, q) => roofHalves[q < 0 ? 0 : 1](u, 1 - abs(q))

  patch((u, v) => shell(u, 2 * v - 1), 42, 34, 'roof')
  const antenna = shell(0.159, 0)
  sphere(antenna, [0.087, 0.018, 0.044], 'obsidian')
  const shark = (u, v) => {
    const [x, y] = antenna
    return [
      x - 0.056 * v + 0.086 * cos(u * tau) * (1 - v) ** 1.52,
      y + 0.058 * v,
      0.04 * sin(u * tau) * (1 - v) ** 0.74,
    ]
  }
  patch(shark, 14, 8, 'roof')

  const cowl = (u, v) => {
    const q = 2 * u - 1
    return wind(q * 0.966, (0.056 - 0.022 * q * q) * v, 0.0026)
  }
  patch(cowl, 49, 2, 'obsidian')
  for (const [pivot, reach, seat] of [
    [0.763, -0.797, 0.114],
    [-0.064, -0.759, 0.073],
  ]) {
    const sweep = (t) => wind(pivot + reach * t, seat + 0.014 * sin(PI * t) - 0.036 * t, 0.012)
    const joint = wind(pivot, 0.028, 0.015)
    const support = (t) => vec(joint, sweep(0.52), t)
    sphere(joint, [0.014, 0.014, 0.016], 'obsidian', group, 10, 5)
    tube(support, (t) => 0.0084 - 0.003 * t, 'obsidian', 8, 4)
    tube(sweep, 0.0061, 'shadow', 23, 5)
  }

  // A common loft carries the rear hatch, bumper and the folded hood edges.
  const rearProfile = spline([
    [0.26, 0.061],
    [0.312, 0.071],
    [0.373, 0.111],
    [0.418, 0.116],
    [0.484, 0.159],
    [0.532, 0.178],
    [0.602, 0.199],
    [0.669, 0.22],
    [0.698, 0.224],
    [0.721, 0.203],
    [0.739, 0.174],
    [0.754, 0.184],
    [0.813, 0.193],
    [0.956, 0.208],
    [0.996, 0.216],
    [1.033, 0.219],
    [1.06, 0.203],
  ])
  const noseProfile = spline([
    [0.23, 0.218],
    [0.268, 0.283],
    [0.3, 0.316],
    [0.334, 0.309],
    [0.386, 0.314],
    [0.466, 0.33],
    [0.522, 0.339],
    [0.598, 0.35],
    [0.683, 0.359],
    [0.782, 0.362],
    [0.835, 0.352],
    [0.91, 0.29],
    [0.959, 0.231],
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
    const reach = back ? 0.91688 * rearProfile(y) : 0.923 * noseProfile(y)
    let d = reach
    const t = back ? 0.37 : 0.53
    d *= 1 - t * q * q - (1 - t) * q ** 8
    if (back) {
      const inset = 0.509 - (0.049 * abs(y - 0.896)) / 0.103
      const plateDent = smooth((inset - a) / 0.053) * smooth((y - 0.797) / 0.035) * smooth((1.01 - y) / 0.028)
      const cut =
        smooth((a - 0.718) / 0.127) *
        smooth((0.974 - a) / 0.052) *
        smooth((y - 0.441) / 0.045) *
        smooth((0.71 - y) / 0.028)
      const step = smooth((0.761 - a) / 0.121) * smooth((y - 0.65) / 0.065) * smooth((0.753 - y) / 0.028)
      d -= 0.048 * plateDent + 0.017 * cut + 0.018 * step
    }
    const target = reach * (8 - 6 * t)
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
    patch(skin, back ? 82 : 41, back ? 54 : 31)
    const under = (u, v) => {
      const q = 2 * u - 1,
        p = skin(u, 0)
      // The valance rolls towards the chassis, stopping at each wheel well.
      p[0] += (back ? 1 : -1) * mix(0.19 * v ** 2 + 0.05 * v, (back ? 0.009 : 0.016) * v, q ** 8)
      p[1] -= (back ? 0.056 : 0.03) * (1 - (1 - v) ** 3)
      p[2] *= 1 - (0.17 - 0.136 * q ** 8) * v * v
      return p
    }
    patch(under, 28, 6, 'cladding')
    for (const k of [0, 1]) {
      const c = back ? axles[0] : axles[1],
        s = k * 2 - 1,
        sign = back ? -1 : 1
      const archFoot = flank(c + sign * (ar + 0.012), sill(c + sign * (ar + 0.012)), s)
      const fill = (u, v) => {
        const a = under(k, u),
          b = vec(archFoot, [archFoot[0], a[1], s * 0.724], u ** 1.25)
        return vec(a, b, v)
      }
      patch(fill, 7, 4, 'cladding')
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
    const upper = (u, v) => {
      const q = 2 * u - 1
      const a = lip(u),
        b = endGlass(back, q, 0)
      const p = vec(a, b, v)
      if (back) {
        p[0] -= 0.014 * sin(PI * v) * (1 - q ** 6)
        p[2] += 0.008 * q * sin(PI * v)
      } else {
        p[1] += (0.021 + 0.027 * bell((abs(q) - 0.697) / 0.16)) * sin(PI * v)
        p[1] += 0.012 * (1 - q ** 4) * sin(v * PI)
      }
      return p
    }

    if (back) {
      // Weld the sides to the hatch along both shoulders.
      patch(
        (u, v) => {
          const i = u * 146
          if (i < 45) return shoulders[0](1 - i / 45, v)
          if (i > 101) return shoulders[1]((i - 101) / 45, v)
          return upper((i - 45) / 56, v)
        },
        146,
        8,
      )
    } else patch(upper, 40, 15)

    if (!back) {
      for (const s of [-1, 1]) {
        // Fender fillets connect the bonnet and upper front wings.
        const wing = (u, v) => {
          const a = upper(s === 1 ? 1 : 0, u),
            b = edge(mix(nose, frontX(0), u), s)
          return vec(a, b, v)
        }
        patch(wing, 18, 4)
        const line = (t) => wing(t, 0.41)
        tube(line, 0.0021, 'carbon', 26, 4)
      }
      tube((t) => upper(t, 0), 0.0038, 'shadow', 65, 4)
    }
  }
  // Liftgate, spoiler, centre brake lamp, defroster and articulated wiper.
  const spoiler = (q, v, h) => {
    const a = shell(0.009, q),
      b = shell(0, q)
    const p = vec(a, b, v)
    const span = 1 - q ** 6
    p[0] -= (0.145 * span + 0.031) * v
    p[1] += 0.001 + (0.003 * span - 0.008 * q ** 6) * v - 0.009 * v * v - (1 - h) * (0.026 - 0.013 * q ** 6)
    p[2] += q * 0.007 * v
    return p
  }
  tube((t) => spoiler(2 * t - 1, 0, 1), 0.0017, 'obsidian', 52, 4)
  for (const h of [0, 1]) patch((u, v) => spoiler(2 * u - 1, v, h), 36, 6, h ? 'roof' : 'obsidian')
  for (const s of [-1, 1]) patch((u, v) => spoiler(s, u, v), 9, 3, 'roof')
  patch((u, v) => spoiler(2 * u - 1, 1, v), 40, 3, 'roof')
  const stop = (q, v) => {
    const p = spoiler(q * 0.185, 1, v)
    return [p[0] - 0.004, p[1] - 0.003, p[2] * (1 - 0.115 * v)]
  }
  patch((u, v) => stop(2 * u - 1, v), 24, 2, 'lens')
  tube((t) => stop(2 * t - 1, 0.5), 0.0037, 'lens', 15, 5)
  const wiper = (t) => rear(0.013 - 0.467 * t, 0.087 + 0.039 * t + 0.027 * sin(PI * t), 0.024)
  const blade = (t) => rear(-0.094 - t * 0.606, 0.106 + 0.031 * sin(PI * t), 0.018)
  sphere(wiper(0), [0.019, 0.017, 0.022], 'obsidian', group, 13, 8)
  tube(wiper, (t) => 0.011 - 0.006 * t, 'obsidian', 18, 6)
  tube(blade, 0.007, 'obsidian', 19, 5)

  function hatch(q, t, off = 0) {
    const p = vec(backAt(q, archTop(true, q)), rear(q, 0), t)
    p[0] -= 0.014 * sin(PI * t) * (1 - q ** 6) + off
    p[2] += 0.008 * q * sin(PI * t)
    return p
  }
  // Moulded rear valance, silver protective insert, three pressed ribs.
  function diffuser(u, v, metal = false) {
    const q = 2 * u - 1,
      width = metal ? 0.583 : 0.626,
      top = metal ? 0.556 : 0.627
    const y = mix(0.303, top - 0.175 * abs(q) ** 5, v)
    const p = rearZ(q * width * (1 - 0.058 * v), y, (metal ? 0.026 : 0.008) + 0.009 * sin(v * PI))
    if (metal) {
      p[0] -= 0.012 * smooth((0.524 - y) / 0.049)
      const channel = min(abs(p[2]), abs(abs(p[2]) - 0.292))
      p[0] -=
        0.027 *
        smooth((0.467 - y) / 0.061) *
        smooth((0.139 - channel) / 0.038) *
        smooth((0.436 - abs(p[2])) / 0.024)
    }
    return p
  }
  for (const metal of [false, true]) {
    const skirt = (u, v) => diffuser(u, v, metal)
    patch(skirt, metal ? 63 : 28, metal ? 17 : 7, metal ? 'steel' : 'cladding')
    tube((t) => skirt(t, 1), 0.0032, 'carbon', 42)
    for (const side of [0, 1]) tube((t) => skirt(side, t), 0.003, 'carbon', 17)
  }
  for (const s of [-1, 1]) {
    const lip = (t) => rearZ(s * 0.507 * t, 0.744, 0.003)
    const seam = (t) => rearZ(s * (0.507 + 0.071 * (1 - (1 - t) ** 3)), 0.744 + 0.065 * t * t, 0.004)
    const pillar = (t) => rearZ(s * mix(0.578, 0.588, t), 0.809 + 0.225 * t, 0.004)
    const rise = (t) => hatch(s * (0.747 + 0.108 * t), t, 0.002)
    for (const f of [lip, seam, pillar, rise]) {
      tube(f, 0.00266, 'carbon', 26, 5)
    }
    const sensor = (z) =>
      tube(
        (t) => rearZ(s * z + 0.009 * cos(tau * t), 0.667 + 0.009 * sin(tau * t), 0.002),
        0.0017,
        'shadow',
        14,
        4,
      )
    sensor(0.295)
    sensor(0.63)
    const corner = (u, v) => backAt(s * (0.711 + 0.331 * u), mix(sill(tail), 0.407 + 0.024 * u, v), 0.005)
    patch(corner, 19, 7, 'cladding')
    tube((t) => corner(t, 1), 0.0027, 'carbon', 30)
    const reflect = (u, v, off = 0.007) => rearZ(s * (0.665 + 0.029 * u), 0.509 + 0.179 * v, off)
    patch(reflect, 3, 10, 'lens')
    patch((u, v) => reflect(u, 0.616 + 0.36 * v, 0.009), 5, 6, 'rotor')
    patch((u, v) => reflect(0.294 + 0.312 * u, 0.042 + 0.54 * v, 0.011), 3, 6, 'red')
    for (const i of [0, 1]) {
      tube((t) => reflect(i, t), 0.005, 'shadow', 18, 4)
      tube((t) => reflect(t, i), 0.005, 'shadow', 5, 4)
    }
  }
  patch((u, v) => rearZ((2 * u - 1) * (0.054 + 0.012 * v), 0.721 + 0.021 * v, 0.006), 16, 3, 'shadow')
  sphere(backAt(-0.04, 0.993, 0.005), [0.015, 0.014, 0.023], 'obsidian', group, 12, 7)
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
      }
    }
    const slash = (u, v) => {
      const a = vec([-1, 0.366], [0.26, -0.481], u)
      const b = vec([-0.26, 0.481], [1, -0.366], u)
      return at(...vec(a, b, v), 0.002 + 0.008 * sin(PI * v))
    }
    patch(slash, 6, 5, 'chrome')
    for (const v of [0, 1]) tube((t) => slash(t, v), 0.0013, 'rotor', 15, 4)
  }

  // Plain car: logos and badges removed.
  const word = [
    [
      0,
      [
        [0, 0],
        [0, 1],
        [0.83, 1],
      ],
    ],
    [
      0,
      [
        [0, 0.51],
        [0.69, 0.51],
      ],
    ],
    [
      1.078,
      [
        [0, 0],
        [0, 1],
        [0.771, 1],
        [0.901, 0.857],
        [0.886, 0.639],
        [0.79, 0.532],
        [0.062, 0.532],
      ],
    ],
    [
      1.078,
      [
        [0.396, 0.532],
        [0.885, 0],
      ],
    ],
    [
      2.222,
      [
        [0.115, 0],
        [0, 0.125],
        [0, 0.858],
        [0.137, 1],
        [0.791, 1],
        [0.926, 0.856],
        [0.926, 0.114],
        [0.818, 0],
        [0.115, 0],
      ],
    ],
    [
      3.42,
      [
        [0, 0],
        [0, 1],
        [0.884, 0],
        [0.884, 1],
      ],
    ],
    [
      4.602,
      [
        [0, 0],
        [0.911, 1],
      ],
    ],
    [
      4.602,
      [
        [0, 1],
        [0.911, 0],
      ],
    ],
  ]
  function fronx(f, x, y, w, h, off, finish, weight = 0.136) {
    for (const [start, path] of word) {
      const at = (a, b) => f(x + ((start + a + 0.243 * b) / 5.736 - 0.5) * w, y + (b - 0.5) * h, off)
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
    const yy = back ? 0.913 : 0.425,
      base = back ? 0.008 : 0.022
    const plate = (u, v) => f((u - 0.5) * 0.519, yy + 0.116 * (v - 0.5), base)
    patch(plate, 19, 5, 'shadow')
    for (const k of [0, 1]) {
      tube((t) => plate(t, k), 0.004, 'obsidian', 31, 5)
      tube((t) => plate(k, t), 0.004, 'obsidian', 11, 5)
    }
  }

  // One smoked light strip. Triple wedge-shaped light guides wrap over each corner.
  const lampAt = (s, u, v, off = 0.011) => {
    const low = 1.001 - 0.067 * smooth((u - 0.432) / 0.291)
    const high = 1.046 - 0.006 * smooth((u - 0.557) / 0.363)
    return backAt(s * (u + max(0, u - 0.929) * (0.52 * v - 0.106)), mix(low, high, v), off)
  }
  for (const s of [-1, 1]) {
    const lamp = (u, v, off) => lampAt(s, 1.131 * u, v, off)
    patch(lamp, 49, 6, 'obsidian')
    patch((u, v) => lamp(u, 0.085 + 0.858 * v, 0.014), 49, 6, 'lens')
    for (const i of [0, 1]) {
      tube((t) => lamp(t, i), 0.0036, 'obsidian', 74, 5)
      patch((u, v) => lamp(u, i, 0.012 * v), 58, 1, 'obsidian')
    }
    tube((t) => lamp(1, t), 0.004, 'shadow', 15)
    const bridge = (u, v) => backAt(s * 0.606 * u, 1.013 + 0.014 * v - 0.002 * u, 0.019)
    patch(bridge, 26, 4, 'red')
    tube((t) => bridge(t, 0.61), 0.00335, 'hot', 30, 4)

    for (const [a, b] of [
      [0.623, 0.711],
      [0.775, 0.858],
      [0.9, 0.993],
    ]) {
      const module = (u, v, off = 0.021) => {
        const q = mix(a, b, u) + 0.041 * (1 - v) - 0.011 * (1 - u) ** 6 * v
        const y =
          0.975 + 0.053 * v + 0.003 * u - 0.002 * sin(PI * u) - 0.0046 * (2 * v - 1) * (2 * u - 1) ** 8
        return backAt(s * q, y, off)
      }
      patch((u, v) => module(u * 1.134 - 0.067, v * 1.236 - 0.118, 0.019), 12, 6, 'lens')
      patch(module, 16, 5, 'red')
      patch((u, v) => module(0.063 + 0.859 * u, 0.176 + 0.679 * v, 0.0235), 14, 4, 'hot')
      tube((t) => module(t, 0.885, 0.024), 0.0027, 'hot', 14, 3)
    }
    tube(
      (t) => backAt(s * (1.002 + 0.175 * t), 1.023 + 0.008 * t, 0.022),
      (t) => 0.006 * (1 - t) + 0.001,
      'red',
      21,
      4,
    )
    tube((t) => lampAt(s, 0.745, t, 0.028), 0.003, 'shadow', 8)
    const strip = (t) => backAt(s * (0.739 + 0.377 * t), 0.955 + 0.004 * t, 0.018)
    tube(strip, 0.0053, 'rotor', 25)
    tube((t) => backAt(s * (0.771 + 0.296 * t), 0.955 + 0.004 * t, 0.021), 0.0028, 'steel', 28)
  }
  const grille = (u, v, off = 0.008) => {
    const q = 2 * u - 1
    const z = q * (0.281 + 0.122 * v + 0.047 * sin(PI * v))
    return frontZ(z, mix(0.563 + 0.042 * q ** 6, 0.843 - 0.012 * q ** 4, v), off)
  }
  patch(grille, 23, 9, 'shadow')
  for (const i of [0, 1]) {
    tube((t) => grille(t, i), 0.009, 'obsidian', 50, 5)
    tube((t) => grille(i, t), 0.009, 'obsidian', 15, 5)
  }
  for (let i = 0; i < 5; i++) {
    const h = 0.086 + 0.167 * i
    tube((t) => grille(t, h, 0.011), 0.0049, 'obsidian', 29, 4)
    for (let j = 0; j < 9; j++) {
      const x = (j + 0.053) / 9
      tube(
        (t) => grille(x + 0.095 * t, h + 0.059 * min(1, min(t, 1 - t) * 3.1), 0.016),
        0.0039,
        'brake',
        4,
        3,
      )
      tube((t) => grille(x + 0.047, h - 0.119 * t, 0.013), 0.0036, 'obsidian', 2, 3)
    }
  }

  const gate = (u, v) => frontZ((2 * u - 1) * (0.475 - 0.191 * v), 0.361 + 0.113 * v, 0.009)
  patch(gate, 25, 5, 'shadow')
  for (const h of [0.21, 0.54, 0.88]) tube((t) => gate(t, h), 0.005, 'carbon', 28, 4)
  patch((u, v) => frontAt((u * 2 - 1) * 1.05, 0.268 + 0.102 * v, 0.006), 46, 7, 'cladding')
  patch(
    (u, v) => frontAt((u * 2 - 1) * 0.915, 0.269 + (0.064 - 0.033 * (2 * u - 1) ** 4) * v, 0.016),
    43,
    6,
    'steel',
  )
  for (const s of [-1, 1]) {
    const trim = (u, v) =>
      frontZ(
        s * (0.046 + 0.445 * u),
        0.773 + (0.012 + 0.044 * smooth((u - 0.57) / 0.225)) * v + 0.036 * u ** 3,
        0.019,
      )
    patch(trim, 23, 4, 'chrome')
    tube((t) => trim(t, 0), 0.003, 'carbon', 27)
    const lower = (u, v, off = 0.01) => {
      const q = 0.677 + 0.309 * u + 0.088 * (1 - u) * v - 0.014 * u ** 6 * (2 * v - 1) ** 6
      const y =
        0.511 + 0.192 * v + 0.023 * u + 0.066 * (1 - u) ** 4 * (1 - 2 * v) - 0.016 * u ** 7 * (2 * v - 1)
      return frontAt(s * q, y, off)
    }
    patch(lower, 20, 7, 'obsidian')
    for (const v of [0, 1]) {
      tube((t) => lower(t, v), 0.005, 'shadow', 21)
      tube((t) => lower(v, t), 0.005, 'shadow', 15)
    }
    tube((t) => lower(t, 0.279, 0.013), 0.006, 'rotor', 22)
    for (const [x, y] of [
      [0.279, 0.444],
      [0.673, 0.441],
      [0.578, 0.744],
    ]) {
      const optic = (u, v, off) => {
        const round = (t) => Math.sign(t) * abs(t) ** 0.624
        return lower(x + 0.157 * round(cos(u * tau)) * v, y + 0.124 * round(sin(u * tau)) * v, off)
      }
      patch((u, v) => optic(u, v, 0.016), 16, 2, 'rotor')
      patch((u, v) => optic(u, v * 0.82, 0.019), 16, 2, 'obsidian')
      patch((u, v) => optic(u, v * 0.548, 0.021), 16, 2, 'brake')
      patch((u, v) => optic(0.074 + 0.328 * u, 0.194 + 0.327 * v, 0.023), 7, 2, 'steel')
    }
    const lamp = (u, v, off = 0.012) => {
      const q = mix(0.603 + 0.023 * v, 1.037 + 0.149 * v - 0.021 * (1 - v) ** 5, u)
      return frontAt(s * q, 0.817 + 0.057 * v + 0.062 * u, off)
    }
    patch(lamp, 32, 5, 'obsidian')
    for (const i of [0, 1]) {
      tube((t) => lamp(t, i), 0.005, 'shadow', 39)
      tube((t) => lamp(i, t), 0.004, 'shadow', 14)
    }
    for (let i = 0; i < 3; i++) {
      const cell = (u, v) => lamp(0.032 + i * 0.202 + 0.171 * u + 0.041 * v, 0.18 + 0.611 * v, 0.018)
      patch(cell, 9, 3, 'white')
    }
    tube((t) => lamp(0.617 + t * 0.265, 0.768, 0.019), 0.004, 'white', 15)
  }
  // Alpha dual-tone machined 16-inch wheels.
  for (const cx of axles) {
    const wheel = new T.Group(),
      cz = cx < 0 ? 0.765 : 0.76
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
      }
      const sidewall = (u, v) => {
        const a = v * PI
        return W(
          tau * u,
          0.203 + 0.1172 * pow(sin(a), 0.556),
          0.0975 * Math.sign(cos(a)) * pow(abs(cos(a)), 0.547) + 0.0026 * Math.sin(2 * a),
        )
      }
      patch(sidewall, 72, 18, 'rubber', wheel)

      // Longitudinal tread grooves and fine tyre beads are shaded analytically.
      patch((u, v) => W(tau * u, 0.204, mix(-0.093, 0.097, v)), 60, 1, 'carbon', wheel)
      disk(0.207, -0.081, 'shadow')
      disk(0.207, 0.009, 'shadow')
      disk(0.198, 0.104, 'shutter', 0.025, 64)
      disk(0.133, 0.038, 'rotor')
      disk(0.079, 0.046, 'carbon')
      patch(
        (u, v) => W(u * tau, 0.2025 + 0.0073 * cos(PI * v), 0.0985 + 0.0064 * sin(PI * v)),
        80,
        6,
        'steel',
        wheel,
      )
      rim(0.195, 0.098, 0.004, 'carbon', 79)
      rim(0.131, 0.044, 0.002, 'rotor')
      rim(0.053, 0.09, 0.003, 'obsidian', 22)
      disk(0.061, 0.084, 'obsidian')
      disk(0.027, 0.093, 'carbon')
      disk(0.021, 0.096, 'rotor')
      rim(0.019, 0.097, 0.0014, 'steel', 26)
      rim(0.028, 0.096, 0.0021, 'steel', 23)
      for (let j = 0; j < 5; j++) {
        const angle = (j * tau) / 5
        const nut = W(angle + 0.521, 0.041, 0.093)
        sphere(nut, [0.008, 0.008, 0.006], 'steel', wheel, 7, 4)

        for (const side of [-1, 1]) {
          const spoke = (u, v, z = 0) => {
            const width = (0.243 - 0.147 * u + 0.069 * u ** 5) * (side > 0 ? 0.85 : 1)
            const fork = 0.066 + 0.293 * smooth((u - 0.18) / 0.7)
            const pitch = 0.128 + 0.145 * u - 0.229 * u ** 6 + (side > 0 ? 0.59 : -0.41) * fork
            return W(
              angle + s * (pitch + (v - 0.5) * width),
              mix(0.046, 0.204, u),
              0.091 + 0.006 * sin(u * PI) + z,
            )
          }
          patch(spoke, 9, 2, 'steel', wheel)
          patch((u, v) => spoke(u, 0.114 + 0.126 * v, 0.0015), 8, 1, 'carbon', wheel)
          for (const v of [0, 1]) patch((u, t) => spoke(u, v, -0.024 * t), 8, 1, 'carbon', wheel)
        }
        const inner = (u, v) =>
          W(angle + s * (0.218 + 0.317 * u + 0.239 * v), mix(0.056, 0.198, u), 0.072 + 0.005 * sin(u * PI))
        patch(inner, 6, 1, 'obsidian', wheel)
      }
      const caliper = (u, v) =>
        W(0.725 * (u - 0.5) + (cx > 0 ? PI : 0), mix(0.084, 0.138, v), 0.061).map(
          (p, i) => p + wheel.position.getComponent(i),
        )
      patch(caliper, 9, 3, 'brake')
      tube((t) => caliper(t, 0.82), 0.0034, 'rotor', 9, 3)
    }
  }
  const dims = new T.Vector2()
  const setUniforms = (renderer) => {
    inv.value.copy(group.matrixWorld).invert()
    if (renderer.getDrawingBufferSize) pixels.value = renderer.getDrawingBufferSize(dims).y
  }
  for (const [parent, entry] of buckets) {
    for (const [name, { positions, idx, custom }] of Object.entries(entry)) {
      const g = new T.BufferGeometry()
      g.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
      if (name === 'glass') g.setAttribute('windowCoords', new T.Float32BufferAttribute(windowCoords, 3))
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
  }
  // A soft reflection from each tail lamp falls just behind the bumper.
  const field = 128,
    arr = new Uint8Array(field * field * 4)
  for (let i = 0; i < field; i++)
    for (let j = 0; j < field; j++) {
      const d = hypot(i - (field - 1) / 2, j - (field - 1) / 2) / (field * 0.5),
        idx = (i * field + j) * 4
      arr[idx] = arr[idx + 1] = arr[idx + 2] = 255
      arr[idx + 3] = Math.round(255 * clamp(0.515 * exp(-d * d * 6) + 0.485 * exp(-d * d * 24) - 0.0015))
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
    for (const u of [0.664, 0.841, 0.97])
      flare(backAt(s * u, 0.998, 0.039), [-1, 0, s * (u - 0.554) * 1.8], 0.252, 0.571, 0)
    flare(backAt(s * 1.077, 1.019, 0.035), [-0.34, 0, s], 0.259, 0.28, 0)
    flare(frontAt(s * 0.87, 0.623, 0.044), [1, 0, s * 0.54], 0.37, 0.153, 1)
    flare(frontAt(s * 0.799, 0.86, 0.039), [0.88, 0, s * 0.29], 0.342, 0.393, 1)
    const m = new T.MeshBasicMaterial({
      map: texture,
      opacity: 0.074,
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
  }
  const scatterGeo = new T.BufferGeometry()
  scatterGeo.setAttribute('position', new T.Float32BufferAttribute(flares, 3))
  scatterGeo.setAttribute('direction', new T.Float32BufferAttribute(sides, 3))
  scatterGeo.setAttribute('intensity', new T.Float32BufferAttribute(intensity, 3))
  const scatter = new T.Points(
    scatterGeo,
    new T.ShaderMaterial({
      uniforms: { pixels },
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      toneMapped: false,
      vertexShader: `
      attribute vec3 direction, intensity;
      uniform float pixels;
      varying vec3 fcolor;
      void main(){
        vec4 eye=modelViewMatrix*vec4(position,1.);
        vec3 toEye=normalize(-eye.xyz);
        float facing=smoothstep(-.14,.72,dot(normalize(normalMatrix*direction),toEye));
        float gain=intensity.y*facing*.46;
        fcolor=mix(vec3(1.,.045,.019),vec3(.84,.89,1.),intensity.z)*gain;
        gl_PointSize=max(1.,.5*intensity.x*pixels*projectionMatrix[1][1]/max(.05,-eye.z));
        eye.xyz+=toEye*.105;
        gl_Position=projectionMatrix*eye;
      }`,
      fragmentShader: `
      varying vec3 fcolor;
      void main(){
        vec2 p=(gl_PointCoord-.5)*2.;
        float f=1.-smoothstep(.19,.97,length(p));
        float glow=exp(-dot(p,p)*5.5)*.84;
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
  function update(time = 0, speed = 0) {
    const elapsed = previousTime === null ? 0 : time - previousTime
    previousTime = time
    shutter.value = clamp(abs(speed) / 18)
    rotation = (rotation - (speed * elapsed) / cy) % tau
    for (const w of wheels) w.rotation.z = rotation
  }
  update()
  return { group, update }
}
