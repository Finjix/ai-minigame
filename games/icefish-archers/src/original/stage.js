/**
 * Scene and rendering helpers. All authored locations are Blender XYZ.
 * A rig faces -Y with +Z up. The equivalent Three.js axes are +Z and +Y.
 */
import * as T from 'three';

export const pi=Math.PI, turn=2*pi, rad=pi/180;
export const mix=(a,b,t)=>a+(b-a)*t;
export const sat=x=>Math.min(1,Math.max(0,x));
export const mod=(x,n)=>x-n*Math.floor(x/n);
export const angle=(a,b,t)=>a+(mod(b-a+pi,turn)-pi)*t;
export const mix3=([a,b,c],[x,y,z],t)=>[mix(a,x,t),mix(b,y,t),mix(c,z,t)];
export const xyz=(x,y,z)=>new T.Vector3(x,z,-y);
export const down=new T.Vector3(0,-1,0),up=new T.Vector3(0,1,0);
export function ease(a,b,x){
  const t=sat((x-a)/(b-a));
  return t*t*(3-2*t);
}
export function pivot(parent,name,x=0,y=0,z=0){
  const o=new T.Group();
  o.name=name;
  o.position.set(x,z,-y);
  parent.add(o);
  return o;
}
export function lerpKeys(f,keys){
  let lo=0,hi=keys.length-1;
  if(f<=keys[0][0])return keys[0][1];
  if(f>=keys[hi][0])return keys[hi][1];
  while(hi-lo>1){
    const mid=(hi+lo)>>1;
    if(f>=keys[mid][0])lo=mid;
    else hi=mid;
  }
  const [a,x]=keys[lo],[b,y]=keys[hi];
  return mix(x,y,(f-a)/(b-a));
}
export function ramp(f,windows,fade=6){
  let h=0;
  for(const [a,b] of windows)h=Math.max(h,ease(a-fade,a+1,f)*ease(b+fade,b-1,f));
  return h;
}
export function face(dx,dy){return Math.atan2(dx,-dy)}
export function rotate(o,x=0,y=0,z=0){
  o.rotation.set(x,z,-y,'YXZ');return o;
}
export function at(o,x,y,z){o.position.set(x,z,-y);return o}
const v=new T.Vector3();
export function rod(obj,A,B,length=1,axis=down){
  const [x,y,z]=A;
  at(obj,x,y,z);
  v.set(B[0]-x,B[2]-z,y-B[1]);
  const m=v.length();
  obj.quaternion.setFromUnitVectors(axis,v.multiplyScalar(1/Math.max(m,1e-6)));
  obj.scale.y=m/length;
  return obj;
}
export function geometryLibrary(asset){
  const dict={};
  asset.scene.traverse(o=>{
    if(!o.isMesh)return;
    const part=o.userData.part||o.name;
    if(!o.geometry.attributes.color)throw new Error('Missing baked pigment on '+part);
    dict[part]=o.geometry;
  });
  return dict;
}
export function makePart(parent,library,name,paint,x=0,y=0,z=0){
  const geometry=library[name];
  if(!geometry)throw new Error('Missing cast mesh '+name);
  const mesh=new T.Mesh(geometry,paint);
  mesh.name=name;
  at(mesh,x,y,z);
  parent.add(mesh);
  return mesh;
}
export function instanced(parent,geometry,paint,capacity,name){
  const mesh=new T.InstancedMesh(geometry,paint,capacity);
  mesh.name=name;
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
  mesh.frustumCulled=false;
  mesh.count=0;
  parent.add(mesh);
  return mesh;
}
export function painted(name='Uniforms'){
  const material=new T.ShaderMaterial({
    uniforms:{flash:{value:0}},
    vertexColors:true,
    vertexShader:`
      varying vec3 vPigment;
      varying vec3 vNormalEye;
      void main(){
        vec4 p=vec4(position,1.);
        vec3 n=normal;
        #ifdef USE_INSTANCING
          p=instanceMatrix*p;
          mat3 m=mat3(instanceMatrix);
          n/=vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]));
          n=m*n;
        #endif
        vNormalEye=normalize(normalMatrix*n);
        vPigment=color.rgb;
        #ifdef USE_INSTANCING_COLOR
          vPigment*=instanceColor;
        #endif
        gl_Position=projectionMatrix*modelViewMatrix*p;
      }
    `,
    fragmentShader:`
      varying vec3 vPigment;
      varying vec3 vNormalEye;
      uniform float flash;
      void main(){
        vec3 n=normalize(vNormalEye);
        float top=dot(n,vec3(.0,.7071,.7071));
        float sun=dot(n,vec3(-.43,.56,.708));
        float base=max(vPigment.r,max(vPigment.g,vPigment.b));
        // Soft light over wool. A second blue lobe catches the snow bounce.
        float fill=smoothstep(-.52,.84,.31*top+.69*sun);
        vec3 lit=mix(vec3(.34,.42,.60),vec3(1.048,1.015,1.),fill);
        float blue=smoothstep(.27,.93,1.-vPigment.r/max(.001,vPigment.b))*smoothstep(.129,.37,vPigment.b);
        float wool=smoothstep(.002,.15,vPigment.b-vPigment.r);
        float white=smoothstep(.77,.98,min(vPigment.r,vPigment.g));
        float loft=smoothstep(-.12,.91,.71*top+.29*sun);
        vec3 contrast=mix(vec3(.136,.159,.359),vec3(1.086,1.031,1.049),loft);
        lit=mix(lit,contrast,blue*.92);
        lit*=mix(1.,.933,white);
        lit*=mix(vec3(1),vec3(.971,.984,.991),wool*(1.-blue));
        vec3 c=vPigment*lit;
        float rim=smoothstep(.78,.96,dot(n,vec3(.91,.38,.165)));
        c+=vec3(.025,.037,.058)*rim*base;
        c=mix(vPigment*.91,c,smoothstep(.028,.083,base));
        gl_FragColor=vec4(mix(c,vec3(1),flash),1.);
        #include <colorspace_fragment>
      }
    `
  });
  material.name=name;
  return material;
}
export function shadowPool(parent,capacity,name,opacity=.31,color=0x451628){
  const geometry=new T.PlaneGeometry(2,2);
  geometry.rotateX(-pi/2);
  const material=new T.ShaderMaterial({
    uniforms:{dye:{value:new T.Color(color)},dark:{value:opacity}},
    transparent:true,depthWrite:false,
    vertexShader:`
      varying vec2 vCircle;
      void main(){
        vCircle=2.*uv-1.;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }
    `,
    fragmentShader:`
      varying vec2 vCircle;
      uniform vec3 dye;
      uniform float dark;
      void main(){
        float d=length(vCircle);
        if(d>1.)discard;
        float a=.65*(1.-smoothstep(.16,1.,d))+.35*(1.-smoothstep(.33,.64,d));
        gl_FragColor=vec4(dye,dark*a);
        #include <colorspace_fragment>
      }
    `
  });
  material.name=name;
  const m=instanced(parent,geometry,material,capacity,name);
  m.renderOrder=-14;
  const g=new T.Object3D();
  return {
    begin(){m.count=0},
    add(x,y,z,rx,ry,yaw=0){
      at(g,x,y,z+.016).rotation.y=yaw;
      g.scale.set(rx,1,ry);
      g.updateMatrix();
      m.setMatrixAt(m.count++,g.matrix);
    },
    end(){m.visible=m.count>0;m.instanceMatrix.needsUpdate=true}
  };
}
