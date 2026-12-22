import * as T from 'three'
import { panorama } from './light.mjs'
import { survey } from './telemetry.mjs'

// Cast the film camera's real sight lines against the set. The back wall,
// parapet, and track sit at different depths and share a single world scale.
const optics = `
  varying vec3 direction;
  uniform vec3 place, eye;
  uniform sampler2D asphalt;
  uniform float distanceX;
  const vec3 warm = vec3(1.,.948,.876);
  const vec3 zinc = vec3(.829,.897,.965);
  const float pi = 3.14159265;
  float sq(float a){return a*a;}
  float sat(float a){return clamp(a,0.,1.);}
  float bell(float d, float s){return exp(-sq(d/s));}
  float fade(float near,float far,float a){return 1.-smoothstep(near,far,a);}
  float repeatDist(float x,float period){return abs(mod(x+.5*period,period)-.5*period);}
  float stroke(float d, float r, float feather){return fade(r-feather,r+feather,abs(d));}
  float hash(vec2 p){
    vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));
    a+=dot(a,a.yzx+33.33);
    return fract((a.x+a.y)*a.z);
  }
  float noise(vec2 p){
    vec2 c=floor(p), u=fract(p);
    u=u*u*(3.-2.*u);
    return mix(mix(hash(c),hash(c+vec2(1,0)),u.x),mix(hash(c+vec2(0,1)),hash(c+vec2(1)),u.x),u.y);
  }
  ${panorama}
`

const outside = `
  // The terraced shore sits far behind the columns. The road parapet
  // cuts away most of the water, with moving highlights on the near shore.
  vec3 reservoir(vec3 rd, float evening) {
    vec3 pixel = bayLight(rd,evening,.44);
    vec3 sky=pow(max(pixel,vec3(0.)),vec3(1.096))*vec3(.92,.958,1.026);
    sky*=mix(vec3(.96,.984,1.01),vec3(1.054,1.04,1.035),evening);
    if(rd.y>-.024)return sky;
    float a=atan(rd.z,rd.x);
    float y=max(0.,-rd.y-.021);
    // Distort the last band of the photograph below the distant shore.
    // Wave frequency falls off as the ray moves towards the foreground.
    float perspective=log(.03+y)*.582;
    float wind=noise(vec2(a*56.,perspective*19.))-.5;
    float ripple=noise(vec2(a*133.+wind,perspective*125.))-.5;
    vec3 sampleRay=vec3(rd.x,-.033+.003*wind,rd.z);
    vec3 distant=bayLight(sampleRay,evening,1.);
    vec3 water=mix(distant,vec3(.198,.283,.337)+evening*vec3(.1,.054,.046),sat(y*4.6));
    water*=vec3(.913,.94,.984)*(.97+.051*wind+.067*ripple);
    float reflection=bell(a-1.32,.048+.25*y)*evening;
    water+=vec3(1.,.772,.501)*reflection*(.11+.12*ripple)*(.57+.43*bell(y,.096));
    return mix(sky,water,smoothstep(.003,.021,y));
  }

  // A long concrete gallery, with a chamfer along its leading edge.
  // Light is integrated over the shutter along the axis of travel.
  vec3 gallery(vec3 rd,vec3 wall) {
    vec3 sky=reservoir(rd,0.);
    float x=wall.x+distanceX;
    float y=wall.y;
    float end=smoothstep(.23,.56,rd.z);
    float slot=x-.185*y+4.;
    float m=mod(slot+17.,34.)-17.;
    float face=stroke(m,1.1,.57);
    float depth=stroke(m-1.272,.88,.63);
    float band=bell(y-1.12,1.2);
    float grit=noise(vec2(.62*x,.92*y));
    float dry=noise(vec2(.85*x,19.*y))-.5;
    float grey=.16+.079*grit+.025*dry+.04*band;
    vec3 side=zinc*grey;
    side+=vec3(.16,.153,.14)*bell(m-1.8,.83);
    side=mix(side,zinc*(.108+.014*dry+.023*grit+.055*band),face);
    side+=.065*bell(m+.97,.5);
    float block=max(face,depth);
    float ledge=3.62+.034*y;
    float opening=y-ledge;
    vec3 parapet=vec3(.113,.124,.128)+vec3(.13+.052*grit)*bell(opening,.326);
    parapet+=vec3(.32,.316,.276)*bell(opening-.035,.029);
    parapet+=.08*dry+.031*bell(y-4.39,.027);
    vec3 view=mix(sky*.97,side,block);
    view=mix(view,parapet,smoothstep(-.064,.02,opening));
    float roofDistance=(4.51-eye.y)/max(.0001,rd.y);
    vec3 roofPoint=eye+rd*roofDistance;
    float z=12.-roofPoint.z;
    float beam=repeatDist(z-.82,2.58);
    float shutter=roofPoint.x+distanceX;
    float ceiling=noise(vec2(.072*shutter,z*3.));
    vec3 cover=vec3(.087,.098,.112)+zinc*(.041*ceiling+.116*bell(z-1.,1.976));
    cover*=.79+.21*noise(vec2(shutter*.128,z*99.));
    cover*=1.-.41*bell(beam,.147);
    cover+=.076*bell(beam-.134,.072);
    cover+=warm*(.28*bell(z-3.53,.041)+.132*bell(z-3.55,.24));
    cover+=warm*(.24*bell(z-10.76,.044)+.076*bell(z-10.76,.211));
    cover*=1.-.38*stroke(repeatDist(shutter-3.,8.5),.123,.37);
    view=mix(view,cover,smoothstep(4.41,4.53,y)*smoothstep(.006,.06,rd.y));
    return mix(vec3(.191,.219,.236),view,end);
  }
  vec3 tunnel(vec3 rd,vec3 wall) {
    float x=wall.x+distanceX;
    float y=wall.y;
    float light=.5+.5*cos(x*pi/24.);
    vec3 tone=vec3(.035,.046,.059)+zinc*(.03+.27*light)*bell(y-1.,2.2);
    tone+=zinc*(.06+.23*light)*bell(y-1.86,.12);
    tone+=zinc*.61*stroke(y-1.86,.018,.02);
    tone+=zinc*light*.07*bell(y-1.86,.47);
    return tone;
  }
  // A brushed cap and short mounting posts above the concrete barrier.
  // The shutter integrates the narrow posts and reflector studs in motion.
  vec3 rail(vec3 color,vec3 p,vec3 ray){
    float h=p.y-.712;
    float x=p.x+distanceX;
    float sun=bell(atan(ray.z,ray.x)-1.32,.241)*place.y;
    float texture=.9+.064*noise(vec2(.26*x,p.y*126.))+.05*noise(vec2(x*.117,1.));
    float post=bell(repeatDist(x-1.74,4.55),.36);
    float stud=bell(repeatDist(x-1.74,18.2),.328);
    float joint=bell(repeatDist(x,9.1),.47);
    float aa=clamp(.71*fwidth(h),.002,.028);
    float light=.181+.129*smoothstep(-.028,.036,h)+.013*post;
    light+=.31*bell(h-.043,.009)+.071*bell(h+.013,.005)-.096*bell(h+.036,.012);
    light+=.047*place.y+.175*sun-.045*joint;
    vec3 zincBar=(zinc+vec3(.126,.054,-.061)*place.y)*texture*light*(1.-.58*place.z);
    zincBar+=vec3(1.,.487,.252)*stud*bell(h-.006,.021)*.66;
    color=mix(color,zinc*(.21+.04*texture),post*.32*stroke(h+.131,.096,aa));
    return mix(color,zincBar,stroke(h,.052,aa));
  }
  vec3 parapet(vec3 p){
    float m=p.x+distanceX;
    float h=p.y;
    float joint=bell(repeatDist(m,9.),.33);
    float grain=noise(vec2(m*.38,h*296.));
    float cool=.5+.5*cos(m*pi/36.);
    float variation=.023*(grain-.5)+.018*(noise(vec2(.21*m,2.1*h))-.5);
    vec3 wall=vec3(.251,.266,.273)+.043*cool+.013*h-.049*joint+variation;
    wall+=.032*noise(vec2(m*.21,h*48.));
    wall+=.028*bell(h-.318,.019)-.039*bell(h-.299,.017);
    wall*=.52+.48*smoothstep(.0,.42,h);
    wall+=vec3(.32,.32,.317)*smoothstep(.494,.528,h);
    wall-=.064*bell(h-.457,.009);
    wall-=.043*bell(h-.053,.017);
    wall+=.082*bell(h-.475,.006);
    wall+=place.y*warm*.134;
    wall*=1.-.56*place.z;
    wall+=place.z*zinc*.23*bell(h-.51,.016);
    return wall;
  }
`

const pavement = `
  // The aggregate is filtered along the travel direction for the shutter,
  // with lower frequency variations layered over many metres of pavement.
  vec3 track(vec3 p,vec3 rd) {
    vec2 road=p.xz;
    float x=road.x+distanceX;
    float z=road.y;
    float u=abs(z);
    float a=atan(rd.z,rd.x);
    float lens=1.-abs(rd.y);
    float aa=clamp(.65*fwidth(z),.001,.2);
    float near=fade(6.,44.,abs(p.x));
    float tar=texture2D(asphalt,vec2(x/6.1,z/6.6)).r-.5;
    float dust=texture2D(asphalt,vec2((x+4.4)/11.7,z/9.1+.21)).r-.5;
    float stria=noise(vec2(x*.25,z*145.))-.5;
    float film=tar*.77+dust*.54+.13*stria;
    float hazy=pow(lens,4.);
    float sun=bell(a-1.42,.45);
    float sky=bell(a-.96,.74);
    float pool=.5+.5*cos((x-.57*z)*pi/24.);
    vec3 ground=vec3(.139,.149,.16)+zinc*(hazy*(.088+.1*sky));
    ground+=zinc*(.1*.5*(1.+sin((x-z)*pi/36.))+.07*sky)*hazy;
    ground+=warm*place.y*(.07+(.096+.151*sun)*hazy);
    ground+=zinc*film*(.146+.07*hazy)*(.68+.32*near);
    ground+=zinc*.012*cos(3.4*z);
    // A grazing camera catches patches of polished aggregate in each
    // wheel track. Project the same sun that appears in the sky.
    float glaze=clamp(.546+film*1.621+.291*stria+.338*(noise(vec2(x*.105,z*1.574))-.5),0.,1.);
    float streak=bell(u-.782,.31);
    float shaft=bell(a-1.32,.159);
    float glint=pow(hazy,1.6)*(.521+.553*streak)*glaze;
    ground+=vec3(.98,.776,.562)*place.y*shaft*.357*glint;
    float poolX=repeatDist(x-.185*z+4.,34.);
    float shade=smoothstep(.88,3.18,poolX);
    ground*=1.-place.x*(1.-shade)*(.065+.108*hazy);
    ground+=zinc*place.x*glint*.085*shade;
    ground-=vec3(.018)*streak;
    float shoulder=abs(u-4.65);
    float lane=abs(u-1.88);
    float dash=fade(1.06,1.92,repeatDist(x,10.8));
    float line=stroke(lane,.071,aa)*dash;
    float rim=stroke(shoulder,.067,aa);
    float wear=(.86+.48*film+.041*stria);
    vec3 paint=vec3(.555,.564,.568);
    ground=mix(ground,paint,clamp(.57*line+.67*rim,0.,1.)*wear);
    vec3 night=vec3(.043,.053,.067)+zinc*(.04+.135*pool+.202*hazy);
    night+=zinc*(.129+.045*pool)*film;
    night+=vec3(.47,.5,.51)*(.61*line+.69*rim)*wear;
    night+=zinc*(.15*pool+.035)*bell(u-2.21,1.07);
    night+=zinc*.39*bell(lane-.085,.021)*bell(repeatDist(x,10.8),.79);
    ground=mix(ground,night,place.z);
    ground*=1.-.53*smoothstep(3.8,5.65,u);

    // Ambient occlusion under the sills and soft contact at each tyre.
    vec2 shadow=abs(road+vec2(.022,.045))-vec2(1.528,.514);
    float body=length(max(shadow,0.))-.358;
    vec2 tyre=abs(road+vec2(.074,0.))-vec2(1.26,.7625);
    float contact=length(max(abs(tyre)-vec2(.132,.087),0.));
    float wide=bell(max(0.,body),.79);
    float tight=fade(-.1,.468,body);
    ground*=1.-.446*wide;
    ground*=1.-.786*tight;
    ground*=1.-.93*exp(-8.19*contact);
    ground*=1.-.369*bell(tyre.x,.348)*bell(tyre.y,.227);
    vec2 castBox=abs(road+vec2(.65,.77))-vec2(1.498,.608);
    float edge=length(max(castBox,0.))-.36;
    ground*=1.-(.195+.165*place.y)*fade(-.17,.58,edge);
    float aft=p.x+2.004;
    float rear=bell(aft+.637,1.11)*bell(u-.666,.218)*fade(-.331,.041,aft);
    float front=bell(p.x-3.4,1.65)*bell(u-.63,.425+.062*max(p.x,0.))*smoothstep(1.86,2.44,p.x);
    // At a low angle the red light trails slightly across the wet stone.
    float smear=bell(aft+.33,.59)*bell(u-.705,.216)*fade(-.28,.18,aft);
    ground+=vec3(1.,.143,.064)*(rear*(.078+.157*place.z)*(.94+1.33*film)+smear*glaze*.134);
    ground+=zinc*front*(.032+.175*place.z)*(.68+film);
    return signals(ground,road,x,tight);
  }
`

export function stage(scene, uniforms) {
  const material = new T.ShaderMaterial({
    uniforms,
    depthTest: false,
    depthWrite: false,
    vertexShader: `
      uniform mat4 inverseProjection,worldCamera;
      varying vec3 direction;
      void main(){
        gl_Position=vec4(position.xy,1.,1.);
        direction=mat3(worldCamera)*(inverseProjection*gl_Position).xyz;
      }
    `,
    fragmentShader:
      optics +
      outside +
      survey +
      pavement +
      `
      void main(){
        vec3 rd=normalize(direction);
        float dz=max(.0001,rd.z);
        vec3 floorPoint=eye-rd*(eye.y/min(-.00001,rd.y));
        vec3 farWall=eye+rd*((12.-eye.z)/dz);
        vec3 edge=eye+rd*((5.56-eye.z)/dz);
        vec3 color=vec3(0.);
        if(edge.y>.515&&rd.z>0.){
          if(place.x>.00001)color+=place.x*gallery(rd,farWall);
          if(place.y>.00001)color+=place.y*reservoir(rd,1.);
          if(place.z>.00001)color+=place.z*tunnel(rd,farWall);
        }
        if (edge.y<.548||rd.z<=0.){
          vec3 road=track(floorPoint,rd);
          vec3 base=parapet(edge);
          float aa=clamp(.6*fwidth(edge.y),.001,.016);
          vec3 street=mix(road,base,smoothstep(-aa,aa,edge.y)*step(.001,rd.z));
          color=mix(street,color,smoothstep(.53-aa,.53+aa,edge.y)*step(.001,rd.z));
        }
        if(edge.y>.53&&edge.y<.825&&rd.z>0.)color=rail(color,edge,rd);
        float dither=(hash(gl_FragCoord.xy)-.5)*.007;
        gl_FragColor=vec4(color+dither,1.);
      }
    `,
  })
  const plane = new T.Mesh(new T.PlaneGeometry(2, 2), material)
  plane.frustumCulled = false
  plane.renderOrder = -5
  scene.add(plane)
}
