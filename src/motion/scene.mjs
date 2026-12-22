import * as T from 'three'
import { driveAt, framing, journey } from './travel.mjs'
import roadTexture from './tarmac.webp'
import skyTexture from './sky.webp'
import { makeCar } from './fronx.mjs'
import { stage } from './world.mjs'
import { instrument } from './telemetry.mjs'
import { panorama } from './light.mjs'

const mix = (x, y, u) => x + (y - x) * u

// A custom lighting rig, rendered once into an HDR environment. Large diffusers
// describe the body panels and a pair of black flags define the belt line.
function studio(gl, scene) {
  const pmrem = new T.PMREMGenerator(gl)
  const room = new T.Scene()
  const dome = new T.Mesh(
    new T.SphereGeometry(40, 32, 16),
    new T.ShaderMaterial({
      side: T.BackSide,
      vertexShader:
        'varying vec3 ray;void main(){ray=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `
      varying vec3 ray;
      float panel(float height, float start, float end, float edge) {
        return smoothstep(start-edge, start+edge, height) * (1.-smoothstep(end-edge, end+edge, height));
      }
      void main(){
        vec3 p = normalize(ray);
        float h = p.y;
        float side = abs(p.z);
        vec3 horizon = vec3(.085,.093,.101) * (1.+.39*p.z);
        vec3 floorLight = vec3(.068,.072,.078) * (.62+.38*abs(p.x));
        vec3 color = mix(floorLight, horizon, smoothstep(-.46,-.12,h));
        color *= 1.-.88*panel(h,-.13,.073,.043);
        // A continuous sky strip reflected in the shoulder.
        float soft = panel(h,.075,.49,.042) * (1.-smoothstep(.105,.49,h));
        color += vec3(1.22,1.29,1.38)*soft*(1.+.39*p.z);
        color += vec3(.16,.17,.188)*smoothstep(.32,.71,h);
        color += vec3(.27,.31,.38)*panel(h,-.39,-.315,.045)*side;
        color += vec3(.23,.242,.25)*panel(h,.74,1.16,.17);
        gl_FragColor = vec4(color,1.);
      }
    `,
    }),
  )
  room.add(dome)
  function strip(x, y, z, w, h, l, color) {
    const panel = new T.Mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({ color: new T.Color(color).multiplyScalar(l), side: T.DoubleSide }),
    )
    panel.position.set(x, y, z)
    panel.lookAt(0, 0, 0)
    room.add(panel)
  }
  strip(0.1, 9, 3.45, 17.5, 7, 1.48, 0xf1f4ff)
  strip(-2, 3.5, 9.3, 18, 2.5, 4.4, 0xfff7ed)
  strip(1, 2.47, -8.6, 23, 1.3, 2.06, 0xf1f5ff)
  strip(-8, 2.45, 0.3, 8, 0.89, 2.4, 0xecf1fa)
  strip(9, 1.76, 1, 14, 1.4, 3.3, 0xfff8f0)
  strip(0, 0.19, -8, 18, 0.76, 0.021, 0xbfc5d4)
  strip(0, -8, 0, 21, 20, 0.044, 0xbcc1c6)
  const env = pmrem.fromScene(room, 0, 0.01, 80, { size: 256 })
  scene.environment = env.texture
  for (const mesh of room.children) {
    mesh.geometry.dispose()
    mesh.material.dispose()
  }
  pmrem.dispose()
  const fill = new T.HemisphereLight(0xeaf2ff, 0x9295a2, 0.34)
  const key = new T.DirectionalLight(0xfff6eb, 1.57)
  key.position.set(5, 4.3, 6.2)
  const rim = new T.DirectionalLight(0xeaf4ff, 0.44)
  rim.position.set(-2.6, 2.2, -4.9)
  scene.add(key, fill, rim)
  const neutral = new T.Color(0xd7e6f8),
    morning = new T.Color(0xffc18b),
    blue = new T.Color(0xbedaff)
  return function light(coast, night, passing) {
    key.color.copy(neutral).lerp(morning, coast).lerp(blue, night)
    key.intensity = (1.32 + 0.3 * coast - 1.03 * night) * passing
    fill.intensity = 0.35 + 0.12 * coast - 0.14 * night
    rim.intensity = 0.41 - 0.2 * coast + 0.12 * night
    scene.environmentIntensity = (0.79 + 0.064 * coast - 0.38 * night) * (0.68 + 0.32 * passing)
    scene.environmentRotation.y = 0.047 * (passing - 1)
  }
}

// Mirror the travelling ceiling and the side lights in the body and glass.
// Reflect in world space so a change of camera never resets a highlight.
function reflections(car, uniforms) {
  const surfaces = new Set()
  car.group.traverse((obj) => {
    if (
      !obj.isMesh ||
      !['paint', 'glass', 'obsidian', 'roof'].includes(obj.name) ||
      surfaces.has(obj.material)
    )
      return
    const material = obj.material
    const finish = obj.name
    const compile = material.onBeforeCompile
    const id = material.customProgramCacheKey()
    surfaces.add(material)
    material.customProgramCacheKey = () => id + '-road-light-' + finish
    material.onBeforeCompile = (shader, renderer) => {
      compile.call(material, shader, renderer)
      shader.uniforms.skyAtlas = uniforms.skyAtlas
      shader.uniforms.odometer = uniforms.distanceX
      shader.uniforms.exterior = uniforms.place
      const glass = finish === 'glass'
      shader.fragmentShader =
        'uniform float odometer;uniform vec3 exterior;\n' +
        panorama +
        shader.fragmentShader.replace(
          '#include <tonemapping_fragment>',
          `
        {
          vec3 v=normalize(vViewPosition);
          vec3 wr=inverseTransformDirection(reflect(-v,normal),viewMatrix);
          float fres=pow(1.-clamp(dot(normal,v),0.,1.),4.);
          vec3 p=surfacePt;
          vec3 lamps=vec3(.913,.956,1.)*exterior.x+vec3(1.,.779,.576)*exterior.y+vec3(.664,.811,1.)*exterior.z;
          float wallDistance=(12.-sign(wr.z)*p.z)/max(.18,abs(wr.z));
          vec3 wall=p+wr*wallDistance;
          float projected=wall.x+odometer-.185*wall.y+4.;
          float post=abs(mod(projected+17.,34.)-17.);
          float clear=smoothstep(.02,1.81,post);
          float reveal=smoothstep(.28,.94,wall.y)*(1.-smoothstep(2.84,4.29,wall.y))*clear;
          // A grazing ray picks up the horizon, or the space between uprights.
          vec3 reflected=bayLight(wr,exterior.y,${glass ? '1.95' : '3.1'});
          vec3 sky=pow(reflected,vec3(2.26));
          float lower=smoothstep(-.13,.034,wr.y);
          sky*=lower*(reveal*exterior.x+.833*exterior.y+.037*exterior.z);
          vec3 lightDir=normalize(vec3(.248,.075,.98));
          float rim=pow(max(dot(wr,lightDir),0.),${glass ? '165.' : '62.'});
          sky+=vec3(1.,.634,.365)*rim*exterior.y*2.64;
          float taper=1.-smoothstep(1.2,4.,abs(wall.y-2.12));
          float sill=exp(-4.*abs(wall.y-.583));
          float bounce=(.247*taper+.14*sill)*smoothstep(.13,.6,abs(wr.z));
          sky+=lamps*bounce*(.135+.3*clear)*exterior.x;
          // Long construction joints and strip lights sweep across the glass.
          vec3 top=p+wr*((4.51-p.y)/max(.083,wr.y));
          float screenX=top.x+odometer;
          float ceiling=smoothstep(.05,.24,wr.y)*(1.-smoothstep(10.1,13.,abs(top.z)));
          float beam=abs(mod(screenX-3.+4.25,8.5)-4.25);
          float bars=abs(mod(top.z+.59,2.58)-1.29);
          float slot=smoothstep(.095,.83,beam)*(.4+.6*smoothstep(.0,.65,bars));
          float overhead=abs(mod(screenX+10.,48.)-24.);
          float pools=exp(-.086*overhead*overhead);
          float axial=exp(-3.3*abs(abs(top.z)-1.24))+.46*exp(-8.*abs(abs(top.z)-1.24));
          float through=exterior.x*(.046*slot+.331*axial)*(.4+.6*smoothstep(.0,.73,beam));
          through+=exterior.z*(.12+.48*axial)*pools;
          sky+=lamps*ceiling*through;
          // A thinner reflection picks up the top of the guard rail.
          float rail=exp(-7.2*abs(wall.y-.742));
          float horizon=exp(-19.*abs(wr.y-.017));
          vec3 edgeLight=vec3(.682,.815,.979)*exterior.x+vec3(1.,.82,.597)*exterior.y;
          sky+=edgeLight*(.124*rail+.045*horizon)*smoothstep(.13,.69,abs(wr.z));
          float base=.562*exterior.x+.686*exterior.y+.787*exterior.z;
          float modulation=.09*cos((odometer+p.x+.8*wr.z)*.0872665);
          float rolling=exterior.x*(modulation+.149*reveal-.25*ceiling*(1.-slot));
          float edge=smoothstep(.21,.96,p.y);
          vec3 body=gl_FragColor.rgb;
          body*=base+rolling+.137*exterior.z*pools;
          body+=sky*${glass ? '(.102+.548*fres)' : '(.224+.488*fres)'}*edge;
          body+=edgeLight*.045*fres*smoothstep(.51,1.41,p.y)*(.54+.46*clear);
          gl_FragColor.rgb=body;
        }
        #include <tonemapping_fragment>`,
        )
    }
  })
}

export async function makeFilm(canvas, { capture = false } = {}) {
  const scene = new T.Scene()
  const camera = new T.PerspectiveCamera(28, 1, 0.05, 400)
  const gl = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    preserveDrawingBuffer: capture,
    powerPreference: 'high-performance',
  })
  gl.toneMapping = T.ACESFilmicToneMapping
  gl.toneMappingExposure = 1.018
  const loader = new T.TextureLoader()
  const [asphalt, sky] = await Promise.all([roadTexture, skyTexture].map((url) => loader.loadAsync(url)))
  sky.wrapS = T.MirroredRepeatWrapping
  asphalt.wrapS = asphalt.wrapT = T.RepeatWrapping
  asphalt.anisotropy = Math.min(4, gl.capabilities.getMaxAnisotropy())
  const light = studio(gl, scene)
  const car = makeCar(T)
  scene.add(car.group)
  const uniforms = {
    asphalt: { value: asphalt },
    skyAtlas: { value: sky },
    distanceX: { value: 0 },
    scanX: { value: 0 },
    packet: { value: 0 },
    place: { value: new T.Vector3(1, 0, 0) },
    inverseProjection: { value: camera.projectionMatrixInverse },
    worldCamera: { value: camera.matrixWorld },
    eye: { value: camera.position },
  }
  stage(scene, uniforms)
  reflections(car, uniforms)
  instrument(car, uniforms)
  const path = journey()
  let width, height
  function resize(w, h) {
    if (w === width && h === height) return
    width = w
    height = h
    gl.setSize(w, h, false)
  }
  function draw(seconds = 0, story = 0, custom = {}) {
    const { sin, cos, tan, PI } = Math
    const aspect = width / height
    const layout = framing(aspect)
    const cue = path(seconds, story, layout.portrait, custom)
    const { gallery, coast, night, rise } = cue
    const angle = custom.angle ?? cue.angle
    const pitch = custom.pitch ?? cue.pitch
    const aperture = custom.fov ?? layout.aperture
    const focal = 0.5 / tan((aperture * PI) / 360)
    const size = custom.size ?? mix(layout.trackingSize, layout.overheadSize, rise)
    // Partial compensation keeps the dolly calm as the silhouette changes.
    const extent = 3.995 * sin(angle) + 1.765 * cos(angle)
    const distance = custom.range ?? ((mix(4.244, extent, 0.43) * focal) / (aspect * size)) * cue.distance
    const targetX = custom.x ?? layout.targetX
    const targetY = custom.y ?? layout.targetY
    camera.fov = aperture
    camera.position.set(
      -cos(pitch) * distance * cos(angle),
      0.765 + sin(pitch) * distance,
      -cos(pitch) * distance * sin(angle),
    )
    camera.lookAt(0, 0.765, 0)
    camera.setViewOffset(width, height, (0.5 - targetX) * width, (0.5 - targetY) * height, width, height)
    const { speed, distance: track, scanX, packet } = driveAt(seconds)
    uniforms.distanceX.value = track
    uniforms.scanX.value = custom.scanX ?? scanX
    uniforms.packet.value = packet
    uniforms.place.value.set(gallery, coast, night)
    const passing = 1 + 0.107 * gallery * sin((track * PI) / 36) + 0.17 * night * cos((track * PI) / 24)
    light(coast, night, passing)
    car.update(seconds, speed)
    gl.render(scene, camera)
    return gl.info.render
  }
  return { resize, draw, gl }
}
