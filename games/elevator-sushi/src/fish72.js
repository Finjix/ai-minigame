// 源工程 film/fish72.js 的切块网格和鱼肉材质。固定为 V39 第 89 轮出片参数。
import * as THREE from 'three';
const F72={gs:.11,ln:1,wp:.9,sp:.05,r:.035,pw:.03,dk:1.15};
const lin = (r, g, b) => new THREE.Color().setRGB(r / 255, g / 255, b / 255, THREE.SRGBColorSpace);
const v3 = (c) => `vec3(${c.r.toFixed(4)}, ${c.g.toFixed(4)}, ${c.b.toFixed(4)})`;
const CORE = lin(204,44,30);     // 鱼肉中心：现片橙红那档
const EDGE = lin(230,92,46);     // 侧面往橙过渡（现片 salMat 薄边）
const LINE = lin(238,150,128);  // 筋膜线：浅粉白

/* 噪声和纹线：ph 是纹线相位（整数处一条线）；返回 (线, 线间位置 0–1, 远处淡出) */
export const GRAIN72 = `
float h72(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
float n72(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h72(i), h72(i + vec3(1.0, 0.0, 0.0)), f.x), mix(h72(i + vec3(0.0, 1.0, 0.0)), h72(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
             mix(mix(h72(i + vec3(0.0, 0.0, 1.0)), h72(i + vec3(1.0, 0.0, 1.0)), f.x), mix(h72(i + vec3(0.0, 1.0, 1.0)), h72(i + vec3(1.0, 1.0, 1.0)), f.x), f.y), f.z); }
vec3 grain72(float ph, float lw) { float fw = max(fwidth(ph), 1e-4), d = abs(fract(ph + 0.5) - 0.5);
  float ln = 1.0 - smoothstep(lw - fw, lw + fw, d), fade = 1.0 - smoothstep(0.12, 0.3, fw);
  return vec3(ln * fade, fract(ph), fade); }
`;

/* 握寿司鱼片上的纹（items.js salMat 里用；p 是模型坐标：长轴 z ±0.25、宽 x ±0.133、高 y 0–0.284，鱼片在上面） */
export const NIGIRI72 = (fishVar, riceVar) => `
  { vec3 p = vP72; float ph = (p.z * 0.8 + p.x * 0.6 + 0.3 * p.y + 1.1 * p.x * p.x) / 0.085 + 0.7 * (n72(p * 6.0) - 0.5) + 0.25 * (n72(p * 18.0) - 0.5);
    vec3 g = grain72(ph, 0.06); float mo = n72(p * 20.0 + 3.1);
    vec3 d0 = diffuseColor.rgb * (0.95 + 0.1 * mo);
    d0 *= mix(1.0, mix(1.035, 0.95, smoothstep(0.0, 1.0, g.y)), ${(0.6 * F72.ln).toFixed(3)} * g.z);
    d0 = mix(d0, ${v3(LINE)} * 0.92, ${(0.2 * F72.ln).toFixed(3)} * g.x * (0.55 + 0.9 * n72(p * 7.0 + 2.0)));
    diffuseColor.rgb = mix(diffuseColor.rgb, d0, ${fishVar} * (1.0 - ${riceVar})); }`;

/* ---------------------------------------------------------------- 鱼块几何：圆角块（同位置顶点焊成一张闭合网格，描边壳不裂），再按块形变形 */
function axisS(h, r, ni, nb) {   // 一条轴上的采样：倒角区按 tan 分（45° 处接邻面），中间均分
  const a = h - r, o = [];
  for (let k = nb; k >= 1; k--) o.push(-(a + r * Math.tan((k / nb) * Math.PI / 4)));
  for (let i = 0; i <= ni; i++) o.push(-a + (2 * a * i) / ni);
  for (let k = 1; k <= nb; k++) o.push(a + r * Math.tan((k / nb) * Math.PI / 4));
  return o;
}
function blockGeo({ L, W, H, r, sk, tp, tw, dm, zc, le, bd }) {
  const h = [L / 2, H / 2, W / 2], nb = r > 0.035 ? 4 : 3, seg = [axisS(h[0], r, 8, nb), axisS(h[1], r, 3, nb), axisS(h[2], r, 6, nb)];
  const pos = [], idx = [], key = new Map();
  const vid = (q) => {
    const c = q.map((v, i) => Math.max(-(h[i] - r), Math.min(h[i] - r, v))), d = q.map((v, i) => v - c[i]), l = Math.hypot(...d) || 1, p = c.map((v, i) => v + (r * d[i]) / l);
    const k = p.map((v) => Math.round(v * 1e5)).join(','); let id = key.get(k); if (id === undefined) { id = pos.length / 3; key.set(k, id); pos.push(...p); } return id;
  };
  for (let A = 0; A < 3; A++) for (const s of [1, -1]) {
    const B = (A + 1) % 3, C = (A + 2) % 3, U = seg[B], V = seg[C], grid = [];
    for (let i = 0; i < U.length; i++) { grid.push([]); for (let j = 0; j < V.length; j++) { const q = [0, 0, 0]; q[A] = s * h[A]; q[B] = U[i]; q[C] = V[j]; grid[i].push(vid(q)); } }
    for (let i = 0; i + 1 < U.length; i++) for (let j = 0; j + 1 < V.length; j++) {
      const a = grid[i][j], b = grid[i + 1][j], c = grid[i][j + 1], d = grid[i + 1][j + 1];
      if (s > 0) idx.push(a, b, c, b, d, c); else idx.push(a, c, b, b, c, d);
    }
  }
  for (let i = 0; i < pos.length; i += 3) {   // 变形：一头略薄、上窄下宽、截面往一边斜、一侧顶面鼓成鱼身圆弧、两头斜切、长向略弯；底面放到 y=0
    let x = pos[i], y = pos[i + 1] + h[1], z = pos[i + 2];
    if (F72.pw) {   /* 枕形：端面、侧面中间往外鼓一点，棱角不再是直板 */
      const xn = x / h[0], yn = pos[i + 1] / h[1], zn0 = z / h[2];
      x *= 1 + F72.pw * (1 - yn * yn) * (1 - zn0 * zn0);
      z *= 1 + F72.pw * (1 - xn * xn) * (1 - yn * yn);
    }
    const u = x / h[0], t = y / H, zn = z / h[2];
    y *= 1 - tp * (u + 1) / 2;
    y += dm * t * t * Math.max(0, 1 - ((zn - zc) / 1.25) ** 2) - dm * 0.35 * t * t;   /* 鱼身那面：最高处偏到 zc 一侧，另一侧收下去 */
    z *= 1 - tw * t;
    z += le * (y - H / 2);
    x += sk * z;
    z += bd * h[0] * (u * u - 1 / 3);
    pos[i] = x; pos[i + 1] = y; pos[i + 2] = z;
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  g.computeBoundingBox(); g.userData.fish72 = 1;
  return g;
}

/* ---------------------------------------------------------------- 鱼块材质：Lambert，反照率在着色器里按模型坐标画肌肉纹，一层很弱的宽湿光，背光面一点暖 */
function blockMat(off, W) {
  const m = new THREE.MeshLambertMaterial({ color: 0xffffff, name: 'salmon' });   /* 名字照旧叫 salmon：look64 给它加同一圈描边壳、贴图那步对它是空操作（没有 map） */
  m.userData.fish72 = 1;
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uOf72 = { value: off };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vP72;\nvarying vec3 vN72;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n  vP72 = position; vN72 = normal;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vP72;
varying vec3 vN72;
uniform float uOf72;
${GRAIN72}`)
      .replace('#include <map_fragment>', `#include <map_fragment>
  { vec3 p = vP72 + vec3(uOf72 * 0.37, 0.0, uOf72 * 0.11);
    float hz = ${(W / 2).toFixed(4)};
    float ph = (p.x + 0.35 * p.z + 0.55 * p.z * p.z / hz + 0.5 * p.y) / ${F72.gs.toFixed(4)} + uOf72 * 3.7
             + ${F72.wp.toFixed(3)} * (n72(p * 5.0 + uOf72) - 0.5) + 0.25 * (n72(p * 16.0 + uOf72) - 0.5);   /* 斜着横过鱼块、往两边弯、整条慢慢扭；侧面跟着高度斜下去 */
    vec3 g = grain72(ph, 0.06);
    float mo = n72(p * 8.0 + 7.3 + uOf72) * 0.6 + n72(p * 24.0 + uOf72) * 0.4;
    vec3 c = ${v3(CORE)} * (0.9 + 0.2 * mo);
    c = mix(c, ${v3(EDGE)}, 0.3 * (1.0 - smoothstep(0.3, 0.85, normalize(vN72).y)));   /* 侧面往橙红过渡一点 */
    c *= mix(1.0, mix(1.04, 0.94, smoothstep(0.0, 1.0, g.y)), ${(0.55 * F72.ln).toFixed(3)} * g.z);   /* 一层层的肉：线后亮、往下一条线渐暗 */
    c = mix(c, ${v3(LINE)}, ${(0.26 * F72.ln).toFixed(3)} * g.x * (0.5 + 0.9 * n72(p * 7.0 + 2.0 + uOf72)));   /* 每条线深浅不一、有断续 */
    c *= mix(0.84, 1.0, smoothstep(0.0, 0.08, p.y));   /* 底下一圈暗一点 */
    diffuseColor.rgb = c; }`)
      .replace('#include <lights_lambert_pars_fragment>', () => THREE.ShaderChunk.lights_lambert_pars_fragment.replace('float dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n\tvec3 irradiance = dotNL * directLight.color;', `float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	{ vec3 hv = normalize( directLight.direction + geometryViewDir ); float nh = saturate( dot( geometryNormal, hv ) );
	  reflectedLight.directDiffuse += directLight.color * ${F72.sp.toFixed(4)} * pow(nh, 14.0) * vec3(1.0, 0.86, 0.8) * smoothstep(0.0, 0.3, dotNL); }`))
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
  totalEmissiveRadiance += diffuseColor.rgb * vec3(1.0, 0.34, 0.18) * 0.03;`);

  };
  m.customProgramCacheKey = () => 'fish72c' + [F72.gs, F72.ln, F72.wp, F72.sp, W.toFixed(3)].join(',');
  return m;
}

let VAR = null;
export function tunaBlockVariants() {
  if (VAR) return VAR;
  const K = [1.0, 0.9, 1.08, 0.95], SK = [0.32, -0.24, 0.18, -0.36], TP = [0.12, 0.06, 0.16, 0.1], BD = [0.03, -0.05, 0.0, 0.06];
  const ZC = [0.45, -0.35, 0.25, -0.5], LE = [0.12, -0.08, 0.06, -0.14], TW = [0.16, 0.1, 0.2, 0.12];
  VAR = K.map((k, i) => {
    const L = 0.39 * k, W = 0.24 * k, H = 0.165 * k * (i % 2 ? 1.05 : 0.95);
    const geo = blockGeo({ L, W, H, r: F72.r, sk: SK[i], tp: TP[i], tw: TW[i], dm: 0.034 * k * F72.dk, zc: ZC[i], le: LE[i], bd: BD[i] });
    return [{ geo, color: blockMat(i * 1.618, W), outline: 0xa83a18, ow: 0.007 }];
  });
  return VAR;
}
