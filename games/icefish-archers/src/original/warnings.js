// Two stack overflow markers. Values are measured world positions, not screen-space paths.
import * as T from 'three';
const periods=[[2766,2778,2911,2921,2792.55,8.33633,10.67314,7.89330],
               [3191,3200,3377,3386,3215.42,17.44438,15.72228,8.37317]];
const vertexShader=`
uniform float scale;
varying vec2 p;
void main(){
  p=(uv-0.5)*210.0;
  vec4 clip=projectionMatrix*(modelViewMatrix*vec4(0.,0.,0.,1.));
  clip.xy+=scale*p*clip.w/vec2(540.,960.);
  gl_Position=clip;
}`;
const fragmentShader=`
varying vec2 p;
uniform float pulse;
uniform float opacity;
float edge(vec2 pt,vec2 a,vec2 b){
  vec2 delta=b-a;
  return length(pt-(a+delta*clamp(dot(pt-a,delta)/dot(delta,delta),0.,1.)));
}
float triangle(vec2 u){
  u.x=abs(u.x);
  vec2 a=vec2(0.,45.8), b=vec2(51.8,-45.8), c=vec2(-51.8,-45.8);
  float signBit=max(-45.8-u.y, dot(normalize(vec2(91.6,51.8)),u-a));
  return sign(signBit)*min(edge(u,a,b),edge(u,b,c))-19.1;
}
float rect(vec2 u,vec2 wh) {vec2 d=abs(u)-wh;return min(max(d.x,d.y),0.)+length(max(d,0.));}
void main(){
 float d=triangle(p);
 float alpha=1.0-smoothstep(-0.9,0.9,d);
 float glow=.63*exp(-.082*max(d,0.)-.003*pow(max(d,0.),2.));
 vec3 crimson=mix(vec3(1.,.27,.157),vec3(.922,.105,.056),pulse);
 vec3 ink=mix(vec3(1.,.015,.01),vec3(1.,.99,.98),alpha);
 ink=mix(ink,crimson,1.-smoothstep(-6.0,-4.5,d));
 float stem=rect(p-vec2(0.,3.35),vec2(9.1+.09*(p.y-3.35),22.3));
 float dot=rect(p+vec2(0.,33.1),vec2(7.1,5.9));
 ink=mix(ink,vec3(1.),1.0-smoothstep(-.6,.6,min(stem,dot)));
 gl_FragColor=vec4(ink,opacity*(alpha+(1.-alpha)*glow));
}`;
export function create({scene}){
  const uniforms={opacity:{value:1},scale:{value:1},pulse:{value:1}};
  const m=new T.ShaderMaterial({vertexShader,fragmentShader,uniforms,transparent:true,depthTest:false,depthWrite:false,toneMapped:false});
  const symbol=new T.Mesh(new T.PlaneGeometry(1,1),m);
  symbol.name='Capacity • attention';symbol.renderOrder=9999;symbol.frustumCulled=false;scene.add(symbol);
  return {update(f){
    const active=periods.find(([a,b,c,d])=>a<=f && f<=d);
    symbol.visible=!!active;
    if(!active)return;
    const [a,b,c,d,peak,x,y,z]=active;
    symbol.position.set(x,z,-y);
    const t=(1+Math.cos((f-peak)*(2*Math.PI/25)))*.5;
    uniforms.opacity.value=Math.min((f-a)/(b-a),(d-f)/(d-c),1);
    uniforms.pulse.value=t;
    uniforms.scale.value=.981+.083*t;
  }}
}
