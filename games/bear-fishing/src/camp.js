import {createCanvas} from '../../../shared/playable/platform.js';
import {T,steps,trail} from './config.js';
import {rr} from '../../../shared/playable/ui.js';
import * as THREE from 'three';

// Measured on the four corners of the log wall. The water lies on the +Z side.
const PI = Math.PI, H = PI / 2;
const vec = (x, y, z) => new THREE.Vector3(x, y, z);
const rgb = v => new THREE.Color(v);
const clip = t => Math.max(0, Math.min(1, t));
const ease = (t, a, b) => { const u = clip((t - a) / (b - a)); return u*u*(3-2*u); };
const windowed = (t, a, b, fade = .24) => ease(t,a,a+fade)*(1-ease(t,b-fade,b));
const lakeZ = 26.15-trail.cut, lakeR = 9.1, lakeX=.15, lakeP=2.68;
const straight = 12.3-trail.cut;
const stepT = t => T.beltLength * clip((t - 50.98) / T.beltBuild);

function trackPoint(d) {
    const bend = Math.min(H, Math.max(0, (d - straight) / 3.15));
    return {
        x: 3.15 * (Math.cos(bend) - 1) - Math.max(0, d - straight - 3.15*H),
        y: .36 - .75 * (1-ease(d, -.4, 1.9)),
        z: 17.5-trail.cut + .45*(1-ease(d,0,4)) - Math.min(straight, d) - 3.15*Math.sin(bend),
        yaw: H + bend
    };
}

// Equal distance per second along the incline, straight run and bend.
const samples=[0];
let previous=trackPoint(0);
for(let j=1;j<=256;j++){
    const p=trackPoint(j*T.beltLength/256);
    samples.push(samples[j-1]+Math.hypot(p.x-previous.x,p.y-previous.y,p.z-previous.z));
    previous=p;
}
function conveyorAt(d){
    const s=d/T.beltLength*samples[256];
    let lo=0,hi=256;
    while(hi-lo>1){
        const j=(hi+lo)>>1;
        if(samples[j]<=s)lo=j;else hi=j;
    }
    return trackPoint((lo+(s-samples[lo])/(samples[hi]-samples[lo]))*T.beltLength/256);
}

// Polygon profiles are listed from the foot to the top. Per-ring tint gives the
// overhanging snow and exposed end grain an ambient occlusion term.
function profile(rows, sides = 16) {
    const geo = new THREE.LatheGeometry(rows.map(([r,y]) => new THREE.Vector2(r,y)), sides);
    const c = [];
    for (let i=0; i<=sides; i++) for (const [r,y,t] of rows) c.push(...rgb(t).toArray());
    geo.setAttribute('color',new THREE.Float32BufferAttribute(c,3));
    return geo;
}

// Batch by geometry, keeping independently animated assemblies separate.
function assembly(parent, title, x=0, y=0, z=0) {
    const g = new THREE.Group(); parent.add(g);
    g.position.set(x,y,z); g.name = title;
    const cache = new Map(), o = new THREE.Object3D();
    const solid = new THREE.MeshStandardMaterial({roughness:.79,metalness:.007});
    const tinted = new THREE.MeshStandardMaterial({roughness:.9,vertexColors:true});
    const core = new THREE.BoxGeometry(), tube = new THREE.CylinderGeometry(1,1,1,18);
    const orb = new THREE.SphereGeometry(1,14,9);
    function instance(geo, col, x, y, z, sx=1, sy=1, sz=1, a=0, b=0, c=0) {
        if (!cache.has(geo)) cache.set(geo,[]);
        o.position.set(x,y,z); o.scale.set(sx,sy,sz);
        if(a.isQuaternion) o.quaternion.copy(a);
        else o.rotation.set(a,b,c,'YXZ');
        o.updateMatrix();
        cache.get(geo).push([o.matrix.clone(),rgb(col)]);
    }
    function finish() {
        for (const [geo,parts] of cache) {
            const mesh = new THREE.InstancedMesh(geo,geo.attributes.color?tinted:solid,parts.length);
            mesh.castShadow=mesh.receiveShadow=true;
            if(title.endsWith('firs')&&geo.attributes.position.count>80){
                // Broad sky scattering in packed snow, with a cool lower hemisphere.
                mesh.material=tinted.clone();
                mesh.material.emissive.setRGB(.027,.04,.045);
            }
            for(let i=0;i<parts.length;i++){
                mesh.setMatrixAt(i,parts[i][0]); mesh.setColorAt(i,parts[i][1]);
            }
            mesh.computeBoundingSphere();
            g.add(mesh);
        }
        cache.clear();
        return g;
    }
    const box = (...a) => instance(core,...a);
    const round = (...a) => instance(orb,...a);
    function post(color,x,y,z,r,h) { instance(tube,color,x,y,z,r,h,r); }
    function beam(color,A,B,r,w=null) {
        const p = vec(...A), q=vec(...B), delta=q.clone().sub(p);
        const center=p.lerp(q,.5), len=delta.length();
        const rot=new THREE.Quaternion().setFromUnitVectors(vec(0,1,0),delta.normalize());
        instance(w?core:tube,color,...center.toArray(),r,len,w||r,rot);
    }
    return {g,instance,box,round,post,beam,finish};
}

function snowField(root,time) {
    const s=new THREE.Shape();
    s.moveTo(-55,-50);s.lineTo(-55,52);s.lineTo(55,52);s.lineTo(55,-50);s.closePath();
    const hole = new THREE.Path();
    const contour = new THREE.Shape();
    for(let i=0;i<240;i++){
        const rad=i*PI/120, c=Math.cos(rad), s=Math.sin(rad);
        const r=lakeR/Math.pow(Math.abs(c)**lakeP+Math.abs(s)**lakeP,1/lakeP);
        const x=r*c,z=r*s;
        const op=i===0?'moveTo':'lineTo';
        hole[op](lakeX+x,z-lakeZ);
        contour[op](x*1.001,z*1.001);
    }
    hole.closePath();contour.closePath();
    s.holes.push(hole);
    const terrain = new THREE.ShapeGeometry(s,124);
    terrain.rotateX(-H);
    const mat = new THREE.MeshStandardMaterial({roughness:.91});
    mat.onBeforeCompile = shader=>{
        shader.vertexShader = 'varying vec2 coord;\n'+shader.vertexShader.replace(
            '#include <begin_vertex>', '#include <begin_vertex>\ncoord=position.xz;');
        shader.fragmentShader = `
            varying vec2 coord;
            float noiseXZ(vec2 p) {
                vec3 v=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
                v+=dot(v,v.yzx+33.33);
                return fract((v.x+v.y)*v.z);
            }
            float boxDist(vec2 p,vec2 halfSize){
                vec2 d=abs(p)-halfSize;
                return length(max(vec2(0),d))+min(max(d.x,d.y),0.);
            }
        ` + shader.fragmentShader.replace('#include <map_fragment>',`
            vec2 p = coord;
            float grain=noiseXZ(floor(p*125.));
            float fine=noiseXZ(floor(p*49.));
            float grit=(grain-.5)*.032+(fine-.5)*.013;
            float camp=boxDist(p,vec2(4.98));
            float road=boxDist(p-vec2(.08,${(8-trail.cut/2).toFixed(3)}),vec2(1.53,${(7.51-trail.cut/2).toFixed(3)}));
            float side=boxDist(p-vec2(12.,.8),vec2(9.,1.54));
            float secondary=boxDist(p-vec2(17.8,.8),vec2(5.));
            float earth=max(1.-smoothstep(-.27,.24,min(secondary,camp)),
                            1.-smoothstep(-.31,.38,side));
            earth=max(earth,(1.-smoothstep(-.31,.38,road))*(1.-smoothstep(${(14.05-trail.cut).toFixed(3)},${(16.54-trail.cut).toFixed(3)},p.y)));
            vec3 snow = vec3(.686,.728,.758) + grit;
            vec2 l=pow(abs(p-vec2(.15,${lakeZ.toFixed(3)})),vec2(2.68));
            float h = pow(l.x+l.y,1./2.68)-9.1;
            snow += .133*exp(-h*h*160.) + max(grain-.955,0.)*3.*exp(-abs(h)*.61);
            float rim = exp(-2.*abs(camp));
            float n = sin(dot(p,vec2(.39,.35)))*.38+sin(p.y*.55)*.25;
            vec3 pathColor = vec3(.626,.332,.234)*(1.+grit+n*.052)
                           - vec3(.155,.102,.059)*rim;
            vec3 base = mix(snow,pathColor,earth);
            // Cold fill from the crown mass, extending slightly beyond the trunks.
            float trees=boxDist(vec2(abs(p.x-.56)-17.89,p.y-${(11.47-trail.cut/2).toFixed(3)}),vec2(13.,${(5.14-trail.cut/2).toFixed(3)}));
            base *= mix(vec3(.76,.81,.96),vec3(1.),smoothstep(-.15,.95,trees));
            vec2 lightOffset=vec2(-.29,.055);
            float fenceGap=max(.0,1.-smoothstep(.3,.58,abs(camp)));
            if((p.y>4. && abs(p.x)<1.74)||(p.x>4. && abs(p.y-.8)<1.58)||
                (p.x< -4. && abs(p.y-.54)<2.95)) fenceGap=0.;
            float cabin=boxDist(p-vec2(.16,-5.23),vec2(1.45,.78));
            float table=boxDist(p-vec2(-4.47,.84)-lightOffset,vec2(.96,2.72));
            float occ=max((1.-smoothstep(-.23,.6,cabin))*.36,
                          (1.-smoothstep(-.25,.5,table))*.42);
            float cargo=boxDist(p-vec2(3.8,-3.98),vec2(.55,.49));
            occ=max(occ,(1.-smoothstep(-.15,.47,cargo))*.29);
            base *= vec3(1.)-vec3(1.0,1.18,.66)*max(.135*fenceGap,occ);
            diffuseColor.rgb=base;
        `);
    };
    const ground=new THREE.Mesh(terrain,mat);
    ground.name='Snow, paths & camp floor'; ground.receiveShadow=true; root.add(ground);
    const bottom=new THREE.Mesh(new THREE.CircleGeometry(14,112),
        new THREE.MeshBasicMaterial({color:0x38e7de}));
    bottom.rotation.x=-H;bottom.position.set(0,-2.2,lakeZ);root.add(bottom);
    // The submerged school is lit before this spectral absorption pass.
    // Red light attenuates faster than blue below the ice.
    const waterGeo = new THREE.ShapeGeometry(contour);
    const filter = new THREE.Mesh(waterGeo,new THREE.MeshBasicMaterial({
        color:new THREE.Color(.079,.519,.879),transparent:true,depthWrite:false,
        blending:THREE.MultiplyBlending,premultipliedAlpha:true
    }));
    filter.rotation.x=-H;filter.position.set(lakeX,.011,lakeZ);filter.renderOrder=0;
    filter.name='Water absorption';root.add(filter);
    const surface = new THREE.Mesh(waterGeo,new THREE.ShaderMaterial({
        uniforms:{clock:time},transparent:true,depthWrite:false,
        vertexShader:`
            varying vec2 p;
            void main(){
                p=position.xy;
                gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
            }`,
        fragmentShader:`
            varying vec2 p;
            uniform float clock;
            float h(vec2 c){
                vec3 a=fract(vec3(c.xyx)*vec3(.1031,.1030,.0973));
                a+=dot(a,a.yzx+33.33);
                return fract((a.x+a.y)*a.z);
            }
            float n(vec2 c){
                vec2 i=floor(c), f=fract(c);
                f=f*f*(3.-2.*f);
                return mix(mix(h(i),h(i+vec2(1,0)),f.x),
                           mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);
            }
            void main(){
                float t=clock*.45;
                vec2 l=pow(abs(p),vec2(2.68));
                float edge=9.1-pow(l.x+l.y,1./2.68);
                float ripple=n(p*2.6+vec2(t,-t*.76))-.5;
                float swell=n(p*1.1+vec2(-t,t*.6))-.5;
                float shore=edge+.069*ripple+.082*swell;
                vec3 blue=vec3(.002,.382,.718)+vec3(0.,.042,.032)*swell;
                float froth=1.-smoothstep(.36,1.43,shore);
                vec3 water=mix(blue,vec3(.0,.757,.772),1.-smoothstep(.66,2.18,shore));
                water=mix(water,vec3(.45,.668,.745),1.-smoothstep(.09,.88,shore));
                float foam=pow(n(p*12.+ripple+vec2(0.,t)),7.);
                float crack=1.-smoothstep(.002,.103,abs(shore-.152));
                float icicles=pow(h(floor(p*55.)),19.);
                water += (foam*.38+icicles*.16+crack*.20)*froth;
                float fleck=pow(n(p*vec2(3.8,9.1)+vec2(-t,t)+ripple*.63),10.);
                float reflection=pow(max(0.,.6*cos(p.y*5.+ripple*2.+t*3.)+.4*swell+.28),6.);
                water+=vec3(.54,.92,1.)*(fleck*.16+reflection*.18)*(.49+.51*froth);
                gl_FragColor=vec4(water,mix(.06,.905,1.-smoothstep(.101,1.32,shore)));
                #include <colorspace_fragment>
            }`
    }));
    surface.rotation.x=-H;surface.position.set(lakeX,.019,lakeZ);surface.name='Glacier melt';
    surface.renderOrder=1;root.add(surface);
}

function forest(root){
    const crown=profile([
        [.02,.68,0x6685c4],[.59,.792,0x839bdf],[.663,.849,0x99bcfa],
        [.65,1.18,0xa5c4ff],[.592,1.627,0xb1d2ff],
        [.583,1.703,0xb6d6ff],
        [.491,1.967,0xc4e4ff],[.346,2.24,0xd6efff],[.334,2.269,0xc4e0ff],
        [.373,2.279,0xc8e8ff],[.381,2.312,0xc5e0ff],[.32,2.473,0xd2eeff],
        [.102,2.794,0xe3f9ff],[.05,2.847,0xe2f7ff],[0,2.867,0xe9f7ff]
    ],9);
    crown.scale(1.,1.01,1.);
    const bark=profile([[.128,-.02,0xe69975],[.106,1.12,0x995e49]],9);
    // Offset the rows by half a cell at the curved ends of the tree line.
    let seed=4409;
    const random=()=>{seed=seed*16807%2147483647;return seed/2147483647;};
    for (const side of [-1,1]){
        const a=assembly(root,side===1?'Eastern firs':'Western firs');
        for(let col=0;col<12;col++)for(let row=0;row<=9+Math.min(5,Math.max(0,col-1));row++){
            let x=side*((side<0?4.345:5.595)+1.102*col);
            x+=.006;
            let z=16.564+1.105*(row-9);
            const m=1+(random()-.5)*.021,rot=random()*6;
            if(z-trail.cut<6.6)continue;
            z-=trail.cut;
            a.instance(bark,0xffffff,x,0,z,1,1,1,0,rot);
            a.instance(crown,0xeaf1f6,x,0,z,m,m,m,0,rot);
        }
        a.finish();
    }
    const a=assembly(root,'Northern firs');
    for(let col=0;col<10;col++) for(let row=0;row<9;row++){
        const x=5.59+col*1.102, z=-4.38-row*1.113;
        a.instance(bark,0xffffff,x,0,z);
        a.instance(crown,0xeaf1f6,x,0,z,1,1,1,0,random()*6);
    }
    a.finish();
}

const grainPole = () => profile([
    [.262,-.06,0x9d4826],[.265,.09,0xd05c37],[.263,.94,0xf79559],
    [.266,1.12,0xde8650],[.263,1.132,0xecac67],[.245,1.144,0xffc982],
    [.220,1.144,0xfff1d8],[.001,1.144,0xffe2b9]
],20);

function gates(root){
    const a=assembly(root,'Log rampart');
    a.g.position.set(.085,0,.047);
    a.g.scale.z=1.013;
    const log=grainPole();
    for(let i=0;i<=18;i++){
        const k=5*(i-9)/9;
        if(k<-1.14 || k>1.46) a.instance(log,0xffffff,k,0,-5);
        if(Math.abs(k)>1.64) a.instance(log,0xffffff,k,0,5);
        if(i===0 || i===18) continue;
        if(k<-2.52 || k>3.49) a.instance(log,0xffffff,-5,0,k);
        if(k<-.78 || k>2.34) a.instance(log,0xffffff,5,0,k);
    }
    // The locked plot to camera-right just enters the frame during the upgrade.
    for(let i=-9;i<=9;i++){
        let z=i*5/9+.80;
        if(Math.abs(i)>2) a.instance(log,0xffffff,12.8,0,z);
        if(i!==9){
            a.instance(log,0xffffff,17.8-z+.8,0,-4.2);
            a.instance(log,0xffffff,17.8-z+.8,0,5.8);
        }
    }
    for(const d of [-1,1]){
        const z0=.81;
        for (const x of [5,12.8]){
            const metal=x<6;
            const frame=metal?0xa0a4ab:0xe8933f, band=metal?0x52575f:0x8f3b1d;
            const z=z0+d*.795;
            a.box(band,x,.57,z,.269,1.14,1.59);
            a.box(metal?0x787c80:0x1172d3,x,.57,z,.280,1.04,1.4);
            for(const r of [-1,1]){
                a.box(band,x,.59,z+r*.67,.302,1.2,.256);
                a.box(frame,x,.59,z+r*.67,.314,1.192,.232);
            }
            for(const y of [.10,1.07]){
                a.box(frame,x,y,z,.308,.184,1.16);
            }
            a.box(band,x,.58,z,.298,.176,1.39,-d*.535);
            a.box(frame,x,.58,z,.302,.155,1.36,-d*.535);
        }
    }
    a.finish();
    const lock=assembly(root,'Cast lock',5.64,-.011,.87);
    const arch = new THREE.TorusGeometry(.423,.105,10,24,PI);
    lock.instance(arch,0xb4cae5,0,1.125,0,1,1,1,0,H);
    for (const s of [-1,1]) lock.post(0xadc0d9,0,1.019,s*.422,.105,.399);
    lock.box(0x263249,-.125,.5,0,.073,.83,.86);
    lock.finish();
    // Cast a true keyhole in the metal plate.
    const face = new THREE.Shape();
    face.moveTo(-.605,.975);face.lineTo(.605,.975);
    face.lineTo(.598,.505);face.absarc(0,.505,.598,0,-PI,true);face.closePath();
    const hole=new THREE.Path();
    hole.moveTo(-.109,.22);hole.lineTo(.109,.22);hole.lineTo(.07,.406);
    hole.absarc(0,.56,.169,-1.14,4.285,false);hole.closePath();face.holes.push(hole);
    const plate=new THREE.Mesh(new THREE.ExtrudeGeometry(face,{depth:.25,steps:1,
        bevelEnabled:true,bevelSegments:3,bevelSize:.031,bevelThickness:.034}),
        new THREE.MeshStandardMaterial({color:0xb6c9ef,metalness:.09,roughness:.47}));
    plate.rotation.y=H;plate.position.x=-.1;plate.castShadow=plate.receiveShadow=true;
    lock.g.add(plate);

    const doors=[];
    for(const dir of [-1,1]){
        const d=assembly(root,dir<0?'Left slide':'Right slide',.15,.012,5.425);
        d.box(0x77371d,0,.552,0,1.525,1.094,.26);
        for(let i=-2;i<=2;i++) d.box(i%2?0x0c86f3:0x1488ec,i*.23,.57,.025,.228,.86,.23);
        for(const s of [-1,1]){
            d.box(0x6a301c,s*.667,.571,0,.235,1.151,.33);
            d.box(0xd48136,s*.667,.573,0,.215,1.137,.344);
            d.box(0xeca24e,s*.667,1.143,0,.209,.02,.33);
        }
        for(const y of [.09,1.047]){
            d.box(0x743418,0,y,.0,1.14,.210,.30);
            d.box(0xe4903b,0,y,.0,1.12,.194,.309);
        }
        d.box(0xffb54c,0,1.159,.0,1.114,.021,.298);
        d.box(0x69331d,0,.571,.058,1.355,.168,.187,0,0,-dir*.576);
        d.box(0xb05d2b,0,.571,.065,1.315,.148,.184,0,0,-dir*.576);
        doors.push(d.finish());
    }
    return (progress,build)=>{
        const open=ease(progress,0,1);
        for(let i=0;i<2;i++){
            const g=doors[i];
            g.position.x=.14+(i===0?-1:1)*(.79+1.48*open);
            g.position.y=.01-1.36*ease(build,.38,.67);
            g.visible=build<.67;
        }
    };
}

function ropeBetween(root,A,B,sag=.114,thick=.034){
    const p=vec(...A),q=vec(...B), mid=p.clone().lerp(q,.5);
    mid.y-=sag*2;
    const path=new THREE.QuadraticBezierCurve3(p,mid,q);
    const tube = new THREE.TubeGeometry(path,98,thick,8,false);
    const colors=[];
    for(let i=0;i<tube.attributes.uv.count;i++) {
        const uv=tube.attributes.uv;
        const f= Math.sin((uv.getX(i)*22-uv.getY(i)*3)*PI*2);
        const c=rgb(0xffcf73).multiplyScalar(.87+.18*f);
        colors.push(...c.toArray());
    }
    tube.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
    const m=new THREE.Mesh(tube,new THREE.MeshStandardMaterial({vertexColors:true}));
    m.castShadow=m.receiveShadow=true;root.add(m);
}

function cabin(root){
    const b=assembly(root,'Recruitment lodge',.08,0,-5.59);
    for(const d of [-1,1]){
        for(let j=0;j<5;j++){
            b.box(j%2===0?0x90512e:0x9e562f,d*1.048,.796,(j-2)*.338,.184,1.586,.334);
        }
        for(let j=0;j<3;j++){
            b.box(j%2===0?0x7b3e24:0x914325,d*(.643+.185*j),.764,.838,.181,1.523,.153);
        }
        b.box(0x592514,d*.546,.777,.912,.158,1.547,.168);
        b.box(0x9d542f,d*.535,.777,.963,.135,1.53,.107);
        b.box(0x5e2f20,d*1.054,.755,.855,.147,1.53,.192);
        b.box(0x592714,d*1.048,.755,-.801,.175,1.53,.174);
        b.box(0x824528,d*.636,2.125,0,1.97,.32,2.17,0,0,-d*.828);
        b.box(0x603326,d*.643,2.094,1.075,2.012,.19,.054,0,0,-d*.83);
    }
    b.box(0x391d17,0,.88,-.62,2.1,1.76,.18);
    b.box(0x552c20,0,.035,.124,1.2,.06,1.34);
    b.box(0x63301c,0,1.431,.909,1.285,.181,.16);
    for(let j=0;j<6;j++){
        b.box(j%2===0?0xa55c34:0x904626,0,1.57+j*.183,.764,2.27-.351*j,.179,.254);
    }
    b.finish();
    // A curved cross-section and tapered front and back rolls keep the roof soft
    // where its snow meets the squared-off beams.
    const ridge=new THREE.Shape();
    ridge.moveTo(-1.28,1.50);
    ridge.bezierCurveTo(-1.49,1.49,-1.47,1.86,-1.25,2.064);
    ridge.lineTo(-.275,3.103);
    ridge.bezierCurveTo(-.112,3.28,.127,3.28,.3,3.092);
    ridge.lineTo(1.325,1.976);
    ridge.bezierCurveTo(1.472,1.79,1.499,1.42,1.263,1.51);
    ridge.lineTo(.03,2.88);ridge.closePath();
    const snow = new THREE.ExtrudeGeometry(ridge,{depth:2.01,steps:7,bevelSegments:5,bevelThickness:.125,bevelSize:.079});
    const attr=snow.attributes.position;
    for(let j=0;j<attr.count;j++){
        const x=attr.getX(j),z=attr.getZ(j);
        attr.setY(j,attr.getY(j)+.04*Math.sin(2.91*x+3.24*z)+.022*Math.sin(6*x-3.9*z));
    }
    snow.computeVertexNormals();
    const roof=new THREE.Mesh(snow,new THREE.MeshStandardMaterial({color:0xe1e7f4,roughness:.86}));
    roof.position.z=-1.004;roof.castShadow=roof.receiveShadow=true;b.g.add(roof);
    const rails=assembly(root,'Rope line',.19,0,-3.025);
    for(const s of [-1,1]){
        rails.post(0xb36031,s*.915,.41,0,.189,.82);
        rails.post(0xf9c886,s*.915,.824,0,.187,.035);
        rails.post(0xffebbf,s*.915,.845,0,.171,.008);
        ropeBetween(rails.g,[s*.915,.58,0],[s*.915,.67,-1.56],.121,.036);
    }
    ropeBetween(rails.g,[-.915,.55,0],[.915,.55,0],.143,.037);
    rails.finish();
    return t=>{
        const v=1-windowed(t,12.54,14.19,.14)-windowed(t,28.69,29.86,.12)-windowed(t,30.24,31.40,.12);
        rails.g.visible = v>.01;
        rails.g.scale.y=Math.max(v,.001);
    };
}

function extraProps(root){
    const b=assembly(root,'Bucket and gear');
    const bucket=profile([[.217,.016,0x984418],[.256,.09,0xbb6826],[.312,.52,0xd5842c],
        [.33,.60,0xf19b33],[.309,.651,0xffc658],[.25,.644,0xffc04f],
        [.24,.586,0xb47022],[.212,.251,0xa8521c]],15);
    b.instance(bucket,0xffffff,-4.26,0,-4.13);
    b.post(0x1bdee2,-4.26,.497,-4.13,.244,.031);
    b.post(0x76422e,-4.26,.186,-4.13,.27,.046);
    for(const y of [.18,.46]) b.post(0x76422e,-4.26,y,-4.13,y>.4?.313:.28,.069);
    b.beam(0x713717,[3.24,.07,-3.27],[3.51,1.48,-4.49],.052);
    b.beam(0xbe8849,[3.32,.43,-3.61],[3.51,1.49,-4.50],.032);
    b.round(0x392720,3.37,.487,-3.58,.102,.105,.157);
    b.beam(0xb69b62,[3.51,1.49,-4.5],[3.33,.521,-3.60],.008);
    b.finish();
    for(const [x,y,z,r] of [[3.62,0,-4.194,-.21],[4.13,0,-3.41,.17],[3.82,.626,-3.992,.41]]){
        const c=assembly(root,'Supplies',x,y,z);
        c.g.rotation.y=r;
        c.box(0xad7851,0,.317,0,.593,.598,.591);
        for(let i=-2;i<=2;i++){
            const color=i%2===0?0xb98f70:0xb38969;
            c.box(color,0,.317,.117*i,.598,.61,.109);
            c.box(color,.117*i,.317,0,.113,.597,.604);
        }
        for(const i of [-1,1]) for(const j of [-1,1]){
            c.box(0xd9ae83,i*.288,.317,j*.288,.079,.648,.079);
            c.box(0xf1c9a2,i*.288,.317+j*.285,0,.08,.082,.646);
            c.box(0xf5c89c,0,.317+j*.285,i*.288,.646,.081,.080);
        }
        c.finish();
    }
}

function canvasSign(size=512) {
    const el=createCanvas(size,size);
    const map=new THREE.CanvasTexture(el);
    map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=4;
    const ctx=el.getContext('2d');ctx.lineJoin='round';ctx.lineCap='round';
    return {ctx,map};
}

function note(ctx,x,y,w){
    ctx.save();ctx.translate(x,y);ctx.scale(w/100,w/100);
    const grad=ctx.createLinearGradient(0,-27,0,27);
    grad.addColorStop(0,'#c6ff06');grad.addColorStop(.5,'#70f801');grad.addColorStop(1,'#32bb03');
    ctx.beginPath();rr(ctx,-49,-27,98,54,6);
    ctx.lineWidth=5;ctx.strokeStyle='#121900';ctx.stroke();ctx.fillStyle=grad;ctx.fill();
    ctx.fillStyle='#ffffce';ctx.beginPath();ctx.ellipse(0,0,22,20,0,0,2*PI);ctx.fill();
    for (const i of [-1,1]) for(const j of [-1,1]){
        ctx.beginPath();ctx.arc(i*36,j*14,3,0,2*PI);ctx.fill();
    }
    ctx.font='900 36px Arial';ctx.textAlign='center';ctx.fillStyle='#48c709';ctx.fillText('$',0,12);
    ctx.restore();
}
function number(ctx,x,y,s,w=158){
    ctx.save();
    ctx.textAlign='center';ctx.font='900 147px Impact, "Arial Black", sans-serif';
    ctx.translate(x,y);ctx.scale(w/ctx.measureText(s).width,1);
    ctx.strokeStyle='#110e0b';ctx.lineWidth=29;
    ctx.strokeText(s,0,9);ctx.strokeText(s,0,0);
    ctx.fillStyle='#ffffff';ctx.fillText(s,0,0);
    ctx.restore();
}
function markerIcon(c,kind){
    c.save();c.translate(256,171);
    function path(points,fill=true,thin=14) {
        c.beginPath();for(const [x,y] of points)c.lineTo(x,y);
        if(fill)c.closePath();
        c.lineWidth=thin;c.strokeStyle='#180e0b';c.fillStyle='#fbf7f3';
        c.stroke();if(fill)c.fill();
    }
    if(kind==='land'){
        for(let i=0;i<4;i++){
            path([[-16,-29],[-16,-74],[-48,-74],[0,-119],[48,-74],[16,-74],[16,-29]]);
            c.rotate(H);
        }
    }
    if(kind==='tower'){
        path([[-128,5],[0,85],[128,5]],false,25);
        c.strokeStyle='#fff';c.lineWidth=10;c.stroke();
        path([[-14,98],[-14,-54],[-40,-54],[0,-110],[40,-54],[14,-54],[14,98]]);
        c.beginPath();c.moveTo(-134,14);c.bezierCurveTo(-80,-63,80,-63,134,14);
        c.lineWidth=51;c.strokeStyle='#180e0b';c.stroke();
        c.lineWidth=27;c.strokeStyle='#f6f4f0';c.stroke();
    }
    if(kind==='belt'){
        c.rotate(.54);
        c.beginPath();rr(c,-134,-10,268,60,30);c.strokeStyle='#1b1511';
        c.lineWidth=11;c.stroke();c.fillStyle='#fff9f0';c.fill();
        for (const x of [-105,105]){
            c.beginPath();c.arc(x,20,18,0,2*PI);c.lineWidth=6;c.stroke();
        }
        path([[-114,-10],[-65,-95],[143,-95],[101,-10]]);
        for(const x of [-50,5,60])path([[x,-12],[x+46,-94]],false,9);
        path([[112,-7],[147,-87],[150,-33],[123,28]]);
    }
    c.restore();
}

function pad(root,kind,x,z,width,price,icon) {
    const {ctx:c,map}=canvasSign();
    const m=new THREE.Mesh(new THREE.PlaneGeometry(width,width),
        new THREE.MeshBasicMaterial({map,transparent:true,depthWrite:false,toneMapped:false}));
    m.rotation.x=-H;m.position.set(x,.016,z);m.name='Upgrade: '+kind;
    m.renderOrder=2;root.add(m);
    let prev=-1,total=price;
    return (n=price,cost=price)=>{
        m.visible=n!==0;if(!m.visible||prev===n&&cost===total)return;
        prev=n;total=cost;
        c.clearRect(0,0,512,512);c.save();
        c.fillStyle=kind==='collect'?'#a36b59':'#74493f';
        c.beginPath();rr(c,28,28,456,456,49);c.fill();
        if (n<total) {
            c.save();c.clip();c.fillStyle='#29fc00';c.fillRect(0,512*n/total,512,512);c.restore();
        }
        if(kind==='collect') {
            c.lineWidth=37;c.strokeStyle='#301915';c.stroke();
            c.lineWidth=26;c.strokeStyle='#fafaf4';c.stroke();note(c,256,256,206);
        }else{
            for(let j=0;j<4;j++){
                c.beginPath();c.moveTo(28,157);c.lineTo(28,72);
                c.quadraticCurveTo(28,28,72,28);c.lineTo(157,28);
                c.lineWidth=43;c.strokeStyle='#291815';c.stroke();
                c.lineWidth=32;c.strokeStyle='#fff9f5';c.stroke();
                c.translate(512,0);c.rotate(H);
            }
            if(icon){
                c.save();c.translate(256,164);c.rotate(H);
                c.drawImage(icon,69,90,78,76,-105,-105,210,210);
                c.restore();
            }else markerIcon(c,kind);
            note(c,149,360,152);
            number(c,334,408,n,Math.max(105,String(n).length*(n===100?73:91)));
        }
        c.restore();map.needsUpdate=true;
    };
}

function paymentSigns(root,icon) {
    const recruit=pad(root,'recruit',...steps[0].p,1.92,steps[0].price,icon);

    const tower=pad(root,'tower',3.42,3.29,1.75,30);
    const belt=pad(root,'belt',1.62,3.26,1.75,30);
    const {ctx:c,map}=canvasSign(384);
    const sign = new THREE.Sprite(new THREE.SpriteMaterial({map,depthWrite:false,depthTest:false,toneMapped:false}));
    sign.position.set(.19,2.01,-4.18);sign.scale.set(1.3,1.36,1);
    sign.center.set(.5,.025);sign.renderOrder=3;
    sign.name="Hiring price";root.add(sign);
    let prev=-1;
    function hire(n,ratio) {
        if(prev===n)return;
        prev=n;sign.visible=n>0;
        if(!sign.visible)return;
        c.clearRect(0,0,384,384);c.save();
        c.beginPath();
        c.moveTo(192,371);c.lineTo(148,329);c.arc(192,174,162,1.84,7.585);c.closePath();
        const grad=c.createLinearGradient(0,12,0,368);
        grad.addColorStop(0,'#f4f7f8');grad.addColorStop(1,'#ccd1d3');
        c.strokeStyle='#433829';c.lineWidth=3;c.stroke();c.fillStyle=grad;c.fill();
        if(ratio<1){c.save();c.clip();c.fillStyle='#23fa08';c.fillRect(0,376*ratio,384,384);c.restore();}
        c.translate(207,6);c.rotate(.156);note(c,0,95,163);
        c.scale(.84,.85);
        number(c,0,287,n,n<10?83:157);
        c.restore();map.needsUpdate=true;
    }
    return ({guards,due,unlocked})=>{
        const n=guards<3?due:0;
        const price=steps[guards].price;
        recruit(n,price);
        hire(n,n/price);
        tower(unlocked.towers?0:guards===3?due:30);
        belt(unlocked.belt?0:unlocked.towers?due:30);
    };
}

function cuttingStation(root) {
    const table=assembly(root,'Fish counter',-4.43,0,.79);
    table.box(0xc17240,0,.736,0,1.98,.158,5.66);
    table.box(0xffb271,0,.816,0,1.958,.048,5.636);
    for (const i of [-1,1]) for (const j of [-1,1]){
        table.box(0xb55e2b,i*.75,.35,j*2.5,.204,.7,.345);
    }
    table.box(0x6a6063,-.768,.879,.24,.513,.076,.45);
    table.box(0x655c64,-.767,1.289,.24,.322,.818,.356);
    table.box(0x97949c,-.769,1.689,.24,.38,.082,.396);
    table.box(0x129fda,-.769,1.764,.24,.237,.079,.216);
    table.box(0x302526,-.58,1.28,.24,.045,.626,.134);
    table.finish();
    const knife=assembly(root,'Guillotine',-4.44,0,1.08);
    knife.box(0xc9bcc3,.077,.18,0,1.377,.333,.042);
    knife.box(0xe5d7d4,.077,.034,0,1.38,.048,.049);
    knife.box(0x604348,.079,.346,0,1.394,.113,.098);
    knife.box(0x8c7372,.079,.401,0,1.385,.02,.095);
    knife.finish();
    return t=>{
        const u=t<0?0:Math.pow(.5-.5*Math.cos(t*2*PI*6),2);
        knife.g.position.y=1.061-.243*u;
    };
}

const rayVertex = `
    varying vec2 st;
    void main(){
        st=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`;
function lightWall(root,geo,clock,blue=false) {
    const mat = new THREE.ShaderMaterial({
        transparent:true, depthWrite:false, side:THREE.DoubleSide,
        blending:THREE.AdditiveBlending,
        uniforms:{clock,fade:{value:1},tint:{value:rgb(blue?0x24ceff:0xffad1b)}},
        vertexShader:rayVertex,
        fragmentShader:`
            uniform float clock;
            uniform float fade;
            uniform vec3 tint;
            varying vec2 st;
            void main(){
                float cell=floor(st.x*25.);
                float ray=.5+.5*sin(cell*9.73+16.*clock);
                float pulse=.6+.4*cos(cell*5.52-clock*1.);
                float h=max(0.,1.-st.y);
                float amount=.48*h+.61*pow(h,8.)+pow(ray,8.)*pulse*h;
                float fadeAt=1.;
                #ifdef BELT
                    float head=${T.beltLength.toFixed(3)}*clamp((clock-50.98)/${T.beltBuild.toFixed(3)},0.,1.);
                    fadeAt=1.-smoothstep(.2,5.7,head-st.x);
                #endif
                gl_FragColor=vec4(tint+vec3(.72)*pow(ray,22.),amount*fadeAt*fade);
                #include <colorspace_fragment>
            }`
    });
    const mesh=new THREE.Mesh(geo,mat);
    mesh.renderOrder=4;root.add(mesh);
    return mesh;
}

function energize(g,clock,x,z,radius,h,at,duration,blue=false,segments=4) {
    const radius0=segments===4?radius*1.41:radius;
    const geometry=new THREE.CylinderGeometry(radius0,radius0,h,segments,1,true,PI/4);
    const uv=geometry.attributes.uv;
    for(let j=0;j<uv.count;j++)uv.setX(j,uv.getX(j)*radius*7);
    const glow=lightWall(g,geometry,clock,blue);
    glow.position.set(x,h/2,z);
    const flash=new THREE.Mesh(new THREE.CircleGeometry(radius0,segments,Math.PI/4),
        new THREE.MeshBasicMaterial({color:blue?0x5cffff:0xffdc5f,
            transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));
    flash.position.set(x,.05,z);flash.rotation.x=-H;flash.renderOrder=4;g.add(flash);
    return t=>{
        const u=(t-at)/duration;
        flash.visible=glow.visible=u>=0 && u<=1;
        if(!glow.visible)return;
        const f= Math.min(1,1.7*Math.sin(PI*u));
        glow.scale.y=.3+.7*ease(u,0,.17);
        glow.position.y=h*glow.scale.y*.5;
        glow.material.uniforms.fade.value=1.26*f;flash.material.opacity=f;
    };
}

function towers(root,clock){
    const update=[];
    for(const end of [-1,1]){
        const leg=assembly(root,'Watchtower frame',end*2.76+.08,0,6.37);
        const platform=assembly(root,'Raised platform',end*2.76+.08,0,6.37);
        for(const i of [-1,1]) {
            for(const j of [-1,1]){
                leg.beam(0xa65e35,[i*.434,0,j*.443],[i*.39,.94,j*.39],.122,.122);
            }
            leg.box(0x99552f,i*.43,.101,0,.103,.11,.869);
            leg.box(0x8e492d,0,.124,i*.43,.879,.12,.11);
            leg.box(0x904a2b,i*.417,.465,0,.119,.146,1.09,.728);
            leg.box(0x824323,0,.464,i*.415,1.11,.142,.124,0,0,.71);
        }
        for(let i=-1;i<=1;i++){
            platform.box(i===0?0xd78a45:0xd28747,0,.955,i*.366,1.103,.13,.358);
            for(const j of [-1,1])platform.post(0x775449,j*.415,1.022,i*.364,.017,.014);
        }
        leg.finish();platform.finish();
        update.push(energize(root,clock,end*2.76,6.21,.60,2.95,48.16,.52));
        update.push(energize(root,clock,end*2.76,6.21,.60,3.45,end<0?48.81:49.19,.424,true));
        update.push(t=>{
            const frame=ease(t,47.915,48.09);
            leg.g.visible=frame>0;leg.g.scale.y=Math.max(.005,frame);
            platform.g.visible=t>47.93;
            platform.g.position.y=3.65*(1-ease(t,47.909,48.219))
                 + .085*windowed(t,48.22,48.34,.058);
        });
    }
    update.push(...[12.56,28.77,30.29].map(t=>energize(root,clock,.19,-4.17,.879,3.44,t,.48,true,36)));
    return t=>update.forEach(fn=>fn(t));
}

function conveyor(root,clock) {
    const g=new THREE.Group();g.name='Moving conveyor';root.add(g);
    const pieces=256, length=T.beltLength, tracks=[];
    function strip(x0,y0,x1,y1,mat){
        const geo = new THREE.BufferGeometry();
        const pos=[],uv=[],indices=[];
        for(let i=0;i<=pieces;i++){
            const d=length*i/pieces;
            const p=conveyorAt(d), sn=Math.sin(p.yaw), cs=Math.cos(p.yaw);
            pos.push(p.x+sn*x0,p.y+y0,p.z+cs*x0,p.x+sn*x1,p.y+y1,p.z+cs*x1);
            uv.push(d,0,d,1);
            if(i>0){
                let j=(i-1)*2;
                indices.push(j,j+1,j+2,j+1,j+3,j+2);
            }
        }
        geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
        geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
        geo.setIndex(indices);geo.computeVertexNormals();geo.computeBoundingSphere();
        tracks.push(geo);
        if(!mat) return geo;
        const m=new THREE.Mesh(geo,mat);m.castShadow=m.receiveShadow=true;
        g.add(m);
    }
    const rubber = new THREE.MeshStandardMaterial({color:0xffffff,roughness:.72});
    rubber.onBeforeCompile=s=>{
        s.uniforms.clock=clock;
        s.vertexShader='varying vec2 track;\n'+s.vertexShader.replace('#include <begin_vertex>',
            '#include <begin_vertex>\n track=uv;');
        s.fragmentShader='varying vec2 track;\nuniform float clock;\n'+s.fragmentShader.replace('#include <map_fragment>',`
            float cycles=(track.x-${T.beltSpeed.toFixed(3)}*(clock-50.98))/${T.beltPitch.toFixed(3)};
            float teeth=1.-smoothstep(.129,.145,abs(fract(cycles)-.5));
            float edge=smoothstep(0.,.11,min(track.y,1.-track.y));
            float at=${T.beltLength.toFixed(3)}*clamp((clock-50.98)/${T.beltBuild.toFixed(3)},0.,1.);
            float front=(1.-smoothstep(.45,4.4,at-track.x))*(1.-smoothstep(52.22,52.48,clock));
            diffuseColor.rgb=mix(vec3(.056,.052,.065),vec3(.003,.002,.005),teeth)*(.68+.32*edge);
            totalEmissiveRadiance += vec3(1.96,1.32,.09)*front;
        `);
    };
    const rail=new THREE.MeshStandardMaterial({color:0xf29b46,roughness:.63,side:THREE.DoubleSide});
    const base=new THREE.MeshStandardMaterial({color:0xc26b31,roughness:.73,side:THREE.DoubleSide});
    strip(-.76,0,.76,0,rubber);
    for(const i of [-1,1]){
        strip(i*.758,.048,i*.926,.048,rail);
        strip(i*.758,.048,i*.758,-.21,base);
        strip(i*.926,.048,i*.926,-.175,base);
        const sparkle=lightWall(g,strip(i*.927,.044,i*.927,2.26,null),clock);
        sparkle.material.defines={BELT:1};
    }
    return t=>{
        g.visible=t>50.98;if(!g.visible)return;
        const count=Math.min(pieces,Math.ceil(pieces*stepT(t)/length))*6;
        for (const geom of tracks) geom.setDrawRange(0,count);
        for (const m of g.children) if(m.isMesh && m.material.isShaderMaterial){
            m.visible=t<52.47;
            m.material.uniforms.fade.value=1.63*(1-ease(t,52.24,52.68));
        }
    };
}

export function stage(icon) {
    const root=new THREE.Group();
    root.name='Frozen outpost';
    const time={value:0};
    snowField(root,time);
    forest(root);
    extraProps(root);
    const gate=gates(root), lodge=cabin(root), cut=cuttingStation(root), prices=paymentSigns(root,icon);
    const beltClock={value:0};
    const watch=towers(root,time),belt=conveyor(root,beltClock);
    root.userData.update=(t,G)=>{
        const since=k=>t-(G.unlocked[k]??Infinity);
        const build=since('belt'),install=since('towers');
        const hire=t-G.hiredAt;
        time.value=t;
        gate(G.gate,build);
        lodge(hire<1.4?12.56+hire:0);
        prices(G);
        cut(G.raw?t:-1);
        const clockT=install>=0?47.92+install:hire<.55?12.56+hire:0;
        watch(clockT);
        beltClock.value=build>=0?50.98+build:0;
        belt(beltClock.value);
    };
    root.userData.belt=conveyorAt;
    return root;
}
