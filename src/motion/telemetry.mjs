// Paint and measurements share the same vertices. A local-space sampling
// lattice stays registered on the panels as the camera changes direction.
const returns = `
  uniform float planeX;
  uniform vec3 driveLight;

  float sampleCell(vec2 point) {
    vec2 coord=point*37.;
    vec2 id=floor(coord+.5);
    vec3 r=fract(id.xyx*vec3(.1031,.103,.0973));
    r+=dot(r,r.yzx+33.33);
    vec2 seed=fract((r.xx+r.yz)*r.zy);
    vec2 uv=coord-id+(seed-.5)*.47;
    float footprint=length(fwidth(coord))*.71;
    float d=length(uv);
    float dotSize=.124+.09*seed.x;
    float edge=clamp(.44*footprint,.04,.36);
    float fleck=1.-smoothstep(dotSize-edge,dotSize+edge,d);
    float coverage=1.-smoothstep(.42,.98,footprint);
    return mix(.086,fleck,coverage)*(.51+.62*seed.y);
  }

  vec3 measure(vec3 color, vec3 p, vec3 n, float glazing, float bright) {
    float diff=p.x-planeX+.131*(p.y-.83);
    float wet=smoothstep(-.095,.074,diff);
    vec3 wn=abs(inverseTransformDirection(n,viewMatrix));
    vec3 axis=wn*wn; axis*=axis; axis*=axis;
    axis/=max(.0001,axis.x+axis.y+axis.z);
    vec3 grid = vec3(sampleCell(p.zy),sampleCell(p.xz),sampleCell(p.xy));
    float sampleValue=dot(axis,grid);
    float a=clamp(dot(n,normalize(vViewPosition)),0.,1.);
    float rim=pow(1.-a,2.42);
    float crease=smoothstep(.035,.238,length(fwidth(n)));
    float contour=mix(.019,.39,rim)+.233*crease+.193*bright;
    float rad=length(vec2(abs(p.x+.074)-1.26,p.y-.3202));
    float wheel=smoothstep(.68,.8,abs(p.z))*(1.-smoothstep(.405,.442,rad));
    float fillet=exp(-202.*abs(rad-.319))+.76*exp(-350.*abs(rad-.337));
    contour+=.26*fillet*wheel;
    float width=max(.001,fwidth(diff));
    float sheet=1.-smoothstep(.002,.007+.48*width,abs(diff));
    float halo=exp(-abs(diff)*29.);
    float inside=exp(-abs(diff-.035)*4.);
    vec3 tint=vec3(.768,.89,1.)+driveLight.z*vec3(-.06,.008,.056);
    vec3 detail=color*vec3(.35,.402,.453)+tint*contour;
    detail+=tint*sampleValue*(1.03+rim*.342+inside*.45);
    float scale=mix(.948,.555,glazing);
    vec3 panel=mix(color,detail,wet*scale);
    panel+=tint*(.73*sheet+.176*halo+.078*inside)*(.96-.35*glazing);
    return panel;
  }`

export function instrument(car, uniforms) {
  const seen = new Set()
  car.group.traverse((obj) => {
    if (!obj.isMesh || seen.has(obj.material)) return
    if (obj.name === 'shutter') {
      const wheel = obj.material
      seen.add(wheel)
      wheel.uniforms.planeX = uniforms.scanX
      wheel.fragmentShader =
        'uniform float planeX;\n' +
        wheel.fragmentShader.replace(
          '// wheel telemetry',
          `
        float t=carPt.x-planeX+.131*(carPt.y-.83);
        float ticks=abs(mod(x+.06283,.12566)-.06283);
        float edge=(exp(-234.*abs(r-.192))+.43*exp(-116.*abs(r-.166))+.47*exp(-224.*abs(r-.061)));
        float wing=1.-smoothstep(.003,.006+fwidth(t)*.45,abs(t));
        color=mix(color,color*.48+vec3(.781,.893,1.)*(.57*edge+.136*exp(-ticks*96.)+.35*cover),smoothstep(-.06,.084,t));
        color+=vec3(.71,.883,1.)*(.76*wing+.286*exp(-34.*abs(t)));
        `,
        )
      return
    }
    if (!obj.material.isMeshStandardMaterial) return
    const material = obj.material
    seen.add(material)
    const before = material.onBeforeCompile
    const key = material.customProgramCacheKey()
    const glass = obj.name === 'glass'
    const trim = ['steel', 'chrome'].includes(obj.name)
    material.customProgramCacheKey = () => key + (glass ? '-data-glass' : trim ? '-data-trim' : '-data-body')
    material.onBeforeCompile = function (shader, renderer) {
      before.call(this, shader, renderer)
      shader.uniforms.planeX = uniforms.scanX
      shader.uniforms.driveLight = uniforms.place
      shader.fragmentShader = shader.fragmentShader
        .replace('void main() {', returns + '\nvoid main() {')
        .replace(
          '#include <colorspace_fragment>',
          `#include <colorspace_fragment>
        gl_FragColor.rgb = measure(gl_FragColor.rgb, surfacePt, normal, ${glass ? '1.' : '0.'}, ${trim ? '1.' : '0.'});`,
        )
    }
  })
}

// Fine survey marks sit on the actual road plane. The car's coordinate
// system defines range, while the lane returns travel with the pavement.
export const survey = `
  uniform float scanX, packet;
  float ink(float v, float w) {
    float aa=max(.00001,fwidth(v)*.68);
    return (1.-smoothstep(max(0.,w-aa),w+aa,abs(v)))*min(1.,w/aa);
  }
  vec3 signals(vec3 color,vec2 p, float x, float shadow) {
    float u=abs(p.y);
    float r=length(p);
    float data=1.-smoothstep(-2.3,2.3,scanX);
    float amp=.44+.49*data+.196*place.z;
    vec3 ice=vec3(.0,.83,.81);
    vec3 red=vec3(.89,.075,.42);
    float near=fade(4.,7.7,r);
    float shoulder=abs(u-1.434);
    float trail=fade(1.21,5.6,abs(p.x));
    float node=bell(repeatDist(x,3.6),.164);
    float lane=ink(shoulder,.017)+.245*bell(shoulder,.069);
    float index=ink(shoulder-.122,.007)*(.36+.64*node);
    float origin=p.x-scanX-.109;
    float gate=bell(origin,1.18);
    float pulse=bell(origin,.134);
    float ridge=ink(origin,.009)*fade(1.3,1.638,u);
    vec3 fieldColor=mix(red,ice,smoothstep(-2.3,.47,p.x));
    color+=fieldColor*trail*((.593*lane+.27*index)*(.65+.37*gate)+.38*node*bell(shoulder,.022))*amp;
    color+=ice*ridge*(.31+.19*place.z)*(.98-.51*shadow);
    color+=ice*gate*bell(shoulder,.028)*.36+ice*.38*pulse*bell(shoulder,.056);
    float ping=1.15+packet*3.75;
    float dist=r-ping;
    float envelope=smoothstep(.0,.28,packet)*fade(.61,.99,packet);
    float contour=ink(dist,.012)*.84+bell(dist,.053)*.177+.049*bell(dist,.239);
    float radii=ink(r-2.56,.005)+ink(r-3.684,.006);
    color+=red*contour*envelope*(.67+place.z*.17)*(.818+.182*data);
    color+=ice*.204*radii*amp*(.27+.73*place.z);
    float rad=repeatDist(x*.575,.91);
    float across=repeatDist(p.y,.455);
    float grid=ink(rad,.0033)*.44+ink(across,.0034)*.59;
    float returns=ink(rad,.016)*ink(across,.012)*(.86+1.5*bell(dist,.2));
    color+=ice*(grid*.25+returns*.56)*near*amp*(.47+.69*place.z)*(1.-.84*shadow);
    return color;
  }`
