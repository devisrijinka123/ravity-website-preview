// Two exposures from a single camera position. Sample the same direction
// on the water, windows and body so the horizon survives a lighting change.
export const panorama = `
  uniform sampler2D skyAtlas;
  vec2 aim(vec3 r){
    float a=atan(r.z,r.x);
    // Each plate covers half the horizon. The opposite hemisphere uses
    // a mirrored repeat for the reflections on the far side of the car.
    float u=.828625-a*.31830989+.29*sin(1.-a);
    float v=.091+2.13*asin(clamp(r.y,-.9999,.9999));
    return vec2(u,clamp(v,.014,.975)*.5);
  }
  vec3 bayLight(vec3 r,float evening,float lod) {
    vec2 uv=aim(r);
    vec3 blue=textureLod(skyAtlas,uv+vec2(0.,.5),lod).rgb;
    vec3 amber=textureLod(skyAtlas,uv,lod).rgb;
    float warmth=dot(amber,vec3(.213,.715,.072));
    amber=mix(amber,vec3(warmth),.31)*vec3(1.03,.948,.941);
    return mix(blue,amber,evening);
  }
`
